import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import ReplayIcon from '@mui/icons-material/Replay';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MASTERY_SCENARIOS, MODULES } from '../../content/registry';
import { recordExerciseAttempt } from '../../database/repositories/trainingRepo';
import type { MasteryScenario, MasteryScenarioChoice } from '../../types/content';
import { FeedbackBanner } from '../../components/FeedbackBanner';
import { HiddenPerspectivePanel } from '../../components/HiddenPerspectivePanel';

interface TurnLog {
  speaker: string;
  text: string;
  choice?: MasteryScenarioChoice;
}

export function MasteryScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedModuleId = searchParams.get('module') === 'module-02' ? 'module-02' : 'module-01';
  const activeModule = MODULES.find((m) => m.id === selectedModuleId) ?? MODULES[0];
  const filteredScenarios = MASTERY_SCENARIOS.filter(
    (sc) => (sc.moduleId ?? 'module-01') === selectedModuleId,
  );

  const [activeScenario, setActiveScenario] = useState<MasteryScenario | null>(null);
  const [nodeId, setNodeId] = useState<string>('');
  const [history, setHistory] = useState<TurnLog[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => new Set());

  const startScenario = (sc: MasteryScenario) => {
    setActiveScenario(sc);
    setNodeId(sc.startNodeId);
    setHistory([]);
  };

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
            label={`Lesson ${selectedModuleId === 'module-02' ? '2.7' : '1.7'} · Integrated Assessment`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700, mb: 1, display: 'inline-flex' }}
          />
          <Typography variant="h1">Module {activeModule.number} Mastery Challenge</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Apply everything from Module {activeModule.number} ({activeModule.title}) in unguided conversations. No mid-turn coaching interruptions—you’ll receive a full debrief at the end.
          </Typography>
        </Box>

        <Stack spacing={2}>
          {filteredScenarios.map((sc) => {
            const done = completedIds.has(sc.id);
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
    const nextHistory: TurnLog[] = [
      ...history,
      { speaker: node.speaker, text: node.text },
      { speaker: 'You', text: ch.text, choice: ch },
    ];
    setHistory(nextHistory);

    if (ch.nextNodeId) {
      const nextNode = activeScenario.nodes[ch.nextNodeId];
      setNodeId(ch.nextNodeId);

      if (nextNode?.isEnd) {
        setCompletedIds((prev) => new Set(prev).add(activeScenario.id));
        const userChoices = nextHistory.filter((h) => h.choice).map((h) => h.choice!);
        const hadMissed = userChoices.some((c) => c.quality === 'missed');
        await recordExerciseAttempt({
          id: `mastery-${activeScenario.id}-${Date.now()}`,
          sessionId: `mastery-${activeScenario.id}`,
          exerciseId: activeScenario.id,
          exerciseType: 'branching-conversation',
          isObjective: false,
          isCorrect: !hadMissed,
          selfAssessed: true,
          markedDifficult: hadMissed,
          createdAt: Date.now(),
        });
      }
    }
  };

  if (node?.isEnd) {
    const userTurns = history.filter((h) => h.choice);
    const strongest = userTurns.find((t) => t.choice?.quality === 'strong');
    const missed = userTurns.find((t) => t.choice?.quality !== 'strong');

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

            {strongest && (
              <FeedbackBanner
                tone="positive"
                title={`Strongest moment · ${strongest.choice?.skillTag}`}
                body={`You said: “${strongest.text}” — ${strongest.choice?.strengthNote ?? 'Well calibrated for the moment.'}`}
              />
            )}

            {missed ? (
              <FeedbackBanner
                tone="coaching"
                title={`Key opportunity · ${missed.choice?.skillTag}`}
                body={`${missed.choice?.missedNote ?? ''}${missed.choice?.alternativeText ? ` Alternative: “${missed.choice.alternativeText}”` : ''}`}
              />
            ) : (
              <FeedbackBanner
                tone="positive"
                title="Consistent conversational judgment"
                body="Every turn balanced curiosity, context awareness, and respect for boundaries."
              />
            )}

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Conversation transcript
              </Typography>
              <Stack spacing={1}>
                {history.map((h, i) => (
                  <Box
                    key={i}
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: h.speaker === 'You' ? 'primarySoft' : 'surfaceRecessed',
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      {h.speaker}
                      {h.choice ? ` · ${h.choice.skillTag}` : ''}
                    </Typography>
                    <Typography variant="body2">“{h.text}”</Typography>
                  </Box>
                ))}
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
                sx={{ flex: 1 }}
              >
                Replay scenario
              </Button>
              <Button
                variant="contained"
                onClick={() => setActiveScenario(null)}
                sx={{ flex: 1 }}
              >
                Try another scenario
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    );
  }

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
        <Chip size="small" label={activeScenario.code} />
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
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    {h.speaker}
                  </Typography>
                  <Typography variant="body2">“{h.text}”</Typography>
                </Box>
              ))}
            </Stack>
          )}

          <Box
            sx={{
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
                fontSize: '1.12rem',
                lineHeight: 1.55,
                mt: 0.25,
              }}
            >
              “{node.text}”
            </Typography>
          </Box>

          <Stack spacing={1.25}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              How do you respond?
            </Typography>
            {node.choices?.map((ch) => (
              <Button
                key={ch.id}
                variant="outlined"
                color="inherit"
                onClick={() => void handleSelectChoice(ch)}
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
        </Stack>
      </Paper>
    </Box>
  );
}
