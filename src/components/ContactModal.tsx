import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Move,
  RotateCw,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CONTACT_LINKS, GITHUB_SUMMARY } from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type IntentId = 'hiring' | 'data-project' | 'web-app';

interface IntentConfig {
  id: IntentId;
  label: string;
  passTag: string;
  accent: string;
  subject: string;
  body: string;
}

const INTENTS: IntentConfig[] = [
  {
    id: 'hiring',
    label: 'Hiring / Role',
    passTag: 'FULL-TIME DATA ANALYST & BI',
    accent: '#D4AF7A',
    subject: 'Full-Time Data Analyst / BI Opportunity — Pal Anghan',
    body: 'Hi Pal,\n\nWe would love to connect regarding a Data Analyst / BI role.\n',
  },
  {
    id: 'data-project',
    label: 'Data Project',
    passTag: 'POWER BI · SQL · PYTHON ANALYTICS',
    accent: '#E2E8F0',
    subject: 'Data Analytics / Power BI Project Inquiry — Pal Anghan',
    body: 'Hi Pal,\n\nI would like to discuss a Data / BI dashboard or SQL project.\n',
  },
  {
    id: 'web-app',
    label: 'Web App',
    passTag: 'REACT · NODE · FULL-STACK BUILD',
    accent: '#D95D43',
    subject: 'Full-Stack Web Application Inquiry — Pal Anghan',
    body: 'Hi Pal,\n\nI would like to discuss building a web application.\n',
  },
];

const BACK_STATS = [
  { value: 'CGPA 8.5', label: 'BCA 2026' },
  { value: '541,909', label: 'Retail Rows' },
  { value: '~9,000', label: 'Swiggy Listings' },
  { value: '387K+', label: 'LinkedIn Reach' },
] as const;

const panelStaggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const panelItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 26,
    },
  },
};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { activeTheme } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeIntentId, setActiveIntentId] = useState<IntentId>('hiring');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const baseIntent = INTENTS.find((item) => item.id === activeIntentId) ?? INTENTS[0];
  const activeIntent: IntentConfig =
    baseIntent.id === 'hiring' ? { ...baseIntent, accent: activeTheme.accentBg } : baseIntent;

  const passRef = useRef<HTMLDivElement>(null);
  const { isMobileOrTouch, prefersReducedMotion } = useMotionConfig();
  const disableTilt = isMobileOrTouch || prefersReducedMotion;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 200, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 200, damping: 22 });

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setIsFlipped(false);
      tiltX.set(0);
      tiltY.set(0);
      setGlare((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [isOpen, tiltX, tiltY]);

  const handlePassPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableTilt || !passRef.current) return;
    const rect = passRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    tiltX.set((0.5 - py) * 14);
    tiltY.set((px - 0.5) * 16);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handlePassPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_LINKS.email}`;
    }
  };

  const mailtoHref = `mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
    activeIntent.subject
  )}&body=${encodeURIComponent(activeIntent.body)}`;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            data-lenis-prevent
            className="fixed inset-0 z-[999] bg-[#070709]/96 backdrop-blur-xl overflow-y-auto overflow-x-hidden flex flex-col justify-between p-4 sm:p-8 lg:p-12"
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-stage-title"
          >
            {/* Radial Ambient Studio Glow Tinted by Active Theme / Intent */}
            <div
              className="pointer-events-none fixed inset-0 transition-all duration-500"
              style={{
                background: `radial-gradient(ellipse 58% 52% at 30% 50%, var(--accent-glow), transparent 72%), radial-gradient(ellipse 46% 44% at 32% 52%, ${activeIntent.accent}18, transparent 68%)`,
              }}
              aria-hidden="true"
            />

            {/* Top Stage Bar */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]"
            >
              <div className="inline-flex items-center gap-2.5 font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#F4F4F5]/90 whitespace-nowrap">
                <span
                  className="w-2 h-2 rounded-full transition-all duration-300 shrink-0"
                  style={{
                    backgroundColor: activeIntent.accent,
                    boxShadow: `0 0 12px ${activeIntent.accent}`,
                  }}
                  aria-hidden="true"
                />
                <span>
                  PAL ANGHAN · CONNECT<span className="hidden sm:inline"> STUDIO</span>
                </span>
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="theme-sync group inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 border border-white/[0.14] bg-[#111215] text-[#F4F4F5] hover:border-[var(--accent)] font-mono-label text-[11px] uppercase tracking-[0.14em] cursor-pointer"
                aria-label="Close contact studio"
              >
                <span>ESC</span>
                <X className="theme-sync w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:rotate-90" />
              </motion.button>
            </motion.div>

            {/* Main 2-Column Tactile 3D Stage */}
            <div className="relative z-10 max-w-[1280px] w-full mx-auto my-auto py-8 sm:py-10">
              <div
                onClick={(e) => e.stopPropagation()}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* LEFT COLUMN: Interactive 3D Floating Business Pass */}
                <div className="relative lg:col-span-6 flex flex-col items-center justify-center gap-5">
                  {/* Subtle Drifting Blurred Light Orb Behind the 3D Pass */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            x: [-18, 22, -10],
                            y: [-14, 16, -8],
                            scale: [0.95, 1.08, 0.98],
                          }
                    }
                    transition={{
                      duration: 8.5,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full blur-[78px] opacity-45 transition-colors duration-500"
                    style={{
                      background: `radial-gradient(circle, ${activeIntent.accent}55 0%, var(--accent-soft) 55%, transparent 75%)`,
                    }}
                  />

                  <div
                    style={{ perspective: 1200 }}
                    className="relative z-10 w-full flex items-center justify-center"
                  >
                    {/* Silky 3D Spring Entrance Wrapper */}
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 40, rotateX: 12, scale: 0.92 }
                      }
                      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: 24, rotateX: 8, scale: 0.94 }
                      }
                      transition={{ type: 'spring', stiffness: 230, damping: 24 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="w-full flex items-center justify-center"
                    >
                      <motion.div
                        ref={passRef}
                        drag={!prefersReducedMotion}
                        dragSnapToOrigin
                        dragElastic={0.28}
                        dragTransition={{ bounceStiffness: 240, bounceDamping: 18 }}
                        whileDrag={{ scale: 1.03 }}
                        onPointerMove={handlePassPointerMove}
                        onPointerLeave={handlePassPointerLeave}
                        style={
                          disableTilt
                            ? undefined
                            : {
                                rotateX: smoothTiltX,
                                rotateY: smoothTiltY,
                                transformStyle: 'preserve-3d',
                              }
                        }
                        className={`w-full max-w-[336px] sm:max-w-[430px] aspect-[1.58/1] min-h-[224px] sm:min-h-[270px] ${
                          prefersReducedMotion ? '' : 'cursor-grab active:cursor-grabbing touch-none'
                        }`}
                      >
                        {/* Inner 180° Flip Container */}
                        <motion.div
                          animate={{ rotateY: isFlipped ? 180 : 0 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                          style={{ transformStyle: 'preserve-3d' }}
                          className="relative w-full h-full"
                        >
                          {/* FRONT FACE */}
                          <div
                            style={{
                              backfaceVisibility: 'hidden',
                              WebkitBackfaceVisibility: 'hidden',
                              transform: 'rotateY(0deg)',
                              borderColor: `${activeIntent.accent}52`,
                              boxShadow: `0 32px 80px -20px rgba(0,0,0,0.95), 0 0 38px -14px ${activeIntent.accent}40, inset 0 1px 0 0 rgba(255,255,255,0.12)`,
                            }}
                            className="absolute inset-0 rounded-2xl border bg-gradient-to-br from-[#191A22] via-[#0E0F13] to-[#111215] p-5 sm:p-7 flex flex-col justify-between overflow-hidden transition-[border-color,box-shadow] duration-500"
                          >
                            {/* Intent-Responsive Corner Ambient Glow */}
                            <div
                              className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full blur-2xl opacity-45 transition-all duration-500"
                              style={{
                                background: `radial-gradient(circle, ${activeIntent.accent}55 0%, transparent 70%)`,
                              }}
                              aria-hidden="true"
                            />

                            {/* Live Cursor-Tracking Holographic Metallic Glare */}
                            {!disableTilt && (
                              <div
                                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                                style={{
                                  opacity: glare.opacity,
                                  background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.18), ${activeIntent.accent}18 35%, transparent 65%)`,
                                }}
                                aria-hidden="true"
                              />
                            )}

                            {/* Top Row */}
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-2 font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F4F4F5]/85">
                                <span
                                  className="w-2 h-2 rounded-full transition-all duration-300"
                                  style={{
                                    backgroundColor: activeIntent.accent,
                                    boxShadow: `0 0 10px ${activeIntent.accent}`,
                                  }}
                                  aria-hidden="true"
                                />
                                <span>{activeIntent.passTag}</span>
                              </div>
                              <span
                                className="font-mono-label text-[10px] tracking-[0.18em] px-2 py-0.5 rounded border border-white/[0.12] bg-[#09090B]/60 transition-colors duration-300 whitespace-nowrap shrink-0"
                                style={{ color: activeIntent.accent }}
                              >
                                PASS · 01
                              </span>
                            </div>

                            {/* Center Identity */}
                            <div className="relative z-10 my-auto">
                              <div className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.04em] text-[#F4F4F5]">
                                PAL ANGHAN
                              </div>
                              <div
                                className="mt-1 font-mono-label text-xs sm:text-sm tracking-[0.06em] transition-colors duration-300"
                                style={{ color: activeIntent.accent }}
                              >
                                Data Analyst · BI &amp; Full-Stack
                              </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="relative z-10 flex items-end justify-between gap-2 pt-3 border-t border-white/[0.08]">
                              <div className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#8B8D98]">
                                Surat, IN · Open to Full-Time
                              </div>
                              <div className="font-display font-extrabold text-lg sm:text-xl tracking-[-0.04em] text-white/[0.16] select-none">
                                2026
                              </div>
                            </div>
                          </div>

                          {/* BACK FACE */}
                          <div
                            style={{
                              backfaceVisibility: 'hidden',
                              WebkitBackfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)',
                              borderColor: `${activeIntent.accent}52`,
                              boxShadow: `0 32px 80px -20px rgba(0,0,0,0.95), 0 0 38px -14px ${activeIntent.accent}40, inset 0 1px 0 0 rgba(255,255,255,0.12)`,
                            }}
                            className="absolute inset-0 rounded-2xl border bg-gradient-to-br from-[#121318] via-[#0B0C0F] to-[#16171E] p-5 sm:p-7 flex flex-col justify-between overflow-hidden transition-[border-color,box-shadow] duration-500"
                          >
                            {/* Back Face Corner Glow */}
                            <div
                              className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full blur-2xl opacity-40 transition-all duration-500"
                              style={{
                                background: `radial-gradient(circle, ${activeIntent.accent}55 0%, transparent 70%)`,
                              }}
                              aria-hidden="true"
                            />

                            {/* Live Cursor-Tracking Holographic Metallic Glare (Mirrored X for 180° flip) */}
                            {!disableTilt && (
                              <div
                                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                                style={{
                                  opacity: glare.opacity,
                                  background: `radial-gradient(320px circle at ${100 - glare.x}% ${glare.y}%, rgba(255,255,255,0.16), ${activeIntent.accent}18 35%, transparent 65%)`,
                                }}
                                aria-hidden="true"
                              />
                            )}

                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#8B8D98]">
                                VERIFIED SNAPSHOT
                              </span>
                              <span
                                className="font-mono-label text-[10px] uppercase tracking-[0.14em] transition-colors duration-300"
                                style={{ color: activeIntent.accent }}
                              >
                                PAL ANGHAN
                              </span>
                            </div>

                            <div className="relative z-10 grid grid-cols-2 gap-2.5 my-auto">
                              {BACK_STATS.map((stat) => (
                                <div
                                  key={stat.label}
                                  className="rounded-xl border border-white/[0.08] bg-[#09090B]/75 px-3 py-2.5"
                                >
                                  <div
                                    className="font-display font-bold text-sm sm:text-base tracking-[-0.02em] transition-colors duration-300"
                                    style={{ color: activeIntent.accent }}
                                  >
                                    {stat.value}
                                  </div>
                                  <div className="font-mono-label text-[9.5px] uppercase tracking-[0.12em] text-[#8B8D98]">
                                    {stat.label}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="relative z-10 pt-2.5 border-t border-white/[0.08] font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5]/80 text-center">
                              SQL · Power BI · Python · React
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Flip Control + Tactile Hint */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.35 }}
                    className="relative z-10 flex flex-wrap items-center justify-center gap-3"
                  >
                    <motion.button
                      type="button"
                      onClick={() => setIsFlipped((prev) => !prev)}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      className="theme-sync group inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/[0.14] bg-[#111215] text-[#F4F4F5] hover:border-[var(--accent)] font-mono-label text-[11px] uppercase tracking-[0.14em] cursor-pointer"
                    >
                      <RotateCw className="theme-sync w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-300 group-hover:rotate-90" />
                      <span>Flip Card</span>
                    </motion.button>

                    {!prefersReducedMotion && (
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#8B8D98]">
                        <Move className="theme-sync w-3 h-3 text-[var(--accent)]" />
                        <span>Drag &amp; throw pass</span>
                      </span>
                    )}
                  </motion.div>
                </div>

                {/* RIGHT COLUMN: Staggered Interactive Action Panel */}
                <motion.div
                  variants={prefersReducedMotion ? undefined : panelStaggerVariants}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  animate="visible"
                  className="lg:col-span-6 space-y-6"
                >
                  <motion.div variants={prefersReducedMotion ? undefined : panelItemVariants}>
                    <div className="theme-sync font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                      DIRECT CONNECT
                    </div>
                    <h2
                      id="connect-stage-title"
                      className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] leading-[0.98] text-[#F4F4F5]"
                    >
                      Let&apos;s build something clear.
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#8B8D98] max-w-xl">
                      Hiring for a Data Analyst / BI role, or need a dashboard or web app built?
                      Reach out directly—I reply fast.
                    </p>
                  </motion.div>

                  {/* Quick-Switch Intent Pills */}
                  <motion.div variants={prefersReducedMotion ? undefined : panelItemVariants}>
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#8B8D98] mb-2.5">
                      SELECT INQUIRY INTENT
                    </div>
                    <div
                      className="flex flex-wrap gap-2"
                      role="tablist"
                      aria-label="Select inquiry intent"
                    >
                      {INTENTS.map((intent) => {
                        const active = intent.id === activeIntent.id;
                        const pillAccent =
                          intent.id === 'hiring' ? activeTheme.accentBg : intent.accent;
                        return (
                          <motion.button
                            key={intent.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveIntentId(intent.id)}
                            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                            className={`px-3.5 py-1.5 rounded-full font-mono-label text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'text-[#09090B] font-semibold'
                                : 'border-white/[0.12] bg-[#111215]/70 text-[#8B8D98] hover:text-[#F4F4F5]'
                            }`}
                            style={
                              active
                                ? {
                                    backgroundColor: pillAccent,
                                    borderColor: pillAccent,
                                  }
                                : undefined
                            }
                          >
                            {intent.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* 4 Tactile Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Email Card (Full Width) */}
                    <motion.div
                      variants={prefersReducedMotion ? undefined : panelItemVariants}
                      className="sm:col-span-2 p-4 sm:p-5 rounded-2xl border border-white/[0.1] bg-[#111215]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="theme-sync inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          <span>Direct Email</span>
                        </div>
                        <div className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F4F5] break-all">
                          {CONTACT_LINKS.email}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 shrink-0">
                        <motion.button
                          type="button"
                          onClick={handleCopyEmail}
                          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                          className="theme-sync inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-[var(--accent)] text-[#09090B] hover:brightness-110 font-mono-label text-[11px] uppercase tracking-[0.12em] font-semibold cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </motion.button>

                        <motion.a
                          href={mailtoHref}
                          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                          className="theme-sync group inline-flex items-center gap-1.5 rounded-full px-4 py-2 border border-white/[0.14] text-[#F4F4F5] hover:border-[var(--accent)] font-mono-label text-[11px] uppercase tracking-[0.12em]"
                        >
                          <span>Open Mail App</span>
                          <ArrowUpRight className="theme-sync w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      </div>
                    </motion.div>

                    {/* LinkedIn Button */}
                    <motion.div variants={prefersReducedMotion ? undefined : panelItemVariants}>
                      <motion.a
                        href={CONTACT_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                        className="theme-sync group p-4 rounded-2xl border border-white/[0.1] bg-[#111215]/90 hover:border-[var(--accent)]/60 flex items-center justify-between gap-3"
                      >
                        <div className="inline-flex items-center gap-2.5 min-w-0">
                          <Linkedin className="theme-sync w-4 h-4 text-[var(--accent)] shrink-0" />
                          <span className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#F4F4F5] truncate">
                            Message on LinkedIn
                          </span>
                        </div>
                        <ArrowUpRight className="theme-sync w-4 h-4 text-[var(--accent)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.a>
                    </motion.div>

                    {/* GitHub Button */}
                    <motion.div variants={prefersReducedMotion ? undefined : panelItemVariants}>
                      <motion.a
                        href={CONTACT_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                        className="theme-sync group p-4 rounded-2xl border border-white/[0.1] bg-[#111215]/90 hover:border-[var(--accent)]/60 flex items-center justify-between gap-3"
                      >
                        <div className="inline-flex items-center gap-2.5 min-w-0">
                          <Github className="theme-sync w-4 h-4 text-[var(--accent)] shrink-0" />
                          <span className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#F4F4F5] truncate">
                            GitHub {GITHUB_SUMMARY.handle}
                          </span>
                        </div>
                        <ArrowUpRight className="theme-sync w-4 h-4 text-[var(--accent)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.a>
                    </motion.div>

                    {/* Download Resume Button */}
                    <motion.div
                      variants={prefersReducedMotion ? undefined : panelItemVariants}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      className="sm:col-span-2"
                    >
                      <ResumeDownloadLink
                        label="Download Resume"
                        className="theme-sync w-full justify-center inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 border border-[var(--accent)]/45 bg-[#111215]/90 hover:bg-[var(--accent)] hover:text-[#09090B] font-mono-label text-xs uppercase tracking-[0.14em] text-[#F4F4F5]"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Bottom Stage Bar */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-w-[1280px] w-full mx-auto pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#8B8D98]"
            >
              <span>SURAT, INDIA · REMOTE / HYBRID / ON-SITE</span>
              <span>
                <span className="sm:hidden">TAP OUTSIDE TO RETURN</span>
                <span className="hidden sm:inline">CLICK OUTSIDE OR PRESS ESC TO RETURN</span>
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Portal Toast for Email Copy */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="theme-sync fixed bottom-6 right-6 z-[1000] rounded-full px-4 py-2.5 bg-[var(--accent)] text-[#09090B] font-mono-label text-xs uppercase tracking-[0.14em] shadow-2xl flex items-center gap-2"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Email copied! ({CONTACT_LINKS.email})</span>
        </div>
      )}
    </>,
    document.body
  );
}
