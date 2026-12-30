import type { SkillCategory } from '../types/content';
import type { PracticeRecommendation, AdaptiveRecommendationInput } from './adaptiveLearning';
import { recommendPractice } from './adaptiveLearning';
import type { SkillPracticeSummary } from './skillAnalytics';

export type MixedPracticeLength = 'quick' | 'standard' | 'extended';
export type MixedChallengeLevel = 'adaptive' | 'standard' | 'challenging';

export const MIXED_LENGTH_COUNTS: Record<MixedPracticeLength, number> = {
  quick: 4,
  standard: 6,
  extended: 10,
};

export interface MixedPracticeSessionConfig {
  moduleId?: string;
  skillCategory?: SkillCategory;
  length: MixedPracticeLength;
  challengeLevel: MixedChallengeLevel;
}

export interface MixedPracticeSessionPlan {
  recommendations: PracticeRecommendation[];
  selectedIds: string[];
  skillsCovered: string[];
  mechanicCount: number;
  isCrossModule: boolean;
}

export function buildMixedPracticeSession(
  input: Omit<AdaptiveRecommendationInput, 'count'> & {
    config: MixedPracticeSessionConfig;
  },
): MixedPracticeSessionPlan {
  const { config, skillSummaries, ...rest } = input;
  const targetCount = MIXED_LENGTH_COUNTS[config.length];

  // Fetch ranked candidate pool from B2; when cross-module, pool from each module so no single module crowds out others
  const poolResult = recommendPractice({
    ...rest,
    skillSummaries,
    moduleId: config.moduleId,
    count: 20,
  });

  let candidates = poolResult.recommendations;
  if (!config.moduleId && !poolResult.isNewLearnerProfile && rest.curriculum.modules.length > 1) {
    const perMod = rest.curriculum.modules.flatMap((mod) =>
      recommendPractice({
        ...rest,
        skillSummaries,
        moduleId: mod.id,
        count: 10,
      }).recommendations,
    );
    const byId = new Map<string, PracticeRecommendation>();
    for (const item of [...candidates, ...perMod]) {
      const existing = byId.get(item.exerciseId);
      if (!existing || item.priority > existing.priority) {
        byId.set(item.exerciseId, item);
      }
    }
    candidates = Array.from(byId.values()).sort((a, b) => b.priority - a.priority);
  }

  const skillCategoryById = new Map<string, SkillCategory>(
    skillSummaries.map((s: SkillPracticeSummary) => [s.skillId, s.skill.category]),
  );

  if (config.skillCategory) {
    const filtered = candidates.filter((c) =>
      c.skillIds.some((sid) => skillCategoryById.get(sid) === config.skillCategory),
    );
    if (filtered.length > 0) {
      candidates = filtered;
    }
  }

  if (config.challengeLevel === 'standard') {
    const std = candidates.filter((c) => c.difficulty === 'standard');
    if (std.length > 0) candidates = std;
  } else if (config.challengeLevel === 'challenging') {
    const chal = candidates.filter((c) => c.difficulty === 'challenging');
    if (chal.length > 0) candidates = chal;
  }

  // Enforce mechanic variety: avoid picking more than 2 of the exact same exerciseType when alternatives exist
  const selected: PracticeRecommendation[] = [];
  const typeCounts = new Map<string, number>();
  const moduleCounts = new Map<string, number>();
  const remaining = [...candidates];

  while (selected.length < targetCount && remaining.length > 0) {
    let bestIdx = 0;
    let bestScore = -Infinity;

    for (let i = 0; i < remaining.length; i += 1) {
      const c = remaining[i];
      const tCount = typeCounts.get(c.exerciseType) ?? 0;
      const mCount = moduleCounts.get(c.moduleId) ?? 0;
      // Penalize repeated exerciseType strongly; balance across modules when multiple modules are in pool
      const mPenalty = mCount >= 2 ? mCount * 300 : mCount * 25;
      const score = c.priority - tCount * 120 - mPenalty;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const chosen = remaining.splice(bestIdx, 1)[0];
    selected.push(chosen);
    typeCounts.set(chosen.exerciseType, (typeCounts.get(chosen.exerciseType) ?? 0) + 1);
    moduleCounts.set(chosen.moduleId, (moduleCounts.get(chosen.moduleId) ?? 0) + 1);
  }

  const skillsCovered = Array.from(new Set(selected.flatMap((s) => s.skillIds)));
  const mechanicCount = new Set(selected.map((s) => s.exerciseType)).size;
  const isCrossModule = new Set(selected.map((s) => s.moduleId)).size > 1;

  return {
    recommendations: selected,
    selectedIds: selected.map((s) => s.exerciseId),
    skillsCovered,
    mechanicCount,
    isCrossModule,
  };
}
