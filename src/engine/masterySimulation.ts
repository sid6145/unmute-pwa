import type {
  MasteryEndingCategory,
  MasteryScenario,
  MasteryScenarioChoice,
  MasteryScenarioNode,
  ScenarioCondition,
  ScenarioState,
  ScenarioStateEffect,
} from '../types/content';
import { getPresentedOptions } from './evaluation';

export interface MasteryTurnLog {
  nodeId: string;
  speaker: string;
  text: string;
  contextEvent?: string;
  choice?: MasteryScenarioChoice;
  stateSnapshot?: ScenarioState;
}

export interface ObservedSkillItem {
  skillTag: string;
  status: 'Demonstrated' | 'Developing' | 'Missed opportunity';
}

export interface MasteryDebriefSummary {
  overallObservation: string;
  strongestMoment: {
    speaker: string;
    promptText: string;
    responseText: string;
    skillTag: string;
    reason: string;
    consequence?: string;
  } | null;
  improvementOpportunity: {
    speaker: string;
    promptText: string;
    responseText: string;
    skillTag: string;
    limitation: string;
    alternative?: string;
  } | null;
  adaptationAndRecovery: string | null;
  observedSkills: ObservedSkillItem[];
  hadMissed: boolean;
  endingCategory?: MasteryEndingCategory;
  turnCount: number;
}

export function createInitialScenarioState(scenario: MasteryScenario): ScenarioState {
  return { ...(scenario.initialState ?? {}) };
}

export function matchesScenarioConditions(
  state: ScenarioState,
  conditions?: ScenarioCondition[],
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((cond) => {
    const actual = state[cond.key];
    if (cond.equals !== undefined && actual !== cond.equals) return false;
    if (cond.notEquals !== undefined && actual === cond.notEquals) return false;
    return true;
  });
}

export function applyScenarioStateEffects(
  state: ScenarioState,
  effects?: ScenarioStateEffect[],
): ScenarioState {
  if (!effects || effects.length === 0) return state;
  const next: ScenarioState = { ...state };
  for (const eff of effects) {
    next[eff.key] = eff.value;
  }
  return next;
}

export function getAvailableChoices(
  node: MasteryScenarioNode,
  state: ScenarioState,
  seed: string,
): MasteryScenarioChoice[] {
  const eligible = (node.choices ?? []).filter((ch) =>
    matchesScenarioConditions(state, ch.conditions),
  );
  const shouldShuffle = eligible.every((ch) => ch.shuffleable !== false);
  return getPresentedOptions(eligible, `${seed}:${node.id}`, shouldShuffle);
}

export function getMasteryProgressLabel(node: MasteryScenarioNode, turnCount: number): string {
  if (node.isEnd) return 'Conversation complete';
  if (node.contextEvent) return 'Context shifted';
  if (turnCount === 0) return 'Starting conversation';
  return 'Conversation in progress';
}

