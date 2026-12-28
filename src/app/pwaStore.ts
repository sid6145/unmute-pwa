import { create } from 'zustand';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PwaState {
  isOnline: boolean;
  offlineReady: boolean;
  needRefresh: boolean;
  cachedAssetCount: number;
  installPrompt: BeforeInstallPromptEvent | null;
  isStandalone: boolean;
  updateSwFn: ((reloadPage?: boolean) => Promise<void>) | null;
  setIsOnline: (online: boolean) => void;
  setOfflineReady: (ready: boolean, cachedAssetCount?: number) => void;
  setNeedRefresh: (need: boolean) => void;
  setInstallPrompt: (ev: BeforeInstallPromptEvent | null) => void;
  setIsStandalone: (standalone: boolean) => void;
  setUpdateSwFn: (fn: (reloadPage?: boolean) => Promise<void>) => void;
}

export const usePwaStore = create<PwaState>((set) => ({
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  offlineReady: false,
  needRefresh: false,
  cachedAssetCount: 0,
  installPrompt: null,
  isStandalone:
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches ||
      Boolean((navigator as { standalone?: boolean }).standalone)),
  updateSwFn: null,
  setIsOnline: (isOnline) => set({ isOnline }),
  setOfflineReady: (offlineReady, cachedAssetCount = 0) =>
    set({ offlineReady, cachedAssetCount }),
  setNeedRefresh: (needRefresh) => set({ needRefresh }),
  setInstallPrompt: (installPrompt) => set({ installPrompt }),
  setIsStandalone: (isStandalone) => set({ isStandalone }),
  setUpdateSwFn: (updateSwFn) => set({ updateSwFn }),
}));

export async function verifyOfflineCacheReadiness(): Promise<{
  ready: boolean;
  assetCount: number;
}> {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !('caches' in window)
  ) {
    return { ready: false, assetCount: 0 };
  }

  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg || (!reg.active && !reg.installing && !reg.waiting)) {
      return { ready: false, assetCount: 0 };
    }
    const cacheNames = await caches.keys();
    let totalEntries = 0;
    for (const name of cacheNames) {
      const cache = await caches.open(name);
      const keys = await cache.keys();
      totalEntries += keys.length;
    }
    return {
      ready: Boolean(reg.active) && totalEntries > 0,
      assetCount: totalEntries,
    };
  } catch {
    return { ready: false, assetCount: 0 };
  }
}
