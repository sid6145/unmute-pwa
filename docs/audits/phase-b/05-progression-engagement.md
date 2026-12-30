# UNMUTE — Phase B5: Progression, Engagement & Real-World Transfer

**Date:** 2026-12-29  
**Objective:** Provide honest consistency tracking, weekly summaries, curated evidence-based milestones, category-grouped skill maps, and voluntary real-world mission recommendations.

## Implementation Details
- **Engagement Engine (`src/engine/engagement.ts`):**
  - `computeConsistencySummary()`: Derives `activeDaysCount`, `currentStreakDays`, and `longestStreakDays` strictly from `dailyActivity` records with actual activity (`repetitions > 0 || sessionsCompleted > 0 || realWorldAttempts > 0`).
  - `buildWeeklySummary()`: Summarizes the last 7 local days factually without fabricating trends or psychological claims.
  - `evaluateCuratedAchievements()`: Evaluates 7 idempotent milestones (`The First Conversation`, `Curious Mind`, `The Good Listener`, `Beyond the Lesson`, `Conversation Explorer`, `Consistent Practice`, `Into the Real World`) from durable history.
  - `recommendMissions()`: Ranks the 18 voluntary real-world missions in `ChallengesScreen` using B1 skill evidence.
  - `groupSkillsByCategory()`: Groups skills dynamically by `SkillCategory` for a future-extensible Skill Map.
- **UI Integration (`src/features/progress/ProgressScreen.tsx`, `src/features/challenges/ChallengesScreen.tsx`):** Integrated **Consistency & weekly summary**, **Curated Milestones**, category-grouped **Skill practice evidence**, and **Suggested for your current practice** missions.

## Verification
- Verified in `phaseB345Master.test.tsx` and offline Chromium (`b6-progress-b5.png`).
