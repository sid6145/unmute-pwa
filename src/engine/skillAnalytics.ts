import type {
  CurriculumIndexData,
  ExerciseIndexEntry,
  ExerciseSkillAssociation,
  LessonDefinition,
  LessonMetadata,
  MasteryScenario,
  MasteryScenarioMetadata,
  ModuleDefinition,
  SkillDefinition,
} from '../types/content';
import type {
  ExerciseAttemptRecord,
  ExerciseReviewStateRecord,
  ReflectionRecord,
} from '../types/persistence';
import { FOUNDATIONAL_SKILLS, getSkillDefinition } from '../content/skills';
import {
  resolveExerciseSkillAssociations,
  resolveLessonSkillIds,
  resolveMasteryScenarioSkillIds,
} from '../content/skillMappings';
import { isExerciseDueForReview } from './reviewSchedule';

export type SkillEvidenceStatus =
  | 'not-practised'
  | 'limited-evidence'
  | 'developing'
  | 'consistent-in-practice';

export const SKILL_EVIDENCE_LABELS: Record<SkillEvidenceStatus, string> = {
  'not-practised': 'Not practised yet',
  'limited-evidence': 'Limited practice evidence',
  developing: 'Developing',
  'consistent-in-practice': 'Consistent in completed practice',
};

export interface SkillPracticeSummary {
  skillId: string;
  skill: SkillDefinition;

  // Content inventory (for curriculum-imbalance-aware coverage)
  availableExerciseCount: number;
  availableStructuredCount: number;
  availableScenarioCount: number;
  associatedLessonIds: string[];
  associatedExerciseIds: string[];

  // Learner practice coverage
  distinctExercisesPractised: number;
  distinctStructuredExercises: number;
  distinctSelfAssessedExercises: number;
  distinctPracticeOnlyExercises: number;
  distinctScenariosCompleted: number;
  coveragePct: number;

  // Attempt & evidence counts
  totalRelevantAttempts: number;
  structuredEvidenceCount: number;
  selfAssessedEvidenceCount: number;
  practiceOnlyEvidenceCount: number;
  scenarioEvidenceCount: number;
  reflectionEvidenceCount: number;

  // Structured performance (only populated when distinctStructuredExercises >= 2)
  structuredCorrectCount: number;
  structuredPartialCount: number;
  structuredIncorrectCount: number;
  structuredPerformancePct?: number;

  // Assistance tracking (historical missing data stays unknown)
  assistedAttemptCount: number;
  unassistedAttemptCount: number;
  unknownAssistanceAttemptCount: number;

  // Phase B2 readiness signals
  markedDifficultCount: number;
  dueReviewsCount: number;
  lastPractisedAt?: number;
  daysSinceLastPractised?: number;

  evidenceStatus: SkillEvidenceStatus;
  evidenceStatusLabel: string;
}

