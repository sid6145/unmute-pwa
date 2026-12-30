# 07 — Data Integrity, Backup & Privacy Verification

## 1. Dexie Schema & Persistence Integrity

- **Database:** `unmute-db` (`DB_SCHEMA_VERSION = 1`), preserving full backward compatibility with all prior Phase A1/A2 records.
- **Tables Verified:** `preferences`, `lessonProgress`, `activeSession`, `practiceSessions`, `exerciseAttempts`, `reviewState`, `savedExercises`, `challengeProgress`, `reflections`, `dailyActivity`.
- **Review Recovery:** `recoverMissingReviewStates()` uses a fast read-only key pre-check on startup, reconstructs missing `reviewState` rows chronologically from `exerciseAttempts`, removes any legacy `""` key row, and is strictly idempotent (`phaseA3Verification.test.tsx`).

---

## 2. Backup Export, Import & Invalid Input Rejection

Verified in `backup.test.ts`, `flows.spec.ts` (Flow 7), and `phaseA3Verification.test.tsx`:
- Full JSON export/import restores all 9 user-data tables cleanly inside an atomic `'rw'` Dexie transaction and runs `recoverMissingReviewStates()` post-import.
- Invalid JSON, missing `data`, or unsupported `schemaVersion` inputs are rejected by `validateAndPreviewBackup()` before touching `unmute-db`.

---

## 3. Privacy & Defensive Review

- **Zero external telemetry or runtime AI calls:** Verified zero outbound API calls in offline and online Playwright runs.
- **XSS safety:** User-entered text (`userNote`, `whatHappened`, `preferredName`, free-text reflections) is rendered exclusively through React JSX text nodes and MUI `Typography` (no `dangerouslySetInnerHTML`).
