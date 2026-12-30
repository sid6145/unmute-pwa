import { getLocalDateKey } from '../database/db';
import type { RealWorldChallenge, SkillCategory } from '../types/content';
import type {
  ChallengeProgressRecord,
  DailyActivityRecord,
  ExerciseAttemptRecord,
  PracticeSessionRecord,
  ReflectionRecord,
} from '../types/persistence';
import type { SkillPracticeSummary } from './skillAnalytics';

const DAY_MS = 24 * 60 * 60 * 1000;

function parseLocalDateKey(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1).getTime();
}

export interface ConsistencySummary {
  activeDaysCount: number;
  currentStreakDays: number;
  longestStreakDays: number;
  sessionsThisWeek: number;
  distinctExercisesThisWeek: number;
}

export function computeConsistencySummary(params: {
  dailyActivity: DailyActivityRecord[];
  practiceSessions: PracticeSessionRecord[];
  attempts: ExerciseAttemptRecord[];
  now?: number;
}): ConsistencySummary {
  const now = params.now ?? Date.now();
  const todayKey = getLocalDateKey(new Date(now));
  const yesterdayKey = getLocalDateKey(new Date(now - DAY_MS));

  const activeSet = new Set<string>();
  for (const d of params.dailyActivity) {
    if (d.repetitions > 0 || d.sessionsCompleted > 0 || d.realWorldAttempts > 0) {
      activeSet.add(d.date);
    }
  }

  const sortedDates = Array.from(activeSet).sort();
  let longestStreakDays = 0;
  let run = 0;
  let prevMs: number | null = null;

  for (const dateKey of sortedDates) {
    const ms = parseLocalDateKey(dateKey);
    if (prevMs !== null && Math.round((ms - prevMs) / DAY_MS) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreakDays) longestStreakDays = run;
    prevMs = ms;
  }

  let currentStreakDays = 0;
  let cursorMs = activeSet.has(todayKey)
    ? parseLocalDateKey(todayKey)
    : activeSet.has(yesterdayKey)
      ? parseLocalDateKey(yesterdayKey)
      : null;

  while (cursorMs !== null) {
    const key = getLocalDateKey(new Date(cursorMs));
    if (!activeSet.has(key)) break;
    currentStreakDays += 1;
    cursorMs -= DAY_MS;
  }

  const weekAgo = now - 7 * DAY_MS;
  const sessionsThisWeek = params.practiceSessions.filter(
    (s) => s.completedAt >= weekAgo,
  ).length;
  const distinctExercisesThisWeek = new Set(
    params.attempts.filter((a) => a.createdAt >= weekAgo).map((a) => a.exerciseId),
  ).size;

  return {
    activeDaysCount: activeSet.size,
    currentStreakDays,
    longestStreakDays,
    sessionsThisWeek,
    distinctExercisesThisWeek,
  };
}

export interface WeeklyLearningSummary {
  activeDaysThisWeek: number;
  sessionsThisWeek: number;
  distinctExercisesThisWeek: number;
  skillsPractisedNames: string[];
  missionsCompletedThisWeek: number;
  reflectionsThisWeek: number;
  summaryText: string;
}

export function buildWeeklySummary(params: {
  dailyActivity: DailyActivityRecord[];
  practiceSessions: PracticeSessionRecord[];
  attempts: ExerciseAttemptRecord[];
  challengeProgress: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
  skillSummaries: SkillPracticeSummary[];
  now?: number;
}): WeeklyLearningSummary {
  const now = params.now ?? Date.now();
  const weekAgo = now - 7 * DAY_MS;
  const weekAgoKey = getLocalDateKey(new Date(weekAgo));

  const activeDaysThisWeek = params.dailyActivity.filter(
    (d) =>
      d.date >= weekAgoKey &&
      (d.repetitions > 0 || d.sessionsCompleted > 0 || d.realWorldAttempts > 0),
  ).length;

  const sessionsThisWeek = params.practiceSessions.filter(
    (s) => s.completedAt >= weekAgo,
  ).length;

  const recentExerciseIds = new Set(
    params.attempts.filter((a) => a.createdAt >= weekAgo).map((a) => a.exerciseId),
  );

  const skillsPractisedNames = params.skillSummaries
    .filter((s) => s.lastPractisedAt !== undefined && s.lastPractisedAt >= weekAgo)
    .map((s) => s.skill.name);

  const missionsCompletedThisWeek = params.challengeProgress.filter(
    (c) => c.status === 'completed' && c.updatedAt >= weekAgo,
  ).length;

  const reflectionsThisWeek = params.reflections.filter(
    (r) => r.createdAt >= weekAgo,
  ).length;

  let summaryText =
    'Complete a quick exercise or daily session this week to build your weekly summary.';
  if (recentExerciseIds.size > 0 || reflectionsThisWeek > 0 || missionsCompletedThisWeek > 0) {
    const skillPart =
      skillsPractisedNames.length > 0
        ? ` focusing on ${skillsPractisedNames.slice(0, 2).join(' and ')}`
        : '';
    summaryText = `You practised ${recentExerciseIds.size} distinct ${
      recentExerciseIds.size === 1 ? 'activity' : 'activities'
    } across ${Math.max(1, activeDaysThisWeek)} ${
      Math.max(1, activeDaysThisWeek) === 1 ? 'day' : 'days'
    } this week${skillPart}.`;
  }

  return {
    activeDaysThisWeek,
    sessionsThisWeek,
    distinctExercisesThisWeek: recentExerciseIds.size,
    skillsPractisedNames,
    missionsCompletedThisWeek,
    reflectionsThisWeek,
    summaryText,
  };
}

