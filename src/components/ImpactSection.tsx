import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, RotateCcw, Terminal, XCircle } from 'lucide-react';
import {
  CONTACT_LINKS,
  IMPACT_STATS,
  SQL_CHALLENGES,
  TOP_POSTS,
} from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { CountUpText } from './CountUpText';
import { HairlineRule } from './HairlineRule';

const MAX_IMPRESSIONS = TOP_POSTS[0]?.impressions ?? 72644;

export function ImpactSection() {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const { prefersReducedMotion } = useMotionConfig();

  const activeChallenge = SQL_CHALLENGES[challengeIdx];

  const switchChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setPickedOption(null);
  };

  return (
    <section
      id="impact"
      className="relative z-10 bg-transparent text-[#F4F4F5] py-20 sm:py-32 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36"
    >
      <div className="max-w-[1320px] mx-auto space-y-20 sm:space-y-24">
        {/* Header */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98] mb-4">
                <span
                  className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>04 / LINKEDIN CREATOR IMPACT</span>
              </div>
              <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.75rem)] tracking-[-0.04em] leading-[1.02]">
                387K+ impressions teaching SQL &amp; Python.
              </h2>
            </div>

            <a
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-sync self-start lg:self-end inline-flex items-center gap-2 rounded-full px-5 py-2.5 border border-white/[0.12] hover:border-[var(--accent)]/60 font-mono-label text-xs uppercase tracking-[0.14em] text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              <span>Follow on LinkedIn</span>
              <ArrowUpRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
            </a>
          </div>
          <HairlineRule />

          {/* 4 Key Reach Metrics with Scroll-Triggered Count-Ups */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] bg-[#111215]/85 backdrop-blur-sm">
            {IMPACT_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="p-6 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div className="theme-sync font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  0{idx + 1} / {stat.label}
                </div>
                <div className="font-display font-extrabold text-3xl sm:text-[2.5rem] tracking-[-0.04em] text-[#F4F4F5]">
                  <CountUpText value={stat.value} duration={1.25} />
                </div>
                <div className="font-mono-label text-[11px] text-[#8B8D98]">{stat.detail}</div>
              </motion.div>
            ))}
          </div>

          {/* Top Performing Posts Ranked Rows */}
          <div className="mt-14">
            <div className="flex items-center justify-between mb-5 font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98]">
              <span>TOP PERFORMING SQL &amp; PYTHON CHALLENGE POSTS</span>
              <span>IMPRESSIONS</span>
            </div>

            <HairlineRule />
            <div className="divide-y divide-white/[0.08]">
              {TOP_POSTS.map((post, idx) => {
                const pct = Math.max(14, Math.round((post.impressions / MAX_IMPRESSIONS) * 100));
                return (
                  <motion.div
                    key={post.rank}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.48, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden py-5 px-3 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-center group"
                  >
                    {/* Proportional horizontal bar-fill sweep (0% -> target width) */}
                    <motion.div
                      initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.95, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        width: `${pct}%`,
                        transformOrigin: '0% 50%',
                        background:
                          'linear-gradient(90deg, var(--accent-soft) 0%, var(--surface-tint) 100%)',
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 lg:col-span-2 flex items-center gap-3 font-mono-label text-xs">
                      <span className="theme-sync text-[var(--accent)]">{post.rank}</span>
                      <span className="px-2 py-0.5 rounded border border-white/[0.08] text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5]/85">
                        {post.category}
                      </span>
                    </div>

                    <div className="relative z-10 lg:col-span-5">
                      <div className="font-display font-semibold text-base text-[#F4F4F5]">
                        {post.title}
                      </div>
                      {post.subtitle && (
                        <div className="mt-0.5 text-sm text-[#8B8D98]">{post.subtitle}</div>
                      )}
                    </div>

                    <div className="relative z-10 lg:col-span-5 lg:text-right font-mono-label text-xs sm:text-sm text-[#F4F4F5]">
                      <span className="sm:whitespace-nowrap">{post.impressionsLabel}</span>
                      <span className="block sm:inline sm:ml-3 text-xs text-[#8B8D98] sm:whitespace-nowrap">
                        {post.engagementLabel}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <HairlineRule />
          </div>
        </div>

        {/* Interactive SQL Challenge */}
        <div
          id="sql-challenge"
          className="rounded-2xl border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm p-5 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/[0.08]">
            <div>
              <div className="theme-sync inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                <Terminal className="w-3.5 h-3.5" />
                <span>{activeChallenge.tag}</span>
              </div>
              <h3 className="mt-2 font-display font-bold text-xl sm:text-3xl tracking-[-0.03em] text-[#F4F4F5]">
                {activeChallenge.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {SQL_CHALLENGES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchChallenge(idx)}
                  className={`theme-sync px-3 py-1.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.14em] border active:scale-[0.97] cursor-pointer ${
                    idx === challengeIdx
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[#09090B]'
                      : 'border-white/[0.1] text-[#8B8D98] hover:text-[#F4F4F5]'
                  }`}
                >
                  Challenge 0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-base text-[#8B8D98] leading-relaxed">
                {activeChallenge.prompt}
              </p>
              <pre className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4 sm:p-5 font-mono-label text-xs sm:text-sm leading-relaxed text-[#F4F4F5] overflow-x-auto">
                <code>{activeChallenge.sql}</code>
              </pre>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {activeChallenge.options.map((opt) => {
                const selected = pickedOption === opt.id;
                const correct = opt.id === activeChallenge.correctId;
                const answered = pickedOption !== null;

                let style =
                  'border-white/[0.08] bg-[#09090B] hover:border-[var(--accent)]/50 text-[#F4F4F5]';
                if (answered) {
                  if (correct) {
                    style = 'border-[var(--accent)] bg-[var(--accent-soft)] text-[#F4F4F5]';
                  } else if (selected && !correct) {
                    style = 'border-white/[0.2] bg-[#09090B] text-[#8B8D98]';
                  } else {
                    style = 'border-white/[0.05] bg-[#09090B]/50 text-[#8B8D98]/60';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => setPickedOption(opt.id)}
                    className={`theme-sync w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3 ${style} ${
                      answered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="font-mono-label text-xs sm:text-sm">
                      <span className="theme-sync text-[var(--accent)] mr-2.5 uppercase">
                        {opt.id}.
                      </span>
                      {opt.label}
                    </span>
                    {answered && correct && (
                      <CheckCircle2 className="theme-sync w-4 h-4 text-[var(--accent)] shrink-0" />
                    )}
                    {answered && selected && !correct && (
                      <XCircle className="w-4 h-4 text-[#8B8D98] shrink-0" />
                    )}
                  </button>
                );
              })}

              {pickedOption && (
                <div className="theme-sync mt-3 p-4 rounded-xl border border-[var(--accent)]/40 bg-[#09090B] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="theme-sync font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                      {pickedOption === activeChallenge.correctId
                        ? 'Correct — Edge Case Solved'
                        : 'Caught by the SQL Edge Case'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPickedOption(null)}
                      className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#8B8D98] hover:text-[#F4F4F5] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <p className="text-sm text-[#8B8D98] leading-relaxed">
                    {activeChallenge.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
