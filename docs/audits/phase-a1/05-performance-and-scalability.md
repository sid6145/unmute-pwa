# 05 — Performance, Memory & Scalability Audit

## 1. Test Environment
- **Runtime:** Linux x86_64, Google Chrome (headless via Playwright `1.50.0`), `vite preview --port 4173`, viewport `390×844`
- **Runs:** 3 cold-cache runs + 3 warm-cache runs; 30-cycle navigation memory test

## 2. Production Build & Startup Measurements
- **Bundle Size (`vite build`):**
  - `dist/assets/index-*.js`: **1,003.12 KB** raw (**305.14 KB** gzipped) — **exceeds 300 KB compressed budget** (`PERF-001`)
  - `dist/assets/index-*.css`: **39.69 KB** raw (**18.78 KB** gzipped)
  - Total precache: **83 entries (1,778.40 KiB)** (mostly `@fontsource/manrope` & `@fontsource/newsreader` woff/woff2 subsets)
- **Measured Startup (3 runs, median):**
  - **Cold:** Wall `715 ms`, FCP `204 ms`, Load `87 ms`, DOM nodes `138`, JS Heap `9.22 MB`
  - **Warm (SW cached):** Wall `622 ms`, FCP `124 ms`, Load `51 ms`, DOM nodes `138`, JS Heap `11.36 MB`
  - *Note:* Lab measurements on desktop Chromium; physical low-end mobile devices will have higher parse/eval times.

## 3. Memory & Resource Management (30 Navigation Cycles)
- Cycle 1 (`/`): `138` DOM nodes, `11.17 MB` JS heap
- Cycle 15 (`/practice`): `230` DOM nodes, `72.14 MB` JS heap
- Cycle 30 (`/settings`): `165` DOM nodes, `56.08 MB` JS heap (dropped after GC; no unbounded DOM growth or detached-listener leak observed)

## 4. Scalability Simulation (Isolated Node Benchmarks)
| Scenario | Raw Size | Gzip Size | `JSON.parse` | `selectExercises` | Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| A: Current (126 ex, 12 lessons) | 255.8 KB | 74.8 KB | 2.29 ms | 6.07 ms | Actual registry bundle |
| B: 8 modules / 48 lessons (~600 ex) | 591.8 KB | 167.2 KB | 1.63 ms | 0.39 ms | Synthetic projection |
| C: 1,000 exercises | 984.7 KB | 282.0 KB | 2.82 ms | 0.90 ms | Synthetic projection |
| D: 5,000 exercises | 4,866.0 KB | 1,385.5 KB | 18.45 ms | 2.32 ms | Synthetic projection |
| E: 10,000 exercises | 9,728.9 KB | 2,773.3 KB | 47.61 ms | 4.96 ms | **2.77 MB gzip** if statically bundled |
| F: 10,000 stored attempts | 2,004.8 KB | — | — | 1.55 ms (sort+stats) | Actual `useTrainingData` runs 8 `toArray()` queries per hook |

## 5. Bottleneck Analysis
1. **First bottleneck:** Static imports in `src/content/registry.ts` (`PERF-001`). At 10,000 exercises, a single monolithic JS bundle would add ~2.8 MB gzipped (~9.7 MB raw) to initial parse/compile. **Smallest fix:** Lazy-load lesson exercise arrays by `lessonId` via dynamic `import()` while keeping lightweight `MODULES` + lesson metadata (~15 KB) in the entry chunk, and keep Workbox precaching all chunks for 100% offline availability.
2. **Second bottleneck:** `useTrainingData()` loading all `exerciseAttempts` via `toArray()` on every screen (`ARCH-003`). At 10,000+ attempts, maintaining summary counters or scoping queries per screen avoids unnecessary array cloning/sorting.
