import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Collapse,
  FormControlLabel,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import FlagIcon from '@mui/icons-material/Flag';
import RefreshIcon from '@mui/icons-material/Refresh';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined';
import RouteOutlinedIcon from '@mui/icons-material/RouteOutlined';
import type {
  BranchChoice,
  ClassificationExercise,
  DetailIdentificationExercise,
  Exercise,
  FollowUpChoiceExercise,
  QuestionType,
} from '../types/content';
import {
  evaluateClassification,
  evaluateFollowUpChoice,
  getEffectiveSelfAssessmentCriteria,
  getPresentedOptions,
} from '../engine/evaluation';
import { getConversationalCoaching } from '../content/lessons/follow-up-questions/conversationalEnrichment';
import { DialogueBlock } from './DialogueBlock';
import { FeedbackBanner } from './FeedbackBanner';
import { CharacterAvatar } from './CharacterAvatar';
import { LayeredCoachingFeedback } from './LayeredCoachingFeedback';
import {
  ConversationBalanceView,
  ConversationRescueView,
  DepthExplorerView,
  QuestionTransformView,
  TopicBridgeView,
} from './ModuleExerciseViews';
import {
  EmotionExplorerView,
  MessageExplorerView,
  PerspectiveSwitchView,
  ReflectionRewriteView,
  SocialContextView,
  SupportSimulatorView,
} from './Module02ExerciseViews';

export interface ExerciseCompletionPayload {
  exerciseId: string;
  exerciseType: Exercise['type'];
  isObjective: boolean;
  isCorrect: boolean | null;
  selfAssessed: boolean;
  markedDifficult: boolean;
  userNote?: string;
}

interface ExerciseRendererProps {
  exercise: Exercise;
  isSaved: boolean;
  timerSeconds: 0 | 5 | 10 | 15;
  isRevisited?: boolean;
  hideContextCues?: boolean;
  lessonCriteria?: string[];
  shuffleSeed?: string;
  onToggleSave: (exerciseId: string) => void;
  onComplete: (payload: ExerciseCompletionPayload) => void;
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  introductory: 'Introductory',
  mirror: 'Mirror',
  'topic-switching': 'Topic-switching',
  'follow-up': 'Follow-up',
};

