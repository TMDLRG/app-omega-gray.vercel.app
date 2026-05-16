'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { db, type JournalEntry } from '@/lib/db';
import { CONCEPTS } from '@/lib/content';
import { GuideLinksInline } from '@/components/guides/GuideKit';

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  async function loadEntries() {
    try {
      const all = await db.journalEntries.orderBy('createdAt').reverse().toArray();
      setEntries(all);
      setStorageError(null);
    } catch {
      setStorageError('Your journal could not be loaded on this device right now.');
    }
  }

  async function deleteEntry(id: string) {
    try {
      await db.journalEntries.delete(id);
      await loadEntries();
      setStorageError(null);
    } catch {
      setStorageError('That entry could not be deleted right now.');
    }
  }

  useEffect(() => {
    void loadEntries();
  }, []);

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-3xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Journal</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">
          Your private reflections, saved from pathways, concepts, labs, and mind games. Everything stays on your device.
        </p>

        {storageError && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-100">
            {storageError}
          </div>
        )}

        {entries.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen size={32} className="mx-auto mb-4 text-[var(--color-text-tertiary)]" />
            <p className="text-[var(--color-text-secondary)] mb-2">No journal entries yet.</p>
            <p className="text-sm text-[var(--color-text-tertiary)] mb-4">
              Reflections are saved here when you write from concept pages, pathways, labs, or mind games.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/pathways" className="text-sm text-[var(--color-accent)] hover:underline">
                Start a pathway
              </Link>
              <Link href="/games" className="text-sm text-[var(--color-accent)] hover:underline">
                Try a mind game
              </Link>
            </div>
            <GuideLinksInline className="justify-center mt-4" />
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map(entry => {
              const concept = entry.conceptId ? CONCEPTS.find(c => c.id === entry.conceptId) : null;
              const isExpanded = expandedId === entry.id;
              const date = new Date(entry.createdAt);

              return (
                <motion.div
                  key={entry.id}
                  layout
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    className="w-full text-left p-4 hover:bg-[var(--color-surface-raised)] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {entry.prompt && (
                          <p className="text-sm font-medium mb-1 truncate">{entry.prompt}</p>
                        )}
                        <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2">
                          {entry.content.slice(0, 120)}{entry.content.length > 120 ? '...' : ''}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs text-[var(--color-text-tertiary)] block">
                          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        {concept && (
                          <span className="text-xs text-[var(--color-accent)]">{concept.title}</span>
                        )}
                      </div>
                    </div>
                    {entry.tags.length > 0 && (
                      <div className="flex gap-1 mt-2">
                        {entry.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-surface-raised)] text-[var(--color-text-tertiary)]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-[var(--color-border)]"
                      >
                        <div className="p-4">
                          <p className="text-sm whitespace-pre-line leading-relaxed mb-4">
                            {entry.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-[var(--color-text-tertiary)]">
                              {date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </span>
                            <button
                              onClick={(e) => { e.stopPropagation(); deleteEntry(entry.id); }}
                              className="flex items-center gap-1 text-xs text-[var(--color-text-tertiary)] hover:text-red-500 transition-colors"
                              aria-label="Delete entry"
                            >
                              <Trash2 size={12} /> Delete
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </main>
  );
}
