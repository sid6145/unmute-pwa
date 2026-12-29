# 12 — Prioritized Findings Catalog

## Summary by Severity
- **P0 (Critical):** 0
- **P1 (High):** 4 (`DATA-001`, `CONTENT-001`, `ARCH-001`, `EDU-001`)
- **P2 (Medium):** 7 (`PERF-001`, `DATA-002`, `FUNC-001`, `FUNC-002`, `FUNC-003`, `EVAL-002`, `SIM-001`)
- **P3 (Low):** 4 (`ARCH-002`, `EVAL-003`, `UX-001`, `A11Y-001`)

---

### `DATA-001` — Spaced repetition `reviewState` overwrites empty key `""` on every first attempt
- **Category:** Storage & Data Integrity | **Severity:** P1 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/engine/reviewSchedule.ts:41` (`computeNextReviewState`), `src/database/repositories/trainingRepo.ts:102-109` (`recordExerciseAttempt`)
- **Current Behavior:** When `existing` is `undefined`, `computeNextReviewState` sets `exerciseId: existing?.exerciseId ?? ''`. `db.reviewState.put(nextReview)` writes to primary key `""`, overwriting the same record on every first-time exercise attempt.
- **Expected Behavior:** `db.reviewState` stores one record per `attempt.exerciseId`.
- **Evidence:** Direct code inspection + `ProgressScreen` `Due for review` remains `0`.
- **Root Cause:** `computeNextReviewState` does not receive `exerciseId` in its `outcome` parameter, and `trainingRepo.ts` does not pass/set `attempt.exerciseId`.
- **User & Scalability Impact:** Spaced repetition, `Revisited` badges, `difficultCount` prioritization, and `Due for review` counts are completely non-functional.
- **Recommended Targeted Fix:** Pass `exerciseId: attempt.exerciseId` into `computeNextReviewState` (or spread `{ ...nextReview, exerciseId: attempt.exerciseId }`).
- **Alternatives:** Store `exerciseId` as a required parameter on `computeNextReviewState`.
- **Regression Risk:** Low | **Estimated Effort:** XS
- **Verification Plan:** Add unit test in `engines.test.ts` verifying `computeNextReviewState(undefined, ...)` preserves `exerciseId` and `db.reviewState.get(id)` returns the record.

---

### `CONTENT-001` — Unreachable lesson progression thresholds in Lessons 1.3, 1.4, and 2.1–2.6
- **Category:** Content & Progression | **Severity:** P1 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/content/lessons/interview-trap/lesson.ts`, `going-deeper/lesson.ts`, `reading-between-lines/lesson.ts`, `making-people-feel-heard/lesson.ts`, `naming-the-feeling/lesson.ts`, `reading-the-room/lesson.ts`
- **Current Behavior:** `1.3` and `1.4` have `2` theory stages but `thresholds.theoryStagesRequired: 3`. `2.1`, `2.2`, `2.3`, and `2.6` have `0` objective exercises (`isObjective: true`) but `thresholds.guidedObjectiveAttemptsRequired: 3`.
- **Expected Behavior:** Every lesson's thresholds are achievable using its own stages and exercises.
- **Evidence:** Output of `/tmp/analyze_content.mjs` (`stages=2` vs `theoryStagesRequired=3`; `0` objective exercises vs `3` required).
- **Root Cause:** Lesson metadata thresholds were copied from a template without automated cross-validation in `validateLessonContent`.
- **User & Scalability Impact:** Users can never reach `guided_practice` in `1.3`/`1.4` or `ready_to_apply` in `2.1–2.3`/`2.6`.
- **Recommended Targeted Fix:** Align `thresholds` to each lesson's actual stage/exercise counts (or add exercises), and add threshold reachability checks to `validateLessonContent` in `src/content/registry.ts`.
- **Regression Risk:** Low | **Estimated Effort:** S
- **Verification Plan:** Assert in `contentValidation.test.ts` that `theoryStagesRequired <= lesson.stages.length` and objective/open-ended thresholds match available exercises.

---

