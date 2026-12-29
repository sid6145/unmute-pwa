import { useEffect, useRef, useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  CircularProgress,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useNavigate, useParams } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import { getMasteryCodeForModule } from '../../content/curriculumIndex';
import { loadLesson } from '../../content/contentLoader';
import { saveLessonTheoryProgress } from '../../database/repositories/trainingRepo';
import { DialogueBlock } from '../../components/DialogueBlock';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import type { LessonDefinition, TheoryStage } from '../../types/content';

export function LearnScreen() {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId?: string }>();
  const {
    moduleInfo,
    modules,
    lesson: defaultLesson,
    allLessons,
    allLessonProgress,
    exerciseAttempts,
  } = useTrainingData();

  const explicitUnknown = Boolean(lessonId && !allLessons.some((l) => l.id === lessonId));
  const lessonMeta =
    (lessonId ? allLessons.find((l) => l.id === lessonId) : undefined) ?? defaultLesson;
  const activeModule =
    modules.find((m) => m.id === (lessonMeta.moduleId ?? 'module-01')) ?? moduleInfo;
  const moduleLessons = allLessons.filter(
    (l) => (l.moduleId ?? 'module-01') === activeModule.id,
  );
  const lessonProgress = allLessonProgress.find((p) => p.lessonId === lessonMeta.id);

  const [loadedLesson, setLoadedLesson] = useState<LessonDefinition | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const loadReqRef = useRef(0);

  const [inFocusedMode, setInFocusedMode] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    setInFocusedMode(false);
  }, [lessonMeta.id]);

  useEffect(() => {
    if (explicitUnknown) return;
    const reqId = ++loadReqRef.current;
    setLoadError(null);
    void loadLesson(lessonMeta.id)
      .then((full) => {
        if (loadReqRef.current === reqId) {
          setLoadedLesson(full);
        }
      })
      .catch((err: unknown) => {
        if (loadReqRef.current === reqId) {
          setLoadError(err instanceof Error ? err.message : 'Unable to load lesson content.');
        }
      });
  }, [lessonMeta.id, explicitUnknown, retryCount]);

  const stageCount =
    loadedLesson?.stages.length ??
    ('stageCount' in lessonMeta ? lessonMeta.stageCount : lessonMeta.stages.length);

  useEffect(() => {
    if (lessonProgress) {
      setStageIndex(
        Math.min(lessonProgress.currentStageIndex, Math.max(0, stageCount - 1)),
      );
    } else {
      setStageIndex(0);
    }
  }, [lessonMeta.id, lessonProgress, stageCount]);

  if (explicitUnknown) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Lesson not found
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          We couldn’t find a lesson matching “{lessonId}”.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/learn')}>
          Browse lessons
        </Button>
      </Paper>
    );
  }

  if (loadError) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Unable to load lesson
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {loadError}
        </Typography>
        <Button variant="contained" onClick={() => setRetryCount((c) => c + 1)}>
          Retry
        </Button>
      </Paper>
    );
  }

  if (!loadedLesson || loadedLesson.id !== lessonMeta.id) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 6, gap: 1.5 }}>
        <CircularProgress size={24} aria-label="Loading lesson" />
        <Typography variant="body2" color="text.secondary">
          Loading {lessonMeta.title}…
        </Typography>
      </Box>
    );
  }

  const lesson = loadedLesson;
  const currentStage = lesson.stages[stageIndex];
  const completedIds = new Set(lessonProgress?.completedStageIds ?? []);

  const lessonExerciseIds = new Set(lesson.exercises.map((e) => e.id));
  const lessonAttempts = exerciseAttempts.filter((a) => lessonExerciseIds.has(a.exerciseId));
  const lessonObjAttempts = lessonAttempts.filter((a) => a.isObjective).length;
  const lessonOpenAttempts = lessonAttempts.filter(
    (a) => a.exerciseType === 'open-ended' || a.exerciseType === 'rapid-fire' || a.selfAssessed,
  ).length;

  const handleOpenStage = async (idx: number) => {
    setStageIndex(idx);
    setInFocusedMode(true);
    await saveLessonTheoryProgress({
      lessonId: lesson.id,
      contentVersion: lesson.version,
      completedStageIds: Array.from(completedIds),
      currentStageIndex: idx,
      state:
        !lessonProgress || lessonProgress.state === 'not_started'
          ? 'learning'
          : lessonProgress.state,
    });
  };

  const handleCompleteStage = async () => {
    const nextCompleted = new Set(completedIds);
    nextCompleted.add(currentStage.id);
    const isLast = stageIndex >= lesson.stages.length - 1;
    const nextIndex = isLast ? stageIndex : stageIndex + 1;

    await saveLessonTheoryProgress({
      lessonId: lesson.id,
      contentVersion: lesson.version,
      completedStageIds: Array.from(nextCompleted),
      currentStageIndex: nextIndex,
      state:
        nextCompleted.size >= lesson.thresholds.theoryStagesRequired
          ? 'guided_practice'
          : 'learning',
    });

    if (isLast) {
      setInFocusedMode(false);
    } else {
      setStageIndex(nextIndex);
    }
  };

  if (inFocusedMode && currentStage) {
    const pct = ((stageIndex + 1) / lesson.stages.length) * 100;
    return (
      <Box sx={{ maxWidth: 680, mx: 'auto', py: 2, px: { xs: 1, sm: 2 } }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 1.5 }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            color="inherit"
            onClick={() => setInFocusedMode(false)}
          >
            Save & exit
          </Button>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
            Stage {stageIndex + 1} of {lesson.stages.length}
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={pct}
          sx={{ mb: 3, height: 6, borderRadius: 3 }}
        />

        <StageReader stage={currentStage} />

        <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
          {stageIndex > 0 && (
            <Button
              variant="outlined"
              onClick={() => setStageIndex((i) => i - 1)}
              sx={{ flex: 1 }}
            >
              Previous
            </Button>
          )}
          <Button
            variant="contained"
            onClick={handleCompleteStage}
            sx={{ flex: 2 }}
          >
            {stageIndex >= lesson.stages.length - 1
              ? 'Finish theory & start practice'
              : 'Mark stage complete & continue'}
          </Button>
        </Stack>
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      {/* Module Curriculum Navigator */}
      <Paper sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: 'surfaceRecessed' }}>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
          {modules.map((mod) => {
            const selected = mod.id === activeModule.id;
            const firstLessonId = mod.lessonIds[0];
            return (
              <Chip
                key={mod.id}
                label={`Module ${mod.number} · ${mod.title}`}
                clickable
                onClick={() => {
                  if (firstLessonId && !selected) {
                    navigate(`/learn/${firstLessonId}`);
                  }
                }}
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                sx={{ fontWeight: 700 }}
              />
            );
          })}
        </Stack>
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Module {activeModule.number} · {activeModule.title}
        </Typography>
        {activeModule.tagline && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25, mb: 0.5 }}>
            {activeModule.tagline}
          </Typography>
        )}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
          {moduleLessons.map((l) => {
            const active = l.id === lesson.id;
            const prog = allLessonProgress.find((p) => p.lessonId === l.id);
            const done = (prog?.completedStageIds.length ?? 0) >= l.thresholds.theoryStagesRequired;
            return (
              <Chip
                key={l.id}
                label={`${l.lessonNumber ?? ''} ${l.title}`}
                clickable
                onClick={() => navigate(`/learn/${l.id}`)}
                color={active ? 'primary' : 'default'}
                variant={active ? 'filled' : 'outlined'}
                icon={done ? <CheckCircleOutlineIcon /> : undefined}
                sx={{ fontWeight: active ? 700 : 500 }}
              />
            );
          })}
          <Chip
            label={`${getMasteryCodeForModule(activeModule)} Module Mastery Challenge`}
            clickable
            onClick={() => navigate(`/mastery?module=${activeModule.id}`)}
            sx={{
              bgcolor: 'accentWarmSoft',
              color: 'accentWarm',
              fontWeight: 700,
            }}
          />
        </Stack>
      </Paper>

      <Box>
        <Stack direction="row" spacing={1} sx={{ mb: 1 }} flexWrap="wrap" useFlexGap>
          <Chip
            size="small"
            label={`Lesson ${lesson.lessonNumber ?? '1.1'} · ${lesson.category}`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
          />
          <Chip
            size="small"
            label={lesson.difficulty}
            sx={{ bgcolor: 'surfaceRecessed' }}
          />
          {lesson.primaryMechanic && (
            <Chip
              size="small"
              label={lesson.primaryMechanic}
              variant="outlined"
            />
          )}
        </Stack>
        <Typography variant="h1">{lesson.title}</Typography>
        {lesson.tagline && (
          <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 600, mt: 0.5 }}>
            {lesson.tagline}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          {lesson.learningObjective}
        </Typography>
        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mt: 1.5 }}>
          {lesson.secondarySkills.map((skill) => (
            <Chip key={skill} size="small" label={skill} variant="outlined" />
          ))}
        </Stack>
      </Box>

      {/* Theory Stages */}
      <Paper sx={{ p: { xs: 2, sm: 2.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
          <Typography variant="h3">Lesson Stages</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
            {completedIds.size} / {lesson.stages.length} completed
          </Typography>
        </Stack>

        <Stack spacing={1.25}>
          {lesson.stages.map((st, idx) => {
            const done = completedIds.has(st.id);
            return (
              <Box
                key={st.id}
                sx={{
                  p: 1.75,
                  borderRadius: 2,
                  bgcolor: 'surfaceRecessed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                      STAGE {st.stageNumber}
                    </Typography>
                    {done && (
                      <CheckCircleOutlineIcon
                        sx={{ fontSize: 16, color: 'primary.main' }}
                      />
                    )}
                  </Stack>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {st.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {st.subtitle}
                  </Typography>
                </Box>
                <Button
                  variant={done ? 'outlined' : 'contained'}
                  size="small"
                  onClick={() => handleOpenStage(idx)}
                >
                  {done ? 'Revisit' : 'Open'}
                </Button>
              </Box>
            );
          })}
        </Stack>
      </Paper>

      {/* Guided Practice */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.5 }}>
          Interactive Practice ({lesson.exercises.length} scenarios)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.75 }}>
          Reading alone is never enough. Practise {lesson.title.toLowerCase()} with immediate feedback.
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          <Chip
            size="small"
            label={`Objective: ${lessonObjAttempts}/${lesson.thresholds.guidedObjectiveAttemptsRequired}`}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
          <Chip
            size="small"
            label={`Interactive / Open: ${lessonOpenAttempts}/${lesson.thresholds.guidedOpenEndedAttemptsRequired}`}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
        </Stack>
        <Button
          variant="contained"
          fullWidth
          onClick={() =>
            navigate(
              `/practice/session?lessonId=${lesson.id}&filter=mixed&reps=${Math.min(5, lesson.exercises.length)}&mode=guided`,
            )
          }
        >
          Start lesson practice ({Math.min(5, lesson.exercises.length)} repetitions)
        </Button>
      </Paper>

      {/* Worked Examples & Counterexamples (when present) */}
      {(lesson.workedExamples?.length || lesson.counterexamples?.length) && (
        <Accordion
          disableGutters
          elevation={0}
          sx={{
            bgcolor: 'background.paper',
            borderRadius: '14px !important',
            '&:before': { display: 'none' },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h4">Worked examples & counterexamples</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              {lesson.workedExamples?.map((we) => (
                <Box key={we.id} sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                  <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                    WORKED EXAMPLE · {we.context.toUpperCase()}
                  </Typography>
                  <Box sx={{ my: 1 }}>
                    <DialogueBlock turns={we.dialogue} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {we.takeaway}
                  </Typography>
                </Box>
              ))}
              {lesson.counterexamples?.map((ce) => (
                <Box key={ce.id} sx={{ p: 1.75, borderRadius: 2, bgcolor: 'warningSoft' }}>
                  <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
                    COUNTEREXAMPLE · {ce.title.toUpperCase()}
                  </Typography>
                  <Box sx={{ my: 1 }}>
                    <DialogueBlock turns={ce.dialogue} />
                  </Box>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    <strong>Why it backfires:</strong> {ce.whyItBackfires}
                  </Typography>
                  <Typography variant="body2" color="primary.main">
                    <strong>Alternative:</strong> “{ce.betterAlternative}”
                  </Typography>
                </Box>
              ))}
            </Stack>
          </AccordionDetails>
        </Accordion>
      )}

      {/* Expandable Sources and further reading */}
      <Accordion
        disableGutters
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderRadius: '14px !important',
          '&:before': { display: 'none' },
        }}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Sources and further reading</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            All source summaries are stored locally and readable offline. External links are optional for further reading when online.
          </Typography>
          <Stack spacing={2}>
            {lesson.sources.map((src) => (
              <Box
                key={src.id}
                sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}
              >
                <Chip
                  size="small"
                  label={
                    src.kind === 'research'
                      ? 'Research paper'
                      : src.kind === 'book'
                        ? 'Book excerpt'
                        : 'UNMUTE coaching framework'
                  }
                  sx={{ mb: 0.75, fontWeight: 600 }}
                />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {src.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>
                  {src.authorsOrCreator} ({src.year})
                  {src.publication ? ` · ${src.publication}` : ''}
                  {src.doi ? ` · DOI: ${src.doi}` : ''}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.75 }}>
                  {src.summary}
                </Typography>
                {src.limitations && (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Note: {src.limitations}
                  </Typography>
                )}
                {src.url && (
                  <Button
                    size="small"
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    endIcon={<OpenInNewIcon fontSize="small" />}
                    sx={{ mt: 0.75, px: 0 }}
                  >
                    Read source online
                  </Button>
                )}
              </Box>
            ))}
          </Stack>
        </AccordionDetails>
      </Accordion>
    </Stack>
  );
}

