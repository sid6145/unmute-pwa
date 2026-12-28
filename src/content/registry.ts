import type {
  Exercise,
  LessonDefinition,
  MasteryScenario,
  ModuleDefinition,
} from '../types/content';
import { FOLLOW_UP_QUESTIONS_LESSON } from './lessons/follow-up-questions/lesson';
import { POWER_OF_CURIOSITY_LESSON } from './lessons/power-of-curiosity/lesson';
import { INTERVIEW_TRAP_LESSON } from './lessons/interview-trap/lesson';
import { GOING_DEEPER_LESSON } from './lessons/going-deeper/lesson';
import { CONNECTING_THE_DOTS_LESSON } from './lessons/connecting-the-dots/lesson';
import { SAVING_DYING_CONVERSATION_LESSON } from './lessons/saving-dying-conversation/lesson';
import { MODULE_01_MASTERY_SCENARIOS } from './lessons/module-mastery/scenarios';
import { READING_BETWEEN_LINES_LESSON } from './lessons/reading-between-lines/lesson';
import { MAKING_PEOPLE_FEEL_HEARD_LESSON } from './lessons/making-people-feel-heard/lesson';
import { NAMING_THE_FEELING_LESSON } from './lessons/naming-the-feeling/lesson';
import { VALIDATION_WITHOUT_AGREEMENT_LESSON } from './lessons/validation-without-agreement/lesson';
import { STOP_TRYING_TO_FIX_LESSON } from './lessons/stop-trying-to-fix/lesson';
import { READING_THE_ROOM_LESSON } from './lessons/reading-the-room/lesson';
import { MODULE_02_MASTERY_SCENARIOS } from './lessons/module-02-mastery/scenarios';

export const MODULE_01: ModuleDefinition = {
  id: 'module-01',
  number: '01',
  title: 'Conversational Flow',
  tagline: 'Keep everyday conversations natural, curious, and balanced.',
  objective:
    'Develop the ability to initiate relevant contributions, spot interesting details, ask inviting questions, share personal experiences, transition smoothly, deepen conversations respectfully, and handle difficult moments gracefully.',
  lessonIds: [
    'follow-up-questions',
    'power-of-curiosity',
    'interview-trap',
    'going-deeper',
    'connecting-the-dots',
    'saving-dying-conversation',
  ],
};

export const MODULE_02: ModuleDefinition = {
  id: 'module-02',
  number: '02',
  title: 'Emotional Intelligence & Listening',
  tagline: 'Make people feel genuinely heard and understood.',
  objective:
    'Recognize emotional cues without assuming, reflect meaning naturally, offer tentative feeling words, validate without faking agreement, match support to what someone wants, and adapt to the social room.',
  lessonIds: [
    'reading-between-lines',
    'making-people-feel-heard',
    'naming-the-feeling',
    'validation-without-agreement',
    'stop-trying-to-fix',
    'reading-the-room',
  ],
};

export const MODULES: ModuleDefinition[] = [MODULE_01, MODULE_02];

export const LESSONS: LessonDefinition[] = [
  FOLLOW_UP_QUESTIONS_LESSON,
  POWER_OF_CURIOSITY_LESSON,
  INTERVIEW_TRAP_LESSON,
  GOING_DEEPER_LESSON,
  CONNECTING_THE_DOTS_LESSON,
  SAVING_DYING_CONVERSATION_LESSON,
  READING_BETWEEN_LINES_LESSON,
  MAKING_PEOPLE_FEEL_HEARD_LESSON,
  NAMING_THE_FEELING_LESSON,
  VALIDATION_WITHOUT_AGREEMENT_LESSON,
  STOP_TRYING_TO_FIX_LESSON,
  READING_THE_ROOM_LESSON,
];

export const MASTERY_SCENARIOS: MasteryScenario[] = [
  ...MODULE_01_MASTERY_SCENARIOS.map((sc) => ({
    ...sc,
    moduleId: sc.moduleId ?? 'module-01',
  })),
  ...MODULE_02_MASTERY_SCENARIOS,
];

