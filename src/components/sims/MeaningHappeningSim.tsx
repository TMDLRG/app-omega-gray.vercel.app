'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Check, Lightbulb } from 'lucide-react';

interface Label {
  id: string;
  text: string;
  correctColumn: 'meaning' | 'happening';
  explanation: string;
}

const SCENARIOS = [
  {
    title: 'Someone walks past without eye contact',
    labels: [
      { id: '1', text: 'Rudeness', correctColumn: 'meaning' as const, explanation: '"Rudeness" is your interpretation — a meaning your mind built from the signals.' },
      { id: '2', text: 'Shyness', correctColumn: 'meaning' as const, explanation: '"Shyness" is another interpretation — equally constructed, equally valid.' },
      { id: '3', text: 'They\'re in a hurry', correctColumn: 'meaning' as const, explanation: 'This feels like an explanation of what happened, but it\'s your inference — meaning.' },
      { id: '4', text: 'A body moved through space', correctColumn: 'happening' as const, explanation: 'Physical movement is happening — processes in the Blue Space.' },
      { id: '5', text: 'Your feeling of being ignored', correctColumn: 'meaning' as const, explanation: 'Your feeling is entirely inside your Red Space — constructed meaning.' },
      { id: '6', text: 'Light signals reaching your eyes', correctColumn: 'happening' as const, explanation: 'Photons traveling is causation — Blue Space events you never directly experience.' },
      { id: '7', text: 'They don\'t like you', correctColumn: 'meaning' as const, explanation: 'A story about their internal state — your construction, not their reality.' },
      { id: '8', text: 'Neural signals traveling through nervous systems', correctColumn: 'happening' as const, explanation: 'Causal processes in both bodies — pure happening.' },
    ],
  },
  {
    title: 'A friend cancels dinner plans by text',
    labels: [
      { id: 'a1', text: 'They don\'t value your time', correctColumn: 'meaning' as const, explanation: 'An interpretation about their intentions — meaning you built.' },
      { id: 'a2', text: 'A text message was transmitted', correctColumn: 'happening' as const, explanation: 'Digital signals traveling through networks — Blue Space happening.' },
      { id: 'a3', text: 'Disappointment', correctColumn: 'meaning' as const, explanation: 'Your emotional response — constructed entirely in your Red Space.' },
      { id: 'a4', text: 'Plans changed', correctColumn: 'happening' as const, explanation: 'The state of shared coordination shifted — a causal event.' },
      { id: 'a5', text: 'They must be going through something', correctColumn: 'meaning' as const, explanation: 'An empathetic interpretation — still your construction of their world.' },
      { id: 'a6', text: 'Relief (secretly)', correctColumn: 'meaning' as const, explanation: 'Even hidden feelings are meaning — constructed inside you.' },
    ],
  },
];

