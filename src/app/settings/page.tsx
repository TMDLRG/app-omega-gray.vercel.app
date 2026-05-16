'use client';

import { useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Trash2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useApp } from '@/lib/context';
import {
  exportAllData,
  importAllData,
  clearAllData,
  inspectImportData,
  type ExperienceMode,
  type ExportData,
  type ImportSummary,
} from '@/lib/db';
import { GuideLinksInline } from '@/components/guides/GuideKit';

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

const MAX_IMPORT_FILE_SIZE = 5 * 1024 * 1024;

type StatusTone = 'success' | 'error' | 'info';
type PendingImport = {
  fileName: string;
  fileSizeLabel: string;
  data: ExportData;
  summary: ImportSummary;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function SettingsPage() {
  const { preferences, setMode, setTheme, updatePreferences } = useApp();
  const [status, setStatus] = useState<{ tone: StatusTone; message: string } | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearBackupReady, setClearBackupReady] = useState(false);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const [busyAction, setBusyAction] = useState<'export' | 'import' | 'clear' | null>(null);

  async function handleExport(successMessage = 'Backup exported successfully.') {
    setBusyAction('export');

    try {
      const data = await exportAllData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `abstractionist-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus({ tone: 'success', message: successMessage });
      return true;
    } catch {
      setStatus({ tone: 'error', message: 'Export failed. Please try again before deleting or replacing data.' });
      return false;
    } finally {
      setBusyAction(null);
    }
  }

  async function handleImportSelection(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMPORT_FILE_SIZE) {
      setStatus({ tone: 'error', message: 'Import file is too large. Please choose a backup under 5 MB.' });
      e.target.value = '';
      return;
    }

    try {
      const text = await file.text();
      const raw = JSON.parse(text);
      const { data, summary } = inspectImportData(raw);

      setPendingImport({
        fileName: file.name,
        fileSizeLabel: formatFileSize(file.size),
        data,
        summary,
      });
      setStatus({ tone: 'info', message: 'Review the backup summary and choose whether to merge or replace your local data.' });
    } catch (error) {
      setStatus({
        tone: 'error',
        message: error instanceof Error
          ? error.message
          : 'Import failed. The file may be invalid or from a different version.',
      });
    } finally {
      e.target.value = '';
    }
  }

  async function confirmImport(mode: 'merge' | 'replace') {
    if (!pendingImport) return;

    setBusyAction('import');

    try {
      await importAllData(pendingImport.data, { mode });
      setPendingImport(null);
      setStatus({
        tone: 'success',
        message: mode === 'merge'
          ? 'Backup merged successfully. Reloading now.'
          : 'Backup restored successfully. Reloading now.',
      });
      setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
      setStatus({
        tone: 'error',
        message: error instanceof Error ? error.message : 'Import failed. Please try again.',
      });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleClearExport() {
    const exported = await handleExport('Backup downloaded. You can now continue deleting if you still want to wipe this device.');
    if (exported) setClearBackupReady(true);
  }

  async function handleClear() {
    setBusyAction('clear');

    try {
      await clearAllData();
      setShowClearConfirm(false);
      window.location.href = '/';
    } catch {
      setStatus({ tone: 'error', message: 'Clearing data failed. Try exporting first, then reload and try again.' });
      setBusyAction(null);
    }
  }

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-2xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Settings</h1>

        {/* Mode */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Experience Mode</h2>
          <p className="text-xs text-[var(--color-text-secondary)] mb-3">
            Gentle and Rigorous also change the default depth on concept pages. The other modes shape what the dashboard recommends next so the app meets you where you are.
          </p>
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

        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Help & Guides</h2>
          <p className="text-xs text-[var(--color-text-secondary)] mb-4">
            If you are new to the app, these guides will walk you through the main screens, the easiest first session, and how to use the app without overwhelm.
          </p>
          <GuideLinksInline />
        </section>

        {/* Data management */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Your Data</h2>
          <p className="text-xs text-[var(--color-text-secondary)] mb-4">
            All your data is stored on this device only. Nothing is sent to any server. Export regularly to keep a backup, and review imports before replacing anything.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => void handleExport()}
              disabled={busyAction === 'export'}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors disabled:opacity-60"
            >
              <Download size={16} /> Export Data
            </button>
            <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:border-[var(--color-accent)] transition-colors cursor-pointer">
              <Upload size={16} /> Import Data
              <input type="file" accept=".json" onChange={handleImportSelection} className="hidden" />
            </label>
            <button
              onClick={() => {
                setClearBackupReady(false);
                setShowClearConfirm(true);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950 transition-colors"
            >
              <Trash2 size={16} /> Clear All Data
            </button>
          </div>
          {status && (
            <p
              className={`text-sm mt-3 ${
                status.tone === 'error'
                  ? 'text-red-600 dark:text-red-400'
                  : status.tone === 'success'
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {status.message}
            </p>
          )}
        </section>

        {pendingImport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-[var(--color-surface)] rounded-xl p-6 max-w-xl w-full shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-[var(--color-accent)]">
                <ShieldAlert size={20} />
                <h3 className="font-semibold">Review import before continuing</h3>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                This backup will affect only this device. <strong>Merge</strong> keeps current entries and adds or updates matching records. <strong>Replace</strong> clears this device first and restores only the backup.
              </p>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4 mb-4">
                <div className="font-medium text-sm">{pendingImport.fileName}</div>
                <div className="text-xs text-[var(--color-text-secondary)] mt-1">
                  {pendingImport.fileSizeLabel} • backup format {pendingImport.summary.version} • {pendingImport.summary.hasPreferences ? 'includes preferences' : 'no preferences saved'}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
                <SummaryCard label="Concepts" value={pendingImport.summary.concepts} />
                <SummaryCard label="Pathways" value={pendingImport.summary.pathways} />
                <SummaryCard label="Simulations" value={pendingImport.summary.simulations} />
                <SummaryCard label="Journal" value={pendingImport.summary.journalEntries} />
                <SummaryCard label="Planner" value={pendingImport.summary.plannerEntries} />
                <SummaryCard label="Games" value={pendingImport.summary.gameProgress} />
              </div>

              <div className="flex flex-wrap gap-2 justify-end">
                <button
                  onClick={() => setPendingImport(null)}
                  className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => void handleExport('Current device data exported. You can now continue with the import if you want.')}
                  disabled={busyAction === 'export' || busyAction === 'import'}
                  className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)] disabled:opacity-60"
                >
                  Export Current Data
                </button>
                <button
                  onClick={() => void confirmImport('merge')}
                  disabled={busyAction === 'export' || busyAction === 'import'}
                  className="px-4 py-2 rounded-lg text-sm border border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent-light)] disabled:opacity-60"
                >
                  Merge Import
                </button>
                <button
                  onClick={() => void confirmImport('replace')}
                  disabled={busyAction === 'export' || busyAction === 'import'}
                  className="px-4 py-2 rounded-lg text-sm bg-red-600 text-white disabled:opacity-60"
                >
                  Replace This Device
                </button>
              </div>
            </div>
          </div>
        )}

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
              {clearBackupReady && (
                <p className="text-xs text-[var(--color-accent)] mb-4">
                  Backup downloaded. If you still want to wipe this device, you can continue below.
                </p>
              )}
              <div className="flex gap-2 justify-end">
                <button onClick={() => setShowClearConfirm(false)} className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)]">Cancel</button>
                <button
                  onClick={() => void handleClearExport()}
                  disabled={busyAction === 'export' || busyAction === 'clear'}
                  className="px-4 py-2 rounded-lg text-sm border border-[var(--color-border)] disabled:opacity-60"
                >
                  Download Backup
                </button>
                <button
                  onClick={() => void handleClear()}
                  disabled={busyAction === 'export' || busyAction === 'clear'}
                  className="px-4 py-2 rounded-lg text-sm bg-red-600 text-white disabled:opacity-60"
                >
                  Delete Everything
                </button>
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

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      <div className="text-base font-semibold">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-tertiary)] mt-1">{label}</div>
    </div>
  );
}
