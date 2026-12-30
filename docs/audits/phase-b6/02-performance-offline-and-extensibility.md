# 02 — Performance, Offline, Memory & Future Module Extensibility

## 1. Production Bundle & Runtime Metrics
- **Initial JS entry (`index-*.js`):** `728.26 KB` raw / **`223.05 KB` gzip** (`+7.68 KB` gzip vs A3 `215.37 KB`, comfortably within `< 300 KB` budget).
- **Lazy-loaded route chunks:** `Today` eager; `PracticeScreen` (`4.47 KB` gzip), `ProgressScreen` (`3.60 KB` gzip), `ChallengesScreen` (`1.59 KB` gzip), `PracticeSessionScreen` (`15.90 KB` gzip), `MasteryScreen` (`5.83 KB` gzip), `LearnScreen` (`4.55 KB` gzip), `SettingsScreen` (`7.19 KB` gzip).
- **Workbox Precache:** `114` entries (`1,980.79 KiB`).
- **Offline Verification:** All 6 core routes (`/`, `/practice`, `/progress`, `/challenges`, `/learn/reading-between-lines`, `/mastery?module=module-02`) verified offline with `0` console/page errors.
- **30-Cycle SPA Memory (with CDP GC):** Cycle 1 (`206` DOM, `7.60 MB`) → Cycle 15 (`619` DOM, `11.00 MB`) → Cycle 30 (`328` DOM, `10.24 MB`).

## 2. How to Add Future Modules (Module 03–08)
1. Author lesson folder(s) under `src/content/lessons/<lesson-id>/` and mastery scenario pack(s).
2. Register new `SkillDefinition`s in `src/content/skills.ts` (if introducing new skills) and map lessons/exercises/scenarios in `skillMappings.ts` or inline (`skillIds`, `skillAssociations`).
3. Register the module, lessons, and mastery scenarios in `src/content/registry.ts` and `src/content/contentLoader.ts`.
4. Run `node scripts/generate-curriculum-index.mjs` and `npm run typecheck && npm test && npm run build`.
   All B1–B5 systems (`skillAnalytics`, `adaptiveLearning`, `mixedPractice`, `dailyPlanner`, `engagement`, `ProgressScreen`, `TodayScreen`, `PracticeScreen`, `ChallengesScreen`) discover new modules automatically with zero UI rewrites.
