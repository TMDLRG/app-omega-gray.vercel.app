export type GameMechanic =
  | 'round-choice'
  | 'hold-space'
  | 'anchor-hunt'
  | 'steady-beat'
  | 'sequence-reset';

export type GameFocus =
  | 'Loop Breaking'
  | 'Slowing Down'
  | 'Holding Space'
  | 'Grounding'
  | 'Perspective'
  | 'Self-Space';

export interface GameDef {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  focus: GameFocus;
  durationLabel: string;
  summary: string;
  whyItHelps: string;
  teaches: string;
  conceptIds: string[];
  carryForwardPrompt: string;
  mechanic: GameMechanic;
  maxScore: number;
  masteryScore: number;
}

export interface RoundOption {
  id: string;
  label: string;
}

export interface RoundChoice {
  id: string;
  prompt: string;
  context?: string;
  correctOptionId: string;
  options: RoundOption[];
  insight: string;
}

export interface HoldSpaceRound {
  id: string;
  scenario: string;
  waitMs: number;
  correctOptionId: string;
  options: RoundOption[];
  insight: string;
}

export interface AnchorRound {
  id: string;
  prompt: string;
  hint: string;
  targets: string[];
  distractors: string[];
  insight: string;
}

export interface SequenceRound {
  id: string;
  title: string;
  sequence: string[];
  distractors: string[];
  insight: string;
}

