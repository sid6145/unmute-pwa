# 02 — Functional Regression, 12-Lesson Progression & Review Scheduling

## 1. Complete 12-Lesson Completion & Reachability Matrix

Verified via `phaseA3Verification.test.tsx` (unit/engine edge cases: 0 attempts, duplicate-attempt anti-inflation, exact threshold satisfaction, cross-lesson isolation) and live Chromium navigation across `/learn/<id>`:

| Lesson | Module | Stages (Req/Avail) | Objective (Req/Avail) | Interactive (Req/Avail) | Browser Load | Reachable |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `follow-up-questions` (1.1) | 01 | 5 / 5 | 10 / 31 | 5 / 45 | Pass | **Yes** |
| `power-of-curiosity` (1.2) | 01 | 3 / 3 | 2 / 2 | 3 / 7 | Pass | **Yes** |
| `interview-trap` (1.3) | 01 | 2 / 2 | 3 / 3 | 2 / 2 | Pass | **Yes** |
| `going-deeper` (1.4) | 01 | 2 / 2 | 1 / 1 | 2 / 4 | Pass | **Yes** |
| `connecting-the-dots` (1.5) | 01 | 2 / 2 | 1 / 1 | 3 / 4 | Pass | **Yes** |
| `saving-dying-conversation` (1.6) | 01 | 2 / 2 | 3 / 3 | 1 / 1 | Pass | **Yes** |
| `reading-between-lines` (2.1) | 02 | 3 / 3 | 0 / 0 | 3 / 5 | Pass | **Yes** |
| `making-people-feel-heard` (2.2) | 02 | 3 / 3 | 0 / 0 | 3 / 4 | Pass | **Yes** |
| `naming-the-feeling` (2.3) | 02 | 3 / 3 | 0 / 0 | 3 / 4 | Pass | **Yes** |
| `validation-without-agreement` (2.4) | 02 | 3 / 3 | 2 / 2 | 1 / 1 | Pass | **Yes** |
| `stop-trying-to-fix` (2.5) | 02 | 3 / 3 | 1 / 1 | 2 / 2 | Pass | **Yes** |
| `reading-the-room` (2.6) | 02 | 3 / 3 | 0 / 0 | 2 / 3 | Pass | **Yes** |

---

## 2. Exercise Renderer Coverage Matrix (17 Implemented Types)

| Renderer Type | Count | Evaluation Mode | Verified By |
| :--- | ---: | :--- | :--- |
| `classification` | 16 | Objective (`evaluateClassification`) | `ExerciseRenderer.test.tsx`, `flows.spec.ts` |
| `follow-up-choice` | 19 | Objective (`evaluateFollowUpChoice`) | `phaseA23EducationalQuality.test.tsx`, `flows.spec.ts` |
| `detail-identification` | 12 | Interactive highlight (`selfAssessed: true`) | `ExerciseRenderer.tsx`, `flows.spec.ts` |
| `open-ended` | 31 | Free-text + self-check (`selfAssessed: true`) | `ExerciseRenderer.test.tsx`, `flows.spec.ts` |
| `rapid-fire` | 10 | Timed free-text + self-check (`selfAssessed: true`) | `ExerciseRenderer.tsx`, `flows.spec.ts` |
| `branching-conversation` | 11 | Multi-turn interactive (`selfAssessed: true`) | `flows.spec.ts` |
| `question-transform` | 4 | Free-text rewrite (`selfAssessed: true`) | `ModuleExerciseViews.tsx`, `flows.spec.ts` |
| `conversation-balance` | 3 | Objective (`evaluateConversationBalance`) | `ModuleExerciseViews.tsx`, `flows.spec.ts` |
| `depth-explorer` | 2 | Free-text depth (`selfAssessed: true`) | `ModuleExerciseViews.tsx`, `flows.spec.ts` |
| `topic-bridge` | 3 | Free-text bridge (`selfAssessed: true`) | `ModuleExerciseViews.tsx`, `flows.spec.ts` |
| `conversation-rescue` | 3 | Objective (`evaluateConversationRescue`) | `ModuleExerciseViews.tsx`, `flows.spec.ts` |
| `message-explorer` | 3 | Interactive cue explorer (`selfAssessed: true`) | `Module02ExerciseViews.tsx`, `flows.spec.ts` |
| `reflection-rewrite` | 3 | Free-text rewrite (`selfAssessed: true`) | `Module02ExerciseViews.tsx`, `flows.spec.ts` |
| `emotion-explorer` | 2 | Interactive emotion check (`selfAssessed: true`) | `Module02ExerciseViews.tsx`, `flows.spec.ts` |
| `perspective-switch` | 2 | Objective (`evaluatePerspectiveSwitch`) | `module02Evaluation.test.ts`, `flows.spec.ts` |
| `support-simulator` | 1 | Objective multi-turn (`evaluateSupportTurn`) | `module02Evaluation.test.ts`, `flows.spec.ts` |
| `social-context` | 1 | Interactive context check (`selfAssessed: true`) | `Module02ExerciseViews.tsx`, `flows.spec.ts` |

---

## 3. Review Scheduling & Multi-Module Integration

All 16 required review scheduling cases (`computeNextReviewState`, `recordExerciseAttempt`, `recoverMissingReviewStates`, controlled timestamps, future vs. overdue, cross-module due counts, legacy `""` cleanup, idempotency, and backup restore recovery) passed in `phaseA3Verification.test.tsx`.

Note on URL query parameters: `PracticeSessionScreen` accepts `filter=mixed | mistakes | saved | <ExerciseType>` (defaulting to `'mixed'` when omitted); unrecognized filter strings are treated as an `ExerciseType` filter and return 0 matches.
