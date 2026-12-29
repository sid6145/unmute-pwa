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
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useNavigate } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import type { ExerciseType } from '../../types/content';

type PracticeFilter = ExerciseType | 'mixed' | 'mistakes' | 'saved';

const PRACTICE_MODES: Array<{
  id: PracticeFilter;
  label: string;
  description: string;
}> = [
  {
    id: 'mixed',
    label: 'Mixed practice',
    description: 'Balanced mix prioritising due reviews, past mistakes, and unseen scenarios.',
  },
  {
    id: 'open-ended',
    label: 'Conversational studio',
    description: 'Formulate your own response, discover hidden opportunities, and compare alternatives.',
  },
  {
    id: 'question-transform',
    label: 'Question transformation (1.2)',
    description: 'Rewrite closed or ordinary questions to invite richer stories.',
  },
  {
    id: 'conversation-balance',
    label: 'Conversation balance (1.3)',
    description: 'Avoid the interview trap with Acknowledge → Share → Ask.',
  },
  {
    id: 'depth-explorer',
    label: 'Depth explorer (1.4)',
    description: 'Explore the 6-level depth ladder and respect boundaries.',
  },
  {
    id: 'topic-bridge',
    label: 'Topic transitions (1.5)',
    description: 'Bridge naturally between subjects using associations and callbacks.',
  },
  {
    id: 'conversation-rescue',
    label: 'Conversation rescue (1.6)',
    description: 'Revive stalled chats or exit gracefully when someone is busy.',
  },
  {
    id: 'classification',
    label: 'Question classification (1.1)',
    description: 'Identify introductory, mirror, topic-switching, and follow-up questions.',
  },
  {
    id: 'follow-up-choice',
    label: 'Choose your approach',
    description: 'Select the response that most thoughtfully fits the moment.',
  },
  {
    id: 'detail-identification',
    label: 'Spot the opportunity',
    description: 'Tap conversational handles inside natural statements.',
  },
  {
    id: 'rapid-fire',
    label: 'Rapid-fire practice',
    description: 'Practise quick follow-up formulation with an optional pacing timer.',
  },
  {
    id: 'branching-conversation',
    label: 'Multi-turn simulations',
    description: 'Navigate branching conversations with realistic cues and maps.',
  },
  {
    id: 'message-explorer',
    label: 'Message explorer (2.1)',
    description: 'Separate explicit facts from emotional cues and unknowns.',
  },
  {
    id: 'reflection-rewrite',
    label: 'Reflection studio (2.2)',
    description: 'Turn generic replies into natural, meaningful reflections.',
  },
  {
    id: 'emotion-explorer',
    label: 'Emotion explorer (2.3)',
    description: 'Offer tentative emotion words and handle corrections.',
  },
  {
    id: 'perspective-switch',
    label: 'Validation without agreement (2.4)',
    description: 'Acknowledge feelings while keeping your own view or boundary.',
  },
  {
    id: 'support-simulator',
    label: 'Support matching (2.5)',
    description: 'Match listening vs practical help to what someone wants.',
  },
  {
    id: 'social-context',
    label: 'Reading the room (2.6)',
    description: 'Calibrate depth and timing to privacy and setting.',
  },
];

