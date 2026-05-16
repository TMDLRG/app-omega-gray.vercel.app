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
  title: 'User Guide — The Abstractionist',
  description: 'A full user guide for The Abstractionist with screenshots, approachable directions, and screen-by-screen walkthroughs.',
};

const SCREEN_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#pathways', label: 'Pathways' },
  { href: '#concepts', label: 'Concepts' },
  { href: '#labs', label: 'Labs' },
  { href: '#games', label: 'Games' },
  { href: '#planner', label: 'Planner' },
  { href: '#journal-settings', label: 'Journal & Settings' },
] as const;

export default function GuidePage() {
  return (
    <main className="flex-1 px-4 md:px-8 py-8 max-w-6xl mx-auto w-full">
      <GuideHero
        eyebrow="Full User Guide"
        title="A screen-by-screen guide to using the app well"
        description="This guide is designed to make the product feel welcoming, clear, and usable. It explains what each screen is for, what to do there, and how to move through the app without getting overwhelmed."
        primaryHref="/"
        primaryLabel="Open the app"
        secondaryHref="/quick-start"
        secondaryLabel="Prefer the short version?"
      />

      <GuideNav currentHref="/guide" />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-tertiary)] mb-3">Jump to a screen</p>
        <div className="flex flex-wrap gap-2">
          {SCREEN_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <GuideSection
        id="home"
        title="Home and dashboard"
        intro="The home experience has two jobs: help new people start in the right way, and help returning people continue the strongest next step without thinking too hard about navigation."
      >
        <div className="grid gap-4 lg:grid-cols-2 mb-5">
          <ScreenshotCard
            src="/guides/guide-onboarding.png"
            alt="The app home screen with first-time starting choices."
            title="First visit"
            caption="The first screen asks what kind of start you want. Use the gentle path if you want the safest and easiest first session."
            priority
          />
          <ScreenshotCard
            src="/guides/guide-dashboard-home.png"
            alt="The dashboard showing a suggested next step and progress cards."
            title="Returning visit"
            caption="The dashboard gives you a suggested next step, shows your progress, and keeps one practice visible so the app feels coherent."
          />
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Use the opening choice cards to set your direction.',
              description: 'They are not permanent commitments. They simply help the app start you in the right mood and place.',
            },
            {
              title: 'Trust the “Suggested next step” card.',
              description: 'That card is meant to reduce friction. If you do not know where to go next, start there, even when it sends you into a game or lab instead of more reading.',
            },
            {
              title: 'Use the stats as light orientation, not pressure.',
              description: 'They are there to help you feel momentum, not to turn the app into a completion contest.',
            },
            {
              title: 'Use the Mind Games card when you need short practice.',
              description: 'Games are the fast-practice layer on the dashboard. They are there when you want a short reset instead of a full reading or lab session.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="pathways"
        title="Pathways"
        intro="Pathways are the most approachable way to learn. They guide you concept by concept and keep the experience from turning into too much reading without enough reflection."
      >
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] mb-5">
          <ScreenshotCard
            src="/guides/guide-pathway.png"
            alt="A pathway step with a progress bar, concept content, and reflection controls."
            title="What a pathway step looks like"
            caption="Each step gives you a concept, a progress marker, and a reflection action. Some steps also include a lab."
          />
          <GuideTip title="Best use of pathways">
            If you are new, scattered, or not sure what order to follow, use pathways first. They are the easiest way to stay oriented without constantly deciding what comes next.
          </GuideTip>
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Read the step title and instruction first.',
              description: 'That gives you context before the concept text starts.',
            },
            {
              title: 'Use the reflection box whenever it appears.',
              description: 'You do not need to write a lot. One sentence is enough if it helps you hold onto the shift.',
            },
            {
              title: 'Open the lab when a step offers one.',
              description: 'That is usually the best moment to make an idea feel more real before moving on.',
            },
            {
              title: 'Use Continue to stay in sequence.',
              description: 'Pathways work best when you let them carry you instead of jumping away after every step.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="concepts"
        title="Concept pages"
        intro="Concept pages are where you can slow down, choose your depth, and turn a single idea into something you can actually use."
      >
        <div className="grid gap-4 lg:grid-cols-2 mb-5">
          <ScreenshotCard
            src="/guides/guide-concept-page.png"
            alt="A concept page showing related labs and the practice and reflection panel."
            title="How to use a concept page"
            caption="Read at the depth you want, try a related lab if the idea feels abstract, then use the practice or reflection panel before you leave."
          />
          <GuideTip title="Do not feel forced to read every depth">
            The depth tabs are there so the app can meet you where you are. Simple is enough. Standard is enough. Rigorous is there when you want the full framework language.
          </GuideTip>
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Choose the depth that feels easiest to understand.',
              description: 'Simple is warm and intuitive. Standard is structured. Rigorous uses more of the formal frame.',
            },
            {
              title: 'Use the related practice links if you want the idea to become tangible.',
              description: 'Those links take you directly to related labs for deeper reps and related mind games for faster reps.',
            },
            {
              title: 'Use “Put it to work today” to create a practice.',
              description: 'This sends a concept prompt into the planner so the idea stays alive after the reading is over.',
            },
            {
              title: 'Use “Lock in the shift” to save a reflection.',
              description: 'This sends one sentence to the journal so you can revisit what clicked later.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="labs"
        title="Labs / Glitch Labs"
        intro="Labs are the deeper interactive exercises. They are where the ideas stop being only language and start becoming something you can feel, test, and notice in yourself."
      >
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] mb-5">
          <ScreenshotCard
            src="/guides/guide-labs.png"
            alt="The labs page showing the next strong lab card and the lab list."
            title="The lab overview"
            caption="The labs page shows the current best next lab and reminds you that the point is not to browse everything, but to use one lab well."
          />
          <GuideTip title="How to use labs well">
            A lab does not need to be long to be useful. The most important thing is to notice what changed and save one sentence before leaving.
          </GuideTip>
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Choose the lab connected to the concept you were just reading.',
              description: 'That creates the strongest learning loop because the idea is still fresh in your mind.',
            },
            {
              title: 'Do the interaction, then write one sentence in the lab reflection box.',
              description: 'That debrief is the bridge between a neat exercise and a usable mental shift.',
            },
            {
              title: 'Mark the lab complete when you have taken what you need from it.',
              description: 'Completion is there to mark closure, not perfection.',
            },
            {
              title: 'Use the return links.',
              description: 'Each lab links back to the concept it came from and, when relevant, back into your pathway.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="games"
        title="Mind Games"
        intro="Mind Games are the short-form practice layer. Use them when you want a healthy, private repetition loop for slowing urgency, breaking false thought spirals, or practicing steadiness without committing to a full lab."
      >
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] mb-5">
          <ScreenshotCard
            src="/guides/guide-games.png"
            alt="The games page showing a featured game, focus filters, and the full list of games."
            title="Short practice, not pressure"
            caption="Games are designed for quick, repeatable practice. Scores stay on your device, and each game is meant to help you carry one shift back into real life."
          />
          <GuideTip title="How to use games well">
            Pick the game that matches what is happening in you right now. If your mind feels fast, use a slowing game. If you are stuck in a loop, use a loop-breaking game. If you need steadiness, use a holding-space game.
          </GuideTip>
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Choose by focus, not by trying everything.',
              description: 'Use the filters and subtitles to pick the game that matches what you need most right now.',
            },
            {
              title: 'Play one short session all the way through.',
              description: 'The point is not to chase a perfect score. The point is to interrupt momentum and feel a more useful pattern.',
            },
            {
              title: 'Use the carry-forward prompt after the round.',
              description: 'Every game page points you back into life with a planner prompt or reflection so the shift does not stay trapped inside the game.',
            },
            {
              title: 'Come back when the same pattern returns.',
              description: 'Games work best as reusable reps. Repeat the same game later if it matches the same pressure point in real life.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="planner"
        title="Planner"
        intro="The planner is what makes the app a life tool rather than only a learning tool. It keeps one practice alive so the ideas continue after the session ends."
      >
        <div className="grid gap-4 lg:grid-cols-2 mb-5">
          <ScreenshotCard
            src="/guides/guide-planner.png"
            alt="The planner page showing the Today’s focus card."
            title="Today’s focus"
            caption="The planner highlights one current practice so you do not have to remember everything you wanted to notice."
          />
          <GuideTip title="The best planner habit">
            Keep one active daily practice at a time until it becomes natural. The planner becomes much more approachable when it stays light and specific.
          </GuideTip>
        </div>

        <GuideSteps
          steps={[
            {
              title: 'Use template entries when you want a ready-made practice.',
              description: 'Templates are a fast way to begin if you do not want to write your own prompt yet.',
            },
            {
              title: 'Use Today’s focus as your anchor.',
              description: 'If you open the planner and feel unsure, that card is your best next move.',
            },
            {
              title: 'Mark an entry complete when you have truly used it.',
              description: 'The goal is not to keep tasks around forever. It is to notice what has already become live.',
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="journal-settings"
        title="Journal and settings"
        intro="The journal holds your saved reflections from concepts, pathways, labs, and games. Settings helps you tune the app, manage your local data, and choose the kind of experience you want."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <GuideTip title="Journal">
            Use the journal when you want to revisit what clicked in an earlier session. It is especially useful for short reflections that felt important in the moment and might otherwise disappear after a concept, lab, or game.
          </GuideTip>
          <GuideTip title="Settings">
            Use settings to change your experience mode, adjust theme and motion preferences, export or import your data, clear local progress, and jump back into the guides whenever you need them.
          </GuideTip>
        </div>
      </GuideSection>

      <GuideSection
        title="Four good ways to use the app"
        intro="You do not need one perfect method. These four patterns work especially well."
      >
        <GuideSteps
          steps={[
            {
              title: 'Guided learning session',
              description: 'Open a pathway, complete one or two steps, save one reflection, and stop.',
            },
            {
              title: 'Practical reset',
              description: 'Open a concept that matches what is happening in your life, try the related lab or game, then add a planner prompt.',
            },
            {
              title: 'Fast nervous-system reset',
              description: 'Open one mind game, complete one short session, save one line or planner prompt, and return to your day with a calmer pattern available.',
            },
            {
              title: 'Deep study',
              description: 'Read a concept across multiple depths, compare the language, then save one concise synthesis in the journal.',
            },
          ]}
        />
      </GuideSection>

      <GuideTip title="If the app ever starts feeling like too much">
        Go back to the quick start rule: read one idea, save one sentence, keep one practice. The app is most approachable when you let it be simple.
      </GuideTip>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/quick-start"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Revisit Quick Start
        </Link>
        <Link
          href="/getting-started"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--color-accent)] transition-colors"
        >
          Open Getting Started
        </Link>
      </div>
    </main>
  );
}
