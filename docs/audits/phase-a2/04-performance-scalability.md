# Phase A2.4 — Performance Optimization, Offline Content Loading, and Scalability Report

## 1. Executive Summary

- **`PERF-001` Final Status:** **Resolved and verified**

Phase A2.4 decoupled lightweight curriculum metadata from full educational payloads, introduced lesson-level and mastery-module lazy loading, added route-level code splitting for secondary screens, removed redundant root Dexie subscriptions, and optimized startup review-state recovery—while preserving 100% offline PWA precaching, zero runtime AI dependencies, and all Phase A2.1/A2.2/A2.3 functionality.

**Key Measured Outcomes:**
- **Initial JS entry (`dist/assets/index-*.js`):** Reduced from **993.74 KB raw (301.67 KB gzip)** to **668.48 KB raw (210.26 KB gzip)** — a **-32.7% raw / -30.3% gzip** reduction, comfortably under the `< 300 KB` gzipped engineering budget.
- **Warm / Offline FCP:** Reduced from **204 ms / 224 ms** to **196 ms / 196 ms**; Cold FCP improved from **272 ms** to **204 ms** (`-25.0%`).
- **Offline Precaching:** Workbox `generateSW` precaches all **113 assets (1,868.59 KiB)** including all 12 lazy lesson chunks, 2 mastery scenario chunks, and 8 lazy route chunks.

---

## 2. Confirmed PERF-001 Root Cause

1. `src/content/registry.ts` statically imported all 12 lesson modules (`~256 KB` raw JS) and both mastery scenario packs (`MODULE_01_MASTERY_SCENARIOS`, `MODULE_02_MASTERY_SCENARIOS`) into the main entry bundle.
2. `src/app/App.tsx` statically imported all 9 route screens (including `SettingsScreen`, `PracticeSessionScreen`, `ExerciseRenderer`, `ModuleExerciseViews`, `Module02ExerciseViews`, and `MasteryScreen`) and called `useTrainingData()` at the root solely for `preferences`.

---

## 3. Current Baseline Measurements (Pre-A2.4)

Measured on Linux x86_64, Google Chrome (headless via Playwright), `vite preview`, viewport `390×844`, median of 3 runs:
- **Build:** `index-*.js` = `993.74 KB` raw (`301.67 KB` gzip), `2` JS files (`999.36 KB` total raw), CSS `38.76 KB`, Fonts `742.37 KB`, SW `6,807 B`.
- **Cold startup:** Wall `832 ms`, FCP `272 ms`, `140` DOM nodes, `10.23 MB` JS heap.
- **Warm startup:** Wall `739 ms`, FCP `204 ms`, `140` DOM nodes, `9.32 MB` JS heap.
- **Offline startup:** Wall `768 ms`, FCP `224 ms`, `140` DOM nodes, `9.32 MB` JS heap.
- **Lesson opening (`/learn/reading-between-lines`):** `286 ms`.
- **Practice initialization:** `187 ms`.

---

## 4. Initial Production Bundle Analysis

After Phase A2.4 optimization:
- **Initial entry chunk:** `index-DRJ6jvP4.js` — **668.48 KB raw / 210.26 KB gzip** (MUI, React, React Router, Dexie, `TodayScreen`, `curriculumIndex.ts`).
- **Lazy route chunks:** `LearnScreen` (`15.46 KB`), `PracticeScreen` (`7.67 KB`), `PracticeSessionScreen` (`59.17 KB`, containing `ExerciseRenderer` + view modules), `MasteryScreen` (`8.59 KB`), `SettingsScreen` (`22.09 KB`), `ProgressScreen` (`7.28 KB`), `ReflectionsScreen` (`6.98 KB`), `ChallengesScreen` (`3.02 KB`).
- **Lazy content chunks:** 12 `lesson-*.js` chunks (`9.46 KB`–`82.19 KB` raw) + 2 `scenarios-*.js` chunks (`12.98 KB` and `25.61 KB` raw).
- **Total JS:** `32` files, `1,075.41 KB` raw (`351.22 KB` gzip).

---

## 5. Before-and-After Architecture Diagrams

