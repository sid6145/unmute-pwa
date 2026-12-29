# Phase A2.3 — Educational Quality, Exercise Design, and Evaluation Report

## 1. Executive Summary

| Finding / Area | Status |
| --- | --- |
| `EDU-001`: MCQ answer-position bias | **Resolved and verified** |
| `EDU-001`: Correct-answer length bias & weak distractors | **Resolved and verified** |
| Lesson-specific & exercise-specific self-assessment | **Resolved and verified** |
| Context-sensitive & partial-credit evaluation | **Resolved and verified** |
| Deterministic evaluation extraction (`src/engine/evaluation.ts`) | **Resolved and verified** |
| Content validation & educational quality diagnostics | **Resolved and verified** |
| Content authoring standard (`docs/content-authoring-guidelines.md`) | **Resolved and verified** |

Phase A2.3 improved educational quality, evaluation consistency, and shortcut resistance across all 12 instructional lessons (Modules 01 and 02) while preserving 100% offline deterministic execution, existing Dexie schemas, and all Phase A2.1/A2.2 fixes.

---

## 2. Actual Baseline Findings

Measured directly against the pre-A2.3 repository (`src/content/registry.ts` + 12 lessons, 29 MCQ decision points: 27 single-turn MCQs across `follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`, plus 2 `support-simulator` turns in `l25-ex-1`):
- **First-option shortcut:** **75.9%** (22/29) placed the effective option at index 0.
- **Last-option shortcut:** **3.4%** (1/29).
- **Longest-option shortcut:** **82.8%** (24/29) had the effective option strictly longer than every distractor (worst ratios: `l24-ex-2` at **3.24x** [188 vs 58 chars], `cb-03` at **2.72x** [117 vs 43 chars], `l24-ex-1` at **1.82x** [131 vs 72 chars]).
- **Missing option-specific feedback:** **0** (all MCQ options already had `explanation` or `feedback`).
- **Generic self-check coupling:** `OpenEndedOrRapidView` in `src/components/ExerciseRenderer.tsx` hardcoded Lesson 1.1 `SELF_ASSESSMENT_ITEMS` for every free-text exercise across Modules 01 and 02, and Lesson 1.1 (`follow-up-questions`) lacked `evaluationCriteria` on its `LessonDefinition`.

---

## 3. EDU-001 Resolution Status

- **Answer-position bias:** **Resolved and verified.** Deterministic seeded Fisher-Yates shuffling (`getPresentedOptions`) randomizes option order per attempt seed (`${session.startedAt}:${exercise.id}`), and stored authored option positions were also varied.
- **Correct-answer length bias & weak distractors:** **Resolved and verified.** Tightened verbose correct answers and expanded curt/cartoon distractors (`"Cool."`, `"Not my problem—you should have requested time off earlier."`) into realistic alternatives. All 29 MCQs now have a correct-to-max-distractor length ratio `<= 1.35x` (`0` warnings from `auditCurriculumQuality()`).

---

## 4. Before-and-After Answer-Position Statistics

| Strategy | Historical Audit | Current Baseline | Stored Order (After) | Shuffled Presentation (5-Seed Avg) | Random Baseline |
| --- | ---: | ---: | ---: | ---: | ---: |
| Objective MCQ count | 27 | 29 | 29 | 29 | 29 |
| First-option shortcut | 77.8% | 75.9% (22/29) | 31.0% (9/29) | **33.8%** | 31.3% |
| Last-option shortcut | — | 3.4% (1/29) | 27.6% (8/29) | **33.8%** | 31.3% |

---

## 5. Before-and-After Answer-Length Statistics

| Strategy | Historical Audit | Current Baseline | After Implementation | Random Baseline |
| --- | ---: | ---: | ---: | ---: |
| Longest-option shortcut | 81.5% | 82.8% (24/29) | **51.7%** (15/29) | 31.3% |
| Shortest-option shortcut | — | 3.4% (1/29) | **10.3%** (3/29) | 31.3% |
| Items >1.35x distractor length | — | 14+ | **0** | — |

---

## 6. Random-Choice Baseline Methodology

