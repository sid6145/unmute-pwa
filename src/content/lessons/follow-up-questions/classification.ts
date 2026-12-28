import type { ClassificationExercise } from '../../../types/content';

export const CLASSIFICATION_EXERCISES: ClassificationExercise[] = [
  {
    id: 'cls-01',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Social gathering',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'You', text: "Hi, I'm Rohan. Have we met at Priya's dinner last month?" },
    ],
    targetQuestion: "Have we met at Priya's dinner last month?",
    correctAnswer: 'introductory',
    optionExplanations: {
      introductory:
        'Correct. This opens the interaction and orients both speakers to each other at the start of a conversation.',
      mirror:
        'Not quite—a mirror question repeats or bounces back a question the other person just asked you.',
      'topic-switching':
        'No previous topic had been established yet; this is an opening question.',
      'follow-up':
        'There was no prior statement from the other person to build on yet.',
    },
  },
  {
    id: 'cls-02',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Office corridor',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Colleague', text: "Hey! How's your week going so far?" },
      { speaker: 'You', text: "Pretty busy, actually. How's yours going?", highlight: true },
    ],
    targetQuestion: "How's yours going?",
    correctAnswer: 'mirror',
    optionExplanations: {
      introductory:
        'It feels like small talk, but because it directly bounces back the exact question just asked, it is a mirror question.',
      mirror:
        'Correct. Returning the same question ("How’s yours going?") is a classic mirror question—polite and easy, though less specific than a follow-up.',
      'topic-switching':
        'It stays on the same general greeting rather than introducing a new subject.',
      'follow-up':
        'The colleague hadn’t shared any details yet, so this just reflects their question back.',
    },
  },
  {
    id: 'cls-03',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Weekend catch-up',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Friend', text: 'I spent all Saturday cleaning out my old cupboard and found my college diaries.' },
      { speaker: 'You', text: 'Oh, no way—what was the funniest thing you read in them?', highlight: true },
    ],
    targetQuestion: 'What was the funniest thing you read in them?',
    correctAnswer: 'follow-up',
    optionExplanations: {
      introductory:
        'This goes straight into a specific detail mid-conversation rather than opening small talk.',
      mirror:
        'Your friend made a statement rather than asking you a question.',
      'topic-switching':
        'It stays directly on the college diaries your friend just mentioned.',
      'follow-up':
        'Correct. It picks up a concrete detail ("college diaries") and invites a story.',
    },
  },
  {
    id: 'cls-04',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Lunch break',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Colleague', text: 'Traffic on the Western Express Highway was brutal this morning.' },
      { speaker: 'You', text: 'Rough start. By the way, have you tried that new South Indian place near the station?', highlight: true },
    ],
    targetQuestion: 'Have you tried that new South Indian place near the station?',
    correctAnswer: 'topic-switching',
    optionExplanations: {
      introductory:
        'They were already talking about traffic; this shifts to a distinct new subject.',
      mirror:
        'Nothing was mirrored back here.',
      'topic-switching':
        'Correct. Moving from morning traffic to a new restaurant closes the traffic thread and opens a fresh topic.',
      'follow-up':
        'It does not ask about the traffic or commute; it pivots to food.',
    },
  },
  {
    id: 'cls-05',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Gym',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Acquaintance', text: 'Do you usually work out in the mornings?' },
      { speaker: 'You', text: 'Mostly evenings after work. Do you usually come in the mornings?', highlight: true },
    ],
    targetQuestion: 'Do you usually come in the mornings?',
    correctAnswer: 'mirror',
    optionExplanations: {
      introductory:
        'Although early in a chat, this directly repeats the question just asked.',
      mirror:
        'Correct. Reciprocating "Do you usually...?" verbatim is a mirror question. Adding a twist like "What do you like about morning sessions?" would turn it into a follow-up.',
      'topic-switching':
        'It stays on the exact same gym-schedule question.',
      'follow-up':
        'They didn’t answer about their own routine yet—you only echoed their question.',
    },
  },
  {
    id: 'cls-06',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Career change',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Friend', text: "I'm thinking of leaving consulting and joining a small climate-tech team." },
      { speaker: 'You', text: 'That sounds like a big shift—what drew you to climate-tech specifically?', highlight: true },
    ],
    targetQuestion: 'What drew you to climate-tech specifically?',
    correctAnswer: 'follow-up',
    optionExplanations: {
      introductory:
        'This dives into a meaningful personal decision mid-conversation.',
      mirror:
        'The friend shared a statement, not a question.',
      'topic-switching':
        'It stays right on their career move.',
      'follow-up':
        'Correct. It zooms in on "climate-tech" and invites them to share their motivation.',
    },
  },
  {
    id: 'cls-07',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Conference coffee line',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Stranger', text: 'Hi there—is this the line for filter coffee or just espresso?' },
    ],
    targetQuestion: 'Is this the line for filter coffee or just espresso?',
    correctAnswer: 'introductory',
    optionExplanations: {
      introductory:
        'Correct. Situational openers like this orient two strangers to the shared moment and start small talk.',
      mirror:
        'No question was asked beforehand.',
      'topic-switching':
        'There was no prior conversation to switch away from.',
      'follow-up':
        'Nothing had been said yet to follow up on.',
    },
  },
  {
    id: 'cls-08',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Movies',
    difficulty: 'challenging',
    dialogue: [
      { speaker: 'Friend', text: 'Honestly, the last two thriller movies I watched felt pretty predictable.' },
      { speaker: 'You', text: 'Yeah, same. Have you booked your tickets for the Pune trip yet?', highlight: true },
    ],
    targetQuestion: 'Have you booked your tickets for the Pune trip yet?',
    correctAnswer: 'topic-switching',
    optionExplanations: {
      introductory:
        'You are already mid-conversation, not opening an interaction.',
      mirror:
        'No question is being reciprocated.',
      'topic-switching':
        'Correct. Moving from predictable thrillers to an upcoming Pune trip initiates a brand-new subject.',
      'follow-up':
        'It leaves the movie topic behind rather than exploring what made the thrillers predictable.',
    },
  },
  {
    id: 'cls-09',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Hobbies',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Cousin', text: 'I finally bought a second-hand keyboard to learn piano properly.' },
      { speaker: 'You', text: 'Nice! Are you following an online course or figuring it out by ear?', highlight: true },
    ],
    targetQuestion: 'Are you following an online course or figuring it out by ear?',
    correctAnswer: 'follow-up',
    optionExplanations: {
      introductory:
        'This explores a specific hobby detail your cousin just shared.',
      mirror:
        'Your cousin did not ask a question.',
      'topic-switching':
        'It stays directly on learning piano.',
      'follow-up':
        'Correct. Offering two concrete possibilities ("online course or by ear") makes it easy for them to elaborate.',
    },
  },
  {
    id: 'cls-10',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'New neighbour',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'You', text: 'Hey, welcome to the building! Which floor are you moving into?' },
    ],
    targetQuestion: 'Which floor are you moving into?',
    correctAnswer: 'introductory',
    optionExplanations: {
      introductory:
        'Correct. This is a friendly opening question that helps two neighbours orient themselves.',
      mirror:
        'No prior question was asked.',
      'topic-switching':
        'There was no previous topic.',
      'follow-up':
        'Once they answer, your next question about unpacking or the neighbourhood could become a follow-up.',
    },
  },
  {
    id: 'cls-11',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Team standup',
    difficulty: 'challenging',
    dialogue: [
      { speaker: 'Teammate', text: 'I’m feeling much better now—what are you up to this weekend?' },
      { speaker: 'You', text: 'Probably catching up on sleep! What are you up to this weekend?', highlight: true },
    ],
    targetQuestion: 'What are you up to this weekend?',
    correctAnswer: 'mirror',
    optionExplanations: {
      introductory:
        'You are already talking; this directly echoes their question back.',
      mirror:
        'Correct. Repeating "What are you up to this weekend?" is a mirror question. Note that you also missed a chance to ask about them feeling better.',
      'topic-switching':
        'It keeps the exact same weekend prompt.',
      'follow-up':
        'It does not explore why they weren’t feeling well or anything they shared.',
    },
  },
  {
    id: 'cls-12',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Travel',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'Friend', text: 'Our Spiti Valley road trip got delayed by rain, so we stayed in a tiny homestay for two extra days.' },
      { speaker: 'You', text: 'Two extra days in a tiny homestay sounds memorable—what did you all end up doing there?', highlight: true },
    ],
    targetQuestion: 'What did you all end up doing there?',
    correctAnswer: 'follow-up',
    optionExplanations: {
      introductory:
        'This is deep into an ongoing story.',
      mirror:
        'No question was mirrored.',
      'topic-switching':
        'It stays right inside the homestay detail.',
      'follow-up':
        'Correct. It zooms in on an unexpected twist ("two extra days in a tiny homestay") and invites the story.',
    },
  },
  {
    id: 'cls-13',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Food & cooking',
    difficulty: 'challenging',
    dialogue: [
      { speaker: 'Friend', text: 'My pressure cooker whistle broke right in the middle of making dal.' },
      { speaker: 'You', text: 'Oh no! Anyway, did you see that India won the test match?', highlight: true },
    ],
    targetQuestion: 'Did you see that India won the test match?',
    correctAnswer: 'topic-switching',
    optionExplanations: {
      introductory:
        'Not an opener—you are pivoting mid-chat.',
      mirror:
        'No question was returned.',
      'topic-switching':
        'Correct. Jumping from a broken pressure cooker to cricket is a clear topic-switch (and a bit abrupt if they wanted to vent!).',
      'follow-up':
        'It abandons the cooking mishap completely.',
    },
  },
  {
    id: 'cls-14',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Networking meetup',
    difficulty: 'standard',
    dialogue: [
      { speaker: 'You', text: "Hi, I'm Meera. What brought you to tonight's design meetup?" },
    ],
    targetQuestion: "What brought you to tonight's design meetup?",
    correctAnswer: 'introductory',
    optionExplanations: {
      introductory:
        'Correct. It is a thoughtful introductory question that opens the conversation around a shared event.',
      mirror:
        'No question was asked first.',
      'topic-switching':
        'It starts the conversation rather than switching topics.',
      'follow-up':
        'Nothing has been shared yet to follow up on.',
    },
  },
  {
    id: 'cls-15',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Childhood memories',
    difficulty: 'challenging',
    dialogue: [
      { speaker: 'Friend', text: 'Where did you grow up? I spent my school years in Kochi.' },
      { speaker: 'You', text: 'I grew up in Jaipur! Where did you grow up again—oh, Kochi. Did you like it?', highlight: true },
      { speaker: 'Friend', text: 'Yeah, loved it. What about you—did you like Jaipur?' },
    ],
    targetQuestion: 'Did you like Jaipur?',
    correctAnswer: 'mirror',
    optionExplanations: {
      introductory:
        'They are already several turns into discussing hometowns.',
      mirror:
        'Correct. The friend is echoing your "Did you like it?" right back to you—a classic polite mirror question.',
      'topic-switching':
        'The topic is still hometowns.',
      'follow-up':
        'It repeats your exact phrasing rather than asking something specific about Jaipur.',
    },
  },
  {
    id: 'cls-16',
    lessonId: 'follow-up-questions',
    type: 'classification',
    contextTag: 'Everyday inconvenience',
    difficulty: 'challenging',
    dialogue: [
      { speaker: 'Colleague', text: 'I spent forty minutes on hold with my bank just to update my address.' },
      { speaker: 'You', text: 'Wait—forty minutes? Did they at least fix it on that call, or do you have to visit a branch?', highlight: true },
    ],
    targetQuestion: 'Did they at least fix it on that call, or do you have to visit a branch?',
    correctAnswer: 'follow-up',
    optionExplanations: {
      introductory:
        'This responds directly to an annoyance they just shared.',
      mirror:
        'No question was asked by the colleague.',
      'topic-switching':
        'It stays on the bank call experience.',
      'follow-up':
        'Correct. It validates the frustration and asks about the outcome of the exact situation they described.',
    },
  },
];
