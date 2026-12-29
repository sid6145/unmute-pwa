# Phase A2.2 — Multi-Module Architecture & Application-Wide Integration Report

**Date:** 2026-12-28  
**Baseline Commit:** `3a98b88`  
**Primary Finding:** **`ARCH-001` — Resolved and verified** (alongside related multi-module items `FUNC-002`, `FUNC-003`, `UX-001`)

---

## 1. Executive Summary
UNMUTE is no longer coupled to Lesson 1.1 (`follow-up-questions`) or `Module 01`. All modules, lessons, exercises, challenges, sources, due reviews, saved items, mistakes, reflections, and mastery scenarios are now discovered dynamically from `src/content/registry.ts` and aggregated in `src/engine/progression.ts` and `src/app/useTrainingData.ts`. A synthetic Module 03 fixture test demonstrates that future modules using existing exercise types require **only content authoring + registry registration** with zero changes to core screens.

---

## 2. Before-and-After Screen Matrix

| Screen / Area | Previous Scope (Phase A1) | New Scope (Phase A2.2) | Verification |
| :--- | :--- | :--- | :--- |
| **Today** | Hardcoded to `getDefaultLesson()` (`1.1`) | Dynamically tracks active/next eligible lesson (`focusLesson`) across all modules, cross-module `dailySpotlight`, and due/mistake/saved chips | **PASS** (Browser + Unit) |
| **Progress** | Showed only Lesson `1.1` card & `dueReviewsCount` | Overall curriculum completion %, per-module & per-lesson breakdowns across all registered modules, cross-module `dueReviewsCount` | **PASS** (Browser + Unit) |
| **Practice** | Labeled `"Module 01"`, `"1.7 Mastery Challenge"`, `"All Module 01"` | Module + Lesson filter chips across all registered modules, dynamic counts, `"Mastery Challenges"` | **PASS** (Browser + E2E) |
| **Practice Session** | Hardcoded `lessonId: lesson.id` on completion; no `moduleId` filter | Supports `moduleId`, `lessonId`, or `'all'`; attributes sessions to actual scope; shows current exercise's module & lesson label | **PASS** (Browser + Unit) |
| **Reflections** | Dropdown & save locked to `1.1` challenges & `lessonId` | Lists all challenges across all modules; saves `matchedChallenge.lessonId`; displays Module + Lesson badges | **PASS** (Unit + E2E) |
| **Source Library** | Rendered only `1.1` sources | Consolidates unique sources across all modules/lessons via `getAllUniqueSources()` with `"Used in: ..."` tags | **PASS** (Browser + Unit) |
| **Due Reviews** | `reviewStateMap` + `dueReviewsCount` in `ProgressScreen` | Application-wide `dueReviewsCount` across all `moduleExercises` in `useTrainingData()` | **PASS** (Unit + Synthetic M03) |
| **Mastery** | Hardcoded `module-02 ? '2.7' : '1.7'` | Generic `getModuleById`, `getMasteryScenariosByModule`, `getMasteryCodeForModule` | **PASS** (Unit + E2E) |

---

## 3. Inventory of Removed vs. Retained References
- **Removed:** `useTrainingData` hardcoding `lesson = getDefaultLesson()` & `moduleInfo = MODULE_01`; `TodayScreen` `1.1`-only `dailySpotlight` & `challengePool`; `ProgressScreen` `1.1`-only card; `PracticeScreen` `"Module 01"` / `"1.7 Mastery Challenge"` labels; `PracticeSessionScreen` `lessonId: lesson.id`; `ReflectionsScreen` `lesson.challenges` lock; `SettingsScreen` `lesson.sources` lock; `MasteryScreen` / `LearnScreen` `'module-02' ? '2.7' : '1.7'` ternaries; `AppShell` `?? '/'` nav highlight fallback.
- **Legitimately Retained:** `getDefaultLesson()` as final empty-curriculum fallback; `ONBOARDING_HOOK_SCENARIO` on `TodayScreen` for brand-new users; `getConversationalCoaching` in `ExerciseRenderer.tsx` (scheduled for `EVAL-003` cleanup in a later polish phase).

