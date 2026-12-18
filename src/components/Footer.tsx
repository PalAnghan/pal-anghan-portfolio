import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_LINKS, GITHUB_SUMMARY } from '../data/portfolio';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { HairlineRule } from './HairlineRule';
import { ResumeDownloadLink } from './ResumeDownloadLink';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useMotionConfig();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const wordmarkScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.9, 1.03]
  );
  const wordmarkX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-4%', '2%']
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_LINKS.email}`;
    }
  };

  const toastNode =
    copied && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="status"
            aria-live="polite"
            className="theme-sync fixed bottom-6 right-6 z-[999] rounded-full px-4 py-2.5 bg-[var(--accent)] text-[#09090B] font-mono-label text-xs uppercase tracking-[0.14em] shadow-2xl flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Email copied! ({CONTACT_LINKS.email})</span>
          </div>,
          document.body
        )
      : null;

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative z-10 bg-transparent text-[#F4F4F5] pt-20 sm:pt-28 pb-0 px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        <HairlineRule className="mb-16 sm:mb-20" />

        {/* Top Row: Copyright + 3 Clean Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-20 sm:pb-28 border-b border-white/[0.08]">
          {/* Copyright & Positioning */}
          <div className="md:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#8B8D98]">
              <span
                className="theme-sync w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>07 / CONNECT · SURAT, INDIA</span>
            </div>
            <p className="text-lg sm:text-xl font-medium text-[#F4F4F5] max-w-sm leading-snug">
              Hiring a Data Analyst who bridges SQL, Power BI, Python &amp; engineering?
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <p className="font-mono-label text-xs text-[#8B8D98]">© 2026 Pal Anghan</p>
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="theme-sync inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#8B8D98] hover:text-[var(--accent)] active:scale-[0.97] cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="theme-sync w-3.5 h-3.5 text-[var(--accent)]" />
              </button>
            </div>
          </div>

          {/* 3 Clean Link Columns */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.45fr)_minmax(0,0.95fr)] gap-8 lg:gap-10">
            {/* Column 1: Navigation */}
            <div className="space-y-4">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B8D98]">
                Navigation
              </div>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('why-data')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    Why Data
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    Work
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('impact')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    Impact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('experience')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    Experience
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Connect */}
            <div className="space-y-4">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B8D98]">
                Connect
              </div>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="theme-sync inline-flex items-center gap-2 text-left text-[#F4F4F5]/85 hover:text-[var(--accent)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <span>{copied ? 'Email copied!' : CONTACT_LINKS.email}</span>
                    {copied ? (
                      <Check className="theme-sync w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#8B8D98] shrink-0" />
                    )}
                  </button>
                </li>
                <li>
                  <a
                    href={CONTACT_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-sync inline-flex items-center gap-1.5 text-[#F4F4F5]/85 hover:text-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B8D98]" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_LINKS.linkedinServices}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-sync inline-flex items-center gap-1.5 text-[#F4F4F5]/85 hover:text-[var(--accent)]"
                  >
                    <span>Services Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B8D98]" />
                  </a>
                </li>
                <li>
                  <ResumeDownloadLink
                    compact
                    className="theme-sync inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 border border-white/[0.12] bg-[#111215]/80 text-xs font-medium text-[#F4F4F5] hover:border-[var(--accent)]/60 whitespace-nowrap"
                  />
                </li>
              </ul>
            </div>

            {/* Column 3: Code */}
            <div className="space-y-4">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#8B8D98]">
                Code
              </div>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={CONTACT_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-sync inline-flex items-center gap-1.5 text-[#F4F4F5]/85 hover:text-[var(--accent)]"
                  >
                    <span>GitHub {GITHUB_SUMMARY.handle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B8D98]" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('sql-challenge')}
                    className="theme-sync text-[#F4F4F5]/85 hover:text-[var(--accent)] cursor-pointer"
                  >
                    SQL Challenge
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}?subject=Resume%20Inquiry%20%E2%80%94%20Pal%20Anghan`}
                    className="theme-sync inline-flex items-center gap-1.5 text-[#F4F4F5]/85 hover:text-[var(--accent)]"
                  >
                    <span>Resume Inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B8D98]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized Subtle Brand Wordmark Expanding & Gliding Horizontally on Scroll */}
      <div
        className="w-full overflow-hidden pt-8 pb-4 select-none pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ scale: wordmarkScale, x: wordmarkX }}
          className="w-full text-center font-display font-extrabold uppercase tracking-[-0.055em] leading-[0.82] text-[13.4vw] text-[#F4F4F5]/[0.065] whitespace-nowrap"
        >
          PAL ANGHAN
        </motion.div>
      </div>

      {toastNode}
    </footer>
  );
}
