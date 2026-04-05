'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Plus, Trash2 } from 'lucide-react';

interface CostItem {
  id: string;
  label: string;
  value: number;
}

export default function ThresholdExplorerSim() {
  const [maintenanceCosts, setMaintenanceCosts] = useState<CostItem[]>([
    { id: 'm1', label: 'Emotional strain of keeping up appearances', value: 6 },
    { id: 'm2', label: 'Energy spent avoiding difficult conversations', value: 7 },
    { id: 'm3', label: 'Recurring frustration / same argument', value: 5 },
  ]);
  const [reorgCosts, setReorgCosts] = useState<CostItem[]>([
    { id: 'r1', label: 'Fear of the unknown', value: 8 },
    { id: 'r2', label: 'Potential relationship disruption', value: 7 },
    { id: 'r3', label: 'Identity-level discomfort', value: 6 },
  ]);

  const maintenanceTotal = maintenanceCosts.reduce((sum, c) => sum + c.value, 0);
  const reorgTotal = reorgCosts.reduce((sum, c) => sum + c.value, 0);
  const thresholdCrossed = maintenanceTotal > reorgTotal;

  function addCost(side: 'maintenance' | 'reorg') {
    const newItem: CostItem = { id: `${side}-${Date.now()}`, label: '', value: 5 };
    if (side === 'maintenance') setMaintenanceCosts(prev => [...prev, newItem]);
    else setReorgCosts(prev => [...prev, newItem]);
  }

  function updateCost(side: 'maintenance' | 'reorg', id: string, updates: Partial<CostItem>) {
    const setter = side === 'maintenance' ? setMaintenanceCosts : setReorgCosts;
    setter(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }

  function removeCost(side: 'maintenance' | 'reorg', id: string) {
    const setter = side === 'maintenance' ? setMaintenanceCosts : setReorgCosts;
    setter(prev => prev.filter(c => c.id !== id));
  }

  return (
    <div>
      <p className="text-sm text-[var(--color-text-secondary)] text-center mb-6">
        Change isn't about willpower — it's about accumulated cost. When maintaining costs more than reorganizing, transformation becomes inevitable.
      </p>

      {/* Visual threshold */}
      <div className="mb-8">
        <div className="flex items-end gap-4 justify-center h-40">
          <div className="flex flex-col items-center">
            <div
              className="w-20 rounded-t-lg transition-all duration-500"
              style={{ height: `${Math.min(maintenanceTotal * 3, 140)}px`, backgroundColor: thresholdCrossed ? 'var(--color-red-space)' : 'var(--color-text-tertiary)' }}
            />
            <span className="text-xs font-semibold mt-1">Stay: {maintenanceTotal}</span>
          </div>
          <div className="flex flex-col items-center">
            <div
              className="w-20 rounded-t-lg transition-all duration-500"
              style={{ height: `${Math.min(reorgTotal * 3, 140)}px`, backgroundColor: !thresholdCrossed ? 'var(--color-blue-space)' : 'var(--color-text-tertiary)' }}
            />
            <span className="text-xs font-semibold mt-1">Change: {reorgTotal}</span>
          </div>
        </div>
        <div className="text-center mt-2">
          <span className={`text-sm font-semibold ${thresholdCrossed ? 'text-[var(--color-red-space)]' : 'text-[var(--color-text-secondary)]'}`}>
            {thresholdCrossed ? '⚡ Threshold crossed — reorganization is "cheaper" than staying' : 'Below threshold — maintenance cost hasn\'t exceeded reorganization cost yet'}
          </span>
        </div>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Maintenance costs */}
        <div className="p-4 rounded-lg border-2 border-[var(--color-red-space)]/30">
          <h4 className="text-sm font-semibold mb-3">Cost of Staying (Maintenance)</h4>
          <div className="space-y-2">
            {maintenanceCosts.map(cost => (
              <div key={cost.id} className="flex items-center gap-2">
                <input
                  value={cost.label}
                  onChange={e => updateCost('maintenance', cost.id, { label: e.target.value })}
                  placeholder="What does staying cost?"
                  className="flex-1 text-sm p-1.5 rounded border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
                />
                <input
                  type="range" min={1} max={10} value={cost.value}
                  onChange={e => updateCost('maintenance', cost.id, { value: Number(e.target.value) })}
                  className="w-16 accent-[var(--color-red-space)]"
                />
                <span className="text-xs w-4">{cost.value}</span>
                <button onClick={() => removeCost('maintenance', cost.id)} className="text-[var(--color-text-tertiary)] hover:text-red-500"><Trash2 size={12} /></button>
              </div>
            ))}
          </div>
          <button onClick={() => addCost('maintenance')} className="flex items-center gap-1 mt-2 text-xs text-[var(--color-accent)] hover:underline">
            <Plus size={12} /> Add cost
          </button>
        </div>

        {/* Reorganization costs */}
        <div className="p-4 rounded-lg border-2 border-[var(--color-blue-space)]/30">
          <h4 className="text-sm font-semibold mb-3">Cost of Changing (Reorganization)</h4>
          <div className="space-y-2">
            {reorgCosts.map(cost => (
              <div key={cost.id} className="flex items-center gap-2">
                <input
                  value={cost.label}
                  onChange={e => updateCost('reorg', cost.id, { label: e.target.value })}
                  placeholder="What does changing cost?"
                  className="flex-1 text-sm p-1.5 rounded border border-[var(--color-border)] bg-[var(--color-bg)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
                />
                <input
                  type="range" min={1} max={10} value={cost.value}
                  onChange={e => updateCost('reorg', cost.id, { value: Number(e.target.value) })}
                  className="w-16 accent-[var(--color-blue-space)]"
                />
                <span className="text-xs w-4">{cost.value}</span>
                <button onClick={() => removeCost('reorg', cost.id)} className="text-[var(--color-text-tertiary)] hover:text-red-500"><Trash2 size={12} /></button>
              </div>
            ))}
          </div>
          <button onClick={() => addCost('reorg')} className="flex items-center gap-1 mt-2 text-xs text-[var(--color-accent)] hover:underline">
            <Plus size={12} /> Add cost
          </button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent)]/20">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={16} className="text-[var(--color-accent)]" />
          <span className="text-sm font-semibold text-[var(--color-accent)]">Understanding thresholds</span>
        </div>
        <p className="text-sm leading-relaxed">
          "Every reorganization happened when contradictions accumulated past some threshold, when maintaining the current response cost more than letting it reorganize." Change follows economic logic, not moral logic. Understanding this removes guilt from change and impatience from waiting. Try mapping your own situation.
        </p>
      </motion.div>
    </div>
  );
}
