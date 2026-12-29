# 01 — Repository & Current Architecture Audit

## 1. Technology Stack (Verified from `package.json`)
- **UI:** React `18.3.1`, TypeScript `5.7.3` (strict), Material UI `@mui/material` `6.4.0`, `@mui/icons-material` `6.4.0`, Emotion `11.14.0`
- **Routing & State:** `react-router-dom` `6.28.0`, `zustand` `5.0.3` (ephemeral PWA state)
- **Persistence:** `dexie` `4.0.11`, `dexie-react-hooks` `1.1.7` (`unmute-db` IndexedDB)
- **PWA & Fonts:** `vite` `6.0.11`, `vite-plugin-pwa` `0.21.1` (Workbox `generateSW`), `workbox-window` `7.3.0`, `@fontsource/manrope` `5.1.1`, `@fontsource/newsreader` `5.1.1`
- **Testing & Linting:** `vitest` `3.0.4`, `@testing-library/react` `16.2.0`, `fake-indexeddb` `6.0.0`, `@playwright/test` `1.50.0`, `eslint` `9.18.0`

## 2. Current Architecture Diagram

```mermaid
flowchart TD
    Main["src/main.tsx (Bundled Fonts + App)"] --> App["src/app/App.tsx (Theme + SW Register + Router)"]
    App --> Shell["src/app/AppShell.tsx (Nav Rail / BottomNav + TopBar)"]
    App --> PWA["src/app/pwaStore.ts (Zustand)"]
    Shell --> Screens["Feature Screens (Today, Learn, Practice, Mastery, Progress, Challenges, Reflections, Settings)"]
    Screens --> Hook["src/app/useTrainingData.ts (useLiveQuery all Dexie tables)"]
    Screens --> Renderer["src/components/ExerciseRenderer.tsx (17-type dispatcher)"]
    Renderer --> Views1["ModuleExerciseViews.tsx (1.2-1.6)"]
    Renderer --> Views2["Module02ExerciseViews.tsx (2.1-2.6)"]
    Renderer --> Eval["src/engine/evaluation.ts (1.1 only)"]
    Hook --> Registry["src/content/registry.ts (Static import of all 12 lessons + 20 mastery)"]
    Hook --> Engine["src/engine/progression.ts (Hardcoded to Lesson 1.1)"]
    Screens --> Repo["src/database/repositories/trainingRepo.ts"]
    Repo --> DB["src/database/db.ts (Dexie unmute-db)"]
    Repo --> Review["src/engine/reviewSchedule.ts (Bug: exerciseId='' on insert)"]
```

## 3. Key Architectural Findings
1. **Lesson 1.1 Hardcoding (`ARCH-001`):** `useTrainingData.ts` sets `lesson = getDefaultLesson()` (`follow-up-questions`), `moduleInfo = MODULE_01`, and passes only `lesson` to `buildProgressionSummary()`. `TodayScreen`, `ProgressScreen`, `ReflectionsScreen`, `PracticeSessionScreen`, and `SettingsScreen` all read this single-lesson context.
2. **Static All-Content Bundle (`PERF-001`):** `src/content/registry.ts` statically imports all 12 lesson definitions and 20 mastery scenarios into the main entry chunk (`1,003.12 KB` raw, `305.14 KB` gzipped).
3. **Inline Evaluation & Enrichment Coupling (`ARCH-002`):** `ExerciseRenderer.tsx` imports `getConversationalCoaching` from `src/content/lessons/follow-up-questions/conversationalEnrichment.ts`. Objective evaluation for `1.3`, `1.6`, `2.4`, and `2.5` lives inside JSX view components rather than `src/engine/evaluation.ts`.
4. **Broad Reactive Queries (`ARCH-003`):** `useTrainingData()` executes 8 `toArray()` queries on every subscriber screen, which will scale linearly with attempt history.
5. **Runtime AI / External Dependency Check:** **Zero** runtime LLM/AI APIs, **zero** `fetch`/`XMLHttpRequest` calls, **zero** external font CDNs, and **zero** telemetry.
