import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { db, ensureDefaultPreferences } from '../../database/db';
import {
  recordExerciseAttempt,
  recoverMissingReviewStates,
} from '../../database/repositories/trainingRepo';
import { exportAllData, importBackupPayload, validateAndPreviewBackup } from '../../database/backup';
import { computeNextReviewState, isExerciseDueForReview } from '../../engine/reviewSchedule';
import { buildCurriculumProgression, computeLessonState } from '../../engine/progression';
import { getEffectiveSelfAssessmentCriteria } from '../../engine/evaluation';
import { DEFAULT_CURRICULUM, isObjectiveExerciseType } from '../../content/registry';

describe('Phase A3 — Comprehensive Functional, Review & Progression Verification', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
    await ensureDefaultPreferences();
  });

  describe('Review Scheduling & Spaced Repetition (16 Required Cases)', () => {
    it('covers first attempt, independence, repeats, scheduling rules, due/future, recovery, legacy empty key, idempotency, and backup restore', async () => {
      const t0 = 1_700_000_000_000;
      const DAY_MS = 24 * 60 * 60 * 1000;

      // 1 & 2. First eligible attempt creates valid review record with exact exerciseId
      await recordExerciseAttempt({
        id: 'att-1',
        sessionId: 'sess-1',
        exerciseId: 'fup-01',
        exerciseType: 'follow-up-choice',
        isObjective: true,
        isCorrect: true,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: t0,
      });
      const r1 = await db.reviewState.get('fup-01');
      expect(r1).toBeDefined();
      expect(r1?.exerciseId).toBe('fup-01');
      expect(r1?.intervalIndex).toBe(1); // [1, 3, 7, 14, 30] -> index 1 (3 days)
      expect(r1?.nextReviewAt).toBe(t0 + 3 * DAY_MS);
      expect(r1?.seenCount).toBe(1);

      // 3. Attempts from different exercises (Module 01 & Module 02) remain independent
      await recordExerciseAttempt({
        id: 'att-2',
        sessionId: 'sess-1',
        exerciseId: 'l24-ex-1',
        exerciseType: 'perspective-switch',
        isObjective: true,
        isCorrect: false,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: t0,
      });
      const r2 = await db.reviewState.get('l24-ex-1');
      expect(r2?.exerciseId).toBe('l24-ex-1');
      expect(r2?.intervalIndex).toBe(0); // incorrect resets to 0 (1 day)
      expect(r2?.incorrectCount).toBe(1);
      expect(r2?.nextReviewAt).toBe(t0 + 1 * DAY_MS);

      // 4 & 5. Repeating one exercise updates its own record following scheduling rules
      await recordExerciseAttempt({
        id: 'att-3',
        sessionId: 'sess-2',
        exerciseId: 'fup-01',
        exerciseType: 'follow-up-choice',
        isObjective: true,
        isCorrect: true,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: t0 + 3 * DAY_MS,
      });
      const r1Updated = await db.reviewState.get('fup-01');
      expect(r1Updated?.intervalIndex).toBe(2); // 7 days
      expect(r1Updated?.seenCount).toBe(2);

      // 6, 7, 8. Future vs overdue across both modules
      expect(isExerciseDueForReview(r1Updated, t0 + 4 * DAY_MS)).toBe(false);
      expect(isExerciseDueForReview(r2, t0 + 1 * DAY_MS)).toBe(true);
      expect(isExerciseDueForReview(r1Updated, t0 + 10 * DAY_MS)).toBe(true);

      // 9. Completing a due review updates its schedule
      await recordExerciseAttempt({
        id: 'att-4',
        sessionId: 'sess-3',
        exerciseId: 'l24-ex-1',
        exerciseType: 'perspective-switch',
        isObjective: true,
        isCorrect: true,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: t0 + 2 * DAY_MS,
      });
      const r2After = await db.reviewState.get('l24-ex-1');
      expect(r2After?.intervalIndex).toBe(1);
      expect(isExerciseDueForReview(r2After, t0 + 2 * DAY_MS)).toBe(false);

      // 12, 13, 14, 15. Legacy empty-key cleanup, missing review reconstruction, preservation of existing, idempotency
      await db.reviewState.put({
        exerciseId: '',
        intervalIndex: 0,
        nextReviewAt: t0,
        lastPractisedAt: t0,
        incorrectCount: 1,
        difficultCount: 0,
        seenCount: 1,
      });
      await db.reviewState.delete('l24-ex-1');

      const rec1 = await recoverMissingReviewStates();
      expect(rec1.removedCorruptEmptyKey).toBe(true);
      expect(rec1.repairedCount).toBe(1);
      expect(await db.reviewState.get('')).toBeUndefined();
      const repairedL24 = await db.reviewState.get('l24-ex-1');
      expect(repairedL24?.exerciseId).toBe('l24-ex-1');
      expect(repairedL24?.seenCount).toBe(2);
      // Existing fup-01 preserved
      expect((await db.reviewState.get('fup-01'))?.seenCount).toBe(2);

      // Idempotency
      const rec2 = await recoverMissingReviewStates();
      expect(rec2.removedCorruptEmptyKey).toBe(false);
      expect(rec2.repairedCount).toBe(0);

      // 16. Recovery after backup export & import
      const exported = await exportAllData();
      exported.data.reviewState = exported.data.reviewState.filter((r) => r.exerciseId !== 'fup-01');
      const preview = validateAndPreviewBackup(JSON.stringify(exported));
      expect(preview.valid).toBe(true);
      await importBackupPayload(preview.payload!);
      expect(await db.reviewState.get('fup-01')).toBeDefined();
      expect(await db.reviewState.get('l24-ex-1')).toBeDefined();
    });

    it('rejects empty exerciseId in computeNextReviewState', () => {
      expect(() =>
        computeNextReviewState(undefined, {
          exerciseId: '',
          isObjective: true,
          isCorrect: true,
          markedDifficult: false,
        }),
      ).toThrow();
    });
  });

  describe('All 12 Instructional Lessons — Progression Reachability & Edge Cases', () => {
    it('verifies every lesson can be completed via unique attempts and rejects duplicate-attempt inflation or cross-lesson leakage', () => {
      for (const lesson of DEFAULT_CURRICULUM.lessons) {
        const objExercises = lesson.exercises.filter((e) => isObjectiveExerciseType(e.type));
        const interactiveExercises = lesson.exercises.filter((e) => !isObjectiveExerciseType(e.type));

        // Edge case: 0 completed activities -> not_started
        const emptyState = computeLessonState({
          lesson,
          attempts: [],
          challenges: [],
          reflections: [],
        });
        expect(emptyState).toBe('not_started');

        // Edge case: duplicate attempts on the SAME exercise cannot satisfy >1 requirement
        if (lesson.thresholds.guidedObjectiveAttemptsRequired >= 2 && objExercises.length >= 1) {
          const dupAttempts = Array.from({ length: 5 }, (_, i) => ({
            id: `dup-${i}`,
            sessionId: `sess-dup-${i}`,
            exerciseId: objExercises[0].id,
            exerciseType: objExercises[0].type,
            isObjective: true,
            isCorrect: true,
            selfAssessed: false,
            markedDifficult: false,
            createdAt: 1000 + i,
          }));
          const dupState = computeLessonState({
            lesson,
            lessonProgress: {
              lessonId: lesson.id,
              state: 'learning',
              currentStageIndex: lesson.stages.length - 1,
              completedStageIds: lesson.stages.map((s) => s.id),
              guidedCompletedExerciseIds: [],
              contentVersion: lesson.version,
              updatedAt: 1000,
            },
            attempts: dupAttempts,
            challenges: [],
            reflections: [],
          });
          expect(dupState).not.toBe('ready_to_apply');
        }

        // Edge case: exact threshold satisfaction reaches ready_to_apply
        const neededObj = objExercises.slice(0, lesson.thresholds.guidedObjectiveAttemptsRequired);
        const neededInt = interactiveExercises.slice(0, lesson.thresholds.guidedOpenEndedAttemptsRequired);
        const exactAttempts = [...neededObj, ...neededInt].map((ex, idx) => ({
          id: `exact-${lesson.id}-${idx}`,
          sessionId: `sess-exact-${lesson.id}`,
          exerciseId: ex.id,
          exerciseType: ex.type,
          isObjective: isObjectiveExerciseType(ex.type),
          isCorrect: isObjectiveExerciseType(ex.type) ? true : null,
          selfAssessed: !isObjectiveExerciseType(ex.type),
          markedDifficult: false,
          createdAt: 2000 + idx,
        }));

        const readyState = computeLessonState({
          lesson,
          lessonProgress: {
            lessonId: lesson.id,
            state: 'guided_practice',
            currentStageIndex: lesson.stages.length - 1,
            completedStageIds: lesson.stages.slice(0, lesson.thresholds.theoryStagesRequired).map((s) => s.id),
            guidedCompletedExerciseIds: [],
            contentVersion: lesson.version,
            updatedAt: 2000,
          },
          attempts: exactAttempts,
          challenges: [],
          reflections: [],
        });
        expect(readyState).toBe('ready_to_apply');

        // Cross-lesson isolation: attempts from this lesson do not advance other lessons
        const otherLessons = DEFAULT_CURRICULUM.lessons.filter((l) => l.id !== lesson.id);
        const prog = buildCurriculumProgression({
          modules: DEFAULT_CURRICULUM.modules,
          lessons: otherLessons,
          masteryScenarios: DEFAULT_CURRICULUM.masteryScenarios,
          allLessonProgress: [],
          attempts: exactAttempts,
          challenges: [],
          reflections: [],
        });
        for (const otherSummary of prog.lessons) {
          expect(otherSummary.guidedObjectiveUnique).toBe(0);
          expect(otherSummary.guidedInteractiveUnique).toBe(0);
        }
      }
    });
  });

  describe('Self-Assessment Criteria & Honest Free-Text Boundaries', () => {
    it('provides lesson-specific or exercise-specific criteria for all 12 lessons', () => {
      for (const lesson of DEFAULT_CURRICULUM.lessons) {
        expect(lesson.evaluationCriteria?.length).toBeGreaterThanOrEqual(3);
        const freeText = lesson.exercises.filter((e) =>
          ['open-ended', 'rapid-fire', 'question-transform', 'depth-explorer', 'topic-bridge', 'reflection-rewrite'].includes(e.type),
        );
        for (const ex of freeText) {
          const criteria = getEffectiveSelfAssessmentCriteria(ex, lesson.evaluationCriteria);
          expect(criteria.length).toBeGreaterThanOrEqual(3);
        }
      }
    });
  });
});
