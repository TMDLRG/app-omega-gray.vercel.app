'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Lightbulb, Save } from 'lucide-react';
import { db } from '@/lib/db';

const STEPS = [
  { title: 'Describe the Conflict', prompt: 'What happened? Describe the situation as briefly as you can.' },
  { title: 'Your Red Space', prompt: 'What did you interpret? What did you expect? What emotion arose? What story did you tell yourself?' },
  { title: 'Their Possible World', prompt: 'Ask: "What world would make their behavior make sense?" What might they have been experiencing, expecting, or feeling?' },
  { title: 'Blue Space Events', prompt: 'Strip away all interpretation. What actually occurred at the level of observable signals — words said, actions taken, timing?' },
  { title: 'The Boundary Error', prompt: 'Where did you treat your interpretation as if it were what actually happened? Where did you respond to your construction of them rather than their actual process?' },
  { title: 'A New Response', prompt: 'Knowing what you now see, how might you respond differently — addressing the process rather than your projection?' },
];

export default function ConflictStudioSim() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(STEPS.length).fill(''));
  const [saved, setSaved] = useState(false);

  const currentStep = STEPS[step];

  async function saveToJournal() {
    const content = STEPS.map((s, i) => `**${s.title}**\n${answers[i] || '(not filled)'}`).join('\n\n');
    await db.journalEntries.add({
      id: `journal-conflict-${Date.now()}`,
      conceptId: 'parallel-minds',
      simulationId: 'conflict-studio',
      content,
      prompt: 'Conflict Reframing Exercise',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tags: ['conflict', 'reframing'],
    });
    setSaved(true);
  }

  return (
    <div>
      <div className="p-3 rounded-lg bg-[var(--color-surface-raised)] border border-[var(--color-border)] mb-6 text-xs text-[var(--color-text-secondary)] leading-relaxed">
        <strong className="text-[var(--color-text)]">Before you begin:</strong> This exercise is educational and reflective — it is not therapy or crisis counseling. If this brings up strong feelings, take a break. You can return anytime. Everything you write stays private on your device.
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[var(--color-text-tertiary)]">Step {step + 1} of {STEPS.length}</span>
        </div>
        <div className="h-1.5 bg-[var(--color-surface-raised)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <h3 className="text-lg font-semibold mb-2">{currentStep.title}</h3>
          <p className="text-sm text-[var(--color-text-secondary)] mb-4">{currentStep.prompt}</p>

          <textarea
            value={answers[step]}
            onChange={e => {
              const updated = [...answers];
              updated[step] = e.target.value;
              setAnswers(updated);
            }}
            placeholder="Write freely — this stays on your device only..."
            className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none min-h-[120px] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />

          {step === 2 && (
            <p className="text-xs text-[var(--color-text-tertiary)] mt-2 italic">
              "They're operating from a world you can't see, following logic that makes sense from inside it."
            </p>
          )}

          {step === 4 && (
            <p className="text-xs text-[var(--color-text-tertiary)] mt-2 italic">
              "We build interpretations of happening, then forget we built them. Paradoxes show where we've taken our map and mistaken it for the territory."
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center mt-6 pt-4 border-t border-[var(--color-border)]">
        <button
          onClick={() => setStep(prev => Math.max(0, prev - 1))}
          disabled={step === 0}
          className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] disabled:opacity-30"
        >
          <ArrowLeft size={16} /> Previous
        </button>

        {step < STEPS.length - 1 ? (
          <button
            onClick={() => setStep(prev => prev + 1)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90"
          >
            Next Step <ArrowRight size={14} />
          </button>
        ) : (
          <div className="flex gap-2">
            {!saved ? (
              <button
                onClick={saveToJournal}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90"
              >
                <Save size={14} /> Save to Journal
              </button>
            ) : (
              <span className="text-sm text-[var(--color-accent)] font-medium">Saved ✓</span>
            )}
          </div>
        )}
      </div>

      {step === STEPS.length - 1 && answers.filter(a => a.trim()).length >= 4 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={16} className="text-[var(--color-accent)]" />
            <span className="text-sm font-semibold text-[var(--color-accent)]">What you've done</span>
          </div>
          <p className="text-sm leading-relaxed">
            You've just practiced the full dissonance navigation sequence from Natural Reality: mapping your Red Space, reconstructing another's possible world, identifying the Blue Space events, finding the boundary error, and designing a response that addresses process rather than projection.
          </p>
          <p className="text-sm mt-2 text-[var(--color-text-secondary)]">
            This is educational and reflective — not therapy. If this brought up strong feelings, take a break. Your progress is saved.
          </p>
        </motion.div>
      )}
    </div>
  );
}
