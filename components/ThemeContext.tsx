import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'auto' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeTransitionOrigin {
  clientX: number;
  clientY: number;
}

const STORAGE_KEY = 'bls-theme';
const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#0B1F5C',
  dark: '#060E2B',
};

interface ThemeContextValue {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setMode: (mode: ThemeMode, origin?: ThemeTransitionOrigin) => void;
  cycleMode: (origin?: ThemeTransitionOrigin) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const isValidThemeMode = (value: unknown): value is ThemeMode =>
  value === 'auto' || value === 'light' || value === 'dark';

const getStoredThemeMode = (): ThemeMode => {
  if (typeof window === 'undefined') return 'auto';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isValidThemeMode(stored) ? stored : 'auto';
  } catch {
    return 'auto';
  }
};

const getSystemTheme = (): ResolvedTheme => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyThemeToDom = (resolved: ResolvedTheme) => {
  const root = document.documentElement;
  root.classList.toggle('dark', resolved === 'dark');
  root.setAttribute('data-theme', resolved);
  root.style.colorScheme = resolved;

  const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', THEME_COLORS[resolved]);
  }
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(getStoredThemeMode);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const resolvedTheme: ResolvedTheme = mode === 'auto' ? systemTheme : mode;

  useEffect(() => {
    applyThemeToDom(resolvedTheme);
  }, [resolvedTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [mode]);

  const runAnimatedSwitch = useCallback(
    (computeNextMode: (prev: ThemeMode) => ThemeMode, origin?: ThemeTransitionOrigin) => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const startVT = (document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      }).startViewTransition;

      if (reduced || typeof startVT !== 'function') {
        if (!reduced) {
          document.documentElement.classList.add('theme-transitioning');
          window.setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 400);
        }
        setModeState(computeNextMode);
        return;
      }

      const x = origin?.clientX ?? window.innerWidth - 48;
      const y = origin?.clientY ?? 36;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = startVT.call(document, () => {
        flushSync(() => {
          setModeState((prev) => {
            const next = computeNextMode(prev);
            const nextResolved: ResolvedTheme = next === 'auto' ? systemTheme : next;
            applyThemeToDom(nextResolved);
            return next;
          });
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 540,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Ignore aborted transitions
        });
    },
    [systemTheme]
  );

  const setMode = useCallback(
    (nextMode: ThemeMode, origin?: ThemeTransitionOrigin) => {
      runAnimatedSwitch(() => nextMode, origin);
    },
    [runAnimatedSwitch]
  );

  const cycleMode = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      runAnimatedSwitch(
        (prev) => (prev === 'auto' ? 'light' : prev === 'light' ? 'dark' : 'auto'),
        origin
      );
    },
    [runAnimatedSwitch]
  );

  const value = useMemo(
    () => ({ mode, resolvedTheme, setMode, cycleMode }),
    [mode, resolvedTheme, setMode, cycleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
