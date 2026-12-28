import { useEffect, useMemo } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { registerSW } from 'virtual:pwa-register';
import { createAppTheme } from '../theme/createAppTheme';
import { DEFAULT_PREFERENCES, ensureDefaultPreferences } from '../database/db';
import { useTrainingData } from './useTrainingData';
import {
  type BeforeInstallPromptEvent,
  usePwaStore,
  verifyOfflineCacheReadiness,
} from './pwaStore';
import { AppShell } from './AppShell';
import { TodayScreen } from '../features/today/TodayScreen';
import { LearnScreen } from '../features/learn/LearnScreen';
import { PracticeScreen } from '../features/practice/PracticeScreen';
import { PracticeSessionScreen } from '../features/practice/PracticeSessionScreen';
import { ChallengesScreen } from '../features/challenges/ChallengesScreen';
import { ReflectionsScreen } from '../features/reflections/ReflectionsScreen';
import { ProgressScreen } from '../features/progress/ProgressScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import { MasteryScreen } from '../features/mastery/MasteryScreen';

function AppRoutes() {
  const location = useLocation();
  const hideNav = location.pathname.startsWith('/practice/session');

  return (
    <AppShell hideNav={hideNav}>
      <Routes>
        <Route path="/" element={<TodayScreen />} />
        <Route path="/learn" element={<LearnScreen />} />
        <Route path="/learn/:lessonId" element={<LearnScreen />} />
        <Route path="/mastery" element={<MasteryScreen />} />
        <Route path="/practice" element={<PracticeScreen />} />
        <Route path="/practice/session" element={<PracticeSessionScreen />} />
        <Route path="/challenges" element={<ChallengesScreen />} />
        <Route path="/reflections" element={<ReflectionsScreen />} />
        <Route path="/reflections/new" element={<ReflectionsScreen startOpen />} />
        <Route path="/progress" element={<ProgressScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export function App() {
  const { preferences } = useTrainingData();
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const {
    setIsOnline,
    setOfflineReady,
    setNeedRefresh,
    setInstallPrompt,
    setUpdateSwFn,
  } = usePwaStore();

  useEffect(() => {
    void ensureDefaultPreferences();
  }, []);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    // Register Service Worker and verify actual Cache Storage readiness
    if ('serviceWorker' in navigator) {
      const updateSW = registerSW({
        immediate: true,
        onOfflineReady() {
          void verifyOfflineCacheReadiness().then(({ ready, assetCount }) => {
            setOfflineReady(ready, assetCount);
          });
        },
        onNeedRefresh() {
          setNeedRefresh(true);
        },
      });
      setUpdateSwFn(updateSW);

      // Also verify on load in case SW was already active from a prior visit
      void verifyOfflineCacheReadiness().then(({ ready, assetCount }) => {
        if (ready) {
          setOfflineReady(true, assetCount);
        }
      });
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, [setIsOnline, setOfflineReady, setNeedRefresh, setInstallPrompt, setUpdateSwFn]);

  const themeHint =
    typeof localStorage !== 'undefined'
      ? (localStorage.getItem('unmute-theme') as 'light' | 'dark' | 'system' | null)
      : null;
  const activeThemePref =
    preferences.updatedAt === DEFAULT_PREFERENCES.updatedAt && themeHint
      ? themeHint
      : preferences.theme;

  const resolvedMode =
    activeThemePref === 'system'
      ? prefersDark
        ? 'dark'
        : 'light'
      : activeThemePref;

  const theme = useMemo(
    () => createAppTheme(resolvedMode, preferences.reducedMotion || prefersReducedMotion),
    [resolvedMode, preferences.reducedMotion, prefersReducedMotion],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
