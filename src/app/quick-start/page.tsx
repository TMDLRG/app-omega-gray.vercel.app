import type { Metadata } from 'next';
import Link from 'next/link';
import {
  GuideHero,
  GuideNav,
  GuideSection,
  GuideSteps,
  GuideTip,
  ScreenshotCard,
} from '@/components/guides/GuideKit';

export const metadata: Metadata = {
  title: 'Quick Start — The Abstractionist',
  description: 'A fast, approachable way to begin using The Abstractionist in just a few minutes.',
};

export default function QuickStartPage() {
  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-5xl mx-auto w-full">
      <GuideHero
        eyebrow="Quick Start"
        title="Start using the app in five minutes"
        description="You do not need to understand the whole framework to begin. Follow this sequence: choose one entry point, follow the next suggestion, do one short practice, and leave with one live action you can use today."
        primaryHref="/"
        primaryLabel="Open the app"
        secondaryHref="/getting-started"
        secondaryLabel="Read getting started"
      />

      <GuideNav currentHref="/quick-start" />

      <GuideSection
        title="The fastest helpful path"
        intro="If you only want the simplest first session, use the path below. It is designed to feel clear, light, and immediately useful."
      >
        <GuideSteps
          steps={[
            {
              title: 'Start on the home screen and choose how you want to begin.',
              description: 'If you want the easiest first experience, choose “Teach me gently.” If you want to solve something real right away, choose “Help me with something real.”',
            },
            {
              title: 'Follow the app’s suggested next step.',
              description: 'The dashboard is designed to coach your next move. If it suggests a pathway, continue the pathway. If it suggests a concept, lab, or mind game, follow that next.',
            },
            {
              title: 'Open one concept and use one of the two practice actions.',
              description: 'At the bottom of a concept, either add the prompt to your planner or write one sentence in the reflection box. Do at least one of them before moving on.',
            },
            {
              title: 'If the idea still feels abstract or sticky, open a lab or a mind game.',
              description: 'Labs are deeper interactive reps. Mind games are faster loops for slowing urgency, breaking spirals, and practicing steadiness. One short practice is enough for a strong first session.',
            },
            {
              title: 'End your session in the planner.',
              description: 'Leave with one active practice, not ten. The planner’s “Today’s focus” card is the best place to end your first visit.',
            },
          ]}
        />
      </GuideSection>

      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <ScreenshotCard
          src="/guides/guide-onboarding.png"
          alt="The app home screen showing the first choice cards."
          title="1. Choose your first door"
          caption="The opening screen helps people begin in the right mood. If you want the most approachable start, choose the guided path."
          priority
        />
        <ScreenshotCard
          src="/guides/guide-dashboard-home.png"
          alt="The dashboard showing the suggested next step card."
          title="2. Let the dashboard guide you"
          caption="The home dashboard keeps the app from feeling overwhelming by surfacing the next most useful move."
        />
        <ScreenshotCard
          src="/guides/guide-concept-page.png"
          alt="A concept page showing labs, planner, and reflection actions."
          title="3. Turn one idea into action"
          caption="Every concept page lets you move from reading into practice by adding a prompt to your planner or saving a reflection."
        />
        <ScreenshotCard
          src="/guides/guide-games.png"
          alt="The games page showing focus filters and short practice games."
          title="4. Use a short rep when needed"
          caption="Mind Games give you quick, private practice loops when you need something faster than a full lab."
        />
        <ScreenshotCard
          src="/guides/guide-planner.png"
          alt="The planner showing a Today’s focus card."
          title="5. Leave with a real practice"
          caption="The planner is where the app becomes useful in everyday life. Aim to keep one practice alive, not many."
        />
      </div>

      <GuideTip title="Best first session">
        Try this sequence: <strong>Teach me gently</strong> {'->'} read the first concept {'->'} play one short mind game or lab {'->'} add one practice to the planner {'->'} stop. You will get more from one clean loop than from trying every screen in one sitting.
      </GuideTip>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/getting-started"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Continue to Getting Started
        </Link>
        <Link
          href="/guide"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Open the Full User Guide
        </Link>
      </div>
    </main>
  );
}
