import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material';
import { createAppTheme } from '../../theme/createAppTheme';
import { ExerciseRenderer } from '../../components/ExerciseRenderer';
import { CLASSIFICATION_EXERCISES } from '../../content/lessons/follow-up-questions/classification';
import { OPEN_ENDED_EXERCISES } from '../../content/lessons/follow-up-questions/openEnded';
import { DETAIL_IDENTIFICATION_EXERCISES } from '../../content/lessons/follow-up-questions/detailIdentification';

const theme = createAppTheme('light', true);

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

describe('ExerciseRenderer component', () => {
  it('renders classification exercise and gives explanatory feedback without shaming', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const exercise = CLASSIFICATION_EXERCISES[1];

    renderWithTheme(
      <ExerciseRenderer
        exercise={exercise}
        isSaved={false}
        timerSeconds={0}
        onToggleSave={vi.fn()}
        onComplete={onComplete}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Topic-switching' }));
    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(screen.getByRole('status')).toHaveTextContent(/Another way to look at it: Mirror/i);
    expect(screen.getByRole('status')).not.toHaveTextContent(/Wrong answer/i);

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        exerciseId: exercise.id,
        isObjective: true,
        isCorrect: false,
      }),
    );
  });

  it('supports conversational studio response, Opportunity Discovery, layered coaching, and self-check', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const exercise = OPEN_ENDED_EXERCISES[0];

    renderWithTheme(
      <ExerciseRenderer
        exercise={exercise}
        isSaved={false}
        timerSeconds={0}
        onToggleSave={vi.fn()}
        onComplete={onComplete}
      />,
    );

    const input = screen.getByLabelText(/What would you say next\?/i);
    await user.type(input, 'What made you delete them this week?');
    await user.click(screen.getByRole('button', { name: 'See how that lands' }));

    expect(
      screen.getByText(/Conversational opportunities hidden in their message/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Different ways to take this/i)).toBeInTheDocument();
    expect(screen.getByText('Quick self-check')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Complete repetition' }));
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        exerciseId: exercise.id,
        isObjective: false,
        isCorrect: null,
        selfAssessed: true,
        userNote: 'What made you delete them this week?',
      }),
    );
  });

  it('allows selecting details in detail-identification exercise', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const exercise = DETAIL_IDENTIFICATION_EXERCISES[0];

    renderWithTheme(
      <ExerciseRenderer
        exercise={exercise}
        isSaved={false}
        timerSeconds={0}
        onToggleSave={vi.fn()}
        onComplete={onComplete}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Italian food' }));
    await user.click(screen.getByRole('button', { name: 'See what you picked up' }));

    expect(
      screen.getByText(/Suggested details & follow-up directions/i),
    ).toBeInTheDocument();
  });
});
