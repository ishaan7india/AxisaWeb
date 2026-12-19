import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Phone, Sun, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT } from '../data/axisaData';
import { publicUrl } from '../publicUrl';
import { useTheme } from './ThemeContext';

interface NavGroup {
  label: string;
  to?: string;
  children?: { label: string; to: string; desc?: string; external?: boolean }[];
}

const NAV_ITEMS: NavGroup[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      { label: 'About Axisa', to: '/about', desc: 'Our legacy since 1995 & philosophy' },
      { label: '3P Learning System', to: '/3p-learning-system', desc: 'Perceive, Practice & Perform' },
      { label: 'About Our Logo', to: '/about#our-logo', desc: 'The meaning behind the AX mark' },
      { label: 'Reviews', to: '/achievers#reviews', desc: '4.9★ feedback from Bokaro families' },
    ],
  },
  {
    label: 'Programs',
    children: [
      { label: 'Classes 6–10 Batches', to: '/programs', desc: 'CBSE + IIT Foundation structure' },
      { label: 'Fee Structure', to: '/programs#fees', desc: 'Transparent one-time & monthly plans' },
      { label: 'CRUX Crash Course', to: '/programs#crux', desc: 'Class 10 Board revision (Online/Offline)' },
    ],
  },
  { label: 'Results', to: '/achievers' },
  {
    label: 'Resources',
    children: [
      { label: 'Notes, Papers & Plans', to: '/resources', desc: '150+ Science & Maths study pages' },
      { label: "Learners' Blog", to: '/blog', desc: 'Guides, success stories & articles' },
      { label: 'GK & Current Affairs Quiz', to: '/gk-current-affairs-revision', desc: 'Classes 6–9 practice revision' },
      { label: 'FAQ', to: '/faq', desc: '21 official parent & student answers' },
      { label: 'Career at Axisa', to: '/careers', desc: 'Join Team Axisa' },
    ],
  },
  {
    label: 'Admissions',
    children: [
      { label: 'Online Registration', to: '/admissions', desc: 'Reserve your seat for Session 2026' },
      { label: 'Early Bird Offer', to: '/early-bird-offer', desc: 'Free revision classes & mock tests' },
      { label: 'Fee Refund Policy', to: '/policies#refund', desc: 'Complete official refund rules' },
      { label: 'Cab Charges', to: '/cab-charges', desc: 'Bokaro area-wise pick & drop rates' },
      { label: 'Contact Us', to: '/contact', desc: 'Sector-5 campus, hours & phone' },
    ],
  },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Programs');
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const clearTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = (label: string) => {
    clearTimer();
    setOpenDropdown(label);
  };

  const handleLeave = () => {
    clearTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenDropdown(null), 140);
  };

  const isActive = (group: NavGroup) => {
    if (group.to) return pathname === group.to;
    return group.children?.some((c) => !c.external && c.to.split('#')[0] === pathname) ?? false;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-80 transition-all duration-300 ${
          scrolled
            ? 'axisa-navbar-scrolled py-3'
            : 'border-b border-transparent bg-gradient-to-b from-obsidian/85 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Supplied AXISA Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85"
            aria-label="Axisa Academy — Home"
          >
            <img
              src={publicUrl('assets/axisa-logo.png')}
              alt="Axisa Academy"
              width={1436}
              height={312}
              className="axisa-logo-light h-7 w-auto object-contain sm:h-8"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              if (!item.children && item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors ${
                      active ? 'text-axisa-amber' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-axisa-amber"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onPointerEnter={() => handleEnter(item.label)}
                  onPointerLeave={handleLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`relative inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors ${
                      active || isOpen ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-axisa-amber' : 'opacity-70'
                      }`}
                      aria-hidden="true"
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-axisa-amber"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 top-full pt-3"
                      >
                        <ul className="w-72 rounded-2xl border border-hairline-strong bg-surface/96 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                          {item.children?.map((sub) => (
                            <li key={sub.label}>
                              {sub.external ? (
                                <a
                                  href={sub.to}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group flex items-start justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-surface-elevated"
                                >
                                  <div>
                                    <span className="block text-sm font-medium text-ink group-hover:text-axisa-amber">
                                      {sub.label}
                                    </span>
                                    {sub.desc && (
                                      <span className="mt-0.5 block text-xs text-ink-muted">
                                        {sub.desc}
                                      </span>
                                    )}
                                  </div>
                                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-axisa-amber" />
                                </a>
                              ) : (
                                <Link
                                  to={sub.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-surface-elevated"
                                >
                                  <span className="block text-sm font-medium text-ink transition-colors group-hover:text-axisa-amber">
                                    {sub.label}
                                  </span>
                                  {sub.desc && (
                                    <span className="mt-0.5 block text-xs text-ink-muted">
                                      {sub.desc}
                                    </span>
                                  )}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2">
            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface/75 text-ink transition-colors hover:border-axisa-amber hover:text-axisa-amber"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-axisa-amber" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-axisa-navy" aria-hidden="true" />
              )}
            </button>

            <a
              href={CONTACT.phonePrimaryHref}
              className="hidden items-center gap-2 rounded-full border border-hairline px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-axisa-sky/40 hover:text-ink xl:inline-flex"
              aria-label={`Call Axisa Academy at ${CONTACT.phonePrimary}`}
            >
              <Phone className="h-3.5 w-3.5 text-axisa-sky" aria-hidden="true" />
              <span>{CONTACT.phonePrimary}</span>
            </a>

            <Link
              to="/admissions"
              className="hidden rounded-full bg-axisa-amber px-4 py-2 text-[0.82rem] font-bold text-[var(--axisa-btn-primary-ink)] transition-all hover:bg-axisa-amber-bright hover:shadow-[0_8px_24px_-6px_rgba(217,119,6,0.45)] sm:inline-flex"
            >
              Register 2026
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface/70 text-ink transition-colors hover:border-axisa-amber lg:hidden"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-70 bg-obsidian/96 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10"
            >
              <ul className="divide-y divide-hairline">
                {NAV_ITEMS.map((item) => {
                  if (!item.children && item.to) {
                    return (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={`block py-4 font-display text-2xl font-medium ${
                            pathname === item.to ? 'text-axisa-amber' : 'text-ink'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  const expanded = mobileExpanded === item.label;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileExpanded(expanded ? null : item.label)}
                        className="flex w-full cursor-pointer items-center justify-between py-4 font-display text-2xl font-medium text-ink"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-axisa-amber transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {expanded && (
                        <ul className="mb-4 space-y-1 pl-2">
                          {item.children?.map((sub) => (
                            <li key={sub.label}>
                              {sub.external ? (
                                <a
                                  href={sub.to}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between py-2.5 text-base text-ink-secondary hover:text-axisa-amber"
                                >
                                  <span>{sub.label}</span>
                                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                                </a>
                              ) : (
                                <Link
                                  to={sub.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-2.5 text-base text-ink-secondary hover:text-axisa-amber"
                                >
                                  {sub.label}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 space-y-3 border-t border-hairline pt-6">
                <Link
                  to="/admissions"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  Register for 2026 Session
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a href={CONTACT.phonePrimaryHref} className="btn-secondary text-xs">
                    <Phone className="h-3.5 w-3.5 text-axisa-sky" /> Call Now
                  </a>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs"
                  >
                    WhatsApp
                  </a>
                </div>
                <p className="pt-2 text-center font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted">
                  Sector-5, Bokaro &middot; Mon–Sat 3–8 PM
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
