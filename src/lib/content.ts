import type { DepthLevel } from './db';

export interface ConceptContent {
  intuition: string;
  structure: string;
  rigor: string;
}

export interface Concept {
  id: string;
  title: string;
  subtitle: string;
  chapter: number;
  order: number;
  icon: string;
  color: string;
  content: ConceptContent;
  keyQuote?: string;
  prerequisites: string[];
  relatedSimulations: string[];
  plannerPrompt: string;
}

export interface PathwayStep {
  id: string;
  conceptId: string;
  title: string;
  instruction: string;
  reflectionPrompt?: string;
  simulationId?: string;
}

export interface Pathway {
  id: string;
  title: string;
  description: string;
  icon: string;
  steps: PathwayStep[];
  estimatedMinutes: number;
}

export interface SimulationDef {
  id: string;
  title: string;
  subtitle: string;
  conceptId: string;
  icon: string;
  description: string;
  purpose: string;
}

export const CONCEPTS: Concept[] = [
  {
    id: 'meaning-vs-happening',
    title: 'Meaning vs Happening',
    subtitle: 'The line through all of existence',
    chapter: 1,
    order: 1,
    icon: '⚡',
    color: 'from-violet-500 to-blue-500',
    content: {
      intuition: `Imagine everything you've ever seen, heard, thought, or felt. All of that is meaning — your mind made it.\n\nNow imagine everything that goes on whether you notice it or not. That's happening.\n\nHere's the surprising part: you've never experienced happening directly. Everything you know about "out there" is something your mind built "in here."\n\nThat doesn't mean the world isn't real. It means what you experience is your mind's version of it.\n\nWhy does this matter? Because when two people see the same event differently, neither one is broken. They're each building meaning from the same happening — and meaning is always personal.`,
      structure: `Natural Reality draws a fundamental line through existence. On one side lies **meaning** — everything the mind generates: images, sounds, thoughts, feelings, inferences. On the other side lies **happening** — causation that continues whether you describe it or not.\n\nYou participate in happening. You move, interact, affect things. But you only ever experience meaning.\n\nConsider a coffee cup. Light reflecting from it reaches your eyes as electrical signals. Your mind converts those signals into a visual image: shape, color, steam. That image feels like the cup. But in the causal world, the cup is molecular processes and atomic interactions — none of which carry the image you perceive.\n\nTwo things exist at once: your experience of a cup, and the happening that gives rise to it. They belong to different categories and never become each other.\n\nThis distinction resolves persistent paradoxes. The chicken-and-egg question treats our idea of causation as if it were causation itself. The Ship of Theseus treats our idea of identity as if identity resides in the wood. In each case, we've taken our interpretation and mistaken it for the thing.`,
      rigor: `Natural Reality establishes two orthogonal domains. The **Interpretive Domain** (Red Space) encompasses all meaning: sensation, thought, memory, emotion, inference — everything the mind generates through its constructive process. The **Causation Domain** (Blue Space) encompasses all happening: interactions, processes, propagation — causal events that continue independent of observation.\n\nThese domains relate as perpendicular axes meeting at the **boundary** where causation triggers interpretation through induction, and where interpretation feeds behavior back into the causal world. They influence each other without mixing. As the framework states: "Causation carries happening. Interpretation creates meaning."\n\nThe mind has no direct access to Blue Space. Every observation, measurement, or certainty exists within Red Space. Even our most rigorous scientific descriptions are meaning-versions built from signals that crossed the boundary through induction.\n\nThis orthogonality dissolves classical paradoxes by revealing their common structure: each paradox emerges from treating a Red Space construction (mental model) as a Blue Space entity (the causal process itself). The chicken-and-egg paradox treats our interpretive model of linear reproduction as if it were the causal feedback loop. The Ship of Theseus treats our meaning-category of "identity" as if it were a property residing in physical material.\n\n"We can't step outside interpretation to check our work against happening, so 'Is this certainly true?' gives way to 'Does this hold up?'"`
    },
    keyQuote: 'Draw a line through all of existence. On the inside lies meaning, on the outside, happening.',
    prerequisites: [],
    relatedSimulations: ['meaning-happening-separator', 'red-blue-translator'],
    plannerPrompt: 'Today, notice one moment where you confused your interpretation with what happened. What were the signals? What did your mind add?',
  },
  {
    id: 'red-blue-space',
    title: 'Red Space & Blue Space',
    subtitle: 'Where meaning lives and where causation occurs',
    chapter: 1,
    order: 2,
    icon: '🔴🔵',
    color: 'from-red-500 to-blue-600',
    content: {
      intuition: `Think of two rooms. In the Red Room, everything you see, feel, think, and remember lives. It's your entire inner world.\n\nThe Blue Room is where things actually interact — atoms bumping, signals traveling, processes running. You've never been inside the Blue Room. You can't. You only know about it through what your Red Room builds from the signals that reach you.\n\nThe key insight: these two rooms aren't the same kind of place. They run on completely different rules. The Red Room is about meaning. The Blue Room is about causation. They influence each other, but they never become each other.\n\nWhen someone walks past you without making eye contact, the walking happens in the Blue Room. But "rudeness," "shyness," or "they're in a hurry" — those live entirely in your Red Room.`,
      structure: `In Natural Reality, **Red Space** is the Interpretive Domain — where meaning is produced and handled. Sensation, thought, memory, and emotion all exist here, built from within the mind.\n\n**Blue Space** is the Causation Domain — where interactions take place, processes affect each other, and actions propagate through the world. These causal events continue whether you notice them or not.\n\nThe domains relate like perpendicular axes on a map. They meet while staying distinct. The Blue Space continues on its own terms. Red Spaces respond according to their own interpretations.\n\nA person walks quickly past without eye contact. In the Blue Space: locomotion, photons, neural signals. In one Red Space: "They're rude." In another: "They're shy." In a third: "They're in a hurry." The walking behavior stays the same. Each mind creates its own meaning from identical signals.\n\nExperience feels immediate because your mind responds to real events. But what you experience is your mind's interpretation — not the event itself. The Yellow Boundary marks the interface where causation triggers interpretation and interpretation feeds behavior back into the causal world.`,
      rigor: `Red Space and Blue Space name the two orthogonal domains of Natural Reality.\n\n**Blue Space** (Causation Domain): Where processes interact independently of interpretation. Pure happening occurs here — interactions, propagation, causal sequences. The Blue Space is unobserved directly; it carries no images, no meaning, no experience in the sense we use those terms.\n\n**Red Space** (Interpretive Domain): Where meaning is produced. Each mind maintains its own Red Space — a complete internal world generated through the constructive process of interpretation. What enters Red Space arrives through **induction** across the **Yellow Boundary**, where causal signals trigger interpretive construction.\n\nThe relationship is orthogonal: the domains meet but operate on different axes, like perpendicular lines. "They connect without becoming each other." Rotating the Red Space 90 degrees relative to the Blue (as shown in the paper's Figure 3) acknowledges that the mind never accesses happening — what it works with is a qualitatively different reality.\n\nThis creates a continuous loop: signal from Blue Space reaches the boundary → mind responds → interpretation forms in Red Space → decision becomes behavior → behavior re-enters Blue Space as a new causal process. "Interpretation and causation remain orthogonal while staying continuously linked through this process."\n\nCritically, agreement between minds reflects alignment of independent Red Spaces — not shared access to Blue Space truth.`
    },
    keyQuote: 'The Blue Space is where causation occurs. Red Space is where meaning lives. They meet while staying distinct.',
    prerequisites: ['meaning-vs-happening'],
    relatedSimulations: ['red-blue-translator', 'blindfold-demo'],
    plannerPrompt: 'Choose a moment from today. Separate: what belongs to the Blue Space (signals, events) and what your Red Space built from those signals.',
  },
  {
    id: 'the-blindfold',
    title: 'The Blindfold',
    subtitle: 'The mind forgets it\'s interpreting',
    chapter: 1,
    order: 3,
    icon: '🎭',
    color: 'from-amber-500 to-orange-600',
    content: {
      intuition: `Right now, you're seeing this screen. It feels like you're looking directly at something real and solid.\n\nBut what's actually happening is remarkable: light is hitting your eyes, electrical signals are traveling through your nervous system, and your mind is building an image from those signals. The image feels like the screen. It's not the screen — it's your mind's construction.\n\nYou never notice the construction. It's seamless. Instant. The mind is so good at this that its work becomes invisible.\n\nThat invisibility is the blindfold.\n\nThe mind is a map that forgets it's a map. You experience the map and take it to be the territory. Not because you're foolish — because the map-making is that good.\n\nThis matters because everything you're certain about — everything you've ever seen, every conclusion you've drawn — has passed through this invisible construction process.`,
      structure: `Experience builds inside the mind in response to signals. Light waves become color. Vibrations in air become music. Pressure on skin becomes touch.\n\nConstruction happens so seamlessly that it feels immediate and given. Once the mind produces an interpretation, that interpretation becomes your reality. The mental picture becomes what you see. The sound becomes the glass clinking. The story you tell about why something happened becomes the cause.\n\nThe **blindfold** is this: the mind forgets it's interpreting. The construction never shows itself. The mind works so well that our internal worlds align with happening well enough to function without question.\n\nThe blindfold matters because what we take as "the world" exists only inside the mind. You don't experience "my visual interpretation of text on a screen." You experience text on a screen. The construction hides while the result feels direct and real.\n\nThe blindfold exists because the mind can only access the inside of its boundary. Everything beyond it arrives through induction — and the process of induction is itself invisible.\n\nOver a lifetime, we forget our own construction because we no longer need to reference it. The blindfold allows us to build a world that works without needing to see the one it comes from.`,
      rigor: `The blindfold names a structural property of the interpretive process: the mind's constructive activity is inaccessible to the mind's own observation. The inductive transformation that converts causal signals into meaningful experience operates below the threshold of awareness.\n\nThis is not a failure or deficiency. It is a consequence of the boundary architecture: the mind can only access the inside of its boundary. The process by which Red Space constructions arise from Blue Space interactions is itself a Blue Space process — and therefore unobservable from within Red Space.\n\nThe practical consequence is that the model doesn't announce itself. "You don't experience 'my visual interpretation of text on a screen.' You experience text on a screen." The construction produces a result that feels direct, immediate, and unmediated. The map-territory distinction collapses experientially even when it holds structurally.\n\nThe blindfold has compounding effects: the mind "operates by detecting and resolving contradictions," but it does so using its own models. When existing logic absorbs a new input before the contradiction can register, the blindfold prevents reorganization. "The mind fixes meaning instantly using existing models. That efficiency causes unfamiliar concepts to be absorbed too quickly, quieting contradictions before they can trigger reorganization."\n\nRecognizing the blindfold is paradoxical: you cannot observe the construction process from inside the construction. But you can observe its consequences — particularly in paradox, dissonance, and the gap between your experience and another person's.`
    },
    keyQuote: 'The mind is a map that forgets it\'s a map.',
    prerequisites: ['red-blue-space'],
    relatedSimulations: ['blindfold-demo'],
    plannerPrompt: 'Identify one assumption you\'re making today that might be a construction, not a fact. What would change if the map isn\'t the territory?',
  },
  {
    id: 'parallel-minds',
    title: 'Parallel Minds',
    subtitle: 'Each mind builds its own world',
    chapter: 1,
    order: 4,
    icon: '👥',
    color: 'from-emerald-500 to-teal-600',
    content: {
      intuition: `When you and another person witness the same event, you might assume you're seeing the same thing. You're not.\n\nEach of you builds your own version from the signals that reach you. Your version feels complete and obvious — and so does theirs.\n\nThis isn't about having different "opinions." It's about having different internal worlds. Each world makes perfect sense from the inside. Neither is wrong. Neither is broken. They're parallel.\n\nWhen someone acts in a way that makes no sense to you, you're not seeing their world. You're seeing your construction of them — which is part of your world, not theirs.\n\nThe question that changes everything: instead of "Why would they do this?" ask "What world would make this make sense?"`,
      structure: `Each mind engages with the Blue Space while creating and maintaining its own Red Space. Two people may witness the same Blue Space event but create entirely different Red Space meanings.\n\nWhen people interact, each responds according to their own internal logic. One person speaks, the other listens, and each creates meaning from the exchange independently. "Communication" happens through signals in the Blue Space. **Meaning never travels between Red Spaces.**\n\nAgreement reflects alignment between independent Red Spaces. Disagreement shows approaches following different logic, each complete within its own framework.\n\nThis explains dissonance: when one person can't grasp how another reached their conclusion, each person has built meaning from the same event using their own logic. One sees offense, another sees humor. The same words, the same actions, the same moment produce completely different meanings.\n\nWe expect other minds to work like ours. When someone acts in ways our model can't explain, we face the same kind of loop as any paradox. The instinct is to explain the other person. Don't. What you're reacting to is your construction of them.\n\n"They're operating from a world you can't see, following logic that makes sense from inside it. Ask instead: what world would make this make sense?"`,
      rigor: `The parallel architecture of Red Spaces is a structural consequence of the boundary model. Each mind maintains its own interpretive domain, bounded by its own Yellow Boundary, engaging with a shared but unobservable Blue Space.\n\nCritically, misunderstandings do not require errors. "The parallel nature of each person's Red Space is enough." Communication operates through signals in the Blue Space — physical events that cross each mind's boundary independently. Each mind applies its own inductive transformation to these signals, producing its own Red Space construction. The resulting meanings are structurally independent even when the triggering signals are identical.\n\n"With sustained interaction, approaches grow more aligned between minds, while each continues operating within its own Red Space." Alignment is convergence, not merger — the Red Spaces remain distinct.\n\nDissonance navigation follows from this architecture. When dissonance appears between minds, the instinct is to explain the other person through your own construction — but what you're reacting to is your Red Space model of them, not their actual Red Space. The framework prescribes a different move: "What world would make this make sense?" This question reverses the projection by attempting to reconstruct the other person's coherent internal logic rather than explaining their behavior through yours.\n\n"Loneliness is expecting to be met where you are. Connection begins when you stop responding to your projection and start responding to the process you know is there."`
    },
    keyQuote: 'Communication happens through signals in the Blue Space. Meaning never travels between Red Spaces.',
    prerequisites: ['the-blindfold'],
    relatedSimulations: ['parallel-minds-sim', 'conflict-studio'],
    plannerPrompt: 'Before your next important conversation, pause and ask: what world is this person operating from? What would make their behavior make sense?',
  },
  {
    id: 'paradox-as-signal',
    title: 'Paradox as Signal',
    subtitle: 'Where logic breaks down, understanding begins',
    chapter: 1,
    order: 5,
    icon: '🔄',
    color: 'from-purple-500 to-pink-500',
    content: {
      intuition: `Paradoxes feel like traps — problems with no solution. Most people avoid them.\n\nBut what if they're not traps? What if they're signals?\n\nEvery paradox marks a spot where you've treated your mental model as if it were reality itself. The chicken-and-egg problem exists because we picture causation as a line when it's actually a loop. The Ship of Theseus is confusing because we treat "identity" as if it lives in the wood, when it actually lives in our minds.\n\nParadoxes aren't failures of logic. They're the mind showing you its own edges.\n\nThe same thing happens between people. When someone's behavior makes absolutely no sense to you, you've hit a paradox — the edge of your model of them. That's not a dead end. It's an invitation to see the boundary of your own construction.`,
      structure: `Paradox is the ordinary condition of a mind at work. "A paradox appears whenever there's a gap between what you expect and what you encounter."\n\nAll paradoxes share the same structure: they emerge from mixing the categories of meaning and happening. We build interpretations, forget we built them, then treat them as properties of the external world. When those interpretations conflict, we experience paradox.\n\nThe chicken-and-egg paradox treats our interpretive model of linear reproduction as if it were the causal process. The Ship of Theseus treats our concept of identity as if it were a physical property. Zeno's paradox treats our mathematical model of space as if it were space itself.\n\nThe same mechanism operates between people. When someone acts in ways you can't explain, you face a paradox at the boundary of your model of them. The gap between what you expected and what you observed creates the same kind of tension.\n\nParadoxes mark boundaries. They show where we've taken our interpretation of the outside and mistaken it for the outside. Recognizing this doesn't make paradoxes trivial — it makes them useful. They become instruments for seeing how your mind constructs reality.`,
      rigor: `Within the Natural Reality framework, paradox is a structural consequence of the blindfold operating across the meaning-happening boundary. When the mind's constructive process is invisible to itself, the products of construction are experienced as properties of the world rather than properties of the interpretation.\n\nParadoxes emerge at three scales:\n\n**Classical paradoxes**: Category errors where a Red Space construction (mental model) is treated as a Blue Space entity (causal process). Resolution involves separating the domains — recognizing that "our idea of causation" is not causation, that "our idea of identity" is not a physical property.\n\n**Scientific paradoxes**: Wave-particle duality, for instance, arises from two Red Space models (wave description, particle description) that each work within their domain but contradict when combined. The contradiction marks the boundary of each model, not a contradiction in Blue Space processes.\n\n**Interpersonal paradoxes**: When another person's behavior is inexplicable from your model, the paradox marks the boundary of your Red Space construction of them. The resolution isn't to explain them through your framework but to investigate what coherent Red Space would produce their behavior.\n\nParadox also drives mental reorganization. When contradictions accumulate past a threshold, the mind's existing logic cannot accommodate them, and reorganization occurs. "Every reorganization happened when contradictions accumulated past some threshold, when maintaining the current response cost more than letting it reorganize." Small paradoxes adjust quickly. Identity-level paradoxes can trigger fundamental restructuring.`
    },
    keyQuote: 'Paradoxes mark boundaries. They show where we\'ve taken our interpretation of the outside and mistaken it for the outside.',
    prerequisites: ['parallel-minds'],
    relatedSimulations: ['paradox-lab'],
    plannerPrompt: 'Notice a paradox this week — a situation where something doesn\'t add up. Ask: am I treating my map as the territory?',
  },
  {
    id: 'layers-of-mind',
    title: 'Layers of the Mind',
    subtitle: 'Base, General Reality, and Self-Reality',
    chapter: 2,
    order: 6,
    icon: '🏔️',
    color: 'from-sky-500 to-indigo-600',
    content: {
      intuition: `Your mind doesn't work as one thing. It runs in layers — like floors of a building, each handling different kinds of meaning.\n\nThe ground floor handles what you perceive and how your body moves. Sights, sounds, physical sensations.\n\nThe middle floor handles what you know and expect about the world. Rules, patterns, how things work.\n\nThe top floor handles who you are — your identity, your deepest beliefs, what matters to you personally.\n\nThese floors don't always agree. You might know something is true (middle floor) but feel unable to accept it (top floor). You might see something clearly (ground floor) but have no framework to understand it (middle floor).\n\nWhen two floors conflict, you feel it as tension, confusion, or that nagging sense that something doesn't add up. That tension is where growth happens.`,
      structure: `Every moment, you monitor what's happening and compare it to what you know, filtering through what matters. These responses happen together but follow different rules. They belong to different layers of your internal construction.\n\n**Base Layer**: The realm of perception and movement. Raw causal input and mechanical actions — what enters through the senses and how the body responds.\n\n**General Reality**: Handles most things we know and reason about. Learned patterns, abstract rules, and expectations about how the world works. This is "the version of the world you quietly expect everyone shares, though it exists only as an assumption inside each mind."\n\n**Self-Reality**: Contains meaning of emotional significance and attachment. Where you organize identity and belief — what you take to be true about yourself.\n\nThree types of paradox develop between these layers:\n\n① **Base ↔ General Reality**: Mistaking an interpretation for a causal event. Confusing the map for the territory.\n\n② **General Reality ↔ Self-Reality**: Knowing the right thing to do but being unable to do it because it threatens identity.\n\n③ **Base ↔ Self-Reality**: The world has changed, but you continue holding an earlier interpretation that's tied to who you are.`,
      rigor: `The layered architecture of meaning represents a structural decomposition of the Interpretive Domain within a single mind. Each layer applies different interpretive rules to the same incoming signals, producing distinct and potentially contradictory meanings simultaneously.\n\n**Base Layer**: Perception and motor response. The closest interpretive layer to the boundary — it handles the inductive transformation of causal signals into experiential content and the translation of intention into behavior re-entering the Blue Space.\n\n**General Reality Layer**: Abstract reasoning and pattern recognition. This layer holds the "version of the world you quietly expect everyone shares" — learned rules, expectations, models. Each person's General Reality is unique, though it operates under the assumption of universality.\n\n**Self-Reality Layer**: Identity-critical meaning. Attachments, core beliefs, existential commitments. This layer organizes "what you take to be true about yourself" and carries the highest reorganization cost.\n\nConflicts across layers produce three paradox types with escalating reorganization costs:\n\n① Base ↔ General: Expectation clashes with interpretation. Resolved through model adjustment — lowest cost.\n② General ↔ Self: Knowledge conflicts with identity-bound attachment. The person "agrees with the principle but not with what it would cost them." Requires perspective change.\n③ Base ↔ Self: Direct sensory reality contradicts identity-level meaning. Highest reorganization cost — existential-level restructuring.\n\nThe mind cannot perceive which layer produces a given response, nor can it observe causation directly. This blindfold across layers explains why "other people's problems stand out clearly while we're just living our own lives the best we can."`
    },
    keyQuote: 'Understanding how meaning differs from happening reveals the space between reaction and response, where agency exists.',
    prerequisites: ['paradox-as-signal'],
    relatedSimulations: ['interpretation-ladder'],
    plannerPrompt: 'Identify a current tension in your life. Which layers might be in conflict? What does each layer need?',
  },
  {
    id: 'reorganization',
    title: 'Reorganization & Change',
    subtitle: 'How contradiction drives transformation',
    chapter: 2,
    order: 7,
    icon: '🦋',
    color: 'from-rose-500 to-fuchsia-600',
    content: {
      intuition: `Change isn't about willpower. It's about accumulated pressure.\n\nEvery time you face a contradiction — something that doesn't fit how you see the world — a little tension builds. Most of the time, your mind adjusts quickly and the tension dissolves. But sometimes contradictions pile up.\n\nWhen the cost of maintaining your current way of seeing things exceeds the cost of changing it, something shifts. Not because you decided to change, but because the old approach couldn't hold anymore.\n\nThis is reorganization. It's how a toddler learns to share, how a teenager learns perspective-taking, how an adult learns that effort and connection follow different rules.\n\nSome people reorganize throughout their lives because they stay engaged with situations that generate contradictions. Others hold the same responses for decades by avoiding situations that would challenge them.\n\nA contradiction held long enough does its own work.`,
      structure: `The mind operates by detecting and resolving contradictions. Small ones adjust quickly. Larger ones create loops where you search for resolution. When existing logic can't resolve the gap, reorganization occurs.\n\nLearning happens through comparison of meaning — you compare what you expect with what you observe. When they don't match, change begins. Paradox starts that process.\n\nReorganization follows a threshold dynamic: "Every reorganization happened when contradictions accumulated past some threshold, when maintaining the current response cost more than letting it reorganize."\n\nResisting how you apply your logic changes the logic. "Apply it with more resistance and what surfaces looks nothing like what came before." Different resistance levels produce different outcomes — the same mechanism appears as different logic.\n\nMinds can avoid reorganization entirely. "Minimize situations that test your responses, retreat when contradictions start building, hold the same responses for decades by rarely facing situations where they break down."\n\nGrowing up happens through accumulated experience with sustained contradiction. "Some people at sixty respond to situations the same way they did at sixteen because they've spent forty years avoiding situations that would force reorganization."`,
      rigor: `Reorganization is the mind's structural response when accumulated contradictions exceed the threshold at which maintenance costs surpass reorganization costs.\n\nThe mechanism operates through the same paradox dynamics described across the three layers. When a contradiction between layers cannot be resolved by adjustment within the existing model, the model itself must restructure. The cost calculus involves:\n\n**Maintenance cost**: The ongoing strain of holding contradictory meanings simultaneously, suppressing dissonance, avoiding triggering situations.\n\n**Reorganization cost**: The identity-level disruption of restructuring core interpretive patterns. This cost is highest at the Self-Reality layer.\n\nReorganization is invisible from the outside during its critical phase — "Hard to study because change completes before surface behavior shows it." The observable shift is a consequence, not the event itself.\n\nThe threshold model connects to General Selection theory: when incoherence (Δ) — change orthogonal to the existing space's governing rule — accumulates past a critical point, entities emerge from their original space and begin interacting under new governing rules. Applied to minds: when contradictions accumulate past the reorganization threshold, a new interpretive framework emerges.\n\nThis is not willpower-driven change. It is structural: "A contradiction held long enough does its own work." The practitioner's role is to sustain engagement with situations that generate contradictions rather than avoiding them.`
    },
    keyQuote: 'Every reorganization happened when contradictions accumulated past some threshold, when maintaining the current response cost more than letting it reorganize.',
    prerequisites: ['layers-of-mind'],
    relatedSimulations: ['reorg-simulator', 'threshold-explorer'],
    plannerPrompt: 'Where are contradictions accumulating in your life? Are you approaching a threshold? What would it cost to stay vs to change?',
  },
  {
    id: 'four-models',
    title: 'The Four Models',
    subtitle: 'Boundary, Bipolar, Selection, Reality',
    chapter: 4,
    order: 8,
    icon: '🔷',
    color: 'from-cyan-500 to-blue-700',
    content: {
      intuition: `There are four ways to understand anything:\n\n**What is it?** Draw a line. Put things in categories. This is a friend; that is a stranger. This is legal; that isn't. Most thinking starts here.\n\n**How does it move?** Find the opposing forces. Push and pull. Supply and demand. Fear and desire. When you see both poles, you understand the dynamic.\n\n**How does it evolve?** Things interact, vary, get selected, and accumulate. Your habits evolved this way. So did species, languages, and technologies.\n\n**How does it emerge?** When enough change accumulates that doesn't fit the existing rules, something genuinely new appears. Not just different — a new kind of thing, following new rules.\n\nEach model adds what the previous one lacks. Most people stop at the first. The most powerful understanding uses all four.`,
      structure: `The Abstractionist's Toolkit presents four models of increasing sophistication:\n\n**The Boundary Model** defines what things ARE. It draws distinctions — categories separated by lines. Most problem-solving starts here: define terms, classify situations, sort things into boxes. The gray zone marks where classification gets hard.\n\n**The Bipolar Model** shows how things MOVE. It introduces dynamics through opposition — yin-yang tension where each force contains a seed of the other. Most arguments and stuck situations involve people who can only see one pole.\n\n**The Selection Model** shows how things EVOLVE. It wraps bipolar dynamics in a cycle: Interaction → Variation → Selection → Accumulation. The same cycle runs beyond biology — languages evolve, technologies evolve, institutions evolve.\n\n**The Reality Model** shows how things EMERGE. It handles layered spaces. When accumulated incoherence crosses a threshold, processes reorganize into new spaces governed by different rules. The mind's layers are one instance. Natural Spaces are another.\n\nEach model adds what the previous one lacks. The Boundary Model is ancient. The Bipolar Model shows up in every culture that noticed opposition. The Selection Model is 150 years old. Natural Reality applies the fourth model with one addition: the discovery that meaning and happening are orthogonal.`,
      rigor: `The four models represent a progression of explanatory power:\n\n**Boundary Model**: Taxonomic. Defines entities by distinction. A/B separated by a boundary with a gray zone of ambiguous classification. This is the most common form of thinking — dictionaries, scientific classification, medical diagnosis. "You're deciding what things are, and that's all. The classifications matter, though, because you act on them."\n\n**Bipolar Model**: Dynamic. Introduces opposition and movement. A and B as yin-yang — in tension, each containing a seed of the other, neither stable without its opposite. "Understanding polarization is an advance. Most arguments involve people who can only see one pole." Limited to forces in balance at a moment without showing how balance evolves.\n\n**Selection Model**: Evolutionary. Wraps bipolar dynamics in the cycle: Interaction → Variation → Selection → Accumulation. "Anything that persists against decay, anything that competes for continuation, follows this." Shows how things adapt within a space but doesn't explain where the space came from or how its rules change.\n\n**Reality Model**: Emergent. Handles layered spaces through Incoherence (Δ) and threshold reorganization. "The observable goes through a space decomposition prism that splits what you see into multiple natural spaces, each running its own selection cycle." Incoherence marks where spaces follow different rules. When harmonized incoherence accumulates past a threshold, new spaces emerge.\n\n"Natural Reality is an application of the fourth Model with one addition: the discovery that meaning and happening are orthogonal. It's the largest abstractionist undertaking ever attempted."`
    },
    keyQuote: 'The Boundary Model defines what things ARE. The Bipolar Model shows how things MOVE. The Selection Model shows how things EVOLVE. The Reality Model shows how things EMERGE.',
    prerequisites: ['reorganization'],
    relatedSimulations: ['boundary-sandbox', 'bipolar-sandbox', 'selection-sandbox', 'reality-sandbox'],
    plannerPrompt: 'Pick a situation you\'re navigating. Which model are you currently using to understand it? What would a higher model reveal?',
  },
];

