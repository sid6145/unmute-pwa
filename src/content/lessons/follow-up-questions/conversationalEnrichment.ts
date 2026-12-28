import type {
  CharacterPersona,
  ConversationalOpportunity,
  OpenEndedExercise,
  RapidFireExercise,
  StyledAlternative,
} from '../../../types/content';

export interface RichConversationalData {
  persona: CharacterPersona;
  opportunities: ConversationalOpportunity[];
  styledAlternatives: StyledAlternative[];
  plausibleReply: {
    text: string;
    note: string;
  };
}

export const ONBOARDING_HOOK_SCENARIO = {
  id: 'hook-mumbai-fresh-start',
  speakerName: 'Aarav',
  persona: {
    name: 'Aarav',
    trait: 'Thoughtful newcomer at a friend’s dinner',
    initials: 'AA',
    toneColor: 'terracotta' as const,
  },
  setting: 'You just met Aarav near the snacks table at a friend’s gathering.',
  statement:
    'I recently moved to Mumbai after leaving my old job. I miss my friends in Pune, but I think I needed a fresh start.',
  opportunities: [
    {
      id: 'opp-mumbai',
      phrase: 'recently moved to Mumbai',
      category: 'factual' as const,
      whyInteresting: 'A major city change brings vivid first impressions and daily surprises.',
      possibleFollowUps: [
        'What has surprised you most about Mumbai so far?',
        'Which neighbourhood did you end up settling into?',
      ],
    },
    {
      id: 'opp-old-job',
      phrase: 'leaving my old job',
      category: 'experiential' as const,
      whyInteresting: 'Signals a deliberate career transition without assuming whether it was good or stressful.',
      possibleFollowUps: [
        'What kind of work were you doing before the switch?',
        'How is the new role feeling compared to the old one?',
      ],
    },
    {
      id: 'opp-miss-friends',
      phrase: 'miss my friends in Pune',
      category: 'emotional' as const,
      whyInteresting: 'Shows honest vulnerability—acknowledging this makes him feel genuinely heard.',
      possibleFollowUps: [
        'Moving away from close friends is tough—have you found any familiar rhythms here yet?',
        'Do you still get back to Pune on weekends?',
      ],
    },
    {
      id: 'opp-fresh-start',
      phrase: 'needed a fresh start',
      category: 'motivational' as const,
      whyInteresting: 'Suggests a deeper personal reason behind the move.',
      possibleFollowUps: [
        'What made you feel like you needed a fresh start?',
        'Has moving here given you the change you were hoping for?',
      ],
    },
  ],
  styledAlternatives: [
    {
      style: 'Emotionally attentive' as const,
      text: 'Moving away from close friends is a big shift. What made you feel like you needed a fresh start?',
      whenToUse: 'When the tone feels relaxed and you want to honour both the emotion and the motivation.',
    },
    {
      style: 'Warm' as const,
      text: 'Welcome to Mumbai! Leaving an old routine and friends behind takes guts—how are you settling in so far?',
      whenToUse: 'Great for putting a newcomer at ease early in a conversation.',
    },
    {
      style: 'Curious' as const,
      text: 'What has surprised you most about Mumbai compared to Pune?',
      whenToUse: 'Light, easy, and low-pressure if you want to keep things buoyant.',
    },
  ],
  plausibleReply: {
    text: '“Thanks for asking—Pune felt too predictable, honestly. I loved my friends there, which made leaving hard, but I wanted to see what I could build on my own.”',
    note: 'Notice how acknowledging the shift invites Aarav to share the real story behind his move.',
  },
};