export function getLessonById(lessonId: string): LessonDefinition | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

export function getDefaultLesson(): LessonDefinition {
  return FOLLOW_UP_QUESTIONS_LESSON;
}

export function getAllModuleExercises(): Exercise[] {
  return LESSONS.flatMap((l) => l.exercises);
}

export function getAllModuleChallenges() {
  return LESSONS.flatMap((l) => l.challenges);
}

export interface ContentValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateLessonContent(lesson: LessonDefinition): ContentValidationResult {
  const errors: string[] = [];

  if (!lesson.id || !lesson.title || !lesson.version) {
    errors.push('Lesson is missing required id, title, or version.');
  }

  const sourceIds = new Set(lesson.sources.map((s) => s.id));
  if (sourceIds.size !== lesson.sources.length) {
    errors.push(`${lesson.id}: Duplicate source IDs detected.`);
  }

  const stageIds = new Set<string>();
  for (const stage of lesson.stages) {
    if (stageIds.has(stage.id)) {
      errors.push(`${lesson.id}: Duplicate stage ID: ${stage.id}`);
    }
    stageIds.add(stage.id);
    for (const ref of stage.sourceIds) {
      if (!sourceIds.has(ref)) {
        errors.push(`${lesson.id}: Stage ${stage.id} references missing sourceId: ${ref}`);
      }
    }
  }

