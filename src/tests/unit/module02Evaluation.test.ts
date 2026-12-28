import { describe, expect, it } from 'vitest';
import {
  LESSONS,
  MASTERY_SCENARIOS,
  MODULE_02,
} from '../../content/registry';

describe('Module 02 — Emotional Intelligence & Listening verification (20 checks)', () => {
  const mod2Lessons = LESSONS.filter((l) => l.moduleId === 'module-02');
  const mod2Scenarios = MASTERY_SCENARIOS.filter((s) => s.moduleId === 'module-02');

  it('01. registers Module 02 with 6 lessons (2.1 through 2.6)', () => {
    expect(MODULE_02.id).toBe('module-02');
    expect(mod2Lessons).toHaveLength(6);
    expect(mod2Lessons.map((l) => l.lessonNumber)).toEqual([
      '2.1',
      '2.2',
      '2.3',
      '2.4',
      '2.5',
      '2.6',
    ]);
  });

  it('02. registers all 12 Module 02 Mastery scenarios (2.7)', () => {
    expect(mod2Scenarios).toHaveLength(12);
    expect(mod2Scenarios.every((s) => Boolean(s.hiddenPerspective))).toBe(true);
  });

  it('03. every Module 02 lesson includes verified sources and real-world challenges', () => {
    for (const lesson of mod2Lessons) {
      expect(lesson.sources.length).toBeGreaterThanOrEqual(1);
      expect(lesson.challenges.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('04. avoids prohibited pseudoscientific claims across all Module 02 text', () => {
    const corpus = JSON.stringify({ mod2Lessons, mod2Scenarios }).toLowerCase();
    expect(corpus).not.toContain('93 percent');
    expect(corpus).not.toContain('93%');
    expect(corpus).not.toContain('crossed arms always indicate');
    expect(corpus).not.toContain('looking away means');
    expect(corpus).not.toContain('validation always calms');
    expect(corpus).not.toContain('men always want solutions');
  });

  it('05. Lesson 2.1 teaches Observe -> Interpret -> Check without mind-reading', () => {
    const l21 = mod2Lessons.find((l) => l.id === 'reading-between-lines')!;
    expect(l21.exercises.some((e) => e.type === 'message-explorer')).toBe(true);
    expect((l21.keyTakeaway ?? '').toLowerCase()).toContain('hypothesis');
  });

  it('06. Lesson 2.1 includes positive emotional cues (5K achievement)', () => {
    const l21 = mod2Lessons.find((l) => l.id === 'reading-between-lines')!;
    expect(JSON.stringify(l21)).toContain('five kilometres');
  });

  it('07. Lesson 2.2 includes reflection-rewrite mechanic and double-sided reflection', () => {
    const l22 = mod2Lessons.find((l) => l.id === 'making-people-feel-heard')!;
    expect(l22.exercises.some((e) => e.type === 'reflection-rewrite')).toBe(true);
    expect(JSON.stringify(l22)).toContain('Double-sided reflection');
  });

  it('08. Lesson 2.3 includes emotion-explorer with Insufficient information support', () => {
    const l23 = mod2Lessons.find((l) => l.id === 'naming-the-feeling')!;
    const explorer = l23.exercises.find((e) => e.type === 'emotion-explorer');
    expect(explorer?.type === 'emotion-explorer' && explorer.allowInsufficientInfo).toBe(true);
  });

  it('09. Lesson 2.3 includes handling a correction gracefully', () => {
    const l23 = mod2Lessons.find((l) => l.id === 'naming-the-feeling')!;
    expect(JSON.stringify(l23).toLowerCase()).toContain('correction');
  });

  it('10. Lesson 2.4 teaches validation without agreement and keeps personal boundaries', () => {
    const l24 = mod2Lessons.find((l) => l.id === 'validation-without-agreement')!;
    expect(l24.exercises.some((e) => e.type === 'perspective-switch')).toBe(true);
    expect((l24.keyTakeaway ?? '').toLowerCase()).toContain('you are right about everything');
  });

  it('11. Lesson 2.5 teaches support matching without banning helpful advice', () => {
    const l25 = mod2Lessons.find((l) => l.id === 'stop-trying-to-fix')!;
    expect(l25.exercises.some((e) => e.type === 'support-simulator')).toBe(true);
    expect(JSON.stringify(l25)).toContain('advice is not universally unwanted');
  });

  it('12. Lesson 2.6 teaches social-context calibration across 3 distinct environments', () => {
    const l26 = mod2Lessons.find((l) => l.id === 'reading-the-room')!;
    const ctx = l26.exercises.find((e) => e.type === 'social-context');
    expect(ctx?.type === 'social-context' && ctx.environments.length).toBe(3);
  });

  it('13. Lesson 2.1 message-explorer separates explicit facts from possible cues', () => {
    const l21 = mod2Lessons.find((l) => l.id === 'reading-between-lines')!;
    const ex = l21.exercises.find((e) => e.type === 'message-explorer');
    expect(ex?.type === 'message-explorer').toBe(true);
    if (ex?.type === 'message-explorer') {
      expect(ex.cues.some((c) => c.cueType === 'explicit-fact')).toBe(true);
      expect(ex.cues.some((c) => c.cueType === 'possible-cue')).toBe(true);
      expect(ex.unknowns.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('14. Lesson 2.2 reflection-rewrite contrasts weak acknowledgment with strong reflections', () => {
    const l22 = mod2Lessons.find((l) => l.id === 'making-people-feel-heard')!;
    const ex = l22.exercises.find((e) => e.type === 'reflection-rewrite');
    expect(ex?.type === 'reflection-rewrite').toBe(true);
    if (ex?.type === 'reflection-rewrite') {
      expect(ex.weakReflection.length).toBeGreaterThan(0);
      expect(ex.strongReflections.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('15. Lesson 2.4 perspective-switch distinguishes balanced validation from defensive or fake agreement', () => {
    const l24 = mod2Lessons.find((l) => l.id === 'validation-without-agreement')!;
    const ex = l24.exercises.find((e) => e.type === 'perspective-switch');
    expect(ex?.type === 'perspective-switch').toBe(true);
    if (ex?.type === 'perspective-switch') {
      expect(ex.options.some((o) => o.isBalancedValidation)).toBe(true);
      expect(ex.options.some((o) => !o.isBalancedValidation)).toBe(true);
    }
  });

  it('16. Lesson 2.5 support-simulator shifts from listening check to practical help when requested', () => {
    const l25 = mod2Lessons.find((l) => l.id === 'stop-trying-to-fix')!;
    const ex = l25.exercises.find((e) => e.type === 'support-simulator');
    expect(ex?.type === 'support-simulator').toBe(true);
    if (ex?.type === 'support-simulator') {
      expect(ex.turns).toHaveLength(2);
      expect(ex.turns.every((t) => t.choices.some((c) => c.isMatched))).toBe(true);
    }
  });

  it('17. Lesson 2.6 social-context provides both appropriate and inappropriate responses per setting', () => {
    const l26 = mod2Lessons.find((l) => l.id === 'reading-the-room')!;
    const ex = l26.exercises.find((e) => e.type === 'social-context');
    expect(ex?.type === 'social-context').toBe(true);
    if (ex?.type === 'social-context') {
      expect(
        ex.environments.every((env) => env.appropriateResponse && env.inappropriateResponse),
      ).toBe(true);
    }
  });

  it('18. Mastery Scenario 2I tests accepting an incorrect assumption', () => {
    const sc = mod2Scenarios.find((s) => s.id === 'm2-incorrect-assumption')!;
    expect(sc).toBeDefined();
    expect(sc.skillsTested).toContain('Accepting corrections');
  });

  it('19. Mastery Scenario 2K tests giving practical help when explicitly asked', () => {
    const sc = mod2Scenarios.find((s) => s.id === 'm2-practical-help')!;
    expect(sc).toBeDefined();
    expect(sc.hiddenPerspective?.explicitlyCommunicated.join(' ')).toContain('tackle first');
  });

  it('20. Mastery Scenario 2L tests maintaining a personal boundary warmly', () => {
    const sc = mod2Scenarios.find((s) => s.id === 'm2-personal-boundary')!;
    expect(sc).toBeDefined();
    expect(sc.skillsTested).toContain('Maintaining boundaries');
  });
});
