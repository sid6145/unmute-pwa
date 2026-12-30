# UNMUTE — Phase B1: Skill Model, Learning Analytics & Evidence-Based Progress Tracking

**Date:** 2026-12-29  
**Baseline Commit:** `7f2511c` (Phase A3 verified)  
**Scope:** Canonical skill registry, lesson/exercise/mastery skill mappings, evidence classification, reusable skill analytics selectors, `ProgressScreen` integration, and validation.

---

## 1. Executive Summary
Phase B1 establishes a reusable, 100% offline, deterministic skill model and learning analytics foundation across all 12 lessons, 126 exercises, and 20 mastery scenarios without introducing runtime AI, backend dependencies, or Dexie schema migrations. All 13 Vitest suites (`83` tests), `typecheck`, `lint`, production `vite build` (`219.55 KB` gzip entry JS), and all 8 Playwright E2E flows pass cleanly.

---

## 2. Existing Skill Architecture Findings
- Prior to B1, `LessonDefinition` used freeform `category` and `secondarySkills: string[]`, `MasteryScenario` used freeform `skillsTested: string[]`, and `MasteryScenarioChoice` used freeform `skillTag: string`.
- `BaseExercise` had no canonical `skillIds` or `skillAssociations`, and `ProgressScreen` only displayed points-based `Conversational Rank` (`skillRank`) and lesson completion.
- `ExerciseAttemptRecord` already stored `exerciseId`, `exerciseType`, `isObjective`, `isCorrect`, `selfAssessed`, `markedDifficult`, and `createdAt`, enabling deterministic historical skill attribution via `curriculumIndex.ts`.

---

## 3. Canonical Skill Registry (`src/content/skills.ts`)

| Skill ID | Name | Category | Primary Lesson(s) |
| :--- | :--- | :--- | :--- |
| `conversational-threading` | Conversational threading | `conversational-flow` | 1.1, 1.2, 1.5 |
| `question-formulation` | Thoughtful question formulation | `conversational-flow` | 1.2, 1.1, 1.4 |
| `conversational-reciprocity` | Conversational reciprocity | `conversational-flow` | 1.3, 1.1 |
| `appropriate-depth` | Appropriate conversational depth | `conversational-flow` | 1.4 |
| `topic-transition` | Natural topic transitions | `conversational-flow` | 1.5 |
| `conversation-recovery` | Conversational recovery and endings | `conversational-flow` | 1.6, 2.6 |
| `emotional-cue-recognition` | Emotional cue recognition | `emotional-listening` | 2.1, 2.3 |
| `reflective-listening` | Reflective listening | `emotional-listening` | 2.2, 2.3 |
| `tentative-emotion-labeling` | Exploring emotions with appropriate uncertainty | `emotional-listening` | 2.3, 2.1 |
| `emotional-validation` | Validation without blind agreement | `emotional-listening` | 2.4 |
| `support-matching` | Recognizing appropriate support | `emotional-listening` | 2.5 |
| `contextual-awareness` | Context, timing and privacy awareness | `emotional-listening` | 2.6, 1.6 |

---

## 4. Complete Lesson-to-Skill Mapping (`src/content/skillMappings.ts`)
- `1.1 follow-up-questions` → `conversational-threading`, `question-formulation`
- `1.2 power-of-curiosity` → `question-formulation`, `conversational-threading`
- `1.3 interview-trap` → `conversational-reciprocity`
- `1.4 going-deeper` → `appropriate-depth`, `question-formulation`
- `1.5 connecting-the-dots` → `topic-transition`, `conversational-threading`
- `1.6 saving-dying-conversation` → `conversation-recovery`, `contextual-awareness`
- `2.1 reading-between-lines` → `emotional-cue-recognition`, `tentative-emotion-labeling`
- `2.2 making-people-feel-heard` → `reflective-listening`
- `2.3 naming-the-feeling` → `tentative-emotion-labeling`, `emotional-cue-recognition`
- `2.4 validation-without-agreement` → `emotional-validation`, `contextual-awareness`
- `2.5 stop-trying-to-fix` → `support-matching`
- `2.6 reading-the-room` → `contextual-awareness`, `conversation-recovery`

---

