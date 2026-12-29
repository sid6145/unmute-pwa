import type { LessonDefinition } from '../../../types/content';
import { FOLLOW_UP_SOURCES } from './sources';
import { FOLLOW_UP_THEORY_STAGES } from './theory';
import { CLASSIFICATION_EXERCISES } from './classification';
import { FOLLOW_UP_CHOICE_EXERCISES } from './followUps';
import { DETAIL_IDENTIFICATION_EXERCISES } from './detailIdentification';
import { OPEN_ENDED_EXERCISES } from './openEnded';
import { RAPID_FIRE_EXERCISES } from './rapidFire';
import { BRANCHING_CONVERSATIONS } from './conversations';
import { FOLLOW_UP_CHALLENGES } from './challenges';

export const FOLLOW_UP_QUESTIONS_LESSON: LessonDefinition = {
  id: 'follow-up-questions',
  moduleId: 'module-01',
  lessonNumber: '1.1',
  tagline: 'Spot conversational threads and explore them naturally.',
  primaryMechanic: 'Interactive conversational highlights',
  version: '1.0.0',
  title: 'The Art of Follow-Up Questions',
  category: 'Conversation',
  secondarySkills: ['Warmth', 'Curiosity', 'Active listening', 'Conversational fluency'],
  difficulty: 'Beginner',
  learningObjective:
    'Recognise details in another person’s response and use them to formulate relevant, thoughtful follow-up questions—while knowing when to share, switch topics, or give someone space.',
  evaluationCriteria: [
    'Did my response relate to something the person actually said?',
    'Did I explore a meaningful conversational detail?',
    'Did my question or comment sound natural?',
    'Did I respect the context and personal boundaries?',
  ],
  thresholds: {
    theoryStagesRequired: 5,
    guidedObjectiveAttemptsRequired: 10,
    guidedOpenEndedAttemptsRequired: 5,
  },
  sources: FOLLOW_UP_SOURCES,
  stages: FOLLOW_UP_THEORY_STAGES,
  exercises: [
    ...CLASSIFICATION_EXERCISES,
    ...FOLLOW_UP_CHOICE_EXERCISES,
    ...DETAIL_IDENTIFICATION_EXERCISES,
    ...OPEN_ENDED_EXERCISES,
    ...RAPID_FIRE_EXERCISES,
    ...BRANCHING_CONVERSATIONS,
  ],
  challenges: FOLLOW_UP_CHALLENGES,
};
