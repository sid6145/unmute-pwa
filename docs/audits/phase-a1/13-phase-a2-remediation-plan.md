# 13 — Phase A2 Remediation Plan

All work packages below are derived strictly from verified Phase A1 findings. No full rewrite is warranted; targeted incremental fixes preserve the working PWA, Dexie schema, and 17 exercise renderers.

---

## Priority Tier 1 — Must Fix Before Phase B or Module 03

### Package A2.1 — Spaced Repetition & Session Hydration Fixes
- **Findings:** `DATA-001`, `FUNC-001`, `DATA-002`, `FUNC-002`, `FUNC-003`
- **Objective:** Restore working `reviewState` persistence, eliminate cold-load `useLiveQuery` race in `PracticeSessionScreen`, persist Mastery completions, and fix `ReflectionsScreen` / `PracticeSessionScreen` `lessonId` bugs.
- **Files:** `src/engine/reviewSchedule.ts`, `src/database/repositories/trainingRepo.ts`, `src/app/useTrainingData.ts`, `src/features/practice/PracticeSessionScreen.tsx`, `src/features/mastery/MasteryScreen.tsx`, `src/features/reflections/ReflectionsScreen.tsx`
- **Dependencies:** None (independent)
- **Effort:** S | **Regression Risk:** Low
- **Acceptance Criteria:** First-time exercise attempts create `db.reviewState` rows keyed by `exerciseId`; `/progress` displays non-zero `Due for review` / `Revisited` states; cold-loading `?filter=saved` loads bookmarked exercises; Mastery completion survives reload.

### Package A2.2 — Module-Agnostic Progression & Multi-Lesson UI
- **Findings:** `ARCH-001`, `UX-001`
- **Objective:** Remove `getDefaultLesson()` (`1.1`) and `"Module 01"` hardcoding from `useTrainingData`, `TodayScreen`, `ProgressScreen`, `PracticeScreen`, `MasteryScreen`, `ChallengesScreen`, and `SettingsScreen`.
- **Files:** `src/engine/progression.ts`, `src/app/useTrainingData.ts`, `src/app/AppShell.tsx`, `src/features/today/TodayScreen.tsx`, `src/features/progress/ProgressScreen.tsx`, `src/features/practice/PracticeScreen.tsx`, `src/features/mastery/MasteryScreen.tsx`, `src/features/challenges/ChallengesScreen.tsx`, `src/features/settings/SettingsScreen.tsx`
- **Dependencies:** None (can run in parallel with A2.1)
- **Effort:** M | **Regression Risk:** Medium
- **Acceptance Criteria:** Adding a hypothetical `MODULE_03` in `registry.ts` requires **zero** edits to `MasteryScreen`, `LearnScreen`, `PracticeScreen`, `ProgressScreen`, or `SettingsScreen`.

### Package A2.3 — Content Thresholds, MCQ Bias & Validator Hardening
- **Findings:** `CONTENT-001`, `EDU-001`
- **Objective:** Fix unreachable thresholds in `1.3`, `1.4`, `2.1–2.6`; rebalance MCQ correct-answer positions & lengths; enforce global ID uniqueness, threshold reachability, and position balance in `validateLessonContent`.
- **Files:** `src/content/registry.ts`, `src/content/lessons/*/lesson.ts`, `src/content/lessons/follow-up-questions/followUps.ts`, `src/tests/unit/contentValidation.test.ts`
- **Dependencies:** None
- **Effort:** S | **Regression Risk:** Low
- **Acceptance Criteria:** `validateLessonContent` passes with strict threshold & global-ID checks; no MCQ option index exceeds 40% of correct answers.

---

## Priority Tier 2 — Should Improve Before Scaling Content

### Package A2.4 — Code-Splitting & Lazy Lesson Loading
- **Findings:** `PERF-001`
- **Objective:** Split `LESSON_SUMMARIES` from async `loadLessonById(id)` chunks and configure Vite `manualChunks` so entry JS is `<300 KB` gzipped while Workbox continues precaching all chunks.
- **Files:** `src/content/registry.ts`, `vite.config.ts`, `src/features/learn/LearnScreen.tsx`, `src/features/practice/PracticeSessionScreen.tsx`
- **Dependencies:** A2.2
- **Effort:** M | **Regression Risk:** Medium
- **Acceptance Criteria:** `npm run build` entry chunk `<300 KB` gzipped; all 12 offline tests pass.

### Package A2.5 — Evaluation Consistency & Self-Check Alignment
- **Findings:** `EVAL-002`, `EVAL-003`, `ARCH-002`, `A11Y-001`
- **Objective:** Wire `LessonDefinition.evaluationCriteria` into `ExerciseRenderer` self-check; centralize `1.3`/`1.6`/`2.4`/`2.5` evaluation in `src/engine/evaluation.ts`; relocate `conversationalEnrichment` to `src/engine/`; add `aria-live="polite"` to `FeedbackBanner`.
- **Files:** `src/engine/evaluation.ts`, `src/components/ExerciseRenderer.tsx`, `src/components/ModuleExerciseViews.tsx`, `src/components/Module02ExerciseViews.tsx`, `src/components/FeedbackBanner.tsx`
- **Dependencies:** None
- **Effort:** S | **Regression Risk:** Low

---

## Priority Tier 3 — Can Safely Defer / Content Polish
- **Package A2.6 — Expand 1-Turn Mastery Scenarios (`SIM-001`):** Deepen `D–H` (Module 01) and `2C–2H`, `2J–2L` (Module 02) from 1-turn to 2–3 turns where appropriate (preserving intentional 1-turn boundary exits).
- **Package A2.7 — Phase B Additive Schema (`src/types/content.ts`, `src/types/persistence.ts`):** Add optional `skillIds` and `contentVersion` to `BaseExercise` and `ExerciseAttemptRecord` when starting Phase B.

## Suggested Implementation Sequence
1. **A2.1** (Data & hydration fixes) → 2. **A2.3** (Thresholds, MCQ bias, validator) → 3. **A2.2** (Module-agnostic UI) → 4. **A2.5** (Evaluation & a11y polish) → 5. **A2.4** (Lazy lesson chunking).
