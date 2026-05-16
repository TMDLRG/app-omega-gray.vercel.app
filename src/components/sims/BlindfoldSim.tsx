'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Lightbulb } from 'lucide-react';

interface Demo {
  id: string;
  title: string;
  instruction: string;
  reveal: string;
  visual: 'color' | 'ambiguous' | 'social';
}

const DEMOS: Demo[] = [
  {
    id: 'gray',
    title: 'The Same Gray',
    instruction: 'Look at the two squares below. Which one is darker?',
    reveal: 'They are exactly the same shade of gray. Your mind constructed "lighter" and "darker" based on the surrounding context. The construction was invisible — it felt like you were seeing the squares directly. That\'s the blindfold.',
    visual: 'color',
  },
  {
    id: 'face-vase',
    title: 'Two Images, One Signal',
    instruction: 'Look at the shape below. What do you see — a vase, or two faces?',
    reveal: 'The signals hitting your eyes haven\'t changed. Your mind flipped between two constructions. Each felt equally real and direct. Neither was "the real image." Both were your mind building meaning from the same signals.',
    visual: 'ambiguous',
  },
  {
    id: 'social',
    title: 'The Social Blindfold',
    instruction: 'Read this scenario: Your boss walks past your desk without saying good morning. What\'s your first reaction?',
    reveal: 'Whatever you felt — ignored, worried, relieved, indifferent — that was your Red Space construction. You didn\'t perceive "rudeness" or "distraction." You built it. The blindfold made the construction feel like the event itself.\n\nThe mind is a map that forgets it\'s a map.',
    visual: 'social',
  },
];

export default function BlindfoldSim() {
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const demo = DEMOS[step];

  function next() {
    if (step < DEMOS.length - 1) {
      setStep(prev => prev + 1);
      setRevealed(false);
    }
  }

  return (
    <div>
      <div className="text-center mb-2">
        <span className="text-xs text-[var(--color-text-tertiary)]">Demo {step + 1} of {DEMOS.length}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={demo.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <h3 className="text-lg font-semibold text-center mb-4">{demo.title}</h3>
          <p className="text-sm text-center text-[var(--color-text-secondary)] mb-6">{demo.instruction}</p>

          {/* Visual demonstrations */}
          {demo.visual === 'color' && (
            <div className="flex justify-center gap-8 mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-lg bg-gray-800 flex items-center justify-center">
                  <div className="w-12 h-12 rounded" style={{ backgroundColor: '#787878' }} />
                </div>
                <span className="text-xs text-center block mt-1 text-[var(--color-text-tertiary)]">Square A</span>
              </div>
              <div className="relative">
                <div className="w-24 h-24 rounded-lg bg-gray-300 dark:bg-gray-200 flex items-center justify-center">
                  <div className="w-12 h-12 rounded" style={{ backgroundColor: '#787878' }} />
                </div>
                <span className="text-xs text-center block mt-1 text-[var(--color-text-tertiary)]">Square B</span>
              </div>
            </div>
          )}

          {demo.visual === 'ambiguous' && (
            <div className="flex justify-center mb-6">
              <svg width="220" height="240" viewBox="0 0 220 240" className="text-[var(--color-text)]">
                {/* Rubin's vase: the negative space between two face profiles forms a vase */}
                <rect width="220" height="240" fill="none" />
                {/* Left face profile (facing right) */}
                <path
                  d="M 30 20 L 30 220 L 110 220 L 110 200
                     C 85 195, 70 180, 65 165
                     C 60 150, 68 140, 75 130
                     C 80 122, 78 115, 72 108
                     C 65 100, 60 90, 62 80
                     C 64 70, 72 62, 80 58
                     C 88 54, 85 46, 80 40
                     C 76 35, 78 28, 85 24
                     L 110 20 Z"
                  fill="currentColor"
                />
                {/* Right face profile (facing left) */}
                <path
                  d="M 190 20 L 190 220 L 110 220 L 110 200
                     C 135 195, 150 180, 155 165
                     C 160 150, 152 140, 145 130
                     C 140 122, 142 115, 148 108
                     C 155 100, 160 90, 158 80
                     C 156 70, 148 62, 140 58
                     C 132 54, 135 46, 140 40
                     C 144 35, 142 28, 135 24
                     L 110 20 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          )}

          {demo.visual === 'social' && (
            <div className="max-w-sm mx-auto mb-6 p-4 rounded-lg bg-[var(--color-surface-raised)] text-center">
              <p className="text-2xl mb-2">🚶‍♂️ → 🖥️</p>
              <p className="text-sm italic text-[var(--color-text-secondary)]">"Your boss walks past your desk without saying good morning."</p>
            </div>
          )}

          {!revealed ? (
            <div className="text-center">
              <button
                onClick={() => setRevealed(true)}
                className="px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Reveal What's Happening
              </button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={16} className="text-[var(--color-accent)]" />
                  <span className="text-sm font-semibold text-[var(--color-accent)]">The blindfold revealed</span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line">{demo.reveal}</p>
              </div>

              {step < DEMOS.length - 1 && (
                <div className="text-center">
                  <button onClick={next} className="flex items-center gap-1 mx-auto px-4 py-2 text-sm text-[var(--color-accent)] font-medium hover:underline">
                    Next demonstration <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {step === DEMOS.length - 1 && (
                <div className="text-center mt-4 p-4 rounded-lg border border-[var(--color-border)]">
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    "The mind is a map that forgets it's a map." You've just seen three instances of the blindfold operating — in perception, in interpretation, and in social meaning. It works the same way everywhere, all the time, including right now.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
