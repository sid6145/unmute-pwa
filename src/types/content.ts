export type QuestionType =
  | 'introductory'
  | 'mirror'
  | 'topic-switching'
  | 'follow-up';

export type SourceKind =
  | 'research'
  | 'book'
  | 'app_framework'
  | 'original_example';

export interface SourceReference {
  id: string;
  kind: SourceKind;
  title: string;
  authorsOrCreator: string;
  year: string;
  publication?: string;
  doi?: string;
  url?: string;
  summary: string;
  supportsConcepts: string[];
  limitations?: string;
}

export interface DialogueTurn {
  speaker: string;
  text: string;
  highlight?: boolean;
  note?: string;
}

export interface InteractiveExampleItem {
  id: string;
  label: string;
  questionType?: QuestionType;
  response: string;
  explanation: string;
}

export interface SelectableDetailItem {
  id: string;
  phrase: string;
  sampleFollowUp: string;
  contextNote: string;
}

export interface TheoryStage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  sourceKind: SourceKind;
  sourceIds: string[];
  attributionLabel: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
  /** Optional interactive check in Stage 1 */
  initialCheck?: {
    dialogue: DialogueTurn[];
    question: string;
    options: Array<{
      id: string;
      text: string;
      isBest: boolean;
      feedback: string;
    }>;
    improvedDialogue: DialogueTurn[];
    closingNote: string;
  };
  /** Optional interactive question-type explorer in Stage 3 */
  questionTypeExplorer?: {
    contextDialogue: DialogueTurn[];
    items: InteractiveExampleItem[];
  };
  /** Optional interactive detail selector in Stage 4 */
  detailExplorer?: {
    frameworkSteps: Array<{ step: string; description: string }>;
    examples: Array<{
      id: string;
      contextLabel: string;
      statement: string;
      details: SelectableDetailItem[];
      sensitivityNote?: string;
    }>;
  };
  /** Optional pattern & balance examples in Stage 5 */
  balanceExplorer?: {
    patternSteps: Array<{ step: string; example: string }>;
    contextStatement: string;
    scenarios: Array<{
      id: string;
      label: string;
      dialogue: DialogueTurn[];
      coachingNote: string;
    }>;
  };
}

/* ---------- Exercise Discriminated Union ---------- */

export type ExerciseType =
  | 'classification'
  | 'follow-up-choice'
  | 'detail-identification'
  | 'open-ended'
  | 'rapid-fire'
  | 'branching-conversation'
  | 'question-transform'
  | 'conversation-balance'
  | 'depth-explorer'
  | 'topic-bridge'
  | 'conversation-rescue'
  | 'message-explorer'
  | 'reflection-rewrite'
  | 'emotion-explorer'
  | 'perspective-switch'
  | 'support-simulator'
  | 'social-context';

export type ResponseAssessment = 'effective' | 'partially-effective' | 'ineffective';

export type SkillCategory = 'conversational-flow' | 'emotional-listening';

export type SkillEvidenceType =
  | 'structured-assessment'
  | 'self-assessment'
  | 'practice-only';

export interface ExerciseSkillAssociation {
  skillId: string;
  role: 'primary' | 'secondary';
  evidenceType: SkillEvidenceType;
}

export interface SkillDefinition {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  moduleIds: string[];
  lessonIds: string[];
}

interface BaseExercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  contextTag: string;
  difficulty: 'standard' | 'challenging';
  shuffleOptions?: boolean;
  evaluationCriteria?: string[];
  skillAssociations?: ExerciseSkillAssociation[];
}

export interface ClassificationExercise extends BaseExercise {
  type: 'classification';
  dialogue: DialogueTurn[];
  targetQuestion: string;
  correctAnswer: QuestionType;
  optionExplanations: Record<QuestionType, string>;
}

export interface FollowUpChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  assessment?: ResponseAssessment;
  explanation: string;
  limitation?: string;
  alternative?: string;
}

export interface FollowUpChoiceExercise extends BaseExercise {
  type: 'follow-up-choice';
  statement: string;
  speakerName?: string;
  prompt: string;
  options: FollowUpChoiceOption[];
}

export interface DetailSpan {
  id: string;
  phrase: string;
  sampleFollowUps: string[];
  whyItWorks: string;
}

