# 03 — Educational Quality, Evaluation & Fact-Checking Verification

## 1. MCQ Shortcut Resistance Benchmark (29 Decision Points)

Independently computed across all 29 MCQ decision points (`follow-up-choice`, `conversation-balance`, `conversation-rescue`, `perspective-switch`, and both `support-simulator` turns) using 10 deterministic shuffle seeds:

| Strategy | Phase A1 | Phase A2.3 | Phase A3 (Verified) | Random Baseline |
| :--- | ---: | ---: | ---: | ---: |
| First-option shortcut (stored) | 77.8% | 31.0% | **31.0%** | 31.3% |
| First-option shortcut (shuffled avg) | — | 33.8% (5 seeds) | **30.7%** (10 seeds) | 31.3% |
| Last-option shortcut (stored) | — | 27.6% | **27.6%** | 31.3% |
| Last-option shortcut (shuffled avg) | — | 33.8% (5 seeds) | **31.0%** (10 seeds) | 31.3% |
| Longest-option shortcut (strict) | 81.5% | 51.7% | **51.7%** | 31.3% |
| Shortest-option shortcut (strict) | — | 10.3% | **10.3%** | 31.3% |
| Items >1.35x distractor length | 14+ | 0 | **0** | — |
| Question-mark cue (mixed items, n=17) | — | 89.5%+ | **94.1%** (16/17) | — |

The question-mark cue in mixed items reflects the explicit learning objective of question-craft lessons (`1.1`, `1.2`, `1.4`, `1.6`), while `cb-03` explicitly trains responding *without* a question mark.

---

## 2. Free-Text & Self-Assessment Honesty

- All 12 lessons define 3–4 lesson-specific `evaluationCriteria` items (`phaseA3Verification.test.tsx`).
- `OpenEndedOrRapidView` explicitly states: `"Personal reflection only — your typed response is never auto-graded."`
- No keyword, length, or question-mark heuristics award objective scores to arbitrary free-text input.

---

## 3. Research & Empirical Consistency

- All 14 primary empirical claims in `docs/research/` remain intact and aligned with Phase A1 fact-checking (`08-research-fact-checking.md`).
- Zero new empirical statistics or unverified citations were added during Phase A2.3–A2.5.
- Authoring standards (`docs/content-authoring-guidelines.md`) and `auditCurriculumQuality()` (`0` warnings) enforce ongoing educational quality.
