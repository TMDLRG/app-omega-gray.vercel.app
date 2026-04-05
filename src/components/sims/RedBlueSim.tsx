'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

interface ObserverState {
  trustLevel: number;
  pastExperience: number;
  currentMood: number;
  attachment: number;
}

const EVENTS = [
  { id: 'cancel', title: 'Someone cancels plans last minute', blueSpace: 'A message was sent changing the coordination state between two people.' },
  { id: 'silence', title: 'A friend goes quiet for a week', blueSpace: 'Communication signals between two nodes in a social network stopped propagating for a period.' },
  { id: 'look', title: 'A stranger looks at you and looks away quickly', blueSpace: 'Photons reflected from your body reached another person\'s visual system. Their head orientation changed.' },
];

function getInterpretation(state: ObserverState): { thought: string; emotion: string; action: string } {
  const { trustLevel, pastExperience, currentMood, attachment } = state;
  const score = trustLevel + pastExperience + currentMood - attachment * 0.5;

  if (score > 7) return { thought: 'Something must have come up. They\'ll explain when they can.', emotion: 'Mild curiosity, calm', action: 'Send a warm check-in later' };
  if (score > 4) return { thought: 'I hope everything is okay. This is a bit unusual.', emotion: 'Slight concern', action: 'Wait a day, then reach out' };
  if (score > 1) return { thought: 'This doesn\'t feel right. Are they pulling away?', emotion: 'Anxiety, uncertainty', action: 'Replay recent interactions looking for clues' };
  return { thought: 'They don\'t care. I\'m not a priority.', emotion: 'Hurt, anger, rejection', action: 'Withdraw or confront' };
}

function SliderRow({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[var(--color-text-secondary)] w-28 shrink-0">{label}</span>
      <input type="range" min={0} max={10} value={value} onChange={e => onChange(Number(e.target.value))} className="flex-1 accent-[var(--color-accent)]" />
      <span className="text-xs w-6 text-right">{value}</span>
    </div>
  );
}

export default function RedBlueSim() {
  const [eventIndex, setEventIndex] = useState(0);
  const [observerA, setObserverA] = useState<ObserverState>({ trustLevel: 8, pastExperience: 7, currentMood: 6, attachment: 3 });
  const [observerB, setObserverB] = useState<ObserverState>({ trustLevel: 3, pastExperience: 2, currentMood: 3, attachment: 8 });

  const event = EVENTS[eventIndex];
  const interpA = getInterpretation(observerA);
  const interpB = getInterpretation(observerB);

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-[var(--color-text-secondary)] mb-3">Choose an event, then adjust each observer's internal state to see how the same event produces different worlds.</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {EVENTS.map((ev, i) => (
            <button
              key={ev.id}
              onClick={() => setEventIndex(i)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${i === eventIndex ? 'bg-[var(--color-accent)] text-white' : 'border border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
            >
              {ev.title}
            </button>
          ))}
        </div>
      </div>

      {/* Blue space event */}
      <div className="p-3 rounded-lg bg-[var(--color-blue-space)]/10 border border-[var(--color-blue-space)]/20 text-center mb-6">
        <span className="text-xs font-semibold text-[var(--color-blue-space)] uppercase tracking-wider">Blue Space (Happening)</span>
        <p className="text-sm mt-1">{event.blueSpace}</p>
      </div>

      {/* Two observers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { label: 'Observer A', state: observerA, setState: setObserverA, interp: interpA, color: 'var(--color-red-space)' },
          { label: 'Observer B', state: observerB, setState: setObserverB, interp: interpB, color: 'var(--color-red-space)' },
        ].map(({ label, state, setState, interp, color }) => (
          <div key={label} className="rounded-lg border-2 p-4" style={{ borderColor: `${color}30` }}>
            <h4 className="text-sm font-semibold mb-3" style={{ color }}>🔴 {label}'s Red Space</h4>
            <div className="space-y-2 mb-4">
              <SliderRow label="Trust level" value={state.trustLevel} onChange={v => setState(prev => ({ ...prev, trustLevel: v }))} />
              <SliderRow label="Past experience" value={state.pastExperience} onChange={v => setState(prev => ({ ...prev, pastExperience: v }))} />
              <SliderRow label="Current mood" value={state.currentMood} onChange={v => setState(prev => ({ ...prev, currentMood: v }))} />
              <SliderRow label="Attachment" value={state.attachment} onChange={v => setState(prev => ({ ...prev, attachment: v }))} />
            </div>
            <motion.div key={JSON.stringify(interp)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2 border-t border-[var(--color-border)] pt-3">
              <div><span className="text-xs font-semibold text-[var(--color-text-tertiary)]">Thought:</span><p className="text-sm">{interp.thought}</p></div>
              <div><span className="text-xs font-semibold text-[var(--color-text-tertiary)]">Emotion:</span><p className="text-sm">{interp.emotion}</p></div>
              <div><span className="text-xs font-semibold text-[var(--color-text-tertiary)]">Action:</span><p className="text-sm">{interp.action}</p></div>
            </motion.div>
          </div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={16} className="text-[var(--color-accent)]" />
          <span className="text-sm font-semibold text-[var(--color-accent)]">What this shows</span>
        </div>
        <p className="text-sm leading-relaxed">
          The event doesn't change. The meaning changes entirely based on each observer's internal construction. Neither interpretation is "wrong" — each emerges coherently from a different Red Space. Communication happens through signals in the Blue Space. <strong>Meaning never travels between Red Spaces.</strong>
        </p>
      </motion.div>
    </div>
  );
}