### `ARCH-001` — App-wide hardcoding to Lesson 1.1 (`follow-up-questions`) and Module 01
- **Category:** Architecture | **Severity:** P1 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/app/useTrainingData.ts:14`, `src/features/today/TodayScreen.tsx:40`, `src/features/progress/ProgressScreen.tsx:37,156-196`, `src/features/practice/PracticeScreen.tsx:157,213,224`, `src/features/settings/SettingsScreen.tsx:353,383`, `src/features/mastery/MasteryScreen.tsx:29`
- **Current Behavior:** `useTrainingData()` exposes `lesson = getDefaultLesson()` (`1.1`) and `buildProgressionSummary` for `1.1` only. `ProgressScreen` only shows `1.1`; `SettingsScreen` only shows `1.1` sources; `TodayScreen` only spotlights `1.1`; `MasteryScreen` hardcodes `module-01` vs `module-02`.
- **Expected Behavior:** Active lesson, progression, sources, challenges, and mastery are dynamically derived from `MODULES` and `LESSONS` across all modules.
- **Evidence:** Code inspection + `desktop-1366-mastery-m2.png`.
- **Root Cause:** Phase A originally targeted Module 01 Lesson 1.1, and Module 01 (`1.2–1.6`) + Module 02 were added without generalizing `useTrainingData` and screens.
- **User & Scalability Impact:** Blocks scaling to Module 03–08; users practising Module 02 see `1.1` on Today and Progress.
- **Recommended Targeted Fix:** Compute per-lesson/per-module progression in `progression.ts` and aggregate sources/challenges dynamically across `MODULES`/`LESSONS`.
- **Regression Risk:** Medium | **Estimated Effort:** M
- **Verification Plan:** E2E test completing a Module 02 lesson stage and verifying Today/Progress reflect Module 02 progress.

---

### `EDU-001` — Severe position and length bias in objective multiple-choice exercises
- **Category:** Educational Quality | **Severity:** P1 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/content/lessons/*/lesson.ts` and `follow-up-questions/followUps.ts`
- **Current Behavior:** Out of 27 objective MCQs, **21 (77.8%)** have the correct option at index `0` and **22 (81.5%)** have the longest option as correct.
- **Expected Behavior:** Correct option position is balanced (~25–33% per slot) and distractor lengths are comparable.
- **Evidence:** Automated MCQ bias check in `/tmp/analyze_content.mjs` (`positionCounts={"0":21,"1":5,"2":1}`, `longestIsCorrect=22/27`).
- **Root Cause:** Authoring convention placed the intended answer first and wrote more detailed phrasing for it.
- **User & Scalability Impact:** Learners can pass ~80% of objective questions via mechanical position/length heuristics without reading.
- **Recommended Targeted Fix:** Deterministically vary option order in content (or shuffle with seeded/stable order in `ExerciseRenderer`) and balance distractor lengths; add a position-distribution check in `contentValidation.test.ts`.
- **Regression Risk:** Low | **Estimated Effort:** S
- **Verification Plan:** Run MCQ bias check asserting no single option index exceeds 40% of correct answers.

---

### `PERF-001` — Initial JS bundle (305.14 KB gzipped) exceeds 300 KB budget due to static lesson imports
- **Category:** Performance | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/content/registry.ts:7-20`
- **Current Behavior:** `dist/assets/index-*.js` is `1,003.12 KB` raw (`305.14 KB` gzipped) because all 12 lessons and 20 mastery scenarios are statically imported into the main chunk.
- **Expected Behavior:** Entry chunk stays `<300 KB` gzipped by lazy-loading lesson exercise bodies on demand while Workbox precaches all chunks for offline use.
- **Evidence:** `npm run build` output (`index-BN4uBePy.js 1,003.12 kB │ gzip: 305.14 kB`) + Scalability Scenario E projecting `2.77 MB` gzip at 10,000 exercises.
- **Root Cause:** Monolithic static `LESSONS` array in `registry.ts`.
- **User & Scalability Impact:** Parse/eval time grows linearly with every new module added.
- **Recommended Targeted Fix:** Split lightweight `LESSON_SUMMARIES` from async `loadLessonById(id)` dynamic imports, and configure Vite `manualChunks` for MUI/Dexie.
- **Regression Risk:** Medium | **Estimated Effort:** M
- **Verification Plan:** `npm run build` verifies entry chunk `<300 KB` gzipped and offline E2E verifies lazy chunks are precached by Workbox.

---

### `FUNC-001` — `PracticeSessionScreen` runs `selectExercises` before Dexie `useLiveQuery` hydrates
- **Category:** Functional | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/features/practice/PracticeSessionScreen.tsx:67-104`
- **Current Behavior:** On a cold load (e.g., `/practice/session?filter=mistakes`), `initializedRef.current` is set `true` on the first render while `incorrectIdSet`, `savedIdSet`, and `reviewStateMap` are still empty defaults.
- **Expected Behavior:** Session initialization waits until Dexie `useLiveQuery` values have resolved.
- **Evidence:** `useTrainingData.ts:55-99` defaults `undefined` queries to `[]` while `PracticeSessionScreen` initializes immediately when `!resumeParam`.
- **Root Cause:** No `isLoading` flag returned from `useTrainingData()`.
- **User & Scalability Impact:** Deep-linking or refreshing `?filter=mistakes` or `?filter=saved` shows `"No exercises match this filter yet"`.
- **Recommended Targeted Fix:** Expose `isLoaded` from `useTrainingData()` (true once `useLiveQuery` values are `!== undefined`) and gate `PracticeSessionScreen` initialization on `isLoaded`.
- **Regression Risk:** Low | **Estimated Effort:** XS
- **Verification Plan:** E2E test navigating directly to `/practice/session?filter=saved&reps=1` after bookmarking an exercise and reloading.

