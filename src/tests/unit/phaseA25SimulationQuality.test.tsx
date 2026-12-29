import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { createAppTheme } from '../../theme/createAppTheme';
import { db, ensureDefaultPreferences } from '../../database/db';
import {
  analyzeMasteryScenarioGraph,
  DEFAULT_CURRICULUM,
  validateCurriculum,
  validateMasteryScenarios,
} from '../../content/registry';
import { MODULE_01_MASTERY_SCENARIOS } from '../../content/lessons/module-mastery/scenarios';
import { MODULE_02_MASTERY_SCENARIOS } from '../../content/lessons/module-02-mastery/scenarios';
import {
  applyScenarioStateEffects,
  evaluateMasteryDebrief,
  getAvailableChoices,
  matchesScenarioConditions,
} from '../../engine/masterySimulation';
import { MasteryScreen } from '../../features/mastery/MasteryScreen';
import { AppShell } from '../../app/AppShell';
import type { MasteryScenario } from '../../types/content';

const theme = createAppTheme('light', false);

describe('Phase A2.5 — Simulation Quality, Branching & UX', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
    await ensureDefaultPreferences();
  });

  describe('Conversation graph validation & SIM-001 coverage', () => {
    it('validates all 20 mastery scenarios with zero unreachable nodes or infinite loops', () => {
      const val = validateCurriculum(DEFAULT_CURRICULUM);
      expect(val.errors).toEqual([]);
      expect(val.valid).toBe(true);
      expect(MODULE_01_MASTERY_SCENARIOS).toHaveLength(8);
      expect(MODULE_02_MASTERY_SCENARIOS).toHaveLength(12);
    });

    it('detects unreachable nodes, broken destinations, and trapped cycles', () => {
      const broken: MasteryScenario = {
        id: 'broken-sc',
        moduleId: 'module-01',
        code: 'X',
        title: 'Broken',
        location: 'Test',
        characterName: 'Alex',
        characterSummary: 'Test',
        personality: 'Test',
        availableTime: '2 min',
        startNodeId: 'n1',
        skillsTested: ['Test'],
        nodes: {
          n1: {
            id: 'n1',
            speaker: 'Alex',
            text: 'Hi',
            choices: [
              {
                id: 'c1',
                text: 'Loop',
                skillTag: 'Test',
                quality: 'strong',
                strengthNote: 'Ok',
                nextNodeId: 'n2',
              },
            ],
          },
          n2: {
            id: 'n2',
            speaker: 'Alex',
            text: 'Looping',
            choices: [
              {
                id: 'c2',
                text: 'Back',
                skillTag: 'Test',
                quality: 'strong',
                strengthNote: 'Ok',
                nextNodeId: 'n1',
              },
            ],
          },
          orphan: {
            id: 'orphan',
            speaker: 'Alex',
            text: 'Orphan',
            isEnd: true,
            endOutcome: 'Done',
          },
        },
      };

      const res = validateMasteryScenarios([broken]);
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('unreachable nodes: orphan'))).toBe(true);
      expect(res.errors.some((e) => e.includes('no reachable end nodes'))).toBe(true);
      expect(res.errors.some((e) => e.includes('infinite loop'))).toBe(true);
    });

    it('confirms all 20 scenarios support multi-turn depth (with intentional boundary exits allowed)', () => {
      const all = [...MODULE_01_MASTERY_SCENARIOS, ...MODULE_02_MASTERY_SCENARIOS];
      for (const sc of all) {
        const stats = analyzeMasteryScenarioGraph(sc);
        expect(stats.unreachableNodeIds).toEqual([]);
        expect(stats.reachableEndNodeIds.length).toBeGreaterThanOrEqual(1);
        expect(stats.maxTurnsToEnd).toBeGreaterThanOrEqual(2);
        expect(stats.choiceCount).toBeGreaterThanOrEqual(3);
      }
    });
  });

  describe('Deterministic state, conditions, choice shuffling & debrief', () => {
    it('evaluates conditions and state effects deterministically', () => {
      const state0 = { rapport: 'neutral', asked: false };
      expect(matchesScenarioConditions(state0, [{ key: 'rapport', equals: 'neutral' }])).toBe(true);
      expect(matchesScenarioConditions(state0, [{ key: 'rapport', equals: 'warm' }])).toBe(false);

      const state1 = applyScenarioStateEffects(state0, [
        { key: 'rapport', value: 'warm' },
        { key: 'asked', value: true },
      ]);
      expect(state1).toEqual({ rapport: 'warm', asked: true });
    });

    it('shuffles choices deterministically and preserves stability for the same seed', () => {
      const sc = MODULE_01_MASTERY_SCENARIOS[0];
      const node = sc.nodes[sc.startNodeId];
      const orderA = getAvailableChoices(node, {}, 'seed-alpha').map((c) => c.id);
      const orderB = getAvailableChoices(node, {}, 'seed-alpha').map((c) => c.id);
      expect(orderA).toEqual(orderB);
      expect(new Set(orderA)).toEqual(new Set(node.choices!.map((c) => c.id)));
    });

    it('recognizes recovery and excludes unobserved skills in debrief', () => {
      const sc = MODULE_01_MASTERY_SCENARIOS.find((s) => s.id === 'mastery-h-unavailable')!;
      const n1 = sc.nodes['h1'];
      const n2 = sc.nodes['h2-hurried'];
      const end = sc.nodes['h2-respectful-end'];
      const missedChoice = n1.choices!.find((c) => c.quality === 'missed')!;
      const recoveryChoice = n2.choices!.find((c) => c.isRecovery)!;

      const debrief = evaluateMasteryDebrief(
        sc,
        [
          { nodeId: 'h1', speaker: 'Vikram', text: n1.text },
          { nodeId: 'h1', speaker: 'You', text: missedChoice.text, choice: missedChoice },
          { nodeId: 'h2-hurried', speaker: 'Vikram', text: n2.text, contextEvent: n2.contextEvent },
          { nodeId: 'h2-hurried', speaker: 'You', text: recoveryChoice.text, choice: recoveryChoice },
        ],
        end,
      );

      expect(debrief.hadMissed).toBe(true);
      expect(debrief.adaptationAndRecovery).toContain('Recovery:');
      expect(debrief.observedSkills.map((s) => s.skillTag)).toEqual([
        missedChoice.skillTag,
        recoveryChoice.skillTag,
      ]);
    });
  });

  describe('MasteryScreen UI, debrief, response exploration, replay & persistence', () => {
    it('completes a multi-turn scenario, supports exploring alternatives and replay without inflating completion', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={['/mastery?module=module-01']}>
            <Routes>
              <Route path="/mastery" element={<MasteryScreen />} />
            </Routes>
          </MemoryRouter>
        </ThemeProvider>,
      );

      await waitFor(() => {
        expect(screen.getByText('The Unavailable Person')).toBeInTheDocument();
      });

      const enterButtons = screen.getAllByRole('button', { name: 'Enter conversation' });
      await user.click(enterButtons[7]); // Scenario H

      // Optional independent draft box
      await user.click(
        screen.getByRole('button', { name: /Draft your own response first/i }),
      );
      expect(screen.getByText(/Personal thinking space/i)).toBeInTheDocument();

      // Choose the boundary-respecting exit
      await user.click(screen.getByRole('button', { name: /go crush the call/i }));

      await waitFor(() => {
        expect(screen.getByText(/Post-Conversation Debrief/i)).toBeInTheDocument();
      });
      expect(screen.getByText(/Adaptation & recovery/i)).toBeInTheDocument();

      // Explore another response
      await user.click(screen.getByRole('button', { name: /Explore another response/i }));
      expect(screen.getByText(/Exploratory preview/i)).toBeInTheDocument();

      // Replay scenario
      await user.click(screen.getByRole('button', { name: /Replay scenario/i }));
      expect(screen.getByText(/How do you respond\?/i)).toBeInTheDocument();

      // Verify single completion recorded in Dexie
      const attempts = await db.exerciseAttempts
        .where('exerciseId')
        .equals('mastery-h-unavailable')
        .toArray();
      expect(attempts).toHaveLength(1);
    });
  });

  describe('UX-001 Navigation highlighting verification', () => {
    it('does not highlight Today on secondary routes like /mastery, /challenges, /reflections, /settings', () => {
      for (const route of ['/mastery', '/challenges', '/reflections', '/settings']) {
        const { unmount } = render(
          <ThemeProvider theme={theme}>
            <MemoryRouter initialEntries={[route]}>
              <AppShell>
                <div>Route content</div>
              </AppShell>
            </MemoryRouter>
          </ThemeProvider>,
        );

        const selectedButtons = document.querySelectorAll('.Mui-selected');
        expect(selectedButtons.length).toBe(0);
        unmount();
      }
    });
  });
});
