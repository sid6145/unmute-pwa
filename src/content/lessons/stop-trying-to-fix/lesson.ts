import type { LessonDefinition } from '../../../types/content';

export const STOP_TRYING_TO_FIX_LESSON: LessonDefinition = {
  id: 'stop-trying-to-fix',
  moduleId: 'module-02',
  lessonNumber: '2.5',
  tagline: 'Match the kind of support someone actually wants right now.',
  primaryMechanic: 'Support simulator',
  version: '1.0.0',
  title: 'Stop Trying to Fix Everything',
  category: 'Emotional Intelligence & Listening',
  secondarySkills: ['Support matching', 'Asking before advising', 'Practical helpfulness'],
  difficulty: 'Intermediate',
  learningObjective:
    'Recognize when someone wants to be heard versus when they are asking for practical solutions, and ask a brief preference check before offering unsolicited advice.',
  evaluationCriteria: [
    'Recognizes cues for venting vs problem-solving',
    'Asks before giving unsolicited advice when unclear',
    'Delivers practical help cleanly when explicitly requested',
    'Avoids assuming advice is always unwelcome',
  ],
  keyTakeaway:
    'Neither pure listening nor immediate problem-solving fits every moment. The simplest way to avoid mismatching support is to listen first and ask: "Do you want to vent right now, or brainstorm options together?"',
  thresholds: {
    theoryStagesRequired: 3,
    guidedObjectiveAttemptsRequired: 3,
    guidedOpenEndedAttemptsRequired: 2,
  },
  sources: [
    {
      id: 'advice-solicitation-2020',
      kind: 'research',
      title:
        'The Contextual Effects of Advice Solicitation on Advice Outcomes: The Role of Perceived Face Threats and Psychological Reactance',
      authorsOrCreator: 'Communication Monographs (2020)',
      year: '2020',
      publication: 'Communication Monographs',
      doi: '10.1080/03637751.2019.1641729',
      url: 'https://doi.org/10.1080/03637751.2019.1641729',
      summary:
        'Examines how solicited versus unsolicited advice shapes perceived face threat and psychological reactance depending on the relational and conversational context.',
      supportsConcepts: [
        'Unsolicited advice can trigger reactance in some contexts, while solicited advice is often welcomed',
        'Context and framing shape whether advice helps or creates friction',
      ],
      limitations:
        'Does not support claiming that advice is universally harmful—when someone asks for help, practical input is appropriate.',
    },
    {
      id: 'weger-2014-support-matching',
      kind: 'research',
      title: 'The Relative Effectiveness of Active Listening in Initial Interactions',
      authorsOrCreator: 'Harry Weger Jr. et al.',
      year: '2014',
      publication: 'International Journal of Listening',
      doi: '10.1080/10904018.2013.813234',
      url: 'https://stars.library.ucf.edu/scopus2010/9657/',
      summary:
        'Participants receiving active listening felt more understood than those receiving unsolicited advice during initial personal disclosures.',
      supportsConcepts: ['Listening before advising supports perceived understanding'],
    },
  ],
  workedExamples: [
    {
      id: 'we-25-1',
      context: 'Checking support preference',
      dialogue: [
        {
          speaker: 'Ishaan',
          text: 'My roommate left dishes in the sink all week again and I’m losing my patience.',
        },
        {
          speaker: 'You',
          text: 'Ugh, coming home to that every day wears on you. Do you just want to vent, or do you want to bounce around ways to bring it up?',
          highlight: true,
        },
      ],
      takeaway:
        'A brief check respects Ishaan’s agency—sometimes he wants a sounding board, sometimes a script.',
    },
    {
      id: 'we-25-2',
      context: 'Explicit request for practical help',
      dialogue: [
        {
          speaker: 'Tara',
          text: 'I have three competing deadlines tomorrow and honestly I’m stuck—how would you prioritize these?',
        },
        {
          speaker: 'You',
          text: 'Let’s sort them together. Which one has the earliest hard cutoff or blocks someone else?',
          highlight: true,
        },
      ],
      takeaway:
        'When someone explicitly asks for practical help, withholding it to "just reflect" feels unhelpful. Match their request.',
    },
  ],
  counterexamples: [
    {
      id: 'ce-25-1',
      title: 'Turning a vent into an instant checklist',
      dialogue: [
        {
          speaker: 'Ishaan',
          text: 'I had such a brutal day—nothing went right with the client demo.',
        },
        {
          speaker: 'You',
          text: 'Next time you should send a pre-read 24 hours earlier and test screen-sharing twice.',
        },
      ],
      whyItBackfires:
        'Jumping straight into post-mortem fixes when someone is still absorbing a rough day can feel critical or dismissive.',
      betterAlternative: 'That sounds draining—what part went sideways during the demo?',
    },
  ],
  stages: [
    {
      id: 'l25-stage-1',
      stageNumber: 1,
      title: 'Why Fixing Can Feel Like Dismissing',
      subtitle: 'Emotional venting vs problem-solving',
      sourceKind: 'research',
      sourceIds: ['advice-solicitation-2020', 'weger-2014-support-matching'],
      attributionLabel: 'Research-informed · Weger et al. (2014) & Advice Solicitation (2020)',
      paragraphs: [
        'When someone we care about shares a problem, wanting to fix it comes from generosity. Yet jumping straight into solutions can unintentionally signal "Let’s wrap up this feeling quickly" or trigger pushback.',
        'At the same time, advice is not universally unwanted! When someone genuinely asks "What would you do?", offering thoughtful options is caring and useful. The skill is matching the moment.',
      ],
      initialCheck: {
        dialogue: [
          {
            speaker: 'Aditi',
            text: 'I’m just exhausted from trying to coordinate everyone’s schedules for this trip.',
          },
          {
            speaker: 'Friend',
            text: 'Just make a shared poll and give them a 24-hour deadline. Easy.',
          },
        ],
        question: 'What might feel off about the friend’s reply?',
        options: [
          {
            id: 'opt-a',
            text: 'Aditi didn’t ask for a tool yet—calling it "Easy" minimizes how tired she feels.',
            isBest: true,
            feedback:
              'Exactly. Even a smart tip lands poorly when it brushes past the speaker’s frustration.',
          },
          {
            id: 'opt-b',
            text: 'You should never suggest a poll in any conversation.',
            isBest: false,
            feedback:
              'A poll might be helpful later—just acknowledge her fatigue first or ask if she wants ideas.',
          },
        ],
        improvedDialogue: [
          {
            speaker: 'Aditi',
            text: 'I’m just exhausted from trying to coordinate everyone’s schedules for this trip.',
          },
          {
            speaker: 'You',
            text: 'Herding everyone’s calendars is genuinely draining. Do you want to vent about it, or figure out a way to simplify it?',
            highlight: true,
          },
        ],
        closingNote:
          'A 5-second preference check turns guessing into collaboration.',
      },
    },
    {
      id: 'l25-stage-2',
      stageNumber: 2,
      title: 'Reading Support Cues',
      subtitle: 'When to listen, when to ask, when to help',
      sourceKind: 'app_framework',
      sourceIds: ['advice-solicitation-2020'],
      attributionLabel: 'Practical framework · Support matching',
      paragraphs: [
        '• Venting cues ("I’m just so tired of…", "I needed to get that off my chest"): lead with empathy and reflection.',
        '• Ambiguous cues (describing a dilemma without asking): acknowledge first, then ask "Want a sounding board or ideas?"',
        '• Help-seeking cues ("What would you do?", "Can you look at this?"): give clear, collaborative practical help.',
      ],
    },
    {
      id: 'l25-stage-3',
      stageNumber: 3,
      title: 'Offering Advice Without Pressure',
      subtitle: 'If they say yes to ideas',
      sourceKind: 'app_framework',
      sourceIds: ['advice-solicitation-2020'],
      attributionLabel: 'Low-reactance framing',
      paragraphs: [
        'Even after someone asks for suggestions, framing options lightly ("One thing that worked for me was…", "Would it help if…") keeps them in the driver’s seat.',
      ],
    },
  ],
  exercises: [
    {
      id: 'l25-ex-1',
      type: 'support-simulator',
      lessonId: 'stop-trying-to-fix',
      contextTag: 'Support matching',
      difficulty: 'standard',
      speakerName: 'Ishaan',
      setting: 'Kitchen table after work',
      turns: [
        {
          id: 't1',
          speakerText: 'Ugh, my roommate left dirty pans in the sink all week again. I’m just fried.',
          supportCue: 'He is expressing frustration and fatigue—no request for a script yet.',
          choices: [
            {
              id: 'c1',
              actionLabel: 'Listen + ask preference',
              text: 'Coming home to a pile of dishes every day gets old fast. Do you just want to vent, or bounce around ways to bring it up?',
              isMatched: true,
              feedback:
                'Great match. You acknowledged the annoyance and let him choose whether he wants ideas.',
            },
            {
              id: 'c2',
              actionLabel: 'Immediate fix',
              text: 'Just put all his dirty pans in a bin outside his door tonight.',
              isMatched: false,
              feedback:
                'Jumping straight to a drastic tactic before checking how he wants to handle it can escalate things.',
            },
          ],
        },
        {
          id: 't2',
          speakerText: 'Actually, I do want to bring it up tomorrow without starting a fight—how would you phrase it?',
          supportCue: 'Explicit shift: Ishaan is now asking for practical wording.',
          choices: [
            {
              id: 'c3',
              actionLabel: 'Keep reflecting only',
              text: 'It sounds really hard to bring up without a fight.',
              isMatched: false,
              feedback:
                'He just asked "how would you phrase it?"—withholding practical help now feels evasive.',
            },
            {
              id: 'c4',
              actionLabel: 'Offer collaborative practical wording',
              text: 'Maybe something casual like: "Hey, can we agree on a 24-hour sink rule so neither of us gets stuck cooking around old pans?"',
              isMatched: true,
              feedback:
                'Spot on. You matched his explicit request with a concrete, low-blame option.',
            },
          ],
        },
      ],
      coachingNote:
        'Support needs can shift mid-conversation—keep noticing whether they want empathy or options.',
    },
    {
      id: 'l25-ex-2',
      type: 'open-ended',
      lessonId: 'stop-trying-to-fix',
      contextTag: 'Support matching',
      difficulty: 'challenging',
      speakerName: 'Tara',
      situation: 'Voice note / text from a friend',
      statement: 'I have three deadlines tomorrow and I haven’t even started the slides.',
      sampleResponses: [
        'That sounds like a lot on your plate tonight. Do you want a quick distraction, a pep talk, or help breaking it down?',
        'Oof, three deadlines at once is brutal. Would it help to talk through what to tackle first, or do you just need to vent?',
        'That’s a heavy crunch. Vent mode or triage mode—what helps most right now?',
      ],
      coachingNote:
        'Acknowledge the pressure in one line, then offer a simple choice.',
    },
    {
      id: 'l25-ex-3',
      type: 'branching-conversation',
      lessonId: 'stop-trying-to-fix',
      contextTag: 'Support matching',
      difficulty: 'challenging',
      title: 'The Missed Deadline',
      setting: 'Office hallway',
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'Dev',
          text: 'Marketing changed the brief twice this week and now our launch is slipping.',
          choices: [
            {
              id: 'c1',
              text: 'Moving targets like that are exhausting. Are you looking for a sounding board right now or ideas on pushing back?',
              styleLabel: 'Support check',
              feedback: 'Gives Dev control over what happens next.',
              isReasonable: true,
              nextNodeId: 'n2_open',
            },
            {
              id: 'c2',
              text: 'You should have locked the brief in writing on Monday.',
              styleLabel: 'Hindsight advice',
              feedback: 'Hindsight critique adds sting without helping right now.',
              isReasonable: false,
              nextNodeId: 'n2_defensive',
            },
          ],
        },
        n2_open: {
          id: 'n2_open',
          speaker: 'Dev',
          text: 'Honestly, both—I needed to vent for a second, and I’d love a second pair of eyes on my email to them.',
          isEnd: true,
          endSummary:
            'Checking first gave Dev space to breathe and made him genuinely receptive to your help.',
        },
        n2_defensive: {
          id: 'n2_defensive',
          speaker: 'Dev',
          text: 'I tried, they escalated it anyway. Never mind, I’ll handle it.',
          isEnd: true,
          endSummary:
            'Unsolicited hindsight triggered defensiveness and closed off collaboration.',
        },
      },
    },
  ],
  challenges: [
    {
      id: 'ch-25-1',
      lessonId: 'stop-trying-to-fix',
      order: 1,
      title: 'Ask Before Advising Once',
      shortLabel: 'Check support type',
      instruction:
        'The next time someone shares a frustration, pause before giving advice and ask: "Do you want to vent right now, or brainstorm options?"',
      respectfulBoundaryNote:
        'If they say they just want to vent, stick to listening without sneaking advice in anyway.',
      lowEnergyFriendly: true,
      suggestedContext: 'A friend, partner, or coworker sharing a stressful moment.',
    },
  ],
};