export default function MeaningHappeningSim() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [placements, setPlacements] = useState<Record<string, 'meaning' | 'happening'>>({});
  const [revealed, setRevealed] = useState(false);

  const scenario = SCENARIOS[scenarioIndex];
  const unplaced = scenario.labels.filter(l => !placements[l.id]);
  const meaningItems = scenario.labels.filter(l => placements[l.id] === 'meaning');
  const happeningItems = scenario.labels.filter(l => placements[l.id] === 'happening');

  const allPlaced = unplaced.length === 0;
  const correctCount = scenario.labels.filter(l => placements[l.id] === l.correctColumn).length;

  function place(labelId: string, column: 'meaning' | 'happening') {
    setPlacements(prev => ({ ...prev, [labelId]: column }));
  }

  function reset() {
    setPlacements({});
    setRevealed(false);
  }

  function nextScenario() {
    setScenarioIndex(prev => (prev + 1) % SCENARIOS.length);
    setPlacements({});
    setRevealed(false);
  }

  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Scenario: {scenario.title}</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Sort each label into <span className="text-[var(--color-red-space)] font-medium">Meaning</span> (Red Space) or <span className="text-[var(--color-blue-space)] font-medium">Happening</span> (Blue Space).
        </p>
      </div>

      {/* Unplaced labels */}
      {unplaced.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center mb-6 min-h-[40px]">
          <AnimatePresence>
            {unplaced.map(label => (
              <motion.div key={label.id} layout exit={{ opacity: 0, scale: 0.8 }} className="flex gap-1">
                <button
                  onClick={() => place(label.id, 'meaning')}
                  className="px-3 py-1.5 text-sm rounded-l-lg border border-[var(--color-red-space)]/30 hover:bg-[var(--color-red-space)]/10 transition-colors"
                  title="Place in Meaning"
                >
                  🔴
                </button>
                <span className="px-3 py-1.5 text-sm border-y border-[var(--color-border)] bg-[var(--color-surface-raised)]">
                  {label.text}
                </span>
                <button
                  onClick={() => place(label.id, 'happening')}
                  className="px-3 py-1.5 text-sm rounded-r-lg border border-[var(--color-blue-space)]/30 hover:bg-[var(--color-blue-space)]/10 transition-colors"
                  title="Place in Happening"
                >
                  🔵
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Columns */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-lg border-2 border-[var(--color-red-space)]/30 p-3 min-h-[120px]">
          <h4 className="text-sm font-semibold text-[var(--color-red-space)] mb-2">🔴 Meaning (Red Space)</h4>
          <div className="space-y-1.5">
            {meaningItems.map(l => {
              const correct = l.correctColumn === 'meaning';
              return (
                <div key={l.id} className={`text-sm px-2 py-1 rounded flex items-center gap-1 ${revealed ? (correct ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30') : 'bg-[var(--color-surface-raised)]'}`}>
                  {revealed && (correct ? <Check size={12} className="text-green-600 shrink-0" /> : <span className="text-red-500 text-xs shrink-0">✗</span>)}
                  {l.text}
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-lg border-2 border-[var(--color-blue-space)]/30 p-3 min-h-[120px]">
          <h4 className="text-sm font-semibold text-[var(--color-blue-space)] mb-2">🔵 Happening (Blue Space)</h4>
          <div className="space-y-1.5">
            {happeningItems.map(l => {
              const correct = l.correctColumn === 'happening';
              return (
                <div key={l.id} className={`text-sm px-2 py-1 rounded flex items-center gap-1 ${revealed ? (correct ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30') : 'bg-[var(--color-surface-raised)]'}`}>
                  {revealed && (correct ? <Check size={12} className="text-green-600 shrink-0" /> : <span className="text-red-500 text-xs shrink-0">✗</span>)}
                  {l.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 justify-center">
        {allPlaced && !revealed && (
          <button onClick={() => setRevealed(true)} className="px-5 py-2 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90">
            Check My Answers
          </button>
        )}
        <button onClick={reset} className="flex items-center gap-1 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)]">
          <RotateCcw size={14} /> Reset
        </button>
        <button onClick={nextScenario} className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)]">
          Try Another Scenario
        </button>
      </div>

      {/* Insight */}
      {revealed && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={16} className="text-[var(--color-accent)]" />
            <span className="text-sm font-semibold text-[var(--color-accent)]">{correctCount} of {scenario.labels.length} correct</span>
          </div>
          <p className="text-sm leading-relaxed">
            Notice how sparse the "Happening" column is. Most of what feels like "what happened" is actually meaning your mind constructed. The Blue Space events are surprisingly bare — signals, movements, processes. Everything else lives in your Red Space.
          </p>
          {scenario.labels.filter(l => placements[l.id] !== l.correctColumn).map(l => (
            <p key={l.id} className="text-xs text-[var(--color-text-secondary)] mt-2">
              <strong>{l.text}</strong>: {l.explanation}
            </p>
          ))}
        </motion.div>
      )}
    </div>
  );
}
