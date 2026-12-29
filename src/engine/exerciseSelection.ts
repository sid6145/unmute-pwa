import type { Exercise, ExerciseType } from '../types/content';
import type { ExerciseReviewStateRecord } from '../types/persistence';

export interface SelectionInput {
  exercises: Array<Pick<Exercise, 'id' | 'type'>>;
  count: number;
  filter: ExerciseType | 'mixed' | 'mistakes' | 'saved';
  reviewStates: Record<string, ExerciseReviewStateRecord>;
  incorrectIds: Set<string>;
  savedIds: Set<string>;
  excludeIds?: Set<string>;
  now?: number;
}

export interface SelectionResult {
  selectedIds: string[];
  includesRevisited: boolean;
  bankSize: number;
}

/**
 * Deterministic priority-based exercise selector:
 * 1. Previously incorrect objective exercises
 * 2. Exercises marked difficult
 * 3. Exercises due for review
 * 4. Unseen scenarios
 * 5. Least recently practised scenarios
 * Avoids immediate repetitions and cycles through the available bank before repeating.
 */
export function selectExercises(input: SelectionInput): SelectionResult {
  const now = input.now ?? Date.now();
  const exclude = input.excludeIds ?? new Set<string>();

  let pool = input.exercises.filter((ex) => {
    if (input.filter === 'mixed') return true;
    if (input.filter === 'mistakes') return input.incorrectIds.has(ex.id);
    if (input.filter === 'saved') return input.savedIds.has(ex.id);
    return ex.type === input.filter;
  });

  if (pool.length === 0) {
    return { selectedIds: [], includesRevisited: false, bankSize: 0 };
  }

  // Prefer items not in excludeIds first
  const primaryPool = pool.filter((ex) => !exclude.has(ex.id));
  if (primaryPool.length > 0) {
    pool = primaryPool;
  }

  const scored = pool.map((ex) => {
    const rev = input.reviewStates[ex.id];
    const isIncorrect = input.incorrectIds.has(ex.id);
    const isDifficult = (rev?.difficultCount ?? 0) > 0;
    const isDue = rev ? rev.nextReviewAt <= now : false;
    const isUnseen = !rev || rev.seenCount === 0;

    let priorityTier = 4;
    if (isIncorrect) priorityTier = 0;
    else if (isDifficult) priorityTier = 1;
    else if (isDue) priorityTier = 2;
    else if (isUnseen) priorityTier = 3;

    return {
      id: ex.id,
      priorityTier,
      lastPractisedAt: rev?.lastPractisedAt ?? 0,
      seenCount: rev?.seenCount ?? 0,
    };
  });

  scored.sort((a, b) => {
    if (a.priorityTier !== b.priorityTier) return a.priorityTier - b.priorityTier;
    if (a.lastPractisedAt !== b.lastPractisedAt) return a.lastPractisedAt - b.lastPractisedAt;
    if (a.seenCount !== b.seenCount) return a.seenCount - b.seenCount;
    return a.id.localeCompare(b.id);
  });

  const selectedIds: string[] = [];
  const targetCount = Math.min(input.count, scored.length);
  for (let i = 0; i < targetCount; i += 1) {
    selectedIds.push(scored[i].id);
  }

  const includesRevisited = selectedIds.some((id) => {
    const rev = input.reviewStates[id];
    return Boolean(rev && rev.seenCount > 0);
  });

  return {
    selectedIds,
    includesRevisited,
    bankSize: pool.length,
  };
}
