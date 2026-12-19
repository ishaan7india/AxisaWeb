import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Copy,
  Flame,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { PageHero } from '../components/MotionPrimitives';
import { publicUrl } from '../publicUrl';

interface QuizOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

interface QuizQuestion {
  id: string;
  topic: string;
  q: string;
  options: QuizOption[];
  answer: 'A' | 'B' | 'C' | 'D';
}

interface AnswerRecord {
  question: QuizQuestion;
  selected: 'A' | 'B' | 'C' | 'D' | null;
  isCorrect: boolean;
  timedOut: boolean;
  timeTakenSec: number;
  basePoints: number;
  speedBonus: number;
  streakMultiplier: number;
  totalPoints: number;
}

type Phase = 'setup' | 'playing' | 'results';
type RoundLength = 5 | 10 | 15 | 20;
type PaceId = 'relaxed' | 'standard' | 'blitz';

const ROUND_LENGTHS: RoundLength[] = [5, 10, 15, 20];

const PACE_OPTIONS: { id: PaceId; label: string; seconds: number; speedMultiplier: number; desc: string }[] = [
  { id: 'relaxed', label: 'Relaxed', seconds: 30, speedMultiplier: 0.85, desc: '30s / question' },
  { id: 'standard', label: 'Standard', seconds: 20, speedMultiplier: 1.0, desc: '20s / question' },
  { id: 'blitz', label: 'Blitz', seconds: 12, speedMultiplier: 1.25, desc: '12s / question · ×1.25 speed' },
];

const TOPICS = [
  'Mixed',
  'Science & Space',
  'India & Polity',
  'Tech & AI',
  'Sports',
  'Geography & World',
  'Current Affairs',
] as const;

const SEEN_STORAGE_KEY = 'axisa-quiz-seen-ids';
const BEST_SCORE_KEY = 'axisa-quiz-best-score';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSeenIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function saveSeenIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // ignore storage errors
  }
}

function getBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    return raw ? Number(raw) || 0 : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // ignore
  }
}

function getRank(accuracy: number) {
  if (accuracy >= 90) return { label: 'Axisa Grandmaster', color: '#a2d01a', note: 'Extraordinary command and calm precision.' };
  if (accuracy >= 75) return { label: 'Distinction Scholar', color: '#ffa600', note: 'Strong awareness and quick recall under the clock.' };
  if (accuracy >= 50) return { label: 'Sharp Contender', color: '#5dacef', note: 'Solid foundation — another round will sharpen speed.' };
  return { label: 'Rising Challenger', color: '#b4c2d4', note: 'Every missed question is one less surprise in exams.' };
}

