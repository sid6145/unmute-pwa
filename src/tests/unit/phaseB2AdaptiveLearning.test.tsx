import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { DEFAULT_CURRICULUM_INDEX } from '../../content/curriculumIndex';
import { buildCurriculumProgression } from '../../engine/progression';
import { buildSkillPracticeSummaries } from '../../engine/skillAnalytics';
import { recommendPractice } from '../../engine/adaptiveLearning';
import { computeNextReviewState, getReviewBacklogSummary } from '../../engine/reviewSchedule';
import type { ExerciseAttemptRecord, ExerciseReviewStateRecord, LessonProgressRecord } from '../../types/persistence';

function buildState(params: {
  attempts?: ExerciseAttemptRecord[];
  reviewStates?: Record<string, ExerciseReviewStateRecord>;
  lessonProgress?: LessonProgressRecord[];
  incorrectIds?: Set<string>;
  now?: number;
}) {
  const attempts = params.attempts ?? [];
  const reviewStates = params.reviewStates ?? {};
  const reviewList = Object.values(reviewStates);
  const lessonProgress = params.lessonProgress ?? [];
  const now = params.now ?? 1_700_000_000_000;

  const curriculumProgression = buildCurriculumProgression({
    modules: DEFAULT_CURRICULUM_INDEX.modules,
    lessons: DEFAULT_CURRICULUM_INDEX.lessons,
    masteryScenarios: DEFAULT_CURRICULUM_INDEX.masteryScenarios,
    allLessonProgress: lessonProgress,
    attempts,
    challenges: [],
    reflections: [],
  });

  const skillSummaries = buildSkillPracticeSummaries({
    curriculum: DEFAULT_CURRICULUM_INDEX,
    attempts,
    reviewStates: reviewList,
    reflections: [],
    now,
  });

  return {
    curriculumProgression,
    skillSummaries,
    attempts,
    reviewStates,
    incorrectIds: params.incorrectIds ?? new Set<string>(),
    now,
  };
}

