# UNMUTE — Phase B3: Mixed Practice Mode

**Date:** 2026-12-29  
**Objective:** Provide an independent, cross-module Mixed Practice Mode where learners choose how to respond without being tipped off by lesson titles or technique labels upfront.

## Implementation Details
- **Engine (`src/engine/mixedPractice.ts`):** `buildMixedPracticeSession()` reuses Phase B2's `recommendPractice()`. When no `moduleId` is specified and the learner has prior activity, it pools ranked candidates across all registered modules, filters by optional `SkillCategory` and `challengeLevel` (`adaptive | standard | challenging`), and enforces mechanic diversity (`exerciseType` penalty) and cross-module balance.
- **Independent UI (`src/components/ExerciseRenderer.tsx`, `src/features/practice/PracticeSessionScreen.tsx`):** Added `hideContextCues` prop to `ExerciseRenderer` and `mode=mixed` support in `PracticeSessionScreen`. Before submission, lesson/module captions and `contextTag` chips are replaced with neutral `"Mixed practice · Choose your approach"` and `"Independent practice"` labels. On completion, the summary displays encountered skills, structured accuracy, self-assessed counts, and next actions.
- **Entry (`src/features/practice/PracticeScreen.tsx`):** Added the **Mixed practice mode** card with Focus area, Session length (`Quick (4)`, `Standard (6)`, `Extended (10)`), and Challenge level (`Adaptive`, `Introductory`, `Challenging`).

## Data-Model & Verification
- Added `'mixed' | 'daily'` to `ActiveSessionRecord.mode` and `PracticeSessionRecord.mode` in `src/types/persistence.ts` (backward-compatible with `DB_SCHEMA_VERSION = 1`).
- Verified in `phaseB345Master.test.tsx` (cross-module pooling, mechanic variety, new-learner gating) and offline Chromium (`b6-practice-mixed.png`).
