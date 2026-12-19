import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ThemeProvider } from './components/ThemeContext';
import { IntroSequence } from './components/IntroSequence';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ThreePPage } from './pages/ThreePPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { AchieversPage } from './pages/AchieversPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { FaqPage } from './pages/FaqPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage } from './pages/CareersPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { BlogPage } from './pages/BlogPage';
import { ContentPage } from './pages/ContentPage';
import { QuizPage } from './pages/QuizPage';

const INTRO_STORAGE_KEY = 'axisa-intro-seen';

function AppShell() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef<string>(pathname);

  const [introState, setIntroState] = useState<{
    open: boolean;
    variant: 'full' | 'quick';
    exiting: boolean;
  }>(() => {
    if (typeof window === 'undefined') return { open: false, variant: 'full', exiting: false };
    try {
      const seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true';
      if (seen) return { open: false, variant: 'full', exiting: false };
    } catch {
      // ignore
    }
    return { open: true, variant: 'full', exiting: false };
  });

  const exitTimerRef = useRef<number | null>(null);
  const closingRef = useRef(false);

  // Smooth scrolling via Lenis
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (introState.open && introState.variant === 'full') lenis.stop();
    else lenis.start();
  }, [introState.open, introState.variant]);

  // Trigger SHORT logo sequence whenever user switches pages within the site
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    // Don't interrupt the long initial intro if it's still running
    if (introState.open && introState.variant === 'full') return;

    if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    closingRef.current = false;
    setIntroState({ open: true, variant: 'quick', exiting: false });
  }, [pathname, introState.open, introState.variant]);

  // Scroll to top or hash target on navigation
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -92, immediate: false });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
      return () => window.clearTimeout(timer);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setIntroState((prev) => ({ ...prev, exiting: true }));

    const exitDuration = introState.variant === 'quick' ? 320 : 560;
    exitTimerRef.current = window.setTimeout(() => {
      if (introState.variant === 'full') {
        try {
          window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
        } catch {
          // ignore
        }
      }
      setIntroState((prev) => ({ ...prev, open: false, exiting: false }));
      closingRef.current = false;
    }, exitDuration);
  }, [introState.variant]);

  const handleReplayIntro = useCallback(() => {
    if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    closingRef.current = false;
    setIntroState({ open: true, variant: 'full', exiting: false });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {introState.open && (
        <IntroSequence
          key={`${introState.variant}-${pathname}`}
          variant={introState.variant}
          onComplete={handleIntroComplete}
          exiting={introState.exiting}
        />
      )}
      <ScrollProgressBar />
      <Navbar />

      <main id="main-content" className="min-h-screen pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-axisa-logo" element={<Navigate to="/about#our-logo" replace />} />
          <Route path="/3p-learning-system" element={<ThreePPage />} />
          <Route path="/3P-Learning-System" element={<ThreePPage />} />

          {/* Programs & Pricing */}
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/new-batches" element={<ProgramsPage />} />
          <Route path="/fee-structure" element={<ProgramsPage />} />
          <Route path="/axisa-fee-structure" element={<ProgramsPage />} />
          <Route path="/early-bird-offer" element={<ContentPage explicitSlug="early-bird-offer" backTo="/programs" backLabel="All Programs" />} />
          <Route path="/crux" element={<ContentPage explicitSlug="crux" backTo="/programs#crux" backLabel="Programs Overview" />} />
          <Route path="/crash-course-and-mock-tests-schedule" element={<ContentPage explicitSlug="crash-course-and-mock-tests-schedule" backTo="/programs" backLabel="All Programs" />} />
          <Route path="/crash-course-and-mock-tests-schedule-2024-25" element={<ContentPage explicitSlug="crash-course-and-mock-tests-schedule" backTo="/programs" backLabel="All Programs" />} />

          {/* Achievers & Reviews */}
          <Route path="/achievers" element={<AchieversPage />} />
          <Route path="/achievers-2018" element={<Navigate to="/achievers?year=2018" replace />} />
          <Route path="/achievers-2019" element={<Navigate to="/achievers?year=2019" replace />} />
          <Route path="/achievers-2020" element={<Navigate to="/achievers?year=2020" replace />} />
          <Route path="/achievers-2021" element={<Navigate to="/achievers?year=2021" replace />} />
          <Route path="/achievers-2022" element={<Navigate to="/achievers?year=2022" replace />} />
          <Route path="/achievers-2023" element={<Navigate to="/achievers?year=2023" replace />} />
          <Route path="/achievers-2024" element={<Navigate to="/achievers?year=2024" replace />} />
          <Route path="/reviews" element={<Navigate to="/achievers#reviews" replace />} />

          {/* Blog, Resources & Interactive GK Quiz Arena */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/topic" element={<BlogPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/gk-current-affairs-revision" element={<QuizPage />} />
          <Route path="/quiz" element={<QuizPage />} />

          {/* Support, Admissions, Policies, Careers, Contact, Cab Charges */}
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/FAQ" element={<FaqPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/registration" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/jobs" element={<CareersPage />} />
          <Route path="/axisa-jobs-list" element={<CareersPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/fee-refund-policy" element={<PoliciesPage />} />
          <Route path="/privacy-policy" element={<PoliciesPage />} />
          <Route path="/terms-and-conditions" element={<PoliciesPage />} />
          <Route path="/cab-charges" element={<ContentPage explicitSlug="cab-charges" backTo="/admissions" backLabel="Admissions" />} />
          <Route path="/Cab-Charges" element={<ContentPage explicitSlug="cab-charges" backTo="/admissions" backLabel="Admissions" />} />

          {/* Universal built-in reader for ALL remaining axisa.in URLs */}
          <Route path="*" element={<ContentPage />} />
        </Routes>
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
      <MobileActionBar />
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
