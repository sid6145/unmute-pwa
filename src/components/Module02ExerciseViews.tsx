import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import RecordVoiceOverOutlinedIcon from '@mui/icons-material/RecordVoiceOverOutlined';
import PsychologyAltOutlinedIcon from '@mui/icons-material/PsychologyAltOutlined';
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';
import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import type {
  EmotionExplorerExercise,
  MessageExplorerExercise,
  PerspectiveSwitchExercise,
  ReflectionRewriteExercise,
  SocialContextExercise,
  SupportSimulatorExercise,
} from '../types/content';
import {
  evaluatePerspectiveSwitch,
  evaluateSupportTurn,
  getPresentedOptions,
} from '../engine/evaluation';
import type { ExerciseCompletionPayload } from './ExerciseRenderer';
import { DialogueBlock } from './DialogueBlock';
import { FeedbackBanner } from './FeedbackBanner';
import { HiddenPerspectivePanel } from './HiddenPerspectivePanel';

/* ---------------- 2.1: Message Explorer ---------------- */
const CUE_META: Record<
  MessageExplorerExercise['cues'][number]['cueType'],
  { label: string; bg: string; fg: string }
> = {
  'explicit-fact': { label: 'Explicit fact', bg: 'surfaceRecessed', fg: 'text.primary' },
  'expressed-feeling': { label: 'Expressed feeling', bg: 'primarySoft', fg: 'primary.main' },
  'possible-cue': { label: 'Possible cue', bg: 'accentWarmSoft', fg: 'accentWarm' },
  context: { label: 'Context', bg: 'infoSoft', fg: 'info.main' },
};

export function MessageExplorerView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: MessageExplorerExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedCueIds, setSelectedCueIds] = useState<string[]>([]);
  const [userCheck, setUserCheck] = useState('');
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelectedCueIds([]);
    setUserCheck('');
    setRevealed(false);
  }, [exercise.id]);

  const toggleCue = (id: string) => {
    if (revealed) return;
    setSelectedCueIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <SearchOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Message explorer · Observe → Interpret → Check
        </Typography>
      </Stack>

      <Typography variant="body2" color="text.secondary">
        Setting: {exercise.setting}
      </Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Tap any phrases that carry explicit facts or possible emotional cues:
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {exercise.cues.map((c) => {
            const active = selectedCueIds.includes(c.id);
            return (
              <Chip
                key={c.id}
                label={`“${c.phrase}”`}
                clickable={!revealed}
                onClick={() => toggleCue(c.id)}
                color={active ? 'primary' : 'default'}
                variant={active ? 'filled' : 'outlined'}
              />
            );
          })}
        </Stack>
      </Box>

      {!revealed ? (
        <>
          <TextField
            label="How would you check respectfully? (optional)"
            multiline
            minRows={2}
            value={userCheck}
            onChange={(e) => setUserCheck(e.target.value)}
            placeholder="Ask a gentle question without assuming you know why…"
            fullWidth
          />
          <Button
            variant="contained"
            fullWidth
            disabled={selectedCueIds.length === 0 && !userCheck.trim()}
            onClick={() => setRevealed(true)}
          >
            See observation breakdown
          </Button>
        </>
      ) : (
        <Stack spacing={2}>
          <Stack spacing={1}>
            {exercise.cues.map((c) => {
              const meta = CUE_META[c.cueType];
              return (
                <Box key={c.id} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <Chip
                      size="small"
                      label={meta.label}
                      sx={{ bgcolor: meta.bg, color: meta.fg, fontWeight: 700 }}
                    />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      “{c.phrase}”
                    </Typography>
                  </Stack>
                  <Typography variant="body2">{c.note}</Typography>
                </Box>
              );
            })}
          </Stack>

          <Paper sx={{ p: 1.75, bgcolor: 'surfaceRecessed', borderRadius: 2 }}>
            <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
              WHAT REMAINS UNKNOWN
            </Typography>
            {exercise.unknowns.map((u, i) => (
              <Typography key={i} variant="body2">
                • {u}
              </Typography>
            ))}
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, display: 'block', mt: 1 }}>
              RESPECTFUL WAYS TO CHECK
            </Typography>
            {exercise.respectfulChecks.map((r, i) => (
              <Typography key={i} variant="body2">
                • “{r}”
              </Typography>
            ))}
          </Paper>

          {exercise.hiddenPerspective && (
            <HiddenPerspectivePanel
              speakerName={exercise.speakerName}
              data={exercise.hiddenPerspective}
            />
          )}

          <FeedbackBanner
            tone="positive"
            title="Key distinction"
            body={exercise.coachingNote}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={() =>
              onComplete({
                exerciseId: exercise.id,
                exerciseType: exercise.type,
                isObjective: false,
                isCorrect: null,
                selfAssessed: true,
                markedDifficult,
                userNote: userCheck.trim() || undefined,
              })
            }
          >
            Continue
          </Button>
        </Stack>
      )}
    </Stack>
  );
}

