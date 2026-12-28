# Lesson Authoring Guide

UNMUTE separates **content definitions** (`src/content/lessons/<lesson-id>/`), **UI renderers** (`src/components/ExerciseRenderer.tsx`, `src/features/learn/LearnScreen.tsx`), and **training/persistence engines** (`src/engine/`, `src/database/`).

Adding a new lesson does **not** require modifying UI components or database tables.

## 1. Create a Lesson Folder

Create `src/content/lessons/<your-lesson-id>/` with modular files matching `src/types/content.ts`:
- `sources.ts` — `SourceReference[]` (verified research/books and explicit `app_framework` entries)
- `theory.ts` — `TheoryStage[]`
- `classification.ts`, `followUps.ts`, `detailIdentification.ts`, `openEnded.ts`, `rapidFire.ts`, `conversations.ts` — typed `Exercise` arrays using the discriminated union in `src/types/content.ts`
- `challenges.ts` — `RealWorldChallenge[]`
- `lesson.ts` — `LessonDefinition` combining all parts and setting `version` (e.g., `'1.0.0'`) and `thresholds`

## 2. Register the Lesson

Add your `LessonDefinition` to `LESSONS` in `src/content/registry.ts`:

```ts
export const LESSONS: LessonDefinition[] = [
  FOLLOW_UP_QUESTIONS_LESSON,
  YOUR_NEW_LESSON,
];
```

## 3. Validate Content Integrity

Run `npm test` to execute `validateLessonContent(lesson)` from `src/content/registry.ts`, which automatically verifies:
- Unique IDs across sources, stages, exercises, and challenges
- Valid `sourceIds` references on every theory stage
- Exactly 1 correct option on `follow-up-choice` exercises
- Matching substrings for `detail-identification` phrases
- 3–5 sample responses on `open-ended` and `rapid-fire` exercises
- Non-broken `startNodeId` and `nextNodeId` transitions in `branching-conversation` trees
