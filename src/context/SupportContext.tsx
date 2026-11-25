import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { QuickViewContent } from '../data/types';

interface SupportContextValue {
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  isMinimized: boolean;
  setMinimized: (minimized: boolean) => void;
  activeQuickView: QuickViewContent | null;
  openQuickView: (content: QuickViewContent) => void;
  closeQuickView: () => void;
}

const SupportContext = createContext<SupportContextValue | null>(null);

const MINIMIZED_KEY = 'philhealth-redesign-support-minimized';

export function SupportProvider({ children }: { children: ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeQuickView, setActiveQuickView] = useState<QuickViewContent | null>(null);
  const [isMinimized, setIsMinimizedState] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(MINIMIZED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const setMinimized = useCallback((next: boolean) => {
    setIsMinimizedState(next);
    try {
      sessionStorage.setItem(MINIMIZED_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const openDrawer = useCallback(() => {
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const openQuickView = useCallback((content: QuickViewContent) => {
    setActiveQuickView(content);
  }, []);

  const closeQuickView = useCallback(() => {
    setActiveQuickView(null);
  }, []);

  const value = useMemo(
    () => ({
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      isMinimized,
      setMinimized,
      activeQuickView,
      openQuickView,
      closeQuickView,
    }),
    [isDrawerOpen, openDrawer, closeDrawer, isMinimized, setMinimized, activeQuickView, openQuickView, closeQuickView],
  );

  return <SupportContext.Provider value={value}>{children}</SupportContext.Provider>;
}

export function useSupport(): SupportContextValue {
  const ctx = useContext(SupportContext);
  if (!ctx) {
    throw new Error('useSupport must be used within a SupportProvider');
  }
  return ctx;
}
