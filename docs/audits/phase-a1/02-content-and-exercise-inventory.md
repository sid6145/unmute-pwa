# 02 — Content & Exercise Inventory

## 1. Quantitative Content Inventory (Verified via Registry Bundle)

**Totals:** 2 Modules, 12 Instructional Lessons, 34 Theory Stages, 126 Exercises (across 17 types), 18 Real-World Challenges, 28 Source References, 20 Mastery Scenarios (255.8 KB raw JSON).

| Lesson | ID | Stages | Exercises | Challenges | Worked Ex. | Counterex. | Sources | Criteria | Thresholds (`theory / obj / open`) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1.1 | `follow-up-questions` | 5 | 76 | 5 | 0 | 0 | 4 | 0 | `5 / 10 / 5` (Reachable) |
| 1.2 | `power-of-curiosity` | 3 | 9 | 2 | 3 | 2 | 2 | 5 | `3 / 4 / 3` (Obj: 2+1? Reachable only via repeat) |
| 1.3 | `interview-trap` | 2 | 5 | 2 | 2 | 2 | 2 | 5 | **`3 / 4 / 2` (UNREACHABLE: 2 stages < 3)** |
| 1.4 | `going-deeper` | 2 | 5 | 1 | 2 | 2 | 2 | 5 | **`3 / 3 / 2` (UNREACHABLE: 2 stages < 3)** |
| 1.5 | `connecting-the-dots` | 2 | 5 | 1 | 2 | 1 | 2 | 5 | `2 / 2 / 3` (Obj: 1 total; Open: 0 `open-ended`) |
| 1.6 | `saving-dying-conversation` | 2 | 4 | 1 | 2 | 1 | 2 | 5 | `2 / 3 / 1` (Reachable) |
| 2.1 | `reading-between-lines` | 3 | 5 | 1 | 2 | 1 | 3 | 4 | **`3 / 3 / 2` (0 objective exercises exist)** |
| 2.2 | `making-people-feel-heard` | 3 | 4 | 1 | 2 | 1 | 3 | 4 | **`3 / 3 / 2` (0 objective, 0 `open-ended`)** |
| 2.3 | `naming-the-feeling` | 3 | 4 | 1 | 1 | 1 | 2 | 4 | **`3 / 3 / 2` (0 objective exercises exist)** |
| 2.4 | `validation-without-agreement` | 3 | 3 | 1 | 1 | 1 | 2 | 4 | `3 / 3 / 2` (2 objective, 1 `open-ended`) |
| 2.5 | `stop-trying-to-fix` | 3 | 3 | 1 | 2 | 1 | 2 | 4 | `3 / 3 / 2` (1 objective, 1 `open-ended`) |
| 2.6 | `reading-the-room` | 3 | 3 | 1 | 1 | 1 | 2 | 4 | **`3 / 3 / 2` (0 objective, 1 `open-ended`)** |

## 2. Module 01 & Module 02 Completeness Assessment
- **Module 01 (Conversational Flow):** Lessons `1.1–1.6` + `1.7` Mastery (8 scenarios) are implemented and playable. However, `1.3` and `1.4` have unreachable theory thresholds, `1.2–1.6` have compact exercise banks (4–9 items vs. `1.1`'s 76), and 5 of 8 mastery scenarios (`D–H`) are single-turn (depth 1).
- **Module 02 (Emotional Intelligence & Listening):** Lessons `2.1–2.6` + `2.7` Mastery (12 scenarios with Hidden Perspective) are implemented and playable. However, `2.1–2.6` have compact banks (3–5 items each), `2.1–2.3` and `2.6` have 0 objective exercises despite `guidedObjectiveAttemptsRequired: 3`, and 9 of 12 mastery scenarios (`2C–2H`, `2J–2L`) are single-turn (depth 1).

## 3. Conceptual Dry Run: Adding a Module 03 Lesson
To add a hypothetical Lesson `3.1` using existing exercise types:
1. **Create content folder:** `src/content/lessons/<lesson-id>/lesson.ts` (1 file).
2. **Register in `src/content/registry.ts`:** Add `MODULE_03` to `MODULES` and lesson to `LESSONS` (1 file).
3. **Required UI/Engine edits due to current coupling:**
   - `src/features/mastery/MasteryScreen.tsx` (line 29): Currently hardcodes `module-02` vs `module-01`.
   - `src/features/learn/LearnScreen.tsx` (line 217): Hardcodes `'2.7' : '1.7'` mastery chip label.
   - `src/features/practice/PracticeScreen.tsx` (lines 157, 213, 224): Hardcodes `"Module 01"` & `"1.7 Mastery Challenge"`.
   - `src/app/useTrainingData.ts` & `TodayScreen.tsx` & `ProgressScreen.tsx`: Hardcoded to Lesson `1.1`.
   - *Conclusion:* Content authoring is clean, but app shell/screens are not yet module-agnostic.