- **Included types:** All 29 objective/contextual MCQ decision points (`follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`, and each turn of `support-simulator`).
- **Exclusions:** Non-MCQ mechanics (`classification`, `detail-identification`, `open-ended`, `rapid-response`, `branching-conversation`, `question-transform`, `depth-explorer`, `topic-bridge`, `message-explorer`, `reflection-rewrite`, `emotion-explorer`, `social-context`).
- **Calculation:** For each MCQ item $i$ with $k_i$ options and $e_i$ effective options, random accuracy is $e_i / k_i$; overall random baseline is $\frac{1}{N}\sum_{i=1}^N (e_i / k_i) = 31.3\%$ (accounting for 2-, 3-, and 4-option items).
- **Length ties:** An option counts as "longest" only if its trimmed character length equals `maxLen` and is strictly greater than the longest distractor (`maxCorrectLen > maxDistractorLen`).
- **Seeded shuffling:** Averaged across 5 distinct deterministic seeds (`seed-1`..`seed-5`) passed to `getPresentedOptions(options, `${seed}:${id}`, shuffleOptions)`.

---

## 7. Exercise Inventory and Content Changes

- **`follow-up-questions` (`lesson.ts`, `followUps.ts`):** Added 4 `evaluationCriteria` items to `FOLLOW_UP_QUESTIONS_LESSON`; tightened and reordered `fup-03`, `fup-04`, `fup-05`, `fup-07`, `fup-08`, `fup-14`.
- **`power-of-curiosity` (`lesson.ts`):** Tightened and reordered `cur-fup-01`; marked `cur-fup-02` option `'d'` as `assessment: 'partially-effective'` with `limitation` feedback and reordered options.
- **`interview-trap` (`lesson.ts`):** Tightened `'a'`, expanded `'b'`, and reordered `cb-01`; tightened `'a'`, replaced `'Cool.'` with realistic self-focused deflection `'I could never get through 700 pages, honestly.'`, expanded `'c'`, and reordered `cb-03`.
- **`going-deeper` (`lesson.ts`):** Tightened `'a'` and reordered `deep-fup-01`.
- **`connecting-the-dots` (`lesson.ts`):** Tightened `'a'` and reordered `con-fup-01`.
- **`saving-dying-conversation` (`lesson.ts`):** Tightened `'a'` and reordered `res-01` and `res-03`.
- **`validation-without-agreement` (`lesson.ts`):** Tightened `'opt-1'`, expanded `'opt-2'`/`'opt-3'`, and reordered `l24-ex-1`; tightened `'opt-1'`, expanded `'opt-2'`, added `'opt-3'` (`assessment: 'partially-effective'`, `limitation`), and reordered `l24-ex-2`.
- **`stop-trying-to-fix` (`lesson.ts`):** Balanced choice lengths in `l25-ex-1` (`t1` and `t2`) while preserving E2E matcher phrasing.

---

## 8. Examples of Improved Response Alternatives

- **`cb-03` (Lesson 1.3 — Statement without question):**
  - *Before:* `'Cool.'` (5 chars) vs `'Finishing a 700-page book feels like a real accomplishment—especially when it’s been sitting on your shelf that long.'` (117 chars, 2.72x).
  - *After:* `'I could never get through 700 pages, honestly.'` (48 chars), `'Which book was it, and how many hours a day did it take to finish?'` (66 chars), `'Finishing a 700-page book is a real win after putting it off for a year.'` (74 chars).
- **`l24-ex-2` (Lesson 2.4 — Validation & boundaries):**
  - *Before:* `'Not my problem—you should have requested time off earlier.'` (58 chars) vs 188-char correct answer (3.24x).
  - *After:* Added realistic `'opt-3'` (`partially-effective`: reluctant cave-in that helps Rohan at the expense of your own boundary), expanded `'opt-2'` to a plausible defensive refusal (101 chars), and tightened `'opt-1'` (117 chars).

---

## 9. Evaluation Architecture Changes

- Centralized MCQ evaluation in `src/engine/evaluation.ts`:
  - `evaluateFollowUpChoice`, `evaluateConversationBalance`, `evaluateConversationRescue`, `evaluatePerspectiveSwitch`, `evaluateSupportTurn` returning `ObjectiveEvaluation` (`{ isCorrect, persistedCorrect, assessment, explanation, limitation?, alternative? }`).
  - `getPresentedOptions(items, seed, shuffleOptions)` using FNV-1a + Mulberry32 Fisher-Yates shuffle.
  - `getEffectiveSelfAssessmentCriteria(exercise, lessonCriteria)` for exercise -> lesson -> neutral fallback resolution.

