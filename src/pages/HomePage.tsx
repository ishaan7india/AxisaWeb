import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Quote,
} from 'lucide-react';
import {
  ACHIEVERS_YEARS,
  CONTACT,
  FAQ_ITEMS,
  FOUNDER,
  KEY_STATS,
  PILLARS,
  PROGRAMS,
  RESULTS_HIGHLIGHTS,
  REVIEW_THEMES,
} from '../data/axisaData';
import { AnimatedCounter, Reveal } from '../components/MotionPrimitives';
import { ThreePInteractive } from '../components/ThreePInteractive';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroReticleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroReticleOpacity = useTransform(scrollYProgress, [0, 0.9], [0.5, 0.08]);

  return (
    <div className="bg-obsidian">
      {/* =====================================================================
          1. CINEMATIC HERO
      ===================================================================== */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-hairline pt-28 pb-16 sm:pt-32"
      >
        {/* Subtle coordinate axis grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 axis-grid-bg opacity-55"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 78% at 62% 45%, black 10%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 78% at 62% 45%, black 10%, transparent 78%)',
          }}
        />

        {/* Deep Brand Navy + Warm Amber Ambient Light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[8%] h-[34rem] w-[34rem] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(48,71,105,0.6) 0%, rgba(93,172,239,0.16) 45%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[5%] h-[22rem] w-[28rem] rounded-full blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,166,0,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Subtle geometric Axis Reticle with scroll parallax */}
        <motion.div
          aria-hidden="true"
          style={{ y: heroReticleY, opacity: heroReticleOpacity }}
          className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 lg:block xl:-right-8"
        >
          <svg viewBox="0 0 560 560" className="h-[34rem] w-[34rem] xl:h-[40rem] xl:w-[40rem]" fill="none">
            <circle cx="280" cy="280" r="245" stroke="rgba(244,247,251,0.1)" strokeDasharray="4 10" />
            <circle cx="280" cy="280" r="185" stroke="rgba(93,172,239,0.22)" />
            <circle cx="280" cy="280" r="118" stroke="rgba(255,166,0,0.2)" />
            <line x1="280" y1="0" x2="280" y2="560" stroke="rgba(244,247,251,0.08)" />
            <line x1="0" y1="280" x2="560" y2="280" stroke="rgba(244,247,251,0.08)" />
            <circle cx="280" cy="95" r="3.5" fill="#ffa600" />
            <circle cx="465" cy="280" r="3.5" fill="#5dacef" />
            <circle cx="280" cy="398" r="2.5" fill="#a2d01a" />
          </svg>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            {/* Left Main Headline Block */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-hairline-strong bg-surface/75 px-4 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-secondary backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-axisa-lime shadow-[0_0_8px_#a2d01a]"
                />
                <span>{CONTACT.sessionAnnouncement}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 font-display text-[clamp(2.8rem,6.8vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
              >
                Understand deeply.
                <br />
                <span className="text-axisa-amber">Perform</span> decisively.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg"
              >
                CBSE Coaching &amp; IIT Foundation for <strong className="font-semibold text-ink">Classes 6 to 10</strong> in Bokaro.
                Axisa Academy complements school learning through our proven{' '}
                <strong className="font-semibold text-ink">3P Learning System</strong> — building
                real understanding, daily discipline, and lasting confidence in Maths &amp; Science.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <Link to="/admissions" className="btn-primary">
                  <span>Register Online</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="h-4 w-4 text-axisa-lime" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a href={CONTACT.phonePrimaryHref} className="btn-secondary">
                  <Phone className="h-4 w-4 text-axisa-sky" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </motion.div>
            </div>

            {/* Right Architectural Summary Column */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="rounded-3xl border border-hairline-strong bg-surface/72 p-6 backdrop-blur-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-axisa-amber">
                    Why Axisa Works
                  </span>
                  <span className="font-mono text-[0.68rem] text-ink-muted">EST. 1995</span>
                </div>

                <ul className="mt-5 space-y-4 text-sm text-ink-secondary">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 font-mono text-xs text-axisa-sky">01</span>
                    <div>
                      <p className="font-medium text-ink">Small Batch Teaching</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Limited seats per batch for genuine individual attention.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 font-mono text-xs text-axisa-amber">02</span>
                    <div>
                      <p className="font-medium text-ink">Doorstep Homework &amp; Weekly Tests</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Consistent daily practice paired with measurable tracking.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 font-mono text-xs text-axisa-lime">03</span>
                    <div>
                      <p className="font-medium text-ink">Structured 3P Learning System</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Perceive &rarr; Practice &rarr; Perform across every chapter.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex items-baseline justify-between border-t border-hairline pt-5">
                  <div>
                    <p className="font-display text-3xl font-semibold text-ink">30+</p>
                    <p className="text-xs text-ink-muted">Years of Academic Excellence</p>
                  </div>
                  <Link
                    to="/programs"
                    className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-axisa-amber hover:text-axisa-amber-bright"
                  >
                    Programs <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. TRUST METRICS LEDGER (Animated Counters)
      ===================================================================== */}
      <section className="border-b border-hairline bg-surface/40">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 divide-x divide-y divide-hairline lg:grid-cols-4 lg:divide-y-0">
          {KEY_STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.06}
              y={14}
              className="px-6 py-8 sm:px-8 sm:py-10"
            >
              <p className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-none text-ink">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2.5 text-sm font-medium text-ink-secondary">{stat.label}</p>
              <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                {stat.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================================
          3. LEARNING PHILOSOPHY MANIFESTO
      ===================================================================== */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <p className="section-kicker">Learning Philosophy</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-ink">
                Not another coaching factory.
              </h2>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Observe &middot; Question &middot; Understand
              </p>
            </Reveal>

            <Reveal delay={0.1} className="space-y-6 lg:col-span-8">
              <p className="font-display text-[clamp(1.35rem,2.4vw,2.05rem)] font-normal leading-[1.42] tracking-[-0.015em] text-ink">
                &ldquo;Every parent wants their child to truly understand what they learn. Every
                student wishes studies felt clear, structured, and manageable.&rdquo;
              </p>
              <div className="grid gap-6 border-t border-hairline pt-7 text-[0.98rem] leading-[1.75] text-ink-secondary sm:grid-cols-2">
                <p>
                  Most students do not struggle because they lack ability — they struggle when
                  concepts are hurried, doubts go unasked, and practice happens only the night
                  before an exam.
                </p>
                <p>
                  At Axisa Academy, we slow down where ideas matter most. We align tightly with
                  school learning, cultivate curiosity in Maths and Science, and replace pressure
                  with calm, repeatable habits.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 border-b border-axisa-amber/60 pb-1 text-sm font-semibold text-ink transition-colors hover:border-axisa-amber hover:text-axisa-amber"
                >
                  <span>Read our story &amp; logo philosophy</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE 3P LEARNING SYSTEM (Centerpiece!)
      ===================================================================== */}
      <section className="relative border-y border-hairline bg-stage py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Signature Methodology</p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.04] text-ink">
                The <span className="text-axisa-amber">3P</span> Learning System
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              Three connected disciplines that transform classroom listening into independent
              understanding, daily consistency, and confident examination performance.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ThreePInteractive compact />
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          5. WHY PARENTS CHOOSE AXISA (Architectural Hairline Grid)
      ===================================================================== */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="section-kicker">The Axisa System</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] text-ink">
              More than coaching — a complete academic support system.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <Reveal
                key={pillar.index}
                delay={(i % 3) * 0.06}
                className="group relative bg-surface/90 p-7 transition-colors duration-300 hover:bg-surface-elevated sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.16em] text-axisa-amber">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-muted">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink transition-colors group-hover:text-axisa-amber">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                  {pillar.description}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-8 h-[1px] w-10 bg-hairline-strong transition-all duration-300 group-hover:w-20 group-hover:bg-axisa-amber"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. ACADEMIC PROGRAMMES (Classes 6–10)
      ===================================================================== */}
      <section className="border-t border-hairline bg-surface/35 py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Academic Programmes</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] text-ink">
                Structured batches for Classes 6–10.
              </h2>
            </div>
            <Link
              to="/programs"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-axisa-amber hover:text-axisa-amber-bright"
            >
              <span>Compare All Plans &amp; Fees</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12 divide-y divide-hairline border-y border-hairline">
            {PROGRAMS.map((prog, idx) => (
              <Reveal key={prog.id} delay={idx * 0.04} y={16}>
                <Link
                  to={`/programs#${prog.id}`}
                  className="group grid items-center gap-5 py-7 transition-colors hover:bg-surface-elevated/45 sm:px-4 md:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 md:col-span-3">
                    <span className="font-mono text-xs text-ink-muted">{prog.shortGrade}</span>
                    <span className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-axisa-amber sm:text-[1.75rem]">
                      {prog.grade}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-ink-secondary">{prog.summary}</p>
                    <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-axisa-sky">
                      {prog.subjects.join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:col-span-5 md:justify-end">
                    <div className="md:text-right">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                        Full Session · No Admission Fee
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-ink">
                        {prog.fees.oneTime}{' '}
                        <span className="text-xs font-normal text-ink-muted">
                          or {prog.fees.monthly}
                        </span>
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline-strong text-ink-secondary transition-all duration-300 group-hover:border-axisa-amber group-hover:bg-axisa-amber group-hover:text-[var(--axisa-btn-primary-ink)]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. RESULTS & ACHIEVEMENTS
      ===================================================================== */}
      <section className="relative overflow-hidden border-t border-hairline bg-stage py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-axisa-amber/40 to-transparent"
        />
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Consistent Outcomes</p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.7rem)] font-semibold leading-[1.04] text-ink">
                Results that compound,
                <br />
                year after year.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {ACHIEVERS_YEARS.map((y) => (
                <Link
                  key={y}
                  to={`/achievers?year=${y}`}
                  className="rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[0.72rem] text-ink-secondary transition-colors hover:border-axisa-amber hover:text-axisa-amber"
                >
                  {y}
                </Link>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {RESULTS_HIGHLIGHTS.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 0.08}
                className="rounded-3xl border border-hairline bg-surface p-8 sm:p-10"
              >
                <p className="font-display text-[clamp(3rem,5.5vw,4.5rem)] font-semibold leading-none text-axisa-amber">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-5 text-base leading-relaxed text-ink-secondary">{item.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FACULTY & MENTORSHIP LEADERSHIP
      ===================================================================== */}
      <section className="border-t border-hairline py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-surface p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-axisa-navy/45 blur-3xl"
                />
                <div className="relative">
                  <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                    <span>ACADEMIC LEADERSHIP</span>
                    <span className="text-axisa-sky">BOKARO</span>
                  </div>

                  {/* Minimal typographic emblem honoring Akash without fake stock portrait */}
                  <div className="my-10 flex items-center gap-6">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-axisa-amber/40 bg-axisa-navy/35 font-display text-3xl font-semibold text-axisa-amber">
                      A
                    </div>
                    <div>
                      <p className="font-display text-3xl font-semibold text-ink">{FOUNDER.name}</p>
                      <p className="mt-1 text-sm text-ink-muted">Founder &amp; Managing Director</p>
                    </div>
                  </div>

                  <p className="border-t border-hairline pt-5 text-sm leading-relaxed text-ink-secondary">
                    Leading a mentorship-first teaching culture across Classes 6–10 — focused on
                    clarity, patience, and honest academic feedback.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="section-kicker">Faculty &amp; Mentorship</p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] text-ink">
                Personal mentorship that treats every question seriously.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-[1.78] text-ink-secondary">
                {FOUNDER.bio}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {FOUNDER.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:border-axisa-sky hover:text-ink"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. VERIFIED PARENT & STUDENT FEEDBACK THEMES
      ===================================================================== */}
      <section className="border-t border-hairline bg-surface/40 py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Voices from Bokaro</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.06] text-ink">
                Rated 4.9★ by 218+ families.
              </h2>
            </div>
            <Link
              to="/achievers#reviews"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-axisa-amber hover:text-axisa-amber-bright"
            >
              <span>View Review Summary</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {REVIEW_THEMES.map((item, i) => (
              <Reveal
                key={item.id}
                delay={i * 0.08}
                className="flex flex-col justify-between rounded-3xl border border-hairline bg-surface p-7 sm:p-8"
              >
                <div>
                  <Quote className="h-6 w-6 text-axisa-amber/70" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {item.topic}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-ink-secondary">{item.quote}</p>
                </div>
                <p className="mt-6 border-t border-hairline pt-4 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-muted">
                  {item.attribution}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FAQ (Native accessible <details> accordion)
      ===================================================================== */}
      <section className="border-t border-hairline py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="section-kicker">FAQ</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] text-ink">
              Questions parents ask most.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Clear answers about batches, fees, the 3P Learning System, doorstep homework
              collection, and admissions.
            </p>
            <Link
              to="/faq"
              className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-axisa-amber hover:text-axisa-amber-bright"
            >
              <span>Browse all FAQs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="axisa-accordion border-t border-hairline lg:col-span-8">
            {FAQ_ITEMS.slice(0, 6).map((item) => (
              <details key={item.q}>
                <summary>
                  <span className="acc-marker" aria-hidden="true">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                  <span>{item.q}</span>
                </summary>
                <div className="acc-body">{item.a}</div>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          11. CONTACT & CAMPUS LOCATION
      ===================================================================== */}
      <section className="border-t border-hairline bg-surface/40 py-24 sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="section-kicker">Campus · Bokaro Steel City</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] text-ink">
                Visit Sector-5 Market campus.
              </h2>
              <div className="mt-8 space-y-5 text-sm text-ink-secondary sm:text-base">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-axisa-amber" />
                  <div>
                    <p className="font-medium text-ink">{CONTACT.addressLine1}</p>
                    <p className="mt-0.5">{CONTACT.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-axisa-sky" />
                  <div>
                    <p className="font-medium text-ink">{CONTACT.hours}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      Walk-in counselling and admission enquiries welcome
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
                  <a
                    href={CONTACT.phonePrimaryHref}
                    className="inline-flex items-center gap-2 font-medium text-ink hover:text-axisa-amber"
                  >
                    <Phone className="h-4 w-4 text-axisa-sky" /> {CONTACT.phonePrimary}
                  </a>
                  <a
                    href={CONTACT.emailHref}
                    className="inline-flex items-center gap-2 font-medium text-ink hover:text-axisa-amber"
                  >
                    <Mail className="h-4 w-4 text-axisa-sky" /> {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={CONTACT.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className="btn-secondary">
                  Contact Page
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative flex h-full min-h-[19rem] flex-col justify-between overflow-hidden rounded-3xl border border-hairline-strong bg-obsidian p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 axis-grid-bg opacity-65"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-axisa-amber/15 blur-3xl"
                />
                <div className="relative flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                  <span>GEO COORDINATES</span>
                  <span className="text-axisa-lime">● OPEN MON–SAT</span>
                </div>
                <div className="relative my-8 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-axisa-amber/50 bg-axisa-amber/12 text-axisa-amber shadow-[0_0_40px_rgba(255,166,0,0.2)]">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <p className="mt-5 font-display text-2xl font-semibold text-ink">
                    Axisa Academy Pvt Ltd
                  </p>
                  <p className="mt-1 font-mono text-xs text-axisa-sky">
                    {CONTACT.coordinates.lat}° N, {CONTACT.coordinates.lng}° E
                  </p>
                </div>
                <div className="relative flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-muted">
                  <span>Sector-5 Market, Bokaro Steel City</span>
                  <a
                    href={CONTACT.mapsDirectionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono uppercase tracking-[0.12em] text-axisa-amber hover:text-axisa-amber-bright"
                  >
                    Open Map ↗
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. FINAL CINEMATIC CTA
      ===================================================================== */}
      <section className="relative overflow-hidden border-t border-hairline bg-stage py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,166,0,0.14) 0%, rgba(48,71,105,0.28) 50%, transparent 72%)',
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-axisa-amber">
              Admissions Open &middot; Session 2026
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[1.02] text-ink">
              Give your child the <span className="text-axisa-amber">Axisa</span> advantage.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Limited seats per batch so every student receives genuine attention. Reach out today
              to schedule a conversation or register online.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/admissions" className="btn-primary">
                <span>Register Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle className="h-4 w-4 text-axisa-lime" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
