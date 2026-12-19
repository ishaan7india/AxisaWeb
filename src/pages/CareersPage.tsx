import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { CONTACT } from '../data/axisaData';
import { PageHero, Reveal } from '../components/MotionPrimitives';
import { fetchPageContent, RichContent, stripLeadingH1 } from '../components/RichContent';

export function CareersPage() {
  const [jobsHtml, setJobsHtml] = useState('');
  const [jobsListHtml, setJobsListHtml] = useState('');

  useEffect(() => {
    fetchPageContent('jobs').then((d) => d && setJobsHtml(stripLeadingH1(d.html)));
    fetchPageContent('axisa-jobs-list').then((d) => d && setJobsListHtml(stripLeadingH1(d.html)));
  }, []);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Careers · Team Axisa"
        title="Join the Academic"
        highlight="Revolution."
        subtitle="At Axisa, our mission is to make learning a habit in life — not only for our students, but also for our team."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-5 sm:px-8">
          {jobsHtml && (
            <Reveal className="rounded-3xl border border-hairline bg-surface p-7 sm:p-11">
              <p className="section-kicker mb-5">Our Culture</p>
              <RichContent html={jobsHtml} />
            </Reveal>
          )}

          {jobsListHtml && (
            <Reveal delay={0.08} className="rounded-3xl border border-hairline-strong bg-surface p-7 sm:p-11">
              <p className="section-kicker mb-5">Open Positions</p>
              <RichContent html={jobsListHtml} />
            </Reveal>
          )}

          <Reveal delay={0.12} className="flex flex-col justify-between gap-6 rounded-3xl border border-axisa-amber/35 bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-axisa-amber">
                How to Apply
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                Send your CV &amp; a brief note.
              </h3>
              <p className="mt-2 max-w-xl text-sm text-ink-secondary">
                Share your experience, subject interest, and availability with {CONTACT.email}.
              </p>
            </div>
            <a
              href={`mailto:${CONTACT.email}?subject=Career%20Application%20—%20Axisa%20Academy`}
              className="btn-primary shrink-0"
            >
              <Mail className="h-4 w-4" /> Email CV
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