```mermaid
flowchart LR
  subgraph Before ["Before (Monolithic Entry)"]
    AppB["App.tsx (all 9 routes eager)"] --> HookB["useTrainingData()"]
    HookB --> RegB["registry.ts (all 12 lessons + 2 mastery packs eager)"]
  end

  subgraph After ["After (Metadata + Lazy Chunks)"]
    AppA["App.tsx (Today eager, 8 routes React.lazy)"] --> PrefQ["db.preferences.get('default')"]
    AppA --> HookA["useTrainingData()"]
    HookA --> Idx["curriculumIndex.ts (69.1 KB raw / 17.9 KB gzip metadata)"]
    Learn["LearnScreen / PracticeSessionScreen / MasteryScreen"] --> Loader["contentLoader.ts (in-flight dedupe + cache)"]
    Loader --> Chunks["12 lesson-*.js + 2 scenarios-*.js (precached by Workbox SW)"]
  end
```

---

## 6. Metadata Separation Strategy

- Defined `ExerciseIndexEntry`, `LessonMetadata`, `MasteryScenarioMetadata`, and `CurriculumIndexData` in `src/types/content.ts`.
- Created `scripts/generate-curriculum-index.mjs` to deterministically derive `src/content/curriculumIndex.ts` (`69.1 KB` JSON / `17.9 KB` gzip) from canonical `src/content/registry.ts` (single source of truth; no manual duplicate registry).
- Added a structural synchronization test in `src/tests/unit/phaseA24PerformanceScalability.test.tsx` verifying `CURRICULUM_INDEX` matches `DEFAULT_CURRICULUM` 100% and contains zero `stages`, `workedExamples`, `counterexamples`, or `nodes`.

---

## 7. Content-Loading Implementation

- Created `src/content/contentLoader.ts` with:
  - `loadLesson(lessonId)` — dynamic `import()` per lesson with in-flight promise deduplication and in-memory cache.
  - `loadExercisesByIds(exerciseIds)` — resolves owning `lessonId`s from `curriculumIndex.ts` and loads only the required lesson chunks in parallel.
  - `loadMasteryScenariosByModule(moduleId)` — dynamic `import()` per module mastery pack.
- Updated `LearnScreen.tsx`, `PracticeSessionScreen.tsx`, and `MasteryScreen.tsx` to load payloads asynchronously.

---

## 8. Application-Wide Selector Compatibility

- Updated `src/engine/progression.ts` (`ProgressionLessonInput = LessonDefinition | LessonMetadata`) and `src/engine/exerciseSelection.ts` (`Array<Pick<Exercise, 'id' | 'type'>>`) so `TodayScreen`, `ProgressScreen`, `PracticeScreen`, `ChallengesScreen`, `ReflectionsScreen`, and `SettingsScreen` operate purely on lightweight `CURRICULUM_INDEX` metadata without importing any full lesson payloads.

---

## 9. Asynchronous Loading and Error Handling

- `LearnScreen.tsx`, `PracticeSessionScreen.tsx`, and `MasteryScreen.tsx` use monotonic request-ID refs (`loadReqRef`, `contentReqRef`) to ignore stale resolutions during rapid navigation.
- Distinct UI states exist for loading (`CircularProgress` / `"Loading exercises…"`), explicit unknown `lessonId` (`"Lesson not found"` instead of silently falling back to Lesson 1.1), and load errors with a `Retry` button.

---

## 10. Service Worker and Offline Caching Implementation

- `vite.config.ts` uses `vite-plugin-pwa` (`generateSW`) with `globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,webmanifest,json}']`, `cleanupOutdatedCaches: true`, and `clientsClaim: true`.
- Every generated route chunk and lazy lesson/mastery chunk is automatically included in the Workbox precache manifest (`113` entries, `1,868.59 KiB`).

---

## 11. Offline Installation and Update Verification

- Verified in Playwright (`flows.spec.ts` Flow 5 + Phase A2.4 offline browser script): after SW installation, disabling network connectivity (`context.setOffline(true)`) allows unvisited Module 02 lessons (`/learn/reading-between-lines`), unvisited Mastery scenarios (`/mastery?module=module-02`), and Practice sessions to load and persist with `0` network/console errors.
- Sequential multi-build SW update simulation in an isolated server was not separately scripted beyond `cleanupOutdatedCaches: true` + `registerType: 'prompt'` inspection; documented as a verification limitation.

---

## 12. Database Performance Findings

