'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, CalendarDays, Sparkles, Trash2 } from 'lucide-react';
import { db, type PlannerEntry } from '@/lib/db';
import { CONCEPTS } from '@/lib/content';
import { createLocalId, getDefaultScheduledFor, getPlannerSortValue, isEntryDueToday } from '@/lib/progress';

type TabType = 'daily' | 'weekly' | 'monthly' | 'custom';

const TEMPLATES: Record<string, { title: string; content: string; type: PlannerEntry['type']; conceptId: string }> = {
  blindfold_watch: {
    title: 'The Blindfold Watch',
    content: 'Today, notice one moment where your mind presented something as simply "what happened" — and pause.\n\nAsk: What did I actually observe (signals)? What did my mind add (interpretation, emotion, expectation, story)?\n\nEvening: Did you catch a blindfold moment? What was the signal? What was the construction?',
    type: 'daily',
    conceptId: 'the-blindfold',
  },
  meaning_separator: {
    title: 'Meaning / Happening Check-In',
    content: 'Choose one interaction from today. Separate:\n\n• What happened in the Blue Space? (observable events, signals)\n• What did your Red Space build from those signals? (interpretation, emotion, story)\n\nNeither is wrong. The practice is seeing the difference.',
    type: 'daily',
    conceptId: 'meaning-vs-happening',
  },
  parallel_minds_prep: {
    title: 'Parallel Minds Preparation',
    content: 'Before an important conversation today:\n\n1. Map your Red Space: What do you expect? What meaning are you bringing?\n2. Map their possible Red Space: What world would make their behavior make sense?\n3. Identify the Blue Space: What are the actual signals you\'ll both be responding to?\n\nAfter: What surprised you? Where were the parallel worlds most visible?',
    type: 'daily',
    conceptId: 'parallel-minds',
  },
  weekly_review: {
    title: 'Weekly Pattern Review',
    content: 'Reflect on this week:\n\n• Where did paradoxes appear — situations that didn\'t add up?\n• Where did parallel minds cause friction?\n• What loops repeated that you\'ve seen before?\n• Where did you catch the blindfold?\n• What world would have made the hardest moment make sense?',
    type: 'weekly',
    conceptId: 'paradox-as-signal',
  },
  monthly_threshold: {
    title: 'Monthly Threshold Check',
    content: 'This month, consider:\n\n• Are maintenance costs rising anywhere in your life?\n• Is a reorganization approaching? What contradictions are accumulating?\n• What affordances have you been developing? What\'s now visible that wasn\'t?\n• Revisit your understanding. What feels different from 30 days ago?',
    type: 'monthly',
    conceptId: 'reorganization',
  },
};

function createPlannerEntry({
  title,
  content,
  type,
  conceptId,
}: {
  title: string;
  content: string;
  type: PlannerEntry['type'];
  conceptId?: string;
}): PlannerEntry {
  const now = Date.now();

  return {
    id: createLocalId('planner'),
    type,
    conceptId,
    title,
    content,
    scheduledFor: getDefaultScheduledFor(type),
    createdAt: now,
    updatedAt: now,
    tags: [],
  };
}

