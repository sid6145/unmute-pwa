# 01 — Phase A & Phase B Regression Matrices

## 1. Phase A Foundation & Finding Closure
All 14 resolved Phase A1 findings (`DATA-001`, `CONTENT-001`, `ARCH-001`, `EDU-001`, `PERF-001`, `DATA-002`, `FUNC-001`, `FUNC-002`, `FUNC-003`, `EVAL-002`, `SIM-001`, `ARCH-002`, `UX-001`, `A11Y-001`) remain **Resolved and verified** after B1–B5 changes. `EVAL-003` (P3 generic `getConversationalCoaching` fallback) remains intentionally deferred.

## 2. Phase B1–B5 Verification Matrix

| Phase | Verified Capabilities | Automated Evidence | Browser / Offline Evidence |
| :--- | :--- | :--- | :--- |
| **B1** | 12 canonical skills, 126 exercise mappings, 20 mastery mappings, evidence separation, `ProgressScreen` skill map | `phaseB1SkillAnalytics.test.tsx` (7 tests) | `b1-progress-skills.png`, 10k-attempt `/progress` in 207 ms |
| **B2** | Eligibility, 7 priority categories, diversity, recent-repeat penalty, assisted/partial/early-repeat review rules | `phaseB2AdaptiveLearning.test.tsx` (4 tests) | `b2-practice-recommended.png`, offline `?ids=` session |
| **B3** | Cross-module pooling, mechanic variety, hidden cues (`hideContextCues`), independent summary | `phaseB345Master.test.tsx` (2 tests) | `b6-practice-mixed.png`, `"Independent practice"` verified |
| **B4** | Duration prefs (`5/10/15/20`m), local-date rollover, frozen active plans, returning-learner welcome | `phaseB345Master.test.tsx` (2 tests) | `b6-today-daily.png`, `"5 min"` → `"3 activities"`, offline daily session |
| **B5** | Streaks without empty-day inflation, weekly summary, 7 curated milestones, mission recommendations | `phaseB345Master.test.tsx` (1 test) | `b6-progress-b5.png`, `/challenges` suggested missions |
