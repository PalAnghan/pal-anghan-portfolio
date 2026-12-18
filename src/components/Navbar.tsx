import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
}

interface StoryChapter {
  id: string;
  code: string;
  label: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  { id: 'about', code: '01', label: 'ABOUT' },
  { id: 'why-data', code: '02', label: 'WHY DATA' },
  { id: 'work', code: '03', label: 'WORK' },
  { id: 'impact', code: '04', label: 'IMPACT' },
  { id: 'services', code: '05', label: 'SERVICES' },
  { id: 'experience', code: '06', label: 'EXPERIENCE' },
  { id: 'contact', code: '07', label: 'CONNECT' },
];

export function Navbar({ onNavigate, onOpenContact }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeChapter, setActiveChapter] = useState<StoryChapter | null>(null);

  useEffect(() => {
    const updateChapter = () => {
      const probeY = window.innerHeight * 0.36;
      let current: StoryChapter | null = null;

      for (const ch of STORY_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > 80) {
          current = ch;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = STORY_CHAPTERS[STORY_CHAPTERS.length - 1];
      }

      setActiveChapter(current);
    };

    updateChapter();
    window.addEventListener('scroll', updateChapter, { passive: true });
    window.addEventListener('resize', updateChapter, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateChapter);
      window.removeEventListener('resize', updateChapter);
    };
  }, []);

  return (
    <>
      <header className="theme-sync fixed top-0 inset-x-0 z-50 bg-[#09090B]/75 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:pr-24 xl:pr-44 2xl:pr-36 h-16 flex items-center justify-between gap-3">
          {/* Left: Brand + Active Chapter Micro-Storyline */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('hero')}
              className="font-display font-bold text-base sm:text-lg text-[#f4f4f5] whitespace-nowrap cursor-pointer hover:opacity-80 transition-opacity focus:outline-none"
            >
              Pal Anghan
            </button>
            <span className="inline-block h-3.5 w-px bg-white/[0.12]" aria-hidden="true" />
            <span className="theme-sync inline-block font-mono-label text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[var(--accent)] whitespace-nowrap truncate max-w-[125px] sm:max-w-none">
              {activeChapter ? `${activeChapter.code} ${activeChapter.label}` : '00 INTRO'}
            </span>
          </div>

          {/* Center: Clean Section Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeChapter?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onNavigate(item.id);
                  }}
                  className={`theme-sync font-mono-label text-xs uppercase tracking-[0.14em] cursor-pointer whitespace-nowrap focus:outline-none focus-visible:underline underline-offset-4 ${
                    isCurrent
                      ? 'text-[var(--accent)]'
                      : 'text-[#8B8D98] hover:text-[#F4F4F5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Single Pill-Shaped Magnetic CTA Opening Contact Modal */}
          <MagneticButton
            onClick={onOpenContact}
            className="theme-sync inline-flex items-center justify-center rounded-full px-4 sm:px-5 py-2 text-xs font-semibold bg-[var(--accent)] text-[#09090B] hover:brightness-110 active:scale-[0.97] transition-[filter,transform] cursor-pointer whitespace-nowrap"
          >
            Let&apos;s Talk
          </MagneticButton>
        </div>

        {/* Compact Mobile Nav (Zero Horizontal Overflow / Scrollbar) */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] px-3 py-2 flex items-center justify-between gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeChapter?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  onNavigate(item.id);
                }}
                className={`theme-sync font-mono-label text-[9.5px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] cursor-pointer whitespace-nowrap focus:outline-none ${
                  isCurrent ? 'text-[var(--accent)] font-semibold' : 'text-[#8B8D98]'
                }`}
              >
                {item.id === 'experience' ? 'Exp' : item.label}
              </button>
            );
          })}
        </nav>

        {/* Top-bar Hairline Scroll Progress Storyline */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="theme-sync h-[1.5px] w-full bg-[var(--accent)]"
          aria-hidden="true"
        />
      </header>

      {/* Persistent Desktop Right-Edge Storyline Rail */}
      <aside
        aria-label="Chapter scroll storyline"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {STORY_CHAPTERS.map((ch) => {
          const active = activeChapter?.id === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(ch.id)}
              className="group inline-flex items-center gap-2.5 cursor-pointer py-0.5 focus:outline-none"
            >
              <span
                className={`theme-sync font-mono-label text-[10px] uppercase tracking-[0.16em] ${
                  active
                    ? 'text-[var(--accent)]'
                    : 'text-[#8B8D98] group-hover:text-[#F4F4F5]'
                }`}
              >
                {ch.code} {ch.label}
              </span>
              <span
                className={`theme-sync h-[1.5px] transition-all duration-300 ${
                  active
                    ? 'w-5 bg-[var(--accent)]'
                    : 'w-2 bg-white/[0.2] group-hover:w-3.5 group-hover:bg-[var(--accent)]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
