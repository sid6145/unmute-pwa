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
import TransformOutlinedIcon from '@mui/icons-material/TransformOutlined';
import BalanceOutlinedIcon from '@mui/icons-material/BalanceOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import SupportOutlinedIcon from '@mui/icons-material/SupportOutlined';
import type {
  ConversationBalanceExercise,
  ConversationRescueExercise,
  DepthExplorerExercise,
  QuestionTransformExercise,
  TopicBridgeExercise,
} from '../types/content';
import {
  evaluateConversationBalance,
  evaluateConversationRescue,
  getPresentedOptions,
} from '../engine/evaluation';
import type { ExerciseCompletionPayload } from './ExerciseRenderer';
import { DialogueBlock } from './DialogueBlock';
import { FeedbackBanner } from './FeedbackBanner';

/* ---------------- 1.2: Question Transformation ---------------- */
export function QuestionTransformView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: QuestionTransformExercise;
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
        <TransformOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Question transformation
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'warningSoft' }}>
        <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
          ORDINARY / CLOSED QUESTION
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, mt: 0.25 }}>
          “{exercise.basicQuestion}”
        </Typography>
      </Box>

      {!revealed ? (
        <>
          <TextField
            label="Rewrite to invite a richer answer"
            multiline
            minRows={2}
            value={rewrite}
            onChange={(e) => setRewrite(e.target.value)}
            placeholder="How could you ask about their experience, motivation, or perspective?"
            fullWidth
          />
          <Button variant="contained" fullWidth onClick={() => setRevealed(true)}>
            Compare & see alternatives
          </Button>
        </>
      ) : (
        <Stack spacing={2}>
          {rewrite.trim() && (
            <Box
              sx={{
                p: 1.75,
                borderRadius: 2,
                bgcolor: 'primarySoft',
                borderLeft: '3px solid',
                borderColor: 'primary.main',
              }}
            >
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                YOUR TRANSFORMED QUESTION
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, mt: 0.25 }}>
                “{rewrite.trim()}”
              </Typography>
            </Box>
          )}

          <FeedbackBanner
            tone="positive"
            title="What to check in your wording"
            body={exercise.coachingNote}
          />

          <Stack spacing={1.25}>
            {exercise.alternatives.map((alt, i) => (
              <Box key={i} sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                <Chip
                  size="small"
                  label={alt.angle}
                  sx={{ mb: 0.75, bgcolor: 'background.paper', fontWeight: 700 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  “{alt.question}”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                  {alt.whyItWorks}
                </Typography>
              </Box>
            ))}
          </Stack>

          {exercise.counterexampleNote && (
            <Typography variant="caption" color="text.secondary">
              Note: {exercise.counterexampleNote}
            </Typography>
          )}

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

/* ---------------- 1.3: Conversation Balance ---------------- */
const MOVE_COLORS: Record<string, { label: string; bg: string; fg: string }> = {
  question: { label: 'Question', bg: 'warningSoft', fg: 'warning.main' },
  acknowledgment: { label: 'Acknowledgment', bg: 'primarySoft', fg: 'primary.main' },
  share: { label: 'Personal share', bg: 'accentWarmSoft', fg: 'accentWarm' },
  observation: { label: 'Observation', bg: 'infoSoft', fg: 'info.main' },
  'topic-change': { label: 'Topic change', bg: 'surfaceRecessed', fg: 'text.secondary' },
};

export function ConversationBalanceView({
  exercise,
  shuffleSeed = exercise.id,
  markedDifficult,
  onComplete,
}: {
  exercise: ConversationBalanceExercise;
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
    () => (submitted && selectedId ? evaluateConversationBalance(exercise, selectedId) : null),
    [exercise, selectedId, submitted],
  );

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <BalanceOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Conversation balance
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>

      <Stack spacing={1}>
        {exercise.turns.map((turn, idx) => {
          const isUser = turn.speaker === 'You';
          const badge = MOVE_COLORS[turn.moveType];
          return (
            <Box
              key={idx}
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: isUser ? 'background.default' : 'surfaceRecessed',
                border: isUser ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {turn.speaker}
                </Typography>
                {isUser && badge && (
                  <Chip
                    size="small"
                    label={badge.label}
                    sx={{ bgcolor: badge.bg, color: badge.fg, height: 22, fontSize: '0.72rem' }}
                  />
                )}
              </Stack>
              <Typography variant="body2">“{turn.text}”</Typography>
            </Box>
          );
        })}
      </Stack>

      <Stack spacing={1.25}>
        {presentedOptions.map((opt) => (
          <Button
            key={opt.id}
            variant={selectedId === opt.id ? 'contained' : 'outlined'}
            color={submitted && opt.isBalanced ? 'primary' : selectedId === opt.id ? 'primary' : 'inherit'}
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
              title={`${chosen.moveLabel} — ${
                evaluation.assessment === 'effective'
                  ? 'Balanced reciprocity'
                  : evaluation.assessment === 'partially-effective'
                    ? 'Works in some moments — notice the trade-off'
                    : 'Notice the pattern'
              }`}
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

/* ---------------- 1.4: Conversational Depth Explorer ---------------- */
export function DepthExplorerView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: DepthExplorerExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [exploredCount, setExploredCount] = useState(0);

  useEffect(() => {
    setSelectedLevel(null);
    setExploredCount(0);
  }, [exercise.id]);

  const active = exercise.levels.find((l) => l.level === selectedLevel);

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <LayersOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Conversational depth explorer
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>
      <Typography variant="body2" color="text.secondary">
        Setting: {exercise.setting}
      </Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Typography variant="caption" color="text.secondary">
        Tap any rung on the depth ladder to inspect its effect (deeper is not always better):
      </Typography>

      <Stack spacing={1}>
        {exercise.levels.map((lvl) => {
          const isSelected = selectedLevel === lvl.level;
          return (
            <Box
              key={lvl.level}
              role="button"
              tabIndex={0}
              onClick={() => {
                setSelectedLevel(lvl.level);
                setExploredCount((c) => c + 1);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedLevel(lvl.level);
                  setExploredCount((c) => c + 1);
                }
              }}
              sx={{
                p: 1.5,
                borderRadius: 2,
                cursor: 'pointer',
                bgcolor: isSelected ? 'primarySoft' : 'surfaceRecessed',
                border: '1px solid',
                borderColor: isSelected ? 'primary.main' : 'transparent',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                  LEVEL {lvl.level} · {lvl.levelName.toUpperCase()}
                </Typography>
                <Chip
                  size="small"
                  label={
                    lvl.appropriateness === 'comfortable'
                      ? 'Comfortable'
                      : lvl.appropriateness === 'contextual'
                        ? 'Context-dependent'
                        : 'May feel intrusive'
                  }
                  sx={{
                    height: 22,
                    fontSize: '0.7rem',
                    bgcolor:
                      lvl.appropriateness === 'intrusive'
                        ? 'warningSoft'
                        : 'background.paper',
                  }}
                />
              </Stack>
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                “{lvl.question}”
              </Typography>
            </Box>
          );
        })}
      </Stack>

      {active && (
        <FeedbackBanner
          tone={active.appropriateness === 'intrusive' ? 'coaching' : 'positive'}
          title={`Level ${active.level}: ${active.levelName}`}
          body={active.effectNote}
        />
      )}

      {exercise.boundaryOption && (
        <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'accentWarmSoft' }}>
          <Typography variant="caption" sx={{ color: 'accentWarm', fontWeight: 700 }}>
            BOUNDARY-RESPECTING PIVOT
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>
            “{exercise.boundaryOption.text}”
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {exercise.boundaryOption.explanation}
          </Typography>
        </Box>
      )}

      <Button
        variant="contained"
        fullWidth
        disabled={exploredCount === 0}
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
        Complete exploration
      </Button>
    </Stack>
  );
}

/* ---------------- 1.5: Interactive Topic Map & Bridge ---------------- */
export function TopicBridgeView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: TopicBridgeExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [transitionText, setTransitionText] = useState('');
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelectedBranch(null);
    setTransitionText('');
    setRevealed(false);
  }, [exercise.id]);

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <HubOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Interactive topic map
        </Typography>
      </Stack>

      <Typography variant="h3">
        Connect “{exercise.startingTopic}” → “{exercise.targetTopic}”
      </Typography>

      <DialogueBlock turns={[{ speaker: exercise.speakerName, text: exercise.statement }]} />

      <Paper sx={{ p: 2, bgcolor: 'surfaceRecessed', borderRadius: 2.5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
          POSSIBLE STEPPING STONES (OPTIONAL)
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {exercise.connectedBranches.map((branch) => (
            <Chip
              key={branch}
              label={branch}
              clickable
              color={selectedBranch === branch ? 'primary' : 'default'}
              variant={selectedBranch === branch ? 'filled' : 'outlined'}
              onClick={() => setSelectedBranch(branch)}
            />
          ))}
        </Stack>
      </Paper>

      {!revealed ? (
        <>
          <TextField
            label="Write a natural transition sentence"
            multiline
            minRows={2}
            value={transitionText}
            onChange={(e) => setTransitionText(e.target.value)}
            placeholder={
              selectedBranch
                ? `Bridge via “${selectedBranch}” toward ${exercise.targetTopic}…`
                : `How would you move naturally from ${exercise.startingTopic} to ${exercise.targetTopic}?`
            }
            fullWidth
          />
          <Button variant="contained" fullWidth onClick={() => setRevealed(true)}>
            See transition strategies
          </Button>
        </>
      ) : (
        <Stack spacing={2}>
          {transitionText.trim() && (
            <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'primarySoft' }}>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                YOUR TRANSITION
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>
                “{transitionText.trim()}”
              </Typography>
            </Box>
          )}

          <FeedbackBanner
            tone="positive"
            title="Multiple natural bridges work"
            body={exercise.coachingNote}
          />

          <Stack spacing={1.25}>
            {exercise.sampleBridges.map((b, i) => (
              <Box key={i} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                  {b.strategy.toUpperCase()}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.25 }}>
                  “{b.text}”
                </Typography>
              </Box>
            ))}
          </Stack>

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
                userNote: transitionText.trim() || undefined,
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

/* ---------------- 1.6: Conversation Rescue ---------------- */
export function ConversationRescueView({
  exercise,
  shuffleSeed = exercise.id,
  markedDifficult,
  onComplete,
}: {
  exercise: ConversationRescueExercise;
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
    () => (submitted && selectedId ? evaluateConversationRescue(exercise, selectedId) : null),
    [exercise, selectedId, submitted],
  );

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <SupportOutlinedIcon fontSize="small" color="primary" />
        <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
          Conversation rescue · Pause → Observe → Adapt
        </Typography>
      </Stack>

      <Typography variant="h3">{exercise.prompt}</Typography>
      <Typography variant="body2" color="text.secondary">
        Setting: {exercise.setting}
      </Typography>

      <DialogueBlock turns={exercise.history} />

      <Stack spacing={1.25}>
        {presentedOptions.map((opt) => (
          <Button
            key={opt.id}
            variant={selectedId === opt.id ? 'contained' : 'outlined'}
            color={submitted && opt.isEffective ? 'primary' : selectedId === opt.id ? 'primary' : 'inherit'}
            disabled={submitted}
            onClick={() => setSelectedId(opt.id)}
            sx={{ justifyContent: 'flex-start', textAlign: 'left', py: 1.35, borderColor: 'divider' }}
          >
            <Box>
              <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, opacity: 0.8 }}>
                {opt.actionType}
              </Typography>
              <Typography variant="body2">{opt.text}</Typography>
            </Box>
          </Button>
        ))}
      </Stack>

      {!submitted ? (
        <Button variant="contained" disabled={!selectedId} fullWidth onClick={() => setSubmitted(true)}>
          See how it lands
        </Button>
      ) : (
        chosen &&
        evaluation && (
          <Stack spacing={2}>
            <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                PLAUSIBLE OUTCOME
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.25 }}>
                {chosen.outcomePreview}
              </Typography>
            </Box>

            <FeedbackBanner
              tone={evaluation.assessment === 'effective' ? 'positive' : 'coaching'}
              title={
                evaluation.assessment === 'effective'
                  ? 'Effective adaptation'
                  : evaluation.assessment === 'partially-effective'
                    ? 'Partially effective — notice the trade-off'
                    : 'Notice the pressure or signal'
              }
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
