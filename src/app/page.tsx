'use client';

import { useApp } from '@/lib/context';
import { OnboardingScreen } from '@/components/OnboardingScreen';
import { Dashboard } from '@/components/Dashboard';

export default function Home() {
  const { preferences, ready, isReturningUser } = useApp();

  if (!ready) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">The Abstractionist</h1>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
            Loading your private workspace so your guides, progress, reflections, and practice tools are ready.
          </p>
          <div className="w-8 h-8 mx-auto rounded-full border-2 border-[var(--color-accent)] border-t-transparent animate-spin" aria-label="Loading" />
        </div>
      </main>
    );
  }

  if (!preferences.onboardingComplete) {
    return <OnboardingScreen />;
  }

  return <Dashboard isReturning={isReturningUser} />;
}
