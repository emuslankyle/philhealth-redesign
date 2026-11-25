import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { FontScale } from '../data/types';

interface FontScaleContextValue {
  scale: FontScale;
  setScale: (scale: FontScale) => void;
}

const FontScaleContext = createContext<FontScaleContextValue | null>(null);

const STORAGE_KEY = 'philhealth-redesign-font-scale';

export function FontScaleProvider({ children }: { children: ReactNode }) {
  const [scale, setScaleState] = useState<FontScale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'compact' || saved === 'default' || saved === 'large') {
        return saved;
      }
      return 'default';
    } catch {
      return 'default';
    }
  });

  const setScale = useCallback((next: FontScale) => {
    setScaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.fontScale = scale;
  }, [scale]);

  const value = useMemo(() => ({ scale, setScale }), [scale, setScale]);

  return <FontScaleContext.Provider value={value}>{children}</FontScaleContext.Provider>;
}

export function useFontScale(): FontScaleContextValue {
  const ctx = useContext(FontScaleContext);
  if (!ctx) {
    throw new Error('useFontScale must be used within a FontScaleProvider');
  }
  return ctx;
}
