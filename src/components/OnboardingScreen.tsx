'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { motion } from 'framer-motion';
import { BookOpen, Map, Heart, Compass } from 'lucide-react';
import type { ExperienceMode } from '@/lib/db';
import { CONCEPTS, PATHWAYS, SIMULATIONS } from '@/lib/content';
import { GuideLinksInline } from '@/components/guides/GuideKit';

const ENTRY_CARDS: { mode: ExperienceMode; title: string; description: string; footnote: string; icon: React.ElementType; href: string }[] = [
  {
    mode: 'gentle',
    title: 'Teach me gently',
    description: 'A warm, step-by-step introduction to the core ideas',
    footnote: `${PATHWAYS[0]?.steps.length ?? 0} guided steps`,
    icon: BookOpen,
    href: '/pathways/gentle-entry',
  },
  {
    mode: 'explorer',
    title: 'Show me the map',
    description: 'Browse all concepts freely at your own pace',
    footnote: `${CONCEPTS.length} concepts across 3 depths`,
    icon: Map,
    href: '/explore',
  },
  {
    mode: 'practical',
    title: 'Help me with something real',
    description: 'Apply these ideas to a conflict or challenge right now',
    footnote: 'Jump straight into a live reframing tool',
    icon: Heart,
    href: '/labs/conflict-studio',
  },
  {
    mode: 'guided',
    title: "I'll explore on my own",
    description: 'Full access to everything — go where curiosity leads',
    footnote: `${SIMULATIONS.length} labs, planner, journal, and concepts`,
    icon: Compass,
    href: '/explore',
  },
];

export function OnboardingScreen() {
  const { setMode, completeOnboarding } = useApp();
  const router = useRouter();

  function handleSelect(mode: ExperienceMode, href: string) {
    setMode(mode);
    router.push(href);
    setTimeout(() => completeOnboarding(), 100);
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

        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {['See your reactions more clearly', 'Understand other people faster', 'Turn insight into daily practice'].map(item => (
            <span
              key={item}
              className="px-3 py-1.5 rounded-full bg-[var(--color-surface-raised)] text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)]"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-2xl w-full"
      >
        <h2 className="text-center text-lg font-medium mb-6 text-[var(--color-text-secondary)]">
          What do you need most right now?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ENTRY_CARDS.map(({ mode, title, description, footnote, icon: Icon, href }) => (
            <button
              key={mode}
              onClick={() => handleSelect(mode, href)}
              className="group text-left p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
            >
              <Icon size={24} className="text-[var(--color-accent)] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-base mb-1">{title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
              <p className="text-xs text-[var(--color-text-tertiary)] mt-2">{footnote}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--color-text-secondary)] mb-3">
            Not sure which start fits you?
          </p>
          <GuideLinksInline className="justify-center" />
          <p className="text-xs text-[var(--color-text-tertiary)] mt-3">
            You can also just begin with{' '}
            <Link href="/quick-start" className="underline hover:text-[var(--color-accent)]">
              the quick start
            </Link>
            {' '}and follow one simple loop.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