## 5. Exercise-to-Skill Mapping
All 126 exercises resolve `ExerciseSkillAssociation[]` (`skillId`, `role: 'primary' | 'secondary'`, `evidenceType`) via `resolveExerciseSkillAssociations()`. Explicit secondary associations are attached only where an exercise genuinely practices a second skill (e.g., `branch-01..03` → `conversational-reciprocity`, `qt-01..04` → `conversational-threading`, `l24-ex-2` → `contextual-awareness`, `l26-ex-3` → `conversation-recovery`, and `1.1` `follow-up-choice`/`open-ended`/`rapid-fire` → `question-formulation`).

---

## 6. Mastery Scenario Evidence Strategy
All 20 mastery scenarios (`mastery-a-house-party` through `m2-personal-boundary`) map to 2–5 canonical skills via `MASTERY_SCENARIO_SKILL_IDS`. Completed scenarios contribute at most 1 `distinctScenariosCompleted` count per scenario to each mapped skill so multi-turn scenarios do not dominate analytics. Historical mastery attempts without turn-level choice logs are attributed at the scenario level without fabricating turn-level decisions.

---

## 7. Evidence Classification
- **`structured-assessment` (44 exercises):** `classification`, `follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`, `support-simulator`.
- **`self-assessment` (53 exercises):** `open-ended`, `rapid-fire`, `question-transform`, `depth-explorer`, `topic-bridge`, `reflection-rewrite`. Kept strictly separate from `structuredPerformancePct`.
- **`practice-only` (29 exercises):** `detail-identification`, `branching-conversation`, `message-explorer`, `emotion-explorer`, `social-context`.
- **`scenario-evidence`:** Completed mastery scenarios (`exerciseId` in `MASTERY_METADATA`).
- **`reflection-evidence`:** Real-world `ReflectionRecord` entries mapped to the reflection's `lessonId` primary skill.

---

## 8. Skill Performance Calculation Methodology (`src/engine/skillAnalytics.ts`)
- Attempts are sorted chronologically (`createdAt`).
- For `structured-assessment` exercises, only the **latest attempt per distinct `exerciseId`** contributes to `structuredCorrectCount` (`isCorrect === true`), `structuredPartialCount` (`isCorrect === null` for `partially-effective`), and `structuredIncorrectCount` (`isCorrect === false`).
- `structuredPerformancePct = Math.round(((structuredCorrectCount + 0.5 * structuredPartialCount) / distinctStructuredExercises) * 100)`, computed **only when `distinctStructuredExercises >= 2`**.

---

## 9. Evidence Sufficiency Rules
- `not-practised` (`"Not practised yet"`): `totalRelevantAttempts === 0 && reflectionEvidenceCount === 0`
- `limited-evidence` (`"Limited practice evidence"`): `distinctExercisesPractised + distinctScenariosCompleted < 3`
- `developing` (`"Developing"`): `>= 3` distinct units, and either `< 2` distinct structured exercises or `structuredPerformancePct < 75`
- `consistent-in-practice` (`"Consistent in completed practice"`): `>= 3` distinct units, `>= 2` distinct structured exercises, and `structuredPerformancePct >= 75`

---

## 10. Repeated-Attempt Handling
Repeating the same exercise increments `totalRelevantAttempts` and updates the latest structured outcome for that exercise, but `distinctExercisesPractised`, `distinctStructuredExercises`, and `coveragePct` remain capped at 1 per unique `exerciseId`.

---

## 11. Curriculum Imbalance Handling
Each skill tracks its own `availableExerciseCount` (e.g., `81` for `conversational-threading` vs `5` for `conversation-recovery`) and computes `coveragePct` relative to its own inventory. Raw attempt totals are never compared across skills as equivalent mastery.

---

## 12. Historical Compatibility
- `DB_SCHEMA_VERSION` remains `1`.
- Optional `assisted?: boolean` and `skillIds?: string[]` were added to `ExerciseAttemptRecord` without altering IndexedDB indexes.
- Historical attempts with `assisted === undefined` are counted in `unknownAssistanceAttemptCount` (never assumed unassisted).

---

## 13. Progress Screen Integration (`src/features/progress/ProgressScreen.tsx`)
Added an expandable **"Skill practice evidence"** card displaying all 12 skills, relative coverage (`X/Y exercises (Z%)`), structured accuracy only when `>= 2` distinct structured checks exist, evidence breakdown chips (structured, self-assessed, guided activities, scenarios, reflections), and direct lesson/practice navigation.

