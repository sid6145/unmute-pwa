# Phase A2.5 — Conversation Simulation Quality, Meaningful Branching & UX Refinement Report

## 1. Executive Summary

- **`SIM-001` Final Status:** **Resolved and verified**
- **`UX-001` Final Status:** **Verified resolved** (`AppShell.tsx` uses `?? false` on secondary routes; confirmed `0` false `"Today"` highlights across `/mastery`, `/challenges`, `/reflections`, `/settings`)

Phase A2.5 transformed UNMUTE's 20 mastery scenarios (`8` in Module 01, `12` in Module 02) from mostly single-turn or single-choice interactions into realistic, multi-turn, deterministic offline conversations featuring character consistency, mid-conversation context shifts, conversational recovery paths, respectful early exits, shuffled response options, structured multi-section debriefs, alternative response exploration, and scenario replay—while preserving 100% offline PWA precaching, A2.4 lazy loading (`215.37 KB` gzipped initial JS), and all existing Dexie persistence records.

---

## 2. Confirmed `SIM-001` Root Cause

1. **Single-turn / single-choice mastery graphs:** In the pre-A2.5 baseline, `5/8` Module 01 scenarios (`D–H`) and `9/12` Module 02 scenarios (`2C–2H`, `2J–2L`) ended after a single turn (`maxTurns = 1`). Scenarios `D`, `F`, and `G` offered only 1 choice button, and `E` and `H` routed opposite choices to the exact same positive ending.
2. **Unshuffled choices & basic debrief:** `MasteryScreen.tsx` rendered `node.choices` in authored order (frequently placing the strongest choice at index `0`) and lacked adaptation/recovery recognition, observed-only skill summaries, and alternative response exploration.

---

## 3. Existing Simulation Architecture Audit

- **Engine & Persistence:** `MasteryScreen` lazy-loads scenario packs via `loadMasteryScenariosByModule(moduleId)` (`src/content/contentLoader.ts`) and records completion in `db.exerciseAttempts` keyed by `exerciseId = scenario.id` only when reaching an `isEnd: true` node (`DATA-002`).
- **Ephemeral vs. Durable State:** Active dialogue history lives in React state during a scenario run; completed scenario IDs persist in Dexie `exerciseAttempts`.

---

## 4. Before-and-After Scenario Inventory

| Metric | Before (Pre-A2.5) | After (Phase A2.5) |
| --- | ---: | ---: |
| Mastery scenarios | 20 | **20** |
| Single-turn-only mastery scenarios (`maxTurns = 1`) | 14 | **0** |
| Multi-turn mastery scenarios (`maxTurns >= 2`) | 6 | **20** |
| Average max-path turn count | 1.40 | **3.45** (up to 5 turns) |
| Reachable valid terminal outcomes | 31 | **42** |
| Scenarios with recovery opportunities (`isRecovery`) | 2 | **20** |
| Scenarios with contextual changes (`contextEvent`) | 0 | **12** |
| Scenarios with post-conversation review | 20 | **20** |
| Scenarios with Hidden Perspective | 12 | **12** |
| Initial gzipped JavaScript (`index-*.js`) | 210.26 KB | **215.37 KB** (`< 300 KB` budget) |
| Mastery scenario chunk sizes (raw / gzip) | 12.98 KB + 25.61 KB | **37.42 KB (`12.47 KB` gzip) + 46.11 KB (`14.38 KB` gzip)** |
| Offline Workbox precache size | 113 entries (1,868.59 KiB) | **113 entries (1,920.76 KiB)** |

---

## 5. Simulation Engine Changes

- Extended `src/types/content.ts` additively (`ScenarioState`, `ScenarioCondition`, `ScenarioStateEffect`, `MasteryEndingCategory`, `contextEvent`, `isRecovery`, `isBoundaryRespect`, `consequenceNote`, `shuffleable`).
- Created `src/engine/masterySimulation.ts` with pure deterministic functions:
  - `createInitialScenarioState`, `matchesScenarioConditions`, `applyScenarioStateEffects`
  - `getAvailableChoices` (filters by conditions and deterministically shuffles via `getPresentedOptions` using attempt seed + `nodeId`)
  - `getMasteryProgressLabel` (understated status without exposing fixed total turn counts)
  - `evaluateMasteryDebrief` (computes overall observation, strongest moment, improvement opportunity, adaptation/recovery note, and observed-only skill statuses)

---

## 6. State and Branching Architecture

- Scenarios use lightweight `ScenarioState` and branch convergence only where dialogue remains logically consistent (never referencing undisclosed facts from unvisited branches).
- Zero artificial numeric relationship meters (no `"trust +15%"` or `"likeability"` counters).

---

## 7. Module 01 Scenario Implementation Summary

