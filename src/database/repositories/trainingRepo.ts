import { db, ensureDefaultPreferences, getLocalDateKey } from '../db';
import type {
  ActiveSessionRecord,
  ChallengeProgressRecord,
  ChallengeStatus,
  ExerciseAttemptRecord,
  LessonProgressRecord,
  LessonState,
  PracticeSessionRecord,
  ReflectionRecord,
  UserPreferences,
} from '../../types/persistence';
import { computeNextReviewState } from '../../engine/reviewSchedule';

export async function updatePreferences(
  patch: Partial<Omit<UserPreferences, 'id' | 'updatedAt'>>,
): Promise<UserPreferences> {
  const current = await ensureDefaultPreferences();
  const next: UserPreferences = {
    ...current,
    ...patch,
    id: 'default',
    updatedAt: Date.now(),
  };
  await db.preferences.put(next);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('unmute-theme', next.theme);
    }
  } catch {
    // Ignore storage errors
  }
  return next;
}

export async function getOrCreateLessonProgress(
  lessonId: string,
  contentVersion: string,
): Promise<LessonProgressRecord> {
  const existing = await db.lessonProgress.get(lessonId);
  if (existing) return existing;
  const fresh: LessonProgressRecord = {
    lessonId,
    contentVersion,
    state: 'not_started',
    completedStageIds: [],
    currentStageIndex: 0,
    guidedCompletedExerciseIds: [],
    updatedAt: Date.now(),
  };
  await db.lessonProgress.put(fresh);
  return fresh;
}

export async function saveLessonTheoryProgress(params: {
  lessonId: string;
  contentVersion: string;
  completedStageIds: string[];
  currentStageIndex: number;
  state: LessonState;
}): Promise<LessonProgressRecord> {
  const existing = await getOrCreateLessonProgress(params.lessonId, params.contentVersion);
  const updated: LessonProgressRecord = {
    ...existing,
    contentVersion: params.contentVersion,
    completedStageIds: Array.from(new Set(params.completedStageIds)),
    currentStageIndex: params.currentStageIndex,
    state: params.state,
    updatedAt: Date.now(),
  };
  await db.lessonProgress.put(updated);
  return updated;
}

export async function saveActiveSession(session: ActiveSessionRecord): Promise<void> {
  await db.activeSession.put({
    ...session,
    id: 'current',
    updatedAt: Date.now(),
  });
}

export async function clearActiveSession(): Promise<void> {
  await db.activeSession.delete('current');
}

export async function recordExerciseAttempt(attempt: ExerciseAttemptRecord): Promise<void> {
  const exerciseId = attempt.exerciseId.trim();
  if (!exerciseId) {
    throw new Error('Cannot record an exercise attempt without a non-empty exerciseId.');
  }

  await db.transaction(
    'rw',
    [db.exerciseAttempts, db.reviewState, db.dailyActivity],
    async () => {
      // Deduplicate by attempt id or (sessionId + exerciseId + createdAt) to avoid duplicate records on refresh
      const duplicate = await db.exerciseAttempts
        .where('sessionId')
        .equals(attempt.sessionId)
        .filter((a) => a.exerciseId === exerciseId && a.createdAt === attempt.createdAt)
        .first();
      if (duplicate) return;

      const normalizedAttempt: ExerciseAttemptRecord = {
        ...attempt,
        exerciseId,
      };
      await db.exerciseAttempts.put(normalizedAttempt);

      const existingReview = await db.reviewState.get(exerciseId);
      const nextReview = computeNextReviewState(existingReview, {
        exerciseId,
        isObjective: normalizedAttempt.isObjective,
        isCorrect: normalizedAttempt.isCorrect,
        markedDifficult: normalizedAttempt.markedDifficult,
        assisted: normalizedAttempt.assisted,
        now: normalizedAttempt.createdAt,
      });
      await db.reviewState.put(nextReview);

      const dateKey = getLocalDateKey(new Date(normalizedAttempt.createdAt));
      const day = (await db.dailyActivity.get(dateKey)) ?? {
        date: dateKey,
        repetitions: 0,
        sessionsCompleted: 0,
        realWorldAttempts: 0,
      };
      day.repetitions += 1;
      await db.dailyActivity.put(day);
    },
  );
}

/**
 * Idempotently reconstructs missing per-exercise reviewState records from historical
 * exerciseAttempts and cleans up any legacy empty-key ('') corrupt row.
 * Existing valid reviewState records are never overwritten.
 */
