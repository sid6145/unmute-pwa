import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material';
import { createAppTheme } from '../../theme/createAppTheme';
import { ExerciseRenderer } from '../../components/ExerciseRenderer';
import {
  DEFAULT_CURRICULUM,
  LESSONS,
  auditCurriculumQuality,
  validateCurriculum,
  validateLessonContent,
} from '../../content/registry';
import {
  evaluateConversationBalance,
  evaluateFollowUpChoice,
  evaluatePerspectiveSwitch,
  getEffectiveSelfAssessmentCriteria,
  getPresentedOptions,
} from '../../engine/evaluation';
import type { Exercise, LessonDefinition } from '../../types/content';

const theme = createAppTheme('light', true);

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

describe('Phase A2.3 Educational Quality & Evaluation', () => {
  it('deterministically shuffles options per seed while respecting shuffleOptions: false', () => {
    const items = [
      { id: 'a', text: 'First' },
      { id: 'b', text: 'Second' },
      { id: 'c', text: 'Third' },
      { id: 'd', text: 'Fourth' },
    ];

    const run1 = getPresentedOptions(items, 'session-1:ex-1');
    const run2 = getPresentedOptions(items, 'session-1:ex-1');
    expect(run1.map((i) => i.id)).toEqual(run2.map((i) => i.id));

    // Across multiple distinct seeds, at least one order differs from the stored order
    const orders = new Set(
      ['s1', 's2', 's3', 's4', 's5', 's6'].map((s) =>
        getPresentedOptions(items, s)
          .map((i) => i.id)
          .join(','),
      ),
    );
    expect(orders.size).toBeGreaterThan(1);

    // Explicit opt-out preserves authored order
    const unshuffled = getPresentedOptions(items, 'session-1:ex-1', false);
    expect(unshuffled.map((i) => i.id)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('preserves option order in ExerciseRenderer across feedback reveal and bookmark toggles', async () => {
    const user = userEvent.setup();
    const exercise = LESSONS.find((l) => l.id === 'follow-up-questions')!.exercises.find(
      (e) => e.id === 'fup-02',
    )!;
    const onToggleSave = vi.fn();

    const { rerender } = renderWithTheme(
      <ExerciseRenderer
        exercise={exercise}
        isSaved={false}
        timerSeconds={0}
        shuffleSeed="stable-session:fup-02"
        onToggleSave={onToggleSave}
        onComplete={vi.fn()}
      />,
    );

    const getOptionTexts = () =>
      screen
        .getAllByRole('button')
        .map((el) => el.textContent ?? '')
        .filter(
          (txt) =>
            txt.length > 0 &&
            txt !== 'See how that lands' &&
            txt !== 'Continue',
        );

    const initialLabels = getOptionTexts();
    expect(initialLabels.length).toBe(4);

    // Rerender with isSaved=true (simulating Dexie live-query update)
    rerender(
      <ThemeProvider theme={theme}>
        <ExerciseRenderer
          exercise={exercise}
          isSaved={true}
          timerSeconds={0}
          shuffleSeed="stable-session:fup-02"
          onToggleSave={onToggleSave}
          onComplete={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(getOptionTexts()).toEqual(initialLabels);

    // Select an option and reveal feedback — order must remain identical
    await user.click(screen.getByRole('button', { name: initialLabels[0] }));
    await user.click(screen.getByRole('button', { name: 'See how that lands' }));
    expect(getOptionTexts()).toEqual(initialLabels);
  });

  it('supports partially-effective evaluation with persistedCorrect: null and limitation coaching', () => {
    const curFup02 = LESSONS.find((l) => l.id === 'power-of-curiosity')!.exercises.find(
      (e) => e.id === 'cur-fup-02',
    ) as Extract<Exercise, { type: 'follow-up-choice' }>;
    const partialRes = evaluateFollowUpChoice(curFup02, 'd');
    expect(partialRes.assessment).toBe('partially-effective');
    expect(partialRes.persistedCorrect).toBeNull();
    expect(partialRes.isCorrect).toBe(false);
    expect(partialRes.limitation).toBeTruthy();

    const l24Ex2 = LESSONS.find((l) => l.id === 'validation-without-agreement')!.exercises.find(
      (e) => e.id === 'l24-ex-2',
    ) as Extract<Exercise, { type: 'perspective-switch' }>;
    const partialPersp = evaluatePerspectiveSwitch(l24Ex2, 'opt-3');
    expect(partialPersp.assessment).toBe('partially-effective');
    expect(partialPersp.persistedCorrect).toBeNull();
    expect(partialPersp.limitation).toContain('boundary');

    const cb01 = LESSONS.find((l) => l.id === 'interview-trap')!.exercises.find(
      (e) => e.id === 'cb-01',
    ) as Extract<Exercise, { type: 'conversation-balance' }>;
    expect(evaluateConversationBalance(cb01, 'a').persistedCorrect).toBe(true);
    expect(evaluateConversationBalance(cb01, 'b').persistedCorrect).toBe(false);
  });

  it('uses lesson-specific and exercise-specific self-assessment criteria across lessons', () => {
    const lessonIds = [
      'follow-up-questions',
      'interview-trap',
      'connecting-the-dots',
      'making-people-feel-heard',
      'validation-without-agreement',
      'stop-trying-to-fix',
      'reading-the-room',
    ];

    const criteriaSets = lessonIds.map((id) => {
      const lesson = LESSONS.find((l) => l.id === id)!;
      expect(lesson.evaluationCriteria?.length).toBeGreaterThanOrEqual(3);
      return getEffectiveSelfAssessmentCriteria({ evaluationCriteria: undefined }, lesson.evaluationCriteria);
    });

    // Ensure Module 02 lessons do not fall back to Lesson 1.1 follow-up criteria
    expect(criteriaSets[4]).not.toEqual(criteriaSets[0]);
    expect(criteriaSets[5]).not.toEqual(criteriaSets[0]);

    // Exercise-level override takes precedence over lesson-level criteria
    const overridden = getEffectiveSelfAssessmentCriteria(
      { evaluationCriteria: ['Custom exercise check 1', 'Custom exercise check 2'] },
      criteriaSets[0],
    );
    expect(overridden).toEqual(['Custom exercise check 1', 'Custom exercise check 2']);
  });

  it('clearly labels free-text studio as personal reflection (never auto-graded)', async () => {
    const user = userEvent.setup();
    const openEx = LESSONS.find((l) => l.id === 'validation-without-agreement')!.exercises.find(
      (e) => e.type === 'open-ended',
    )!;
    const lesson = LESSONS.find((l) => l.id === 'validation-without-agreement')!;

    renderWithTheme(
      <ExerciseRenderer
        exercise={openEx}
        lessonCriteria={lesson.evaluationCriteria}
        isSaved={false}
        timerSeconds={0}
        onToggleSave={vi.fn()}
        onComplete={vi.fn()}
      />,
    );

    const input = screen.getByLabelText(/What would you say next\?/i);
    await user.type(input, 'asdf qwer 1234');
    await user.click(screen.getByRole('button', { name: 'See how that lands' }));

    expect(
      screen.getByText(/Personal reflection only — your typed response is never auto-graded\./i),
    ).toBeInTheDocument();
    // Renders Lesson 2.4 validation criteria instead of Lesson 1.1 criteria
    expect(screen.getByText(lesson.evaluationCriteria![0])).toBeInTheDocument();
  });

  it('passes curriculum validation and quality audit with zero structural errors and balanced MCQ stats', () => {
    const validation = validateCurriculum(DEFAULT_CURRICULUM);
    expect(validation.valid).toBe(true);
    expect(validation.errors).toEqual([]);

    const audit = auditCurriculumQuality(DEFAULT_CURRICULUM);
    expect(audit.structuralErrors).toEqual([]);
    expect(audit.stats.lessonsMissingCriteria).toBe(0);
    expect(audit.stats.partiallyEffectiveOptionCount).toBeGreaterThanOrEqual(2);
    expect(audit.stats.storedFirstCorrectPct).toBeLessThan(55);
    expect(audit.stats.storedLongestCorrectPct).toBeLessThan(55);
  });

  it('flags duplicate option IDs and missing option explanations in validateLessonContent', () => {
    const baseLesson = LESSONS[0];
    const brokenLesson: LessonDefinition = {
      ...baseLesson,
      evaluationCriteria: [],
      exercises: [
        {
          id: 'broken-fup',
          lessonId: baseLesson.id,
          type: 'follow-up-choice',
          contextTag: 'Test',
          difficulty: 'standard',
          speakerName: 'Test',
          statement: 'Hello',
          prompt: 'Pick one',
          options: [
            { id: 'dup', text: 'One', isCorrect: true, explanation: 'Good' },
            { id: 'dup', text: 'Two', isCorrect: false, explanation: '   ' },
          ],
        },
      ],
    };

    const res = validateLessonContent(brokenLesson);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('Duplicate option id "dup"'))).toBe(true);
    expect(res.errors.some((e) => e.includes('missing feedback/explanation'))).toBe(true);
    expect(res.errors.some((e) => e.includes('non-empty evaluationCriteria'))).toBe(true);
  });
});
