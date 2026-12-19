import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PageHero } from '../components/MotionPrimitives';
import { fetchPageContent, RichContent, stripLeadingH1 } from '../components/RichContent';

const TABS = [
  { id: 'refund', slug: 'fee-refund-policy', label: 'Fee Refund Policy' },
  { id: 'privacy', slug: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms', slug: 'terms-and-conditions', label: 'Terms & Conditions' },
] as const;

export function PoliciesPage() {
  const { hash, pathname } = useLocation();
  const [active, setActive] = useState<'refund' | 'privacy' | 'terms'>(() => {
    if (pathname.includes('privacy')) return 'privacy';
    if (pathname.includes('terms')) return 'terms';
    return 'refund';
  });
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const clean = hash.replace('#', '');
    if (clean === 'refund' || clean === 'privacy' || clean === 'terms') {
      setActive(clean);
    } else if (pathname.includes('privacy')) {
      setActive('privacy');
    } else if (pathname.includes('terms')) {
      setActive('terms');
    } else if (pathname.includes('refund')) {
      setActive('refund');
    }
  }, [hash, pathname]);

  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  useEffect(() => {
    if (content[current.slug]) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchPageContent(current.slug).then((d) => {
      if (d) {
        setContent((prev) => ({ ...prev, [current.slug]: stripLeadingH1(d.html) }));
      }
      setLoading(false);
    });
  }, [current.slug, content]);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Institutional Governance"
        title="Policies &"
        highlight="Legal Documents."
        subtitle="Complete, verbatim Fee Refund Policy, Privacy Policy, and Terms & Conditions rebuilt directly inside our redesigned site."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={`cursor-pointer rounded-full border px-5 py-2 font-mono text-xs transition-colors ${
                  active === t.id
                    ? 'border-axisa-amber bg-axisa-amber font-semibold text-[var(--axisa-btn-primary-ink)]'
                    : 'border-hairline-strong bg-surface text-ink-secondary hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <article
            id={current.id}
            className="mt-8 rounded-3xl border border-hairline-strong bg-surface p-7 sm:p-11"
          >
            {loading ? (
              <div className="space-y-4">
                <div className="h-6 w-1/2 animate-pulse rounded bg-surface-elevated" />
                <div className="h-4 w-full animate-pulse rounded bg-surface-elevated" />
                <div className="h-4 w-11/12 animate-pulse rounded bg-surface-elevated" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-surface-elevated" />
              </div>
            ) : (
              <RichContent html={content[current.slug] || '<p>Policy document unavailable.</p>'} />
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
