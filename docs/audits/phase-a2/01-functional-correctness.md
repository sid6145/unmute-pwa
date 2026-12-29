# Phase A2.1 — Functional Correctness & Data Integrity Implementation Report

**Date:** 2026-12-28  
**Baseline Commit:** `3a98b88`  
**Scope:** Strictly `DATA-001`, `CONTENT-001`, `DATA-002`, and `FUNC-001` (plus regression tests and validator hardening)

---

## 1. Executive Summary
All four Phase A2.1 findings (`DATA-001`, `CONTENT-001`, `DATA-002`, `FUNC-001`) are **Resolved and verified** with zero regressions across `typecheck`, `lint`, `48` Vitest tests (`9` new), production `vite build`, `8` Playwright E2E specs, and offline Chromium verification across `360×800`, `390×844`, and `1440×900`.

---

## 2. Finding-by-Finding Results

| Finding | Final Status | Confirmed Root Cause | Fix Summary |
| :--- | :--- | :--- | :--- |
| **`DATA-001`** | **Resolved and verified** | `computeNextReviewState` defaulted `exerciseId` to `existing?.exerciseId ?? ''`, overwriting primary key `""` on every first attempt. | Required non-empty `exerciseId` in `computeNextReviewState` & `recordExerciseAttempt`; added idempotent `recoverMissingReviewStates()` on startup & backup import. |
| **`CONTENT-001`** | **Resolved and verified** | Lessons `1.3`/`1.4` required 3 stages with only 2 present; `1.2`/`1.5`/`2.1–2.6` required unreachable unique objective/open attempts; `progression.ts` ignored `selfAssessed` types and counted duplicate replays. | Aligned `thresholds` on 10 lessons; updated `progression.ts` to count unique lesson-scoped objective & interactive/self-assessed exercises; hardened `validateLessonContent` & `validateAllLessonContent`. |
| **`DATA-002`** | **Resolved and verified** | `MasteryScreen` held `completedIds` in ephemeral `useState` instead of reading durable `db.exerciseAttempts`. | Derived `completedIds` via `useMemo` from `useTrainingData().exerciseAttempts` scoped to `filteredScenarios` and gated badge display on `isLoaded`. |
| **`FUNC-001`** | **Resolved and verified** | `PracticeSessionScreen` initialized on mount before `useTrainingData` `useLiveQuery` queries hydrated, causing cold `?filter=saved`/`mistakes` loads to see empty sets. | Exposed `isLoaded` from `useTrainingData()` (via `toArray()` queries) and gated `PracticeSessionScreen` initialization on `isLoaded` + `requestKey`. |

---

## 3. Files Modified
- **Core Logic & Persistence:**
  - `src/engine/reviewSchedule.ts` (`computeNextReviewState`)
  - `src/database/repositories/trainingRepo.ts` (`recordExerciseAttempt`, `recoverMissingReviewStates`)
  - `src/database/backup.ts` (`importBackupPayload` calls `recoverMissingReviewStates`)
  - `src/app/App.tsx` (startup calls `recoverMissingReviewStates`)
  - `src/engine/progression.ts` (`computeLessonState`, `buildProgressionSummary`)
  - `src/content/registry.ts` (`isObjectiveExerciseType`, `validateLessonContent`, `validateAllLessonContent`)
- **UI & Hydration:**
  - `src/app/useTrainingData.ts` (`isLoaded`, `activeSessionRows`)
  - `src/features/practice/PracticeSessionScreen.tsx` (`isLoaded` gate, `initializedKeyRef`)
  - `src/features/mastery/MasteryScreen.tsx` (Dexie-derived `completedIds`)
