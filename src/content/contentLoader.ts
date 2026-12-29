import type { Exercise, LessonDefinition, MasteryScenario } from '../types/content';
import { getExerciseMetaById, LESSON_METADATA } from './curriculumIndex';

type LessonLoader = () => Promise<LessonDefinition>;
type MasteryLoader = () => Promise<MasteryScenario[]>;

const LESSON_LOADERS: Record<string, LessonLoader> = {
  'follow-up-questions': () =>
    import('./lessons/follow-up-questions/lesson').then((m) => m.FOLLOW_UP_QUESTIONS_LESSON),
  'power-of-curiosity': () =>
    import('./lessons/power-of-curiosity/lesson').then((m) => m.POWER_OF_CURIOSITY_LESSON),
  'interview-trap': () =>
    import('./lessons/interview-trap/lesson').then((m) => m.INTERVIEW_TRAP_LESSON),
  'going-deeper': () =>
    import('./lessons/going-deeper/lesson').then((m) => m.GOING_DEEPER_LESSON),
  'connecting-the-dots': () =>
    import('./lessons/connecting-the-dots/lesson').then((m) => m.CONNECTING_THE_DOTS_LESSON),
  'saving-dying-conversation': () =>
    import('./lessons/saving-dying-conversation/lesson').then(
      (m) => m.SAVING_DYING_CONVERSATION_LESSON,
    ),
  'reading-between-lines': () =>
    import('./lessons/reading-between-lines/lesson').then((m) => m.READING_BETWEEN_LINES_LESSON),
  'making-people-feel-heard': () =>
    import('./lessons/making-people-feel-heard/lesson').then(
      (m) => m.MAKING_PEOPLE_FEEL_HEARD_LESSON,
    ),
  'naming-the-feeling': () =>
    import('./lessons/naming-the-feeling/lesson').then((m) => m.NAMING_THE_FEELING_LESSON),
  'validation-without-agreement': () =>
    import('./lessons/validation-without-agreement/lesson').then(
      (m) => m.VALIDATION_WITHOUT_AGREEMENT_LESSON,
    ),
  'stop-trying-to-fix': () =>
    import('./lessons/stop-trying-to-fix/lesson').then((m) => m.STOP_TRYING_TO_FIX_LESSON),
  'reading-the-room': () =>
    import('./lessons/reading-the-room/lesson').then((m) => m.READING_THE_ROOM_LESSON),
};

const MASTERY_LOADERS: Record<string, MasteryLoader> = {
  'module-01': () =>
    import('./lessons/module-mastery/scenarios').then((m) =>
      m.MODULE_01_MASTERY_SCENARIOS.map((sc) => ({
        ...sc,
        moduleId: sc.moduleId ?? 'module-01',
      })),
    ),
  'module-02': () =>
    import('./lessons/module-02-mastery/scenarios').then((m) => m.MODULE_02_MASTERY_SCENARIOS),
};

const lessonCache = new Map<string, LessonDefinition>();
const lessonInFlight = new Map<string, Promise<LessonDefinition>>();

const masteryCache = new Map<string, MasteryScenario[]>();
const masteryInFlight = new Map<string, Promise<MasteryScenario[]>>();

export function getRegisteredLessonLoaderIds(): string[] {
  return Object.keys(LESSON_LOADERS);
}

export function getRegisteredMasteryLoaderModuleIds(): string[] {
  return Object.keys(MASTERY_LOADERS);
}

export async function loadLesson(lessonId: string): Promise<LessonDefinition> {
  const cached = lessonCache.get(lessonId);
  if (cached) return cached;

  const pending = lessonInFlight.get(lessonId);
  if (pending) return pending;

  const loader = LESSON_LOADERS[lessonId];
  if (!loader) {
    throw new Error(`Unknown lessonId: "${lessonId}"`);
  }

  const promise = loader()
    .then((lesson) => {
      lessonCache.set(lessonId, lesson);
      lessonInFlight.delete(lessonId);
      return lesson;
    })
    .catch((err) => {
      lessonInFlight.delete(lessonId);
      throw err;
    });

  lessonInFlight.set(lessonId, promise);
  return promise;
}

export async function loadExercisesByIds(
  exerciseIds: string[],
): Promise<Map<string, { exercise: Exercise; lesson: LessonDefinition }>> {
  const lessonIds = new Set<string>();
  for (const exId of exerciseIds) {
    const meta = getExerciseMetaById(exId, LESSON_METADATA);
    if (meta) {
      lessonIds.add(meta.lesson.id);
    }
  }

  const lessons = await Promise.all([...lessonIds].map((id) => loadLesson(id)));
  const result = new Map<string, { exercise: Exercise; lesson: LessonDefinition }>();
  const targetSet = new Set(exerciseIds);

  for (const lesson of lessons) {
    for (const ex of lesson.exercises) {
      if (targetSet.has(ex.id)) {
        result.set(ex.id, { exercise: ex, lesson });
      }
    }
  }
  return result;
}

export async function loadMasteryScenariosByModule(
  moduleId: string,
): Promise<MasteryScenario[]> {
  const cached = masteryCache.get(moduleId);
  if (cached) return cached;

  const pending = masteryInFlight.get(moduleId);
  if (pending) return pending;

  const loader = MASTERY_LOADERS[moduleId];
  if (!loader) {
    throw new Error(`Unknown mastery moduleId: "${moduleId}"`);
  }

  const promise = loader()
    .then((scenarios) => {
      masteryCache.set(moduleId, scenarios);
      masteryInFlight.delete(moduleId);
      return scenarios;
    })
    .catch((err) => {
      masteryInFlight.delete(moduleId);
      throw err;
    });

  masteryInFlight.set(moduleId, promise);
  return promise;
}

export function clearContentLoaderCache(): void {
  lessonCache.clear();
  lessonInFlight.clear();
  masteryCache.clear();
  masteryInFlight.clear();
}
