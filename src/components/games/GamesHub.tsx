'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Gamepad2, Sparkles } from 'lucide-react';
import { getConceptById } from '@/lib/content';
import { type GameProgress } from '@/lib/db';
import { GAME_FILTERS, GAMES, getFeaturedGame, type GameDef, type GameFocus } from '@/lib/games';
import { getGameProgressMap } from '@/lib/progress';

export function GamesHub() {
  const [progressMap, setProgressMap] = useState<Map<string, GameProgress>>(new Map());
  const [activeFilter, setActiveFilter] = useState<'All' | GameFocus>('All');

  useEffect(() => {
    let active = true;

    async function load() {
      const next = await getGameProgressMap();
      if (active) setProgressMap(next);
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  const featuredGame = getFeaturedGame();
  const filteredGames = useMemo(
    () => activeFilter === 'All' ? GAMES : GAMES.filter(game => game.focus === activeFilter),
    [activeFilter],
  );

  const stats = useMemo(() => {
    const progressRows = Array.from(progressMap.values());

    return {
      gamesTried: progressRows.filter(row => row.plays > 0).length,
      totalSessions: progressRows.reduce((sum, row) => sum + row.plays, 0),
      bestStreak: progressRows.reduce((max, row) => Math.max(max, row.bestStreak), 0),
      mastered: GAMES.filter(game => (progressMap.get(game.id)?.bestScore ?? 0) >= game.masteryScore).length,
    };
  }, [progressMap]);

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-6xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mb-3">Enforcement Layer</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Mind Games</h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            The simulations stay. These games add the short, replayable layer that helps skills become easier to access under pressure:
            breaking false thought loops, slowing intrusive urgency, holding space, grounding, and perspective-taking.
          </p>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.95fr] mb-8">
        <section className="rounded-2xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] p-5">
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">Healthy replay, not pressure</span>
          </div>
          <h2 className="text-lg font-semibold mb-2">Short loops you can actually use in life</h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
            Each game takes around one to two minutes, keeps everything private on-device, and rewards steady repetition without streak pressure,
            notifications, or dark patterns. The point is usable practice, not compulsion.
          </p>
          <div className="flex flex-wrap gap-2 text-xs text-[var(--color-text-secondary)]">
            <span className="rounded-full bg-[var(--color-surface)] px-3 py-1 border border-[var(--color-border)]">Private scores</span>
            <span className="rounded-full bg-[var(--color-surface)] px-3 py-1 border border-[var(--color-border)]">Fast sessions</span>
            <span className="rounded-full bg-[var(--color-surface)] px-3 py-1 border border-[var(--color-border)]">Real-world carryover</span>
            <span className="rounded-full bg-[var(--color-surface)] px-3 py-1 border border-[var(--color-border)]">No accounts</span>
          </div>
        </section>

        <Link
          href={`/games/${featuredGame.id}`}
          className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:border-[var(--color-accent)] hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
            <Gamepad2 size={16} />
            <span className="text-sm font-semibold">Featured challenge</span>
          </div>
          <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl shrink-0" aria-hidden="true">{featuredGame.icon}</span>
            <div>
              <h2 className="text-lg font-semibold">{featuredGame.title}</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">{featuredGame.subtitle}</p>
            </div>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{featuredGame.summary}</p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
            Play today’s featured game <ArrowRight size={15} />
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatCard label="Games tried" value={`${stats.gamesTried}/${GAMES.length}`} />
        <StatCard label="Sessions played" value={String(stats.totalSessions)} />
        <StatCard label="Best streak" value={String(stats.bestStreak)} />
        <StatCard label="Mastered" value={String(stats.mastered)} />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {GAME_FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-3 py-1.5 text-sm border transition-colors ${
              activeFilter === filter
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {filteredGames.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
          >
            <GameCard
              game={game}
              progress={progressMap.get(game.id) ?? null}
              featured={game.id === featuredGame.id}
            />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
            <CheckCircle2 size={16} />
            <span className="text-sm font-semibold">How to use this layer well</span>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            Use the games when you need quick reps, a healthier distraction, or a short bridge back into yourself. Then carry one insight
            into the planner or journal so the practice crosses back into real life.
          </p>
        </section>

        <Link
          href="/labs"
          className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:border-[var(--color-accent)] hover:shadow-md transition-all"
        >
          <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-tertiary)] mb-3">The simulations stay</div>
          <h2 className="text-lg font-semibold mb-2">Want the deeper experiential version?</h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
            The games are the fast repetition layer. The Glitch Labs are still the stronger immersive teaching layer when you want a fuller concept experience.
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
            Open Glitch Labs <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="text-xl font-semibold mb-1">{value}</div>
      <div className="text-xs text-[var(--color-text-secondary)]">{label}</div>
    </div>
  );
}

function GameCard({
  game,
  progress,
  featured,
}: {
  game: GameDef;
  progress: GameProgress | null;
  featured?: boolean;
}) {
  const conceptLabels = game.conceptIds
    .map(id => getConceptById(id)?.title)
    .filter((value): value is string => Boolean(value))
    .slice(0, 2);
  const mastered = (progress?.bestScore ?? 0) >= game.masteryScore;

  return (
    <Link
      href={`/games/${game.id}`}
      className={`group block rounded-2xl border p-5 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] ${
        featured
          ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="text-3xl shrink-0" aria-hidden="true">{game.icon}</span>
          <div className="min-w-0">
            <h2 className="font-semibold text-lg leading-tight">{game.title}</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">{game.subtitle}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-tertiary)]">
          {game.focus}
        </span>
      </div>

      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{game.summary}</p>

      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        <span className="rounded-full bg-[var(--color-surface-raised)] px-2.5 py-1 text-[var(--color-text-secondary)]">
          {game.durationLabel}
        </span>
        <span className="rounded-full bg-[var(--color-surface-raised)] px-2.5 py-1 text-[var(--color-text-secondary)]">
          {game.teaches}
        </span>
        {mastered && (
          <span className="rounded-full bg-[var(--color-accent-light)] px-2.5 py-1 text-[var(--color-accent)]">
            Mastered
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <MiniStat label="Best" value={`${progress?.bestScore ?? 0}/${game.maxScore}`} />
        <MiniStat label="Plays" value={String(progress?.plays ?? 0)} />
        <MiniStat label="Streak" value={String(progress?.bestStreak ?? 0)} />
      </div>

      {conceptLabels.length > 0 && (
        <p className="text-xs text-[var(--color-text-tertiary)] mb-4">
          Built from: {conceptLabels.join(' · ')}
        </p>
      )}

      <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
        Play now <ArrowRight size={15} />
      </span>
    </Link>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3">
      <div className="text-sm font-semibold">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-tertiary)] mt-1">{label}</div>
    </div>
  );
}
