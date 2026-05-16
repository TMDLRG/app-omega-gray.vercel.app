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
  gameId?: string;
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
  gameId?: string;
  template?: string;
  title: string;
  content: string;
  scheduledFor?: number;
  completedAt?: number;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export interface GameProgress {
  id: string;
  plays: number;
  completions: number;
  bestScore: number;
  lastScore: number;
  bestStreak: number;
  lastPlayedAt: number;
}

export type ExperienceMode =
  | 'gentle' | 'visual' | 'guided' | 'explorer'
  | 'practical' | 'rigorous' | 'quick' | 'deep';

export type DepthLevel = 'intuition' | 'structure' | 'rigor';

export interface UserPreferences {
  mode: ExperienceMode;
  theme: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  lastConceptId?: string;
  lastPathwayStep?: string;
  onboardingComplete: boolean;
}

type JsonRecord = Record<string, unknown>;

const EXPERIENCE_MODES = ['gentle', 'visual', 'guided', 'explorer', 'practical', 'rigorous', 'quick', 'deep'] as const;
const LEGACY_MODE_MAP: Record<string, ExperienceMode> = {
  conflict: 'practical',
  patterns: 'explorer',
};
const THEMES = ['light', 'dark', 'system'] as const;
const DEPTH_LEVELS = ['intuition', 'structure', 'rigor'] as const;
const PLANNER_TYPES = ['hourly', 'daily', 'weekly', 'monthly', 'cyclical', 'custom'] as const;

const db = new Dexie('AbstractionistDB') as Dexie & {
  conceptProgress: EntityTable<ConceptProgress, 'id'>;
  pathwayProgress: EntityTable<PathwayProgress, 'id'>;
  simulationStates: EntityTable<SimulationState, 'id'>;
  journalEntries: EntityTable<JournalEntry, 'id'>;
  plannerEntries: EntityTable<PlannerEntry, 'id'>;
  gameProgress: EntityTable<GameProgress, 'id'>;
};

db.version(1).stores({
  conceptProgress: 'id, depthReached, lastViewedAt',
  pathwayProgress: 'id, lastActiveAt',
  simulationStates: 'id, simulationId, updatedAt',
  journalEntries: 'id, conceptId, createdAt',
  plannerEntries: 'id, type, conceptId, scheduledFor, createdAt',
});

db.version(2).stores({
  conceptProgress: 'id, depthReached, lastViewedAt',
  pathwayProgress: 'id, lastActiveAt',
  simulationStates: 'id, simulationId, updatedAt',
  journalEntries: 'id, conceptId, createdAt',
  plannerEntries: 'id, type, conceptId, scheduledFor, createdAt',
  gameProgress: 'id, lastPlayedAt, plays',
});

export { db };

export const DEFAULT_PREFERENCES: UserPreferences = {
  mode: 'gentle',
  theme: 'system',
  reducedMotion: false,
  onboardingComplete: false,
};

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string';
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function normalizeExperienceMode(value: unknown): ExperienceMode {
  if (typeof value !== 'string') return DEFAULT_PREFERENCES.mode;
  if ((EXPERIENCE_MODES as readonly string[]).includes(value)) return value as ExperienceMode;
  return LEGACY_MODE_MAP[value] ?? DEFAULT_PREFERENCES.mode;
}

function normalizeTheme(value: unknown): UserPreferences['theme'] {
  if (typeof value === 'string' && (THEMES as readonly string[]).includes(value)) {
    return value as UserPreferences['theme'];
  }

  return DEFAULT_PREFERENCES.theme;
}

export function normalizePreferences(value: unknown): UserPreferences {
  if (!isRecord(value)) return DEFAULT_PREFERENCES;

  return {
    mode: normalizeExperienceMode(value.mode),
    theme: normalizeTheme(value.theme),
    reducedMotion: typeof value.reducedMotion === 'boolean' ? value.reducedMotion : DEFAULT_PREFERENCES.reducedMotion,
    lastConceptId: typeof value.lastConceptId === 'string' ? value.lastConceptId : undefined,
    lastPathwayStep: typeof value.lastPathwayStep === 'string' ? value.lastPathwayStep : undefined,
    onboardingComplete: typeof value.onboardingComplete === 'boolean' ? value.onboardingComplete : DEFAULT_PREFERENCES.onboardingComplete,
  };
}

