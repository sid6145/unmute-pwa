import { expect, test } from '@playwright/test';
import * as fs from 'node:fs';
import * as path from 'node:path';

const ARTIFACT_SCRATCH =
  '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8140a5e4-f371-4b61-bd90-3ca73d4eb19a/scratch/after';

test.describe('UNMUTE Critical Flows', () => {
  test('Flow 1 & 6: First launch 30s hook, lesson theory, exit/resume, and mid-session refresh persistence', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByText('Try one conversation right now')).toBeVisible();
    await expect(page.getByText('The Art of Follow-Up Questions')).toBeVisible();

    await page.getByRole('button', { name: 'Start lesson' }).click();
    await expect(page).toHaveURL(/\/learn/);

    await page.getByRole('button', { name: 'Open' }).first().click();
    await expect(page.getByText('The Missed Thread')).toBeVisible();

    await page
      .getByRole('button', {
        name: /They jumped to a new topic instead of exploring the trek/i,
      })
      .click();
    await expect(page.getByRole('heading', { name: 'Exactly' })).toBeVisible();

    await page.getByRole('button', { name: /Mark stage complete/i }).click();
    await expect(page.getByText('Why Follow-Up Questions Work')).toBeVisible();

    await page.getByRole('button', { name: /Save & exit/i }).click();
    await page.reload();
    await expect(page.getByText('1 / 5 completed')).toBeVisible();
  });

  test('Flow 2, 3 & 6: Conversational studio, Opportunity Discovery, Try Again comparison, 5-rep practice, and branching map', async ({
    page,
  }) => {
    await page.goto('/practice/session?filter=open-ended&reps=1');
    await page.getByLabel(/What would you say next\?/i).fill('What made you delete them?');
    await page.getByRole('button', { name: 'See how that lands' }).click();

    await expect(
      page.getByText(/Conversational opportunities hidden in their message/i),
    ).toBeVisible();
    await expect(page.getByText(/Different ways to take this/i)).toBeVisible();

    // Try again & compare
    await page.getByRole('button', { name: /Give it another shot/i }).click();
    await page
      .getByPlaceholder(/How would you ask or respond now\?/i)
      .fill('Respect! What finally pushed you to delete them this week?');
    await page.getByRole('button', { name: 'Save refined version' }).click();
    await expect(page.getByText('YOUR REFINED VERSION')).toBeVisible();

    // Plausible reply
    await page.getByRole('button', { name: /See how .* might reply/i }).click();
    await expect(page.getByText(/PLAUSIBLE NEXT TURN/i)).toBeVisible();

    await page.getByRole('button', { name: 'Complete repetition' }).click();
    await expect(page.getByText('Well practised')).toBeVisible();

    // 5-rep classification with refresh mid-session
    await page.goto('/practice/session?filter=classification&reps=5');
    await expect(page.getByText('1 of 5')).toBeVisible();

    await page.getByRole('button', { name: 'Introductory' }).click();
    await page.getByRole('button', { name: 'Check answer' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('2 of 5')).toBeVisible();

    await page.goto('/practice/session?resume=1');
    await expect(page.getByText('2 of 5')).toBeVisible();

    for (let i = 2; i <= 5; i++) {
      await page.getByRole('button', { name: 'Topic-switching' }).click();
      await page.getByRole('button', { name: 'Check answer' }).click();
      await page.getByRole('button', { name: 'Continue' }).click();
    }

    await expect(page.getByText('Well practised')).toBeVisible();
  });

  test('Flow 4: Real-world mission attempt + reflection saved to Progress with Milestones', async ({
    page,
  }) => {
    await page.goto('/challenges');
    await expect(page.getByText('Notice Three Details')).toBeVisible();

    await page.getByRole('button', { name: 'Mark attempted' }).first().click();
    await page.getByRole('button', { name: 'Reflect' }).first().click();
    await expect(page).toHaveURL(/\/reflections\/new/);

    await page.getByLabel(/What happened\?/i).fill('Talked with a teammate over chai.');
    await page.getByLabel(/What detail did you notice\?/i).fill('Mentioned weekend trekking.');
    await page.getByRole('button', { name: 'Save reflection' }).click();

    await expect(page.getByText('What happened: Talked with a teammate over chai.')).toBeVisible();

    await page.goto('/progress');
    await expect(page.getByRole('heading', { name: 'Behavioural evidence' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Milestones' })).toBeVisible();
  });

  test('Flow 5: Full offline mode after SW precaching across all routes', async ({
    page,
    context,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1:4173') &&
        !url.startsWith('data:') &&
        !url.startsWith('blob:')
      ) {
        externalRequests.push(url);
      }
    });

    await page.goto('/');
    await expect(page.getByText('Offline ready')).toBeVisible({ timeout: 15000 });

    await context.setOffline(true);

    await page.reload();
    await expect(page.getByText('Offline · Ready')).toBeVisible();

    await page.goto('/learn');
    await expect(page.getByText('Lesson Stages')).toBeVisible();

    await page.goto('/practice');
    await expect(page.getByText('1. Choose exercise type')).toBeVisible();

    await page.goto('/challenges');
    await expect(page.getByText('Real-World Challenges')).toBeVisible();

    await page.goto('/progress');
    await expect(page.getByRole('heading', { name: 'Behavioural evidence' })).toBeVisible();

    await page.goto('/settings');
    await expect(page.getByText('Offline & storage')).toBeVisible();

    await page.goto('/practice/session?filter=follow-up-choice&reps=1');
    await page.locator('button').filter({ hasText: /\?/ }).first().click();
    await page.getByRole('button', { name: 'See how that lands' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Well practised')).toBeVisible();

    expect(externalRequests).toEqual([]);
    await context.setOffline(false);
  });

  test('Flow 7: Backup export, clean import restore, and invalid import rejection', async ({
    page,
  }) => {
    await page.goto('/settings');
    await page.getByLabel('Preferred name').fill('Kiran');
    await page.getByRole('button', { name: 'Save' }).click();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export JSON backup' }).click();
    const download = await downloadPromise;
    fs.mkdirSync(ARTIFACT_SCRATCH, { recursive: true });
    const downloadPath = path.join(ARTIFACT_SCRATCH, 'test-backup.json');
    await download.saveAs(downloadPath);

    await page.getByRole('button', { name: 'Reset all local data' }).click();
    await page.getByRole('button', { name: 'Erase everything' }).click();
    await expect(page.getByLabel('Preferred name')).toHaveValue('');

    const badPath = path.join(ARTIFACT_SCRATCH, 'bad-backup.json');
    fs.writeFileSync(badPath, '{"invalid": true}');
    await page.locator('input[type="file"]').setInputFiles(badPath);
    await expect(page.getByText(/Unsupported or newer backup schema version/i)).toBeVisible();

    await page.locator('input[type="file"]').setInputFiles(downloadPath);
    await expect(page.getByText(/Backup preview/i)).toBeVisible();
    await page.getByRole('button', { name: 'Replace local data & restore' }).click();
    await page.getByRole('button', { name: 'Restore' }).click();

    await expect(page.getByLabel('Preferred name')).toHaveValue('Kiran');
  });

  test('Flow 8: Responsive UI across 7 viewports and after-screenshot capture', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_SCRATCH, { recursive: true });
    const viewports = [
      { name: 'mobile-360', width: 360, height: 800 },
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'mobile-430', width: 430, height: 932 },
      { name: 'tablet-768', width: 768, height: 1024 },
      { name: 'laptop-1024', width: 1024, height: 768 },
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'desktop-1920', width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await expect(page.getByText('The Art of Follow-Up Questions')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Horizontal overflow at ${vp.name}`).toBe(false);

      if (vp.name === 'mobile-390' || vp.name === 'desktop-1440') {
        await page.screenshot({
          path: path.join(ARTIFACT_SCRATCH, `today-${vp.name}.png`),
          fullPage: false,
        });
      }
    }

    // Capture redesigned session & progress screenshots on mobile-390
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/practice/session?filter=open-ended&reps=3');
    await page.screenshot({
      path: path.join(ARTIFACT_SCRATCH, 'session-mobile.png'),
      fullPage: false,
    });

    await page.getByLabel(/What would you say next\?/i).fill('What pushed you to delete them?');
    await page.getByRole('button', { name: 'See how that lands' }).click();
    await page.screenshot({
      path: path.join(ARTIFACT_SCRATCH, 'feedback-mobile.png'),
      fullPage: false,
    });

    await page.goto('/progress');
    await page.screenshot({
      path: path.join(ARTIFACT_SCRATCH, 'progress-mobile.png'),
      fullPage: false,
    });
  });

  test('Module 01: Lessons 1.2-1.6 curriculum, signature mechanics, and 1.7 Mastery Challenge', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_SCRATCH, { recursive: true });
    await page.setViewportSize({ width: 390, height: 844 });

    // Navigate through Lessons 1.2 - 1.6
    for (const [slug, heading] of [
      ['power-of-curiosity', 'The Power of Curiosity'],
      ['interview-trap', 'The Interview Trap'],
      ['going-deeper', 'Going Deeper'],
      ['connecting-the-dots', 'Connecting the Dots'],
      ['saving-dying-conversation', 'Saving a Dying Conversation'],
    ]) {
      await page.goto(`/learn/${slug}`);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }

    // Test 1.2 Question Transformation
    await page.goto('/practice/session?lessonId=power-of-curiosity&filter=question-transform&reps=1');
    await expect(page.getByText('Question transformation')).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-1-2-transform.png') });
    await page.getByLabel(/Rewrite to invite a richer answer/i).fill('What was the highlight of the trip?');
    await page.getByRole('button', { name: /Compare & see alternatives/i }).click();
    await expect(page.getByText('YOUR TRANSFORMED QUESTION')).toBeVisible();

    // Test 1.4 Depth Explorer
    await page.goto('/practice/session?lessonId=going-deeper&filter=depth-explorer&reps=1');
    await expect(page.getByText('Conversational depth explorer')).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-1-4-depth.png') });

    // Test 1.7 Mastery Challenge (Scenario A)
    await page.goto('/mastery');
    await expect(page.getByRole('heading', { name: /Module 01 Mastery Challenge/i })).toBeVisible();
    await expect(page.getByText('Scenario H')).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-1-7-mastery.png') });

    await page.getByRole('button', { name: 'Enter conversation' }).first().click();
    await page.getByRole('button', { name: /Welcome to Mumbai/i }).click();
    await page.getByRole('button', { name: /fresh start/i }).click();
    await page.getByRole('button', { name: /outgrowing a comfortable spot/i }).click();
    await page.getByRole('button', { name: /first-month plan/i }).click();

    await expect(page.getByText(/Post-Conversation Debrief/i)).toBeVisible();
    await expect(page.getByText(/Strongest moment/i)).toBeVisible();
  });

  test('Module 02: Lessons 2.1-2.6, interactive mechanics, and 2.7 Mastery with Hidden Perspective', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_SCRATCH, { recursive: true });
    await page.setViewportSize({ width: 390, height: 844 });

    // Switch to Module 02 from LearnScreen and visit Lessons 2.1-2.6
    await page.goto('/learn');
    await page.getByRole('button', { name: /Module 02 · Emotional Intelligence/i }).click();
    await expect(page.getByRole('heading', { name: 'Reading Between the Lines' })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-2-1-learn.png') });

    for (const [slug, heading] of [
      ['making-people-feel-heard', 'Making People Feel Heard'],
      ['naming-the-feeling', 'Naming the Feeling'],
      ['validation-without-agreement', 'Validation Without Agreement'],
      ['stop-trying-to-fix', 'Stop Trying to Fix Everything'],
      ['reading-the-room', 'Reading the Room'],
    ]) {
      await page.goto(`/learn/${slug}`);
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }

    // Test 2.1 Message Explorer
    await page.goto('/practice/session?lessonId=reading-between-lines&filter=message-explorer&reps=1');
    await expect(page.getByText('Message explorer')).toBeVisible();
    await page.getByRole('button', { name: /Everyone seems happier/i }).click();
    await page.getByRole('button', { name: /See observation breakdown/i }).click();
    await expect(page.getByText('The Hidden Perspective').first()).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-2-1-explorer.png') });

    // Test 2.5 Support Simulator
    await page.goto('/practice/session?lessonId=stop-trying-to-fix&filter=support-simulator&reps=1');
    await expect(page.getByText('Support simulator')).toBeVisible();
    await page.getByRole('button', { name: /Do you just want to vent/i }).click();
    await expect(page.getByText('Matched their support need')).toBeVisible();
    await page.getByRole('button', { name: 'Next turn' }).click();
    await page.getByRole('button', { name: /24-hour sink rule/i }).click();
    await expect(page.getByText('Matched their support need')).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-2-5-support.png') });

    // Test 2.7 Module 02 Mastery Challenge & Hidden Perspective Reveal
    await page.goto('/mastery?module=module-02');
    await expect(page.getByRole('heading', { name: /Module 02 Mastery Challenge/i })).toBeVisible();
    await expect(page.getByText('Unexpected Promotion')).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-2-7-mastery.png') });

    await page.getByRole('button', { name: 'Enter conversation' }).first().click();
    await page.getByRole('button', { name: /louder than where your head is at/i }).click();
    await page.getByRole('button', { name: /mourning the hands-on work/i }).click();
    await page.getByRole('button', { name: /No speech needed here/i }).click();
    await expect(page.getByText(/Post-Conversation Debrief/i)).toBeVisible();
    await expect(page.getByText('The Hidden Perspective').first()).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_SCRATCH, 'lesson-2-7-debrief.png') });
  });
});
