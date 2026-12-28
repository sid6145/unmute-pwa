import type { LessonDefinition } from '../../../types/content';

export const READING_BETWEEN_LINES_LESSON: LessonDefinition = {
  id: 'reading-between-lines',
  moduleId: 'module-02',
  lessonNumber: '2.1',
  tagline: 'Notice what someone might be communicating beyond the facts.',
  primaryMechanic: 'Message explorer',
  version: '1.0.0',
  title: 'Reading Between the Lines',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Observation', 'Curiosity', 'Epistemic humility'],
  difficulty: 'Beginner',
  learningObjective:
    'Distinguish explicitly communicated facts from possible emotional cues and unconfirmed interpretations, and ask respectful clarifying questions instead of assuming.',
  evaluationCriteria: [
    'Separates explicit facts from guesses',
    'Identifies multiple plausible interpretations',
    'Recognizes positive and mixed emotional cues',
    'Checks respectfully instead of mind-reading',
  ],
  keyTakeaway:
    'Indirect cues—like unexpected reactions, minimizing language, or shifts in enthusiasm—can point to several different experiences. Treating your first impression as a hypothesis to check rather than a certainty helps you stay curious and avoid perspective mistaking.',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 3,
    guidedOpenEndedAttemptsRequired: 2,
  },
  sources: [
    {
      id: 'eyal-2018-perspective-getting',
      kind: 'research',
      title:
        'Perspective Mistaking: Accurately Understanding the Mind of Another Requires Getting Perspective, Not Taking Perspective',
      authorsOrCreator: 'Tal Eyal, Mary Steffel, Nicholas Epley',
      year: '2018',
      publication: 'Journal of Personality and Social Psychology',
      doi: '10.1037/pspa0000115',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29620401/',
      summary:
        'Across 25 experiments, trying to imagine another person’s perspective ("perspective taking") did not reliably improve accuracy and sometimes increased overconfidence, whereas directly asking ("perspective getting") improved understanding.',
      supportsConcepts: [
        'Asking directly improves accuracy compared with guessing',
        'Separating observation from unconfirmed interpretation',
      ],
      limitations:
        'Tested primarily in structured experimental tasks; everyday conversations also depend on timing, privacy, and willingness to share.',
    },
    {
      id: 'barrett-2019-emotion-expressions',
      kind: 'research',
      title:
        'Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements',
      authorsOrCreator:
        'Lisa Feldman Barrett, Ralph Adolphs, Stacy Marsella, Aleix M. Martinez, Seth D. Pollak',
      year: '2019',
      publication: 'Psychological Science in the Public Interest',
      doi: '10.1177/1529100619832930',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31313636/',
      summary:
        'Reviews evidence showing that emotional expressions vary widely across people and contexts and rarely map one-to-one onto a single internal feeling.',
      supportsConcepts: [
        'Cues are ambiguous and context-dependent rather than fixed signals',
        'Multiple plausible interpretations exist for the same remark or expression',
      ],
      limitations:
        'Focuses primarily on facial movements; the same caution applies against over-interpreting verbal phrasing without context.',
    },
    {
      id: 'unmute-observe-interpret-check',
      kind: 'app_framework',
      title: 'Observe → Interpret → Check Framework',
      authorsOrCreator: 'UNMUTE Original Curriculum',
      year: '2026',
      summary:
        'Practical learning sequence helping learners separate what was explicitly stated from possible interpretations and respectful clarifying questions.',
      supportsConcepts: ['Observe → Interpret → Check'],
    },
  ],
  workedExamples: [
    {
      id: 'we-21-1',
      context: 'Promotion with muted reaction',
      dialogue: [
        {
          speaker: 'Rohan',
          text: 'I finally got promoted. Everyone seems happier about it than I am.',
        },
        {
          speaker: 'You',
          text: 'How are you feeling about it now that it’s actually happened?',
          highlight: true,
        },
      ],
      takeaway:
        'Rather than assuming Rohan is ungrateful or stressed, the question invites him to share his actual experience.',
    },
    {
      id: 'we-21-2',
      context: 'Downplaying an achievement',
      dialogue: [
        {
          speaker: 'Ananya',
          text: 'I know it’s only a small thing, but I finally ran five kilometres without stopping.',
        },
        {
          speaker: 'You',
          text: 'That sounds like a real milestone. How did it feel when you finished?',
          highlight: true,
        },
      ],
      takeaway:
        'Noticing minimizing language around a milestone lets you meet positive news with warmth instead of brushing past it.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-21-1',
      title: 'Treating a guess as a fact',
      dialogue: [
        {
          speaker: 'Meera',
          text: 'My friends all went out yesterday. It’s fine. I was probably going to stay home anyway.',
        },
        {
          speaker: 'You',
          text: 'You’re obviously hurt they didn’t invite you. Why do you let them treat you like that?',
        },
      ],
      whyItBackfires:
        'Jumping straight to a confident assumption can feel intrusive or inaccurate—Meera might genuinely have wanted a quiet night.',
      betterAlternative: 'Would you have liked to join them, or were you glad for a quiet evening?',
    },
  ],
  stages: [
    {
      id: 'l21-stage-1',
      stageNumber: 1,
      title: 'Notice What Is Said—And What Remains Unknown',
      subtitle: 'Distinguishing facts from assumptions',
      sourceKind: 'research',
      sourceIds: ['eyal-2018-perspective-getting'],
      attributionLabel: 'Research-informed · Eyal, Steffel & Epley (2018)',
      paragraphs: [
        'People rarely state every feeling directly. They might share good news with flat energy, minimize an achievement, or mention a change in passing.',
        'Research on "perspective mistaking" (Eyal, Steffel, & Epley, 2018) found that simply trying to imagine what someone else thinks often leaves us overconfident and inaccurate—whereas directly asking improves understanding.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Dev',
            text: 'I finally got promoted. Everyone seems happier about it than I am.',
          },
          {
            speaker: 'Colleague',
            text: 'Congrats! You’re going to love the bigger title.',
          },
        ],
        question: 'What did the colleague miss in Dev’s message?',
        options: [
          {
            id: 'opt-a',
            text: 'Dev’s contrast between everyone else’s excitement and his own muted feeling.',
            isBest: true,
            feedback:
              'Exactly. Dev explicitly noted that others seem happier than he is—a cue worth checking rather than assuming he feels thrilled.',
          },
          {
            id: 'opt-b',
            text: 'That Dev definitely hates his new role and wants to quit.',
            isBest: false,
            feedback:
              'That goes too far. He might feel overwhelmed, tired, uncertain, or simply surprised—we do not know until we ask.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Dev',
            text: 'I finally got promoted. Everyone seems happier about it than I am.',
          },
          {
            speaker: 'You',
            text: 'How are you feeling about it now that it’s actually happened?',
            highlight: true,
          },
        ],
        closingNote:
          'A gentle, open check gives Dev room to share whether he is relieved, nervous, exhausted, or mixed.',
      },
    },
    {
      id: 'l21-stage-2',
      stageNumber: 2,
      title: 'Why Cues Have Multiple Meanings',
      subtitle: 'Emotional signals depend on context',
      sourceKind: 'research',
      sourceIds: ['barrett-2019-emotion-expressions'],
      attributionLabel: 'Research-informed · Barrett et al. (2019)',
      paragraphs: [
        'A brief reply, a laugh after serious news, or saying "it’s fine" does not carry a single universal meaning. Barrett et al. (2019) emphasize that emotional expressions vary widely across people and situations.',
        'The same phrase—"I was probably going to stay home anyway"—could reflect disappointment, genuine relief, or simple indifference. Good listeners notice the cue without locking into one story.',
      ],
      callout: {
        title: 'Positive cues matter too',
        body: 'Reading between the lines is not only for sadness or tension. When someone says "It’s just a small project, nothing big," they may be downplaying real pride.',
      },
    },
    {
      id: 'l21-stage-3',
      stageNumber: 3,
      title: 'Observe → Interpret → Check',
      subtitle: 'A practical 3-step listening habit',
      sourceKind: 'app_framework',
      sourceIds: ['unmute-observe-interpret-check'],
      attributionLabel: 'Practical framework · UNMUTE',
      paragraphs: [
        '1. Observe: Separate what was actually said from your own story about it.',
        '2. Interpret lightly: Hold two or three plausible possibilities in mind—including "insufficient information".',
        '3. Check respectfully: Ask a low-pressure question or leave space if the person does not want to go deeper.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l21-ex-1',
      type: 'message-explorer',
      lessonId: 'reading-between-lines',
      contextTag: 'Observing cues',
      difficulty: 'standard',
      speakerName: 'Rohan',
      setting: 'Coffee break at work',
      statement: 'I finally got promoted. Everyone seems happier about it than I am.',
      cues: [
        {
          id: 'c1',
          phrase: 'I finally got promoted.',
          cueType: 'explicit-fact',
          note: 'Explicit event: the promotion happened after some wait ("finally").',
        },
        {
          id: 'c2',
          phrase: 'Everyone seems happier about it than I am.',
          cueType: 'possible-cue',
          note: 'Emotional contrast: Rohan’s internal reaction does not match external celebration.',
        },
      ],
      plausibleInterpretations: [
        'Unexpected pressure or imposter feelings',
        'Emotional exhaustion after a long push',
        'Mixed feelings about new responsibilities',
        'Insufficient information to know the specific cause',
      ],
      unknowns: [
        'Why his reaction feels muted',
        'Whether he wants to talk about it right now',
        'Whether he wants celebration, space, or listening',
      ],
      respectfulChecks: [
        'How are you feeling about it now that it’s actually happened?',
        'Sounds like a big shift—what’s been on your mind about it?',
      ],
      coachingNote:
        'Noticing the contrast without assuming he is unhappy keeps the conversation open and respectful.',
      hiddenPerspective: {
        explicitlyCommunicated: [
          'Rohan received a promotion.',
          'People around him appear more enthusiastic than he feels.',
        ],
        fictionalExperience:
          'In this scenario, Rohan had been working late for months to earn the title, and now that it arrived he feels unexpectedly drained and unsure if he wants the extra management hours.',
        remainedUncertain: [
          'Whether he was excited, anxious, or simply tired.',
          'Whether he wanted to unpack it over coffee or keep things light.',
        ],
        couldOnlyDiscoverByAsking: [
          'That the exhaustion—not dislike of the job—was muting his reaction.',
        ],
        alternativePlausiblePerspectives: [
          'He could have felt guilty because a close friend applied for the same role.',
          'He might simply feel relieved and understated rather than visibly bubbly.',
        ],
        note: 'Fictional illustration: real people vary widely and can only confirm their own experience.',
      },
    },
    {
      id: 'l21-ex-2',
      type: 'message-explorer',
      lessonId: 'reading-between-lines',
      contextTag: 'Observing cues',
      difficulty: 'standard',
      speakerName: 'Meera',
      setting: 'Catching up over lunch',
      statement: 'My friends all went out yesterday. It’s fine. I was probably going to stay home anyway.',
      cues: [
        {
          id: 'c1',
          phrase: 'My friends all went out yesterday.',
          cueType: 'explicit-fact',
          note: 'Explicit fact: her friend group had an outing.',
        },
        {
          id: 'c2',
          phrase: 'It’s fine. I was probably going to stay home anyway.',
          cueType: 'possible-cue',
          note: 'Minimizing phrasing ("It’s fine", "probably"): could signal softened disappointment OR genuine preference.',
        },
      ],
      plausibleInterpretations: [
        'Mild disappointment or feeling left out',
        'Genuine preference for staying in',
        'Uncertainty about whether she even wanted to go',
        'Insufficient information without checking',
      ],
      unknowns: [
        'Whether she was invited or not',
        'Whether she actually feels hurt or unbothered',
      ],
      respectfulChecks: [
        'Would you have liked to join them, or were you glad for a quiet night?',
        'How are you feeling about it?',
      ],
      coachingNote:
        'Offering both possibilities ("join them, or glad for a quiet night") avoids putting words in her mouth.',
      hiddenPerspective: {
        explicitlyCommunicated: [
          'Her friends went out yesterday.',
          'She says it is fine and she probably would have stayed home.',
        ],
        fictionalExperience:
          'Meera actually felt a sting of being left out of the group chat, even though she was tired.',
        remainedUncertain: [
          'Whether she was truly fine or softening disappointment.',
        ],
        couldOnlyDiscoverByAsking: [
          'That she wished someone had at least asked her.',
        ],
        alternativePlausiblePerspectives: [
          'She could have been genuinely relieved to skip a loud night out.',
          'She might have forgotten she had already declined earlier.',
        ],
        note: 'Never treat "It’s fine" as guaranteed hurt or guaranteed indifference—check gently.',
      },
    },
    {
      id: 'l21-ex-3',
      type: 'message-explorer',
      lessonId: 'reading-between-lines',
      contextTag: 'Observing cues',
      difficulty: 'challenging',
      speakerName: 'Ananya',
      setting: 'Evening walk with a friend',
      statement:
        'I know it’s only a small thing, but I finally managed to run five kilometres without stopping.',
      cues: [
        {
          id: 'c1',
          phrase: 'I know it’s only a small thing',
          cueType: 'possible-cue',
          note: 'Self-minimizing opener before sharing something meaningful.',
        },
        {
          id: 'c2',
          phrase: 'finally managed to run five kilometres without stopping',
          cueType: 'expressed-feeling',
          note: 'Clear milestone ("finally managed") signaling pride and effort.',
        },
      ],
      plausibleInterpretations: [
        'Pride and quiet excitement about a personal milestone',
        'Testing whether it is okay to celebrate without bragging',
      ],
      unknowns: ['How long she has been working toward 5 km'],
      respectfulChecks: [
        'That’s a real milestone! How did it feel when you finished?',
        'What kept you going when it got tough?',
      ],
      coachingNote:
        'Active-constructive curiosity around small wins helps people feel seen without forcing false hype.',
    },
    {
      id: 'l21-ex-4',
      type: 'open-ended',
      lessonId: 'reading-between-lines',
      contextTag: 'Observing cues',
      difficulty: 'challenging',
      speakerName: 'Kabir',
      situation: 'A friend mentions a creative project in a flat tone.',
      statement: 'I spent all weekend editing my portfolio, and now I’m not sure I even want to send it out.',
      sampleResponses: [
        'What’s making you hesitate after putting all that work into it?',
        'Sounds like you put a lot into it—are you feeling burned out from editing, or unsure about the roles?',
        'After a whole weekend staring at it, what part is making you second-guess?',
      ],
      coachingNote:
        'Stay curious about the hesitation rather than rushing to say "Just send it!" or assuming he lacks confidence.',
      persona: {
        name: 'Kabir',
        trait: 'Thoughtful & self-critical',
        initials: 'KB',
        toneColor: 'slate',
      },
      opportunities: [
        {
          id: 'opp-1',
          phrase: 'spent all weekend editing',
          category: 'experiential',
          whyInteresting: 'Indicates significant time and effort invested.',
          possibleFollowUps: ['How are you feeling after staring at it all weekend?'],
        },
        {
          id: 'opp-2',
          phrase: 'not sure I even want to send it out',
          category: 'emotional',
          whyInteresting: 'Signals hesitation, fatigue, or shifting priorities.',
          possibleFollowUps: ['What’s giving you pause about sending it?'],
        },
      ],
      styledAlternatives: [
        {
          style: 'Curious',
          text: 'What’s making you second-guess sending it?',
          whenToUse: 'When you want to understand his hesitation without judging.',
        },
        {
          style: 'Warm',
          text: 'That’s a huge weekend of focus. Are you mostly drained, or is something about the work bothering you?',
          whenToUse: 'When gentle options make it easier to answer.',
        },
      ],
      plausibleReply: {
        text: 'Honestly, I think I’ve just looked at it for too many hours and lost perspective.',
        note: 'Asking instead of pushing lets him name fatigue on his own.',
      },
    },
    {
      id: 'l21-ex-5',
      type: 'open-ended',
      lessonId: 'reading-between-lines',
      contextTag: 'Observing cues',
      difficulty: 'challenging',
      speakerName: 'Neha',
      situation: 'A coworker gives a short reply right before a meeting.',
      statement: 'Yeah, family stuff has been a lot this week. Anyway, ready for the client call?',
      sampleResponses: [
        'I’m sorry it’s been a lot—happy to jump straight into the call, and if you ever want to vent later, I’m around.',
        'Thanks for sharing that. Do you want to focus on the call right now and catch up after?',
        'Sending good thoughts—let’s tackle the call first, and feel free to ping me later if you need anything.',
      ],
      coachingNote:
        'Notice that Neha pivoted back to the client call ("Anyway, ready..."). Respecting her boundary means acknowledging the cue without forcing a deep conversation on the spot.',
    },
  ],
  challenges: [
    {
      id: 'ch-21-1',
      lessonId: 'reading-between-lines',
      order: 1,
      title: 'Check One Assumption Today',
      shortLabel: 'Check an assumption',
      instruction:
        'In one conversation today, notice your first assumption about how someone feels—then ask a light, open question instead of acting on the guess.',
      respectfulBoundaryNote:
        'If they give a brief answer or pivot away, respect their cue and do not press.',
      lowEnergyFriendly: true,
      suggestedContext: 'A brief catch-up with a friend, colleague, or family member.',
    },
  ],
};
