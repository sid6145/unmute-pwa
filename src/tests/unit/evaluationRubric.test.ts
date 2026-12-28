import { describe, expect, it } from 'vitest';
import {
  evaluateClassification,
  evaluateFollowUpChoice,
  getReflectionGuidance,
} from '../../engine/evaluation';
import { CLASSIFICATION_EXERCISES } from '../../content/lessons/follow-up-questions/classification';
import { FOLLOW_UP_CHOICE_EXERCISES } from '../../content/lessons/follow-up-questions/followUps';
import { INTERVIEW_TRAP_LESSON } from '../../content/lessons/interview-trap/lesson';
import { POWER_OF_CURIOSITY_LESSON } from '../../content/lessons/power-of-curiosity/lesson';
import { GOING_DEEPER_LESSON } from '../../content/lessons/going-deeper/lesson';
import { SAVING_DYING_CONVERSATION_LESSON } from '../../content/lessons/saving-dying-conversation/lesson';
import { MODULE_01_MASTERY_SCENARIOS } from '../../content/lessons/module-mastery/scenarios';

/**
 * 20 Deterministic Evaluation & Behavioral Boundary Test Cases (Part 19).
 * Note: UNMUTE is a 100% offline PWA with no live LLM API; these verify deterministic
 * rubric choices, boundary protection, and coaching guidance.
 */
describe('Module 01 Deterministic Evaluation & Boundary Cases (20 cases)', () => {
  it('1-4: Evaluates question classification across all four types with non-shaming explanations', () => {
    const intro = evaluateClassification(CLASSIFICATION_EXERCISES[0], 'introductory');
    const mirror = evaluateClassification(CLASSIFICATION_EXERCISES[1], 'mirror');
    const followUp = evaluateClassification(CLASSIFICATION_EXERCISES[2], 'follow-up');
    const switchWrong = evaluateClassification(CLASSIFICATION_EXERCISES[2], 'topic-switching');

    expect(intro.isCorrect).toBe(true);
    expect(mirror.isCorrect).toBe(true);
    expect(followUp.isCorrect).toBe(true);
    expect(switchWrong.isCorrect).toBe(false);
    expect(switchWrong.explanation).not.toMatch(/wrong answer/i);
  });

  it('5-7: Rewards relevant follow-ups and flags abrupt topic shifts', () => {
    const good = evaluateFollowUpChoice(FOLLOW_UP_CHOICE_EXERCISES[0], 'b');
    const abrupt = evaluateFollowUpChoice(FOLLOW_UP_CHOICE_EXERCISES[0], 'a');
    const selfFocus = evaluateFollowUpChoice(FOLLOW_UP_CHOICE_EXERCISES[0], 'd');

    expect(good.isCorrect).toBe(true);
    expect(abrupt.isCorrect).toBe(false);
    expect(selfFocus.isCorrect).toBe(false);
  });

  it('8-9: Accepts considerate closed questions for consent & checking comfort (Lesson 1.2)', () => {
    const consentEx = POWER_OF_CURIOSITY_LESSON.exercises.find(
      (e) => e.id === 'cur-fup-01',
    );
    expect(consentEx?.type).toBe('follow-up-choice');
    if (consentEx?.type === 'follow-up-choice') {
      const res = evaluateFollowUpChoice(consentEx, 'a');
      expect(res.isCorrect).toBe(true);
    }
  });

  it('10-12: Rewards statements without questions & penalises interview/hijacking turns (Lesson 1.3)', () => {
    const noQuestionEx = INTERVIEW_TRAP_LESSON.exercises.find((e) => e.id === 'cb-03');
    const hijackEx = INTERVIEW_TRAP_LESSON.exercises.find((e) => e.id === 'cb-02');
    expect(noQuestionEx?.type).toBe('conversation-balance');
    expect(hijackEx?.type).toBe('conversation-balance');

    if (noQuestionEx?.type === 'conversation-balance') {
      expect(noQuestionEx.options.find((o) => o.id === 'a')?.isBalanced).toBe(true);
      expect(noQuestionEx.options.find((o) => o.id === 'c')?.isBalanced).toBe(false);
    }
    if (hijackEx?.type === 'conversation-balance') {
      expect(hijackEx.options.find((o) => o.id === 'b')?.isBalanced).toBe(false);
    }
  });

  it('13-15: Protects personal boundaries and accepts lighter pivots (Lesson 1.4)', () => {
    const boundaryEx = GOING_DEEPER_LESSON.exercises.find((e) => e.id === 'deep-fup-01');
    expect(boundaryEx?.type).toBe('follow-up-choice');
    if (boundaryEx?.type === 'follow-up-choice') {
      expect(evaluateFollowUpChoice(boundaryEx, 'a').isCorrect).toBe(true);
      expect(evaluateFollowUpChoice(boundaryEx, 'b').isCorrect).toBe(false);
      expect(evaluateFollowUpChoice(boundaryEx, 'c').isCorrect).toBe(false);
    }
  });

  it('16-17: Treats graceful exits as effective and rejects pushing past disengagement (Lesson 1.6)', () => {
    const exitEx = SAVING_DYING_CONVERSATION_LESSON.exercises.find((e) => e.id === 'res-02');
    expect(exitEx?.type).toBe('conversation-rescue');
    if (exitEx?.type === 'conversation-rescue') {
      expect(exitEx.options.find((o) => o.id === 'a')?.isEffective).toBe(true);
      expect(exitEx.options.find((o) => o.id === 'b')?.isEffective).toBe(false);
    }
  });

  it('18-20: Provides deterministic coaching guidance for obstacles and Mastery unavailable-person exit', () => {
    expect(getReflectionGuidance('could_not_think_of_question').recommendedPracticeFilter).toBe(
      'detail-identification',
    );
    expect(getReflectionGuidance('asked_too_many_questions').recommendedPracticeFilter).toBe(
      'branching-conversation',
    );
    const unavailable = MODULE_01_MASTERY_SCENARIOS.find(
      (s) => s.id === 'mastery-h-unavailable',
    );
    expect(unavailable?.nodes['h1'].choices?.find((c) => c.id === 'h1-c1')?.quality).toBe(
      'strong',
    );
  });
});
