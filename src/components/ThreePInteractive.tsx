import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { THREE_P_STAGES, type Stage3P } from '../data/axisaData';

interface ThreePInteractiveProps {
  compact?: boolean;
}

export function ThreePInteractive({ compact = false }: ThreePInteractiveProps) {
  const [activeId, setActiveId] = useState<Stage3P['id']>('perceive');
  const activeStage = THREE_P_STAGES.find((s) => s.id === activeId) ?? THREE_P_STAGES[0];
  const activeIndex = THREE_P_STAGES.findIndex((s) => s.id === activeId);

  return (
    <div className="relative">
      {/* Stage Selector Bar */}
      <div
        role="tablist"
        aria-label="The 3P Learning System stages"
        className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3"
      >
        {THREE_P_STAGES.map((stage, idx) => {
          const isSelected = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-3p-${stage.id}`}
              id={`tab-3p-${stage.id}`}
              onClick={() => setActiveId(stage.id)}
              className={`relative cursor-pointer px-6 py-5 text-left transition-colors sm:py-6 ${
                isSelected
                  ? 'bg-surface-elevated text-ink'
                  : 'bg-surface/85 text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={compact ? 'three-p-bar-home' : 'three-p-bar-page'}
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: stage.accent }}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-xs tracking-[0.18em]"
                  style={{ color: isSelected ? stage.accent : '#7f91a8' }}
                >
                  STAGE {stage.number}
                </span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted">
                  0{idx + 1}/03
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
                {stage.title}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{stage.verb}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split Interactive Stage */}
      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Precision Learning Axis Diagram */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-hairline bg-surface p-6 sm:p-8 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 axis-grid-fine opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl transition-colors duration-500"
            style={{ backgroundColor: `${activeStage.accent}24` }}
          />

          <div className="relative flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
            <span>AXISA / 3P CURVE</span>
            <span style={{ color: activeStage.accent }}>{activeStage.cadence}</span>
          </div>

          {/* Animated SVG Learning Progression Diagram */}
          <div className="relative my-8">
            <svg viewBox="0 0 360 220" className="h-auto w-full" aria-hidden="true">
              {/* Coordinate Axes */}
              <line x1="34" y1="186" x2="340" y2="186" stroke="rgba(244,247,251,0.18)" strokeWidth="1" />
              <line x1="34" y1="186" x2="34" y2="24" stroke="rgba(244,247,251,0.18)" strokeWidth="1" />
              <text x="275" y="206" fill="#7f91a8" fontSize="9" fontFamily="IBM Plex Mono">
                CONSISTENCY →
              </text>
              <text x="12" y="18" fill="#7f91a8" fontSize="9" fontFamily="IBM Plex Mono">
                MASTERY
              </text>

              {/* Dashed Reference Grid */}
              <line x1="34" y1="136" x2="340" y2="136" stroke="rgba(244,247,251,0.06)" strokeDasharray="3 5" />
              <line x1="34" y1="84" x2="340" y2="84" stroke="rgba(244,247,251,0.06)" strokeDasharray="3 5" />

              {/* Full curve ghost */}
              <path
                d="M 34 178 C 96 172, 118 140, 142 132 C 176 120, 206 94, 236 86 C 268 78, 294 48, 326 36"
                fill="none"
                stroke="rgba(244,247,251,0.15)"
                strokeWidth="2"
              />

              {/* Active illuminated progress path */}
              <motion.path
                d="M 34 178 C 96 172, 118 140, 142 132 C 176 120, 206 94, 236 86 C 268 78, 294 48, 326 36"
                fill="none"
                stroke={activeStage.accent}
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={false}
                animate={{
                  pathLength: activeIndex === 0 ? 0.36 : activeIndex === 1 ? 0.7 : 1,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Stage Nodes */}
              {[
                { cx: 142, cy: 132, label: '01 PERCEIVE', color: '#5dacef', idx: 0 },
                { cx: 236, cy: 86, label: '02 PRACTICE', color: '#ffa600', idx: 1 },
                { cx: 326, cy: 36, label: '03 PERFORM', color: '#a2d01a', idx: 2 },
              ].map((node) => {
                const isNodeActive = activeIndex === node.idx;
                const isNodePassed = activeIndex >= node.idx;
                return (
                  <g key={node.label}>
                    {isNodeActive && (
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        r="14"
                        fill={node.color}
                        opacity="0.22"
                        initial={{ scale: 0.7 }}
                        animate={{ scale: [0.85, 1.25, 0.85] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={isNodeActive ? 6 : 4.5}
                      fill={isNodePassed ? node.color : '#101929'}
                      stroke={node.color}
                      strokeWidth="2"
                    />
                    <text
                      x={node.cx - (node.idx === 2 ? 64 : 28)}
                      y={node.cy - 14}
                      fill={isNodeActive ? '#f4f7fb' : '#7f91a8'}
                      fontSize="9.5"
                      fontWeight={isNodeActive ? '600' : '400'}
                      fontFamily="IBM Plex Mono"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="relative flex items-center justify-between border-t border-hairline pt-4">
            <span className="text-xs text-ink-muted">
              Cumulative cycle across Classes 6–10
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[0.7rem]"
              style={{ color: activeStage.accent }}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              STAGE 0{activeIndex + 1}
            </span>
          </div>
        </div>

        {/* Right: Active Stage Content Panel */}
        <div className="relative overflow-hidden rounded-3xl border border-hairline bg-surface p-6 sm:p-10 lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              role="tabpanel"
              id={`panel-3p-${activeStage.id}`}
              aria-labelledby={`tab-3p-${activeStage.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em]"
                    style={{
                      color: activeStage.accent,
                      borderColor: `${activeStage.accent}44`,
                      backgroundColor: `${activeStage.accent}12`,
                    }}
                  >
                    {activeStage.number} / {activeStage.title}
                  </span>
                  <span className="text-sm font-medium text-ink-muted">{activeStage.verb}</span>
                </div>

                <h3 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-[1.12] text-ink">
                  {activeStage.tagline}
                </h3>

                <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.72] text-ink-secondary">
                  {activeStage.summary}
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {activeStage.howItWorks.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-hairline bg-surface-elevated/45 p-3.5 text-sm leading-snug text-ink-secondary"
                    >
                      <span
                        className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${activeStage.accent}20`, color: activeStage.accent }}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: activeStage.accent }}
                    aria-hidden="true"
                  />
                  <p className="text-sm text-ink">
                    <span className="font-semibold">Result:</span>{' '}
                    <span className="text-ink-secondary">{activeStage.outcome}</span>
                  </p>
                </div>

                {compact && (
                  <Link
                    to="/3p-learning-system"
                    className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-axisa-amber hover:text-axisa-amber-bright"
                  >
                    <span>Explore 3P</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Stage Pagination Controls */}
      <div className="mt-5 flex items-center justify-between px-1">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
          Click any stage to inspect the workflow
        </span>
        <div className="flex items-center gap-2">
          {THREE_P_STAGES.map((stage, i) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              aria-label={`View stage ${i + 1}: ${stage.title}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                activeId === stage.id ? 'w-8' : 'w-2 bg-hairline-strong hover:bg-ink-muted'
              }`}
              style={activeId === stage.id ? { backgroundColor: stage.accent } : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