export const GAMES: GameDef[] = [
  {
    id: 'signal-story',
    title: 'Signal / Story',
    subtitle: 'Separate what happened from what your mind added',
    icon: '🧭',
    focus: 'Loop Breaking',
    durationLabel: '1 minute',
    summary: 'Quick-fire classifications that break the jump from data into certainty.',
    whyItHelps: 'False loops feed on unmarked interpretation. Repeating the distinction between signal and story makes the loop easier to catch in real time.',
    teaches: 'Breaking false thought loops',
    conceptIds: ['meaning-vs-happening', 'red-blue-space', 'the-blindfold'],
    carryForwardPrompt: 'The next time your mind spikes, write down one signal and one story before you act.',
    mechanic: 'round-choice',
    maxScore: 8,
    masteryScore: 7,
  },
  {
    id: 'later-box',
    title: 'Later Box',
    subtitle: 'Sort mental urgency into now, later, or release',
    icon: '📦',
    focus: 'Slowing Down',
    durationLabel: '90 seconds',
    summary: 'Turn urgency into structure by deciding what needs action now and what does not.',
    whyItHelps: 'Intrusive thoughts often win by sounding urgent. Categorizing them by time horizon reduces the emotional pressure to obey them immediately.',
    teaches: 'Slowing intrusive urgency',
    conceptIds: ['layers-of-mind', 'reorganization'],
    carryForwardPrompt: 'When several thoughts hit at once today, sort them into now, later, or release before giving any of them full attention.',
    mechanic: 'round-choice',
    maxScore: 9,
    masteryScore: 7,
  },
  {
    id: 'loop-breaker',
    title: 'Loop Breaker',
    subtitle: 'Choose the move that exits the spiral',
    icon: '✂️',
    focus: 'Loop Breaking',
    durationLabel: '75 seconds',
    summary: 'Practice identifying the response that widens space instead of feeding the same track.',
    whyItHelps: 'The strongest move is usually not a better argument inside the loop. It is the action that changes the frame entirely.',
    teaches: 'Interrupting repetitive thought spirals',
    conceptIds: ['paradox-as-signal', 'reorganization'],
    carryForwardPrompt: 'Pick one interruption move you trust and use it the next time your mind starts replaying the same track.',
    mechanic: 'round-choice',
    maxScore: 8,
    masteryScore: 7,
  },
  {
    id: 'world-builder',
    title: 'World Builder',
    subtitle: 'Find the inner world that makes another person make sense',
    icon: '🌍',
    focus: 'Perspective',
    durationLabel: '90 seconds',
    summary: 'Use plausible inner worlds instead of projection when behavior feels confusing or sharp.',
    whyItHelps: 'Perspective-taking loosens projection. The goal is not to guess the truth but to widen beyond your first hostile or anxious interpretation.',
    teaches: 'Perspective and holding space',
    conceptIds: ['parallel-minds', 'red-blue-space'],
    carryForwardPrompt: 'During one tense interaction today, ask what world would make the other person make sense before you respond.',
    mechanic: 'round-choice',
    maxScore: 8,
    masteryScore: 7,
  },
  {
    id: 'leap-spotter',
    title: 'Leap Spotter',
    subtitle: 'Catch the exact jump from signal to certainty',
    icon: '🪜',
    focus: 'Loop Breaking',
    durationLabel: '75 seconds',
    summary: 'Spot the interpretive leap before it hardens into a whole emotional reality.',
    whyItHelps: 'Big spirals are built from small leaps. If you can catch the leap early, the whole loop loses momentum.',
    teaches: 'Noticing mental leaps early',
    conceptIds: ['meaning-vs-happening', 'paradox-as-signal'],
    carryForwardPrompt: 'When certainty spikes today, pause and name the first leap your mind made beyond the evidence.',
    mechanic: 'round-choice',
    maxScore: 8,
    masteryScore: 7,
  },
  {
    id: 'grounded-reply',
    title: 'Grounded Reply',
    subtitle: 'Swap inner attack for the next usable sentence',
    icon: '🫶',
    focus: 'Self-Space',
    durationLabel: '90 seconds',
    summary: 'Choose an internal response that is honest, stabilizing, and actually usable.',
    whyItHelps: 'Self-attack feels intense but rarely helps. Practicing grounded internal language makes it easier to slow spirals without denial.',
    teaches: 'Grounded reframing',
    conceptIds: ['the-blindfold', 'layers-of-mind', 'reorganization'],
    carryForwardPrompt: 'Take one harsh inner line you hear often and prepare a more grounded sentence you can actually use today.',
    mechanic: 'round-choice',
    maxScore: 8,
    masteryScore: 7,
  },
  {
    id: 'hold-space',
    title: 'Hold Space',
    subtitle: 'Wait out the first wave before you respond',
    icon: '🕯️',
    focus: 'Holding Space',
    durationLabel: '2 minutes',
    summary: 'A pause-training game that rewards not reacting at the first surge of urgency.',
    whyItHelps: 'Holding space is not passivity. It is delaying reaction long enough for a wiser response to become available.',
    teaches: 'Response latency and steadiness',
    conceptIds: ['parallel-minds', 'layers-of-mind'],
    carryForwardPrompt: 'Choose one conversation today where your only job is to add a real pause before you explain, defend, or fix.',
    mechanic: 'hold-space',
    maxScore: 5,
    masteryScore: 4,
  },
  {
    id: 'anchor-hunt',
    title: 'Anchor Hunt',
    subtitle: 'Find what is concrete inside noisy thought clouds',
    icon: '⚓',
    focus: 'Grounding',
    durationLabel: '75 seconds',
    summary: 'Search for sensory anchors while ignoring thought-tiles designed to pull you back into the spiral.',
    whyItHelps: 'It trains attention to land in the body and environment instead of staying fully captured by mental noise.',
    teaches: 'Grounding and attention shifting',
    conceptIds: ['red-blue-space', 'the-blindfold'],
    carryForwardPrompt: 'When you feel flooded today, name three concrete anchors in the room before continuing the inner conversation.',
    mechanic: 'anchor-hunt',
    maxScore: 9,
    masteryScore: 7,
  },
  {
    id: 'steady-beat',
    title: 'Steady Beat',
    subtitle: 'Match a slower rhythm until your timing settles',
    icon: '🥁',
    focus: 'Slowing Down',
    durationLabel: '90 seconds',
    summary: 'Tap along with a beat that slows down instead of speeding you up.',
    whyItHelps: 'When the body entrains to a slower tempo, intrusive urgency loses some of its authority.',
    teaches: 'Slowing mental tempo',
    conceptIds: ['layers-of-mind', 'reorganization'],
    carryForwardPrompt: 'Use one slow repeatable rhythm today, like footsteps or breaths, before responding to a charged thought.',
    mechanic: 'steady-beat',
    maxScore: 10,
    masteryScore: 8,
  },
  {
    id: 'reset-sequence',
    title: 'Reset Sequence',
    subtitle: 'Memorize the order that widens space under pressure',
    icon: '🔁',
    focus: 'Holding Space',
    durationLabel: '90 seconds',
    summary: 'Rehearse short reset sequences until they are easier to reach when stress hits.',
    whyItHelps: 'A reliable sequence becomes easier to access under pressure when it has been rehearsed enough ahead of time.',
    teaches: 'Repeatable interruption routines',
    conceptIds: ['reorganization', 'paradox-as-signal', 'layers-of-mind'],
    carryForwardPrompt: 'When pressure rises today, run a short sequence on purpose: notice, name, soften, choose.',
    mechanic: 'sequence-reset',
    maxScore: 6,
    masteryScore: 5,
  },
];

