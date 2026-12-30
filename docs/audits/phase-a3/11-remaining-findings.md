# 11 — Remaining Findings & Verification Limitations

## 1. Remaining Non-Blocking Findings

| ID | Severity | Description | Status / Recommendation |
| :--- | :---: | :--- | :--- |
| **`EVAL-003`** | P3 | `ExerciseRenderer.tsx` still imports `getConversationalCoaching` from `follow-up-questions/conversationalEnrichment.ts` as a generic fallback for open-ended items without authored `opportunities`/`plausibleReply`. | **Intentionally deferred** — non-blocking polish; relocate helper to `src/engine/` and author explicit `opportunities` on remaining items during Phase B content updates. |

---

## 2. Known Verification Limitations

1. **Physical mobile hardware & native screen readers:** Viewport responsiveness (`320×568`–`1920×1080`), keyboard focus, and `aria-live` attributes were verified in headless Chromium, but physical iOS/Android hardware and VoiceOver/TalkBack were not tested in this Linux environment.
2. **10,000-exercise full Vite bundle build:** Synthetic 10,000-exercise metadata and engine operations were benchmarked in Node (`1,302 KB` raw / `61.3 KB` gzip, `3.10 ms` parse), while browser-level scale testing focused on `10,000` historical IndexedDB attempts (`656 ms` startup).
3. **Extended learner outcome claims:** Automated and simulated learning sessions verify functional usability and clarity, not longitudinal real-world social competence gains.