export interface DetailIdentificationExercise extends BaseExercise {
  type: 'detail-identification';
  statement: string;
  speakerName?: string;
  suggestedDetails: DetailSpan[];
  coachingSummary: string;
}

export type OpportunityCategory =
  | 'factual'
  | 'emotional'
  | 'personal'
  | 'motivational'
  | 'experiential';

export interface ConversationalOpportunity {
  id: string;
  phrase: string;
  category: OpportunityCategory;
  whyInteresting: string;
  possibleFollowUps: string[];
}

export interface StyledAlternative {
  style: 'Natural' | 'Warm' | 'Playful' | 'Curious' | 'Emotionally attentive';
  text: string;
  whenToUse: string;
}

export interface CharacterPersona {
  name: string;
  trait: string;
  initials: string;
  toneColor: 'emerald' | 'terracotta' | 'slate';
}

export interface OpenEndedExercise extends BaseExercise {
  type: 'open-ended';
  speakerName: string;
  situation: string;
  statement: string;
  sampleResponses: string[];
  coachingNote: string;
  persona?: CharacterPersona;
  opportunities?: ConversationalOpportunity[];
  styledAlternatives?: StyledAlternative[];
  plausibleReply?: {
    text: string;
    note: string;
  };
}

export interface RapidFireExercise extends BaseExercise {
  type: 'rapid-fire';
  speakerName: string;
  statement: string;
  sampleResponses: string[];
  quickTip: string;
  persona?: CharacterPersona;
  opportunities?: ConversationalOpportunity[];
  styledAlternatives?: StyledAlternative[];
  plausibleReply?: {
    text: string;
    note: string;
  };
}

export interface BranchChoice {
  id: string;
  text: string;
  styleLabel: string;
  feedback: string;
  isReasonable: boolean;
  nextNodeId: string | null;
}

export interface BranchNode {
  id: string;
  speaker: string;
  text: string;
  stageNote?: string;
  isEnd?: boolean;
  endSummary?: string;
  choices?: BranchChoice[];
}

export interface BranchingConversationExercise extends BaseExercise {
  type: 'branching-conversation';
  title: string;
  setting: string;
  startNodeId: string;
  nodes: Record<string, BranchNode>;
}

export interface QuestionTransformExercise extends BaseExercise {
  type: 'question-transform';
  speakerName: string;
  statement: string;
  basicQuestion: string;
  prompt: string;
  alternatives: Array<{
    angle: string;
    question: string;
    whyItWorks: string;
  }>;
  coachingNote: string;
  counterexampleNote?: string;
}

export interface BalanceTurn {
  speaker: string;
  text: string;
  moveType: 'question' | 'acknowledgment' | 'share' | 'observation' | 'topic-change';
}

export interface ConversationBalanceExercise extends BaseExercise {
  type: 'conversation-balance';
  speakerName: string;
  turns: BalanceTurn[];
  prompt: string;
  options: Array<{
    id: string;
    text: string;
    moveLabel: string;
    isBalanced: boolean;
    assessment?: ResponseAssessment;
    explanation: string;
    limitation?: string;
  }>;
  coachingNote: string;
}

export interface DepthLevelOption {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  levelName: 'Facts' | 'Preferences' | 'Experiences' | 'Motivations' | 'Feelings & meaning' | 'Values & identity';
  question: string;
  effectNote: string;
  appropriateness: 'comfortable' | 'contextual' | 'intrusive';
}

export interface DepthExplorerExercise extends BaseExercise {
  type: 'depth-explorer';
  speakerName: string;
  setting: string;
  statement: string;
  prompt: string;
  levels: DepthLevelOption[];
  boundaryOption?: {
    text: string;
    explanation: string;
  };
  coachingNote: string;
}

export interface TopicBridgeExercise extends BaseExercise {
  type: 'topic-bridge';
  speakerName: string;
  startingTopic: string;
  targetTopic: string;
  statement: string;
  connectedBranches: string[];
  sampleBridges: Array<{
    strategy: string;
    text: string;
  }>;
  coachingNote: string;
}

