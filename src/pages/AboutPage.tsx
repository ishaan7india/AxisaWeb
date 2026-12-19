import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FOUNDER, KEY_STATS, PILLARS } from '../data/axisaData';
import { PageHero, Reveal } from '../components/MotionPrimitives';
import { fetchPageContent, RichContent, stripLeadingH1 } from '../components/RichContent';
import { publicUrl } from '../publicUrl';

export function AboutPage() {
  const [aboutHtml, setAboutHtml] = useState<string>('');
  const [logoHtml, setLogoHtml] = useState<string>('');

  useEffect(() => {
    fetchPageContent('about').then((d) => d && setAboutHtml(stripLeadingH1(d.html)));
    fetchPageContent('about-axisa-logo').then((d) => d && setLogoHtml(stripLeadingH1(d.html)));
  }, []);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="About Axisa Academy · Since January 1995"
        title="About our rebellion to"
        highlight="add value to academics."
        subtitle="Axisa Academy is the collective effort to develop a genuine thought process in students — seeing, observing, formulating, thinking, rethinking, and delivering."
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/3p-learning-system" className="btn-primary">
            Explore 3P System <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/reviews" className="btn-secondary">
            Read 18 Google Reviews
          </Link>
        </div>
      </PageHero>

      {/* Metrics Ribbon */}
      <section className="border-b border-hairline bg-surface/40">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 divide-x divide-y divide-hairline lg:grid-cols-4 lg:divide-y-0">
          {KEY_STATS.map((s) => (
            <div key={s.label} className="px-6 py-8 sm:px-8">
              <p className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                {s.decimals > 0 ? s.value.toFixed(s.decimals) : s.value.toLocaleString('en-IN')}
                {s.suffix}
              </p>
              <p className="mt-2 text-sm text-ink-secondary">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Full Authentic About Essay from axisa.in/about */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="section-kicker">Full Manifesto · axisa.in/about</p>
            <article className="mt-6 rounded-3xl border border-hairline bg-surface p-7 sm:p-11">
              {aboutHtml ? (
                <RichContent html={aboutHtml} />
              ) : (
                <div className="space-y-4">
                  <div className="h-4 w-full animate-pulse rounded bg-surface-elevated" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-surface-elevated" />
                  <div className="h-4 w-4/6 animate-pulse rounded bg-surface-elevated" />
                </div>
              )}
            </article>
          </Reveal>
        </div>
      </section>

      {/* About Our Logo — Official Meaning from axisa.in/about-axisa-logo */}
      <section id="our-logo" className="scroll-mt-28 border-y border-hairline bg-stage py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <p className="section-kicker">About Our Logo</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] text-ink">
              Not just an identity mark — <span className="text-axisa-amber">it&apos;s an expression.</span>
            </h2>
            <p className="mt-5 text-base leading-[1.78] text-ink-secondary">
              The Axisa logo consists of <strong className="text-ink">two &ldquo;A&rsquo;s&rdquo;</strong>.
              The smaller &lsquo;A&rsquo; indicates <strong className="text-ink">entry</strong> into
              the Axisa Academy system; the larger &lsquo;A&rsquo; indicates{' '}
              <strong className="text-ink">exit</strong> into a world of higher education and a
              strong career. The <strong className="text-ink">slanted bar</strong> represents
              progress — the <em>Axis of Academics</em> — and the two different-sized dots represent
              the transformation in thought process and academic growth.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="flex flex-col justify-between rounded-3xl border border-hairline-strong bg-obsidian p-10">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">
                Primary Dark Surface &middot; Illuminated Mark
              </span>
              <div className="my-14 flex justify-center">
                <img
                  src={publicUrl('assets/axisa-logo.png')}
                  alt="Axisa Academy official logo on dark background"
                  width={1436}
                  height={312}
                  className="axisa-logo-light h-14 w-auto object-contain sm:h-16"
                />
              </div>
              <p className="border-t border-hairline pt-4 font-mono text-[0.68rem] text-ink-muted">
                Supplied master preserved at exact 1436×312 ratio (4.60:1)
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-between rounded-3xl border border-hairline bg-[#f4f7fb] p-10">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#304769]">
                Original Brand Navy &middot; Light Surface
              </span>
              <div className="my-14 flex justify-center">
                <img
                  src={publicUrl('assets/axisa-logo.png')}
                  alt="Axisa Academy official original logo on light background"
                  width={1436}
                  height={312}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </div>
              <p className="border-t border-[#304769]/15 pt-4 font-mono text-[0.68rem] text-[#304769]/75">
                &ldquo;Axisa&rdquo; and the AX logo are registered trademarks.
              </p>
            </Reveal>
          </div>

          {logoHtml && (
            <Reveal delay={0.12} className="mt-8 rounded-3xl border border-hairline bg-surface p-7 sm:p-9">
              <RichContent html={logoHtml} />
            </Reveal>
          )}

          {/* Brand Palette Swatches */}
          <Reveal delay={0.14} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { name: 'Brand Navy', hex: '#304769', note: 'Trust & structure' },
              { name: 'Axisa Amber', hex: '#FFA600', note: 'Clarity & action' },
              { name: 'Precision Sky', hex: '#5DACEF', note: 'Logic & inquiry' },
              { name: 'Progress Lime', hex: '#A2D01A', note: 'Growth & mastery' },
            ].map((sw) => (
              <div key={sw.hex} className="rounded-2xl border border-hairline bg-surface p-4">
                <div className="h-12 w-full rounded-xl" style={{ backgroundColor: sw.hex }} />
                <p className="mt-3 font-display text-sm font-semibold text-ink">{sw.name}</p>
                <p className="font-mono text-[0.68rem] text-ink-muted">
                  {sw.hex} &middot; {sw.note}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal>
            <p className="section-kicker">Teaching Methodology</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold text-ink">
              Six commitments behind every batch.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.index} className="bg-surface p-8">
                <span className="font-mono text-xs text-axisa-amber">{p.index}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-hairline bg-surface/35 py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="rounded-3xl border border-hairline-strong bg-surface p-8 sm:p-12">
            <p className="section-kicker">Leadership</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
              {FOUNDER.name}
            </h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-axisa-sky">
              {FOUNDER.role}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-[1.78] text-ink-secondary">
              {FOUNDER.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {FOUNDER.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:border-axisa-amber hover:text-axisa-amber"
                >
                  {l.label} <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
