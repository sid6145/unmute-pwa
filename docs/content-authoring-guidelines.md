# UNMUTE Content Authoring Guidelines

These guidelines establish the permanent educational, structural, and quality standards for authoring lessons, exercises, and mastery scenarios in UNMUTE (Module 03 and beyond).

## 1. Offline-First & Deterministic Design

- **No runtime AI/LLM dependencies.** Every exercise, feedback block, branching node, and self-check must be pre-authored and deterministically evaluated locally.
- **No fabricated semantic grading.** Free-text responses (`open-ended`, `rapid-response`, `question-transform`, `depth-explorer`, `topic-bridge`, `reflection-rewrite`) are never auto-graded. They pair user drafting with authored **Opportunity Discovery**, sample responses, coaching notes, and a **Quick self-check**.

## 2. Objective & Contextual Multiple-Choice Design (`EDU-001`)

To prevent test-taking shortcuts (always picking the first, longest, or most polite option):

1. **Comparable Option Lengths:** Keep correct options and distractors naturally comparable in length. Avoid making the correct option >1.35x longer than the strongest distractor. Tighten verbose correct answers rather than padding distractors.
2. **Plausible Distractors:** Every distractor should sound like something a real person might say under pressure, distraction, or habit (e.g., logistical/factual drift, premature advice, mild defensiveness, self-focused deflection). Avoid cartoon villains or one-word throwaways (`"Cool."`, `"Quit your job."`).
3. **Varied Stored Positions:** Vary the authored index of the effective option across exercises in a lesson, even though runtime presentation also shuffles options deterministically.
4. **Stable Option IDs:** Always use stable, unique string IDs (`'a'`, `'b'`, `'opt-1'`, etc.) per exercise/turn. Never rely on array index as a persisted identifier.
5. **Order-Sensitive Content:** Set `shuffleOptions: false` on any exercise where option order is semantically meaningful (e.g., progressive sequences or options that reference earlier options).
6. **Multiple Appropriate Responses (`assessment`):**
   - `'effective'`: Fully satisfies the lesson's communication objective (`persistedCorrect: true`).
   - `'partially-effective'`: Plausible, well-intentioned, or helpful in another context, but carries a specific trade-off here (`persistedCorrect: null` so it is not logged as an objective mistake, with `limitation` and optional `alternative` coaching).
   - `'ineffective'`: Misses the core skill or crosses a boundary (`persistedCorrect: false`).
7. **Option-Level Feedback:** Every option must include a clear, non-shaming `explanation` (or `feedback` in `support-simulator`) explaining *why* it lands the way it does.

## 3. Lesson-Specific & Exercise-Specific Self-Assessment

- Every lesson (`LessonDefinition`) **must** define `evaluationCriteria` (3–4 concrete, observable self-check questions tailored to that lesson's skill).
- Any free-text exercise whose objective diverges from the lesson default (e.g., a boundary-respecting exit vs. a follow-up question) should define exercise-level `evaluationCriteria` to override the lesson default.
- Never reuse follow-up question checklists for emotional validation, privacy, or topic-transition exercises.

## 4. Difficulty & Progression

- **Difficulty tiers:** Tag exercises as `'foundational' | 'standard' | 'challenging'` so learners progress from clear recognition to ambiguous or emotionally charged contexts.
- **Reachable Thresholds:** Ensure `thresholds.theoryStagesRequired <= stages.length`, `guidedObjectiveAttemptsRequired <= objectiveExercises.length`, and `guidedOpenEndedAttemptsRequired <= interactiveExercises.length`.
- **Evidence-Informed Claims:** Log all research references and factual educational claims in `docs/research/` and `src/content/sources.ts`. Never invent citations or statistics.

## 5. Automated Quality Gate

Before adding any new module or lesson:
- Run `validateCurriculum()` (structural errors must be `0`).
- Run `auditCurriculumQuality()` to check first-option bias, longest-option bias, per-item length ratios (`<= 1.35x`), and lesson `evaluationCriteria` coverage.
- Run `npm run typecheck && npm run lint && npm test && npm run build`.
