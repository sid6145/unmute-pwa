import type {
  Exercise,
  LessonDefinition,
  MasteryScenario,
  ModuleDefinition,
  SkillDefinition,
} from '../types/content';
import { FOUNDATIONAL_SKILLS } from './skills';
import {
  resolveExerciseSkillAssociations,
  resolveLessonSkillIds,
  resolveMasteryScenarioSkillIds,
} from './skillMappings';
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

export interface CurriculumData {
  modules: ModuleDefinition[];
  lessons: LessonDefinition[];
  masteryScenarios: MasteryScenario[];
}

export const DEFAULT_CURRICULUM: CurriculumData = {
  modules: MODULES,
  lessons: LESSONS,
  masteryScenarios: MASTERY_SCENARIOS,
};

export function getAllModules(modules: ModuleDefinition[] = MODULES): ModuleDefinition[] {
  return modules;
}

export function getModuleById(
  moduleId: string,
  modules: ModuleDefinition[] = MODULES,
): ModuleDefinition | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getAllLessons(lessons: LessonDefinition[] = LESSONS): LessonDefinition[] {
  return lessons;
}

export function getLessonById(
  lessonId: string,
  lessons: LessonDefinition[] = LESSONS,
): LessonDefinition | undefined {
  return lessons.find((l) => l.id === lessonId);
}

export function getLessonsByModule(
  moduleId: string,
  lessons: LessonDefinition[] = LESSONS,
  modules: ModuleDefinition[] = MODULES,
): LessonDefinition[] {
  const mod = getModuleById(moduleId, modules);
  if (mod) {
    const byId = new Map(lessons.map((l) => [l.id, l]));
    const ordered = mod.lessonIds
      .map((id) => byId.get(id))
      .filter((l): l is LessonDefinition => Boolean(l));
    if (ordered.length > 0) return ordered;
  }
  return lessons.filter((l) => (l.moduleId ?? 'module-01') === moduleId);
}

export function getModuleForLesson(
  lessonId: string,
  modules: ModuleDefinition[] = MODULES,
  lessons: LessonDefinition[] = LESSONS,
): ModuleDefinition | undefined {
  const byLessonList = modules.find((m) => m.lessonIds.includes(lessonId));
  if (byLessonList) return byLessonList;
  const lesson = getLessonById(lessonId, lessons);
  if (!lesson?.moduleId) return undefined;
  return getModuleById(lesson.moduleId, modules);
}

export function getAllExercises(lessons: LessonDefinition[] = LESSONS): Exercise[] {
  return lessons.flatMap((l) => l.exercises);
}

export function getExerciseById(
  exerciseId: string,
  lessons: LessonDefinition[] = LESSONS,
): Exercise | undefined {
  for (const lesson of lessons) {
    const found = lesson.exercises.find((e) => e.id === exerciseId);
    if (found) return found;
  }
  return undefined;
}

export function getExercisesByLesson(
  lessonId: string,
  lessons: LessonDefinition[] = LESSONS,
): Exercise[] {
  return getLessonById(lessonId, lessons)?.exercises ?? [];
}

export function getExercisesByModule(
  moduleId: string,
  lessons: LessonDefinition[] = LESSONS,
  modules: ModuleDefinition[] = MODULES,
): Exercise[] {
  return getLessonsByModule(moduleId, lessons, modules).flatMap((l) => l.exercises);
}

export function getMasteryScenariosByModule(
  moduleId: string,
  scenarios: MasteryScenario[] = MASTERY_SCENARIOS,
): MasteryScenario[] {
  return scenarios.filter((sc) => (sc.moduleId ?? 'module-01') === moduleId);
}

export function getMasteryCodeForModule(module: ModuleDefinition): string {
  const num = Number.parseInt(module.number, 10);
  return Number.isFinite(num) ? `${num}.7` : `${module.number}.7`;
}