export const GAME_FILTERS: Array<'All' | GameFocus> = [
  'All',
  'Loop Breaking',
  'Slowing Down',
  'Holding Space',
  'Grounding',
  'Perspective',
  'Self-Space',
];

export const SIGNAL_STORY_ROUNDS: RoundChoice[] = [
  {
    id: 'ss-1',
    prompt: 'She replied three hours later.',
    correctOptionId: 'signal',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'Time delay is signal. Meaning you attach to the delay is story.',
  },
  {
    id: 'ss-2',
    prompt: 'He crossed his arms while I was talking.',
    correctOptionId: 'signal',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'Body position is signal. "He is closed off to me" is a story built from it.',
  },
  {
    id: 'ss-3',
    prompt: 'My stomach tightened when I opened the email.',
    correctOptionId: 'signal',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'A directly noticed bodily sensation is signal. What it means is separate.',
  },
  {
    id: 'ss-4',
    prompt: 'This silence means I am in trouble.',
    correctOptionId: 'story',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'The silence may be real, but the meaning attached to it is a story.',
  },
  {
    id: 'ss-5',
    prompt: 'The meeting was moved to Friday.',
    correctOptionId: 'signal',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'Calendar movement is signal. "They are avoiding me" would be the story.',
  },
  {
    id: 'ss-6',
    prompt: 'They think I am incompetent.',
    correctOptionId: 'story',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'That is an interpretation about hidden mental content, not a direct signal.',
  },
  {
    id: 'ss-7',
    prompt: 'Her message ended with a period.',
    correctOptionId: 'signal',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'Punctuation is signal. Tone interpretation is story.',
  },
  {
    id: 'ss-8',
    prompt: 'I will probably ruin the whole thing.',
    correctOptionId: 'story',
    options: [
      { id: 'signal', label: 'Signal' },
      { id: 'story', label: 'Story' },
    ],
    insight: 'This is a projection into the future, not a direct signal in the present.',
  },
];

export const LATER_BOX_ROUNDS: RoundChoice[] = [
  {
    id: 'lb-1',
    prompt: 'The stove is still on.',
    correctOptionId: 'now',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Immediate physical risk belongs in the now bucket.',
  },
  {
    id: 'lb-2',
    prompt: 'Plan the trip that happens next month.',
    correctOptionId: 'later',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Useful, but not urgent. Put it somewhere structured instead of carrying it all day.',
  },
  {
    id: 'lb-3',
    prompt: 'Replay the awkward joke from last week again.',
    correctOptionId: 'release',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Rehearsing a closed moment rarely needs more airtime.',
  },
  {
    id: 'lb-4',
    prompt: 'Pay the bill due today.',
    correctOptionId: 'now',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'This one has a real time boundary, so it belongs in the present action lane.',
  },
  {
    id: 'lb-5',
    prompt: 'Write down the idea for that article.',
    correctOptionId: 'later',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Capture it and revisit it, but it does not need to dominate this moment.',
  },
  {
    id: 'lb-6',
    prompt: 'Figure out whether everyone noticed my hesitation.',
    correctOptionId: 'release',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'This is mental surveillance, not an actionable task.',
  },
  {
    id: 'lb-7',
    prompt: 'Drink water and eat lunch.',
    correctOptionId: 'now',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Basic regulation often belongs in the now bucket before more thinking does.',
  },
  {
    id: 'lb-8',
    prompt: 'Make a list for tomorrow morning.',
    correctOptionId: 'later',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Useful to schedule, not useful to carry in loops right now.',
  },
  {
    id: 'lb-9',
    prompt: 'Imagine every possible version of tomorrow’s conversation.',
    correctOptionId: 'release',
    options: [
      { id: 'now', label: 'Now' },
      { id: 'later', label: 'Later' },
      { id: 'release', label: 'Release' },
    ],
    insight: 'Forecast spirals feel productive, but usually belong in release.',
  },
];

