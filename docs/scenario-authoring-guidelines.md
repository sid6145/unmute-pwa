# UNMUTE Scenario Authoring Guidelines

This guide documents the production `MasteryScenario` schema and workflow for authoring multi-turn, 100% offline conversation simulations in UNMUTE.

## 1. Core Design Principles

1. **100% Offline & Deterministic:** All dialogue, state transitions, condition checks, and debrief feedback are pre-authored and evaluated locally with zero runtime LLM/AI calls.
2. **Believable Characters & Consistent Memory:** Track character facts, setting, and boundaries consistently across every branch. Never reference information disclosed only on another branch at a converged node.
3. **No Artificial Relationship Meters:** Do not display numeric "trust +15%" or "likeability" bars. Use boolean/string scenario state only to gate authentic conversational branches.
4. **Recovery & Natural Endings:** One weak choice should normally open a realistic recovery path rather than ending immediately. Honour explicit time or personal boundaries with valid early endings (`respectful-disengagement`).

---

## 2. Production Schema (`src/types/content.ts`)

```ts
export interface MasteryScenario {
  id: string;
  moduleId?: string;
  code: string;
  title: string;
  location: string;
  characterName: string;
  characterSummary: string;
  personality: string;
  availableTime: string;
  startNodeId: string;
  initialState?: Record<string, string | boolean | number>;
  learningObjectives?: string[];
  allowIndependentDraft?: boolean;
  contentVersion?: number;
  nodes: Record<string, MasteryScenarioNode>;
  skillsTested: string[];
  hiddenPerspective?: HiddenPerspectiveReveal;
}
```

### Node Fields (`MasteryScenarioNode`)
- `id`: Must match its key in `nodes`.
- `speaker`: Character name.
- `text`: Character dialogue line.
- `contextEvent` *(optional)*: Subtle narrative cue when circumstances shift (e.g., `"Two colleagues step into the elevator."`).
- `isEnd` *(optional)*: `true` for terminal nodes.
- `endOutcome` *(required when `isEnd: true`)*: Concise summary of how the conversation concluded.
- `endingCategory` *(optional)*: `'meaningful-connection' | 'respectful-disengagement' | 'successful-recovery' | 'appropriate-support' | 'unresolved-respectful' | 'missed-opportunity' | 'boundary-ignored'`.
- `choices` *(required when `isEnd` is falsy)*: Array of 2–3 realistic `MasteryScenarioChoice` options.

### Choice Fields (`MasteryScenarioChoice`)
- `id`: Unique within the node.
- `text`: Natural, everyday phrasing (avoid cartoon villains or telegraphing the "right" answer by length).
- `skillTag`: Observable skill demonstrated or missed (used in debrief).
- `quality`: `'strong' | 'acceptable' | 'missed'`.
- `strengthNote` / `missedNote` / `alternativeText` / `consequenceNote`: Coaching shown **only** in the post-conversation debrief.
- `conditions` *(optional)*: `Array<{ key, equals?, notEquals? }>` evaluated against current `ScenarioState`.
- `stateEffects` *(optional)*: `Array<{ key, value }>` applied when selected.
- `isRecovery` *(optional)*: Marks a choice that repairs rapport or updates an assumption after a correction.
- `isBoundaryRespect` *(optional)*: Marks a choice that honours a time limit, privacy cue, or personal boundary.
- `nextNodeId`: Target node ID in `nodes`.

---

## 3. Complete Minimal Example

```ts
export const EXAMPLE_SCENARIO: MasteryScenario = {
  id: 'm3-example-coffee-chat',
  moduleId: 'module-03',
  code: '3A',
  title: 'The Quiet Corner',
  location: 'Neighbourhood cafe',
  characterName: 'Tara',
  characterSummary: 'Acquaintance from a weekend book club',
  personality: 'Warm, observant, short on time today',
  availableTime: '5 minutes',
  startNodeId: 'n1',
  initialState: { rushed: false },
  skillsTested: ['Curiosity', 'Boundary awareness'],
  nodes: {
    n1: {
      id: 'n1',
      speaker: 'Tara',
      text: 'Hey! Good seeing you—I have about five minutes before my train.',
      choices: [
        {
          id: 'c1',
          text: 'Good seeing you too! How did you find this week’s book chapter?',
          skillTag: 'Focused curiosity',
          quality: 'strong',
          strengthNote: 'Kept the question light and easy to answer in a 5-minute window.',
          nextNodeId: 'n2_open',
        },
        {
          id: 'c2',
          text: 'Oh nice, tell me your whole reading list for the year!',
          skillTag: 'Time blindness',
          quality: 'missed',
          missedNote: 'Asking for a full-year list ignores her 5-minute train window.',
          alternativeText: 'Quick one before your train—how was this week’s chapter?',
          stateEffects: [{ key: 'rushed', value: true }],
          nextNodeId: 'n2_rushed',
        },
      ],
    },
    n2_rushed: {
      id: 'n2_rushed',
      speaker: 'Tara',
      contextEvent: 'Tara glances at the station clock.',
      text: 'Haha, way too long to list before a train!',
      choices: [
        {
          id: 'c2r_1',
          text: 'Fair point! Catch your train—we’ll swap lists at Sunday’s meetup.',
          skillTag: 'Graceful recovery',
          quality: 'strong',
          strengthNote: 'Stepped back immediately and honoured her clock.',
          isRecovery: true,
          isBoundaryRespect: true,
          nextNodeId: 'n3_end',
        },
      ],
    },
    n2_open: {
      id: 'n2_open',
      speaker: 'Tara',
      text: 'Loved the middle chapters! Gotta catch my train now—see you Sunday!',
      choices: [
        {
          id: 'c2o_1',
          text: 'See you Sunday—have a good ride!',
          skillTag: 'Graceful exit',
          quality: 'strong',
          strengthNote: 'Wrapped up warmly right on cue.',
          isBoundaryRespect: true,
          nextNodeId: 'n3_end',
        },
      ],
    },
    n3_end: {
      id: 'n3_end',
      speaker: 'Tara',
      text: 'See you then!',
      isEnd: true,
      endingCategory: 'respectful-disengagement',
      endOutcome: 'Brief, warm exchange that respected Tara’s train schedule.',
    },
  },
};
```

---

## 4. Registration & Validation Checklist

1. Add the scenario pack to `src/content/registry.ts` (`MASTERY_SCENARIOS`) and `src/content/contentLoader.ts` (`MASTERY_LOADERS`).
2. Regenerate lightweight metadata:
   ```bash
   node scripts/generate-curriculum-index.mjs
   ```
3. Run structural validation, unit tests, lint, and production PWA build:
   ```bash
   npm run typecheck && npm run lint && npm test && npm run build
   ```
4. Verify in offline mode (`npm run preview` + Playwright offline test) that the lazy module chunk is precached by Workbox.
