# UNMUTE

**Train the way you connect.**

UNMUTE is a mobile-first, **100% offline Progressive Web Application (PWA)** for developing real-world communication, conversational flow, and emotional listening skills through deliberate practice, interactive simulations, and real-world challenges.

---

## Core Principles

- **100% Offline & Private by Design:** No backend, no accounts, no cloud database, no runtime LLM/AI APIs, no external fonts or CDN requests, and no analytics or telemetry. All lesson content, evaluations, fonts (`@fontsource/manrope`, `@fontsource/newsreader`), icons, and user progress live locally in the browser via IndexedDB (Dexie.js) and Workbox precaching.
- **Active Practice First:** Designed around `LEARN → OBSERVE → PRACTISE → APPLY → REFLECT → REPEAT`, with low-energy mode support for days when social energy is low.
- **Evidence-Informed Curriculum:** Every factual communication claim is tracked and verified in [CONTENT_SOURCES.md](./CONTENT_SOURCES.md), [docs/research/module-01-conversational-flow.md](./docs/research/module-01-conversational-flow.md), and [docs/research/module-02-emotional-intelligence.md](./docs/research/module-02-emotional-intelligence.md).

---

## What Is Implemented

### Module 01 — Conversational Flow
- **1.1 The Art of Follow-Up Questions:** `Notice → Choose → Explore` (`classification`, `follow-up-choice`, `detail-identification`, `open-ended`, `rapid-fire`, `branching-conversation`)
- **1.2 The Power of Curiosity:** `question-transform`
- **1.3 The Interview Trap:** `conversation-balance` (`Acknowledge → Share → Ask`)
- **1.4 Going Deeper:** `depth-explorer` (6-level depth ladder & boundary respect)
- **1.5 Connecting the Dots:** `topic-bridge`
- **1.6 Saving a Dying Conversation:** `conversation-rescue`
- **1.7 Module 01 Mastery Challenge:** 8 unguided branching scenarios with post-conversation debriefs

### Module 02 — Emotional Intelligence & Listening
- **2.1 Reading Between the Lines:** `message-explorer` (`Observe → Interpret → Check`)
- **2.2 Making People Feel Heard:** `reflection-rewrite` (including active-constructive listening)
- **2.3 Naming the Feeling:** `emotion-explorer` (tentative emotion labeling & accepting corrections)
- **2.4 Validation Without Agreement:** `perspective-switch` (event/feeling/conclusion separation & boundaries)
- **2.5 Stop Trying to Fix Everything:** `support-simulator` (matching venting vs. practical help)
- **2.6 Reading the Room:** `social-context` (calibrating to privacy, clock, and energy)
- **2.7 Module 02 Mastery Challenge:** 12 branching scenarios paired with **The Hidden Perspective** post-conversation reveal

---

## Tech Stack

- **UI & Routing:** React 18, TypeScript (strict mode), Material UI v6, React Router v6
- **Build & Offline PWA:** Vite 6, `vite-plugin-pwa` (Workbox `generateSW`), locally bundled `@fontsource/manrope` and `@fontsource/newsreader`
- **State & Persistence:** Zustand (ephemeral UI state) + IndexedDB via Dexie.js (`unmute-db`)
- **Testing:** Vitest + React Testing Library + `fake-indexeddb`, Playwright (Chromium E2E + offline verification)

---

## Architecture & Quality Highlights

- **Multi-Module Curriculum Engine:** Generic module/lesson discovery, cross-module practice, spaced repetition (`db.reviewState`), durable mastery completion, and JSON backup/restore.
- **Lazy Offline Content Loading:** Lightweight metadata (`src/content/curriculumIndex.ts`, `17.9 KB` gzip) is separated from full lesson and mastery scenario chunks (`src/content/contentLoader.ts`), with route-level code splitting for secondary screens (`210.26 KB` gzipped initial entry JS; `113` assets precached by Workbox).
- **Deterministic & Honest Evaluation:** Seeded Fisher-Yates option shuffling (`getPresentedOptions`), contextual partial-credit feedback (`partially-effective`), and lesson-specific self-check criteria without any auto-grading claims on free-text reflections.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Regenerate lightweight curriculum metadata after content edits
node scripts/generate-curriculum-index.mjs

# Typecheck, lint, unit tests (64 tests across 10 files), and production PWA build
npm run typecheck
npm run lint
npm test
npm run build

# Run Playwright end-to-end tests (uses vite preview on port 4173)
npm run test:e2e
```

---

## Documentation

- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — System architecture, data layer, PWA offline strategy, and implemented modules
- [docs/content-authoring-guidelines.md](./docs/content-authoring-guidelines.md) — Educational, evaluation, and technical standards for authoring new modules
- [docs/audits/phase-a2/](./docs/audits/phase-a2/04-performance-scalability.md) — Phase A2 remediation reports (functional correctness, multi-module architecture, educational quality, performance & scalability)
- [CONTENT_SOURCES.md](./CONTENT_SOURCES.md) — Baseline verified source list
- [docs/research/module-01-conversational-flow.md](./docs/research/module-01-conversational-flow.md) — Module 01 claim-by-claim research log
- [docs/research/module-02-emotional-intelligence.md](./docs/research/module-02-emotional-intelligence.md) — Module 02 claim-by-claim research log
- [LESSON_AUTHORING_GUIDE.md](./LESSON_AUTHORING_GUIDE.md) — Guide for authoring future modules and lessons