export const PATHWAYS: Pathway[] = [
  {
    id: 'gentle-entry',
    title: 'Gentle Entry',
    description: 'A warm, guided introduction to the core ideas. Perfect if you\'re curious but not sure where to start.',
    icon: '🌱',
    steps: [
      {
        id: 'ge-1',
        conceptId: 'meaning-vs-happening',
        title: 'Two Kinds of Things',
        instruction: 'Read about the fundamental distinction between meaning and happening. Take your time — this one idea changes everything that follows.',
        reflectionPrompt: 'In your own words, what\'s the difference between meaning and happening?',
      },
      {
        id: 'ge-2',
        conceptId: 'red-blue-space',
        title: 'Your Inner World and the Outer World',
        instruction: 'Explore how Red Space (your experience) and Blue Space (causation) relate to each other.',
        reflectionPrompt: 'Think of something you saw today. What part was your experience? What part was happening?',
      },
      {
        id: 'ge-3',
        conceptId: 'the-blindfold',
        title: 'The Invisible Construction',
        instruction: 'Discover why you never notice your mind building your reality.',
        reflectionPrompt: 'Can you think of a time when something you were certain about turned out to be your interpretation, not what actually happened?',
        simulationId: 'blindfold-demo',
      },
      {
        id: 'ge-4',
        conceptId: 'parallel-minds',
        title: 'Other Worlds Next to Yours',
        instruction: 'Learn why other people\'s experience is a complete world, not just a different opinion.',
        reflectionPrompt: 'Think of a recent disagreement. What might the other person\'s world look like from the inside?',
        simulationId: 'parallel-minds-sim',
      },
      {
        id: 'ge-5',
        conceptId: 'paradox-as-signal',
        title: 'When Things Don\'t Add Up',
        instruction: 'See paradoxes as useful signals rather than frustrating dead ends.',
        reflectionPrompt: 'Where in your life does something feel like it doesn\'t add up? What might that be showing you?',
      },
      {
        id: 'ge-6',
        conceptId: 'parallel-minds',
        title: 'Putting It Into Practice',
        instruction: 'Take what you\'ve learned and apply it to one real situation today.',
        reflectionPrompt: 'Choose one interaction today where you\'ll try asking "what world would make this make sense?" Write down what you plan to do.',
        simulationId: 'conflict-studio',
      },
    ],
    estimatedMinutes: 25,
  },
];

