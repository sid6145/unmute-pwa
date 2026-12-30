import type {
  CurriculumIndexData,
  ExerciseIndexEntry,
  ExerciseType,
  LessonDefinition,
  LessonMetadata,
} from '../types/content';
import type {
  ExerciseAttemptRecord,
  ExerciseReviewStateRecord,
} from '../types/persistence';
import type { CurriculumProgressionSummary } from './progression';
import type { SkillAnalyticsCurriculum, SkillPracticeSummary } from './skillAnalytics';
import { resolveExerciseSkillAssociations } from '../content/skillMappings';
import { isExerciseDueForReview } from './reviewSchedule';

export type RecommendationReason =
  | 'due-review'
  | 'recurring-difficulty'
  | 'limited-coverage'
  | 'unfamiliar-application'
  | 'recent-learning'
  | 'appropriate-challenge'
  | 'maintenance';

export const RECOMMENDATION_REASON_LABELS: Record<RecommendationReason, string> = {
  'due-review': 'Ready for review',
  'recurring-difficulty': 'Needs another look',
  'limited-coverage': 'Limited practice',
  'unfamiliar-application': 'New situation',
  'recent-learning': 'Recent lesson',
  'appropriate-challenge': 'Step up',
  maintenance: 'Keep fresh',
};

export interface PracticeRecommendation {
  exerciseId: string;
  lessonId: string;
  moduleId: string;
  lessonLabel: string;
  skillIds: string[];
  primarySkillName: string;
  exerciseType: ExerciseType;
  difficulty: 'standard' | 'challenging';
  contextTag: string;
  primaryReason: RecommendationReason;
  additionalReasons: RecommendationReason[];
  explanation: string;
  priority: number;
}

export interface AdaptiveRecommendationPolicy {
  recentWindowCount: number;
  maxOverdueBonusDays: number;
  recentLearningWindowDays: number;
}

export const DEFAULT_ADAPTIVE_POLICY: AdaptiveRecommendationPolicy = {
  recentWindowCount: 5,
  maxOverdueBonusDays: 12,
  recentLearningWindowDays: 7,
};

export interface AdaptiveRecommendationInput {
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData;
  curriculumProgression: CurriculumProgressionSummary;
  skillSummaries: SkillPracticeSummary[];
  attempts: ExerciseAttemptRecord[];
  reviewStates: Record<string, ExerciseReviewStateRecord>;
  incorrectIds: Set<string>;
  savedIds?: Set<string>;
  count?: number;
  moduleId?: string;
  lessonId?: string;
  excludeIds?: Set<string>;
  policy?: Partial<AdaptiveRecommendationPolicy>;
  now?: number;
}