export const LOOP_BREAKER_ROUNDS: RoundChoice[] = [
  {
    id: 'loop-1',
    context: 'I keep replaying a critical comment from the meeting.',
    prompt: 'What breaks the loop best?',
    correctOptionId: 'name-loop',
    options: [
      { id: 'scan-more', label: 'Search memory for more proof that I am failing' },
      { id: 'name-loop', label: 'Name the loop and return to one concrete next task' },
      { id: 'build-case', label: 'Build a full case against myself so I can learn from it' },
    ],
    insight: 'The exit is a change of frame and action, not a better spiral.',
  },
  {
    id: 'loop-2',
    context: 'I cannot stop scanning a text for hidden meaning.',
    prompt: 'What helps most?',
    correctOptionId: 'read-what-is-there',
    options: [
      { id: 'read-twelve', label: 'Read it twelve more times until the tone is clear' },
      { id: 'read-what-is-there', label: 'Write down what is actually there, then stop' },
      { id: 'prepare-worst', label: 'Assume the worst so I am emotionally ready' },
    ],
    insight: 'Concrete signal plus a stop point weakens the loop.',
  },
  {
    id: 'loop-3',
    context: 'My mind keeps rehearsing an argument that has not happened yet.',
    prompt: 'What interrupts it?',
    correctOptionId: 'schedule-prep',
    options: [
      { id: 'perfect-script', label: 'Keep refining the perfect script in my head' },
      { id: 'schedule-prep', label: 'Set a short prep window later and come back to now' },
      { id: 'stay-activated', label: 'Stay activated so I do not get caught off guard' },
    ],
    insight: 'Structure beats rumination when the loop is future-based.',
  },
  {
    id: 'loop-4',
    context: 'I keep replaying a social mistake from yesterday.',
    prompt: 'Which move widens space?',
    correctOptionId: 'take-lesson',
    options: [
      { id: 'relive', label: 'Relive it until I feel punished enough' },
      { id: 'take-lesson', label: 'Take one lesson from it and stop paying interest' },
      { id: 'generalize', label: 'Use it as proof that I always ruin connection' },
    ],
    insight: 'One lesson is useful. Endless punishment is just loop fuel.',
  },
  {
    id: 'loop-5',
    context: 'I keep asking whether I feel calm enough yet.',
    prompt: 'What breaks that meta-loop?',
    correctOptionId: 'shift-attention',
    options: [
      { id: 'measure-more', label: 'Measure my internal state every few seconds' },
      { id: 'shift-attention', label: 'Shift attention to one external anchor for a while' },
      { id: 'force-calm', label: 'Demand calm harder so I can move on' },
    ],
    insight: 'Obsessing over whether the loop is gone is often just the loop in disguise.',
  },
  {
    id: 'loop-6',
    context: 'I am stuck trying to decide what someone really meant.',
    prompt: 'Which move helps most?',
    correctOptionId: 'hold-ambiguity',
    options: [
      { id: 'decode-perfectly', label: 'Decode it perfectly before I do anything else' },
      { id: 'hold-ambiguity', label: 'Hold the ambiguity and act on what is actually known' },
      { id: 'catastrophize', label: 'Assume the harshest meaning so I can protect myself' },
    ],
    insight: 'Ambiguity tolerance often breaks the loop faster than certainty-hunting.',
  },
  {
    id: 'loop-7',
    context: 'I am mentally cross-examining myself after a small error.',
    prompt: 'What exits the spiral?',
    correctOptionId: 'repair-and-move',
    options: [
      { id: 'interrogate', label: 'Interrogate every detail until I feel safe' },
      { id: 'repair-and-move', label: 'Make the needed repair and stop litigating' },
      { id: 'expand-error', label: 'Expand the error into a verdict on my character' },
    ],
    insight: 'Repair is action. Self-trial is loop maintenance.',
  },
  {
    id: 'loop-8',
    context: 'My brain keeps saying I need one more answer before I can rest.',
    prompt: 'What is the stronger move?',
    correctOptionId: 'set-stop-line',
    options: [
      { id: 'one-more-answer', label: 'Give the mind one more answer' },
      { id: 'set-stop-line', label: 'Set a stop line and let unfinishedness exist' },
      { id: 'panic-solve', label: 'Panic-solve faster so the pressure finally leaves' },
    ],
    insight: 'Loops often promise relief after one more turn. The exit is the stop line.',
  },
];

