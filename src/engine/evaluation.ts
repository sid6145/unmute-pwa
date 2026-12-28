import type {
  ClassificationExercise,
  FollowUpChoiceExercise,
  QuestionType,
} from '../types/content';
import type { ReflectionObstacle } from '../types/persistence';

export interface ObjectiveEvaluation {
  isCorrect: boolean;
  explanation: string;
}

export function evaluateClassification(
  exercise: ClassificationExercise,
  selected: QuestionType,
): ObjectiveEvaluation {
  const isCorrect = exercise.correctAnswer === selected;
  return {
    isCorrect,
    explanation: exercise.optionExplanations[selected],
  };
}

export function evaluateFollowUpChoice(
  exercise: FollowUpChoiceExercise,
  optionId: string,
): ObjectiveEvaluation {
  const chosen = exercise.options.find((o) => o.id === optionId);
  if (!chosen) {
    return {
      isCorrect: false,
      explanation: 'Please select one of the available responses.',
    };
  }
  return {
    isCorrect: chosen.isCorrect,
    explanation: chosen.explanation,
  };
}

export interface ReflectionRecommendation {
  title: string;
  guidance: string;
  recommendedPracticeFilter:
    | 'detail-identification'
    | 'follow-up-choice'
    | 'open-ended'
    | 'branching-conversation'
    | 'mixed';
  actionLabel: string;
}

export function getReflectionGuidance(
  obstacle: ReflectionObstacle,
): ReflectionRecommendation {
  switch (obstacle) {
    case 'could_not_think_of_question':
      return {
        title: 'Build your detail-spotting reflex',
        guidance:
          'When your mind goes blank, practise noticing one concrete detail in what the other person just said before trying to invent a clever question.',
        recommendedPracticeFilter: 'detail-identification',
        actionLabel: 'Practise finding conversational details',
      };
    case 'asked_too_many_questions':
      return {
        title: 'Balance questions with brief sharing',
        guidance:
          'To avoid the interview effect, try React -> Share -> Explore: react briefly, add one short personal connection, then ask a follow-up.',
        recommendedPracticeFilter: 'branching-conversation',
        actionLabel: 'Practise balanced conversations',
      };
    case 'too_nervous_to_speak':
      return {
        title: 'Start smaller with a familiar person',
        guidance:
          'Nervousness is normal when trying a new habit. Try Challenge 1 (just noticing details silently) or a single follow-up with someone you already trust.',
        recommendedPracticeFilter: 'open-ended',
        actionLabel: 'Practise low-pressure responses',
      };
    case 'other_person_seemed_busy':
      return {
        title: 'Respecting timing is good social awareness',
        guidance:
          'Not every moment is right for a deeper conversation. Recognising when someone is short on time or prefers to wrap up is a strength.',
        recommendedPracticeFilter: 'branching-conversation',
        actionLabel: 'Practise reading conversational cues',
      };
    case 'unsure_when_to_switch_topic':
      return {
        title: 'Practise choosing between follow-up and topic switch',
        guidance:
          'When a topic feels exhausted or someone gives brief answers, a warm topic-switching question helps the conversation breathe.',
        recommendedPracticeFilter: 'follow-up-choice',
        actionLabel: 'Practise choosing relevant questions',
      };
    case 'none':
    default:
      return {
        title: 'Keep building familiarity through repetition',
        guidance:
          'A short, calm practice set keeps the habit fresh without needing intense effort.',
        recommendedPracticeFilter: 'mixed',
        actionLabel: 'Do a quick mixed practice',
      };
  }
}
