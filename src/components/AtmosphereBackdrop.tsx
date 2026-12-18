import { motion, useScroll, useTransform } from 'framer-motion';
import { useMotionConfig } from '../hooks/useMotionConfig';

export function AtmosphereBackdrop() {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useMotionConfig();

  // Subtle architectural grid depth & cohesive var(--accent) glow panning softly on scroll
  const gridY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -64]);
  const glowY = useTransform(scrollYProgress, [0, 1], ['22%', '78%']);
  const glowX = useTransform(scrollYProgress, [0, 0.5, 1], ['76%', '24%', '55%']);

  return (
    <div
      className="theme-sync pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-obsidian)]"
      aria-hidden="true"
    >
      {/* Unified Faint Hairline Architectural Data Grid */}
      <motion.div style={{ y: gridY }} className="absolute -inset-y-24 inset-x-0 opacity-40">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.028) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </motion.div>

      {/* Live Theme-Synced Ambient Depth Shifting Gently Across Chapters */}
      <motion.div
        style={{
          left: glowX,
          top: glowY,
          transform: 'translate(-50%, -50%)',
        }}
        className="absolute w-[68vw] h-[54vh] min-w-[360px] min-h-[320px] rounded-full opacity-100"
      >
        <div
          className="theme-sync w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--accent-glow), rgba(17, 18, 21, 0.25) 45%, transparent 72%)',
          }}
        />
      </motion.div>
    </div>
  );
}
