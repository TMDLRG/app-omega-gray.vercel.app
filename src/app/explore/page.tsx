'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CONCEPTS } from '@/lib/content';
import { useEffect, useState } from 'react';
import { db, type ConceptProgress } from '@/lib/db';

const DEPTH_COPY: Record<ConceptProgress['depthReached'], string> = {
  intuition: 'Simple',
  structure: 'Standard',
  rigor: 'Rigorous',
};

export default function ExplorePage() {
  const [progressById, setProgressById] = useState<Map<string, ConceptProgress>>(new Map());

  useEffect(() => {
    db.conceptProgress.toArray().then(items => {
      setProgressById(new Map(items.map(item => [item.id, item])));
    });
  }, []);

  const chapters = [...new Set(CONCEPTS.map(c => c.chapter))].sort();

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Explore Concepts</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Browse the conceptual landscape at your own pace. Each concept can be read at three depths.
        </p>
      </motion.div>

      {chapters.map(ch => (
        <div key={ch} className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">
            Chapter {ch}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONCEPTS.filter(c => c.chapter === ch).sort((a, b) => a.order - b.order).map((concept, i) => {
              const progress = progressById.get(concept.id);
              const labsCompleted = progress?.simulationsCompleted.length ?? 0;

              return (
                <motion.div
                  key={concept.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/explore/${concept.id}`}
                    className="group block p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl" role="img" aria-hidden="true">{concept.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-base truncate">{concept.title}</h3>
                          {progress && (
                            <span className="shrink-0 w-2 h-2 rounded-full bg-[var(--color-accent)]" title="Viewed" />
                          )}
                        </div>
                        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">{concept.subtitle}</p>
                        {progress && (
                          <p className="text-xs text-[var(--color-text-tertiary)] mt-2">
                            Reached: {DEPTH_COPY[progress.depthReached]}
                            {labsCompleted > 0 ? ` • ${labsCompleted} lab${labsCompleted === 1 ? '' : 's'} tried` : ''}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </main>
  );
}
