import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { ACHIEVERS_YEARS, CONTACT } from '../data/axisaData';
import { publicUrl } from '../publicUrl';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative border-t border-hairline bg-stage">
      {/* Subtle top trust strip */}
      <div className="border-b border-hairline bg-surface/50">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 px-5 py-5 text-xs font-medium text-ink-secondary sm:px-8 md:grid-cols-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-axisa-amber" aria-hidden="true" />
            <span>4.9 / 5 Google Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-axisa-sky" aria-hidden="true" />
            <span>1,000+ Bokaro Families</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-axisa-lime" aria-hidden="true" />
            <span>30+ Years Teaching Legacy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-axisa-amber" aria-hidden="true" />
            <span>CBSE + IIT Foundation (6–10)</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Axisa Academy — Home" className="inline-block">
              <img
                src={publicUrl('assets/axisa-logo.png')}
                alt="Axisa Academy"
                width={1436}
                height={312}
                className="axisa-logo-light h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Structured CBSE Coaching and IIT Foundation programs for Classes 6–10 in Bokaro.
              Built around conceptual understanding, disciplined daily practice, and consistent
              performance through the 3P Learning System.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-ink-secondary">
              <a
                href={CONTACT.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-axisa-amber"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-axisa-amber" />
                <span>
                  {CONTACT.addressLine1}, {CONTACT.addressLine2}
                </span>
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={CONTACT.phonePrimaryHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-axisa-amber"
                >
                  <Phone className="h-4 w-4 text-axisa-sky" />
                  <span>{CONTACT.phonePrimary}</span>
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-axisa-amber"
                >
                  <Mail className="h-4 w-4 text-axisa-sky" />
                  <span>{CONTACT.email}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onReplayIntro}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline-strong px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-axisa-amber/60 hover:text-axisa-amber"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Intro Sequence</span>
            </button>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                About Axisa
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                <li><Link to="/about" className="hover:text-ink">About Us</Link></li>
                <li><Link to="/3p-learning-system" className="hover:text-ink">3P Learning System</Link></li>
                <li><Link to="/about#our-logo" className="hover:text-ink">Our Logo</Link></li>
                <li><Link to="/achievers#reviews" className="hover:text-ink">Reviews</Link></li>
                <li><Link to="/faq" className="hover:text-ink">FAQ</Link></li>
                <li><Link to="/careers" className="hover:text-ink">Career at Axisa</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                Programs
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                <li><Link to="/programs#class-6" className="hover:text-ink">Class 6 &amp; 7</Link></li>
                <li><Link to="/programs#class-8" className="hover:text-ink">Class 8</Link></li>
                <li><Link to="/programs#class-9" className="hover:text-ink">Class 9</Link></li>
                <li><Link to="/programs#class-10" className="hover:text-ink">Class 10</Link></li>
                <li><Link to="/programs#crux" className="hover:text-ink">CRUX Crash Course</Link></li>
                <li><Link to="/programs#fees" className="hover:text-ink">Fee Structure</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                Achievements
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {ACHIEVERS_YEARS.map((year) => (
                  <li key={year}>
                    <Link to={`/achievers?year=${year}`} className="hover:text-ink">
                      Achievers {year}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                Admissions &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                <li><Link to="/admissions" className="hover:text-ink">Online Registration</Link></li>
                <li><Link to="/blog" className="hover:text-ink">Learners&apos; Blog</Link></li>
                <li><Link to="/resources" className="hover:text-ink">Notes &amp; Resources</Link></li>
                <li><Link to="/cab-charges" className="hover:text-ink">Cab Charges</Link></li>
                <li><Link to="/early-bird-offer" className="hover:text-ink">Early Bird Offer</Link></li>
                <li><Link to="/policies#refund" className="hover:text-ink">Fee Refund Policy</Link></li>
                <li><Link to="/policies#privacy" className="hover:text-ink">Privacy Policy</Link></li>
                <li><Link to="/policies#terms" className="hover:text-ink">Terms &amp; Conditions</Link></li>
                <li><Link to="/contact" className="hover:text-ink">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-hairline pt-8 text-xs text-ink-muted md:flex-row md:items-center">
          <div>
            <p>&copy; 2026 {CONTACT.legalName}. All rights reserved.</p>
            <p className="mt-1">
              <em>&ldquo;Axisa&rdquo;</em> is a registered trademark of Axisa Academy Private Limited.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {CONTACT.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-axisa-amber"
              >
                {s.name}
              </a>
            ))}
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-axisa-lime transition-opacity hover:opacity-80"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