export const SIMULATIONS: SimulationDef[] = [
  {
    id: 'meaning-happening-separator',
    title: 'Meaning vs Happening Separator',
    subtitle: 'Sort experience into what you built and what occurred',
    conceptId: 'meaning-vs-happening',
    icon: '⚡',
    description: 'Drag labels into "Meaning" or "Happening" columns to viscerally feel the distinction between what your mind builds and what occurs independently.',
    purpose: 'Help users viscerally distinguish between meaning (Red Space constructions) and happening (Blue Space events).',
  },
  {
    id: 'red-blue-translator',
    title: 'Red/Blue Space Translator',
    subtitle: 'Same event, different worlds',
    conceptId: 'red-blue-space',
    icon: '🔴🔵',
    description: 'See how the same event produces entirely different meanings depending on each observer\'s internal state.',
    purpose: 'Show how identical Blue Space events produce different Red Space meanings based on observer construction.',
  },
  {
    id: 'blindfold-demo',
    title: 'Blindfold Demonstrator',
    subtitle: 'See the construction your mind hides',
    conceptId: 'the-blindfold',
    icon: '🎭',
    description: 'Experience visual and social demonstrations that reveal the mind\'s invisible construction process.',
    purpose: 'Make the invisibility of interpretation visible through direct perceptual experience.',
  },
  {
    id: 'parallel-minds-sim',
    title: 'Parallel Minds Simulator',
    subtitle: 'Walk in two worlds at once',
    conceptId: 'parallel-minds',
    icon: '👥',
    description: 'See a disagreement from both sides — two complete internal worlds operating from the same event.',
    purpose: 'Demonstrate that disagreement emerges from parallel Red Spaces, not from error.',
  },
  {
    id: 'paradox-lab',
    title: 'Paradox Lab',
    subtitle: 'Dissolve contradictions by finding the boundary',
    conceptId: 'paradox-as-signal',
    icon: '🔄',
    description: 'Explore classic paradoxes and discover they all share the same structure: mixing meaning with happening.',
    purpose: 'Demonstrate that paradoxes are boundary signals showing where interpretation was mistaken for happening.',
  },
  {
    id: 'interpretation-ladder',
    title: 'Interpretation Ladder',
    subtitle: 'Watch meaning form across layers',
    conceptId: 'layers-of-mind',
    icon: '🏔️',
    description: 'Drop an event into the mind\'s layers and watch different interpretations form at each level.',
    purpose: 'Show how the three layers of the mind interpret independently and can produce inter-layer paradoxes.',
  },
  {
    id: 'conflict-studio',
    title: 'Conflict Reframing Studio',
    subtitle: 'Navigate real disagreements with clarity',
    conceptId: 'parallel-minds',
    icon: '🕊️',
    description: 'Work through a conflict step by step: map both Red Spaces, find the Blue Space events, identify boundary errors, and design a response.',
    purpose: 'Practice the full dissonance navigation sequence from the framework.',
  },
  {
    id: 'threshold-explorer',
    title: 'Threshold Explorer',
    subtitle: 'When does change become inevitable?',
    conceptId: 'reorganization',
    icon: '📊',
    description: 'Explore the tipping point where maintenance costs exceed reorganization costs.',
    purpose: 'Quantify the intuition of "something has to give" through reorganization economics.',
  },
];

export function getConceptById(id: string): Concept | undefined {
  return CONCEPTS.find(c => c.id === id);
}

export function getPathwayById(id: string): Pathway | undefined {
  return PATHWAYS.find(p => p.id === id);
}

export function getSimulationById(id: string): SimulationDef | undefined {
  return SIMULATIONS.find(s => s.id === id);
}
