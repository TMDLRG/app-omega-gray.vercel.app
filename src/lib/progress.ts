import { db, type GameProgress, type PlannerEntry } from './db';

export function createLocalId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function startOfDay(timestamp = Date.now()) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

export function endOfDay(timestamp = Date.now()) {
  const date = new Date(timestamp);
  date.setHours(23, 59, 59, 999);
  return date.getTime();
}

export function startOfWeek(timestamp = Date.now()) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  const mondayOffset = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - mondayOffset);
  return date.getTime();
}

export function startOfMonth(timestamp = Date.now()) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  date.setDate(1);
  return date.getTime();
}

export function getDefaultScheduledFor(type: PlannerEntry['type']) {
  if (type === 'daily') return startOfDay();
  if (type === 'weekly') return startOfWeek();
  if (type === 'monthly') return startOfMonth();
  return undefined;
}

export function getPlannerSortValue(entry: PlannerEntry) {
  return entry.scheduledFor ?? entry.createdAt;
}

export function isEntryDueToday(entry: PlannerEntry, timestamp = Date.now()) {
  if (entry.completedAt) return false;
  if (entry.scheduledFor != null) {
    return entry.scheduledFor <= endOfDay(timestamp);
  }
  return entry.type === 'daily';
}

export async function getCompletedSimulationIds() {
  const rows = await db.simulationStates.toArray();
  return new Set(rows.filter(row => row.completed).map(row => row.simulationId));
}

export async function getGameProgressMap() {
  const rows = await db.gameProgress.toArray();
  return new Map(rows.map(row => [row.id, row]));
}

export async function recordGameSession(options: {
  gameId: string;
  score: number;
  bestStreak: number;
  completed?: boolean;
}): Promise<GameProgress> {
  const { gameId, score, bestStreak, completed = true } = options;
  const now = Date.now();
  const existing = await db.gameProgress.get(gameId);

  const nextProgress: GameProgress = {
    id: gameId,
    plays: (existing?.plays ?? 0) + 1,
    completions: (existing?.completions ?? 0) + (completed ? 1 : 0),
    bestScore: Math.max(existing?.bestScore ?? 0, score),
    lastScore: score,
    bestStreak: Math.max(existing?.bestStreak ?? 0, bestStreak),
    lastPlayedAt: now,
  };

  await db.gameProgress.put(nextProgress);
  return nextProgress;
}

export async function markSimulationComplete(options: {
  simulationId: string;
  conceptId: string;
  insights?: string[];
}) {
  const { simulationId, conceptId, insights = [] } = options;
  const cleanedInsights = [...new Set(insights.map(item => item.trim()).filter(Boolean))];
  const now = Date.now();
  const existing = await db.simulationStates.where('simulationId').equals(simulationId).first();

  await db.simulationStates.put({
    id: existing?.id ?? createLocalId('simulation'),
    simulationId,
    state: existing?.state ?? {},
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    completed: true,
    insights: [...new Set([...(existing?.insights ?? []), ...cleanedInsights])],
  });

  const progress = await db.conceptProgress.get(conceptId);
  if (progress) {
    await db.conceptProgress.update(conceptId, {
      lastViewedAt: now,
      simulationsCompleted: [...new Set([...progress.simulationsCompleted, simulationId])],
    });
  } else {
    await db.conceptProgress.put({
      id: conceptId,
      depthReached: 'intuition',
      firstViewedAt: now,
      lastViewedAt: now,
      simulationsCompleted: [simulationId],
      notes: '',
    });
  }
}

export async function saveJournalReflection(options: {
  content: string;
  prompt: string;
  conceptId?: string;
  simulationId?: string;
  gameId?: string;
  tags?: string[];
}) {
  const content = options.content.trim();
  if (!content) return null;

  const now = Date.now();
  const tags = [...new Set(options.tags ?? [])];

  await db.journalEntries.add({
    id: createLocalId('journal'),
    conceptId: options.conceptId,
    simulationId: options.simulationId,
    gameId: options.gameId,
    content,
    prompt: options.prompt,
    createdAt: now,
    updatedAt: now,
    tags,
  });

  return true;
}