const RICH_BY_ID: Record<string, RichConversationalData> = {
  'open-01': {
    persona: {
      name: 'Shreya',
      trait: 'Pragmatic teammate · slightly playful',
      initials: 'SH',
      toneColor: 'emerald',
    },
    opportunities: [
      {
        id: 'o1-deleted',
        phrase: 'deleted all food delivery apps',
        category: 'motivational',
        whyInteresting: 'A decisive habit change usually has a funny or relatable breaking point behind it.',
        possibleFollowUps: [
          'Whoa, bold move—what finally pushed you to delete them?',
          'How long are you aiming to keep them off your phone?',
        ],
      },
      {
        id: 'o1-this-week',
        phrase: 'this week',
        category: 'experiential',
        whyInteresting: 'Because it is brand new, she is still in the middle of testing how it feels.',
        possibleFollowUps: [
          'How has week one been going—cooking more or packing lunch?',
          'What craving has been hardest to resist so far?',
        ],
      },
    ],
    styledAlternatives: [
      {
        style: 'Playful',
        text: 'Whoa, bold move! Which late-night order finally broke the camel’s back?',
        whenToUse: 'When chatting casually near the office kettle with a teammate you know.',
      },
      {
        style: 'Curious',
        text: 'What pushed you to delete them—and have you been cooking more instead?',
        whenToUse: 'Balanced and easy to answer.',
      },
      {
        style: 'Natural',
        text: 'Respect—I keep thinking about doing that. How’s week one feeling?',
        whenToUse: 'Uses React → Share → Explore so it never feels like an interview.',
      },
    ],
    plausibleReply: {
      text: '“Haha, I checked my monthly total and realised I’d ordered iced coffee four times in one weekend. So far I’ve survived on khichdi and toast!”',
      note: 'Light curiosity turned a one-line remark into an easy, relatable story.',
    },
  },
  'open-02': {
    persona: {
      name: 'Pranav',
      trait: 'Steady commuter · morning optimiser',
      initials: 'PR',
      toneColor: 'slate',
    },
    opportunities: [
      {
        id: 'o2-train',
        phrase: 'earlier 8:10 train from Dadar',
        category: 'factual',
        whyInteresting: 'A concrete routine tweak—gives you an easy anchor.',
        possibleFollowUps: ['Is the 8:10 train noticeably less packed, or just calmer?'],
      },
      {
        id: 'o2-mornings',
        phrase: 'completely changed my mornings',
        category: 'experiential',
        whyInteresting: 'Strong phrasing ("completely changed") signals a real win he wants to talk about.',
        possibleFollowUps: [
          'In a good way? What’s been different about your mornings since switching?',
          'What do you do with the extra breathing room before work?',
        ],
      },
    ],
    styledAlternatives: [
      {
        style: 'Curious',
        text: 'In a good way? What’s felt so different about that 8:10 train?',
        whenToUse: 'Directly explores the strong contrast he mentioned.',
      },
      {
        style: 'Warm',
        text: 'Nice! What have you been doing with the calmer mornings once you reach?',
        whenToUse: 'Focuses on the positive outcome.',
      },
    ],
    plausibleReply: {
      text: '“Yeah, night and day! You actually get a window seat, so I’ve been listening to podcasts and grabbing filter coffee before everyone else arrives.”',
      note: 'Asking about the change lets him share the part he is proud of.',
    },
  },
  'open-03': {
    persona: {
      name: 'Divya',
      trait: 'Creative explorer · curious storyteller',
      initials: 'DI',
      toneColor: 'terracotta',
    },
    opportunities: [
      {
        id: 'o3-film',
        phrase: 'film camera from a vintage shop in Fort',
        category: 'personal',
        whyInteresting: 'Shows aesthetic curiosity and a specific local spot.',
        possibleFollowUps: ['What made you want to try film instead of digital?'],
      },
      {
        id: 'o3-roll',
        phrase: 'no idea if my first roll even turned out',
        category: 'emotional',
        whyInteresting: 'Captures the fun suspense of trying something unfamiliar.',
        possibleFollowUps: [
          'That’s half the suspense—what kind of things did you shoot on the first roll?',
        ],
      },
    ],
    styledAlternatives: [
      {
        style: 'Playful',
        text: 'The suspense is half the fun—what did you end up shooting on that first mystery roll?',
        whenToUse: 'Matches her lighthearted anticipation.',
      },
      {
        style: 'Curious',
        text: 'Ooh, a vintage shop in Fort? What drew you to trying film?',
        whenToUse: 'Great if you want to explore her creative motivation.',
      },
    ],
    plausibleReply: {
      text: '“Mostly stray cats, rain puddles at Horniman Circle, and my friend laughing mid-blink—half of them are probably blurry, but I can’t wait to see!”',
      note: 'Matching her playful suspense keeps the energy natural and warm.',
    },
  },
  'open-07': {
    persona: {
      name: 'Gaurav',
      trait: 'Thoughtful professional · candid',
      initials: 'GA',
      toneColor: 'slate',
    },
    opportunities: [
      {
        id: 'o7-turned-down',
        phrase: 'turned down a higher-paying role',
        category: 'personal',
        whyInteresting: 'Walking away from more money is a meaningful, values-driven choice.',
        possibleFollowUps: ['How are you feeling about turning it down now that a few days have passed?'],
      },
      {
        id: 'o7-culture',
        phrase: 'team culture felt off',
        category: 'emotional',
        whyInteresting: 'He trusted an intuition—asking what he noticed shows respect for his judgement.',
        possibleFollowUps: ['What stood out during the interviews that felt off?'],
      },
    ],
    styledAlternatives: [
      {
        style: 'Emotionally attentive',
        text: 'Turning down higher pay takes real clarity. What stood out during the interviews that felt off?',
        whenToUse: 'Validates the weight of the decision before asking for details.',
      },
      {
        style: 'Natural',
        text: 'Good on you for trusting your gut. What kind of team culture are you hoping to find instead?',
        whenToUse: 'Pivots gently toward what he wants next.',
      },
    ],
    plausibleReply: {
      text: '“Two different interviewers interrupted each other and joked about never taking weekends off. Walking away felt scary for an hour, then honestly just a relief.”',
      note: 'Validating his judgement makes it safe to share candid details.',
    },
  },
};

