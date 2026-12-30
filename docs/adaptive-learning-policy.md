# UNMUTE Adaptive Learning & Review Scheduling Policy

This document describes the deterministic recommendation and review-scheduling policy implemented in `src/engine/adaptiveLearning.ts` and `src/engine/reviewSchedule.ts`.

## 1. Inputs & Architecture
`recommendPractice(input)` is a pure function consuming:
- Lightweight curriculum metadata (`DEFAULT_CURRICULUM_INDEX`)
- `curriculumProgression` (`buildCurriculumProgression`)
- `skillSummaries` (`buildSkillPracticeSummaries` from Phase B1)
- `attempts` (`ExerciseAttemptRecord[]`), `reviewStates`, `incorrectIds`
- Optional `moduleId` / `lessonId` scope, `count` (clamped `1..20`), `excludeIds`, `policy`, and injected `now` timestamp.

No database writes occur during recommendation calculation.

## 2. Candidate Eligibility (`getEligibleExercises`)
- Filters by `moduleId` and `lessonId` when specified, and excludes invalid or `excludeIds` items.
- For **new learners** (`attempts.length === 0`, no `reviewStates`, `completedLessonsCount === 0`) without an explicit scope, restricts candidates to `startedLessonIds` (i.e., `focusLesson` / Lesson `1.1`) so beginners are not thrown into advanced Module 02 exercises.
- Any lesson with `lessonProgress`, `attempts`, or existing `reviewStates` is eligible.

## 3. Priority Categories & Scoring
Each eligible exercise is evaluated against 7 ordered categories (highest applicable base score wins, while all matching reasons are recorded):

1. **`due-review` (`1000` + up to `120` overdue-day bonus + `60` if incorrect/difficult):** Exercises with `reviewState.nextReviewAt <= now`.
2. **`recurring-difficulty` (`840` for missed/difficult item; `810` for unseen item in a struggling skill):** Triggered when `incorrectIds.has(ex.id)`, `difficultCount > 0`, or the primary skill has `structuredIncorrectCount >= 2` or `markedDifficultCount > 0` (never from a single isolated error on another exercise).
3. **`limited-coverage` (`700` + `35` for `structured-assessment` when `distinctStructuredExercises < 2`):** Skills with `evidenceStatus === 'limited-evidence'` (or `'not-practised'` in an active lesson).
4. **`unfamiliar-application` (`580`):** Unseen (`seenCount === 0`) exercises for a skill the learner has already encountered.
5. **`recent-learning` (`520` for new learners; `460` for active lessons updated within 7 days):** Reinforces recently studied lessons.
6. **`appropriate-challenge` (`360`):** Unseen `'challenging'` exercises for skills with `evidenceStatus === 'consistent-in-practice'` (`>= 3` distinct units, `>= 2` distinct structured checks, `>= 75%` structured accuracy). When a skill is not yet consistent, `'standard'` exercises receive `+40`; for new learners, `'challenging'` exercises receive `-120`.
7. **`maintenance` (`200` + bounded `daysSinceLastPractised`):** Keeps steady skills fresh.

## 4. Recent-Practice Penalty & Diversity Constraints
- Exercises in the most recent `recentWindowCount` (`5`) distinct attempts receive `-500` (unless genuinely due for review or the eligible pool is `<= targetCount`).
- Greedy batch selection applies diversity penalties for already-picked primary skill (`-80`), `exerciseType` (`-40`), and `contextTag` (`-30`), degrading gracefully on small pools.
- **Deterministic tie-breaking:** `effectivePriority desc` → `lastPractisedAt asc` → `exerciseId asc`.

## 5. Review Scheduling Rules (`src/engine/reviewSchedule.ts`)
- Intervals: `DEFAULT_REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30]`.
- Incorrect objective (`isObjective && isCorrect === false`): resets to index `0` (`1` day), `incorrectCount += 1`.
- Marked difficult: steps back `max(0, prevIndex - 1)`, `difficultCount += 1`.
- Assisted (`assisted === true`): holds current interval (`0` on first attempt).
- Partially effective (`isObjective && isCorrect === null`): holds current interval without penalty.
- Early same-day repeat (`now < nextReviewAt && now - lastPractisedAt < 1 day`): holds current interval.
- Self-assessed (`!isObjective`): advances conservatively up to index `2` (`7` days).
- Skips, abandoned sessions, opening without submitting, and alternative-dialogue previews do **not** update `reviewState`.
- `getReviewBacklogSummary(reviewStates, sessionLimit, now)` separates `totalDueCount`, `selectedForSessionCount`, and `remainingDueCount`.

## 6. Phase B3 & B4 Integration Contracts
- **B3 (Mixed Practice Mode):** Call `recommendPractice({ curriculum: DEFAULT_CURRICULUM_INDEX, ... })` without `moduleId`/`lessonId` to assemble cross-module sessions, passing `selectedIds` to `/practice/session?ids=...`.
- **B4 (Daily Training Planner):** Use `getReviewBacklogSummary()` + `recommendPractice()` with `excludeIds` to cap daily review load and blend due reviews, limited-coverage skills, and unfamiliar scenarios.
