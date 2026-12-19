import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Star, X } from 'lucide-react';
import { RESULTS_HIGHLIGHTS } from '../data/axisaData';
import { AnimatedCounter, PageHero, Reveal } from '../components/MotionPrimitives';
import { publicUrl } from '../publicUrl';

interface AchieverYearData {
  slug: string;
  heading: string;
  highlights: string[];
  images: { src: string; alt: string }[];
}

interface ReviewItem {
  author: string;
  avatar: string;
  date: string;
  rating: number;
  body: string;
}

const TABS = [
  { key: 'achievers', label: 'All Highlights' },
  { key: 'achievers-2024', label: '2024' },
  { key: 'achievers-2023', label: '2023' },
  { key: 'achievers-2022', label: '2022' },
  { key: 'achievers-2021', label: '2021' },
  { key: 'achievers-2020', label: '2020' },
  { key: 'achievers-2019', label: '2019' },
  { key: 'achievers-2018', label: '2018' },
];

export function AchieversPage() {
  const [params, setParams] = useSearchParams();
  const initialYear = params.get('year');
  const initialKey = initialYear ? `achievers-${initialYear}` : 'achievers-2024';

  const [activeKey, setActiveKey] = useState(
    TABS.some((t) => t.key === initialKey) ? initialKey : 'achievers-2024',
  );
  const [data, setData] = useState<Record<string, AchieverYearData>>({});
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    fetch(publicUrl('content/achievers-data.json'))
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {});
    fetch(publicUrl('content/reviews-data.json'))
      .then((r) => r.json())
      .then((r) => setReviews(r))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = data[activeKey];
  const selectTab = (key: string) => {
    setActiveKey(key);
    if (key === 'achievers') setParams({});
    else setParams({ year: key.replace('achievers-', '') });
  };

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Results & Real Reviews"
        title="Consistent excellence,"
        highlight="year after year."
        subtitle="Real student scorecards and Board toppers from 2018 to 2024, alongside 18 verified 5-star Google reviews from Bokaro families and alumni."
      />

      {/* Cumulative Outcomes */}
      <section className="border-b border-hairline bg-stage py-20">
        <div className="mx-auto grid max-w-[1360px] gap-6 px-5 sm:px-8 md:grid-cols-3">
          {RESULTS_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="rounded-3xl border border-hairline bg-surface p-8 sm:p-10">
              <p className="font-display text-5xl font-semibold text-axisa-amber sm:text-6xl">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-4 text-base text-ink-secondary">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Yearly Achievers Scorecard Gallery */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal>
            <p className="section-kicker">Verified Honour Roll · 2018 – 2024</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Star Achievers in AISSE (Class 10 Boards)
            </h2>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => selectTab(t.key)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs transition-colors sm:px-5 ${
                  activeKey === t.key
                    ? 'border-axisa-amber bg-axisa-amber font-semibold text-[var(--axisa-btn-primary-ink)]'
                    : 'border-hairline-strong bg-surface text-ink-secondary hover:border-axisa-amber hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {current ? (
            <div className="mt-10">
              {/* Topper Highlights */}
              {current.highlights.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-3">
                  {current.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-2 rounded-2xl border border-axisa-amber/35 bg-axisa-amber/10 px-4 py-2 text-sm font-medium text-ink"
                    >
                      <Award className="h-4 w-4 shrink-0 text-axisa-amber" />
                      {hl}
                    </span>
                  ))}
                </div>
              )}

              <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Showing {current.images.length} student scorecard{current.images.length === 1 ? '' : 's'} — click any image to enlarge
              </p>

              {/* Real Student Scorecard Full-Frame Grid (zero cropping!) */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {current.images.map((img, i) => (
                  <button
                    key={`${activeKey}-${i}`}
                    type="button"
                    onClick={() => setLightbox(img)}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-surface p-2.5 transition-all hover:border-axisa-amber/60 hover:bg-surface-elevated"
                  >
                    <div className="overflow-hidden rounded-xl bg-white">
                      <img
                        src={publicUrl(img.src)}
                        alt={img.alt || `Axisa Academy achiever scorecard ${activeKey}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[16/9] animate-pulse rounded-2xl bg-surface" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal for Scorecards */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-120 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged achiever scorecard"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink hover:border-axisa-amber hover:text-axisa-amber"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              src={publicUrl(lightbox.src)}
              alt={lightbox.alt || 'Axisa Academy achiever scorecard'}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl border border-hairline-strong bg-obsidian object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ALL Real Google Reviews from axisa.in/reviews */}
      <section id="reviews" className="scroll-mt-28 border-t border-hairline bg-surface/35 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Verified Google Reviews</p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
                4.9 out of 5 Stars in Google Reviews.
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                All {reviews.length} featured verbatim reviews rebuilt directly from axisa.in/reviews.
              </p>
            </div>
            <Link to="/admissions" className="btn-primary shrink-0">
              Book a Counselling Visit
            </Link>
          </Reveal>

          <div className="mt-12 columns-1 gap-5 space-y-5 md:columns-2 lg:columns-3">
            {reviews.map((rev, i) => (
              <div
                key={`${rev.author}-${i}`}
                className="break-inside-avoid rounded-3xl border border-hairline bg-surface p-7"
              >
                <div className="flex items-center gap-3.5">
                  {rev.avatar ? (
                    <img
                      src={publicUrl(rev.avatar)}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full border border-hairline-strong object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-axisa-amber/40 bg-axisa-navy/40 font-display text-sm font-semibold text-axisa-amber">
                      {rev.author.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">{rev.author}</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <span className="flex items-center gap-0.5 text-axisa-amber" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: Math.round(rev.rating) }).map((_, si) => (
                          <Star key={si} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                      {rev.date && (
                        <span className="font-mono text-[0.65rem] text-ink-muted">{rev.date}</span>
                      )}
                    </div>
                  </div>
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-[1.72] text-ink-secondary">
                  {rev.body}
                </p>
                <p className="mt-5 border-t border-hairline pt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted">
                  Verified Google Review
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
