import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Collapse,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate } from 'react-router-dom';
import { useTrainingData } from '../../app/useTrainingData';
import {
  buildWeeklySummary,
  computeConsistencySummary,
  evaluateCuratedAchievements,
  groupSkillsByCategory,
} from '../../engine/engagement';

const STATE_LABELS: Record<string, string> = {
  not_started: 'Not started',
  learning: 'Learning',
  guided_practice: 'Guided practice',
  ready_to_apply: 'Ready to apply',
  applied: 'Applied',
  reviewing: 'Reviewing',
};

export function ProgressScreen() {
  const navigate = useNavigate();
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(null);
  const {
    progression,
    curriculumProgression,
    skillSummaries,
    allLessons,
    dailyActivity,
    practiceSessions,
    exerciseAttempts,
    challengeProgress,
    reflections,
    dueReviewsCount,
    incorrectIdSet,
    savedIdSet,
  } = useTrainingData();

  const consistency = useMemo(
    () =>
      computeConsistencySummary({
        dailyActivity,
        practiceSessions,
        attempts: exerciseAttempts,
      }),
    [dailyActivity, practiceSessions, exerciseAttempts],
  );

  const weeklySummary = useMemo(
    () =>
      buildWeeklySummary({
        dailyActivity,
        practiceSessions,
        attempts: exerciseAttempts,
        challengeProgress,
        reflections,
        skillSummaries,
      }),
    [
      dailyActivity,
      practiceSessions,
      exerciseAttempts,
      challengeProgress,
      reflections,
      skillSummaries,
    ],
  );

  const curatedAchievements = useMemo(
    () =>
      evaluateCuratedAchievements({
        attempts: exerciseAttempts,
        practiceSessions,
        challengeProgress,
        reflections,
        consistency,
        skillSummaries,
      }),
    [
      exerciseAttempts,
      practiceSessions,
      challengeProgress,
      reflections,
      consistency,
      skillSummaries,
    ],
  );

  const skillCategories = useMemo(
    () => groupSkillsByCategory(skillSummaries),
    [skillSummaries],
  );

  const accuracyPct =
    progression.objectiveTotal > 0
      ? Math.round((progression.objectiveCorrect / progression.objectiveTotal) * 100)
      : null;

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Progress</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Real behavioural evidence from your local practice across all modules—never arbitrary scores.
        </Typography>
      </Box>

      {/* Overall Curriculum & Rank */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Box>
            <Typography variant="overline" color="primary.main" sx={{ fontWeight: 700 }}>
              Conversational Rank · Level {progression.skillRank.rankLevel}
            </Typography>
            <Typography variant="h2">{progression.skillRank.rankTitle}</Typography>
          </Box>
          <Chip
            label={`${progression.skillRank.points} pts`}
            sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
          />
        </Stack>

        <Box sx={{ mt: 1.5 }}>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Overall lessons completed ({curriculumProgression.completedLessonsCount} /{' '}
              {curriculumProgression.totalLessonsCount}) · Modules:{' '}
              {curriculumProgression.completedModulesCount}/{curriculumProgression.totalModulesCount}
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {curriculumProgression.overallLessonCompletionPct}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={curriculumProgression.overallLessonCompletionPct}
            sx={{ height: 7, borderRadius: 3 }}
          />
        </Box>

        {progression.skillRank.nextRankTitle && (
          <Box sx={{ mt: 1.5 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Next rank: {progression.skillRank.nextRankTitle}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {progression.skillRank.progressToNextPct}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progression.skillRank.progressToNextPct}
              sx={{ height: 6, borderRadius: 3 }}
            />
          </Box>
        )}

        {progression.recentInsights.length > 0 && (
          <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
              WHAT YOU’RE BUILDING
            </Typography>
            {progression.recentInsights.map((insight, i) => (
              <Typography key={i} variant="body2">
                • {insight}
              </Typography>
            ))}
          </Box>
        )}
      </Paper>

      {/* Module & Lesson Breakdown */}
      {curriculumProgression.modules.map((modProg) => {
        const modPct =
          modProg.totalLessonsCount > 0
            ? Math.round((modProg.completedLessonsCount / modProg.totalLessonsCount) * 100)
            : 0;
        return (
          <Paper key={modProg.module.id} sx={{ p: { xs: 2.25, sm: 2.75 } }}>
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
                  Module {modProg.module.number}
                </Typography>
                <Typography variant="h3">{modProg.module.title}</Typography>
              </Box>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip
                  size="small"
                  label={`${modProg.completedLessonsCount}/${modProg.totalLessonsCount} lessons`}
                  sx={{ bgcolor: 'primarySoft', color: 'primary.main', fontWeight: 700 }}
                />
                {modProg.masteryTotalCount > 0 && (
                  <Chip
                    size="small"
                    label={`Mastery ${modProg.masteryCompletedCount}/${modProg.masteryTotalCount}`}
                    sx={{ bgcolor: 'surfaceRecessed', fontWeight: 600 }}
                  />
                )}
              </Stack>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={modPct}
              sx={{ height: 6, borderRadius: 3, mb: 2 }}
            />

            <Stack spacing={1}>
              {modProg.lessons.map((lp) => (
                <Box
                  key={lp.lesson.id}
                  onClick={() => navigate(`/learn/${lp.lesson.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/learn/${lp.lesson.id}`);
                    }
                  }}
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: 'surfaceRecessed',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 1.5,
                    flexWrap: 'wrap',
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {lp.lesson.lessonNumber} {lp.lesson.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Stages {lp.theoryStagesCompleted}/{lp.theoryStagesTotal} · Unique exercises{' '}
                      {lp.guidedObjectiveUnique + lp.guidedInteractiveUnique}/
                      {lp.guidedObjectiveRequired + lp.guidedInteractiveRequired}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={STATE_LABELS[lp.state] ?? lp.state}
                    sx={{
                      bgcolor: lp.isCompleted ? 'primarySoft' : 'background.paper',
                      color: lp.isCompleted ? 'primary.main' : 'text.secondary',
                      fontWeight: 600,
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </Paper>
        );
      })}

      {/* Behavior-Tied Achievements */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Milestones
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.25,
          }}
        >
          {curatedAchievements.map((ach) => (
            <Box
              key={ach.id}
              sx={{
                p: 1.75,
                borderRadius: 2,
                bgcolor: ach.unlocked ? 'primarySoft' : 'surfaceRecessed',
                opacity: ach.unlocked ? 1 : 0.72,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.25,
              }}
            >
              {ach.unlocked ? (
                <EmojiEventsOutlinedIcon sx={{ color: 'primary.main', mt: 0.2 }} fontSize="small" />
              ) : (
                <LockOutlinedIcon sx={{ color: 'text.secondary', mt: 0.2 }} fontSize="small" />
              )}
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: ach.unlocked ? 'primary.main' : 'text.primary',
                  }}
                >
                  {ach.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {ach.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Consistency & Weekly Summary (B5) */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.5 }}>
          Consistency & weekly summary
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {weeklySummary.summaryText}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1.5,
          }}
        >
          <EvidenceTile label="Current streak (days)" value={consistency.currentStreakDays} />
          <EvidenceTile label="Longest streak (days)" value={consistency.longestStreakDays} />
          <EvidenceTile label="Sessions this week" value={weeklySummary.sessionsThisWeek} />
          <EvidenceTile label="Active days total" value={consistency.activeDaysCount} />
        </Box>
      </Paper>

      {/* Behavioural Evidence */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Behavioural evidence
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1.5,
          }}
        >
          <EvidenceTile label="Total repetitions practised" value={progression.totalRepetitions} />
          <EvidenceTile
            label="Objective questions correct"
            value={
              accuracyPct !== null
                ? `${progression.objectiveCorrect}/${progression.objectiveTotal} (${accuracyPct}%)`
                : '0'
            }
          />
          <EvidenceTile label="Practice sessions completed" value={progression.sessionsCompleted} />
          <EvidenceTile label="Real-world attempts" value={progression.realWorldAttempts} />
          <EvidenceTile label="Reflections completed" value={progression.reflectionsCompleted} />
          <EvidenceTile label="Days practised" value={progression.daysPractised} />
        </Box>
      </Paper>

      {/* Skill Practice Evidence / Skill Map (B1 + B5) */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.5 }}>
          Skill practice evidence
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Training indicators from your completed exercises, scenarios, and reflections—never personality scores or clinical grades.
        </Typography>
        <Stack spacing={2.5}>
          {skillCategories.map((group) => (
            <Box key={group.category}>
              <Typography
                variant="overline"
                color="primary.main"
                sx={{ fontWeight: 700, display: 'block', mb: 1 }}
              >
                {group.label} skills
              </Typography>
              <Stack spacing={1.25}>
                {group.items.map((item) => {
            const isExpanded = expandedSkillId === item.skillId;
            const primaryLessonId = item.associatedLessonIds[0];
            const statusBg =
              item.evidenceStatus === 'consistent-in-practice'
                ? 'primarySoft'
                : item.evidenceStatus === 'developing'
                  ? 'secondarySoft'
                  : 'surfaceRecessed';
            const statusColor =
              item.evidenceStatus === 'consistent-in-practice' ? 'primary.main' : 'text.primary';

            return (
              <Box
                key={item.skillId}
                sx={{
                  borderRadius: 2,
                  bgcolor: 'surfaceRecessed',
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="button"
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedSkillId(isExpanded ? null : item.skillId)}
                  sx={{
                    width: '100%',
                    textAlign: 'left',
                    border: 0,
                    bgcolor: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {item.skill.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                      {item.distinctExercisesPractised}/{item.availableExerciseCount} exercises (
                      {item.coveragePct}%)
                      {item.structuredPerformancePct !== undefined
                        ? ` · ${item.structuredPerformancePct}% across ${item.distinctStructuredExercises} structured checks`
                        : ''}
                      {item.distinctScenariosCompleted > 0
                        ? ` · ${item.distinctScenariosCompleted} scenario${item.distinctScenariosCompleted === 1 ? '' : 's'}`
                        : ''}
                    </Typography>
                  </Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>
                    <Chip
                      size="small"
                      label={item.evidenceStatusLabel}
                      sx={{
                        bgcolor: statusBg,
                        color: statusColor,
                        fontWeight: 600,
                      }}
                    />
                    <ExpandMoreIcon
                      fontSize="small"
                      sx={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </Stack>
                </Box>

                <Collapse in={isExpanded}>
                  <Box sx={{ px: 1.5, pb: 1.75, pt: 0.5, borderTop: 1, borderColor: 'divider' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.25 }}>
                      {item.skill.description}
                    </Typography>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.25 }}>
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`Structured checks: ${item.distinctStructuredExercises}/${item.availableStructuredCount}`}
                      />
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`Self-assessed: ${item.distinctSelfAssessedExercises}`}
                      />
                      {item.distinctPracticeOnlyExercises > 0 && (
                        <Chip
                          size="small"
                          variant="outlined"
                          label={`Guided activities: ${item.distinctPracticeOnlyExercises}`}
                        />
                      )}
                      {item.availableScenarioCount > 0 && (
                        <Chip
                          size="small"
                          variant="outlined"
                          label={`Scenarios: ${item.distinctScenariosCompleted}/${item.availableScenarioCount}`}
                        />
                      )}
                      {item.reflectionEvidenceCount > 0 && (
                        <Chip
                          size="small"
                          variant="outlined"
                          label={`Reflections: ${item.reflectionEvidenceCount}`}
                        />
                      )}
                    </Stack>

                    {item.structuredPerformancePct === undefined && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.25 }}>
                        Structured accuracy is shown once at least 2 distinct structured checks are completed.
                      </Typography>
                    )}

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
                      {item.associatedLessonIds.map((lid) => {
                        const lMeta = allLessons.find((l) => l.id === lid);
                        if (!lMeta) return null;
                        return (
                          <Button
                            key={lid}
                            size="small"
                            variant="outlined"
                            onClick={() => navigate(`/learn/${lid}`)}
                          >
                            {lMeta.lessonNumber ? `${lMeta.lessonNumber} ` : ''}
                            {lMeta.title}
                          </Button>
                        );
                      })}
                      {primaryLessonId && (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => navigate(`/practice/session?lessonId=${primaryLessonId}&filter=mixed&reps=5`)}
                        >
                          Practise
                        </Button>
                      )}
                    </Stack>
                  </Box>
                </Collapse>
              </Box>
            );
          })}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Paper>

      {/* Review & Saved Queue */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 0.75 }}>
          Local review queue
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          UNMUTE schedules revisit intervals locally (1, 3, 7, 14, and 30 days) and brings back mistakes or difficult items sooner.
        </Typography>
        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          <Chip label={`Due for review: ${dueReviewsCount}`} sx={{ bgcolor: 'surfaceRecessed' }} />
          <Chip label={`Needs another look: ${incorrectIdSet.size}`} sx={{ bgcolor: 'surfaceRecessed' }} />
          <Chip label={`Bookmarked: ${savedIdSet.size}`} sx={{ bgcolor: 'surfaceRecessed' }} />
        </Stack>
        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
          <Button variant="contained" onClick={() => navigate('/practice')}>
            Open practice
          </Button>
          <Button variant="outlined" onClick={() => navigate('/reflections')}>
            View reflections ({progression.reflectionsCompleted})
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}

function EvidenceTile({ label, value }: { label: string; value: number | string }) {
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