export interface SkillAnalyticsCurriculum {
  modules: ModuleDefinition[];
  lessons: Array<LessonDefinition | LessonMetadata>;
  masteryScenarios: Array<MasteryScenario | MasteryScenarioMetadata>;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function getSkillsForExercise(
  exerciseId: string,
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData,
): ExerciseSkillAssociation[] {
  for (const lesson of curriculum.lessons) {
    const ex = lesson.exercises.find((e) => e.id === exerciseId);
    if (ex) {
      return resolveExerciseSkillAssociations(ex as ExerciseIndexEntry);
    }
  }
  return [];
}

export function getSkillsForLesson(
  lessonId: string,
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData,
  skills: SkillDefinition[] = FOUNDATIONAL_SKILLS,
): SkillDefinition[] {
  const lesson = curriculum.lessons.find((l) => l.id === lessonId);
  if (!lesson) return [];
  const ids = resolveLessonSkillIds(lesson);
  return ids
    .map((id) => getSkillDefinition(id, skills))
    .filter((s): s is SkillDefinition => Boolean(s));
}

export function buildSkillPracticeSummaries(params: {
  skills?: SkillDefinition[];
  curriculum: SkillAnalyticsCurriculum | CurriculumIndexData;
  attempts: ExerciseAttemptRecord[];
  reviewStates?: ExerciseReviewStateRecord[];
  reflections?: ReflectionRecord[];
  now?: number;
}): SkillPracticeSummary[] {
  const {
    skills = FOUNDATIONAL_SKILLS,
    curriculum,
    attempts,
    reviewStates = [],
    reflections = [],
    now = Date.now(),
  } = params;

  // Index exercises and scenarios by ID once (O(E + S))
  const exerciseSkillMap = new Map<string, ExerciseSkillAssociation[]>();
  const lessonSkillMap = new Map<string, string[]>();
  for (const lesson of curriculum.lessons) {
    lessonSkillMap.set(lesson.id, resolveLessonSkillIds(lesson));
    for (const ex of lesson.exercises) {
      exerciseSkillMap.set(ex.id, resolveExerciseSkillAssociations(ex as ExerciseIndexEntry));
    }
  }

  const scenarioSkillMap = new Map<string, string[]>();
  for (const sc of curriculum.masteryScenarios) {
    scenarioSkillMap.set(sc.id, resolveMasteryScenarioSkillIds(sc));
  }

  const dueReviewExerciseIds = new Set(
    reviewStates.filter((r) => isExerciseDueForReview(r, now)).map((r) => r.exerciseId),
  );

  // Build per-skill accumulators
  interface SkillAcc {
    availableExerciseIds: Set<string>;
    availableStructuredIds: Set<string>;
    availableScenarioIds: Set<string>;
    associatedLessonIds: Set<string>;
    relevantAttempts: ExerciseAttemptRecord[];
    // Latest structured attempt per distinct exercise
    latestStructuredByEx: Map<string, ExerciseAttemptRecord>;
    distinctAllEx: Set<string>;
    distinctSelfAssessedEx: Set<string>;
    distinctPracticeOnlyEx: Set<string>;
    distinctScenarios: Set<string>;
    reflectionCount: number;
  }

  const accMap = new Map<string, SkillAcc>();
  for (const sk of skills) {
    accMap.set(sk.id, {
      availableExerciseIds: new Set(),
      availableStructuredIds: new Set(),
      availableScenarioIds: new Set(),
      associatedLessonIds: new Set(sk.lessonIds),
      relevantAttempts: [],
      latestStructuredByEx: new Map(),
      distinctAllEx: new Set(),
      distinctSelfAssessedEx: new Set(),
      distinctPracticeOnlyEx: new Set(),
      distinctScenarios: new Set(),
      reflectionCount: 0,
    });
  }

  // Populate curriculum inventory
  for (const lesson of curriculum.lessons) {
    const lSkills = lessonSkillMap.get(lesson.id) ?? [];
    for (const sid of lSkills) {
      accMap.get(sid)?.associatedLessonIds.add(lesson.id);
    }
    for (const ex of lesson.exercises) {
      const assocs = exerciseSkillMap.get(ex.id) ?? [];
      for (const a of assocs) {
        const acc = accMap.get(a.skillId);
        if (!acc) continue;
        acc.availableExerciseIds.add(ex.id);
        if (a.evidenceType === 'structured-assessment') {
          acc.availableStructuredIds.add(ex.id);
        }
      }
    }
  }

  for (const sc of curriculum.masteryScenarios) {
    const sSkills = scenarioSkillMap.get(sc.id) ?? [];
    for (const sid of sSkills) {
      accMap.get(sid)?.availableScenarioIds.add(sc.id);
    }
  }

  // Process attempts chronologically so latest structured attempt per exercise is deterministic
  const sortedAttempts = [...attempts].sort((a, b) => a.createdAt - b.createdAt);
  for (const att of sortedAttempts) {
    const scSkills = scenarioSkillMap.get(att.exerciseId);
    if (scSkills) {
      for (const sid of scSkills) {
        const acc = accMap.get(sid);
        if (!acc) continue;
        acc.relevantAttempts.push(att);
        acc.distinctScenarios.add(att.exerciseId);
      }
      continue;
    }

    const assocs = exerciseSkillMap.get(att.exerciseId);
    if (assocs && assocs.length > 0) {
      for (const a of assocs) {
        const acc = accMap.get(a.skillId);
        if (!acc) continue;
        acc.relevantAttempts.push(att);
        acc.distinctAllEx.add(att.exerciseId);
        if (a.evidenceType === 'structured-assessment' && att.isObjective) {
          acc.latestStructuredByEx.set(att.exerciseId, att);
        } else if (a.evidenceType === 'self-assessment') {
          acc.distinctSelfAssessedEx.add(att.exerciseId);
        } else {
          acc.distinctPracticeOnlyEx.add(att.exerciseId);
        }
      }
    } else if (att.skillIds && att.skillIds.length > 0) {
      // Fallback for attempts carrying explicit skillIds
      for (const sid of att.skillIds) {
        const acc = accMap.get(sid);
        if (!acc) continue;
        acc.relevantAttempts.push(att);
        acc.distinctAllEx.add(att.exerciseId);
        if (att.isObjective) {
          acc.latestStructuredByEx.set(att.exerciseId, att);
        } else if (att.selfAssessed) {
          acc.distinctSelfAssessedEx.add(att.exerciseId);
        }
      }
    }
  }

  // Process real-world reflections (mapped via lessonId -> primary lesson skill)
  for (const ref of reflections) {
    const lSkills = lessonSkillMap.get(ref.lessonId) ?? [];
    if (lSkills.length > 0) {
      const primaryAcc = accMap.get(lSkills[0]);
      if (primaryAcc) primaryAcc.reflectionCount += 1;
    }
  }

  return skills.map((skill) => {
    const acc = accMap.get(skill.id)!;
    const availableExerciseCount = acc.availableExerciseIds.size;
    const availableStructuredCount = acc.availableStructuredIds.size;
    const availableScenarioCount = acc.availableScenarioIds.size;

    const distinctExercisesPractised = acc.distinctAllEx.size;
    const distinctStructuredExercises = acc.latestStructuredByEx.size;
    const distinctSelfAssessedExercises = acc.distinctSelfAssessedEx.size;
    const distinctPracticeOnlyExercises = acc.distinctPracticeOnlyEx.size;
    const distinctScenariosCompleted = acc.distinctScenarios.size;

    const coveragePct =
      availableExerciseCount > 0
        ? Math.round((distinctExercisesPractised / availableExerciseCount) * 100)
        : 0;

    let structuredCorrectCount = 0;
    let structuredPartialCount = 0;
    let structuredIncorrectCount = 0;
    for (const latest of acc.latestStructuredByEx.values()) {
      if (latest.isCorrect === true) structuredCorrectCount += 1;
      else if (latest.isCorrect === null) structuredPartialCount += 1;
      else structuredIncorrectCount += 1;
    }

    // Never compute a structured percentage from fewer than 2 distinct structured exercises
    const structuredPerformancePct =
      distinctStructuredExercises >= 2
        ? Math.round(
            ((structuredCorrectCount + 0.5 * structuredPartialCount) /
              distinctStructuredExercises) *
              100,
          )
        : undefined;

    let assistedAttemptCount = 0;
    let unassistedAttemptCount = 0;
    let unknownAssistanceAttemptCount = 0;
    let markedDifficultCount = 0;
    let lastPractisedAt: number | undefined;

    for (const att of acc.relevantAttempts) {
      if (att.assisted === true) assistedAttemptCount += 1;
      else if (att.assisted === false) unassistedAttemptCount += 1;
      else unknownAssistanceAttemptCount += 1;

      if (att.markedDifficult) markedDifficultCount += 1;
      if (lastPractisedAt === undefined || att.createdAt > lastPractisedAt) {
        lastPractisedAt = att.createdAt;
      }
    }

    let dueReviewsCount = 0;
    for (const exId of acc.availableExerciseIds) {
      if (dueReviewExerciseIds.has(exId)) dueReviewsCount += 1;
    }

    const totalRelevantAttempts = acc.relevantAttempts.length;
    const evidenceUnits = distinctExercisesPractised + distinctScenariosCompleted;

    let evidenceStatus: SkillEvidenceStatus = 'not-practised';
    if (totalRelevantAttempts === 0 && acc.reflectionCount === 0) {
      evidenceStatus = 'not-practised';
    } else if (evidenceUnits < 3) {
      evidenceStatus = 'limited-evidence';
    } else if (
      distinctStructuredExercises >= 2 &&
      structuredPerformancePct !== undefined &&
      structuredPerformancePct >= 75
    ) {
      evidenceStatus = 'consistent-in-practice';
    } else {
      evidenceStatus = 'developing';
    }

    return {
      skillId: skill.id,
      skill,
      availableExerciseCount,
      availableStructuredCount,
      availableScenarioCount,
      associatedLessonIds: Array.from(acc.associatedLessonIds),
      associatedExerciseIds: Array.from(acc.availableExerciseIds),
      distinctExercisesPractised,
      distinctStructuredExercises,
      distinctSelfAssessedExercises,
      distinctPracticeOnlyExercises,
      distinctScenariosCompleted,
      coveragePct,
      totalRelevantAttempts,
      structuredEvidenceCount: distinctStructuredExercises,
      selfAssessedEvidenceCount: distinctSelfAssessedExercises,
      practiceOnlyEvidenceCount: distinctPracticeOnlyExercises,
      scenarioEvidenceCount: distinctScenariosCompleted,
      reflectionEvidenceCount: acc.reflectionCount,
      structuredCorrectCount,
      structuredPartialCount,
      structuredIncorrectCount,
      structuredPerformancePct,
      assistedAttemptCount,
      unassistedAttemptCount,
      unknownAssistanceAttemptCount,
      markedDifficultCount,
      dueReviewsCount,
      lastPractisedAt,
      daysSinceLastPractised:
        lastPractisedAt !== undefined
          ? Math.max(0, Math.floor((now - lastPractisedAt) / DAY_MS))
          : undefined,
      evidenceStatus,
      evidenceStatusLabel: SKILL_EVIDENCE_LABELS[evidenceStatus],
    };
  });
}

export function getSkillPracticeSummary(
  skillId: string,
  params: Omit<Parameters<typeof buildSkillPracticeSummaries>[0], 'skills'>,
): SkillPracticeSummary | undefined {
  const skill = getSkillDefinition(skillId);
  if (!skill) return undefined;
  return buildSkillPracticeSummaries({ ...params, skills: [skill] })[0];
}
