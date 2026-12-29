# 06 — Storage, Data Integrity & Privacy Audit

## 1. Storage Inventory

| Store / Key | Engine | Data | Read Freq | Write Freq | Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `unmute-db.preferences` | IndexedDB | User name, theme, reducedMotion, reps, timer, lowEnergy | Startup / live | Settings / Today | Low |
| `unmute-db.lessonProgress` | IndexedDB | Per-lesson state, completedStageIds, version | Live | Theory stage nav | Low |
| `unmute-db.activeSession` | IndexedDB | Current resumable queue & index (`id='current'`) | Session / Today | Per exercise | Low |
| `unmute-db.practiceSessions` | IndexedDB | Completed session summaries | Live | Session end | Low |
| `unmute-db.exerciseAttempts` | IndexedDB | Individual attempt records & optional `userNote` | Live (`toArray`) | Per exercise | Medium (grows unbounded; `PracticeSessionScreen` hardcodes `lessonId` on session) |
| `unmute-db.reviewState` | IndexedDB | Spaced-repetition interval & counts | Live | Per attempt | **HIGH (`DATA-001`: writes `exerciseId: ''` on first attempt!)** |
| `unmute-db.savedExercises` | IndexedDB | Bookmarked exercise IDs | Live | Bookmark toggle | Low |
| `unmute-db.challengeProgress` | IndexedDB | Real-world mission status & private notes | Live | Status / `onBlur` | Low |
| `unmute-db.reflections` | IndexedDB | Real-world reflection logs | Live | Save / Delete | Medium (`ReflectionsScreen` hardcodes `lessonId: 'follow-up-questions'`) |
| `unmute-db.dailyActivity` | IndexedDB | Per-day counts (`YYYY-MM-DD`) | Live | Per attempt/session | Low |
| `localStorage['unmute-theme']` | localStorage | `'light' \| 'dark' \| 'system'` FOUC hint | Startup | Theme change | Low |
| `workbox-precache-v2-*` | Cache Storage | 78 precached static assets | Every load | SW install/update | Low |

## 2. Critical Data Integrity Findings
- **`DATA-001` (P1 — Confirmed):** In `src/engine/reviewSchedule.ts:41`, `computeNextReviewState` sets `exerciseId: existing?.exerciseId ?? ''`. When `trainingRepo.ts:102-109` records a first-time attempt (`existingReview === undefined`), it puts `{ exerciseId: '', ... }` into `db.reviewState`, overwriting the empty-string key on every first attempt. Spaced repetition (`dueReviewsCount`, `seenCount`, `difficultCount`) is completely non-functional.
- **`DATA-002` (P2 — Confirmed):** `MasteryScreen.tsx:38` stores `completedIds` in ephemeral `useState` instead of deriving it from `db.exerciseAttempts`.
- **Backup/Restore (`src/database/backup.ts`):** Clean transactional export/import with `schemaVersion` validation and atomic `clear()` + `bulkPut()`. Note: `activeSession` is cleared on import (safe), and `unmute-theme` in `localStorage` is not synced on import until next preference update.

## 3. Privacy & Defensive Engineering
- **100% Local:** Zero user responses, reflections, or notes ever leave the browser.
- **XSS Safety:** All user-generated text (`userNote`, `whatHappened`, `preferredName`) is rendered via React JSX text nodes / MUI `Typography` (no `dangerouslySetInnerHTML`, no `eval`).
- **User Controls:** Export JSON backup, import JSON backup with preview, reset learning progress only, and reset all local data are all implemented in `SettingsScreen.tsx`.