export function getPreferences(): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem('abstractionist-prefs');
    if (!raw) return DEFAULT_PREFERENCES;
    return normalizePreferences(JSON.parse(raw));
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: Partial<UserPreferences>) {
  if (typeof window === 'undefined') return;

  const current = getPreferences();
  const updated = normalizePreferences({ ...current, ...prefs });

  try {
    localStorage.setItem('abstractionist-prefs', JSON.stringify(updated));
  } catch {
    // Keep the in-memory session usable even if persistence is unavailable.
  }

  return updated;
}

export interface ExportData {
  version: '1.0' | '1.1';
  exportedAt: number;
  preferences?: UserPreferences;
  conceptProgress: ConceptProgress[];
  pathwayProgress: PathwayProgress[];
  simulationStates: SimulationState[];
  journalEntries: JournalEntry[];
  plannerEntries: PlannerEntry[];
  gameProgress?: GameProgress[];
}

export interface ImportSummary {
  version: ExportData['version'];
  concepts: number;
  pathways: number;
  simulations: number;
  journalEntries: number;
  plannerEntries: number;
  gameProgress: number;
  hasPreferences: boolean;
}

function assertArrayOf<T>(
  value: unknown,
  label: string,
  guard: (item: unknown) => item is T,
): T[] {
  if (!Array.isArray(value) || !value.every(guard)) {
    throw new Error(`Invalid ${label} in import file.`);
  }

  return value;
}

function isConceptProgress(value: unknown): value is ConceptProgress {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.notes === 'string'
    && isStringArray(value.simulationsCompleted)
    && isFiniteNumber(value.firstViewedAt)
    && isFiniteNumber(value.lastViewedAt)
    && typeof value.depthReached === 'string'
    && (DEPTH_LEVELS as readonly string[]).includes(value.depthReached);
}

function isPathwayProgress(value: unknown): value is PathwayProgress {
  return isRecord(value)
    && typeof value.id === 'string'
    && Array.isArray(value.completedSteps)
    && value.completedSteps.every(isFiniteNumber)
    && isFiniteNumber(value.currentStep)
    && isFiniteNumber(value.startedAt)
    && isFiniteNumber(value.lastActiveAt);
}

function isSimulationState(value: unknown): value is SimulationState {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.simulationId === 'string'
    && isRecord(value.state)
    && isFiniteNumber(value.createdAt)
    && isFiniteNumber(value.updatedAt)
    && typeof value.completed === 'boolean'
    && isStringArray(value.insights);
}

function isJournalEntry(value: unknown): value is JournalEntry {
  return isRecord(value)
    && typeof value.id === 'string'
    && isOptionalString(value.conceptId)
    && isOptionalString(value.simulationId)
    && isOptionalString(value.gameId)
    && typeof value.content === 'string'
    && isOptionalString(value.prompt)
    && isFiniteNumber(value.createdAt)
    && isFiniteNumber(value.updatedAt)
    && isStringArray(value.tags);
}

function isPlannerEntry(value: unknown): value is PlannerEntry {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && typeof value.content === 'string'
    && isOptionalString(value.conceptId)
    && isOptionalString(value.simulationId)
    && isOptionalString(value.gameId)
    && isOptionalString(value.template)
    && isFiniteNumber(value.createdAt)
    && isFiniteNumber(value.updatedAt)
    && (value.scheduledFor === undefined || isFiniteNumber(value.scheduledFor))
    && (value.completedAt === undefined || isFiniteNumber(value.completedAt))
    && isStringArray(value.tags)
    && typeof value.type === 'string'
    && (PLANNER_TYPES as readonly string[]).includes(value.type);
}

function isGameProgress(value: unknown): value is GameProgress {
  return isRecord(value)
    && typeof value.id === 'string'
    && isFiniteNumber(value.plays)
    && isFiniteNumber(value.completions)
    && isFiniteNumber(value.bestScore)
    && isFiniteNumber(value.lastScore)
    && isFiniteNumber(value.bestStreak)
    && isFiniteNumber(value.lastPlayedAt);
}

