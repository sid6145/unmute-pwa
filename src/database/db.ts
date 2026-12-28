import Dexie, { type Table } from 'dexie';
import type {
  ActiveSessionRecord,
  ChallengeProgressRecord,
  DailyActivityRecord,
  ExerciseAttemptRecord,
  ExerciseReviewStateRecord,
  LessonProgressRecord,
  PracticeSessionRecord,
  ReflectionRecord,
  SavedExerciseRecord,
  UserPreferences,
} from '../types/persistence';

export const DB_NAME = 'unmute-db';
export const DB_SCHEMA_VERSION = 1;
export const APP_VERSION = '1.0.0';

export class UnmuteDatabase extends Dexie {
  preferences!: Table<UserPreferences, string>;
  lessonProgress!: Table<LessonProgressRecord, string>;
  activeSession!: Table<ActiveSessionRecord, string>;
  practiceSessions!: Table<PracticeSessionRecord, string>;
  exerciseAttempts!: Table<ExerciseAttemptRecord, string>;
  reviewState!: Table<ExerciseReviewStateRecord, string>;
  savedExercises!: Table<SavedExerciseRecord, string>;
  challengeProgress!: Table<ChallengeProgressRecord, string>;
  reflections!: Table<ReflectionRecord, string>;
  dailyActivity!: Table<DailyActivityRecord, string>;

  constructor(name = DB_NAME) {
    super(name);
    this.version(DB_SCHEMA_VERSION).stores({
      preferences: 'id',
      lessonProgress: 'lessonId, state, updatedAt',
      activeSession: 'id, mode, lessonId',
      practiceSessions: 'id, lessonId, completedAt',
      exerciseAttempts: 'id, sessionId, exerciseId, exerciseType, createdAt',
      reviewState: 'exerciseId, nextReviewAt, lastPractisedAt',
      savedExercises: 'exerciseId, savedAt',
      challengeProgress: 'challengeId, lessonId, status, updatedAt',
      reflections: 'id, challengeId, lessonId, createdAt',
      dailyActivity: 'date',
    });
  }
}

export const db = new UnmuteDatabase();

export const DEFAULT_PREFERENCES: UserPreferences = {
  id: 'default',
  preferredName: '',
  theme: 'system',
  reducedMotion: false,
  defaultRepetitions: 5,
  defaultTimerSeconds: 0,
  lowEnergyMode: false,
  updatedAt: Date.now(),
};

export async function ensureDefaultPreferences(): Promise<UserPreferences> {
  const existing = await db.preferences.get('default');
  if (existing) {
    return existing;
  }
  const initial: UserPreferences = {
    ...DEFAULT_PREFERENCES,
    updatedAt: Date.now(),
  };
  await db.preferences.put(initial);
  return initial;
}

export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) {
    return false;
  }
  try {
    const already = await navigator.storage.persisted();
    if (already) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export interface StorageEstimateInfo {
  supported: boolean;
  persisted: boolean;
  usageBytes: number;
  quotaBytes: number;
}

export async function getStorageInfo(): Promise<StorageEstimateInfo> {
  if (typeof navigator === 'undefined' || !navigator.storage) {
    return { supported: false, persisted: false, usageBytes: 0, quotaBytes: 0 };
  }
  try {
    const [persisted, estimate] = await Promise.all([
      navigator.storage.persisted ? navigator.storage.persisted() : Promise.resolve(false),
      navigator.storage.estimate ? navigator.storage.estimate() : Promise.resolve({ usage: 0, quota: 0 }),
    ]);
    return {
      supported: true,
      persisted,
      usageBytes: estimate.usage ?? 0,
      quotaBytes: estimate.quota ?? 0,
    };
  } catch {
    return { supported: false, persisted: false, usageBytes: 0, quotaBytes: 0 };
  }
}
