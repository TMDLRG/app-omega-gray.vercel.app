'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, FlaskConical } from 'lucide-react';
import Link from 'next/link';
import { getPathwayById, getConceptById } from '@/lib/content';
import { db } from '@/lib/db';
import { ConceptRenderer } from '@/components/ConceptRenderer';
import { useApp } from '@/lib/context';
import type { DepthLevel } from '@/lib/db';

export default function PathwayPage() {
  const params = useParams();
  const router = useRouter();
  const { preferences, updatePreferences } = useApp();
  const pathwayId = params.id as string;
  const pathway = getPathwayById(pathwayId);

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [reflection, setReflection] = useState('');
  const [showReflection, setShowReflection] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!pathway) return;
    db.pathwayProgress.get(pathwayId).then(existing => {
      if (existing) {
        setCurrentStep(existing.currentStep);
        setCompletedSteps(existing.completedSteps);
        setStartedAt(existing.startedAt);
      } else {
        const now = Date.now();
        setStartedAt(now);
        db.pathwayProgress.put({ id: pathwayId, currentStep: 0, completedSteps: [], startedAt: now, lastActiveAt: now });
      }
    });
  }, [pathwayId, pathway]);

  useEffect(() => {
    if (!pathway) return;
    const now = Date.now();
    db.pathwayProgress.put({ id: pathwayId, currentStep, completedSteps, startedAt, lastActiveAt: now });
    updatePreferences({ lastPathwayStep: `${pathwayId}:${currentStep}` });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep, completedSteps, pathwayId, pathway, startedAt, updatePreferences]);

  const step = pathway?.steps[currentStep] ?? null;
  const concept = step ? getConceptById(step.conceptId) : null;
  const depth: DepthLevel = preferences.mode === 'rigorous' ? 'rigor' : preferences.mode === 'gentle' ? 'intuition' : 'structure';

  useEffect(() => {
    if (!step || !concept) return;

    const now = Date.now();
    updatePreferences({ lastConceptId: step.conceptId });

    db.conceptProgress.get(step.conceptId).then(existing => {
      if (existing) {
        const nextDepth = (['intuition', 'structure', 'rigor'] as const).indexOf(depth) >
          (['intuition', 'structure', 'rigor'] as const).indexOf(existing.depthReached)
          ? depth
          : existing.depthReached;
        db.conceptProgress.update(step.conceptId, {
          lastViewedAt: now,
          depthReached: nextDepth,
        });
      } else {
        db.conceptProgress.put({
          id: step.conceptId,
          depthReached: depth,
          firstViewedAt: now,
          lastViewedAt: now,
          simulationsCompleted: [],
          notes: '',
        });
      }
    });
  }, [concept, depth, step, updatePreferences]);

  if (!pathway) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg mb-4">Pathway not found.</p>
          <Link href="/pathways" className="text-[var(--color-accent)] underline">Browse pathways</Link>
        </div>
      </main>
    );
  }

  function completeStep() {
    if (!pathway) return;
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps(prev => [...prev, currentStep]);
    }

    if (reflection.trim() && step?.reflectionPrompt) {
      db.journalEntries.add({
        id: `journal-${Date.now()}`,
        conceptId: step.conceptId,
        content: reflection,
        prompt: step.reflectionPrompt,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        tags: ['pathway', pathwayId],
      });
    }

    if (currentStep < pathway.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      setReflection('');
      setShowReflection(false);
    }
  }

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-3xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] rounded">
          <ArrowLeft size={16} /> Back
        </button>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[var(--color-text-secondary)]">{pathway.title}</span>
            <span className="text-xs text-[var(--color-text-tertiary)]">Step {currentStep + 1} of {pathway.steps.length}</span>
          </div>
          <div className="h-1.5 bg-[var(--color-surface-raised)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + (completedSteps.includes(currentStep) ? 1 : 0)) / pathway.steps.length) * 100}%` }}
            />
          </div>
        </div>

        {step && concept && (
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <span className="text-3xl mb-3 block" role="img" aria-hidden="true">{concept.icon}</span>
              <h1 className="text-2xl font-bold mb-2">{step.title}</h1>
              <p className="text-[var(--color-text-secondary)] mb-6">{step.instruction}</p>

              <div className="prose-concept text-base leading-relaxed mb-8">
                <ConceptRenderer text={concept.content[depth]} />
              </div>

              {step.simulationId && (
                <Link
                  href={`/labs/${step.simulationId}`}
                  className="flex items-center gap-2 p-3 mb-6 rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)] text-[var(--color-accent)] hover:shadow-md transition-all"
                >
                  <FlaskConical size={16} />
                  <span className="text-sm font-medium">Try the interactive exercise</span>
                </Link>
              )}

              {step.reflectionPrompt && (
                <div className="mb-8">
                  {!showReflection ? (
                    <button
                      onClick={() => setShowReflection(true)}
                      className="text-sm text-[var(--color-accent)] font-medium hover:underline"
                    >
                      Reflect on this →
                    </button>
                  ) : (
                    <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                      <p className="text-sm font-medium mb-3">{step.reflectionPrompt}</p>
                      <textarea
                        value={reflection}
                        onChange={e => setReflection(e.target.value)}
                        placeholder="Write your thoughts... (optional, saved privately on your device)"
                        className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] min-h-[100px]"
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-[var(--color-border)]">
                <button
                  onClick={() => { setCurrentStep(prev => Math.max(0, prev - 1)); setReflection(''); setShowReflection(false); }}
                  disabled={currentStep === 0}
                  className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] disabled:opacity-30"
                >
                  <ArrowLeft size={16} /> Previous
                </button>

                {currentStep < pathway.steps.length - 1 ? (
                  <button
                    onClick={completeStep}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
                  >
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={() => { completeStep(); router.push('/'); }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:opacity-90 transition-opacity"
                  >
                    <Check size={16} /> Complete Pathway
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </main>
  );
}
