import type { LessonDefinition } from '../../../types/content';

export const NAMING_THE_FEELING_LESSON: LessonDefinition = {
  id: 'naming-the-feeling',
  moduleId: 'module-02',
  lessonNumber: '2.3',
  tagline: 'Offer tentative emotional words—and welcome corrections.',
  primaryMechanic: 'Emotion explorer',
  version: '1.0.0',
  title: 'Naming the Feeling',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Emotional vocabulary', 'Tentative phrasing', 'Accepting corrections'],
  difficulty: 'Intermediate',
  learningObjective:
    'Recognize nuanced or mixed emotional possibilities, offer tentative emotion labels lightly, and adjust gracefully when the other person corrects your guess.',
  evaluationCriteria: [
    'Offers emotion labels tentatively rather than declaratively',
    'Recognizes mixed or nuanced emotions (e.g., relieved and bittersweet)',
    'Accepts corrections without defensiveness',
    'Avoids overriding the speaker’s stated feelings',
  ],
  keyTakeaway:
    'Tentatively naming a possible emotion ("Sounds like it might be a bit bittersweet") helps people feel understood when they are still sorting out what they feel—as long as you hold the label lightly and let them correct or refine it.',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 3,
    guidedOpenEndedAttemptsRequired: 2,
  },
  sources: [
    {
      id: 'eyal-2018-perspective-getting-23',
      kind: 'research',
      title:
        'Perspective Mistaking: Accurately Understanding the Mind of Another Requires Getting Perspective, Not Taking Perspective',
      authorsOrCreator: 'Tal Eyal, Mary Steffel, Nicholas Epley',
      year: '2018',
      publication: 'Journal of Personality and Social Psychology',
      doi: '10.1037/pspa0000115',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29620401/',
      summary:
        'Shows that people are often overconfident when guessing others’ internal states; checking directly with the other person improves accuracy.',
      supportsConcepts: [
        'Hold emotion guesses lightly and invite correction',
        'Avoid assuming you know someone’s feelings better than they do',
      ],
    },
    {
      id: 'samhsa-tip35-emotion-naming',
      kind: 'research',
      title: 'SAMHSA TIP 35: Enhancing Motivation for Change (Reflective Listening)',
      authorsOrCreator: 'Substance Abuse and Mental Health Services Administration',
      year: '2019',
      publication: 'Treatment Improvement Protocol Series 35, NBK64964',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK64964/',
      summary:
        'Describes offering emotional reflections as tentative hypotheses so the speaker feels safe to confirm, narrow, or correct the meaning.',
      supportsConcepts: ['Tentative phrasing and welcoming correction'],
      limitations:
        'Counseling communication guidance; not a guarantee that naming an emotion will automatically calm every person.',
    },
  ],
  workedExamples: [
    {
      id: 'we-23-1',
      context: 'Friend moving abroad',
      dialogue: [
        {
          speaker: 'Riya',
          text: 'Everything is finally packed for Berlin, and I just keep staring at my empty bookshelf.',
        },
        {
          speaker: 'You',
          text: 'It sounds like a mix of excitement and a real pang of goodbye—how is it hitting you?',
          highlight: true,
        },
      ],
      takeaway:
        'Naming the blend ("excitement and a pang of goodbye") with an open check lets Riya steer.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-23-1',
      title: 'Overriding the speaker’s own words',
      dialogue: [
        {
          speaker: 'Vikram',
          text: 'Honestly, I’m mostly just relieved the project is over.',
        },
        {
          speaker: 'You',
          text: 'No, you’re definitely angry at how they treated you—you’re just hiding it.',
        },
      ],
      whyItBackfires:
        'Telling someone their stated feeling is wrong turns listening into mind-reading and damages trust.',
      betterAlternative: 'Relieved makes total sense after how intense the last month was.',
    },
  ],
  stages: [
    {
      id: 'l23-stage-1',
      stageNumber: 1,
      title: 'Why Tentative Labels Work Better Than Verdicts',
      subtitle: 'Offering a word, not a diagnosis',
      sourceKind: 'research',
      sourceIds: ['eyal-2018-perspective-getting-23'],
      attributionLabel: 'Research-informed · Eyal, Steffel & Epley (2018)',
      paragraphs: [
        'When someone is venting or processing a change, naming a possible emotion can help them feel seen—but only when offered as a gentle guess ("Sounds frustrating", "Almost a bit bittersweet?") rather than a pronouncement ("You’re clearly jealous").',
        'Even if your guess is slightly off, a tentative label often prompts the speaker to clarify: "Not angry really, more disappointed." That correction is a win, not a mistake.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Karan',
            text: 'I got rejected from the fellowship, and honestly I’m just staring at the email.',
          },
          {
            speaker: 'Friend',
            text: 'You must be furious at the panel.',
          },
        ],
        question: 'What is risky about the friend’s response?',
        options: [
          {
            id: 'opt-a',
            text: 'It locks onto "furious" with certainty, when Karan might feel numb, disappointed, or embarrassed.',
            isBest: true,
            feedback:
              'Exactly. Staring at an email can mean shock, deflation, or quiet sadness rather than anger.',
          },
          {
            id: 'opt-b',
            text: 'It is always wrong to mention emotions after a rejection.',
            isBest: false,
            feedback:
              'A gentle emotional check can be supportive—the key is phrasing it tentatively so Karan can name what fits.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Karan',
            text: 'I got rejected from the fellowship, and honestly I’m just staring at the email.',
          },
          {
            speaker: 'You',
            text: 'That sounds pretty deflating—how is it landing right now?',
            highlight: true,
          },
        ],
        closingNote:
          'Holding the word lightly ("sounds pretty deflating") invites Karan to share or correct.',
      },
    },
    {
      id: 'l23-stage-2',
      stageNumber: 2,
      title: 'Mixed Emotions & Positive Nuance',
      subtitle: 'Beyond "happy" and "sad"',
      sourceKind: 'app_framework',
      sourceIds: ['samhsa-tip35-emotion-naming'],
      attributionLabel: 'Practical communication skill',
      paragraphs: [
        'Everyday life is full of blended emotions: proud yet nervous, relieved yet sad, excited yet overwhelmed. Naming just one side can miss half the story.',
        'Remember also that naming an emotion does not magically calm every situation—its purpose is to help the other person feel understood on their own terms.',
      ],
    },
    {
      id: 'l23-stage-3',
      stageNumber: 3,
      title: 'Accepting Corrections Gracefully',
      subtitle: 'When they say "Actually, it’s more like…"',
      sourceKind: 'research',
      sourceIds: ['eyal-2018-perspective-getting-23'],
      attributionLabel: 'Perspective-getting principle',
      paragraphs: [
        'If someone says "I’m not really anxious, just tired of waiting," accept it right away: "Ah, got it—more worn out by the wait than worried."',
        'Never argue with someone about what they are feeling.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l23-ex-1',
      type: 'emotion-explorer',
      lessonId: 'naming-the-feeling',
      contextTag: 'Emotion naming',
      difficulty: 'standard',
      speakerName: 'Riya',
      statement:
        'Everything is finally packed for Berlin, and I just keep staring at my empty bookshelf.',
      prompt: 'Which emotional experiences could plausibly fit what Riya just shared?',
      candidateEmotions: [
        {
          label: 'Bittersweet',
          plausible: true,
          nuance: 'Moving forward while feeling the weight of leaving familiar things behind.',
        },
        {
          label: 'Quietly overwhelmed',
          plausible: true,
          nuance: 'The reality of a big transition hitting all at once.',
        },
        {
          label: 'Excited yet nostalgic',
          plausible: true,
          nuance: 'Positive anticipation mixed with attachment to home.',
        },
        {
          label: 'Definitely regretting the move',
          plausible: false,
          nuance: 'Over-interprets a normal reflective pause as regret.',
        },
      ],
      allowInsufficientInfo: true,
      tentativeResponses: [
        'Sounds like a real mix of "it’s actually happening" and saying goodbye—what’s going through your head?',
        'Seeing the room empty makes it feel real, doesn’t it? How are you feeling about the move?',
      ],
      coachingNote:
        'Look for words that honour both the excitement and the goodbye without assuming regret.',
    },
    {
      id: 'l23-ex-2',
      type: 'emotion-explorer',
      lessonId: 'naming-the-feeling',
      contextTag: 'Emotion naming',
      difficulty: 'challenging',
      speakerName: 'Karan',
      statement: 'I got rejected from the fellowship, and honestly I’m just staring at the email.',
      prompt: 'Select the plausible emotional states before checking in.',
      candidateEmotions: [
        {
          label: 'Numb or stunned',
          plausible: true,
          nuance: '"Just staring" often points to initial shock or processing.',
        },
        {
          label: 'Disappointed or deflated',
          plausible: true,
          nuance: 'A natural response after investing hope and effort.',
        },
        {
          label: 'Furious at the reviewers',
          plausible: false,
          nuance: 'Possible for some people, but nothing in his words indicates anger yet.',
        },
      ],
      allowInsufficientInfo: true,
      tentativeResponses: [
        'I’m sorry, Karan. That sounds pretty deflating—how are you holding up?',
        'Oof, that’s tough news. Do you want to talk about it, or just take a breather?',
      ],
      coachingNote:
        'Matching his quiet tone works better than projecting big anger onto him.',
    },
    {
      id: 'l23-ex-3',
      type: 'branching-conversation',
      lessonId: 'naming-the-feeling',
      contextTag: 'Emotion naming',
      difficulty: 'challenging',
      title: 'Handling a Correction Gracefully',
      setting: 'Post-presentation debrief',
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'Maya',
          text: 'Well, the board Q&A is finally done. That was forty minutes of nonstop questions.',
          choices: [
            {
              id: 'c1',
              text: 'Sounds pretty exhausting—are you feeling drained or relieved?',
              styleLabel: 'Tentative check',
              feedback: 'Giving two gentle possibilities makes it easy for Maya to steer.',
              isReasonable: true,
              nextNodeId: 'n2_correct',
            },
          ],
        },
        n2_correct: {
          id: 'n2_correct',
          speaker: 'Maya',
          text: 'Actually, I’m not even drained—I’m kind of energized! They asked sharp questions because they cared.',
          choices: [
            {
              id: 'c2',
              text: 'Oh, I love that—so it felt like real engagement rather than grilling!',
              styleLabel: 'Accept correction',
              feedback:
                'Great pivot. You updated your understanding immediately and matched her positive energy.',
              isReasonable: true,
              nextNodeId: 'n3_done',
            },
            {
              id: 'c3',
              text: 'Are you sure? You looked pretty tense up there.',
              styleLabel: 'Push back',
              feedback:
                'Arguing with her own account of how she feels undermines trust.',
              isReasonable: false,
              nextNodeId: 'n3_flat',
            },
          ],
        },
        n3_done: {
          id: 'n3_done',
          speaker: 'Maya',
          text: 'Yes! Exactly—now I actually know what to refine for next month.',
          isEnd: true,
          endSummary:
            'Welcoming her correction turned a minor guess into genuine shared enthusiasm.',
        },
        n3_flat: {
          id: 'n3_flat',
          speaker: 'Maya',
          text: 'No, really, I’m fine. Anyway, I should grab some water.',
          isEnd: true,
          endSummary:
            'Insisting on your own read caused Maya to wrap up the chat.',
        },
      },
    },
    {
      id: 'l23-ex-4',
      type: 'open-ended',
      lessonId: 'naming-the-feeling',
      contextTag: 'Emotion naming',
      difficulty: 'challenging',
      speakerName: 'Zoya',
      situation: 'A friend just finished paying off her student loan.',
      statement: 'I just made the final loan payment. It feels weird—I’ve had it over my head for six years.',
      sampleResponses: [
        'Six years is huge! Does it feel surreal and freeing, or still sinking in?',
        'What a milestone. Sounds like a mix of relief and disbelief—how does it feel right now?',
        'After six years, I can imagine it takes a moment to register—are you mostly relieved or just stunned?',
      ],
      coachingNote:
        'Notice "feels weird" can mean surreal, relieved, or disoriented—offer words lightly.',
    },
  ],
  challenges: [
    {
      id: 'ch-23-1',
      lessonId: 'naming-the-feeling',
      order: 1,
      title: 'Offer One Tentative Feeling Word',
      shortLabel: 'Tentative emotion check',
      instruction:
        'In one conversation today, offer a light, tentative emotion word ("Sounds like it might feel…") and pay attention to whether the person confirms or refines it.',
      respectfulBoundaryNote:
        'If they correct your word, accept their correction warmly without defending your guess.',
      lowEnergyFriendly: true,
      suggestedContext: 'A conversation with someone you know fairly well.',
    },
  ],
};
