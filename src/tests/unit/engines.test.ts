import { describe, expect, it } from 'vitest';
import { getDefaultLesson } from '../../content/registry';
import { selectExercises } from '../../engine/exerciseSelection';
import { computeNextReviewState, isExerciseDueForReview } from '../../engine/reviewSchedule';
import { computeLessonState } from '../../engine/progression';
import { getReflectionGuidance } from '../../engine/evaluation';

describe('Exercise selection, review schedule, progression, and evaluation engines', () => {
  const lesson = getDefaultLesson();

  it('prioritises incorrect, then difficult, then due, then unseen exercises', () => {
    const now = 1_700_000_000_000;
    const allCls = lesson.exercises.filter((e) => e.type === 'classification');
    const [ex0, ex1, ex2, ex3] = allCls;

    const result = selectExercises({
      exercises: lesson.exercises,
      count: 4,
      filter: 'classification',
      incorrectIds: new Set([ex2.id]),
      savedIds: new Set(),
      reviewStates: {
        [ex0.id]: {
          exerciseId: ex0.id,
          intervalIndex: 2,
          nextReviewAt: now + 100_000,
          lastPractisedAt: now - 10_000,
          incorrectCount: 0,
          difficultCount: 0,
          seenCount: 2,
        },
        [ex1.id]: {
          exerciseId: ex1.id,
          intervalIndex: 0,
          nextReviewAt: now + 100_000,
          lastPractisedAt: now - 5_000,
          incorrectCount: 0,
          difficultCount: 1,
          seenCount: 1,
        },
        [ex3.id]: {
          exerciseId: ex3.id,
          intervalIndex: 0,
          nextReviewAt: now - 1_000,
          lastPractisedAt: now - 50_000,
          incorrectCount: 0,
          difficultCount: 0,
          seenCount: 1,
        },
      },
      now,
    });

    // ex2 is incorrect (tier 0), ex1 is difficult (tier 1), ex3 is due (tier 2)
    expect(result.selectedIds[0]).toBe(ex2.id);
    expect(result.selectedIds[1]).toBe(ex1.id);
    expect(result.selectedIds[2]).toBe(ex3.id);
  });

  it('resets review interval on incorrect objective attempt and advances on correct attempt', () => {
    const now = 1_700_000_000_000;
    const correctState = computeNextReviewState(
      {
        exerciseId: 'cls-01',
        intervalIndex: 1,
        nextReviewAt: now,
        lastPractisedAt: now - 1000,
        incorrectCount: 0,
        difficultCount: 0,
        seenCount: 1,
      },
      { isObjective: true, isCorrect: true, markedDifficult: false, now },
    );
    expect(correctState.intervalIndex).toBe(2);
    expect(isExerciseDueForReview(correctState, now)).toBe(false);

    const wrongState = computeNextReviewState(correctState, {
      isObjective: true,
      isCorrect: false,
      markedDifficult: false,
      now,
    });
    expect(wrongState.intervalIndex).toBe(0);
    expect(wrongState.incorrectCount).toBe(1);
  });

  it('computes lesson state transitions transparently', () => {
    const s0 = computeLessonState({
      lesson,
      attempts: [],
      challenges: [],
      reflections: [],
    });
    expect(s0).toBe('not_started');

    const sTheoryDone = computeLessonState({
      lesson,
      lessonProgress: {
        lessonId: lesson.id,
        contentVersion: lesson.version,
        state: 'learning',
        completedStageIds: lesson.stages.map((s) => s.id),
        currentStageIndex: 4,
        guidedCompletedExerciseIds: [],
        updatedAt: Date.now(),
      },
      attempts: [],
      challenges: [],
      reflections: [],
    });
    expect(sTheoryDone).toBe('guided_practice');
  });

  it('returns deterministic reflection coaching recommendations', () => {
    const rec = getReflectionGuidance('could_not_think_of_question');
    expect(rec.recommendedPracticeFilter).toBe('detail-identification');

    const rec2 = getReflectionGuidance('asked_too_many_questions');
    expect(rec2.recommendedPracticeFilter).toBe('branching-conversation');
  });
});
