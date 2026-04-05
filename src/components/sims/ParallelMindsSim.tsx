'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowRight } from 'lucide-react';

interface Scenario {
  title: string;
  blueSpace: string;
  personA: { name: string; observation: string; interpretation: string; emotion: string; action: string };
  personB: { name: string; observation: string; interpretation: string; emotion: string; action: string };
  reframingQuestion: string;
}

const SCENARIOS: Scenario[] = [
  {
    title: 'The Cancelled Dinner',
    blueSpace: 'A text message was sent: "Can\'t make it tonight. Sorry."',
    personA: {
      name: 'Alex',
      observation: 'Got a short text cancelling dinner, two hours before',
      interpretation: 'They always do this. They don\'t value my time.',
      emotion: 'Disrespected, hurt, pulling away',
      action: 'Cold response. Creates emotional distance.',
    },
    personB: {
      name: 'Jordan',
      observation: 'Sent a text cancelling dinner because overwhelmed',
      interpretation: 'I feel terrible but I can barely hold it together right now.',
      emotion: 'Guilty, ashamed, anxious, overwhelmed',
      action: 'Isolates further. Feels worse about the relationship.',
    },
    reframingQuestion: 'What world is Jordan operating from? What would make their behavior make sense?',
  },
  {
    title: 'The Quiet Meeting',
    blueSpace: 'In a team meeting, one person did not speak for the entire hour.',
    personA: {
      name: 'Team Lead',
      observation: 'Sam didn\'t contribute once during the meeting',
      interpretation: 'They\'re disengaged. They don\'t care about the project.',
      emotion: 'Frustrated, questioning Sam\'s commitment',
      action: 'Plans a "performance conversation"',
    },
    personB: {
      name: 'Sam',
      observation: 'Sat in meeting, thoughts racing, couldn\'t find the right moment',
      interpretation: 'Everyone seems so sure. My ideas might sound stupid.',
      emotion: 'Anxious, self-conscious, wanting to contribute',
      action: 'Writes detailed notes. Plans to email suggestions later.',
    },
    reframingQuestion: 'What world is Sam operating from? What would you discover if you asked?',
  },
];

export default function ParallelMindsSim() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [revealedParts, setRevealedParts] = useState<number>(0);

  const scenario = SCENARIOS[scenarioIndex];

  function revealNext() {
    setRevealedParts(prev => Math.min(prev + 1, 4));
  }

  function nextScenario() {
    setScenarioIndex(prev => (prev + 1) % SCENARIOS.length);
    setRevealedParts(0);
  }

  const parts = ['observation', 'interpretation', 'emotion', 'action'] as const;
  const partLabels = ['Observation', 'Interpretation', 'Emotion', 'Action Impulse'];

  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">{scenario.title}</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Reveal each layer to see how two parallel worlds form from the same event.
        </p>
      </div>

      {/* Blue Space */}
      <div className="p-3 rounded-lg bg-[var(--color-blue-space)]/10 border border-[var(--color-blue-space)]/20 text-center mb-6">
        <span className="text-xs font-semibold text-[var(--color-blue-space)] uppercase tracking-wider">Blue Space Event</span>
        <p className="text-sm mt-1">{scenario.blueSpace}</p>
      </div>

      {/* Parallel columns */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[scenario.personA, scenario.personB].map((person, pIdx) => (
          <div key={person.name} className="rounded-lg border-2 border-[var(--color-red-space)]/30 p-3">
            <h4 className="text-sm font-semibold text-[var(--color-red-space)] mb-3">🔴 {person.name}'s World</h4>
            <div className="space-y-2">
              {parts.map((part, i) => (
                <motion.div
                  key={part}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: revealedParts > i ? 1 : 0.15, y: 0 }}
                  className="text-sm"
                >
                  <span className="text-xs font-semibold text-[var(--color-text-tertiary)] block">{partLabels[i]}</span>
                  <p className={revealedParts > i ? '' : 'blur-sm select-none'}>{person[part]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Reveal button */}
      <div className="text-center mb-4">
        {revealedParts < 4 ? (
          <button onClick={revealNext} className="flex items-center gap-2 mx-auto px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90">
            Reveal {partLabels[revealedParts]} <ArrowRight size={14} />
          </button>
        ) : (
          <button onClick={nextScenario} className="px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)]">
            Try Another Scenario
          </button>
        )}
      </div>

      {/* Insight */}
      {revealedParts >= 4 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={16} className="text-[var(--color-accent)]" />
            <span className="text-sm font-semibold text-[var(--color-accent)]">The reframing question</span>
          </div>
          <p className="text-sm leading-relaxed mb-3">
            Both {scenario.personA.name} and {scenario.personB.name} are coherent within their own world. Neither is wrong about what they feel. The friction comes from each responding to their construction of the other — not to the other's actual experience.
          </p>
          <p className="text-sm font-medium italic">"{scenario.reframingQuestion}"</p>
        </motion.div>
      )}
    </div>
  );
}
