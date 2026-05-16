'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  FlaskConical,
  Gamepad2,
  PenLine,
  Sparkles,
} from 'lucide-react';
import { db, type ConceptProgress, type GameProgress, type PathwayProgress, type PlannerEntry } from '@/lib/db';
import { CONCEPTS, PATHWAYS, SIMULATIONS } from '@/lib/content';
import { GAMES } from '@/lib/games';
import { useApp } from '@/lib/context';
import { getCompletedSimulationIds, getGameProgressMap, getPlannerSortValue, isEntryDueToday } from '@/lib/progress';
import { GuideLinksInline } from '@/components/guides/GuideKit';

type DashboardSnapshot = {
  conceptsViewed: number;
  completedLabs: number;
  journalCount: number;
  openPractices: number;
  activePathway: PathwayProgress | null;
  lastConcept: ConceptProgress | null;
  todayEntry: PlannerEntry | null;
  viewedIds: Set<string>;
  completedSimulationIds: Set<string>;
  gamesTried: number;
  gameSessions: number;
  gameProgressMap: Map<string, GameProgress>;
};

type Recommendation = {
  href: string;
  title: string;
  description: string;
  cta: string;
  icon: React.ReactNode;
};

const MODE_SUPPORT: Record<string, { headline: string; helper: string }> = {
  gentle: {
    headline: 'Move through one idea at a time.',
    helper: 'Stay with the guided sequence until the distinction between happening and meaning becomes usable in your real life.',
  },
  visual: {
    headline: 'Learn through examples and labs.',
    helper: 'Use the simulations to make the abstractions feel concrete before you go deeper into the framework language.',
  },
  guided: {
    headline: 'Keep the sequence intact.',
    helper: 'The strongest momentum comes from completing the next step instead of browsing when you feel scattered.',
  },
  explorer: {
    headline: 'Follow curiosity, but keep a thread.',
    helper: 'Use the dashboard to keep one clear next move so exploration still becomes understanding.',
  },
  practical: {
    headline: 'Turn insight into action today.',
    helper: 'Choose one live situation, run it through a lab or planner entry, and let the framework change what you do next.',
  },
  rigorous: {
    headline: 'Go deep, then test it in life.',
    helper: 'Use the full framework language, but always close the loop by translating it into one concrete practice.',
  },
  quick: {
    headline: 'Take one meaningful step.',
    helper: 'A short session works best when it ends with a single experiment or reflection you can carry into the rest of the day.',
  },
  deep: {
    headline: 'Make room for a full loop.',
    helper: 'Read, simulate, reflect, and plan in one sitting so the ideas move from insight to reorganization.',
  },
};

function getRecommendation(options: {
  mode: string;
  activePathwayData: (typeof PATHWAYS)[number] | null;
  activePathway: PathwayProgress | null;
  todayEntry: PlannerEntry | null;
  lastConceptData: (typeof CONCEPTS)[number] | null;
  nextUnseenConcept: (typeof CONCEPTS)[number] | undefined;
  relatedIncompleteLab: (typeof SIMULATIONS)[number] | undefined;
  relatedGame: (typeof GAMES)[number] | undefined;
}): Recommendation {
  const {
    mode,
    activePathwayData,
    activePathway,
    todayEntry,
    lastConceptData,
    nextUnseenConcept,
    relatedIncompleteLab,
    relatedGame,
  } = options;

  if (activePathwayData && activePathway) {
    return {
      href: `/pathways/${activePathwayData.id}`,
      title: `Continue ${activePathwayData.title}`,
      description: `Stay in sequence with step ${activePathway.currentStep + 1} of ${activePathwayData.steps.length}.`,
      cta: 'Continue pathway',
      icon: <Compass size={18} />,
    };
  }

  if (todayEntry && mode === 'practical') {
    return {
      href: '/planner',
      title: 'Work your practice, not just the ideas',
      description: `You already have a live practice waiting: ${todayEntry.title}.`,
      cta: 'Open today’s practice',
      icon: <CalendarDays size={18} />,
    };
  }

  if (relatedGame && ['quick', 'practical', 'gentle'].includes(mode)) {
    return {
      href: `/games/${relatedGame.id}`,
      title: `Practice ${relatedGame.title}`,
      description: `Use a short repetition round to make ${lastConceptData?.title ?? 'the idea'} easier to access when your mind speeds up.`,
      cta: 'Open mind game',
      icon: <Gamepad2 size={18} />,
    };
  }

  if (relatedIncompleteLab && ['visual', 'practical', 'quick'].includes(mode)) {
    return {
      href: `/labs/${relatedIncompleteLab.id}`,
      title: `Test ${relatedIncompleteLab.title}`,
      description: `The fastest way to make ${lastConceptData?.title ?? 'this idea'} stick is to feel it, not just read it.`,
      cta: 'Open lab',
      icon: <FlaskConical size={18} />,
    };
  }

  if (['gentle', 'guided'].includes(mode)) {
    return {
      href: '/pathways',
      title: 'Start a guided path through the framework',
      description: 'Use the pathway to move from explanation to reflection and then into a real-life application.',
      cta: 'Start pathway',
      icon: <Compass size={18} />,
    };
  }

  if (lastConceptData && ['explorer', 'deep', 'rigorous'].includes(mode)) {
    return {
      href: `/explore/${lastConceptData.id}`,
      title: `Go deeper on ${lastConceptData.title}`,
      description: 'Revisit your latest concept and push it from recognition into a usable frame for the rest of your day.',
      cta: 'Continue concept',
      icon: <BookOpen size={18} />,
    };
  }

  if (nextUnseenConcept) {
    return {
      href: `/explore/${nextUnseenConcept.id}`,
      title: `Open ${nextUnseenConcept.title}`,
      description: 'Keep building the mental map with the next concept you have not explored yet.',
      cta: 'Explore next concept',
      icon: <BookOpen size={18} />,
    };
  }

  if (todayEntry) {
    return {
      href: '/planner',
      title: 'Come back to your practice loop',
      description: `You already set yourself up with ${todayEntry.title}.`,
      cta: 'Open planner',
      icon: <CalendarDays size={18} />,
    };
  }

  return {
    href: '/labs',
    title: 'Move from reading into experience',
    description: 'The labs are where the framework starts to feel real, embodied, and easier to apply under pressure.',
    cta: 'Open Glitch Labs',
    icon: <FlaskConical size={18} />,
  };
}

