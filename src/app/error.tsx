'use client';

import { AlertTriangle } from 'lucide-react';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16 min-h-[60vh]">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-surface-raised)] flex items-center justify-center">
          <AlertTriangle size={28} aria-hidden="true" className="text-[var(--color-accent)]" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">
          An unexpected error occurred. Your data is safe — everything is stored on your device.
        </p>
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
