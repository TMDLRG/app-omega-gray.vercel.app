'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Compass, PenLine } from 'lucide-react';
import Link from 'next/link';
import { PATHWAYS, getSimulationById, getConceptById } from '@/lib/content';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { db, type PathwayProgress } from '@/lib/db';
import { markSimulationComplete, saveJournalReflection } from '@/lib/progress';

function SimLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-[var(--color-accent)] border-t-transparent animate-spin" />
      <p className="text-sm text-[var(--color-text-secondary)]">Loading simulation...</p>
    </div>
  );
}

const MeaningHappeningSim = dynamic(() => import('@/components/sims/MeaningHappeningSim'), { ssr: false, loading: SimLoader });
const RedBlueSim = dynamic(() => import('@/components/sims/RedBlueSim'), { ssr: false, loading: SimLoader });
const BlindFoldSim = dynamic(() => import('@/components/sims/BlindfoldSim'), { ssr: false, loading: SimLoader });
const ParallelMindsSim = dynamic(() => import('@/components/sims/ParallelMindsSim'), { ssr: false, loading: SimLoader });
const ParadoxLabSim = dynamic(() => import('@/components/sims/ParadoxLabSim'), { ssr: false, loading: SimLoader });
const InterpretationLadderSim = dynamic(() => import('@/components/sims/InterpretationLadderSim'), { ssr: false, loading: SimLoader });
const ConflictStudioSim = dynamic(() => import('@/components/sims/ConflictStudioSim'), { ssr: false, loading: SimLoader });
const ThresholdExplorerSim = dynamic(() => import('@/components/sims/ThresholdExplorerSim'), { ssr: false, loading: SimLoader });

const SIM_COMPONENTS: Record<string, React.ComponentType> = {
  'meaning-happening-separator': MeaningHappeningSim,
  'red-blue-translator': RedBlueSim,
  'blindfold-demo': BlindFoldSim,
  'parallel-minds-sim': ParallelMindsSim,
  'paradox-lab': ParadoxLabSim,
  'interpretation-ladder': InterpretationLadderSim,
  'conflict-studio': ConflictStudioSim,
  'threshold-explorer': ThresholdExplorerSim,
};

export default function LabPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const sim = getSimulationById(id);
  const SimComponent = SIM_COMPONENTS[id];
  const [isCompleted, setIsCompleted] = useState(false);
  const [insight, setInsight] = useState('');
  const [insightSaved, setInsightSaved] = useState(false);
  const [activePathway, setActivePathway] = useState<PathwayProgress | null>(null);

  useEffect(() => {
    let active = true;

    async function loadMeta() {
      const [simState, pathway] = await Promise.all([
        db.simulationStates.where('simulationId').equals(id).first(),
        db.pathwayProgress.orderBy('lastActiveAt').reverse().first(),
      ]);

      if (!active) return;

      setIsCompleted(Boolean(simState?.completed));
      if (simState?.insights?.length) {
        setInsight(simState.insights[simState.insights.length - 1]);
        setInsightSaved(true);
      }
      setActivePathway(pathway ?? null);
    }

    void loadMeta();

    return () => {
      active = false;
    };
  }, [id]);

  if (!sim) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg mb-4">Simulation not found.</p>
          <Link href="/labs" className="text-[var(--color-accent)] underline">Browse all labs</Link>
        </div>
      </main>
    );
  }

  const lab = sim;
  const concept = getConceptById(lab.conceptId);
  const activePathwayData = activePathway ? PATHWAYS.find(pathway => pathway.id === activePathway.id) ?? null : null;

  async function handleComplete() {
    await markSimulationComplete({
      simulationId: lab.id,
      conceptId: lab.conceptId,
      insights: insight.trim() ? [insight] : [],
    });
    setIsCompleted(true);
  }

  async function handleSaveInsight() {
    if (!insight.trim()) return;

    await saveJournalReflection({
      conceptId: lab.conceptId,
      simulationId: lab.id,
      content: insight,
      prompt: `What shifted for you while doing ${lab.title}?`,
      tags: ['simulation-reflection', lab.id],
    });
    await markSimulationComplete({
      simulationId: lab.id,
      conceptId: lab.conceptId,
      insights: [insight],
    });
    setInsightSaved(true);
    setIsCompleted(true);
  }

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="mb-6">
          <span className="text-3xl mb-2 block" role="img" aria-hidden="true">{lab.icon}</span>
          <h1 className="text-2xl font-bold mb-1">{lab.title}</h1>
          <p className="text-[var(--color-text-secondary)] mb-2">{lab.subtitle}</p>
          <p className="text-sm text-[var(--color-text-tertiary)]">{lab.description}</p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:p-6">
          {SimComponent ? (
            <SimComponent />
          ) : (
            <div className="text-center py-12 text-[var(--color-text-secondary)]">
              <p className="text-lg mb-2">Coming soon</p>
              <p className="text-sm">This simulation is being built. Check back later.</p>
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr] mt-6">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <Compass size={16} />
              <span className="text-sm font-semibold">Why this matters</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{lab.purpose}</p>

            <div className="space-y-2">
              <Link href={`/explore/${lab.conceptId}`} className="block text-sm text-[var(--color-accent)] hover:underline">
                ← Read about {concept?.title ?? lab.title}
              </Link>
              {activePathwayData && (
                <Link href={`/pathways/${activePathwayData.id}`} className="block text-sm text-[var(--color-accent)] hover:underline">
                  Continue {activePathwayData.title} →
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <PenLine size={16} />
              <span className="text-sm font-semibold">Lock in the shift</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
              Write one sentence about what became clearer, more usable, or more true for you while doing this lab.
            </p>
            <textarea
              value={insight}
              onChange={event => {
                setInsight(event.target.value);
                if (insightSaved) setInsightSaved(false);
              }}
              placeholder="What changed in how you see this?"
              className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none min-h-[110px] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={handleSaveInsight}
                disabled={!insight.trim()}
                className="px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-40"
              >
                {insightSaved ? 'Saved to journal' : 'Save insight'}
              </button>
              <button
                onClick={handleComplete}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  isCompleted
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'border-[var(--color-border)] hover:border-[var(--color-accent)]'
                }`}
              >
                <CheckCircle2 size={15} />
                {isCompleted ? 'Lab completed' : 'Mark lab complete'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
