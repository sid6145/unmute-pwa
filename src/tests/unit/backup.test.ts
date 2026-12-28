import { describe, expect, it } from 'vitest';
import {
  exportAllData,
  importBackupPayload,
  validateAndPreviewBackup,
} from '../../database/backup';
import { db } from '../../database/db';
import { saveReflection, updatePreferences } from '../../database/repositories/trainingRepo';

describe('Backup export, validation, and restore', () => {
  it('exports local data, validates preview, and restores into clean DB', async () => {
    await updatePreferences({ preferredName: 'Asha' });
    await saveReflection({
      id: 'refl-test-1',
      challengeId: 'challenge-1-notice',
      lessonId: 'follow-up-questions',
      whatHappened: 'Chatted over tea',
      detailNoticed: 'New cycling route',
      responseUsed: 'Asked about the hill climb',
      difficultyRating: 2,
      selectedObstacle: 'none',
      nextTimeNote: '',
      createdAt: 1700000000000,
      updatedAt: 1700000000000,
    });

    const exported = await exportAllData();
    const json = JSON.stringify(exported);
    const preview = validateAndPreviewBackup(json);

    expect(preview.valid).toBe(true);
    expect(preview.counts?.reflections).toBe(1);

    await db.preferences.clear();
    await db.reflections.clear();

    await importBackupPayload(preview.payload!);

    const restoredPref = await db.preferences.get('default');
    const restoredRefl = await db.reflections.get('refl-test-1');
    expect(restoredPref?.preferredName).toBe('Asha');
    expect(restoredRefl?.detailNoticed).toBe('New cycling route');
  });

  it('rejects invalid JSON and malformed backup payloads safely', () => {
    expect(validateAndPreviewBackup('{not-json').valid).toBe(false);
    expect(validateAndPreviewBackup('{"schemaVersion": 999}').valid).toBe(false);
    expect(
      validateAndPreviewBackup('{"schemaVersion": 1, "data": {}}').valid,
    ).toBe(false);
  });
});
