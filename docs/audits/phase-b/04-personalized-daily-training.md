# UNMUTE — Phase B4: Personalized Daily Training

**Date:** 2026-12-29  
**Objective:** Automatically assemble a calm, personalized daily training plan on `TodayScreen` using B1 skill analytics, B2 recommendations, and B3 independent session infrastructure.

## Implementation Details
- **Planner (`src/engine/dailyPlanner.ts`):** `buildDailyTrainingPlan()` maps duration preferences (`5 | 10 | 15 | 20` min → `3 | 5 | 7 | 9` activities, default `10` min) using `getLocalDateKey()` for local calendar day semantics. It selects an approachable warm-up, caps due reviews per session (`ceil(count / 2)`) so overdue backlogs never overwhelm, and includes focus/new-application/independent-challenge items.
- **Plan Stability & Persistence (`src/types/persistence.ts`, `src/features/practice/PracticeSessionScreen.tsx`):** `DailyTrainingPlan` and `preferredDailyMinutes` are stored optionally on `UserPreferences` (`unmute-db` v1, automatically included in JSON backups). Same-day `in-progress` or `completed` plans remain frozen across re-renders and duration tweaks, and roll over cleanly after local midnight.
- **Today Integration (`src/features/today/TodayScreen.tsx`):** Renders **Today's training** with duration chips, focus skills, returning-learner welcome (`isReturningAfterBreak`, `>= 3` inactive days), and `"Start today's training"` / `"Resume today's training"` actions.

## Verification
- Verified in `phaseB345Master.test.tsx` (local-date rollover, active plan preservation, returning-learner detection) and offline Chromium (`b6-today-daily.png`).
