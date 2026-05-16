'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sparkles, Timer } from 'lucide-react';
import { type GameProgress } from '@/lib/db';
import {
  ANCHOR_HUNT_ROUNDS,
  type AnchorRound,
  type GameDef,
  type HoldSpaceRound,
  HOLD_SPACE_ROUNDS,
  type RoundChoice,
  SIGNAL_STORY_ROUNDS,
  LATER_BOX_ROUNDS,
  LOOP_BREAKER_ROUNDS,
  WORLD_BUILDER_ROUNDS,
  LEAP_SPOTTER_ROUNDS,
  GROUNDED_REPLY_ROUNDS,
  RESET_SEQUENCE_ROUNDS,
  type SequenceRound,
  STEADY_BEAT_INTERVALS,
} from '@/lib/games';
import { recordGameSession } from '@/lib/progress';

export interface GameSessionResult {
  score: number;
  maxScore: number;
  bestStreak: number;
  completed: boolean;
}

export function GamePlayer({
  game,
  progress,
  onProgress,
}: {
  game: GameDef;
  progress: GameProgress | null;
  onProgress: (progress: GameProgress, result: GameSessionResult) => void;
}) {
  const [sessionKey, setSessionKey] = useState(0);
  const [lastResult, setLastResult] = useState<GameSessionResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function handleComplete(result: GameSessionResult) {
    setLastResult(result);
    setSaving(true);
    setSaveError(null);

    try {
      const nextProgress = await recordGameSession({
        gameId: game.id,
        score: result.score,
        bestStreak: result.bestStreak,
        completed: result.completed,
      });
      onProgress(nextProgress, result);
    } catch {
      setSaveError('This round finished, but saving the result on this device failed. You can replay once storage is available.');
    } finally {
      setSaving(false);
    }
  }

  function handleRestart() {
    setLastResult(null);
    setSaveError(null);
    setSessionKey(current => current + 1);
  }

  const performanceCopy = getPerformanceCopy(game, lastResult);

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex flex-wrap gap-2 mb-5">
        <ProgressChip label="Best" value={`${progress?.bestScore ?? 0}/${game.maxScore}`} />
        <ProgressChip label="Plays" value={String(progress?.plays ?? 0)} />
        <ProgressChip label="Best streak" value={String(progress?.bestStreak ?? 0)} />
        <ProgressChip label="Focus" value={game.focus} />
      </div>

      {lastResult && (
        <div className="rounded-2xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] p-4 mb-5">
          <div className="flex items-center gap-2 text-[var(--color-accent)] mb-2">
            <CheckCircle2 size={16} />
            <span className="text-sm font-semibold">Session saved on this device</span>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            {performanceCopy}
          </p>
        </div>
      )}

      {saving && (
        <p className="text-xs text-[var(--color-text-tertiary)] mb-4">Saving your result locally...</p>
      )}

      {saveError && (
        <div className="flex items-start gap-2 rounded-2xl border border-red-300 bg-red-50 p-4 mb-4 text-red-700 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <p className="text-sm leading-relaxed">{saveError}</p>
        </div>
      )}

      <div key={`${game.id}-${sessionKey}`}>
        {renderEngine(game, handleComplete, handleRestart)}
      </div>
    </section>
  );
}

