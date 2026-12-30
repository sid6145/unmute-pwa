import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import Battery2BarOutlinedIcon from '@mui/icons-material/Battery2BarOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { useNavigate } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import { DEFAULT_CURRICULUM_INDEX } from '../../content/curriculumIndex';
import { getSkillDefinition } from '../../content/skills';
import { buildDailyTrainingPlan, isReturningAfterBreak } from '../../engine/dailyPlanner';
import { updatePreferences } from '../../database/repositories/trainingRepo';
import type { DailyDurationMinutes } from '../../types/persistence';
import { ONBOARDING_HOOK_SCENARIO } from '../../content/lessons/follow-up-questions/conversationalEnrichment';
import { CharacterAvatar } from '../../components/CharacterAvatar';
import { LayeredCoachingFeedback } from '../../components/LayeredCoachingFeedback';

const LESSON_STATE_LABELS: Record<string, string> = {
  not_started: 'Not started',
  learning: 'Learning',
  guided_practice: 'Guided practice',
  ready_to_apply: 'Ready to apply',
  applied: 'Applied',
  reviewing: 'Reviewing',
};

const GREETING_SUBTITLES = [
  'Let’s sharpen your curiosity.',
  'One conversation closer to becoming a better listener.',
  'Ready for a conversation? Five minutes of practice goes a long way.',
];

