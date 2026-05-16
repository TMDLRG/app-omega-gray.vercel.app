'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, CheckCircle2, FlaskConical, Gamepad2, PenLine, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { CONCEPTS, SIMULATIONS, getConceptById } from '@/lib/content';
import { db, type DepthLevel, type PlannerEntry } from '@/lib/db';
import { useApp } from '@/lib/context';
import { getGamesForConcept } from '@/lib/games';
import { ConceptRenderer } from '@/components/ConceptRenderer';
import { createLocalId, getCompletedSimulationIds, getDefaultScheduledFor, saveJournalReflection } from '@/lib/progress';

const DEPTH_LABELS: Record<DepthLevel, { label: string; description: string }> = {
  intuition: { label: 'Simple', description: 'Story-based, visual, warm' },
  structure: { label: 'Standard', description: 'Clear structure with vocabulary' },
  rigor: { label: 'Rigorous', description: 'Full framework language' },
};

export default function ConceptPage() {
  const params = useParams();
  const router = useRouter();
  const { preferences, updatePreferences } = useApp();
  const id = params.id as string;
  const concept = getConceptById(id);

  const modeDepth: DepthLevel = preferences.mode === 'rigorous' ? 'rigor' : preferences.mode === 'gentle' ? 'intuition' : 'structure';
  const [depth, setDepth] = useState<DepthLevel>(modeDepth);
  const [completedSimIds, setCompletedSimIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setDepth(modeDepth);
  }, [modeDepth]);

  useEffect(() => {
    if (!concept) return;
    updatePreferences({ lastConceptId: id });

    db.conceptProgress.get(id).then(existing => {
      const now = Date.now();
      if (existing) {
        const newDepth = (['intuition', 'structure', 'rigor'] as const).indexOf(depth) > (['intuition', 'structure', 'rigor'] as const).indexOf(existing.depthReached) ? depth : existing.depthReached;
        db.conceptProgress.update(id, { lastViewedAt: now, depthReached: newDepth });
      } else {
        db.conceptProgress.add({ id, depthReached: depth, firstViewedAt: now, lastViewedAt: now, simulationsCompleted: [], notes: '' });
      }
    });
  }, [id, depth, concept, updatePreferences]);

  useEffect(() => {
    void getCompletedSimulationIds().then(setCompletedSimIds);
  }, [id]);

  if (!concept) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg mb-4">Concept not found.</p>
          <Link href="/explore" className="text-[var(--color-accent)] underline">Browse all concepts</Link>
        </div>
      </main>
    );
  }

  const relatedSims = SIMULATIONS.filter(s => concept.relatedSimulations.includes(s.id));
  const relatedGames = getGamesForConcept(concept.id).slice(0, 3);
  const conceptIndex = CONCEPTS.findIndex(c => c.id === id);
  const nextConcept = CONCEPTS[conceptIndex + 1];
  const prevConcept = conceptIndex > 0 ? CONCEPTS[conceptIndex - 1] : null;
  const panelId = `concept-panel-${concept.id}`;

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-3xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] rounded">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="mb-6">
          <span className="text-3xl mb-2 block" role="img" aria-hidden="true">{concept.icon}</span>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">{concept.title}</h1>
          <p className="text-[var(--color-text-secondary)]">{concept.subtitle}</p>
        </div>

        {/* Depth selector */}
        <div className="flex gap-1 p-1 bg-[var(--color-surface-raised)] rounded-lg mb-8 w-fit" role="tablist" aria-label="Explanation depth">
          {(Object.keys(DEPTH_LABELS) as DepthLevel[]).map(d => (
            <button
              key={d}
              onClick={() => setDepth(d)}
              id={`concept-depth-${d}`}
              role="tab"
              aria-selected={depth === d}
              aria-controls={panelId}
              tabIndex={depth === d ? 0 : -1}
              className={`px-4 py-2 rounded-md text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]
                ${depth === d ? 'bg-[var(--color-surface)] shadow-sm font-medium text-[var(--color-text)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'}`}
            >
              {DEPTH_LABELS[d].label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          id={panelId}
          className="prose-concept text-base leading-relaxed mb-8"
          role="tabpanel"
          aria-labelledby={`concept-depth-${depth}`}
        >
          <ConceptRenderer text={concept.content[depth]} />
        </div>

        {/* Key quote */}
        {concept.keyQuote && (
          <blockquote className="border-l-[3px] border-[var(--color-accent)] pl-4 my-8 italic text-[var(--color-text-secondary)] text-base leading-relaxed">
            &ldquo;{concept.keyQuote}&rdquo;
          </blockquote>
        )}

        {/* Simplify button */}
        {depth !== 'intuition' && (
          <button
            onClick={() => setDepth('intuition')}
            className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] mb-4"
          >
            <Sparkles size={14} /> Show me simply
          </button>
        )}

        {/* Related simulations */}
        {relatedSims.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Try it yourself</h2>
            <div className="grid gap-2">
              {relatedSims.map(sim => (
                <Link
                  key={sim.id}
                  href={`/labs/${sim.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-all"
                >
                  <FlaskConical size={16} className="text-[var(--color-accent)] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{sim.title}</span>
                      {completedSimIds.has(sim.id) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-accent)]">
                          <CheckCircle2 size={10} /> Done
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[var(--color-text-secondary)] block">{sim.subtitle}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedGames.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Practice it in short form</h2>
            <div className="grid gap-2">
              {relatedGames.map(game => (
                <Link
                  key={game.id}
                  href={`/games/${game.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-all"
                >
                  <Gamepad2 size={16} className="text-[var(--color-accent)] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="font-medium text-sm block">{game.title}</span>
                    <span className="text-xs text-[var(--color-text-secondary)] block">{game.subtitle}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <IntegrationPanel conceptId={concept.id} conceptTitle={concept.title} prompt={concept.plannerPrompt} />

        {/* Navigation */}
        <div className="flex justify-between items-center pt-6 border-t border-[var(--color-border)]">
          {prevConcept ? (
            <Link href={`/explore/${prevConcept.id}`} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
              ← {prevConcept.title}
            </Link>
          ) : <span />}
          {nextConcept ? (
            <Link href={`/explore/${nextConcept.id}`} className="text-sm text-[var(--color-accent)] font-medium flex items-center gap-1">
              {nextConcept.title} →
            </Link>
          ) : <span />}
        </div>
      </motion.div>
    </main>
  );
}

function IntegrationPanel({ conceptId, conceptTitle, prompt }: { conceptId: string; conceptTitle: string; prompt: string }) {
  const [added, setAdded] = useState(false);
  const [reflection, setReflection] = useState('');
  const [saved, setSaved] = useState(false);

  async function addToPlanner() {
    const entry: PlannerEntry = {
      id: createLocalId('planner'),
      type: 'daily',
      conceptId,
      title: `Practice: ${conceptTitle}`,
      content: prompt,
      scheduledFor: getDefaultScheduledFor('daily'),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tags: ['concept-prompt', 'today-focus'],
    };
    await db.plannerEntries.add(entry);
    setAdded(true);
  }

  async function saveReflection() {
    if (!reflection.trim()) return;

    await saveJournalReflection({
      conceptId,
      content: reflection,
      prompt: `What clicked for you about ${conceptTitle}?`,
      tags: ['concept-reflection'],
    });
    setSaved(true);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 mb-8">
      <div className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
        <div className="flex items-center gap-2 mb-2">
          <CalendarDays size={16} className="text-[var(--color-accent)]" />
          <span className="text-sm font-semibold text-[var(--color-accent)]">Put it to work today</span>
        </div>
        <p className="text-sm leading-relaxed mb-3">{prompt}</p>
        {!added ? (
          <button onClick={addToPlanner} className="text-xs text-[var(--color-accent)] font-medium hover:underline">
            + Add to planner
          </button>
        ) : (
          <span className="text-xs text-[var(--color-accent)] font-medium">Added to planner</span>
        )}
      </div>

      <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex items-center gap-2 mb-2">
          <PenLine size={16} className="text-[var(--color-accent)]" />
          <span className="text-sm font-semibold">Lock in the shift</span>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
          Write one sentence about what became clearer, more useful, or more alive for you here.
        </p>
        <textarea
          value={reflection}
          onChange={event => {
            setReflection(event.target.value);
            if (saved) setSaved(false);
          }}
          placeholder="What feels different now?"
          className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none min-h-[110px] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        />
        <button
          onClick={saveReflection}
          disabled={!reflection.trim()}
          className="mt-3 text-xs text-[var(--color-accent)] font-medium hover:underline disabled:opacity-40"
        >
          {saved ? 'Saved to journal' : 'Save to journal'}
        </button>
      </div>
    </div>
  );
}
