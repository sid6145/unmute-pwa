import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_CURRICULUM,
  LESSONS,
  MASTERY_SCENARIOS,
  MODULES,
} from '../../content/registry';
import {
  DEFAULT_CURRICULUM_INDEX,
  LESSON_METADATA,
  MASTERY_METADATA,
  MODULES as INDEX_MODULES,
} from '../../content/curriculumIndex';
import {
  clearContentLoaderCache,
  getRegisteredLessonLoaderIds,
  getRegisteredMasteryLoaderModuleIds,
  loadExercisesByIds,
  loadLesson,
  loadMasteryScenariosByModule,
} from '../../content/contentLoader';
import { db } from '../../database/db';
import {
  recordExerciseAttempt,
  recoverMissingReviewStates,
} from '../../database/repositories/trainingRepo';

describe('Phase A2.4 Performance, Metadata Separation & Lazy Loading', () => {
  beforeEach(async () => {
    clearContentLoaderCache();
    await db.exerciseAttempts.clear();
    await db.reviewState.clear();
  });

  it('keeps curriculumIndex 100% synchronized with canonical registry without full lesson payloads', () => {
    expect(INDEX_MODULES).toEqual(MODULES);
    expect(LESSON_METADATA.map((l) => l.id)).toEqual(LESSONS.map((l) => l.id));
    expect(MASTERY_METADATA.map((m) => m.id)).toEqual(MASTERY_SCENARIOS.map((m) => m.id));

    for (const canonical of LESSONS) {
      const meta = LESSON_METADATA.find((l) => l.id === canonical.id)!;
      expect(meta).toBeDefined();
      expect(meta.moduleId).toBe(canonical.moduleId);
      expect(meta.stageCount).toBe(canonical.stages.length);
      expect(meta.thresholds).toEqual(canonical.thresholds);
      expect(meta.exercises.map((e) => e.id)).toEqual(canonical.exercises.map((e) => e.id));
      expect(meta.exercises.map((e) => e.type)).toEqual(canonical.exercises.map((e) => e.type));
      // Ensure heavy payloads are excluded from lightweight index
      expect('stages' in meta).toBe(false);
      expect('workedExamples' in meta).toBe(false);
      expect('counterexamples' in meta).toBe(false);
    }

    for (const sc of DEFAULT_CURRICULUM.masteryScenarios) {
      const meta = MASTERY_METADATA.find((m) => m.id === sc.id)!;
      expect(meta).toBeDefined();
      expect('nodes' in meta).toBe(false);
    }
  });

  it('registers loaders for every lesson and mastery module and loads on demand', async () => {
    const loaderIds = getRegisteredLessonLoaderIds();
    for (const lesson of LESSON_METADATA) {
      expect(loaderIds).toContain(lesson.id);
    }

    const masteryModIds = getRegisteredMasteryLoaderModuleIds();
    for (const mod of INDEX_MODULES) {
      expect(masteryModIds).toContain(mod.id);
    }

    // Deduplicates concurrent loads
    const [a, b] = await Promise.all([
      loadLesson('power-of-curiosity'),
      loadLesson('power-of-curiosity'),
    ]);
    expect(a).toBe(b);
    expect(a.stages.length).toBeGreaterThan(0);

    // Loads cross-module exercises selectively
    const crossMap = await loadExercisesByIds(['fup-02', 'l24-ex-1']);
    expect(crossMap.get('fup-02')?.lesson.id).toBe('follow-up-questions');
    expect(crossMap.get('l24-ex-1')?.lesson.id).toBe('validation-without-agreement');

    // Loads mastery scenarios by module
    const m2Scenarios = await loadMasteryScenariosByModule('module-02');
    expect(m2Scenarios.length).toBe(12);

    // Unknown identifiers reject cleanly
    await expect(loadLesson('non-existent-lesson')).rejects.toThrow(/Unknown lessonId/);
    await expect(loadMasteryScenariosByModule('module-99')).rejects.toThrow(/Unknown mastery moduleId/);
  });

  it('fast-paths recoverMissingReviewStates when no states are missing and still repairs missing ones', async () => {
    await recordExerciseAttempt({
      id: 'att-fast-1',
      sessionId: 'sess-a24-1',
      exerciseId: 'fup-02',
      exerciseType: 'follow-up-choice',
      isObjective: true,
      isCorrect: true,
      selfAssessed: false,
      markedDifficult: false,
      createdAt: 1700000000000,
    });

    // Already synced -> 0 repairs
    const cleanRun = await recoverMissingReviewStates();
    expect(cleanRun).toEqual({ repairedCount: 0, removedCorruptEmptyKey: false });

    // Remove reviewState to simulate legacy missing record
    await db.reviewState.delete('fup-02');
    const repairRun = await recoverMissingReviewStates();
    expect(repairRun).toEqual({ repairedCount: 1, removedCorruptEmptyKey: false });
    const restored = await db.reviewState.get('fup-02');
    expect(restored?.exerciseId).toBe('fup-02');
    expect(restored?.seenCount).toBe(1);

    // Verify DEFAULT_CURRICULUM_INDEX is non-empty
    expect(DEFAULT_CURRICULUM_INDEX.lessons.length).toBe(12);
  });
});
