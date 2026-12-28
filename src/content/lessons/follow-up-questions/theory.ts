import type { TheoryStage } from '../../../types/content';

export const FOLLOW_UP_THEORY_STAGES: TheoryStage[] = [
  {
    id: 'stage-1-problem',
    stageNumber: 1,
    title: 'The Missed Thread',
    subtitle: 'Experience the difference before the theory',
    sourceKind: 'original_example',
    sourceIds: ['brooks-2025-talk'],
    attributionLabel: 'Original illustrative scenario',
    paragraphs: [
      'Most conversations do not stall because you have nothing clever to say. They stall because a promising thread was dropped right after it appeared.',
      'Read this short exchange and notice what happens at the third turn.',
    ],
    initialCheck: {
      dialogue: [
        { speaker: 'Person A', text: 'What did you do over the weekend?' },
        { speaker: 'Person B', text: 'I went trekking with some friends.' },
        { speaker: 'Person A', text: 'Oh, nice. Where do you work?', highlight: true },
      ],
      question: 'What opportunity did Person A miss?',
      options: [
        {
          id: 'missed-detail',
          text: 'They jumped to a new topic instead of exploring the trek Person B just mentioned.',
          isBest: true,
          feedback:
            'Exactly. Person B offered several natural threads—the trek, the friends, how it went—and Person A bypassed all of them for an unrelated question.',
        },
        {
          id: 'too-short',
          text: 'They should have given a long speech about their own weekend first.',
          isBest: false,
          feedback:
            'Sharing can be helpful later, but the main miss here is ignoring what Person B just offered before moving on.',
        },
        {
          id: 'never-ask-work',
          text: 'You should never ask someone where they work in a casual chat.',
          isBest: false,
          feedback:
            'Asking about work is fine when changing topics intentionally. The issue here is the abrupt jump right after Person B shared something specific.',
        },
      ],
      improvedDialogue: [
        { speaker: 'Person A', text: 'What did you do over the weekend?' },
        { speaker: 'Person B', text: 'I went trekking with some friends.' },
        {
          speaker: 'Person A',
          text: 'Oh, how did the trek go? Was it one of those relaxing walks or one of those experiences where you question all your life decisions halfway through?',
          highlight: true,
        },
      ],
      closingNote:
        'Notice how the second response builds directly on what Person B introduced. Humour is completely optional—a simple "Oh, nice—which trail did you go to?" works just as well. And changing topics can still be appropriate later if the other person seems ready to move on.',
    },
  },
  {
    id: 'stage-2-principle',
    stageNumber: 2,
    title: 'Why Follow-Up Questions Work',
    subtitle: 'Attention made visible',
    sourceKind: 'research',
    sourceIds: ['huang-2017-jpsp', 'brooks-2025-talk'],
    attributionLabel: 'Research findings (Huang et al., 2017) & Brooks (2025)',
    paragraphs: [
      'Questions serve different conversational purposes. Some open a chat, some bounce a question back out of politeness, some change the subject, and some stay with what the other person just shared.',
      'Follow-up questions explore information a conversational partner has already introduced. When used appropriately, they communicate attention, understanding, and genuine interest.',
      'In three studies of live dyadic conversations (including get-to-know-you chats and speed-dating), researchers found that people who asked more questions—particularly follow-up questions—were better liked by their partners. People also tended to underestimate how positively partners respond to thoughtful questions.',
      'A central reason is perceived responsiveness: the feeling that a partner is listening, trying to understand, validating what was said, and showing care.',
    ],
    callout: {
      title: 'A realistic boundary',
      body: 'Research shows an association in studied conversations—not a guarantee that asking more questions will make everyone like you in every situation. Rapid-fire or intrusive questioning can feel uncomfortable. Quality and attentiveness matter more than volume.',
    },
  },
  {
    id: 'stage-3-four-types',
    stageNumber: 3,
    title: 'The Four Types of Questions',
    subtitle: 'Recognising what each question does',
    sourceKind: 'book',
    sourceIds: ['brooks-2025-talk'],
    attributionLabel: 'Based on Alison Wood Brooks (2025), Talk',
    paragraphs: [
      'When researchers analysed 15-minute get-to-know-you conversations among 398 strangers, four dominant question types emerged: introductory, mirror, topic-switching, and follow-up.',
      'Every type has a place. Introductory questions help two people start talking, and topic-switching questions help when a subject has run its course. Tap each response below to see how it shapes the same moment.',
    ],
    questionTypeExplorer: {
      contextDialogue: [
        { speaker: 'Person A', text: 'How was your weekend?' },
        { speaker: 'Person B', text: 'Pretty good. I attended my first pottery workshop.' },
      ],
      items: [
        {
          id: 'type-intro',
          label: 'Introductory',
          questionType: 'introductory',
          response: '(At the start) "Hi, I’m Aarav—how was your weekend?"',
          explanation:
            'Introductory questions open small talk and orient speakers to the moment. They are useful at the beginning, though conversations feel flat if you stay there.',
        },
        {
          id: 'type-mirror',
          label: 'Mirror',
          questionType: 'mirror',
          response: '"How was your weekend?"',
          explanation:
            'Mirror questions bounce back the exact question you were just asked. They are easy in a pinch, but often signal habit or politeness rather than curiosity—and research notes they do not drive the liking boost.',
        },
        {
          id: 'type-switch',
          label: 'Topic-switching',
          questionType: 'topic-switching',
          response: '"Have you watched that new movie?"',
          explanation:
            'Topic-switching questions end the current subject and introduce a new one. They are genuinely useful when a topic feels finished or you want to steer toward fresher ground.',
        },
        {
          id: 'type-followup',
          label: 'Follow-up',
          questionType: 'follow-up',
          response: '"What made you try pottery?"',
          explanation:
            'Follow-up questions stay on what Person B just shared and invite them to go deeper. They show you actually heard them.',
        },
      ],
    },
  },
  {
    id: 'stage-4-technique',
    stageNumber: 4,
    title: 'Notice → Choose → Explore',
    subtitle: 'A practical three-step drill',
    sourceKind: 'app_framework',
    sourceIds: ['unmute-notice-choose-explore'],
    attributionLabel: 'Practical exercise framework developed for UNMUTE',
    paragraphs: [
      'When you are tired or anxious, trying to invent a brilliant question from scratch feels overwhelming. Instead, treat listening as spotting handles that are already in front of you.',
      'Use this three-step sequence created for UNMUTE: NOTICE the details, CHOOSE one that interests you, and EXPLORE it gently.',
    ],
    detailExplorer: {
      frameworkSteps: [
        {
          step: '1. NOTICE',
          description:
            'Identify concrete details, experiences, emotions, preferences, or changes in what the person just said.',
        },
        {
          step: '2. CHOOSE',
          description:
            'Pick one detail that genuinely interests you and feels comfortable for the setting.',
        },
        {
          step: '3. EXPLORE',
          description:
            'Ask a simple, open question that gives them room to elaborate if they want to.',
        },
      ],
      examples: [
        {
          id: 'mumbai-move',
          contextLabel: 'New acquaintance',
          statement:
            "I recently moved to Mumbai for a new job, and I'm still getting used to living alone.",
          details: [
            {
              id: 'd-moved',
              phrase: 'recently moved',
              sampleFollowUp: 'What made you decide to make the move?',
              contextNote: 'Explores motivation and backstory.',
            },
            {
              id: 'd-mumbai',
              phrase: 'Mumbai',
              sampleFollowUp: "What's surprised you most about Mumbai so far?",
              contextNote: 'Light, easy, and invites stories about daily life.',
            },
            {
              id: 'd-job',
              phrase: 'new job',
              sampleFollowUp: "What's been the biggest adjustment at your new workplace?",
              contextNote: 'Good for professional or peer contexts.',
            },
            {
              id: 'd-alone',
              phrase: 'living alone',
              sampleFollowUp: 'How are you finding having a place to yourself?',
              contextNote: 'More personal—best when the tone already feels warm.',
            },
          ],
          sensitivityNote:
            'Notice that "living alone" or job stress can feel personal. Pay attention to the person’s tone and willingness—if they give a brief answer, do not push.',
        },
        {
          id: 'office-chai',
          contextLabel: 'Colleague on a break',
          statement:
            'I tried baking sourdough on Sunday, and my kitchen looked like a flour storm.',
          details: [
            {
              id: 'd-sourdough',
              phrase: 'baking sourdough',
              sampleFollowUp: 'What got you interested in trying sourdough?',
              contextNote: 'Invites enthusiasm without pressure.',
            },
            {
              id: 'd-flour',
              phrase: 'flour storm',
              sampleFollowUp: 'Did it at least turn out edible in the end?',
              contextNote: 'Playful and matches their light tone.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'stage-5-balance',
    stageNumber: 5,
    title: 'Avoid the Interview Effect',
    subtitle: 'Conversations need warmth, not an interrogation',
    sourceKind: 'app_framework',
    sourceIds: ['unmute-react-share-explore'],
    attributionLabel: 'Practical coaching guidance developed for UNMUTE',
    paragraphs: [
      'Asking follow-up questions does not mean hiding behind them. If you fire question after question without reacting or sharing anything about yourself, the other person can feel like they are in a job interview.',
      'One helpful coaching pattern is REACT → SHARE → EXPLORE. The order is completely flexible—you might react and share first, or skip sharing if the other person is mid-story.',
    ],
    balanceExplorer: {
      patternSteps: [
        { step: 'REACT', example: '"Oh, nice! How’s it going?"' },
        {
          step: 'SHARE',
          example: '"I remember being completely confused by half the machines when I started."',
        },
        { step: 'EXPLORE', example: '"What made you decide to join?"' },
      ],
      contextStatement: 'Friend: "I recently started going to the gym."',
      scenarios: [
        {
          id: 'too-many-questions',
          label: 'Too many questions',
          dialogue: [
            { speaker: 'You', text: 'Which gym? What time do you go? Are you doing weights or cardio? Do you have a trainer?' },
          ],
          coachingNote:
            'Four questions in a row feels like a checklist. Even well-meaning curiosity becomes tiring without breathing room.',
        },
        {
          id: 'too-much-self',
          label: 'Excessive self-focus',
          dialogue: [
            {
              speaker: 'You',
              text: 'Oh, I’ve been lifting for three years. My routine is push-pull-legs and I never miss Mondays. Let me tell you my protein split.',
            },
          ],
          coachingNote:
            'The spotlight swung completely away from them. Sharing works best as a brief bridge, not a takeover.',
        },
        {
          id: 'balanced',
          label: 'Balanced contribution',
          dialogue: [
            {
              speaker: 'You',
              text: 'Oh, nice! I remember feeling completely lost around the machines in my first week. What made you decide to start now?',
            },
          ],
          coachingNote:
            'A warm reaction, a small relatable detail from your own experience, and one open follow-up.',
        },
        {
          id: 'respect-short',
          label: 'Respecting a short answer',
          dialogue: [
            { speaker: 'Friend', text: 'Yeah, just trying to stay active. Busy week though.' },
            {
              speaker: 'You',
              text: 'Totally fair—hope the week eases up soon. By the way, are you still planning that trip next month?',
            },
          ],
          coachingNote:
            'When someone gives a brief or tired reply, forcing deeper follow-ups feels pushy. A gentle acknowledgement or a light topic change respects their energy.',
        },
      ],
    },
  },
];
