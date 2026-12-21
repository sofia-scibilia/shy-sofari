import React, { useEffect, useRef, useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import {
  RedCarpetAudioEntry,
  markRedCarpetEmbedBlocked,
} from '../data/redCarpetAudio';

interface YTPlayerInstance {
  destroy?: () => void;
  playVideo?: () => void;
  stopVideo?: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace | null> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace | null>((resolve) => {
    const existing = document.querySelector('script[data-yt-iframe-api="true"]');
    const timeoutId = window.setTimeout(() => resolve(null), 5000);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    };

    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.dataset.ytIframeApi = 'true';
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        resolve(null);
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export interface ActiveRedCarpetClip {
  key: number;
  creatureName: string;
  entry: RedCarpetAudioEntry;
}

interface RedCarpetEmbedPlayerProps {
  clip: ActiveRedCarpetClip | null;
  onDismiss: () => void;
}

export const RedCarpetEmbedPlayer: React.FC<RedCarpetEmbedPlayerProps> = ({
  clip,
  onDismiss,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const [needsUserPlay, setNeedsUserPlay] = useState(false);
  const [useFallbackIframe, setUseFallbackIframe] = useState(false);

  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!clip || !clip.entry.youtubeId) return;

    const { youtubeId, startSec, endSec } = clip.entry;
    const durationMs = Math.max(1, endSec - startSec) * 1000;
    let cancelled = false;
    let startedPlaying = false;
    let stopTimerId: number | null = null;
    let autoplayCheckId: number | null = null;

    setNeedsUserPlay(false);
    setUseFallbackIframe(false);

    const clearTimers = () => {
      if (stopTimerId !== null) {
        window.clearTimeout(stopTimerId);
        stopTimerId = null;
      }
      if (autoplayCheckId !== null) {
        window.clearTimeout(autoplayCheckId);
        autoplayCheckId = null;
      }
    };

    const closeCleanly = () => {
      if (cancelled) return;
      cancelled = true;
      clearTimers();
      try {
        playerRef.current?.stopVideo?.();
        playerRef.current?.destroy?.();
      } catch {
        // Ignore player teardown errors
      }
      playerRef.current = null;
      onDismissRef.current();
    };

    loadYouTubeIframeApi().then((YT) => {
      if (cancelled) return;
      if (!YT || !mountRef.current) {
        setUseFallbackIframe(true);
        stopTimerId = window.setTimeout(closeCleanly, durationMs + 5000);
        return;
      }

      // Create an isolated inner container so YT.Player can replace it cleanly on re-triggers
      mountRef.current.innerHTML = '';
      const targetEl = document.createElement('div');
      targetEl.className = 'w-full h-full';
      mountRef.current.appendChild(targetEl);

      try {
        playerRef.current = new YT.Player(targetEl, {
          host: 'https://www.youtube-nocookie.com',
          videoId: youtubeId,
          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            start: startSec,
            end: endSec,
            loop: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              const iframe = mountRef.current?.querySelector('iframe');
              if (iframe) {
                iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
                iframe.style.width = '100%';
                iframe.style.height = '100%';
                iframe.style.border = '0';
              }
              try {
                event.target.playVideo?.();
              } catch {
                // Autoplay may be blocked by browser
              }
              autoplayCheckId = window.setTimeout(() => {
                if (!cancelled && !startedPlaying) {
                  setNeedsUserPlay(true);
                }
              }, 1800);
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // 1 = PLAYING, 0 = ENDED
              if (event.data === 1) {
                startedPlaying = true;
                setNeedsUserPlay(false);
                if (stopTimerId === null) {
                  stopTimerId = window.setTimeout(closeCleanly, durationMs + 450);
                }
              } else if (event.data === 0) {
                closeCleanly();
              }
            },
            onError: (event) => {
              // Errors 2, 5, 100, 101, 150, 153 -> video unavailable or embedding disallowed
              if ([2, 5, 100, 101, 150, 153].includes(event.data) || event.data > 0) {
                markRedCarpetEmbedBlocked(youtubeId);
              }
              closeCleanly();
            },
          },
        });
      } catch {
        setUseFallbackIframe(true);
        stopTimerId = window.setTimeout(closeCleanly, durationMs + 5000);
      }
    });

    return () => {
      cancelled = true;
      clearTimers();
      try {
        playerRef.current?.stopVideo?.();
        playerRef.current?.destroy?.();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
    };
  }, [clip?.key]);

  if (!clip || !clip.entry.youtubeId) return null;

  const { youtubeId, startSec, endSec, label, channel } = clip.entry;
  const fallbackSrc = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&start=${startSec}&end=${endSec}&rel=0&modestbranding=1&playsinline=1&controls=1`;

  return (
    <aside
      aria-label={`Premiere screen: ${clip.creatureName}`}
      data-rc-embed-id={youtubeId}
      className="fixed right-3 sm:right-6 top-24 z-[60] w-[264px] sm:w-[300px] rounded-2xl bg-gradient-to-b from-red-950/95 via-slate-950/95 to-red-950/95 border-2 border-amber-300/70 shadow-[0_14px_40px_rgba(0,0,0,0.55),0_0_18px_rgba(251,191,36,0.28)] overflow-hidden text-white"
    >
      {/* Premiere mini-screen header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-amber-300/30 bg-red-950/80">
        <div className="flex items-center gap-2 min-w-0">
          <Film className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <div className="min-w-0 leading-tight">
            <p className="text-[11px] font-semibold text-amber-100 truncate">
              {clip.creatureName}
            </p>
            <p className="text-[9px] text-amber-200/75 truncate">
              {label} · {channel} ({startSec}–{endSec}s)
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Chiudi video"
          className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-amber-100/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Visible YouTube embed frame */}
      <div className="relative aspect-video w-full bg-black">
        {useFallbackIframe ? (
          <iframe
            src={fallbackSrc}
            title={`${clip.creatureName} — ${label}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0"
          />
        ) : (
          <div ref={mountRef} className="w-full h-full" />
        )}
      </div>

      {/* Visible autoplay-blocked helper (never hides the player) */}
      {needsUserPlay && !useFallbackIframe && (
        <button
          type="button"
          onClick={() => {
            try {
              playerRef.current?.playVideo?.();
              setNeedsUserPlay(false);
            } catch {
              // Keep visible so user can tap directly inside the YouTube iframe
            }
          }}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Premi Play per ascoltare
        </button>
      )}
    </aside>
  );
};
