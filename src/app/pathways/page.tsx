'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PATHWAYS } from '@/lib/content';
import { Clock } from 'lucide-react';

export default function PathwaysPage() {
  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Guided Pathways</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Structured journeys through the ideas. Each pathway builds understanding step by step.
        </p>
      </motion.div>

      <div className="grid gap-4">
        {PATHWAYS.map(pathway => (
          <Link
            key={pathway.id}
            href={`/pathways/${pathway.id}`}
            className="group block p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl" role="img" aria-hidden="true">{pathway.icon}</span>
              <div className="flex-1">
                <h2 className="text-lg font-semibold mb-1">{pathway.title}</h2>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">{pathway.description}</p>
                <div className="flex items-center gap-3 text-xs text-[var(--color-text-tertiary)]">
                  <span className="flex items-center gap-1"><Clock size={12} /> ~{pathway.estimatedMinutes} min</span>
                  <span>{pathway.steps.length} steps</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
