import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  List,
  Maximize2,
  Minimize2,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import { PageHero } from '../components/MotionPrimitives';
import { fetchPageContent, RichContent, stripLeadingH1, type PagePayload } from '../components/RichContent';
import { publicUrl } from '../publicUrl';

interface ManifestItem {
  slug: string;
  path: string;
  category: string;
  grade: string;
  subject: string;
  kind: string;
  title: string;
  wordCount: number;
}

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

type FontScale = 'sm' | 'md' | 'lg';

const STUDIED_KEY = 'axisa-studied-notes';
const FONT_SCALE_KEY = 'axisa-reader-font-scale';

const FONT_SCALE_MAP: Record<FontScale, { label: string; css: string }> = {
  sm: { label: '0.94rem', css: '0.94rem' },
  md: { label: '1.02rem', css: '1.02rem' },
  lg: { label: '1.14rem', css: '1.14rem' },
};

function pathToSlug(pathname: string): string {
  return pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getStudiedSet(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STUDIED_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveStudiedSet(set: Set<string>) {
  try {
    window.localStorage.setItem(STUDIED_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
}

function slugifyHeading(text: string, idx: number): string {
  const clean = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  return clean ? `sec-${clean}-${idx}` : `sec-${idx}`;
}

interface ContentPageProps {
  explicitSlug?: string;
  backTo?: string;
  backLabel?: string;
}

export function ContentPage({ explicitSlug, backTo, backLabel }: ContentPageProps) {
  const { pathname } = useLocation();
  const slug = explicitSlug || pathToSlug(pathname);

  const [page, setPage] = useState<PagePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [neighbors, setNeighbors] = useState<{ prev?: ManifestItem; next?: ManifestItem }>({});

  // Interactive Study Reader State (content itself is NEVER modified)
  const articleRef = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeHeading, setActiveHeading] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  const [fontScale, setFontScale] = useState<FontScale>(() => {
    try {
      const saved = window.localStorage.getItem(FONT_SCALE_KEY);
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // ignore
    }
    return 'md';
  });

  const [studied, setStudied] = useState<boolean>(() => getStudiedSet().has(slug));

  useEffect(() => {
    setStudied(getStudiedSet().has(slug));
  }, [slug]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FONT_SCALE_KEY, fontScale);
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setToc([]);
    setActiveHeading('');
    setMobileTocOpen(false);
    setReadProgress(0);
    (async () => {
      const data = await fetchPageContent(slug);
      if (cancelled) return;
      setPage(data);
      setLoading(false);

      if (data) {
        try {
          const mRes = await fetch(publicUrl('content/manifest.json'));
          if (mRes.ok) {
            const manifest = (await mRes.json()) as ManifestItem[];
            const sameGroup = manifest.filter((m) => m.category === data.category);
            const idx = sameGroup.findIndex((m) => m.slug === data.slug);
            if (!cancelled && idx !== -1) {
              setNeighbors({
                prev: idx > 0 ? sameGroup[idx - 1] : undefined,
                next: idx < sameGroup.length - 1 ? sameGroup[idx + 1] : undefined,
              });
            }
          }
        } catch {
          // ignore
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Build live TOC & attach click-to-zoom lightbox on any diagram/image inside the note
  useEffect(() => {
    if (!page || loading) return;
    const timer = window.setTimeout(() => {
      const root = articleRef.current;
      if (!root) return;

      // 1. Scan real H2 / H3 headings for TOC without altering text
      const headings = Array.from(root.querySelectorAll('h2, h3')).filter(
        (h) => (h.textContent || '').trim().length > 1,
      );
      const items: TocItem[] = headings.map((h, i) => {
        if (!h.id) h.id = slugifyHeading(h.textContent || '', i);
        h.classList.add('scroll-mt-28');
        return {
          id: h.id,
          text: (h.textContent || '').trim(),
          level: h.tagName === 'H2' ? 2 : 3,
        };
      });
      setToc(items);
      if (items[0]) setActiveHeading(items[0].id);

      // 2. Attach click-to-zoom hint on images
      root.querySelectorAll('img').forEach((img) => {
        img.classList.add('axisa-zoomable-img');
        img.title = 'Click to enlarge diagram';
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [page, loading]);

  // Scrollspy for active TOC heading + live reading progress
  useEffect(() => {
    if (!page) return;

    const onScroll = () => {
      const root = articleRef.current;
      if (root) {
        const rect = root.getBoundingClientRect();
        const total = Math.max(1, root.offsetHeight - window.innerHeight * 0.65);
        const passed = Math.max(0, -rect.top + 140);
        setReadProgress(Math.min(1, passed / total));
      }
      setShowTop(window.scrollY > 420);

      if (toc.length > 0) {
        let current = toc[0].id;
        for (const item of toc) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= 150) {
            current = item.id;
          }
        }
        setActiveHeading(current);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [page, toc]);

  // Handle Escape for diagram lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImg(null);
        setMobileTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleArticleClick = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IMG') {
      const img = target as HTMLImageElement;
      if (img.src) {
        setLightboxImg({ src: img.src, alt: img.alt || 'Study diagram' });
      }
    }
  }, []);

  const jumpToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setMobileTocOpen(false);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveHeading(id);
  };

  const toggleStudied = () => {
    const set = getStudiedSet();
    if (set.has(slug)) {
      set.delete(slug);
      setStudied(false);
    } else {
      set.add(slug);
      setStudied(true);
    }
    saveStudiedSet(set);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }).catch(() => {});
  };

  const cycleFont = (dir: -1 | 1) => {
    const order: FontScale[] = ['sm', 'md', 'lg'];
    const idx = order.indexOf(fontScale);
    const next = order[Math.max(0, Math.min(order.length - 1, idx + dir))];
    setFontScale(next);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-obsidian pt-36 pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="h-4 w-32 animate-pulse rounded-full bg-surface-elevated" />
          <div className="mt-5 h-12 w-3/4 animate-pulse rounded-2xl bg-surface-elevated" />
          <div className="mt-4 h-5 w-1/2 animate-pulse rounded-full bg-surface-elevated" />
          <div className="mt-12 space-y-4">
            <div className="h-4 w-full animate-pulse rounded bg-surface" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-surface" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-surface" />
          </div>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-[70vh] bg-obsidian pt-36 pb-24">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-axisa-amber">Page Not Found</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-ink">
            We couldn&apos;t locate this page.
          </h1>
          <p className="mt-4 text-ink-secondary">
            Browse our complete Academic Resources library or return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/resources" className="btn-primary">Browse Resources</Link>
            <Link to="/" className="btn-secondary">Back Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const isStudyPage = ['notes', 'revision-plan', 'assignment', 'sample-paper', 'blog'].includes(page.category);
  const resolvedBackTo =
    backTo ?? (page.category === 'blog' ? '/blog' : page.category === 'core' ? '/' : '/resources');
  const resolvedBackLabel =
    backLabel ??
    (page.category === 'blog'
      ? 'All Blog Articles'
      : page.category === 'core'
        ? 'Back to Home'
        : 'Back to Resources Library');

  const readMins = Math.max(1, Math.round(page.wordCount / 220));
  const kicker =
    page.category === 'blog'
      ? "The Learners' Blog"
      : page.category === 'core'
        ? 'Axisa Academy'
        : `${page.grade} · ${page.subject} · ${page.kind}`;

  const progressPct = Math.round(readProgress * 100);

  return (
    <div className="bg-obsidian">
      {/* Live article reading progress rail right below the top edge */}
      {isStudyPage && (
        <div
          aria-hidden="true"
          className="no-print fixed inset-x-0 top-0 z-95 h-[3px] origin-left bg-gradient-to-r from-axisa-sky via-axisa-amber to-axisa-lime"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      )}

      <PageHero
        kicker={kicker}
        title={page.title}
        subtitle={page.description || page.excerpt}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          <Link
            to={resolvedBackTo}
            className="inline-flex items-center gap-1.5 text-axisa-amber hover:text-axisa-amber-bright"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {resolvedBackLabel}
          </Link>
          <span aria-hidden="true" className="text-hairline-strong">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-axisa-sky" /> {readMins} min read
          </span>
          <span aria-hidden="true" className="text-hairline-strong">•</span>
          <span className="inline-flex items-center gap-1.5">
            {page.category === 'blog' ? (
              <BookOpen className="h-3.5 w-3.5 text-axisa-sky" />
            ) : (
              <FileText className="h-3.5 w-3.5 text-axisa-sky" />
            )}
            {page.wordCount.toLocaleString('en-IN')} words
          </span>
          {studied && isStudyPage && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-axisa-lime/45 bg-axisa-lime/12 px-2.5 py-0.5 text-[0.66rem] font-semibold text-axisa-lime">
              <CheckCircle2 className="h-3 w-3" /> Studied
            </span>
          )}
        </div>
      </PageHero>

      <section className="py-10 sm:py-16">
        <div
          className={`mx-auto px-5 sm:px-8 ${
            focusMode ? 'max-w-4xl' : toc.length > 1 && isStudyPage ? 'max-w-[1340px]' : 'max-w-4xl'
          }`}
        >
          {/* Interactive Reader Toolbar (zero content modification!) */}
          {isStudyPage && (
            <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline-strong bg-surface/95 px-4 py-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                {/* Mobile / Compact TOC trigger */}
                {toc.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-colors ${
                      focusMode ? '' : 'xl:hidden'
                    } border-hairline-strong bg-obsidian text-ink hover:border-axisa-amber hover:text-axisa-amber`}
                  >
                    <List className="h-3.5 w-3.5" /> Sections ({toc.length})
                  </button>
                )}

                {/* Font Size Controls */}
                <div className="inline-flex items-center rounded-full border border-hairline-strong bg-obsidian p-0.5">
                  <button
                    type="button"
                    onClick={() => cycleFont(-1)}
                    disabled={fontScale === 'sm'}
                    aria-label="Decrease text size"
                    className="cursor-pointer rounded-full px-2.5 py-1 font-display text-xs font-semibold text-ink-secondary transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    A−
                  </button>
                  <span className="h-3.5 w-px bg-hairline" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setFontScale('md')}
                    aria-label="Reset text size"
                    className={`cursor-pointer rounded-full px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                      fontScale === 'md' ? 'text-axisa-amber' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    A
                  </button>
                  <span className="h-3.5 w-px bg-hairline" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => cycleFont(1)}
                    disabled={fontScale === 'lg'}
                    aria-label="Increase text size"
                    className="cursor-pointer rounded-full px-2.5 py-1 font-display text-xs font-semibold text-ink-secondary transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    A+
                  </button>
                </div>

                <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted sm:inline">
                  {progressPct}% read
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleStudied}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    studied
                      ? 'border-axisa-lime bg-axisa-lime/15 text-axisa-lime'
                      : 'border-hairline-strong bg-obsidian text-ink-secondary hover:border-axisa-lime/60 hover:text-ink'
                  }`}
                >
                  {studied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  <span>{studied ? 'Marked Studied' : 'Mark Studied'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFocusMode((v) => !v)}
                  title={focusMode ? 'Show sidebar' : 'Focus reading mode'}
                  className={`hidden cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-colors sm:inline-flex ${
                    focusMode
                      ? 'border-axisa-amber bg-axisa-amber/15 text-axisa-amber'
                      : 'border-hairline-strong bg-obsidian text-ink-secondary hover:text-ink'
                  }`}
                >
                  {focusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  <span>{focusMode ? 'Exit Focus' : 'Focus'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Print study notes"
                  title="Print / Save as PDF"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-obsidian text-ink-secondary transition-colors hover:border-axisa-sky hover:text-ink"
                >
                  <Printer className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy link"
                  title={copiedLink ? 'Link copied!' : 'Copy link'}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-obsidian px-2.5 text-ink-secondary transition-colors hover:border-axisa-amber hover:text-axisa-amber"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedLink && <span className="font-mono text-[0.65rem]">Copied</span>}
                </button>
              </div>
            </div>
          )}

          {/* Collapsible Mobile / Focus-mode TOC Panel */}
          <AnimatePresence>
            {mobileTocOpen && toc.length > 1 && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                aria-label="Jump to section"
                className="no-print mb-6 overflow-hidden rounded-2xl border border-hairline-strong bg-surface"
              >
                <div className="p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-axisa-amber">
                      On This Page
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileTocOpen(false)}
                      className="cursor-pointer text-ink-muted hover:text-ink"
                      aria-label="Close sections list"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="max-h-72 space-y-1 overflow-y-auto text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => jumpToHeading(item.id)}
                          className={`w-full cursor-pointer rounded-lg px-3 py-1.5 text-left transition-colors ${
                            item.level === 3 ? 'pl-6 text-xs' : 'font-medium'
                          } ${
                            activeHeading === item.id
                              ? 'bg-axisa-amber/12 text-axisa-amber'
                              : 'text-ink-secondary hover:bg-surface-elevated hover:text-ink'
                          }`}
                        >
                          {item.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Main Grid: Sticky TOC Sidebar + Enhanced Note Card */}
          <div
            className={`grid gap-8 ${
              !focusMode && toc.length > 1 && isStudyPage ? 'xl:grid-cols-12' : ''
            }`}
          >
            {/* Desktop Sticky Table of Contents */}
            {!focusMode && toc.length > 1 && isStudyPage && (
              <aside className="no-print hidden xl:col-span-3 xl:block">
                <div className="sticky top-24 rounded-3xl border border-hairline bg-surface p-5">
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-axisa-amber">
                      On This Page
                    </span>
                    <span className="font-mono text-[0.65rem] text-ink-muted">{progressPct}%</span>
                  </div>

                  {/* Mini progress bar inside TOC */}
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-obsidian">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-axisa-sky to-axisa-amber transition-all duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <nav aria-label="Table of contents" className="mt-4 max-h-[60vh] space-y-1 overflow-y-auto pr-1">
                    {toc.map((item) => {
                      const active = activeHeading === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => jumpToHeading(item.id)}
                          className={`block w-full cursor-pointer rounded-lg border-l-2 px-3 py-1.5 text-left leading-snug transition-colors ${
                            item.level === 3 ? 'pl-5 text-xs' : 'text-[0.82rem] font-medium'
                          } ${
                            active
                              ? 'border-axisa-amber bg-axisa-amber/10 text-ink'
                              : 'border-transparent text-ink-secondary hover:bg-surface-elevated hover:text-ink'
                          }`}
                        >
                          {item.text}
                        </button>
                      );
                    })}
                  </nav>

                  <p className="mt-4 border-t border-hairline pt-3 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-muted">
                    Tip: Click any diagram to zoom
                  </p>
                </div>
              </aside>
            )}

            {/* Main Note Article Card (100% original content preserved untouched!) */}
            <div className={!focusMode && toc.length > 1 && isStudyPage ? 'xl:col-span-9' : ''}>
              <article
                ref={articleRef}
                onClick={handleArticleClick}
                className="axisa-note-card rounded-3xl border border-hairline bg-surface p-6 sm:p-10 md:p-12"
                style={{ fontSize: FONT_SCALE_MAP[fontScale].css }}
              >
                <RichContent html={stripLeadingH1(page.html)} hasMath={page.hasMath} />

                {/* End-of-Note Completion Prompt */}
                {isStudyPage && (
                  <div className="no-print mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-hairline-strong bg-surface-elevated/70 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-display text-base font-semibold text-ink">
                        {studied ? 'You marked this chapter as studied!' : 'Finished reading this note?'}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        Track your revision progress across the entire library.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={toggleStudied}
                      className={`cursor-pointer ${studied ? 'btn-secondary text-xs' : 'btn-primary text-xs'}`}
                    >
                      {studied ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-axisa-lime" /> Studied ✓
                        </>
                      ) : (
                        <>
                          <Circle className="h-4 w-4" /> Mark as Studied
                        </>
                      )}
                    </button>
                  </div>
                )}
              </article>

              {/* Prev / Next Navigation */}
              {(neighbors.prev || neighbors.next) && (
                <div className="no-print mt-8 grid gap-4 sm:grid-cols-2">
                  {neighbors.prev ? (
                    <Link
                      to={neighbors.prev.path}
                      className="group rounded-2xl border border-hairline bg-surface p-5 transition-colors hover:border-axisa-amber/50 hover:bg-surface-elevated"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                        <ArrowLeft className="h-3.5 w-3.5" /> Previous
                      </span>
                      <p className="mt-2 line-clamp-2 font-display text-base font-medium text-ink group-hover:text-axisa-amber">
                        {neighbors.prev.title}
                      </p>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {neighbors.next && (
                    <Link
                      to={neighbors.next.path}
                      className="group rounded-2xl border border-hairline bg-surface p-5 text-right transition-colors hover:border-axisa-amber/50 hover:bg-surface-elevated"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                        Next <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <p className="mt-2 line-clamp-2 font-display text-base font-medium text-ink group-hover:text-axisa-amber">
                        {neighbors.next.title}
                      </p>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-to-Top Floating Button */}
      <AnimatePresence>
        {showTop && isStudyPage && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="no-print fixed bottom-20 right-5 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface/95 text-axisa-amber shadow-lg backdrop-blur-md transition-colors hover:bg-axisa-amber hover:text-[var(--axisa-btn-primary-ink)] md:bottom-6"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Click-to-Enlarge Diagram Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-130 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged diagram view"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close diagram zoom"
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink hover:border-axisa-amber hover:text-axisa-amber"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-full rounded-2xl border border-hairline-strong bg-white p-2 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
