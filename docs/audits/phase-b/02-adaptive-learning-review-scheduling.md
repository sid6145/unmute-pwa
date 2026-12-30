# UNMUTE — Phase B2: Adaptive Learning, Personalized Recommendations & Review Scheduling

**Date:** 2026-12-29  
**Baseline:** Phase B1 verified  
**Scope:** Deterministic adaptive recommendation engine, review scheduling refinements, practice diversity, minimal `PracticeScreen` integration, research verification, and regression/scalability testing.

---

## 1. Executive Summary
Phase B2 implements a pure, 100% offline, deterministic adaptive learning engine (`src/engine/adaptiveLearning.ts`), refines spaced-repetition handling (`src/engine/reviewSchedule.ts`), and integrates a **Recommended practice** card into `PracticeScreen.tsx` with frozen `?ids=` session queues in `PracticeSessionScreen.tsx`. All 14 Vitest suites (`91` tests), `typecheck`, `lint`, production `vite build` (`219.64 KB` gzip entry JS), and all 8 Playwright E2E flows pass.

---

## 2. Existing Architecture & B1 Compatibility
- Reuses `DEFAULT_CURRICULUM_INDEX` (`12` lessons, `126` exercises), `buildCurriculumProgression`, and B1's `buildSkillPracticeSummaries` without loading full lesson payloads or mastery scenario graphs.
- Preserves `DB_SCHEMA_VERSION = 1`, `selectExercises()`, `recoverMissingReviewStates()`, and all Phase A/B1 routes and tests.

---

## 3. Verified Research Foundation
Documented in [docs/research/adaptive-learning.md](../../research/adaptive-learning.md) with independently verified citations:
- **Cepeda et al. (2006):** Distributed practice across days improves verbal retention (`10.1037/0033-2909.132.3.354`).
- **Roediger & Karpicke (2006):** Active retrieval practice outperforms passive restudy on delayed tests.
- **Pan & Rickard (2018):** Retrieval practice supports transfer across formats and application questions (`10.1037/bul0000151`).

---

## 4–10. Engine, Eligibility, Priority, Diversity & Review Scheduling
Full specification documented in [docs/adaptive-learning-policy.md](../../adaptive-learning-policy.md):
- **Eligibility (`getEligibleExercises`):** Respects `moduleId`/`lessonId` scope, excludes invalid IDs, and keeps brand-new learners in introductory `focusLesson` (`1.1`) while honoring any existing `reviewStates`.
- **7 Priority Categories:** `due-review` → `recurring-difficulty` → `limited-coverage` → `unfamiliar-application` → `recent-learning` → `appropriate-challenge` → `maintenance`.
- **Adaptive Difficulty:** Steps up to `'challenging'` unseen items only when `evidenceStatus === 'consistent-in-practice'` (`>= 3` distinct units, `>= 2` structured checks, `>= 75%`).
- **Diversity & Repetition Prevention:** Penalizes the last 5 distinct practised exercises (`-500` unless due) and applies greedy batch diversity across `skillIds`, `exerciseType`, and `contextTag`.
- **Review Scheduling Refinements:** Handles `assisted: true` (no interval advance), `isCorrect: null` (holds interval), early same-day repeats (no double-advance), conservative self-assessed cap (`<= 7` days), and `getReviewBacklogSummary()`.

---

## 11–13. Historical Compatibility, Profiles & UX Integration
- Historical attempts and `reviewState` records remain 100% compatible.
- `PracticeScreen.tsx` displays **Recommended practice** (top 3 items with reason chips + skill names + explanations) and launches `/practice/session?ids=...` so the active session queue is frozen on start and never shifts mid-session on `useLiveQuery` updates.

---

## 14. Synthetic Learner Simulations
`phaseB2AdaptiveLearning.test.tsx` verifies:
- New learner receives Lesson 1.1 foundational recommendations with zero fabricated weaknesses.
- 4-session sequence (`Session A` recurring difficulty on `cb-01`/`cb-02` → `Session B` recommends `cb-01..03` → `Session C` independent success → `Session D` shifts priority away from `cb-01..03` toward other skills).

---

## 15. Files Created & Modified
- **Created:** `src/engine/adaptiveLearning.ts`, `src/tests/unit/phaseB2AdaptiveLearning.test.tsx`, `docs/research/adaptive-learning.md`, `docs/adaptive-learning-policy.md`, `docs/audits/phase-b/02-adaptive-learning-review-scheduling.md`
- **Modified:** `src/engine/reviewSchedule.ts`, `src/database/repositories/trainingRepo.ts`, `src/features/practice/PracticeScreen.tsx`, `src/features/practice/PracticeSessionScreen.tsx`

---

## 16–19. Automated, Browser, Offline & Performance Results
- `npm run typecheck`: **PASS** (`0` errors)
- `npm run lint`: **PASS** (`0` warnings)
- `npm test`: **PASS** (**14 files, 91 tests passed**, including 4 new tests in `phaseB2AdaptiveLearning.test.tsx`)
- `npm run build`: **PASS** (`717.65 KB` raw / **`219.64 KB` gzip** entry JS; `113` precache entries, `1,963.78 KiB`)
- `npm run test:e2e`: **PASS** (**8/8 Playwright flows**)
- **Browser & Offline (`vite preview`, `390×844`):**
  - New learner: `"Good place to start"`, `"Start recommended practice (5)"` visible.
  - Offline due reviews (`l24-ex-1`, `fup-01`): `"2 due for review"` and `"Ready for review"` chips visible; clicking Start launches `?ids=...` (`1 of 5`) offline with `0` horizontal overflow and `0` console/page errors. Screenshot: `docs/audits/phase-b/evidence/b2-practice-recommended.png`.
- **Scalability Benchmarks (`recommendPractice`):**
  - Current (`76` eligible / `126` total): **7.70 ms**
  - `1,000` eligible synthetic exercises: **2.49 ms**
  - `10,000` eligible synthetic exercises: **25.47 ms**
  - `10,000` historical attempts: **1.19 ms**

---

## 20–23. Preserved Functionality, Limitations & B3/B4 Integration
- All Phase A and B1 functionality preserved.
- Remaining limitation: `assisted` flag is supported by the engine and `recordExerciseAttempt`, while UI hint-tracking props are not yet wired to set `assisted: true`.
- **B3 (Mixed Practice Mode):** Consume `recommendPractice()` without `moduleId`/`lessonId` and route to `/practice/session?ids=...`.
- **B4 (Daily Training Planner):** Combine `getReviewBacklogSummary()` and `recommendPractice()` with `excludeIds` to assemble bounded daily sessions.
