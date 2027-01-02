import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlarmClock,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Award,
  Check,
  ChevronUp,
  Eye,
  EyeOff,
  Globe2,
  Mic,
  MicOff,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  Trophy,
  Users,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import { ClassesModal } from './components/ClassesModal';
import { CollectionModal } from './components/CollectionModal';
import { ChildrenHelpQueuePanel } from './components/ChildrenHelpQueuePanel';
import { FieldGuideModal } from './components/FieldGuideModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { TeacherHelpQueuePanel } from './components/TeacherHelpQueuePanel';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OnScreenTimerWidget } from './components/OnScreenTimerWidget';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SafariStage } from './components/SafariStage';
import { SettingsDrawer } from './components/SettingsDrawer';
import {
  BUILT_IN_CREATURES,
  BUILT_IN_WORLDS,
  DEFAULT_CLASS,
  DEFAULT_SETTINGS,
} from './data/builtInWorlds';
import { useAudioMonitor } from './hooks/useAudioMonitor';
import { useSafariEngine } from './hooks/useSafariEngine';
import {
  ClassRoster,
  OnScreenTimer,
  SafariCreature,
  SafariSettings,
  SafariWorld,
  SoundPresetId,
  StageCreatureInstance,
} from './types/safari';
import { getRedCarpetSoundProfile } from './data/redCarpetAudio';
import {
  playRedCarpetJingle,
  resumeAndPlayPendingRedCarpetJingle,
  stopRedCarpetJingle,
  unlockRedCarpetAudio,
} from './utils/redCarpetSynth';
import { playCreatureSound, playTimerFinishedSound } from './utils/chimes';
import {
  ACTIVE_CLASS_KEY,
  CLASSES_KEY,
  MIN_SPAWN_PACE_SECONDS,
  ONSCREEN_TIMERS_KEY,
  SETTINGS_KEY,
  StageProgressSnapshot,
  clearAllStageProgress,
  clearClassStageProgress,
  getStageProgressKey,
  loadAllStageProgress,
  loadOnScreenTimers,
  loadSafariState,
  loadStageProgress,
  markWorldDeleted,
  notifyStageProgressSynced,
  replaceClassStageProgress,
  saveActiveClassId,
  saveClasses,
  saveCreatures,
  saveOnScreenTimers,
  saveSettings,
  saveStageProgress,
  saveWorlds,
} from './utils/storage';
import {
  HELP_QUEUE_STORAGE_KEY,
  HelpQueueState,
  loadHelpQueueState,
  migrateLegacyHelpQueueRosters,
  saveHelpQueueState,
} from './utils/helpQueueStorage';

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [worlds, setWorlds] = useState<SafariWorld[]>(BUILT_IN_WORLDS);
  const [creatures, setCreatures] = useState<SafariCreature[]>(BUILT_IN_CREATURES);
  const [classes, setClasses] = useState<ClassRoster[]>([DEFAULT_CLASS]);
  const [activeClassId, setActiveClassId] = useState<string>(DEFAULT_CLASS.id);
  const [settings, setSettings] = useState<SafariSettings>(DEFAULT_SETTINGS);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [classesOpen, setClassesOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [worldSwitcherOpen, setWorldSwitcherOpen] = useState(false);
  const [timerComposerOpen, setTimerComposerOpen] = useState(false);
  const [teacherPanelOpen, setTeacherPanelOpen] = useState(false);
  const [childrenPanelOpen, setChildrenPanelOpen] = useState(false);
  const [topQueuePanel, setTopQueuePanel] = useState<'teacher' | 'children'>('children');
  const [helpQueueState, setHelpQueueState] = useState<HelpQueueState>(() =>
    loadHelpQueueState()
  );
  const [onScreenTimers, setOnScreenTimers] = useState<OnScreenTimer[]>(() =>
    loadOnScreenTimers()
  );
  const [inspectedCreature, setInspectedCreature] = useState<SafariCreature | null>(null);
  const [volumeOffset, setVolumeOffset] = useState<number>(0);

  const worldSwitcherRef = useRef<HTMLDivElement | null>(null);
  const onScreenTimersRef = useRef(onScreenTimers);
  onScreenTimersRef.current = onScreenTimers;
  const helpQueueStateRef = useRef(helpQueueState);
  helpQueueStateRef.current = helpQueueState;

  const incrementVolumeOffset = useCallback(() => {
    setVolumeOffset((prev) => Math.min(100, prev + 5));
  }, []);

  const decrementVolumeOffset = useCallback(() => {
    setVolumeOffset((prev) => Math.max(0, prev - 5));
  }, []);

  useEffect(() => {
    const isWritingTarget = (target: HTMLElement | null): boolean => {
      if (!target) return false;
      if (
        target.isContentEditable ||
        target.closest('[contenteditable="true"]') ||
        target.closest('[role="textbox"]')
      ) {
        return true;
      }
      if (target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return true;
      if (target.tagName === 'INPUT') {
        const type = ((target as HTMLInputElement).type || 'text').toLowerCase();
        return !['range', 'checkbox', 'radio', 'button', 'submit', 'reset'].includes(type);
      }
      return false;
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;

      if (e.code === 'Space' || e.key === ' ') {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        if (isWritingTarget(target)) return;
        e.preventDefault();
        setPausedRef.current(!pausedRef.current);
        return;
      }

      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      if (isWritingTarget(target) || target?.closest('[role="menu"]')) {
        return;
      }
      e.preventDefault();
      if (e.key === 'ArrowUp') {
        incrementVolumeOffset();
      } else {
        decrementVolumeOffset();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [incrementVolumeOffset, decrementVolumeOffset]);

  useEffect(() => {
    if (!worldSwitcherOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (worldSwitcherRef.current && !worldSwitcherRef.current.contains(e.target as Node)) {
        setWorldSwitcherOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWorldSwitcherOpen(false);
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [worldSwitcherOpen]);

  useEffect(() => {
    saveOnScreenTimers(onScreenTimers);
  }, [onScreenTimers]);

  useEffect(() => {
    saveHelpQueueState(helpQueueState);
  }, [helpQueueState]);

  useEffect(() => {
    let mounted = true;
    loadSafariState().then((data) => {
      if (!mounted) return;
      setWorlds(data.worlds);
      setCreatures(data.creatures);
      setClasses(data.classes);
      setActiveClassId(data.activeClassId);
      setHelpQueueState((prev) =>
        migrateLegacyHelpQueueRosters(prev, data.classes, data.activeClassId)
      );
      setSettings(data.settings);
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Keep classes, active class, notes/timers, and settings synced across browser tabs & page hide
  useEffect(() => {
    const flushTimers = () => {
      saveOnScreenTimers(onScreenTimersRef.current);
      saveHelpQueueState(helpQueueStateRef.current);
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushTimers();
      }
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CLASSES_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as ClassRoster[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setClasses(parsed);
          }
        } catch {
          // Ignore malformed storage payload
        }
      } else if (e.key === ACTIVE_CLASS_KEY && e.newValue) {
        setActiveClassId(e.newValue);
      } else if (e.key === ONSCREEN_TIMERS_KEY) {
        setOnScreenTimers(loadOnScreenTimers());
      } else if (e.key === HELP_QUEUE_STORAGE_KEY) {
        setHelpQueueState(loadHelpQueueState());
      } else if (e.key === SETTINGS_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Partial<SafariSettings>;
          setSettings((prev) => ({
            ...prev,
            ...parsed,
            spawnPaceSeconds: Math.max(
              MIN_SPAWN_PACE_SECONDS,
              parsed.spawnPaceSeconds ?? prev.spawnPaceSeconds
            ),
          }));
        } catch {
          // Ignore malformed storage payload
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', flushTimers);
    window.addEventListener('beforeunload', flushTimers);
    window.addEventListener('storage', handleStorage);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', flushTimers);
      window.removeEventListener('beforeunload', flushTimers);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const activeClass = useMemo(
    () => classes.find((c) => c.id === activeClassId) || classes[0] || DEFAULT_CLASS,
    [classes, activeClassId]
  );

  const activeClassQueueCount = useMemo(
    () => helpQueueState.queue.filter((t) => t.classId === activeClass.id).length,
    [helpQueueState.queue, activeClass.id]
  );
  const activeClassCalledTicket = helpQueueState.calledByClassId[activeClass.id] ?? null;

  const excludedWorldSet = useMemo(
    () => new Set(activeClass.excludedWorldIds || []),
    [activeClass.excludedWorldIds]
  );

  const enabledWorlds = useMemo(() => {
    const filtered = worlds.filter((w) => !excludedWorldSet.has(w.id));
    return filtered.length > 0 ? filtered : worlds;
  }, [worlds, excludedWorldSet]);

  const activeWorld = useMemo(
    () =>
      enabledWorlds.find((w) => w.id === activeClass.activeWorldId) ||
      enabledWorlds[0] ||
      worlds[0],
    [enabledWorlds, worlds, activeClass.activeWorldId]
  );

  // Respect per-class roster exclusions
  const worldCreatures = useMemo(() => {
    const excluded = new Set(activeClass.excludedCreatureIds || []);
    return creatures.filter((c) => c.worldId === activeWorld?.id && !excluded.has(c.id));
  }, [creatures, activeWorld?.id, activeClass.excludedCreatureIds]);

  const handleCreatureSpotted = useCallback(
    (creatureIds: string | string[], mode: 'increment' | 'ensure' = 'increment') => {
      const ids = Array.isArray(creatureIds) ? creatureIds : [creatureIds];
      if (ids.length === 0) return;

      setClasses((prev) => {
        let anyChanged = false;
        const next = prev.map((cls) => {
          if (cls.id !== activeClass.id) return cls;
          const nextSightings = { ...cls.sightings };
          let clsChanged = false;
          for (const id of ids) {
            const current = nextSightings[id] || 0;
            if (mode === 'ensure') {
              if (current === 0) {
                nextSightings[id] = 1;
                clsChanged = true;
              }
            } else {
              nextSightings[id] = current + 1;
              clsChanged = true;
            }
          }
          if (!clsChanged) return cls;
          anyChanged = true;
          return {
            ...cls,
            sightings: nextSightings,
          };
        });
        if (!anyChanged) return prev;
        saveClasses(next);
        return next;
      });
    },
    [activeClass.id]
  );

  const audio = useAudioMonitor(settings.sensitivity);
  const perceivedVolume = useMemo(() => {
    const base = audio.micActive ? audio.volume : 0;
    return Math.min(100, Math.max(0, base + volumeOffset));
  }, [audio.micActive, audio.volume, volumeOffset]);

  const [activeRedCarpetSpawn, setActiveRedCarpetSpawn] = useState<{
    key: number;
    creatureId: string;
    source: 'spawn' | 'manual';
  } | null>(null);
  const [redCarpetSoundBlocked, setRedCarpetSoundBlocked] = useState(false);
  const redCarpetClipSeqRef = useRef(0);
  const redCarpetClipSeenRef = useRef<number | null>(null);

  const bumpAudioUnlock = useCallback(() => {
    void resumeAndPlayPendingRedCarpetJingle({
      onEnded: () => setActiveRedCarpetSpawn(null),
    }).then((unlocked) => {
      if (unlocked) {
        setRedCarpetSoundBlocked(false);
      }
    });
  }, []);

  const triggerRedCarpetSound = useCallback(
    (creature: SafariCreature, source: 'spawn' | 'manual' = 'spawn') => {
      if (creature.worldId !== 'world-red-carpet' && !creature.presetId?.startsWith('rc_')) {
        return;
      }
      const profile = getRedCarpetSoundProfile(creature.presetId);
      if (!profile || profile.category === 'silent') {
        // Always stop any previous jingle when a silent character (Khaby Lame) arrives
        stopRedCarpetJingle();
        setRedCarpetSoundBlocked(false);
        setActiveRedCarpetSpawn(null);
        return;
      }
      redCarpetClipSeqRef.current += 1;
      const nextKey = Date.now() + redCarpetClipSeqRef.current;
      redCarpetClipSeenRef.current = null;
      setActiveRedCarpetSpawn({
        key: nextKey,
        creatureId: creature.id,
        source,
      });
      playRedCarpetJingle(profile, creature.name, {
        onStarted: () => setRedCarpetSoundBlocked(false),
        onBlocked: () => setRedCarpetSoundBlocked(true),
        onEnded: () => {
          setRedCarpetSoundBlocked(false);
          setActiveRedCarpetSpawn((curr) => (curr?.key === nextKey ? null : curr));
        },
      });
    },
    []
  );

  const handleManualPlayRedCarpetClip = useCallback(
    (creature: SafariCreature) => {
      void unlockRedCarpetAudio();
      triggerRedCarpetSound(creature, 'manual');
    },
    [triggerRedCarpetSound]
  );

  // Stop any Red Carpet audio when switching away from the Red Carpet world
  useEffect(() => {
    if (activeWorld?.id !== 'world-red-carpet') {
      stopRedCarpetJingle();
      setRedCarpetSoundBlocked(false);
      setActiveRedCarpetSpawn(null);
    }
  }, [activeWorld?.id]);

  // Stop Red Carpet synth on component unmount
  useEffect(() => {
    return () => {
      stopRedCarpetJingle();
    };
  }, []);

  // Unlock blocked arrival jingle automatically on next user interaction anywhere in the game
  useEffect(() => {
    if (!redCarpetSoundBlocked) return;
    const handleUnlock = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-rc-sound-on="true"]')) return;
      bumpAudioUnlock();
    };
    window.addEventListener('pointerdown', handleUnlock, { once: true, capture: true });
    window.addEventListener('keydown', handleUnlock, { once: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock, { capture: true });
      window.removeEventListener('keydown', handleUnlock, { capture: true });
    };
  }, [redCarpetSoundBlocked, bumpAudioUnlock]);

  const engine = useSafariEngine(
    activeClass.id,
    activeWorld,
    worldCreatures,
    perceivedVolume,
    settings,
    activeClass.sightings,
    handleCreatureSpotted,
    triggerRedCarpetSound
  );

  // Stop arrival audio immediately if the spawned celebrity gets startled or leaves the stage
  useEffect(() => {
    if (!activeRedCarpetSpawn || activeRedCarpetSpawn.source !== 'spawn') return;
    const { key, creatureId } = activeRedCarpetSpawn;
    const isOnStage = engine.stageInstances.some((inst) => inst.creatureId === creatureId);
    const isStartled = engine.startledCreatureIds.includes(creatureId);
    if (isOnStage && !isStartled) {
      redCarpetClipSeenRef.current = key;
      return;
    }
    if (isStartled || (redCarpetClipSeenRef.current === key && !isOnStage)) {
      stopRedCarpetJingle();
      setRedCarpetSoundBlocked(false);
      setActiveRedCarpetSpawn(null);
    }
  }, [activeRedCarpetSpawn, engine.stageInstances, engine.startledCreatureIds]);

  const activeWorldRef = useRef(activeWorld);
  activeWorldRef.current = activeWorld;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const setPausedRef = useRef(engine.setPaused);
  setPausedRef.current = engine.setPaused;
  const pausedRef = useRef(engine.paused);
  pausedRef.current = engine.paused;

  const handleSelectStageCreature = useCallback((creature: SafariCreature) => {
    playCreatureSound(creature, activeWorldRef.current);
    setInspectedCreature(creature);
  }, []);

  // Tick all running On-Screen Timers via Date.now() deltas so switching tabs never pauses them
  const hasRunningTimers = onScreenTimers.some((t) => t.kind === 'timer' && t.running);
  useEffect(() => {
    if (!hasRunningTimers) return;
    let lastTickAt = Date.now();

    const stepTimers = () => {
      const now = Date.now();
      const elapsedSec = Math.floor((now - lastTickAt) / 1000);
      if (elapsedSec <= 0) return;
      lastTickAt += elapsedSec * 1000;

      const current = onScreenTimersRef.current;
      let finishedTimer: OnScreenTimer | null = null;
      const next = current.map((timer) => {
        if (timer.kind !== 'timer' || !timer.running || timer.remainingSeconds <= 0) {
          return timer;
        }
        const nextRemaining = Math.max(0, timer.remainingSeconds - elapsedSec);
        if (nextRemaining === 0 && timer.remainingSeconds > 0 && !finishedTimer) {
          finishedTimer = timer;
        }
        return {
          ...timer,
          remainingSeconds: nextRemaining,
          running: nextRemaining > 0,
        };
      });

      setOnScreenTimers(next);

      if (finishedTimer) {
        const ended: OnScreenTimer = finishedTimer;
        setPausedRef.current(true, `"${ended.label}" finished`);
        playTimerFinishedSound(
          activeWorldRef.current,
          settingsRef.current,
          ended.soundOverride
        );
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        stepTimers();
      }
    };

    const id = window.setInterval(stepTimers, 500);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [hasRunningTimers]);

  const handleSelectWorld = (worldId: string) => {
    setClasses((prev) => {
      const next = prev.map((cls) =>
        cls.id === activeClass.id ? { ...cls, activeWorldId: worldId } : cls
      );
      saveClasses(next);
      return next;
    });
    setInspectedCreature(null);
  };

  const handleUpdateSettings = (patch: Partial<SafariSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  };

  const handleDeleteWorld = (worldId: string) => {
    if (worlds.length <= 1) return;
    markWorldDeleted(worldId);

    const remainingWorlds = worlds.filter((w) => w.id !== worldId);
    const fallbackWorldId = remainingWorlds[0]?.id || '';

    setWorlds(remainingWorlds);
    saveWorlds(remainingWorlds);

    setCreatures((prev) => {
      const next = prev.filter((c) => c.worldId !== worldId);
      saveCreatures(next);
      return next;
    });

    setClasses((prev) => {
      const next = prev.map((cls) => ({
        ...cls,
        activeWorldId: cls.activeWorldId === worldId ? fallbackWorldId : cls.activeWorldId,
        excludedWorldIds: (cls.excludedWorldIds || []).filter((id) => id !== worldId),
      }));
      saveClasses(next);
      return next;
    });
  };

  const handleResetCurrentClassEmpty = useCallback(() => {
    clearClassStageProgress(activeClass.id);
    engine.resetSanctuary(true);
    setClasses((prev) => {
      const next = prev.map((cls) =>
        cls.id === activeClass.id
          ? {
              ...cls,
              sightings: {},
              legacySightings: undefined,
            }
          : cls
      );
      saveClasses(next);
      return next;
    });
  }, [activeClass.id, engine.resetSanctuary]);

  const handleResetAllWorldsEmpty = () => {
    clearAllStageProgress();
    engine.resetSanctuary(true);
    setClasses((prev) => {
      const next = prev.map((cls) => ({
        ...cls,
        sightings: {},
        legacySightings: undefined,
      }));
      saveClasses(next);
      return next;
    });
  };

  const handleManualAddCreature = useCallback(
    (creature: SafariCreature) => {
      setClasses((prev) => {
        const next = prev.map((cls) => {
          if (cls.id !== activeClass.id) return cls;
          return {
            ...cls,
            sightings: {
              ...cls.sightings,
              [creature.id]: (cls.sightings[creature.id] || 0) + 1,
            },
          };
        });
        saveClasses(next);
        return next;
      });

      if (creature.worldId === activeWorld?.id) {
        engine.addCreatureToStage(creature);
      } else {
        const existingSnap = loadStageProgress(activeClass.id, creature.worldId);
        const prevInstances: StageCreatureInstance[] = Array.isArray(existingSnap?.stageInstances)
          ? existingSnap.stageInstances
          : (existingSnap?.visibleCreatureIds || []).map((id, idx) => ({
              instanceId: `inst-snap-${id}-${idx}`,
              creatureId: id,
              offsetX: 0,
              offsetY: 0,
              scaleMod: 1,
            }));
        const existingCount = prevInstances.filter(
          (inst) => inst.creatureId === creature.id
        ).length;
        const spreadDir = existingCount % 2 === 0 ? 1 : -1;
        const newInst: StageCreatureInstance = {
          instanceId: `inst-manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          creatureId: creature.id,
          offsetX: existingCount === 0 ? 0 : spreadDir * (8 + Math.random() * 14),
          offsetY: existingCount === 0 ? 0 : (Math.random() - 0.5) * 14,
          scaleMod: existingCount === 0 ? 1 : 0.88 + Math.random() * 0.22,
          flipXMod: existingCount % 2 === 1,
        };
        const nextInstances = [...prevInstances, newInst];
        const nextVisible = Array.from(new Set(nextInstances.map((i) => i.creatureId)));
        saveStageProgress(activeClass.id, creature.worldId, {
          visibleCreatureIds: nextVisible,
          stageInstances: nextInstances,
          calmAccumMs: existingSnap?.calmAccumMs ?? 0,
          paused: existingSnap?.paused ?? false,
          autoPausedReason: existingSnap?.autoPausedReason ?? null,
          timerSecondsRemaining: existingSnap?.timerSecondsRemaining ?? null,
          updatedAt: Date.now(),
        });
        if (settings.chimesEnabled) {
          const targetWorld = worlds.find((w) => w.id === creature.worldId);
          playCreatureSound(creature, targetWorld);
        }
      }
    },
    [activeClass.id, activeWorld?.id, engine.addCreatureToStage, settings.chimesEnabled, worlds]
  );

  const handleManualRemoveCreature = useCallback(
    (creature: SafariCreature) => {
      setClasses((prev) => {
        const next = prev.map((cls) => {
          if (cls.id !== activeClass.id) return cls;
          const nextSightings = { ...cls.sightings };
          delete nextSightings[creature.id];
          return {
            ...cls,
            sightings: nextSightings,
          };
        });
        saveClasses(next);
        return next;
      });

      if (creature.worldId === activeWorld?.id) {
        engine.removeCreatureFromStage(creature.id);
      } else {
        const existingSnap = loadStageProgress(activeClass.id, creature.worldId);
        if (existingSnap) {
          const prevInstances: StageCreatureInstance[] = Array.isArray(existingSnap.stageInstances)
            ? existingSnap.stageInstances
            : (existingSnap.visibleCreatureIds || []).map((id, idx) => ({
                instanceId: `inst-snap-${id}-${idx}`,
                creatureId: id,
                offsetX: 0,
                offsetY: 0,
                scaleMod: 1,
              }));
          const nextInstances = prevInstances.filter(
            (inst) => inst.creatureId !== creature.id
          );
          const nextVisible = Array.from(new Set(nextInstances.map((i) => i.creatureId)));
          saveStageProgress(activeClass.id, creature.worldId, {
            ...existingSnap,
            visibleCreatureIds: nextVisible,
            stageInstances: nextInstances,
            updatedAt: Date.now(),
          });
        }
      }
    },
    [activeClass.id, activeWorld?.id, engine.removeCreatureFromStage]
  );

  const { currentStageCounts, currentAnimalsByClass } = useMemo(() => {
    const countsForActiveClass: Record<string, number> = {};
    const animalsByClass: Record<string, number> = {};
    const allSnapshots =
      collectionOpen || leaderboardOpen ? loadAllStageProgress() : {};
    const liveKey = getStageProgressKey(activeClass.id, activeWorld?.id || '');

    if (collectionOpen) {
      for (const inst of engine.stageInstances) {
        countsForActiveClass[inst.creatureId] =
          (countsForActiveClass[inst.creatureId] || 0) + 1;
      }
      const prefix = `${activeClass.id}::`;
      for (const [key, snap] of Object.entries(allSnapshots)) {
        if (!key.startsWith(prefix) || key === liveKey || !snap || typeof snap !== 'object') continue;
        if (Array.isArray(snap.stageInstances)) {
          for (const inst of snap.stageInstances) {
            countsForActiveClass[inst.creatureId] =
              (countsForActiveClass[inst.creatureId] || 0) + 1;
          }
        } else {
          for (const id of snap.visibleCreatureIds || []) {
            countsForActiveClass[id] = (countsForActiveClass[id] || 0) + 1;
          }
        }
      }
    }

    if (leaderboardOpen) {
      const validWorldIds = new Set(worlds.map((w) => w.id));
      for (const cls of classes) {
        const excludedWorlds = new Set(cls.excludedWorldIds || []);
        const excludedCreatures = new Set(cls.excludedCreatureIds || []);
        let total = 0;

        if (cls.id === activeClass.id) {
          total += engine.stageInstances.filter(
            (inst) => !excludedCreatures.has(inst.creatureId)
          ).length;
        }

        const prefix = `${cls.id}::`;
        for (const [key, snap] of Object.entries(allSnapshots)) {
          if (!key.startsWith(prefix) || !snap || typeof snap !== 'object') continue;
          if (cls.id === activeClass.id && key === liveKey) continue;
          const wId = key.slice(prefix.length);
          if (!validWorldIds.has(wId) || excludedWorlds.has(wId)) continue;
          if (Array.isArray(snap.stageInstances)) {
            total += snap.stageInstances.filter(
              (inst) => !excludedCreatures.has(inst.creatureId)
            ).length;
          } else {
            total += (snap.visibleCreatureIds || []).filter(
              (id) => !excludedCreatures.has(id)
            ).length;
          }
        }
        animalsByClass[cls.id] = total;
      }
    }

    return {
      currentStageCounts: countsForActiveClass,
      currentAnimalsByClass: animalsByClass,
    };
  }, [
    collectionOpen,
    leaderboardOpen,
    engine.stageInstances,
    activeClass.id,
    activeWorld?.id,
    classes,
    worlds,
  ]);

  // Class handlers
  const handleSelectClass = (classId: string) => {
    setActiveClassId(classId);
    saveActiveClassId(classId);
    setInspectedCreature(null);
  };

  const handleCreateClass = (name: string) => {
    const newClass: ClassRoster = {
      id: `class-${Date.now()}`,
      name,
      activeWorldId: activeWorld.id,
      sightings: {},
      excludedCreatureIds: [],
      createdAt: Date.now(),
    };
    setClasses((prev) => {
      const next = [...prev, newClass];
      saveClasses(next);
      return next;
    });
    handleSelectClass(newClass.id);
  };

  const handleRenameClass = (classId: string, name: string) => {
    setClasses((prev) => {
      const next = prev.map((c) => (c.id === classId ? { ...c, name } : c));
      saveClasses(next);
      return next;
    });
  };

  const handleDeleteClass = (classId: string) => {
    setClasses((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((c) => c.id !== classId);
      saveClasses(next);
      if (activeClassId === classId) {
        handleSelectClass(next[0].id);
      }
      return next;
    });
  };

  const handleToggleCreatureForClass = (classId: string, creatureId: string) => {
    setClasses((prev) => {
      const next = prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const excluded = new Set(cls.excludedCreatureIds || []);
        if (excluded.has(creatureId)) {
          excluded.delete(creatureId);
        } else {
          excluded.add(creatureId);
        }
        return { ...cls, excludedCreatureIds: Array.from(excluded) };
      });
      saveClasses(next);
      return next;
    });
  };

  const handleToggleWorldForClass = (classId: string, worldId: string) => {
    setClasses((prev) => {
      const next = prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const excluded = new Set(cls.excludedWorldIds || []);
        if (excluded.has(worldId)) {
          excluded.delete(worldId);
        } else {
          const remaining = worlds.filter((w) => w.id !== worldId && !excluded.has(w.id));
          if (remaining.length === 0) return cls;
          excluded.add(worldId);
        }
        const nextExcluded = Array.from(excluded);
        const enabledForClass = worlds.filter((w) => !excluded.has(w.id));
        const nextActiveWorldId =
          cls.activeWorldId === worldId && excluded.has(worldId) && enabledForClass[0]
            ? enabledForClass[0].id
            : cls.activeWorldId;
        return {
          ...cls,
          activeWorldId: nextActiveWorldId,
          excludedWorldIds: nextExcluded,
        };
      });
      saveClasses(next);
      return next;
    });
  };

  const handleImportProgressClasses = (
    importedClasses: ClassRoster[],
    nextActiveId: string,
    stageProgressByClassId?: Record<string, Record<string, StageProgressSnapshot>>
  ) => {
    const stageEntries = stageProgressByClassId
      ? Object.entries(stageProgressByClassId)
      : [];
    if (stageEntries.length > 0) {
      for (const [classId, worldSnapshots] of stageEntries) {
        replaceClassStageProgress(classId, worldSnapshots);
      }
      notifyStageProgressSynced();
    }
    setClasses((prev) => {
      const mergedMap = new Map(prev.map((c) => [c.id, c]));
      for (const imp of importedClasses) {
        mergedMap.set(imp.id, imp);
      }
      const next = Array.from(mergedMap.values());
      saveClasses(next);
      return next;
    });
    if (nextActiveId) {
      handleSelectClass(nextActiveId);
    }
  };

  const handleMergeShySafariContent = (
    newWorlds: SafariWorld[],
    newCreatures: SafariCreature[],
    classSync?: { classes: ClassRoster[]; activeClassId: string }
  ) => {
    if (newWorlds.length > 0) {
      setWorlds((prev) => {
        const map = new Map(prev.map((w) => [w.id, w]));
        newWorlds.forEach((w) => {
          if (!map.has(w.id)) map.set(w.id, w);
        });
        const next = Array.from(map.values());
        saveWorlds(next);
        return next;
      });
    }
    if (newCreatures.length > 0) {
      setCreatures((prev) => {
        const map = new Map(prev.map((c) => [c.id, c]));
        newCreatures.forEach((c) => {
          if (!map.has(c.id)) map.set(c.id, c);
        });
        const next = Array.from(map.values());
        saveCreatures(next);
        return next;
      });
    }
    if (classSync) {
      handleImportProgressClasses(classSync.classes, classSync.activeClassId);
    }
  };

  const handleToggleTimerComposer = useCallback(() => {
    setTimerComposerOpen((v) => !v);
  }, []);

  // On-Screen Draggable Text & Timer handlers
  const handleAddOnScreenTimer = useCallback(
    (
      kind: 'timer' | 'text',
      label: string,
      durationSeconds: number,
      soundOverride: 'world-default' | SoundPresetId
    ) => {
      setOnScreenTimers((prev) => {
        const offsetIndex = prev.length % 5;
        const timer: OnScreenTimer = {
          id: `timer-${Date.now()}`,
          kind,
          label,
          durationSeconds,
          remainingSeconds: durationSeconds,
          running: kind === 'timer',
          x: 24 + offsetIndex * 28,
          y: 112 + offsetIndex * 42,
          width: kind === 'text' ? 320 : 300,
          height: kind === 'text' ? 140 : undefined,
          soundOverride,
        };
        return [...prev, timer];
      });
    },
    []
  );

  const handleToggleOnScreenTimer = useCallback((id: string) => {
    setOnScreenTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              running: t.remainingSeconds === 0 ? false : !t.running,
            }
          : t
      )
    );
  }, []);

  const handleResetOnScreenTimer = useCallback((id: string) => {
    setOnScreenTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, remainingSeconds: t.durationSeconds, running: false } : t
      )
    );
  }, []);

  const handleUpdateTimerLabel = useCallback((id: string, label: string) => {
    setOnScreenTimers((prev) => prev.map((t) => (t.id === id ? { ...t, label } : t)));
  }, []);

  const handleMoveTimer = useCallback((id: string, x: number, y: number) => {
    setOnScreenTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, x, y } : t))
    );
  }, []);

  const handleResizeTimer = useCallback((id: string, width: number, height: number) => {
    setOnScreenTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, width, height } : t))
    );
  }, []);

  const handleAddMinuteToTimer = useCallback((id: string) => {
    setOnScreenTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              durationSeconds: t.durationSeconds + 60,
              remainingSeconds: t.remainingSeconds + 60,
            }
          : t
      )
    );
  }, []);

  const handleRemoveOnScreenTimer = useCallback((id: string) => {
    setOnScreenTimers((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const isOverLimit = perceivedVolume >= settings.noiseThreshold;
  const warnMargin = Math.max(3, Math.min(8, Math.round(settings.noiseThreshold * 0.12)));
  const isAroundLimit = !isOverLimit && perceivedVolume >= settings.noiseThreshold - warnMargin;
  const statusText = engine.paused
    ? 'Meter Paused'
    : engine.status === 'STORM'
      ? 'Storm Active'
      : isOverLimit
        ? 'Too Loud'
        : isAroundLimit
          ? 'Getting Loud'
          : 'Calm Habitat';

  const metSpeciesCount = useMemo(() => {
    const visibleSet = new Set(engine.visibleCreatureIds);
    return worldCreatures.filter(
      (c) => (activeClass.sightings[c.id] || 0) > 0 || visibleSet.has(c.id)
    ).length;
  }, [worldCreatures, activeClass.sightings, engine.visibleCreatureIds]);

  if (!loaded || !activeWorld) {
    return (
      <div className="h-screen w-screen bg-slate-950 flex items-center justify-center text-slate-200 text-sm">
        Preparing sanctuary...
      </div>
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-950">
      {/* Full-Bleed Live Sanctuary Stage */}
      <SafariStage
        world={activeWorld}
        creatures={worldCreatures}
        visibleCreatureIds={engine.visibleCreatureIds}
        stageInstances={engine.stageInstances}
        startledCreatureIds={engine.startledCreatureIds}
        startledInstanceIds={engine.startledInstanceIds}
        status={engine.status}
        isOverLimit={engine.isOverLimit}
        disturbanceMeter={engine.disturbanceMeter}
        fieldGuideEnabled={settings.fieldGuideEnabled}
        onSelectCreature={handleSelectStageCreature}
      />

      {/* World Complete Celebration Banner */}
      {engine.showWorldComplete && (
        <div className="pointer-events-none absolute inset-x-0 top-24 z-40 flex justify-center px-4">
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-emerald-950/95 border border-emerald-400/50 px-4 py-3 text-white shadow-2xl">
            <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="text-xs sm:text-sm">
              <p className="font-semibold text-emerald-200">
                All {worldCreatures.length} species discovered in {activeWorld.name}!
              </p>
              <p className="text-slate-200 text-[11px] sm:text-xs">
                Stay calm and more creatures will keep arriving to join the habitat.
              </p>
            </div>
            <button
              type="button"
              onClick={engine.dismissWorldComplete}
              aria-label="Dismiss celebration"
              className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Draggable On-Screen Texts & Timers */}
      <OnScreenTimerWidget
        timers={onScreenTimers}
        composerOpen={timerComposerOpen}
        activeWorldName={activeWorld.name}
        onToggleComposer={handleToggleTimerComposer}
        onAddTimer={handleAddOnScreenTimer}
        onToggleTimer={handleToggleOnScreenTimer}
        onResetTimer={handleResetOnScreenTimer}
        onUpdateTimerLabel={handleUpdateTimerLabel}
        onMoveTimer={handleMoveTimer}
        onResizeTimer={handleResizeTimer}
        onAddMinute={handleAddMinuteToTimer}
        onRemoveTimer={handleRemoveOnScreenTimer}
      />

      {/* Separate Non-Blocking Floating Teacher & Children Help Queue Panels */}
      <TeacherHelpQueuePanel
        open={teacherPanelOpen}
        gameClasses={classes}
        activeClass={activeClass}
        state={helpQueueState}
        zIndex={topQueuePanel === 'teacher' ? 46 : 45}
        onFocus={() => setTopQueuePanel('teacher')}
        onSelectGameClass={handleSelectClass}
        onChangeState={setHelpQueueState}
        onClose={() => setTeacherPanelOpen(false)}
      />
      <ChildrenHelpQueuePanel
        open={childrenPanelOpen}
        activeClass={activeClass}
        state={helpQueueState}
        zIndex={topQueuePanel === 'children' ? 46 : 45}
        onFocus={() => setTopQueuePanel('children')}
        onChangeState={setHelpQueueState}
        onOpenTeacherStudents={() => {
          setTeacherPanelOpen(true);
          setTopQueuePanel('teacher');
        }}
        onClose={() => setChildrenPanelOpen(false)}
      />

      {/* Top HUD Bar or Compact Hidden-Controls Strip */}
      {!settings.projectorCleanMode ? (
        <header className="absolute inset-x-0 top-0 z-40 px-3 sm:px-6 py-3 sm:py-4 flex flex-wrap lg:flex-nowrap items-start lg:items-center justify-between gap-x-3 gap-y-2">
          {/* World Title + Live Counters */}
          <div className="min-w-0 max-w-full">
            <h1 className="text-lg sm:text-2xl font-semibold text-white tracking-tight truncate drop-shadow-sm">
              {activeWorld.name}
            </h1>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-slate-100/90">
              <span className="font-mono-tabular whitespace-nowrap">
                {metSpeciesCount} / {worldCreatures.length} Species
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular whitespace-nowrap">
                {engine.stageInstances.length} On Stage
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium whitespace-nowrap">
                {engine.status === 'STORM' && <Wind className="w-3.5 h-3.5 text-amber-300" />}
                {engine.status === 'WARNING' && (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                )}
                {statusText}
              </span>
            </div>
          </div>

          {/* Primary Action Controls */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 max-w-full lg:shrink-0">
            <button
              type="button"
              onClick={() => setClassesOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-950/80 border border-white/20 text-white hover:bg-slate-900/95 transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-40"
            >
              <Users className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span className="truncate">{activeClass.name}</span>
            </button>

            <button
              type="button"
              onClick={() => setLeaderboardOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-950/80 border border-white/20 text-white hover:bg-slate-900/95 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">Leaderboard</span>
            </button>

            <button
              type="button"
              onClick={() => setCollectionOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-950/80 border border-white/20 text-white hover:bg-slate-900/95 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-emerald-300" />
              <span className="hidden sm:inline">Collection</span>
            </button>

            <button
              type="button"
              onClick={handleToggleTimerComposer}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                timerComposerOpen
                  ? 'bg-emerald-600/95 border-emerald-400/50 text-white'
                  : 'bg-slate-950/80 border-white/20 text-white hover:bg-slate-900/95'
              }`}
            >
              <AlarmClock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Text & Timers</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setChildrenPanelOpen((prev) => {
                  const next = !prev;
                  if (next) setTopQueuePanel('children');
                  return next;
                });
              }}
              aria-pressed={childrenPanelOpen}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                childrenPanelOpen
                  ? 'bg-emerald-500/95 border-emerald-300/60 text-slate-950'
                  : 'bg-slate-950/80 border-white/20 text-white hover:bg-slate-900/95'
              }`}
            >
              <Ticket
                className={`w-3.5 h-3.5 shrink-0 ${
                  childrenPanelOpen ? 'text-slate-950' : 'text-emerald-300'
                }`}
              />
              <span className="hidden sm:inline">Children</span>
              {(activeClassCalledTicket || activeClassQueueCount > 0) && (
                <span
                  className={`font-mono-tabular px-1.5 py-0.5 text-[10px] leading-none font-bold rounded-full ${
                    activeClassCalledTicket
                      ? childrenPanelOpen
                        ? 'bg-slate-950 text-amber-300'
                        : 'bg-amber-400 text-slate-950'
                      : childrenPanelOpen
                        ? 'bg-slate-950/85 text-white'
                        : 'bg-emerald-500/90 text-slate-950'
                  }`}
                >
                  {activeClassCalledTicket
                    ? `#${activeClassCalledTicket.number}`
                    : activeClassQueueCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setTeacherPanelOpen((prev) => {
                  const next = !prev;
                  if (next) setTopQueuePanel('teacher');
                  return next;
                });
              }}
              aria-pressed={teacherPanelOpen}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                teacherPanelOpen
                  ? 'bg-amber-400/95 border-amber-200/70 text-slate-950'
                  : 'bg-slate-950/80 border-white/20 text-white hover:bg-slate-900/95'
              }`}
            >
              <ShieldCheck
                className={`w-3.5 h-3.5 shrink-0 ${
                  teacherPanelOpen ? 'text-slate-950' : 'text-amber-300'
                }`}
              />
              <span className="hidden sm:inline">Teacher</span>
              {activeClassQueueCount > 0 && (
                <span
                  className={`font-mono-tabular px-1.5 py-0.5 text-[10px] leading-none font-bold rounded-full ${
                    teacherPanelOpen
                      ? 'bg-slate-950 text-amber-300'
                      : 'bg-amber-400 text-slate-950'
                  }`}
                >
                  {activeClassQueueCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                bumpAudioUnlock();
                if (audio.micActive) {
                  audio.disableMicrophone();
                } else {
                  audio.enableMicrophone();
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                audio.micActive
                  ? 'bg-emerald-600/95 border-emerald-400/50 text-white hover:bg-emerald-600'
                  : 'bg-slate-950/80 border-white/20 text-white hover:bg-slate-900/95'
              }`}
            >
              {audio.micActive ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">
                {audio.micActive ? 'Mic On' : 'Use Mic'}
              </span>
            </button>

            <PWAInstallButton variant="header" />

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open monitor settings"
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/80 border border-white/20 text-white hover:bg-slate-900/95 transition-colors shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleUpdateSettings({ projectorCleanMode: true })}
              aria-label="Hide controls"
              title="Hide Controls"
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/80 border border-white/20 text-white hover:bg-slate-900/95 transition-colors shrink-0 cursor-pointer"
            >
              <EyeOff className="w-4 h-4" />
            </button>
          </div>
        </header>
      ) : (
        <div className="absolute inset-x-0 top-0 z-40 px-4 sm:px-6 py-4 flex items-center justify-between gap-4 pointer-events-none">
          <div className="pointer-events-auto rounded-lg bg-slate-950/75 border border-white/15 px-3.5 py-2 text-white">
            <span className="text-xs font-semibold tracking-tight">{activeWorld.name}</span>
            <span className="mx-2 text-white/40" aria-hidden="true">·</span>
            <span className="text-xs font-mono-tabular text-emerald-300 font-semibold">
              {metSpeciesCount} / {worldCreatures.length} Species ·{' '}
              {engine.stageInstances.length} Here
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleUpdateSettings({ projectorCleanMode: false })}
            className="pointer-events-auto flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-slate-950/75 text-white/90 hover:bg-slate-950/90 hover:text-white border border-white/15 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Show Controls
          </button>
        </div>
      )}

      {/* Bottom Compact Sound Meter & Quietness Bar (always visible including when controls are hidden) */}
      <div className="absolute inset-x-0 bottom-0 z-40 px-4 sm:px-6 pb-16 md:pb-5 flex justify-center pointer-events-none">
        <div className="pointer-events-auto w-full max-w-xl lg:max-w-2xl xl:max-w-3xl rounded-2xl bg-slate-950/85 border border-white/15 px-4 sm:px-5 py-3 text-white shadow-xl flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          {/* Ambient Sound Meter with Threshold Marker */}
          <div className="flex-1 space-y-1.5 min-w-0">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-100">
                <Volume2
                  className={`w-3.5 h-3.5 transition-colors ${
                    engine.paused
                      ? 'text-slate-400'
                      : isOverLimit
                        ? 'text-red-400'
                        : isAroundLimit
                          ? 'text-amber-300'
                          : 'text-emerald-400'
                  }`}
                />
                {engine.paused
                  ? engine.autoPausedReason
                    ? `Paused · ${engine.autoPausedReason}`
                    : 'Noise Meter Paused'
                  : audio.micActive
                    ? volumeOffset > 0
                      ? `Live Microphone (+${volumeOffset})`
                      : 'Live Microphone'
                    : volumeOffset > 0
                      ? `Meter Boost (+${volumeOffset})`
                      : 'Microphone Off'}
              </span>
              <span className="font-mono-tabular text-slate-200">
                {engine.paused
                  ? 'Paused'
                  : !audio.micActive && volumeOffset === 0
                    ? 'Click Connect Mic'
                    : (
                      <>
                        <span
                          className={
                            isOverLimit
                              ? 'text-red-400 font-semibold'
                              : isAroundLimit
                                ? 'text-amber-300 font-medium'
                                : 'text-slate-200'
                          }
                        >
                          {perceivedVolume}
                        </span>
                        <span className="text-slate-400"> / {settings.noiseThreshold} limit</span>
                      </>
                    )}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative h-2.5 flex-1 rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-colors duration-100 ${
                    engine.paused
                      ? 'bg-slate-400/60'
                      : isOverLimit
                        ? 'bg-red-500'
                        : isAroundLimit
                          ? 'bg-amber-400'
                          : 'bg-emerald-400'
                  }`}
                  style={{
                    width: `${
                      engine.paused || (!audio.micActive && volumeOffset === 0)
                        ? 0
                        : Math.min(100, perceivedVolume)
                    }%`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)] pointer-events-none"
                  style={{ left: `${settings.noiseThreshold}%` }}
                />
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={decrementVolumeOffset}
                  disabled={volumeOffset === 0}
                  aria-label="Decrease perceived volume by 5 (Down Arrow)"
                  title="Decrease perceived volume -5 (Down Arrow)"
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md border text-[11px] font-mono-tabular transition-colors ${
                    volumeOffset === 0
                      ? 'border-white/10 bg-white/5 text-white/30 cursor-not-allowed'
                      : 'border-white/20 bg-white/10 hover:bg-white/20 text-white cursor-pointer'
                  }`}
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={incrementVolumeOffset}
                  aria-label="Increment perceived volume by 5 (Up Arrow)"
                  title="Increase perceived volume +5 (Up Arrow)"
                  className="inline-flex items-center justify-center gap-0.5 h-6 px-2 rounded-md border border-white/20 bg-white/10 hover:bg-white/20 text-[11px] font-mono-tabular font-semibold text-white transition-colors cursor-pointer"
                >
                  <ArrowUp className="w-3 h-3 text-emerald-300" />
                  <span>+5</span>
                </button>
              </div>
            </div>

            {!audio.micActive && audio.micError && (
              <p className="text-[11px] text-amber-200 truncate">{audio.micError}</p>
            )}
          </div>

          {!audio.micActive && (
            <button
              type="button"
              onClick={() => {
                bumpAudioUnlock();
                audio.enableMicrophone();
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              Connect Mic
            </button>
          )}

          {/* Animal Count / Next Creature ETA / Session Timer */}
          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-white/15 pt-2 sm:pt-0 sm:pl-4">
            <div className="text-left sm:text-right w-full sm:w-56 shrink-0 min-w-0">
              <p className="text-[11px] text-slate-300 font-mono-tabular truncate">
                {metSpeciesCount} / {worldCreatures.length} Species ·{' '}
                {engine.stageInstances.length} Here
              </p>
              <p className="text-xs font-mono-tabular font-semibold text-white truncate">
                {engine.status === 'STORM'
                  ? 'Waiting for calm'
                  : engine.paused
                    ? engine.nextCreatureEtaSeconds !== null
                      ? `Paused · Next ${formatTimer(engine.nextCreatureEtaSeconds)}`
                      : 'Paused'
                    : engine.isOverLimit
                      ? engine.nextCreatureEtaSeconds !== null
                        ? `Too loud · Next ${formatTimer(engine.nextCreatureEtaSeconds)}`
                        : 'Too loud · Settling'
                      : engine.nextCreatureEtaSeconds !== null
                        ? `Next creature ${formatTimer(engine.nextCreatureEtaSeconds)} · ${engine.calmProgress}%`
                        : `${engine.calmProgress}% calm`}
              </p>
            </div>

            {engine.timerSecondsRemaining !== null && (
              <button
                type="button"
                onClick={engine.timerRunning ? engine.pauseTimer : engine.startTimer}
                className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 w-[76px] shrink-0 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono-tabular font-semibold text-white transition-colors cursor-pointer"
              >
                {engine.timerRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                {formatTimer(engine.timerSecondsRemaining)}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                bumpAudioUnlock();
                engine.setPaused(!engine.paused);
              }}
              className={`px-2.5 py-1.5 w-[68px] text-center shrink-0 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                engine.paused
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  : 'bg-white/10 hover:bg-white/20 text-white font-medium'
              }`}
            >
              {engine.paused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Right Place / Habitat Toggle (Shy Safari style) */}
      {!settings.projectorCleanMode && (
        <div
          ref={worldSwitcherRef}
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-40"
        >
          {worldSwitcherOpen && (
            <div
              role="menu"
              aria-label="Choose a habitat"
              className="absolute bottom-full right-0 mb-2.5 w-72 max-h-[65vh] overflow-y-auto rounded-2xl bg-slate-950/95 border border-white/20 shadow-2xl p-2 text-white"
            >
              <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                <span>Switch Place</span>
                <span className="font-mono-tabular">{enabledWorlds.length} places</span>
              </div>
              <div className="mt-1.5 space-y-1">
                {enabledWorlds.map((world) => {
                  const excluded = new Set(activeClass.excludedCreatureIds || []);
                  const worldList = creatures.filter(
                    (c) => c.worldId === world.id && !excluded.has(c.id)
                  );
                  const seenInWorld = worldList.filter(
                    (c) => (activeClass.sightings[c.id] || 0) > 0
                  ).length;
                  const isActive = world.id === activeWorld.id;

                  return (
                    <button
                      key={world.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        handleSelectWorld(world.id);
                        setWorldSwitcherOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-500/20 border border-emerald-400/50 text-white'
                          : 'border border-transparent hover:bg-white/10 text-slate-100'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{world.name}</p>
                        <p className="text-[11px] text-slate-300/80 truncate">{world.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11px] font-mono-tabular text-slate-300">
                          {seenInWorld}/{worldList.length}
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 text-emerald-300" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setWorldSwitcherOpen((v) => !v)}
            aria-expanded={worldSwitcherOpen}
            aria-label="Toggle habitat places"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/85 border border-white/20 text-white hover:bg-slate-900/95 shadow-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Globe2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span className="truncate max-w-36">{activeWorld.name}</span>
            <ChevronUp
              className={`w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                worldSwitcherOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      )}

      {/* Drawers & Modals (mounted only when open to avoid idle tree diffing) */}
      {settingsOpen && (
        <SettingsDrawer
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          activeWorld={activeWorld}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          micActive={audio.micActive}
          micError={audio.micError}
          microphones={audio.microphones}
          selectedDeviceId={audio.selectedDeviceId}
          onSelectMicrophone={audio.selectMicrophone}
          onRefreshMicrophones={audio.refreshMicrophones}
          volume={perceivedVolume}
          onEnableMic={() => audio.enableMicrophone()}
          onDisableMic={audio.disableMicrophone}
          timerSecondsRemaining={engine.timerSecondsRemaining}
          timerRunning={engine.timerRunning}
          onStartTimer={engine.startTimer}
          onPauseTimer={engine.pauseTimer}
          onResetTimer={engine.resetTimer}
          activeClassName={activeClass.name}
          onResetSanctuary={() => engine.resetSanctuary(false)}
          onResetCurrentClassEmpty={handleResetCurrentClassEmpty}
          onResetAllWorldsEmpty={handleResetAllWorldsEmpty}
          onRevealAll={engine.revealAllForPreview}
        />
      )}

      {collectionOpen && (
        <CollectionModal
          open={collectionOpen}
          onClose={() => setCollectionOpen(false)}
          worlds={worlds}
          creatures={creatures}
          activeWorldId={activeWorld.id}
          activeClass={activeClass}
          currentStageCounts={currentStageCounts}
          onSelectCreature={(creature) => {
            setCollectionOpen(false);
            setInspectedCreature(creature);
          }}
          onAddCreature={handleManualAddCreature}
          onRemoveCreature={handleManualRemoveCreature}
          onPlayRedCarpetClip={handleManualPlayRedCarpetClip}
        />
      )}

      {classesOpen && (
        <ClassesModal
          open={classesOpen}
          onClose={() => setClassesOpen(false)}
          classes={classes}
          activeClassId={activeClass.id}
          worlds={worlds}
          creatures={creatures}
          onSelectClass={handleSelectClass}
          onCreateClass={handleCreateClass}
          onRenameClass={handleRenameClass}
          onDeleteClass={handleDeleteClass}
          onToggleCreatureForClass={handleToggleCreatureForClass}
          onToggleWorldForClass={handleToggleWorldForClass}
          onDeleteWorld={handleDeleteWorld}
          onMergeWorldsAndCreatures={(newWorlds, newCreatures) =>
            handleMergeShySafariContent(newWorlds, newCreatures)
          }
          onImportProgressClasses={handleImportProgressClasses}
          liveStage={
            activeWorld
              ? {
                  classId: activeClass.id,
                  worldId: activeWorld.id,
                  snapshot: {
                    visibleCreatureIds: engine.visibleCreatureIds,
                    stageInstances: engine.stageInstances,
                    calmAccumMs:
                      loadStageProgress(activeClass.id, activeWorld.id)?.calmAccumMs ?? 0,
                    paused: engine.paused,
                    autoPausedReason: engine.autoPausedReason,
                    timerSecondsRemaining: engine.timerSecondsRemaining,
                    updatedAt: Date.now(),
                  },
                }
              : undefined
          }
          onOpenLeaderboard={() => setLeaderboardOpen(true)}
        />
      )}

      {leaderboardOpen && (
        <LeaderboardModal
          open={leaderboardOpen}
          onClose={() => setLeaderboardOpen(false)}
          classes={classes}
          activeClassId={activeClass.id}
          worlds={worlds}
          creatures={creatures}
          currentAnimalsByClass={currentAnimalsByClass}
          onSelectClass={handleSelectClass}
          onOpenClasses={() => setClassesOpen(true)}
        />
      )}

      {inspectedCreature && (
        <FieldGuideModal
          creature={inspectedCreature}
          world={activeWorld}
          onClose={() => setInspectedCreature(null)}
          onPlayRedCarpetClip={handleManualPlayRedCarpetClip}
        />
      )}

      {redCarpetSoundBlocked && (
        <button
          type="button"
          data-rc-sound-on="true"
          onClick={bumpAudioUnlock}
          aria-label="sound on"
          className="fixed right-4 bottom-24 z-[60] flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 px-3.5 py-2 text-xs font-bold shadow-[0_8px_24px_rgba(0,0,0,0.45)] border border-amber-200/80 transition-colors cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5 shrink-0" />
          <span>sound on</span>
        </button>
      )}

      <OfflineIndicator />
    </main>
  );
}
