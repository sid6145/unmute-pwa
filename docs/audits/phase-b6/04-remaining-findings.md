# 04 — Remaining Findings & Known Limitations

1. **`EVAL-003` (P3 — Intentionally deferred):** `ExerciseRenderer.tsx` retains `getConversationalCoaching` fallback for open-ended items lacking authored `opportunities`.
2. **Hint-level `assisted` UI wiring:** `ExerciseAttemptRecord.assisted` is supported by `skillAnalytics.ts` and `reviewSchedule.ts`, though UI components do not yet set `assisted: true` on hint-assisted submissions.
3. **Physical device & screen reader testing:** Responsive layouts (`320×568`–`1920×1080`) and ARIA attributes were verified in headless Chromium; physical iOS/Android hardware and VoiceOver/TalkBack were not tested in this Linux environment.