---

### `DATA-002` — `MasteryScreen` completion badges reset on navigation/reload
- **Category:** Persistence | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/features/mastery/MasteryScreen.tsx:38`
- **Current Behavior:** `completedIds` is initialized as `useState<Set<string>>(() => new Set())`.
- **Expected Behavior:** Derive completed mastery scenario IDs from `db.exerciseAttempts` (which `MasteryScreen` already writes on line 155).
- **Regression Risk:** Low | **Estimated Effort:** XS

---

### `FUNC-002` — `ReflectionsScreen` locked to Lesson 1.1 challenges and `lessonId`
- **Category:** Functional | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/features/reflections/ReflectionsScreen.tsx:49-52, 95, 151, 253`
- **Current Behavior:** Uses `lesson.challenges` (`1.1`) instead of `allLessons.flatMap(l => l.challenges)` and saves `lessonId: lesson.id`.
- **Expected Behavior:** Supports all challenges across all modules and stores the selected challenge's `lessonId`.
- **Regression Risk:** Low | **Estimated Effort:** XS

---

### `FUNC-003` — `PracticeSessionScreen` records completed sessions under Lesson 1.1's ID
- **Category:** Functional | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/features/practice/PracticeSessionScreen.tsx:155`
- **Current Behavior:** `completePracticeSession({ ..., lessonId: lesson.id })` always writes `'follow-up-questions'`.
- **Expected Behavior:** Use `session.lessonId` (`lessonIdParam ?? 'mixed'`).
- **Regression Risk:** Low | **Estimated Effort:** XS

---

### `EVAL-002` — Lesson 1.1 self-check rubric hardcoded for all `open-ended` / `rapid-fire` exercises
- **Category:** Evaluation & Education | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/components/ExerciseRenderer.tsx:81-87`
- **Current Behavior:** `SELF_ASSESSMENT_ITEMS` asks question-asking criteria even on Module 02 listening/validation exercises.
- **Expected Behavior:** Use lesson-specific `evaluationCriteria` when defined on `LessonDefinition`, falling back to `SELF_ASSESSMENT_ITEMS`.
- **Regression Risk:** Low | **Estimated Effort:** S

---

### `SIM-001` — 14 of 20 Mastery Scenarios are single-turn (`maxDepth = 1`)
- **Category:** Simulation & Educational Quality | **Severity:** P2 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/content/lessons/module-mastery/scenarios.ts` (`D–H`), `src/content/lessons/module-02-mastery/scenarios.ts` (`2C–2H`, `2J–2L`)
- **Current Behavior:** 5/8 Module 01 and 9/12 Module 02 mastery scenarios end after a single user choice.
- **Expected Behavior:** Integrated mastery scenarios should test 2–4 turns of adaptation (preserving respectful 1-turn exits where appropriate).
- **Regression Risk:** Low | **Estimated Effort:** L

---

### `ARCH-002` — Evaluation logic for `1.3`, `1.6`, `2.4`, `2.5` lives in JSX instead of `src/engine/evaluation.ts`
- **Category:** Architecture | **Severity:** P3 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/components/ModuleExerciseViews.tsx`, `src/components/Module02ExerciseViews.tsx`
- **Recommended Targeted Fix:** Move evaluation helpers into `src/engine/evaluation.ts` and unit test them. | **Effort:** S

### `EVAL-003` — Generic fallback coaching in `conversationalEnrichment.ts` for Module 02 `open-ended` exercises
- **Category:** Evaluation | **Severity:** P3 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/content/lessons/follow-up-questions/conversationalEnrichment.ts:292-357`
- **Recommended Targeted Fix:** Author explicit `opportunities` and `plausibleReply` on `1.2–2.6` open-ended items and relocate `getConversationalCoaching` to `src/engine/`. | **Effort:** M

### `UX-001` — Secondary routes highlight `"Today"` in navigation rail/bar
- **Category:** UX | **Severity:** P3 | **Confidence:** High | **Status:** Confirmed
- **Location:** `src/app/AppShell.tsx:53-58`
- **Recommended Targeted Fix:** Map `/mastery` and `/challenges` and `/reflections` to their parent nav tab or `false`/none instead of `?? '/'`. | **Effort:** XS

### `A11Y-001` — Missing `aria-live="polite"` on dynamic feedback banners
- **Category:** Accessibility | **Severity:** P3 | **Confidence:** Medium | **Status:** Confirmed
- **Location:** `src/components/FeedbackBanner.tsx`
- **Recommended Targeted Fix:** Add `role="status"` / `aria-live="polite"` to `FeedbackBanner` when rendered after submission. | **Effort:** XS