- Removed the root `useTrainingData()` call from `src/app/App.tsx`, replacing it with `useLiveQuery(() => db.preferences.get('default'), [])`, eliminating 9 redundant root Dexie table subscriptions on startup.
- Kept Dexie schema at version 1 (`exerciseId` index on `exerciseAttempts` and primary key on `reviewState`).

---

## 13. Review-State Recovery Findings

- Optimized `recoverMissingReviewStates()` in `src/database/repositories/trainingRepo.ts` with a fast read-only (`'r'`) index-key pre-check (`db.exerciseAttempts.orderBy('exerciseId').uniqueKeys()`, `db.reviewState.toCollection().primaryKeys()`, `db.reviewState.get('')`).
- On normal startup when no states are missing and no `''` corrupt row exists, recovery returns `{ repairedCount: 0, removedCorruptEmptyKey: false }` without deserializing `exerciseAttempts` or opening a `'rw'` transaction.

---

## 14. Rendering Performance Findings

- Route-splitting moved `PracticeSessionScreen`, `ExerciseRenderer`, `ModuleExerciseViews`, and `Module02ExerciseViews` (`59.17 KB` raw) out of the initial `/` bundle.
- `TodayScreen` remains eager for immediate `/` FCP (`204 ms` cold, `196 ms` warm/offline).

---

## 15. Memory Testing Results

30-cycle navigation test across `/`, `/learn/follow-up-questions`, `/practice`, `/progress`, `/settings`, and `/learn/validation-without-agreement` (offline):
- Cycle 1: `145` DOM nodes, `20.56 MB` JS heap
- Cycle 15: `242` DOM nodes, `50.79 MB` JS heap
- Cycle 30: `206` DOM nodes, `34.53 MB` JS heap (reclaimed after GC; no unbounded DOM or listener leak).

---

## 16. Storage Usage Results

- Workbox precache: `113` entries, `1,868.59 KiB` total (including `742.37 KB` local `@fontsource` fonts, `38.76 KB` CSS, `1,075.41 KB` total JS raw).
- Zero redundant static curriculum copies in IndexedDB/Dexie (Dexie stores user progress, attempts, review states, sessions, reflections, and preferences only).

---

## 17. Scalability Benchmark Methodology

- Executed isolated Node benchmarks using bundled `curriculumIndex.ts`, `exerciseSelection.ts`, and `progression.ts` across Datasets A–F (synthetic fixtures matching production `LessonMetadata` and `ExerciseIndexEntry` shapes, plus 10,000 synthetic `ExerciseAttemptRecord` items).

---

## 18. Scalability Benchmark Results

| Dataset | Initial Bundle (entry) | Metadata Size (raw / gzip) | `JSON.parse` | `selectExercises` | `buildCurriculumProgression` |
| --- | --- | --- | ---: | ---: | ---: |
| A: Current (126 ex, 12 lessons) | 668.5 KB / 210.3 KB | 69.1 KB / 17.9 KB | 0.48 ms | 8.39 ms | 0.79 ms |
| B: 8 modules / 48 lessons (624 ex) | ~668.5 KB (decoupled) | 105.4 KB / 4.9 KB | 0.41 ms | 0.65 ms | 2.00 ms |
| C: 1,000 exercises (48 lessons) | ~668.5 KB (decoupled) | 156.1 KB / 6.5 KB | 0.41 ms | 1.22 ms | 0.36 ms |
| D: 5,000 exercises (48 lessons) | ~668.5 KB (decoupled) | 689.9 KB / 21.8 KB | 1.99 ms | 4.03 ms | 1.48 ms |
| E: 10,000 exercises (48 lessons) | ~668.5 KB (decoupled) | 1,355.6 KB / 40.9 KB | 3.50 ms | 5.20 ms | 1.99 ms |
| F: 10,000 historical attempts | — | — | — | — | 7.56 ms |

---

## 19. Before-and-After Performance Comparison

