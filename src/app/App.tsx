import { Suspense, lazy, useEffect, useMemo } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { Box, CircularProgress, CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { useLiveQuery } from 'dexie-react-hooks';
import { registerSW } from 'virtual:pwa-register';
import { createAppTheme } from '../theme/createAppTheme';
import {
  db,
  DEFAULT_PREFERENCES,
  ensureDefaultPreferences,
} from '../database/db';
import { recoverMissingReviewStates } from '../database/repositories/trainingRepo';
import {
  type BeforeInstallPromptEvent,
  usePwaStore,
  verifyOfflineCacheReadiness,
} from './pwaStore';
import { AppShell } from './AppShell';
import { TodayScreen } from '../features/today/TodayScreen';

const LearnScreen = lazy(() =>
  import('../features/learn/LearnScreen').then((m) => ({ default: m.LearnScreen })),
);
const PracticeScreen = lazy(() =>
  import('../features/practice/PracticeScreen').then((m) => ({ default: m.PracticeScreen })),
);
const PracticeSessionScreen = lazy(() =>
  import('../features/practice/PracticeSessionScreen').then((m) => ({
    default: m.PracticeSessionScreen,
  })),
);
const ChallengesScreen = lazy(() =>
  import('../features/challenges/ChallengesScreen').then((m) => ({ default: m.ChallengesScreen })),
);
const ReflectionsScreen = lazy(() =>
  import('../features/reflections/ReflectionsScreen').then((m) => ({ default: m.ReflectionsScreen })),
);
const ProgressScreen = lazy(() =>
  import('../features/progress/ProgressScreen').then((m) => ({ default: m.ProgressScreen })),
);
const SettingsScreen = lazy(() =>
  import('../features/settings/SettingsScreen').then((m) => ({ default: m.SettingsScreen })),
);
const MasteryScreen = lazy(() =>
  import('../features/mastery/MasteryScreen').then((m) => ({ default: m.MasteryScreen })),
);

function RouteFallback() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
      <CircularProgress size={24} aria-label="Loading view" />
    </Box>
  );
}

function AppRoutes() {
  const location = useLocation();
  const hideNav = location.pathname.startsWith('/practice/session');

  return (
    <AppShell hideNav={hideNav}>
      <Suspense fallback={<RouteFallback />}>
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
      </Suspense>
    </AppShell>
  );
}

export function App() {
  const preferences =
    useLiveQuery(() => db.preferences.get('default'), []) ?? DEFAULT_PREFERENCES;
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
    void recoverMissingReviewStates();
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
