import type { SourceReference } from '../../../types/content';

export const FOLLOW_UP_SOURCES: SourceReference[] = [
  {
    id: 'brooks-2025-talk',
    kind: 'book',
    title: 'Talk: The Science of Conversation and the Art of Being Ourselves (HBS Working Knowledge Excerpt)',
    authorsOrCreator: 'Alison Wood Brooks',
    year: '2025',
    publication: 'Harvard Business School Working Knowledge (published Jan 31, 2025; book published Jan 21, 2025)',
    url: 'https://www.library.hbs.edu/working-knowledge/elements-of-meaningful-conversation-fewer-mirror-questions-more-follow-ups',
    summary:
      'Describes four dominant question types observed in 15-minute get-to-know-you conversations among 398 strangers: introductory, mirror, topic-switching, and follow-up questions. Explains why mirror questions are easy but do not drive the liking boost, while follow-up questions show partners they have been heard.',
    supportsConcepts: [
      'Four question types: introductory, mirror, topic-switching, follow-up',
      'Mirror questions reciprocate out of politeness norms rather than deeper curiosity',
      'Topic-switching questions initiate a new subject and end the previous one',
      'Follow-up questions drive the interpersonal liking benefits of asking more questions',
    ],
    limitations:
      'Derived from 15-minute get-to-know-you conversations among strangers; conversational norms vary across relationships and cultures.',
  },
  {
    id: 'huang-2017-jpsp',
    kind: 'research',
    title: "It Doesn't Hurt to Ask: Question-Asking Increases Liking",
    authorsOrCreator: 'Karen Huang, Michael Yeomans, Alison Wood Brooks, Julia Minson, Francesca Gino',
    year: '2017',
    publication:
      'Journal of Personality and Social Psychology, Vol. 113, Issue 3, pp. 430–452 (2025 correction: Vol. 128, Issue 3, p. 669, DOI: 10.1037/pspi0000491)',
    doi: '10.1037/pspi0000097',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28447835/',
    summary:
      'Across three studies of live dyadic conversations (including online get-to-know-you chats and face-to-face speed-dating), people who asked more questions—especially follow-up questions—were better liked by conversation partners. Perceived responsiveness (listening, understanding, validation, and care) explained this effect. A 2025 independent audit noted minor reporting errors while confirming all conclusions remain valid.',
    supportsConcepts: [
      'Follow-up questions are associated with greater interpersonal liking in studied conversations',
      'Perceived responsiveness explains why question-asking improves how partners feel',
      'People often underestimate how positively partners respond to thoughtful questions',
    ],
    limitations:
      'Findings reflect studied dyadic get-to-know-you and speed-dating contexts. Asking more questions does not guarantee liking in every interaction or excuse intrusive questioning.',
  },
  {
    id: 'unmute-notice-choose-explore',
    kind: 'app_framework',
    title: 'NOTICE → CHOOSE → EXPLORE Practice Framework',
    authorsOrCreator: 'UNMUTE Coaching Design',
    year: '2026',
    summary:
      'An original, practical three-step drill created for UNMUTE to help learners spot conversational details, select one appropriate thread, and formulate a relevant follow-up question.',
    supportsConcepts: [
      'Stage 4 practical technique (NOTICE → CHOOSE → EXPLORE)',
      'Detail-spotting exercises (Exercise C)',
    ],
    limitations:
      'Practical application framework for deliberate practice; not an empirically validated clinical or psychometric instrument.',
  },
  {
    id: 'unmute-react-share-explore',
    kind: 'app_framework',
    title: 'REACT → SHARE → EXPLORE Coaching Pattern',
    authorsOrCreator: 'UNMUTE Coaching Design',
    year: '2026',
    summary:
      'An original coaching pattern created for UNMUTE to help learners avoid turning conversations into one-sided interviews by balancing curiosity with brief personal reactions and sharing.',
    supportsConcepts: [
      'Stage 5 avoiding the interview effect (REACT → SHARE → EXPLORE)',
      'Balanced contribution in branching conversations',
    ],
    limitations:
      'Optional conversational coaching guideline; adapt naturally to the situation and the other person’s energy.',
  },
];
