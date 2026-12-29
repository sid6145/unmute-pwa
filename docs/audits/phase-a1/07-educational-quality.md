# 07 — Educational Quality Audit

## 1. Learning Objectives & Curriculum Distinction
- **Module 01 (1.1–1.6):** Clear, distinct progression from identifying conversational handles (`1.1`) → transforming closed questions (`1.2`) → balancing share/ask (`1.3`) → calibrating depth (`1.4`) → bridging topics (`1.5`) → recovering or exiting gracefully (`1.6`). Explicitly teaches when *not* to push deeper (`1.4`, `1.6`).
- **Module 02 (2.1–2.6):** Strong progression from fact vs. assumption (`2.1`) → reflective paraphrasing (`2.2`) → tentative emotion labeling (`2.3`) → validation without agreement (`2.4`) → matching support vs. unsolicited fixing (`2.5`) → reading social context (`2.6`).

## 2. Objective MCQ Bias Analysis (`EDU-001`, P1)
Automated inspection of all **27 objective multiple-choice exercises** (`follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`) revealed severe structural answer-key predictability:
- **Position 0 bias:** **21 / 27 (77.8%)** place the correct answer at **index 0** (Position 1: 5, Position 2: 1, Position 3: 0).
- **Length bias:** **22 / 27 (81.5%)** have the **longest option** as the correct answer.
- **Punctuation bias:** Among 25 exercises containing `?`, **23 / 25 (92.0%)** have `?` in the correct option.
- *Impact:* A learner using mechanical shortcuts (always pick Option A, or always pick the longest response) scores ~78–81% without reading the scenario.

## 3. Difficulty Progression & Learning Transfer
- **Levels 1–3 (Recognition, Understanding, Judgment):** Covered in `1.1–2.6`, though `detail-identification` (`1.1`) lacks distractor chips (all chips are valid handles), and `depth-explorer` (`1.4`) / `social-context` (`2.6`) are exploration-only without a judgment check.
- **Level 4 (Application):** Covered by `open-ended`, `rapid-fire`, `question-transform`, `topic-bridge`, `reflection-rewrite` via Respond-and-Reveal + Self-Check. However, `ExerciseRenderer.tsx:81-87` hardcodes Lesson `1.1` self-check questions (`"Was the question appropriate?"`) for *all* `open-ended` exercises, including Module 02 listening exercises, and `conversationalEnrichment.ts` generates generic fallbacks for `1.2–2.6` open-ended items.
- **Level 5 (Adaptation):** Weak in Mastery Challenges (`1.7` and `2.7`): **5/8** Module 01 mastery scenarios and **9/12** Module 02 mastery scenarios are **single-turn (`maxDepth = 1`)**.
- **Level 6 (Real-World Transfer):** Supported via 18 `RealWorldChallenge`s and `ReflectionsScreen`, though `ReflectionsScreen` is currently locked to Lesson `1.1` (`FUNC-002`).
