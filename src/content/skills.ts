import type { SkillDefinition } from '../types/content';

export const FOUNDATIONAL_SKILLS: SkillDefinition[] = [
  {
    id: 'conversational-threading',
    name: 'Conversational threading',
    description:
      'Noticing specific details in what someone shares and building naturally on their thread instead of changing the subject.',
    category: 'conversational-flow',
    moduleIds: ['module-01'],
    lessonIds: ['follow-up-questions', 'power-of-curiosity', 'connecting-the-dots'],
  },
  {
    id: 'question-formulation',
    name: 'Thoughtful question formulation',
    description:
      'Choosing or phrasing open, inviting questions—and recognizing when a closed question fits better.',
    category: 'conversational-flow',
    moduleIds: ['module-01'],
    lessonIds: ['power-of-curiosity', 'follow-up-questions', 'going-deeper'],
  },
  {
    id: 'conversational-reciprocity',
    name: 'Conversational reciprocity',
    description:
      'Balancing questions with brief personal reactions, observations, or disclosures so conversations feel mutual rather than like an interview.',
    category: 'conversational-flow',
    moduleIds: ['module-01'],
    lessonIds: ['interview-trap', 'follow-up-questions'],
  },
  {
    id: 'appropriate-depth',
    name: 'Appropriate conversational depth',
    description:
      'Inviting deeper reflection on values, meaning, or feelings when rapport and context support it, without forcing intimacy.',
    category: 'conversational-flow',
    moduleIds: ['module-01'],
    lessonIds: ['going-deeper'],
  },
  {
    id: 'topic-transition',
    name: 'Natural topic transitions',
    description:
      'Bridging smoothly from one subject to another using shared themes or callbacks instead of abrupt jumps.',
    category: 'conversational-flow',
    moduleIds: ['module-01'],
    lessonIds: ['connecting-the-dots'],
  },
  {
    id: 'conversation-recovery',
    name: 'Conversational recovery and endings',
    description:
      'Repairing awkward stalls or missteps calmly, and closing conversations warmly when time or energy is limited.',
    category: 'conversational-flow',
    moduleIds: ['module-01', 'module-02'],
    lessonIds: ['saving-dying-conversation', 'reading-the-room'],
  },
  {
    id: 'emotional-cue-recognition',
    name: 'Emotional cue recognition',
    description:
      'Spotting subtle emotional signals, mixed feelings, or understated cues beneath surface facts without mind-reading.',
    category: 'emotional-listening',
    moduleIds: ['module-02'],
    lessonIds: ['reading-between-lines', 'naming-the-feeling'],
  },
  {
    id: 'reflective-listening',
    name: 'Reflective listening',
    description:
      'Reflecting back core meaning and emotional weight in your own words so the other person feels genuinely heard.',
    category: 'emotional-listening',
    moduleIds: ['module-02'],
    lessonIds: ['making-people-feel-heard', 'naming-the-feeling'],
  },
  {
    id: 'tentative-emotion-labeling',
    name: 'Exploring emotions with appropriate uncertainty',
    description:
      'Offering tentative, checkable emotion guesses and staying open to correction rather than declaring how someone feels.',
    category: 'emotional-listening',
    moduleIds: ['module-02'],
    lessonIds: ['naming-the-feeling', 'reading-between-lines'],
  },
  {
    id: 'emotional-validation',
    name: 'Validation without blind agreement',
    description:
      'Acknowledging why someone feels the way they do—even when you disagree or need to hold a personal boundary.',
    category: 'emotional-listening',
    moduleIds: ['module-02'],
    lessonIds: ['validation-without-agreement'],
  },
  {
    id: 'support-matching',
    name: 'Recognizing appropriate support',
    description:
      'Checking whether someone wants listening, practical help, or advice before jumping into problem-solving mode.',
    category: 'emotional-listening',
    moduleIds: ['module-02'],
    lessonIds: ['stop-trying-to-fix'],
  },
  {
    id: 'contextual-awareness',
    name: 'Context, timing and privacy awareness',
    description:
      'Reading setting, available time, privacy, and personal boundaries before deciding what to ask or share.',
    category: 'emotional-listening',
    moduleIds: ['module-01', 'module-02'],
    lessonIds: ['reading-the-room', 'saving-dying-conversation'],
  },
];

export function getAllSkills(skills: SkillDefinition[] = FOUNDATIONAL_SKILLS): SkillDefinition[] {
  return skills;
}

export function getSkillDefinition(
  skillId: string,
  skills: SkillDefinition[] = FOUNDATIONAL_SKILLS,
): SkillDefinition | undefined {
  return skills.find((s) => s.id === skillId);
}

export function isValidSkillId(
  skillId: string,
  skills: SkillDefinition[] = FOUNDATIONAL_SKILLS,
): boolean {
  return skills.some((s) => s.id === skillId);
}
