import type { ExerciseReviewStateRecord } from '../types/persistence';

/**
 * Configurable default local review intervals in days.
 * These are practical application defaults, not claims of clinical memory curves.
 */
export const DEFAULT_REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

export function computeNextReviewState(
  existing: ExerciseReviewStateRecord | undefined,
  outcome: {
    exerciseId?: string;
    isObjective: boolean;
    isCorrect: boolean | null;
    markedDifficult: boolean;
    assisted?: boolean;
    now?: number;
  },
): ExerciseReviewStateRecord {
  const resolvedExerciseId = (outcome.exerciseId ?? existing?.exerciseId ?? '').trim();
  if (!resolvedExerciseId) {
    throw new Error('Cannot compute review state without a non-empty exerciseId.');
  }

  const now = outcome.now ?? Date.now();
  const prevIndex = existing?.intervalIndex ?? 0;
  const isEarlySameDayRepeat =
    existing !== undefined &&
    now < existing.nextReviewAt &&
    now - existing.lastPractisedAt < DAY_MS;

  let nextIndex = prevIndex;
  let incorrectCount = existing?.incorrectCount ?? 0;
  let difficultCount = existing?.difficultCount ?? 0;

  if (outcome.isObjective && outcome.isCorrect === false) {
    // Incorrect objective answers reset to the shortest interval so they return sooner.
    nextIndex = 0;
    incorrectCount += 1;
  } else if (outcome.markedDifficult) {
    // Difficult items step back or stay at index 0.
    nextIndex = Math.max(0, prevIndex - 1);
    difficultCount += 1;
  } else if (outcome.assisted === true) {
    // Assisted recall does not advance the spacing interval.
    nextIndex = existing ? prevIndex : 0;
  } else if (outcome.isObjective && outcome.isCorrect === null) {
    // Partially-effective structured responses hold the current interval without penalizing.
    nextIndex = existing ? prevIndex : 0;
  } else if (isEarlySameDayRepeat) {
    // Repeating an item before it is due on the same day does not double-advance the interval.
    nextIndex = prevIndex;
  } else if (!outcome.isObjective) {
    // Self-assessed items advance conservatively (capped at index 2 = 7 days) without implying objective mastery.
    nextIndex = Math.min(2, prevIndex + 1);
  } else {
    nextIndex = Math.min(DEFAULT_REVIEW_INTERVAL_DAYS.length - 1, prevIndex + 1);
  }

  const days = DEFAULT_REVIEW_INTERVAL_DAYS[nextIndex];
  return {
    exerciseId: resolvedExerciseId,
    intervalIndex: nextIndex,
    nextReviewAt: now + days * DAY_MS,
    lastPractisedAt: now,
    incorrectCount,
    difficultCount,
    seenCount: (existing?.seenCount ?? 0) + 1,
  };
}

export function isExerciseDueForReview(
  state: ExerciseReviewStateRecord | undefined,
  now = Date.now(),
): boolean {
  if (!state) return false;
  return state.nextReviewAt <= now;
}

export interface ReviewBacklogSummary {
  totalDueCount: number;
  overdueCount: number;
  selectedForSessionCount: number;
  remainingDueCount: number;
}

export function getReviewBacklogSummary(
  reviewStates: ExerciseReviewStateRecord[],
  sessionLimit: number,
  now = Date.now(),
): ReviewBacklogSummary {
  const due = reviewStates.filter((r) => isExerciseDueForReview(r, now));
  const overdueCount = due.filter((r) => now - r.nextReviewAt >= DAY_MS).length;
  const selectedForSessionCount = Math.min(Math.max(0, sessionLimit), due.length);
  return {
    totalDueCount: due.length,
    overdueCount,
    selectedForSessionCount,
    remainingDueCount: Math.max(0, due.length - selectedForSessionCount),
  };
}
