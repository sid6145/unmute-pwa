import type { LessonDefinition } from '../types/content';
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
  lesson: LessonDefinition;
  lessonProgress?: LessonProgressRecord;
  attempts: ExerciseAttemptRecord[];
  challenges: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
}): LessonState {
  const { lesson, lessonProgress, attempts, challenges, reflections } = params;

  const theoryComplete =
    (lessonProgress?.completedStageIds.length ?? 0) >= lesson.thresholds.theoryStagesRequired;

  const objectiveAttempts = attempts.filter((a) => a.isObjective).length;
  const openEndedAttempts = attempts.filter(
    (a) => a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
  ).length;

  const guidedComplete =
    objectiveAttempts >= lesson.thresholds.guidedObjectiveAttemptsRequired &&
    openEndedAttempts >= lesson.thresholds.guidedOpenEndedAttemptsRequired;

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
  lesson: LessonDefinition;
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
  const theoryStagesTotal = lesson.stages.length;
  const isTheoryComplete = theoryStagesCompleted >= lesson.thresholds.theoryStagesRequired;

  const objectiveAttemptsList = attempts.filter((a) => a.isObjective);
  const objectiveCorrect = objectiveAttemptsList.filter((a) => a.isCorrect === true).length;
  const objectiveTotal = objectiveAttemptsList.length;

  const openEndedAttempts = attempts.filter(
    (a) => a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire',
  ).length;

  const isGuidedPracticeComplete =
    objectiveTotal >= lesson.thresholds.guidedObjectiveAttemptsRequired &&
    openEndedAttempts >= lesson.thresholds.guidedOpenEndedAttemptsRequired;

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
  let nextActionRoute = '/learn';

  switch (lessonState) {
    case 'not_started':
      nextActionLabel = 'Start lesson';
      nextActionRoute = '/learn';
      break;
    case 'learning':
      nextActionLabel = 'Continue lesson';
      nextActionRoute = '/learn';
      break;
    case 'guided_practice':
      nextActionLabel = objectiveTotal + openEndedAttempts > 0 ? 'Continue practice' : 'Start practice';
      nextActionRoute = '/practice';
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
