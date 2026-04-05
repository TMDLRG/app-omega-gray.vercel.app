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
              <svg width="200" height="200" viewBox="0 0 200 200" className="text-[var(--color-text)]">
                <path d="M60 30 Q50 50 50 100 Q50 150 60 170 Q80 180 100 180 Q120 180 140 170 Q150 150 150 100 Q150 50 140 30 Q120 20 100 20 Q80 20 60 30 Z" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M60 30 Q40 50 30 80 Q25 100 30 120 Q40 140 60 170" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
                <path d="M140 30 Q160 50 170 80 Q175 100 170 120 Q160 140 140 170" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
                <circle cx="55" cy="85" r="4" fill="currentColor" opacity="0.3" />
                <circle cx="145" cy="85" r="4" fill="currentColor" opacity="0.3" />
                <path d="M70 120 Q100 140 130 120" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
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
