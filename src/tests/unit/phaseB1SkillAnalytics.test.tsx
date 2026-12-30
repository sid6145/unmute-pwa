import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CURRICULUM,
  validateCurriculumSkills,
} from '../../content/registry';
import { DEFAULT_CURRICULUM_INDEX } from '../../content/curriculumIndex';
import {
  FOUNDATIONAL_SKILLS,
  getAllSkills,
  getSkillDefinition,
  isValidSkillId,
} from '../../content/skills';
import {
  buildSkillPracticeSummaries,
  getSkillPracticeSummary,
  getSkillsForExercise,
  getSkillsForLesson,
} from '../../engine/skillAnalytics';
import type { ExerciseAttemptRecord, ReflectionRecord } from '../../types/persistence';

describe('Phase B1 — Canonical Skill Model & Learning Analytics', () => {
  describe('Skill Registry & Content Validation', () => {
    it('defines 12 unique foundational skills and validates all 12 lessons, 126 exercises, and 20 mastery scenarios', () => {
      const skills = getAllSkills();
      expect(skills).toHaveLength(12);
      const ids = new Set(skills.map((s) => s.id));
      expect(ids.size).toBe(12);

      const res = validateCurriculumSkills(DEFAULT_CURRICULUM, FOUNDATIONAL_SKILLS, {
        requireAllMapped: true,
      });
      expect(res.valid).toBe(true);
      expect(res.errors).toEqual([]);
    });

    it('resolves skills for lessons and exercises from lightweight DEFAULT_CURRICULUM_INDEX', () => {
      const l1Skills = getSkillsForLesson('follow-up-questions', DEFAULT_CURRICULUM_INDEX);
      expect(l1Skills.map((s) => s.id)).toContain('conversational-threading');

      const exAssocs = getSkillsForExercise('l24-ex-2', DEFAULT_CURRICULUM_INDEX);
      expect(exAssocs.map((a) => a.skillId)).toContain('emotional-validation');
      expect(exAssocs.map((a) => a.skillId)).toContain('contextual-awareness');

      expect(getSkillDefinition('non-existent-skill')).toBeUndefined();
      expect(isValidSkillId('emotional-validation')).toBe(true);
      expect(isValidSkillId('non-existent-skill')).toBe(false);
    });
  });

  describe('Analytics Rules, Evidence Separation & Honesty', () => {
    it('returns not-practised and no fabricated scores for a new learner', () => {
      const summaries = buildSkillPracticeSummaries({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts: [],
      });
      expect(summaries).toHaveLength(12);
      for (const s of summaries) {
        expect(s.evidenceStatus).toBe('not-practised');
        expect(s.evidenceStatusLabel).toBe('Not practised yet');
        expect(s.structuredPerformancePct).toBeUndefined();
        expect(s.distinctExercisesPractised).toBe(0);
        expect(s.coveragePct).toBe(0);
      }
    });

    it('never shows a structured percentage after a single MCQ attempt', () => {
      const attempts: ExerciseAttemptRecord[] = [
        {
          id: 'a1',
          sessionId: 's1',
          exerciseId: 'fup-01',
          exerciseType: 'follow-up-choice',
          isObjective: true,
          isCorrect: true,
          selfAssessed: false,
          markedDifficult: false,
          createdAt: 1000,
        },
      ];
      const summary = getSkillPracticeSummary('conversational-threading', {
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts,
      })!;
      expect(summary.distinctStructuredExercises).toBe(1);
      expect(summary.structuredPerformancePct).toBeUndefined();
      expect(summary.evidenceStatus).toBe('limited-evidence');
    });

    it('prevents repeated attempts on the same exercise from inflating distinct coverage or structured counts', () => {
      const attempts: ExerciseAttemptRecord[] = Array.from({ length: 15 }, (_, i) => ({
        id: `rep-${i}`,
        sessionId: `s-${i}`,
        exerciseId: 'fup-01',
        exerciseType: 'follow-up-choice',
        isObjective: true,
        isCorrect: true,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: 1000 + i * 1000,
      }));
      const summary = getSkillPracticeSummary('conversational-threading', {
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts,
      })!;
      expect(summary.totalRelevantAttempts).toBe(15);
      expect(summary.distinctExercisesPractised).toBe(1);
      expect(summary.distinctStructuredExercises).toBe(1);
      expect(summary.structuredPerformancePct).toBeUndefined();
      expect(summary.evidenceStatus).toBe('limited-evidence');
    });

    it('keeps self-assessed and reflection evidence separate from structuredPerformancePct, and preserves unknown historical assistance', () => {
      const attempts: ExerciseAttemptRecord[] = [
        // 3 self-assessed free-text exercises for reflective-listening (2.2)
        {
          id: 'sa-1',
          sessionId: 's1',
          exerciseId: 'l22-ex-1',
          exerciseType: 'reflection-rewrite',
          isObjective: false,
          isCorrect: null,
          selfAssessed: true,
          markedDifficult: false,
          createdAt: 1000,
        },
        {
          id: 'sa-2',
          sessionId: 's1',
          exerciseId: 'l22-ex-2',
          exerciseType: 'reflection-rewrite',
          isObjective: false,
          isCorrect: null,
          selfAssessed: true,
          markedDifficult: false,
          createdAt: 2000,
        },
        {
          id: 'sa-3',
          sessionId: 's1',
          exerciseId: 'l22-ex-3',
          exerciseType: 'reflection-rewrite',
          isObjective: false,
          isCorrect: null,
          selfAssessed: true,
          markedDifficult: false,
          createdAt: 3000,
        },
      ];
      const reflections: ReflectionRecord[] = [
        {
          id: 'ref-1',
          challengeId: 'ch-1',
          lessonId: 'making-people-feel-heard',
          whatHappened: 'Listened to a friend.',
          detailNoticed: 'Tone',
          responseUsed: 'Reflected back',
          difficultyRating: 3,
          selectedObstacle: 'none',
          nextTimeNote: '',
          createdAt: 4000,
          updatedAt: 4000,
        },
      ];
      const summary = getSkillPracticeSummary('reflective-listening', {
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts,
        reflections,
      })!;
      expect(summary.distinctSelfAssessedExercises).toBe(3);
      expect(summary.reflectionEvidenceCount).toBe(1);
      expect(summary.structuredPerformancePct).toBeUndefined();
      expect(summary.evidenceStatus).toBe('developing');
      // Historical attempts with undefined `assisted` stay unknown, never assumed unassisted
      expect(summary.unknownAssistanceAttemptCount).toBe(3);
      expect(summary.unassistedAttemptCount).toBe(0);
    });

    it('handles partially-effective objective answers (isCorrect: null), mastery scenario capping, and module isolation', () => {
      const attempts: ExerciseAttemptRecord[] = [
        {
          id: 'obj-1',
          sessionId: 's1',
          exerciseId: 'l24-ex-1',
          exerciseType: 'perspective-switch',
          isObjective: true,
          isCorrect: true,
          selfAssessed: false,
          markedDifficult: false,
          assisted: false,
          createdAt: 1000,
        },
        {
          id: 'obj-2',
          sessionId: 's1',
          exerciseId: 'l24-ex-2',
          exerciseType: 'perspective-switch',
          isObjective: true,
          isCorrect: null, // partially-effective
          selfAssessed: false,
          markedDifficult: false,
          assisted: true,
          createdAt: 2000,
        },
        // Repeated completions of same mastery scenario count at most once
        {
          id: 'sc-1',
          sessionId: 'mastery-1',
          exerciseId: 'm2-personal-boundary',
          exerciseType: 'branching-conversation',
          isObjective: false,
          isCorrect: null,
          selfAssessed: true,
          markedDifficult: false,
          createdAt: 3000,
        },
        {
          id: 'sc-2',
          sessionId: 'mastery-2',
          exerciseId: 'm2-personal-boundary',
          exerciseType: 'branching-conversation',
          isObjective: false,
          isCorrect: null,
          selfAssessed: true,
          markedDifficult: false,
          createdAt: 4000,
        },
      ];

      const valSummary = getSkillPracticeSummary('emotional-validation', {
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts,
      })!;
      expect(valSummary.distinctStructuredExercises).toBe(2);
      expect(valSummary.structuredCorrectCount).toBe(1);
      expect(valSummary.structuredPartialCount).toBe(1);
      expect(valSummary.structuredPerformancePct).toBe(75); // (1 + 0.5) / 2 = 75%
      expect(valSummary.distinctScenariosCompleted).toBe(1);
      expect(valSummary.assistedAttemptCount).toBe(1);
      expect(valSummary.unassistedAttemptCount).toBe(1);
      expect(valSummary.evidenceStatus).toBe('consistent-in-practice');

      // Module 01 skills remain completely untouched
      const m1Summary = getSkillPracticeSummary('conversational-threading', {
        curriculum: DEFAULT_CURRICULUM_INDEX,
        attempts,
      })!;
      expect(m1Summary.evidenceStatus).toBe('not-practised');
      expect(m1Summary.totalRelevantAttempts).toBe(0);
    });
  });
});