export function QuizPage() {
  const [bank, setBank] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  // Setup options
  const [roundLength, setRoundLength] = useState<RoundLength>(10);
  const [paceId, setPaceId] = useState<PaceId>('standard');
  const [selectedTopic, setSelectedTopic] = useState<string>('Mixed');

  // Active game state
  const [phase, setPhase] = useState<Phase>('setup');
  const [roundQuestions, setRoundQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(20000);
  const [paused, setPaused] = useState(false);
  const [selectedKey, setSelectedKey] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [locked, setLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPoints, setLastPoints] = useState<AnswerRecord | null>(null);
  const [history, setHistory] = useState<AnswerRecord[]>([]);
  const [bestScore, setBestScore] = useState<number>(() => getBestScore());
  const [isNewBest, setIsNewBest] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('all');

  const timerLastRef = useRef<number>(0);

  const pace = useMemo(
    () => PACE_OPTIONS.find((p) => p.id === paceId) ?? PACE_OPTIONS[1],
    [paceId],
  );

  // Load quiz bank silently (never display pool size to user)
  useEffect(() => {
    let cancelled = false;
    fetch(publicUrl('content/quiz-bank.json'))
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load');
        return r.json();
      })
      .then((data: QuizQuestion[]) => {
        if (cancelled) return;
        setBank(data);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const pickFreshRound = useCallback(
    (count: RoundLength, topic: string): QuizQuestion[] => {
      const pool = topic === 'Mixed' ? bank : bank.filter((item) => item.topic === topic);
      const source = pool.length >= count ? pool : bank;
      const seen = getSeenIds();
      let unseen = source.filter((item) => !seen.has(item.id));
      let picked: QuizQuestion[] = [];

      if (unseen.length >= count) {
        picked = shuffle(unseen).slice(0, count);
      } else {
        picked = [...shuffle(unseen)];
        const remainingNeeded = count - picked.length;
        const pickedIds = new Set(picked.map((x) => x.id));
        const recycled = shuffle(source.filter((item) => !pickedIds.has(item.id))).slice(0, remainingNeeded);
        picked = [...picked, ...recycled];
        // Clear old seen pool when exhausted so future rounds stay fresh
        seen.clear();
      }

      picked.forEach((p) => seen.add(p.id));
      saveSeenIds(seen);
      return picked;
    },
    [bank],
  );

  const startRound = useCallback(() => {
    if (bank.length === 0) return;
    const questions = pickFreshRound(roundLength, selectedTopic);
    setRoundQuestions(questions);
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
    setSelectedKey(null);
    setLocked(false);
    setTimedOut(false);
    setLastPoints(null);
    setPaused(false);
    setIsNewBest(false);
    setCopied(false);
    setReviewFilter('all');
    setTimeLeftMs(pace.seconds * 1000);
    timerLastRef.current = performance.now();
    setPhase('playing');
  }, [bank.length, pace.seconds, pickFreshRound, roundLength, selectedTopic]);

  const currentQuestion = roundQuestions[currentIdx];

  const finalizeAnswer = useCallback(
    (choice: 'A' | 'B' | 'C' | 'D' | null, wasTimeout: boolean) => {
      if (!currentQuestion || locked) return;
      const totalMs = pace.seconds * 1000;
      const remainingRatio = wasTimeout ? 0 : Math.max(0, Math.min(1, timeLeftMs / totalMs));
      const timeTakenSec = Number(((totalMs - (wasTimeout ? 0 : timeLeftMs)) / 1000).toFixed(1));
      const isCorrect = !wasTimeout && choice === currentQuestion.answer;

      let basePoints = 0;
      let speedBonus = 0;
      let streakMultiplier = 1;
      let totalPoints = 0;

      if (isCorrect) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((prev) => Math.max(prev, nextStreak));
        streakMultiplier = nextStreak >= 5 ? 2 : nextStreak >= 3 ? 1.5 : 1;
        basePoints = 100;
        speedBonus = Math.round(100 * remainingRatio * pace.speedMultiplier);
        totalPoints = Math.round((basePoints + speedBonus) * streakMultiplier);
        setScore((prev) => prev + totalPoints);
      } else {
        setStreak(0);
      }

      const record: AnswerRecord = {
        question: currentQuestion,
        selected: choice,
        isCorrect,
        timedOut: wasTimeout,
        timeTakenSec,
        basePoints,
        speedBonus,
        streakMultiplier,
        totalPoints,
      };

      setSelectedKey(choice);
      setTimedOut(wasTimeout);
      setLocked(true);
      setLastPoints(record);
      setHistory((prev) => [...prev, record]);
    },
    [currentQuestion, locked, pace.seconds, pace.speedMultiplier, streak, timeLeftMs],
  );

  // Smooth RAF countdown timer
  useEffect(() => {
    if (phase !== 'playing' || locked || paused) return;
    timerLastRef.current = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const delta = now - timerLastRef.current;
      timerLastRef.current = now;
      setTimeLeftMs((prev) => {
        const next = Math.max(0, prev - delta);
        if (next === 0) {
          finalizeAnswer(null, true);
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase, locked, paused, finalizeAnswer]);

  const goNext = useCallback(() => {
    if (currentIdx + 1 >= roundQuestions.length) {
      if (score > bestScore) {
        setBestScore(score);
        saveBestScore(score);
        setIsNewBest(true);
      }
      setPhase('results');
      return;
    }
    setCurrentIdx((prev) => prev + 1);
    setSelectedKey(null);
    setLocked(false);
    setTimedOut(false);
    setLastPoints(null);
    setPaused(false);
    setTimeLeftMs(pace.seconds * 1000);
    timerLastRef.current = performance.now();
  }, [bestScore, currentIdx, pace.seconds, roundQuestions.length, score]);

  // Keyboard shortcuts: 1-4 / A-D to pick option, Enter/Space for Next
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (paused) {
        if (e.key.toLowerCase() === 'p' || e.key === 'Escape') setPaused(false);
        return;
      }
      const k = e.key.toLowerCase();
      if (!locked) {
        const map: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          '1': 'A',
          a: 'A',
          '2': 'B',
          b: 'B',
          '3': 'C',
          c: 'C',
          '4': 'D',
          d: 'D',
        };
        if (map[k]) {
          e.preventDefault();
          finalizeAnswer(map[k], false);
        } else if (k === 'p') {
          setPaused(true);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, locked, paused, finalizeAnswer, goNext]);

  // Computed stats
  const totalCorrect = history.filter((h) => h.isCorrect).length;
  const accuracy = roundQuestions.length ? Math.round((totalCorrect / roundQuestions.length) * 100) : 0;
  const avgTime = history.length
    ? (history.reduce((sum, h) => sum + h.timeTakenSec, 0) / history.length).toFixed(1)
    : '0.0';
  const fastestCorrect = history
    .filter((h) => h.isCorrect)
    .reduce<number | null>((min, h) => (min === null || h.timeTakenSec < min ? h.timeTakenSec : min), null);

  const timerRatio = Math.max(0, Math.min(1, timeLeftMs / (pace.seconds * 1000)));
  const timerColor = timerRatio > 0.5 ? '#5dacef' : timerRatio > 0.25 ? '#ffa600' : '#f43f5e';
  const secondsDisplay = Math.ceil(timeLeftMs / 1000);
  const circleCircumference = 2 * Math.PI * 22;

  const rank = getRank(accuracy);
  const visibleReview = reviewFilter === 'missed' ? history.filter((h) => !h.isCorrect) : history;

  const handleCopyShare = () => {
    const text = `Axisa Academy GK Quiz — Scored ${score.toLocaleString('en-IN')} pts (${totalCorrect}/${roundQuestions.length} · ${accuracy}% accuracy · Best Streak ${bestStreak} · ${pace.label} Mode)!`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <PageHero
        kicker="Interactive Practice Arena · Classes 6–9"
        title="GK &amp; Current Affairs"
        highlight="Speed Quiz."
        subtitle="Build sharp recall and composure under the clock. Pick your round length, pace, and topic — earn speed bonuses and streak multipliers on every correct answer."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {loading ? (
            <div className="rounded-3xl border border-hairline bg-surface p-10 text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-hairline-strong border-t-axisa-amber" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Preparing your quiz session…
              </p>
            </div>
          ) : loadError ? (
            <div className="rounded-3xl border border-hairline bg-surface p-10 text-center">
              <p className="font-display text-xl text-ink">Unable to load quiz questions right now.</p>
              <p className="mt-2 text-sm text-ink-secondary">Please refresh the page and try again.</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {/* =============================================================
                  PHASE 1: SETUP
              ============================================================= */}
              {phase === 'setup' && (
                <motion.div
                  key="setup"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 rounded-3xl border border-hairline-strong bg-surface p-6 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-axisa-amber">
                        <SlidersHorizontal className="h-3.5 w-3.5" /> Configure Your Round
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                        Ready to test your knowledge?
                      </h2>
                    </div>
                    {bestScore > 0 && (
                      <div className="rounded-2xl border border-axisa-amber/35 bg-axisa-amber/10 px-4 py-2 text-right">
                        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-axisa-amber">
                          Personal Best
                        </span>
                        <span className="font-display text-xl font-semibold text-ink">
                          {bestScore.toLocaleString('en-IN')} pts
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Round Length */}
                  <div>
                    <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                      1. Number of Questions
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {ROUND_LENGTHS.map((len) => {
                        const active = roundLength === len;
                        return (
                          <button
                            key={len}
                            type="button"
                            onClick={() => setRoundLength(len)}
                            className={`cursor-pointer rounded-2xl border px-4 py-4 text-center transition-all ${
                              active
                                ? 'border-axisa-amber bg-axisa-amber text-[var(--axisa-btn-primary-ink)] shadow-[0_10px_28px_-10px_rgba(255,166,0,0.5)]'
                                : 'border-hairline-strong bg-obsidian text-ink hover:border-axisa-amber/50'
                            }`}
                          >
                            <span className="block font-display text-2xl font-semibold">{len}</span>
                            <span
                              className={`font-mono text-[0.65rem] uppercase tracking-[0.14em] ${
                                active ? 'text-[var(--axisa-btn-primary-ink)]/85' : 'text-ink-muted'
                              }`}
                            >
                              {len === 20 ? 'Max Set' : 'Questions'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timer Pace */}
                  <div>
                    <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                      2. Timer Pace &amp; Speed Bonus
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {PACE_OPTIONS.map((opt) => {
                        const active = paceId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPaceId(opt.id)}
                            className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                              active
                                ? 'border-axisa-sky bg-axisa-sky/12 text-ink'
                                : 'border-hairline-strong bg-obsidian text-ink-secondary hover:border-axisa-sky/45 hover:text-ink'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display text-lg font-semibold text-ink">
                                {opt.label}
                              </span>
                              <Timer
                                className={`h-4 w-4 ${active ? 'text-axisa-sky' : 'text-ink-muted'}`}
                              />
                            </div>
                            <p className="mt-1 font-mono text-[0.7rem] text-ink-muted">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Topic Filter (zero counts shown!) */}
                  <div>
                    <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                      3. Focus Area
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                              active
                                ? 'border-axisa-lime bg-axisa-lime font-semibold text-[var(--axisa-btn-primary-ink)]'
                                : 'border-hairline-strong bg-obsidian text-ink-secondary hover:text-ink'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scoring Rules Strip */}
                  <div className="grid gap-3 rounded-2xl border border-hairline bg-obsidian/70 p-4 text-xs text-ink-secondary sm:grid-cols-3">
                    <div className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-axisa-lime" />
                      <span><strong className="text-ink">+100</strong> base per correct</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Zap className="h-4 w-4 shrink-0 text-axisa-sky" />
                      <span><strong className="text-ink">Up to +{Math.round(100 * pace.speedMultiplier)}</strong> speed bonus</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Flame className="h-4 w-4 shrink-0 text-axisa-amber" />
                      <span><strong className="text-ink">×1.5 / ×2</strong> streak bonus</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      Shortcuts: Keys 1–4 / A–D to answer &middot; Enter for next
                    </p>
                    <button type="button" onClick={startRound} className="btn-primary w-full cursor-pointer sm:w-auto">
                      <span>Start {roundLength}-Question Round</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* =============================================================
                  PHASE 2: PLAYING
              ============================================================= */}
              {phase === 'playing' && currentQuestion && (
                <motion.div
                  key="playing"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  {/* Top HUD */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline-strong bg-surface px-5 py-3.5">
                    <div className="flex items-center gap-4">
                      <div>
                        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-muted">
                          Question
                        </span>
                        <span className="font-display text-lg font-semibold text-ink tabular-nums">
                          {String(currentIdx + 1).padStart(2, '0')} / {String(roundQuestions.length).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="h-8 w-px bg-hairline" aria-hidden="true" />

                      <div>
                        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-muted">
                          Score
                        </span>
                        <span className="font-display text-lg font-semibold text-axisa-amber tabular-nums">
                          {score.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {streak >= 2 && (
                        <motion.span
                          key={streak}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className="inline-flex items-center gap-1 rounded-full border border-axisa-amber/40 bg-axisa-amber/12 px-2.5 py-1 font-mono text-[0.68rem] font-semibold text-axisa-amber"
                        >
                          <Flame className="h-3.5 w-3.5" /> {streak} streak
                          {streak >= 5 ? ' · ×2' : streak >= 3 ? ' · ×1.5' : ''}
                        </motion.span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Circular SVG Countdown Timer */}
                      <div className="relative flex h-12 w-12 items-center justify-center" aria-label={`${secondsDisplay} seconds left`}>
                        <svg className="h-12 w-12 -rotate-90" viewBox="0 0 52 52">
                          <circle
                            cx="26"
                            cy="26"
                            r="22"
                            fill="none"
                            stroke="rgba(244,247,251,0.1)"
                            strokeWidth="3.5"
                          />
                          <circle
                            cx="26"
                            cy="26"
                            r="22"
                            fill="none"
                            stroke={timerColor}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeDasharray={circleCircumference}
                            strokeDashoffset={circleCircumference * (1 - timerRatio)}
                            style={{ transition: 'stroke 0.2s ease' }}
                          />
                        </svg>
                        <span
                          className={`absolute font-mono text-xs font-semibold tabular-nums ${
                            timerRatio <= 0.25 && !locked ? 'animate-pulse text-[#fb7185]' : 'text-ink'
                          }`}
                        >
                          {secondsDisplay}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPaused((p) => !p)}
                        disabled={locked}
                        aria-label={paused ? 'Resume timer' : 'Pause timer'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-obsidian text-ink transition-colors hover:border-axisa-amber disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPhase('setup')}
                        aria-label="Exit to quiz setup"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-obsidian text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Round Progress Hairline */}
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-axisa-sky via-axisa-amber to-axisa-lime transition-all duration-500"
                      style={{
                        width: `${((currentIdx + (locked ? 1 : 0)) / roundQuestions.length) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Question Card */}
                  <div className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-surface p-6 sm:p-10">
                    {/* Paused overlay prevents peeking */}
                    {paused && (
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-obsidian/92 p-6 text-center backdrop-blur-md">
                        <Pause className="h-10 w-10 text-axisa-amber" />
                        <p className="mt-4 font-display text-2xl font-semibold text-ink">Quiz Paused</p>
                        <p className="mt-1 text-sm text-ink-secondary">Your countdown timer is safely frozen.</p>
                        <button
                          type="button"
                          onClick={() => setPaused(false)}
                          className="btn-primary mt-6 cursor-pointer"
                        >
                          <Play className="h-4 w-4" /> Resume Question
                        </button>
                      </div>
                    )}

                    {/* Top urgency timer bar inside card */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-obsidian">
                      <div
                        className="h-full origin-left"
                        style={{
                          transform: `scaleX(${timerRatio})`,
                          backgroundColor: timerColor,
                        }}
                      />
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentQuestion.id}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -18 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-axisa-sky/30 bg-axisa-sky/10 px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-axisa-sky">
                          {currentQuestion.topic}
                        </span>

                        <h2 className="mt-5 font-display text-[clamp(1.3rem,2.4vw,1.85rem)] font-semibold leading-[1.3] text-ink">
                          {currentQuestion.q}
                        </h2>

                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                          {currentQuestion.options.map((opt) => {
                            const isCorrectOpt = opt.key === currentQuestion.answer;
                            const isChosen = selectedKey === opt.key;

                            let styleClass =
                              'border-hairline-strong bg-obsidian/80 text-ink hover:border-axisa-amber/60 hover:bg-surface-elevated';
                            if (locked) {
                              if (isCorrectOpt) {
                                styleClass =
                                  'border-axisa-lime bg-axisa-lime/15 text-ink shadow-[0_0_24px_-8px_rgba(162,208,26,0.45)]';
                              } else if (isChosen && !isCorrectOpt) {
                                styleClass = 'border-[#f43f5e] bg-[#f43f5e]/15 text-ink';
                              } else {
                                styleClass = 'border-hairline bg-obsidian/45 text-ink-muted opacity-65';
                              }
                            }

                            return (
                              <button
                                key={opt.key}
                                type="button"
                                disabled={locked}
                                onClick={() => finalizeAnswer(opt.key, false)}
                                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all disabled:cursor-default ${styleClass}`}
                              >
                                <div className="flex items-center gap-3.5">
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${
                                      locked && isCorrectOpt
                                        ? 'border-axisa-lime bg-axisa-lime text-[var(--axisa-btn-primary-ink)]'
                                        : locked && isChosen && !isCorrectOpt
                                          ? 'border-[#f43f5e] bg-[#f43f5e] text-white'
                                          : 'border-hairline-strong bg-surface text-axisa-amber'
                                    }`}
                                  >
                                    {opt.key}
                                  </span>
                                  <span className="text-sm font-medium leading-snug sm:text-[0.95rem]">
                                    {opt.text}
                                  </span>
                                </div>
                                {locked && isCorrectOpt && (
                                  <Check className="h-4.5 w-4.5 shrink-0 text-axisa-lime" />
                                )}
                                {locked && isChosen && !isCorrectOpt && (
                                  <X className="h-4.5 w-4.5 shrink-0 text-[#fb7185]" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Instant Feedback & Points Breakdown */}
                        <AnimatePresence>
                          {locked && lastPoints && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-hairline-strong bg-surface-elevated/80 p-4 sm:flex-row sm:items-center sm:px-5"
                            >
                              <div>
                                {lastPoints.isCorrect ? (
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-axisa-lime">
                                      <Sparkles className="h-4 w-4" /> Correct! +{lastPoints.totalPoints} pts
                                    </span>
                                    <span className="font-mono text-[0.68rem] text-ink-muted">
                                      ({lastPoints.basePoints} base + {lastPoints.speedBonus} speed
                                      {lastPoints.streakMultiplier > 1
                                        ? ` × ${lastPoints.streakMultiplier} streak`
                                        : ''}
                                      )
                                    </span>
                                  </div>
                                ) : (
                                  <p className="text-sm text-ink">
                                    <span className="font-semibold text-[#fb7185]">
                                      {timedOut ? "Time's up!" : 'Not quite!'}
                                    </span>{' '}
                                    <span className="text-ink-secondary">
                                      Answer:{' '}
                                      <strong className="text-axisa-lime">
                                        {currentQuestion.answer}.{' '}
                                        {currentQuestion.options.find((o) => o.key === currentQuestion.answer)?.text}
                                      </strong>
                                    </span>
                                  </p>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={goNext}
                                className="btn-primary shrink-0 cursor-pointer text-xs"
                              >
                                <span>
                                  {currentIdx + 1 >= roundQuestions.length ? 'View Final Results' : 'Next Question'}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* =============================================================
                  PHASE 3: RESULTS
              ============================================================= */}
              {phase === 'results' && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-8"
                >
                  <div className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-surface p-8 text-center sm:p-12">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full blur-[100px]"
                      style={{ backgroundColor: `${rank.color}28` }}
                    />
                    <div className="relative">
                      <div
                        className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border"
                        style={{
                          color: rank.color,
                          borderColor: `${rank.color}55`,
                          backgroundColor: `${rank.color}15`,
                        }}
                      >
                        <Trophy className="h-8 w-8" />
                      </div>

                      {isNewBest && (
                        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-axisa-lime/45 bg-axisa-lime/15 px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-axisa-lime">
                          <Award className="h-3.5 w-3.5" /> New Personal Best!
                        </p>
                      )}

                      <p
                        className="mt-4 font-mono text-xs uppercase tracking-[0.2em]"
                        style={{ color: rank.color }}
                      >
                        {rank.label}
                      </p>
                      <p className="mt-2 font-display text-[clamp(2.8rem,6vw,4.5rem)] font-semibold leading-none text-ink tabular-nums">
                        {score.toLocaleString('en-IN')}{' '}
                        <span className="text-xl font-normal text-ink-muted">pts</span>
                      </p>
                      <p className="mx-auto mt-3 max-w-md text-sm text-ink-secondary">{rank.note}</p>

                      {/* Stat Tiles */}
                      <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-2xl border border-hairline bg-obsidian/70 p-4">
                          <span className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink-muted">
                            Accuracy
                          </span>
                          <span className="mt-1 block font-display text-2xl font-semibold text-ink">
                            {accuracy}%
                          </span>
                          <span className="text-[0.7rem] text-ink-muted">
                            {totalCorrect}/{roundQuestions.length} correct
                          </span>
                        </div>
                        <div className="rounded-2xl border border-hairline bg-obsidian/70 p-4">
                          <span className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink-muted">
                            Avg. Time
                          </span>
                          <span className="mt-1 block font-display text-2xl font-semibold text-axisa-sky">
                            {avgTime}s
                          </span>
                          <span className="text-[0.7rem] text-ink-muted">per question</span>
                        </div>
                        <div className="rounded-2xl border border-hairline bg-obsidian/70 p-4">
                          <span className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink-muted">
                            Fastest Hit
                          </span>
                          <span className="mt-1 block font-display text-2xl font-semibold text-axisa-lime">
                            {fastestCorrect !== null ? `${fastestCorrect}s` : '—'}
                          </span>
                          <span className="text-[0.7rem] text-ink-muted">quickest correct</span>
                        </div>
                        <div className="rounded-2xl border border-hairline bg-obsidian/70 p-4">
                          <span className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink-muted">
                            Best Streak
                          </span>
                          <span className="mt-1 block font-display text-2xl font-semibold text-axisa-amber">
                            {bestStreak}
                          </span>
                          <span className="text-[0.7rem] text-ink-muted">in a row</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                        <button type="button" onClick={startRound} className="btn-primary cursor-pointer">
                          <RotateCcw className="h-4 w-4" /> Play Another Set
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhase('setup')}
                          className="btn-secondary cursor-pointer"
                        >
                          <SlidersHorizontal className="h-4 w-4" /> Change Settings
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyShare}
                          className="btn-secondary cursor-pointer"
                        >
                          <Copy className="h-4 w-4" /> {copied ? 'Copied!' : 'Copy Score'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Round Breakdown Review */}
                  <div className="rounded-3xl border border-hairline bg-surface p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        Round Review &amp; Timing Breakdown
                      </h3>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setReviewFilter('all')}
                          className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[0.68rem] ${
                            reviewFilter === 'all'
                              ? 'border-axisa-amber bg-axisa-amber font-semibold text-[var(--axisa-btn-primary-ink)]'
                              : 'border-hairline-strong text-ink-secondary'
                          }`}
                        >
                          All ({history.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setReviewFilter('missed')}
                          className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[0.68rem] ${
                            reviewFilter === 'missed'
                              ? 'border-[#f43f5e] bg-[#f43f5e] font-semibold text-white'
                              : 'border-hairline-strong text-ink-secondary'
                          }`}
                        >
                          Missed ({history.length - totalCorrect})
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 divide-y divide-hairline">
                      {visibleReview.map((rec, i) => (
                        <div key={`${rec.question.id}-${i}`} className="py-5 first:pt-2 last:pb-0">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <p className="max-w-2xl font-display text-base font-medium text-ink">
                              {rec.question.q}
                            </p>
                            <div className="flex items-center gap-2 font-mono text-[0.68rem]">
                              <span className="inline-flex items-center gap-1 text-ink-muted">
                                <Clock className="h-3 w-3" /> {rec.timeTakenSec}s
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                                  rec.isCorrect
                                    ? 'bg-axisa-lime/15 text-axisa-lime'
                                    : 'bg-[#f43f5e]/15 text-[#fb7185]'
                                }`}
                              >
                                {rec.isCorrect ? `+${rec.totalPoints} pts` : rec.timedOut ? 'Timeout' : '0 pts'}
                              </span>
                            </div>
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 text-xs">
                            <span className="text-ink-muted">
                              Correct:{' '}
                              <strong className="text-axisa-lime">
                                {rec.question.answer}.{' '}
                                {rec.question.options.find((o) => o.key === rec.question.answer)?.text}
                              </strong>
                            </span>
                            {!rec.isCorrect && (
                              <span className="text-ink-muted">
                                Your pick:{' '}
                                <strong className="text-[#fb7185]">
                                  {rec.selected
                                    ? `${rec.selected}. ${rec.question.options.find((o) => o.key === rec.selected)?.text}`
                                    : 'No answer'}
                                </strong>
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                      {visibleReview.length === 0 && (
                        <p className="py-8 text-center text-sm text-axisa-lime">
                          Perfect round — nothing missed!
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
