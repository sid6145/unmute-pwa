import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, DEFAULT_PREFERENCES } from '../database/db';
import {
  getAllModuleExercises,
  getDefaultLesson,
  LESSONS,
  MODULE_01,
  MODULES,
} from '../content/registry';
import { buildProgressionSummary } from '../engine/progression';

export function useTrainingData() {
  const lesson = getDefaultLesson();
  const allLessons = LESSONS;
  const moduleExercises = useMemo(() => getAllModuleExercises(), []);

  const preferences = useLiveQuery(() => db.preferences.get('default'), []);
  const lessonProgress = useLiveQuery(
    () => db.lessonProgress.get(lesson.id),
    [lesson.id],
  );
  const activeSession = useLiveQuery(() => db.activeSession.get('current'), []);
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

  const progression = useMemo(() => {
    return buildProgressionSummary({
      lesson,
      lessonProgress,
      attempts: exerciseAttempts ?? [],
      sessions: practiceSessions ?? [],
      challenges: challengeProgress ?? [],
      reflections: reflections ?? [],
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
      map[item.exerciseId] = item;
    }
    return map;
  }, [reviewStates]);

  const allLessonProgress = useLiveQuery(() => db.lessonProgress.toArray(), []);

  return {
    moduleInfo: MODULE_01,
    modules: MODULES,
    lesson,
    allLessons,
    allLessonProgress: allLessonProgress ?? [],
    moduleExercises,
    preferences: preferences ?? DEFAULT_PREFERENCES,
    lessonProgress,
    activeSession,
    practiceSessions: practiceSessions ?? [],
    exerciseAttempts: exerciseAttempts ?? [],
    reviewStateMap,
    savedIdSet,
    incorrectIdSet,
    challengeProgress: challengeProgress ?? [],
    reflections: reflections ?? [],
    dailyActivity: dailyActivity ?? [],
    progression,
  };
}
