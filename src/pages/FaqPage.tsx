import { useEffect, useState } from 'react';
import { publicUrl } from '../publicUrl';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Search } from 'lucide-react';
import { CONTACT } from '../data/axisaData';
import { PageHero } from '../components/MotionPrimitives';

interface FaqItem {
  q: string;
  a: string;
}

export function FaqPage() {
  const [items, setItems] = useState<FaqItem[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch(publicUrl('content/faq-data.json'))
      .then((r) => r.json())
      .then((d: FaqItem[]) => setItems(d))
      .catch(() => {});
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(q))
    : items;

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Support & Clarity · 21 Official Answers"
        title="Frequently Asked"
        highlight="Questions."
        subtitle="Direct, honest answers to every question parents and students ask — rebuilt completely from Axisa Academy's official FAQ."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <label className="relative mb-10 block w-full">
            <span className="sr-only">Search FAQs</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (faculty, batch size, homework, mock tests, cab, 3P)…"
              className="w-full rounded-full border border-hairline-strong bg-surface py-3 pl-11 pr-5 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
            />
          </label>

          {items.length === 0 ? (
            <div className="space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-surface" />
              ))}
            </div>
          ) : (
            <div className="axisa-accordion border-t border-hairline">
              {filtered.map((item, idx) => (
                <details key={item.q} open={idx === 0 && !q}>
                  <summary>
                    <span className="acc-marker" aria-hidden="true">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <span>{item.q}</span>
                  </summary>
                  <div className="acc-body">{item.a}</div>
                </details>
              ))}
              {filtered.length === 0 && (
                <p className="py-10 text-center text-sm text-ink-muted">
                  No FAQs matched &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          )}

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-hairline-strong bg-surface p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Still have a question?
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Email <a href={CONTACT.emailHref} className="text-axisa-sky underline">{CONTACT.email}</a>, call {CONTACT.phonePrimary}, or message on WhatsApp.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