describe('Phase B2 — Adaptive Learning & Intelligent Review Scheduling', () => {
  it('recommends introductory Lesson 1.1 foundational exercises for a new learner without fabricated weaknesses', () => {
    const state = buildState({});
    const res = recommendPractice({
      curriculum: DEFAULT_CURRICULUM_INDEX,
      ...state,
      count: 5,
    });

    expect(res.isNewLearnerProfile).toBe(true);
    expect(res.recommendations).toHaveLength(5);
    expect(res.recommendations.every((r) => r.lessonId === 'follow-up-questions')).toBe(true);
    expect(res.recommendations.some((r) => r.primaryReason === 'recurring-difficulty')).toBe(false);
    // Deterministic repeatability
    const res2 = recommendPractice({
      curriculum: DEFAULT_CURRICULUM_INDEX,
      ...state,
      count: 5,
    });
    expect(res2.recommendations.map((r) => r.exerciseId)).toEqual(
      res.recommendations.map((r) => r.exerciseId),
    );
  });

  it('prioritizes due and overdue reviews across both modules and summarizes backlog', () => {
    const now = 1_700_000_000_000;
    const DAY_MS = 24 * 60 * 60 * 1000;
    const reviewStates: Record<string, ExerciseReviewStateRecord> = {
      'fup-01': {
        exerciseId: 'fup-01',
        intervalIndex: 0,
        nextReviewAt: now - 3 * DAY_MS, // overdue 3 days
        lastPractisedAt: now - 4 * DAY_MS,
        incorrectCount: 0,
        difficultCount: 0,
        seenCount: 1,
      },
      'l24-ex-1': {
        exerciseId: 'l24-ex-1',
        intervalIndex: 1,
        nextReviewAt: now - 5 * DAY_MS, // overdue 5 days
        lastPractisedAt: now - 8 * DAY_MS,
        incorrectCount: 1,
        difficultCount: 0,
        seenCount: 2,
      },
      'fup-02': {
        exerciseId: 'fup-02',
        intervalIndex: 2,
        nextReviewAt: now + 5 * DAY_MS, // future
        lastPractisedAt: now - 2 * DAY_MS,
        incorrectCount: 0,
        difficultCount: 0,
        seenCount: 2,
      },
    };

    const backlog = getReviewBacklogSummary(Object.values(reviewStates), 1, now);
    expect(backlog.totalDueCount).toBe(2);
    expect(backlog.overdueCount).toBe(2);
    expect(backlog.selectedForSessionCount).toBe(1);
    expect(backlog.remainingDueCount).toBe(1);

    const state = buildState({ reviewStates, now });
    const res = recommendPractice({
      curriculum: DEFAULT_CURRICULUM_INDEX,
      ...state,
      count: 5,
    });
    expect(res.dueInEligibleCount).toBe(2);
    expect(res.recommendations[0].exerciseId).toBe('l24-ex-1');
    expect(res.recommendations[0].primaryReason).toBe('due-review');
    expect(res.recommendations[1].exerciseId).toBe('fup-01');
  });

  it('responds dynamically across a 4-session synthetic learner sequence (difficulty -> unfamiliar -> mastery -> priority shift)', () => {
    const t0 = 1_700_000_000_000;
    const DAY_MS = 24 * 60 * 60 * 1000;

    // Session A: Recurring difficulty on Lesson 1.3 conversation-balance (cb-01, cb-02)
    const attemptsA: ExerciseAttemptRecord[] = [
      { id: 'a1', sessionId: 's1', exerciseId: 'cb-01', exerciseType: 'conversation-balance', isObjective: true, isCorrect: false, selfAssessed: false, markedDifficult: false, createdAt: t0 },
      { id: 'a2', sessionId: 's1', exerciseId: 'cb-02', exerciseType: 'conversation-balance', isObjective: true, isCorrect: false, selfAssessed: false, markedDifficult: false, createdAt: t0 + 1000 },
    ];
    const stateA = buildState({
      attempts: attemptsA,
      incorrectIds: new Set(['cb-01', 'cb-02']),
      now: t0 + 2000,
    });
    const recB = recommendPractice({
      curriculum: DEFAULT_CURRICULUM_INDEX,
      ...stateA,
      lessonId: 'interview-trap',
      count: 3,
    });
    // Session B recommends cb-01, cb-02 (recurring difficulty) and unseen cb-03
    expect(recB.recommendations.some((r) => r.exerciseId === 'cb-03')).toBe(true);
    expect(recB.recommendations[0].primaryReason).toBe('recurring-difficulty');

    // Session C: Learner succeeds independently on cb-01, cb-02, cb-03
    const attemptsC: ExerciseAttemptRecord[] = [
      ...attemptsA,
      { id: 'a3', sessionId: 's2', exerciseId: 'cb-01', exerciseType: 'conversation-balance', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, assisted: false, createdAt: t0 + DAY_MS },
      { id: 'a4', sessionId: 's2', exerciseId: 'cb-02', exerciseType: 'conversation-balance', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, assisted: false, createdAt: t0 + DAY_MS + 1000 },
      { id: 'a5', sessionId: 's2', exerciseId: 'cb-03', exerciseType: 'conversation-balance', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, assisted: false, createdAt: t0 + DAY_MS + 2000 },
    ];
    const reviewStatesC: Record<string, ExerciseReviewStateRecord> = {
      'cb-01': { exerciseId: 'cb-01', intervalIndex: 1, nextReviewAt: t0 + 4 * DAY_MS, lastPractisedAt: t0 + DAY_MS, incorrectCount: 1, difficultCount: 0, seenCount: 2 },
      'cb-02': { exerciseId: 'cb-02', intervalIndex: 1, nextReviewAt: t0 + 4 * DAY_MS, lastPractisedAt: t0 + DAY_MS + 1000, incorrectCount: 1, difficultCount: 0, seenCount: 2 },
      'cb-03': { exerciseId: 'cb-03', intervalIndex: 1, nextReviewAt: t0 + 4 * DAY_MS, lastPractisedAt: t0 + DAY_MS + 2000, incorrectCount: 0, difficultCount: 0, seenCount: 1 },
    };
    const stateD = buildState({
      attempts: attemptsC,
      reviewStates: reviewStatesC,
      incorrectIds: new Set(),
      now: t0 + DAY_MS + 5000,
    });
    const recD = recommendPractice({
      curriculum: DEFAULT_CURRICULUM_INDEX,
      ...stateD,
      count: 5,
    });
    // Session D shifts away from recently completed cb-01..03 toward other skills / unfamiliar applications
    expect(recD.recommendations.every((r) => !['cb-01', 'cb-02', 'cb-03'].includes(r.exerciseId))).toBe(true);
  });

  it('handles assisted, partially-effective, self-assessed, and early same-day repeats cleanly in reviewSchedule', () => {
    const t0 = 1_700_000_000_000;
    const DAY_MS = 24 * 60 * 60 * 1000;

    // Assisted first attempt stays at intervalIndex 0 (1 day)
    const assisted1 = computeNextReviewState(undefined, {
      exerciseId: 'fup-01',
      isObjective: true,
      isCorrect: true,
      markedDifficult: false,
      assisted: true,
      now: t0,
    });
    expect(assisted1.intervalIndex).toBe(0);

    // Partially-effective objective answer holds intervalIndex without incrementing incorrectCount
    const partial = computeNextReviewState(assisted1, {
      exerciseId: 'fup-01',
      isObjective: true,
      isCorrect: null,
      markedDifficult: false,
      now: t0 + DAY_MS,
    });
    expect(partial.intervalIndex).toBe(0);
    expect(partial.incorrectCount).toBe(0);

    // Early same-day repeat does not double-advance intervalIndex
    const normal = computeNextReviewState(undefined, {
      exerciseId: 'fup-02',
      isObjective: true,
      isCorrect: true,
      markedDifficult: false,
      now: t0,
    });
    expect(normal.intervalIndex).toBe(1);
    const sameDay = computeNextReviewState(normal, {
      exerciseId: 'fup-02',
      isObjective: true,
      isCorrect: true,
      markedDifficult: false,
      now: t0 + 3600 * 1000,
    });
    expect(sameDay.intervalIndex).toBe(1);

    // Self-assessed advances conservatively (max index 2)
    let sa = computeNextReviewState(undefined, {
      exerciseId: 'oe-01',
      isObjective: false,
      isCorrect: null,
      markedDifficult: false,
      now: t0,
    });
    for (let i = 1; i <= 5; i++) {
      sa = computeNextReviewState(sa, {
        exerciseId: 'oe-01',
        isObjective: false,
        isCorrect: null,
        markedDifficult: false,
        now: t0 + i * 10 * DAY_MS,
      });
    }
    expect(sa.intervalIndex).toBe(2);
  });
});