/* ---------------- 2.2: Reflection Reconstruction ---------------- */
export function ReflectionRewriteView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: ReflectionRewriteExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [rewrite, setRewrite] = useState('');
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRewrite('');
    setRevealed(false);
  }, [exercise.id]);

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <RecordVoiceOverOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Reflection reconstruction
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'warningSoft' }}>
        <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
          {exercise.weakLabel.toUpperCase()}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>
          “{exercise.weakReflection}”
        </Typography>
      </Box>

      {!revealed ? (
        <>
          <TextField
            label="Reflect what matters in natural words"
            multiline
            minRows={2}
            value={rewrite}
            onChange={(e) => setRewrite(e.target.value)}
            placeholder="Capture the core meaning without parroting every word…"
            fullWidth
          />
          <Button variant="contained" fullWidth onClick={() => setRevealed(true)}>
            Compare reflections
          </Button>
        </>
      ) : (
        <Stack spacing={2}>
          {rewrite.trim() && (
            <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'primarySoft' }}>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                YOUR REFLECTION
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>
                “{rewrite.trim()}”
              </Typography>
            </Box>
          )}

          <Stack spacing={1.25}>
            {exercise.strongReflections.map((sr, i) => (
              <Box key={i} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                <Chip size="small" label={sr.style} sx={{ mb: 0.5, fontWeight: 700 }} />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  “{sr.text}”
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {sr.whyItWorks}
                </Typography>
              </Box>
            ))}
          </Stack>

          <FeedbackBanner
            tone="positive"
            title="What to check"
            body={exercise.coachingNote}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={() =>
              onComplete({
                exerciseId: exercise.id,
                exerciseType: exercise.type,
                isObjective: false,
                isCorrect: null,
                selfAssessed: true,
                markedDifficult,
                userNote: rewrite.trim() || undefined,
              })
            }
          >
            Complete repetition
          </Button>
        </Stack>
      )}
    </Stack>
  );
}

/* ---------------- 2.3: Emotion Vocabulary Explorer ---------------- */
export function EmotionExplorerView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: EmotionExplorerExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedLabels([]);
    setSubmitted(false);
  }, [exercise.id]);

  const toggle = (label: string) => {
    if (submitted) return;
    setSelectedLabels((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    );
  };

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <PsychologyAltOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Emotion vocabulary explorer
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {exercise.candidateEmotions.map((em) => {
          const active = selectedLabels.includes(em.label);
          return (
            <Chip
              key={em.label}
              label={em.label}
              clickable={!submitted}
              onClick={() => toggle(em.label)}
              color={active ? 'primary' : 'default'}
              variant={active ? 'filled' : 'outlined'}
            />
          );
        })}
        {exercise.allowInsufficientInfo && (
          <Chip
            label="Insufficient information"
            clickable={!submitted}
            onClick={() => toggle('Insufficient information')}
            color={selectedLabels.includes('Insufficient information') ? 'primary' : 'default'}
            variant={selectedLabels.includes('Insufficient information') ? 'filled' : 'outlined'}
          />
        )}
      </Stack>

      {!submitted ? (
        <Button
          variant="contained"
          fullWidth
          disabled={selectedLabels.length === 0}
          onClick={() => setSubmitted(true)}
        >
          Explore emotional nuances
        </Button>
      ) : (
        <Stack spacing={2}>
          <Stack spacing={1}>
            {exercise.candidateEmotions.map((em) => (
              <Box
                key={em.label}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: em.plausible ? 'primarySoft' : 'surfaceRecessed',
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, color: em.plausible ? 'primary.main' : 'text.primary' }}
                >
                  {em.label} {em.plausible ? '· Plausible' : '· Less likely from text alone'}
                </Typography>
                <Typography variant="body2">{em.nuance}</Typography>
              </Box>
            ))}
          </Stack>

          <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
              TENTATIVE WAYS TO CHECK OR ACKNOWLEDGE
            </Typography>
            {exercise.tentativeResponses.map((resp, i) => (
              <Typography key={i} variant="body2" sx={{ mt: 0.5 }}>
                • “{resp}”
              </Typography>
            ))}
          </Box>

          <FeedbackBanner tone="positive" title="Remember" body={exercise.coachingNote} />

          <Button
            variant="contained"
            fullWidth
            onClick={() =>
              onComplete({
                exerciseId: exercise.id,
                exerciseType: exercise.type,
                isObjective: false,
                isCorrect: null,
                selfAssessed: true,
                markedDifficult,
              })
            }
          >
            Continue
          </Button>
        </Stack>
      )}
    </Stack>
  );
}