export interface ConversationRescueExercise extends BaseExercise {
  type: 'conversation-rescue';
  speakerName: string;
  setting: string;
  history: DialogueTurn[];
  prompt: string;
  options: Array<{
    id: string;
    actionType: string;
    text: string;
    isEffective: boolean;
    assessment?: ResponseAssessment;
    outcomePreview: string;
    explanation: string;
    limitation?: string;
  }>;
  coachingNote: string;
}

export interface HiddenPerspectiveReveal {
  explicitlyCommunicated: string[];
  fictionalExperience: string;
  remainedUncertain: string[];
  couldOnlyDiscoverByAsking: string[];
  alternativePlausiblePerspectives: string[];
  note: string;
}

export interface MessageExplorerExercise extends BaseExercise {
  type: 'message-explorer';
  speakerName: string;
  setting: string;
  statement: string;
  cues: Array<{
    id: string;
    phrase: string;
    cueType: 'explicit-fact' | 'expressed-feeling' | 'possible-cue' | 'context';
    note: string;
  }>;
  plausibleInterpretations: string[];
  unknowns: string[];
  respectfulChecks: string[];
  coachingNote: string;
  hiddenPerspective?: HiddenPerspectiveReveal;
}

export interface ReflectionRewriteExercise extends BaseExercise {
  type: 'reflection-rewrite';
  speakerName: string;
  statement: string;
  weakReflection: string;
  weakLabel: string;
  prompt: string;
  strongReflections: Array<{
    style: string;
    text: string;
    whyItWorks: string;
  }>;
  coachingNote: string;
}

export interface EmotionExplorerExercise extends BaseExercise {
  type: 'emotion-explorer';
  speakerName: string;
  statement: string;
  prompt: string;
  candidateEmotions: Array<{
    label: string;
    plausible: boolean;
    nuance: string;
  }>;
  allowInsufficientInfo?: boolean;
  tentativeResponses: string[];
  coachingNote: string;
}

export interface PerspectiveSwitchExercise extends BaseExercise {
  type: 'perspective-switch';
  speakerName: string;
  statement: string;
  breakdown: {
    observableEvent: string;
    characterInterpretation: string;
    possibleEmotion: string;
    proposedActionOrBoundary: string;
  };
  options: Array<{
    id: string;
    label: string;
    text: string;
    isBalancedValidation: boolean;
    assessment?: ResponseAssessment;
    explanation: string;
    limitation?: string;
  }>;
  coachingNote: string;
}

export interface SupportSimulatorExercise extends BaseExercise {
  type: 'support-simulator';
  speakerName: string;
  setting: string;
  turns: Array<{
    id: string;
    speakerText: string;
    supportCue: string;
    choices: Array<{
      id: string;
      actionLabel: string;
      text: string;
      isMatched: boolean;
      assessment?: ResponseAssessment;
      feedback: string;
      limitation?: string;
    }>;
  }>;
  coachingNote: string;
}

export interface SocialContextExercise extends BaseExercise {
  type: 'social-context';
  speakerName: string;
  statement: string;
  environments: Array<{
    id: string;
    environmentName: string;
    contextDetails: string;
    appropriateResponse: string;
    inappropriateResponse: string;
    whyContextChangesIt: string;
  }>;
  coachingNote: string;
}

export type Exercise =
  | ClassificationExercise
  | FollowUpChoiceExercise
  | DetailIdentificationExercise
  | OpenEndedExercise
  | RapidFireExercise
  | BranchingConversationExercise
  | QuestionTransformExercise
  | ConversationBalanceExercise
  | DepthExplorerExercise
  | TopicBridgeExercise
  | ConversationRescueExercise
  | MessageExplorerExercise
  | ReflectionRewriteExercise
  | EmotionExplorerExercise
  | PerspectiveSwitchExercise
  | SupportSimulatorExercise
  | SocialContextExercise;

export interface RealWorldChallenge {
  id: string;
  lessonId: string;
  order: number;
  title: string;
  shortLabel: string;
  instruction: string;
  respectfulBoundaryNote: string;
  lowEnergyFriendly: boolean;
  suggestedContext: string;
}

export interface ProgressionThresholds {
  theoryStagesRequired: number;
  guidedObjectiveAttemptsRequired: number;
  guidedOpenEndedAttemptsRequired: number;
}

export interface WorkedExampleItem {
  id: string;
  context: string;
  dialogue: DialogueTurn[];
  takeaway: string;
}

