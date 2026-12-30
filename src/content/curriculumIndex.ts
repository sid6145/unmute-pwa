// AUTO-GENERATED from canonical lesson/module files via scripts/generate-curriculum-index.mjs.
// Do not edit manually; re-run `node scripts/generate-curriculum-index.mjs` after content edits.
import type {
  CurriculumIndexData,
  ExerciseIndexEntry,
  LessonMetadata,
  MasteryScenarioMetadata,
  ModuleDefinition,
  RealWorldChallenge,
  SourceReference,
} from '../types/content';

export const MODULES: ModuleDefinition[] = [
  {
    "id": "module-01",
    "number": "01",
    "title": "Conversational Flow",
    "tagline": "Keep everyday conversations natural, curious, and balanced.",
    "objective": "Develop the ability to initiate relevant contributions, spot interesting details, ask inviting questions, share personal experiences, transition smoothly, deepen conversations respectfully, and handle difficult moments gracefully.",
    "lessonIds": [
      "follow-up-questions",
      "power-of-curiosity",
      "interview-trap",
      "going-deeper",
      "connecting-the-dots",
      "saving-dying-conversation"
    ]
  },
  {
    "id": "module-02",
    "number": "02",
    "title": "Emotional Intelligence & Listening",
    "tagline": "Make people feel genuinely heard and understood.",
    "objective": "Recognize emotional cues without assuming, reflect meaning naturally, offer tentative feeling words, validate without faking agreement, match support to what someone wants, and adapt to the social room.",
    "lessonIds": [
      "reading-between-lines",
      "making-people-feel-heard",
      "naming-the-feeling",
      "validation-without-agreement",
      "stop-trying-to-fix",
      "reading-the-room"
    ]
  }
];