export const WORLD_BUILDER_ROUNDS: RoundChoice[] = [
  {
    id: 'world-1',
    context: 'A friend cancels twice this month.',
    prompt: 'Which inner world best widens space?',
    correctOptionId: 'overloaded',
    options: [
      { id: 'disrespect', label: 'They are proving I do not matter to them' },
      { id: 'overloaded', label: 'They may be overloaded and embarrassed to keep disappointing people' },
      { id: 'make-chase', label: 'They want me to chase them to prove I care' },
    ],
    insight: 'The goal is not certainty. It is making room for a plausible world beyond your first projection.',
  },
  {
    id: 'world-2',
    context: 'A coworker sounds flat in a message.',
    prompt: 'Which world is most useful to consider?',
    correctOptionId: 'compressed',
    options: [
      { id: 'mad', label: 'They are obviously irritated with me' },
      { id: 'compressed', label: 'They may be compressed for time and sending only the essentials' },
      { id: 'testing', label: 'They are testing whether I can handle pressure' },
    ],
    insight: 'Compressed communication often says more about load than about relationship.',
  },
  {
    id: 'world-3',
    context: 'Someone interrupts you mid-sentence.',
    prompt: 'What world is worth checking first?',
    correctOptionId: 'urgent-thought',
    options: [
      { id: 'power-move', label: 'They are trying to establish dominance over me' },
      { id: 'urgent-thought', label: 'They may be anxious and afraid they will lose the thought if they wait' },
      { id: 'disrespect-me', label: 'They do not respect me as a person' },
    ],
    insight: 'A nervous or overloaded world often explains behavior that otherwise looks hostile.',
  },
  {
    id: 'world-4',
    context: 'A partner goes quiet after a long day.',
    prompt: 'Which world creates more room?',
    correctOptionId: 'spent',
    options: [
      { id: 'withdrawing', label: 'They are withdrawing affection from me' },
      { id: 'spent', label: 'They may be spent and have little language available right now' },
      { id: 'punishing', label: 'They are punishing me indirectly' },
    ],
    insight: 'Silence may be depletion before it is commentary.',
  },
  {
    id: 'world-5',
    context: 'A manager asks for revisions without much praise.',
    prompt: 'Which inner world best widens the frame?',
    correctOptionId: 'task-focus',
    options: [
      { id: 'disappointed', label: 'They are disappointed in me as a whole' },
      { id: 'task-focus', label: 'They may be task-focused and assuming the value is understood' },
      { id: 'looking-faults', label: 'They are looking for proof I am not ready' },
    ],
    insight: 'Some people operate in correction mode without realizing how it lands.',
  },
  {
    id: 'world-6',
    context: 'Someone forgets to respond to your good news.',
    prompt: 'What world is worth holding open?',
    correctOptionId: 'flooded',
    options: [
      { id: 'jealous', label: 'They are jealous and avoiding giving me joy' },
      { id: 'flooded', label: 'They may be flooded or distracted enough to miss the moment entirely' },
      { id: 'dont-care', label: 'They simply do not care about me' },
    ],
    insight: 'Missed responses often say more about load than about love.',
  },
  {
    id: 'world-7',
    context: 'A stranger cuts you off in line.',
    prompt: 'Which world helps most?',
    correctOptionId: 'narrowed',
    options: [
      { id: 'targeting', label: 'They saw me and chose to disrespect me personally' },
      { id: 'narrowed', label: 'They may be narrowed, rushed, or barely tracking other people right now' },
      { id: 'proof-world-bad', label: 'This proves people are selfish everywhere' },
    ],
    insight: 'A narrowed world can create blunt behavior without making you its center.',
  },
  {
    id: 'world-8',
    context: 'A friend gives short answers during a call.',
    prompt: 'Which world gives the most room?',
    correctOptionId: 'energy-low',
    options: [
      { id: 'bored', label: 'They are bored by me and just being polite' },
      { id: 'energy-low', label: 'Their energy may be low enough that speech is clipped even when care is present' },
      { id: 'ending-friendship', label: 'They are quietly ending the friendship' },
    ],
    insight: 'Low-energy communication is often a state issue, not a relationship verdict.',
  },
];