export interface CounterexampleItem {
  id: string;
  title: string;
  dialogue: DialogueTurn[];
  whyItBackfires: string;
  betterAlternative: string;
}

export interface LessonDefinition {
  id: string;
  moduleId?: string;
  lessonNumber?: string;
  tagline?: string;
  primaryMechanic?: string;
  version: string;
  title: string;
  category: string;
  secondarySkills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  learningObjective: string;
  evaluationCriteria?: string[];
  skillIds?: string[];
  keyTakeaway?: string;
  workedExamples?: WorkedExampleItem[];
  counterexamples?: CounterexampleItem[];
  thresholds: ProgressionThresholds;
  sources: SourceReference[];
  stages: TheoryStage[];
  exercises: Exercise[];
  challenges: RealWorldChallenge[];
}

export type ScenarioStateValue = string | boolean | number;
export type ScenarioState = Record<string, ScenarioStateValue>;

export interface ScenarioCondition {
  key: string;
  equals?: ScenarioStateValue;
  notEquals?: ScenarioStateValue;
}

export interface ScenarioStateEffect {
  key: string;
  value: ScenarioStateValue;
}

export type MasteryEndingCategory =
  | 'meaningful-connection'
  | 'respectful-disengagement'
  | 'successful-recovery'
  | 'appropriate-support'
  | 'unresolved-respectful'
  | 'missed-opportunity'
  | 'boundary-ignored';

export interface MasteryScenarioChoice {
  id: string;
  text: string;
  skillTag: string;
  quality: 'strong' | 'acceptable' | 'missed';
  strengthNote?: string;
  missedNote?: string;
  alternativeText?: string;
  consequenceNote?: string;
  conditions?: ScenarioCondition[];
  stateEffects?: ScenarioStateEffect[];
  isRecovery?: boolean;
  isBoundaryRespect?: boolean;
  shuffleable?: boolean;
  nextNodeId: string | null;
}

export interface MasteryScenarioNode {
  id: string;
  speaker: string;
  text: string;
  contextEvent?: string;
  isEnd?: boolean;
  endOutcome?: string;
  endingCategory?: MasteryEndingCategory;
  debriefNote?: string;
  choices?: MasteryScenarioChoice[];
}

export interface MasteryScenario {
  id: string;
  moduleId?: string;
  code: string;
  title: string;
  location: string;
  characterName: string;
  characterSummary: string;
  personality: string;
  availableTime: string;
  startNodeId: string;
  initialState?: ScenarioState;
  learningObjectives?: string[];
  allowIndependentDraft?: boolean;
  contentVersion?: number;
  nodes: Record<string, MasteryScenarioNode>;
  skillsTested: string[];
  skillIds?: string[];
  hiddenPerspective?: HiddenPerspectiveReveal;
}

export interface ModuleDefinition {
  id: string;
  number: string;
  title: string;
  tagline?: string;
  objective: string;
  lessonIds: string[];
}

export interface ExerciseIndexEntry {
  id: string;
  lessonId: string;
  type: ExerciseType;
  difficulty: Exercise['difficulty'];
  contextTag: string;
  speakerName?: string;
  statement?: string;
  skillAssociations?: ExerciseSkillAssociation[];
}

export interface LessonMetadata {
  id: string;
  moduleId?: string;
  lessonNumber?: string;
  tagline?: string;
  primaryMechanic?: string;
  version: string;
  title: string;
  category: string;
  secondarySkills: string[];
  skillIds?: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  learningObjective: string;
  evaluationCriteria?: string[];
  thresholds: ProgressionThresholds;
  sources: SourceReference[];
  stageCount: number;
  exercises: ExerciseIndexEntry[];
  challenges: RealWorldChallenge[];
}

export interface MasteryScenarioMetadata {
  id: string;
  moduleId?: string;
  code: string;
  title: string;
  location: string;
  characterName: string;
  characterSummary: string;
  personality: string;
  availableTime: string;
  skillsTested: string[];
  skillIds?: string[];
}

export interface CurriculumIndexData {
  modules: ModuleDefinition[];
  lessons: LessonMetadata[];
  masteryScenarios: MasteryScenarioMetadata[];
}