All 8 scenarios (`mastery-a-house-party` through `mastery-h-unavailable`) now provide 2–5 turn branching paths with realistic distractors, recovery turns, context shifts, and distinct endings:
- **Scenario A (The House Party):** 10 nodes, 15 choices, max 5 turns, 3 endings, salary recovery & cake-table cue.
- **Scenario B (The Reserved Colleague):** 7 nodes, 10 choices, max 5 turns, interview-trap recovery & 5-min sync cue.
- **Scenario C (The Gym Acquaintance):** 6 nodes, 8 choices, max 3 turns, concise sharing & cab-arrival exit.
- **Scenario D (The Enthusiastic Traveller):** Expanded from 1 choice/1 turn to 7 nodes, 9 choices, max 4 turns with reciprocity & recovery.
- **Scenario E (The Career Crossroads):** Expanded from 1 turn (with broken same-ending continuity) to 7 nodes, 9 choices, max 4 turns with unsolicited-advice recovery & family boundary respect.
- **Scenario F (The Dry Conversation):** Expanded from 1 choice/1 turn to 6 nodes, 7 choices, max 4 turns with low-energy pacing & auditorium cue.
- **Scenario G (The Old Friend):** Expanded from 1 choice/1 turn to 6 nodes, 7 choices, max 4 turns with callback recovery & errand exit.
- **Scenario H (The Unavailable Person):** Preserves intentional 1-turn respectful exit (`respectful-disengagement`) while adding a 2-turn recovery / `boundary-ignored` branch when Vikram's 2-minute call cue is missed.

---

## 8. Module 02 Scenario Implementation Summary