export function getAllUniqueSources(lessons: LessonDefinition[] = LESSONS) {
  const map = new Map<
    string,
    LessonDefinition['sources'][number] & {
      lessonIds: string[];
      lessonLabels: string[];
      moduleIds: string[];
    }
  >();

  for (const lesson of lessons) {
    const modId = lesson.moduleId ?? 'module-01';
    const lessonLabel = `${lesson.lessonNumber ?? ''} ${lesson.title}`.trim();
    for (const src of lesson.sources) {
      const dedupeKey = `${src.title.toLowerCase()}::${src.authorsOrCreator.toLowerCase()}::${src.year}`;
      const existing = map.get(dedupeKey);
      if (existing) {
        if (!existing.lessonIds.includes(lesson.id)) {
          existing.lessonIds.push(lesson.id);
          existing.lessonLabels.push(lessonLabel);
        }
        if (!existing.moduleIds.includes(modId)) {
          existing.moduleIds.push(modId);
        }
      } else {
        map.set(dedupeKey, {
          ...src,
          lessonIds: [lesson.id],
          lessonLabels: [lessonLabel],
          moduleIds: [modId],
        });
      }
    }
  }

  return Array.from(map.values());
}

export function getDefaultLesson(): LessonDefinition {
  return FOLLOW_UP_QUESTIONS_LESSON;
}

export function getAllModuleExercises(): Exercise[] {
  return getAllExercises(LESSONS);
}

export function getAllModuleChallenges(lessons: LessonDefinition[] = LESSONS) {
  return lessons.flatMap((l) => l.challenges);
}

export interface ContentValidationResult {
  valid: boolean;
  errors: string[];
}

export const OBJECTIVE_EXERCISE_TYPES: ReadonlySet<Exercise['type']> = new Set([
  'classification',
  'follow-up-choice',
  'conversation-balance',
  'conversation-rescue',
  'perspective-switch',
  'support-simulator',
]);

export function isObjectiveExerciseType(type: Exercise['type']): boolean {
  return OBJECTIVE_EXERCISE_TYPES.has(type);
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

    if (ex.evaluationCriteria && (ex.evaluationCriteria.length === 0 || ex.evaluationCriteria.some((c) => !c.trim()))) {
      errors.push(`${lesson.id}: Exercise ${ex.id} has empty evaluationCriteria.`);
    }

    const optionSets: Array<{ scope: string; items: Array<{ id: string; feedback?: string; explanation?: string }> }> = [];
    if (
      ex.type === 'follow-up-choice' ||
      ex.type === 'conversation-balance' ||
      ex.type === 'conversation-rescue' ||
      ex.type === 'perspective-switch'
    ) {
      optionSets.push({ scope: ex.id, items: ex.options });
    } else if (ex.type === 'support-simulator') {
      ex.turns.forEach((turn, idx) => {
        optionSets.push({ scope: `${ex.id}:turn-${idx + 1}`, items: turn.choices });
      });
    }

    for (const set of optionSets) {
      const seenOptIds = new Set<string>();
      for (const opt of set.items) {
        if (!opt.id || !opt.id.trim()) {
          errors.push(`${lesson.id}: Option in ${set.scope} is missing an id.`);
        } else if (seenOptIds.has(opt.id)) {
          errors.push(`${lesson.id}: Duplicate option id "${opt.id}" in ${set.scope}.`);
        } else {
          seenOptIds.add(opt.id);
        }
        const msg = opt.explanation ?? opt.feedback ?? '';
        if (!msg.trim()) {
          errors.push(`${lesson.id}: Option "${opt.id}" in ${set.scope} is missing feedback/explanation.`);
        }
      }
    }
  }

  if (
    lesson.evaluationCriteria !== undefined &&
    (lesson.evaluationCriteria.length === 0 || lesson.evaluationCriteria.some((c) => !c.trim()))
  ) {
    errors.push(`${lesson.id}: Lesson must define non-empty evaluationCriteria.`);
  }

  const challengeIds = new Set<string>();
  for (const ch of lesson.challenges) {
    if (challengeIds.has(ch.id)) {
      errors.push(`${lesson.id}: Duplicate challenge ID: ${ch.id}`);
    }
    challengeIds.add(ch.id);
  }

  // Progression threshold reachability checks
  const { theoryStagesRequired, guidedObjectiveAttemptsRequired, guidedOpenEndedAttemptsRequired } =
    lesson.thresholds;
  const availableObjective = lesson.exercises.filter((ex) => isObjectiveExerciseType(ex.type)).length;
  const availableInteractive = lesson.exercises.filter((ex) => !isObjectiveExerciseType(ex.type)).length;

  if (theoryStagesRequired < 1 || theoryStagesRequired > lesson.stages.length) {
    errors.push(
      `${lesson.id} (${lesson.moduleId ?? 'module-01'}): theoryStagesRequired=${theoryStagesRequired} is unreachable (available stages: ${lesson.stages.length}).`,
    );
  }
  if (guidedObjectiveAttemptsRequired < 0 || guidedObjectiveAttemptsRequired > availableObjective) {
    errors.push(
      `${lesson.id} (${lesson.moduleId ?? 'module-01'}): guidedObjectiveAttemptsRequired=${guidedObjectiveAttemptsRequired} is unreachable (available objective exercises: ${availableObjective}).`,
    );
  }
  if (guidedOpenEndedAttemptsRequired < 0 || guidedOpenEndedAttemptsRequired > availableInteractive) {
    errors.push(
      `${lesson.id} (${lesson.moduleId ?? 'module-01'}): guidedOpenEndedAttemptsRequired=${guidedOpenEndedAttemptsRequired} is unreachable (available interactive/self-assessed exercises: ${availableInteractive}).`,
    );
  }
  if (guidedObjectiveAttemptsRequired + guidedOpenEndedAttemptsRequired < 1) {
    errors.push(
      `${lesson.id} (${lesson.moduleId ?? 'module-01'}): Lesson must require at least 1 exercise attempt to complete guided practice.`,
    );
  }

  return { valid: errors.length === 0, errors };
}

