import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Paper,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import ReplayIcon from '@mui/icons-material/Replay';
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getMasteryCodeForModule,
  getMasteryMetaByModule,
  getModuleById,
  MODULES,
} from '../../content/curriculumIndex';
import { loadMasteryScenariosByModule } from '../../content/contentLoader';
import { useTrainingData } from '../../app/useTrainingData';
import { recordExerciseAttempt } from '../../database/repositories/trainingRepo';
import type {
  MasteryScenario,
  MasteryScenarioChoice,
  ScenarioState,
} from '../../types/content';
import {
  applyScenarioStateEffects,
  createInitialScenarioState,
  evaluateMasteryDebrief,
  getAvailableChoices,
  getMasteryProgressLabel,
  type MasteryTurnLog,
} from '../../engine/masterySimulation';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { HiddenPerspectivePanel } from '../../components/HiddenPerspectivePanel';

export function MasteryScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { exerciseAttempts, isLoaded } = useTrainingData();
  const requestedModuleId = searchParams.get('module');
  const activeModule =
    (requestedModuleId ? getModuleById(requestedModuleId, MODULES) : undefined) ?? MODULES[0];
  const selectedModuleId = activeModule.id;
  const scenarioMeta = useMemo(
    () => getMasteryMetaByModule(selectedModuleId),
    [selectedModuleId],
  );
  const masteryCode = getMasteryCodeForModule(activeModule);

  const [loadedScenarios, setLoadedScenarios] = useState<MasteryScenario[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const loadReqRef = useRef(0);

  const [activeScenario, setActiveScenario] = useState<MasteryScenario | null>(null);
  const [nodeId, setNodeId] = useState<string>('');
  const [scenarioState, setScenarioState] = useState<ScenarioState>({});
  const [attemptSeed, setAttemptSeed] = useState<string>('');
  const [history, setHistory] = useState<MasteryTurnLog[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDraftBox, setShowDraftBox] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [exploredTurnIdx, setExploredTurnIdx] = useState<number | null>(null);
  const recordedEndRef = useRef(false);
  const latestNodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reqId = ++loadReqRef.current;
    setLoadError(null);
    setActiveScenario(null);
    void loadMasteryScenariosByModule(selectedModuleId)
      .then((list) => {
        if (loadReqRef.current === reqId) {
          setLoadedScenarios(list);
        }
      })
      .catch((err: unknown) => {
        if (loadReqRef.current === reqId) {
          setLoadError(err instanceof Error ? err.message : 'Unable to load mastery scenarios.');
        }
      });
  }, [selectedModuleId, retryCount]);

  useEffect(() => {
    if (activeScenario && latestNodeRef.current && typeof latestNodeRef.current.scrollIntoView === 'function') {
      latestNodeRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [activeScenario, nodeId, prefersReducedMotion]);

  const filteredScenarios = loadedScenarios ?? [];

  const completedIds = useMemo(() => {
    const scenarioIds = new Set(scenarioMeta.map((sc) => sc.id));
    const set = new Set<string>();
    for (const att of exerciseAttempts) {
      if (scenarioIds.has(att.exerciseId)) {
        set.add(att.exerciseId);
      }
    }
    return set;
  }, [exerciseAttempts, scenarioMeta]);

  const startScenario = (sc: MasteryScenario) => {
    setActiveScenario(sc);
    setNodeId(sc.startNodeId);
    setScenarioState(createInitialScenarioState(sc));
    setAttemptSeed(`${sc.id}-${Date.now()}`);
    setHistory([]);
    setIsSubmitting(false);
    setShowDraftBox(false);
    setDraftText('');
    setExploredTurnIdx(null);
    recordedEndRef.current = false;
  };

  if (loadError) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Unable to load mastery scenarios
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

  if (!loadedScenarios) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 6, gap: 1.5 }}>
        <CircularProgress size={24} aria-label="Loading mastery scenarios" />
        <Typography variant="body2" color="text.secondary">
          Loading mastery scenarios…
        </Typography>
      </Box>
    );
  }

  if (!activeScenario) {
    return (
      <Stack spacing={3}>
        <Box>
          <Button
            startIcon={<ArrowBackIcon />}
            color="inherit"
            onClick={() => navigate(`/learn/${activeModule.lessonIds[0]}`)}
            sx={{ mb: 1, px: 0 }}
          >
            Back to Module {activeModule.number}
          </Button>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
            {MODULES.map((mod) => {
              const selected = mod.id === selectedModuleId;
              return (
                <Chip
                  key={mod.id}
                  label={`Module ${mod.number} · ${mod.title}`}
                  clickable
                  onClick={() => setSearchParams({ module: mod.id })}
                  color={selected ? 'primary' : 'default'}
                  variant={selected ? 'filled' : 'outlined'}
                  sx={{ fontWeight: 700 }}
                />
              );
            })}
          </Stack>
          <Chip
            size="small"
            label={`Lesson ${masteryCode} · Integrated Assessment`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700, mb: 1, display: 'inline-flex' }}
          />
          <Typography variant="h1">Module {activeModule.number} Mastery Challenge</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Apply everything from Module {activeModule.number} ({activeModule.title}) in unguided conversations. No mid-turn coaching interruptions—you’ll receive a full debrief at the end.
          </Typography>
        </Box>

        <Stack spacing={2}>
          {filteredScenarios.map((sc) => {
            const done = isLoaded && completedIds.has(sc.id);
            return (
              <Paper key={sc.id} sx={{ p: { xs: 2.25, sm: 2.75 } }}>
                <Stack spacing={1.25}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
                    <Chip
                      size="small"
                      label={sc.code}
                      sx={{ bgcolor: 'accentWarmSoft', color: 'accentWarm', fontWeight: 700 }}
                    />
                    {done && (
                      <Chip
                        size="small"
                        icon={<EmojiEventsOutlinedIcon />}
                        label="Completed"
                        sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
                      />
                    )}
                  </Stack>

                  <Typography variant="h3">{sc.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {sc.location} · {sc.availableTime}
                  </Typography>
                  <Typography variant="body2">
                    <strong>{sc.characterName}:</strong> {sc.characterSummary}
                  </Typography>

                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {sc.skillsTested.map((sk) => (
                      <Chip key={sk} size="small" label={sk} variant="outlined" />
                    ))}
                  </Stack>

                  <Button
                    variant="contained"
                    onClick={() => startScenario(sc)}
                    sx={{ alignSelf: 'flex-start', mt: 0.5 }}
                  >
                    {done ? 'Replay scenario' : 'Enter conversation'}
                  </Button>
                </Stack>
              </Paper>
            );
          })}
        </Stack>
      </Stack>
    );
  }

  const node = activeScenario.nodes[nodeId];

  const handleSelectChoice = async (ch: MasteryScenarioChoice) => {
    if (isSubmitting || !node) return;
    setIsSubmitting(true);

    const nextState = applyScenarioStateEffects(scenarioState, ch.stateEffects);
    const nextHistory: MasteryTurnLog[] = [
      ...history,
      {
        nodeId: node.id,
        speaker: node.speaker,
        text: node.text,
        contextEvent: node.contextEvent,
      },
      {
        nodeId: node.id,
        speaker: 'You',
        text: ch.text,
        choice: ch,
        stateSnapshot: scenarioState,
      },
    ];
    setHistory(nextHistory);
    setScenarioState(nextState);
    setDraftText('');
    setShowDraftBox(false);

    if (ch.nextNodeId) {
      const nextNode = activeScenario.nodes[ch.nextNodeId];
      setNodeId(ch.nextNodeId);

      if (nextNode?.isEnd && !recordedEndRef.current) {
        recordedEndRef.current = true;
        const debrief = evaluateMasteryDebrief(activeScenario, nextHistory, nextNode);
        await recordExerciseAttempt({
          id: `mastery-${activeScenario.id}-${Date.now()}`,
          sessionId: `mastery-${activeScenario.id}`,
          exerciseId: activeScenario.id,
          exerciseType: 'branching-conversation',
          isObjective: false,
          isCorrect: !debrief.hadMissed,
          selfAssessed: true,
          markedDifficult: debrief.hadMissed,
          createdAt: Date.now(),
        });
      }
    }
    setIsSubmitting(false);
  };

  if (node?.isEnd) {
    const debrief = evaluateMasteryDebrief(activeScenario, history, node);

    return (
      <Stack spacing={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          color="inherit"
          onClick={() => setActiveScenario(null)}
          sx={{ alignSelf: 'flex-start', px: 0 }}
        >
          All mastery scenarios
        </Button>

        <Paper sx={{ p: { xs: 2.25, sm: 3 } }}>
          <Stack spacing={2.5}>
            <Box>
              <Chip
                size="small"
                label={`${activeScenario.code} · Post-Conversation Debrief`}
                sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700, mb: 1 }}
              />
              <Typography variant="h1">{activeScenario.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {node.endOutcome}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {debrief.overallObservation}
              </Typography>
            </Box>

            <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                FINAL LINE · {node.speaker.toUpperCase()}
              </Typography>
              <Typography
                variant="body1"
                sx={{ fontFamily: '"Newsreader", Georgia, serif', fontSize: '1.08rem', mt: 0.5 }}
              >
                “{node.text}”
              </Typography>
            </Box>

            {debrief.strongestMoment && (
              <FeedbackBanner
                tone="positive"
                title={`Strongest moment · ${debrief.strongestMoment.skillTag}`}
                body={`In response to “${debrief.strongestMoment.promptText}”, you said: “${debrief.strongestMoment.responseText}” — ${debrief.strongestMoment.reason}${debrief.strongestMoment.consequence ? ` (${debrief.strongestMoment.consequence})` : ''}`}
              />
            )}

            {debrief.improvementOpportunity ? (
              <FeedbackBanner
                tone="coaching"
                title={`Improvement opportunity · ${debrief.improvementOpportunity.skillTag}`}
                body={`You said: “${debrief.improvementOpportunity.responseText}” — ${debrief.improvementOpportunity.limitation}${debrief.improvementOpportunity.alternative ? ` Alternative approach: “${debrief.improvementOpportunity.alternative}”` : ''}`}
              />
            ) : (
              <FeedbackBanner
                tone="positive"
                title="Consistent conversational judgment"
                body="Every turn balanced curiosity, context awareness, and respect for boundaries."
              />
            )}

            {debrief.adaptationAndRecovery && (
              <Box sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                  Adaptation & recovery
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {debrief.adaptationAndRecovery}
                </Typography>
              </Box>
            )}

            {debrief.observedSkills.length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Skills observed in this conversation
                </Typography>
                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {debrief.observedSkills.map((sk) => (
                    <Chip
                      key={sk.skillTag}
                      size="small"
                      label={`${sk.skillTag} · ${sk.status}`}
                      color={sk.status === 'Demonstrated' ? 'primary' : 'default'}
                      variant={sk.status === 'Demonstrated' ? 'filled' : 'outlined'}
                    />
                  ))}
                </Stack>
              </Box>
            )}

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Conversation transcript & response exploration
              </Typography>
              <Stack spacing={1}>
                {history.map((h, i) => {
                  const sourceNode = h.speaker === 'You' ? activeScenario.nodes[h.nodeId] : undefined;
                  const alternatives =
                    sourceNode?.choices?.filter(
                      (c) =>
                        c.id !== h.choice?.id &&
                        (!c.conditions ||
                          c.conditions.every((cond) => {
                            const val = (h.stateSnapshot ?? {})[cond.key];
                            if (cond.equals !== undefined && val !== cond.equals) return false;
                            if (cond.notEquals !== undefined && val === cond.notEquals) return false;
                            return true;
                          })),
                    ) ?? [];
                  const isExploring = exploredTurnIdx === i;

                  return (
                    <Box
                      key={i}
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: h.speaker === 'You' ? 'primarySoft' : 'surfaceRecessed',
                      }}
                    >
                      {h.contextEvent && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', fontStyle: 'italic', mb: 0.5 }}
                        >
                          {h.contextEvent}
                        </Typography>
                      )}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        gap={0.5}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          {h.speaker}
                          {h.choice ? ` · ${h.choice.skillTag}` : ''}
                        </Typography>
                        {h.speaker === 'You' && alternatives.length > 0 && (
                          <Button
                            size="small"
                            startIcon={<CompareArrowsOutlinedIcon />}
                            onClick={() => setExploredTurnIdx(isExploring ? null : i)}
                            sx={{ py: 0, minHeight: 28, fontSize: '0.75rem' }}
                          >
                            {isExploring ? 'Hide alternatives' : 'Explore another response'}
                          </Button>
                        )}
                      </Stack>
                      <Typography variant="body2">“{h.text}”</Typography>

                      {isExploring && alternatives.length > 0 && (
                        <Box
                          sx={{
                            mt: 1.25,
                            p: 1.25,
                            borderRadius: 1.5,
                            bgcolor: 'background.paper',
                            border: '1px solid',
                            borderColor: 'divider',
                          }}
                        >
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>
                            Exploratory preview (does not alter your recorded attempt):
                          </Typography>
                          <Stack spacing={1}>
                            {alternatives.map((alt) => {
                              const nextPreview = alt.nextNodeId
                                ? activeScenario.nodes[alt.nextNodeId]
                                : undefined;
                              return (
                                <Box key={alt.id}>
                                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                    “{alt.text}”
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                    {alt.skillTag}: {alt.strengthNote ?? alt.missedNote ?? ''}
                                  </Typography>
                                  {nextPreview && (
                                    <Typography
                                      variant="caption"
                                      color="primary.main"
                                      sx={{ display: 'block', mt: 0.25 }}
                                    >
                                      {nextPreview.speaker} would reply: “{nextPreview.text}”
                                    </Typography>
                                  )}
                                </Box>
                              );
                            })}
                          </Stack>
                        </Box>
                      )}
                    </Box>
                  );
                })}
              </Stack>
            </Box>

            {activeScenario.hiddenPerspective && (
              <HiddenPerspectivePanel
                speakerName={activeScenario.characterName}
                data={activeScenario.hiddenPerspective}
                defaultOpen
              />
            )}

            <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
              <Button
                variant="outlined"
                startIcon={<ReplayIcon />}
                onClick={() => startScenario(activeScenario)}
                sx={{ flex: 1, minWidth: 160 }}
              >
                Replay scenario
              </Button>
              <Button
                variant="contained"
                onClick={() => setActiveScenario(null)}
                sx={{ flex: 1, minWidth: 160 }}
              >
                Try another scenario
              </Button>
              <Button
                variant="text"
                onClick={() => navigate(`/practice?module=${activeModule.id}`)}
                sx={{ flexBasis: { xs: '100%', sm: 'auto' } }}
              >
                Practise Module {activeModule.number}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    );
  }

  const availableChoices = node ? getAvailableChoices(node, scenarioState, attemptSeed) : [];
  const turnCount = history.filter((h) => h.speaker === 'You').length;
  const progressLabel = node ? getMasteryProgressLabel(node, turnCount) : '';

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto', py: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          color="inherit"
          onClick={() => setActiveScenario(null)}
        >
          Exit scenario
        </Button>
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip size="small" label={progressLabel} variant="outlined" />
          <Chip size="small" label={activeScenario.code} />
        </Stack>
      </Stack>

      <Paper sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Stack spacing={2.25}>
          <Box>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
              {activeScenario.location} · {activeScenario.availableTime}
            </Typography>
            <Typography variant="h3">{activeScenario.title}</Typography>
            <Typography variant="caption" color="text.secondary">
              {activeScenario.characterName}: {activeScenario.characterSummary}
            </Typography>
          </Box>

          {history.length > 0 && (
            <Stack spacing={1}>
              {history.map((h, i) => (
                <Box
                  key={i}
                  sx={{
                    alignSelf: h.speaker === 'You' ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    px: 1.75,
                    py: 1,
                    borderRadius: 2,
                    bgcolor: h.speaker === 'You' ? 'primarySoft' : 'surfaceRecessed',
                  }}
                >
                  {h.contextEvent && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', fontStyle: 'italic', mb: 0.25 }}
                    >
                      {h.contextEvent}
                    </Typography>
                  )}
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    {h.speaker}
                  </Typography>
                  <Typography variant="body2">“{h.text}”</Typography>
                </Box>
              ))}
            </Stack>
          )}

          {node?.contextEvent && (
            <Box
              sx={{
                px: 1.75,
                py: 1,
                borderRadius: 1.5,
                bgcolor: 'accentWarmSoft',
                color: 'text.primary',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                {node.contextEvent}
              </Typography>
            </Box>
          )}

          <Box
            ref={latestNodeRef}
            aria-live="polite"
            sx={{
              bgcolor: 'surfaceRecessed',
              borderRadius: '18px 18px 18px 4px',
              borderLeft: '3px solid',
              borderColor: 'primary.main',
              p: 2,
            }}
          >
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
              {node?.speaker.toUpperCase()}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: '"Newsreader", Georgia, serif',
                fontSize: '1.12rem',
                lineHeight: 1.55,
                mt: 0.25,
              }}
            >
              “{node?.text}”
            </Typography>
          </Box>

          <Box>
            <Button
              size="small"
              startIcon={<EditNoteOutlinedIcon />}
              color="inherit"
              onClick={() => setShowDraftBox((v) => !v)}
              sx={{ px: 0.5, color: 'text.secondary' }}
            >
              {showDraftBox ? 'Hide personal draft' : 'Draft your own response first (optional)'}
            </Button>
            <Collapse in={showDraftBox}>
              <Box sx={{ mt: 1 }}>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  size="small"
                  label="How would you respond in your own words?"
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Optional thinking space before choosing the closest approach below…"
                />
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  Personal thinking space — select the authored response below that best matches your approach to continue.
                </Typography>
              </Box>
            </Collapse>
          </Box>

          <Stack spacing={1.25}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              How do you respond?
            </Typography>
            {availableChoices.map((ch) => (
              <Button
                key={ch.id}
                variant="outlined"
                color="inherit"
                disabled={isSubmitting}
                onClick={() => void handleSelectChoice(ch)}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  py: 1.4,
                  px: 2,
                  borderColor: 'divider',
                  whiteSpace: 'normal',
                  lineHeight: 1.45,
                }}
              >
                {ch.text}
              </Button>
            ))}
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
