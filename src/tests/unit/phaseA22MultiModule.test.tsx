import { describe, expect, it } from 'vitest';
import { render, renderHook, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import {
  DEFAULT_CURRICULUM,
  getAllExercises,
  getAllModules,
  getAllUniqueSources,
  getExerciseById,
  getExercisesByModule,
  getLessonById,
  getLessonsByModule,
  getMasteryCodeForModule,
  getMasteryScenariosByModule,
  getModuleById,
  getModuleForLesson,
  validateCurriculum,
  type CurriculumData,
} from '../../content/registry';
import { buildCurriculumProgression } from '../../engine/progression';
import { useTrainingData } from '../../app/useTrainingData';
import {
  recordExerciseAttempt,
  saveLessonTheoryProgress,
  saveReflection,
  toggleSavedExercise,
} from '../../database/repositories/trainingRepo';
import { db } from '../../database/db';
import { ProgressScreen } from '../../features/progress/ProgressScreen';
import { SettingsScreen } from '../../features/settings/SettingsScreen';
import { ReflectionsScreen } from '../../features/reflections/ReflectionsScreen';
import { PracticeSessionScreen } from '../../features/practice/PracticeSessionScreen';
import type { LessonDefinition, MasteryScenario, ModuleDefinition } from '../../types/content';

describe('Phase A2.2 Multi-Module Architecture & Extensibility', () => {
  describe('Generic curriculum registry & validation', () => {
    it('discovers all modules, lessons, exercises, mastery scenarios, and consolidated sources', () => {
      expect(getAllModules()).toHaveLength(2);
      expect(getLessonsByModule('module-01')).toHaveLength(6);
      expect(getLessonsByModule('module-02')).toHaveLength(6);
      expect(getExercisesByModule('module-01').length).toBeGreaterThan(0);
      expect(getExercisesByModule('module-02').length).toBeGreaterThan(0);
      expect(getMasteryScenariosByModule('module-01')).toHaveLength(8);
      expect(getMasteryScenariosByModule('module-02')).toHaveLength(12);
      expect(getMasteryCodeForModule(getModuleById('module-02')!)).toBe('2.7');

      const ex24 = getExerciseById('l24-ex-1');
      expect(ex24?.lessonId).toBe('validation-without-agreement');
      expect(getModuleForLesson('validation-without-agreement')?.id).toBe('module-02');

      // Unknown IDs return undefined / empty without silently falling back to 1.1
      expect(getModuleById('unknown-mod')).toBeUndefined();
      expect(getLessonById('unknown-lesson')).toBeUndefined();
      expect(getExerciseById('unknown-ex')).toBeUndefined();
      expect(getLessonsByModule('unknown-mod')).toEqual([]);

      const sources = getAllUniqueSources();
      const hasM1 = sources.some((s) => s.moduleIds.includes('module-01'));
      const hasM2 = sources.some((s) => s.moduleIds.includes('module-02'));
      expect(hasM1).toBe(true);
      expect(hasM2).toBe(true);

      const validation = validateCurriculum(DEFAULT_CURRICULUM);
      expect(validation.errors).toEqual([]);
      expect(validation.valid).toBe(true);
    });

    it('rejects duplicate module IDs and broken lesson/mastery ownership', () => {
      const broken: CurriculumData = {
        ...DEFAULT_CURRICULUM,
        modules: [
          ...DEFAULT_CURRICULUM.modules,
          { ...DEFAULT_CURRICULUM.modules[0], lessonIds: ['nonexistent-lesson'] },
        ],
      };
      const res = validateCurriculum(broken);
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('Duplicate module ID'))).toBe(true);
      expect(res.errors.some((e) => e.includes('missing lessonId'))).toBe(true);
    });
  });

  describe('Multi-module training data, progression, and screens', () => {
    it('tracks due reviews, saved items, mistakes, and focus lesson across both modules', async () => {
      const now = Date.now();
      // Complete a stage in Lesson 2.3 so it becomes the active focus lesson
      await saveLessonTheoryProgress({
        lessonId: 'naming-the-feeling',
        contentVersion: '1.0.0',
        completedStageIds: ['l23-st-1'],
        currentStageIndex: 1,
        state: 'learning',
      });

      // Save exercises from Module 01 & Module 02
      await toggleSavedExercise('cls-01');
      await toggleSavedExercise('l22-ex-1');

      // Record an objective mistake in Module 02 (2.4) and an attempt in Module 01 (1.3)
      await recordExerciseAttempt({
        id: 'att-m1-13',
        sessionId: 'sess-m1',
        exerciseId: 'int-bal-01',
        exerciseType: 'conversation-balance',
        isObjective: true,
        isCorrect: true,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: now - 10_000,
      });
      await recordExerciseAttempt({
        id: 'att-m2-24',
        sessionId: 'sess-m2',
        exerciseId: 'l24-ex-1',
        exerciseType: 'perspective-switch',
        isObjective: true,
        isCorrect: false,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: now - 5_000,
      });

      // Make the Module 02 review due right now
      await db.reviewState.update('l24-ex-1', { nextReviewAt: now - 1000 });

      const { result } = renderHook(() => useTrainingData());
      await waitFor(() => expect(result.current.isLoaded).toBe(true));

      expect(result.current.lesson.id).toBe('naming-the-feeling');
      expect(result.current.moduleInfo.id).toBe('module-02');
      expect(result.current.savedIdSet.has('cls-01')).toBe(true);
      expect(result.current.savedIdSet.has('l22-ex-1')).toBe(true);
      expect(result.current.incorrectIdSet.has('l24-ex-1')).toBe(true);
      expect(result.current.dueReviewsCount).toBe(1);
    });

    it('renders ProgressScreen, SettingsScreen Source Library, and ReflectionsScreen across both modules', async () => {
      await saveReflection({
        id: 'refl-m2-1',
        challengeId: 'l21-ch-1',
        lessonId: 'reading-between-lines',
        whatHappened: 'Noticed a colleague seemed quiet before standup.',
        detailNoticed: 'Short reply',
        responseUsed: 'Checked in gently',
        difficultyRating: 2,
        selectedObstacle: 'none',
        nextTimeNote: '',
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_000_000,
      });

      const { unmount: unmountProg } = render(
        <MemoryRouter>
          <ProgressScreen />
        </MemoryRouter>,
      );
      await waitFor(() => {
        expect(screen.getByText('Conversational Flow')).toBeInTheDocument();
        expect(screen.getByText('Emotional Intelligence & Listening')).toBeInTheDocument();
      });
      unmountProg();

      const { unmount: unmountSet } = render(
        <MemoryRouter>
          <SettingsScreen />
        </MemoryRouter>,
      );
      await waitFor(() => {
        // Source from 2.4 (Kuo et al.) and 1.1 (Huang et al.) both appear
        expect(screen.getByText(/Question-Asking Increases Liking/i)).toBeInTheDocument();
        expect(screen.getByText(/The Who and What of Validation/i)).toBeInTheDocument();
      });
      unmountSet();

      render(
        <MemoryRouter>
          <ReflectionsScreen />
        </MemoryRouter>,
      );
      await waitFor(() => {
        expect(screen.getByText(/Module 02/)).toBeInTheDocument();
      });
    });

    it('runs cross-module saved PracticeSessionScreen with exercises from Module 01 & Module 02', async () => {
      await toggleSavedExercise('cls-01');
      await toggleSavedExercise('l24-ex-1');

      render(
        <MemoryRouter initialEntries={['/practice/session?filter=saved&reps=2']}>
          <Routes>
            <Route path="/practice/session" element={<PracticeSessionScreen />} />
          </Routes>
        </MemoryRouter>,
      );

      await waitFor(() => {
        expect(screen.getByText('1 of 2')).toBeInTheDocument();
      });
    });
  });

  describe('Synthetic future Module 03 extensibility (no production changes required)', () => {
    const SYN_MODULE_03: ModuleDefinition = {
      id: 'module-03',
      number: '03',
      title: 'Social Confidence & Initiation',
      tagline: 'Start conversations naturally in everyday settings.',
      objective: 'Practise low-pressure openings and reading receptiveness.',
      lessonIds: ['syn-opening-lines', 'syn-reading-openness'],
    };

    const SYN_LESSON_31: LessonDefinition = {
      id: 'syn-opening-lines',
      moduleId: 'module-03',
      lessonNumber: '3.1',
      version: '1.0.0',
      title: 'Low-Pressure Openers',
      category: 'Initiation',
      secondarySkills: ['Observation'],
      difficulty: 'Beginner',
      learningObjective: 'Initiate everyday chats using shared context.',
      thresholds: {
        theoryStagesRequired: 1,
        guidedObjectiveAttemptsRequired: 1,
        guidedOpenEndedAttemptsRequired: 0,
      },
      sources: [
        {
          id: 'syn-src-31',
          kind: 'app_framework',
          title: 'Synthetic Initiation Framework',
          authorsOrCreator: 'UNMUTE Test Fixture',
          year: '2026',
          summary: 'Isolated fixture source for Module 03.',
          supportsConcepts: ['Initiation'],
        },
      ],
      stages: [
        {
          id: 'syn-st-31',
          stageNumber: 1,
          title: 'Notice the Shared Context',
          subtitle: 'Start with what is already in the room.',
          sourceKind: 'app_framework',
          sourceIds: ['syn-src-31'],
          attributionLabel: 'Fixture',
          paragraphs: ['Shared context lowers the stakes of an opening line.'],
        },
      ],
      exercises: [
        {
          id: 'syn-ex-31-1',
          lessonId: 'syn-opening-lines',
          type: 'follow-up-choice',
          contextTag: 'Cafe',
          difficulty: 'standard',
          speakerName: 'Alex',
          statement: 'Long line today, huh?',
          prompt: 'Pick a natural follow-up.',
          options: [
            { id: 'a', text: 'Yeah, the morning rush is real—what do you usually get here?', isCorrect: true, explanation: 'Easy, shared context.' },
            { id: 'b', text: 'Yes.', isCorrect: false, explanation: 'Too brief to continue.' },
          ],
        },
      ],
      challenges: [
        {
          id: 'syn-ch-31',
          lessonId: 'syn-opening-lines',
          order: 1,
          title: 'Shared-context remark',
          shortLabel: 'Shared remark',
          instruction: 'Make one light observational comment in a queue.',
          respectfulBoundaryNote: 'Respect if they keep headphones on.',
          lowEnergyFriendly: true,
          suggestedContext: 'Coffee shop',
        },
      ],
    };

    const SYN_LESSON_32: LessonDefinition = {
      ...SYN_LESSON_31,
      id: 'syn-reading-openness',
      lessonNumber: '3.2',
      title: 'Reading Receptiveness',
      sources: [],
      stages: [{ ...SYN_LESSON_31.stages[0], id: 'syn-st-32', sourceIds: [] }],
      exercises: [
        {
          id: 'syn-ex-32-1',
          lessonId: 'syn-reading-openness',
          type: 'open-ended',
          contextTag: 'Event',
          difficulty: 'standard',
          speakerName: 'Sam',
          situation: 'Networking mixer',
          statement: 'First time at one of these.',
          sampleResponses: ['Same here—what brought you out tonight?', 'How are you finding it so far?', 'What kind of work are you in?'],
          coachingNote: 'Keep it light.',
        },
      ],
      thresholds: {
        theoryStagesRequired: 1,
        guidedObjectiveAttemptsRequired: 0,
        guidedOpenEndedAttemptsRequired: 1,
      },
      challenges: [],
    };

    const SYN_MASTERY_3: MasteryScenario = {
      id: 'syn-m3-1',
      moduleId: 'module-03',
      code: '3A',
      title: 'Bookstore Browse',
      location: 'Bookstore',
      characterName: 'Maya',
      characterSummary: 'Browsing travel guides',
      personality: 'Warm',
      availableTime: '3 minutes',
      startNodeId: 'n1',
      skillsTested: ['Initiation'],
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'Maya',
          text: 'Have you read this guide?',
          choices: [{ id: 'c1', text: 'Not yet—are you planning a trip?', skillTag: 'Follow-up', quality: 'strong', nextNodeId: 'end' }],
        },
        end: { id: 'end', speaker: 'Maya', text: 'Thinking about Kyoto!', isEnd: true, endOutcome: 'Warm chat' },
      },
    };

    const SYNTHETIC_CURRICULUM: CurriculumData = {
      modules: [...DEFAULT_CURRICULUM.modules, SYN_MODULE_03],
      lessons: [...DEFAULT_CURRICULUM.lessons, SYN_LESSON_31, SYN_LESSON_32],
      masteryScenarios: [...DEFAULT_CURRICULUM.masteryScenarios, SYN_MASTERY_3],
    };

    it('discovers, validates, and tracks Module 03 with zero hardcoded UI/selector changes', async () => {
      const val = validateCurriculum(SYNTHETIC_CURRICULUM);
      expect(val.errors).toEqual([]);
      expect(val.valid).toBe(true);

      expect(getAllModules(SYNTHETIC_CURRICULUM.modules)).toHaveLength(3);
      expect(getLessonsByModule('module-03', SYNTHETIC_CURRICULUM.lessons, SYNTHETIC_CURRICULUM.modules)).toHaveLength(2);
      expect(getAllExercises(SYNTHETIC_CURRICULUM.lessons).some((e) => e.id === 'syn-ex-31-1')).toBe(true);
      expect(getMasteryScenariosByModule('module-03', SYNTHETIC_CURRICULUM.masteryScenarios)).toHaveLength(1);
      expect(getMasteryCodeForModule(SYN_MODULE_03)).toBe('3.7');
      expect(getAllUniqueSources(SYNTHETIC_CURRICULUM.lessons).some((s) => s.id === 'syn-src-31')).toBe(true);

      const now = Date.now();
      await toggleSavedExercise('syn-ex-31-1');
      await recordExerciseAttempt({
        id: 'syn-att-1',
        sessionId: 'syn-sess',
        exerciseId: 'syn-ex-31-1',
        exerciseType: 'follow-up-choice',
        isObjective: true,
        isCorrect: false,
        selfAssessed: false,
        markedDifficult: false,
        createdAt: now - 5000,
      });
      await db.reviewState.update('syn-ex-31-1', { nextReviewAt: now - 1000 });

      const { result } = renderHook(() => useTrainingData(SYNTHETIC_CURRICULUM));
      await waitFor(() => expect(result.current.isLoaded).toBe(true));

      expect(result.current.modules).toHaveLength(3);
      expect(result.current.savedIdSet.has('syn-ex-31-1')).toBe(true);
      expect(result.current.incorrectIdSet.has('syn-ex-31-1')).toBe(true);
      expect(result.current.dueReviewsCount).toBe(1);

      const prog = buildCurriculumProgression({
        modules: SYNTHETIC_CURRICULUM.modules,
        lessons: SYNTHETIC_CURRICULUM.lessons,
        masteryScenarios: SYNTHETIC_CURRICULUM.masteryScenarios,
        allLessonProgress: [],
        attempts: [
          {
            id: 'syn-att-m',
            sessionId: 'syn-m',
            exerciseId: 'syn-m3-1',
            exerciseType: 'branching-conversation',
            isObjective: false,
            isCorrect: true,
            selfAssessed: true,
            markedDifficult: false,
            createdAt: now,
          },
        ],
        challenges: [],
        reflections: [],
      });

      const m3Prog = prog.modules.find((m) => m.module.id === 'module-03');
      expect(m3Prog?.masteryCompletedCount).toBe(1);
      expect(m3Prog?.masteryTotalCount).toBe(1);
    });
  });
});