---

## 10. Multiple-Valid-Answer Implementation

- `ResponseAssessment` (`'effective' | 'partially-effective' | 'ineffective'`) allows authored options to explicitly mark effective, partially effective, or ineffective choices without forcing every contextual judgment into binary right/wrong.
- `isOptionEffective` recognizes `isCorrect`, `isBalanced`, `isEffective`, `isBalancedValidation`, `isMatched`, or `assessment === 'effective'`.

---

## 11. Partial-Credit Behavior

- When an option has `assessment: 'partially-effective'`:
  - `persistedCorrect` is `null` (recorded as a non-mistake attempt so it does not trigger mistake-remediation penalties).
  - UI displays a coaching-toned `FeedbackBanner` (`"Works in part — watch the trade-off"` in `FollowUpChoiceView`, plus `limitation` and optional `alternative` coaching).

---

## 12. Self-Assessment Improvements for Every Lesson

- All 12 instructional lessons now define `evaluationCriteria` on their `LessonDefinition` (Lesson 1.1 `follow-up-questions` was the 1 missing lesson and now has 4 lesson-specific criteria).
- `PracticeSessionScreen.tsx` passes `lessonCriteria={currentExerciseMeta?.lesson.evaluationCriteria}` to `ExerciseRenderer`, which resolves `getEffectiveSelfAssessmentCriteria(exercise, lessonCriteria)` so Module 02 validation/listening/support/room-reading exercises never display Module 01 follow-up question checklists.
- `OpenEndedOrRapidView` displays `"Personal reflection only — your typed response is never auto-graded."` under `Quick self-check`.

---

## 13. Feedback Improvements

- Extracted hardcoded option evaluation out of `ExerciseRenderer.tsx`, `ModuleExerciseViews.tsx`, and `Module02ExerciseViews.tsx` into `src/engine/evaluation.ts`.
- Added `limitation` and `alternative` fields to `FeedbackBanner` rendering for `partially-effective` selections so learners see both what works and the contextual trade-off.

---

## 14. Difficulty and Scenario Realism Improvements

- Replaced curt one-word/cartoon distractors (`"Cool."`, `"Not my problem..."`) with realistic conversational habits (logistical drift, defensive counter-reactions, self-focused deflection, reluctant boundary cave-ins).
- Preserved existing `foundational | standard | challenging` difficulty tags and existing positive-emotion / Indian everyday scenarios.

---

## 15. Research Verification of Modified Empirical Claims

- No new empirical statistics or scientific citations were introduced during Phase A2.3; all edits were scenario wording, option balance, and deterministic evaluation logic. Existing verified references in `src/content/sources.ts` and `docs/research/` remain intact.

---

## 16. Historical Data Compatibility Assessment

- All existing module IDs, lesson IDs, exercise IDs, mastery scenario IDs, and option `id`s (`'a'`, `'b'`, `'opt-1'`, etc.) were preserved without modification.
- Dexie schema remains at version 1; historical `exerciseAttempts` remain valid and interpretable, and `partially-effective` attempts store `isCorrect: null` cleanly within the existing `boolean | null` field.

---

## 17. Content Validation Changes

- Extended `validateLessonContent` in `src/content/registry.ts` to detect:
  - Duplicate or blank option `id`s across all MCQ and `support-simulator` turns.
  - Missing/blank option `explanation` or `feedback`.
  - Explicitly empty `evaluationCriteria` arrays (`[]` or blank entries).
- Exported `auditCurriculumQuality()` returning `{ structuralErrors, warnings, stats }` to flag position bias (`>55%`), longest-option bias (`>55%`), individual length ratios (`>1.35x`), and missing lesson `evaluationCriteria`.

---

## 18. Content Authoring Guideline Location

- Published at `docs/content-authoring-guidelines.md`.

---

## 19. Files Modified (Phase A2.3)

