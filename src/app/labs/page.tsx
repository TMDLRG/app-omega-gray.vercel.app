'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SIMULATIONS } from '@/lib/content';

export default function LabsPage() {
  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Glitch Labs</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Interactive simulations that make abstract ideas tangible. Each lab teaches through experience, not just explanation.
        </p>
      </motion.div>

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
                <div>
                  <h2 className="font-semibold text-base mb-0.5">{sim.title}</h2>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-1">{sim.subtitle}</p>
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