All 12 scenarios (`2A`–`2L`) now support multi-turn emotional adaptation, support-need shifts, and `HiddenPerspectivePanel` debriefs:
- `2A` Unexpected Promotion (6 nodes, 4 turns max, cheerleading recovery + hallway congrats cue)
- `2B` Friend Who Feels Left Behind (6 nodes, 4 turns max, minimizing-shield recovery)
- `2C` Exhausted Colleague (6 nodes, 4 turns max, venting → triage support shift)
- `2D` Friend Moving Abroad (6 nodes, 4 turns max, correction acceptance + cab reminder cue)
- `2E` Rejected Candidate (6 nodes, 4 turns max, silver-lining recovery + portfolio boundary)
- `2F` Disagreement (5 nodes, 3 turns max, defensiveness de-escalation)
- `2G` Achievement (6 nodes, 3 turns max, hijacking/future-leap recovery)
- `2H` Private Matter (5 nodes, 2 turns max, elevator → private hallway shift & colleague entry cue)
- `2I` Incorrect Assumption (5 nodes, 3 turns max, accepting Maya's correction)
- `2J` Person Who Wants Space (4 nodes, 2 turns max, intentional 1-turn space respect + 2-turn recovery)
- `2K` Request for Practical Help (5 nodes, 3 turns max, over-reflection recovery to triage)
- `2L` Personal Boundary (6 nodes, 2 turns max, assumption recovery + calm boundary repeat)

---

## 9. Representative Conversation Paths

1. **Recovery Path (Scenario E):** Unsolicited startup advice → Meera pushes back → Learner apologizes for jumping into job-board mode and asks about pace → Meera opens up about morning sketching → Warm walk ending.
2. **Support Shift Path (`2C`):** Learner asks whether Vikram wants to vent or triage → Vikram vents about 3 launches → Learner validates → Vikram shifts and asks for 3-minute triage → Learner helps identify non-blocking items.

---

## 10. Character Consistency Behavior

All characters maintain consistent location, time constraints, and disclosed facts across every reachable branch (validated manually and structurally).

---

## 11. Conversational Recovery Implementation

Every scenario (`20/20`) includes at least one `isRecovery: true` choice allowing learners to repair rapport after intrusive questions, interview traps, premature advice, silver-lining clichés, or misread emotions.

---

## 12. Natural Ending Behavior

Terminal nodes use `endingCategory` (`meaningful-connection`, `respectful-disengagement`, `successful-recovery`, `appropriate-support`, `unresolved-respectful`, `missed-opportunity`, `boundary-ignored`), ensuring respectful early exits (`Scenario H`, `2J`) are rewarded without forcing extra turns.

---

## 13. Hidden Perspective Implementation

All 12 Module 02 scenarios preserve `HiddenPerspectivePanel` strictly on the post-conversation debrief (`MasteryScreen.tsx`), separating `explicitlyCommunicated`, `fictionalExperience`, `remainedUncertain`, `couldOnlyDiscoverByAsking`, and `alternativePlausiblePerspectives`.

---

## 14. Debrief Experience

`MasteryScreen.tsx` renders:
- Section A: Overall observation (`debrief.overallObservation`) + ending outcome
- Section B: Strongest moment (`FeedbackBanner` positive)
- Section C: Improvement opportunity (`FeedbackBanner` coaching)
- Section D: Adaptation & recovery (`debrief.adaptationAndRecovery`)
- Section E: Observed-only skills chips (`debrief.observedSkills`)
- Section F: `HiddenPerspectivePanel` (Module 02)
- Section G: Replay, Try another scenario, and Practise Module X actions

---

## 15. Replay Experience

- **Full replay:** Resets `nodeId`, `scenarioState`, `history`, and generates a fresh `attemptSeed` while preserving previous completed `exerciseAttempts` in Dexie.
- **Explore another response:** Transcript turns include an inline `"Explore another response"` toggle showing authored alternatives and their immediate character reply preview, clearly labeled `"Exploratory preview (does not alter your recorded attempt)"`.

---

## 16. Persistence and Historical Compatibility

- Dexie schema remains at version 1 (`unmute-db`).
- All 20 scenario IDs remain unchanged; historical `exerciseAttempts` remain valid.
- Rapid double-click protection (`isSubmitting` + `recordedEndRef`) prevents duplicate completion records.

---

## 17. Scenario Graph Validation

`validateMasteryScenarios` and `analyzeMasteryScenarioGraph` in `src/content/registry.ts` verify unique IDs, valid `startNodeId`, valid `nextNodeId` targets, `endOutcome` presence, `0` unreachable nodes, and `0` trapped cycles across all 20 scenarios.

---

## 18. Educational Verification

No new empirical statistics or scientific citations were added; all dialogues are original and grounded in existing verified principles in `docs/research/`.

---

## 19. Targeted UX Changes

- Added understated progress chip (`Starting conversation` / `Conversation in progress` / `Context shifted` / `Conversation complete`), `contextEvent` highlight banner, `aria-live="polite"` + reduced-motion-aware `scrollIntoView`, and optional `"Draft your own response first"` Respond-and-Reveal thinking space in `MasteryScreen.tsx`.
- Verified `UX-001` in `AppShell.tsx` (`0` false `"Today"` highlights on `/mastery`, `/challenges`, `/reflections`, `/settings`).

---

## 20. Screenshots

Captured in `docs/audits/phase-a2/evidence/`:
- `a25-scenario-intro.png` — Scenario introduction list
- `a25-active-conversation.png` — Multi-turn active conversation
- `a25-context-change.png` — Mid-conversation context shift cue
- `a25-respectful-ending.png` — Respectful early exit debrief
- `a25-debrief.png` — Full post-conversation debrief
- `a25-hidden-perspective.png` — Hidden Perspective reveal
- `a25-replay.png` — Replayed scenario state

---

## 21. Performance Comparison

- Initial entry JS: `215.37 KB` gzip (`+5.11 KB` vs A2.4 `210.26 KB`, well under `<300 KB` budget).
- Module 01 & 02 mastery packs remain lazy-loaded (`12.47 KB` + `14.38 KB` gzip) and precached by Workbox (`113` entries, `1,920.76 KiB`).

---

## 22. Offline Verification

Verified in Playwright (`Journey 10` + `flows.spec.ts` Flow 5): with network offline after SW installation, unvisited Module 02 scenario `2L` loaded, completed, persisted completion across reload, and produced `0` console/page errors.

---

## 23. Automated Test Results

- `npm run typecheck`: **PASS** (`0` errors)
- `npm run lint`: **PASS** (`0` warnings)
- `npm test`: **PASS** (**11 test files, 71 tests passed**, including 7 new tests in `phaseA25SimulationQuality.test.tsx`)
- `npm run build`: **PASS** (`113` Workbox precache entries)
- `npm run test:e2e`: **PASS** (**8/8 Playwright flows**)

---

## 24. Browser Test Results

Executed all 10 Phase A2.5 Playwright journeys (`12/12` checks passed, `0` console errors, `0` page errors) against production `vite preview`.

---

## 25. Accessibility & Responsive Verification

Verified `0` horizontal overflow across `320×568`, `360×800`, `390×844`, `430×932`, `768×1024`, and `1440×900`, `aria-live="polite"` on character turns and `FeedbackBanner`, and `prefers-reduced-motion` scroll behavior.

---

## 26. Scenario Authoring Instructions

Published at [docs/scenario-authoring-guidelines.md](../../scenario-authoring-guidelines.md).

---

## 27. Remaining Limitations

- Active mid-scenario state is ephemeral (exiting or refreshing mid-conversation restarts the scenario cleanly; completed attempts are durable in Dexie).
- Physical screen-reader (VoiceOver / TalkBack) testing was not performed in headless Chromium.

---

## 28. Recommended Phase A3 / Phase B Priorities

- Proceed to **Phase B (Module 03 — Social Confidence & Initiation)** using `docs/content-authoring-guidelines.md` and `docs/scenario-authoring-guidelines.md`.
