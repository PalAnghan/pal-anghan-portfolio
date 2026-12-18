import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionConfig } from '../hooks/useMotionConfig';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  tiltMaxDeg?: number;
}

export function TiltCard({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  tiltMaxDeg = 5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();
  const disableTilt = isMobileOrTouch || prefersReducedMotion;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableTilt) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * tiltMaxDeg * 2);
    rotateY.set((px - 0.5) * tiltMaxDeg * 2);
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    if (disableTilt) return;
    rotateX.set(0);
    rotateY.set(0);
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const content = (
    <div style={disableTilt ? undefined : { perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          disableTilt
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`theme-sync relative h-full border border-white/[0.08] bg-[#111215]/85 backdrop-blur-sm hover:border-[var(--accent)]/40 overflow-hidden ${className}`}
      >
        {/* Cursor-tracking radial spotlight glow (desktop only) */}
        {!disableTilt && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.opacity,
              background: `radial-gradient(460px circle at ${spotlight.x}px ${spotlight.y}px, var(--accent-glow), transparent 65%)`,
            }}
            aria-hidden="true"
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className="block h-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[#f4f4f5]"
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className="block w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-2xl"
      >
        {content}
      </div>
    );
  }

  return content;
}