export const LEAP_SPOTTER_ROUNDS: RoundChoice[] = [
  {
    id: 'leap-1',
    context: 'She looked at her phone while I was talking, so...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'boring',
    options: [
      { id: 'phone', label: 'She looked at her phone' },
      { id: 'boring', label: 'I am boring her' },
      { id: 'jolt', label: 'I felt a jolt when it happened' },
    ],
    insight: 'The leap is where observation becomes certainty about hidden meaning.',
  },
  {
    id: 'leap-2',
    context: 'He sent "ok." Therefore...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'annoyed',
    options: [
      { id: 'short-reply', label: 'He sent a short reply' },
      { id: 'annoyed', label: 'He is annoyed with me' },
      { id: 'tight-chest', label: 'My chest tightened when I read it' },
    ],
    insight: 'Short reply is signal. Annoyance attribution is the leap.',
  },
  {
    id: 'leap-3',
    context: 'The room went quiet after I spoke, which means...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'badly',
    options: [
      { id: 'quiet', label: 'The room went quiet' },
      { id: 'badly', label: 'I landed badly and everyone noticed' },
      { id: 'heat-face', label: 'I felt heat in my face' },
    ],
    insight: 'Quiet is not yet a verdict.',
  },
  {
    id: 'leap-4',
    context: 'She did not wave back right away, so...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'upset',
    options: [
      { id: 'no-wave', label: 'She did not wave back right away' },
      { id: 'upset', label: 'She is upset with me' },
      { id: 'drop', label: 'I felt dropped for a moment' },
    ],
    insight: 'Feeling dropped is real. The leap is converting that feeling into certainty.',
  },
  {
    id: 'leap-5',
    context: 'My idea got pushback in the meeting, which proves...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'not-good',
    options: [
      { id: 'pushback', label: 'My idea got pushback' },
      { id: 'not-good', label: 'My thinking is not good enough' },
      { id: 'sad', label: 'I felt disappointed' },
    ],
    insight: 'Feedback on an idea is not proof of a whole-self verdict.',
  },
  {
    id: 'leap-6',
    context: 'He sounded distracted during the call, which means...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'not-care',
    options: [
      { id: 'distracted', label: 'He sounded distracted' },
      { id: 'not-care', label: 'He does not care about this conversation' },
      { id: 'lonely', label: 'I felt lonely during it' },
    ],
    insight: 'The leap is certainty about intent, not the fact of disconnection you felt.',
  },
  {
    id: 'leap-7',
    context: 'I made one mistake in the presentation, so...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'fraud',
    options: [
      { id: 'mistake', label: 'I made one mistake' },
      { id: 'fraud', label: 'I am a fraud' },
      { id: 'flush', label: 'I felt a flush of panic' },
    ],
    insight: 'One event becomes a whole identity through the leap.',
  },
  {
    id: 'leap-8',
    context: 'They have not answered yet, therefore...',
    prompt: 'Which option is the leap?',
    correctOptionId: 'bad-news',
    options: [
      { id: 'not-answered', label: 'They have not answered yet' },
      { id: 'bad-news', label: 'Bad news is coming' },
      { id: 'restless', label: 'I feel restless waiting' },
    ],
    insight: 'Waiting is signal. Doom-certainty is the leap.',
  },
];