/* ---------------- 2.4: Perspective Switch ---------------- */
export function PerspectiveSwitchView({
  exercise,
  shuffleSeed = exercise.id,
  markedDifficult,
  onComplete,
}: {
  exercise: PerspectiveSwitchExercise;
  shuffleSeed?: string;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedId(null);
    setSubmitted(false);
  }, [exercise.id]);

  const presentedOptions = useMemo(
    () => getPresentedOptions(exercise.options, shuffleSeed, exercise.shuffleOptions),
    [exercise.options, shuffleSeed, exercise.shuffleOptions],
  );

  const chosen = exercise.options.find((o) => o.id === selectedId);
  const evaluation = useMemo(
    () => (submitted && selectedId ? evaluatePerspectiveSwitch(exercise, selectedId) : null),
    [exercise, selectedId, submitted],
  );

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <CompareArrowsOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Perspective switch · Recognize → Acknowledge → Respond
        </Typography>
      </Stack>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 1.25,
        }}
      >
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
          <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
            OBSERVABLE EVENT
          </Typography>
          <Typography variant="body2">{exercise.breakdown.observableEvent}</Typography>
        </Box>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'warningSoft' }}>
          <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
            CHARACTER INTERPRETATION
          </Typography>
          <Typography variant="body2">{exercise.breakdown.characterInterpretation}</Typography>
        </Box>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'accentWarmSoft' }}>
          <Typography variant="caption" sx={{ color: 'accentWarm', fontWeight: 700 }}>
            POSSIBLE EMOTION
          </Typography>
          <Typography variant="body2">{exercise.breakdown.possibleEmotion}</Typography>
        </Box>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primarySoft' }}>
          <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
            ACTION / BOUNDARY
          </Typography>
          <Typography variant="body2">{exercise.breakdown.proposedActionOrBoundary}</Typography>
        </Box>
      </Box>

      <Stack spacing={1.25}>
        {presentedOptions.map((opt) => (
          <Button
            key={opt.id}
            variant={selectedId === opt.id ? 'contained' : 'outlined'}
            color={submitted && opt.isBalancedValidation ? 'primary' : selectedId === opt.id ? 'primary' : 'inherit'}
            disabled={submitted}
            onClick={() => setSelectedId(opt.id)}
            sx={{ justifyContent: 'flex-start', textAlign: 'left', py: 1.35, borderColor: 'divider' }}
          >
            {opt.text}
          </Button>
        ))}
      </Stack>

      {!submitted ? (
        <Button variant="contained" disabled={!selectedId} fullWidth onClick={() => setSubmitted(true)}>
          See how that lands
        </Button>
      ) : (
        chosen &&
        evaluation && (
          <Stack spacing={2}>
            <FeedbackBanner
              tone={evaluation.assessment === 'effective' ? 'positive' : 'coaching'}
              title={`${chosen.label}`}
              body={`${evaluation.explanation}${evaluation.limitation ? ` ${evaluation.limitation}` : ''} ${exercise.coachingNote}`}
            />
            <Button
              variant="contained"
              fullWidth
              onClick={() =>
                onComplete({
                  exerciseId: exercise.id,
                  exerciseType: exercise.type,
                  isObjective: evaluation.persistedCorrect !== null,
                  isCorrect: evaluation.persistedCorrect,
                  selfAssessed: false,
                  markedDifficult,
                })
              }
            >
              Continue
            </Button>
          </Stack>
        )
      )}
    </Stack>
  );
}