  const exerciseIds = new Set<string>();
  for (const ex of lesson.exercises) {
    if (exerciseIds.has(ex.id)) {
      errors.push(`${lesson.id}: Duplicate exercise ID: ${ex.id}`);
    }
    exerciseIds.add(ex.id);

    if (ex.type === 'classification') {
      if (!ex.targetQuestion || !ex.dialogue.length) {
        errors.push(`Classification ${ex.id} missing dialogue or targetQuestion.`);
      }
      const types = ['introductory', 'mirror', 'topic-switching', 'follow-up'] as const;
      for (const t of types) {
        if (!ex.optionExplanations[t]) {
          errors.push(`Classification ${ex.id} missing explanation for ${t}.`);
        }
      }
    } else if (ex.type === 'follow-up-choice') {
      const correctCount = ex.options.filter((o) => o.isCorrect).length;
      if (correctCount !== 1) {
        errors.push(`Follow-up choice ${ex.id} must have exactly 1 correct option (found ${correctCount}).`);
      }
      for (const opt of ex.options) {
        if (!opt.explanation) {
          errors.push(`Follow-up choice ${ex.id} option ${opt.id} missing explanation.`);
        }
      }
    } else if (ex.type === 'detail-identification') {
      if (!ex.suggestedDetails.length) {
        errors.push(`Detail identification ${ex.id} has no suggestedDetails.`);
      }
      for (const d of ex.suggestedDetails) {
        if (!ex.statement.toLowerCase().includes(d.phrase.toLowerCase())) {
          errors.push(`Detail identification ${ex.id} phrase "${d.phrase}" not found in statement.`);
        }
      }
    } else if (ex.type === 'open-ended' || ex.type === 'rapid-fire') {
      if (ex.sampleResponses.length < 3 || ex.sampleResponses.length > 5) {
        errors.push(`${ex.type} ${ex.id} should have 3–5 sample responses.`);
      }
    } else if (ex.type === 'branching-conversation') {
      if (!ex.nodes[ex.startNodeId]) {
        errors.push(`Branching conversation ${ex.id} missing startNodeId ${ex.startNodeId}.`);
      }
      for (const [nodeId, node] of Object.entries(ex.nodes)) {
        if (!node.isEnd && (!node.choices || node.choices.length === 0)) {
          errors.push(`Branching node ${ex.id}:${nodeId} is non-end but has no choices.`);
        }
        if (node.choices) {
          for (const ch of node.choices) {
            if (ch.nextNodeId !== null && !ex.nodes[ch.nextNodeId]) {
              errors.push(
                `Branching choice ${ex.id}:${nodeId}:${ch.id} points to missing node ${ch.nextNodeId}.`,
              );
            }
          }
        }
      }
    } else if (ex.type === 'question-transform') {
      if (!ex.basicQuestion || !ex.alternatives.length) {
        errors.push(`Question transform ${ex.id} missing basicQuestion or alternatives.`);
      }
    } else if (ex.type === 'conversation-balance') {
      if (!ex.turns.length || !ex.options.some((o) => o.isBalanced)) {
        errors.push(`Conversation balance ${ex.id} missing turns or balanced option.`);
      }
    } else if (ex.type === 'depth-explorer') {
      if (!ex.levels.length) {
        errors.push(`Depth explorer ${ex.id} has no levels.`);
      }
    } else if (ex.type === 'topic-bridge') {
      if (!ex.startingTopic || !ex.targetTopic || !ex.sampleBridges.length) {
        errors.push(`Topic bridge ${ex.id} missing topics or sampleBridges.`);
      }
    } else if (ex.type === 'conversation-rescue') {
      if (!ex.history.length || !ex.options.some((o) => o.isEffective)) {
        errors.push(`Conversation rescue ${ex.id} missing history or effective option.`);
      }
    } else if (ex.type === 'message-explorer') {
      if (!ex.cues.length || !ex.plausibleInterpretations.length || !ex.respectfulChecks.length) {
        errors.push(`Message explorer ${ex.id} missing cues, interpretations, or checks.`);
      }
    } else if (ex.type === 'reflection-rewrite') {
      if (!ex.weakReflection || !ex.strongReflections.length) {
        errors.push(`Reflection rewrite ${ex.id} missing weakReflection or strongReflections.`);
      }
    } else if (ex.type === 'emotion-explorer') {
      if (!ex.candidateEmotions.length || !ex.tentativeResponses.length) {
        errors.push(`Emotion explorer ${ex.id} missing candidateEmotions or tentativeResponses.`);
      }
    } else if (ex.type === 'perspective-switch') {
      if (!ex.options.some((o) => o.isBalancedValidation)) {
        errors.push(`Perspective switch ${ex.id} missing balanced validation option.`);
      }
    } else if (ex.type === 'support-simulator') {
      if (!ex.turns.length || ex.turns.some((t) => !t.choices.some((c) => c.isMatched))) {
        errors.push(`Support simulator ${ex.id} missing turns or matched choice.`);
      }
    } else if (ex.type === 'social-context') {
      if (!ex.environments.length) {
        errors.push(`Social context ${ex.id} missing environments.`);
      }
    }
  }

  const challengeIds = new Set<string>();
  for (const ch of lesson.challenges) {
    if (challengeIds.has(ch.id)) {
      errors.push(`${lesson.id}: Duplicate challenge ID: ${ch.id}`);
    }
    challengeIds.add(ch.id);
  }

  return { valid: errors.length === 0, errors };
}

export function validateMasteryScenarios(scenarios: MasteryScenario[]): ContentValidationResult {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const sc of scenarios) {
    if (ids.has(sc.id)) {
      errors.push(`Duplicate mastery scenario ID: ${sc.id}`);
    }
    ids.add(sc.id);
    if (!sc.nodes[sc.startNodeId]) {
      errors.push(`Mastery scenario ${sc.id} missing startNodeId ${sc.startNodeId}`);
    }
    for (const [nodeId, node] of Object.entries(sc.nodes)) {
      if (!node.isEnd && (!node.choices || node.choices.length === 0)) {
        errors.push(`Mastery node ${sc.id}:${nodeId} non-end has no choices.`);
      }
      if (node.choices) {
        for (const ch of node.choices) {
          if (ch.nextNodeId && !sc.nodes[ch.nextNodeId]) {
            errors.push(`Mastery choice ${sc.id}:${nodeId}:${ch.id} points to missing node ${ch.nextNodeId}`);
          }
        }
      }
    }
  }
  return { valid: errors.length === 0, errors };
}
