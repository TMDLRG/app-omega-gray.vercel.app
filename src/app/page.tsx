'use client';

import { useApp } from '@/lib/context';
import { OnboardingScreen } from '@/components/OnboardingScreen';
import { Dashboard } from '@/components/Dashboard';

export default function Home() {
  const { preferences, ready, isReturningUser } = useApp();

  if (!ready) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[var(--color-accent)] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!preferences.onboardingComplete) {
    return <OnboardingScreen />;
  }

  return <Dashboard isReturning={isReturningUser} />;
}
