import type { LessonDefinition } from '../../../types/content';

export const READING_THE_ROOM_LESSON: LessonDefinition = {
  id: 'reading-the-room',
  moduleId: 'module-02',
  lessonNumber: '2.6',
  tagline: 'Calibrate depth, timing, and privacy to the social setting.',
  primaryMechanic: 'Social context',
  version: '1.0.0',
  title: 'Reading the Room',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Contextual awareness', 'Pacing', 'Boundary respect'],
  difficulty: 'Intermediate',
  learningObjective:
    'Adapt how deeply and personally you respond based on privacy, time constraints, social setting, and the other person’s cues about whether they want to continue.',
  evaluationCriteria: [
    'Adjusts depth to public vs private settings',
    'Respects time pressure and transitions',
    'Recognizes and honours cues to pause or keep things light',
    'Avoids treating one nonverbal cue as proof of hidden feelings',
  ],
  keyTakeaway:
    'The exact same empathetic question can feel caring in a quiet 1-on-1 coffee and intrusive in a crowded elevator or right before a meeting. Good listening matches the room, the clock, and the other person’s willingness to go there.',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 3,
    guidedOpenEndedAttemptsRequired: 2,
  },
  sources: [
    {
      id: 'barrett-2019-context',
      kind: 'research',
      title:
        'Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements',
      authorsOrCreator: 'Lisa Feldman Barrett et al.',
      year: '2019',
      publication: 'Psychological Science in the Public Interest',
      doi: '10.1177/1529100619832930',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31313636/',
      summary:
        'Emphasizes that context—who is present, what just happened, and cultural norms—shapes both how emotions are expressed and how they should be interpreted.',
      supportsConcepts: [
        'Context matters more than isolated body-language rules',
        'Avoid deterministic "crossed arms = defensive" myths',
      ],
    },
    {
      id: 'mastroianni-2021-closings',
      kind: 'research',
      title: 'Do Conversations End When People Want Them To?',
      authorsOrCreator: 'Adam M. Mastroianni, Daniel T. Gilbert, Gus Cooney, Timothy D. Wilson',
      year: '2021',
      publication: 'Proceedings of the National Academy of Sciences',
      doi: '10.1073/pnas.2011809118',
      url: 'https://dtg.sites.fas.harvard.edu/MASTROIANNI2021.pdf',
      summary:
        'Showed that conversations rarely end at the exact moment either partner prefers; noticing time and exit cues helps people wrap up smoothly.',
      supportsConcepts: ['Respecting time constraints and natural conversational exits'],
    },
  ],
  workedExamples: [
    {
      id: 'we-26-1',
      context: 'Private matter in a crowded hallway',
      dialogue: [
        {
          speaker: 'Neha',
          text: 'Yeah, my dad’s surgery is tomorrow, so I’m a little distracted.',
        },
        {
          speaker: 'You',
          text: 'I’m thinking of you—we don’t have to get into it right here in the hallway, just let me know if you want to talk later or need coverage.',
          highlight: true,
        },
      ],
      takeaway:
        'Warmth without forcing a deep medical conversation in a public corridor.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-26-1',
      title: 'Over-interpreting a single nonverbal cue',
      dialogue: [
        {
          speaker: 'Colleague',
          text: '(Crosses arms in a chilly conference room) Anyway, let’s review Q3 numbers.',
        },
        {
          speaker: 'You',
          text: 'You’re crossing your arms—are you feeling defensive about my proposal?',
        },
      ],
      whyItBackfires:
        'Crossed arms often mean someone is cold, comfortable, or thinking. Treating body language as a mind-reading trick creates awkwardness.',
      betterAlternative: 'Focus on their actual words and ask openly: "How does this timeline look from your side?"',
    },
  ],
  stages: [
    {
      id: 'l26-stage-1',
      stageNumber: 1,
      title: 'Same Words, Different Room',
      subtitle: 'Why setting changes what is helpful',
      sourceKind: 'research',
      sourceIds: ['barrett-2019-context'],
      attributionLabel: 'Research-informed · Barrett et al. (2019)',
      paragraphs: [
        'A thoughtful follow-up question in a quiet 1-on-1 lunch can feel invasive in a noisy group dinner or 60 seconds before a client call.',
        'Reading the room is not about decoding secret body-language tricks (like "crossed arms always mean defensive"). It is about noticing practical context: privacy, time left, group size, and whether the person is leaning into the topic or steering away.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Sana',
            text: '(Two minutes before a team stand-up, in front of six coworkers) Rough morning—my landlord just gave us 30 days’ notice.',
          },
          {
            speaker: 'Coworker',
            text: 'Oh no! Why did they do that? Are you going to fight it? Where will you move?',
          },
        ],
        question: 'Why might the coworker’s questions feel overwhelming here?',
        options: [
          {
            id: 'opt-a',
            text: 'There are two minutes until stand-up in front of a group—Sana has no privacy or time to unpack housing stress.',
            isBest: true,
            feedback:
              'Exactly. Acknowledge warmly right now and offer a private 1-on-1 check-in afterward.',
          },
          {
            id: 'opt-b',
            text: 'Housing is never an appropriate topic at work.',
            isBest: false,
            feedback:
              'Sana brought it up herself—the issue is timing and audience, not a strict taboo.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Sana',
            text: 'Rough morning—my landlord just gave us 30 days’ notice.',
          },
          {
            speaker: 'You',
            text: 'Ugh, that’s a stressful morning to carry into stand-up. Let’s grab coffee after if you want to vent or brainstorm.',
            highlight: true,
          },
        ],
        closingNote:
          'Matching the room protects her privacy while still showing care.',
      },
    },
    {
      id: 'l26-stage-2',
      stageNumber: 2,
      title: 'Three Context Filters',
      subtitle: 'Privacy, Clock, and Energy',
      sourceKind: 'app_framework',
      sourceIds: ['mastroianni-2021-closings'],
      attributionLabel: 'Practical framework · Context check',
      paragraphs: [
        '1. Privacy: Who else can hear? Sensitive topics usually belong 1-on-1.',
        '2. Clock: Is someone rushing to a train, a call, or the door? Keep support concise and offer a later follow-up.',
        '3. Energy & Choice: If someone pivots ("Anyway, how was your weekend?"), honour the pivot instead of pulling them back.',
      ],
    },
    {
      id: 'l26-stage-3',
      stageNumber: 3,
      title: 'Honouring When Someone Wants Space',
      subtitle: 'Giving an easy off-ramp',
      sourceKind: 'research',
      sourceIds: ['mastroianni-2021-closings'],
      attributionLabel: 'Research-informed · Mastroianni et al. (2021)',
      paragraphs: [
        'Not every emotional moment needs to be explored on the spot. Offering a low-pressure off-ramp ("No need to get into it now if you’d rather keep your mind off it") shows high social intelligence.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l26-ex-1',
      type: 'social-context',
      lessonId: 'reading-the-room',
      contextTag: 'Social context',
      difficulty: 'standard',
      speakerName: 'Sana',
      statement: 'My landlord just told us we have 30 days to move out.',
      environments: [
        {
          id: 'env-1',
          environmentName: '1-on-1 quiet lunch',
          contextDetails: 'Just the two of you, 40 minutes free, relaxed pace.',
          appropriateResponse:
            'That’s a huge curveball to get hit with. How are you feeling about it—do you want to vent or start mapping out areas?',
          inappropriateResponse: 'Wait, let me check the news on my phone for a second.',
          whyContextChangesIt:
            'You have privacy and time, so open empathy plus a support check fits naturally.',
        },
        {
          id: 'env-2',
          environmentName: '2 minutes before a group meeting',
          contextDetails: 'Six coworkers nearby, meeting starting shortly.',
          appropriateResponse:
            'Ugh, what a stressful morning to carry into a meeting. I’m free after this if you want to step out for coffee.',
          inappropriateResponse:
            'Tell everyone what happened—why is your landlord kicking you out?',
          whyContextChangesIt:
            'Lack of privacy and a hard clock call for brief warmth plus a private invitation for later.',
        },
        {
          id: 'env-3',
          environmentName: 'Friend’s birthday party',
          contextDetails: 'Upbeat music, Sana adds "Anyway, I’m trying not to think about it tonight!"',
          appropriateResponse:
            'Fair enough—let’s take a night off from apartment hunting! Have you tried the food yet?',
          inappropriateResponse:
            'No, you shouldn’t bottle that up—let’s sit in the corner and plan your move.',
          whyContextChangesIt:
            'She explicitly signaled she wants a break from the stressor; honouring her cue is the warmest move.',
        },
      ],
      coachingNote:
        'Notice how setting, clock, and explicit cues work together—there is no single script for every room.',
    },
    {
      id: 'l26-ex-2',
      type: 'open-ended',
      lessonId: 'reading-the-room',
      contextTag: 'Social context',
      difficulty: 'challenging',
      speakerName: 'Arjun',
      situation: 'Walking out of work late; Arjun yawns and gives a short reply.',
      statement: 'Yeah, just a long week. Still got a 45-minute commute ahead of me.',
      sampleResponses: [
        '45 minutes after a week like that is a lot. Hope you get an easy ride home and some real rest tonight.',
        'Sounds like a marathon week—have a peaceful commute home, we can catch up properly next week.',
        'Oof, get some rest on the train—let’s catch up when you have more energy.',
      ],
      coachingNote:
        'Respect low energy by keeping it warm, brief, and free of heavy follow-up questions.',
    },
    {
      id: 'l26-ex-3',
      type: 'branching-conversation',
      lessonId: 'reading-the-room',
      contextTag: 'Social context',
      difficulty: 'challenging',
      title: 'The Hallway Catch-Up',
      setting: 'Outside an elevator',
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'Priya',
          text: 'Hey! Good seeing you—things have been wild with family visiting, and I’m actually rushing to catch a train.',
          choices: [
            {
              id: 'c1',
              text: 'Great seeing you too! Go catch your train—text me once things settle down next week.',
              styleLabel: 'Respect the clock',
              feedback:
                'Warm and effortless. You matched her pace and left the door open for later.',
              isReasonable: true,
              nextNodeId: 'n2_smooth',
            },
            {
              id: 'c2',
              text: 'Oh, who’s visiting? How long are they staying? Are you cooking for everyone?',
              styleLabel: 'Ignore exit cue',
              feedback:
                'Asking three questions while someone says they are rushing for a train creates stress.',
              isReasonable: false,
              nextNodeId: 'n2_rushed',
            },
          ],
        },
        n2_smooth: {
          id: 'n2_smooth',
          speaker: 'Priya',
          text: 'Will do! Thanks for understanding—talk soon!',
          isEnd: true,
          endSummary:
            'Respecting her time cue kept the interaction warm and unhurried.',
        },
        n2_rushed: {
          id: 'n2_rushed',
          speaker: 'Priya',
          text: 'My aunt, until Sunday—sorry, I really have to run!',
          isEnd: true,
          endSummary:
            'Notice explicit time cues ("rushing to catch a train") and wrap up warmly.',
        },
      },
    },
  ],
  challenges: [
    {
      id: 'ch-26-1',
      lessonId: 'reading-the-room',
      order: 1,
      title: 'Match the Setting Once Today',
      shortLabel: 'Calibrate to setting',
      instruction:
        'In one interaction today, consciously notice the privacy, clock, and energy level—and either keep things brief or offer to follow up privately later.',
      respectfulBoundaryNote:
        'If someone gives a short reply or mentions being busy, treat that as a valid cue to wrap up warmly.',
      lowEnergyFriendly: true,
      suggestedContext: 'Any brief hallway, meeting, or group conversation.',
    },
  ],
};
