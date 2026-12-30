import type { ExerciseType } from './content';

export type ThemePreference = 'light' | 'dark' | 'system';

export type DailyDurationMinutes = 5 | 10 | 15 | 20;

export interface DailyTrainingActivity {
  exerciseId: string;
  role: 'warm-up' | 'review' | 'focus' | 'new-application' | 'mixed-challenge';
  skillIds: string[];
  reasonLabel: string;
  estimatedMinutes: number;
}

export interface DailyTrainingPlan {
  id: string;
  localDate: string;
  targetMinutes: DailyDurationMinutes;
  estimatedMinutes: number;
  focusSkillIds: string[];
  activities: DailyTrainingActivity[];
  completedExerciseIds: string[];
  status: 'not-started' | 'in-progress' | 'completed';
  createdAt: number;
  updatedAt: number;
}

export interface UserPreferences {
  id: 'default';
  preferredName: string;
  theme: ThemePreference;
  reducedMotion: boolean;
  defaultRepetitions: number;
  defaultTimerSeconds: 0 | 5 | 10 | 15;
  lowEnergyMode: boolean;
  preferredDailyMinutes?: DailyDurationMinutes;
  dailyPlan?: DailyTrainingPlan;
  updatedAt: number;
}

export type LessonState =
  | 'not_started'
  | 'learning'
  | 'guided_practice'
  | 'ready_to_apply'
  | 'applied'
  | 'reviewing';

export interface LessonProgressRecord {
  lessonId: string;
  contentVersion: string;
  state: LessonState;
  completedStageIds: string[];
  currentStageIndex: number;
  guidedCompletedExerciseIds: string[];
  updatedAt: number;
}

export interface ActiveSessionRecord {
  id: 'current';
  mode: 'lesson-theory' | 'lesson-guided' | 'practice' | 'mixed' | 'daily';
  lessonId: string;
  exerciseTypeFilter?: ExerciseType | 'mixed' | 'mistakes' | 'saved';
  queueIds: string[];
  currentIndex: number;
  completedIds: string[];
  incorrectIds: string[];
  timerSeconds: 0 | 5 | 10 | 15;
  isLowEnergy: boolean;
  startedAt: number;
  updatedAt: number;
}

export interface PracticeSessionRecord {
  id: string;
  lessonId: string;
  mode: 'guided' | 'independent' | 'low-energy' | 'mixed' | 'daily';
  exerciseFilter: string;
  totalRepetitions: number;
  completedRepetitions: number;
  objectiveCorrect: number;
  objectiveTotal: number;
  selfAssessedCount: number;
  markedDifficultCount: number;
  incorrectExerciseIds: string[];
  startedAt: number;
  completedAt: number;
}

export interface ExerciseAttemptRecord {
  id: string;
  sessionId: string;
  exerciseId: string;
  exerciseType: ExerciseType;
  isObjective: boolean;
  isCorrect: boolean | null;
  selfAssessed: boolean;
  markedDifficult: boolean;
  assisted?: boolean;
  skillIds?: string[];
  userNote?: string;
  createdAt: number;
}

export interface ExerciseReviewStateRecord {
  exerciseId: string;
  intervalIndex: number;
  nextReviewAt: number;
  lastPractisedAt: number;
  incorrectCount: number;
  difficultCount: number;
  seenCount: number;
}

export interface SavedExerciseRecord {
  exerciseId: string;
  savedAt: number;
}

export type ChallengeStatus =
  | 'not_started'
  | 'active'
  | 'attempted'
  | 'completed'
  | 'skipped';

export interface ChallengeProgressRecord {
  challengeId: string;
  lessonId: string;
  status: ChallengeStatus;
  attemptsCount: number;
  privateNote: string;
  updatedAt: number;
}

export type ReflectionObstacle =
  | 'none'
  | 'could_not_think_of_question'
  | 'asked_too_many_questions'
  | 'too_nervous_to_speak'
  | 'other_person_seemed_busy'
  | 'unsure_when_to_switch_topic';

export interface ReflectionRecord {
  id: string;
  challengeId: string;
  lessonId: string;
  whatHappened: string;
  detailNoticed: string;
  responseUsed: string;
  difficultyRating: 1 | 2 | 3 | 4 | 5;
  selectedObstacle: ReflectionObstacle;
  nextTimeNote: string;
  createdAt: number;
  updatedAt: number;
}

export interface DailyActivityRecord {
  date: string; // YYYY-MM-DD local
  repetitions: number;
  sessionsCompleted: number;
  realWorldAttempts: number;
}

export interface UnmuteBackupPayload {
  schemaVersion: number;
  appVersion: string;
  exportedAt: string;
  data: {
    preferences: UserPreferences[];
    lessonProgress: LessonProgressRecord[];
    practiceSessions: PracticeSessionRecord[];
    exerciseAttempts: ExerciseAttemptRecord[];
    reviewState: ExerciseReviewStateRecord[];
    savedExercises: SavedExerciseRecord[];
    challengeProgress: ChallengeProgressRecord[];
    reflections: ReflectionRecord[];
    dailyActivity: DailyActivityRecord[];
  };
}