- `src/types/content.ts`
- `src/engine/evaluation.ts`
- `src/components/ExerciseRenderer.tsx`
- `src/components/ModuleExerciseViews.tsx`
- `src/components/Module02ExerciseViews.tsx`
- `src/features/practice/PracticeSessionScreen.tsx`
- `src/content/registry.ts`
- `src/content/lessons/follow-up-questions/lesson.ts`
- `src/content/lessons/follow-up-questions/followUps.ts`
- `src/content/lessons/power-of-curiosity/lesson.ts`
- `src/content/lessons/interview-trap/lesson.ts`
- `src/content/lessons/going-deeper/lesson.ts`
- `src/content/lessons/connecting-the-dots/lesson.ts`
- `src/content/lessons/saving-dying-conversation/lesson.ts`
- `src/content/lessons/validation-without-agreement/lesson.ts`
- `src/content/lessons/stop-trying-to-fix/lesson.ts`
- `src/tests/unit/phaseA23EducationalQuality.test.tsx` (new)
- `docs/content-authoring-guidelines.md` (new)
- `docs/audits/phase-a2/03-educational-evaluation-quality.md` (new)

*(Note: Uncommitted Phase A2.1 and A2.2 changes in the working tree were preserved untouched.)*

---

## 20. New Automated Tests

- `src/tests/unit/phaseA23EducationalQuality.test.tsx` (7 tests):
  - Deterministic seeded shuffling & `shuffleOptions: false` opt-out.
  - Option-order stability in `ExerciseRenderer` across `isSaved` re-renders and feedback reveal.
  - `partially-effective` evaluation (`persistedCorrect: null`, `limitation` feedback) on `cur-fup-02` and `l24-ex-2`.
  - Lesson-specific & exercise-level `evaluationCriteria` resolution across Modules 01 and 02.
  - Honest non-auto-graded reflection labeling on gibberish free-text input (`'asdf qwer 1234'`).
  - Zero structural errors and balanced MCQ stats via `validateCurriculum` and `auditCurriculumQuality`.
  - Structural error detection on duplicate option IDs, missing feedback, and empty `evaluationCriteria`.

---

## 21. Existing Automated Test Results

- `npm run typecheck`: passed (`0` errors)
- `npm run lint` (`eslint src --max-warnings=0`): passed (`0` warnings)
- `npm test` (`vitest run`): **9 test files, 61 tests passed** (including Phase A2.1, Phase A2.2, and Phase A2.3 suites)
- `npm run build`: passed (`83` precache entries, `1792.54 KiB`)

---

## 22. Browser Testing Results

- `npm run test:e2e` (`playwright test`): **8/8 critical user flows passed**.
- Targeted Phase A2.3 Playwright verification against `vite preview`:
  - Confirmed `FollowUpChoiceView` option order stays identical after clicking `Save exercise for later`.
  - Confirmed `l24-ex-2` (`opt-3`) displays `"Protects his plans at the cost of your own boundary."`.
  - Confirmed `validation-without-agreement` open-ended studio displays Lesson 2.4 criteria (`"Separates observable event, feeling, and conclusion"`) and `"Personal reflection only — your typed response is never auto-graded."`.
  - Confirmed `0` console/page errors and `0` horizontal overflow at `360×800`, `390×844`, `430×932`, `768×1024`, and `1440×900`.

---

## 23. Offline Verification Results

- Verified both in `flows.spec.ts` (Flow 5) and in the Phase A2.3 browser check (`context.setOffline(true)` after SW precaching): all tested routes and practice sessions loaded and operated offline with `0` network/console errors.

---

## 24. Remaining Educational Limitations

- **Question-mark cue in question-focused lessons:** Exercises whose explicit learning objective is *"which follow-up question works best"* naturally contain more `?` options among effective choices (`89.5%` where `?` is mixed with non-`?` distractors); this is inherent to teaching question craft rather than an artificial formatting flaw, and `cb-03` explicitly trains responding *without* a question mark.
- **No empirical efficacy claim:** Deterministic exercises and self-checks support deliberate practice, but successful completion does not by itself prove real-world conversational mastery.

---

## 25. Deferred Work for Phase A2.4 and A2.5

- **Phase A2.4 (`PERF-001`):** Dynamic/lazy lesson chunking and bundle size optimization (current main bundle is `1,017.59 kB` minified / `308.91 kB` gzip).
- **Phase A2.5 (`SIM-001` & UX polish):** Expanding mastery scenarios into deeper multi-turn branching simulations and targeted UX refinements.
