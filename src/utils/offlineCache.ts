import { BUILT_IN_WORLDS } from '../data/builtInWorlds';

const soundAssetPaths = Object.keys(
  import.meta.glob('/src/assets/sounds/*.mp3')
);

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  rtt?: number;
  downlink?: number;
}

let hasPrewarmed = false;

function isSlowOrConstrainedConnection(): boolean {
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const conn = nav.connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  if (
    conn.effectiveType === 'slow-2g' ||
    conn.effectiveType === '2g' ||
    conn.effectiveType === '3g'
  ) {
    return true;
  }
  if (typeof conn.rtt === 'number' && conn.rtt > 300) return true;
  if (typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 1.5) return true;
  return false;
}

export function prewarmOfflineAssets(): void {
  if (hasPrewarmed || typeof window === 'undefined') return;
  if (!navigator.onLine || !('serviceWorker' in navigator)) return;
  if (isSlowOrConstrainedConnection()) return;
  hasPrewarmed = true;

  const startWarmup = async () => {
    try {
      await navigator.serviceWorker.ready;
    } catch {
      return;
    }
    if (!navigator.onLine || isSlowOrConstrainedConnection()) return;

    // Only prewarm tiny sound assets and world backdrops on fast connections;
    // creature sprites are cached on demand as each world is visited so low connections stay light.
    const urls = Array.from(
      new Set([
        ...soundAssetPaths.map((path) => import.meta.env.BASE_URL + path.slice(1)),
        ...BUILT_IN_WORLDS.map((w) => w.backdropUrl).filter(
          (url): url is string => Boolean(url && url.startsWith('/'))
        ),
      ])
    );

    const hasCacheApi = typeof caches !== 'undefined';
    const BATCH_SIZE = 2;

    for (let i = 0; i < urls.length; i += BATCH_SIZE) {
      if (!navigator.onLine || isSlowOrConstrainedConnection()) break;

      const batch = urls.slice(i, i + BATCH_SIZE);
      const pending: string[] = [];

      for (const url of batch) {
        if (hasCacheApi) {
          try {
            const hit = await caches.match(url);
            if (hit) continue;
          } catch {
            // Fall through and fetch normally
          }
        }
        pending.push(url);
      }

      if (pending.length === 0) continue;

      const startedAt = Date.now();
      await Promise.allSettled(
        pending.map((url) =>
          fetch(url, { cache: 'default', credentials: 'same-origin' }).catch(() => undefined)
        )
      );

      // Stop background prewarming immediately if bandwidth looks sluggish
      if (Date.now() - startedAt > 1500) {
        break;
      }

      await new Promise((resolve) => window.setTimeout(resolve, 450));
    }
  };

  const trigger = () => {
    window.setTimeout(() => {
      void startWarmup();
    }, 4000);
  };

  if (document.readyState === 'complete') {
    trigger();
  } else {
    window.addEventListener('load', trigger, { once: true });
  }
}
