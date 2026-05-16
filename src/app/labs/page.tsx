'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CheckCircle2, Gamepad2, Sparkles } from 'lucide-react';
import { SIMULATIONS, getConceptById } from '@/lib/content';
import { getCompletedSimulationIds } from '@/lib/progress';

export default function LabsPage() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    void getCompletedSimulationIds().then(setCompletedIds);
  }, []);

  const completedCount = completedIds.size;
  const nextLab = SIMULATIONS.find(sim => !completedIds.has(sim.id));

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Glitch Labs</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Interactive simulations that make abstract ideas tangible. Each lab teaches through experience, then feeds back into reflection and practice.
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] mb-8">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">Learning through experience</span>
          </div>
          <h2 className="text-lg font-semibold mb-2">
            {nextLab ? `Next strong lab: ${nextLab.title}` : 'You have completed every live lab'}
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            {nextLab
              ? `${nextLab.subtitle}. Use the lab, then save one sentence about what shifted so the experience becomes something you can apply.`
              : 'Revisit a lab that mattered, write what changed, and turn that into a planner entry you can use in the next real situation.'}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-tertiary)] mb-3">Momentum</div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-semibold">{completedCount}</span>
            <span className="text-sm text-[var(--color-text-secondary)]">of {SIMULATIONS.length} labs completed</span>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Completion here means you have not only opened a lab, but closed it as part of your learning loop.
          </p>
        </div>
      </div>

      <Link
        href="/games"
        className="group flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-accent)] hover:shadow-md transition-all mb-8"
      >
        <Gamepad2 size={18} className="text-[var(--color-accent)] mt-0.5 shrink-0" />
        <div>
          <div className="font-medium text-sm mb-1">Need shorter, more repeatable reps?</div>
          <p className="text-sm text-[var(--color-text-secondary)]">
            The new Mind Games layer keeps the simulations intact while adding quick practice loops for slowing urgency, breaking thought spirals, and holding space.
          </p>
        </div>
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SIMULATIONS.map((sim, i) => (
          <motion.div
            key={sim.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/labs/${sim.id}`}
              className="group block p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0" role="img" aria-hidden="true">{sim.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h2 className="font-semibold text-base">{sim.title}</h2>
                    {completedIds.has(sim.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-accent)]">
                        <CheckCircle2 size={10} /> Completed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">{sim.subtitle}</p>
                  <p className="text-xs text-[var(--color-accent)] mb-1">
                    Based on: {getConceptById(sim.conceptId)?.title ?? 'Core concept'}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)]">{sim.purpose}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
