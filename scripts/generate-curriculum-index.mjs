import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const tmpBundle = '/tmp/unmute-registry-gen.mjs';
const tmpSkillsBundle = '/tmp/unmute-skills-gen.mjs';

execSync(
  `npx esbuild src/content/registry.ts --bundle --format=esm --platform=node --outfile=${tmpBundle}`,
  { cwd: root, stdio: 'inherit' },
);
execSync(
  `npx esbuild src/content/skillMappings.ts --bundle --format=esm --platform=node --outfile=${tmpSkillsBundle}`,
  { cwd: root, stdio: 'inherit' },
);

const reg = await import(pathToFileURL(tmpBundle).href);
const skillsMap = await import(pathToFileURL(tmpSkillsBundle).href);

const lessonMetadata = reg.LESSONS.map((lesson) => ({
  id: lesson.id,
  moduleId: lesson.moduleId,
  lessonNumber: lesson.lessonNumber,
  ...(lesson.tagline ? { tagline: lesson.tagline } : {}),
  ...(lesson.primaryMechanic ? { primaryMechanic: lesson.primaryMechanic } : {}),
  version: lesson.version,
  title: lesson.title,
  category: lesson.category,
  secondarySkills: lesson.secondarySkills,
  skillIds: skillsMap.resolveLessonSkillIds(lesson),
  difficulty: lesson.difficulty,
  learningObjective: lesson.learningObjective,
  ...(lesson.evaluationCriteria ? { evaluationCriteria: lesson.evaluationCriteria } : {}),
  thresholds: lesson.thresholds,
  sources: lesson.sources,
  stageCount: lesson.stages.length,
  exercises: lesson.exercises.map((ex) => ({
    id: ex.id,
    lessonId: ex.lessonId,
    type: ex.type,
    difficulty: ex.difficulty,
    contextTag: ex.contextTag,
    skillAssociations: skillsMap.resolveExerciseSkillAssociations(ex),
    ...(ex.type === 'open-ended'
      ? { speakerName: ex.speakerName, statement: ex.statement }
      : {}),
  })),
  challenges: lesson.challenges,
}));

const masteryMetadata = reg.MASTERY_SCENARIOS.map((sc) => ({
  id: sc.id,
  moduleId: sc.moduleId,
  code: sc.code,
  title: sc.title,
  location: sc.location,
  characterName: sc.characterName,
  characterSummary: sc.characterSummary,
  personality: sc.personality,
  availableTime: sc.availableTime,
  skillsTested: sc.skillsTested,
  skillIds: skillsMap.resolveMasteryScenarioSkillIds(sc),
}));

const out = `// AUTO-GENERATED from canonical lesson/module files via scripts/generate-curriculum-index.mjs.
// Do not edit manually; re-run \`node scripts/generate-curriculum-index.mjs\` after content edits.
import type {
  CurriculumIndexData,
  ExerciseIndexEntry,
  LessonMetadata,
  MasteryScenarioMetadata,
  ModuleDefinition,
  RealWorldChallenge,
  SourceReference,
} from '../types/content';

export const MODULES: ModuleDefinition[] = ${JSON.stringify(reg.MODULES, null, 2)};

export const LESSON_METADATA: LessonMetadata[] = ${JSON.stringify(lessonMetadata, null, 2)};

export const MASTERY_METADATA: MasteryScenarioMetadata[] = ${JSON.stringify(masteryMetadata, null, 2)};

export const DEFAULT_CURRICULUM_INDEX: CurriculumIndexData = {
  modules: MODULES,
  lessons: LESSON_METADATA,
  masteryScenarios: MASTERY_METADATA,
};

export function getModuleById(
  moduleId: string,
  modules: ModuleDefinition[] = MODULES,
): ModuleDefinition | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getLessonMetaById(
  lessonId: string,
  lessons: LessonMetadata[] = LESSON_METADATA,
): LessonMetadata | undefined {
  return lessons.find((l) => l.id === lessonId);
}

export function getDefaultLessonMeta(
  lessons: LessonMetadata[] = LESSON_METADATA,
): LessonMetadata {
  return lessons[0];
}

export function getModuleForLesson(
  lessonId: string,
  modules: ModuleDefinition[] = MODULES,
  lessons: LessonMetadata[] = LESSON_METADATA,
): ModuleDefinition | undefined {
  const lesson = getLessonMetaById(lessonId, lessons);
  if (lesson?.moduleId) {
    const byId = getModuleById(lesson.moduleId, modules);
    if (byId) return byId;
  }
  return modules.find((m) => m.lessonIds.includes(lessonId));
}

export function getAllExerciseMeta(
  lessons: LessonMetadata[] = LESSON_METADATA,
): ExerciseIndexEntry[] {
  return lessons.flatMap((l) => l.exercises);
}

export function getExerciseMetaById(
  exerciseId: string,
  lessons: LessonMetadata[] = LESSON_METADATA,
): { exercise: ExerciseIndexEntry; lesson: LessonMetadata; module?: ModuleDefinition } | undefined {
  for (const lesson of lessons) {
    const found = lesson.exercises.find((e) => e.id === exerciseId);
    if (found) {
      return {
        exercise: found,
        lesson,
        module: lesson.moduleId ? getModuleById(lesson.moduleId) : undefined,
      };
    }
  }
  return undefined;
}

export function getAllModuleChallenges(
  lessons: LessonMetadata[] = LESSON_METADATA,
): RealWorldChallenge[] {
  return lessons.flatMap((l) => l.challenges);
}

export function getAllUniqueSources(
  lessons: LessonMetadata[] = LESSON_METADATA,
) {
  const map = new Map<
    string,
    SourceReference & {
      lessonIds: string[];
      lessonLabels: string[];
      moduleIds: string[];
    }
  >();

  for (const lesson of lessons) {
    const modId = lesson.moduleId ?? 'module-01';
    const lessonLabel = \`\${lesson.lessonNumber ?? ''} \${lesson.title}\`.trim();
    for (const src of lesson.sources) {
      const dedupeKey = \`\${src.title.toLowerCase()}::\${src.authorsOrCreator.toLowerCase()}::\${src.year}\`;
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

export function getMasteryMetaByModule(
  moduleId: string,
  scenarios: MasteryScenarioMetadata[] = MASTERY_METADATA,
): MasteryScenarioMetadata[] {
  return scenarios.filter((sc) => (sc.moduleId ?? 'module-01') === moduleId);
}

export function getMasteryCodeForModule(mod: ModuleDefinition): string {
  return \`\${Number(mod.number)}.7\`;
}
`;

const targetPath = path.join(root, 'src/content/curriculumIndex.ts');
fs.writeFileSync(targetPath, out, 'utf8');
console.log(`Generated ${targetPath} (${(Buffer.byteLength(out) / 1024).toFixed(2)} KB)`);
