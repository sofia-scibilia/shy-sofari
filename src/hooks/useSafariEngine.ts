import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CreatureRarity,
  SafariCreature,
  SafariSettings,
  SafariWorld,
  SanctuaryStatus,
  StageCreatureInstance,
} from '../types/safari';
import {
  playCreatureSound,
  playStormRustle,
  playTimerFinishedSound,
} from '../utils/chimes';
import {
  MIN_SPAWN_PACE_SECONDS,
  STAGE_PROGRESS_KEY,
  STAGE_SYNC_EVENT,
  loadStageProgress,
  saveStageProgress,
} from '../utils/storage';

const RARITY_WEIGHT: Record<CreatureRarity, number> = {
  common: 8.0,
  uncommon: 4.6,
  rare: 2.4,
  epic: 1.05,
  legendary: 0.5,
};

const DUPLICATE_MULTIPLIER: Record<CreatureRarity, number> = {
  common: 0.42,
  uncommon: 0.24,
  rare: 0.1,
  epic: 0,
  legendary: 0,
};

const MAX_ON_STAGE_COPIES: Record<CreatureRarity, number> = {
  common: 3,
  uncommon: 2,
  rare: 2,
  epic: 1,
  legendary: 1,
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickWeightedForSpawn(
  creatures: SafariCreature[],
  stageInstances: StageCreatureInstance[]
): SafariCreature {
  const counts = new Map<string, number>();
  for (const inst of stageInstances) {
    counts.set(inst.creatureId, (counts.get(inst.creatureId) || 0) + 1);
  }
  const hasHidden = creatures.some((c) => (counts.get(c.id) || 0) === 0);
  const shuffled = shuffleArray(creatures);

  const weighted: Array<{ creature: SafariCreature; weight: number }> = [];
  let total = 0;

  for (const c of shuffled) {
    const rarity: CreatureRarity = c.rarity ?? 'common';
    const base = RARITY_WEIGHT[rarity] ?? 5;
    const onStage = counts.get(c.id) || 0;

    let weight = 0;
    if (onStage === 0) {
      weight = base;
    } else if (hasHidden) {
      // Allow occasional duplicates (stronger for common/uncommon) even while new species remain hidden
      const maxCopies = MAX_ON_STAGE_COPIES[rarity] ?? 1;
      const dupMult = DUPLICATE_MULTIPLIER[rarity] ?? 0;
      if (onStage < maxCopies && dupMult > 0) {
        weight = base * Math.pow(dupMult, onStage);
      }
    } else {
      // Once all species are on stage, allow weighted duplicates across all rarities
      const fallbackDupMult =
        rarity === 'legendary'
          ? 0.08
          : rarity === 'epic'
            ? 0.14
            : Math.max(0.14, DUPLICATE_MULTIPLIER[rarity]);
      weight = base * Math.pow(fallbackDupMult, Math.min(onStage, 3));
    }

    if (weight > 0) {
      weighted.push({ creature: c, weight });
      total += weight;
    }
  }

  if (weighted.length === 0 || total <= 0) {
    return shuffled[Math.floor(Math.random() * shuffled.length)];
  }

  let roll = Math.random() * total;
  for (const entry of weighted) {
    roll -= entry.weight;
    if (roll <= 0) return entry.creature;
  }
  return weighted[weighted.length - 1].creature;
}

function computeProgress(
  _creatures: SafariCreature[],
  _visibleIds: string[],
  calmAccumMs: number,
  spawnPaceSeconds: number
): { pct: number; eta: number | null } {
  const safeSpawnPace = Math.max(MIN_SPAWN_PACE_SECONDS, spawnPaceSeconds);
  const requiredMs = safeSpawnPace * 1000;
  const pct = Math.min(100, Math.round((calmAccumMs / requiredMs) * 100));
  const eta = Math.max(0, Math.ceil((requiredMs - calmAccumMs) / 1000));
  return { pct, eta };
}

export interface SafariEngineState {
  status: SanctuaryStatus;
  isOverLimit: boolean;
  disturbanceMeter: number; // 0 - 100
  calmProgress: number; // 0 - 100 towards next creature
  nextCreatureEtaSeconds: number | null;
  visibleCreatureIds: string[];
  stageInstances: StageCreatureInstance[];
  startledCreatureIds: string[];
  startledInstanceIds: string[];
  showWorldComplete: boolean;
  dismissWorldComplete: () => void;
  paused: boolean;
  autoPausedReason: string | null;
  setPaused: (val: boolean, reason?: string | null) => void;
  timerSecondsRemaining: number | null;
  timerRunning: boolean;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  resetSanctuary: (forceClearAll?: boolean) => void;
  revealAllForPreview: () => void;
  addCreatureToStage: (creature: SafariCreature) => void;
  removeCreatureFromStage: (creatureId: string) => void;
}

export function useSafariEngine(
  classId: string,
  activeWorld: SafariWorld | undefined,
  worldCreatures: SafariCreature[],
  volume: number,
  settings: SafariSettings,
  sightings: Record<string, number> = {},
  onCreatureSpotted?: (creatureIds: string | string[], mode?: 'increment' | 'ensure') => void,
  onSingleArrival?: (creature: SafariCreature) => void
): SafariEngineState {
  const worldId = activeWorld?.id || '';
  const [status, setStatus] = useState<SanctuaryStatus>('CALM');
  const [isOverLimit, setIsOverLimit] = useState(false);
  const [disturbanceMeter, setDisturbanceMeter] = useState(0);
  const [calmProgress, setCalmProgress] = useState(0);
  const [nextCreatureEtaSeconds, setNextCreatureEtaSeconds] = useState<number | null>(null);
  const [visibleCreatureIds, setVisibleCreatureIds] = useState<string[]>([]);
  const [stageInstances, setStageInstances] = useState<StageCreatureInstance[]>([]);
  const [startledCreatureIds, setStartledCreatureIds] = useState<string[]>([]);
  const [startledInstanceIds, setStartledInstanceIds] = useState<string[]>([]);
  const [showWorldComplete, setShowWorldComplete] = useState(false);
  const [paused, setPausedState] = useState(false);
  const [autoPausedReason, setAutoPausedReason] = useState<string | null>(null);

  const [timerSecondsRemaining, setTimerSecondsRemaining] = useState<number | null>(
    settings.timerDurationMinutes > 0 ? settings.timerDurationMinutes * 60 : null
  );
  const [timerRunning, setTimerRunning] = useState(false);

  const orderedCreatures = useMemo(() => [...worldCreatures], [worldCreatures]);

  const classIdRef = useRef(classId);
  classIdRef.current = classId;
  const worldIdRef = useRef(worldId);
  worldIdRef.current = worldId;
  const volumeRef = useRef(volume);
  volumeRef.current = volume;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const worldRef = useRef(activeWorld);
  worldRef.current = activeWorld;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const autoPausedReasonRef = useRef(autoPausedReason);
  autoPausedReasonRef.current = autoPausedReason;
  const timerSecondsRef = useRef(timerSecondsRemaining);
  timerSecondsRef.current = timerSecondsRemaining;
  const orderedCreaturesRef = useRef(orderedCreatures);
  orderedCreaturesRef.current = orderedCreatures;
  const sightingsRef = useRef(sightings);
  sightingsRef.current = sightings;
  const onSpottedRef = useRef(onCreatureSpotted);
  onSpottedRef.current = onCreatureSpotted;
  const onSingleArrivalRef = useRef(onSingleArrival);
  onSingleArrivalRef.current = onSingleArrival;

  const statusRef = useRef<SanctuaryStatus>('CALM');
  const isOverLimitRef = useRef(false);
  const disturbanceRef = useRef(0);
  const calmAccumMsRef = useRef(0);
  const loudStepMsRef = useRef(0);
  const visibleIdsRef = useRef<string[]>([]);
  const stageInstancesRef = useRef<StageCreatureInstance[]>([]);
  const retreatingInstanceIdsRef = useRef<Set<string>>(new Set());
  const retreatTimersRef = useRef<number[]>([]);
  const stormClearTimerRef = useRef<number | null>(null);
  const prevTimerMinutesRef = useRef(settings.timerDurationMinutes);
  const lastSavedAtRef = useRef(0);
  const prevClassForSwitchRef = useRef(classId);
  const prevWorldForSwitchRef = useRef(worldId);
  const lastDisturbanceRef = useRef(0);
  const lastCalmPctRef = useRef(0);
  const lastEtaRef = useRef<number | null>(null);

  const commitProgressUI = useCallback((pct: number, eta: number | null) => {
    if (lastCalmPctRef.current !== pct) {
      lastCalmPctRef.current = pct;
      setCalmProgress(pct);
    }
    if (lastEtaRef.current !== eta) {
      lastEtaRef.current = eta;
      setNextCreatureEtaSeconds(eta);
    }
  }, []);

  const commitDisturbanceUI = useCallback((val: number) => {
    const rounded = Math.round(val);
    if (lastDisturbanceRef.current !== rounded) {
      lastDisturbanceRef.current = rounded;
      setDisturbanceMeter(rounded);
    }
  }, []);

  // Auto-dismiss celebration after a few seconds so students can continue discovering creatures
  useEffect(() => {
    if (showWorldComplete) {
      const timer = window.setTimeout(() => {
        setShowWorldComplete(false);
      }, 4500);
      return () => window.clearTimeout(timer);
    }
  }, [showWorldComplete]);

  const persistCurrentStage = useCallback(() => {
    const cid = classIdRef.current;
    const wid = worldIdRef.current;
    if (!cid || !wid) return;
    lastSavedAtRef.current = Date.now();
    saveStageProgress(cid, wid, {
      visibleCreatureIds: visibleIdsRef.current,
      stageInstances: stageInstancesRef.current,
      calmAccumMs: calmAccumMsRef.current,
      paused: pausedRef.current,
      autoPausedReason: autoPausedReasonRef.current,
      timerSecondsRemaining: timerSecondsRef.current,
      updatedAt: lastSavedAtRef.current,
    });
  }, []);

  const setPaused = useCallback(
    (val: boolean, reason?: string | null) => {
      pausedRef.current = val;
      setPausedState(val);
      const nextReason = !val ? null : reason !== undefined ? reason : null;
      autoPausedReasonRef.current = nextReason;
      setAutoPausedReason(nextReason);
      persistCurrentStage();
    },
    [persistCurrentStage]
  );

  // Restore saved stage animals & progress when mounting or switching worlds/classes
  useEffect(() => {
    if (stormClearTimerRef.current) {
      window.clearTimeout(stormClearTimerRef.current);
      stormClearTimerRef.current = null;
    }
    retreatTimersRef.current.forEach((t) => window.clearTimeout(t));
    retreatTimersRef.current = [];
    retreatingInstanceIdsRef.current.clear();

    const isSameClassWorldChange =
      prevClassForSwitchRef.current === classId && prevWorldForSwitchRef.current !== worldId;
    const wasPausedBeforeSwitch = isSameClassWorldChange && pausedRef.current;
    const carriedReason = wasPausedBeforeSwitch ? autoPausedReasonRef.current : null;
    prevClassForSwitchRef.current = classId;
    prevWorldForSwitchRef.current = worldId;

    statusRef.current = 'CALM';
    isOverLimitRef.current = false;
    disturbanceRef.current = 0;
    loudStepMsRef.current = 0;
    lastDisturbanceRef.current = 0;
    setStatus('CALM');
    setIsOverLimit(false);
    setDisturbanceMeter(0);
    setStartledCreatureIds([]);
    setStartledInstanceIds([]);
    setTimerRunning(false);

    const saved = loadStageProgress(classId, worldId);
    const validIds = new Set(orderedCreaturesRef.current.map((c) => c.id));
    const rawVisible = saved
      ? saved.visibleCreatureIds.filter((id) => validIds.has(id))
      : [];
    const restoredVisible = Array.from(new Set(rawVisible));

    const restoredInstances: StageCreatureInstance[] =
      saved?.stageInstances && Array.isArray(saved.stageInstances)
        ? saved.stageInstances.filter((inst) => validIds.has(inst.creatureId))
        : rawVisible.map((id, idx) => ({
            instanceId: `inst-restored-${idx}-${id}`,
            creatureId: id,
            offsetX: 0,
            offsetY: 0,
            scaleMod: 1,
          }));

    const restoredCalmMs = saved ? Math.max(0, saved.calmAccumMs || 0) : 0;

    visibleIdsRef.current = restoredVisible;
    stageInstancesRef.current = restoredInstances;
    calmAccumMsRef.current = restoredCalmMs;
    setVisibleCreatureIds(restoredVisible);
    setStageInstances(restoredInstances);
    setShowWorldComplete(false);

    // Guarantee any restored non-preview creatures already on stage are recorded as seen
    const unrecordedNonPreviewIds = Array.from(
      new Set(
        restoredInstances
          .filter(
            (inst) =>
              !inst.instanceId.startsWith('inst-preview-') &&
              (sightingsRef.current[inst.creatureId] || 0) === 0
          )
          .map((inst) => inst.creatureId)
      )
    );
    if (unrecordedNonPreviewIds.length > 0) {
      onSpottedRef.current?.(unrecordedNonPreviewIds, 'ensure');
    }

    const { pct, eta } = computeProgress(
      orderedCreaturesRef.current,
      restoredVisible,
      restoredCalmMs,
      settingsRef.current.spawnPaceSeconds
    );
    lastCalmPctRef.current = pct;
    lastEtaRef.current = eta;
    setCalmProgress(pct);
    setNextCreatureEtaSeconds(eta);

    const restoredPaused = wasPausedBeforeSwitch
      ? true
      : saved
        ? Boolean(saved.paused)
        : false;
    const restoredReason = wasPausedBeforeSwitch
      ? carriedReason
      : saved
        ? saved.autoPausedReason ?? null
        : null;
    pausedRef.current = restoredPaused;
    autoPausedReasonRef.current = restoredReason;
    setPausedState(restoredPaused);
    setAutoPausedReason(restoredReason);

    if (settingsRef.current.timerDurationMinutes > 0) {
      const nextTimer =
        saved && typeof saved.timerSecondsRemaining === 'number'
          ? Math.max(0, saved.timerSecondsRemaining)
          : settingsRef.current.timerDurationMinutes * 60;
      timerSecondsRef.current = nextTimer;
      setTimerSecondsRemaining(nextTimer);
    } else {
      timerSecondsRef.current = null;
      setTimerSecondsRemaining(null);
    }
  }, [worldId, classId]);

  // Keep visible IDs & instances synced if roster exclusions/edits change without clearing progress
  useEffect(() => {
    const validIds = new Set(worldCreatures.map((c) => c.id));
    const filteredIds = visibleIdsRef.current.filter((id) => validIds.has(id));
    const filteredInstances = stageInstancesRef.current.filter((inst) =>
      validIds.has(inst.creatureId)
    );
    if (
      filteredIds.length !== visibleIdsRef.current.length ||
      filteredInstances.length !== stageInstancesRef.current.length
    ) {
      visibleIdsRef.current = filteredIds;
      stageInstancesRef.current = filteredInstances;
      setVisibleCreatureIds(filteredIds);
      setStageInstances(filteredInstances);
      persistCurrentStage();
    }
  }, [worldCreatures, persistCurrentStage]);

  // Only reset session timer when user explicitly changes timerDurationMinutes setting
  useEffect(() => {
    if (prevTimerMinutesRef.current === settings.timerDurationMinutes) return;
    prevTimerMinutesRef.current = settings.timerDurationMinutes;
    if (settings.timerDurationMinutes > 0) {
      const nextSecs = settings.timerDurationMinutes * 60;
      timerSecondsRef.current = nextSecs;
      setTimerSecondsRemaining(nextSecs);
      setTimerRunning(false);
    } else {
      timerSecondsRef.current = null;
      setTimerSecondsRemaining(null);
      setTimerRunning(false);
    }
    persistCurrentStage();
  }, [settings.timerDurationMinutes, persistCurrentStage]);

  // Flush stage state on tab hide / close, and sync updates across tabs
  useEffect(() => {
    const handleVisibilityOrUnload = () => {
      if (document.visibilityState === 'hidden') {
        persistCurrentStage();
      }
    };
    const handleBeforeUnload = () => {
      persistCurrentStage();
    };
    const syncStageFromStorage = (clearIfMissing: boolean) => {
      const saved = loadStageProgress(classIdRef.current, worldIdRef.current);
      if (!saved && !clearIfMissing) return;

      retreatTimersRef.current.forEach((t) => window.clearTimeout(t));
      retreatTimersRef.current = [];
      retreatingInstanceIdsRef.current.clear();

      const validIds = new Set(orderedCreaturesRef.current.map((c) => c.id));
      const rawSynced = saved
        ? saved.visibleCreatureIds.filter((id) => validIds.has(id))
        : [];
      const syncedVisible = Array.from(new Set(rawSynced));
      const syncedInstances: StageCreatureInstance[] =
        saved?.stageInstances && Array.isArray(saved.stageInstances)
          ? saved.stageInstances.filter((inst) => validIds.has(inst.creatureId))
          : rawSynced.map((id, idx) => ({
              instanceId: `inst-sync-${idx}-${id}`,
              creatureId: id,
              offsetX: 0,
              offsetY: 0,
              scaleMod: 1,
            }));
      visibleIdsRef.current = syncedVisible;
      stageInstancesRef.current = syncedInstances;
      calmAccumMsRef.current = saved ? Math.max(0, saved.calmAccumMs || 0) : 0;
      setVisibleCreatureIds(syncedVisible);
      setStageInstances(syncedInstances);
      setStartledCreatureIds([]);
      setStartledInstanceIds([]);
      const { pct, eta } = computeProgress(
        orderedCreaturesRef.current,
        syncedVisible,
        calmAccumMsRef.current,
        settingsRef.current.spawnPaceSeconds
      );
      lastCalmPctRef.current = pct;
      lastEtaRef.current = eta;
      setCalmProgress(pct);
      setNextCreatureEtaSeconds(eta);
    };
    const handleStorageSync = (e: StorageEvent) => {
      if (e.key !== STAGE_PROGRESS_KEY) return;
      syncStageFromStorage(false);
    };
    const handleLocalStageSync = () => {
      syncStageFromStorage(true);
    };

    document.addEventListener('visibilitychange', handleVisibilityOrUnload);
    window.addEventListener('pagehide', handleBeforeUnload);
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('storage', handleStorageSync);
    window.addEventListener(STAGE_SYNC_EVENT, handleLocalStageSync);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('storage', handleStorageSync);
      window.removeEventListener(STAGE_SYNC_EVENT, handleLocalStageSync);
    };
  }, [persistCurrentStage]);

  // Countdown session timer tick using Date.now() -> stays accurate across browser tab switches
  useEffect(() => {
    if (!timerRunning || paused) return;
    let lastTickAt = Date.now();

    const syncTimer = () => {
      const now = Date.now();
      const elapsedSec = Math.floor((now - lastTickAt) / 1000);
      if (elapsedSec <= 0) return;
      lastTickAt += elapsedSec * 1000;

      const current = timerSecondsRef.current;
      if (current === null) return;
      const nextVal = Math.max(0, current - elapsedSec);
      timerSecondsRef.current = nextVal;
      setTimerSecondsRemaining(nextVal);

      if (nextVal === 0 && current > 0) {
        setTimerRunning(false);
        setPaused(true, 'Session timer finished');
        playTimerFinishedSound(worldRef.current, settingsRef.current);
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        syncTimer();
      }
    };

    const id = window.setInterval(syncTimer, 500);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [timerRunning, paused, setPaused]);

  // Wall-clock simulation loop (minimum 120s per creature emergence, never pauses across tab switches)
  useEffect(() => {
    const TICK_MS = 200;
    const BASE_TICK_MS = 100;
    const MAX_STAGE_INSTANCES = 45;
    let lastSimAt = Date.now();

    const stepSimulation = () => {
      const now = Date.now();
      const rawElapsed = Math.max(0, now - lastSimAt);
      lastSimAt = now;
      if (pausedRef.current || rawElapsed === 0) return;

      // Cap a single catch-up burst to 30 minutes (1800s) for safety after computer sleep
      const elapsedMs = Math.min(rawElapsed, 30 * 60 * 1000);
      const scaleFactor = elapsedMs / BASE_TICK_MS;

      const curVol = volumeRef.current;
      const cfg = settingsRef.current;
      const creatures = orderedCreaturesRef.current;
      const threshold = cfg.noiseThreshold;
      const isLoud = curVol >= threshold;
      const safeSpawnPace = Math.max(MIN_SPAWN_PACE_SECONDS, cfg.spawnPaceSeconds);

      const scareSingleCreature = () => {
        if (retreatingInstanceIdsRef.current.size > 0) return;
        const creatureMap = new Map(creatures.map((c) => [c.id, c]));
        const available = stageInstancesRef.current.filter(
          (inst) => !retreatingInstanceIdsRef.current.has(inst.instanceId)
        );
        if (available.length === 0) return;

        available.sort((a, b) => {
          const shyA = creatureMap.get(a.creatureId)?.shyness ?? 1;
          const shyB = creatureMap.get(b.creatureId)?.shyness ?? 1;
          if (shyB !== shyA) return shyB - shyA;
          return (
            stageInstancesRef.current.indexOf(b) -
            stageInstancesRef.current.indexOf(a)
          );
        });
        const victim = available[0];
        retreatingInstanceIdsRef.current.add(victim.instanceId);
        setStartledInstanceIds([victim.instanceId]);
        // Guarantee a creature that disappears is permanently counted as seen in the collection
        onSpottedRef.current?.([victim.creatureId], 'ensure');

        if (cfg.chimesEnabled) {
          playStormRustle();
        }

        const retreatId = window.setTimeout(() => {
          retreatingInstanceIdsRef.current.delete(victim.instanceId);
          onSpottedRef.current?.([victim.creatureId], 'ensure');
          stageInstancesRef.current = stageInstancesRef.current.filter(
            (inst) => inst.instanceId !== victim.instanceId
          );
          visibleIdsRef.current = Array.from(
            new Set(stageInstancesRef.current.map((inst) => inst.creatureId))
          );
          setStageInstances([...stageInstancesRef.current]);
          setVisibleCreatureIds([...visibleIdsRef.current]);
          setStartledInstanceIds(Array.from(retreatingInstanceIdsRef.current));

          const nextProg = computeProgress(
            orderedCreaturesRef.current,
            visibleIdsRef.current,
            calmAccumMsRef.current,
            settingsRef.current.spawnPaceSeconds
          );
          setCalmProgress(nextProg.pct);
          setNextCreatureEtaSeconds(nextProg.eta);
          persistCurrentStage();
        }, 460);
        retreatTimersRef.current.push(retreatId);
      };

      if (statusRef.current === 'STORM') {
        if (isLoud) {
          disturbanceRef.current = Math.min(100, disturbanceRef.current + 3.2 * scaleFactor);
          loudStepMsRef.current += Math.min(elapsedMs, 200);
          if (loudStepMsRef.current >= 1000 && retreatingInstanceIdsRef.current.size === 0) {
            loudStepMsRef.current = -2500; // Wait ~3.5s before another single creature leaves
            scareSingleCreature();
          }
        } else {
          loudStepMsRef.current = 0;
          disturbanceRef.current = Math.max(0, disturbanceRef.current - 4.2 * scaleFactor);
        }
        if (isOverLimitRef.current !== isLoud) {
          isOverLimitRef.current = isLoud;
          setIsOverLimit(isLoud);
        }
        commitDisturbanceUI(disturbanceRef.current);
        commitProgressUI(lastCalmPctRef.current, null);

        if (disturbanceRef.current <= 12) {
          statusRef.current = 'CALM';
          setStatus('CALM');
          setStartledCreatureIds([]);
          setStartledInstanceIds([]);
          calmAccumMsRef.current = 0;
          loudStepMsRef.current = 0;
          const { eta } = computeProgress(
            creatures,
            visibleIdsRef.current,
            0,
            safeSpawnPace
          );
          commitProgressUI(0, eta);
          persistCurrentStage();
        }
        return;
      }

      if (isLoud) {
        if (!isOverLimitRef.current) {
          isOverLimitRef.current = true;
          setIsOverLimit(true);
        }
        if (statusRef.current !== 'WARNING') {
          statusRef.current = 'WARNING';
          setStatus('WARNING');
        }

        const excessRatio = Math.min(2.5, (curVol - threshold) / 18 + 0.55);
        disturbanceRef.current = Math.min(
          100,
          disturbanceRef.current + 2.2 * excessRatio * scaleFactor
        );
        calmAccumMsRef.current = Math.max(0, calmAccumMsRef.current - elapsedMs * 1.4);

        const { pct, eta } = computeProgress(
          creatures,
          visibleIdsRef.current,
          calmAccumMsRef.current,
          safeSpawnPace
        );
        commitProgressUI(pct, eta);

        // Strictly one creature gets scared and goes away only after staying above threshold for 1 full second (1000ms)
        loudStepMsRef.current += Math.min(elapsedMs, 250);
        if (loudStepMsRef.current >= 1000 && retreatingInstanceIdsRef.current.size === 0) {
          loudStepMsRef.current = -2500; // Subsequent creature leaves one-by-one every ~3.5s if loud noise continues
          scareSingleCreature();
        }

        if (disturbanceRef.current >= 100) {
          statusRef.current = 'STORM';
          setStatus('STORM');
          commitDisturbanceUI(100);
          commitProgressUI(0, null);
          return;
        }
      } else {
        if (isOverLimitRef.current) {
          isOverLimitRef.current = false;
          setIsOverLimit(false);
        }
        loudStepMsRef.current = 0;
        disturbanceRef.current = Math.max(0, disturbanceRef.current - 5.5 * scaleFactor);
        if (disturbanceRef.current < 18 && statusRef.current === 'WARNING') {
          statusRef.current = 'CALM';
          setStatus('CALM');
        }

        let remainingMs = elapsedMs;
        let lastChosen: SafariCreature | null = null;
        let spawnedAny = false;
        const spottedBatch: string[] = [];

        while (remainingMs > 0) {
          if (creatures.length === 0) break;
          const prevHiddenCount = creatures.filter(
            (c) => !visibleIdsRef.current.includes(c.id)
          ).length;
          const requiredMs = safeSpawnPace * 1000;
          const neededToSpawn = Math.max(0, requiredMs - calmAccumMsRef.current);

          if (remainingMs >= neededToSpawn) {
            remainingMs -= neededToSpawn;

            // Random shuffled emergence weighted by rarity with occasional duplicates
            const chosen = pickWeightedForSpawn(creatures, stageInstancesRef.current);
            const wasHiddenBefore = !visibleIdsRef.current.includes(chosen.id);

            calmAccumMsRef.current = 0;
            if (wasHiddenBefore) {
              visibleIdsRef.current = [...visibleIdsRef.current, chosen.id];
            }
            const existingCount = stageInstancesRef.current.filter(
              (inst) => inst.creatureId === chosen.id
            ).length;
            const spreadDir = existingCount % 2 === 0 ? 1 : -1;
            const newInst: StageCreatureInstance = {
              instanceId: `inst-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              creatureId: chosen.id,
              offsetX:
                existingCount === 0
                  ? 0
                  : spreadDir * (8 + Math.random() * 14),
              offsetY:
                existingCount === 0
                  ? 0
                  : (Math.random() - 0.5) * 14,
              scaleMod: existingCount === 0 ? 1 : 0.88 + Math.random() * 0.22,
              flipXMod: existingCount % 2 === 1,
            };
            let nextInstances = [...stageInstancesRef.current, newInst];
            if (nextInstances.length > MAX_STAGE_INSTANCES) {
              // Trim oldest duplicate instance first so long sessions stay fast without losing unique species
              const counts = new Map<string, number>();
              nextInstances.forEach((inst) =>
                counts.set(inst.creatureId, (counts.get(inst.creatureId) || 0) + 1)
              );
              const dupIdx = nextInstances.findIndex(
                (inst) => (counts.get(inst.creatureId) || 0) > 1
              );
              if (dupIdx >= 0) {
                nextInstances.splice(dupIdx, 1);
              } else {
                nextInstances = nextInstances.slice(nextInstances.length - MAX_STAGE_INSTANCES);
              }
            }
            stageInstancesRef.current = nextInstances;

            lastChosen = chosen;
            spawnedAny = true;
            spottedBatch.push(chosen.id);

            // Trigger celebration banner when the final unique species is discovered
            if (wasHiddenBefore && prevHiddenCount === 1) {
              setShowWorldComplete(true);
            }
          } else {
            calmAccumMsRef.current += remainingMs;
            remainingMs = 0;
            const pct = Math.min(100, Math.round((calmAccumMsRef.current / requiredMs) * 100));
            const remainingSecs = Math.max(
              0,
              Math.ceil((requiredMs - calmAccumMsRef.current) / 1000)
            );
            commitProgressUI(pct, remainingSecs);
          }
        }

        if (spawnedAny) {
          visibleIdsRef.current = Array.from(
            new Set(stageInstancesRef.current.map((inst) => inst.creatureId))
          );
          if (spottedBatch.length > 0) {
            onSpottedRef.current?.(spottedBatch, 'increment');
          }
          setVisibleCreatureIds([...visibleIdsRef.current]);
          setStageInstances([...stageInstancesRef.current]);
          const { pct, eta } = computeProgress(
            creatures,
            visibleIdsRef.current,
            calmAccumMsRef.current,
            safeSpawnPace
          );
          commitProgressUI(pct, eta);
          persistCurrentStage();
          if (cfg.chimesEnabled && lastChosen) {
            playCreatureSound(lastChosen, worldRef.current);
          }
          if (spottedBatch.length === 1 && lastChosen) {
            onSingleArrivalRef.current?.(lastChosen);
          }
        } else if (now - lastSavedAtRef.current >= 5000) {
          persistCurrentStage();
        }
      }

      commitDisturbanceUI(disturbanceRef.current);
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        stepSimulation();
      }
    };

    const id = window.setInterval(stepSimulation, TICK_MS);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      if (stormClearTimerRef.current) {
        window.clearTimeout(stormClearTimerRef.current);
      }
      retreatTimersRef.current.forEach((t) => window.clearTimeout(t));
      retreatTimersRef.current = [];
    };
  }, [persistCurrentStage, commitDisturbanceUI, commitProgressUI]);

  const resetSanctuary = useCallback(
    (forceClearAll = false) => {
      retreatTimersRef.current.forEach((t) => window.clearTimeout(t));
      retreatTimersRef.current = [];
      retreatingInstanceIdsRef.current.clear();

      statusRef.current = 'CALM';
      isOverLimitRef.current = false;
      disturbanceRef.current = 0;
      calmAccumMsRef.current = 0;
      loudStepMsRef.current = 0;

      const keptInstances = forceClearAll
        ? []
        : stageInstancesRef.current.filter(
            (inst) => (sightingsRef.current[inst.creatureId] || 0) > 0
          );
      const keptIds = Array.from(new Set(keptInstances.map((inst) => inst.creatureId)));

      visibleIdsRef.current = keptIds;
      stageInstancesRef.current = keptInstances;
      setStatus('CALM');
      setIsOverLimit(false);
      setDisturbanceMeter(0);
      const { pct, eta } = computeProgress(
        orderedCreaturesRef.current,
        keptIds,
        0,
        settingsRef.current.spawnPaceSeconds
      );
      setCalmProgress(pct);
      setNextCreatureEtaSeconds(eta);
      setStartledCreatureIds([]);
      setStartledInstanceIds([]);
      setVisibleCreatureIds(keptIds);
      setStageInstances(keptInstances);
      setShowWorldComplete(false);
      persistCurrentStage();
    },
    [persistCurrentStage]
  );

  const revealAllForPreview = useCallback(() => {
    statusRef.current = 'CALM';
    isOverLimitRef.current = false;
    disturbanceRef.current = 0;
    calmAccumMsRef.current = 0;
    loudStepMsRef.current = 0;

    const existingIds = new Set(stageInstancesRef.current.map((inst) => inst.creatureId));
    const addedPreviewInstances: StageCreatureInstance[] = orderedCreaturesRef.current
      .filter((c) => !existingIds.has(c.id))
      .map((c, idx) => ({
        instanceId: `inst-preview-${idx}-${c.id}`,
        creatureId: c.id,
        offsetX: 0,
        offsetY: 0,
        scaleMod: 1,
      }));
    const allInstances = [...stageInstancesRef.current, ...addedPreviewInstances];
    const allIds = orderedCreaturesRef.current.map((c) => c.id);

    visibleIdsRef.current = allIds;
    stageInstancesRef.current = allInstances;
    setStatus('CALM');
    setIsOverLimit(false);
    setDisturbanceMeter(0);
    const { pct, eta } = computeProgress(
      orderedCreaturesRef.current,
      allIds,
      0,
      settingsRef.current.spawnPaceSeconds
    );
    setCalmProgress(pct);
    setNextCreatureEtaSeconds(eta);
    setStartledCreatureIds([]);
    setStartledInstanceIds([]);
    setVisibleCreatureIds(allIds);
    setStageInstances(allInstances);
    persistCurrentStage();
  }, [persistCurrentStage]);

  const startTimer = useCallback(() => {
    if (settingsRef.current.timerDurationMinutes > 0) {
      setTimerSecondsRemaining((prev) => {
        const val =
          prev === null || prev <= 0 ? settingsRef.current.timerDurationMinutes * 60 : prev;
        timerSecondsRef.current = val;
        return val;
      });
      setPaused(false);
      setTimerRunning(true);
    }
  }, [setPaused]);

  const pauseTimer = useCallback(() => {
    setTimerRunning(false);
    persistCurrentStage();
  }, [persistCurrentStage]);

  const resetTimer = useCallback(() => {
    setTimerRunning(false);
    const val =
      settingsRef.current.timerDurationMinutes > 0
        ? settingsRef.current.timerDurationMinutes * 60
        : null;
    timerSecondsRef.current = val;
    setTimerSecondsRemaining(val);
    persistCurrentStage();
  }, [persistCurrentStage]);

  const addCreatureToStage = useCallback(
    (creature: SafariCreature) => {
      const existingCount = stageInstancesRef.current.filter(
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
      const nextInstances = [...stageInstancesRef.current, newInst];
      stageInstancesRef.current = nextInstances;
      const nextVisible = Array.from(new Set(nextInstances.map((inst) => inst.creatureId)));
      const wasHiddenBefore = !visibleIdsRef.current.includes(creature.id);
      visibleIdsRef.current = nextVisible;
      setStageInstances(nextInstances);
      setVisibleCreatureIds(nextVisible);

      if (
        wasHiddenBefore &&
        orderedCreaturesRef.current.every((c) => nextVisible.includes(c.id))
      ) {
        setShowWorldComplete(true);
      }

      persistCurrentStage();
      if (settingsRef.current.chimesEnabled) {
        playCreatureSound(creature, worldRef.current);
      }
      onSingleArrivalRef.current?.(creature);
    },
    [persistCurrentStage]
  );

  const removeCreatureFromStage = useCallback(
    (creatureId: string) => {
      const nextInstances = stageInstancesRef.current.filter(
        (inst) => inst.creatureId !== creatureId
      );
      stageInstancesRef.current = nextInstances;
      const nextVisible = Array.from(new Set(nextInstances.map((inst) => inst.creatureId)));
      visibleIdsRef.current = nextVisible;
      setStageInstances(nextInstances);
      setVisibleCreatureIds(nextVisible);
      setStartledCreatureIds((prev) => prev.filter((id) => id !== creatureId));
      setStartledInstanceIds((prev) =>
        prev.filter((instId) => nextInstances.some((inst) => inst.instanceId === instId))
      );
      persistCurrentStage();
    },
    [persistCurrentStage]
  );

  const dismissWorldComplete = useCallback(() => {
    setShowWorldComplete(false);
  }, []);

  return {
    status,
    isOverLimit,
    disturbanceMeter,
    calmProgress,
    nextCreatureEtaSeconds,
    visibleCreatureIds,
    stageInstances,
    startledCreatureIds,
    startledInstanceIds,
    showWorldComplete,
    dismissWorldComplete,
    paused,
    autoPausedReason,
    setPaused,
    timerSecondsRemaining,
    timerRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    resetSanctuary,
    revealAllForPreview,
    addCreatureToStage,
    removeCreatureFromStage,
  };
}
