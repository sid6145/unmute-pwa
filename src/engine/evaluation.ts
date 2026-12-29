import type {
  ClassificationExercise,
  ConversationBalanceExercise,
  ConversationRescueExercise,
  Exercise,
  FollowUpChoiceExercise,
  PerspectiveSwitchExercise,
  QuestionType,
  ResponseAssessment,
  SupportSimulatorExercise,
} from '../types/content';
import type { ReflectionObstacle } from '../types/persistence';

export interface ObjectiveEvaluation {
  isCorrect: boolean;
  persistedCorrect: boolean | null;
  assessment: ResponseAssessment;
  explanation: string;
  limitation?: string;
  alternative?: string;
}

const GENERIC_SELF_ASSESSMENT_FALLBACK = [
  'Was my response relevant to what the other person actually shared?',
  'Did it sound natural and respectful of the setting and their boundaries?',
];

export function getEffectiveSelfAssessmentCriteria(
  exercise: Pick<Exercise, 'evaluationCriteria'>,
  lessonCriteria?: string[],
): string[] {
  if (exercise.evaluationCriteria && exercise.evaluationCriteria.length > 0) {
    return exercise.evaluationCriteria;
  }
  if (lessonCriteria && lessonCriteria.length > 0) {
    return lessonCriteria;
  }
  return GENERIC_SELF_ASSESSMENT_FALLBACK;
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getPresentedOptions<T>(
  items: readonly T[],
  seed: string,
  shuffleOptions = true,
): T[] {
  const copy = [...items];
  if (!shuffleOptions || copy.length <= 1) {
    return copy;
  }

  let state = hashSeed(seed) || 1;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function evaluateClassification(
  exercise: ClassificationExercise,
  selected: QuestionType,
): ObjectiveEvaluation {
  const isCorrect = exercise.correctAnswer === selected;
  return {
    isCorrect,
    persistedCorrect: isCorrect,
    assessment: isCorrect ? 'effective' : 'ineffective',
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
      persistedCorrect: false,
      assessment: 'ineffective',
      explanation: 'Please select one of the available responses.',
    };
  }
  const assessment: ResponseAssessment =
    chosen.assessment ?? (chosen.isCorrect ? 'effective' : 'ineffective');
  const persistedCorrect =
    assessment === 'partially-effective' ? null : assessment === 'effective';
  return {
    isCorrect: assessment === 'effective',
    persistedCorrect,
    assessment,
    explanation: chosen.explanation,
    limitation: chosen.limitation,
    alternative: chosen.alternative,
  };
}

export function evaluateConversationBalance(
  exercise: ConversationBalanceExercise,
  optionId: string,
): ObjectiveEvaluation {
  const chosen = exercise.options.find((o) => o.id === optionId);
  if (!chosen) {
    return {
      isCorrect: false,
      persistedCorrect: false,
      assessment: 'ineffective',
      explanation: 'Please select one of the available responses.',
    };
  }
  const assessment: ResponseAssessment =
    chosen.assessment ?? (chosen.isBalanced ? 'effective' : 'ineffective');
  return {
    isCorrect: assessment === 'effective',
    persistedCorrect: assessment === 'partially-effective' ? null : assessment === 'effective',
    assessment,
    explanation: chosen.explanation,
    limitation: chosen.limitation,
  };
}

export function evaluateConversationRescue(
  exercise: ConversationRescueExercise,
  optionId: string,
): ObjectiveEvaluation {
  const chosen = exercise.options.find((o) => o.id === optionId);
  if (!chosen) {
    return {
      isCorrect: false,
      persistedCorrect: false,
      assessment: 'ineffective',
      explanation: 'Please select one of the available responses.',
    };
  }
  const assessment: ResponseAssessment =
    chosen.assessment ?? (chosen.isEffective ? 'effective' : 'ineffective');
  return {
    isCorrect: assessment === 'effective',
    persistedCorrect: assessment === 'partially-effective' ? null : assessment === 'effective',
    assessment,
    explanation: chosen.explanation,
    limitation: chosen.limitation,
  };
}

export function evaluatePerspectiveSwitch(
  exercise: PerspectiveSwitchExercise,
  optionId: string,
): ObjectiveEvaluation {
  const chosen = exercise.options.find((o) => o.id === optionId);
  if (!chosen) {
    return {
      isCorrect: false,
      persistedCorrect: false,
      assessment: 'ineffective',
      explanation: 'Please select one of the available responses.',
    };
  }
  const assessment: ResponseAssessment =
    chosen.assessment ?? (chosen.isBalancedValidation ? 'effective' : 'ineffective');
  return {
    isCorrect: assessment === 'effective',
    persistedCorrect: assessment === 'partially-effective' ? null : assessment === 'effective',
    assessment,
    explanation: chosen.explanation,
    limitation: chosen.limitation,
  };
}

export function evaluateSupportTurn(
  turn: SupportSimulatorExercise['turns'][number],
  choiceId: string,
): ObjectiveEvaluation {
  const chosen = turn.choices.find((c) => c.id === choiceId);
  if (!chosen) {
    return {
      isCorrect: false,
      persistedCorrect: false,
      assessment: 'ineffective',
      explanation: 'Please select one of the available responses.',
    };
  }
  const assessment: ResponseAssessment =
    chosen.assessment ?? (chosen.isMatched ? 'effective' : 'ineffective');
  return {
    isCorrect: assessment === 'effective',
    persistedCorrect: assessment === 'partially-effective' ? null : assessment === 'effective',
    assessment,
    explanation: chosen.feedback,
    limitation: chosen.limitation,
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
