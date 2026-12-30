import type {
  Exercise,
  ExerciseIndexEntry,
  ExerciseSkillAssociation,
  ExerciseType,
  LessonDefinition,
  LessonMetadata,
  MasteryScenario,
  MasteryScenarioMetadata,
  SkillEvidenceType,
} from '../types/content';

export const LESSON_SKILL_IDS: Record<string, string[]> = {
  'follow-up-questions': ['conversational-threading', 'question-formulation'],
  'power-of-curiosity': ['question-formulation', 'conversational-threading'],
  'interview-trap': ['conversational-reciprocity'],
  'going-deeper': ['appropriate-depth', 'question-formulation'],
  'connecting-the-dots': ['topic-transition', 'conversational-threading'],
  'saving-dying-conversation': ['conversation-recovery', 'contextual-awareness'],
  'reading-between-lines': ['emotional-cue-recognition', 'tentative-emotion-labeling'],
  'making-people-feel-heard': ['reflective-listening'],
  'naming-the-feeling': ['tentative-emotion-labeling', 'emotional-cue-recognition'],
  'validation-without-agreement': ['emotional-validation', 'contextual-awareness'],
  'stop-trying-to-fix': ['support-matching'],
  'reading-the-room': ['contextual-awareness', 'conversation-recovery'],
};

const LESSON_PRIMARY_SKILL: Record<string, string> = {
  'follow-up-questions': 'conversational-threading',
  'power-of-curiosity': 'question-formulation',
  'interview-trap': 'conversational-reciprocity',
  'going-deeper': 'appropriate-depth',
  'connecting-the-dots': 'topic-transition',
  'saving-dying-conversation': 'conversation-recovery',
  'reading-between-lines': 'emotional-cue-recognition',
  'making-people-feel-heard': 'reflective-listening',
  'naming-the-feeling': 'tentative-emotion-labeling',
  'validation-without-agreement': 'emotional-validation',
  'stop-trying-to-fix': 'support-matching',
  'reading-the-room': 'contextual-awareness',
};

const SECONDARY_EXERCISE_SKILLS: Record<string, string[]> = {
  // Lesson 1.1: branching conversations practice both threading and reciprocity; follow-up choices also practice question formulation
  'branch-01': ['conversational-reciprocity'],
  'branch-02': ['conversational-reciprocity'],
  'branch-03': ['conversational-reciprocity'],
  // Lesson 1.2: question transforms build on threading
  'qt-01': ['conversational-threading'],
  'qt-02': ['conversational-threading'],
  'qt-03': ['conversational-threading'],
  'qt-04': ['conversational-threading'],
  // Lesson 1.4: depth choices also use question formulation
  'deep-fup-01': ['question-formulation'],
  // Lesson 1.5: topic bridge choices build on threading
  'con-fup-01': ['conversational-threading'],
  // Lesson 1.6: recovery choices also rely on contextual awareness
  'res-01': ['contextual-awareness'],
  'res-02': ['contextual-awareness'],
  'res-03': ['contextual-awareness'],
  // Lesson 2.4: boundary validation exercise also practices contextual awareness
  'l24-ex-2': ['contextual-awareness'],
  // Lesson 2.6: room-reading branch also practices conversation recovery
  'l26-ex-3': ['conversation-recovery'],
};