export const LESSON_METADATA: LessonMetadata[] = [
  {
    "id": "follow-up-questions",
    "moduleId": "module-01",
    "lessonNumber": "1.1",
    "tagline": "Spot conversational threads and explore them naturally.",
    "primaryMechanic": "Interactive conversational highlights",
    "version": "1.0.0",
    "title": "The Art of Follow-Up Questions",
    "category": "Conversation",
    "secondarySkills": [
      "Warmth",
      "Curiosity",
      "Active listening",
      "Conversational fluency"
    ],
    "skillIds": [
      "conversational-threading",
      "question-formulation"
    ],
    "difficulty": "Beginner",
    "learningObjective": "Recognise details in another person’s response and use them to formulate relevant, thoughtful follow-up questions—while knowing when to share, switch topics, or give someone space.",
    "evaluationCriteria": [
      "Did my response relate to something the person actually said?",
      "Did I explore a meaningful conversational detail?",
      "Did my question or comment sound natural?",
      "Did I respect the context and personal boundaries?"
    ],
    "thresholds": {
      "theoryStagesRequired": 5,
      "guidedObjectiveAttemptsRequired": 10,
      "guidedOpenEndedAttemptsRequired": 5
    },
    "sources": [
      {
        "id": "brooks-2025-talk",
        "kind": "book",
        "title": "Talk: The Science of Conversation and the Art of Being Ourselves (HBS Working Knowledge Excerpt)",
        "authorsOrCreator": "Alison Wood Brooks",
        "year": "2025",
        "publication": "Harvard Business School Working Knowledge (published Jan 31, 2025; book published Jan 21, 2025)",
        "url": "https://www.library.hbs.edu/working-knowledge/elements-of-meaningful-conversation-fewer-mirror-questions-more-follow-ups",
        "summary": "Describes four dominant question types observed in 15-minute get-to-know-you conversations among 398 strangers: introductory, mirror, topic-switching, and follow-up questions. Explains why mirror questions are easy but do not drive the liking boost, while follow-up questions show partners they have been heard.",
        "supportsConcepts": [
          "Four question types: introductory, mirror, topic-switching, follow-up",
          "Mirror questions reciprocate out of politeness norms rather than deeper curiosity",
          "Topic-switching questions initiate a new subject and end the previous one",
          "Follow-up questions drive the interpersonal liking benefits of asking more questions"
        ],
        "limitations": "Derived from 15-minute get-to-know-you conversations among strangers; conversational norms vary across relationships and cultures."
      },
      {
        "id": "huang-2017-jpsp",
        "kind": "research",
        "title": "It Doesn't Hurt to Ask: Question-Asking Increases Liking",
        "authorsOrCreator": "Karen Huang, Michael Yeomans, Alison Wood Brooks, Julia Minson, Francesca Gino",
        "year": "2017",
        "publication": "Journal of Personality and Social Psychology, Vol. 113, Issue 3, pp. 430–452 (2025 correction: Vol. 128, Issue 3, p. 669, DOI: 10.1037/pspi0000491)",
        "doi": "10.1037/pspi0000097",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28447835/",
        "summary": "Across three studies of live dyadic conversations (including online get-to-know-you chats and face-to-face speed-dating), people who asked more questions—especially follow-up questions—were better liked by conversation partners. Perceived responsiveness (listening, understanding, validation, and care) explained this effect. A 2025 independent audit noted minor reporting errors while confirming all conclusions remain valid.",
        "supportsConcepts": [
          "Follow-up questions are associated with greater interpersonal liking in studied conversations",
          "Perceived responsiveness explains why question-asking improves how partners feel",
          "People often underestimate how positively partners respond to thoughtful questions"
        ],
        "limitations": "Findings reflect studied dyadic get-to-know-you and speed-dating contexts. Asking more questions does not guarantee liking in every interaction or excuse intrusive questioning."
      },
      {
        "id": "unmute-notice-choose-explore",
        "kind": "app_framework",
        "title": "NOTICE → CHOOSE → EXPLORE Practice Framework",
        "authorsOrCreator": "UNMUTE Coaching Design",
        "year": "2026",
        "summary": "An original, practical three-step drill created for UNMUTE to help learners spot conversational details, select one appropriate thread, and formulate a relevant follow-up question.",
        "supportsConcepts": [
          "Stage 4 practical technique (NOTICE → CHOOSE → EXPLORE)",
          "Detail-spotting exercises (Exercise C)"
        ],
        "limitations": "Practical application framework for deliberate practice; not an empirically validated clinical or psychometric instrument."
      },
      {
        "id": "unmute-react-share-explore",
        "kind": "app_framework",
        "title": "REACT → SHARE → EXPLORE Coaching Pattern",
        "authorsOrCreator": "UNMUTE Coaching Design",
        "year": "2026",
        "summary": "An original coaching pattern created for UNMUTE to help learners avoid turning conversations into one-sided interviews by balancing curiosity with brief personal reactions and sharing.",
        "supportsConcepts": [
          "Stage 5 avoiding the interview effect (REACT → SHARE → EXPLORE)",
          "Balanced contribution in branching conversations"
        ],
        "limitations": "Optional conversational coaching guideline; adapt naturally to the situation and the other person’s energy."
      }
    ],
    "stageCount": 5,
    "exercises": [
      {
        "id": "cls-01",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Social gathering",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-02",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Office corridor",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-03",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Weekend catch-up",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-04",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Lunch break",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-05",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Gym",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-06",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Career change",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-07",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Conference coffee line",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-08",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "challenging",
        "contextTag": "Movies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-09",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-10",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "New neighbour",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-11",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "challenging",
        "contextTag": "Team standup",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-12",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-13",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "challenging",
        "contextTag": "Food & cooking",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-14",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "standard",
        "contextTag": "Networking meetup",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-15",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "challenging",
        "contextTag": "Childhood memories",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cls-16",
        "lessonId": "follow-up-questions",
        "type": "classification",
        "difficulty": "challenging",
        "contextTag": "Everyday inconvenience",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-01",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Fitness",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-02",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Mumbai life",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-03",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Office",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-04",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-05",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Learning new skills",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-06",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Childhood",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-07",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Technology",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-08",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Food",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-09",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Career",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-10",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Everyday life",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-11",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Personal ambition",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-12",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Social gathering",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-13",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Friendships",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-14",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Movies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "fup-15",
        "lessonId": "follow-up-questions",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Work & hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "det-01",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Food & independence",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-02",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Commute & habits",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-03",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Weekend trek",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-04",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Career shift",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-05",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Family & nostalgia",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-06",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Gym & recovery",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-07",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Music & hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-08",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Office project",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-09",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Pets & home",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-10",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-11",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "standard",
        "contextTag": "Learning",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "det-12",
        "lessonId": "follow-up-questions",
        "type": "detail-identification",
        "difficulty": "challenging",
        "contextTag": "Personal space",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "open-01",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Office tea break",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Shreya",
        "statement": "I finally deleted all food delivery apps from my phone this week."
      },
      {
        "id": "open-02",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Mumbai local / commute",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Pranav",
        "statement": "I started taking the earlier 8:10 train from Dadar, and it completely changed my mornings."
      },
      {
        "id": "open-03",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Divya",
        "statement": "I bought a film camera from a vintage shop in Fort, and I have no idea if my first roll even turned out."
      },
      {
        "id": "open-04",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Harsh",
        "statement": "We drove up to Coorg on Saturday, and it rained the entire time we were there."
      },
      {
        "id": "open-05",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Gym",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Aman",
        "statement": "I’m training for a 10K next month, mostly because my cousin challenged me to do it."
      },
      {
        "id": "open-06",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Food",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Lavanya",
        "statement": "I tried making dosa batter from scratch for the first time, and it actually fermented properly."
      },
      {
        "id": "open-07",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Career change",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Gaurav",
        "statement": "I turned down a higher-paying role last week because the team culture felt off during the interviews."
      },
      {
        "id": "open-08",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Childhood",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Sneha",
        "statement": "When I was ten, I was convinced I was going to become a radio jockey and used to record fake shows on cassette tapes."
      },
      {
        "id": "open-09",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Technology",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Yash",
        "statement": "I switched back to using a plain paper notebook for my daily tasks because digital to-do lists were stressing me out."
      },
      {
        "id": "open-10",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Movies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Ishita",
        "statement": "I went to an afternoon movie all by myself on Wednesday and it felt strangely peaceful."
      },
      {
        "id": "open-11",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Social gathering",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Kunal",
        "statement": "I’ve only lived in this neighbourhood for three weeks, so I’m still figuring out where the good grocery stores are."
      },
      {
        "id": "open-12",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Learning new skills",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Nandini",
        "statement": "I signed up for beginner badminton coaching at 30, and my calves have never forgiven me."
      },
      {
        "id": "open-13",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Everyday inconvenience",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Vivek",
        "statement": "My internet went down right before a client call, so I ended up taking the whole meeting from a noisy bakery."
      },
      {
        "id": "open-14",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Friendships",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Aarti",
        "statement": "I’ve been trying to reach out to old friends without waiting for a birthday or festival as an excuse."
      },
      {
        "id": "open-15",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Personal ambition",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Raghav",
        "statement": "I’m trying to build a tiny illustrated field guide of the birds I see from my balcony."
      },
      {
        "id": "open-16",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Moving cities",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Simran",
        "statement": "I grew up in Chandigarh, studied in Delhi, and now this is my first time living by the sea in Mumbai."
      },
      {
        "id": "open-17",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Music & events",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Omkar",
        "statement": "I went to an acoustic indie gig in a tiny bookstore on Saturday night, and there were maybe twenty people there."
      },
      {
        "id": "open-18",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Work balance",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Pallavi",
        "statement": "I’ve realised I do my best thinking between 8 and 10 in the morning, before Slack starts buzzing."
      },
      {
        "id": "open-19",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Gardening / home",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Deepak",
        "statement": "I’ve managed to keep three balcony plants alive for six months straight, which is a personal record."
      },
      {
        "id": "open-20",
        "lessonId": "follow-up-questions",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Unfamiliar person / event",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Kavya",
        "statement": "I almost didn’t come today because I didn’t know anyone else attending."
      },
      {
        "id": "rf-01",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Weekend",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-02",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Food",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-03",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-04",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Work",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-05",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-06",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "City life",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-07",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Fitness",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-08",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Books",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-09",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Music",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "rf-10",
        "lessonId": "follow-up-questions",
        "type": "rapid-fire",
        "difficulty": "standard",
        "contextTag": "Everyday life",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "conv-01-lunch",
        "lessonId": "follow-up-questions",
        "type": "branching-conversation",
        "difficulty": "standard",
        "contextTag": "Office lunch",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "conv-02-gym",
        "lessonId": "follow-up-questions",
        "type": "branching-conversation",
        "difficulty": "standard",
        "contextTag": "Gym",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "conv-03-gathering",
        "lessonId": "follow-up-questions",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Social gathering",
        "skillAssociations": [
          {
            "skillId": "conversational-threading",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "challenge-1-notice",
        "lessonId": "follow-up-questions",
        "order": 1,
        "title": "Notice Three Details",
        "shortLabel": "Notice",
        "instruction": "During a normal conversation today, silently identify three details another person mentions that could be explored further. You do not even need to ask about all three—just practise spotting the handles.",
        "respectfulBoundaryNote": "Zero pressure to perform. Listening attentively is already real practice.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A casual chat with a family member, colleague, or friend."
      },
      {
        "id": "challenge-2-follow-up",
        "lessonId": "follow-up-questions",
        "order": 2,
        "title": "Ask One Genuine Follow-Up",
        "shortLabel": "Follow up",
        "instruction": "Ask one genuine follow-up question during a naturally occurring conversation, building directly on a detail the other person just shared.",
        "respectfulBoundaryNote": "Choose a moment when the other person is not rushing or distracted. Success is simply making a respectful attempt.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Lunch break, tea/coffee catch-up, or a phone call."
      },
      {
        "id": "challenge-3-explore",
        "lessonId": "follow-up-questions",
        "order": 3,
        "title": "Two Connected Follow-Ups",
        "shortLabel": "Explore",
        "instruction": "When someone seems interested in talking about a topic, stay with it for two connected follow-up questions instead of switching subjects right away.",
        "respectfulBoundaryNote": "Only continue if their tone and body language show they want to elaborate. If they give brief replies, ease off.",
        "lowEnergyFriendly": false,
        "suggestedContext": "A relaxed catch-up with a friend or acquaintance."
      },
      {
        "id": "challenge-4-contribute",
        "lessonId": "follow-up-questions",
        "order": 4,
        "title": "React, Share, and Explore",
        "shortLabel": "Contribute",
        "instruction": "React warmly to something someone says, share a brief personal connection or experience of your own, and then ask one follow-up question.",
        "respectfulBoundaryNote": "Keep your share concise so the conversation feels like a two-way exchange rather than a monologue or an interview.",
        "lowEnergyFriendly": false,
        "suggestedContext": "Talking with a colleague, gym acquaintance, or friend."
      },
      {
        "id": "challenge-5-adapt",
        "lessonId": "follow-up-questions",
        "order": 5,
        "title": "Adapt Gracefully",
        "shortLabel": "Adapt",
        "instruction": "Notice a moment when someone seems ready to change the topic or wrap up the conversation, and respond smoothly—either by pivoting to a lighter subject or closing warmly.",
        "respectfulBoundaryNote": "Never push someone who is disengaged or busy. Giving people space is a core social skill.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Any everyday interaction where time or energy is limited."
      }
    ]
  },
  {
    "id": "power-of-curiosity",
    "moduleId": "module-01",
    "lessonNumber": "1.2",
    "tagline": "Ask questions that invite interesting answers.",
    "primaryMechanic": "Question transformation",
    "version": "1.0.0",
    "title": "The Power of Curiosity",
    "category": "Conversation",
    "secondarySkills": [
      "Openness",
      "Specificity",
      "Boundary awareness"
    ],
    "skillIds": [
      "question-formulation",
      "conversational-threading"
    ],
    "difficulty": "Beginner",
    "learningObjective": "Formulate questions that invite people to elaborate on their experiences, motivations, opinions, and preferences—while knowing when a simple closed question is more considerate.",
    "evaluationCriteria": [
      "Contextual relevance",
      "Invitation to elaborate",
      "Clarity & natural wording",
      "Appropriate specificity",
      "Respect for boundaries & low pressure"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 2,
      "guidedOpenEndedAttemptsRequired": 3
    },
    "sources": [
      {
        "id": "samhsa-tip35-oars",
        "kind": "research",
        "title": "SAMHSA TIP 35: Enhancing Motivation for Change (OARS Framework)",
        "authorsOrCreator": "Substance Abuse and Mental Health Services Administration",
        "year": "2019",
        "publication": "Treatment Improvement Protocol (TIP) Series 35, PEP19-02-01-003",
        "url": "https://library.samhsa.gov/sites/default/files/tip-35-pep19-02-01-003.pdf",
        "summary": "Codifies open-ended questions within the OARS counseling framework as a way to invite elaboration rather than brief yes/no answers.",
        "supportsConcepts": [
          "Open-ended questions invite broader reflection and storytelling",
          "Distinguishing open vs closed question functions"
        ],
        "limitations": "Developed for motivational interviewing in clinical counseling; adapted here as general communication practice rather than an everyday social mandate."
      },
      {
        "id": "brooks-2025-talk-curiosity",
        "kind": "book",
        "title": "Talk: The Science of Conversation and the Art of Being Ourselves",
        "authorsOrCreator": "Alison Wood Brooks",
        "year": "2025",
        "publication": "Harvard Business School Working Knowledge Excerpt",
        "url": "https://www.library.hbs.edu/working-knowledge/elements-of-meaningful-conversation-fewer-mirror-questions-more-follow-ups",
        "summary": "Highlights how specific follow-up questions show genuine curiosity and help partners feel heard.",
        "supportsConcepts": [
          "Specific contextual questions vs generic prompts"
        ]
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "qt-01",
        "lessonId": "power-of-curiosity",
        "type": "question-transform",
        "difficulty": "standard",
        "contextTag": "Travel",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "conversational-threading",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "qt-02",
        "lessonId": "power-of-curiosity",
        "type": "question-transform",
        "difficulty": "standard",
        "contextTag": "Gym",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "conversational-threading",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "qt-03",
        "lessonId": "power-of-curiosity",
        "type": "question-transform",
        "difficulty": "standard",
        "contextTag": "Remote work",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "conversational-threading",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "qt-04",
        "lessonId": "power-of-curiosity",
        "type": "question-transform",
        "difficulty": "standard",
        "contextTag": "Cooking",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          },
          {
            "skillId": "conversational-threading",
            "role": "secondary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "cur-fup-01",
        "lessonId": "power-of-curiosity",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Boundary & consent",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cur-fup-02",
        "lessonId": "power-of-curiosity",
        "type": "follow-up-choice",
        "difficulty": "standard",
        "contextTag": "Overly broad vs specific",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cur-open-01",
        "lessonId": "power-of-curiosity",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Cafe catch-up",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Zoya",
        "statement": "I finally started learning how to drive in Mumbai traffic this week."
      },
      {
        "id": "cur-open-02",
        "lessonId": "power-of-curiosity",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "College / learning",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Rohan",
        "statement": "I switched my college elective from economics to film appreciation."
      },
      {
        "id": "cur-branch-01",
        "lessonId": "power-of-curiosity",
        "type": "branching-conversation",
        "difficulty": "standard",
        "contextTag": "Weekend hobby",
        "skillAssociations": [
          {
            "skillId": "question-formulation",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-12-exp",
        "lessonId": "power-of-curiosity",
        "order": 1,
        "title": "Ask About an Experience",
        "shortLabel": "Experience",
        "instruction": "During an appropriate conversation today, ask someone about an experience or motivation (\"What was the best part of…?\") rather than only asking a factual yes/no question.",
        "respectfulBoundaryNote": "Keep it natural—one thoughtful question is plenty.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Asking a friend or colleague about their weekend or hobby."
      },
      {
        "id": "ch-12-consent",
        "lessonId": "power-of-curiosity",
        "order": 2,
        "title": "Use a Considerate Closed Question",
        "shortLabel": "Check comfort",
        "instruction": "Notice a moment where a simple closed question (\"Do you have a minute?\" or \"Want to talk about it?\") is kinder than an open-ended prompt.",
        "respectfulBoundaryNote": "Closed questions protect people’s time and boundaries.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Checking in on a busy or tired colleague."
      }
    ]
  },
  {
    "id": "interview-trap",
    "moduleId": "module-01",
    "lessonNumber": "1.3",
    "tagline": "Turn a question-and-answer session into a real conversation.",
    "primaryMechanic": "Conversation balance",
    "version": "1.0.0",
    "title": "The Interview Trap",
    "category": "Conversation",
    "secondarySkills": [
      "Reciprocity",
      "Self-disclosure",
      "Acknowledgment"
    ],
    "skillIds": [
      "conversational-reciprocity"
    ],
    "difficulty": "Beginner",
    "learningObjective": "Balance curiosity with acknowledgments, observations, opinions, and brief personal contributions—without hijacking the spotlight or forcing a fixed speaking ratio.",
    "evaluationCriteria": [
      "Responsiveness",
      "Reciprocity across turns",
      "Relevant contributions",
      "Appropriate self-disclosure",
      "Avoidance of topic hijacking"
    ],
    "thresholds": {
      "theoryStagesRequired": 2,
      "guidedObjectiveAttemptsRequired": 3,
      "guidedOpenEndedAttemptsRequired": 2
    },
    "sources": [
      {
        "id": "sprecher-2013-jesp",
        "kind": "research",
        "title": "Taking Turns: Reciprocal Self-Disclosure Promotes Liking in Initial Interactions",
        "authorsOrCreator": "Susan Sprecher, Stanislav Treger, Joshua D. Wondra, Nicole Hilaire, Kevin Wallpe",
        "year": "2013",
        "publication": "Journal of Experimental Social Psychology, Vol. 49, Issue 5, pp. 860–866",
        "doi": "10.1016/j.jesp.2013.03.017",
        "summary": "In two-part get-acquainted experiments, pairs who took turns asking and answering questions (reciprocal disclosure) reported greater liking, closeness, and enjoyment than pairs where one person only disclosed and the other only listened.",
        "supportsConcepts": [
          "Turn-taking reciprocity promotes liking and closeness in initial interactions",
          "Being purely a questioner without sharing can reduce mutual warmth"
        ],
        "limitations": "Observed in structured lab get-acquainted dyads; does not prescribe a specific numerical ratio (such as 70/30)."
      },
      {
        "id": "samhsa-tip35-trap",
        "kind": "research",
        "title": "SAMHSA TIP 35: The Question-Answer Trap & Reflective Listening",
        "authorsOrCreator": "Substance Abuse and Mental Health Services Administration",
        "year": "2019",
        "publication": "Treatment Improvement Protocol (TIP) Series 35",
        "url": "https://library.samhsa.gov/sites/default/files/tip-35-pep19-02-01-003.pdf",
        "summary": "Describes how asking consecutive questions without reflecting or acknowledging puts the other person in a passive, interrogated role.",
        "supportsConcepts": [
          "Avoiding consecutive rapid-fire questions",
          "Using acknowledgments and reflections"
        ],
        "limitations": "Counseling framework adapted for everyday conversational awareness."
      }
    ],
    "stageCount": 2,
    "exercises": [
      {
        "id": "cb-01",
        "lessonId": "interview-trap",
        "type": "conversation-balance",
        "difficulty": "standard",
        "contextTag": "Hobbies",
        "skillAssociations": [
          {
            "skillId": "conversational-reciprocity",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cb-02",
        "lessonId": "interview-trap",
        "type": "conversation-balance",
        "difficulty": "challenging",
        "contextTag": "Sensitive moment",
        "skillAssociations": [
          {
            "skillId": "conversational-reciprocity",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "cb-03",
        "lessonId": "interview-trap",
        "type": "conversation-balance",
        "difficulty": "standard",
        "contextTag": "Statement without question",
        "skillAssociations": [
          {
            "skillId": "conversational-reciprocity",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "int-open-01",
        "lessonId": "interview-trap",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Coffee break",
        "skillAssociations": [
          {
            "skillId": "conversational-reciprocity",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Priya",
        "statement": "I’ve been trying to cook without looking at recipes this week, just winging it."
      },
      {
        "id": "int-branch-01",
        "lessonId": "interview-trap",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Colleague catch-up",
        "skillAssociations": [
          {
            "skillId": "conversational-reciprocity",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-13-noq",
        "lessonId": "interview-trap",
        "order": 1,
        "title": "Respond Without a Question",
        "shortLabel": "No question",
        "instruction": "During a conversation today, respond to something someone shares using a warm observation, acknowledgment, or brief personal connection—without immediately asking another question.",
        "respectfulBoundaryNote": "Give them space to respond or elaborate naturally.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Any casual chat with a friend or colleague."
      },
      {
        "id": "ch-13-asa",
        "lessonId": "interview-trap",
        "order": 2,
        "title": "Acknowledge → Share → Ask",
        "shortLabel": "Balance",
        "instruction": "React to what someone said, add one short honest detail from your own experience, and follow up with one question.",
        "respectfulBoundaryNote": "Keep your share brief so the conversation stays two-way.",
        "lowEnergyFriendly": false,
        "suggestedContext": "Coffee break or dinner table."
      }
    ]
  },
  {
    "id": "going-deeper",
    "moduleId": "module-01",
    "lessonNumber": "1.4",
    "tagline": "Move beyond small talk without making things uncomfortable.",
    "primaryMechanic": "Conversational depth explorer",
    "version": "1.0.0",
    "title": "Going Deeper",
    "category": "Conversation",
    "secondarySkills": [
      "Context sensitivity",
      "Boundary respect",
      "Emotional nuance"
    ],
    "skillIds": [
      "appropriate-depth",
      "question-formulation"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Progress naturally from surface facts toward experiences, motivations, and values when the relationship, setting, and partner willingness support it—and step back smoothly when someone prefers lighter ground.",
    "evaluationCriteria": [
      "Sensitivity to context & relationship",
      "Appropriate depth",
      "Responsiveness to disclosure",
      "Respect for personal boundaries",
      "Ability to pivot lighter"
    ],
    "thresholds": {
      "theoryStagesRequired": 2,
      "guidedObjectiveAttemptsRequired": 1,
      "guidedOpenEndedAttemptsRequired": 2
    },
    "sources": [
      {
        "id": "kardas-2022-jpsp",
        "kind": "research",
        "title": "Overly Shallow? Miscalibrated Expectations Create a Barrier to Deeper Conversation",
        "authorsOrCreator": "Michael Kardas, Amit Kumar, Nicholas Epley",
        "year": "2022",
        "publication": "Journal of Personality and Social Psychology, Vol. 122, No. 3, p. 367",
        "url": "https://www.apa.org/news/press/releases/2021/09/deep-conversations-strangers",
        "summary": "Across multiple experiments, participants overestimated how awkward deeper conversations with strangers would be and underestimated how much partners cared, feeling more connected after deeper conversations than shallow ones.",
        "supportsConcepts": [
          "People often underestimate others’ willingness for meaningful conversation",
          "Miscalibrated expectations keep interactions unnecessarily shallow"
        ],
        "limitations": "Tested in structured experimental dyads; does not mean deep personal probing is appropriate in every hurried or casual setting."
      },
      {
        "id": "unmute-depth-ladder",
        "kind": "app_framework",
        "title": "6-Level Conversational Depth Ladder",
        "authorsOrCreator": "UNMUTE Coaching Design",
        "year": "2026",
        "summary": "A practical six-level teaching map (Facts → Preferences → Experiences → Motivations → Feelings & meaning → Values & identity) for calibrating conversational depth.",
        "supportsConcepts": [
          "Visualising depth without treating Level 6 as mandatory"
        ],
        "limitations": "Practical teaching model; real conversations move freely up and down."
      }
    ],
    "stageCount": 2,
    "exercises": [
      {
        "id": "de-01",
        "lessonId": "going-deeper",
        "type": "depth-explorer",
        "difficulty": "standard",
        "contextTag": "Fitness",
        "skillAssociations": [
          {
            "skillId": "appropriate-depth",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "de-02",
        "lessonId": "going-deeper",
        "type": "depth-explorer",
        "difficulty": "challenging",
        "contextTag": "Boundary respect",
        "skillAssociations": [
          {
            "skillId": "appropriate-depth",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "deep-fup-01",
        "lessonId": "going-deeper",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Recovering from too deep",
        "skillAssociations": [
          {
            "skillId": "appropriate-depth",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "question-formulation",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "deep-open-01",
        "lessonId": "going-deeper",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Career & meaning",
        "skillAssociations": [
          {
            "skillId": "appropriate-depth",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Aditya",
        "statement": "I’ve been volunteering to teach kids coding on Saturday mornings."
      },
      {
        "id": "deep-branch-01",
        "lessonId": "going-deeper",
        "type": "branching-conversation",
        "difficulty": "standard",
        "contextTag": "Lighter preference",
        "skillAssociations": [
          {
            "skillId": "appropriate-depth",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-14-why",
        "lessonId": "going-deeper",
        "order": 1,
        "title": "Explore a Motivation Gently",
        "shortLabel": "Motivation",
        "instruction": "When someone voluntarily shares a hobby, change, or choice today, ask one gentle Level 3 or 4 question about the experience or motivation behind it.",
        "respectfulBoundaryNote": "If they give a brief answer, do not push deeper.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Relaxed chat with a friend or family member."
      }
    ]
  },
  {
    "id": "connecting-the-dots",
    "moduleId": "module-01",
    "lessonNumber": "1.5",
    "tagline": "Move between topics without making the conversation feel forced.",
    "primaryMechanic": "Interactive topic map",
    "version": "1.0.0",
    "title": "Connecting the Dots",
    "category": "Conversation",
    "secondarySkills": [
      "Topic transitions",
      "Callbacks",
      "Conversational continuity"
    ],
    "skillIds": [
      "topic-transition",
      "conversational-threading"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Transition naturally between subjects using keyword associations, shared themes, callbacks to earlier details, or clean direct transitions—without forcing awkward pivots or cutting off emotional moments.",
    "evaluationCriteria": [
      "Logical connection",
      "Naturalness",
      "Contextual relevance",
      "Timing & respect for emotional topics",
      "Use of earlier conversational details"
    ],
    "thresholds": {
      "theoryStagesRequired": 2,
      "guidedObjectiveAttemptsRequired": 1,
      "guidedOpenEndedAttemptsRequired": 3
    },
    "sources": [
      {
        "id": "brooks-2025-topic-switch",
        "kind": "book",
        "title": "Talk: The Science of Conversation and the Art of Being Ourselves",
        "authorsOrCreator": "Alison Wood Brooks",
        "year": "2025",
        "publication": "Harvard Business School Working Knowledge Excerpt",
        "url": "https://www.library.hbs.edu/working-knowledge/elements-of-meaningful-conversation-fewer-mirror-questions-more-follow-ups",
        "summary": "Explains that topic-switching questions are an essential skill for climbing out of stagnant small talk and reinvigorating conversations.",
        "supportsConcepts": [
          "Topic-switching as a constructive conversational tool"
        ]
      },
      {
        "id": "unmute-topic-bridges",
        "kind": "app_framework",
        "title": "Stepwise Topic Transition Strategies",
        "authorsOrCreator": "UNMUTE Coaching Design",
        "year": "2026",
        "summary": "Practical taxonomy of transition moves: Keyword association, Shared theme, Callback to earlier detail, Related personal story, and Direct transition.",
        "supportsConcepts": [
          "Connecting subjects naturally",
          "Interactive Topic Map"
        ],
        "limitations": "Practical heuristic; direct transitions are also valid when a topic has wrapped up."
      }
    ],
    "stageCount": 2,
    "exercises": [
      {
        "id": "tb-01",
        "lessonId": "connecting-the-dots",
        "type": "topic-bridge",
        "difficulty": "standard",
        "contextTag": "Commute → Remote work",
        "skillAssociations": [
          {
            "skillId": "topic-transition",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "tb-02",
        "lessonId": "connecting-the-dots",
        "type": "topic-bridge",
        "difficulty": "standard",
        "contextTag": "Travel → Food / Cooking",
        "skillAssociations": [
          {
            "skillId": "topic-transition",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "tb-03",
        "lessonId": "connecting-the-dots",
        "type": "topic-bridge",
        "difficulty": "challenging",
        "contextTag": "Callback to earlier detail",
        "skillAssociations": [
          {
            "skillId": "topic-transition",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "con-fup-01",
        "lessonId": "connecting-the-dots",
        "type": "follow-up-choice",
        "difficulty": "challenging",
        "contextTag": "Timing check",
        "skillAssociations": [
          {
            "skillId": "topic-transition",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "conversational-threading",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "con-branch-01",
        "lessonId": "connecting-the-dots",
        "type": "branching-conversation",
        "difficulty": "standard",
        "contextTag": "Multi-topic flow",
        "skillAssociations": [
          {
            "skillId": "topic-transition",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-15-callback",
        "lessonId": "connecting-the-dots",
        "order": 1,
        "title": "Use One Natural Callback",
        "shortLabel": "Callback",
        "instruction": "During a conversation today, notice an earlier detail someone mentioned and bring it back naturally when a pause or shift appears (\"Speaking of…\").",
        "respectfulBoundaryNote": "Only pivot when the current subject feels ready to wrap up.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Any 10+ minute chat with a friend or colleague."
      }
    ]
  },
  {
    "id": "saving-dying-conversation",
    "moduleId": "module-01",
    "lessonNumber": "1.6",
    "tagline": "Know when to revive a conversation and when to let it end.",
    "primaryMechanic": "Conversation rescue",
    "version": "1.0.0",
    "title": "Saving a Dying Conversation",
    "category": "Conversation",
    "secondarySkills": [
      "Adaptability",
      "Graceful exits",
      "Reading cues"
    ],
    "skillIds": [
      "conversation-recovery",
      "contextual-awareness"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Respond calmly when conversations slow down or become awkward—reducing response effort, offering a share, pivoting, allowing a comfortable pause, or ending gracefully when appropriate.",
    "evaluationCriteria": [
      "Adaptability",
      "Context awareness",
      "Respect for boundaries & availability",
      "Reduction of unnecessary pressure",
      "Graceful exit behavior"
    ],
    "thresholds": {
      "theoryStagesRequired": 2,
      "guidedObjectiveAttemptsRequired": 3,
      "guidedOpenEndedAttemptsRequired": 1
    },
    "sources": [
      {
        "id": "mastroianni-2021-pnas",
        "kind": "research",
        "title": "Do Conversations End When People Want Them To?",
        "authorsOrCreator": "Adam M. Mastroianni, Daniel T. Gilbert, Gus Cooney, Timothy D. Wilson",
        "year": "2021",
        "publication": "PNAS, Vol. 118, No. 10, e2011809118",
        "doi": "10.1073/pnas.2011809118",
        "url": "https://dtg.sites.fas.harvard.edu/MASTROIANNI2021.pdf",
        "summary": "Across two studies (806 intimates and 252 lab strangers), conversations almost never ended when both conversants wanted them to (1.59% in Study 2), and people struggled to estimate when their partner wanted to stop.",
        "supportsConcepts": [
          "Ending conversations gracefully is a genuine coordination challenge",
          "Normalizing clean, warm exits instead of forcing every chat to drag on"
        ],
        "limitations": "Self-reported desired duration; supports normalizing polite exits."
      },
      {
        "id": "templeton-2023-rstb",
        "kind": "research",
        "title": "Long Gaps Between Turns Are Awkward for Strangers but Not for Friends",
        "authorsOrCreator": "Emma M. Templeton, Luke J. Chang, Elizabeth A. Reynolds, Marie D. Cone LeBeaumont, Thalia Wheatley",
        "year": "2023",
        "publication": "Philosophical Transactions of the Royal Society B, 378(1875):20210471",
        "doi": "10.1098/rstb.2021.0471",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36871595/",
        "summary": "Found that long (>2s) gaps between turns signalled disconnection and felt awkward between strangers, whereas between friends long gaps marked connection, genuine laughter, and mutual reflection.",
        "supportsConcepts": [
          "Silence does not universally mean conversational failure",
          "Relationship context shapes how pauses feel"
        ],
        "limitations": "Lab dyadic conversations; avoid assuming one silence signal means the same thing for everyone."
      }
    ],
    "stageCount": 2,
    "exercises": [
      {
        "id": "res-01",
        "lessonId": "saving-dying-conversation",
        "type": "conversation-rescue",
        "difficulty": "standard",
        "contextTag": "One-word response",
        "skillAssociations": [
          {
            "skillId": "conversation-recovery",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "contextual-awareness",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "res-02",
        "lessonId": "saving-dying-conversation",
        "type": "conversation-rescue",
        "difficulty": "standard",
        "contextTag": "Explicit disengagement",
        "skillAssociations": [
          {
            "skillId": "conversation-recovery",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "contextual-awareness",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "res-03",
        "lessonId": "saving-dying-conversation",
        "type": "conversation-rescue",
        "difficulty": "challenging",
        "contextTag": "Awkward boundary hit",
        "skillAssociations": [
          {
            "skillId": "conversation-recovery",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "contextual-awareness",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "res-open-01",
        "lessonId": "saving-dying-conversation",
        "type": "open-ended",
        "difficulty": "standard",
        "contextTag": "Shy acquaintance",
        "skillAssociations": [
          {
            "skillId": "conversation-recovery",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Ananya",
        "statement": "Honestly, I'm not really great at talking to new people."
      }
    ],
    "challenges": [
      {
        "id": "ch-16-exit",
        "lessonId": "saving-dying-conversation",
        "order": 1,
        "title": "Practise a Graceful Exit",
        "shortLabel": "Graceful exit",
        "instruction": "Notice when a conversation has reached its natural end (or someone looks short on time) and close it warmly instead of forcing one more topic.",
        "respectfulBoundaryNote": "A warm, timely goodbye leaves people glad they talked to you.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Any casual catch-up or hallway chat."
      }
    ]
  },
  {
    "id": "reading-between-lines",
    "moduleId": "module-02",
    "lessonNumber": "2.1",
    "tagline": "Notice what someone might be communicating beyond the facts.",
    "primaryMechanic": "Message explorer",
    "version": "1.0.0",
    "title": "Reading Between the Lines",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Observation",
      "Curiosity",
      "Epistemic humility"
    ],
    "skillIds": [
      "emotional-cue-recognition",
      "tentative-emotion-labeling"
    ],
    "difficulty": "Beginner",
    "learningObjective": "Distinguish explicitly communicated facts from possible emotional cues and unconfirmed interpretations, and ask respectful clarifying questions instead of assuming.",
    "evaluationCriteria": [
      "Separates explicit facts from guesses",
      "Identifies multiple plausible interpretations",
      "Recognizes positive and mixed emotional cues",
      "Checks respectfully instead of mind-reading"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 0,
      "guidedOpenEndedAttemptsRequired": 3
    },
    "sources": [
      {
        "id": "eyal-2018-perspective-getting",
        "kind": "research",
        "title": "Perspective Mistaking: Accurately Understanding the Mind of Another Requires Getting Perspective, Not Taking Perspective",
        "authorsOrCreator": "Tal Eyal, Mary Steffel, Nicholas Epley",
        "year": "2018",
        "publication": "Journal of Personality and Social Psychology",
        "doi": "10.1037/pspa0000115",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29620401/",
        "summary": "Across 25 experiments, trying to imagine another person’s perspective (\"perspective taking\") did not reliably improve accuracy and sometimes increased overconfidence, whereas directly asking (\"perspective getting\") improved understanding.",
        "supportsConcepts": [
          "Asking directly improves accuracy compared with guessing",
          "Separating observation from unconfirmed interpretation"
        ],
        "limitations": "Tested primarily in structured experimental tasks; everyday conversations also depend on timing, privacy, and willingness to share."
      },
      {
        "id": "barrett-2019-emotion-expressions",
        "kind": "research",
        "title": "Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements",
        "authorsOrCreator": "Lisa Feldman Barrett, Ralph Adolphs, Stacy Marsella, Aleix M. Martinez, Seth D. Pollak",
        "year": "2019",
        "publication": "Psychological Science in the Public Interest",
        "doi": "10.1177/1529100619832930",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31313636/",
        "summary": "Reviews evidence showing that emotional expressions vary widely across people and contexts and rarely map one-to-one onto a single internal feeling.",
        "supportsConcepts": [
          "Cues are ambiguous and context-dependent rather than fixed signals",
          "Multiple plausible interpretations exist for the same remark or expression"
        ],
        "limitations": "Focuses primarily on facial movements; the same caution applies against over-interpreting verbal phrasing without context."
      },
      {
        "id": "unmute-observe-interpret-check",
        "kind": "app_framework",
        "title": "Observe → Interpret → Check Framework",
        "authorsOrCreator": "UNMUTE Original Curriculum",
        "year": "2026",
        "summary": "Practical learning sequence helping learners separate what was explicitly stated from possible interpretations and respectful clarifying questions.",
        "supportsConcepts": [
          "Observe → Interpret → Check"
        ]
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l21-ex-1",
        "lessonId": "reading-between-lines",
        "type": "message-explorer",
        "difficulty": "standard",
        "contextTag": "Observing cues",
        "skillAssociations": [
          {
            "skillId": "emotional-cue-recognition",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l21-ex-2",
        "lessonId": "reading-between-lines",
        "type": "message-explorer",
        "difficulty": "standard",
        "contextTag": "Observing cues",
        "skillAssociations": [
          {
            "skillId": "emotional-cue-recognition",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l21-ex-3",
        "lessonId": "reading-between-lines",
        "type": "message-explorer",
        "difficulty": "challenging",
        "contextTag": "Observing cues",
        "skillAssociations": [
          {
            "skillId": "emotional-cue-recognition",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l21-ex-4",
        "lessonId": "reading-between-lines",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Observing cues",
        "skillAssociations": [
          {
            "skillId": "emotional-cue-recognition",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Kabir",
        "statement": "I spent all weekend editing my portfolio, and now I’m not sure I even want to send it out."
      },
      {
        "id": "l21-ex-5",
        "lessonId": "reading-between-lines",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Observing cues",
        "skillAssociations": [
          {
            "skillId": "emotional-cue-recognition",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Neha",
        "statement": "Yeah, family stuff has been a lot this week. Anyway, ready for the client call?"
      }
    ],
    "challenges": [
      {
        "id": "ch-21-1",
        "lessonId": "reading-between-lines",
        "order": 1,
        "title": "Check One Assumption Today",
        "shortLabel": "Check an assumption",
        "instruction": "In one conversation today, notice your first assumption about how someone feels—then ask a light, open question instead of acting on the guess.",
        "respectfulBoundaryNote": "If they give a brief answer or pivot away, respect their cue and do not press.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A brief catch-up with a friend, colleague, or family member."
      }
    ]
  },
  {
    "id": "making-people-feel-heard",
    "moduleId": "module-02",
    "lessonNumber": "2.2",
    "tagline": "Reflect what matters instead of rushing past it.",
    "primaryMechanic": "Reflection rewrite",
    "version": "1.0.0",
    "title": "Making People Feel Heard",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Reflective listening",
      "Warmth",
      "Responsiveness"
    ],
    "skillIds": [
      "reflective-listening"
    ],
    "difficulty": "Beginner",
    "learningObjective": "Replace generic acknowledgments, quick pivots, and premature reassurance with concise reflections that capture both the content and meaning of what someone shared.",
    "evaluationCriteria": [
      "Reflects core meaning rather than parroting word-for-word",
      "Avoids minimizing or rushing past the experience",
      "Leaves room for the speaker to clarify or correct",
      "Matches the tone and energy of the moment"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 0,
      "guidedOpenEndedAttemptsRequired": 3
    },
    "sources": [
      {
        "id": "weger-2014-active-listening",
        "kind": "research",
        "title": "The Relative Effectiveness of Active Listening in Initial Interactions",
        "authorsOrCreator": "Harry Weger Jr., Gina Castle Bell, Elizabeth M. Minei, Melissa C. Robinson",
        "year": "2014",
        "publication": "International Journal of Listening",
        "doi": "10.1080/10904018.2013.813234",
        "url": "https://stars.library.ucf.edu/scopus2010/9657/",
        "summary": "Found that participants who received active listening (paraphrasing + open follow-ups) felt more understood than those who received advice or simple acknowledgments in initial interactions.",
        "supportsConcepts": [
          "Active listening increases perceived understanding compared with simple acknowledgments or unsolicited advice"
        ],
        "limitations": "Measured in brief, structured initial lab interactions; effects on conversational satisfaction and social attractiveness were more nuanced than feeling understood."
      },
      {
        "id": "samhsa-tip35-reflective-listening",
        "kind": "research",
        "title": "SAMHSA TIP 35: Enhancing Motivation for Change (Reflective Listening)",
        "authorsOrCreator": "Substance Abuse and Mental Health Services Administration",
        "year": "2019",
        "publication": "Treatment Improvement Protocol Series 35, NBK64964",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK64964/",
        "summary": "Describes reflective listening as forming a respectful hypothesis about what the speaker means and reflecting it back concisely rather than interrogating or parroting.",
        "supportsConcepts": [
          "Simple vs complex reflections",
          "Reflection as a checkable hypothesis rather than a verdict"
        ],
        "limitations": "Originates from clinical motivational interviewing; adapted here for everyday conversations without therapeutic claims."
      },
      {
        "id": "gable-2004-acr",
        "kind": "research",
        "title": "What Do You Do When Things Go Right? The Intrapersonal and Interpersonal Benefits of Sharing Positive Events",
        "authorsOrCreator": "Shelly L. Gable, Harry T. Reis, Emily A. Impett, Evan R. Asher",
        "year": "2004",
        "publication": "Journal of Personality and Social Psychology",
        "doi": "10.1037/0022-3514.87.2.228",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15301629/",
        "summary": "Demonstrated that active-constructive responses to good news (engaged, enthusiastic exploration) are associated with higher relationship well-being than passive or dismissive responses.",
        "supportsConcepts": [
          "Active-constructive listening to positive news"
        ],
        "limitations": "Studied primarily in close relationships; calibrate enthusiasm to the speaker’s style."
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l22-ex-1",
        "lessonId": "making-people-feel-heard",
        "type": "reflection-rewrite",
        "difficulty": "standard",
        "contextTag": "Reflective listening",
        "skillAssociations": [
          {
            "skillId": "reflective-listening",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "l22-ex-2",
        "lessonId": "making-people-feel-heard",
        "type": "reflection-rewrite",
        "difficulty": "standard",
        "contextTag": "Reflective listening",
        "skillAssociations": [
          {
            "skillId": "reflective-listening",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "l22-ex-3",
        "lessonId": "making-people-feel-heard",
        "type": "reflection-rewrite",
        "difficulty": "challenging",
        "contextTag": "Reflective listening",
        "skillAssociations": [
          {
            "skillId": "reflective-listening",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ]
      },
      {
        "id": "l22-ex-4",
        "lessonId": "making-people-feel-heard",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Reflective listening",
        "skillAssociations": [
          {
            "skillId": "reflective-listening",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-22-1",
        "lessonId": "making-people-feel-heard",
        "order": 1,
        "title": "Reflect Before Reacting",
        "shortLabel": "Reflect once today",
        "instruction": "In one conversation today—whether someone shares good news or a frustration—reflect back what seems to matter most in your own words before offering your opinion.",
        "respectfulBoundaryNote": "Keep it brief and conversational so it feels natural rather than clinical.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A chat with a friend, partner, or teammate."
      }
    ]
  },
  {
    "id": "naming-the-feeling",
    "moduleId": "module-02",
    "lessonNumber": "2.3",
    "tagline": "Offer tentative emotional words—and welcome corrections.",
    "primaryMechanic": "Emotion explorer",
    "version": "1.0.0",
    "title": "Naming the Feeling",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Emotional vocabulary",
      "Tentative phrasing",
      "Accepting corrections"
    ],
    "skillIds": [
      "tentative-emotion-labeling",
      "emotional-cue-recognition"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Recognize nuanced or mixed emotional possibilities, offer tentative emotion labels lightly, and adjust gracefully when the other person corrects your guess.",
    "evaluationCriteria": [
      "Offers emotion labels tentatively rather than declaratively",
      "Recognizes mixed or nuanced emotions (e.g., relieved and bittersweet)",
      "Accepts corrections without defensiveness",
      "Avoids overriding the speaker’s stated feelings"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 0,
      "guidedOpenEndedAttemptsRequired": 3
    },
    "sources": [
      {
        "id": "eyal-2018-perspective-getting-23",
        "kind": "research",
        "title": "Perspective Mistaking: Accurately Understanding the Mind of Another Requires Getting Perspective, Not Taking Perspective",
        "authorsOrCreator": "Tal Eyal, Mary Steffel, Nicholas Epley",
        "year": "2018",
        "publication": "Journal of Personality and Social Psychology",
        "doi": "10.1037/pspa0000115",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29620401/",
        "summary": "Shows that people are often overconfident when guessing others’ internal states; checking directly with the other person improves accuracy.",
        "supportsConcepts": [
          "Hold emotion guesses lightly and invite correction",
          "Avoid assuming you know someone’s feelings better than they do"
        ]
      },
      {
        "id": "samhsa-tip35-emotion-naming",
        "kind": "research",
        "title": "SAMHSA TIP 35: Enhancing Motivation for Change (Reflective Listening)",
        "authorsOrCreator": "Substance Abuse and Mental Health Services Administration",
        "year": "2019",
        "publication": "Treatment Improvement Protocol Series 35, NBK64964",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK64964/",
        "summary": "Describes offering emotional reflections as tentative hypotheses so the speaker feels safe to confirm, narrow, or correct the meaning.",
        "supportsConcepts": [
          "Tentative phrasing and welcoming correction"
        ],
        "limitations": "Counseling communication guidance; not a guarantee that naming an emotion will automatically calm every person."
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l23-ex-1",
        "lessonId": "naming-the-feeling",
        "type": "emotion-explorer",
        "difficulty": "standard",
        "contextTag": "Emotion naming",
        "skillAssociations": [
          {
            "skillId": "tentative-emotion-labeling",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l23-ex-2",
        "lessonId": "naming-the-feeling",
        "type": "emotion-explorer",
        "difficulty": "challenging",
        "contextTag": "Emotion naming",
        "skillAssociations": [
          {
            "skillId": "tentative-emotion-labeling",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l23-ex-3",
        "lessonId": "naming-the-feeling",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Emotion naming",
        "skillAssociations": [
          {
            "skillId": "tentative-emotion-labeling",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l23-ex-4",
        "lessonId": "naming-the-feeling",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Emotion naming",
        "skillAssociations": [
          {
            "skillId": "tentative-emotion-labeling",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Zoya",
        "statement": "I just made the final loan payment. It feels weird—I’ve had it over my head for six years."
      }
    ],
    "challenges": [
      {
        "id": "ch-23-1",
        "lessonId": "naming-the-feeling",
        "order": 1,
        "title": "Offer One Tentative Feeling Word",
        "shortLabel": "Tentative emotion check",
        "instruction": "In one conversation today, offer a light, tentative emotion word (\"Sounds like it might feel…\") and pay attention to whether the person confirms or refines it.",
        "respectfulBoundaryNote": "If they correct your word, accept their correction warmly without defending your guess.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A conversation with someone you know fairly well."
      }
    ]
  },
  {
    "id": "validation-without-agreement",
    "moduleId": "module-02",
    "lessonNumber": "2.4",
    "tagline": "Acknowledge someone’s experience without abandoning your own view.",
    "primaryMechanic": "Perspective switch",
    "version": "1.0.0",
    "title": "Validation Without Agreement",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Perspective separation",
      "Boundaries",
      "Non-defensiveness"
    ],
    "skillIds": [
      "emotional-validation",
      "contextual-awareness"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Separate a person’s understandable emotional reaction from their factual conclusions or proposed actions, so you can validate their experience while still holding your own view or boundary.",
    "evaluationCriteria": [
      "Separates observable event, feeling, and conclusion",
      "Acknowledges why the feeling makes sense from their vantage point",
      "Avoids fake agreement or people-pleasing",
      "Maintains personal honesty and boundaries"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 2,
      "guidedOpenEndedAttemptsRequired": 1
    },
    "sources": [
      {
        "id": "kuo-2022-validation",
        "kind": "research",
        "title": "The Who and What of Validation: An Experimental Examination of Validation and Invalidation of Specific Emotions and the Moderating Effect of Emotion Dysregulation",
        "authorsOrCreator": "Janice R. Kuo, Tali Borowski, Caitlin Fitzpatrick, Emma Krantz, Jennifer S. Cheavens",
        "year": "2022",
        "publication": "Journal of Behavior Therapy and Experimental Psychiatry / PMC",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9116024/",
        "summary": "Examined how validating vs invalidating different emotions affects people; effects depended on the specific emotion and individual differences in emotion regulation.",
        "supportsConcepts": [
          "Validation is more effective than invalidation in many contexts, though it does not universally eliminate distress",
          "Separating acknowledgment of emotion from endorsement of conclusions"
        ],
        "limitations": "Controlled experimental study; validation should not be taught as a guaranteed technique to calm every person down."
      },
      {
        "id": "unmute-validation-separation",
        "kind": "app_framework",
        "title": "Event → Feeling → Conclusion Separation",
        "authorsOrCreator": "UNMUTE Original Curriculum",
        "year": "2026",
        "summary": "Practical communication tool for validating the emotional experience without endorsing inaccurate blame or crossing your own boundary.",
        "supportsConcepts": [
          "Validating feelings without agreeing with every conclusion"
        ]
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l24-ex-1",
        "lessonId": "validation-without-agreement",
        "type": "perspective-switch",
        "difficulty": "standard",
        "contextTag": "Validation & boundaries",
        "skillAssociations": [
          {
            "skillId": "emotional-validation",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "l24-ex-2",
        "lessonId": "validation-without-agreement",
        "type": "perspective-switch",
        "difficulty": "challenging",
        "contextTag": "Validation & boundaries",
        "skillAssociations": [
          {
            "skillId": "emotional-validation",
            "role": "primary",
            "evidenceType": "structured-assessment"
          },
          {
            "skillId": "contextual-awareness",
            "role": "secondary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "l24-ex-3",
        "lessonId": "validation-without-agreement",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Validation & boundaries",
        "skillAssociations": [
          {
            "skillId": "emotional-validation",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Sana",
        "statement": "Nobody at this office actually cares about anyone else. Everyone is just fake."
      }
    ],
    "challenges": [
      {
        "id": "ch-24-1",
        "lessonId": "validation-without-agreement",
        "order": 1,
        "title": "Acknowledge Before Differing",
        "shortLabel": "Validate before differing",
        "instruction": "When you disagree with someone in a minor everyday conversation today, first acknowledge what makes sense from their perspective before sharing your own view.",
        "respectfulBoundaryNote": "Only acknowledge what you genuinely see—never fake agreement just to end a conversation.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A mild difference of opinion with a friend or coworker."
      }
    ]
  },
  {
    "id": "stop-trying-to-fix",
    "moduleId": "module-02",
    "lessonNumber": "2.5",
    "tagline": "Match the kind of support someone actually wants right now.",
    "primaryMechanic": "Support simulator",
    "version": "1.0.0",
    "title": "Stop Trying to Fix Everything",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Support matching",
      "Asking before advising",
      "Practical helpfulness"
    ],
    "skillIds": [
      "support-matching"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Recognize when someone wants to be heard versus when they are asking for practical solutions, and ask a brief preference check before offering unsolicited advice.",
    "evaluationCriteria": [
      "Recognizes cues for venting vs problem-solving",
      "Asks before giving unsolicited advice when unclear",
      "Delivers practical help cleanly when explicitly requested",
      "Avoids assuming advice is always unwelcome"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 1,
      "guidedOpenEndedAttemptsRequired": 2
    },
    "sources": [
      {
        "id": "advice-solicitation-2020",
        "kind": "research",
        "title": "The Contextual Effects of Advice Solicitation on Advice Outcomes: The Role of Perceived Face Threats and Psychological Reactance",
        "authorsOrCreator": "Communication Monographs (2020)",
        "year": "2020",
        "publication": "Communication Monographs",
        "doi": "10.1080/03637751.2019.1641729",
        "url": "https://doi.org/10.1080/03637751.2019.1641729",
        "summary": "Examines how solicited versus unsolicited advice shapes perceived face threat and psychological reactance depending on the relational and conversational context.",
        "supportsConcepts": [
          "Unsolicited advice can trigger reactance in some contexts, while solicited advice is often welcomed",
          "Context and framing shape whether advice helps or creates friction"
        ],
        "limitations": "Does not support claiming that advice is universally harmful—when someone asks for help, practical input is appropriate."
      },
      {
        "id": "weger-2014-support-matching",
        "kind": "research",
        "title": "The Relative Effectiveness of Active Listening in Initial Interactions",
        "authorsOrCreator": "Harry Weger Jr. et al.",
        "year": "2014",
        "publication": "International Journal of Listening",
        "doi": "10.1080/10904018.2013.813234",
        "url": "https://stars.library.ucf.edu/scopus2010/9657/",
        "summary": "Participants receiving active listening felt more understood than those receiving unsolicited advice during initial personal disclosures.",
        "supportsConcepts": [
          "Listening before advising supports perceived understanding"
        ]
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l25-ex-1",
        "lessonId": "stop-trying-to-fix",
        "type": "support-simulator",
        "difficulty": "standard",
        "contextTag": "Support matching",
        "skillAssociations": [
          {
            "skillId": "support-matching",
            "role": "primary",
            "evidenceType": "structured-assessment"
          }
        ]
      },
      {
        "id": "l25-ex-2",
        "lessonId": "stop-trying-to-fix",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Support matching",
        "skillAssociations": [
          {
            "skillId": "support-matching",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Tara",
        "statement": "I have three deadlines tomorrow and I haven’t even started the slides."
      },
      {
        "id": "l25-ex-3",
        "lessonId": "stop-trying-to-fix",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Support matching",
        "skillAssociations": [
          {
            "skillId": "support-matching",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-25-1",
        "lessonId": "stop-trying-to-fix",
        "order": 1,
        "title": "Ask Before Advising Once",
        "shortLabel": "Check support type",
        "instruction": "The next time someone shares a frustration, pause before giving advice and ask: \"Do you want to vent right now, or brainstorm options?\"",
        "respectfulBoundaryNote": "If they say they just want to vent, stick to listening without sneaking advice in anyway.",
        "lowEnergyFriendly": true,
        "suggestedContext": "A friend, partner, or coworker sharing a stressful moment."
      }
    ]
  },
  {
    "id": "reading-the-room",
    "moduleId": "module-02",
    "lessonNumber": "2.6",
    "tagline": "Calibrate depth, timing, and privacy to the social setting.",
    "primaryMechanic": "Social context",
    "version": "1.0.0",
    "title": "Reading the Room",
    "category": "Emotional Intelligence & Listening",
    "secondarySkills": [
      "Contextual awareness",
      "Pacing",
      "Boundary respect"
    ],
    "skillIds": [
      "contextual-awareness",
      "conversation-recovery"
    ],
    "difficulty": "Intermediate",
    "learningObjective": "Adapt how deeply and personally you respond based on privacy, time constraints, social setting, and the other person’s cues about whether they want to continue.",
    "evaluationCriteria": [
      "Adjusts depth to public vs private settings",
      "Respects time pressure and transitions",
      "Recognizes and honours cues to pause or keep things light",
      "Avoids treating one nonverbal cue as proof of hidden feelings"
    ],
    "thresholds": {
      "theoryStagesRequired": 3,
      "guidedObjectiveAttemptsRequired": 0,
      "guidedOpenEndedAttemptsRequired": 2
    },
    "sources": [
      {
        "id": "barrett-2019-context",
        "kind": "research",
        "title": "Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements",
        "authorsOrCreator": "Lisa Feldman Barrett et al.",
        "year": "2019",
        "publication": "Psychological Science in the Public Interest",
        "doi": "10.1177/1529100619832930",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31313636/",
        "summary": "Emphasizes that context—who is present, what just happened, and cultural norms—shapes both how emotions are expressed and how they should be interpreted.",
        "supportsConcepts": [
          "Context matters more than isolated body-language rules",
          "Avoid deterministic \"crossed arms = defensive\" myths"
        ]
      },
      {
        "id": "mastroianni-2021-closings",
        "kind": "research",
        "title": "Do Conversations End When People Want Them To?",
        "authorsOrCreator": "Adam M. Mastroianni, Daniel T. Gilbert, Gus Cooney, Timothy D. Wilson",
        "year": "2021",
        "publication": "Proceedings of the National Academy of Sciences",
        "doi": "10.1073/pnas.2011809118",
        "url": "https://dtg.sites.fas.harvard.edu/MASTROIANNI2021.pdf",
        "summary": "Showed that conversations rarely end at the exact moment either partner prefers; noticing time and exit cues helps people wrap up smoothly.",
        "supportsConcepts": [
          "Respecting time constraints and natural conversational exits"
        ]
      }
    ],
    "stageCount": 3,
    "exercises": [
      {
        "id": "l26-ex-1",
        "lessonId": "reading-the-room",
        "type": "social-context",
        "difficulty": "standard",
        "contextTag": "Social context",
        "skillAssociations": [
          {
            "skillId": "contextual-awareness",
            "role": "primary",
            "evidenceType": "practice-only"
          }
        ]
      },
      {
        "id": "l26-ex-2",
        "lessonId": "reading-the-room",
        "type": "open-ended",
        "difficulty": "challenging",
        "contextTag": "Social context",
        "skillAssociations": [
          {
            "skillId": "contextual-awareness",
            "role": "primary",
            "evidenceType": "self-assessment"
          }
        ],
        "speakerName": "Arjun",
        "statement": "Yeah, just a long week. Still got a 45-minute commute ahead of me."
      },
      {
        "id": "l26-ex-3",
        "lessonId": "reading-the-room",
        "type": "branching-conversation",
        "difficulty": "challenging",
        "contextTag": "Social context",
        "skillAssociations": [
          {
            "skillId": "contextual-awareness",
            "role": "primary",
            "evidenceType": "practice-only"
          },
          {
            "skillId": "conversation-recovery",
            "role": "secondary",
            "evidenceType": "practice-only"
          }
        ]
      }
    ],
    "challenges": [
      {
        "id": "ch-26-1",
        "lessonId": "reading-the-room",
        "order": 1,
        "title": "Match the Setting Once Today",
        "shortLabel": "Calibrate to setting",
        "instruction": "In one interaction today, consciously notice the privacy, clock, and energy level—and either keep things brief or offer to follow up privately later.",
        "respectfulBoundaryNote": "If someone gives a short reply or mentions being busy, treat that as a valid cue to wrap up warmly.",
        "lowEnergyFriendly": true,
        "suggestedContext": "Any brief hallway, meeting, or group conversation."
      }
    ]
  }
];

export const MASTERY_METADATA: MasteryScenarioMetadata[] = [
  {
    "id": "mastery-a-house-party",
    "moduleId": "module-01",
    "code": "Scenario A",
    "title": "The House Party",
    "location": "Friend’s birthday gathering in Bandra",
    "characterName": "Aarav",
    "characterSummary": "Recently moved to Mumbai from Pune after leaving his old job.",
    "personality": "Thoughtful, slightly reserved at first, warms up when listened to.",
    "availableTime": "Relaxed evening · ~10 minutes",
    "skillsTested": [
      "Follow-up questions",
      "Curiosity",
      "Balance",
      "Topic bridging",
      "Recovery"
    ],
    "skillIds": [
      "conversational-threading",
      "question-formulation",
      "conversational-reciprocity",
      "topic-transition",
      "conversation-recovery"
    ]
  },
  {
    "id": "mastery-b-reserved-colleague",
    "moduleId": "module-01",
    "code": "Scenario B",
    "title": "The Reserved Colleague",
    "location": "Office cafeteria during lunch",
    "characterName": "Siddharth",
    "characterSummary": "New teammate who tends to give brief, factual answers initially.",
    "personality": "Quiet observer, uncomfortable with rapid-fire questions.",
    "availableTime": "15-minute lunch break",
    "skillsTested": [
      "Interview trap avoidance",
      "Conversation rescue",
      "Observation",
      "Pacing"
    ],
    "skillIds": [
      "conversational-reciprocity",
      "conversation-recovery",
      "emotional-cue-recognition"
    ]
  },
  {
    "id": "mastery-c-gym",
    "moduleId": "module-01",
    "code": "Scenario C",
    "title": "The Gym Acquaintance",
    "location": "Stretching area after a workout",
    "characterName": "Devika",
    "characterSummary": "Friendly regular who has to catch a cab in 5 minutes.",
    "personality": "Warm, energetic, genuinely short on time.",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Curiosity",
      "Concise sharing",
      "Boundary & time awareness",
      "Graceful exit"
    ],
    "skillIds": [
      "question-formulation",
      "conversational-reciprocity",
      "contextual-awareness",
      "conversation-recovery"
    ]
  },
  {
    "id": "mastery-d-traveller",
    "moduleId": "module-01",
    "code": "Scenario D",
    "title": "The Enthusiastic Traveller",
    "location": "Weekend coffee catch-up",
    "characterName": "Kabir",
    "characterSummary": "Loves travel stories and tends to talk nonstop unless gently guided.",
    "personality": "Expressive, enthusiastic, enjoys sharing.",
    "availableTime": "20 minutes",
    "skillsTested": [
      "Topic bridging",
      "Personal contribution",
      "Follow-up focus",
      "Reciprocity"
    ],
    "skillIds": [
      "topic-transition",
      "conversational-reciprocity",
      "conversational-threading"
    ]
  },
  {
    "id": "mastery-e-career",
    "moduleId": "module-01",
    "code": "Scenario E",
    "title": "The Career Crossroads",
    "location": "Quiet evening walk",
    "characterName": "Meera",
    "characterSummary": "Left a stable corporate job last month and feels uncertain.",
    "personality": "Reflective, cautious about unsolicited advice.",
    "availableTime": "15 minutes",
    "skillsTested": [
      "Appropriate depth",
      "Empathy without advice-giving",
      "Boundaries",
      "Recovery"
    ],
    "skillIds": [
      "appropriate-depth",
      "support-matching",
      "contextual-awareness",
      "conversation-recovery"
    ]
  },
  {
    "id": "mastery-f-dry",
    "moduleId": "module-01",
    "code": "Scenario F",
    "title": "The Dry Conversation",
    "location": "Waiting area before a meetup",
    "characterName": "Rohan",
    "characterSummary": "Low-key, tired after work, topic about weather has stalled.",
    "personality": "Polite but low energy.",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Conversation rescue",
      "Topic transition",
      "Low pressure",
      "Graceful exit"
    ],
    "skillIds": [
      "conversation-recovery",
      "topic-transition",
      "contextual-awareness"
    ]
  },
  {
    "id": "mastery-g-old-friend",
    "moduleId": "module-01",
    "code": "Scenario G",
    "title": "The Old Friend",
    "location": "Cafe catch-up after 4 years",
    "characterName": "Ananya",
    "characterSummary": "College friend visiting town; wants to feel reconnected, not interviewed.",
    "personality": "Warm, nostalgic, appreciates shared memories.",
    "availableTime": "30 minutes",
    "skillsTested": [
      "Reciprocity",
      "Callbacks",
      "Balanced flow",
      "Depth"
    ],
    "skillIds": [
      "conversational-reciprocity",
      "conversational-threading",
      "appropriate-depth"
    ]
  },
  {
    "id": "mastery-h-unavailable",
    "moduleId": "module-01",
    "code": "Scenario H",
    "title": "The Unavailable Person",
    "location": "Office lobby",
    "characterName": "Vikram",
    "characterSummary": "Friendly teammate clearly heading into a client meeting.",
    "personality": "Polite, hurried.",
    "availableTime": "1 minute",
    "skillsTested": [
      "Availability check",
      "Respecting boundaries",
      "Graceful exit",
      "Recovery"
    ],
    "skillIds": [
      "conversation-recovery",
      "contextual-awareness"
    ]
  },
  {
    "id": "m2-unexpected-promotion",
    "moduleId": "module-02",
    "code": "2A",
    "title": "Unexpected Promotion",
    "location": "Office kitchen",
    "characterName": "Rohan",
    "characterSummary": "Senior analyst promoted into management this morning",
    "personality": "Thoughtful, understated, dislikes performative hype",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Reading cues",
      "Tentative checking",
      "Reflection",
      "Recovery"
    ],
    "skillIds": [
      "emotional-cue-recognition",
      "tentative-emotion-labeling",
      "reflective-listening",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-left-behind",
    "moduleId": "module-02",
    "code": "2B",
    "title": "Friend Who Feels Left Behind",
    "location": "Quiet cafe",
    "characterName": "Meera",
    "characterSummary": "Old college friend whose circle has been drifting into different life stages",
    "personality": "Warm, tends to downplay hurt with humor",
    "availableTime": "15 minutes",
    "skillsTested": [
      "Minimizing cues",
      "Validation",
      "Openness",
      "Recovery"
    ],
    "skillIds": [
      "emotional-cue-recognition",
      "emotional-validation",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-exhausted-colleague",
    "moduleId": "module-02",
    "code": "2C",
    "title": "Exhausted Colleague",
    "location": "Desk area at 6:30 PM",
    "characterName": "Vikram",
    "characterSummary": "Teammate juggling three launches this quarter",
    "personality": "Dedicated, hates complaining",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Support matching",
      "Shifting needs",
      "Time awareness"
    ],
    "skillIds": [
      "support-matching",
      "contextual-awareness"
    ]
  },
  {
    "id": "m2-moving-abroad",
    "moduleId": "module-02",
    "code": "2D",
    "title": "Friend Moving Abroad",
    "location": "Living room surrounded by boxes",
    "characterName": "Riya",
    "characterSummary": "Close friend leaving for a 2-year master’s program",
    "personality": "Expressive, excited yet sentimental",
    "availableTime": "10 minutes",
    "skillsTested": [
      "Mixed emotions",
      "Tentative naming",
      "Active listening"
    ],
    "skillIds": [
      "tentative-emotion-labeling",
      "reflective-listening"
    ]
  },
  {
    "id": "m2-rejected-candidate",
    "moduleId": "module-02",
    "code": "2E",
    "title": "Rejected Candidate",
    "location": "Phone call / voice check-in",
    "characterName": "Karan",
    "characterSummary": "Friend who waited six weeks for a fellowship decision",
    "personality": "Resilient, processes quietly",
    "availableTime": "8 minutes",
    "skillsTested": [
      "Empathy without silver-lining",
      "Support matching",
      "Recovery"
    ],
    "skillIds": [
      "emotional-validation",
      "support-matching",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-disagreement",
    "moduleId": "module-02",
    "code": "2F",
    "title": "Disagreement",
    "location": "Project sync call",
    "characterName": "Nikhil",
    "characterSummary": "Design partner frustrated about timeline changes",
    "personality": "Direct, protective of quality",
    "availableTime": "6 minutes",
    "skillsTested": [
      "Validation without agreement",
      "Boundaries",
      "De-escalation"
    ],
    "skillIds": [
      "emotional-validation",
      "contextual-awareness",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-achievement",
    "moduleId": "module-02",
    "code": "2G",
    "title": "Achievement",
    "location": "Post-run coffee shop",
    "characterName": "Ananya",
    "characterSummary": "Friend who tends to minimize her own progress",
    "personality": "Modest, secretly proud of consistency",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Active-constructive listening",
      "Positive cues",
      "Avoiding hijacking"
    ],
    "skillIds": [
      "reflective-listening",
      "emotional-cue-recognition"
    ]
  },
  {
    "id": "m2-private-matter",
    "moduleId": "module-02",
    "code": "2H",
    "title": "Private Matter",
    "location": "Crowded office elevator → hallway",
    "characterName": "Neha",
    "characterSummary": "Teammate carrying personal stress in a public space",
    "personality": "Private at work",
    "availableTime": "2 minutes",
    "skillsTested": [
      "Reading the room",
      "Privacy",
      "Follow-up timing"
    ],
    "skillIds": [
      "contextual-awareness",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-incorrect-assumption",
    "moduleId": "module-02",
    "code": "2I",
    "title": "Incorrect Assumption",
    "location": "Post-workshop hallway",
    "characterName": "Maya",
    "characterSummary": "Speaker who just fielded intense Q&A",
    "personality": "Energetic, candid",
    "availableTime": "4 minutes",
    "skillsTested": [
      "Tentative naming",
      "Accepting corrections",
      "Curiosity"
    ],
    "skillIds": [
      "tentative-emotion-labeling",
      "question-formulation"
    ]
  },
  {
    "id": "m2-wants-space",
    "moduleId": "module-02",
    "code": "2J",
    "title": "Person Who Wants Space",
    "location": "Train platform after work",
    "characterName": "Arjun",
    "characterSummary": "Friend who is visibly low-battery after a long week",
    "personality": "Introverted, values quiet companionship",
    "availableTime": "2 minutes",
    "skillsTested": [
      "Reading the room",
      "Respecting boundaries",
      "Recovery"
    ],
    "skillIds": [
      "contextual-awareness",
      "conversation-recovery"
    ]
  },
  {
    "id": "m2-practical-help",
    "moduleId": "module-02",
    "code": "2K",
    "title": "Request for Practical Help",
    "location": "Shared study desk",
    "characterName": "Tara",
    "characterSummary": "Friend explicitly asking for help prioritizing tasks",
    "personality": "Pragmatic, appreciates clarity",
    "availableTime": "5 minutes",
    "skillsTested": [
      "Support matching",
      "Practical clarity",
      "Autonomy"
    ],
    "skillIds": [
      "support-matching",
      "contextual-awareness"
    ]
  },
  {
    "id": "m2-personal-boundary",
    "moduleId": "module-02",
    "code": "2L",
    "title": "Personal Boundary",
    "location": "Hallway chat",
    "characterName": "Kabir",
    "characterSummary": "Friend asking for a favour you cannot take on",
    "personality": "Stressed, tends to lean on close friends",
    "availableTime": "4 minutes",
    "skillsTested": [
      "Validation without agreement",
      "Maintaining boundaries",
      "Recovery"
    ],
    "skillIds": [
      "emotional-validation",
      "contextual-awareness",
      "conversation-recovery"
    ]
  }
];

export const DEFAULT_CURRICULUM_INDEX: CurriculumIndexData = {
  modules: MODULES,
  lessons: LESSON_METADATA,
  masteryScenarios: MASTERY_METADATA,
};

export function getModuleById(
  moduleId: string,
  modules: ModuleDefinition[] = MODULES,
): ModuleDefinition | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getLessonMetaById(
  lessonId: string,
  lessons: LessonMetadata[] = LESSON_METADATA,
): LessonMetadata | undefined {
  return lessons.find((l) => l.id === lessonId);
}

export function getDefaultLessonMeta(
  lessons: LessonMetadata[] = LESSON_METADATA,
): LessonMetadata {
  return lessons[0];
}

export function getModuleForLesson(
  lessonId: string,
  modules: ModuleDefinition[] = MODULES,
  lessons: LessonMetadata[] = LESSON_METADATA,
): ModuleDefinition | undefined {
  const lesson = getLessonMetaById(lessonId, lessons);
  if (lesson?.moduleId) {
    const byId = getModuleById(lesson.moduleId, modules);
    if (byId) return byId;
  }
  return modules.find((m) => m.lessonIds.includes(lessonId));
}

export function getAllExerciseMeta(
  lessons: LessonMetadata[] = LESSON_METADATA,
): ExerciseIndexEntry[] {
  return lessons.flatMap((l) => l.exercises);
}

export function getExerciseMetaById(
  exerciseId: string,
  lessons: LessonMetadata[] = LESSON_METADATA,
): { exercise: ExerciseIndexEntry; lesson: LessonMetadata; module?: ModuleDefinition } | undefined {
  for (const lesson of lessons) {
    const found = lesson.exercises.find((e) => e.id === exerciseId);
    if (found) {
      return {
        exercise: found,
        lesson,
        module: lesson.moduleId ? getModuleById(lesson.moduleId) : undefined,
      };
    }
  }
  return undefined;
}

export function getAllModuleChallenges(
  lessons: LessonMetadata[] = LESSON_METADATA,
): RealWorldChallenge[] {
  return lessons.flatMap((l) => l.challenges);
}

export function getAllUniqueSources(
  lessons: LessonMetadata[] = LESSON_METADATA,
) {
  const map = new Map<
    string,
    SourceReference & {
      lessonIds: string[];
      lessonLabels: string[];
      moduleIds: string[];
    }
  >();

  for (const lesson of lessons) {
    const modId = lesson.moduleId ?? 'module-01';
    const lessonLabel = `${lesson.lessonNumber ?? ''} ${lesson.title}`.trim();
    for (const src of lesson.sources) {
      const dedupeKey = `${src.title.toLowerCase()}::${src.authorsOrCreator.toLowerCase()}::${src.year}`;
      const existing = map.get(dedupeKey);
      if (existing) {
        if (!existing.lessonIds.includes(lesson.id)) {
          existing.lessonIds.push(lesson.id);
          existing.lessonLabels.push(lessonLabel);
        }
        if (!existing.moduleIds.includes(modId)) {
          existing.moduleIds.push(modId);
        }
      } else {
        map.set(dedupeKey, {
          ...src,
          lessonIds: [lesson.id],
          lessonLabels: [lessonLabel],
          moduleIds: [modId],
        });
      }
    }
  }
  return Array.from(map.values());
}

export function getMasteryMetaByModule(
  moduleId: string,
  scenarios: MasteryScenarioMetadata[] = MASTERY_METADATA,
): MasteryScenarioMetadata[] {
  return scenarios.filter((sc) => (sc.moduleId ?? 'module-01') === moduleId);
}

export function getMasteryCodeForModule(mod: ModuleDefinition): string {
  return `${Number(mod.number)}.7`;
}