export function ExerciseRenderer({
  exercise,
  isSaved,
  timerSeconds,
  isRevisited = false,
  hideContextCues = false,
  lessonCriteria,
  shuffleSeed,
  onToggleSave,
  onComplete,
}: ExerciseRendererProps) {
  const effectiveSeed = shuffleSeed ?? exercise.id;
  const selfAssessmentCriteria = useMemo(
    () => getEffectiveSelfAssessmentCriteria(exercise, lessonCriteria),
    [exercise, lessonCriteria],
  );
  const [markedDifficult, setMarkedDifficult] = useState(false);

  useEffect(() => {
    setMarkedDifficult(false);
  }, [exercise.id]);

  return (
    <Paper
      sx={{
        p: { xs: 2.25, sm: 3 },
        borderRadius: 3,
        bgcolor: 'background.paper',
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Chip
            size="small"
            label={hideContextCues ? 'Independent practice' : exercise.contextTag}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
          {isRevisited && (
            <Chip
              size="small"
              label="Revisited"
              sx={{ bgcolor: 'infoSoft', color: 'info.main', fontWeight: 600 }}
            />
          )}
        </Stack>
        <Stack direction="row" spacing={0.5}>
          <Tooltip title={markedDifficult ? 'Marked as difficult' : 'Mark as difficult'}>
            <IconButton
              aria-label={markedDifficult ? 'Unmark as difficult' : 'Mark as difficult'}
              onClick={() => setMarkedDifficult((v) => !v)}
              color={markedDifficult ? 'warning' : 'default'}
              size="small"
            >
              {markedDifficult ? <FlagIcon fontSize="small" /> : <FlagOutlinedIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Tooltip title={isSaved ? 'Remove bookmark' : 'Save exercise for later'}>
            <IconButton
              aria-label={isSaved ? 'Remove bookmark' : 'Save exercise for later'}
              onClick={() => onToggleSave(exercise.id)}
              color={isSaved ? 'primary' : 'default'}
              size="small"
            >
              {isSaved ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      {exercise.type === 'classification' && (
        <ClassificationView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'follow-up-choice' && (
        <FollowUpChoiceView
          exercise={exercise}
          shuffleSeed={effectiveSeed}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'detail-identification' && (
        <DetailIdentificationView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {(exercise.type === 'open-ended' || exercise.type === 'rapid-fire') && (
        <OpenEndedOrRapidView
          exercise={exercise}
          timerSeconds={exercise.type === 'rapid-fire' ? timerSeconds : 0}
          selfAssessmentCriteria={selfAssessmentCriteria}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'branching-conversation' && (
        <BranchingView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'question-transform' && (
        <QuestionTransformView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'conversation-balance' && (
        <ConversationBalanceView
          exercise={exercise}
          shuffleSeed={effectiveSeed}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'depth-explorer' && (
        <DepthExplorerView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'topic-bridge' && (
        <TopicBridgeView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'conversation-rescue' && (
        <ConversationRescueView
          exercise={exercise}
          shuffleSeed={effectiveSeed}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'message-explorer' && (
        <MessageExplorerView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'reflection-rewrite' && (
        <ReflectionRewriteView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'emotion-explorer' && (
        <EmotionExplorerView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'perspective-switch' && (
        <PerspectiveSwitchView
          exercise={exercise}
          shuffleSeed={effectiveSeed}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'support-simulator' && (
        <SupportSimulatorView
          exercise={exercise}
          shuffleSeed={effectiveSeed}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}

      {exercise.type === 'social-context' && (
        <SocialContextView
          exercise={exercise}
          markedDifficult={markedDifficult}
          onComplete={onComplete}
        />
      )}
    </Paper>
  );
}

/* ---------------- Exercise A: Classification ---------------- */
function ClassificationView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: ClassificationExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selected, setSelected] = useState<QuestionType | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
  }, [exercise.id]);

  const evaluation = useMemo(
    () => (submitted && selected ? evaluateClassification(exercise, selected) : null),
    [exercise, selected, submitted],
  );

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          Identify the question type
        </Typography>
        <Typography variant="h3" sx={{ mt: 0.5 }}>
          How would you classify the highlighted question?
        </Typography>
      </Box>

      <DialogueBlock turns={exercise.dialogue} />

      <Box
        sx={{
          bgcolor: 'primarySoft',
          borderRadius: 2,
          px: 2,
          py: 1.25,
        }}
      >
        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, display: 'block' }}>
          TARGET QUESTION
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          “{exercise.targetQuestion}”
        </Typography>
      </Box>

      <Stack spacing={1.25}>
        {(['introductory', 'mirror', 'topic-switching', 'follow-up'] as QuestionType[]).map(
          (type) => {
            const isChosen = selected === type;
            const showCorrect = submitted && exercise.correctAnswer === type;
            return (
              <Button
                key={type}
                variant={isChosen ? 'contained' : 'outlined'}
                color={showCorrect ? 'primary' : isChosen ? 'primary' : 'inherit'}
                disabled={submitted}
                onClick={() => setSelected(type)}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  py: 1.25,
                  borderColor: isChosen ? 'primary.main' : 'divider',
                }}
              >
                {QUESTION_TYPE_LABELS[type]}
              </Button>
            );
          },
        )}
      </Stack>

      {!submitted ? (
        <Button
          variant="contained"
          disabled={!selected}
          onClick={() => setSubmitted(true)}
          fullWidth
        >
          Check answer
        </Button>
      ) : (
        evaluation && (
          <Stack spacing={2}>
            <FeedbackBanner
              tone={evaluation.isCorrect ? 'positive' : 'coaching'}
              title={
                evaluation.isCorrect
                  ? `That’s right — ${QUESTION_TYPE_LABELS[exercise.correctAnswer]}`
                  : `Another way to look at it: ${QUESTION_TYPE_LABELS[exercise.correctAnswer]}`
              }
              body={evaluation.explanation}
            />
            <Button
              variant="contained"
              fullWidth
              onClick={() =>
                onComplete({
                  exerciseId: exercise.id,
                  exerciseType: exercise.type,
                  isObjective: true,
                  isCorrect: evaluation.isCorrect,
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

/* ---------------- Exercise B: Follow-Up Choice ---------------- */
function FollowUpChoiceView({
  exercise,
  shuffleSeed,
  markedDifficult,
  onComplete,
}: {
  exercise: FollowUpChoiceExercise;
  shuffleSeed: string;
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

  const evaluation = useMemo(
    () => (submitted && selectedId ? evaluateFollowUpChoice(exercise, selectedId) : null),
    [exercise, selectedId, submitted],
  );

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          Choose your approach
        </Typography>
        <Typography variant="h3" sx={{ mt: 0.5 }}>
          {exercise.prompt}
        </Typography>
      </Box>

      <DialogueBlock
        turns={[
          {
            speaker: exercise.speakerName ?? 'Conversation partner',
            text: exercise.statement,
          },
        ]}
      />

      <Stack spacing={1.25}>
        {presentedOptions.map((opt) => {
          const isChosen = selectedId === opt.id;
          const isOptionEffective =
            opt.assessment ? opt.assessment === 'effective' : opt.isCorrect;
          return (
            <Button
              key={opt.id}
              variant={isChosen ? 'contained' : 'outlined'}
              color={submitted && isOptionEffective ? 'primary' : isChosen ? 'primary' : 'inherit'}
              disabled={submitted}
              onClick={() => setSelectedId(opt.id)}
              sx={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                py: 1.4,
                px: 2,
                lineHeight: 1.45,
                borderColor: isChosen ? 'primary.main' : 'divider',
              }}
            >
              {opt.text}
            </Button>
          );
        })}
      </Stack>

      {!submitted ? (
        <Button
          variant="contained"
          disabled={!selectedId}
          onClick={() => setSubmitted(true)}
          fullWidth
        >
          See how that lands
        </Button>
      ) : (
        evaluation && (
          <Stack spacing={2}>
            <FeedbackBanner
              tone={evaluation.assessment === 'effective' ? 'positive' : 'coaching'}
              title={
                evaluation.assessment === 'effective'
                  ? 'Good curiosity — that builds on what they shared'
                  : evaluation.assessment === 'partially-effective'
                    ? 'Reasonable in some moments — notice the trade-off'
                    : 'There’s another way to approach this'
              }
              body={`${evaluation.explanation}${evaluation.limitation ? ` ${evaluation.limitation}` : ''}${evaluation.alternative ? ` Alternative: “${evaluation.alternative}”` : ''}`}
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

/* ---------------- Exercise C: Detail Identification ---------------- */
function DetailIdentificationView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: DetailIdentificationExercise;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [selectedDetailIds, setSelectedDetailIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedDetailIds([]);
    setSubmitted(false);
  }, [exercise.id]);

  const toggleDetail = (id: string) => {
    if (submitted) return;
    setSelectedDetailIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          Spot the opportunity
        </Typography>
        <Typography variant="h3" sx={{ mt: 0.5 }}>
          Tap the phrases that could open a deeper thread
        </Typography>
      </Box>

      <DialogueBlock
        turns={[
          {
            speaker: exercise.speakerName ?? 'Speaker',
            text: exercise.statement,
          },
        ]}
      />

      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          Select one or more conversational handles:
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {exercise.suggestedDetails.map((detail) => {
            const active = selectedDetailIds.includes(detail.id);
            return (
              <Chip
                key={detail.id}
                label={detail.phrase}
                clickable={!submitted}
                onClick={() => toggleDetail(detail.id)}
                color={active ? 'primary' : 'default'}
                variant={active ? 'filled' : 'outlined'}
                sx={{ minHeight: 40, fontSize: '0.92rem' }}
              />
            );
          })}
        </Stack>
      </Box>

      {!submitted ? (
        <Button
          variant="contained"
          disabled={selectedDetailIds.length === 0}
          onClick={() => setSubmitted(true)}
          fullWidth
        >
          See what you picked up
        </Button>
      ) : (
        <Stack spacing={2}>
          <FeedbackBanner
            tone="positive"
            title="Suggested details & follow-up directions"
            body={exercise.coachingSummary}
          />
          <Stack spacing={1.25}>
            {exercise.suggestedDetails.map((d) => (
              <Box
                key={d.id}
                sx={{
                  p: 1.75,
                  borderRadius: 2,
                  bgcolor: 'surfaceRecessed',
                }}
              >
                <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700 }}>
                  “{d.phrase}”
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500 }}>
                  Example: “{d.sampleFollowUps[0]}”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                  {d.whyItWorks}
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

/* ---------------- Exercise D & E: Conversational Studio (Open-Ended & Rapid-Fire) ---------------- */
function OpenEndedOrRapidView({
  exercise,
  timerSeconds,
  selfAssessmentCriteria,
  markedDifficult,
  onComplete,
}: {
  exercise: Extract<Exercise, { type: 'open-ended' | 'rapid-fire' }>;
  timerSeconds: 0 | 5 | 10 | 15;
  selfAssessmentCriteria: string[];
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [typedResponse, setTypedResponse] = useState('');
  const [finalNote, setFinalNote] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(timerSeconds);

  const coaching = useMemo(() => getConversationalCoaching(exercise), [exercise]);

  useEffect(() => {
    setTypedResponse('');
    setFinalNote('');
    setRevealed(false);
    setShowHint(false);
    setCheckedItems([]);
    setSecondsLeft(timerSeconds);
  }, [exercise.id, timerSeconds]);

  useEffect(() => {
    if (timerSeconds === 0 || revealed || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerSeconds, revealed, secondsLeft]);

  const handleToggleCheck = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const handleRetry = () => {
    setTypedResponse('');
    setFinalNote('');
    setRevealed(false);
    setShowHint(false);
    setCheckedItems([]);
    setSecondsLeft(timerSeconds);
  };

  const timerProgress =
    timerSeconds > 0 ? ((timerSeconds - secondsLeft) / timerSeconds) * 100 : 0;

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
        <CharacterAvatar persona={coaching.persona} />
        {timerSeconds > 0 && (
          <Chip
            size="small"
            icon={<TimerOutlinedIcon />}
            label={secondsLeft > 0 ? `${secondsLeft}s` : 'Take your time'}
            sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
          />
        )}
      </Stack>

      {timerSeconds > 0 && (
        <LinearProgress
          variant="determinate"
          value={timerProgress}
          aria-label="Optional pacing timer"
          sx={{ borderRadius: 2, height: 6 }}
        />
      )}

      {exercise.type === 'open-ended' && (
        <Typography variant="body2" color="text.secondary">
          {exercise.situation}
        </Typography>
      )}

      {/* Conversational Bubble */}
      <Box
        sx={{
          bgcolor: 'surfaceRecessed',
          borderRadius: '18px 18px 18px 4px',
          p: { xs: 2, sm: 2.5 },
        }}
      >
        <Typography
          variant="body1"
          sx={{
            fontFamily: '"Newsreader", Georgia, serif',
            fontSize: '1.15rem',
            lineHeight: 1.55,
          }}
        >
          “{exercise.statement}”
        </Typography>
      </Box>

      {!revealed ? (
        <>
          <TextField
            label="What would you say next?"
            multiline
            minRows={2}
            value={typedResponse}
            onChange={(e) => setTypedResponse(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                setFinalNote(typedResponse.trim());
                setRevealed(true);
              }
            }}
            placeholder="Ask something you're genuinely curious about, or say it aloud (English, Hindi, or Hinglish)…"
            fullWidth
          />

          <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
            <Button
              size="small"
              color="inherit"
              startIcon={<TipsAndUpdatesOutlinedIcon fontSize="small" />}
              onClick={() => setShowHint((v) => !v)}
              sx={{ color: 'text.secondary' }}
            >
              {showHint ? 'Hide hint' : 'Need a hint?'}
            </Button>
            <Typography variant="caption" color="text.secondary">
              Optional typing · Private
            </Typography>
          </Stack>

          <Collapse in={showHint}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'accentWarmSoft' }}>
              <Typography variant="caption" sx={{ color: 'accentWarm', fontWeight: 700, display: 'block' }}>
                HINT
              </Typography>
              <Typography variant="body2">
                Look for a specific detail in what {exercise.speakerName} just said—like{' '}
                <strong>“{coaching.opportunities[0]?.phrase}”</strong>—and invite them to elaborate.
              </Typography>
            </Box>
          </Collapse>

          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setFinalNote(typedResponse.trim());
              setRevealed(true);
            }}
          >
            See how that lands
          </Button>
        </>
      ) : (
        <Stack spacing={2.5}>
          <LayeredCoachingFeedback
            speakerName={exercise.speakerName}
            statement={exercise.statement}
            initialResponse={typedResponse.trim()}
            opportunities={coaching.opportunities}
            styledAlternatives={coaching.styledAlternatives}
            plausibleReply={coaching.plausibleReply}
            coachingNote={
              exercise.type === 'open-ended' ? exercise.coachingNote : exercise.quickTip
            }
            onSaveImprovedResponse={(improved) => setFinalNote(improved)}
          />

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.25 }}>
              Quick self-check
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>
              Personal reflection only — your typed response is never auto-graded.
            </Typography>
            <Stack>
              {selfAssessmentCriteria.map((item, idx) => (
                <FormControlLabel
                  key={item}
                  control={
                    <Checkbox
                      checked={checkedItems.includes(idx)}
                      onChange={() => handleToggleCheck(idx)}
                      size="small"
                    />
                  }
                  label={<Typography variant="body2">{item}</Typography>}
                />
              ))}
            </Stack>
          </Box>

          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleRetry}
              sx={{ flex: 1 }}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              onClick={() =>
                onComplete({
                  exerciseId: exercise.id,
                  exerciseType: exercise.type,
                  isObjective: false,
                  isCorrect: null,
                  selfAssessed: true,
                  markedDifficult,
                  userNote: finalNote || undefined,
                })
              }
              sx={{ flex: 2 }}
            >
              Complete repetition
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}

/* ---------------- Exercise F: Branching Conversation + Conversation Map ---------------- */
function BranchingView({
  exercise,
  markedDifficult,
  onComplete,
}: {
  exercise: Extract<Exercise, { type: 'branching-conversation' }>;
  markedDifficult: boolean;
  onComplete: (p: ExerciseCompletionPayload) => void;
}) {
  const [currentNodeId, setCurrentNodeId] = useState(exercise.startNodeId);
  const [history, setHistory] = useState<
    Array<{
      speaker: string;
      text: string;
      styleLabel?: string;
      feedback?: string;
      isReasonable?: boolean;
      alternativeCount?: number;
    }>
  >([]);
  const [lastFeedback, setLastFeedback] = useState<{
    text: string;
    isReasonable: boolean;
  } | null>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    setCurrentNodeId(exercise.startNodeId);
    setHistory([]);
    setLastFeedback(null);
    setShowMap(false);
  }, [exercise.id, exercise.startNodeId]);

  const node = exercise.nodes[currentNodeId];

  const handleChoose = (choice: BranchChoice) => {
    const altCount = Math.max(0, (node.choices?.length ?? 1) - 1);
    setHistory((prev) => [
      ...prev,
      { speaker: node.speaker, text: node.text },
      {
        speaker: 'You',
        text: choice.text,
        styleLabel: choice.styleLabel,
        feedback: choice.feedback,
        isReasonable: choice.isReasonable,
        alternativeCount: altCount,
      },
    ]);
    setLastFeedback({ text: choice.feedback, isReasonable: choice.isReasonable });
    if (choice.nextNodeId) {
      setCurrentNodeId(choice.nextNodeId);
    }
  };

  const userTurns = history.filter((h) => h.speaker === 'You');
  const rapportMoments = userTurns.filter((h) => h.isReasonable).length;

  return (
    <Stack spacing={2.25}>
      <Box>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          Live conversation
        </Typography>
        <Typography variant="h3" sx={{ mt: 0.25 }}>
          {exercise.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {exercise.setting}
        </Typography>
      </Box>

      {history.length > 0 && (
        <Stack spacing={1}>
          {history.map((turn, idx) => (
            <Box
              key={idx}
              sx={{
                alignSelf: turn.speaker === 'You' ? 'flex-end' : 'flex-start',
                maxWidth: '88%',
                px: 1.75,
                py: 1.1,
                borderRadius:
                  turn.speaker === 'You' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                bgcolor: turn.speaker === 'You' ? 'primarySoft' : 'surfaceRecessed',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {turn.speaker}
                {turn.styleLabel ? ` · ${turn.styleLabel}` : ''}
              </Typography>
              <Typography variant="body2">“{turn.text}”</Typography>
            </Box>
          ))}
        </Stack>
      )}

      {lastFeedback && (
        <FeedbackBanner
          tone={lastFeedback.isReasonable ? 'positive' : 'coaching'}
          title={lastFeedback.isReasonable ? 'Conversational impact' : 'Another angle to consider'}
          body={lastFeedback.text}
        />
      )}

      <Box
        sx={{
          alignSelf: 'flex-start',
          maxWidth: '92%',
          bgcolor: 'surfaceRecessed',
          borderRadius: '18px 18px 18px 4px',
          borderLeft: '3px solid',
          borderColor: 'primary.main',
          p: 2,
        }}
      >
        <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
          {node.speaker.toUpperCase()}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontFamily: '"Newsreader", Georgia, serif',
            fontSize: '1.1rem',
            lineHeight: 1.55,
            mt: 0.25,
          }}
        >
          “{node.text}”
        </Typography>
      </Box>

      {node.stageNote && (
        <Typography variant="caption" color="text.secondary">
          {node.stageNote}
        </Typography>
      )}

      {!node.isEnd && node.choices ? (
        <Stack spacing={1.25}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
            How would you respond?
          </Typography>
          {node.choices.map((ch) => (
            <Button
              key={ch.id}
              variant="outlined"
              color="inherit"
              onClick={() => handleChoose(ch)}
              sx={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                py: 1.4,
                px: 2,
                borderColor: 'divider',
              }}
            >
              {ch.text}
            </Button>
          ))}
        </Stack>
      ) : (
        <Stack spacing={2}>
          {node.endSummary && (
            <FeedbackBanner
              tone="positive"
              title="That conversation went well"
              body={node.endSummary}
            />
          )}

          {/* Optional Conversation Map */}
          <Button
            variant="outlined"
            startIcon={<RouteOutlinedIcon />}
            onClick={() => setShowMap((v) => !v)}
          >
            {showMap ? 'Hide conversation map' : 'View conversation map'}
          </Button>

          <Collapse in={showMap}>
            <Paper sx={{ p: 2, bgcolor: 'surfaceRecessed', borderRadius: 2.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                Your conversation path ({rapportMoments} rapport{' '}
                {rapportMoments === 1 ? 'moment' : 'moments'})
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                Each step shows the approach you chose and whether other branches existed.
              </Typography>
              <Stack spacing={1.25}>
                {userTurns.map((turn, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      pl: 1.5,
                      borderLeft: '2.5px solid',
                      borderColor: turn.isReasonable ? 'primary.main' : 'warning.main',
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      Turn {idx + 1} · {turn.styleLabel}
                    </Typography>
                    <Typography variant="body2">{turn.feedback}</Typography>
                    {(turn.alternativeCount ?? 0) > 0 && (
                      <Typography variant="caption" color="text.secondary">
                        ({turn.alternativeCount} alternative{' '}
                        {turn.alternativeCount === 1 ? 'direction' : 'directions'} available here)
                      </Typography>
                    )}
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Collapse>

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
            Finish conversation
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