export function evaluateMasteryDebrief(
  _scenario: MasteryScenario,
  history: MasteryTurnLog[],
  endNode: MasteryScenarioNode,
): MasteryDebriefSummary {
  const userTurns: Array<{
    promptSpeaker: string;
    promptText: string;
    choice: MasteryScenarioChoice;
  }> = [];

  for (let i = 0; i < history.length; i++) {
    const entry = history[i];
    if (entry.speaker === 'You' && entry.choice) {
      const prev = i > 0 ? history[i - 1] : undefined;
      userTurns.push({
        promptSpeaker: prev?.speaker ?? 'Character',
        promptText: prev?.text ?? '',
        choice: entry.choice,
      });
    }
  }

  const strongTurns = userTurns.filter((t) => t.choice.quality === 'strong');
  const acceptableTurns = userTurns.filter((t) => t.choice.quality === 'acceptable');
  const missedTurns = userTurns.filter((t) => t.choice.quality === 'missed');
  const recoveryTurns = userTurns.filter(
    (t) => t.choice.isRecovery && t.choice.quality !== 'missed',
  );
  const boundaryTurns = userTurns.filter(
    (t) => t.choice.isBoundaryRespect && t.choice.quality !== 'missed',
  );
  const contextEventsSeen = history.some((h) => Boolean(h.contextEvent));

  const hadMissed = missedTurns.length > 0;

  let overallObservation = endNode.endOutcome ?? 'Conversation completed.';
  if (recoveryTurns.length > 0 && missedTurns.length > 0) {
    overallObservation =
      'You hit an awkward moment early on, then recognized the cue and adapted smoothly to bring the conversation back on track.';
  } else if (boundaryTurns.length > 0 && !hadMissed) {
    overallObservation =
      'You read the social context accurately and respected the other person’s time or personal boundary without forcing the exchange.';
  } else if (!hadMissed && acceptableTurns.length === 0 && strongTurns.length > 0) {
    overallObservation =
      'Across every turn, your responses stayed attentive, well-paced, and responsive to what the other person actually shared.';
  } else if (missedTurns.length > 0 && strongTurns.length > 0) {
    overallObservation =
      'You had strong moments of connection, alongside a turn where a different approach would have kept the exchange more open.';
  } else if (missedTurns.length > 0 && strongTurns.length === 0) {
    overallObservation =
      'Several responses pushed past the other person’s cues or boundaries. Replaying with a slower, more curious approach will show how the exchange opens up.';
  }

  const bestTurn = strongTurns[0] ?? null;
  const strongestMoment = bestTurn
    ? {
        speaker: bestTurn.promptSpeaker,
        promptText: bestTurn.promptText,
        responseText: bestTurn.choice.text,
        skillTag: bestTurn.choice.skillTag,
        reason: bestTurn.choice.strengthNote ?? 'Well calibrated for the moment.',
        consequence: bestTurn.choice.consequenceNote,
      }
    : null;

  const improvableTurn = missedTurns[0] ?? acceptableTurns[0] ?? null;
  const improvementOpportunity = improvableTurn
    ? {
        speaker: improvableTurn.promptSpeaker,
        promptText: improvableTurn.promptText,
        responseText: improvableTurn.choice.text,
        skillTag: improvableTurn.choice.skillTag,
        limitation:
          improvableTurn.choice.missedNote ??
          'A more open or context-sensitive phrasing could invite a warmer response.',
        alternative: improvableTurn.choice.alternativeText,
      }
    : null;

  const adaptationParts: string[] = [];
  if (recoveryTurns.length > 0) {
    adaptationParts.push(
      `Recovery: When the exchange became tense or closed off, you used "${recoveryTurns[0].choice.text}" to repair rapport and reset expectations.`,
    );
  }
  if (boundaryTurns.length > 0) {
    adaptationParts.push(
      'Boundaries & pacing: You honoured an explicit time limit or topic boundary rather than pushing for more.',
    );
  }
  if (contextEventsSeen && !hadMissed) {
    adaptationParts.push(
      'Context shift: You adjusted smoothly when the setting, timing, or support need changed mid-conversation.',
    );
  }
  if (endNode.debriefNote) {
    adaptationParts.push(endNode.debriefNote);
  }
  const adaptationAndRecovery =
    adaptationParts.length > 0 ? adaptationParts.join(' ') : null;

  // Only include skills actually observed on the path taken
  const skillMap = new Map<string, ObservedSkillItem['status']>();
  for (const t of userTurns) {
    const status: ObservedSkillItem['status'] =
      t.choice.quality === 'strong'
        ? 'Demonstrated'
        : t.choice.quality === 'acceptable'
          ? 'Developing'
          : 'Missed opportunity';
    const prev = skillMap.get(t.choice.skillTag);
    if (!prev || status === 'Demonstrated') {
      skillMap.set(t.choice.skillTag, status);
    }
  }

  return {
    overallObservation,
    strongestMoment,
    improvementOpportunity,
    adaptationAndRecovery,
    observedSkills: Array.from(skillMap.entries()).map(([skillTag, status]) => ({
      skillTag,
      status,
    })),
    hadMissed,
    endingCategory: endNode.endingCategory,
    turnCount: userTurns.length,
  };
}
