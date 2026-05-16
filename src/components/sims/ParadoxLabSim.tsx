'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ArrowRight } from 'lucide-react';

interface Paradox {
  id: string;
  title: string;
  description: string;
  meaningPart: string;
  happeningPart: string;
  resolution: string;
  boundaryError: string;
  realityCatch?: string;
}

const PARADOXES: Paradox[] = [
  {
    id: 'chicken',
    title: 'Chicken and Egg',
    description: 'If every chicken comes from an egg and every egg from a chicken, which came first?',
    meaningPart: 'Our mental picture of linear reproduction: chicken → egg → chicken → egg, in a line.',
    happeningPart: 'Biological feedback loops where organisms and their reproductive processes generate each other continuously.',
    resolution: 'The paradox comes from treating our mental picture (a line) as if it were the causal process (a loop). The process doesn\'t have a "first" — that\'s a property of our model, not of the biology.',
    boundaryError: 'We took our interpretation of causation and mistook it for causation itself.',
    realityCatch: 'Keep it real: in Blue Space biology, the egg came first. Eggs existed long before chickens, and the first true chicken would have emerged from an egg laid by a near-chicken ancestor. If someone still refuses that because their bias is attached to the paradox as "unsolvable," that is part of the lesson: their Red Space is holding onto the puzzle-frame even while Blue Space keeps moving on its own terms.',
  },
  {
    id: 'theseus',
    title: 'Ship of Theseus',
    description: 'If every plank of a ship is replaced over time, is it still the same ship? If someone reassembles the old planks, which ship is "real"?',
    meaningPart: 'Our concept of "identity" — the feeling that something is "the same" thing.',
    happeningPart: 'Physical materials in various arrangements. Molecular processes. No "identity" residing in the wood.',
    resolution: 'Identity is meaning we create, not something residing in the wood. One interpretation focuses on functional continuity; another on material continuity. Both are valid ways of building meaning. The paradox dissolves when we stop treating our interpretation as a fact about the ship.',
    boundaryError: 'We treated "sameness" as a property of the physical material rather than a category our minds constructed.',
  },
  {
    id: 'zeno',
    title: 'Zeno\'s Paradox',
    description: 'To cross a room, you must first cross half the distance, then half the remaining distance, infinitely. How can you ever finish?',
    meaningPart: 'Our mathematical model of space as infinitely divisible, with each division as a separate "step."',
    happeningPart: 'Continuous motion through space. No discrete "steps" — just ongoing causal process.',
    resolution: 'The paradox exists in our model of space, not in space itself. We treated our mathematical description as if it were the physical process. Motion doesn\'t actually involve completing infinite discrete steps.',
    boundaryError: 'We treated our mathematical model of space as if it were space itself.',
  },
];

export default function ParadoxLabSim() {
  const [paradoxIndex, setParadoxIndex] = useState(0);
  const [phase, setPhase] = useState<'puzzle' | 'separate' | 'resolved'>('puzzle');

  const paradox = PARADOXES[paradoxIndex];

  function nextParadox() {
    setParadoxIndex(prev => (prev + 1) % PARADOXES.length);
    setPhase('puzzle');
  }

  return (
    <div>
      <div className="text-center mb-4">
        <div className="flex gap-2 justify-center mb-4">
          {PARADOXES.map((p, i) => (
            <button
              key={p.id}
              onClick={() => { setParadoxIndex(i); setPhase('puzzle'); }}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${i === paradoxIndex ? 'bg-[var(--color-accent)] text-white' : 'border border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${paradox.id}-${phase}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {phase === 'puzzle' && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">{paradox.title}</h3>
              <p className="text-base leading-relaxed mb-6 max-w-lg mx-auto">{paradox.description}</p>
              <p className="text-sm text-[var(--color-text-secondary)] mb-6">
                This paradox has resisted resolution for centuries. Let's try something different.
              </p>
              <button
                onClick={() => setPhase('separate')}
                className="px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90"
              >
                Separate Meaning from Happening
              </button>
            </div>
          )}

          {phase === 'separate' && (
            <div>
              <h3 className="text-lg font-semibold text-center mb-6">Separating the domains</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg border-2 border-[var(--color-red-space)]/30">
                  <h4 className="text-sm font-semibold text-[var(--color-red-space)] mb-2">🔴 The Meaning Part</h4>
                  <p className="text-sm">{paradox.meaningPart}</p>
                </div>
                <div className="p-4 rounded-lg border-2 border-[var(--color-blue-space)]/30">
                  <h4 className="text-sm font-semibold text-[var(--color-blue-space)] mb-2">🔵 The Happening Part</h4>
                  <p className="text-sm">{paradox.happeningPart}</p>
                </div>
              </div>
              <div className="text-center mb-4">
                <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                  The paradox appeared because these two were mixed together. Watch what happens when we keep them separate.
                </p>
                <button
                  onClick={() => setPhase('resolved')}
                  className="flex items-center gap-2 mx-auto px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90"
                >
                  See the Resolution <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {phase === 'resolved' && (
            <div>
              <h3 className="text-lg font-semibold text-center mb-4">The paradox dissolves</h3>
              <div className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20 mb-4">
                <p className="text-sm leading-relaxed mb-3">{paradox.resolution}</p>
                {paradox.realityCatch && (
                  <div className="mt-3 pt-3 border-t border-[var(--color-accent)]/20">
                    <span className="text-xs font-semibold text-[var(--color-accent)]">Keep it real:</span>
                    <p className="text-sm mt-1 leading-relaxed">{paradox.realityCatch}</p>
                  </div>
                )}
                <div className="mt-3 pt-3 border-t border-[var(--color-accent)]/20">
                  <span className="text-xs font-semibold text-[var(--color-accent)]">The boundary error:</span>
                  <p className="text-sm mt-1">{paradox.boundaryError}</p>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-[var(--color-border)] mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={16} className="text-[var(--color-accent)]" />
                  <span className="text-sm font-semibold">The pattern</span>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  All these paradoxes share the same structure: we build an interpretation of happening, forget we built it, and treat it as a property of the world. When the interpretation conflicts with itself, we experience paradox. Paradoxes mark boundaries — they show where we've taken our map and mistaken it for the territory.
                </p>
              </div>

              <div className="text-center">
                <button onClick={nextParadox} className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)]">
                  Try Another Paradox
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