/* ---------------- 2.5: Support Decision Simulator ---------------- */
export function SupportSimulatorView({
  exercise,
  shuffleSeed = exercise.id,
  markedDifficult,
  onComplete,
}: {
  exercise: SupportSimulatorExercise;
  shuffleSeed?: string;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [turnIndex, setTurnIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [matchedCount, setMatchedCount] = useState(0);

  useEffect(() => {
    setTurnIndex(0);
    setSelectedChoiceId(null);
    setMatchedCount(0);
  }, [exercise.id]);

  const turn = exercise.turns[turnIndex];
  const presentedChoices = useMemo(
    () =>
      turn
        ? getPresentedOptions(turn.choices, `${shuffleSeed}:${turn.id}`, exercise.shuffleOptions)
        : [],
    [turn, shuffleSeed, exercise.shuffleOptions],
  );
  const turnEvaluation = useMemo(
    () => (turn && selectedChoiceId ? evaluateSupportTurn(turn, selectedChoiceId) : null),
    [turn, selectedChoiceId],
  );

  const handleNext = () => {
    const nextMatched = matchedCount + (turnEvaluation?.isCorrect ? 1 : 0);
    if (turnIndex + 1 >= exercise.turns.length) {
      onComplete({
        exerciseId: exercise.id,
        exerciseType: exercise.type,
        isObjective: true,
        isCorrect: nextMatched === exercise.turns.length,
        selfAssessed: false,
        markedDifficult,
      });
    } else {
      setMatchedCount(nextMatched);
      setTurnIndex((i) => i + 1);
      setSelectedChoiceId(null);
    }
  };

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" spacing={1} alignItems="center">
          <VolunteerActivismOutlinedIcon fontSize="small" color="primary" />
          <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
            Support simulator
          </Typography>
        </Stack>
        <Chip size="small" label={`Turn ${turnIndex + 1} of ${exercise.turns.length}`} />
      </Stack>

      <Typography variant="body2" color="text.secondary">
        {exercise.setting}
      </Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: turn.speakerText }]} />

      <Stack spacing={1.25}>
        {presentedChoices.map((ch) => (
          <Button
            key={ch.id}
            variant={selectedChoiceId === ch.id ? 'contained' : 'outlined'}
            color={turnEvaluation && ch.isMatched ? 'primary' : selectedChoiceId === ch.id ? 'primary' : 'inherit'}
            disabled={Boolean(turnEvaluation)}
            onClick={() => setSelectedChoiceId(ch.id)}
            sx={{ justifyContent: 'flex-start', textAlign: 'left', py: 1.35, borderColor: 'divider' }}
          >
            <Box>
              <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, opacity: 0.8 }}>
                {ch.actionLabel}
              </Typography>
              <Typography variant="body2">{ch.text}</Typography>
            </Box>
          </Button>
        ))}
      </Stack>

      {turnEvaluation && (
        <Stack spacing={2}>
          <FeedbackBanner
            tone={turnEvaluation.assessment === 'effective' ? 'positive' : 'coaching'}
            title={
              turnEvaluation.assessment === 'effective'
                ? 'Matched their support need'
                : turnEvaluation.assessment === 'partially-effective'
                  ? 'Reasonable in some moments — notice the cue'
                  : 'Notice what they were asking for'
            }
            body={`${turnEvaluation.explanation}${turnEvaluation.limitation ? ` ${turnEvaluation.limitation}` : ''}`}
          />
          <Button variant="contained" fullWidth onClick={handleNext}>
            {turnIndex + 1 >= exercise.turns.length ? 'Finish simulation' : 'Next turn'}
          </Button>
        </Stack>
      )}
    </Stack>
  );
}

/* ---------------- 2.6: Dynamic Social Context ---------------- */
export function SocialContextView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: SocialContextExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedEnvId, setSelectedEnvId] = useState(exercise.environments[0]?.id ?? '');
  const [visitedIds, setVisitedIds] = useState<Set<string>>(
    () => new Set(exercise.environments[0] ? [exercise.environments[0].id] : []),
  );

  useEffect(() => {
    const first = exercise.environments[0]?.id ?? '';
    setSelectedEnvId(first);
    setVisitedIds(new Set(first ? [first] : []));
  }, [exercise.id, exercise.environments]);

  const activeEnv =
    exercise.environments.find((e) => e.id === selectedEnvId) ?? exercise.environments[0];

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <PublicOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Same words, different context
        </Typography>
      </Stack>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Typography variant="caption" color="text.secondary">
        Switch environments to see how privacy, timing, and relationship change what works:
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {exercise.environments.map((env) => (
          <Chip
            key={env.id}
            label={env.environmentName}
            clickable
            color={env.id === activeEnv.id ? 'primary' : 'default'}
            variant={env.id === activeEnv.id ? 'filled' : 'outlined'}
            onClick={() => {
              setSelectedEnvId(env.id);
              setVisitedIds((prev) => new Set(prev).add(env.id));
            }}
          />
        ))}
      </Stack>

      {activeEnv && (
        <Paper sx={{ p: 2, bgcolor: 'surfaceRecessed', borderRadius: 2.5 }}>
          <Stack spacing={1.5}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              SETTING: {activeEnv.contextDetails.toUpperCase()}
            </Typography>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primarySoft' }}>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                CONTEXT-AWARE RESPONSE
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>
                “{activeEnv.appropriateResponse}”
              </Typography>
            </Box>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'warningSoft' }}>
              <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
                OUT OF PLACE HERE
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.25 }}>
                “{activeEnv.inappropriateResponse}”
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              {activeEnv.whyContextChangesIt}
            </Typography>
          </Stack>
        </Paper>
      )}

      <Button
        variant="contained"
        fullWidth
        disabled={visitedIds.size < Math.min(2, exercise.environments.length)}
        onClick={() =>
          onComplete({
            exerciseId: exercise.id,
            exerciseType: exercise.type,
            isObjective: false,
            isCorrect: null,
            selfAssessed: true,
            markedDifficult,
          })
        }
      >
        Complete comparison
      </Button>
    </Stack>
  );
}