export function PracticeScreen() {
  const navigate = useNavigate();
  const { modules, allLessons, moduleExercises, preferences, savedIdSet, incorrectIdSet, activeSession } =
    useTrainingData();

  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [filter, setFilter] = useState<PracticeFilter>('mixed');
  const [reps, setReps] = useState<number>(preferences.defaultRepetitions || 5);
  const [customReps, setCustomReps] = useState('7');
  const [useCustom, setUseCustom] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState<0 | 5 | 10 | 15>(
    preferences.defaultTimerSeconds,
  );

  const visibleLessons =
    moduleFilter === 'all'
      ? allLessons
      : allLessons.filter((l) => (l.moduleId ?? 'module-01') === moduleFilter);

  const scopedExercises =
    lessonFilter !== 'all'
      ? moduleExercises.filter((e) => e.lessonId === lessonFilter)
      : moduleFilter !== 'all'
        ? moduleExercises.filter((e) => {
            const l = allLessons.find((item) => item.id === e.lessonId);
            return (l?.moduleId ?? 'module-01') === moduleFilter;
          })
        : moduleExercises;

  const scopedIncorrectCount = scopedExercises.filter((e) => incorrectIdSet.has(e.id)).length;
  const scopedSavedCount = scopedExercises.filter((e) => savedIdSet.has(e.id)).length;

  const countForFilter = (f: PracticeFilter) => {
    if (f === 'mixed') return scopedExercises.length;
    if (f === 'mistakes') return scopedIncorrectCount;
    if (f === 'saved') return scopedSavedCount;
    return scopedExercises.filter((e) => e.type === f).length;
  };

  const startSession = (overrideFilter?: PracticeFilter) => {
    const activeFilter = overrideFilter ?? filter;
    const finalReps = useCustom
      ? Math.max(1, Math.min(30, Number(customReps) || 5))
      : reps;
    const scopeParam =
      lessonFilter !== 'all'
        ? `&lessonId=${lessonFilter}`
        : moduleFilter !== 'all'
          ? `&moduleId=${moduleFilter}`
          : '';
    navigate(
      `/practice/session?filter=${activeFilter}&reps=${finalReps}&timer=${timerSeconds}${scopeParam}`,
    );
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Practice</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Independent repetition across {moduleExercises.length} scenarios in {modules.length}{' '}
          {modules.length === 1 ? 'module' : 'modules'}.
        </Typography>
      </Box>

      {activeSession && activeSession.mode !== 'lesson-theory' && (
        <Paper
          sx={{
            p: 2,
            bgcolor: 'primarySoft',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
              Unfinished practice session
            </Typography>
            <Typography variant="body2">
              {activeSession.completedIds.length} of {activeSession.queueIds.length} completed
            </Typography>
          </Box>
          <Button
            variant="contained"
            onClick={() => navigate('/practice/session?resume=1')}
          >
            Resume
          </Button>
        </Paper>
      )}

      {/* Review mistakes, Saved, & Mastery Challenge */}
      <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
        <Button
          variant="outlined"
          disabled={incorrectIdSet.size === 0}
          onClick={() => startSession('mistakes')}
          sx={{ flex: '1 1 140px' }}
        >
          Review mistakes ({incorrectIdSet.size})
        </Button>
        <Button
          variant="outlined"
          disabled={savedIdSet.size === 0}
          onClick={() => startSession('saved')}
          sx={{ flex: '1 1 140px' }}
        >
          Saved ({savedIdSet.size})
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/mastery')}
          sx={{ flex: '1 1 180px' }}
        >
          Mastery Challenges
        </Button>
      </Stack>

      {/* Module & Lesson filter */}
      <Paper sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Filter by module & lesson
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
          <Chip
            label="All modules"
            clickable
            color={moduleFilter === 'all' ? 'primary' : 'default'}
            variant={moduleFilter === 'all' ? 'filled' : 'outlined'}
            onClick={() => {
              setModuleFilter('all');
              setLessonFilter('all');
            }}
          />
          {modules.map((mod) => (
            <Chip
              key={mod.id}
              label={`Module ${mod.number} · ${mod.title}`}
              clickable
              color={moduleFilter === mod.id ? 'primary' : 'default'}
              variant={moduleFilter === mod.id ? 'filled' : 'outlined'}
              onClick={() => {
                setModuleFilter(mod.id);
                setLessonFilter('all');
              }}
            />
          ))}
        </Stack>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Chip
            label={moduleFilter === 'all' ? 'All lessons' : 'All in module'}
            clickable
            color={lessonFilter === 'all' ? 'primary' : 'default'}
            variant={lessonFilter === 'all' ? 'filled' : 'outlined'}
            onClick={() => setLessonFilter('all')}
          />
          {visibleLessons.map((l) => (
            <Chip
              key={l.id}
              label={`${l.lessonNumber} ${l.title}`}
              clickable
              color={lessonFilter === l.id ? 'primary' : 'default'}
              variant={lessonFilter === l.id ? 'filled' : 'outlined'}
              onClick={() => setLessonFilter(l.id)}
            />
          ))}
        </Stack>
      </Paper>

      {/* Mode selection */}
      <Paper sx={{ p: { xs: 2, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          1. Choose exercise type
        </Typography>
        <Stack spacing={1}>
          {PRACTICE_MODES.map((m) => {
            const bankCount = countForFilter(m.id);
            if (lessonFilter !== 'all' && bankCount === 0 && m.id !== 'mixed') {
              return null;
            }
            const selected = filter === m.id;
            return (
              <Box
                key={m.id}
                role="button"
                tabIndex={0}
                onClick={() => setFilter(m.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFilter(m.id);
                  }
                }}
                sx={{
                  p: 1.75,
                  borderRadius: 2,
                  cursor: 'pointer',
                  bgcolor: selected ? 'primarySoft' : 'surfaceRecessed',
                  border: '1px solid',
                  borderColor: selected ? 'primary.main' : 'transparent',
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, color: selected ? 'primary.main' : 'text.primary' }}
                  >
                    {m.label}
                  </Typography>
                  <Chip size="small" label={`${bankCount} items`} />
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                  {m.description}
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Paper>

      {/* Repetitions & Timer */}
      <Paper sx={{ p: { xs: 2, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.25 }}>
          2. Repetitions
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {[3, 5, 10, 20].map((n) => (
            <Chip
              key={n}
              label={`${n} reps`}
              clickable
              color={!useCustom && reps === n ? 'primary' : 'default'}
              variant={!useCustom && reps === n ? 'filled' : 'outlined'}
              onClick={() => {
                setUseCustom(false);
                setReps(n);
              }}
            />
          ))}
          <Chip
            label="Custom"
            clickable
            color={useCustom ? 'primary' : 'default'}
            variant={useCustom ? 'filled' : 'outlined'}
            onClick={() => setUseCustom(true)}
          />
        </Stack>
        {useCustom && (
          <TextField
            size="small"
            type="number"
            label="Custom repetitions (1–30)"
            value={customReps}
            onChange={(e) => setCustomReps(e.target.value)}
            inputProps={{ min: 1, max: 30 }}
            sx={{ mt: 1.5 }}
          />
        )}

        {(filter === 'rapid-fire' || filter === 'mixed') && (
          <Box sx={{ mt: 2.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              Optional rapid-fire timer
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {([0, 15, 10, 5] as const).map((sec) => (
                <Chip
                  key={sec}
                  label={sec === 0 ? 'Untimed' : `${sec}s`}
                  clickable
                  color={timerSeconds === sec ? 'primary' : 'default'}
                  variant={timerSeconds === sec ? 'filled' : 'outlined'}
                  onClick={() => setTimerSeconds(sec)}
                />
              ))}
            </Stack>
          </Box>
        )}

        <Button
          variant="contained"
          size="large"
          startIcon={<PlayArrowRoundedIcon />}
          onClick={() => startSession()}
          fullWidth
          sx={{ mt: 2.5 }}
        >
          Start practice
        </Button>
      </Paper>
    </Stack>
  );
}