export function TodayScreen() {
  const navigate = useNavigate();
  const {
    moduleInfo,
    lesson,
    moduleExercises,
    allChallenges,
    preferences,
    activeSession,
    challengeProgress,
    exerciseAttempts,
    dueReviewsCount,
    savedIdSet,
    incorrectIdSet,
    progression,
    curriculumProgression,
    skillSummaries,
    reviewStateMap,
  } = useTrainingData();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(preferences.preferredName);
  const [customReps, setCustomReps] = useState('7');
  const [showCustomReps, setShowCustomReps] = useState(false);

  const selectedDailyMinutes: DailyDurationMinutes = preferences.preferredDailyMinutes ?? 10;
  const returningAfterBreak = useMemo(
    () => isReturningAfterBreak(exerciseAttempts),
    [exerciseAttempts],
  );
  const dailyPlan = useMemo(
    () =>
      buildDailyTrainingPlan({
        curriculum: DEFAULT_CURRICULUM_INDEX,
        curriculumProgression,
        skillSummaries,
        attempts: exerciseAttempts,
        reviewStates: reviewStateMap,
        incorrectIds: incorrectIdSet,
        savedIds: savedIdSet,
        targetMinutes: selectedDailyMinutes,
        existingPlan: preferences.dailyPlan,
      }),
    [
      curriculumProgression,
      skillSummaries,
      exerciseAttempts,
      reviewStateMap,
      incorrectIdSet,
      savedIdSet,
      selectedDailyMinutes,
      preferences.dailyPlan,
    ],
  );

  const focusSkillNames = dailyPlan.focusSkillIds
    .map((id) => getSkillDefinition(id)?.name)
    .filter((name): name is string => Boolean(name));

  // 30-second first-taste conversational hook state
  const [hookInput, setHookInput] = useState('');
  const [hookSubmitted, setHookSubmitted] = useState(false);

  const isBrandNew =
    exerciseAttempts.length === 0 &&
    curriculumProgression.lessons.every((l) => l.theoryStagesCompleted === 0);

  const greetingName = preferences.preferredName.trim();
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const subtitle =
    GREETING_SUBTITLES[new Date().getDate() % GREETING_SUBTITLES.length];

  // Deterministic Daily Conversational Challenge from open-ended bank across all modules
  const dailySpotlight = useMemo(() => {
    const openItems = moduleExercises.filter((e) => e.type === 'open-ended');
    if (openItems.length === 0) return undefined;
    const dayIdx = new Date().getDate() % openItems.length;
    return openItems[dayIdx];
  }, [moduleExercises]);

  const challengePool = lesson.challenges.length > 0 ? lesson.challenges : allChallenges;
  const activeChallenge =
    challengePool.find((ch) => {
      const rec = challengeProgress.find((c) => c.challengeId === ch.id);
      return rec?.status === 'active' || rec?.status === 'attempted';
    }) ??
    challengePool.find((ch) => {
      const rec = challengeProgress.find((c) => c.challengeId === ch.id);
      return !rec || rec.status === 'not_started';
    }) ??
    allChallenges[0];

  const activeChallengeRecord = activeChallenge
    ? challengeProgress.find((c) => c.challengeId === activeChallenge.id)
    : undefined;

  const handleSaveName = async () => {
    await updatePreferences({ preferredName: nameDraft.trim() });
    setEditingName(false);
  };

  const startQuickPractice = (reps: number, lowEnergy = false) => {
    navigate(
      `/practice/session?filter=mixed&reps=${reps}&timer=0&lowEnergy=${lowEnergy ? '1' : '0'}`,
    );
  };

  const theoryRatio =
    progression.theoryStagesTotal > 0
      ? (progression.theoryStagesCompleted / progression.theoryStagesTotal) * 100
      : 0;

  return (
    <Stack spacing={3}>
      {/* Personalized Greeting */}
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
          <Typography variant="h1">
            {greetingName ? `${timeGreeting}, ${greetingName}` : timeGreeting}
          </Typography>
          <Button
            size="small"
            color="inherit"
            startIcon={<EditOutlinedIcon fontSize="small" />}
            onClick={() => {
              setNameDraft(preferences.preferredName);
              setEditingName((v) => !v);
            }}
            sx={{ color: 'text.secondary', minHeight: 36 }}
          >
            {greetingName ? 'Edit name' : 'Add name'}
          </Button>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>

        {editingName && (
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            <TextField
              size="small"
              label="Preferred name (optional)"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void handleSaveName();
              }}
            />
            <Button variant="contained" onClick={() => void handleSaveName()}>
              Save
            </Button>
          </Stack>
        )}
      </Box>

      {/* Resumable active session banner */}
      {activeSession && (
        <Paper
          sx={{
            p: 2,
            bgcolor: 'primarySoft',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
              Pick up where you left off
            </Typography>
            <Typography variant="body2">
              {activeSession.completedIds.length} of {activeSession.queueIds.length} repetitions completed.
            </Typography>
          </Box>
          <Button
            variant="contained"
            onClick={() =>
              navigate(
                activeSession.mode === 'lesson-theory'
                  ? '/learn'
                  : '/practice/session?resume=1',
              )
            }
          >
            Resume
          </Button>
        </Paper>
      )}

      {/* Personalized Daily Training (B4) */}
      {dailyPlan.activities.length > 0 && (
        <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={1}
            sx={{ mb: 1 }}
          >
            <Box>
              <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
                Today’s training
              </Typography>
              <Typography variant="h2">
                {dailyPlan.status === 'completed'
                  ? 'Today’s training complete'
                  : returningAfterBreak
                    ? 'Welcome back. Let’s ease into practice.'
                    : 'Ready for today’s practice?'}
              </Typography>
            </Box>
            <Chip
              size="small"
              label={`~${dailyPlan.estimatedMinutes} min · ${dailyPlan.activities.length} activities`}
              sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
            />
          </Stack>

          {focusSkillNames.length > 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Today’s focus: {focusSkillNames.join(' & ')}
            </Typography>
          )}

          {dailyPlan.status === 'not-started' && (
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
              {([5, 10, 15, 20] as const).map((mins) => (
                <Chip
                  key={mins}
                  size="small"
                  label={`${mins} min`}
                  clickable
                  color={selectedDailyMinutes === mins ? 'primary' : 'default'}
                  variant={selectedDailyMinutes === mins ? 'filled' : 'outlined'}
                  onClick={() => void updatePreferences({ preferredDailyMinutes: mins })}
                />
              ))}
            </Stack>
          )}

          {dailyPlan.status === 'completed' ? (
            <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
              <Button variant="outlined" onClick={() => navigate('/practice')}>
                Practise more
              </Button>
              <Button variant="text" onClick={() => navigate('/progress')}>
                View progress
              </Button>
            </Stack>
          ) : (
            <Button
              variant="contained"
              startIcon={<PlayArrowRoundedIcon />}
              onClick={async () => {
                if (dailyPlan.status === 'in-progress' && activeSession?.mode === 'daily') {
                  navigate('/practice/session?resume=1');
                  return;
                }
                const startedPlan = {
                  ...dailyPlan,
                  status: 'in-progress' as const,
                  updatedAt: Date.now(),
                };
                await updatePreferences({ dailyPlan: startedPlan });
                const ids = startedPlan.activities.map((a) => a.exerciseId).join(',');
                navigate(
                  `/practice/session?mode=daily&ids=${ids}&filter=mixed&reps=${startedPlan.activities.length}&timer=${preferences.defaultTimerSeconds}`,
                );
              }}
            >
              {dailyPlan.status === 'in-progress'
                ? `Resume today’s training (${dailyPlan.completedExerciseIds.length}/${dailyPlan.activities.length})`
                : 'Start today’s training'}
            </Button>
          )}
        </Paper>
      )}

      {/* 30-second Immediate Conversational Hook for brand-new users */}
      {isBrandNew && (
        <Paper
          sx={{
            p: { xs: 2.25, sm: 3 },
            border: '1.5px solid',
            borderColor: 'accentWarm',
          }}
        >
          <Stack spacing={2}>
            <Stack direction="row" spacing={1} alignItems="center">
              <AutoAwesomeOutlinedIcon fontSize="small" sx={{ color: 'accentWarm' }} />
              <Typography variant="overline" sx={{ color: 'accentWarm', fontWeight: 700 }}>
                Try one conversation right now
              </Typography>
            </Stack>

            <CharacterAvatar persona={ONBOARDING_HOOK_SCENARIO.persona} />
            <Typography variant="body2" color="text.secondary">
              {ONBOARDING_HOOK_SCENARIO.setting}
            </Typography>

            <Box
              sx={{
                bgcolor: 'surfaceRecessed',
                borderRadius: '18px 18px 18px 4px',
                p: 2,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontFamily: '"Newsreader", Georgia, serif',
                  fontSize: '1.12rem',
                  lineHeight: 1.55,
                }}
              >
                “{ONBOARDING_HOOK_SCENARIO.statement}”
              </Typography>
            </Box>

            {!hookSubmitted ? (
              <>
                <TextField
                  label="What would you say next?"
                  multiline
                  minRows={2}
                  value={hookInput}
                  onChange={(e) => setHookInput(e.target.value)}
                  placeholder="Ask something you're genuinely curious about…"
                  fullWidth
                />
                <Button
                  variant="contained"
                  onClick={() => setHookSubmitted(true)}
                  fullWidth
                >
                  Let’s see how that lands
                </Button>
              </>
            ) : (
              <Stack spacing={2}>
                <LayeredCoachingFeedback
                  speakerName={ONBOARDING_HOOK_SCENARIO.speakerName}
                  statement={ONBOARDING_HOOK_SCENARIO.statement}
                  initialResponse={hookInput.trim()}
                  opportunities={ONBOARDING_HOOK_SCENARIO.opportunities}
                  styledAlternatives={ONBOARDING_HOOK_SCENARIO.styledAlternatives}
                  plausibleReply={ONBOARDING_HOOK_SCENARIO.plausibleReply}
                  coachingNote="Great first step. Notice how a single message often holds factual, emotional, and motivational threads you can explore."
                />
                <Button
                  variant="contained"
                  onClick={() => navigate('/practice/session?filter=open-ended&reps=3')}
                  fullWidth
                >
                  Try a 3-conversation practice set
                </Button>
              </Stack>
            )}
          </Stack>
        </Paper>
      )}

      {/* Primary Focus Card */}
      <Paper sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <Chip
            size="small"
            label={`Module ${moduleInfo.number} · ${lesson.lessonNumber ?? '1.1'}`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
          />
          <Chip
            size="small"
            label={lesson.category}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
          <Chip
            size="small"
            label={LESSON_STATE_LABELS[progression.lessonState]}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
        </Stack>

        <Typography variant="h2" sx={{ mb: 0.75 }}>
          {lesson.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {lesson.learningObjective}
        </Typography>

        <Box sx={{ mb: 2.25 }}>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Lesson stages
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {progression.theoryStagesCompleted} / {progression.theoryStagesTotal}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={theoryRatio}
            aria-label="Lesson stage progress"
            sx={{ height: 6, borderRadius: 3 }}
          />
        </Box>

        <Button
          variant="contained"
          size="large"
          startIcon={<PlayArrowRoundedIcon />}
          onClick={() => navigate(progression.nextActionRoute)}
          fullWidth
        >
          {progression.nextActionLabel}
        </Button>

        {(dueReviewsCount > 0 || incorrectIdSet.size > 0 || savedIdSet.size > 0) && (
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1.5 }}>
            {dueReviewsCount > 0 && (
              <Chip size="small" label={`Due reviews: ${dueReviewsCount}`} variant="outlined" />
            )}
            {incorrectIdSet.size > 0 && (
              <Chip
                size="small"
                label={`Mistakes: ${incorrectIdSet.size}`}
                clickable
                onClick={() => navigate('/practice/session?filter=mistakes&reps=5')}
                variant="outlined"
              />
            )}
            {savedIdSet.size > 0 && (
              <Chip
                size="small"
                label={`Saved: ${savedIdSet.size}`}
                clickable
                onClick={() => navigate('/practice/session?filter=saved&reps=5')}
                variant="outlined"
              />
            )}
          </Stack>
        )}
      </Paper>

      {/* Daily Conversational Challenge (returning users or quick spark) */}
      {dailySpotlight && dailySpotlight.type === 'open-ended' && (
        <Paper sx={{ p: { xs: 2.25, sm: 2.75 }, bgcolor: 'surfaceRecessed' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
              Today’s conversation spark
            </Typography>
            <Chip size="small" label={dailySpotlight.contextTag} />
          </Stack>
          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Newsreader", Georgia, serif',
              fontSize: '1.08rem',
              mb: 1.5,
            }}
          >
            {dailySpotlight.speakerName}: “{dailySpotlight.statement}”
          </Typography>
          <Button
            variant="outlined"
            onClick={() => navigate('/practice/session?filter=open-ended&reps=3')}
          >
            Respond in Practice Studio
          </Button>
        </Paper>
      )}

      {/* Skill Rank & Recent Improvement (only meaningful data, no cold 0 grid) */}
      {!isBrandNew && (
        <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="h3">
              {progression.skillRank.rankTitle}
            </Typography>
            <Chip
              size="small"
              label={`Level ${progression.skillRank.rankLevel}`}
              sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
            />
          </Stack>
          {progression.recentInsights.length > 0 ? (
            <Stack spacing={0.5} sx={{ mb: 1.5 }}>
              {progression.recentInsights.slice(0, 2).map((insight, i) => (
                <Typography key={i} variant="body2" color="text.secondary">
                  • {insight}
                </Typography>
              ))}
            </Stack>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Your progress grows with every real conversation and practice set.
            </Typography>
          )}
          <Button size="small" onClick={() => navigate('/progress')} sx={{ px: 0 }}>
            View skill progression & achievements
          </Button>
        </Paper>
      )}

      {/* Quick Practice & Low Energy Mode */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.5 }}>
          Quick practice
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.75 }}>
          Jump straight into a short mixed set without revisiting theory.
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {[3, 5, 10].map((reps) => (
            <Button
              key={reps}
              variant="outlined"
              onClick={() => startQuickPractice(reps)}
              sx={{ flex: '1 1 80px' }}
            >
              {reps} reps
            </Button>
          ))}
          <Button
            variant="outlined"
            onClick={() => setShowCustomReps((v) => !v)}
            sx={{ flex: '1 1 90px' }}
          >
            Custom
          </Button>
        </Stack>

        {showCustomReps && (
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            <TextField
              size="small"
              type="number"
              label="Repetitions (1–30)"
              value={customReps}
              onChange={(e) => setCustomReps(e.target.value)}
              inputProps={{ min: 1, max: 30 }}
            />
            <Button
              variant="contained"
              onClick={() => {
                const n = Math.max(1, Math.min(30, Number(customReps) || 5));
                startQuickPractice(n);
              }}
            >
              Start
            </Button>
          </Stack>
        )}

        <Box
          sx={{
            mt: 2.25,
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Battery2BarOutlinedIcon color="primary" fontSize="small" />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Low on energy?
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Gentle 3-rep untimed session, zero pressure.
              </Typography>
            </Box>
          </Stack>
          <Button size="small" variant="outlined" onClick={() => startQuickPractice(3, true)}>
            Gentle set
          </Button>
        </Box>
      </Paper>

      {/* Real-world challenge */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="h3">Real-world mission</Typography>
          <Chip
            size="small"
            label={
              activeChallengeRecord?.status === 'completed'
                ? 'Completed'
                : activeChallengeRecord?.status === 'attempted'
                  ? 'Attempted'
                  : activeChallengeRecord?.status === 'active'
                    ? 'Active'
                    : 'Up next'
            }
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 600 }}
          />
        </Stack>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
          {activeChallenge.order}. {activeChallenge.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.75 }}>
          {activeChallenge.instruction}
        </Typography>
        <Stack direction="row" spacing={1.25}>
          <Button variant="outlined" onClick={() => navigate('/challenges')}>
            Open missions
          </Button>
          <Button variant="text" onClick={() => navigate('/reflections/new')}>
            Add reflection
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}