function renderEngine(
  game: GameDef,
  onComplete: (result: GameSessionResult) => void,
  onRestart: () => void,
) {
  switch (game.id) {
    case 'signal-story':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={SIGNAL_STORY_ROUNDS}
          instructions="Choose whether each line is direct signal or added story."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'later-box':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={LATER_BOX_ROUNDS}
          instructions="Sort each item into now, later, or release."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'loop-breaker':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={LOOP_BREAKER_ROUNDS}
          instructions="Pick the move that exits the spiral instead of feeding it."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'world-builder':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={WORLD_BUILDER_ROUNDS}
          instructions="Choose the inner world that widens space instead of collapsing into projection."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'leap-spotter':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={LEAP_SPOTTER_ROUNDS}
          instructions="Identify the exact leap from direct signal into certainty."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'grounded-reply':
      return (
        <RoundChoiceEngine
          game={game}
          rounds={GROUNDED_REPLY_ROUNDS}
          instructions="Pick the most grounded inner sentence, not the harshest or most dramatic one."
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'hold-space':
      return (
        <HoldSpaceEngine
          game={game}
          rounds={HOLD_SPACE_ROUNDS}
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'anchor-hunt':
      return (
        <AnchorHuntEngine
          game={game}
          rounds={ANCHOR_HUNT_ROUNDS}
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'steady-beat':
      return (
        <SteadyBeatEngine
          game={game}
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    case 'reset-sequence':
      return (
        <ResetSequenceEngine
          game={game}
          rounds={RESET_SEQUENCE_ROUNDS}
          onComplete={onComplete}
          onRestart={onRestart}
        />
      );
    default:
      return null;
  }
}

function RoundChoiceEngine({
  game,
  rounds,
  instructions,
  onComplete,
  onRestart,
}: {
  game: GameDef;
  rounds: RoundChoice[];
  instructions: string;
  onComplete: (result: GameSessionResult) => void;
  onRestart: () => void;
}) {
  const sessionRounds = useMemo(() => shuffleArray(rounds), [rounds]);
  const schedule = useTimeoutRegistry();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState<GameSessionResult | null>(null);

  const round = sessionRounds[index];

  function finish(nextScore: number, nextBestStreak: number) {
    const result = { score: nextScore, maxScore: sessionRounds.length, bestStreak: nextBestStreak, completed: true };
    setFinished(result);
    onComplete(result);
  }

  function handleChoice(optionId: string) {
    if (feedback || finished) return;

    const correct = optionId === round.correctOptionId;
    const nextScore = score + (correct ? 1 : 0);
    const nextStreak = correct ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);

    setSelectedId(optionId);
    setScore(nextScore);
    setStreak(nextStreak);
    setBestStreak(nextBestStreak);
    setFeedback({ correct, text: round.insight });

    schedule(() => {
      if (index === sessionRounds.length - 1) {
        finish(nextScore, nextBestStreak);
        return;
      }

      setIndex(current => current + 1);
      setSelectedId(null);
      setFeedback(null);
    }, 850);
  }

  if (!started) {
    return (
      <GameIntro
        title={game.title}
        description={instructions}
        helper={`${sessionRounds.length} short rounds · best of ${game.maxScore}`}
        cta="Start session"
        onStart={() => setStarted(true)}
      />
    );
  }

  if (finished) {
    return (
      <GameResult
        game={game}
        result={finished}
        helper="Run it again while the pattern is still fresh."
        onRestart={onRestart}
      />
    );
  }

  return (
    <div>
      <EngineStats
        eyebrow={`Round ${index + 1} of ${sessionRounds.length}`}
        helper={instructions}
        score={score}
        streak={bestStreak}
      />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 mb-4">
        {round.context && (
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-tertiary)] mb-3">{round.context}</p>
        )}
        <h3 className="text-xl font-semibold leading-tight mb-4">{round.prompt}</h3>

        <div className={`grid gap-3 ${round.options.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
          {round.options.map(option => {
            const isSelected = selectedId === option.id;
            const isCorrect = round.correctOptionId === option.id;
            const showCorrect = feedback && isCorrect;
            const showIncorrect = feedback && isSelected && !isCorrect;

            return (
              <button
                key={option.id}
                onClick={() => handleChoice(option.id)}
                disabled={Boolean(feedback)}
                className={`rounded-2xl border p-4 text-left text-sm leading-relaxed transition-all ${
                  showCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : showIncorrect
                      ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <FeedbackPanel correct={feedback.correct} text={feedback.text} />
      )}
    </div>
  );
}

function HoldSpaceEngine({
  game,
  rounds,
  onComplete,
  onRestart,
}: {
  game: GameDef;
  rounds: HoldSpaceRound[];
  onComplete: (result: GameSessionResult) => void;
  onRestart: () => void;
}) {
  const sessionRounds = useMemo(() => shuffleArray(rounds), [rounds]);
  const schedule = useTimeoutRegistry();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [ready, setReady] = useState(false);
  const [remainingMs, setRemainingMs] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState<GameSessionResult | null>(null);

  const round = sessionRounds[index];

  useEffect(() => {
    if (!started || ready || Boolean(feedback) || Boolean(finished)) return;

    setRemainingMs(round.waitMs);
    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      const next = round.waitMs - (Date.now() - startedAt);
      if (next <= 0) {
        setRemainingMs(0);
        setReady(true);
        window.clearInterval(intervalId);
      } else {
        setRemainingMs(next);
      }
    }, 80);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [feedback, finished, ready, round.waitMs, started]);

  function advanceRound(nextScore: number, nextBestStreak: number) {
    schedule(() => {
      if (index === sessionRounds.length - 1) {
        const result = { score: nextScore, maxScore: sessionRounds.length, bestStreak: nextBestStreak, completed: true };
        setFinished(result);
        onComplete(result);
        return;
      }

      setIndex(current => current + 1);
      setReady(false);
      setRemainingMs(0);
      setSelectedId(null);
      setFeedback(null);
    }, 950);
  }

  function handleEarlyReaction() {
    if (ready || feedback || finished) return;

    setSelectedId('react-now');
    setStreak(0);
    setFeedback({ correct: false, text: 'That first wave is the training target. Letting it pass creates room for a better response.' });
    advanceRound(score, bestStreak);
  }

  function handleChoice(optionId: string) {
    if (!ready || feedback || finished) return;

    const correct = optionId === round.correctOptionId;
    const nextScore = score + (correct ? 1 : 0);
    const nextStreak = correct ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);

    setSelectedId(optionId);
    setScore(nextScore);
    setStreak(nextStreak);
    setBestStreak(nextBestStreak);
    setFeedback({ correct, text: round.insight });
    advanceRound(nextScore, nextBestStreak);
  }

  if (!started) {
    return (
      <GameIntro
        title={game.title}
        description="Wait through the first wave. If you react too early, the round is lost. Once the pause finishes, choose the response that keeps space open."
        helper="5 rounds · trains response latency"
        cta="Start pause training"
        onStart={() => setStarted(true)}
      />
    );
  }

  if (finished) {
    return (
      <GameResult
        game={game}
        result={finished}
        helper="The point is not speed. It is keeping space open long enough to choose well."
        onRestart={onRestart}
      />
    );
  }

  return (
    <div>
      <EngineStats
        eyebrow={`Round ${index + 1} of ${sessionRounds.length}`}
        helper="The first wave passes faster when you stop feeding it."
        score={score}
        streak={bestStreak}
      />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 mb-4">
        <p className="text-sm text-[var(--color-text-secondary)] mb-2">Scenario</p>
        <h3 className="text-xl font-semibold leading-tight mb-4">{round.scenario}</h3>

        {!ready ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
              <Timer size={16} />
              <span className="text-sm font-semibold">Hold the first wave</span>
            </div>
            <p className="text-3xl font-semibold mb-2">{(remainingMs / 1000).toFixed(1)}s</p>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">
              Do not react yet. Let the urgency pass before you decide what to do.
            </p>
            <button
              onClick={handleEarlyReaction}
              className={`w-full rounded-2xl border p-4 text-left text-sm transition-colors ${
                selectedId === 'react-now'
                  ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-rose-500'
              }`}
            >
              React now
            </button>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-3">
            {round.options.map(option => {
              const isSelected = selectedId === option.id;
              const isCorrect = round.correctOptionId === option.id;
              const showCorrect = feedback && isCorrect;
              const showIncorrect = feedback && isSelected && !isCorrect;

              return (
                <button
                  key={option.id}
                  onClick={() => handleChoice(option.id)}
                  disabled={Boolean(feedback)}
                  className={`rounded-2xl border p-4 text-left text-sm leading-relaxed transition-all ${
                    showCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : showIncorrect
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {feedback && (
        <FeedbackPanel correct={feedback.correct} text={feedback.text} />
      )}
    </div>
  );
}

function AnchorHuntEngine({
  game,
  rounds,
  onComplete,
  onRestart,
}: {
  game: GameDef;
  rounds: AnchorRound[];
  onComplete: (result: GameSessionResult) => void;
  onRestart: () => void;
}) {
  const sessionRounds = useMemo(() => shuffleArray(rounds), [rounds]);
  const schedule = useTimeoutRegistry();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [foundTargets, setFoundTargets] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState<GameSessionResult | null>(null);

  const round = sessionRounds[index];
  const tiles = useMemo(
    () => shuffleArray([
      ...round.targets.map(label => ({ label, kind: 'target' as const })),
      ...round.distractors.map(label => ({ label, kind: 'noise' as const })),
    ]),
    [round],
  );

  function completeRound(nextScore: number, nextBestStreak: number) {
    schedule(() => {
      if (index === sessionRounds.length - 1) {
        const result = { score: nextScore, maxScore: game.maxScore, bestStreak: nextBestStreak, completed: true };
        setFinished(result);
        onComplete(result);
        return;
      }

      setIndex(current => current + 1);
      setFoundTargets([]);
      setMistakes([]);
      setFeedback(null);
    }, 900);
  }

  function handleTile(label: string, kind: 'target' | 'noise') {
    if (finished || feedback || foundTargets.includes(label) || mistakes.includes(label)) return;

    if (kind === 'target') {
      const nextFoundTargets = [...foundTargets, label];
      const nextScore = score + 1;
      const nextStreak = streak + 1;
      const nextBestStreak = Math.max(bestStreak, nextStreak);

      setFoundTargets(nextFoundTargets);
      setScore(nextScore);
      setStreak(nextStreak);
      setBestStreak(nextBestStreak);

      if (nextFoundTargets.length === round.targets.length) {
        setFeedback(round.insight);
        completeRound(nextScore, nextBestStreak);
      }

      return;
    }

    setMistakes(current => [...current, label]);
    setScore(current => Math.max(0, current - 1));
    setStreak(0);
  }

  if (!started) {
    return (
      <GameIntro
        title={game.title}
        description="Tap the concrete anchors and avoid the thought-noise. Wrong taps cost points, so stay steady."
        helper="3 rounds · 3 anchors each"
        cta="Start hunt"
        onStart={() => setStarted(true)}
      />
    );
  }

  if (finished) {
    return (
      <GameResult
        game={game}
        result={finished}
        helper="Grounding gets easier when you have rehearsed what counts as an anchor."
        onRestart={onRestart}
      />
    );
  }

  return (
    <div>
      <EngineStats
        eyebrow={`Round ${index + 1} of ${sessionRounds.length}`}
        helper={round.hint}
        score={score}
        streak={bestStreak}
      />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 mb-4">
        <h3 className="text-xl font-semibold leading-tight mb-2">{round.prompt}</h3>
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          Found {foundTargets.length} of {round.targets.length} anchors this round.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {tiles.map(tile => {
            const isFound = foundTargets.includes(tile.label);
            const isMistake = mistakes.includes(tile.label);

            return (
              <button
                key={tile.label}
                onClick={() => handleTile(tile.label, tile.kind)}
                disabled={isFound || isMistake || Boolean(feedback)}
                className={`rounded-2xl border p-3 text-left text-sm transition-all min-h-[76px] ${
                  isFound
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : isMistake
                      ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
                }`}
              >
                {tile.label}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <FeedbackPanel correct text={feedback} />
      )}
    </div>
  );
}

function SteadyBeatEngine({
  game,
  onComplete,
  onRestart,
}: {
  game: GameDef;
  onComplete: (result: GameSessionResult) => void;
  onRestart: () => void;
}) {
  const schedule = useTimeoutRegistry();
  const [started, setStarted] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [phase, setPhase] = useState<'waiting' | 'open' | 'feedback'>('waiting');
  const [pulseActive, setPulseActive] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState<GameSessionResult | null>(null);

  const finish = useCallback((nextScore: number, nextBestStreak: number) => {
    const result = { score: nextScore, maxScore: game.maxScore, bestStreak: nextBestStreak, completed: true };
    setFinished(result);
    onComplete(result);
  }, [game.maxScore, onComplete]);

  const handleBeat = useCallback((hit: boolean) => {
    if (phase !== 'open') return;

    const nextScore = score + (hit ? 1 : 0);
    const nextStreak = hit ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);

    setPulseActive(false);
    setScore(nextScore);
    setStreak(nextStreak);
    setBestStreak(nextBestStreak);
    setFeedback(hit ? 'Matched the beat. Stay with the slower rhythm.' : 'Missed it. Reset and wait for the next pulse.');
    setPhase('feedback');

    schedule(() => {
      if (beatIndex === STEADY_BEAT_INTERVALS.length - 1) {
        finish(nextScore, nextBestStreak);
        return;
      }

      setBeatIndex(current => current + 1);
      setFeedback(null);
      setPhase('waiting');
    }, 480);
  }, [beatIndex, bestStreak, finish, phase, schedule, score, streak]);

  useEffect(() => {
    if (!started || finished) return;

    if (phase === 'waiting') {
      const waitTime = STEADY_BEAT_INTERVALS[beatIndex];
      const openId = window.setTimeout(() => {
        setPulseActive(true);
        setPhase('open');
      }, waitTime);

      return () => {
        window.clearTimeout(openId);
      };
    }

    if (phase === 'open') {
      const closeId = window.setTimeout(() => {
        setPulseActive(false);
        handleBeat(false);
      }, 420);

      return () => {
        window.clearTimeout(closeId);
      };
    }
  }, [beatIndex, finished, handleBeat, phase, started]);

  if (!started) {
    return (
      <GameIntro
        title={game.title}
        description="Wait for the circle to light up, then tap. The rhythm slows as you go."
        helper="10 beats · trains slower pacing"
        cta="Start rhythm"
        onStart={() => setStarted(true)}
      />
    );
  }

  if (finished) {
    return (
      <GameResult
        game={game}
        result={finished}
        helper="Slower rhythm becomes easier to access when the body has already practiced it."
        onRestart={onRestart}
      />
    );
  }

  return (
    <div>
      <EngineStats
        eyebrow={`Beat ${beatIndex + 1} of ${STEADY_BEAT_INTERVALS.length}`}
        helper="Do not race the beat. Let it come to you."
        score={score}
        streak={bestStreak}
      />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 mb-4">
        <div className="flex flex-col items-center text-center">
          <div
            className={`mb-5 flex h-40 w-40 items-center justify-center rounded-full border text-sm font-medium transition-all duration-300 ${
              pulseActive
                ? 'scale-110 border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] shadow-lg'
                : 'scale-100 border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
            }`}
          >
            {pulseActive ? 'Tap now' : 'Wait'}
          </div>
          <button
            onClick={() => handleBeat(true)}
            disabled={phase !== 'open'}
            className={`w-full max-w-sm rounded-2xl border px-4 py-4 text-sm font-medium transition-colors ${
              phase === 'open'
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
            }`}
          >
            Match the beat
          </button>
          <p className="text-sm text-[var(--color-text-secondary)] mt-4">
            {feedback ?? 'Feel the slower pace before you tap.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ResetSequenceEngine({
  game,
  rounds,
  onComplete,
  onRestart,
}: {
  game: GameDef;
  rounds: SequenceRound[];
  onComplete: (result: GameSessionResult) => void;
  onRestart: () => void;
}) {
  const sessionRounds = useMemo(() => shuffleArray(rounds), [rounds]);
  const schedule = useTimeoutRegistry();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [phase, setPhase] = useState<'revealing' | 'answering'>('revealing');
  const [revealIndex, setRevealIndex] = useState(0);
  const [selectedSteps, setSelectedSteps] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState<GameSessionResult | null>(null);

  const round = sessionRounds[index];
  const options = useMemo(
    () => shuffleArray([...round.sequence, ...round.distractors]),
    [round],
  );

  useEffect(() => {
    if (!started || finished || phase !== 'revealing') return;

    if (revealIndex < round.sequence.length - 1) {
      const nextId = window.setTimeout(() => {
        setRevealIndex(current => current + 1);
      }, 650);
      return () => {
        window.clearTimeout(nextId);
      };
    }

    const phaseId = window.setTimeout(() => {
      setPhase('answering');
    }, 850);

    return () => {
      window.clearTimeout(phaseId);
    };
  }, [finished, phase, revealIndex, round.sequence.length, started]);

  function advance(nextScore: number, nextBestStreak: number) {
    schedule(() => {
      if (index === sessionRounds.length - 1) {
        const result = { score: nextScore, maxScore: game.maxScore, bestStreak: nextBestStreak, completed: true };
        setFinished(result);
        onComplete(result);
        return;
      }

      setIndex(current => current + 1);
      setPhase('revealing');
      setRevealIndex(0);
      setSelectedSteps([]);
      setFeedback(null);
    }, 950);
  }

  function handleStep(step: string) {
    if (phase !== 'answering' || feedback || finished) return;

    const expected = round.sequence[selectedSteps.length];
    const correct = step === expected;

    if (!correct) {
      const nextBestStreak = bestStreak;
      setStreak(0);
      setFeedback({ correct: false, text: round.insight });
      advance(score, nextBestStreak);
      return;
    }

    const nextSelected = [...selectedSteps, step];
    setSelectedSteps(nextSelected);

    if (nextSelected.length < round.sequence.length) return;

    const nextScore = score + 1;
    const nextStreak = streak + 1;
    const nextBestStreak = Math.max(bestStreak, nextStreak);

    setScore(nextScore);
    setStreak(nextStreak);
    setBestStreak(nextBestStreak);
    setFeedback({ correct: true, text: round.insight });
    advance(nextScore, nextBestStreak);
  }

  if (!started) {
    return (
      <GameIntro
        title={game.title}
        description="Watch the sequence, then replay the steps in the correct order."
        helper="6 rounds · short reset routines"
        cta="Start sequence"
        onStart={() => setStarted(true)}
      />
    );
  }

  if (finished) {
    return (
      <GameResult
        game={game}
        result={finished}
        helper="A sequence is easier to use in life once it has been rehearsed enough times."
        onRestart={onRestart}
      />
    );
  }

  return (
    <div>
      <EngineStats
        eyebrow={`Round ${index + 1} of ${sessionRounds.length}`}
        helper={round.title}
        score={score}
        streak={bestStreak}
      />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 mb-4">
        <div className="grid gap-3 md:grid-cols-4 mb-5">
          {round.sequence.map((step, stepIndex) => {
            const isRevealed = phase === 'revealing' ? stepIndex <= revealIndex : selectedSteps.includes(step);
            const isActive = phase === 'revealing' && stepIndex === revealIndex;

            return (
              <div
                key={step}
                className={`rounded-2xl border p-4 text-sm transition-all ${
                  isRevealed
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-tertiary)]'
                } ${isActive ? 'shadow-md' : ''}`}
              >
                {isRevealed ? step : '...'}
              </div>
            );
          })}
        </div>

        {phase === 'answering' ? (
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {options.map(option => (
              <button
                key={option}
                onClick={() => handleStep(option)}
                disabled={selectedSteps.includes(option) || Boolean(feedback)}
                className={`rounded-2xl border p-4 text-left text-sm transition-colors ${
                  selectedSteps.includes(option)
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--color-text-secondary)]">
            Watch the order. You will replay it in a moment.
          </p>
        )}
      </div>

      {feedback && (
        <FeedbackPanel correct={feedback.correct} text={feedback.text} />
      )}
    </div>
  );
}