function derivePersona(speakerName: string, contextTag: string, idx: number): CharacterPersona {
  const tones: Array<'emerald' | 'terracotta' | 'slate'> = ['emerald', 'terracotta', 'slate'];
  const initials = speakerName
    .split(/\s+/)
    .map((p) => p[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return {
    name: speakerName,
    trait: `${contextTag} conversation`,
    initials: initials || 'UN',
    toneColor: tones[idx % tones.length],
  };
}

export function getConversationalCoaching(
  exercise: OpenEndedExercise | RapidFireExercise,
  indexHint = 0,
): RichConversationalData {
  if (RICH_BY_ID[exercise.id]) {
    return RICH_BY_ID[exercise.id];
  }

  const persona =
    exercise.persona ?? derivePersona(exercise.speakerName, exercise.contextTag, indexHint);

  const opportunities: ConversationalOpportunity[] =
    exercise.opportunities ??
    (() => {
      // Extract 2 meaningful multi-word clauses from the statement deterministically
      const cleaned = exercise.statement.replace(/[.!?]+$/, '');
      const parts = cleaned.split(/,\s+|\s+because\s+|\s+and\s+|\s+so\s+/i).filter((s) => s.trim().length > 6);
      const first = parts[0]?.trim() || cleaned;
      const second = parts[1]?.trim();
      const list: ConversationalOpportunity[] = [
        {
          id: `${exercise.id}-opp-1`,
          phrase: first,
          category: 'experiential',
          whyInteresting: 'A concrete detail the speaker just introduced—easy to explore without feeling intrusive.',
          possibleFollowUps: [exercise.sampleResponses[0]],
        },
      ];
      if (second) {
        list.push({
          id: `${exercise.id}-opp-2`,
          phrase: second,
          category: 'personal',
          whyInteresting: 'Adds context or emotion to what they just shared.',
          possibleFollowUps: [exercise.sampleResponses[1] ?? exercise.sampleResponses[0]],
        });
      }
      return list;
    })();

  const styledAlternatives: StyledAlternative[] =
    exercise.styledAlternatives ?? [
      {
        style: 'Curious',
        text: exercise.sampleResponses[0],
        whenToUse: 'Explores the most direct detail they offered.',
      },
      {
        style: 'Warm',
        text: exercise.sampleResponses[1] ?? exercise.sampleResponses[0],
        whenToUse: 'Keeps the tone relaxed and approachable.',
      },
      {
        style: 'Natural',
        text: exercise.sampleResponses[2] ?? exercise.sampleResponses[0],
        whenToUse: 'Works well when you want to invite a broader story.',
      },
    ];

  const plausibleReply = exercise.plausibleReply ?? {
    text: `“Glad you asked—${exercise.speakerName} would likely open up about the backstory behind what they just shared.”`,
    note: 'Staying on their thread shows you were genuinely listening.',
  };

  return { persona, opportunities, styledAlternatives, plausibleReply };
}
