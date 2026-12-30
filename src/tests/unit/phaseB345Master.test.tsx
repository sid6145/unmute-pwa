import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { DEFAULT_CURRICULUM_INDEX } from '../../content/curriculumIndex';
import { buildCurriculumProgression } from '../../engine/progression';
import { buildSkillPracticeSummaries } from '../../engine/skillAnalytics';
import { buildMixedPracticeSession } from '../../engine/mixedPractice';
import { buildDailyTrainingPlan, isReturningAfterBreak } from '../../engine/dailyPlanner';
import {
  buildWeeklySummary,
  computeConsistencySummary,
  evaluateCuratedAchievements,
  groupSkillsByCategory,
  recommendMissions,
} from '../../engine/engagement';
import type {
  ChallengeProgressRecord,
  DailyActivityRecord,
  ExerciseAttemptRecord,
  ExerciseReviewStateRecord,
  PracticeSessionRecord,
  ReflectionRecord,
} from '../../types/persistence';

function makeContext(params: {
  attempts?: ExerciseAttemptRecord[];
  reviewStates?: Record<string, ExerciseReviewStateRecord>;
  dailyActivity?: DailyActivityRecord[];
  practiceSessions?: PracticeSessionRecord[];
  challengeProgress?: ChallengeProgressRecord[];
  reflections?: ReflectionRecord[];
  now?: number;
}) {
  const attempts = params.attempts ?? [];
  const reviewStates = params.reviewStates ?? {};
  const now = params.now ?? new Date(2026, 11, 29, 10, 0, 0).getTime();

  const curriculumProgression = buildCurriculumProgression({
    modules: DEFAULT_CURRICULUM_INDEX.modules,
    lessons: DEFAULT_CURRICULUM_INDEX.lessons,
    masteryScenarios: DEFAULT_CURRICULUM_INDEX.masteryScenarios,
    allLessonProgress: [],
    attempts,
    challenges: params.challengeProgress ?? [],
    reflections: params.reflections ?? [],
  });

  const skillSummaries = buildSkillPracticeSummaries({
    curriculum: DEFAULT_CURRICULUM_INDEX,
    attempts,
    reviewStates: Object.values(reviewStates),
    reflections: params.reflections ?? [],
    now,
  });

  return { curriculumProgression, skillSummaries, attempts, reviewStates, now };
}

