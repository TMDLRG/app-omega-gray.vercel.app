'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Trash2, AlertTriangle } from 'lucide-react';
import { useApp } from '@/lib/context';
import { exportAllData, importAllData, clearAllData, type ExperienceMode } from '@/lib/db';

const MODE_OPTIONS: { value: ExperienceMode; label: string; description: string }[] = [
  { value: 'gentle', label: 'Gentle', description: 'Warm, simple, story-based' },
  { value: 'visual', label: 'Visual', description: 'Diagrams first, visual focus' },
  { value: 'guided', label: 'Guided', description: 'Step-by-step progression' },
  { value: 'explorer', label: 'Explorer', description: 'Free browsing, all access' },
  { value: 'practical', label: 'Practical', description: 'Application-focused' },
  { value: 'rigorous', label: 'Rigorous', description: 'Full framework language' },
  { value: 'quick', label: 'Quick', description: '5-minute sessions' },
  { value: 'deep', label: 'Deep', description: 'Extended exploration' },
];

export default function SettingsPage() {
  const { preferences, setMode, setTheme, updatePreferences } = useApp();
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  async function handleExport() {
    const data = await exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abstractionist-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      await importAllData(data);
      setImportStatus('Data imported successfully. Reload to see changes.');
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      setImportStatus('Import failed. The file may be invalid or from a different version.');
    }
  }

  async function handleClear() {
    await clearAllData();
    setShowClearConfirm(false);
    window.location.href = '/';
  }

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-2xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Settings</h1>

        {/* Mode */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Experience Mode</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MODE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setMode(opt.value)}
                className={`p-3 rounded-lg border text-left transition-all text-sm
                  ${preferences.mode === opt.value
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] font-medium'
                    : 'border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
              >
                <div className="font-medium">{opt.label}</div>
                <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">{opt.description}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Theme */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Theme</h2>
          <div className="flex gap-2">
            {(['light', 'dark', 'system'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-4 py-2 rounded-lg border text-sm capitalize transition-all
                  ${preferences.theme === t
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] font-medium'
                    : 'border-[var(--color-border)] hover:border-[var(--color-accent)]'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        {/* Reduced motion */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Accessibility</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.reducedMotion}
              onChange={e => updatePreferences({ reducedMotion: e.target.checked })}
              className="w-4 h-4 rounded accent-[var(--color-accent)]"
            />
            <span className="text-sm">Reduce motion and animations</span>
          </label>
        </section>

        {/* Data management */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Your Data</h2>
          <p className="text-xs text-[var(--color-text-secondary)] mb-4">
            All your data is stored on this device only. Nothing is sent to any server. Export regularly to keep a backup.
          </p>
          <div className="flex flex-wrap gap-2">
            <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors">
              <Download size={16} /> Export Data
            </button>
            <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors cursor-pointer">
              <Upload size={16} /> Import Data
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950 transition-colors"
            >
              <Trash2 size={16} /> Clear All Data
            </button>
          </div>
          {importStatus && <p className="text-sm mt-2 text-[var(--color-accent)]">{importStatus}</p>}
        </section>

        {/* Clear confirmation */}
        {showClearConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-[var(--color-surface)] rounded-xl p-6 max-w-sm w-full shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-red-600 dark:text-red-400">
                <AlertTriangle size={20} />
                <h3 className="font-semibold">Clear all data?</h3>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                This will permanently delete all your progress, journal entries, planner entries, and settings. Export your data first if you want to keep it.
              </p>
              <div className="flex gap-2 justify-end">
                <button onClick={() => setShowClearConfirm(false)} className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)]">Cancel</button>
                <button onClick={handleExport} className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)]">Export First</button>
                <button onClick={handleClear} className="px-4 py-2 rounded-lg text-sm bg-red-600 text-white">Delete Everything</button>
              </div>
            </div>
          </div>
        )}

        {/* About */}
        <section className="border-t border-[var(--color-border)] pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">About</h2>
          <div className="text-sm text-[var(--color-text-secondary)] space-y-3">
            <p>
              <strong>The Abstractionist Understanding Engine</strong> is an interactive learning application based on <em>The Abstractionist&apos;s Papers</em>.
            </p>
            <p>
              This application is <strong>educational and reflective</strong>. It is not therapy, crisis counseling, or mental health treatment. If you are in crisis, please reach out to a qualified professional.
            </p>
            <p>
              <strong>Privacy:</strong> Your data stays on your device. No accounts, no tracking, no data sent to servers. You own your data completely.
            </p>
            <p className="text-xs text-[var(--color-text-tertiary)]">
              Content © 2026 General Reality Media, LLC. Application built for educational use.
            </p>
          </div>
        </section>
      </motion.div>
    </main>
  );
}
