import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { HairlineRule } from './HairlineRule';

export function AboutSection() {
  const { prefersReducedMotion } = useMotionConfig();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 55%'],
  });

  const lineScaleX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  return (
    <section
      id="about"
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
                <span>01 / ABOUT ME · MY JOURNEY</span>
              </div>
              <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.75rem)] tracking-[-0.04em] leading-[1.02]">
                From full-stack code to business clarity.
              </h2>
            </div>

            <div className="theme-sync font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)] lg:text-right">
              2023 → 2026 PROGRESSION
            </div>
          </div>
          <HairlineRule />
        </div>

        {/* Scroll-Drawn Horizontal Timeline Track + Sequential Cards */}
        <div ref={trackRef} className="relative">
          {/* Desktop Horizontal Self-Drawing Connector Line */}
          <div
            className="hidden lg:block relative mb-6 h-5"
            aria-hidden="true"
          >
            <div className="absolute top-1/2 inset-x-0 h-px -translate-y-1/2 bg-white/[0.08]" />
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
              className="theme-sync absolute top-1/2 inset-x-0 h-[2px] -translate-y-1/2 bg-[var(--accent)] shadow-[0_0_16px_rgba(var(--accent-rgb),0.55)]"
            />
            <div className="relative grid grid-cols-4 gap-4 h-full items-center">
              {JOURNEY_MILESTONES.map((step, idx) => (
                <div key={step.year} className="flex items-center gap-2">
                  <motion.span
                    initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.35, delay: idx * 0.14 }}
                    className="theme-sync w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[#09090B] shadow-[0_0_12px_rgba(var(--accent-rgb),0.65)]"
                  />
                  <span className="theme-sync font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] bg-[#09090B]/90 px-2 py-0.5 rounded">
                    {step.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Sequential Milestone Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {JOURNEY_MILESTONES.map((step, idx) => (
              <motion.div
                key={step.year}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="theme-sync p-6 rounded-2xl border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm flex flex-col justify-between gap-4 hover:border-[var(--accent)]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="theme-sync font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      {step.year}
                    </span>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B8D98]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-[-0.02em] text-[#F4F4F5]">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#8B8D98]">{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Signature Closing Line */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#111215]/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-display font-semibold text-lg sm:text-2xl tracking-[-0.02em] text-[#F4F4F5]">
            &ldquo;Code builds the product. Data reveals the truth.{' '}
            <span className="theme-sync text-[var(--accent)]">I bridge both.</span>&rdquo;
          </p>
          <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#8B8D98] whitespace-nowrap">
            SQL · POWER BI · PYTHON · EXCEL
          </span>
        </div>
      </div>
    </section>
  );
}
