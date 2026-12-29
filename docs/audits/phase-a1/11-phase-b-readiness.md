# 11 — Phase B (Adaptive Learning & Mixed Practice) Readiness

## 1. Current Readiness Verdict
The **core architecture** (Dexie `unmute-db`, `selectExercises`, `ExerciseRenderer`) is well-positioned for Phase B, **after** Phase A2 resolves `DATA-001` (`reviewState` bug), `ARCH-001` (`1.1` hardcoding), and `CONTENT-001` (unreachable thresholds).

## 2. Schema & Metadata Gap Analysis

| Requirement for Phase B | Current State | Gap |
| :--- | :--- | :--- |
| Multi-skill tagging per exercise | `Exercise` has `lessonId` & `contextTag` only | Add optional `skillIds?: string[]` to `BaseExercise` |
| Attempt-level skill & mode tracking | `ExerciseAttemptRecord` lacks `lessonId`, `moduleId`, `skillIds`, `hintUsed`, `isRetry`, `mode` | Extend `ExerciseAttemptRecord` (additive fields, backward-compatible with Dexie v1) |
| Content versioning on attempts | Only `LessonProgressRecord` stores `contentVersion` | Add `contentVersion?: string` to `ExerciseAttemptRecord` |
| Cross-module Mixed Practice without revealing lesson | `PracticeSessionScreen` hides lesson title in `ExerciseRenderer`, but `PracticeScreen` mode labels show `(1.2)`, `(2.1)` | Decouple mode labels from lesson numbers in Mixed Practice |
| Spaced repetition scheduling | `computeNextReviewState` writes `exerciseId: ''` (`DATA-001`) | Fix `exerciseId` propagation in `reviewSchedule.ts` & `trainingRepo.ts` |

## 3. Mixed Practice Readiness
`selectExercises()` in `src/engine/exerciseSelection.ts` already accepts any `Exercise[]` pool across modules and prioritizes:
1. Incorrect objective exercises
2. Marked difficult
3. Due for review
4. Unseen
5. Least recently practised

Once `DATA-001` and `FUNC-001` are fixed and `skillIds` are added to `BaseExercise` + `ExerciseAttemptRecord`, cross-module Mixed Practice and weak-skill recommendations can be built without rewriting `ExerciseRenderer` or `unmute-db`.
