import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useMotionConfig } from '../hooks/useMotionConfig';

interface CountUpTextProps {
  value: string;
  duration?: number;
  className?: string;
}

interface Segment {
  isNumber: boolean;
  raw: string;
  target: number;
  decimals: number;
  hasComma: boolean;
}

function parseSegments(input: string): Segment[] {
  const parts = input.split(/(\d[\d,]*\.?\d*)/g);
  return parts
    .filter((p) => p.length > 0)
    .map((part) => {
      if (/^\d[\d,]*\.?\d*$/.test(part)) {
        const clean = part.replace(/,/g, '');
        const dotIdx = clean.indexOf('.');
        const decimals = dotIdx >= 0 ? clean.length - dotIdx - 1 : 0;
        return {
          isNumber: true,
          raw: part,
          target: parseFloat(clean),
          decimals,
          hasComma: part.includes(','),
        };
      }
      return {
        isNumber: false,
        raw: part,
        target: 0,
        decimals: 0,
        hasComma: false,
      };
    });
}

function formatSegment(seg: Segment, progress: number): string {
  if (!seg.isNumber) return seg.raw;
  if (progress >= 0.999) return seg.raw;

  const current = seg.target * progress;
  if (seg.decimals > 0) {
    const fixed = current.toFixed(seg.decimals);
    if (!seg.hasComma) return fixed;
    const [intPart, decPart] = fixed.split('.');
    return `${Number(intPart).toLocaleString('en-US')}.${decPart}`;
  }
  const rounded = Math.round(current);
  return seg.hasComma ? rounded.toLocaleString('en-US') : String(rounded);
}

export function CountUpText({ value, duration = 1.15, className = '' }: CountUpTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const { prefersReducedMotion } = useMotionConfig();
  const segments = useMemo(() => parseSegments(value), [value]);
  const [progress, setProgress] = useState(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }
    if (!inView) return;

    const controls = animate(0, 1, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(latest),
    });

    return () => controls.stop();
  }, [inView, duration, prefersReducedMotion]);

  const display = useMemo(() => {
    if (progress >= 0.999) return value;
    return segments.map((seg) => formatSegment(seg, progress)).join('');
  }, [segments, progress, value]);

  return (
    <span ref={ref} aria-label={value} className={className}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