export function validateAllLessonContent(lessons: LessonDefinition[] = LESSONS): ContentValidationResult {
  const errors: string[] = [];
  const globalExerciseIds = new Map<string, string>();
  const globalLessonIds = new Set<string>();

  for (const lesson of lessons) {
    if (globalLessonIds.has(lesson.id)) {
      errors.push(`Duplicate lesson ID across curriculum: ${lesson.id}`);
    }
    globalLessonIds.add(lesson.id);

    const res = validateLessonContent(lesson);
    errors.push(...res.errors);

    for (const ex of lesson.exercises) {
      const prev = globalExerciseIds.get(ex.id);
      if (prev) {
        errors.push(`Duplicate global exercise ID "${ex.id}" in ${prev} and ${lesson.id}.`);
      } else {
        globalExerciseIds.set(ex.id, lesson.id);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export interface MasteryScenarioGraphStats {
  id: string;
  nodeCount: number;
  choiceCount: number;
  reachableNodeCount: number;
  unreachableNodeIds: string[];
  reachableEndNodeIds: string[];
  minTurnsToEnd: number;
  maxTurnsToEnd: number;
  hasRecoveryChoice: boolean;
  hasContextEvent: boolean;
}

export function analyzeMasteryScenarioGraph(sc: MasteryScenario): MasteryScenarioGraphStats {
  const reachable = new Set<string>();
  const queue: string[] = sc.nodes[sc.startNodeId] ? [sc.startNodeId] : [];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (reachable.has(cur)) continue;
    reachable.add(cur);
    const node = sc.nodes[cur];
    for (const ch of node?.choices ?? []) {
      if (ch.nextNodeId && sc.nodes[ch.nextNodeId] && !reachable.has(ch.nextNodeId)) {
        queue.push(ch.nextNodeId);
      }
    }
  }

  const allNodeIds = Object.keys(sc.nodes);
  const unreachableNodeIds = allNodeIds.filter((id) => !reachable.has(id));
  const reachableEndNodeIds = Array.from(reachable).filter((id) => sc.nodes[id]?.isEnd);

  let minTurnsToEnd = Infinity;
  let maxTurnsToEnd = 0;
  function dfsDepth(nodeId: string, depth: number, visited: Set<string>) {
    const node = sc.nodes[nodeId];
    if (!node) return;
    if (node.isEnd) {
      if (depth < minTurnsToEnd) minTurnsToEnd = depth;
      if (depth > maxTurnsToEnd) maxTurnsToEnd = depth;
      return;
    }
    if (visited.has(nodeId)) return;
    const nextVisited = new Set(visited);
    nextVisited.add(nodeId);
    for (const ch of node.choices ?? []) {
      if (ch.nextNodeId && sc.nodes[ch.nextNodeId]) {
        dfsDepth(ch.nextNodeId, depth + 1, nextVisited);
      }
    }
  }
  if (sc.nodes[sc.startNodeId]) {
    dfsDepth(sc.startNodeId, 0, new Set());
  }

  const choiceCount = Object.values(sc.nodes).reduce(
    (sum, n) => sum + (n.choices?.length ?? 0),
    0,
  );
  const hasRecoveryChoice = Object.values(sc.nodes).some((n) =>
    (n.choices ?? []).some((ch) => Boolean(ch.isRecovery)),
  );
  const hasContextEvent = Object.values(sc.nodes).some((n) => Boolean(n.contextEvent));

  return {
    id: sc.id,
    nodeCount: allNodeIds.length,
    choiceCount,
    reachableNodeCount: reachable.size,
    unreachableNodeIds,
    reachableEndNodeIds,
    minTurnsToEnd: minTurnsToEnd === Infinity ? 0 : minTurnsToEnd,
    maxTurnsToEnd,
    hasRecoveryChoice,
    hasContextEvent,
  };
}

export function validateMasteryScenarios(scenarios: MasteryScenario[]): ContentValidationResult {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const sc of scenarios) {
    if (!sc.id || !sc.id.trim()) {
      errors.push('Mastery scenario missing id.');
      continue;
    }
    if (ids.has(sc.id)) {
      errors.push(`Duplicate mastery scenario ID: ${sc.id}`);
    }
    ids.add(sc.id);
    if (!sc.nodes[sc.startNodeId]) {
      errors.push(`Mastery scenario ${sc.id} missing startNodeId ${sc.startNodeId}`);
    }
    for (const [nodeId, node] of Object.entries(sc.nodes)) {
      if (node.id !== nodeId) {
        errors.push(`Mastery node ${sc.id}:${nodeId} has mismatched id "${node.id}".`);
      }
      if (!node.speaker?.trim() || !node.text?.trim()) {
        errors.push(`Mastery node ${sc.id}:${nodeId} missing speaker or text.`);
      }
      if (node.isEnd) {
        if (!node.endOutcome?.trim()) {
          errors.push(`Mastery end node ${sc.id}:${nodeId} missing endOutcome.`);
        }
        continue;
      }
      if (!node.choices || node.choices.length === 0) {
        errors.push(`Mastery node ${sc.id}:${nodeId} non-end has no choices.`);
        continue;
      }
      const choiceIds = new Set<string>();
      for (const ch of node.choices) {
        if (!ch.id || !ch.id.trim()) {
          errors.push(`Mastery choice in ${sc.id}:${nodeId} missing id.`);
        } else if (choiceIds.has(ch.id)) {
          errors.push(`Duplicate mastery choice id "${ch.id}" in ${sc.id}:${nodeId}.`);
        } else {
          choiceIds.add(ch.id);
        }
        if (!ch.text?.trim() || !ch.skillTag?.trim()) {
          errors.push(`Mastery choice ${sc.id}:${nodeId}:${ch.id} missing text or skillTag.`);
        }
        if (!ch.nextNodeId) {
          errors.push(`Mastery choice ${sc.id}:${nodeId}:${ch.id} missing nextNodeId.`);
        } else if (!sc.nodes[ch.nextNodeId]) {
          errors.push(`Mastery choice ${sc.id}:${nodeId}:${ch.id} points to missing node ${ch.nextNodeId}`);
        }
      }
    }

    const stats = analyzeMasteryScenarioGraph(sc);
    if (stats.unreachableNodeIds.length > 0) {
      errors.push(
        `Mastery scenario ${sc.id} has unreachable nodes: ${stats.unreachableNodeIds.join(', ')}`,
      );
    }
    if (stats.reachableEndNodeIds.length === 0) {
      errors.push(`Mastery scenario ${sc.id} has no reachable end nodes.`);
    }

    // Reverse reachability check: every reachable node must be able to reach an end node (no trapped cycles)
    const canReachEnd = new Set<string>(stats.reachableEndNodeIds);
    let changed = true;
    while (changed) {
      changed = false;
      for (const [nodeId, node] of Object.entries(sc.nodes)) {
        if (canReachEnd.has(nodeId)) continue;
        if ((node.choices ?? []).some((ch) => ch.nextNodeId && canReachEnd.has(ch.nextNodeId))) {
          canReachEnd.add(nodeId);
          changed = true;
        }
      }
    }
    for (const nodeId of Object.keys(sc.nodes)) {
      if (!stats.unreachableNodeIds.includes(nodeId) && !canReachEnd.has(nodeId)) {
        errors.push(`Mastery scenario ${sc.id} node ${nodeId} cannot reach any end node (infinite loop).`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validateCurriculum(
  curriculum: CurriculumData = DEFAULT_CURRICULUM,
): ContentValidationResult {
  const errors: string[] = [];
  const moduleIds = new Set<string>();
  const lessonIds = new Set(curriculum.lessons.map((l) => l.id));

  for (const mod of curriculum.modules) {
    if (moduleIds.has(mod.id)) {
      errors.push(`Duplicate module ID: ${mod.id}`);
    }
    moduleIds.add(mod.id);
    if (!mod.title || !mod.number) {
      errors.push(`Module ${mod.id} is missing title or number.`);
    }
    const seenModLessons = new Set<string>();
    for (const lid of mod.lessonIds) {
      if (seenModLessons.has(lid)) {
        errors.push(`Module ${mod.id} lists duplicate lessonId: ${lid}`);
      }
      seenModLessons.add(lid);
      if (!lessonIds.has(lid)) {
        errors.push(`Module ${mod.id} references missing lessonId: ${lid}`);
      } else {
        const lesson = getLessonById(lid, curriculum.lessons);
        if (lesson?.moduleId && lesson.moduleId !== mod.id) {
          errors.push(
            `Lesson ${lid} declares moduleId="${lesson.moduleId}" but is listed under module "${mod.id}".`,
          );
        }
      }
    }
  }

  for (const lesson of curriculum.lessons) {
    const modId = lesson.moduleId;
    if (modId && !moduleIds.has(modId)) {
      errors.push(`Lesson ${lesson.id} references unknown moduleId: ${modId}`);
    }
    for (const ex of lesson.exercises) {
      if (ex.lessonId !== lesson.id) {
        errors.push(`Exercise ${ex.id} has lessonId="${ex.lessonId}" inside lesson "${lesson.id}".`);
      }
    }
  }

  const lessonRes = validateAllLessonContent(curriculum.lessons);
  errors.push(...lessonRes.errors);

  const masteryRes = validateMasteryScenarios(curriculum.masteryScenarios);
  errors.push(...masteryRes.errors);

  for (const sc of curriculum.masteryScenarios) {
    if (sc.moduleId && !moduleIds.has(sc.moduleId)) {
      errors.push(`Mastery scenario ${sc.id} references unknown moduleId: ${sc.moduleId}`);
    }
  }

  const skillRes = validateCurriculumSkills(curriculum, FOUNDATIONAL_SKILLS, {
    requireAllMapped: false,
  });
  errors.push(...skillRes.errors);

  return { valid: errors.length === 0, errors };
}

export function validateCurriculumSkills(
  curriculum: CurriculumData,
  skills: SkillDefinition[] = FOUNDATIONAL_SKILLS,
  options: { requireAllMapped?: boolean } = { requireAllMapped: true },
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const validSkillIds = new Set<string>();

  for (const sk of skills) {
    if (!sk.id?.trim() || !sk.name?.trim()) {
      errors.push(`Skill definition missing id or name.`);
    }
    if (validSkillIds.has(sk.id)) {
      errors.push(`Duplicate skill ID: ${sk.id}`);
    }
    validSkillIds.add(sk.id);
  }

  const validEvidenceTypes = new Set([
    'structured-assessment',
    'self-assessment',
    'practice-only',
  ]);

  for (const lesson of curriculum.lessons) {
    const lessonSkills = resolveLessonSkillIds(lesson);
    if (options.requireAllMapped && lessonSkills.length === 0) {
      errors.push(`Lesson ${lesson.id} has no mapped skillIds.`);
    }
    const seenLessonSkills = new Set<string>();
    for (const sid of lessonSkills) {
      if (!validSkillIds.has(sid)) {
        errors.push(`Lesson ${lesson.id} references unknown skillId: ${sid}`);
      }
      if (seenLessonSkills.has(sid)) {
        errors.push(`Lesson ${lesson.id} lists duplicate skillId: ${sid}`);
      }
      seenLessonSkills.add(sid);
    }

    for (const ex of lesson.exercises) {
      const assocs = resolveExerciseSkillAssociations(ex);
      if (options.requireAllMapped && assocs.length === 0) {
        errors.push(`Exercise ${ex.id} has no skill associations.`);
      }
      if (assocs.length > 0 && !assocs.some((a) => a.role === 'primary')) {
        errors.push(`Exercise ${ex.id} is missing a primary skill association.`);
      }
      const seenExSkills = new Set<string>();
      for (const a of assocs) {
        if (!validSkillIds.has(a.skillId)) {
          errors.push(`Exercise ${ex.id} references unknown skillId: ${a.skillId}`);
        }
        if (seenExSkills.has(a.skillId)) {
          errors.push(`Exercise ${ex.id} lists duplicate skillId: ${a.skillId}`);
        }
        seenExSkills.add(a.skillId);
        if (!validEvidenceTypes.has(a.evidenceType)) {
          errors.push(`Exercise ${ex.id} has invalid evidenceType: ${a.evidenceType}`);
        }
      }
    }
  }

  for (const sc of curriculum.masteryScenarios) {
    const scSkills = resolveMasteryScenarioSkillIds(sc);
    if (options.requireAllMapped && scSkills.length === 0) {
      errors.push(`Mastery scenario ${sc.id} has no mapped skillIds.`);
    }
    const seenScSkills = new Set<string>();
    for (const sid of scSkills) {
      if (!validSkillIds.has(sid)) {
        errors.push(`Mastery scenario ${sc.id} references unknown skillId: ${sid}`);
      }
      if (seenScSkills.has(sid)) {
        errors.push(`Mastery scenario ${sc.id} lists duplicate skillId: ${sid}`);
      }
      seenScSkills.add(sid);
    }
  }

  return { valid: errors.length === 0, errors };
}

export interface CurriculumQualityAudit {
  structuralErrors: string[];
  warnings: string[];
  stats: {
    totalLessons: number;
    totalMcqs: number;
    storedFirstCorrectPct: number;
    storedLongestCorrectPct: number;
    partiallyEffectiveOptionCount: number;
    lessonsMissingCriteria: number;
  };
}

interface AuditableMcqOption {
  text: string;
  assessment?: string;
  isCorrect?: boolean;
  isBalanced?: boolean;
  isEffective?: boolean;
  isBalancedValidation?: boolean;
  isMatched?: boolean;
}

function isOptionEffective(opt: AuditableMcqOption): boolean {
  return Boolean(
    opt.isCorrect ||
      opt.isBalanced ||
      opt.isEffective ||
      opt.isBalancedValidation ||
      opt.isMatched ||
      opt.assessment === 'effective',
  );
}

export function auditCurriculumQuality(
  curriculum: CurriculumData = DEFAULT_CURRICULUM,
): CurriculumQualityAudit {
  const structuralErrors = validateCurriculum(curriculum).errors;
  const warnings: string[] = [];

  let totalMcqs = 0;
  let storedFirstCorrect = 0;
  let storedLongestCorrect = 0;
  let partiallyEffectiveOptionCount = 0;
  let lessonsMissingCriteria = 0;

  for (const lesson of curriculum.lessons) {
    if (!lesson.evaluationCriteria || lesson.evaluationCriteria.length === 0) {
      lessonsMissingCriteria++;
      warnings.push(`${lesson.id}: Missing lesson-level evaluationCriteria.`);
    }

    for (const ex of lesson.exercises) {
      const optionGroups: Array<{ label: string; opts: AuditableMcqOption[] }> = [];
      if (
        ex.type === 'follow-up-choice' ||
        ex.type === 'conversation-balance' ||
        ex.type === 'conversation-rescue' ||
        ex.type === 'perspective-switch'
      ) {
        optionGroups.push({ label: `${lesson.id}:${ex.id}`, opts: ex.options });
      } else if (ex.type === 'support-simulator') {
        ex.turns.forEach((t, idx) => {
          optionGroups.push({ label: `${lesson.id}:${ex.id}:turn-${idx + 1}`, opts: t.choices });
        });
      }

      for (const group of optionGroups) {
        if (group.opts.length < 2) continue;
        totalMcqs++;
        if (isOptionEffective(group.opts[0])) {
          storedFirstCorrect++;
        }

        const lengths = group.opts.map((o) => o.text.trim().length);
        const maxLen = Math.max(...lengths);
        const correctLens = group.opts.filter(isOptionEffective).map((o) => o.text.trim().length);
        const distractorLens = group.opts.filter((o) => !isOptionEffective(o)).map((o) => o.text.trim().length);

        const maxCorrectLen = correctLens.length > 0 ? Math.max(...correctLens) : 0;
        const maxDistractorLen = distractorLens.length > 0 ? Math.max(...distractorLens) : 0;

        if (maxCorrectLen === maxLen && maxCorrectLen > maxDistractorLen) {
          storedLongestCorrect++;
        }
        if (maxDistractorLen > 0 && maxCorrectLen / maxDistractorLen > 1.35) {
          warnings.push(
            `${group.label}: Correct option length (${maxCorrectLen} chars) is >1.35x longest distractor (${maxDistractorLen} chars).`,
          );
        }

        for (const opt of group.opts) {
          if (opt.assessment === 'partially-effective') {
            partiallyEffectiveOptionCount++;
          }
        }
      }
    }
  }

  const storedFirstCorrectPct = totalMcqs > 0 ? Math.round((storedFirstCorrect / totalMcqs) * 1000) / 10 : 0;
  const storedLongestCorrectPct = totalMcqs > 0 ? Math.round((storedLongestCorrect / totalMcqs) * 1000) / 10 : 0;

  if (totalMcqs >= 5 && storedFirstCorrectPct > 55) {
    warnings.push(
      `Stored MCQ first-option bias is ${storedFirstCorrectPct}% (>${55}%). Vary authored option order.`,
    );
  }
  if (totalMcqs >= 5 && storedLongestCorrectPct > 55) {
    warnings.push(
      `Longest-option bias is ${storedLongestCorrectPct}% (>${55}%). Tighten correct options or expand distractors.`,
    );
  }

  return {
    structuralErrors,
    warnings,
    stats: {
      totalLessons: curriculum.lessons.length,
      totalMcqs,
      storedFirstCorrectPct,
      storedLongestCorrectPct,
      partiallyEffectiveOptionCount,
      lessonsMissingCriteria,
    },
  };
}
