import type { LessonDefinition } from '../../../types/content';

export const VALIDATION_WITHOUT_AGREEMENT_LESSON: LessonDefinition = {
  id: 'validation-without-agreement',
  moduleId: 'module-02',
  lessonNumber: '2.4',
  tagline: 'Acknowledge someone’s experience without abandoning your own view.',
  primaryMechanic: 'Perspective switch',
  version: '1.0.0',
  title: 'Validation Without Agreement',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Perspective separation', 'Boundaries', 'Non-defensiveness'],
  difficulty: 'Intermediate',
  learningObjective:
    'Separate a person’s understandable emotional reaction from their factual conclusions or proposed actions, so you can validate their experience while still holding your own view or boundary.',
  evaluationCriteria: [
    'Separates observable event, feeling, and conclusion',
    'Acknowledges why the feeling makes sense from their vantage point',
    'Avoids fake agreement or people-pleasing',
    'Maintains personal honesty and boundaries',
  ],
  keyTakeaway:
    'Validation means communicating "I can see why this feels painful or frustrating from where you’re standing"—not "You are right about everything." You can stay warm and grounded even when you disagree.',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 2,
    guidedOpenEndedAttemptsRequired: 1,
  },
  sources: [
    {
      id: 'kuo-2022-validation',
      kind: 'research',
      title:
        'The Who and What of Validation: An Experimental Examination of Validation and Invalidation of Specific Emotions and the Moderating Effect of Emotion Dysregulation',
      authorsOrCreator:
        'Janice R. Kuo, Tali Borowski, Caitlin Fitzpatrick, Emma Krantz, Jennifer S. Cheavens',
      year: '2022',
      publication: 'Journal of Behavior Therapy and Experimental Psychiatry / PMC',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9116024/',
      summary:
        'Examined how validating vs invalidating different emotions affects people; effects depended on the specific emotion and individual differences in emotion regulation.',
      supportsConcepts: [
        'Validation is more effective than invalidation in many contexts, though it does not universally eliminate distress',
        'Separating acknowledgment of emotion from endorsement of conclusions',
      ],
      limitations:
        'Controlled experimental study; validation should not be taught as a guaranteed technique to calm every person down.',
    },
    {
      id: 'unmute-validation-separation',
      kind: 'app_framework',
      title: 'Event → Feeling → Conclusion Separation',
      authorsOrCreator: 'UNMUTE Original Curriculum',
      year: '2026',
      summary:
        'Practical communication tool for validating the emotional experience without endorsing inaccurate blame or crossing your own boundary.',
      supportsConcepts: ['Validating feelings without agreeing with every conclusion'],
    },
  ],
  workedExamples: [
    {
      id: 'we-24-1',
      context: 'Colleague upset about a delayed reply',
      dialogue: [
        {
          speaker: 'Nikhil',
          text: 'You didn’t reply to my message all morning, so clearly my part of the project doesn’t matter to you.',
        },
        {
          speaker: 'You',
          text: 'I can see why waiting all morning without an update felt frustrating when you’re on a deadline. Your part does matter—I was in back-to-back client calls until noon.',
          highlight: true,
        },
      ],
      takeaway:
        'Validates the frustration of waiting while calmly correcting the assumption that he doesn’t matter.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-24-1',
      title: 'Fake agreement to avoid tension',
      dialogue: [
        {
          speaker: 'Friend',
          text: 'Our manager is completely out to get me—she gave me critical feedback just to humiliate me.',
        },
        {
          speaker: 'You',
          text: 'Yeah, she’s awful and definitely targeting you.',
        },
      ],
      whyItBackfires:
        'Endorsing an extreme conclusion you don’t actually believe can escalate resentment instead of helping them process.',
      betterAlternative:
        'Receiving tough feedback like that in front of others sounds really stinging—what part hit hardest?',
    },
  ],
  stages: [
    {
      id: 'l24-stage-1',
      stageNumber: 1,
      title: 'The False Choice: Argue or Give In',
      subtitle: 'Why disagreement doesn’t have to mean invalidation',
      sourceKind: 'research',
      sourceIds: ['kuo-2022-validation'],
      attributionLabel: 'Research-informed · Kuo et al. (2022)',
      paragraphs: [
        'When someone is upset and draws a conclusion we disagree with, we often get pulled into two unhelpful extremes: either we argue immediately ("That’s not true, you’re overreacting") or we fake agreement to keep the peace.',
        'Experimental research on emotional validation (Kuo et al., 2022) highlights how invalidation can heighten negative reactions—yet validation does not mean agreeing with everything someone says, nor does it guarantee distress vanishes.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Friend',
            text: 'I bombed that interview. I’m never going to get a decent job.',
          },
          {
            speaker: 'Listener',
            text: 'Don’t be dramatic, you’ll get plenty of jobs!',
          },
        ],
        question: 'Why does "Don’t be dramatic" often backfire here?',
        options: [
          {
            id: 'opt-a',
            text: 'It dismisses how discouraging the interview felt right now, even though the listener meant to encourage.',
            isBest: true,
            feedback:
              'Exactly. You can acknowledge how rough the interview felt without agreeing with "never going to get a job."',
          },
          {
            id: 'opt-b',
            text: 'Because the listener should agree that they will never get a job.',
            isBest: false,
            feedback:
              'Validating the discouragement does not mean endorsing hopelessness.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Friend',
            text: 'I bombed that interview. I’m never going to get a decent job.',
          },
          {
            speaker: 'You',
            text: 'Coming out of an interview feeling like it went sideways is genuinely discouraging. What part felt off to you?',
            highlight: true,
          },
        ],
        closingNote:
          'You acknowledged the sting of the moment without validating the "never" story.',
      },
    },
    {
      id: 'l24-stage-2',
      stageNumber: 2,
      title: 'Separate Event, Feeling, and Conclusion',
      subtitle: 'What to validate vs what to hold lightly',
      sourceKind: 'app_framework',
      sourceIds: ['unmute-validation-separation'],
      attributionLabel: 'Practical framework · UNMUTE',
      paragraphs: [
        'In any tense statement, there are usually three layers: (1) what happened, (2) what the person is feeling, and (3) the story or demand they attached to it.',
        'You can validate layer 2 ("I get why waiting felt stressful") while staying honest about layer 1 or 3 ("I was in back-to-back calls, and I still can’t take on extra shifts this week").',
      ],
    },
    {
      id: 'l24-stage-3',
      stageNumber: 3,
      title: 'Keeping Your Own Boundaries',
      subtitle: 'Warmth and firmness can coexist',
      sourceKind: 'app_framework',
      sourceIds: ['unmute-validation-separation'],
      attributionLabel: 'Healthy boundaries',
      paragraphs: [
        'Supporting someone does not require abandoning your own limits. A clear boundary paired with warmth ("I know this deadline is stressful, and I can’t stay past 6 today") is respectful to both people.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l24-ex-1',
      type: 'perspective-switch',
      lessonId: 'validation-without-agreement',
      contextTag: 'Validation & boundaries',
      difficulty: 'standard',
      speakerName: 'Nikhil',
      statement:
        'You didn’t reply to my message all morning, so clearly my part of the project doesn’t matter to you.',
      breakdown: {
        observableEvent: 'No reply was sent during the morning.',
        characterInterpretation: 'My work does not matter to you.',
        possibleEmotion: 'Frustrated, anxious about the deadline, or sidelined.',
        proposedActionOrBoundary: 'Clarify your morning availability while reassuring collaboration.',
      },
      options: [
        {
          id: 'opt-2',
          label: 'Defensive counter',
          text: 'That’s unfair—I was in meetings all morning and you always jump straight to assuming the worst!',
          isBalancedValidation: false,
          explanation:
            'True that you were busy, yet attacking his reaction escalates defensiveness.',
        },
        {
          id: 'opt-1',
          label: 'Balanced validation + clarity',
          text: 'I get why waiting all morning felt frustrating. Your part does matter—I was stuck in client calls until noon.',
          isBalancedValidation: true,
          explanation:
            'Validates the frustration of waiting while calmly correcting the inaccurate story.',
        },
        {
          id: 'opt-3',
          label: 'Over-apologizing / fake agreement',
          text: 'You’re right, I’m a terrible teammate and I completely dropped the ball on your part of this.',
          isBalancedValidation: false,
          explanation:
            'Accepting an unfair accusation does not build an honest working relationship.',
        },
      ],
      coachingNote:
        'Validate the understandable impact ("waiting without an update is frustrating") before sharing your context.',
    },
    {
      id: 'l24-ex-2',
      type: 'perspective-switch',
      lessonId: 'validation-without-agreement',
      contextTag: 'Validation & boundaries',
      difficulty: 'challenging',
      speakerName: 'Rohan',
      statement:
        'If you don’t cover my Saturday shift, I’m going to miss my cousin’s engagement and it’ll be a disaster.',
      breakdown: {
        observableEvent: 'Rohan has a Saturday shift that conflicts with a family event.',
        characterInterpretation: 'You are the only solution; saying no causes a disaster.',
        possibleEmotion: 'Stressed, urgent, worried about disappointing family.',
        proposedActionOrBoundary: 'Acknowledge the stress while keeping your Saturday commitment.',
      },
      options: [
        {
          id: 'opt-2',
          label: 'Dismissive refusal',
          text: 'You should have requested leave weeks ago—it isn’t fair to expect me to rearrange my whole weekend.',
          isBalancedValidation: false,
          explanation:
            'Bluntly dismisses his stress and adds unnecessary friction.',
        },
        {
          id: 'opt-3',
          label: 'Reluctant cave-in',
          text: 'I guess I can cancel my family plans and take your shift so you don’t miss the engagement.',
          isBalancedValidation: false,
          assessment: 'partially-effective',
          explanation:
            'Helps Rohan out, though sacrificing your own important commitment can breed quiet resentment.',
          limitation: 'Protects his plans at the cost of your own boundary.',
        },
        {
          id: 'opt-1',
          label: 'Warm boundary',
          text: 'I hear how stressful that clash is for you. I can’t cover Saturday with my own plans, though I can help ask around.',
          isBalancedValidation: true,
          explanation:
            'Honours his stress without sacrificing your own boundary or taking responsibility for his schedule.',
        },
      ],
      coachingNote:
        'Notice how "and" works better than "but" when pairing empathy with a boundary.',
    },
    {
      id: 'l24-ex-3',
      type: 'open-ended',
      lessonId: 'validation-without-agreement',
      contextTag: 'Validation & boundaries',
      difficulty: 'challenging',
      speakerName: 'Sana',
      situation: 'A friend had a falling-out with a coworker.',
      statement: 'Nobody at this office actually cares about anyone else. Everyone is just fake.',
      sampleResponses: [
        'It sounds like today left a really sour taste—what happened with your coworker?',
        'When you feel let down by someone you trusted at work, it can make the whole place feel cold. Want to tell me what happened?',
        'Oof, that sounds really disillusioning. Do you want to unpack what happened?',
      ],
      coachingNote:
        'Reflect how stinging the letdown feels without signing off on "everyone is fake."',
    },
  ],
  challenges: [
    {
      id: 'ch-24-1',
      lessonId: 'validation-without-agreement',
      order: 1,
      title: 'Acknowledge Before Differing',
      shortLabel: 'Validate before differing',
      instruction:
        'When you disagree with someone in a minor everyday conversation today, first acknowledge what makes sense from their perspective before sharing your own view.',
      respectfulBoundaryNote:
        'Only acknowledge what you genuinely see—never fake agreement just to end a conversation.',
      lowEnergyFriendly: true,
      suggestedContext: 'A mild difference of opinion with a friend or coworker.',
    },
  ],
};
