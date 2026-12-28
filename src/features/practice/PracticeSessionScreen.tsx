import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import { selectExercises } from '../../engine/exerciseSelection';
import {
  clearActiveSession,
  completePracticeSession,
  recordExerciseAttempt,
  saveActiveSession,
  toggleSavedExercise,
} from '../../database/repositories/trainingRepo';
import {
  ExerciseRenderer,
  type ExerciseCompletionPayload,
} from '../../components/ExerciseRenderer';
import type { ExerciseType } from '../../types/content';
import type { ActiveSessionRecord } from '../../types/persistence';

export function PracticeSessionScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    lesson,
    moduleExercises,
    activeSession,
    reviewStateMap,
    savedIdSet,
    incorrectIdSet,
  } = useTrainingData();

  const [sessionId] = useState(() => `sess-${Date.now()}`);
  const [session, setSession] = useState<ActiveSessionRecord | null>(null);
  const [completedResults, setCompletedResults] = useState<ExerciseCompletionPayload[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const initializedRef = useRef(false);

  const lessonIdParam = searchParams.get('lessonId');
  const filterParam = (searchParams.get('filter') ?? 'mixed') as
    | ExerciseType
    | 'mixed'
    | 'mistakes'
    | 'saved';
  const repsParam = Math.max(1, Math.min(30, Number(searchParams.get('reps') ?? 5)));
  const timerParam = (Number(searchParams.get('timer') ?? 0) as 0 | 5 | 10 | 15) || 0;
  const lowEnergyParam = searchParams.get('lowEnergy') === '1';
  const resumeParam = searchParams.get('resume') === '1';
  const modeParam = searchParams.get('mode') === 'guided' ? 'lesson-guided' : 'practice';

  const scopedExercises = useMemo(
    () =>
      lessonIdParam
        ? moduleExercises.filter((e) => e.lessonId === lessonIdParam)
        : moduleExercises,
    [lessonIdParam, moduleExercises],
  );

  useEffect(() => {
    if (initializedRef.current) return;

    if (resumeParam && activeSession) {
      initializedRef.current = true;
      setSession(activeSession);
      return;
    }

    if (!resumeParam) {
      initializedRef.current = true;
      const selection = selectExercises({
        exercises: scopedExercises,
        count: repsParam,
        filter: filterParam,
        reviewStates: reviewStateMap,
        incorrectIds: incorrectIdSet,
        savedIds: savedIdSet,
      });

      const created: ActiveSessionRecord = {
        id: 'current',
        mode: modeParam,
        lessonId: lessonIdParam ?? lesson.id,
        exerciseTypeFilter: filterParam,
        queueIds: selection.selectedIds,
        currentIndex: 0,
        completedIds: [],
        incorrectIds: [],
        timerSeconds: timerParam,
        isLowEnergy: lowEnergyParam,
        startedAt: Date.now(),
        updatedAt: Date.now(),
      };
      setSession(created);
      void saveActiveSession(created);
    }
  }, [
    resumeParam,
    activeSession,
    scopedExercises,
    lesson.id,
    lessonIdParam,
    repsParam,
    filterParam,
    reviewStateMap,
    incorrectIdSet,
    savedIdSet,
    modeParam,
    timerParam,
    lowEnergyParam,
  ]);

  const currentExercise = useMemo(() => {
    if (!session) return undefined;
    const id = session.queueIds[session.currentIndex];
    return moduleExercises.find((e) => e.id === id);
  }, [session, moduleExercises]);

  const handleCompleteExercise = async (payload: ExerciseCompletionPayload) => {
    if (!session) return;

    await recordExerciseAttempt({
      id: `att-${sessionId}-${payload.exerciseId}-${Date.now()}`,
      sessionId,
      exerciseId: payload.exerciseId,
      exerciseType: payload.exerciseType,
      isObjective: payload.isObjective,
      isCorrect: payload.isCorrect,
      selfAssessed: payload.selfAssessed,
      markedDifficult: payload.markedDifficult,
      userNote: payload.userNote,
      createdAt: Date.now(),
    });

    const nextResults = [...completedResults, payload];
    setCompletedResults(nextResults);

    const nextCompletedIds = [...session.completedIds, payload.exerciseId];
    const nextIncorrectIds =
      payload.isObjective && payload.isCorrect === false
        ? [...session.incorrectIds, payload.exerciseId]
        : session.incorrectIds;

    const nextIndex = session.currentIndex + 1;
    if (nextIndex >= session.queueIds.length) {
      await completePracticeSession({
        id: sessionId,
        lessonId: lesson.id,
        mode: session.isLowEnergy
          ? 'low-energy'
          : session.mode === 'lesson-guided'
            ? 'guided'
            : 'independent',
        exerciseFilter: session.exerciseTypeFilter ?? 'mixed',
        totalRepetitions: session.queueIds.length,
        completedRepetitions: nextCompletedIds.length,
        objectiveCorrect: nextResults.filter((r) => r.isObjective && r.isCorrect === true).length,
        objectiveTotal: nextResults.filter((r) => r.isObjective).length,
        selfAssessedCount: nextResults.filter((r) => r.selfAssessed).length,
        markedDifficultCount: nextResults.filter((r) => r.markedDifficult).length,
        incorrectExerciseIds: nextIncorrectIds,
        startedAt: session.startedAt,
        completedAt: Date.now(),
      });
      setIsFinished(true);
    } else {
      const updated: ActiveSessionRecord = {
        ...session,
        currentIndex: nextIndex,
        completedIds: nextCompletedIds,
        incorrectIds: nextIncorrectIds,
        updatedAt: Date.now(),
      };
      await saveActiveSession(updated);
      setSession(updated);
    }
  };

  const handleSaveAndExit = async () => {
    if (session) {
      await saveActiveSession(session);
    }
    navigate('/practice');
  };

  if (!session) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Preparing your practice set…
        </Typography>
      </Box>
    );
  }

  if (session.queueIds.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          No exercises match this filter yet
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Try mixed practice or bookmark an exercise first.
        </Typography>
        <Button
          variant="contained"
          onClick={async () => {
            await clearActiveSession();
            navigate('/practice');
          }}
        >
          Back to Practice
        </Button>
      </Paper>
    );
  }

  if (isFinished) {
    const objTotal = completedResults.filter((r) => r.isObjective).length;
    const objCorrect = completedResults.filter(
      (r) => r.isObjective && r.isCorrect === true,
    ).length;
    const selfCount = completedResults.filter((r) => r.selfAssessed).length;
    const difficultCount = completedResults.filter((r) => r.markedDifficult).length;
    const mistakeIds = completedResults
      .filter((r) => r.isObjective && r.isCorrect === false)
      .map((r) => r.exerciseId);

    return (
      <Box sx={{ maxWidth: 640, mx: 'auto', py: 3, px: 1 }}>
        <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Stack spacing={2.5}>
            <Box>
              <Chip
                size="small"
                label={session.isLowEnergy ? 'Gentle session complete' : 'Session complete'}
                sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700, mb: 1 }}
              />
              <Typography variant="h1">Well practised</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Every repetition builds familiarity—especially when you take your time.
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 1.5,
              }}
            >
              <SummaryTile label="Repetitions completed" value={completedResults.length} />
              <SummaryTile
                label="Objective accuracy"
                value={objTotal > 0 ? `${objCorrect}/${objTotal}` : '—'}
              />
              <SummaryTile label="Self-assessed" value={selfCount} />
              <SummaryTile label="Marked difficult" value={difficultCount} />
            </Box>

            <Stack spacing={1.25}>
              {mistakeIds.length > 0 && (
                <Button
                  variant="contained"
                  onClick={() => {
                    initializedRef.current = false;
                    setCompletedResults([]);
                    setIsFinished(false);
                    navigate(`/practice/session?filter=mistakes&reps=${mistakeIds.length}`);
                  }}
                >
                  Repeat mistakes ({mistakeIds.length})
                </Button>
              )}
              <Button
                variant={mistakeIds.length > 0 ? 'outlined' : 'contained'}
                onClick={() => {
                  initializedRef.current = false;
                  setCompletedResults([]);
                  setIsFinished(false);
                  navigate(`/practice/session?filter=${session.exerciseTypeFilter ?? 'mixed'}&reps=${session.queueIds.length}`);
                }}
              >
                Start another set
              </Button>
              <Button variant="text" onClick={() => navigate('/')}>
                Back to Today
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    );
  }

  const pct = ((session.currentIndex + 1) / session.queueIds.length) * 100;
  const isRevisited = Boolean(
    currentExercise &&
      reviewStateMap[currentExercise.id] &&
      reviewStateMap[currentExercise.id].seenCount > 0,
  );

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto', py: 2, px: { xs: 1, sm: 2 } }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 1.5 }}
      >
        <Button startIcon={<ArrowBackIcon />} color="inherit" onClick={handleSaveAndExit}>
          Save & exit
        </Button>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
          {session.currentIndex + 1} of {session.queueIds.length}
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={pct}
        aria-label="Practice session progress"
        sx={{ mb: 2.5, height: 6, borderRadius: 3 }}
      />

      {currentExercise && (
        <ExerciseRenderer
          exercise={currentExercise}
          isSaved={savedIdSet.has(currentExercise.id)}
          timerSeconds={session.timerSeconds}
          isRevisited={isRevisited}
          onToggleSave={(id) => void toggleSavedExercise(id)}
          onComplete={(payload) => void handleCompleteExercise(payload)}
        />
      )}
    </Box>
  );
}

function SummaryTile({ label, value }: { label: string; value: number | string }) {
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
