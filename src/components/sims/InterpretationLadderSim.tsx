'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

const EVENTS = [
  {
    id: 'comment',
    title: 'A coworker makes a sharp comment in a meeting',
    base: { expectation: 'People communicate neutrally', interpretation: 'Tone registered as aggressive' },
    general: { expectation: 'People should be professional', interpretation: 'This is unprofessional behavior' },
    self: { expectation: 'I\'m respected here', interpretation: 'They\'re targeting me personally' },
  },
  {
    id: 'message',
    title: 'A close friend reads your message but doesn\'t reply',
    base: { expectation: 'Messages get responses', interpretation: 'No response signal received' },
    general: { expectation: 'Friends reply within a reasonable time', interpretation: 'Something is off in our friendship' },
    self: { expectation: 'I matter to this person', interpretation: 'I\'m not important enough to respond to' },
  },
];

const LAYERS = [
  { key: 'base', label: 'Base Layer', color: 'var(--color-blue-space)', description: 'Perception & movement. Raw signals and physical responses.', paradoxLabel: '① Base ↔ General' },
  { key: 'general', label: 'General Reality', color: 'var(--color-yellow-boundary)', description: 'Learned patterns, rules, and expectations about how the world works.', paradoxLabel: '② General ↔ Self' },
  { key: 'self', label: 'Self-Reality', color: 'var(--color-red-space)', description: 'Identity, core beliefs, what you take to be true about yourself.', paradoxLabel: '③ Base ↔ Self' },
] as const;

export default function InterpretationLadderSim() {
  const [eventIndex, setEventIndex] = useState(0);
  const [revealedLayers, setRevealedLayers] = useState(0);

  const event = EVENTS[eventIndex];

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-[var(--color-text-secondary)] mb-3">
          Drop an event into the mind's layers and watch different interpretations form at each level.
        </p>
        <div className="flex gap-2 justify-center">
          {EVENTS.map((ev, i) => (
            <button
              key={ev.id}
              onClick={() => { setEventIndex(i); setRevealedLayers(0); }}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${i === eventIndex ? 'bg-[var(--color-accent)] text-white' : 'border border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
            >
              {ev.title.slice(0, 30)}...
            </button>
          ))}
        </div>
      </div>

      {/* Event */}
      <div className="text-center mb-6 p-3 rounded-lg bg-[var(--color-surface-raised)]">
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase">Event</span>
        <p className="text-sm mt-1 font-medium">{event.title}</p>
      </div>

      {/* Ladder */}
      <div className="space-y-3 mb-6">
        {LAYERS.map((layer, i) => {
          const data = event[layer.key as keyof typeof event] as { expectation: string; interpretation: string };
          const isRevealed = revealedLayers > i;
          return (
            <motion.div
              key={layer.key}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: isRevealed ? 1 : 0.2 }}
              className="p-4 rounded-lg border-2 transition-all"
              style={{ borderColor: isRevealed ? layer.color : 'var(--color-border)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: layer.color }} />
                <h4 className="text-sm font-semibold">{layer.label}</h4>
                <span className="text-xs text-[var(--color-text-tertiary)]">— {layer.description}</span>
              </div>
              {isRevealed ? (
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div>
                    <span className="text-xs font-semibold text-[var(--color-text-tertiary)]">Expectation</span>
                    <p className="text-sm">{data.expectation}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[var(--color-text-tertiary)]">Interpretation</span>
                    <p className="text-sm">{data.interpretation}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm blur-sm select-none">Hidden — reveal to see</p>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="text-center mb-4">
        {revealedLayers < 3 ? (
          <button
            onClick={() => setRevealedLayers(prev => prev + 1)}
            className="px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90"
          >
            Reveal {LAYERS[revealedLayers].label}
          </button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20 text-left">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb size={16} className="text-[var(--color-accent)]" />
              <span className="text-sm font-semibold text-[var(--color-accent)]">Three types of paradox</span>
            </div>
            <p className="text-sm leading-relaxed mb-2">
              Notice how each layer has different expectations and produces different interpretations from the same event. When layers conflict:
            </p>
            <ul className="text-sm space-y-1 ml-4">
              <li><strong>① Base ↔ General:</strong> Your perception clashes with your learned rules — you confuse the map for the territory.</li>
              <li><strong>② General ↔ Self:</strong> You know the right thing to do but identity resists — the cost feels too high.</li>
              <li><strong>③ Base ↔ Self:</strong> The world has changed but your identity holds the old interpretation — the deepest paradox.</li>
            </ul>
            <p className="text-sm mt-2 text-[var(--color-text-secondary)]">
              The deeper the layer involved, the higher the reorganization cost — and the more transformative the change when it comes.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
