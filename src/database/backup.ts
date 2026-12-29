import { APP_VERSION, DB_SCHEMA_VERSION, db, ensureDefaultPreferences } from './db';
import { recoverMissingReviewStates } from './repositories/trainingRepo';
import type { UnmuteBackupPayload } from '../types/persistence';

export interface BackupPreview {
  valid: boolean;
  error?: string;
  schemaVersion?: number;
  appVersion?: string;
  exportedAt?: string;
  counts?: {
    lessons: number;
    practiceSessions: number;
    exerciseAttempts: number;
    challenges: number;
    reflections: number;
    savedExercises: number;
    daysActive: number;
  };
  payload?: UnmuteBackupPayload;
}

export async function exportAllData(): Promise<UnmuteBackupPayload> {
  const [
    preferences,
    lessonProgress,
    practiceSessions,
    exerciseAttempts,
    reviewState,
    savedExercises,
    challengeProgress,
    reflections,
    dailyActivity,
  ] = await Promise.all([
    db.preferences.toArray(),
    db.lessonProgress.toArray(),
    db.practiceSessions.toArray(),
    db.exerciseAttempts.toArray(),
    db.reviewState.toArray(),
    db.savedExercises.toArray(),
    db.challengeProgress.toArray(),
    db.reflections.toArray(),
    db.dailyActivity.toArray(),
  ]);

  return {
    schemaVersion: DB_SCHEMA_VERSION,
    appVersion: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      preferences,
      lessonProgress,
      practiceSessions,
      exerciseAttempts,
      reviewState,
      savedExercises,
      challengeProgress,
      reflections,
      dailyActivity,
    },
  };
}

export function validateAndPreviewBackup(rawJson: string): BackupPreview {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { valid: false, error: 'The selected file is not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, error: 'Backup file structure is invalid.' };
  }

  const candidate = parsed as Partial<UnmuteBackupPayload>;
  if (typeof candidate.schemaVersion !== 'number' || candidate.schemaVersion > DB_SCHEMA_VERSION) {
    return {
      valid: false,
      error: 'Unsupported or newer backup schema version.',
    };
  }

  if (!candidate.data || typeof candidate.data !== 'object') {
    return { valid: false, error: 'Backup file is missing the data section.' };
  }

  const requiredArrays: Array<keyof UnmuteBackupPayload['data']> = [
    'preferences',
    'lessonProgress',
    'practiceSessions',
    'exerciseAttempts',
    'reviewState',
    'savedExercises',
    'challengeProgress',
    'reflections',
    'dailyActivity',
  ];

  for (const key of requiredArrays) {
    if (!Array.isArray(candidate.data[key])) {
      return {
        valid: false,
        error: `Backup file is missing or has invalid "${key}" records.`,
      };
    }
  }

  const payload = candidate as UnmuteBackupPayload;

  return {
    valid: true,
    schemaVersion: payload.schemaVersion,
    appVersion: payload.appVersion ?? 'unknown',
    exportedAt: payload.exportedAt ?? 'unknown',
    counts: {
      lessons: payload.data.lessonProgress.length,
      practiceSessions: payload.data.practiceSessions.length,
      exerciseAttempts: payload.data.exerciseAttempts.length,
      challenges: payload.data.challengeProgress.length,
      reflections: payload.data.reflections.length,
      savedExercises: payload.data.savedExercises.length,
      daysActive: payload.data.dailyActivity.length,
    },
    payload,
  };
}

export async function importBackupPayload(payload: UnmuteBackupPayload): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.preferences,
      db.lessonProgress,
      db.activeSession,
      db.practiceSessions,
      db.exerciseAttempts,
      db.reviewState,
      db.savedExercises,
      db.challengeProgress,
      db.reflections,
      db.dailyActivity,
    ],
    async () => {
      await Promise.all([
        db.preferences.clear(),
        db.lessonProgress.clear(),
        db.activeSession.clear(),
        db.practiceSessions.clear(),
        db.exerciseAttempts.clear(),
        db.reviewState.clear(),
        db.savedExercises.clear(),
        db.challengeProgress.clear(),
        db.reflections.clear(),
        db.dailyActivity.clear(),
      ]);

      if (payload.data.preferences.length) await db.preferences.bulkPut(payload.data.preferences);
      if (payload.data.lessonProgress.length) await db.lessonProgress.bulkPut(payload.data.lessonProgress);
      if (payload.data.practiceSessions.length) await db.practiceSessions.bulkPut(payload.data.practiceSessions);
      if (payload.data.exerciseAttempts.length) await db.exerciseAttempts.bulkPut(payload.data.exerciseAttempts);
      if (payload.data.reviewState.length) await db.reviewState.bulkPut(payload.data.reviewState);
      if (payload.data.savedExercises.length) await db.savedExercises.bulkPut(payload.data.savedExercises);
      if (payload.data.challengeProgress.length) await db.challengeProgress.bulkPut(payload.data.challengeProgress);
      if (payload.data.reflections.length) await db.reflections.bulkPut(payload.data.reflections);
      if (payload.data.dailyActivity.length) await db.dailyActivity.bulkPut(payload.data.dailyActivity);
    },
  );
  await ensureDefaultPreferences();
  await recoverMissingReviewStates();
}

export async function resetLearningProgressOnly(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.lessonProgress,
      db.activeSession,
      db.practiceSessions,
      db.exerciseAttempts,
      db.reviewState,
      db.savedExercises,
      db.challengeProgress,
      db.reflections,
      db.dailyActivity,
    ],
    async () => {
      await Promise.all([
        db.lessonProgress.clear(),
        db.activeSession.clear(),
        db.practiceSessions.clear(),
        db.exerciseAttempts.clear(),
        db.reviewState.clear(),
        db.savedExercises.clear(),
        db.challengeProgress.clear(),
        db.reflections.clear(),
        db.dailyActivity.clear(),
      ]);
    },
  );
}

export async function resetAllLocalData(): Promise<void> {
  await resetLearningProgressOnly();
  await db.preferences.clear();
  await ensureDefaultPreferences();
}
