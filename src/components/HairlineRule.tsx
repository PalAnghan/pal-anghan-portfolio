import { motion } from 'framer-motion';
import { useMotionConfig } from '../hooks/useMotionConfig';

interface HairlineRuleProps {
  className?: string;
}

export function HairlineRule({ className = '' }: HairlineRuleProps) {
  const { prefersReducedMotion } = useMotionConfig();

  if (prefersReducedMotion) {
    return <div className={`h-px w-full bg-white/[0.08] ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full bg-white/[0.08] ${className}`}
      aria-hidden="true"
    />
  );
}
