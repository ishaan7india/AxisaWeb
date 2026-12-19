import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { publicUrl } from '../publicUrl';

interface IntroSequenceProps {
  onComplete: () => void;
  exiting: boolean;
  /** "full" for initial site arrival / replay (~2.7s), "quick" for in-app route switches (~0.68s) */
  variant?: 'full' | 'quick';
}

export function IntroSequence({ onComplete, exiting, variant = 'full' }: IntroSequenceProps) {
  const isQuick = variant === 'quick';

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = isQuick ? (reduced ? 180 : 620) : reduced ? 480 : 2550;
    const timer = window.setTimeout(() => {
      onComplete();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [isQuick, onComplete]);

  useEffect(() => {
    if (isQuick) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        onComplete();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isQuick, onComplete]);

  if (isQuick) {
    return (
      <div
        className={`axisa-intro-quick ${exiting ? 'is-exiting' : ''}`}
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center justify-center px-6">
          <div className="axisa-logo-sheen axisa-intro-quick-logo w-[min(64vw,19rem)]">
            <img
              src={publicUrl('assets/axisa-logo.png')}
              alt=""
              width={1436}
              height={312}
              className="axisa-logo-light h-full w-full select-none object-contain"
              draggable={false}
            />
            <span aria-hidden="true" className="axisa-logo-sheen-beam-quick" />
          </div>
          <div className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-hairline">
            <div className="axisa-intro-quick-bar h-full w-full origin-left bg-gradient-to-r from-axisa-navy via-axisa-sky to-axisa-amber" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`axisa-intro-stage ${exiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Axisa Academy logo introduction"
    >
      {/* Subtle Precision Cartesian Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 axis-grid-bg opacity-65"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 62% at 50% 50%, black 18%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 68% 62% at 50% 50%, black 18%, transparent 80%)',
        }}
      />

      {/* Ambient Atmospheric Halo & Precision Rotating Axis Reticle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="axisa-intro-halo absolute h-[26rem] w-[26rem] rounded-full sm:h-[42rem] sm:w-[42rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,166,0,0.16) 0%, rgba(48,71,105,0.22) 40%, transparent 72%)',
          }}
        />
        <svg
          className="axisa-intro-reticle h-[21rem] w-[21rem] opacity-30 sm:h-[34rem] sm:w-[34rem]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="176"
            stroke="url(#axisaRingFull)"
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
          <circle cx="200" cy="200" r="134" stroke="rgba(93,172,239,0.28)" strokeWidth="0.8" />
          <circle cx="200" cy="200" r="92" stroke="rgba(255,166,0,0.2)" strokeWidth="0.7" strokeDasharray="2 6" />
          <line x1="200" y1="6" x2="200" y2="394" stroke="var(--axisa-axis-line)" strokeWidth="0.75" />
          <line x1="6" y1="200" x2="394" y2="200" stroke="var(--axisa-axis-line)" strokeWidth="0.75" />
          <circle cx="200" cy="24" r="3" fill="#ffa600" />
          <circle cx="376" cy="200" r="3" fill="#5dacef" />
          <circle cx="66" cy="200" r="2.2" fill="#a2d01a" />
          <defs>
            <linearGradient id="axisaRingFull" x1="0" y1="0" x2="400" y2="400">
              <stop offset="0%" stopColor="#ffa600" />
              <stop offset="50%" stopColor="#5dacef" />
              <stop offset="100%" stopColor="#304769" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Minimal Top Brand Markers */}
      <header className="relative z-10 flex items-center justify-between gap-4 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ink-muted sm:text-[0.7rem]">
        <div className="flex items-center gap-2.5 text-ink">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-axisa-amber shadow-[0_0_10px_#ffa600]"
          />
          <span>EST. 1995</span>
        </div>
        <span className="hidden sm:inline">BOKARO STEEL CITY</span>
      </header>

      {/* Center Stage: Pure Cinematic Logo Reveal (Zero Terminal Text) */}
      <div className="relative z-10 flex flex-col items-center justify-center self-center px-2 text-center">
        <div className="axisa-intro-logo-wrap flex flex-col items-center">
          {/* Supplied PNG logo — exact proportions preserved */}
          <div className="axisa-logo-sheen w-[min(86vw,38rem)] drop-shadow-[0_0_40px_rgba(93,172,239,0.22)]">
            <img
              src={publicUrl('assets/axisa-logo.png')}
              alt="Axisa Academy"
              width={1436}
              height={312}
              className="axisa-logo-light h-full w-full select-none object-contain"
              draggable={false}
            />
            {/* Exact-silhouette amber → white → sky beam gliding across the actual logo */}
            <span aria-hidden="true" className="axisa-logo-sheen-beam" />
          </div>

          {/* Subtle expanding hairline axis rule under the logo */}
          <span
            aria-hidden="true"
            className="axisa-intro-axis-rule mt-8 block h-[1px] w-44 origin-center bg-gradient-to-r from-transparent via-axisa-amber to-transparent sm:w-64"
          />

          <p className="axisa-intro-tagline mt-6 font-mono text-[0.7rem] font-medium uppercase tracking-[0.34em] text-axisa-amber sm:text-xs">
            Perceive &middot; Practice &middot; Perform
          </p>
        </div>
      </div>

      {/* Bottom Bar with Instant Skip / Enter Action */}
      <footer className="relative z-10 flex items-center justify-between gap-4 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-ink-muted sm:text-[0.68rem]">
        <span>AXIS OF ACADEMICS</span>
        <button
          type="button"
          onClick={onComplete}
          className="group inline-flex cursor-pointer items-center gap-2 border-b border-axisa-amber/70 pb-1 font-mono text-[0.68rem] font-semibold tracking-[0.18em] text-ink transition-colors hover:border-axisa-amber hover:text-axisa-amber"
        >
          <span>ENTER</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </footer>

      {/* Bottom Progress Rail */}
      <div
        aria-hidden="true"
        className="axisa-intro-progress-line pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-axisa-navy via-axisa-sky to-axisa-amber"
      />
    </div>
  );
}
