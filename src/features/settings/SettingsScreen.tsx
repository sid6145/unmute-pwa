import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import UploadOutlinedIcon from '@mui/icons-material/UploadOutlined';
import InstallMobileOutlinedIcon from '@mui/icons-material/InstallMobileOutlined';
import { useTrainingData } from '../../app/useTrainingData';
import { usePwaStore } from '../../app/pwaStore';
import {
  APP_VERSION,
  getStorageInfo,
  requestPersistentStorage,
  type StorageEstimateInfo,
} from '../../database/db';
import {
  exportAllData,
  importBackupPayload,
  resetAllLocalData,
  resetLearningProgressOnly,
  validateAndPreviewBackup,
  type BackupPreview,
} from '../../database/backup';
import { updatePreferences } from '../../database/repositories/trainingRepo';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import type { ThemePreference } from '../../types/persistence';

export function SettingsScreen() {
  const { modules, allLessons, allUniqueSources, preferences } = useTrainingData();
  const { offlineReady, cachedAssetCount, isOnline, installPrompt, isStandalone } =
    usePwaStore();

  const [nameInput, setNameInput] = useState(preferences.preferredName);
  const [storageInfo, setStorageInfo] = useState<StorageEstimateInfo | null>(null);
  const [importPreview, setImportPreview] = useState<BackupPreview | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<
    'reset-progress' | 'reset-all' | 'import-backup' | null
  >(null);

  useEffect(() => {
    setNameInput(preferences.preferredName);
  }, [preferences.preferredName]);

  useEffect(() => {
    void getStorageInfo().then(setStorageInfo);
  }, []);

  const handleExport = async () => {
    const payload = await exportAllData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `unmute-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Backup JSON exported.');
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const preview = validateAndPreviewBackup(text);
    setImportPreview(preview);
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 KB';
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Settings</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          All preferences and training records are stored locally in this browser.
        </Typography>
      </Box>

      {statusMessage && (
        <Alert severity="success" onClose={() => setStatusMessage(null)}>
          {statusMessage}
        </Alert>
      )}

      {/* Personalisation */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 2 }}>
          Preferences
        </Typography>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              label="Preferred name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              fullWidth
            />
            <Button
              variant="outlined"
              onClick={async () => {
                await updatePreferences({ preferredName: nameInput.trim() });
                setStatusMessage('Preferred name saved.');
              }}
            >
              Save
            </Button>
          </Stack>

          <FormControl size="small" fullWidth>
            <InputLabel id="theme-select-label">Theme</InputLabel>
            <Select
              labelId="theme-select-label"
              label="Theme"
              value={preferences.theme}
              onChange={(e) =>
                void updatePreferences({ theme: e.target.value as ThemePreference })
              }
            >
              <MenuItem value="system">System preference</MenuItem>
              <MenuItem value="light">Light mode</MenuItem>
              <MenuItem value="dark">Dark mode</MenuItem>
            </Select>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={preferences.reducedMotion}
                onChange={(e) =>
                  void updatePreferences({ reducedMotion: e.target.checked })
                }
              />
            }
            label="Reduced motion"
          />

          <FormControl size="small" fullWidth>
            <InputLabel id="reps-select-label">Default practice session length</InputLabel>
            <Select
              labelId="reps-select-label"
              label="Default practice session length"
              value={preferences.defaultRepetitions}
              onChange={(e) =>
                void updatePreferences({ defaultRepetitions: Number(e.target.value) })
              }
            >
              <MenuItem value={3}>3 repetitions</MenuItem>
              <MenuItem value={5}>5 repetitions</MenuItem>
              <MenuItem value={10}>10 repetitions</MenuItem>
              <MenuItem value={20}>20 repetitions</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth>
            <InputLabel id="timer-select-label">Default rapid-fire timer</InputLabel>
            <Select
              labelId="timer-select-label"
              label="Default rapid-fire timer"
              value={preferences.defaultTimerSeconds}
              onChange={(e) =>
                void updatePreferences({
                  defaultTimerSeconds: Number(e.target.value) as 0 | 5 | 10 | 15,
                })
              }
            >
              <MenuItem value={0}>Untimed</MenuItem>
              <MenuItem value={15}>15 seconds</MenuItem>
              <MenuItem value={10}>10 seconds</MenuItem>
              <MenuItem value={5}>5 seconds</MenuItem>
            </Select>
          </FormControl>

          <FormControlLabel
            control={
              <Switch
                checked={preferences.lowEnergyMode}
                onChange={(e) =>
                  void updatePreferences({ lowEnergyMode: e.target.checked })
                }
              />
            }
            label="Prefer gentle low-energy defaults"
          />
        </Stack>
      </Paper>

      {/* Offline & Install */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Offline & storage
        </Typography>
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip
              label={offlineReady ? 'Offline ready' : 'Not yet cached'}
              color={offlineReady ? 'primary' : 'default'}
            />
            <Chip label={`Network: ${isOnline ? 'Online' : 'Offline'}`} />
            <Chip label={`Cached assets: ${cachedAssetCount}`} />
          </Stack>

          {storageInfo?.supported && (
            <Typography variant="body2" color="text.secondary">
              Local storage used: {formatBytes(storageInfo.usageBytes)} · Persistent storage:{' '}
              {storageInfo.persisted ? 'Granted' : 'Standard browser storage'}
            </Typography>
          )}

          {storageInfo?.supported && !storageInfo.persisted && (
            <Button
              size="small"
              variant="outlined"
              sx={{ alignSelf: 'flex-start' }}
              onClick={async () => {
                await requestPersistentStorage();
                const updated = await getStorageInfo();
                setStorageInfo(updated);
              }}
            >
              Request persistent storage
            </Button>
          )}

          <Typography variant="caption" color="text.secondary">
            Note: Browser storage can be cleared if you clear site data or if your device runs low on space. Export regular JSON backups below to keep your records safe.
          </Typography>

          {!isStandalone && (
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Install UNMUTE as an app
              </Typography>
              {installPrompt ? (
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<InstallMobileOutlinedIcon />}
                  onClick={() => void handleInstall()}
                  sx={{ mt: 1 }}
                >
                  Install app
                </Button>
              ) : (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  On Chrome or Edge, use “Install app” in the address bar or browser menu. On iOS Safari, tap Share → “Add to Home Screen”.
                </Typography>
              )}
            </Box>
          )}
        </Stack>
      </Paper>

      {/* Backup & Restore */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Backup & restore
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          <Button
            variant="contained"
            startIcon={<DownloadOutlinedIcon />}
            onClick={() => void handleExport()}
          >
            Export JSON backup
          </Button>
          <Button
            variant="outlined"
            component="label"
            startIcon={<UploadOutlinedIcon />}
          >
            Import JSON backup
            <input
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                void handleFileChange(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </Button>
        </Stack>

        {importPreview && (
          <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
            {!importPreview.valid ? (
              <Alert severity="error">{importPreview.error}</Alert>
            ) : (
              <Stack spacing={1}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Backup preview (exported {importPreview.exportedAt})
                </Typography>
                <Typography variant="body2">
                  Lessons: {importPreview.counts?.lessons} · Sessions:{' '}
                  {importPreview.counts?.practiceSessions} · Attempts:{' '}
                  {importPreview.counts?.exerciseAttempts} · Reflections:{' '}
                  {importPreview.counts?.reflections}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => setConfirmAction('import-backup')}
                  >
                    Replace local data & restore
                  </Button>
                  <Button
                    size="small"
                    color="inherit"
                    onClick={() => setImportPreview(null)}
                  >
                    Cancel
                  </Button>
                </Stack>
              </Stack>
            )}
          </Box>
        )}
      </Paper>

      {/* Source library & Reset */}
      <Paper sx={{ p: { xs: 2.25, sm: 2.75 } }}>
        <Typography variant="h3" sx={{ mb: 1.5 }}>
          Source library & data reset
        </Typography>
        <Stack spacing={1.5} sx={{ mb: 2.5 }}>
          {allUniqueSources.map((src) => (
            <Box key={`${src.id}-${src.title}`} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'surfaceRecessed' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {src.title}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {src.authorsOrCreator} ({src.year}){src.doi ? ` · DOI: ${src.doi}` : ''}
              </Typography>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600 }}>
                Used in: {src.lessonLabels.join(' · ')}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
          <Button
            variant="outlined"
            color="warning"
            onClick={() => setConfirmAction('reset-progress')}
          >
            Reset learning progress
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => setConfirmAction('reset-all')}
          >
            Reset all local data
          </Button>
        </Stack>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
          UNMUTE v{APP_VERSION} · {modules.length} modules · {allLessons.length} lessons
        </Typography>
      </Paper>

      <ConfirmDialog
        open={confirmAction === 'import-backup'}
        title="Restore backup?"
        description="This will replace your current local progress and reflections with the contents of the selected backup file."
        confirmLabel="Restore"
        destructive
        onCancel={() => setConfirmAction(null)}
        onConfirm={async () => {
          if (importPreview?.payload) {
            await importBackupPayload(importPreview.payload);
            setImportPreview(null);
            setStatusMessage('Backup restored successfully.');
          }
          setConfirmAction(null);
        }}
      />

      <ConfirmDialog
        open={confirmAction === 'reset-progress'}
        title="Reset learning progress?"
        description="This clears your lesson progress, practice history, challenges, and reflections while keeping your preferences."
        confirmLabel="Reset progress"
        destructive
        onCancel={() => setConfirmAction(null)}
        onConfirm={async () => {
          await resetLearningProgressOnly();
          setStatusMessage('Learning progress cleared.');
          setConfirmAction(null);
        }}
      />

      <ConfirmDialog
        open={confirmAction === 'reset-all'}
        title="Reset all local data?"
        description="This permanently erases all local progress, reflections, and preferences from this browser."
        confirmLabel="Erase everything"
        destructive
        onCancel={() => setConfirmAction(null)}
        onConfirm={async () => {
          await resetAllLocalData();
          setStatusMessage('All local data erased.');
          setConfirmAction(null);
        }}
      />
    </Stack>
  );
}