export const GROUNDED_REPLY_ROUNDS: RoundChoice[] = [
  {
    id: 'gr-1',
    context: 'I blanked during the call. My mind says: "I am hopeless."',
    prompt: 'Which reply is most grounded?',
    correctOptionId: 'recoverable',
    options: [
      { id: 'agree', label: 'Yes. I ruin everything when it matters.' },
      { id: 'recoverable', label: 'That was imperfect and recoverable. I can note one adjustment for next time.' },
      { id: 'never-again', label: 'I should never speak up again until I am flawless.' },
    ],
    insight: 'Grounded does not mean sugarcoated. It means usable.',
  },
  {
    id: 'gr-2',
    context: 'I feel activated and want to call myself ridiculous.',
    prompt: 'Which reply helps most?',
    correctOptionId: 'activation',
    options: [
      { id: 'ridiculous', label: 'I need to stop being ridiculous immediately.' },
      { id: 'activation', label: 'I am activated right now. I can slow down before deciding what this means.' },
      { id: 'shame-hard', label: 'More shame will probably force me into control.' },
    ],
    insight: 'Naming the state is steadier than attacking the self.',
  },
  {
    id: 'gr-3',
    context: 'A task feels messy and my mind says I am failing.',
    prompt: 'Choose the stronger reply.',
    correctOptionId: 'messy-not-verdict',
    options: [
      { id: 'verdict-true', label: 'That verdict is probably true, so I should spiral now.' },
      { id: 'messy-not-verdict', label: 'Messy does not equal doomed. I can take the next clean step.' },
      { id: 'quit-totally', label: 'If it is not elegant already, I should quit.' },
    ],
    insight: 'Grounded language creates motion without pretending things are easy.',
  },
  {
    id: 'gr-4',
    context: 'I feel left out and my mind wants to say nobody wants me here.',
    prompt: 'Which reply is more grounded?',
    correctOptionId: 'feeling-real',
    options: [
      { id: 'nobody', label: 'That is right. Nobody wants me here.' },
      { id: 'feeling-real', label: 'Feeling left out is real. The meaning I am giving it may not be complete.' },
      { id: 'punish-self', label: 'I should punish myself for being this needy.' },
    ],
    insight: 'A grounded reply honors the feeling without turning it into a total worldview.',
  },
  {
    id: 'gr-5',
    context: 'I made progress but my mind keeps dismissing it.',
    prompt: 'Choose the healthier reply.',
    correctOptionId: 'count-progress',
    options: [
      { id: 'not-enough', label: 'If it is not perfect, it does not count.' },
      { id: 'count-progress', label: 'Partial progress still counts, and I can build from it.' },
      { id: 'raise-bar', label: 'The best move is to raise the bar until I feel bad again.' },
    ],
    insight: 'Grounded replies let evidence in instead of moving the goalpost.',
  },
  {
    id: 'gr-6',
    context: 'I am overwhelmed and my mind says I should already be above this.',
    prompt: 'Which reply is most usable?',
    correctOptionId: 'state-first',
    options: [
      { id: 'above-this', label: 'Yes. This state means I am behind in life.' },
      { id: 'state-first', label: 'Overwhelm is a state, not a biography. Regulation first, conclusions later.' },
      { id: 'double-down', label: 'The answer is to think harder until the feeling disappears.' },
    ],
    insight: 'State-based language creates a path forward.',
  },
  {
    id: 'gr-7',
    context: 'I want to call myself weak for needing rest.',
    prompt: 'Which reply is grounded?',
    correctOptionId: 'rest-signal',
    options: [
      { id: 'weak', label: 'Need for rest proves I am weak.' },
      { id: 'rest-signal', label: 'Need for rest is a signal about capacity, not a moral failure.' },
      { id: 'ignore', label: 'The only strong move is to ignore the body entirely.' },
    ],
    insight: 'Signals from the body are information, not indictments.',
  },
  {
    id: 'gr-8',
    context: 'I keep thinking I should have handled everything better.',
    prompt: 'Choose the better reply.',
    correctOptionId: 'review-specific',
    options: [
      { id: 'never-enough', label: 'That proves I am never enough.' },
      { id: 'review-specific', label: 'I can review one specific thing to improve without turning it into a global verdict.' },
      { id: 'ruminate-all-night', label: 'I should keep replaying it until I feel fully corrected.' },
    ],
    insight: 'Specific review helps. Global verdicts freeze.',
  },
];

export const HOLD_SPACE_ROUNDS: HoldSpaceRound[] = [
  {
    id: 'hs-1',
    scenario: 'Someone says, "Can we talk later?" and your mind surges.',
    waitMs: 2600,
    correctOptionId: 'pause-data',
    options: [
      { id: 'panic-text', label: 'Send five messages demanding clarity right now' },
      { id: 'pause-data', label: 'Pause, note the activation, and wait for actual data' },
      { id: 'decide-ending', label: 'Decide the relationship is ending before more information arrives' },
    ],
    insight: 'The pause creates room for reality to arrive before the story hardens.',
  },
  {
    id: 'hs-2',
    scenario: 'A colleague sounds short with you and you feel the urge to defend yourself.',
    waitMs: 2400,
    correctOptionId: 'stay-curious',
    options: [
      { id: 'defend-fast', label: 'Defend yourself immediately before the moment gets worse' },
      { id: 'stay-curious', label: 'Stay curious for a beat and ask one clarifying question' },
      { id: 'attack-back', label: 'Mirror the sharpness so they know you felt it' },
    ],
    insight: 'Space makes curiosity available.',
  },
  {
    id: 'hs-3',
    scenario: 'An awkward silence lands after you share something vulnerable.',
    waitMs: 2800,
    correctOptionId: 'let-silence-breathe',
    options: [
      { id: 'fill-now', label: 'Fill the silence immediately so nobody feels it' },
      { id: 'let-silence-breathe', label: 'Let the silence breathe before deciding what it means' },
      { id: 'self-erase', label: 'Take it back and act like you never said it' },
    ],
    insight: 'Not every silence needs immediate interpretation.',
  },
  {
    id: 'hs-4',
    scenario: 'You notice a spike of inner criticism right after a mistake.',
    waitMs: 2300,
    correctOptionId: 'hold-wave',
    options: [
      { id: 'pile-on', label: 'Pile on so you do not make the mistake again' },
      { id: 'hold-wave', label: 'Hold the wave, then choose one constructive repair' },
      { id: 'globalize', label: 'Use it as proof that you are fundamentally broken' },
    ],
    insight: 'Repair comes after the wave, not from feeding it.',
  },
  {
    id: 'hs-5',
    scenario: 'A loved one sounds upset and you feel pressure to fix everything immediately.',
    waitMs: 3000,
    correctOptionId: 'stay-present',
    options: [
      { id: 'solve-all', label: 'Jump into solving before you fully hear them' },
      { id: 'stay-present', label: 'Stay present long enough to understand before solving' },
      { id: 'make-about-me', label: 'Turn it into panic about what this says about you' },
    ],
    insight: 'Holding space means staying present without rushing to erase discomfort.',
  },
];

