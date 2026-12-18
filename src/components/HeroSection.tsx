import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CONTACT_LINKS, HERO_THEMES, HeroTheme } from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { MagneticButton } from './MagneticButton';
import { PendulumHero3D } from './PendulumHero3D';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface HeroSectionProps {
  onExploreWork: () => void;
}

const MAX_ANGLE = 0.78;

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

export function HeroSection({ onExploreWork }: HeroSectionProps) {
  const { activeTheme, setActiveTheme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedSide, setReducedSide] = useState<'split' | 'answer' | 'question'>('split');

  const sectionRef = useRef<HTMLElement>(null);
  const answerLayerRef = useRef<HTMLDivElement>(null);
  const bobHandleRef = useRef<HTMLDivElement>(null);

  // Physics state stored in refs for 60fps zero-rerender motion
  const thetaRef = useRef(0.06);
  const omegaRef = useRef(0.14);
  const draggingRef = useRef(false);
  const targetThetaRef = useRef(0.06);

  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();

  // Pause offscreen WebGL when scrolled past Hero
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Unified 60fps damped pendulum physics + live diagonal clip-path sync
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyGeometry = (theta: number) => {
      const container = sectionRef.current;
      const w = container ? container.clientWidth : window.innerWidth;
      const h = container ? container.clientHeight : window.innerHeight;
      const safeW = Math.max(w, 1);

      const bottomPct = 50 + (h / safeW) * Math.tan(theta) * 100;

      if (answerLayerRef.current) {
        answerLayerRef.current.style.clipPath = `polygon(0% 0%, 50% 0%, ${bottomPct.toFixed(
          3
        )}% 100%, 0% 100%)`;
      }

      if (bobHandleRef.current) {
        const cablePx = h * 0.56;
        const bobX = safeW * 0.5 + cablePx * Math.sin(theta);
        const bobY = cablePx * Math.cos(theta);
        bobHandleRef.current.style.transform = `translate3d(${bobX.toFixed(
          1
        )}px, ${bobY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    };

    if (prefersReducedMotion) {
      const staticTheta =
        reducedSide === 'answer' ? 0.52 : reducedSide === 'question' ? -0.52 : 0;
      thetaRef.current = staticTheta;
      omegaRef.current = 0;
      applyGeometry(staticTheta);
      return;
    }

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.033);
      lastTime = now;

      if (isVisible) {
        if (draggingRef.current) {
          const prev = thetaRef.current;
          const next = prev + (targetThetaRef.current - prev) * Math.min(1, dt * 18);
          omegaRef.current = dt > 0.001 ? clamp((next - prev) / dt, -5.5, 5.5) : 0;
          thetaRef.current = next;
        } else {
          // Damped gravity pendulum + subtle ambient breeze scaled for viewport aspect
          const gravityOverL = 11.5;
          const damping = 0.72;
          const breezeAmp = isMobileOrTouch ? 0.07 : 0.18;
          const ambientBreeze = Math.sin(now * 0.00135) * breezeAmp;
          const alpha =
            -gravityOverL * Math.sin(thetaRef.current) -
            damping * omegaRef.current +
            ambientBreeze;

          omegaRef.current += alpha * dt;
          thetaRef.current = clamp(thetaRef.current + omegaRef.current * dt, -MAX_ANGLE, MAX_ANGLE);
        }

        applyGeometry(thetaRef.current);
      }

      rafId = requestAnimationFrame(step);
    };

    applyGeometry(thetaRef.current);
    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [isVisible, isMobileOrTouch, prefersReducedMotion, reducedSide]);

  const updateTargetAngleFromClient = (clientX: number, clientY: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const anchorX = rect.left + rect.width * 0.5;
    const dx = clientX - anchorX;
    const dy = Math.max(clientY - rect.top, 80);
    targetThetaRef.current = clamp(Math.atan2(dx, dy), -MAX_ANGLE, MAX_ANGLE);
  };

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      updateTargetAngleFromClient(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    // Allow vertical touch scrolling outside the bob handle on mobile/touch
    if (e.pointerType !== 'mouse') return;
    draggingRef.current = true;
    setIsDragging(true);
    updateTargetAngleFromClient(e.clientX, e.clientY);
  };

  const handleBobPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    e.stopPropagation();
    draggingRef.current = true;
    setIsDragging(true);
    updateTargetAngleFromClient(e.clientX, e.clientY);
  };

  const handleThemeSelect = (theme: HeroTheme) => {
    setActiveTheme(theme);
    if (!prefersReducedMotion) {
      omegaRef.current += thetaRef.current >= 0 ? -0.95 : 0.95;
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerDown={handleCanvasPointerDown}
      className={`relative min-h-[100svh] w-full overflow-hidden border-b border-white/[0.08] select-none ${
        isDragging ? 'cursor-grabbing' : 'md:cursor-grab'
      }`}
      style={{ backgroundColor: activeTheme.darkBg }}
    >
      {/* BASE LAYER (Right Side — The Question on Dark Ground) */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{ backgroundColor: activeTheme.darkBg }}
      >
        <div className="relative h-full max-w-[1320px] mx-auto px-3 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36">
          <div className="absolute top-[194px] sm:top-1/2 sm:-translate-y-1/2 right-3 sm:right-8 lg:right-24 xl:right-44 2xl:right-36 w-[44%] sm:w-[33%] xl:w-[31%] 2xl:w-[35%] max-w-[390px] 2xl:max-w-[430px] text-right pointer-events-none">
            <div className="font-mono-label text-[9px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F4F4F5]/75 mb-2 sm:mb-4 sm:whitespace-nowrap">
              {activeTheme.eyebrow}
            </div>
            <h2 className="font-display font-extrabold text-[clamp(1.25rem,4vw,3.65rem)] leading-[1.0] tracking-[-0.04em] text-[#F4F4F5]">
              {activeTheme.question}
            </h2>
            <p className="mt-2 sm:mt-4 text-[11px] sm:text-base leading-relaxed text-[#F4F4F5]/75">
              {activeTheme.questionSub}
            </p>
          </div>
        </div>
      </div>

      {/* FOREGROUND CLIPPED LAYER (Left Side — The Answer on Accent/Light Ground) */}
      <div
        ref={answerLayerRef}
        className="absolute inset-0 z-10 transition-colors duration-500 pointer-events-none"
        style={{
          backgroundColor: activeTheme.accentBg,
          clipPath: 'polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)',
        }}
      >
        <div className="relative h-full max-w-[1320px] mx-auto px-3 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36">
          <div className="absolute bottom-[184px] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 left-3 sm:left-8 w-[44%] sm:w-[33%] xl:w-[31%] 2xl:w-[35%] max-w-[390px] 2xl:max-w-[430px] text-left">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 font-mono-label text-[9.5px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#09090B] font-semibold mb-2 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#09090B] shrink-0" aria-hidden="true" />
              <span>PAL ANGHAN · ANSWER</span>
            </div>
            <h1 className="font-display font-extrabold text-[clamp(1.35rem,4.5vw,4.1rem)] leading-[0.96] tracking-[-0.04em] text-[#09090B]">
              {activeTheme.answer}
            </h1>
            <p className="mt-2 sm:mt-4 text-[11px] sm:text-base font-medium leading-relaxed text-[#09090B]/95">
              {activeTheme.answerSub}
            </p>
          </div>
        </div>
      </div>

      {/* 3D PENDULUM STAGE (Taut Cable + 5 Domain 3D Objects) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <PendulumHero3D
          thetaRef={thetaRef}
          theme={activeTheme}
          isMobileOrTouch={isMobileOrTouch}
          prefersReducedMotion={prefersReducedMotion}
          isVisible={isVisible}
        />
      </div>

      {/* DIRECT BOB DRAG HANDLE (Supports Touch Dragging Without Blocking Vertical Scroll) */}
      {!prefersReducedMotion && (
        <div
          ref={bobHandleRef}
          onPointerDown={handleBobPointerDown}
          role="slider"
          aria-label="Drag pendulum horizontally to wipe between question and answer"
          aria-valuemin={-45}
          aria-valuemax={45}
          aria-valuenow={0}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') omegaRef.current -= 1.2;
            if (e.key === 'ArrowRight') omegaRef.current += 1.2;
          }}
          className={`absolute top-0 left-0 z-30 w-28 h-28 sm:w-40 sm:h-40 rounded-full touch-none focus:outline-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ transform: 'translate3d(50vw, 56vh, 0) translate(-50%, -50%)' }}
        />
      )}

      {/* TOP FLOATING DOMAIN THEME SWITCHER PILLS */}
      <div
        className="absolute top-[106px] sm:top-20 inset-x-0 z-40 px-2.5 sm:px-8 flex justify-center pointer-events-none"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div
          role="tablist"
          aria-label="Select portfolio domain theme"
          className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 rounded-2xl sm:rounded-full border border-white/[0.14] bg-[#09090B]/85 backdrop-blur-md p-1 sm:p-1.5 shadow-2xl max-w-full"
        >
          {HERO_THEMES.map((item) => {
            const active = item.id === activeTheme.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleThemeSelect(item)}
                className={`px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full font-mono-label text-[9.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#09090B] font-semibold shadow-sm'
                    : 'text-[#F4F4F5]/75 hover:text-[#F4F4F5]'
                }`}
                style={active ? { backgroundColor: item.accentBg } : undefined}
              >
                {item.pillLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM ACTION BAR & DRAG HINT */}
      <div
        className="absolute bottom-4 sm:bottom-6 inset-x-0 z-40 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36 pointer-events-none"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Action CTAs */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 sm:gap-3">
            <MagneticButton
              onClick={onExploreWork}
              className="theme-sync inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#09090B]/90 text-[#F4F4F5] border border-white/[0.16] hover:border-[var(--accent)] active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap shadow-xl backdrop-blur-md"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
            </MagneticButton>

            <a
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-sync inline-flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#09090B]/85 text-[#F4F4F5] border border-white/[0.14] hover:border-[var(--accent)] active:scale-[0.97] transition-transform whitespace-nowrap shadow-xl backdrop-blur-md"
            >
              <span>Message on LinkedIn</span>
              <ArrowUpRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
            </a>

            <ResumeDownloadLink
              compact
              className="theme-sync inline-flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#09090B]/85 text-[#F4F4F5] border border-white/[0.14] hover:border-[var(--accent)] active:scale-[0.97] transition-transform whitespace-nowrap shadow-xl backdrop-blur-md"
            />
          </div>

          {/* Drag Hint / Reduced-Motion Split Toggle */}
          <div className="pointer-events-auto self-start md:self-auto">
            {prefersReducedMotion ? (
              <button
                type="button"
                onClick={() =>
                  setReducedSide((prev) =>
                    prev === 'split' ? 'answer' : prev === 'answer' ? 'question' : 'split'
                  )
                }
                className="theme-sync inline-flex items-center gap-2 rounded-full px-3.5 py-2 bg-[#09090B]/85 border border-white/[0.14] font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5] hover:border-[var(--accent)] cursor-pointer"
              >
                <MoveHorizontal className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Toggle Split View</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 bg-[#09090B]/80 border border-white/[0.12] backdrop-blur-md font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5]/85">
                <MoveHorizontal className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Drag the pendulum</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
