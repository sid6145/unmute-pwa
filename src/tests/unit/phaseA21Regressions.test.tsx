import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { db } from '../../database/db';
import {
  recordExerciseAttempt,
  recoverMissingReviewStates,
  toggleSavedExercise,
} from '../../database/repositories/trainingRepo';
import { computeNextReviewState, isExerciseDueForReview } from '../../engine/reviewSchedule';
import { computeLessonState } from '../../engine/progression';
import {
  LESSONS,
  validateAllLessonContent,
  validateLessonContent,
} from '../../content/registry';
import { MasteryScreen } from '../../features/mastery/MasteryScreen';
import { PracticeSessionScreen } from '../../features/practice/PracticeSessionScreen';

describe('Phase A2.1 Regression Suite (DATA-001, CONTENT-001, DATA-002, FUNC-001)', () => {
  describe('DATA-001: Spaced repetition reviewState & historical recovery', () => {
    it('creates distinct reviewState records per exerciseId on first attempt and updates independently', async () => {
      const baseTime = 1_700_000_000_000;
      const ids = ['cls-01', 'cls-02', 'fc-01', 'open-01', 'rf-01'];

      for (let i = 0; i < ids.length; i += 1) {
        await recordExerciseAttempt({
          id: `att-${i}`,
          sessionId: 'sess-1',
          exerciseId: ids[i],
          exerciseType: 'classification',
          isObjective: true,
          isCorrect: i !== 2,
          markedDifficult: false,
          selfAssessed: false,
          createdAt: baseTime + i * 1000,
        });
      }

      const rows = await db.reviewState.toArray();
      expect(rows).toHaveLength(5);
      expect(rows.every((r) => r.exerciseId.length > 0)).toBe(true);
      expect(await db.reviewState.get('')).toBeUndefined();

      // Repeat cls-01 without touching cls-02
      await recordExerciseAttempt({
        id: 'att-repeat',
        sessionId: 'sess-2',
        exerciseId: 'cls-01',
        exerciseType: 'classification',
        isObjective: true,
        isCorrect: true,
        markedDifficult: false,
        selfAssessed: false,
        createdAt: baseTime + 10_000,
      });

      const cls01 = await db.reviewState.get('cls-01');
      const cls02 = await db.reviewState.get('cls-02');
      expect(cls01?.seenCount).toBe(2);
      expect(cls02?.seenCount).toBe(1);
      expect(isExerciseDueForReview(cls01, baseTime + 10_000)).toBe(false);
    });

    it('rejects empty exerciseId in computeNextReviewState and recordExerciseAttempt', async () => {
      expect(() =>
        computeNextReviewState(undefined, {
          exerciseId: '',
          isObjective: true,
          isCorrect: true,
          markedDifficult: false,
        }),
      ).toThrow();

      await expect(
        recordExerciseAttempt({
          id: 'bad-att',
          sessionId: 'sess-bad',
          exerciseId: '   ',
          exerciseType: 'classification',
          isObjective: true,
          isCorrect: true,
          markedDifficult: false,
          selfAssessed: false,
          createdAt: 1_700_000_000_000,
        }),
      ).rejects.toThrow();

      expect(await db.reviewState.count()).toBe(0);
    });

    it('idempotently recovers missing reviewStates from historical attempts while preserving valid rows', async () => {
      const t0 = 1_700_000_000_000;

      // Pre-existing valid reviewState that must NOT be overwritten
      await db.reviewState.put({
        exerciseId: 'cls-01',
        intervalIndex: 4,
        nextReviewAt: t0 + 30 * 86_400_000,
        lastPractisedAt: t0,
        incorrectCount: 0,
        difficultCount: 0,
        seenCount: 9,
      });

      // Legacy corrupt empty-key record
      await db.reviewState.put({
        exerciseId: '',
        intervalIndex: 1,
        nextReviewAt: t0 + 86_400_000,
        lastPractisedAt: t0,
        incorrectCount: 0,
        difficultCount: 0,
        seenCount: 3,
      });

      // Historical attempts for cls-01 (already valid) and fc-01 (missing reviewState)
      await db.exerciseAttempts.bulkPut([
        {
          id: 'hist-1',
          sessionId: 's-old',
          exerciseId: 'cls-01',
          exerciseType: 'classification',
          isObjective: true,
          isCorrect: true,
          markedDifficult: false,
          selfAssessed: false,
          createdAt: t0 - 5000,
        },
        {
          id: 'hist-2',
          sessionId: 's-old',
          exerciseId: 'fc-01',
          exerciseType: 'follow-up-choice',
          isObjective: true,
          isCorrect: false,
          markedDifficult: false,
          selfAssessed: false,
          createdAt: t0 - 2000,
        },
        {
          id: 'hist-3',
          sessionId: 's-old-2',
          exerciseId: 'fc-01',
          exerciseType: 'follow-up-choice',
          isObjective: true,
          isCorrect: true,
          markedDifficult: false,
          selfAssessed: false,
          createdAt: t0 - 1000,
        },
      ]);

      const firstRun = await recoverMissingReviewStates();
      expect(firstRun.repairedCount).toBe(1);
      expect(firstRun.removedCorruptEmptyKey).toBe(true);

      const preserved = await db.reviewState.get('cls-01');
      expect(preserved?.seenCount).toBe(9);
      expect(preserved?.intervalIndex).toBe(4);

      const recovered = await db.reviewState.get('fc-01');
      expect(recovered?.seenCount).toBe(2);
      expect(recovered?.incorrectCount).toBe(1);
      expect(recovered?.lastPractisedAt).toBe(t0 - 1000);
      expect(await db.reviewState.get('')).toBeUndefined();

      // Second run must be a no-op
      const secondRun = await recoverMissingReviewStates();
      expect(secondRun.repairedCount).toBe(0);
      expect(secondRun.removedCorruptEmptyKey).toBe(false);
    });
  });

  describe('CONTENT-001: Reachable lesson progression thresholds & validator', () => {
    it('validates global IDs and reachable thresholds across all 12 lessons', () => {
      const res = validateAllLessonContent(LESSONS);
      expect(res.errors).toEqual([]);
      expect(res.valid).toBe(true);
    });

    it('rejects impossible thresholds in validateLessonContent', () => {
      const sample = LESSONS[2]; // 1.3 interview-trap
      const broken = {
        ...sample,
        thresholds: {
          theoryStagesRequired: 99,
          guidedObjectiveAttemptsRequired: 50,
          guidedOpenEndedAttemptsRequired: 0,
        },
      };
      const res = validateLessonContent(broken);
      expect(res.valid).toBe(false);
      expect(res.errors.length).toBeGreaterThanOrEqual(2);
    });

    it('requires unique exercises (replaying one exercise cannot satisfy multi-item threshold) and supports non-MCQ lessons', () => {
      const lesson21 = LESSONS.find((l) => l.id === 'reading-between-lines')!;
      const theoryDone = {
        lessonId: lesson21.id,
        contentVersion: lesson21.version,
        state: 'guided_practice' as const,
        completedStageIds: lesson21.stages.map((s) => s.id),
        currentStageIndex: 2,
        guidedCompletedExerciseIds: [],
        updatedAt: 1000,
      };

      // Replaying the same exercise 5 times should NOT complete threshold=3
      const repeatedAttempts = Array.from({ length: 5 }, (_, i) => ({
        id: `rep-${i}`,
        sessionId: `s-${i}`,
        exerciseId: lesson21.exercises[0].id,
        exerciseType: lesson21.exercises[0].type,
        isObjective: false,
        isCorrect: null,
        selfAssessed: true,
        markedDifficult: false,
        createdAt: 1000 + i,
      }));
      expect(
        computeLessonState({
          lesson: lesson21,
          lessonProgress: theoryDone,
          attempts: repeatedAttempts,
          challenges: [],
          reflections: [],
        }),
      ).toBe('guided_practice');

      // Completing 3 distinct exercises in 2.1 reaches ready_to_apply
      const distinctAttempts = lesson21.exercises.slice(0, 3).map((ex, i) => ({
        id: `dist-${i}`,
        sessionId: 's-dist',
        exerciseId: ex.id,
        exerciseType: ex.type,
        isObjective: false,
        isCorrect: null,
        selfAssessed: true,
        markedDifficult: false,
        createdAt: 2000 + i,
      }));
      expect(
        computeLessonState({
          lesson: lesson21,
          lessonProgress: theoryDone,
          attempts: distinctAttempts,
          challenges: [],
          reflections: [],
        }),
      ).toBe('ready_to_apply');
    });
  });

  describe('DATA-002: Mastery completion persists in Dexie & isolates modules', () => {
    it('derives completed badges from durable exerciseAttempts across remounts', async () => {
      await recordExerciseAttempt({
        id: 'm1-comp-1',
        sessionId: 'mastery-mastery-a-house-party',
        exerciseId: 'mastery-a-house-party',
        exerciseType: 'branching-conversation',
        isObjective: false,
        isCorrect: true,
        selfAssessed: true,
        markedDifficult: false,
        createdAt: 1_700_000_000_000,
      });

      const { unmount } = render(
        <MemoryRouter initialEntries={['/mastery?module=module-01']}>
          <Routes>
            <Route path="/mastery" element={<MasteryScreen />} />
          </Routes>
        </MemoryRouter>,
      );

      await waitFor(() => {
        expect(screen.getByText('Completed')).toBeInTheDocument();
      });
      unmount();

      // Module 02 must remain independent (0 completed)
      render(
        <MemoryRouter initialEntries={['/mastery?module=module-02']}>
          <Routes>
            <Route path="/mastery" element={<MasteryScreen />} />
          </Routes>
        </MemoryRouter>,
      );

      await waitFor(() => {
        expect(screen.getByText('Module 02 Mastery Challenge')).toBeInTheDocument();
      });
      expect(screen.queryByText('Completed')).not.toBeInTheDocument();
    });
  });

  describe('FUNC-001: PracticeSessionScreen waits for Dexie hydration', () => {
    it('loads bookmarked exercises on cold direct navigation to ?filter=saved', async () => {
      await toggleSavedExercise('cls-01');

      render(
        <MemoryRouter initialEntries={['/practice/session?filter=saved&reps=1']}>
          <Routes>
            <Route path="/practice/session" element={<PracticeSessionScreen />} />
          </Routes>
        </MemoryRouter>,
      );

      await waitFor(() => {
        expect(screen.getByText('1 of 1')).toBeInTheDocument();
      });
      expect(screen.queryByText('No exercises match this filter yet')).not.toBeInTheDocument();
    });

    it('shows empty state only after hydration when no mistakes exist', async () => {
      render(
        <MemoryRouter initialEntries={['/practice/session?filter=mistakes&reps=1']}>
          <Routes>
            <Route path="/practice/session" element={<PracticeSessionScreen />} />
          </Routes>
        </MemoryRouter>,
      );

      await waitFor(() => {
        expect(screen.getByText('No exercises match this filter yet')).toBeInTheDocument();
      });
    });
  });
});
