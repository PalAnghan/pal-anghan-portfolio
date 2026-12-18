import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WHY_DATA_PILLARS, type WhyDataPillar } from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { HairlineRule } from './HairlineRule';

const CARD_PARALLAX: [number, number][] = [
  [28, -14],
  [10, -4],
  [44, -22],
];

function WhyDataCard({
  pillar,
  idx,
  scrollYProgress,
}: {
  pillar: WhyDataPillar;
  idx: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();
  const [startY, endY] = CARD_PARALLAX[idx] ?? [20, -10];

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isMobileOrTouch ? [8, -4] : [startY, endY]
  );

  const indexY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -18]
  );

  return (
    <motion.article
      style={{ y }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="theme-sync group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[var(--accent)]/45"
    >
      {/* Subtle Surface Tint on Hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 85% 15%, var(--accent-soft), transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Bold Oversized Background Index */}
      <motion.span
        style={{ y: indexY }}
        aria-hidden="true"
        className="theme-sync pointer-events-none select-none absolute -top-3 right-4 font-display font-extrabold text-[5.5rem] sm:text-[6.5rem] leading-none tracking-[-0.06em] text-white/[0.045] group-hover:text-[var(--accent)]/15"
      >
        {pillar.index}
      </motion.span>

      <div className="relative z-10 space-y-4">
        <div className="theme-sync pr-24 sm:pr-28 font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
          {pillar.label}
        </div>
        <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.03em] text-[#F4F4F5]">
          {pillar.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-[#8B8D98]">
          {pillar.description}
        </p>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/[0.08]">
        <span className="theme-sync inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.13em] text-[#F4F4F5]/85">
          <span
            className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"
            aria-hidden="true"
          />
          <span>{pillar.proofBadge}</span>
        </span>
      </div>
    </motion.article>
  );
}

export function WhyDataSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useMotionConfig();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      id="why-data"
      ref={sectionRef}
      className="relative z-10 bg-transparent text-[#F4F4F5] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="pb-10 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98] mb-4">
                <span
                  className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>02 / WHY DATA MATTERS</span>
              </div>
              <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.75rem)] tracking-[-0.04em] leading-[1.02]">
                Raw data is noise.{' '}
                <span className="theme-sync text-[var(--accent)]">
                  Decisions require clarity.
                </span>
              </h2>
            </div>

            <div className="theme-sync font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)] lg:text-right">
              SIGNAL OVER NOISE
            </div>
          </div>
          <HairlineRule />
        </div>

        {/* 3-Column Parallax Stagger Storytelling Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:pb-6">
          {WHY_DATA_PILLARS.map((pillar, idx) => (
            <WhyDataCard
              key={pillar.index}
              pillar={pillar}
              idx={idx}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Compact Closing Editorial Statement */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="theme-sync mt-10 sm:mt-14 p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#111215]/75 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <p className="font-display font-semibold text-lg sm:text-2xl tracking-[-0.02em] text-[#F4F4F5]">
            &ldquo;Every business has the data. The advantage goes to{' '}
            <span className="theme-sync text-[var(--accent)]">
              the team that decodes it first.
            </span>
            &rdquo;
          </p>
          <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98] whitespace-nowrap">
            LEAKS · EVIDENCE · VELOCITY
          </span>
        </motion.div>
      </div>
    </section>
  );
}