export const MASTERY_SCENARIO_SKILL_IDS: Record<string, string[]> = {
  'mastery-a-house-party': [
    'conversational-threading',
    'question-formulation',
    'conversational-reciprocity',
    'topic-transition',
    'conversation-recovery',
  ],
  'mastery-b-reserved-colleague': [
    'conversational-reciprocity',
    'conversation-recovery',
    'emotional-cue-recognition',
  ],
  'mastery-c-gym': [
    'question-formulation',
    'conversational-reciprocity',
    'contextual-awareness',
    'conversation-recovery',
  ],
  'mastery-d-traveller': [
    'topic-transition',
    'conversational-reciprocity',
    'conversational-threading',
  ],
  'mastery-e-career': [
    'appropriate-depth',
    'support-matching',
    'contextual-awareness',
    'conversation-recovery',
  ],
  'mastery-f-dry': [
    'conversation-recovery',
    'topic-transition',
    'contextual-awareness',
  ],
  'mastery-g-old-friend': [
    'conversational-reciprocity',
    'conversational-threading',
    'appropriate-depth',
  ],
  'mastery-h-unavailable': [
    'conversation-recovery',
    'contextual-awareness',
  ],
  'm2-unexpected-promotion': [
    'emotional-cue-recognition',
    'tentative-emotion-labeling',
    'reflective-listening',
    'conversation-recovery',
  ],
  'm2-left-behind': [
    'emotional-cue-recognition',
    'emotional-validation',
    'conversation-recovery',
  ],
  'm2-exhausted-colleague': ['support-matching', 'contextual-awareness'],
  'm2-moving-abroad': ['tentative-emotion-labeling', 'reflective-listening'],
  'm2-rejected-candidate': [
    'emotional-validation',
    'support-matching',
    'conversation-recovery',
  ],
  'm2-disagreement': [
    'emotional-validation',
    'contextual-awareness',
    'conversation-recovery',
  ],
  'm2-achievement': ['reflective-listening', 'emotional-cue-recognition'],
  'm2-private-matter': ['contextual-awareness', 'conversation-recovery'],
  'm2-incorrect-assumption': ['tentative-emotion-labeling', 'question-formulation'],
  'm2-wants-space': ['contextual-awareness', 'conversation-recovery'],
  'm2-practical-help': ['support-matching', 'contextual-awareness'],
  'm2-personal-boundary': [
    'emotional-validation',
    'contextual-awareness',
    'conversation-recovery',
  ],
};

const STRUCTURED_TYPES = new Set<ExerciseType>([
  'classification',
  'follow-up-choice',
  'conversation-balance',
  'conversation-rescue',
  'perspective-switch',
  'support-simulator',
]);

const SELF_ASSESSED_TYPES = new Set<ExerciseType>([
  'open-ended',
  'rapid-fire',
  'question-transform',
  'depth-explorer',
  'topic-bridge',
  'reflection-rewrite',
]);

export function classifyExerciseEvidenceType(type: ExerciseType): SkillEvidenceType {
  if (STRUCTURED_TYPES.has(type)) return 'structured-assessment';
  if (SELF_ASSESSED_TYPES.has(type)) return 'self-assessment';
  return 'practice-only';
}

export function resolveLessonSkillIds(lesson: Pick<LessonDefinition | LessonMetadata, 'id' | 'skillIds'>): string[] {
  if (lesson.skillIds && lesson.skillIds.length > 0) {
    return lesson.skillIds;
  }
  return LESSON_SKILL_IDS[lesson.id] ?? [];
}

export function resolveExerciseSkillAssociations(
  exercise: Pick<Exercise | ExerciseIndexEntry, 'id' | 'lessonId' | 'type' | 'skillAssociations'>,
): ExerciseSkillAssociation[] {
  if (exercise.skillAssociations && exercise.skillAssociations.length > 0) {
    return exercise.skillAssociations;
  }

  const evidenceType = classifyExerciseEvidenceType(exercise.type);
  const primarySkillId = LESSON_PRIMARY_SKILL[exercise.lessonId];
  if (!primarySkillId) return [];

  const result: ExerciseSkillAssociation[] = [
    {
      skillId: primarySkillId,
      role: 'primary',
      evidenceType,
    },
  ];

  // For Lesson 1.1 follow-up-choice & open-ended/rapid-fire, question formulation is a genuine secondary practice opportunity
  const explicitSecondary = SECONDARY_EXERCISE_SKILLS[exercise.id] ?? [];
  const inferredSecondary =
    exercise.lessonId === 'follow-up-questions' &&
    (exercise.type === 'follow-up-choice' || exercise.type === 'open-ended' || exercise.type === 'rapid-fire')
      ? ['question-formulation']
      : [];

  const seen = new Set<string>([primarySkillId]);
  for (const secId of [...explicitSecondary, ...inferredSecondary]) {
    if (!seen.has(secId)) {
      seen.add(secId);
      result.push({
        skillId: secId,
        role: 'secondary',
        evidenceType,
      });
    }
  }

  return result;
}

export function resolveMasteryScenarioSkillIds(
  scenario: Pick<MasteryScenario | MasteryScenarioMetadata, 'id' | 'skillIds'>,
): string[] {
  if (scenario.skillIds && scenario.skillIds.length > 0) {
    return scenario.skillIds;
  }
  return MASTERY_SCENARIO_SKILL_IDS[scenario.id] ?? [];
}
