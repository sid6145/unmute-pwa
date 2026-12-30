# 05 — Offline PWA & Sequential Two-Build Service Worker Update Verification

## 1. Production Offline Verification

Verified against production `vite preview` (`113` Workbox precache entries, `1,920.76 KiB`):
- **Initial installation & precache:** Workbox `generateSW` registers and precaches all shell assets, `@fontsource` fonts, 8 lazy route chunks, 12 lazy lesson chunks, and 2 lazy mastery scenario packs.
- **Offline unvisited content:** With `context.setOffline(true)`, previously unvisited Module 02 lessons (`/learn/reading-between-lines`), unvisited Mastery scenarios (`/mastery?module=module-02`), and direct routes (`/practice`, `/progress`, `/reflections`, `/settings`) load and persist with `0` console/page errors.

---

## 2. Sequential Two-Build Service Worker Update Test (Gap Closed)

To close the Phase A2.4 verification gap, an isolated two-build update experiment was executed on `http://127.0.0.1:4199`:

1. **Build A served:** Fresh Chromium context loaded Build A (`meta[name="x-a3-build"]` absent → `"build-a"`), waited for `navigator.serviceWorker.ready`.
2. **Active learning state established:** Completed Lesson `1.1` Stage 1 (`lessonProgress: 1`), saved an exercise (`savedExercises: 1`), and kept an active Practice Session open (`/practice/session?filter=mixed&reps=2&lessonId=follow-up-questions` showing `1 of 2`).
3. **Build B served at same origin:** Switched static server root to an isolated Build B (`<meta name="x-a3-build" content="build-b" />`) and called `reg.update()`.
4. **Waiting & active-session protection:** `reg.waiting` became truthy; the `"Update"` prompt appeared in the UI (`updateBannerVisible: true`) **without** forcibly reloading or discarding the active `1 of 2` practice session (`activeSessionPreserved: true`).
5. **User-triggered activation:** Clicking `"Update"` activated Build B (`buildMarkerB: "build-b"`).
6. **Post-update persistence & offline continuity:** `lessonProgress: 1` and `savedExercises: 1` remained intact in IndexedDB (`unmute-db`); disconnecting network (`setOffline(true)`) and navigating to previously unvisited `/learn/reading-between-lines` succeeded (`"Reading Between the Lines"`), with `0` console or page errors.
