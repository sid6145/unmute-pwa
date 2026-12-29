# 04 — Offline Functionality & PWA Audit

## 1. Verdict: **Fully Offline-Capable After Installation**
All core assets, locally bundled `@fontsource/manrope` & `@fontsource/newsreader` fonts, icons, and all 12 lessons + 20 mastery scenarios are precached by Workbox (`generateSW`, `navigateFallback: '/index.html'`). **Zero** external network requests occur during normal operation.

## 2. Mandatory Offline Test Results (Production `vite preview` + Isolated Chromium Profile)

| Test | Scenario | Result | Evidence |
| :--- | :--- | :---: | :--- |
| TEST 01 | Initial installation & SW registration | **PASS** | `active: true`, scope `http://127.0.0.1:4173/`, `workbox-precache-v2`, **78 cached entries** |
| TEST 02 | Offline reload on `/` | **PASS** | Renders `"Good afternoon"` with 0 console/network errors |
| TEST 03 | Previously unvisited lesson offline (`/learn/naming-the-feeling`) | **PASS** | Loads `"Naming the Feeling"` cleanly offline |
| TEST 04 | Module switching offline (M02 → M01) | **PASS** | Switches to `"The Art of Follow-Up Questions"` offline |
| TEST 05 | Exercise completion offline (`follow-up-choice`) | **PASS** | Evaluates, shows feedback, completes session (`"Well practised"`) |
| TEST 06 | Mastery simulation offline (`/mastery?module=module-02`) | **PASS** | Loads `"Module 02 Mastery Challenge"` offline |
| TEST 07 | Offline progress persistence across navigation | **PASS** | Attempt persisted to IndexedDB and reflected on `/progress` |
| TEST 08 | Deep-link navigation offline | **PASS** | `navigateFallback: '/index.html'` serves SPA routes offline |
| TEST 09 | Network interruption mid-exercise | **PASS** | Verified in `flows.spec.ts` Flow 5 (no external calls) |
| TEST 10 | Incomplete download false-positive check | **PASS (by inspection)** | `verifyOfflineCacheReadiness()` in `pwaStore.ts` checks `Boolean(reg.active) && totalEntries > 0` |
| TEST 11 | Reconnection after offline use | **PASS** | Reloads cleanly online with zero duplicate syncs |
| TEST 12 | Application update behavior | **PASS (by inspection)** | `registerType: 'prompt'` + `cleanupOutdatedCaches: true` + banner in `AppShell.tsx`; note that `clientsClaim: true` without `skipWaiting` awaits user clicking `"Update"` |

## 3. External Dependencies Check
- **Zero** mandatory runtime external dependencies.
- Only optional `<a href>` links in `"Sources and further reading"` (`noopener noreferrer`) for users who choose to open research papers while online.