describe('Phase B3, B4 & B5 — Mixed Practice, Daily Training & Engagement', () => {
  describe('Phase B3 — Mixed Practice Mode', () => {
    it('builds a varied cross-module session when both modules are eligible and respects length/category', () => {
      const ctx = makeContext({
        attempts: [
          {
            id: 'a1',
            sessionId: 's1',
            exerciseId: 'fup-01',
            exerciseType: 'follow-up-choice',
            isObjective: true,
            isCorrect: true,
            selfAssessed: false,
            markedDifficult: false,
            createdAt: 1000,
          },
        ],
      });

      const plan = buildMixedPracticeSession({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression: ctx.curriculumProgression,
        skillSummaries: ctx.skillSummaries,
        attempts: ctx.attempts,
        reviewStates: ctx.reviewStates,
        incorrectIds: new Set(),
        config: { length: 'standard', challengeLevel: 'adaptive' },
      });

      expect(plan.selectedIds).toHaveLength(6);
      expect(plan.mechanicCount).toBeGreaterThanOrEqual(2);
      expect(plan.skillsCovered.length).toBeGreaterThanOrEqual(2);
      expect(plan.isCrossModule).toBe(true);
    });

    it('keeps a new learner in introductory content even in Mixed Practice', () => {
      const ctx = makeContext({});
      const plan = buildMixedPracticeSession({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression: ctx.curriculumProgression,
        skillSummaries: ctx.skillSummaries,
        attempts: [],
        reviewStates: {},
        incorrectIds: new Set(),
        config: { length: 'quick', challengeLevel: 'adaptive' },
      });

      expect(plan.selectedIds).toHaveLength(4);
      expect(plan.recommendations.every((r) => r.lessonId === 'follow-up-questions')).toBe(true);
    });
  });

  describe('Phase B4 — Personalized Daily Training', () => {
    it('generates deterministic local-date plans, preserves active/completed plans, and rolls over after midnight', () => {
      const day1Morning = new Date(2026, 11, 28, 9, 0, 0).getTime();
      const day1Night = new Date(2026, 11, 28, 23, 50, 0).getTime();
      const day2Morning = new Date(2026, 11, 29, 8, 0, 0).getTime();

      const ctx = makeContext({ now: day1Morning });
      const plan1 = buildDailyTrainingPlan({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression: ctx.curriculumProgression,
        skillSummaries: ctx.skillSummaries,
        attempts: [],
        reviewStates: {},
        incorrectIds: new Set(),
        targetMinutes: 10,
        now: day1Morning,
      });
      expect(plan1.localDate).toBe('2026-12-28');
      expect(plan1.activities).toHaveLength(5);
      expect(plan1.status).toBe('not-started');

      // Same-day in-progress plan stays frozen even if duration preference changes
      const inProgressPlan = { ...plan1, status: 'in-progress' as const, completedExerciseIds: [plan1.activities[0].exerciseId] };
      const preserved = buildDailyTrainingPlan({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression: ctx.curriculumProgression,
        skillSummaries: ctx.skillSummaries,
        attempts: [],
        reviewStates: {},
        incorrectIds: new Set(),
        targetMinutes: 20,
        existingPlan: inProgressPlan,
        now: day1Night,
      });
      expect(preserved.activities).toEqual(inProgressPlan.activities);
      expect(preserved.completedExerciseIds).toHaveLength(1);

      // Next local calendar day generates a fresh plan
      const nextDay = buildDailyTrainingPlan({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression: ctx.curriculumProgression,
        skillSummaries: ctx.skillSummaries,
        attempts: [],
        reviewStates: {},
        incorrectIds: new Set(),
        targetMinutes: 5,
        existingPlan: inProgressPlan,
        now: day2Morning,
      });
      expect(nextDay.localDate).toBe('2026-12-29');
      expect(nextDay.activities).toHaveLength(3);
      expect(nextDay.status).toBe('not-started');
    });

    it('detects returning learners after >= 3 inactive days', () => {
      const now = new Date(2026, 11, 29, 10, 0, 0).getTime();
      const fourDaysAgo = now - 4 * 24 * 60 * 60 * 1000;
      expect(isReturningAfterBreak([], now)).toBe(false);
      expect(
        isReturningAfterBreak(
          [
            {
              id: 'a1',
              sessionId: 's1',
              exerciseId: 'fup-01',
              exerciseType: 'follow-up-choice',
              isObjective: true,
              isCorrect: true,
              selfAssessed: false,
              markedDifficult: false,
              createdAt: fourDaysAgo,
            },
          ],
          now,
        ),
      ).toBe(true);
    });
  });

  describe('Phase B5 — Consistency, Weekly Summary, Achievements & Missions', () => {
    it('computes streaks accurately without counting empty days and builds factual weekly summaries', () => {
      const now = new Date(2026, 11, 29, 12, 0, 0).getTime();
      const dailyActivity: DailyActivityRecord[] = [
        { date: '2026-12-25', repetitions: 3, sessionsCompleted: 1, realWorldAttempts: 0 },
        { date: '2026-12-27', repetitions: 2, sessionsCompleted: 1, realWorldAttempts: 0 },
        { date: '2026-12-28', repetitions: 4, sessionsCompleted: 1, realWorldAttempts: 0 },
        { date: '2026-12-29', repetitions: 0, sessionsCompleted: 0, realWorldAttempts: 0 }, // empty visit does not count
      ];
      const practiceSessions: PracticeSessionRecord[] = [
        {
          id: 'ps1',
          lessonId: 'all',
          mode: 'mixed',
          exerciseFilter: 'mixed',
          totalRepetitions: 4,
          completedRepetitions: 4,
          objectiveCorrect: 2,
          objectiveTotal: 2,
          selfAssessedCount: 2,
          markedDifficultCount: 0,
          incorrectExerciseIds: [],
          startedAt: now - 86400000,
          completedAt: now - 86400000 + 60000,
        },
      ];
      const attempts: ExerciseAttemptRecord[] = [
        { id: '1', sessionId: 'ps1', exerciseId: 'fup-01', exerciseType: 'follow-up-choice', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, createdAt: now - 86400000 },
        { id: '2', sessionId: 'ps1', exerciseId: 'fup-02', exerciseType: 'follow-up-choice', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, createdAt: now - 86400000 },
        { id: '3', sessionId: 'ps1', exerciseId: 'fup-03', exerciseType: 'follow-up-choice', isObjective: true, isCorrect: true, selfAssessed: false, markedDifficult: false, createdAt: now - 86400000 },
      ];

      const consistency = computeConsistencySummary({
        dailyActivity,
        practiceSessions,
        attempts,
        now,
      });
      // Active days: Dec 25, Dec 27, Dec 28 -> current streak ending yesterday (Dec 28) is 2!
      expect(consistency.activeDaysCount).toBe(3);
      expect(consistency.currentStreakDays).toBe(2);
      expect(consistency.longestStreakDays).toBe(2);

      const ctx = makeContext({ attempts, dailyActivity, practiceSessions, now });
      const weekly = buildWeeklySummary({
        dailyActivity,
        practiceSessions,
        attempts,
        challengeProgress: [],
        reflections: [],
        skillSummaries: ctx.skillSummaries,
        now,
      });
      expect(weekly.distinctExercisesThisWeek).toBe(3);
      expect(weekly.summaryText).toContain('3 distinct activities');

      const achievements = evaluateCuratedAchievements({
        attempts,
        practiceSessions,
        challengeProgress: [],
        reflections: [],
        consistency,
        skillSummaries: ctx.skillSummaries,
      });
      expect(achievements.find((a) => a.id === 'beyond-the-lesson')?.unlocked).toBe(true);
      expect(achievements.find((a) => a.id === 'curious-mind')?.unlocked).toBe(true);
      expect(achievements.find((a) => a.id === 'consistent-practice')?.unlocked).toBe(true);
      expect(achievements.find((a) => a.id === 'into-the-real-world')?.unlocked).toBe(false);

      const categories = groupSkillsByCategory(ctx.skillSummaries);
      expect(categories).toHaveLength(2);

      const allChallenges = DEFAULT_CURRICULUM_INDEX.lessons.flatMap((l) => l.challenges);
      const missions = recommendMissions({
        challenges: allChallenges,
        challengeProgress: [],
        skillSummaries: ctx.skillSummaries,
        limit: 2,
      });
      expect(missions).toHaveLength(2);
    });
  });
});