export default function PlannerPage() {
  const [entries, setEntries] = useState<PlannerEntry[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('daily');
  const [showNew, setShowNew] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [storageError, setStorageError] = useState<string | null>(null);

  async function loadEntries() {
    try {
      const all = await db.plannerEntries.orderBy('createdAt').reverse().toArray();
      setEntries(all);
      setStorageError(null);
    } catch {
      setStorageError('Your planner could not be loaded on this device right now.');
    }
  }

  async function addEntry(title: string, content: string, type: PlannerEntry['type'], conceptId?: string) {
    const entry = createPlannerEntry({ title, content, type, conceptId });
    try {
      await db.plannerEntries.add(entry);
      await loadEntries();
      setShowNew(false);
      setShowTemplates(false);
      setNewTitle('');
      setNewContent('');
      setStorageError(null);
    } catch {
      setStorageError('That planner entry could not be saved right now.');
    }
  }

  async function toggleComplete(entry: PlannerEntry) {
    const completedAt = entry.completedAt ? undefined : Date.now();
    try {
      await db.plannerEntries.update(entry.id, { completedAt, updatedAt: Date.now() });
      await loadEntries();
      setStorageError(null);
    } catch {
      setStorageError('That planner entry could not be updated right now.');
    }
  }

  async function deleteEntry(id: string) {
    try {
      await db.plannerEntries.delete(id);
      await loadEntries();
      setStorageError(null);
    } catch {
      setStorageError('That planner entry could not be deleted right now.');
    }
  }

  useEffect(() => {
    void loadEntries();
  }, []);

  const filteredEntries = entries.filter(e => {
    if (activeTab === 'custom') return e.type === 'custom' || e.type === 'hourly' || e.type === 'cyclical';
    return e.type === activeTab;
  }).sort((a, b) => getPlannerSortValue(a) - getPlannerSortValue(b));

  const activeEntries = filteredEntries.filter(entry => !entry.completedAt);
  const completedEntries = filteredEntries.filter(entry => entry.completedAt).sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
  const todayEntries = entries
    .filter(entry => isEntryDueToday(entry))
    .sort((a, b) => getPlannerSortValue(a) - getPlannerSortValue(b));
  const todayFocus = todayEntries[0] ?? null;

  const tabs: { key: TabType; label: string }[] = [
    { key: 'daily', label: 'Daily' },
    { key: 'weekly', label: 'Weekly' },
    { key: 'monthly', label: 'Monthly' },
    { key: 'custom', label: 'Custom' },
  ];

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-3xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Life Planner</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">
          Turn understanding into practice. The goal here is not to store ideas, but to decide what you will try, notice, or revisit next.
        </p>

        {storageError && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-100">
            {storageError}
          </div>
        )}

        {todayFocus && (
          <div className="mb-6 p-5 rounded-2xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-light)]">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <Sparkles size={16} />
              <span className="text-sm font-semibold">Today’s focus</span>
            </div>
            <h2 className="text-lg font-semibold mb-1">{todayFocus.title}</h2>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">{todayFocus.content}</p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Keep one practice alive today instead of collecting more ideas than you can use.
            </p>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-[var(--color-surface-raised)] rounded-lg mb-6 w-fit">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm transition-all
                ${activeTab === tab.key ? 'bg-[var(--color-surface)] shadow-sm font-medium' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors"
          >
            Use Template
          </button>
          <button
            onClick={() => setShowNew(!showNew)}
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={16} /> New Entry
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-6 text-xs text-[var(--color-text-secondary)]">
          <span>{activeEntries.length} active</span>
          <span>{completedEntries.length} completed</span>
          <span>{todayEntries.length} due today</span>
        </div>

        {/* Template picker */}
        {showTemplates && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-6">
            <div className="grid gap-2">
              {Object.entries(TEMPLATES).filter(([, t]) => t.type === activeTab || activeTab === 'custom').map(([key, template]) => {
                const concept = CONCEPTS.find(c => c.id === template.conceptId);
                return (
                  <button
                    key={key}
                    onClick={() => addEntry(template.title, template.content, template.type, template.conceptId)}
                    className="text-left p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarDays size={14} className="text-[var(--color-accent)]" />
                      <span className="font-medium text-sm">{template.title}</span>
                    </div>
                    {concept && (
                      <span className="text-xs text-[var(--color-accent)]">Based on: {concept.title}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* New entry form */}
        {showNew && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-6 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <input
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="Title"
              className="w-full p-2 mb-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <textarea
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              placeholder="What will you practice or observe?"
              className="w-full p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <button
              onClick={() => newTitle.trim() && addEntry(newTitle, newContent, activeTab === 'custom' ? 'custom' : activeTab)}
              disabled={!newTitle.trim()}
              className="mt-2 px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-40"
            >
              Add Entry
            </button>
          </motion.div>
        )}

        {/* Entries */}
        <div className="space-y-6">
          {filteredEntries.length === 0 && (
            <p className="text-center py-12 text-[var(--color-text-tertiary)] text-sm">
              No entries yet. Use a template, add a concept prompt, or carry a lesson forward from a mind game to start practicing.
            </p>
          )}
          {activeEntries.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Active practice</h2>
              <div className="space-y-2">
                {activeEntries.map(entry => (
                  <PlannerEntryCard
                    key={entry.id}
                    entry={entry}
                    onToggleComplete={toggleComplete}
                    onDelete={deleteEntry}
                  />
                ))}
              </div>
            </div>
          )}

          {completedEntries.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Completed</h2>
              <div className="space-y-2">
                {completedEntries.map(entry => (
                  <PlannerEntryCard
                    key={entry.id}
                    entry={entry}
                    onToggleComplete={toggleComplete}
                    onDelete={deleteEntry}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </main>
  );
}

function PlannerEntryCard({
  entry,
  onToggleComplete,
  onDelete,
}: {
  entry: PlannerEntry;
  onToggleComplete: (entry: PlannerEntry) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const concept = entry.conceptId ? CONCEPTS.find(c => c.id === entry.conceptId) : null;
  const dueToday = isEntryDueToday(entry);
  const scheduleLabel = entry.scheduledFor
    ? new Date(entry.scheduledFor).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null;

  return (
    <div className={`p-4 rounded-xl border transition-all ${entry.completedAt ? 'border-[var(--color-border)] opacity-60' : 'border-[var(--color-border)] bg-[var(--color-surface)]'}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleComplete(entry)}
          className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors
            ${entry.completedAt ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white' : 'border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
          aria-label={entry.completedAt ? 'Mark incomplete' : 'Mark complete'}
        >
          {entry.completedAt && <Check size={12} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className={`font-medium text-sm ${entry.completedAt ? 'line-through' : ''}`}>{entry.title}</h3>
            {dueToday && !entry.completedAt && (
              <span className="rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-accent)]">
                Today
              </span>
            )}
            {scheduleLabel && (
              <span className="text-[10px] text-[var(--color-text-tertiary)]">{scheduleLabel}</span>
            )}
          </div>
          <p className="text-xs text-[var(--color-text-secondary)] mt-1 whitespace-pre-line line-clamp-3">{entry.content}</p>
          {concept && (
            <span className="text-xs text-[var(--color-accent)] mt-1 block">Based on: {concept.title}</span>
          )}
        </div>
        <button
          onClick={() => onDelete(entry.id)}
          className="text-[var(--color-text-tertiary)] hover:text-red-500 transition-colors shrink-0"
          aria-label="Delete entry"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
