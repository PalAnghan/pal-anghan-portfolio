import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { useMotionConfig } from './hooks/useMotionConfig';
import { AtmosphereBackdrop } from './components/AtmosphereBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyDataSection } from './components/WhyDataSection';
import { WorkShowcase } from './components/WorkShowcase';
import { ImpactSection } from './components/ImpactSection';
import { ServicesAndVaultSection } from './components/ServicesAndVaultSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

function PortfolioShell() {
  const lenisRef = useRef<Lenis | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const { prefersReducedMotion } = useMotionConfig();

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Unified Lenis scroll lock when any portal modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (projectModalOpen || contactModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [projectModalOpen, contactModalOpen]);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'hero') {
        if (lenisRef.current && !prefersReducedMotion) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -64 });
      } else {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion]
  );

  const handleOpenContact = useCallback(() => {
    setContactModalOpen(true);
  }, []);

  const handleCloseContact = useCallback(() => {
    setContactModalOpen(false);
  }, []);

  return (
    <div className="theme-sync relative min-h-screen bg-[var(--bg-obsidian)] text-[#F4F4F5]">
      <AtmosphereBackdrop />
      <Navbar onNavigate={handleNavigate} onOpenContact={handleOpenContact} />
      <main className="relative z-10">
        <HeroSection onExploreWork={() => handleNavigate('work')} />
        <AboutSection />
        <WhyDataSection />
        <WorkShowcase onModalOpenChange={setProjectModalOpen} />
        <ImpactSection />
        <ServicesAndVaultSection onOpenContact={handleOpenContact} />
      </main>
      <Footer onNavigate={handleNavigate} />
      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}

export default App;
