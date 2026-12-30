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
import { DEFAULT_CURRICULUM_INDEX } from '../../content/curriculumIndex';
import { getSkillDefinition } from '../../content/skills';
import { getSkillsForExercise } from '../../engine/skillAnalytics';
import {
  clearActiveSession,
  completePracticeSession,
  recordExerciseAttempt,
  saveActiveSession,
  toggleSavedExercise,
  updatePreferences,
} from '../../database/repositories/trainingRepo';
import {
  ExerciseRenderer,
  type ExerciseCompletionPayload,
} from '../../components/ExerciseRenderer';
import { loadExercisesByIds } from '../../content/contentLoader';
import type { Exercise, ExerciseType, LessonDefinition } from '../../types/content';
import type { ActiveSessionRecord } from '../../types/persistence';

export function PracticeSessionScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    isLoaded,
    modules,
    moduleExercises,
    activeSession,
    preferences,
    reviewStateMap,
    savedIdSet,
    incorrectIdSet,
    allLessons,
  } = useTrainingData();

  const [sessionId] = useState(() => `sess-${Date.now()}`);
  const [session, setSession] = useState<ActiveSessionRecord | null>(null);
  const [completedResults, setCompletedResults] = useState<ExerciseCompletionPayload[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const initializedKeyRef = useRef<string | null>(null);

  const [loadedExercisesMap, setLoadedExercisesMap] = useState<
    Map<string, { exercise: Exercise; lesson: LessonDefinition }> | null
  >(null);
  const [contentError, setContentError] = useState<string | null>(null);
  const [contentRetryCount, setContentRetryCount] = useState(0);
  const contentReqRef = useRef(0);

  const moduleIdParam = searchParams.get('moduleId');
  const lessonIdParam = searchParams.get('lessonId');
  const idsParam = searchParams.get('ids');
  const filterParam = (searchParams.get('filter') ?? 'mixed') as
    | ExerciseType
    | 'mixed'
    | 'mistakes'
    | 'saved';
  const repsParam = Math.max(1, Math.min(30, Number(searchParams.get('reps') ?? 5)));
  const timerParam = (Number(searchParams.get('timer') ?? 0) as 0 | 5 | 10 | 15) || 0;
  const lowEnergyParam = searchParams.get('lowEnergy') === '1';
  const resumeParam = searchParams.get('resume') === '1';
  const rawModeParam = searchParams.get('mode');
  const modeParam: ActiveSessionRecord['mode'] =
    rawModeParam === 'guided'
      ? 'lesson-guided'
      : rawModeParam === 'mixed'
        ? 'mixed'
        : rawModeParam === 'daily'
          ? 'daily'
          : 'practice';

  const requestKey = `${resumeParam ? 'resume' : 'new'}:${moduleIdParam ?? ''}:${lessonIdParam ?? ''}:${idsParam ?? ''}:${filterParam}:${repsParam}:${timerParam}:${lowEnergyParam}`;

  const scopedExercises = useMemo(() => {
    if (lessonIdParam) {
      return moduleExercises.filter((e) => e.lessonId === lessonIdParam);
    }
    if (moduleIdParam) {
      const modLessonIds = new Set(
        allLessons
          .filter((l) => (l.moduleId ?? 'module-01') === moduleIdParam)
          .map((l) => l.id),
      );
      return moduleExercises.filter((e) => modLessonIds.has(e.lessonId));
    }
    return moduleExercises;
  }, [lessonIdParam, moduleIdParam, moduleExercises, allLessons]);

  useEffect(() => {
    if (!isLoaded) return;
    if (initializedKeyRef.current === requestKey) return;

    initializedKeyRef.current = requestKey;

    if (resumeParam && activeSession) {
      setSession(activeSession);
      return;
    }

    const validIdSet = new Set(moduleExercises.map((e) => e.id));
    const explicitIds = idsParam
      ? idsParam
          .split(',')
          .map((id) => id.trim())
          .filter((id) => validIdSet.has(id))
          .slice(0, repsParam)
      : [];

    const selection =
      explicitIds.length > 0
        ? { selectedIds: explicitIds }
        : selectExercises({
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
      lessonId: lessonIdParam ?? moduleIdParam ?? 'all',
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
  }, [
    isLoaded,
    requestKey,
    resumeParam,
    activeSession,
    scopedExercises,
    lessonIdParam,
    moduleIdParam,
    idsParam,
    moduleExercises,
    repsParam,
    filterParam,
    reviewStateMap,
    incorrectIdSet,
    savedIdSet,
    modeParam,
    timerParam,
    lowEnergyParam,
  ]);

  const queueKey = session?.queueIds.join(',') ?? '';
  useEffect(() => {
    if (!session || session.queueIds.length === 0) return;
    const reqId = ++contentReqRef.current;
    setContentError(null);
    void loadExercisesByIds(session.queueIds)
      .then((map) => {
        if (contentReqRef.current === reqId) {
          setLoadedExercisesMap(map);
        }
      })
      .catch((err: unknown) => {
        if (contentReqRef.current === reqId) {
          setContentError(err instanceof Error ? err.message : 'Unable to load practice exercises.');
        }
      });
  }, [queueKey, session, contentRetryCount]);

  const currentExerciseEntry = useMemo(() => {
    if (!session || !loadedExercisesMap) return undefined;
    const id = session.queueIds[session.currentIndex];
    return loadedExercisesMap.get(id);
  }, [session, loadedExercisesMap]);

  const currentExercise = currentExerciseEntry?.exercise;

  const currentExerciseMeta = useMemo(() => {
    if (!currentExerciseEntry) return null;
    const l = currentExerciseEntry.lesson;
    const m = modules.find((mod) => mod.id === (l.moduleId ?? 'module-01'));
    return { lesson: l, module: m };
  }, [currentExerciseEntry, modules]);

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

    if (session.mode === 'daily' && preferences.dailyPlan) {
      const mergedCompleted = Array.from(
        new Set([...preferences.dailyPlan.completedExerciseIds, payload.exerciseId]),
      );
      const isPlanDone = nextIndex >= session.queueIds.length;
      await updatePreferences({
        dailyPlan: {
          ...preferences.dailyPlan,
          completedExerciseIds: mergedCompleted,
          status: isPlanDone ? 'completed' : 'in-progress',
          updatedAt: Date.now(),
        },
      });
    }

    if (nextIndex >= session.queueIds.length) {
      await completePracticeSession({
        id: sessionId,
        lessonId: session.lessonId,
        mode: session.isLowEnergy
          ? 'low-energy'
          : session.mode === 'lesson-guided'
            ? 'guided'
            : session.mode === 'mixed'
              ? 'mixed'
              : session.mode === 'daily'
                ? 'daily'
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

  if (contentError) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Unable to load exercises
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {contentError}
        </Typography>
        <Button variant="contained" onClick={() => setContentRetryCount((c) => c + 1)}>
          Retry
        </Button>
      </Paper>
    );
  }

  if (!loadedExercisesMap) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Loading exercises…
        </Typography>
      </Box>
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

    const encounteredSkillNames = Array.from(
      new Set(
        completedResults.flatMap((r) =>
          getSkillsForExercise(r.exerciseId, DEFAULT_CURRICULUM_INDEX)
            .map((a) => getSkillDefinition(a.skillId)?.name)
            .filter((name): name is string => Boolean(name)),
        ),
      ),
    );

    const finishLabel =
      session.mode === 'daily'
        ? 'Daily training complete'
        : session.mode === 'mixed'
          ? 'Mixed practice complete'
          : session.isLowEnergy
            ? 'Gentle session complete'
            : 'Session complete';

    return (
      <Box sx={{ maxWidth: 640, mx: 'auto', py: 3, px: 1 }}>
        <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Stack spacing={2.5}>
            <Box>
              <Chip
                size="small"
                label={finishLabel}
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

            {encounteredSkillNames.length > 0 && (
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block', mb: 0.75 }}>
                  SKILLS ENCOUNTERED
                </Typography>
                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {encounteredSkillNames.map((name) => (
                    <Chip key={name} size="small" label={name} sx={{ bgcolor: 'surfaceRecessed' }} />
                  ))}
                </Stack>
              </Box>
            )}

            <Stack spacing={1.25}>
              {mistakeIds.length > 0 && (
                <Button
                  variant="contained"
                  onClick={() => {
                    initializedKeyRef.current = null;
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
                  initializedKeyRef.current = null;
                  setCompletedResults([]);
                  setIsFinished(false);
                  navigate(`/practice/session?filter=${session.exerciseTypeFilter ?? 'mixed'}&reps=${session.queueIds.length}`);
                }}
              >
                Start another set
              </Button>
              <Button variant="outlined" onClick={() => navigate('/progress')}>
                View skill progress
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
  const isIndependentMixed = session.mode === 'mixed' || session.mode === 'daily';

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
        sx={{ mb: 2, height: 6, borderRadius: 3 }}
      />

      {isIndependentMixed ? (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1, fontWeight: 600 }}>
          {session.mode === 'daily' ? 'Daily training · Choose your approach' : 'Mixed practice · Choose your approach'}
        </Typography>
      ) : (
        currentExerciseMeta && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1, fontWeight: 600 }}>
            {currentExerciseMeta.module ? `Module ${currentExerciseMeta.module.number} · ` : ''}
            {currentExerciseMeta.lesson.lessonNumber} {currentExerciseMeta.lesson.title}
          </Typography>
        )
      )}

      {currentExercise && (
        <ExerciseRenderer
          exercise={currentExercise}
          isSaved={savedIdSet.has(currentExercise.id)}
          timerSeconds={session.timerSeconds}
          isRevisited={isRevisited}
          hideContextCues={isIndependentMixed}
          lessonCriteria={currentExerciseMeta?.lesson.evaluationCriteria}
          shuffleSeed={`${session.startedAt}:${currentExercise.id}`}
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