- **Lesson Thresholds (`CONTENT-001`):**
  - `src/content/lessons/power-of-curiosity/lesson.ts` (`3/4/3` → `3/2/3`)
  - `src/content/lessons/interview-trap/lesson.ts` (`3/4/2` → `2/3/2`)
  - `src/content/lessons/going-deeper/lesson.ts` (`3/3/2` → `2/1/2`)
  - `src/content/lessons/connecting-the-dots/lesson.ts` (`2/2/3` → `2/1/3`)
  - `src/content/lessons/reading-between-lines/lesson.ts` (`3/3/2` → `3/0/3`)
  - `src/content/lessons/making-people-feel-heard/lesson.ts` (`3/3/2` → `3/0/3`)
  - `src/content/lessons/naming-the-feeling/lesson.ts` (`3/3/2` → `3/0/3`)
  - `src/content/lessons/validation-without-agreement/lesson.ts` (`3/3/2` → `3/2/1`)
  - `src/content/lessons/stop-trying-to-fix/lesson.ts` (`3/3/2` → `3/1/2`)
  - `src/content/lessons/reading-the-room/lesson.ts` (`3/3/2` → `3/0/2`)
- **Regression Tests:**
  - `src/tests/unit/phaseA21Regressions.test.tsx` (9 new unit/integration tests)

---

## 4. Complete Lesson Reachability Matrix (After Fix)

| Lesson | Stages (`Req / Avail`) | Objective (`Req / Avail`) | Interactive/Self (`Req / Avail`) | Reachable? |
| :--- | :---: | :---: | :---: | :---: |
| `1.1 follow-up-questions` | `5 / 5` | `10 / 31` | `5 / 45` | **Yes** |
| `1.2 power-of-curiosity` | `3 / 3` | `2 / 2` | `3 / 7` | **Yes** |
| `1.3 interview-trap` | `2 / 2` | `3 / 3` | `2 / 2` | **Yes** |
| `1.4 going-deeper` | `2 / 2` | `1 / 1` | `2 / 4` | **Yes** |
| `1.5 connecting-the-dots` | `2 / 2` | `1 / 1` | `3 / 4` | **Yes** |
| `1.6 saving-dying-conversation` | `2 / 2` | `3 / 3` | `1 / 1` | **Yes** |
| `2.1 reading-between-lines` | `3 / 3` | `0 / 0` | `3 / 5` | **Yes** |
| `2.2 making-people-feel-heard` | `3 / 3` | `0 / 0` | `3 / 4` | **Yes** |
| `2.3 naming-the-feeling` | `3 / 3` | `0 / 0` | `3 / 4` | **Yes** |
| `2.4 validation-without-agreement` | `3 / 3` | `2 / 2` | `1 / 1` | **Yes** |
| `2.5 stop-trying-to-fix` | `3 / 3` | `1 / 1` | `2 / 2` | **Yes** |
| `2.6 reading-the-room` | `3 / 3` | `0 / 0` | `2 / 3` | **Yes** |

---

## 5. Historical Data Recovery & Database Compatibility
- **Schema Version:** Remains `DB_SCHEMA_VERSION = 1` (100% backward compatible, zero destructive migrations).
- **Recovery (`recoverMissingReviewStates`):** Runs inside an atomic Dexie `'rw'` transaction on `[exerciseAttempts, reviewState]` at startup and after backup import. It preserves all valid existing `reviewState` rows, replays missing `exerciseId`s chronologically using historical `createdAt` timestamps, and deletes any legacy `''` empty-key row. Second and subsequent runs perform zero writes (idempotent).

---

## 6. Verification Results
- `npm run typecheck`: **PASS** (0 errors)
- `npm run lint`: **PASS** (0 errors, 0 warnings)
- `npm test`: **PASS** (7 files, **48 tests passed**, including 9 new Phase A2.1 regression tests)
- `npm run build`: **PASS** (83 precache entries, `1,780.25 KiB`)
- `npm run test:e2e`: **PASS** (8/8 Playwright Chromium specs)
- **Offline Browser Matrix (`360×800`, `390×844`, `1440×900` against `vite preview`):**
  - `db.reviewState` stores valid non-empty `exerciseId` (`["con-fup-01"]`)
  - Cold-open `/practice/session?filter=saved&reps=1` offline loads `1 of 1` without false empty state
  - Mastery completion persists across offline reload and isolates Module 01 (`1`) from Module 02 (`0`)

---

## 7. Remaining Known Limitations & Deferred Work
- `ARCH-001` (multi-module `TodayScreen`/`ProgressScreen`/`useTrainingData` generalization), `EDU-001` (MCQ bias), `PERF-001` (lazy lesson chunks), and `FUNC-002`/`FUNC-003` remain intentionally deferred to Phases A2.2–A2.4.
