'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, CalendarDays, FlaskConical, PenLine } from 'lucide-react';
import { getConceptById, SIMULATIONS } from '@/lib/content';
import { db, type GameProgress, type PlannerEntry } from '@/lib/db';
import { GAMES, getGameById } from '@/lib/games';
import { createLocalId, getDefaultScheduledFor, getGameProgressMap, saveJournalReflection } from '@/lib/progress';
import { GamePlayer } from '@/components/games/GamePlayer';

export function GameDetail({ id }: { id: string }) {
  const router = useRouter();
  const game = getGameById(id);
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [addedToPlanner, setAddedToPlanner] = useState(false);
  const [reflection, setReflection] = useState('');
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const progressMap = await getGameProgressMap();
        if (active) {
          setProgress(progressMap.get(id) ?? null);
          setStorageError(null);
        }
      } catch {
        if (active) {
          setStorageError('Local progress could not load on this device. You can still read the game, but saving may be unavailable until storage works again.');
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [id]);

  const relatedConcepts = useMemo(
    () => (game?.conceptIds ?? [])
      .map(conceptId => getConceptById(conceptId))
      .filter((value): value is NonNullable<typeof value> => Boolean(value)),
    [game],
  );

  const relatedLabs = useMemo(
    () => game ? SIMULATIONS.filter(sim => game.conceptIds.includes(sim.conceptId)).slice(0, 3) : [],
    [game],
  );

  const similarGames = useMemo(
    () => game ? GAMES.filter(other => other.id !== game.id && (other.focus === game.focus || other.conceptIds.some(conceptId => game.conceptIds.includes(conceptId)))).slice(0, 3) : [],
    [game],
  );

  if (!game) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg mb-4">Game not found.</p>
          <Link href="/games" className="text-[var(--color-accent)] underline">Browse all games</Link>
        </div>
      </main>
    );
  }

  const detailGame = game;

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push('/games');
  }

  async function addToPlanner() {
    const entry: PlannerEntry = {
      id: createLocalId('planner'),
      type: 'daily',
      conceptId: detailGame.conceptIds[0],
      gameId: detailGame.id,
      title: `Practice: ${detailGame.title}`,
      content: detailGame.carryForwardPrompt,
      scheduledFor: getDefaultScheduledFor('daily'),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tags: ['game-practice', 'today-focus', detailGame.id],
    };

    try {
      await db.plannerEntries.add(entry);
      setAddedToPlanner(true);
      setStorageError(null);
    } catch {
      setStorageError('This practice could not be added to the planner on this device. Please try again after checking local storage availability.');
    }
  }

  async function saveReflection() {
    if (!reflection.trim()) return;

    try {
      await saveJournalReflection({
        gameId: detailGame.id,
        conceptId: detailGame.conceptIds[0],
        content: reflection,
        prompt: `What shifted while playing ${detailGame.title}?`,
        tags: ['game-reflection', detailGame.id],
      });
      setSaved(true);
      setStorageError(null);
    } catch {
      setStorageError('This reflection could not be saved to the journal on this device. Please try again after checking local storage availability.');
    }
  }

  function handleProgressUpdate(nextProgress: GameProgress) {
    setProgress(nextProgress);
  }

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-5xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={handleBack}
          className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] rounded"
        >
          <ArrowLeft size={16} /> Back
        </button>

        {storageError && (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-4 mb-6 text-sm text-red-700 leading-relaxed dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300">
            {storageError}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] mb-8">
          <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="flex items-start gap-4 mb-5">
              <span className="text-4xl shrink-0" aria-hidden="true">{detailGame.icon}</span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mb-2">{detailGame.focus}</p>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{detailGame.title}</h1>
                <p className="text-[var(--color-text-secondary)]">{detailGame.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5 text-xs">
              <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1">
                {detailGame.durationLabel}
              </span>
              <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1">
                {detailGame.teaches}
              </span>
              <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1">
                Mastery: {detailGame.masteryScore}/{detailGame.maxScore}
              </span>
            </div>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
              {detailGame.summary}
            </p>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {detailGame.whyItHelps}
            </p>
          </section>

          <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-tertiary)] mb-3">Your local progress</div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <MetricCard label="Best" value={`${progress?.bestScore ?? 0}/${detailGame.maxScore}`} />
              <MetricCard label="Plays" value={String(progress?.plays ?? 0)} />
              <MetricCard label="Best streak" value={String(progress?.bestStreak ?? 0)} />
              <MetricCard label="Completed" value={String(progress?.completions ?? 0)} />
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              All progress stays on this device. Replay is for skill access and healthy repetition, not pressure.
            </p>
          </section>
        </div>

        <div className="mb-8">
          <GamePlayer game={detailGame} progress={progress} onProgress={handleProgressUpdate} />
        </div>

        <div className="grid gap-4 lg:grid-cols-2 mb-8">
          <section className="rounded-2xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] p-5">
            <div className="flex items-center gap-2 mb-2 text-[var(--color-accent)]">
              <CalendarDays size={16} />
              <span className="text-sm font-semibold">Carry it into today</span>
            </div>
            <p className="text-sm leading-relaxed mb-3">{detailGame.carryForwardPrompt}</p>
            {!addedToPlanner ? (
              <button onClick={addToPlanner} className="text-xs text-[var(--color-accent)] font-medium hover:underline">
                + Add to planner
              </button>
            ) : (
              <span className="text-xs text-[var(--color-accent)] font-medium">Added to planner</span>
            )}
          </section>

          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 mb-2">
              <PenLine size={16} className="text-[var(--color-accent)]" />
              <span className="text-sm font-semibold">Lock in what shifted</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
              Write one sentence about what became easier, clearer, or more usable while you played.
            </p>
            <textarea
              value={reflection}
              onChange={event => {
                setReflection(event.target.value);
                if (saved) setSaved(false);
              }}
              placeholder="What did this game help me notice?"
              className="w-full p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm resize-none min-h-[110px] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <button
              onClick={saveReflection}
              disabled={!reflection.trim()}
              className="mt-3 text-xs text-[var(--color-accent)] font-medium hover:underline disabled:opacity-40"
            >
              {saved ? 'Saved to journal' : 'Save to journal'}
            </button>
          </section>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <BookOpen size={16} />
              <span className="text-sm font-semibold">Built from these ideas</span>
            </div>
            <div className="grid gap-2">
              {relatedConcepts.map(concept => (
                <Link
                  key={concept.id}
                  href={`/explore/${concept.id}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="font-medium text-sm">{concept.title}</div>
                  <div className="text-xs text-[var(--color-text-secondary)] mt-1">{concept.subtitle}</div>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <FlaskConical size={16} />
              <span className="text-sm font-semibold">Go deeper with a lab</span>
            </div>
            <div className="grid gap-2">
              {relatedLabs.map(lab => (
                <Link
                  key={lab.id}
                  href={`/labs/${lab.id}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="font-medium text-sm">{lab.title}</div>
                  <div className="text-xs text-[var(--color-text-secondary)] mt-1">{lab.subtitle}</div>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="text-sm font-semibold mb-3">Try next</div>
            <div className="grid gap-2">
              {similarGames.map(otherGame => (
                <Link
                  key={otherGame.id}
                  href={`/games/${otherGame.id}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="font-medium text-sm">{otherGame.title}</div>
                  <div className="text-xs text-[var(--color-text-secondary)] mt-1">{otherGame.subtitle}</div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </main>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-tertiary)] mt-1">{label}</div>
    </div>
  );
}
