import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Search } from 'lucide-react';
import { PageHero } from '../components/MotionPrimitives';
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

const CATEGORIES = [
  { id: 'all', label: 'All Library' },
  { id: 'notes', label: 'Lecture Notes & HW' },
  { id: 'sample-paper', label: 'Sample Papers' },
  { id: 'revision-plan', label: '14-Day Revision Plans' },
  { id: 'assignment', label: 'Assignments' },
  { id: 'blog', label: 'Blog Articles' },
] as const;

const GRADES = ['All', 'Class 10', 'Class 9', 'Class 8', 'Class 7', 'Class 6'] as const;
const SUBJECTS = ['All', 'Science', 'Maths'] as const;

export function ResourcesPage() {
  const [items, setItems] = useState<ManifestItem[]>([]);
  const [cat, setCat] = useState<string>('all');
  const [grade, setGrade] = useState<string>('All');
  const [subject, setSubject] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [studiedSlugs, setStudiedSlugs] = useState<Set<string>>(() => {
    try {
      const raw = window.localStorage.getItem('axisa-studied-notes');
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    const sync = () => {
      try {
        const raw = window.localStorage.getItem('axisa-studied-notes');
        setStudiedSlugs(raw ? new Set(JSON.parse(raw) as string[]) : new Set());
      } catch {
        // ignore
      }
    };
    window.addEventListener('focus', sync);
    return () => window.removeEventListener('focus', sync);
  }, []);

  useEffect(() => {
    fetch(publicUrl('content/manifest.json'))
      .then((r) => r.json())
      .then((all: ManifestItem[]) => {
        setItems(
          all.filter((m) =>
            ['notes', 'sample-paper', 'revision-plan', 'assignment', 'blog'].includes(m.category),
          ),
        );
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (grade !== 'All' && item.grade !== grade) return false;
      if (subject !== 'All' && item.subject !== subject) return false;
      if (q && !`${item.title} ${item.grade} ${item.subject} ${item.kind} ${item.path}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, cat, grade, subject, query]);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Complete Built-In Academic Library"
        title="Notes, Sample Papers,"
        highlight="Plans & Articles."
        subtitle="Every lecture note, homework sheet, answer key, CBSE sample paper (2024–27), 14-day revision plan (Classes 6–9), and article — rebuilt natively inside this app with zero external redirects."
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/gk-current-affairs-revision" className="btn-primary">
            Open GK &amp; Current Affairs Quiz <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/blog" className="btn-secondary">
            <BookOpen className="h-4 w-4 text-axisa-sky" /> Learners&apos; Blog
          </Link>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  cat === c.id
                    ? 'border-axisa-amber bg-axisa-amber font-semibold text-[var(--axisa-btn-primary-ink)]'
                    : 'border-hairline-strong bg-surface text-ink-secondary hover:text-ink'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Sub-filters & Search */}
          <div className="mt-5 flex flex-col gap-4 rounded-3xl border border-hairline bg-surface p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[0.7rem] transition-colors ${
                    grade === g
                      ? 'border-axisa-sky bg-axisa-sky font-semibold text-[var(--axisa-btn-primary-ink)]'
                      : 'border-hairline-strong bg-obsidian text-ink-secondary hover:text-ink'
                  }`}
                >
                  {g}
                </button>
              ))}
              <span className="mx-1 hidden h-4 w-px bg-hairline sm:inline-block" aria-hidden="true" />
              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubject(s)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[0.7rem] transition-colors ${
                    subject === s
                      ? 'border-axisa-lime bg-axisa-lime font-semibold text-[var(--axisa-btn-primary-ink)]'
                      : 'border-hairline-strong bg-obsidian text-ink-secondary hover:text-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <label className="relative block w-full lg:w-72">
              <span className="sr-only">Search academic library</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapters, lectures, papers…"
                className="w-full rounded-full border border-hairline-strong bg-obsidian py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
              />
            </label>
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Showing {filtered.length} of {items.length} built-in pages
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 transition-all hover:border-axisa-amber/45 hover:bg-surface-elevated"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-hairline-strong px-2.5 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-axisa-sky">
                      {item.grade} &middot; {item.subject}
                    </span>
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-axisa-amber">
                      {item.category === 'blog' ? 'Blog' : item.kind}
                    </span>
                  </div>
                  <h2 className="mt-4 line-clamp-2 font-display text-lg font-medium leading-snug text-ink group-hover:text-axisa-amber">
                    {item.title}
                  </h2>
                </div>
                  <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3 text-xs text-ink-muted">
                    {studiedSlugs.has(item.slug) ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-axisa-lime">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Studied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5" /> Read Inside App
                      </span>
                    )}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:text-axisa-amber" />
                  </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
