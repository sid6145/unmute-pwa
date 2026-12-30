import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, DEFAULT_PREFERENCES } from '../database/db';
import {
  DEFAULT_CURRICULUM_INDEX,
  getAllExerciseMeta,
  getAllModuleChallenges,
  getAllUniqueSources,
  getDefaultLessonMeta,
  getModuleForLesson,
} from '../content/curriculumIndex';
import type { CurriculumIndexData, LessonDefinition, LessonMetadata, MasteryScenario, MasteryScenarioMetadata, ModuleDefinition } from '../types/content';
import {
  buildCurriculumProgression,
  buildProgressionSummary,
} from '../engine/progression';
import { buildSkillPracticeSummaries } from '../engine/skillAnalytics';
import { isExerciseDueForReview } from '../engine/reviewSchedule';

export interface CurriculumLike {
  modules: ModuleDefinition[];
  lessons: Array<LessonDefinition | LessonMetadata>;
  masteryScenarios: Array<MasteryScenario | MasteryScenarioMetadata>;
}

export function useTrainingData(curriculum: CurriculumLike | CurriculumIndexData = DEFAULT_CURRICULUM_INDEX) {
  const modules = curriculum.modules;
  const allLessons = curriculum.lessons;
  const moduleExercises = useMemo(() => getAllExerciseMeta(allLessons as LessonMetadata[]), [allLessons]);
  const allChallenges = useMemo(() => getAllModuleChallenges(allLessons as LessonMetadata[]), [allLessons]);
  const allUniqueSources = useMemo(() => getAllUniqueSources(allLessons as LessonMetadata[]), [allLessons]);

  const preferences = useLiveQuery(() => db.preferences.get('default'), []);
  const allLessonProgress = useLiveQuery(() => db.lessonProgress.toArray(), []);
  const activeSessionRows = useLiveQuery(() => db.activeSession.toArray(), []);
  const activeSession = activeSessionRows?.[0];
  const practiceSessions = useLiveQuery(() => db.practiceSessions.toArray(), []);
  const exerciseAttempts = useLiveQuery(() => db.exerciseAttempts.toArray(), []);
  const reviewStates = useLiveQuery(() => db.reviewState.toArray(), []);
  const savedExercises = useLiveQuery(() => db.savedExercises.toArray(), []);
  const challengeProgress = useLiveQuery(() => db.challengeProgress.toArray(), []);
  const reflections = useLiveQuery(
    () => db.reflections.orderBy('createdAt').reverse().toArray(),
    [],
  );
  const dailyActivity = useLiveQuery(() => db.dailyActivity.toArray(), []);

  const isLoaded =
    activeSessionRows !== undefined &&
    allLessonProgress !== undefined &&
    exerciseAttempts !== undefined &&
    reviewStates !== undefined &&
    savedExercises !== undefined;

  const curriculumProgression = useMemo(
    () =>
      buildCurriculumProgression({
        modules,
        lessons: allLessons,
        masteryScenarios: curriculum.masteryScenarios,
        allLessonProgress: allLessonProgress ?? [],
        attempts: exerciseAttempts ?? [],
        challenges: challengeProgress ?? [],
        reflections: reflections ?? [],
      }),
    [
      modules,
      allLessons,
      curriculum.masteryScenarios,
      allLessonProgress,
      exerciseAttempts,
      challengeProgress,
      reflections,
    ],
  );

  const lesson = curriculumProgression.focusLesson ?? allLessons[0] ?? getDefaultLessonMeta();
  const moduleInfo = getModuleForLesson(lesson.id, modules, allLessons as LessonMetadata[]) ?? modules[0];
  const lessonProgress = (allLessonProgress ?? []).find((p) => p.lessonId === lesson.id);

  const progression = useMemo(() => {
    const focusChallenges = (challengeProgress ?? []).filter((c) => c.lessonId === lesson.id);
    const focusReflections = (reflections ?? []).filter((r) => r.lessonId === lesson.id);
    return buildProgressionSummary({
      lesson,
      lessonProgress,
      attempts: exerciseAttempts ?? [],
      sessions: practiceSessions ?? [],
      challenges: focusChallenges,
      reflections: focusReflections,
      dailyActivity: dailyActivity ?? [],
    });
  }, [
    lesson,
    lessonProgress,
    exerciseAttempts,
    practiceSessions,
    challengeProgress,
    reflections,
    dailyActivity,
  ]);

  const savedIdSet = useMemo(
    () => new Set((savedExercises ?? []).map((s) => s.exerciseId)),
    [savedExercises],
  );

  const incorrectIdSet = useMemo(() => {
    const latestByEx = new Map<string, boolean | null>();
    const sorted = [...(exerciseAttempts ?? [])].sort(
      (a, b) => a.createdAt - b.createdAt,
    );
    for (const att of sorted) {
      if (att.isObjective) {
        latestByEx.set(att.exerciseId, att.isCorrect);
      }
    }
    const set = new Set<string>();
    for (const [id, correct] of latestByEx.entries()) {
      if (correct === false) set.add(id);
    }
    return set;
  }, [exerciseAttempts]);

  const reviewStateMap = useMemo(() => {
    const map: Record<string, NonNullable<typeof reviewStates>[number]> = {};
    for (const item of reviewStates ?? []) {
      if (item.exerciseId.trim()) {
        map[item.exerciseId] = item;
      }
    }
    return map;
  }, [reviewStates]);

  const dueReviewsCount = useMemo(() => {
    const exerciseIdSet = new Set(moduleExercises.map((e) => e.id));
    return Object.values(reviewStateMap).filter(
      (s) => exerciseIdSet.has(s.exerciseId) && isExerciseDueForReview(s),
    ).length;
  }, [moduleExercises, reviewStateMap]);

  const skillSummaries = useMemo(
    () =>
      buildSkillPracticeSummaries({
        curriculum,
        attempts: exerciseAttempts ?? [],
        reviewStates: reviewStates ?? [],
        reflections: reflections ?? [],
      }),
    [curriculum, exerciseAttempts, reviewStates, reflections],
  );

  return {
    isLoaded,
    moduleInfo,
    modules,
    lesson,
    allLessons,
    allLessonProgress: allLessonProgress ?? [],
    moduleExercises,
    allChallenges,
    allUniqueSources,
    preferences: preferences ?? DEFAULT_PREFERENCES,
    lessonProgress,
    activeSession,
    practiceSessions: practiceSessions ?? [],
    exerciseAttempts: exerciseAttempts ?? [],
    reviewStateMap,
    dueReviewsCount,
    savedIdSet,
    incorrectIdSet,
    challengeProgress: challengeProgress ?? [],
    reflections: reflections ?? [],
    dailyActivity: dailyActivity ?? [],
    progression,
    curriculumProgression,
    skillSummaries,
  };
}