---

## 4. Files Modified / Added
- `src/content/registry.ts` — Added `CurriculumData`, `DEFAULT_CURRICULUM`, `getAllModules`, `getModuleById`, `getAllLessons`, `getLessonsByModule`, `getModuleForLesson`, `getAllExercises`, `getExerciseById`, `getExercisesByLesson`, `getExercisesByModule`, `getMasteryScenariosByModule`, `getMasteryCodeForModule`, `getAllUniqueSources`, `validateCurriculum`.
- `src/engine/progression.ts` — Updated `nextActionRoute` to `/learn/${lesson.id}`, added `buildCurriculumProgression` & `selectFocusLesson`.
- `src/app/useTrainingData.ts` — Accepts optional `curriculum`, computes `curriculumProgression`, dynamic `lesson` (`focusLesson`), `moduleInfo`, `allChallenges`, `allUniqueSources`, and `dueReviewsCount`.
- `src/app/AppShell.tsx` — Secondary routes no longer falsely highlight `"Today"`.
- `src/features/today/TodayScreen.tsx` — Multi-module focus card, cross-module `dailySpotlight`, due/mistake/saved chips.
- `src/features/progress/ProgressScreen.tsx` — Overall curriculum progress + dynamic per-module/per-lesson breakdown.
- `src/features/practice/PracticeScreen.tsx` — Module + Lesson filters, dynamic counts, generic Mastery link.
- `src/features/practice/PracticeSessionScreen.tsx` — `moduleId` scope, accurate `session.lessonId` persistence, current exercise module/lesson caption.
- `src/features/reflections/ReflectionsScreen.tsx` — All-module challenge selector, accurate `lessonId` save, module/lesson badges.
- `src/features/settings/SettingsScreen.tsx` — Consolidated all-module Source Library & module/lesson footer counts.
- `src/features/mastery/MasteryScreen.tsx` & `src/features/learn/LearnScreen.tsx` — Generic module lookup & `getMasteryCodeForModule`.
- `src/features/challenges/ChallengesScreen.tsx` — Updated subtitle to `"across all modules"`.
- `src/tests/unit/phaseA22MultiModule.test.tsx` — New multi-module & synthetic Module 03 extensibility test suite.

---

## 5. Verification Results
- `npm run typecheck`: **PASS** (`0` errors)
- `npm run lint`: **PASS** (`0` errors, `0` warnings)
- `npm test`: **PASS** (`8` files, **54 tests passed**, including Phase A2.1 + Phase A2.2 suites)
- `npm run build`: **PASS** (`1,012.77 KB` raw / `307.84 KB` gzipped entry JS; `83` precache entries, `1,787.82 KiB`) — *PERF-001 lazy-loading remains deferred to Phase A2.4 as planned.*
- `npm run test:e2e`: **PASS** (`8/8` Playwright Chromium specs)
- **Offline & Responsive Browser Matrix (`360×800`, `390×844`, `430×932`, `768×1024`, `1440×900` against `vite preview`):**
  - `0` console/page errors, `0` horizontal overflow across all 5 viewports
  - Completing Module 02 (`2.3`) updates Today to `Module 02 · 2.3`
  - Cross-module saved exercises (`1.1` + `2.4`) load offline at `/practice/session?filter=saved&reps=2`
  - `Progress` & `Settings` Source Library render both modules offline
  - Evidence screenshots saved in `docs/audits/phase-a2/evidence/`

---

## 6. How to Add a Future Module (e.g., Module 03)
1. Author lesson folders under `src/content/lessons/<lesson-id>/lesson.ts` with `moduleId: 'module-03'`.
2. Author mastery scenarios with `moduleId: 'module-03'`.
3. Add `MODULE_03` to `MODULES`, its lessons to `LESSONS`, and its mastery scenarios to `MASTERY_SCENARIOS` in `src/content/registry.ts`.
4. Run `npm test` (`validateCurriculum` automatically verifies all IDs, ownership, and thresholds). Core screens discover Module 03 automatically with **zero** UI edits.
