import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import { updateChallengeProgress } from '../../database/repositories/trainingRepo';
import type { ChallengeStatus } from '../../types/persistence';

const STATUS_LABEL: Record<ChallengeStatus, string> = {
  not_started: 'Not started',
  active: 'Active',
  attempted: 'Attempted',
  completed: 'Completed',
  skipped: 'Skipped for now',
};

export function ChallengesScreen() {
  const navigate = useNavigate();
  const { allLessons, challengeProgress } = useTrainingData();
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const allChallenges = allLessons.flatMap((l) =>
    l.challenges.map((ch) => ({
      ...ch,
      lessonLabel: `${l.lessonNumber ?? '1.1'} ${l.title}`,
    })),
  );

  const getRecord = (id: string) =>
    challengeProgress.find((c) => c.challengeId === id);

  const handleStatus = async (
    challengeId: string,
    lessonId: string,
    status: ChallengeStatus,
    incrementAttempt = false,
  ) => {
    await updateChallengeProgress({
      challengeId,
      lessonId,
      status,
      incrementAttempt,
      privateNote: noteDrafts[challengeId],
    });
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Real-World Challenges</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Small, respectful experiments across all modules. Success is your thoughtful attempt—never another person’s reaction.
        </Typography>
      </Box>

      <Stack spacing={2}>
        {allChallenges.map((ch) => {
          const rec = getRecord(ch.id);
          const status: ChallengeStatus = rec?.status ?? 'not_started';
          const noteValue =
            noteDrafts[ch.id] !== undefined ? noteDrafts[ch.id] : (rec?.privateNote ?? '');

          return (
            <Paper key={ch.id} sx={{ p: { xs: 2.25, sm: 2.75 } }}>
              <Stack spacing={1.5}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                >
                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                    <Chip
                      size="small"
                      label={ch.lessonLabel}
                      sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
                    />
                    {ch.lowEnergyFriendly && (
                      <Chip
                        size="small"
                        label="Low-energy friendly"
                        sx={{ bgcolor: 'surfaceRecessed' }}
                      />
                    )}
                  </Stack>
                  <Chip
                    size="small"
                    label={STATUS_LABEL[status]}
                    variant="outlined"
                  />
                </Stack>

                <Typography variant="h3">{ch.title}</Typography>
                <Typography variant="body1">{ch.instruction}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Suggested setting: {ch.suggestedContext} · {ch.respectfulBoundaryNote}
                </Typography>

                <TextField
                  size="small"
                  label="Private note (optional)"
                  multiline
                  minRows={2}
                  value={noteValue}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({ ...prev, [ch.id]: e.target.value }))
                  }
                  onBlur={() => {
                    if (noteDrafts[ch.id] !== undefined) {
                      void updateChallengeProgress({
                        challengeId: ch.id,
                        lessonId: ch.lessonId,
                        status,
                        privateNote: noteDrafts[ch.id],
                      });
                    }
                  }}
                />

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {status === 'not_started' || status === 'skipped' ? (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => void handleStatus(ch.id, ch.lessonId, 'active')}
                    >
                      Start challenge
                    </Button>
                  ) : null}
                  <Button
                    variant={status === 'active' ? 'contained' : 'outlined'}
                    size="small"
                    onClick={() => void handleStatus(ch.id, ch.lessonId, 'attempted', true)}
                  >
                    Mark attempted
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() =>
                      void handleStatus(ch.id, ch.lessonId, 'completed', status === 'not_started')
                    }
                  >
                    Mark completed
                  </Button>
                  {status !== 'skipped' && (
                    <Button
                      variant="text"
                      size="small"
                      color="inherit"
                      onClick={() => void handleStatus(ch.id, ch.lessonId, 'skipped')}
                    >
                      Skip for now
                    </Button>
                  )}
                  <Button
                    variant="text"
                    size="small"
                    onClick={() => navigate(`/reflections/new?challengeId=${ch.id}`)}
                  >
                    Reflect
                  </Button>
                </Stack>

                {(rec?.attemptsCount ?? 0) > 0 && (
                  <Typography variant="caption" color="text.secondary">
                    Attempts logged: {rec?.attemptsCount}
                  </Typography>
                )}
              </Stack>
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
}