| Metric | Original A1 | A2.4 Baseline | After Optimization |
| --- | --- | --- | --- |
| Initial raw JS | 1,003.12 KB | 993.74 KB | **668.48 KB** (-32.7%) |
| Initial gzipped JS | 305.14 KB | 301.67 KB | **210.26 KB** (-30.3%) |
| Total JS (all chunks) | 1,008.7 KB | 999.36 KB (2 files) | 1,075.41 KB (32 files) |
| Initial curriculum metadata | Bundled (255.8 KB) | Bundled | **69.1 KB raw (17.9 KB gzip)** |
| Cold FCP | 204 ms | 272 ms | **204 ms** |
| Warm FCP | 124 ms | 204 ms | **196 ms** |
| Offline FCP | — | 224 ms | **196 ms** |
| Lesson opening | — | 286 ms | **243 ms** |
| Practice initialization | — | 187 ms | **144 ms** |
| Total precache | 1,778.40 KiB (83) | 1,792.53 KiB (83) | 1,868.59 KiB (113) |
| 30-cycle memory behavior | Stable (56.08 MB @30) | Stable | **Stable (34.53 MB @30)** |

---

## 20. Files Modified (Phase A2.4)

- `scripts/generate-curriculum-index.mjs` (new)
- `src/content/curriculumIndex.ts` (new, generated)
- `src/content/contentLoader.ts` (new)
- `src/types/content.ts`
- `src/engine/progression.ts`
- `src/engine/exerciseSelection.ts`
- `src/app/useTrainingData.ts`
- `src/app/App.tsx`
- `src/features/learn/LearnScreen.tsx`
- `src/features/practice/PracticeSessionScreen.tsx`
- `src/features/mastery/MasteryScreen.tsx`
- `src/database/repositories/trainingRepo.ts`
- `src/tests/unit/phaseA24PerformanceScalability.test.tsx` (new)
- `docs/audits/phase-a2/04-performance-scalability.md` (new)

---

## 21. Automated Tests Added

- `src/tests/unit/phaseA24PerformanceScalability.test.tsx` (3 tests):
  - Verifies `curriculumIndex` matches canonical `registry.ts` 100% with zero heavy payload fields (`stages`, `workedExamples`, `counterexamples`, `nodes`).
  - Verifies `loadLesson`, `loadExercisesByIds` (cross-module), `loadMasteryScenariosByModule`, concurrent load deduplication, and unknown-ID error rejection.
  - Verifies `recoverMissingReviewStates()` fast-path (`repairedCount: 0` when synced) and accurate repair when a review record is deleted.

---

## 22. Existing Automated Test Results

- `npm run typecheck`: passed (`0` errors)
- `npm run lint` (`eslint src --max-warnings=0`): passed (`0` warnings)
- `npm test` (`vitest run`): **10 test files, 64 tests passed**
- `npm run build`: passed (`113` precache entries)
- `npm run test:e2e`: passed (**8/8 Playwright flows**)

---

## 23. Browser Testing Results

- Verified against production `vite preview` across `360×800`, `390×844`, `430×932`, `768×1024`, and `1440×900` viewports with `0` console/page errors and `0` horizontal overflow.

---

## 24. Offline Testing Results

- Verified offline startup (`735 ms` wall, `196 ms` FCP), unvisited Module 02 lesson opening (`/learn/reading-between-lines`), Practice session initialization, unvisited Mastery Module 02 (`/mastery?module=module-02`), and 30-cycle navigation under `context.setOffline(true)`.

---

## 25. Data Compatibility Assessment

- Dexie schema remains version 1; all existing IDs, `exerciseAttempts`, `reviewState`, `savedExercises`, `reflections`, `lessonProgress`, and backup export/import remain 100% compatible.

---

## 26. Instructions for Registering Future Content

1. Author the new lesson or module files and register them in `src/content/registry.ts` (for build-time validation) and `src/content/contentLoader.ts` (`LESSON_LOADERS` / `MASTERY_LOADERS`).
2. Run `node scripts/generate-curriculum-index.mjs` to update `src/content/curriculumIndex.ts`.
3. Run `npm run typecheck && npm test && npm run build`.

---

## 27. Remaining Performance Limitations

- `index-*.js` is `668.48 KB` raw (`210.26 KB` gzip), primarily due to `@mui/material` + React + Dexie shared runtime dependencies; it triggers Vite's default `500 kB` raw chunk advisory while remaining well below the `300 KB` gzipped target.
- Sequential two-build live SW update simulation was not separately executed in Playwright.

---

## 28. Deferred Phase A2.5 Work

- Mastery scenario branch expansion (`SIM-001`) and targeted UX refinements.
