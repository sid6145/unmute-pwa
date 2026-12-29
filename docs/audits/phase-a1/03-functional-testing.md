# 03 — Functional & Regression Testing Report

## 1. Automated Suite Baseline (Verified 2026-12-28)
- `npm run typecheck` (`tsc -b --noEmit`): **PASS** (0 errors)
- `npm run lint` (`eslint src --max-warnings=0`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (6 files, 39 tests)
- `npm run build` (`tsc -b && vite build`): **PASS** (83 precache entries, 1 warning on >500 KB chunk)
- `npm run test:e2e` (`playwright test`): **PASS** (8/8 Chromium specs)

## 2. User Journey Verification Summary (38 Journeys)
- **Verified Passing (via Playwright E2E + Audit Script):**
  - New user 30s hook on Today (`01`), starting Lesson `1.1` (`02`), completing objective/open-ended/branching exercises (`03–09`, `19`), opening hints (`07`), retrying via Compare/Refine (`08`), refreshing mid-lesson/mid-session (`13–15`), completing a lesson & switching to Module 02 (`16–18`), Mastery Challenge (`22–24`), Progress & Reflections (`25–26`), Offline disconnect/practice/reconnect (`27–29`), direct internal route navigation (`36`), backup export/import & invalid JSON rejection.
- **Confirmed Defects Found:**
  - `DATA-001` (P1): `reviewState` overwrites key `''` on every first attempt, breaking spaced-repetition due counts (`0` always).
  - `FUNC-001` (P2): Cold load of `/practice/session?filter=mistakes` or `filter=saved` evaluates `selectExercises` before Dexie `useLiveQuery` resolves, yielding 0 exercises.
  - `DATA-002` (P2): `MasteryScreen` `completedIds` resets on reload/navigation because it is stored only in `useState`.
  - `FUNC-002` (P2): `ReflectionsScreen` dropdown & save hardcode `lesson.challenges` (`1.1`) and `lessonId: 'follow-up-questions'`, breaking reflection creation for Module 02 / Lessons `1.2–1.6`.
  - `FUNC-003` (P2): `PracticeSessionScreen` `completePracticeSession` hardcodes `lessonId: lesson.id` (`1.1`) regardless of `lessonIdParam`.
- **Not Tested / Environmental Limitations:** Physical device orientation/rotation (`33`), multi-tab concurrent IndexedDB writes (`35`), and forced React ErrorBoundary crash (`38`, no ErrorBoundary exists in `App.tsx`).
