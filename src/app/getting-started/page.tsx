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
  title: 'Getting Started — The Abstractionist',
  description: 'A welcoming walkthrough for first-time visitors learning how to use The Abstractionist.',
};

export default function GettingStartedPage() {
  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-5xl mx-auto w-full">
      <GuideHero
        eyebrow="Getting Started"
        title="A calm first walkthrough"
        description="This page is for someone who wants the app to feel easy right away. It explains what each part of the product is for, what to do first, and how to avoid turning your first visit into too much."
        primaryHref="/"
        primaryLabel="Start from home"
        secondaryHref="/guide"
        secondaryLabel="Open the full guide"
      />

      <GuideNav currentHref="/getting-started" />

      <GuideSection
        title="What this app is for"
        intro="The Abstractionist is not meant to be rushed through like a course catalog. It works best when you move through a simple loop: learn -> test -> reflect -> practice."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <GuideTip title="Learn">
            Read one concept or follow one pathway step. Start small. The point is clarity, not volume.
          </GuideTip>
          <GuideTip title="Test">
            Use a lab when you want the deeper interactive version, or a mind game when you want a fast, repeatable rep.
          </GuideTip>
          <GuideTip title="Practice">
            End by saving one reflection or one planner item so the session changes what you notice later in the day.
          </GuideTip>
        </div>
      </GuideSection>

      <GuideSection
        title="Choose the right first door"
        intro="You do not need to use every feature on day one. Pick the entry point that matches what you need right now."
      >
        <GuideSteps
          steps={[
            {
              title: 'Choose “Teach me gently” if you want the easiest first experience.',
              description: 'This is the best path for most first-time users. It walks you through the ideas in order and gives you a clear next step at each point.',
            },
            {
              title: 'Choose “Show me the map” if you prefer browsing and following curiosity.',
              description: 'This is good if you already know you like reading ideas in your own order and want direct access to concepts.',
            },
            {
              title: 'Choose “Help me with something real” if you came with a live tension, conflict, or confusing situation.',
              description: 'This jumps you into the most practical part of the app, where the framework is used as a tool instead of just an explanation.',
            },
            {
              title: 'Choose “I’ll explore on my own” if you want the full app immediately.',
              description: 'This is best if you already know you like browsing, comparing sections, and choosing your own order without a guided start.',
            },
          ]}
        />
      </GuideSection>

      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <ScreenshotCard
          src="/guides/guide-onboarding.png"
          alt="The app’s opening screen with four starting choices."
          title="Home screen"
          caption="The opening screen is designed to help you start in the right mode. Most people should begin with the gentle path."
          priority
        />
        <ScreenshotCard
          src="/guides/guide-pathway.png"
          alt="A pathway step showing progress and navigation."
          title="Guided pathway"
          caption="Pathways are the easiest way to stay oriented. They combine explanation, reflection, and a clear next step."
        />
      </div>

      <GuideSection
        title="Your first 15-minute session"
        intro="This is a good first session if you want the app to feel approachable and useful without getting lost."
      >
        <GuideSteps
          steps={[
            {
              title: 'Start on the home screen and choose the guided path.',
              description: 'Let the app decide the order for your first visit. That removes most of the overwhelm.',
            },
            {
              title: 'Read one concept all the way through at the depth that feels easiest.',
              description: 'You can stay on Simple the entire time. The app does not require you to read every depth to get value.',
            },
            {
              title: 'When you reach the practice panel, do one thing.',
              description: 'Either add the prompt to the planner or save a reflection to the journal. One action is enough.',
            },
            {
              title: 'If you want the idea to feel more concrete, open one lab or one mind game.',
              description: 'Labs are optional and immersive. Mind games are optional and shorter. Both help many people feel the distinction instead of only understanding the words.',
            },
            {
              title: 'Finish in the planner and leave one live reminder for yourself.',
              description: 'That keeps the session from staying trapped as insight. It becomes something you will notice in the next real moment.',
            },
          ]}
        />
      </GuideSection>

      <div className="grid gap-4 md:grid-cols-2 mb-10">
        <ScreenshotCard
          src="/guides/guide-labs.png"
          alt="The labs page with the suggested next lab card."
          title="Labs make the ideas tangible"
          caption="Use labs when you can understand the words but have not quite felt the shift yet."
        />
        <ScreenshotCard
          src="/guides/guide-games.png"
          alt="The games page with short practice options and focus filters."
          title="Mind Games give quick practice"
          caption="Use mind games when you want a short repetition loop for calming urgency, breaking loops, or practicing steadiness."
        />
        <ScreenshotCard
          src="/guides/guide-planner.png"
          alt="The planner showing an active practice and today’s focus."
          title="Planner keeps the app usable"
          caption="The planner is the bridge between understanding and actual life. It helps you carry one practice forward."
        />
      </div>

      <GuideTip title="A good rule for new users">
        Do not try to read every concept, open every lab, play every game, and use every feature in one sitting. The app becomes more approachable when you trust one small loop and repeat it later.
      </GuideTip>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/quick-start"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Read the Quick Start
        </Link>
        <Link
          href="/guide"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Continue to the Full User Guide
        </Link>
      </div>
    </main>
  );
}
