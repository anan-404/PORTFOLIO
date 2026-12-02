import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';

export type PortfolioTheme = 'paper' | 'studio';

interface ThemeMotionContextValue {
  theme: PortfolioTheme;
  motionEnabled: boolean;
  toggleTheme: (clientX: number, clientY: number) => void;
  toggleMotion: () => void;
  setMotionEnabled: (enabled: boolean) => void;
}

const ThemeMotionContext = createContext<ThemeMotionContextValue | null>(null);

const THEME_STORAGE_KEY = 'anand_swiss_theme';

export const ThemeMotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<PortfolioTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'paper' || saved === 'studio') {
        return saved;
      }
    }
    return 'paper';
  });

  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const toggleTheme = useCallback(
    (clientX: number, clientY: number) => {
      const nextTheme: PortfolioTheme = theme === 'paper' ? 'studio' : 'paper';

      const maxRadius = Math.hypot(
        Math.max(clientX, window.innerWidth - clientX),
        Math.max(clientY, window.innerHeight - clientY)
      );

      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--toggle-x', `${clientX}px`);
      rootStyle.setProperty('--toggle-y', `${clientY}px`);
      rootStyle.setProperty('--toggle-r', `${maxRadius}px`);

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (motionEnabled && typeof docWithTransition.startViewTransition === 'function') {
        docWithTransition.startViewTransition(() => {
          flushSync(() => {
            setTheme(nextTheme);
          });
          document.documentElement.setAttribute('data-theme', nextTheme);
        });
      } else {
        setTheme(nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
      }
    },
    [theme, motionEnabled]
  );

  const toggleMotion = useCallback(() => {
    setMotionEnabled((prev) => !prev);
  }, []);

  return (
    <ThemeMotionContext.Provider
      value={{
        theme,
        motionEnabled,
        toggleTheme,
        toggleMotion,
        setMotionEnabled,
      }}
    >
      {children}
    </ThemeMotionContext.Provider>
  );
};

export const useThemeMotion = (): ThemeMotionContextValue => {
  const ctx = useContext(ThemeMotionContext);
  if (!ctx) {
    throw new Error('useThemeMotion must be used within a ThemeMotionProvider');
  }
  return ctx;
};
