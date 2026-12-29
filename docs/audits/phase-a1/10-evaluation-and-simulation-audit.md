# 10 — Evaluation, Scoring & Simulation Engine Audit

## 1. Evaluation & Scoring Honesty
- **What Works Well:**
  - Free-text exercises (`open-ended`, `rapid-fire`, `question-transform`, `topic-bridge`, `reflection-rewrite`) **do not** use deceptive keyword matching, response-length scoring, or negation-blind string checks. Instead, they use **Respond-and-Reveal + Guided Self-Check + Authored Alternatives**, which is honest and effective for a 100% offline app.
  - Objective exercises (`classification`, `follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`, `support-simulator`) use deterministic boolean flags.
- **Identified Gaps:**
  - **Scattered Evaluation Logic (`ARCH-002`):** `1.3`, `1.6`, `2.4`, and `2.5` evaluate correctness inline inside JSX rather than `src/engine/evaluation.ts`.
  - **Empty/Gibberish Free-Text Submission (`EVAL-001`, P3):** Users can submit `""` or `"asdf"` on `open-ended` / `rapid-fire` and immediately earn `+10` points without a gentle prompt or minimum check.
  - **Hardcoded 1.1 Self-Check (`EVAL-002`, P2):** `ExerciseRenderer.tsx:81-87` shows Lesson `1.1` question-asking checklist items on Module 02 listening/validation exercises.
  - **Generic Fallback Enrichment (`EVAL-003`, P2):** `conversationalEnrichment.ts:303-355` auto-splits sentences on conjunctions and displays a generic `plausibleReply` for `1.2–2.6` open-ended exercises lacking authored `opportunities`/`plausibleReply`.

## 2. Conversation & Simulation Engine Audit
- **Graph Integrity (Verified via Bundle Script):** All **11** lesson `branching-conversation` trees and **20** `MasteryScenario` graphs have **0 unreachable nodes**, **0 broken links**, and **0 cycles**.
- **Simulation Depth (`SIM-001`, P2):**
  - Module 01 Mastery: `Scenario A` (depth 3, 6 nodes), `B` & `C` (depth 2), **`D–H` (5/8) are 1-turn (`maxDepth = 1`, `ends = 1`)** where all choices converge to the same ending.
  - Module 02 Mastery: `2A`, `2B`, `2I` (depth 2), **`2C–2H` & `2J–2L` (9/12) are 1-turn (`maxDepth = 1`, `ends = 2`)**.
  - *Note:* Respectful exits/boundaries *are* rewarded as valid outcomes (e.g., `Scenario H`, `2J`, `2L`).

## 3. Hidden Perspective Audit (Module 02)
- Stored in `MasteryScenario.hiddenPerspective` and `MessageExplorerExercise.hiddenPerspective`.
- **Disclosure:** Rendered inside `HiddenPerspectivePanel` **only** on the post-conversation debrief (`MasteryScreen.tsx:258-264`) or post-reveal (`Module02ExerciseViews.tsx:165-170`), never prematurely during active turns.
- **Epistemic Honesty:** Explicitly separates `explicitlyCommunicated`, `fictionalExperience` (labeled `"One Fictional Possibility"`), `remainedUncertain`, `couldOnlyDiscoverByAsking`, and `alternativePlausiblePerspectives`. Does not penalize unknowable facts.
