import { getLocalDateKey } from '../database/db';
import type {
  DailyDurationMinutes,
  DailyTrainingActivity,
  DailyTrainingPlan,
  ExerciseAttemptRecord,
  ExerciseReviewStateRecord,
} from '../types/persistence';
import type { CurriculumIndexData } from '../types/content';
import type { CurriculumProgressionSummary } from './progression';
import type { SkillAnalyticsCurriculum, SkillPracticeSummary } from './skillAnalytics';
import { recommendPractice, type PracticeRecommendation } from './adaptiveLearning';

export const DAILY_ACTIVITY_COUNTS: Record<DailyDurationMinutes, number> = {
  5: 3,
  10: 5,
  15: 7,
  20: 9,
};

const TYPE_ESTIMATED_MINUTES: Record<string, number> = {
  'branching-conversation': 3,
  'support-simulator': 3,
  'open-ended': 2,
  'question-transform': 2,
  'depth-explorer': 2,
  'topic-bridge': 2,
  'reflection-rewrite': 2,
};

function estimateMinutesForExercise(type: string): number {
  return TYPE_ESTIMATED_MINUTES[type] ?? 1.5;
}

function roleForRecommendation(
  rec: PracticeRecommendation,
  index: number,
): DailyTrainingActivity['role'] {
  if (index === 0 && rec.primaryReason !== 'due-review' && rec.difficulty === 'standard') {
    return 'warm-up';
  }
  if (rec.primaryReason === 'due-review') return 'review';
  if (rec.primaryReason === 'recurring-difficulty' || rec.primaryReason === 'limited-coverage') {
    return 'focus';
  }
  if (rec.primaryReason === 'appropriate-challenge') return 'mixed-challenge';
  return 'new-application';
}

function labelForRole(role: DailyTrainingActivity['role']): string {
  switch (role) {
    case 'warm-up':
      return 'Warm-up';
    case 'review':
      return 'Scheduled review';
    case 'focus':
      return 'Focused practice';
    case 'mixed-challenge':
      return 'Independent challenge';
    case 'new-application':
      return 'New situation';
  }
}

export interface DailyPlannerInput {
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData;
  curriculumProgression: CurriculumProgressionSummary;
  skillSummaries: SkillPracticeSummary[];
  attempts: ExerciseAttemptRecord[];
  reviewStates: Record<string, ExerciseReviewStateRecord>;
  incorrectIds: Set<string>;
  savedIds?: Set<string>;
  targetMinutes?: DailyDurationMinutes;
  existingPlan?: DailyTrainingPlan;
  now?: number;
}

export function buildDailyTrainingPlan(input: DailyPlannerInput): DailyTrainingPlan {
  const now = input.now ?? Date.now();
  const localDate = getLocalDateKey(new Date(now));
  const targetMinutes: DailyDurationMinutes = input.targetMinutes ?? 10;

  // Preserve an active or completed plan for the same local calendar day
  if (
    input.existingPlan &&
    input.existingPlan.localDate === localDate &&
    (input.existingPlan.status === 'in-progress' ||
      input.existingPlan.status === 'completed' ||
      input.existingPlan.targetMinutes === targetMinutes)
  ) {
    const validIds = new Set(
      input.curriculum.lessons.flatMap((l) => l.exercises.map((e) => e.id)),
    );
    const validActivities = input.existingPlan.activities.filter((a) =>
      validIds.has(a.exerciseId),
    );
    if (validActivities.length > 0) {
      return {
        ...input.existingPlan,
        activities: validActivities,
      };
    }
  }

  const targetCount = DAILY_ACTIVITY_COUNTS[targetMinutes];
  const recResult = recommendPractice({
    curriculum: input.curriculum,
    curriculumProgression: input.curriculumProgression,
    skillSummaries: input.skillSummaries,
    attempts: input.attempts,
    reviewStates: input.reviewStates,
    incorrectIds: input.incorrectIds,
    savedIds: input.savedIds,
    count: Math.min(20, targetCount + 6),
    now,
  });

  const candidates = [...recResult.recommendations];
  const chosen: PracticeRecommendation[] = [];
  const usedIds = new Set<string>();

  // 1. Pick 1 approachable warm-up first when available (unless all candidates are due reviews)
  const warmUpIdx = candidates.findIndex(
    (c) => c.difficulty === 'standard' && c.primaryReason !== 'due-review',
  );
  if (warmUpIdx >= 0 && candidates.length > 1) {
    const [w] = candidates.splice(warmUpIdx, 1);
    chosen.push(w);
    usedIds.add(w.exerciseId);
  }

  // 2. Cap due reviews in a single daily session to at most ~half the session (+1) so backlogs never overwhelm
  const maxReviews = Math.max(1, Math.ceil(targetCount / 2));
  let reviewCount = 0;

  for (const c of candidates) {
    if (chosen.length >= targetCount) break;
    if (usedIds.has(c.exerciseId)) continue;
    if (c.primaryReason === 'due-review') {
      if (reviewCount >= maxReviews) continue;
      reviewCount += 1;
    }
    chosen.push(c);
    usedIds.add(c.exerciseId);
  }

  // Fill remaining slots if review cap left room
  if (chosen.length < targetCount) {
    for (const c of candidates) {
      if (chosen.length >= targetCount) break;
      if (usedIds.has(c.exerciseId)) continue;
      chosen.push(c);
      usedIds.add(c.exerciseId);
    }
  }

  const activities: DailyTrainingActivity[] = chosen.map((rec, idx) => {
    const role = roleForRecommendation(rec, idx);
    return {
      exerciseId: rec.exerciseId,
      role,
      skillIds: rec.skillIds,
      reasonLabel: labelForRole(role),
      estimatedMinutes: estimateMinutesForExercise(rec.exerciseType),
    };
  });

  const estimatedMinutes = Math.max(
    1,
    Math.round(activities.reduce((sum, a) => sum + a.estimatedMinutes, 0)),
  );
  const focusSkillIds = Array.from(
    new Set(activities.flatMap((a) => a.skillIds.slice(0, 1))),
  ).slice(0, 2);

  return {
    id: `daily-${localDate}`,
    localDate,
    targetMinutes,
    estimatedMinutes,
    focusSkillIds,
    activities,
    completedExerciseIds: [],
    status: 'not-started',
    createdAt: now,
    updatedAt: now,
  };
}

export function isReturningAfterBreak(
  attempts: ExerciseAttemptRecord[],
  now = Date.now(),
  breakDays = 3,
): boolean {
  if (attempts.length === 0) return false;
  let latest = 0;
  for (const a of attempts) {
    if (a.createdAt > latest) latest = a.createdAt;
  }
  const DAY_MS = 24 * 60 * 60 * 1000;
  return now - latest >= breakDays * DAY_MS;
}