function validateExportData(value: unknown): ExportData {
  if (!isRecord(value)) {
    throw new Error('Import file must be a JSON object.');
  }

  const version = value.version;
  if (version !== '1.0' && version !== '1.1') {
    throw new Error('Unsupported export version.');
  }

  return {
    version,
    exportedAt: isFiniteNumber(value.exportedAt) ? value.exportedAt : Date.now(),
    preferences: value.preferences === undefined ? undefined : normalizePreferences(value.preferences),
    conceptProgress: assertArrayOf(value.conceptProgress, 'concept progress', isConceptProgress),
    pathwayProgress: assertArrayOf(value.pathwayProgress, 'pathway progress', isPathwayProgress),
    simulationStates: assertArrayOf(value.simulationStates, 'simulation states', isSimulationState),
    journalEntries: assertArrayOf(value.journalEntries, 'journal entries', isJournalEntry),
    plannerEntries: assertArrayOf(value.plannerEntries, 'planner entries', isPlannerEntry),
    gameProgress: version === '1.1'
      ? assertArrayOf(value.gameProgress ?? [], 'game progress', isGameProgress)
      : undefined,
  };
}

export function inspectImportData(value: unknown): { data: ExportData; summary: ImportSummary } {
  const data = validateExportData(value);

  return {
    data,
    summary: {
      version: data.version,
      concepts: data.conceptProgress.length,
      pathways: data.pathwayProgress.length,
      simulations: data.simulationStates.length,
      journalEntries: data.journalEntries.length,
      plannerEntries: data.plannerEntries.length,
      gameProgress: data.gameProgress?.length ?? 0,
      hasPreferences: Boolean(data.preferences),
    },
  };
}

export async function exportAllData(): Promise<ExportData> {
  const [conceptProgress, pathwayProgress, simulationStates, journalEntries, plannerEntries, gameProgress] =
    await Promise.all([
      db.conceptProgress.toArray(),
      db.pathwayProgress.toArray(),
      db.simulationStates.toArray(),
      db.journalEntries.toArray(),
      db.plannerEntries.toArray(),
      db.gameProgress.toArray(),
    ]);

  return {
    version: '1.1',
    exportedAt: Date.now(),
    preferences: getPreferences(),
    conceptProgress,
    pathwayProgress,
    simulationStates,
    journalEntries,
    plannerEntries,
    gameProgress,
  };
}

export async function importAllData(
  rawData: unknown,
  options: { mode?: 'replace' | 'merge' } = {},
) {
  const { data } = inspectImportData(rawData);
  const mode = options.mode ?? 'replace';
  const gameProgress = data.gameProgress ?? [];

  await db.transaction('rw',
    [db.conceptProgress, db.pathwayProgress, db.simulationStates, db.journalEntries, db.plannerEntries, db.gameProgress],
    async () => {
      if (mode === 'replace') {
        await db.conceptProgress.clear();
        await db.pathwayProgress.clear();
        await db.simulationStates.clear();
        await db.journalEntries.clear();
        await db.plannerEntries.clear();
        await db.gameProgress.clear();
      }

      if (data.conceptProgress.length) await db.conceptProgress.bulkPut(data.conceptProgress);
      if (data.pathwayProgress.length) await db.pathwayProgress.bulkPut(data.pathwayProgress);
      if (data.simulationStates.length) await db.simulationStates.bulkPut(data.simulationStates);
      if (data.journalEntries.length) await db.journalEntries.bulkPut(data.journalEntries);
      if (data.plannerEntries.length) await db.plannerEntries.bulkPut(data.plannerEntries);
      if (gameProgress.length) await db.gameProgress.bulkPut(gameProgress);
    }
  );

  if (data.preferences) {
    savePreferences(normalizePreferences(data.preferences));
  }
}

export async function clearAllData() {
  await db.transaction('rw',
    [db.conceptProgress, db.pathwayProgress, db.simulationStates, db.journalEntries, db.plannerEntries, db.gameProgress],
    async () => {
      await db.conceptProgress.clear();
      await db.pathwayProgress.clear();
      await db.simulationStates.clear();
      await db.journalEntries.clear();
      await db.plannerEntries.clear();
      await db.gameProgress.clear();
    }
  );
  localStorage.removeItem('abstractionist-prefs');
}
