'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, FlaskConical, CalendarDays, ArrowRight } from 'lucide-react';
import { db, type ConceptProgress, type PathwayProgress } from '@/lib/db';
import { CONCEPTS, PATHWAYS, SIMULATIONS } from '@/lib/content';
import { useApp } from '@/lib/context';

export function Dashboard({ isReturning }: { isReturning: boolean }) {
  const { preferences } = useApp();
  const [conceptsViewed, setConceptsViewed] = useState(0);
  const [activePathway, setActivePathway] = useState<PathwayProgress | null>(null);
  const [lastConcept, setLastConcept] = useState<ConceptProgress | null>(null);

  useEffect(() => {
    async function load() {
      const concepts = await db.conceptProgress.count();
      setConceptsViewed(concepts);
      const pathways = await db.pathwayProgress.orderBy('lastActiveAt').reverse().first();
      setActivePathway(pathways ?? null);
      if (preferences.lastConceptId) {
        const lc = await db.conceptProgress.get(preferences.lastConceptId);
        setLastConcept(lc ?? null);
      }
    }
    load();
  }, [preferences.lastConceptId]);

  const lastConceptData = lastConcept ? CONCEPTS.find(c => c.id === lastConcept.id) : null;
  const activePathwayData = activePathway ? PATHWAYS.find(p => p.id === activePathway.id) : null;

  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          {isReturning && lastConceptData ? 'Welcome back.' : 'Welcome.'}
        </h1>
        {isReturning && lastConceptData ? (
          <p className="text-[var(--color-text-secondary)] mb-8">
            You were exploring <strong className="text-[var(--color-accent)]">{lastConceptData.title}</strong>.
          </p>
        ) : (
          <p className="text-[var(--color-text-secondary)] mb-8">
            A place to understand how your mind builds reality — and what you can do with that understanding.
          </p>
        )}
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {isReturning && lastConceptData && (
          <QuickCard
            href={`/explore/${lastConceptData.id}`}
            icon={<ArrowRight size={20} />}
            title="Continue"
            description={`Pick up where you left off: ${lastConceptData.title}`}
            accent
          />
        )}
        {activePathwayData && activePathway && (
          <QuickCard
            href={`/pathways/${activePathwayData.id}`}
            icon={<Compass size={20} />}
            title={activePathwayData.title}
            description={`Step ${activePathway.currentStep + 1} of ${activePathwayData.steps.length}`}
          />
        )}
        <QuickCard href="/explore" icon={<BookOpen size={20} />} title="Explore Concepts" description={`${conceptsViewed} of ${CONCEPTS.length} concepts explored`} />
        <QuickCard href="/labs" icon={<FlaskConical size={20} />} title="Glitch Labs" description={`${SIMULATIONS.length} interactive simulations`} />
        <QuickCard href="/planner" icon={<CalendarDays size={20} />} title="Life Planner" description="Turn understanding into daily practice" />
        {!activePathwayData && (
          <QuickCard href="/pathways" icon={<Compass size={20} />} title="Start a Pathway" description="Guided journeys through the ideas" />
        )}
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
