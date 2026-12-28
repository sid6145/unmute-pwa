import { describe, expect, it } from 'vitest';
import {
  getDefaultLesson,
  LESSONS,
  MASTERY_SCENARIOS,
  MODULE_01,
  validateLessonContent,
  validateMasteryScenarios,
} from '../../content/registry';

describe('Module 01 & Module 02 content integrity', () => {
  const lesson1 = getDefaultLesson();

  it('validates every lesson across Module 01 (1.1-1.6) and Module 02 (2.1-2.6)', () => {
    expect(LESSONS).toHaveLength(12);
    expect(MODULE_01.lessonIds).toHaveLength(6);

    for (const lesson of LESSONS) {
      const result = validateLessonContent(lesson);
      expect(result.errors, `Validation errors in ${lesson.id}`).toEqual([]);
      expect(result.valid).toBe(true);
    }
  });

  it('validates all 20 Module Mastery scenarios (8 in Module 01 + 12 in Module 02)', () => {
    expect(MASTERY_SCENARIOS).toHaveLength(20);
    const result = validateMasteryScenarios(MASTERY_SCENARIOS);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('preserves Lesson 1.1 minimum exercise bank counts per type', () => {
    const counts = lesson1.exercises.reduce<Record<string, number>>((acc, ex) => {
      acc[ex.type] = (acc[ex.type] ?? 0) + 1;
      return acc;
    }, {});

    expect(counts['classification']).toBeGreaterThanOrEqual(16);
    expect(counts['follow-up-choice']).toBeGreaterThanOrEqual(15);
    expect(counts['detail-identification']).toBeGreaterThanOrEqual(12);
    expect(counts['open-ended']).toBeGreaterThanOrEqual(20);
    expect(counts['rapid-fire']).toBeGreaterThanOrEqual(10);
    expect(counts['branching-conversation']).toBeGreaterThanOrEqual(3);
  });
});