export interface AdaptiveRecommendationResult {
  recommendations: PracticeRecommendation[];
  eligibleCount: number;
  dueInEligibleCount: number;
  isNewLearnerProfile: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function getEligibleExercises(params: {
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData;
  curriculumProgression: CurriculumProgressionSummary;
  attempts: ExerciseAttemptRecord[];
  reviewStates?: Record<string, ExerciseReviewStateRecord>;
  moduleId?: string;
  lessonId?: string;
  excludeIds?: Set<string>;
}): Array<{
  exercise: ExerciseIndexEntry;
  lesson: LessonDefinition | LessonMetadata;
  moduleId: string;
}> {
  const {
    curriculum,
    curriculumProgression,
    attempts,
    reviewStates = {},
    moduleId,
    lessonId,
    excludeIds,
  } = params;
  const hasReviewHistory = Object.keys(reviewStates).length > 0;
  const isNewLearner =
    attempts.length === 0 &&
    !hasReviewHistory &&
    curriculumProgression.completedLessonsCount === 0;
  const focusLessonId = curriculumProgression.focusLesson?.id ?? curriculum.lessons[0]?.id;

  const startedLessonIds = new Set<string>();
  for (const ls of curriculumProgression.lessons) {
    if (ls.state !== 'not_started' || ls.attemptsCount > 0) {
      startedLessonIds.add(ls.lesson.id);
    }
  }
  if (focusLessonId) startedLessonIds.add(focusLessonId);

  const eligible: Array<{
    exercise: ExerciseIndexEntry;
    lesson: LessonDefinition | LessonMetadata;
    moduleId: string;
  }> = [];

  for (const lesson of curriculum.lessons) {
    const modId = lesson.moduleId ?? 'module-01';
    if (moduleId && modId !== moduleId) continue;
    if (lessonId && lesson.id !== lessonId) continue;

    const lessonHasReview = lesson.exercises.some((e) => Boolean(reviewStates[e.id]));

    // For brand-new learners without an explicit scope, keep recommendations in the introductory focus lesson
    if (
      !moduleId &&
      !lessonId &&
      isNewLearner &&
      !startedLessonIds.has(lesson.id) &&
      !lessonHasReview
    ) {
      continue;
    }

    for (const rawEx of lesson.exercises) {
      if (!rawEx.id?.trim() || rawEx.lessonId !== lesson.id) continue;
      if (excludeIds?.has(rawEx.id)) continue;
      eligible.push({
        exercise: rawEx as ExerciseIndexEntry,
        lesson,
        moduleId: modId,
      });
    }
  }

  return eligible;
}

export function recommendPractice(input: AdaptiveRecommendationInput): AdaptiveRecommendationResult {
  const now = input.now ?? Date.now();
  const targetCount = Math.max(1, Math.min(20, input.count ?? 5));
  const policy: AdaptiveRecommendationPolicy = {
    ...DEFAULT_ADAPTIVE_POLICY,
    ...input.policy,
  };

  const isNewLearnerProfile =
    input.attempts.length === 0 &&
    Object.keys(input.reviewStates).length === 0 &&
    input.curriculumProgression.completedLessonsCount === 0;

  const eligible = getEligibleExercises({
    curriculum: input.curriculum,
    curriculumProgression: input.curriculumProgression,
    attempts: input.attempts,
    reviewStates: input.reviewStates,
    moduleId: input.moduleId,
    lessonId: input.lessonId,
    excludeIds: input.excludeIds,
  });

  if (eligible.length === 0) {
    return {
      recommendations: [],
      eligibleCount: 0,
      dueInEligibleCount: 0,
      isNewLearnerProfile,
    };
  }

  const skillById = new Map(input.skillSummaries.map((s) => [s.skillId, s]));
  const lessonProgById = new Map(
    input.curriculumProgression.lessons.map((l) => [l.lesson.id, l]),
  );

  // Recent distinct exercise IDs window (newest first)
  const recentDistinctIds = new Set<string>();
  const sortedRecent = [...input.attempts].sort((a, b) => b.createdAt - a.createdAt);
  for (const att of sortedRecent) {
    if (recentDistinctIds.size >= policy.recentWindowCount) break;
    recentDistinctIds.add(att.exerciseId);
  }

  let dueInEligibleCount = 0;

  const scored = eligible.map(({ exercise, lesson, moduleId }) => {
    const assocs = resolveExerciseSkillAssociations(exercise);
    const primaryAssoc = assocs.find((a) => a.role === 'primary') ?? assocs[0];
    const primarySkillId = primaryAssoc?.skillId ?? '';
    const skillSummary = skillById.get(primarySkillId);
    const rev = input.reviewStates[exercise.id];
    const lessonSummary = lessonProgById.get(lesson.id);

    const isDue = isExerciseDueForReview(rev, now);
    if (isDue) dueInEligibleCount += 1;
    const isUnseen = !rev || rev.seenCount === 0;
    const isIncorrect = input.incorrectIds.has(exercise.id);
    const isDifficult = (rev?.difficultCount ?? 0) > 0;
    const isRecentRepeat = recentDistinctIds.has(exercise.id);

    const reasons: RecommendationReason[] = [];
    let score = 0;
    let explanation = 'Build steady skill coverage.';

    // 1. Due or overdue review
    if (isDue && rev) {
      reasons.push('due-review');
      const overdueDays = Math.max(
        0,
        Math.min(policy.maxOverdueBonusDays, Math.floor((now - rev.nextReviewAt) / DAY_MS)),
      );
      score = 1000 + overdueDays * 10 + (isIncorrect || isDifficult ? 60 : 0);
      explanation =
        overdueDays >= 1
          ? 'Overdue for review — revisit to keep it fresh.'
          : 'Ready for review.';
    }

    // 2. Recurring difficulty (never from a single isolated error on another exercise)
    const hasSkillDifficulty =
      (skillSummary?.structuredIncorrectCount ?? 0) >= 2 ||
      (skillSummary?.markedDifficultCount ?? 0) > 0;
    if (isIncorrect || isDifficult || (hasSkillDifficulty && isUnseen)) {
      reasons.push('recurring-difficulty');
      const diffScore = isIncorrect || isDifficult ? 840 : 810;
      if (diffScore > score) {
        score = diffScore;
        explanation = isIncorrect
          ? 'Revisit an exercise you previously missed.'
          : 'Revisit a skill where recent structured checks were challenging.';
      }
    }

    // 3. Limited practice coverage
    const hasLimitedCoverage =
      skillSummary !== undefined &&
      (skillSummary.evidenceStatus === 'limited-evidence' ||
        (skillSummary.evidenceStatus === 'not-practised' &&
          (lessonSummary?.state !== 'not_started' || isNewLearnerProfile)));
    if (hasLimitedCoverage) {
      reasons.push('limited-coverage');
      // Invite structured checks when self-assessed-only evidence exists
      const needsStructured =
        (skillSummary?.distinctStructuredExercises ?? 0) < 2 &&
        primaryAssoc?.evidenceType === 'structured-assessment';
      const covScore = 700 + (needsStructured ? 35 : 0);
      if (covScore > score) {
        score = covScore;
        explanation = needsStructured
          ? 'Try a structured check to build clearer evidence for this skill.'
          : 'You have limited practice with this skill so far.';
      }
    }

    // 4. Unfamiliar application (unseen exercise for an encountered skill)
    if (isUnseen && (skillSummary?.totalRelevantAttempts ?? 0) > 0) {
      reasons.push('unfamiliar-application');
      if (580 > score) {
        score = 580;
        explanation = 'Practise this skill in a new situation.';
      }
    }

    // 5. Recent learning reinforcement
    const isRecentlyActiveLesson =
      lessonSummary !== undefined &&
      lessonSummary.state !== 'not_started' &&
      (lessonSummary.updatedAt === 0 ||
        now - lessonSummary.updatedAt <= policy.recentLearningWindowDays * DAY_MS);
    if (isRecentlyActiveLesson || isNewLearnerProfile) {
      reasons.push('recent-learning');
      const recScore = isNewLearnerProfile ? 520 : 460;
      if (recScore > score) {
        score = recScore;
        explanation = isNewLearnerProfile
          ? 'Start with a foundational exercise from Lesson 1.1.'
          : 'Reinforce a lesson you recently worked on.';
      }
    }

    // 6. Adaptive difficulty progression
    const isConsistentSkill = skillSummary?.evidenceStatus === 'consistent-in-practice';
    if (isConsistentSkill && exercise.difficulty === 'challenging' && isUnseen) {
      reasons.push('appropriate-challenge');
      if (360 > score) {
        score = 360;
        explanation = 'Step up to a more nuanced scenario for a skill you handle consistently.';
      }
    } else if (!isConsistentSkill && exercise.difficulty === 'standard') {
      // Gentle suitability boost for foundational/standard exercises when evidence is limited or inconsistent
      score += 40;
    } else if (isNewLearnerProfile && exercise.difficulty === 'challenging') {
      score -= 120;
    }

    // 7. Maintenance fallback
    if (reasons.length === 0) {
      reasons.push('maintenance');
      score = 200 + Math.min(80, skillSummary?.daysSinceLastPractised ?? 0);
      explanation = 'Keep a steady skill fresh with a quick check-in.';
    }

    // Recent-practice repetition penalty (unless genuinely due for review or pool is tiny)
    if (isRecentRepeat && !isDue && eligible.length > targetCount) {
      score -= 500;
    }

    const lessonNum = lesson.lessonNumber ? `${lesson.lessonNumber} ` : '';
    return {
      exerciseId: exercise.id,
      lessonId: lesson.id,
      moduleId,
      lessonLabel: `${lessonNum}${lesson.title}`.trim(),
      skillIds: assocs.map((a) => a.skillId),
      primarySkillName: skillSummary?.skill.name ?? 'Communication skill',
      exerciseType: exercise.type,
      difficulty: exercise.difficulty,
      contextTag: exercise.contextTag,
      primaryReason: reasons[0],
      additionalReasons: reasons.slice(1),
      explanation,
      basePriority: score,
      lastPractisedAt: rev?.lastPractisedAt ?? 0,
    };
  });

  // Greedy diversity selection across skills, exercise types, and context tags
  const remaining = [...scored];
  const selected: PracticeRecommendation[] = [];
  const pickedSkills = new Set<string>();
  const pickedTypes = new Set<ExerciseType>();
  const pickedContexts = new Set<string>();

  while (selected.length < targetCount && remaining.length > 0) {
    let bestIdx = 0;
    let bestEffective = -Infinity;

    for (let i = 0; i < remaining.length; i += 1) {
      const c = remaining[i];
      let effective = c.basePriority;
      const primarySkill = c.skillIds[0];
      if (primarySkill && pickedSkills.has(primarySkill)) effective -= 80;
      if (pickedTypes.has(c.exerciseType)) effective -= 40;
      if (pickedContexts.has(c.contextTag)) effective -= 30;

      if (
        effective > bestEffective ||
        (effective === bestEffective &&
          (c.lastPractisedAt < remaining[bestIdx].lastPractisedAt ||
            (c.lastPractisedAt === remaining[bestIdx].lastPractisedAt &&
              c.exerciseId.localeCompare(remaining[bestIdx].exerciseId) < 0)))
      ) {
        bestEffective = effective;
        bestIdx = i;
      }
    }

    const chosen = remaining.splice(bestIdx, 1)[0];
    if (chosen.skillIds[0]) pickedSkills.add(chosen.skillIds[0]);
    pickedTypes.add(chosen.exerciseType);
    pickedContexts.add(chosen.contextTag);

    selected.push({
      exerciseId: chosen.exerciseId,
      lessonId: chosen.lessonId,
      moduleId: chosen.moduleId,
      lessonLabel: chosen.lessonLabel,
      skillIds: chosen.skillIds,
      primarySkillName: chosen.primarySkillName,
      exerciseType: chosen.exerciseType,
      difficulty: chosen.difficulty,
      contextTag: chosen.contextTag,
      primaryReason: chosen.primaryReason,
      additionalReasons: chosen.additionalReasons,
      explanation: chosen.explanation,
      priority: bestEffective,
    });
  }

  return {
    recommendations: selected,
    eligibleCount: eligible.length,
    dueInEligibleCount,
    isNewLearnerProfile,
  };
}