function StageReader({ stage }: { stage: TheoryStage }) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);
  const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);
  const [selectedBalanceId, setSelectedBalanceId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedOptionId(null);
    setSelectedTypeId(null);
    setSelectedDetailId(null);
    setSelectedBalanceId(null);
  }, [stage.id]);

  return (
    <Paper sx={{ p: { xs: 2.25, sm: 3 } }}>
      <Stack spacing={2.25}>
        <Box>
          <Chip
            size="small"
            label={stage.attributionLabel}
            sx={{ bgcolor: 'surfaceRecessed', mb: 1, fontWeight: 600 }}
          />
          <Typography variant="h1">{stage.title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {stage.subtitle}
          </Typography>
        </Box>

        {stage.paragraphs.map((p, i) => (
          <Typography key={i} variant="body1">
            {p}
          </Typography>
        ))}

        {stage.callout && (
          <FeedbackBanner
            tone="coaching"
            title={stage.callout.title}
            body={stage.callout.body}
          />
        )}

        {/* Stage 1 interactive check */}
        {stage.initialCheck && (
          <Stack spacing={2}>
            <DialogueBlock turns={stage.initialCheck.dialogue} />
            <Typography variant="h4">{stage.initialCheck.question}</Typography>
            <Stack spacing={1}>
              {stage.initialCheck.options.map((opt) => (
                <Button
                  key={opt.id}
                  variant={selectedOptionId === opt.id ? 'contained' : 'outlined'}
                  color={selectedOptionId === opt.id ? 'primary' : 'inherit'}
                  onClick={() => setSelectedOptionId(opt.id)}
                  sx={{ justifyContent: 'flex-start', textAlign: 'left', py: 1.25 }}
                >
                  {opt.text}
                </Button>
              ))}
            </Stack>
            {selectedOptionId && (
              <>
                {(() => {
                  const chosen = stage.initialCheck.options.find(
                    (o) => o.id === selectedOptionId,
                  );
                  if (!chosen) return null;
                  return (
                    <FeedbackBanner
                      tone={chosen.isBest ? 'positive' : 'coaching'}
                      title={chosen.isBest ? 'Exactly' : 'Look closer'}
                      body={chosen.feedback}
                    />
                  );
                })()}
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 1 }}>
                  A more responsive version:
                </Typography>
                <DialogueBlock turns={stage.initialCheck.improvedDialogue} />
                <Typography variant="body2" color="text.secondary">
                  {stage.initialCheck.closingNote}
                </Typography>
              </>
            )}
          </Stack>
        )}

        {/* Stage 3 interactive question type explorer */}
        {stage.questionTypeExplorer && (
          <Stack spacing={2}>
            <DialogueBlock turns={stage.questionTypeExplorer.contextDialogue} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Tap a question type to see an example and what it does:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {stage.questionTypeExplorer.items.map((item) => (
                <Chip
                  key={item.id}
                  label={item.label}
                  clickable
                  color={selectedTypeId === item.id ? 'primary' : 'default'}
                  variant={selectedTypeId === item.id ? 'filled' : 'outlined'}
                  onClick={() => setSelectedTypeId(item.id)}
                />
              ))}
            </Stack>
            {selectedTypeId && (
              (() => {
                const found = stage.questionTypeExplorer.items.find(
                  (it) => it.id === selectedTypeId,
                );
                if (!found) return null;
                return (
                  <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                    <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
                      {found.label}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600, my: 0.75 }}>
                      {found.response}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {found.explanation}
                    </Typography>
                  </Box>
                );
              })()
            )}
          </Stack>
        )}

        {/* Stage 4 interactive detail explorer */}
        {stage.detailExplorer && (
          <Stack spacing={2}>
            <Stack spacing={1}>
              {stage.detailExplorer.frameworkSteps.map((s) => (
                <Box key={s.step} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                  <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
                    {s.step}
                  </Typography>
                  <Typography variant="body2">{s.description}</Typography>
                </Box>
              ))}
            </Stack>

            {stage.detailExplorer.examples.map((ex) => (
              <Box key={ex.id} sx={{ p: 2, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                  {ex.contextLabel.toUpperCase()}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ fontFamily: '"Newsreader", Georgia, serif', fontSize: '1.1rem', my: 1 }}
                >
                  “{ex.statement}”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                  Tap a detail to reveal a follow-up:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {ex.details.map((d) => (
                    <Chip
                      key={d.id}
                      label={d.phrase}
                      clickable
                      color={selectedDetailId === d.id ? 'primary' : 'default'}
                      variant={selectedDetailId === d.id ? 'filled' : 'outlined'}
                      onClick={() => setSelectedDetailId(d.id)}
                    />
                  ))}
                </Stack>
                {ex.details.some((d) => d.id === selectedDetailId) && (
                  (() => {
                    const detail = ex.details.find((d) => d.id === selectedDetailId);
                    if (!detail) return null;
                    return (
                      <Box sx={{ mt: 1.5, p: 1.5, borderRadius: 2, bgcolor: 'background.paper' }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          “{detail.sampleFollowUp}”
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {detail.contextNote}
                        </Typography>
                      </Box>
                    );
                  })()
                )}
                {ex.sensitivityNote && (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.25 }}>
                    Sensitivity note: {ex.sensitivityNote}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>
        )}

        {/* Stage 5 balance explorer */}
        {stage.balanceExplorer && (
          <Stack spacing={2}>
            <Stack spacing={1}>
              {stage.balanceExplorer.patternSteps.map((s) => (
                <Box key={s.step} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                  <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
                    {s.step}
                  </Typography>
                  <Typography variant="body2">{s.example}</Typography>
                </Box>
              ))}
            </Stack>

            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {stage.balanceExplorer.contextStatement}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {stage.balanceExplorer.scenarios.map((sc) => (
                <Chip
                  key={sc.id}
                  label={sc.label}
                  clickable
                  color={selectedBalanceId === sc.id ? 'primary' : 'default'}
                  variant={selectedBalanceId === sc.id ? 'filled' : 'outlined'}
                  onClick={() => setSelectedBalanceId(sc.id)}
                />
              ))}
            </Stack>
            {selectedBalanceId && (
              (() => {
                const sc = stage.balanceExplorer.scenarios.find(
                  (s) => s.id === selectedBalanceId,
                );
                if (!sc) return null;
                return (
                  <Stack spacing={1.25}>
                    <DialogueBlock turns={sc.dialogue} />
                    <Typography variant="body2" color="text.secondary">
                      {sc.coachingNote}
                    </Typography>
                  </Stack>
                );
              })()
            )}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
