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
  await db.transaction(
    'rw',
    [db.exerciseAttempts, db.reviewState, db.dailyActivity],
    async () => {
      // Deduplicate by attempt id or (sessionId + exerciseId) to avoid duplicate records on refresh
      const duplicate = await db.exerciseAttempts
        .where('sessionId')
        .equals(attempt.sessionId)
        .filter((a) => a.exerciseId === attempt.exerciseId && a.createdAt === attempt.createdAt)
        .first();
      if (duplicate) return;

      await db.exerciseAttempts.put(attempt);

      const existingReview = await db.reviewState.get(attempt.exerciseId);
      const nextReview = computeNextReviewState(existingReview, {
        isObjective: attempt.isObjective,
        isCorrect: attempt.isCorrect,
        markedDifficult: attempt.markedDifficult,
        now: attempt.createdAt,
      });
      await db.reviewState.put(nextReview);

      const dateKey = getLocalDateKey(new Date(attempt.createdAt));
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
