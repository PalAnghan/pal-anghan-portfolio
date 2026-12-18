import React, { createContext, useContext, useEffect, useState } from 'react';
import { HERO_THEMES, HeroTheme } from '../data/portfolio';

interface ThemeContextValue {
  activeTheme: HeroTheme;
  setActiveTheme: (theme: HeroTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [activeTheme, setActiveTheme] = useState<HeroTheme>(HERO_THEMES[0]);

  useEffect(() => {
    const root = document.documentElement;
    const rgb = hexToRgbTuple(activeTheme.accentBg);
    root.style.setProperty('--accent', activeTheme.accentBg);
    root.style.setProperty('--accent-rgb', rgb);
    root.style.setProperty('--accent-soft', `rgba(${rgb}, 0.14)`);
    root.style.setProperty('--accent-glow', `rgba(${rgb}, 0.085)`);
    root.style.setProperty('--surface-tint', `rgba(${rgb}, 0.04)`);
    root.style.setProperty('--bg-obsidian', activeTheme.darkBg);
  }, [activeTheme]);

  return (
    <ThemeContext.Provider value={{ activeTheme, setActiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
