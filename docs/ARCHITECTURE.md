# UNMUTE — Architecture & Implementation Overview

## 1. Architectural Goals

UNMUTE is engineered as a **static, local-first, 100% offline Progressive Web Application (PWA)** with zero runtime network dependencies:

- No backend server, authentication, or cloud database.
- No runtime LLM/AI calls—all feedback, conversational branching, and **The Hidden Perspective** debriefs are deterministically authored and evaluated locally.
- Full offline functionality in airplane mode after initial Service Worker precaching (`vite-plugin-pwa` + Workbox).
- Local data ownership via IndexedDB (`Dexie.js`), with JSON backup export and validated restore.

---

## 2. High-Level Directory Structure

```text
src/
├── app/                   # App shell, routing, PWA lifecycle, and useTrainingData hook
├── components/            # Reusable UI, exercise renderers, and HiddenPerspectivePanel
│   ├── ExerciseRenderer.tsx
│   ├── ModuleExerciseViews.tsx      # Module 01 mechanics (1.2–1.6)
│   ├── Module02ExerciseViews.tsx    # Module 02 mechanics (2.1–2.6)
│   ├── HiddenPerspectivePanel.tsx   # Post-interaction perspective reveal
│   └── LayeredCoachingFeedback.tsx  # Deterministic multi-layer coaching & retry
├── content/
│   ├── registry.ts        # Module, lesson, and mastery scenario registry + content validator
│   └── lessons/           # Self-contained TypeScript lesson & scenario definitions
│       ├── follow-up-questions/         (1.1)
│       ├── power-of-curiosity/          (1.2)
│       ├── interview-trap/              (1.3)
│       ├── going-deeper/                (1.4)
│       ├── connecting-the-dots/         (1.5)
│       ├── saving-dying-conversation/   (1.6)
│       ├── module-mastery/              (1.7: 8 scenarios)
│       ├── reading-between-lines/       (2.1)
│       ├── making-people-feel-heard/    (2.2)
│       ├── naming-the-feeling/          (2.3)
│       ├── validation-without-agreement/(2.4)
│       ├── stop-trying-to-fix/          (2.5)
│       ├── reading-the-room/            (2.6)
│       └── module-02-mastery/           (2.7: 12 scenarios)
├── database/              # Dexie.js schema (unmute-db) & trainingRepo persistence helpers
├── engine/                # Deterministic evaluation, progression, spaced review, & session selection
├── features/              # Route-level screens (Today, Learn, Practice, Progress, Mastery, Settings, etc.)
├── theme/                 # Custom MUI v6 light/dark theme tokens & typography
├── types/                 # Strict TypeScript interfaces for content & persistence
└── tests/                 # Vitest unit/component tests & Playwright E2E specs
```

---

## 3. Data & State Architecture

### Persistence (`src/database/`)
All durable user data is stored locally in IndexedDB (`unmute-db` via Dexie.js):
- `preferences`: Preferred name, theme mode (`light` / `dark` / `system`), reduced motion, low-energy mode, default repetitions, and timer settings.
- `lessonProgress`: Completed theory stage IDs, current stage index, and lesson state (`not_started` → `learning` → `guided_practice` → `completed`).
- `exerciseAttempts`: Recorded objective and open-ended attempts, difficulty flags, and timestamps.
- `reviewState`: Spaced-repetition scheduling per exercise.
- `savedExercises`, `challengeProgress`, `reflections`, `practiceSessions`, `activeSession`, and `dailyActivity`: Real-world challenge tracking, private reflections, resumable mid-session state, and genuine activity streaks/counts.

### Ephemeral UI State
- Zustand is used for lightweight, non-persisted UI state (e.g., offline readiness banner state and transient session UI), keeping durable state cleanly separated in Dexie.js and reactive via `useLiveQuery` in `useTrainingData`.

---

## 4. Learning Engine & Exercise Architecture

Every lesson follows a structured loop (`Experience → Discover → Understand → Compare → Practise → Simulate → Reflect`) and is rendered through a single unified pipeline:

1. **Content Registry (`src/content/registry.ts`):**
   Exports `MODULES` (`MODULE_01`, `MODULE_02`), `LESSONS` (12 lessons total), `MASTERY_SCENARIOS` (20 scenarios total), and `validateLessonContent` / `validateMasteryScenarios` to verify source references, branching graph integrity, and exercise completeness at test time.
2. **Unified `ExerciseRenderer` (`src/components/ExerciseRenderer.tsx`):**
   Dispatches all 17 exercise types across Module 01 and Module 02 without duplicating session, bookmarking, difficulty-flagging, or persistence logic.
3. **Mastery & The Hidden Perspective (`src/features/mastery/MasteryScreen.tsx`):**
   Unguided multi-turn branching simulations (`1.7` and `2.7`) with end-of-conversation debriefs. Module 02 scenarios include [`HiddenPerspectivePanel`](file:///home/antigravity/src/components/HiddenPerspectivePanel.tsx) to separate explicitly communicated facts, one fictional internal experience, what remained uncertain, and alternative plausible interpretations.

---

## 5. Offline PWA Strategy

- Configured via `vite-plugin-pwa` (`generateSW`) in `vite.config.ts`.
- Precaches the entire application shell, locally bundled `@fontsource` fonts, SVG icons, and all TypeScript-bundled lesson/scenario modules (~83 precache entries in `dist/sw.js`).
- Navigation fallback serves `index.html` offline across all React Router routes.
- Offline readiness indicator in the top bar reflects actual `workbox-window` service worker installation/activation status.

---

## 6. Implemented Scope Summary

| Area | Status | Details |
| --- | --- | --- |
| **Module 01: Conversational Flow** | Complete | Lessons `1.1`–`1.6` + `1.7` Mastery (8 scenarios) |
| **Module 02: Emotional Intelligence & Listening** | Complete | Lessons `2.1`–`2.6` + `2.7` Mastery (12 scenarios + Hidden Perspective) |
| **Offline PWA & Local Backup** | Complete | Workbox precaching, offline route fallback, JSON export/import |
| **Automated Verification** | Passing | `tsc --noEmit`, `eslint --max-warnings=0`, 6 Vitest suites, 8 Playwright E2E specs |