export const ANCHOR_HUNT_ROUNDS: AnchorRound[] = [
  {
    id: 'anchor-1',
    prompt: 'Find the anchors that belong to direct sensory reality.',
    hint: 'Choose three anchors.',
    targets: ['feet on floor', 'air at nose', 'back on chair'],
    distractors: ['they are judging me', 'fix this now', 'say something perfect', 'what if it gets worse', 'I cannot handle this', 'they know I am off'],
    insight: 'Anchors are concrete. Noise tries to pull you back into prediction and self-evaluation.',
  },
  {
    id: 'anchor-2',
    prompt: 'Find the anchors that help you come back into the room.',
    hint: 'Choose three anchors.',
    targets: ['light on wall', 'temperature in hands', 'sound of vent'],
    distractors: ['everyone noticed', 'make it stop', 'I am behind', 'this always happens', 'say the perfect thing', 'prove you are okay'],
    insight: 'The body and room are often available even when the mind is loud.',
  },
  {
    id: 'anchor-3',
    prompt: 'Pick the anchors, not the thought-cloud.',
    hint: 'Choose three anchors.',
    targets: ['weight in legs', 'fabric on skin', 'color of the desk'],
    distractors: ['they are pulling away', 'I must explain myself', 'something bad is coming', 'I am too much', 'do not let them see this', 'solve everything now'],
    insight: 'You do not need to win against the whole cloud. Just re-enter what is concrete.',
  },
];

export const RESET_SEQUENCE_ROUNDS: SequenceRound[] = [
  {
    id: 'seq-1',
    title: 'After a trigger',
    sequence: ['Notice', 'Name', 'Soften', 'Choose'],
    distractors: ['Rush', 'Prove'],
    insight: 'The sequence widens space before action.',
  },
  {
    id: 'seq-2',
    title: 'When story takes over',
    sequence: ['Signal', 'Story', 'Space', 'Next step'],
    distractors: ['Certainty', 'Spiral'],
    insight: 'Separating signal from story is part of the reset.',
  },
  {
    id: 'seq-3',
    title: 'Before replying',
    sequence: ['Pause', 'Breathe', 'Clarify', 'Respond'],
    distractors: ['Attack', 'Defend'],
    insight: 'Response quality changes when pause and clarification come first.',
  },
  {
    id: 'seq-4',
    title: 'When urgency spikes',
    sequence: ['Slow', 'Sort', 'Schedule', 'Return'],
    distractors: ['Catastrophize', 'Freeze'],
    insight: 'Urgency often loses force when it gets structure.',
  },
  {
    id: 'seq-5',
    title: 'With another person',
    sequence: ['Listen', 'Imagine world', 'Check signal', 'Answer'],
    distractors: ['Project', 'Win'],
    insight: 'Perspective and signal-checking reduce projection.',
  },
  {
    id: 'seq-6',
    title: 'After self-attack',
    sequence: ['Hear it', 'Ground', 'Reframe', 'Act'],
    distractors: ['Punish', 'Collapse'],
    insight: 'The reset is designed to move you back into usable action.',
  },
];

export const STEADY_BEAT_INTERVALS = [1250, 1350, 1450, 1550, 1650, 1700, 1750, 1800, 1850, 1900];

export function getGameById(id: string) {
  return GAMES.find(game => game.id === id);
}

export function getGamesForConcept(conceptId: string) {
  return GAMES.filter(game => game.conceptIds.includes(conceptId));
}

export function getFeaturedGame(date = new Date()) {
  const seed = date.getFullYear() * 1000 + (date.getMonth() + 1) * 50 + date.getDate();
  return GAMES[seed % GAMES.length];
}