function GameIntro({
  title,
  description,
  helper,
  cta,
  onStart,
}: {
  title: string;
  description: string;
  helper: string;
  cta: string;
  onStart: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6">
      <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
        <Sparkles size={16} />
        <span className="text-sm font-semibold">Practice round</span>
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-2">{description}</p>
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-tertiary)] mb-5">{helper}</p>
      <button
        onClick={onStart}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white"
      >
        {cta}
      </button>
    </div>
  );
}

function EngineStats({
  eyebrow,
  helper,
  score,
  streak,
}: {
  eyebrow: string;
  helper: string;
  score: number;
  streak: number;
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-4">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-tertiary)] mb-1">{eyebrow}</p>
        <p className="text-sm text-[var(--color-text-secondary)]">{helper}</p>
      </div>
      <div className="flex gap-2">
        <ProgressChip label="Score" value={String(score)} />
        <ProgressChip label="Best run" value={String(streak)} />
      </div>
    </div>
  );
}

function GameResult({
  game,
  result,
  helper,
  onRestart,
}: {
  game: GameDef;
  result: GameSessionResult;
  helper: string;
  onRestart: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6">
      <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
        <CheckCircle2 size={16} />
        <span className="text-sm font-semibold">Round complete</span>
      </div>
      <h3 className="text-2xl font-semibold mb-2">
        {result.score}/{result.maxScore}
      </h3>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-2">
        {getPerformanceCopy(game, result)}
      </p>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">{helper}</p>
      <button
        onClick={onRestart}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium hover:border-[var(--color-accent)]"
      >
        <RotateCcw size={15} />
        Play again
      </button>
    </div>
  );
}

