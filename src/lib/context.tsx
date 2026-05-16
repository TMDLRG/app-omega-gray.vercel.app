'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { type ExperienceMode, type UserPreferences, DEFAULT_PREFERENCES, getPreferences, savePreferences } from './db';

interface AppContextValue {
  preferences: UserPreferences;
  setMode: (mode: ExperienceMode) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  completeOnboarding: () => void;
  updatePreferences: (partial: Partial<UserPreferences>) => void;
  isReturningUser: boolean;
  ready: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferencesState] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [isReturningUser, setIsReturningUser] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefs = getPreferences();
    setPreferencesState(prefs);
    setIsReturningUser(prefs.onboardingComplete);
    setReady(true);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches && !prefs.reducedMotion) {
      const updated = savePreferences({ reducedMotion: true });
      if (updated) setPreferencesState(updated);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else if (preferences.theme === 'light') {
      root.classList.remove('dark');
    } else {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      root.classList.toggle('dark', mq.matches);
      const handler = (e: MediaQueryListEvent) => root.classList.toggle('dark', e.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, [preferences.theme]);

  const updatePreferences = useCallback((partial: Partial<UserPreferences>) => {
    const updated = savePreferences(partial);
    if (updated) setPreferencesState(updated);
  }, []);

  const setMode = useCallback((mode: ExperienceMode) => updatePreferences({ mode }), [updatePreferences]);
  const setTheme = useCallback((theme: 'light' | 'dark' | 'system') => updatePreferences({ theme }), [updatePreferences]);
  const completeOnboarding = useCallback(() => updatePreferences({ onboardingComplete: true }), [updatePreferences]);

  return (
    <AppContext.Provider value={{ preferences, setMode, setTheme, completeOnboarding, updatePreferences, isReturningUser, ready }}>
      <MotionConfig reducedMotion={preferences.reducedMotion ? 'always' : 'never'}>
        {children}
      </MotionConfig>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