export function Dashboard({ isReturning }: { isReturning: boolean }) {
  const { preferences } = useApp();
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>({
    conceptsViewed: 0,
    completedLabs: 0,
    journalCount: 0,
    openPractices: 0,
    activePathway: null,
    lastConcept: null,
    todayEntry: null,
    viewedIds: new Set(),
    completedSimulationIds: new Set(),
    gamesTried: 0,
    gameSessions: 0,
    gameProgressMap: new Map(),
  });

  useEffect(() => {
    let active = true;

    async function load() {
      const [concepts, pathway, journalCount, plannerEntries, completedSimulationIds, gameProgressMap] = await Promise.all([
        db.conceptProgress.toArray(),
        db.pathwayProgress.orderBy('lastActiveAt').reverse().first(),
        db.journalEntries.count(),
        db.plannerEntries.toArray(),
        getCompletedSimulationIds(),
        getGameProgressMap(),
      ]);

      const todayEntry = plannerEntries
        .filter(entry => isEntryDueToday(entry))
        .sort((a, b) => getPlannerSortValue(a) - getPlannerSortValue(b))[0] ?? null;

      const openPractices = plannerEntries.filter(entry => !entry.completedAt).length;
      const gameRows = Array.from(gameProgressMap.values());
      const gameSessions = gameRows.reduce((sum, row) => sum + row.plays, 0);
      const gamesTried = gameRows.filter(row => row.plays > 0).length;
      const lastConcept = preferences.lastConceptId
        ? concepts.find(concept => concept.id === preferences.lastConceptId) ?? null
        : null;

      if (!active) return;

      setSnapshot({
        conceptsViewed: concepts.length,
        completedLabs: completedSimulationIds.size,
        journalCount,
        openPractices,
        activePathway: pathway ?? null,
        lastConcept,
        todayEntry,
        viewedIds: new Set(concepts.map(concept => concept.id)),
        completedSimulationIds,
        gamesTried,
        gameSessions,
        gameProgressMap,
      });
    }

    void load();

    return () => {
      active = false;
    };
  }, [preferences.lastConceptId, preferences.lastPathwayStep]);

  const lastConceptId = snapshot.lastConcept?.id;
  const activePathwayId = snapshot.activePathway?.id;
  const lastConceptData = lastConceptId ? CONCEPTS.find(concept => concept.id === lastConceptId) ?? null : null;
  const activePathwayData = activePathwayId ? PATHWAYS.find(pathway => pathway.id === activePathwayId) ?? null : null;
  const nextUnseenConcept = CONCEPTS.find(concept => !snapshot.viewedIds.has(concept.id));
  const relatedIncompleteLab = lastConceptData
    ? SIMULATIONS.find(sim => lastConceptData.relatedSimulations.includes(sim.id) && !snapshot.completedSimulationIds.has(sim.id))
    : undefined;
  const relatedGame = lastConceptData
    ? GAMES.find(game => game.conceptIds.includes(lastConceptData.id) && (snapshot.gameProgressMap.get(game.id)?.bestScore ?? 0) < game.masteryScore)
    : undefined;
  const recommendation = getRecommendation({
    mode: preferences.mode,
    activePathwayData,
    activePathway: snapshot.activePathway,
    todayEntry: snapshot.todayEntry,
    lastConceptData,
    nextUnseenConcept,
    relatedIncompleteLab,
    relatedGame,
  });
  const modeSupport = MODE_SUPPORT[preferences.mode] ?? MODE_SUPPORT.gentle;

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-5xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mb-3">Learn. Test. Reflect. Practice.</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            {isReturning && lastConceptData ? 'Welcome back.' : 'Welcome.'}
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl">
            {isReturning && lastConceptData
              ? `You were last working with ${lastConceptData.title}. This space works best when you keep the loop moving from understanding into action.`
              : 'This is where the framework becomes usable: learn one idea, test it, write what shifted, and turn it into a practice you can carry into life.'}
          </p>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr] mb-8">
        <ActionCard
          title={recommendation.title}
          description={recommendation.description}
          href={recommendation.href}
          cta={recommendation.cta}
          icon={recommendation.icon}
          accent
        />

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">Mode guidance</span>
          </div>
          <h2 className="text-lg font-semibold mb-2">{modeSupport.headline}</h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{modeSupport.helper}</p>

          {snapshot.todayEntry ? (
            <Link
              href="/planner"
              className="block p-3 rounded-xl bg-[var(--color-surface-raised)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors"
            >
              <div className="text-xs uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">Today’s practice</div>
              <div className="font-medium text-sm mb-1">{snapshot.todayEntry.title}</div>
              <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2">{snapshot.todayEntry.content}</p>
            </Link>
          ) : (
            <p className="text-xs text-[var(--color-text-tertiary)]">
              No active practice yet. Add one from a concept page or use a planner template to make today’s learning concrete.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatCard label="Concepts explored" value={`${snapshot.conceptsViewed}/${CONCEPTS.length}`} />
        <StatCard label="Labs completed" value={`${snapshot.completedLabs}/${SIMULATIONS.length}`} />
        <StatCard label="Reflections saved" value={String(snapshot.journalCount)} />
        <StatCard label="Open practices" value={String(snapshot.openPractices)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {isReturning && lastConceptData && (
          <QuickCard
            href={`/explore/${lastConceptData.id}`}
            icon={<ArrowRight size={20} />}
            title="Continue learning"
            description={`Pick up where you left off: ${lastConceptData.title}`}
            accent
          />
        )}
        {activePathwayData && snapshot.activePathway && (
          <QuickCard
            href={`/pathways/${activePathwayData.id}`}
            icon={<Compass size={20} />}
            title={activePathwayData.title}
            description={`Step ${snapshot.activePathway.currentStep + 1} of ${activePathwayData.steps.length}`}
          />
        )}
        <QuickCard href="/explore" icon={<BookOpen size={20} />} title="Explore Concepts" description={`${snapshot.conceptsViewed} of ${CONCEPTS.length} concepts explored`} />
        <QuickCard href="/labs" icon={<FlaskConical size={20} />} title="Glitch Labs" description={`${snapshot.completedLabs} of ${SIMULATIONS.length} labs completed`} />
        <QuickCard href="/games" icon={<Gamepad2 size={20} />} title="Mind Games" description={`${snapshot.gameSessions} sessions across ${snapshot.gamesTried}/${GAMES.length} games`} />
        <QuickCard href="/journal" icon={<PenLine size={20} />} title="Journal" description={`${snapshot.journalCount} reflections saved privately`} />
        <QuickCard href="/planner" icon={<CalendarDays size={20} />} title="Life Planner" description={`${snapshot.openPractices} active practices waiting`} />
        {!activePathwayData && (
          <QuickCard href="/pathways" icon={<Compass size={20} />} title="Start a Pathway" description="Follow a guided sequence from insight to practice" />
        )}
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 mb-8">
        <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
          <CheckCircle2 size={16} />
          <span className="text-sm font-semibold">How this becomes change</span>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
          The framework lands best when you complete the whole loop: read a concept, test it in a lab or game, write what shifted, and put one practice into your planner. The dashboard keeps surfacing the next missing link.
        </p>
        <div className="mt-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-tertiary)] mb-2">Need a walkthrough?</p>
          <GuideLinksInline />
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] pt-6 mt-4">
        <p className="text-xs text-[var(--color-text-tertiary)] leading-relaxed">
          Your data stays on this device. Nothing is sent to any server.{' '}
          <Link href="/settings" className="underline hover:text-[var(--color-text-secondary)]">Export or manage your data</Link>.
        </p>
      </div>
    </main>
  );
}

function ActionCard({
  title,
  description,
  href,
  cta,
  icon,
  accent,
}: {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group rounded-2xl border p-5 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 ${
        accent
          ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className={accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)]'}>{icon}</div>
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-tertiary)]">Suggested next step</span>
      </div>
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{description}</p>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
        {cta} <ArrowRight size={15} />
      </span>
    </Link>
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

function QuickCard({ href, icon, title, description, accent }: { href: string; icon: React.ReactNode; title: string; description: string; accent?: boolean }) {
  return (
    <Link
      href={href}
      className={`group p-4 rounded-xl border transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2
        ${accent
          ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
        }`}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 ${accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)]'} transition-colors`}>
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-sm mb-0.5">{title}</h3>
          <p className="text-xs text-[var(--color-text-secondary)]">{description}</p>
        </div>
      </div>
    </Link>
  );
}