function FeedbackPanel({ correct, text }: { correct: boolean; text: string }) {
  return (
    <div
      className={`rounded-2xl border p-4 text-sm leading-relaxed ${
        correct
          ? 'border-emerald-500/40 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100'
          : 'border-amber-500/40 bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-100'
      }`}
    >
      {text}
    </div>
  );
}

function ProgressChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
      <span className="uppercase tracking-[0.14em] text-[var(--color-text-tertiary)] mr-2">{label}</span>
      <span className="font-medium text-[var(--color-text)]">{value}</span>
    </div>
  );
}

function getPerformanceCopy(game: GameDef, result: GameSessionResult | null) {
  if (!result) return '';

  if (result.score >= game.masteryScore) {
    return `Strong round. You hit ${result.score} out of ${result.maxScore}, which is already in the range where this skill can become usable under pressure.`;
  }

  if (result.score >= Math.ceil(result.maxScore * 0.6)) {
    return `Solid round. You are getting traction on ${game.teaches.toLowerCase()}, and another short rep will usually make the pattern easier to access.`;
  }

  return `Good rep. Keep it light. These games work by repetition, not by forcing a perfect score in one go.`;
}

function useTimeoutRegistry() {
  const timeoutIds = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeoutIds.current.forEach(window.clearTimeout);
      timeoutIds.current = [];
    };
  }, []);

  return (callback: () => void, delay: number) => {
    const timeoutId = window.setTimeout(callback, delay);
    timeoutIds.current.push(timeoutId);
    return timeoutId;
  };
}

function shuffleArray<T>(items: T[]) {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  return next;
}
