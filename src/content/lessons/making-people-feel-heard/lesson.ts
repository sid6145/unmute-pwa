import type { LessonDefinition } from '../../../types/content';

export const MAKING_PEOPLE_FEEL_HEARD_LESSON: LessonDefinition = {
  id: 'making-people-feel-heard',
  moduleId: 'module-02',
  lessonNumber: '2.2',
  tagline: 'Reflect what matters instead of rushing past it.',
  primaryMechanic: 'Reflection rewrite',
  version: '1.0.0',
  title: 'Making People Feel Heard',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Reflective listening', 'Warmth', 'Responsiveness'],
  difficulty: 'Beginner',
  learningObjective:
    'Replace generic acknowledgments, quick pivots, and premature reassurance with concise reflections that capture both the content and meaning of what someone shared.',
  evaluationCriteria: [
    'Reflects core meaning rather than parroting word-for-word',
    'Avoids minimizing or rushing past the experience',
    'Leaves room for the speaker to clarify or correct',
    'Matches the tone and energy of the moment',
  ],
  keyTakeaway:
    'Paraphrasing what you heard—in your own natural words—signals attention more clearly than a generic "I see" or an instant topic switch, while giving the speaker a chance to confirm or refine what they meant.',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 0,
    guidedOpenEndedAttemptsRequired: 3,
  },
  sources: [
    {
      id: 'weger-2014-active-listening',
      kind: 'research',
      title: 'The Relative Effectiveness of Active Listening in Initial Interactions',
      authorsOrCreator: 'Harry Weger Jr., Gina Castle Bell, Elizabeth M. Minei, Melissa C. Robinson',
      year: '2014',
      publication: 'International Journal of Listening',
      doi: '10.1080/10904018.2013.813234',
      url: 'https://stars.library.ucf.edu/scopus2010/9657/',
      summary:
        'Found that participants who received active listening (paraphrasing + open follow-ups) felt more understood than those who received advice or simple acknowledgments in initial interactions.',
      supportsConcepts: [
        'Active listening increases perceived understanding compared with simple acknowledgments or unsolicited advice',
      ],
      limitations:
        'Measured in brief, structured initial lab interactions; effects on conversational satisfaction and social attractiveness were more nuanced than feeling understood.',
    },
    {
      id: 'samhsa-tip35-reflective-listening',
      kind: 'research',
      title: 'SAMHSA TIP 35: Enhancing Motivation for Change (Reflective Listening)',
      authorsOrCreator: 'Substance Abuse and Mental Health Services Administration',
      year: '2019',
      publication: 'Treatment Improvement Protocol Series 35, NBK64964',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK64964/',
      summary:
        'Describes reflective listening as forming a respectful hypothesis about what the speaker means and reflecting it back concisely rather than interrogating or parroting.',
      supportsConcepts: [
        'Simple vs complex reflections',
        'Reflection as a checkable hypothesis rather than a verdict',
      ],
      limitations:
        'Originates from clinical motivational interviewing; adapted here for everyday conversations without therapeutic claims.',
    },
    {
      id: 'gable-2004-acr',
      kind: 'research',
      title:
        'What Do You Do When Things Go Right? The Intrapersonal and Interpersonal Benefits of Sharing Positive Events',
      authorsOrCreator:
        'Shelly L. Gable, Harry T. Reis, Emily A. Impett, Evan R. Asher',
      year: '2004',
      publication: 'Journal of Personality and Social Psychology',
      doi: '10.1037/0022-3514.87.2.228',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15301629/',
      summary:
        'Demonstrated that active-constructive responses to good news (engaged, enthusiastic exploration) are associated with higher relationship well-being than passive or dismissive responses.',
      supportsConcepts: ['Active-constructive listening to positive news'],
      limitations:
        'Studied primarily in close relationships; calibrate enthusiasm to the speaker’s style.',
    },
  ],
  workedExamples: [
    {
      id: 'we-22-1',
      context: 'Exhausting week at work',
      dialogue: [
        {
          speaker: 'Sam',
          text: 'I feel like every time I clear one task, three more land on my desk.',
        },
        {
          speaker: 'You',
          text: 'It sounds like you’re not even getting a moment to catch your breath before the next thing hits.',
          highlight: true,
        },
      ],
      takeaway:
        'Captures the feeling of relentlessness in fresh words instead of repeating "three more tasks" verbatim.',
    },
    {
      id: 'we-22-2',
      context: 'Exciting creative win',
      dialogue: [
        {
          speaker: 'Priya',
          text: 'My short film actually got selected for the local festival!',
        },
        {
          speaker: 'You',
          text: 'That’s huge—you’ve been pouring months into that cut. Which part are you most excited for people to see?',
          highlight: true,
        },
      ],
      takeaway:
        'Active-constructive listening recognizes the effort behind good news and invites her to savour it.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-22-1',
      title: 'Robotic parroting',
      dialogue: [
        {
          speaker: 'Sam',
          text: 'I feel like every time I clear one task, three more land on my desk.',
        },
        {
          speaker: 'You',
          text: 'So what I’m hearing you say is that every time you clear one task, three more land on your desk.',
        },
      ],
      whyItBackfires:
        'Repeating someone’s exact sentence with a clinical formula ("What I’m hearing you say is…") can sound scripted rather than genuinely attentive.',
      betterAlternative: 'Sounds like the pace hasn’t let up at all this week.',
    },
  ],
  stages: [
    {
      id: 'l22-stage-1',
      stageNumber: 1,
      title: 'Why "Uh-huh" Often Falls Flat',
      subtitle: 'Understanding vs polite acknowledgment',
      sourceKind: 'research',
      sourceIds: ['weger-2014-active-listening'],
      attributionLabel: 'Research-informed · Weger et al. (2014)',
      paragraphs: [
        'When someone shares something personal, it is easy to respond with "Oh, that sucks," "I totally get it," or immediate advice. Those replies are polite, yet they often leave the speaker unsure whether you actually understood them.',
        'In a study of initial conversations (Weger et al., 2014), participants whose partners used active listening—paraphrasing and asking follow-ups—reported feeling significantly more understood than those who received simple acknowledgments or advice.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Tanya',
            text: 'I’m glad my sister moved closer, honestly, I just didn’t expect to feel so crowded.',
          },
          {
            speaker: 'Friend',
            text: 'Yeah, family can be tough. You’ll adjust soon!',
          },
        ],
        question: 'Why might Tanya still not feel fully heard?',
        options: [
          {
            id: 'opt-a',
            text: 'The friend brushed past the mixed feeling ("glad, yet crowded") with a quick reassurance.',
            isBest: true,
            feedback:
              'Yes. Quick reassurance ("You’ll adjust soon!") skips over the tension she just trusted you with.',
          },
          {
            id: 'opt-b',
            text: 'The friend should have immediately given advice on setting boundaries.',
            isBest: false,
            feedback:
              'Jumping straight to advice before reflecting can also feel rushed. First show you understood both sides of what she said.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Tanya',
            text: 'I’m glad my sister moved closer, honestly, I just didn’t expect to feel so crowded.',
          },
          {
            speaker: 'You',
            text: 'It sounds like you really value having her nearby, and at the same time your personal space feels a bit squeezed.',
            highlight: true,
          },
        ],
        closingNote:
          'Holding both sides of a mixed feeling helps the speaker feel genuinely understood.',
      },
    },
    {
      id: 'l22-stage-2',
      stageNumber: 2,
      title: 'Mirroring vs Meaningful Reflection',
      subtitle: 'Adding clarity without sounding robotic',
      sourceKind: 'research',
      sourceIds: ['samhsa-tip35-reflective-listening'],
      attributionLabel: 'Adapted from counseling guidance · SAMHSA TIP 35',
      paragraphs: [
        'In communication training, a reflection is not a verbatim echo—it is a concise summary of what seems to matter most to the speaker, offered in natural everyday language.',
        'Good reflections work best when held lightly ("Sounds like…", "It seems like…") so the other person can easily say, "Yes, exactly—and also…" or gently correct you.',
      ],
    },
    {
      id: 'l22-stage-3',
      stageNumber: 3,
      title: 'Listening When Things Go Right',
      subtitle: 'Active-constructive responses to good news',
      sourceKind: 'research',
      sourceIds: ['gable-2004-acr'],
      attributionLabel: 'Research-informed · Gable et al. (2004)',
      paragraphs: [
        'Feeling heard is just as important during good news. Gable et al. (2004) found that responding actively and constructively to positive events—asking about what made it meaningful—supports stronger connection than passive "That’s nice" replies.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l22-ex-1',
      type: 'reflection-rewrite',
      lessonId: 'making-people-feel-heard',
      contextTag: 'Reflective listening',
      difficulty: 'standard',
      speakerName: 'Sam',
      statement: 'I feel like every time I clear one task, three more land on my desk.',
      weakReflection: 'Oh man, work is crazy right now.',
      weakLabel: 'Generic acknowledgment (glosses over the personal strain)',
      prompt: 'How could you reflect what Sam is experiencing in your own words?',
      strongReflections: [
        {
          style: 'Concise meaning',
          text: 'Sounds like you can’t even catch your breath before the pile grows again.',
          whyItWorks: 'Captures the feeling of relentlessness without parroting his exact words.',
        },
        {
          style: 'Tentative check',
          text: 'It must feel pretty discouraging when clearing things doesn’t actually give you relief.',
          whyItWorks: 'Names a plausible impact while leaving room for him to clarify.',
        },
      ],
      coachingNote:
        'Keep reflections shorter than the original statement whenever possible—punchy and human beats clinical.',
    },
    {
      id: 'l22-ex-2',
      type: 'reflection-rewrite',
      lessonId: 'making-people-feel-heard',
      contextTag: 'Reflective listening',
      difficulty: 'standard',
      speakerName: 'Tanya',
      statement: 'I’m glad my sister moved closer, honestly, I just didn’t expect to feel so crowded.',
      weakReflection: 'You’ll get used to it in a couple of weeks!',
      weakLabel: 'Premature reassurance (skips over the tension)',
      prompt: 'Write a reflection that acknowledges both her care for her sister and her need for space.',
      strongReflections: [
        {
          style: 'Double-sided reflection',
          text: 'You’re happy to have her close, and at the same time your personal space feels a bit squeezed.',
          whyItWorks: 'Validates both parts of the tension without taking a side.',
        },
        {
          style: 'Gentle check-in',
          text: 'Sounds like it’s a real adjustment having family nearby again.',
          whyItWorks: 'Simple, non-judgmental, and easy for Tanya to expand on.',
        },
      ],
      coachingNote:
        'Double-sided reflections ("on one hand… and at the same time…") are especially helpful for mixed emotions.',
    },
    {
      id: 'l22-ex-3',
      type: 'reflection-rewrite',
      lessonId: 'making-people-feel-heard',
      contextTag: 'Reflective listening',
      difficulty: 'challenging',
      speakerName: 'Priya',
      statement: 'My short film actually got selected for the local festival!',
      weakReflection: 'Nice, congrats!',
      weakLabel: 'Passive acknowledgment (ends the moment quickly)',
      prompt: 'Write a response that reflects the meaning of the win and invites her to share more.',
      strongReflections: [
        {
          style: 'Active-constructive',
          text: 'That’s huge—you’ve been working on that cut for months! How did you react when you got the email?',
          whyItWorks: 'Honours the effort behind the milestone and invites a story.',
        },
        {
          style: 'Warm curiosity',
          text: 'What a moment. Which scene are you most excited to see on a big screen?',
          whyItWorks: 'Specific, warm, and lets Priya savour the win.',
        },
      ],
      coachingNote:
        'You don’t need over-the-top hype—just specific attention to why the news matters to them.',
    },
    {
      id: 'l22-ex-4',
      type: 'branching-conversation',
      lessonId: 'making-people-feel-heard',
      contextTag: 'Reflective listening',
      difficulty: 'challenging',
      title: 'The Quiet Promotion Check-In',
      setting: 'Walking back from a team lunch',
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'Aarav',
          text: 'Everyone keeps congratulating me on leading the new project, and I just keep nodding along.',
          choices: [
            {
              id: 'c1',
              text: 'Sounds like the congratulations feel a bit out of step with how you’re actually feeling.',
              styleLabel: 'Reflective',
              feedback:
                'Strong reflection—you captured the gap between external praise and his internal experience without forcing a label.',
              isReasonable: true,
              nextNodeId: 'n2_open',
            },
            {
              id: 'c2',
              text: 'You earned it though! You should be proud of yourself.',
              styleLabel: 'Cheerleading',
              feedback:
                'Well-intended, but telling someone how they "should" feel can make them hide what is actually bothering them.',
              isReasonable: false,
              nextNodeId: 'n2_closed',
            },
          ],
        },
        n2_open: {
          id: 'n2_open',
          speaker: 'Aarav',
          text: 'Yeah… honestly, I’m worried they picked me only because nobody else had bandwidth.',
          choices: [
            {
              id: 'c3',
              text: 'It’s hard to enjoy the recognition if you’re wondering whether it was just about availability.',
              styleLabel: 'Meaning reflection',
              feedback:
                'Warm and accurate—Aarav feels heard rather than talked out of his concern.',
              isReasonable: true,
              nextNodeId: 'n3_end',
            },
          ],
        },
        n2_closed: {
          id: 'n2_closed',
          speaker: 'Aarav',
          text: 'Yeah, I guess so. Anyway, did you finish the slides for Thursday?',
          isEnd: true,
          endSummary:
            'Aarav shifted back to logistics. In a future attempt, try reflecting the mismatch first before reassuring.',
        },
        n3_end: {
          id: 'n3_end',
          speaker: 'Aarav',
          text: 'Exactly that. Thanks for not just telling me to cheer up—it helps to say it out loud.',
          isEnd: true,
          endSummary:
            'Reflecting without rushing to cheerlead gave Aarav room to share what was actually on his mind.',
        },
      },
    },
  ],
  challenges: [
    {
      id: 'ch-22-1',
      lessonId: 'making-people-feel-heard',
      order: 1,
      title: 'Reflect Before Reacting',
      shortLabel: 'Reflect once today',
      instruction:
        'In one conversation today—whether someone shares good news or a frustration—reflect back what seems to matter most in your own words before offering your opinion.',
      respectfulBoundaryNote:
        'Keep it brief and conversational so it feels natural rather than clinical.',
      lowEnergyFriendly: true,
      suggestedContext: 'A chat with a friend, partner, or teammate.',
    },
  ],
};
