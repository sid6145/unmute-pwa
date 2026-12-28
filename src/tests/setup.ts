import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { db } from '../database/db';

afterEach(async () => {
  cleanup();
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
    },
  );
});