export interface CuratedAchievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function evaluateCuratedAchievements(params: {
  attempts: ExerciseAttemptRecord[];
  practiceSessions: PracticeSessionRecord[];
  challengeProgress: ChallengeProgressRecord[];
  reflections: ReflectionRecord[];
  consistency: ConsistencySummary;
  skillSummaries: SkillPracticeSummary[];
}): CuratedAchievement[] {
  const threadingCount =
    params.skillSummaries.find((s) => s.skillId === 'conversational-threading')
      ?.distinctExercisesPractised ?? 0;
  const listeningCount =
    params.skillSummaries.find((s) => s.skillId === 'reflective-listening')
      ?.distinctExercisesPractised ?? 0;
  const hasMixedOrDaily = params.practiceSessions.some(
    (s) => s.mode === 'mixed' || s.mode === 'daily',
  );
  const hasMastery = params.skillSummaries.some(
    (s) => s.distinctScenariosCompleted >= 1,
  );
  const hasRealWorld =
    params.challengeProgress.some(
      (c) => c.status === 'completed' || c.attemptsCount > 0,
    ) || params.reflections.length > 0;

  return [
    {
      id: 'first-conversation',
      title: 'The First Conversation',
      description: 'Completed your initial conversational practice exercise.',
      unlocked: params.attempts.length >= 1,
    },
    {
      id: 'curious-mind',
      title: 'Curious Mind',
      description: 'Practised 3+ distinct conversational threading exercises.',
      unlocked: threadingCount >= 3,
    },
    {
      id: 'the-good-listener',
      title: 'The Good Listener',
      description: 'Practised 2+ distinct reflective listening exercises.',
      unlocked: listeningCount >= 2,
    },
    {
      id: 'beyond-the-lesson',
      title: 'Beyond the Lesson',
      description: 'Completed a Mixed Practice or Daily Training session.',
      unlocked: hasMixedOrDaily,
    },
    {
      id: 'mastery-explorer',
      title: 'Conversation Explorer',
      description: 'Completed a multi-turn Mastery Challenge scenario.',
      unlocked: hasMastery,
    },
    {
      id: 'consistent-practice',
      title: 'Consistent Practice',
      description: 'Practised meaningfully on 3+ distinct calendar days.',
      unlocked: params.consistency.activeDaysCount >= 3,
    },
    {
      id: 'into-the-real-world',
      title: 'Into the Real World',
      description: 'Tried a real-world mission or logged a conversation reflection.',
      unlocked: hasRealWorld,
    },
  ];
}

export function recommendMissions(params: {
  challenges: RealWorldChallenge[];
  challengeProgress: ChallengeProgressRecord[];
  skillSummaries: SkillPracticeSummary[];
  limit?: number;
}): RealWorldChallenge[] {
  const limit = params.limit ?? 2;
  const progressById = new Map(
    params.challengeProgress.map((c) => [c.challengeId, c]),
  );

  // Build lesson -> priority boost based on limited/developing skills
  const lessonBoost = new Map<string, number>();
  for (const s of params.skillSummaries) {
    const boost =
      s.evidenceStatus === 'limited-evidence'
        ? 30
        : s.evidenceStatus === 'developing'
          ? 20
          : s.evidenceStatus === 'not-practised'
            ? 10
            : 5;
    for (const lid of s.associatedLessonIds) {
      lessonBoost.set(lid, Math.max(lessonBoost.get(lid) ?? 0, boost));
    }
  }

  return [...params.challenges]
    .filter((ch) => progressById.get(ch.id)?.status !== 'completed')
    .sort((a, b) => {
      const sa = progressById.get(a.id)?.status ?? 'not_started';
      const sb = progressById.get(b.id)?.status ?? 'not_started';
      const statusScore = (st: string) =>
        st === 'active' ? 40 : st === 'not_started' ? 20 : st === 'skipped' ? -50 : 0;
      const scoreA = statusScore(sa) + (lessonBoost.get(a.lessonId) ?? 0);
      const scoreB = statusScore(sb) + (lessonBoost.get(b.lessonId) ?? 0);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.id.localeCompare(b.id);
    })
    .slice(0, limit);
}

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  'conversational-flow': 'Conversational Flow',
  'emotional-listening': 'Emotional Intelligence & Listening',
};

export function groupSkillsByCategory(
  skillSummaries: SkillPracticeSummary[],
): Array<{
  category: SkillCategory;
  label: string;
  items: SkillPracticeSummary[];
}> {
  const map = new Map<SkillCategory, SkillPracticeSummary[]>();
  for (const item of skillSummaries) {
    const list = map.get(item.skill.category) ?? [];
    list.push(item);
    map.set(item.skill.category, list);
  }
  return Array.from(map.entries()).map(([category, items]) => ({
    category,
    label: SKILL_CATEGORY_LABELS[category] ?? category,
    items,
  }));
}