---

## 14. Metadata and Loading Impact
- `scripts/generate-curriculum-index.mjs` embeds `skillIds` and `skillAssociations` into `src/content/curriculumIndex.ts` (`127.24 KB` source).
- `index-*.js` entry bundle: `717.45 KB` raw / **`219.55 KB` gzip** (`+4.18 KB` gzip vs A3 `215.37 KB`, well within `< 300 KB` budget).
- `ProgressScreen` remains lazy-loaded (`10.82 KB` raw / `3.27 KB` gzip).

---

## 15. Files Modified / Created
- **Created:** `src/content/skills.ts`, `src/content/skillMappings.ts`, `src/engine/skillAnalytics.ts`, `src/tests/unit/phaseB1SkillAnalytics.test.tsx`, `docs/audits/phase-b/01-skill-model-learning-analytics.md`
- **Modified:** `src/types/content.ts`, `src/types/persistence.ts`, `src/content/registry.ts`, `scripts/generate-curriculum-index.mjs`, `src/content/curriculumIndex.ts`, `src/app/useTrainingData.ts`, `src/features/progress/ProgressScreen.tsx`

---

## 16. Automated Verification Results
- `npm run typecheck`: **PASS** (`0` errors)
- `npm run lint`: **PASS** (`0` warnings)
- `npm test`: **PASS** (**13 files, 83 tests passed**, including 7 new tests in `phaseB1SkillAnalytics.test.tsx`)
- `npm run build`: **PASS** (`113` precache entries, `1,956.10 KiB`)
- `npm run test:e2e`: **PASS** (**8/8 Playwright flows**)

---

## 17. Browser Verification Results
Verified against production `vite preview` (`390×844`):
- **Profile A (New learner):** `12` skills show `"Not practised yet"`, `0` fabricated scores, accuracy threshold note visible.
- **Profile D (Mixed evidence):** `Conversational threading` shows `2/81 exercises (2%) · 100% across 2 structured checks`; `Conversational recovery and endings` shows `0/5 exercises (0%) · 1 scenario`.
- `0` horizontal overflow, `0` console/page errors; screenshot saved at `docs/audits/phase-b/evidence/b1-progress-skills.png`.

---

## 18. Offline Verification Results
With `context.setOffline(true)` after SW registration, `/progress` reloaded cleanly offline and persisted updated skill summaries from IndexedDB with `0` network/console errors.

---

## 19. Performance Benchmark Results
- **Profile G (10,000 historical `exerciseAttempts` in browser `unmute-db`):** `/progress` reload + `buildSkillPracticeSummaries` + render completed in **207 ms** offline.

---

## 20. Remaining Limitations
- Exercise-level `assisted` flag is supported on `ExerciseAttemptRecord`, though UI hint tracking is not yet wired to set `assisted: true` on hint-assisted submissions (historical records remain `unknownAssistanceAttemptCount`).
- Mastery scenario analytics currently operate at scenario granularity (`1` unit per completed scenario) rather than per-turn `skillTag` granularity.

---

## 21. Instructions for Adding Skills to Future Modules
1. Add new `SkillDefinition` entries to `FOUNDATIONAL_SKILLS` in `src/content/skills.ts` (if introducing new skills).
2. Author `skillIds` on `LessonDefinition` / `MasteryScenario` and `skillAssociations` on exercises (or add entries in `src/content/skillMappings.ts`).
3. Run `node scripts/generate-curriculum-index.mjs` and `npm test` (`validateCurriculumSkills` verifies all mappings).

---

## 22. Recommended Phase B2 Integration Approach
Phase B2 (Adaptive Practice & Recommendations) can consume `buildSkillPracticeSummaries()` directly from `useTrainingData().skillSummaries` to:
1. Prioritize skills with `evidenceStatus === 'not-practised' | 'limited-evidence'`, `markedDifficultCount > 0`, `dueReviewsCount > 0`, or high `daysSinceLastPractised`.
2. Select unpractised or due exercises from `summary.associatedExerciseIds` without importing full lesson payloads until the session starts.
