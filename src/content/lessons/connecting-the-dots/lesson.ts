import type { LessonDefinition } from '../../../types/content';

export const CONNECTING_THE_DOTS_LESSON: LessonDefinition = {
  id: 'connecting-the-dots',
  moduleId: 'module-01',
  lessonNumber: '1.5',
  tagline: 'Move between topics without making the conversation feel forced.',
  primaryMechanic: 'Interactive topic map',
  version: '1.0.0',
  title: 'Connecting the Dots',
  category: 'Conversation',
  secondarySkills: ['Topic transitions', 'Callbacks', 'Conversational continuity'],
  difficulty: 'Intermediate',
  learningObjective:
    'Transition naturally between subjects using keyword associations, shared themes, callbacks to earlier details, or clean direct transitions—without forcing awkward pivots or cutting off emotional moments.',
  evaluationCriteria: [
    'Logical connection',
    'Naturalness',
    'Contextual relevance',
    'Timing & respect for emotional topics',
    'Use of earlier conversational details',
  ],
  keyTakeaway:
    'Lesson 1.1 explores an existing thread; Lesson 1.5 moves smoothly to a new one. Use associations, callbacks ("Speaking of…"), shared themes, or an honest direct transition—and never force a pivot when someone is sharing something emotionally important.',
  thresholds: {
    theoryStagesRequired: 2,
    guidedObjectiveAttemptsRequired: 2,
    guidedOpenEndedAttemptsRequired: 3,
  },
  sources: [
    {
      id: 'brooks-2025-topic-switch',
      kind: 'book',
      title: 'Talk: The Science of Conversation and the Art of Being Ourselves',
      authorsOrCreator: 'Alison Wood Brooks',
      year: '2025',
      publication: 'Harvard Business School Working Knowledge Excerpt',
      url: 'https://www.library.hbs.edu/working-knowledge/elements-of-meaningful-conversation-fewer-mirror-questions-more-follow-ups',
      summary:
        'Explains that topic-switching questions are an essential skill for climbing out of stagnant small talk and reinvigorating conversations.',
      supportsConcepts: ['Topic-switching as a constructive conversational tool'],
    },
    {
      id: 'unmute-topic-bridges',
      kind: 'app_framework',
      title: 'Stepwise Topic Transition Strategies',
      authorsOrCreator: 'UNMUTE Coaching Design',
      year: '2026',
      summary:
        'Practical taxonomy of transition moves: Keyword association, Shared theme, Callback to earlier detail, Related personal story, and Direct transition.',
      supportsConcepts: ['Connecting subjects naturally', 'Interactive Topic Map'],
      limitations: 'Practical heuristic; direct transitions are also valid when a topic has wrapped up.',
    },
  ],
  workedExamples: [
    {
      id: 'we-15-1',
      context: 'Keyword association',
      dialogue: [
        { speaker: 'Rohan', text: 'I recently went trekking in Himachal.' },
        {
          speaker: 'You',
          text: 'That reminds me, I’ve been looking for beginner-friendly treks around Mumbai. How did you get into trekking?',
          highlight: true,
        },
      ],
      takeaway: 'Uses a natural association while still honouring Rohan’s interest.',
    },
    {
      id: 'we-15-2',
      context: 'Callback to an earlier detail',
      dialogue: [
        { speaker: 'Friend', text: 'Anyway, my weekend is pretty open.' },
        {
          speaker: 'You',
          text: 'Speaking of weekends, how’s that guitar practice you mentioned earlier going?',
          highlight: true,
        },
      ],
      takeaway: 'Callbacks show you remembered what they shared earlier in the chat.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-15-1',
      title: 'Pivoting away during an emotional moment',
      dialogue: [
        { speaker: 'Friend', text: 'I’m actually feeling pretty anxious about my dad’s surgery tomorrow.' },
        { speaker: 'You', text: 'Speaking of hospitals, have you seen that new medical drama on Netflix?' },
      ],
      whyItBackfires: 'Treating a vulnerable disclosure as a keyword-association game feels cold.',
      betterAlternative: 'Stay present and acknowledge their worry first.',
    },
  ],
  stages: [
    {
      id: 'st-15-1',
      stageNumber: 1,
      title: 'Eight Natural Ways to Shift Topics',
      subtitle: 'Association, callbacks, shared themes, and honest pivots',
      sourceKind: 'book',
      sourceIds: ['brooks-2025-topic-switch', 'unmute-topic-bridges'],
      attributionLabel: 'Brooks (2025) & practical coaching',
      paragraphs: [
        'Every topic eventually winds down. When it does, you don’t need a magic segway—you can bridge via Keyword association, Shared theme ("Working remotely made meeting people hard" → group fitness), a Callback ("Speaking of weekends, how’s that guitar practice going?"), or simply closing the current topic and asking directly ("By the way…").',
        'One rule of thumb: never force a clever transition when someone is sharing something emotionally important.',
      ],
    },
    {
      id: 'st-15-2',
      stageNumber: 2,
      title: 'Bridging Across Stepping Stones',
      subtitle: 'How one subject opens three different doors',
      sourceKind: 'app_framework',
      sourceIds: ['unmute-topic-bridges'],
      attributionLabel: 'UNMUTE Coaching Design',
      paragraphs: [
        'A single topic like "Travel" naturally connects to Food → Cooking → Family traditions, or Trekking → Fitness → Personal goals, or Photography → Creative hobbies. Any logical, unforced bridge works.',
      ],
    },
  ],
  exercises: [
    {
      id: 'tb-01',
      lessonId: 'connecting-the-dots',
      type: 'topic-bridge',
      contextTag: 'Commute → Remote work',
      difficulty: 'standard',
      speakerName: 'Karan',
      startingTopic: 'Mumbai traffic',
      targetTopic: 'Remote work',
      statement: 'Traffic on the Western Express Highway took me ninety minutes today.',
      connectedBranches: ['Commute time', 'Morning routines', 'Flexibility', 'Work-from-home'],
      sampleBridges: [
        {
          strategy: 'Shared relief / contrast',
          text: 'Ninety minutes is brutal. Honestly, avoiding that commute is probably the biggest perk of working from home—do you get to work remotely at all?',
        },
        {
          strategy: 'Direct + empathetic',
          text: 'That sounds exhausting. With traffic like that, does your team let you do hybrid or remote days?',
        },
      ],
      coachingNote: 'Any natural connection via commute stress, time saved, or hybrid schedules works well here.',
    },
    {
      id: 'tb-02',
      lessonId: 'connecting-the-dots',
      type: 'topic-bridge',
      contextTag: 'Travel → Food / Cooking',
      difficulty: 'standard',
      speakerName: 'Ananya',
      startingTopic: 'Himachal trip',
      targetTopic: 'Cooking at home',
      statement: 'Our homestay host in Himachal made fresh siddu and local chutney every morning.',
      connectedBranches: ['Local food', 'Recipes', 'Trying dishes at home', 'Comfort meals'],
      sampleBridges: [
        {
          strategy: 'Association',
          text: 'Fresh siddu in the mountains sounds unreal. Have you ever tried recreating dishes from trips once you’re back home?',
        },
        {
          strategy: 'Share + Bridge',
          text: 'Local homestay food is always the best part of travelling. I tried making pahadi chutney at home last month—do you cook much?',
        },
      ],
      coachingNote: 'Food is one of the easiest, warmest bridges between travel and everyday life.',
    },
    {
      id: 'tb-03',
      lessonId: 'connecting-the-dots',
      type: 'topic-bridge',
      contextTag: 'Callback to earlier detail',
      difficulty: 'challenging',
      speakerName: 'Dev',
      startingTopic: 'Weekend plans',
      targetTopic: 'Earlier hobby (Guitar)',
      statement: 'I think I’ll mostly stay in this weekend since it’s supposed to pour.',
      connectedBranches: ['Indoors time', 'Rainy weekend', 'Hobbies at home'],
      sampleBridges: [
        {
          strategy: 'Callback',
          text: 'Rainy weekends indoors are perfect for picking up hobbies—speaking of which, how’s that guitar practice you mentioned earlier going?',
        },
      ],
      coachingNote: 'Callbacks make people feel genuinely remembered.',
    },
    {
      id: 'con-fup-01',
      lessonId: 'connecting-the-dots',
      type: 'follow-up-choice',
      contextTag: 'Timing check',
      difficulty: 'challenging',
      speakerName: 'Sana',
      statement: 'I’ve been feeling really overwhelmed since my mom got admitted yesterday.',
      prompt: 'Which response respects the emotional weight of the moment?',
      options: [
        {
          id: 'a',
          text: 'I’m really sorry to hear that, Sana. How is she doing today, and how are you holding up?',
          isCorrect: true,
          explanation:
            'Correct. Never pivot away to a lighter topic when someone just shared something emotionally important.',
        },
        {
          id: 'b',
          text: 'Speaking of yesterday, did you catch the match last night?',
          isCorrect: false,
          explanation: 'Abruptly switching away signals discomfort or inattention.',
        },
        {
          id: 'c',
          text: 'Oh, hospitals are stressful—anyway, how’s your new project going?',
          isCorrect: false,
          explanation: 'Rushes past her worry.',
        },
      ],
    },
    {
      id: 'con-branch-01',
      lessonId: 'connecting-the-dots',
      type: 'branching-conversation',
      contextTag: 'Multi-topic flow',
      difficulty: 'standard',
      title: 'Bringing Back an Earlier Thread',
      setting: 'Coffee with Priya; 10 minutes ago she mentioned adopting a stray puppy.',
      startNodeId: 'p1',
      nodes: {
        p1: {
          id: 'p1',
          speaker: 'Priya',
          text: 'Anyway, that’s pretty much the update on our office move.',
          choices: [
            {
              id: 'p1-callback',
              text: 'Sounds like a smoother commute at least! By the way, how is the new puppy settling in at home?',
              styleLabel: 'Close + Callback',
              feedback: 'Smoothly closed the office-move topic and brought back an earlier personal detail.',
              isReasonable: true,
              nextNodeId: 'p2-happy',
            },
            {
              id: 'p1-abrupt',
              text: 'Do you like pineapple on pizza?',
              styleLabel: 'Random pivot',
              feedback: 'Playful with close friends, though a bit jarring right after an office update.',
              isReasonable: false,
              nextNodeId: 'p2-confused',
            },
          ],
        },
        'p2-happy': {
          id: 'p2-happy',
          speaker: 'Priya',
          text: 'Oh, she’s chaos in the cutest way—learned how to steal socks yesterday!',
          isEnd: true,
          endSummary: 'Returning to an earlier detail made Priya light up and kept the conversation effortless.',
        },
        'p2-confused': {
          id: 'p2-confused',
          speaker: 'Priya',
          text: 'Haha, random question! Anyway, I should probably head back to my desk.',
          isEnd: true,
          endSummary: 'Random pivots can work in playful banter, but callbacks create stronger continuity.',
        },
      },
    },
  ],
  challenges: [
    {
      id: 'ch-15-callback',
      lessonId: 'connecting-the-dots',
      order: 1,
      title: 'Use One Natural Callback',
      shortLabel: 'Callback',
      instruction:
        'During a conversation today, notice an earlier detail someone mentioned and bring it back naturally when a pause or shift appears ("Speaking of…").',
      respectfulBoundaryNote: 'Only pivot when the current subject feels ready to wrap up.',
      lowEnergyFriendly: true,
      suggestedContext: 'Any 10+ minute chat with a friend or colleague.',
    },
  ],
};
