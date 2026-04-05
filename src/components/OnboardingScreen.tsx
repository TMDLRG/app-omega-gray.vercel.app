'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { motion } from 'framer-motion';
import { BookOpen, Map, Heart, Compass } from 'lucide-react';
import type { ExperienceMode } from '@/lib/db';

const ENTRY_CARDS: { mode: ExperienceMode; title: string; description: string; icon: React.ElementType; href: string }[] = [
  {
    mode: 'gentle',
    title: 'Teach me gently',
    description: 'A warm, step-by-step introduction to the core ideas',
    icon: BookOpen,
    href: '/pathways/gentle-entry',
  },
  {
    mode: 'explorer',
    title: 'Show me the map',
    description: 'Browse all concepts freely at your own pace',
    icon: Map,
    href: '/explore',
  },
  {
    mode: 'practical',
    title: 'Help me with something real',
    description: 'Apply these ideas to a conflict or challenge right now',
    icon: Heart,
    href: '/labs/conflict-studio',
  },
  {
    mode: 'guided',
    title: "I'll explore on my own",
    description: 'Full access to everything — go where curiosity leads',
    icon: Compass,
    href: '/explore',
  },
];

export function OnboardingScreen() {
  const { setMode, completeOnboarding } = useApp();
  const router = useRouter();

  function handleSelect(mode: ExperienceMode, href: string) {
    setMode(mode);
    completeOnboarding();
    router.push(href);
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center mb-10"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
          <span className="text-white font-bold text-2xl">A</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          The Abstractionist
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-lg mx-auto">
          Every morning, reality arrives. It feels direct and ready-made. It feels that way because your mind hides what it does.
        </p>
        <p className="text-base text-[var(--color-text-secondary)] mt-3 max-w-lg mx-auto">
          This is a place to see what your mind builds, understand how it works, and discover what you can do with that understanding.
        </p>
        <p className="text-sm text-[var(--color-text-tertiary)] mt-4">
          No accounts. No tracking. Your data stays on your device.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-2xl w-full"
      >
        <h2 className="text-center text-lg font-medium mb-6 text-[var(--color-text-secondary)]">
          How would you like to begin?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ENTRY_CARDS.map(({ mode, title, description, icon: Icon, href }) => (
            <button
              key={mode}
              onClick={() => handleSelect(mode, href)}
              className="group text-left p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
            >
              <Icon size={24} className="text-[var(--color-accent)] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-base mb-1">{title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
