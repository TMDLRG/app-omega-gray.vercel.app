import Dexie, { type EntityTable } from 'dexie';

export interface ConceptProgress {
  id: string;
  depthReached: 'intuition' | 'structure' | 'rigor';
  firstViewedAt: number;
  lastViewedAt: number;
  simulationsCompleted: string[];
  notes: string;
}

export interface PathwayProgress {
  id: string;
  currentStep: number;
  completedSteps: number[];
  startedAt: number;
  lastActiveAt: number;
}

export interface SimulationState {
  id: string;
  simulationId: string;
  state: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
  completed: boolean;
  insights: string[];
}

export interface JournalEntry {
  id: string;
  conceptId?: string;
  simulationId?: string;
  content: string;
  prompt?: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export interface PlannerEntry {
  id: string;
  type: 'hourly' | 'daily' | 'weekly' | 'monthly' | 'cyclical' | 'custom';
  conceptId?: string;
  simulationId?: string;
  template?: string;
  title: string;
  content: string;
  scheduledFor?: number;
  completedAt?: number;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export type ExperienceMode =
  | 'gentle' | 'visual' | 'guided' | 'explorer'
  | 'practical' | 'rigorous' | 'quick' | 'deep'
  | 'conflict' | 'patterns';

export type DepthLevel = 'intuition' | 'structure' | 'rigor';

export interface UserPreferences {
  mode: ExperienceMode;
  theme: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  lastConceptId?: string;
  lastPathwayStep?: string;
  onboardingComplete: boolean;
}

const db = new Dexie('AbstractionistDB') as Dexie & {
  conceptProgress: EntityTable<ConceptProgress, 'id'>;
  pathwayProgress: EntityTable<PathwayProgress, 'id'>;
  simulationStates: EntityTable<SimulationState, 'id'>;
  journalEntries: EntityTable<JournalEntry, 'id'>;
  plannerEntries: EntityTable<PlannerEntry, 'id'>;
};

db.version(1).stores({
  conceptProgress: 'id, depthReached, lastViewedAt',
  pathwayProgress: 'id, lastActiveAt',
  simulationStates: 'id, simulationId, updatedAt',
  journalEntries: 'id, conceptId, createdAt',
  plannerEntries: 'id, type, conceptId, scheduledFor, createdAt',
});

export { db };

export const DEFAULT_PREFERENCES: UserPreferences = {
  mode: 'gentle',
  theme: 'system',
  reducedMotion: false,
  onboardingComplete: false,
};

export function getPreferences(): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem('abstractionist-prefs');
    if (!raw) return DEFAULT_PREFERENCES;
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: Partial<UserPreferences>) {
  if (typeof window === 'undefined') return;
  const current = getPreferences();
  const updated = { ...current, ...prefs };
  localStorage.setItem('abstractionist-prefs', JSON.stringify(updated));
  return updated;
}

export async function exportAllData() {
  const [conceptProgress, pathwayProgress, simulationStates, journalEntries, plannerEntries] =
    await Promise.all([
      db.conceptProgress.toArray(),
      db.pathwayProgress.toArray(),
      db.simulationStates.toArray(),
      db.journalEntries.toArray(),
      db.plannerEntries.toArray(),
    ]);

  return {
    version: '1.0',
    exportedAt: Date.now(),
    preferences: getPreferences(),
    conceptProgress,
    pathwayProgress,
    simulationStates,
    journalEntries,
    plannerEntries,
  };
}

type ExportData = Awaited<ReturnType<typeof exportAllData>>;

export async function importAllData(data: ExportData) {
  if (data.version !== '1.0') throw new Error('Unsupported export version');

  await db.transaction('rw',
    [db.conceptProgress, db.pathwayProgress, db.simulationStates, db.journalEntries, db.plannerEntries],
    async () => {
      await db.conceptProgress.clear();
      await db.pathwayProgress.clear();
      await db.simulationStates.clear();
      await db.journalEntries.clear();
      await db.plannerEntries.clear();

      if (data.conceptProgress.length) await db.conceptProgress.bulkAdd(data.conceptProgress);
      if (data.pathwayProgress.length) await db.pathwayProgress.bulkAdd(data.pathwayProgress);
      if (data.simulationStates.length) await db.simulationStates.bulkAdd(data.simulationStates);
      if (data.journalEntries.length) await db.journalEntries.bulkAdd(data.journalEntries);
      if (data.plannerEntries.length) await db.plannerEntries.bulkAdd(data.plannerEntries);
    }
  );

  if (data.preferences) {
    savePreferences(data.preferences);
  }
}

export async function clearAllData() {
  await db.transaction('rw',
    [db.conceptProgress, db.pathwayProgress, db.simulationStates, db.journalEntries, db.plannerEntries],
    async () => {
      await db.conceptProgress.clear();
      await db.pathwayProgress.clear();
      await db.simulationStates.clear();
      await db.journalEntries.clear();
      await db.plannerEntries.clear();
    }
  );
  localStorage.removeItem('abstractionist-prefs');
}
