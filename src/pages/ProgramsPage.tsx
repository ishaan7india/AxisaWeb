import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, Check, Sparkles } from 'lucide-react';
import { CONTACT, CRUX_CRASH_COURSE, PROGRAMS } from '../data/axisaData';
import { PageHero, Reveal } from '../components/MotionPrimitives';
import { fetchPageContent, RichContent, stripLeadingH1 } from '../components/RichContent';

export function ProgramsPage() {
  const { hash } = useLocation();
  const [selectedId, setSelectedId] = useState(PROGRAMS[4].id);
  const [newBatchesHtml, setNewBatchesHtml] = useState('');
  const [earlyBirdHtml, setEarlyBirdHtml] = useState('');

  useEffect(() => {
    fetchPageContent('new-batches').then((d) => d && setNewBatchesHtml(stripLeadingH1(d.html)));
    fetchPageContent('early-bird-offer').then((d) => d && setEarlyBirdHtml(stripLeadingH1(d.html)));
  }, []);

  useEffect(() => {
    const target = hash.replace('#', '');
    if (PROGRAMS.some((p) => p.id === target)) {
      setSelectedId(target);
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [hash]);

  const active = PROGRAMS.find((p) => p.id === selectedId) ?? PROGRAMS[4];

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Academic Programmes · 2026–27"
        title="CBSE &amp; IIT Foundation for"
        highlight="Classes 6 to 10."
        subtitle="Structured small-batch coaching aligned with your child's school calendar, reinforced by weekly testing, doorstep homework collection, and transparent zero-admission-fee pricing."
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/admissions" className="btn-primary">
            Register Online <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#fees" className="btn-secondary">
            Fee Matrix
          </a>
          <Link to="/crash-course-and-mock-tests-schedule" className="btn-secondary">
            <Calendar className="h-4 w-4 text-axisa-sky" /> Mock Test Schedule
          </Link>
        </div>
      </PageHero>

      {/* Interactive Class Selector */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-wrap gap-2">
            {PROGRAMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`relative cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  selectedId === p.id
                    ? 'border-axisa-amber bg-axisa-amber text-[var(--axisa-btn-primary-ink)]'
                    : 'border-hairline-strong bg-surface text-ink-secondary hover:border-axisa-amber/60 hover:text-ink'
                }`}
              >
                {p.grade}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid gap-8 rounded-3xl border border-hairline-strong bg-surface p-8 sm:p-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="rounded-full border border-axisa-amber/40 bg-axisa-amber/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-axisa-amber">
                  {active.badge}
                </span>
                <h2 className="mt-4 font-display text-4xl font-semibold text-ink">{active.grade}</h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-axisa-sky">
                  Subjects: {active.subjects.join(' · ')}
                </p>
                <p className="mt-5 max-w-xl text-base leading-[1.75] text-ink-secondary">{active.summary}</p>
                <ul className="mt-7 space-y-3">
                  {active.focusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-ink-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-axisa-lime" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface-elevated/55 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                    Fee Options · No Admission Fee
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-baseline justify-between border-b border-hairline pb-4">
                      <span className="text-sm text-ink-secondary">One-Time (Full Session)</span>
                      <span className="font-display text-2xl font-semibold text-axisa-amber">{active.fees.oneTime}</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b border-hairline pb-4">
                      <span className="text-sm text-ink-secondary">Installment Plan</span>
                      <span className="font-display text-xl font-semibold text-ink">{active.fees.installment}</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-ink-secondary">Monthly Plan</span>
                      <span className="font-display text-xl font-semibold text-ink">{active.fees.monthly}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 space-y-3">
                  <Link to={`/admissions?class=${encodeURIComponent(active.grade)}`} className="btn-primary w-full">
                    Enrol for {active.grade} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full text-xs">
                    Ask About Batch Timings on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Complete Fee Matrix */}
      <section id="fees" className="scroll-mt-28 border-t border-hairline bg-stage py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker">Transparent Pricing</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold text-ink">
                Fee Structure (Classes 6–10)
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-axisa-lime">
              Zero separate admission fee
            </p>
          </Reveal>

          {/* Mobile Stacked Fee Cards */}
          <div className="mt-8 space-y-4 md:hidden">
            {PROGRAMS.map((p) => (
              <div
                key={p.id}
                className={`rounded-2xl border p-5 ${
                  p.highlight ? 'border-axisa-amber/45 bg-axisa-amber/[0.05]' : 'border-hairline bg-surface'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-hairline pb-3">
                  <span className="font-display text-xl font-semibold text-ink">{p.grade}</span>
                  <span className="font-display text-xl font-semibold text-axisa-amber">{p.fees.oneTime}</span>
                </div>
                <p className="mt-3 text-xs text-ink-muted">{p.subjects.join(', ')}</p>
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-hairline pt-3 text-xs">
                  <div>
                    <span className="block text-ink-muted">Installment</span>
                    <span className="mt-0.5 block font-medium text-ink">{p.fees.installment}</span>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Monthly</span>
                    <span className="mt-0.5 block font-medium text-ink">{p.fees.monthly}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Fee Table */}
          <Reveal delay={0.1} className="mt-10 hidden overflow-x-auto rounded-3xl border border-hairline bg-surface md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                  <th className="whitespace-nowrap px-6 py-5 font-medium">Class</th>
                  <th className="px-6 py-5 font-medium">Subjects Covered</th>
                  <th className="whitespace-nowrap px-6 py-5 font-medium">One-Time (Full Session)</th>
                  <th className="whitespace-nowrap px-6 py-5 font-medium">Installment Plan</th>
                  <th className="whitespace-nowrap px-6 py-5 font-medium">Monthly Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-sm">
                {PROGRAMS.map((p) => (
                  <tr key={p.id} className={`transition-colors hover:bg-surface-elevated/50 ${p.highlight ? 'bg-axisa-amber/[0.04]' : ''}`}>
                    <td className="whitespace-nowrap px-6 py-5 font-display text-lg font-semibold text-ink">{p.grade}</td>
                    <td className="px-6 py-5 text-ink-secondary">{p.subjects.join(', ')}</td>
                    <td className="whitespace-nowrap px-6 py-5 font-display text-lg font-semibold text-axisa-amber">{p.fees.oneTime}</td>
                    <td className="whitespace-nowrap px-6 py-5 text-ink">{p.fees.installment}</td>
                    <td className="whitespace-nowrap px-6 py-5 text-ink-secondary">{p.fees.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <p className="mt-5 text-xs leading-relaxed text-ink-muted">
            No-cost EMI available on select credit &amp; debit cards for one-time payments. See our{' '}
            <Link to="/policies#refund" className="text-axisa-sky underline">Fee Refund Policy</Link> or{' '}
            <Link to="/cab-charges" className="text-axisa-sky underline">Cab Service Charges</Link>.
          </p>
        </div>
      </section>

      {/* Early Bird Offer 2026-27 (Clean Typographic Editorial Banner) */}
      {earlyBirdHtml && (
        <section id="early-bird" className="scroll-mt-28 border-t border-hairline py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <p className="section-kicker">Early Bird Offer 2026–27</p>
              <div className="relative mt-5 overflow-hidden rounded-3xl border border-axisa-amber/35 bg-surface">
                {/* Editorial Typographic Header — replaces old AI-generated banner */}
                <div className="relative overflow-hidden border-b border-hairline bg-stage px-7 py-12 sm:px-11 sm:py-14">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 axis-grid-fine opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-axisa-amber/15 blur-3xl"
                  />
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-axisa-lime/40 bg-axisa-lime/12 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-axisa-lime">
                        <span className="h-1.5 w-1.5 rounded-full bg-axisa-lime" aria-hidden="true" />
                        Admissions Open
                      </span>
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                        Classes 6–10 &middot; CBSE + IIT Foundation
                      </span>
                    </div>
                    <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.06] text-ink">
                      Secure your child&apos;s seat for{' '}
                      <span className="text-axisa-amber">2026–27.</span>
                    </h2>
                    <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        'No Fee Hike',
                        'Free Revision Classes',
                        'Free Mock Tests',
                        'Priority Batch Slot',
                      ].map((perk) => (
                        <div
                          key={perk}
                          className="rounded-xl border border-hairline-strong bg-surface/80 px-3.5 py-2.5 text-xs font-semibold text-ink"
                        >
                          {perk}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-11">
                  <RichContent html={earlyBirdHtml} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* CRUX Crash Course */}
      <section id="crux" className="scroll-mt-28 border-t border-hairline bg-stage py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-surface p-8 sm:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-axisa-amber/15 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                  <Sparkles className="h-3.5 w-3.5" /> Special Board Program
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">{CRUX_CRASH_COURSE.title}</h2>
                <p className="mt-2 text-base text-ink-secondary">{CRUX_CRASH_COURSE.subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {CRUX_CRASH_COURSE.modes.map((m) => (
                    <span key={m} className="rounded-full border border-axisa-sky/35 bg-axisa-sky/10 px-3.5 py-1 font-mono text-[0.68rem] text-axisa-sky">
                      {m}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/crux" className="btn-primary">
                    Full CRUX 2026–27 Details <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/crash-course-and-mock-tests-schedule" className="btn-secondary">
                    Mock Test Schedule
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-3">
                  {CRUX_CRASH_COURSE.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-axisa-amber" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full New Batches Details */}
      {newBatchesHtml && (
        <section className="border-t border-hairline py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <p className="section-kicker">Complete Batch Details · axisa.in/new-batches</p>
              <div className="mt-5 rounded-3xl border border-hairline bg-surface p-7 sm:p-11">
                <RichContent html={newBatchesHtml} />
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
