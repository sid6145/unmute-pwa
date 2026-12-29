import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import {
  deleteReflection,
  saveReflection,
} from '../../database/repositories/trainingRepo';
import { getReflectionGuidance } from '../../engine/evaluation';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import type { ReflectionObstacle, ReflectionRecord } from '../../types/persistence';

const DIFFICULTY_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: '1 · Very comfortable',
  2: '2 · Comfortable',
  3: '3 · Challenging',
  4: '4 · Difficult',
  5: '5 · Very difficult',
};

const OBSTACLE_OPTIONS: Array<{ value: ReflectionObstacle; label: string }> = [
  { value: 'none', label: 'No major obstacle — it felt manageable' },
  { value: 'could_not_think_of_question', label: 'I couldn’t think of a question' },
  { value: 'asked_too_many_questions', label: 'I kept asking too many questions' },
  { value: 'too_nervous_to_speak', label: 'I was too nervous to speak' },
  { value: 'other_person_seemed_busy', label: 'The other person seemed busy or short on time' },
  { value: 'unsure_when_to_switch_topic', label: 'I wasn’t sure when to switch topics' },
];

export function ReflectionsScreen({ startOpen = false }: { startOpen?: boolean }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { modules, allLessons, allChallenges, lesson, reflections } = useTrainingData();

  const initialChallengeId =
    searchParams.get('challengeId') ?? allChallenges[0]?.id ?? '';

  const [showForm, setShowForm] = useState(startOpen);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [challengeId, setChallengeId] = useState(initialChallengeId);
  const [whatHappened, setWhatHappened] = useState('');
  const [detailNoticed, setDetailNoticed] = useState('');
  const [responseUsed, setResponseUsed] = useState('');
  const [difficultyRating, setDifficultyRating] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [selectedObstacle, setSelectedObstacle] =
    useState<ReflectionObstacle>('none');
  const [nextTimeNote, setNextTimeNote] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const guidance = getReflectionGuidance(selectedObstacle);

  const resetForm = () => {
    setEditingId(null);
    setWhatHappened('');
    setDetailNoticed('');
    setResponseUsed('');
    setDifficultyRating(2);
    setSelectedObstacle('none');
    setNextTimeNote('');
  };

  const handleEdit = (rec: ReflectionRecord) => {
    setEditingId(rec.id);
    setChallengeId(rec.challengeId);
    setWhatHappened(rec.whatHappened);
    setDetailNoticed(rec.detailNoticed);
    setResponseUsed(rec.responseUsed);
    setDifficultyRating(rec.difficultyRating);
    setSelectedObstacle(rec.selectedObstacle);
    setNextTimeNote(rec.nextTimeNote);
    setShowForm(true);
  };

  const handleSave = async () => {
    const now = Date.now();
    const matchedChallenge = allChallenges.find((c) => c.id === challengeId);
    await saveReflection({
      id: editingId ?? `refl-${now}`,
      challengeId,
      lessonId: matchedChallenge?.lessonId ?? lesson.id,
      whatHappened: whatHappened.trim(),
      detailNoticed: detailNoticed.trim(),
      responseUsed: responseUsed.trim(),
      difficultyRating,
      selectedObstacle,
      nextTimeNote: nextTimeNote.trim(),
      createdAt: editingId
        ? reflections.find((r) => r.id === editingId)?.createdAt ?? now
        : now,
      updatedAt: now,
    });
    resetForm();
    setShowForm(false);
    if (startOpen) {
      navigate('/reflections');
    }
  };

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={2}>
        <Box>
          <Typography variant="h1">Reflections</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Short, private notes stored only on your device.
          </Typography>
        </Box>
        {!showForm && (
          <Button
            variant="contained"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            New reflection
          </Button>
        )}
      </Stack>

      {showForm && (
        <Paper sx={{ p: { xs: 2.25, sm: 3 } }}>
          <Stack spacing={2}>
            <Typography variant="h3">
              {editingId ? 'Edit reflection' : 'Log a real-world reflection'}
            </Typography>

            <FormControl fullWidth size="small">
              <InputLabel id="challenge-select-label">Related challenge</InputLabel>
              <Select
                labelId="challenge-select-label"
                label="Related challenge"
                value={challengeId}
                onChange={(e) => setChallengeId(e.target.value)}
              >
                {allChallenges.map((ch) => {
                  const chLesson = allLessons.find((l) => l.id === ch.lessonId);
                  return (
                    <MenuItem key={ch.id} value={ch.id}>
                      {chLesson?.lessonNumber ? `${chLesson.lessonNumber} · ` : ''}
                      {ch.order}. {ch.title}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>

            <TextField
              label="What happened? (optional)"
              multiline
              minRows={2}
              value={whatHappened}
              onChange={(e) => setWhatHappened(e.target.value)}
            />
            <TextField
              label="What detail did you notice? (optional)"
              value={detailNoticed}
              onChange={(e) => setDetailNoticed(e.target.value)}
            />
            <TextField
              label="What did you ask or contribute? (optional)"
              value={responseUsed}
              onChange={(e) => setResponseUsed(e.target.value)}
            />

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                How difficult did it feel?
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {([1, 2, 3, 4, 5] as const).map((rating) => (
                  <Chip
                    key={rating}
                    label={DIFFICULTY_LABELS[rating]}
                    clickable
                    color={difficultyRating === rating ? 'primary' : 'default'}
                    variant={difficultyRating === rating ? 'filled' : 'outlined'}
                    onClick={() => setDifficultyRating(rating)}
                  />
                ))}
              </Stack>
            </Box>

            <FormControl fullWidth size="small">
              <InputLabel id="obstacle-select-label">What felt hardest? (optional)</InputLabel>
              <Select
                labelId="obstacle-select-label"
                label="What felt hardest? (optional)"
                value={selectedObstacle}
                onChange={(e) => setSelectedObstacle(e.target.value as ReflectionObstacle)}
              >
                {OBSTACLE_OPTIONS.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FeedbackBanner
              tone="coaching"
              title={guidance.title}
              body={guidance.guidance}
            />

            <TextField
              label="What would you try differently next time? (optional)"
              multiline
              minRows={2}
              value={nextTimeNote}
              onChange={(e) => setNextTimeNote(e.target.value)}
            />

            <Stack direction="row" spacing={1.5}>
              <Button
                variant="outlined"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                sx={{ flex: 1 }}
              >
                Cancel
              </Button>
              <Button variant="contained" onClick={() => void handleSave()} sx={{ flex: 2 }}>
                Save reflection
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

      {reflections.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No reflections saved yet. After trying a real-world challenge, log a quick note here.
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {reflections.map((rec) => {
            const ch = allChallenges.find((c) => c.id === rec.challengeId);
            const chLesson = allLessons.find((l) => l.id === (ch?.lessonId ?? rec.lessonId));
            const chModule = modules.find((m) => m.id === (chLesson?.moduleId ?? 'module-01'));
            const recGuidance = getReflectionGuidance(rec.selectedObstacle);
            return (
              <Paper key={rec.id} sx={{ p: { xs: 2, sm: 2.5 } }}>
                <Stack spacing={1.25}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                      <Chip
                        size="small"
                        label={
                          ch
                            ? `${chLesson?.lessonNumber ? `${chLesson.lessonNumber} · ` : ''}${ch.shortLabel}`
                            : chLesson
                              ? `${chLesson.lessonNumber ?? ''} ${chLesson.title}`.trim()
                              : 'Challenge'
                        }
                        sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
                      />
                      {chModule && (
                        <Chip
                          size="small"
                          label={`Module ${chModule.number}`}
                          sx={{ bgcolor: 'surfaceRecessed' }}
                        />
                      )}
                      <Chip
                        size="small"
                        label={DIFFICULTY_LABELS[rec.difficultyRating]}
                        sx={{ bgcolor: 'surfaceRecessed' }}
                      />
                    </Stack>
                    <Stack direction="row" spacing={0.5}>
                      <IconButton
                        size="small"
                        aria-label="Edit reflection"
                        onClick={() => handleEdit(rec)}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        aria-label="Delete reflection"
                        onClick={() => setDeleteTargetId(rec.id)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>

                  {rec.whatHappened && (
                    <Typography variant="body2">
                      <strong>What happened:</strong> {rec.whatHappened}
                    </Typography>
                  )}
                  {rec.detailNoticed && (
                    <Typography variant="body2">
                      <strong>Detail noticed:</strong> {rec.detailNoticed}
                    </Typography>
                  )}
                  {rec.responseUsed && (
                    <Typography variant="body2">
                      <strong>Ask / contribution:</strong> {rec.responseUsed}
                    </Typography>
                  )}
                  {rec.nextTimeNote && (
                    <Typography variant="body2">
                      <strong>Next time:</strong> {rec.nextTimeNote}
                    </Typography>
                  )}

                  {rec.selectedObstacle !== 'none' && (
                    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
                      <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700, display: 'block' }}>
                        Suggested next practice: {recGuidance.title}
                      </Typography>
                      <Button
                        size="small"
                        sx={{ px: 0, mt: 0.25 }}
                        onClick={() =>
                          navigate(
                            `/practice/session?filter=${recGuidance.recommendedPracticeFilter}&reps=5`,
                          )
                        }
                      >
                        {recGuidance.actionLabel}
                      </Button>
                    </Box>
                  )}

                  <Typography variant="caption" color="text.secondary">
                    {new Date(rec.createdAt).toLocaleDateString()}
                  </Typography>
                </Stack>
              </Paper>
            );
          })}
        </Stack>
      )}

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title="Delete reflection?"
        description="This removes this reflection permanently from your local device."
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={async () => {
          if (deleteTargetId) {
            await deleteReflection(deleteTargetId);
          }
          setDeleteTargetId(null);
        }}
      />
    </Stack>
  );
}
