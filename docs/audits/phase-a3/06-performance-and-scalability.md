# 06 — Performance, Memory & Scalability Verification

## 1. Production Bundle & Browser Performance (vs. Phase A2.4)

Measured on Linux x86_64, Google Chrome (headless via Playwright), `vite preview`, viewport `390×844` (median of 3 runs):

| Metric | Phase A1 | Phase A2.4 | Phase A3 (Verified) |
| :--- | ---: | ---: | ---: |
| Initial raw JS (`index-*.js`) | 1,003.12 KB | 668.48 KB | **684.81 KB** |
| Initial gzipped JS (`index-*.js`) | 305.14 KB | 210.26 KB | **215.37 KB** (`< 300 KB` budget) |
| Cold FCP | 204 ms | 204 ms | **196 ms** |
| Cold startup wall time | — | — | **746 ms** |
| Warm FCP | 124 ms | 196 ms | **136 ms** |
| Warm startup wall time | — | — | **636 ms** |
| Offline FCP | — | 196 ms | **112 ms** |
| Offline startup wall time | — | 735 ms | **137 ms** |
| Lesson opening (`/learn/reading-between-lines`) | — | 243 ms | **167 ms** |
| Practice initialization (`?filter=mixed&reps=5`) | — | 144 ms | **128 ms** |
| Mastery opening (`/mastery?module=module-02`) | — | — | **137 ms** |
| Workbox precache | 78 entries | 113 (1,868.59 KiB) | **113 entries (1,920.76 KiB)** |

**Architectural lazy-loading checks:** All 12 lesson payloads, both mastery scenario packs, and 8 secondary routes remain outside the initial entry chunk (`curriculumIndex.ts` metadata only; `0` heavy payload fields).

---

## 2. 30-Cycle SPA Memory & DOM Stability

30-cycle SPA navigation across `Today`, `Learn`, `Practice`, and `Progress` with explicit CDP `HeapProfiler.collectGarbage`:
- **Cycle 1:** `206` DOM nodes, `6.76 MB` JS heap
- **Cycle 15:** `263` DOM nodes, `8.14 MB` JS heap
- **Cycle 30:** `252` DOM nodes, `8.87 MB` JS heap

DOM node count remained flat and JS heap stabilized at `8.87 MB` after GC (no unbounded listener, timer, or detached-DOM leak).

---

## 3. Scalability Benchmarks (Node & Browser)

### Isolated Node Benchmarks (Synthetic Metadata & Engine)
| Dataset | Raw / Gzip Metadata | `JSON.parse` | `selectExercises` | `buildCurriculumProgression` |
| :--- | ---: | ---: | ---: | ---: |
| A: Current (126 ex, 12 lessons) | 61.6 KB / 15.8 KB | 0.22 ms | 0.11 ms | 0.55 ms |
| B: 8 modules / 48 lessons (624 ex) | 99.9 KB / 6.4 KB | 0.45 ms | 0.04 ms | 0.95 ms |
| C: 1,000 exercises (48 lessons) | 147.8 KB / 9.0 KB | 0.35 ms | 0.07 ms | 0.57 ms |
| D: 10,000 exercises (48 lessons) | 1,302.0 KB / 61.3 KB | 3.10 ms | 0.67 ms | 2.41 ms |
| E: 10,000 historical attempts | 61.6 KB / 15.8 KB | 0.18 ms | 0.01 ms | 6.35 ms |

### Browser 10,000-Attempt IndexedDB Benchmark
- Pre-populated `unmute-db` with `10,000` `exerciseAttempts` and `15` `reviewState` records in headless Chromium:
  - Cold reload + Dexie hydration + `recoverMissingReviewStates()` + `TodayScreen` render: **656 ms**
  - `/progress` screen render: **666 ms**
