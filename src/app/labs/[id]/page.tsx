'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getSimulationById } from '@/lib/content';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const MeaningHappeningSim = dynamic(() => import('@/components/sims/MeaningHappeningSim'), { ssr: false });
const RedBlueSim = dynamic(() => import('@/components/sims/RedBlueSim'), { ssr: false });
const BlindFoldSim = dynamic(() => import('@/components/sims/BlindfoldSim'), { ssr: false });
const ParallelMindsSim = dynamic(() => import('@/components/sims/ParallelMindsSim'), { ssr: false });
const ParadoxLabSim = dynamic(() => import('@/components/sims/ParadoxLabSim'), { ssr: false });
const InterpretationLadderSim = dynamic(() => import('@/components/sims/InterpretationLadderSim'), { ssr: false });
const ConflictStudioSim = dynamic(() => import('@/components/sims/ConflictStudioSim'), { ssr: false });
const ThresholdExplorerSim = dynamic(() => import('@/components/sims/ThresholdExplorerSim'), { ssr: false });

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

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="mb-6">
          <span className="text-3xl mb-2 block" role="img" aria-hidden="true">{sim.icon}</span>
          <h1 className="text-2xl font-bold mb-1">{sim.title}</h1>
          <p className="text-[var(--color-text-secondary)] mb-2">{sim.subtitle}</p>
          <p className="text-sm text-[var(--color-text-tertiary)]">{sim.description}</p>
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

        <div className="mt-6 text-center">
          <Link href={`/explore/${sim.conceptId}`} className="text-sm text-[var(--color-accent)] hover:underline">
            ← Read about {sim.title.split(' ')[0]}
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
