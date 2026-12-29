import type {
  LessonDefinition,
  LessonMetadata,
  MasteryScenario,
  MasteryScenarioMetadata,
  ModuleDefinition,
} from '../types/content';

export type ProgressionLessonInput = LessonDefinition | LessonMetadata;

function getLessonStageCount(lesson: ProgressionLessonInput): number {
  return 'stageCount' in lesson ? lesson.stageCount : lesson.stages.length;
}
import type {
  ChallengeProgressRecord,
  DailyActivityRecord,
  ExerciseAttemptRecord,
  LessonProgressRecord,
  LessonState,
  PracticeSessionRecord,
  ReflectionRecord,
} from '../types/persistence';

export interface SkillRankInfo {
  rankTitle: string;
  rankLevel: number;
  nextRankTitle: string | null;
  progressToNextPct: number;
  points: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface ProgressionSummary {
  lessonState: LessonState;
  theoryStagesCompleted: number;
  theoryStagesTotal: number;
  isTheoryComplete: boolean;
  guidedObjectiveAttempts: number;
  guidedOpenEndedAttempts: number;
  isGuidedPracticeComplete: boolean;
  totalRepetitions: number;
  objectiveCorrect: number;
  objectiveTotal: number;
  sessionsCompleted: number;
  realWorldAttempts: number;
  reflectionsCompleted: number;
  daysPractised: number;
  nextActionLabel: string;
  nextActionRoute: string;
  skillRank: SkillRankInfo;
  achievements: AchievementItem[];
  recentInsights: string[];
}

export function computeLessonState(params: {
  lesson: ProgressionLessonInput;
  lessonProgress?: LessonProgressRecord;
  attempts: ExerciseAttemptRecord[];
  challenges: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
}): LessonState {
  const { lesson, lessonProgress, attempts, challenges, reflections } = params;

  const theoryComplete =
    getLessonStageCount(lesson) > 0 &&
    (lessonProgress?.completedStageIds.length ?? 0) >= lesson.thresholds.theoryStagesRequired;

  const lessonExerciseIds = new Set(lesson.exercises.map((e) => e.id));
  const lessonAttempts = attempts.filter((a) => lessonExerciseIds.has(a.exerciseId));

  const uniqueObjectiveCount = new Set(
    lessonAttempts.filter((a) => a.isObjective).map((a) => a.exerciseId),
  ).size;
  const uniqueInteractiveCount = new Set(
    lessonAttempts
      .filter(
        (a) => a.selfAssessed || a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
      )
      .map((a) => a.exerciseId),
  ).size;

  const guidedComplete =
    lesson.exercises.length > 0 &&
    uniqueObjectiveCount >= lesson.thresholds.guidedObjectiveAttemptsRequired &&
    uniqueInteractiveCount >= lesson.thresholds.guidedOpenEndedAttemptsRequired;

  const hasAttemptedChallenge = challenges.some(
    (c) => c.attemptsCount > 0 || c.status === 'attempted' || c.status === 'completed',
  );

  const hasReflection = reflections.length > 0;

  if (theoryComplete && guidedComplete && hasAttemptedChallenge && hasReflection) {
    return 'reviewing';
  }
  if (theoryComplete && guidedComplete && hasAttemptedChallenge) {
    return 'applied';
  }
  if (theoryComplete && guidedComplete) {
    return 'ready_to_apply';
  }
  if (theoryComplete) {
    return 'guided_practice';
  }
  if ((lessonProgress?.completedStageIds.length ?? 0) > 0 || (lessonProgress?.currentStageIndex ?? 0) > 0) {
    return 'learning';
  }
  return 'not_started';
}

export function buildProgressionSummary(params: {
  lesson: ProgressionLessonInput;
  lessonProgress?: LessonProgressRecord;
  attempts: ExerciseAttemptRecord[];
  sessions: PracticeSessionRecord[];
  challenges: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
  dailyActivity: DailyActivityRecord[];
}): ProgressionSummary {
  const { lesson, lessonProgress, attempts, sessions, challenges, reflections, dailyActivity } =
    params;

  const theoryStagesCompleted = lessonProgress?.completedStageIds.length ?? 0;
  const theoryStagesTotal = getLessonStageCount(lesson);
  const isTheoryComplete =
    theoryStagesTotal > 0 && theoryStagesCompleted >= lesson.thresholds.theoryStagesRequired;

  const objectiveAttemptsList = attempts.filter((a) => a.isObjective);
  const objectiveCorrect = objectiveAttemptsList.filter((a) => a.isCorrect === true).length;
  const objectiveTotal = objectiveAttemptsList.length;

  const openEndedAttempts = attempts.filter(
    (a) => a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
  ).length;

  const lessonExerciseIds = new Set(lesson.exercises.map((e) => e.id));
  const lessonAttempts = attempts.filter((a) => lessonExerciseIds.has(a.exerciseId));
  const guidedObjectiveUnique = new Set(
    lessonAttempts.filter((a) => a.isObjective).map((a) => a.exerciseId),
  ).size;
  const guidedInteractiveUnique = new Set(
    lessonAttempts
      .filter(
        (a) => a.selfAssessed || a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
      )
      .map((a) => a.exerciseId),
  ).size;

  const isGuidedPracticeComplete =
    lesson.exercises.length > 0 &&
    guidedObjectiveUnique >= lesson.thresholds.guidedObjectiveAttemptsRequired &&
    guidedInteractiveUnique >= lesson.thresholds.guidedOpenEndedAttemptsRequired;

  const realWorldAttempts = challenges.reduce((sum, c) => sum + c.attemptsCount, 0);
  const daysPractised = dailyActivity.filter(
    (d) => d.repetitions > 0 || d.sessionsCompleted > 0 || d.realWorldAttempts > 0,
  ).length;

  const lessonState = computeLessonState({
    lesson,
    lessonProgress,
    attempts,
    challenges,
    reflections,
  });

  let nextActionLabel = 'Start lesson';
  let nextActionRoute = `/learn/${lesson.id}`;

  switch (lessonState) {
    case 'not_started':
      nextActionLabel = 'Start lesson';
      nextActionRoute = `/learn/${lesson.id}`;
      break;
    case 'learning':
      nextActionLabel = 'Continue lesson';
      nextActionRoute = `/learn/${lesson.id}`;
      break;
    case 'guided_practice':
      nextActionLabel = objectiveTotal + openEndedAttempts > 0 ? 'Continue practice' : 'Start practice';
      nextActionRoute = `/practice/session?lessonId=${lesson.id}&filter=mixed&reps=${Math.min(5, lesson.exercises.length)}&mode=guided`;
      break;
    case 'ready_to_apply':
      nextActionLabel = 'Attempt challenge';
      nextActionRoute = '/challenges';
      break;
    case 'applied':
      nextActionLabel = 'Complete reflection';
      nextActionRoute = '/reflections/new';
      break;
    case 'reviewing':
      nextActionLabel = 'Practise again';
      nextActionRoute = '/practice';
      break;
  }

  // Weighted points strictly from verified user actions
  const points =
    attempts.length * 10 +
    objectiveCorrect * 5 +
    theoryStagesCompleted * 15 +
    realWorldAttempts * 30 +
    reflections.length * 25;

  const RANKS = [
    { min: 0, title: 'Beginner' },
    { min: 50, title: 'Observer' },
    { min: 140, title: 'Active Listener' },
    { min: 280, title: 'Engaging Conversationalist' },
    { min: 480, title: 'Skilled Communicator' },
    { min: 750, title: 'Conversation Explorer' },
  ];

  let rankIdx = 0;
  for (let i = 0; i < RANKS.length; i += 1) {
    if (points >= RANKS[i].min) rankIdx = i;
  }
  const currentRank = RANKS[rankIdx];
  const nextRank = RANKS[rankIdx + 1] ?? null;
  const progressToNextPct = nextRank
    ? Math.min(
        100,
        Math.round(((points - currentRank.min) / (nextRank.min - currentRank.min)) * 100),
      )
    : 100;

  const skillRank: SkillRankInfo = {
    rankTitle: currentRank.title,
    rankLevel: rankIdx + 1,
    nextRankTitle: nextRank?.title ?? null,
    progressToNextPct,
    points,
  };

  const detailCount = attempts.filter((a) => a.exerciseType === 'detail-identification').length;
  const branchingCount = attempts.filter(
    (a) => a.exerciseType === 'branching-conversation',
  ).length;

  const achievements: AchievementItem[] = [
    {
      id: 'first-thread',
      title: 'Curiosity Unlocked',
      description: 'Completed your first conversational practice repetition.',
      unlocked: attempts.length >= 1,
    },
    {
      id: 'read-between-lines',
      title: 'Read Between the Lines',
      description: 'Practised spotting hidden conversational details 3+ times.',
      unlocked: detailCount >= 3,
    },
    {
      id: 'beyond-small-talk',
      title: 'Beyond Small Talk',
      description: 'Completed all 5 lesson stages on follow-up questions.',
      unlocked: isTheoryComplete,
    },
    {
      id: 'good-listener',
      title: 'The Good Listener',
      description: 'Formulated 5+ open-ended or rapid-fire follow-up responses.',
      unlocked: openEndedAttempts >= 5,
    },
    {
      id: 'navigated-flow',
      title: 'Saved the Moment',
      description: 'Completed a multi-turn branching conversation.',
      unlocked: branchingCount >= 1,
    },
    {
      id: 'made-it-real',
      title: 'Into the Real World',
      description: 'Attempted a real-world challenge and logged a reflection.',
      unlocked: realWorldAttempts >= 1 && reflections.length >= 1,
    },
  ];

  const recentInsights: string[] = [];
  if (openEndedAttempts > 0) {
    recentInsights.push(
      `You formulated ${openEndedAttempts} open-ended follow-up ${openEndedAttempts === 1 ? 'response' : 'responses'}.`,
    );
  }
  if (objectiveTotal > 0) {
    const pct = Math.round((objectiveCorrect / objectiveTotal) * 100);
    recentInsights.push(
      `You spotted the most responsive choice ${pct}% of the time (${objectiveCorrect}/${objectiveTotal}).`,
    );
  }
  if (realWorldAttempts > 0) {
    recentInsights.push(
      `You took ${realWorldAttempts} ${realWorldAttempts === 1 ? 'step' : 'steps'} into real-world conversations.`,
    );
  }

  return {
    lessonState,
    theoryStagesCompleted,
    theoryStagesTotal,
    isTheoryComplete,
    guidedObjectiveAttempts: objectiveTotal,
    guidedOpenEndedAttempts: openEndedAttempts,
    isGuidedPracticeComplete,
    totalRepetitions: attempts.length,
    objectiveCorrect,
    objectiveTotal,
    sessionsCompleted: sessions.length,
    realWorldAttempts,
    reflectionsCompleted: reflections.length,
    daysPractised,
    nextActionLabel,
    nextActionRoute,
    skillRank,
    achievements,
    recentInsights,
  };
}

export interface LessonProgressSummary {
  lesson: ProgressionLessonInput;
  moduleId: string;
  state: LessonState;
  theoryStagesCompleted: number;
  theoryStagesTotal: number;
  isTheoryComplete: boolean;
  guidedObjectiveUnique: number;
  guidedObjectiveRequired: number;
  guidedInteractiveUnique: number;
  guidedInteractiveRequired: number;
  isGuidedPracticeComplete: boolean;
  isCompleted: boolean;
  attemptsCount: number;
  updatedAt: number;
}

export interface ModuleProgressSummary {
  module: ModuleDefinition;
  lessons: LessonProgressSummary[];
  completedLessonsCount: number;
  inProgressLessonsCount: number;
  totalLessonsCount: number;
  masteryCompletedCount: number;
  masteryTotalCount: number;
  isCompleted: boolean;
  attemptsCount: number;
}

export interface CurriculumProgressionSummary {
  modules: ModuleProgressSummary[];
  lessons: LessonProgressSummary[];
  totalLessonsCount: number;
  completedLessonsCount: number;
  overallLessonCompletionPct: number;
  totalModulesCount: number;
  completedModulesCount: number;
  focusLesson: ProgressionLessonInput | undefined;
}

export function isLessonCompletedState(state: LessonState): boolean {
  return state === 'ready_to_apply' || state === 'applied' || state === 'reviewing';
}

export function selectFocusLesson(
  lessonSummaries: LessonProgressSummary[],
): ProgressionLessonInput | undefined {
  if (lessonSummaries.length === 0) return undefined;

  // 1. Most recently updated in-progress lesson (learning or guided_practice)
  const inProgress = lessonSummaries
    .filter((l) => l.state === 'learning' || l.state === 'guided_practice')
    .sort((a, b) => b.updatedAt - a.updatedAt);
  if (inProgress.length > 0) {
    return inProgress[0].lesson;
  }

  // 2. First not-started lesson in curriculum order
  const nextNotStarted = lessonSummaries.find((l) => l.state === 'not_started');
  if (nextNotStarted) {
    return nextNotStarted.lesson;
  }

  // 3. Otherwise first lesson ready to apply / applied, or first lesson for review
  const readyOrApplied = lessonSummaries.find(
    (l) => l.state === 'ready_to_apply' || l.state === 'applied',
  );
  if (readyOrApplied) {
    return readyOrApplied.lesson;
  }

  return lessonSummaries[0].lesson;
}

export function buildCurriculumProgression(params: {
  modules: ModuleDefinition[];
  lessons: ProgressionLessonInput[];
  masteryScenarios: Array<MasteryScenario | MasteryScenarioMetadata>;
  allLessonProgress: LessonProgressRecord[];
  attempts: ExerciseAttemptRecord[];
  challenges: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
}): CurriculumProgressionSummary {
  const {
    modules,
    lessons,
    masteryScenarios,
    allLessonProgress,
    attempts,
    challenges,
    reflections,
  } = params;

  const progressByLessonId = new Map(allLessonProgress.map((p) => [p.lessonId, p]));
  const lessonById = new Map(lessons.map((l) => [l.id, l]));
  const attemptExerciseIdSet = new Set(attempts.map((a) => a.exerciseId));

  const lessonSummaries: LessonProgressSummary[] = [];
  const moduleSummaries: ModuleProgressSummary[] = [];

  for (const mod of modules) {
    const modLessons = mod.lessonIds
      .map((id) => lessonById.get(id))
      .filter((l): l is ProgressionLessonInput => Boolean(l));

    const modLessonSummaries: LessonProgressSummary[] = [];
    let modAttemptsCount = 0;

    for (const lesson of modLessons) {
      const lp = progressByLessonId.get(lesson.id);
      const lessonExIds = new Set(lesson.exercises.map((e) => e.id));
      const lessonAttempts = attempts.filter((a) => lessonExIds.has(a.exerciseId));
      const lessonChallenges = challenges.filter((c) => c.lessonId === lesson.id);
      const lessonReflections = reflections.filter((r) => r.lessonId === lesson.id);

      const state = computeLessonState({
        lesson,
        lessonProgress: lp,
        attempts: lessonAttempts,
        challenges: lessonChallenges,
        reflections: lessonReflections,
      });

      const theoryStagesCompleted = lp?.completedStageIds.length ?? 0;
      const theoryStagesTotal = getLessonStageCount(lesson);
      const isTheoryComplete =
        theoryStagesTotal > 0 && theoryStagesCompleted >= lesson.thresholds.theoryStagesRequired;

      const guidedObjectiveUnique = new Set(
        lessonAttempts.filter((a) => a.isObjective).map((a) => a.exerciseId),
      ).size;
      const guidedInteractiveUnique = new Set(
        lessonAttempts
          .filter(
            (a) =>
              a.selfAssessed || a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
          )
          .map((a) => a.exerciseId),
      ).size;

      const isGuidedPracticeComplete =
        lesson.exercises.length > 0 &&
        guidedObjectiveUnique >= lesson.thresholds.guidedObjectiveAttemptsRequired &&
        guidedInteractiveUnique >= lesson.thresholds.guidedOpenEndedAttemptsRequired;

      const lastAttemptAt = lessonAttempts.reduce((max, a) => Math.max(max, a.createdAt), 0);
      const updatedAt = Math.max(lp?.updatedAt ?? 0, lastAttemptAt);

      const summary: LessonProgressSummary = {
        lesson,
        moduleId: mod.id,
        state,
        theoryStagesCompleted,
        theoryStagesTotal,
        isTheoryComplete,
        guidedObjectiveUnique,
        guidedObjectiveRequired: lesson.thresholds.guidedObjectiveAttemptsRequired,
        guidedInteractiveUnique,
        guidedInteractiveRequired: lesson.thresholds.guidedOpenEndedAttemptsRequired,
        isGuidedPracticeComplete,
        isCompleted: isLessonCompletedState(state),
        attemptsCount: lessonAttempts.length,
        updatedAt,
      };

      modAttemptsCount += lessonAttempts.length;
      modLessonSummaries.push(summary);
      lessonSummaries.push(summary);
    }

    const modMastery = masteryScenarios.filter((sc) => (sc.moduleId ?? 'module-01') === mod.id);
    const masteryCompletedCount = modMastery.filter((sc) => attemptExerciseIdSet.has(sc.id)).length;

    const completedLessonsCount = modLessonSummaries.filter((l) => l.isCompleted).length;
    const inProgressLessonsCount = modLessonSummaries.filter(
      (l) => !l.isCompleted && l.state !== 'not_started',
    ).length;

    moduleSummaries.push({
      module: mod,
      lessons: modLessonSummaries,
      completedLessonsCount,
      inProgressLessonsCount,
      totalLessonsCount: modLessonSummaries.length,
      masteryCompletedCount,
      masteryTotalCount: modMastery.length,
      isCompleted:
        modLessonSummaries.length > 0 && completedLessonsCount === modLessonSummaries.length,
      attemptsCount: modAttemptsCount,
    });
  }

  const totalLessonsCount = lessonSummaries.length;
  const completedLessonsCount = lessonSummaries.filter((l) => l.isCompleted).length;
  const overallLessonCompletionPct =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;
  const completedModulesCount = moduleSummaries.filter((m) => m.isCompleted).length;

  return {
    modules: moduleSummaries,
    lessons: lessonSummaries,
    totalLessonsCount,
    completedLessonsCount,
    overallLessonCompletionPct,
    totalModulesCount: moduleSummaries.length,
    completedModulesCount,
    focusLesson: selectFocusLesson(lessonSummaries),
  };
}
