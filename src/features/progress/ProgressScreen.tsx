import { Box, Button, Chip, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import { isExerciseDueForReview } from '../../engine/reviewSchedule';

const STATE_DESCRIPTIONS: Record<string, { label: string; note: string }> = {
  not_started: {
    label: 'Not started',
    note: 'Begin with Stage 1 or jump straight into a practice conversation.',
  },
  learning: {
    label: 'Learning',
    note: 'Complete all five theory stages, then move into guided practice.',
  },
  guided_practice: {
    label: 'Guided practice',
    note: 'Build fluency through objective and open-ended repetitions.',
  },
  ready_to_apply: {
    label: 'Ready to apply',
    note: 'Try one of the real-world missions in an everyday conversation.',
  },
  applied: {
    label: 'Applied',
    note: 'Log a short reflection to capture what felt natural or challenging.',
  },
  reviewing: {
    label: 'Reviewing',
    note: 'Keep revisiting scenarios over time so noticing details becomes automatic.',
  },
};

export function ProgressScreen() {
  const navigate = useNavigate();
  const { lesson, progression, reviewStateMap, incorrectIdSet, savedIdSet } =
    useTrainingData();

  const dueReviewsCount = Object.values(reviewStateMap).filter((s) =>
    isExerciseDueForReview(s),
  ).length;

  const stateInfo = STATE_DESCRIPTIONS[progression.lessonState];
  const accuracyPct =
    progression.objectiveTotal > 0
      ? Math.round((progression.objectiveCorrect / progression.objectiveTotal) * 100)
      : null;

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Progress</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Real behavioural evidence from your local practice—never arbitrary scores.
        </Typography>
      </Box>

      {/* Skill Progression Rank */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Box>
            <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
              Conversational Rank · Level {progression.skillRank.rankLevel}
            </Typography>
            <Typography variant="h2">{progression.skillRank.rankTitle}</Typography>
          </Box>
          <Chip
            label={`${progression.skillRank.points} pts`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
          />
        </Stack>

        {progression.skillRank.nextRankTitle && (
          <Box sx={{ mt: 1.5 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Next rank: {progression.skillRank.nextRankTitle}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {progression.skillRank.progressToNextPct}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progression.skillRank.progressToNextPct}
              sx={{ height: 7, borderRadius: 3 }}
            />
          </Box>
        )}

        {progression.recentInsights.length > 0 && (
          <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
              WHAT YOU’RE BUILDING
            </Typography>
            {progression.recentInsights.map((insight, i) => (
              <Typography key={i} variant="body2">
                • {insight}
              </Typography>
            ))}
          </Box>
        )}
      </Paper>

      {/* Behavior-Tied Achievements */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Milestones
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.25,
          }}
        >
          {progression.achievements.map((ach) => (
            <Box
              key={ach.id}
              sx={{
                p: 1.75,
                borderRadius: 2,
                bgcolor: ach.unlocked ? 'primarySoft' : 'surfaceRecessed',
                opacity: ach.unlocked ? 1 : 0.72,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.25,
              }}
            >
              {ach.unlocked ? (
                <EmojiEventsOutlinedIcon sx={{ color: 'primary.main', mt: 0.2 }} fontSize="small" />
              ) : (
                <LockOutlinedIcon sx={{ color: 'text.secondary', mt: 0.2 }} fontSize="small" />
              )}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: ach.unlocked ? 'primary.main' : 'text.primary',
                  }}
                >
                  {ach.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {ach.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Lesson State */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="h3">{lesson.title}</Typography>
          <Chip
            size="small"
            label={stateInfo.label}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
          />
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {stateInfo.note}
        </Typography>

        <Stack spacing={1.5}>
          <ProgressRow
            label="Lesson theory stages"
            value={`${progression.theoryStagesCompleted} / ${progression.theoryStagesTotal}`}
            pct={(progression.theoryStagesCompleted / progression.theoryStagesTotal) * 100}
          />
          <ProgressRow
            label="Guided objective attempts"
            value={`${progression.guidedObjectiveAttempts} / ${lesson.thresholds.guidedObjectiveAttemptsRequired}`}
            pct={Math.min(
              100,
              (progression.guidedObjectiveAttempts /
                lesson.thresholds.guidedObjectiveAttemptsRequired) *
                100,
            )}
          />
          <ProgressRow
            label="Guided open-ended repetitions"
            value={`${progression.guidedOpenEndedAttempts} / ${lesson.thresholds.guidedOpenEndedAttemptsRequired}`}
            pct={Math.min(
              100,
              (progression.guidedOpenEndedAttempts /
                lesson.thresholds.guidedOpenEndedAttemptsRequired) *
                100,
            )}
          />
        </Stack>
      </Paper>

      {/* Behavioural Evidence */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Behavioural evidence
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1.5,
          }}
        >
          <EvidenceTile label="Total repetitions practised" value={progression.totalRepetitions} />
          <EvidenceTile
            label="Objective questions correct"
            value={
              accuracyPct !== null
                ? `${progression.objectiveCorrect}/${progression.objectiveTotal} (${accuracyPct}%)`
                : '0'
            }
          />
          <EvidenceTile label="Practice sessions completed" value={progression.sessionsCompleted} />
          <EvidenceTile label="Real-world attempts" value={progression.realWorldAttempts} />
          <EvidenceTile label="Reflections completed" value={progression.reflectionsCompleted} />
          <EvidenceTile label="Days practised" value={progression.daysPractised} />
        </Box>
      </Paper>

      {/* Review & Saved Queue */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.75 }}>
          Local review queue
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          UNMUTE schedules revisit intervals locally (1, 3, 7, 14, and 30 days) and brings back mistakes or difficult items sooner.
        </Typography>
        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          <Chip label={`Due for review: ${dueReviewsCount}`} sx={{ bgcolor: 'surfaceRecessed' }} />
          <Chip label={`Needs another look: ${incorrectIdSet.size}`} sx={{ bgcolor: 'surfaceRecessed' }} />
          <Chip label={`Bookmarked: ${savedIdSet.size}`} sx={{ bgcolor: 'surfaceRecessed' }} />
        </Stack>
        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
          <Button variant="contained" onClick={() => navigate('/practice')}>
            Open practice
          </Button>
          <Button variant="outlined" onClick={() => navigate('/reflections')}>
            View reflections ({progression.reflectionsCompleted})
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}

function ProgressRow({ label, value, pct }: { label: string; value: string; pct: number }) {
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          {value}
        </Typography>
      </Stack>
      <LinearProgress variant="determinate" value={pct} sx={{ height: 6, borderRadius: 3 }} />
    </Box>
  );
}

function EvidenceTile({ label, value }: { label: string; value: number | string }) {
  return (
    <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
      <Typography variant="h2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