export async function recoverMissingReviewStates(): Promise<{
  repairedCount: number;
  removedCorruptEmptyKey: boolean;
}> {
  // Fast read-only index-key pre-check avoids deserializing all attempts on normal startup
  const [attemptExerciseKeys, reviewKeys, corruptEmpty] = await db.transaction(
    'r',
    [db.exerciseAttempts, db.reviewState],
    async () =>
      Promise.all([
        db.exerciseAttempts.orderBy('exerciseId').uniqueKeys(),
        db.reviewState.toCollection().primaryKeys(),
        db.reviewState.get(''),
      ]),
  );

  const existingIds = new Set(
    reviewKeys.map((k) => String(k)).filter((id) => id.trim().length > 0),
  );
  const missingIds = attemptExerciseKeys
    .map((k) => String(k).trim())
    .filter((id) => id.length > 0 && !existingIds.has(id));

  if (missingIds.length === 0 && !corruptEmpty) {
    return { repairedCount: 0, removedCorruptEmptyKey: false };
  }

  return db.transaction('rw', [db.exerciseAttempts, db.reviewState], async () => {
    const [relevantAttempts, existingReviews, emptyRow] = await Promise.all([
      missingIds.length > 0
        ? db.exerciseAttempts.where('exerciseId').anyOf(missingIds).toArray()
        : Promise.resolve([] as ExerciseAttemptRecord[]),
      db.reviewState.toArray(),
      db.reviewState.get(''),
    ]);

    const txExistingIds = new Set(
      existingReviews.map((r) => r.exerciseId).filter((id) => id.trim().length > 0),
    );

    const attemptsByExercise = new Map<string, ExerciseAttemptRecord[]>();
    for (const att of relevantAttempts) {
      const id = att.exerciseId?.trim();
      if (!id || txExistingIds.has(id)) continue;
      const list = attemptsByExercise.get(id);
      if (list) {
        list.push(att);
      } else {
        attemptsByExercise.set(id, [att]);
      }
    }

    const toPut = [];
    for (const [exerciseId, list] of attemptsByExercise.entries()) {
      list.sort((a, b) => a.createdAt - b.createdAt);
      let state = undefined;
      for (const att of list) {
        state = computeNextReviewState(state, {
          exerciseId,
          isObjective: att.isObjective,
          isCorrect: att.isCorrect,
          markedDifficult: att.markedDifficult,
          now: att.createdAt,
        });
      }
      if (state) {
        toPut.push(state);
      }
    }

    if (toPut.length > 0) {
      await db.reviewState.bulkPut(toPut);
    }

    let removedCorruptEmptyKey = false;
    if (emptyRow) {
      await db.reviewState.delete('');
      removedCorruptEmptyKey = true;
    }

    return {
      repairedCount: toPut.length,
      removedCorruptEmptyKey,
    };
  });
}

export async function completePracticeSession(session: PracticeSessionRecord): Promise<void> {
  await db.transaction('rw', [db.practiceSessions, db.dailyActivity, db.activeSession], async () => {
    await db.practiceSessions.put(session);
    await db.activeSession.delete('current');

    const dateKey = getLocalDateKey(new Date(session.completedAt));
    const day = (await db.dailyActivity.get(dateKey)) ?? {
      date: dateKey,
      repetitions: 0,
      sessionsCompleted: 0,
      realWorldAttempts: 0,
    };
    day.sessionsCompleted += 1;
    await db.dailyActivity.put(day);
  });
}

export async function toggleSavedExercise(exerciseId: string): Promise<boolean> {
  const existing = await db.savedExercises.get(exerciseId);
  if (existing) {
    await db.savedExercises.delete(exerciseId);
    return false;
  }
  await db.savedExercises.put({ exerciseId, savedAt: Date.now() });
  return true;
}

export async function updateChallengeProgress(params: {
  challengeId: string;
  lessonId: string;
  status: ChallengeStatus;
  incrementAttempt?: boolean;
  privateNote?: string;
}): Promise<ChallengeProgressRecord> {
  return db.transaction('rw', [db.challengeProgress, db.dailyActivity], async () => {
    const existing = await db.challengeProgress.get(params.challengeId);
    const next: ChallengeProgressRecord = {
      challengeId: params.challengeId,
      lessonId: params.lessonId,
      status: params.status,
      attemptsCount: (existing?.attemptsCount ?? 0) + (params.incrementAttempt ? 1 : 0),
      privateNote: params.privateNote !== undefined ? params.privateNote : (existing?.privateNote ?? ''),
      updatedAt: Date.now(),
    };
    await db.challengeProgress.put(next);

    if (params.incrementAttempt) {
      const dateKey = getLocalDateKey();
      const day = (await db.dailyActivity.get(dateKey)) ?? {
        date: dateKey,
        repetitions: 0,
        sessionsCompleted: 0,
        realWorldAttempts: 0,
      };
      day.realWorldAttempts += 1;
      await db.dailyActivity.put(day);
    }
    return next;
  });
}

export async function saveReflection(reflection: ReflectionRecord): Promise<void> {
  await db.reflections.put(reflection);
}

export async function deleteReflection(id: string): Promise<void> {
  await db.reflections.delete(id);
}
