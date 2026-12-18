import { useEffect, useState } from 'react';

export interface MotionConfig {
  isMobileOrTouch: boolean;
  prefersReducedMotion: boolean;
}

export function useMotionConfig(): MotionConfig {
  const [config, setConfig] = useState<MotionConfig>(() => {
    if (typeof window === 'undefined') {
      return { isMobileOrTouch: false, prefersReducedMotion: false };
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.innerWidth < 768;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      isMobileOrTouch: coarse || narrow,
      prefersReducedMotion: reduced,
    };
  });

  useEffect(() => {
    const mqCoarse = window.matchMedia('(pointer: coarse)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setConfig({
        isMobileOrTouch: mqCoarse.matches || window.innerWidth < 768,
        prefersReducedMotion: mqReduced.matches,
      });
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    mqCoarse.addEventListener('change', update);
    mqReduced.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      mqCoarse.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
    };
  }, []);

  return config;
}
