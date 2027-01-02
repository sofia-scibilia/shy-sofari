import {
  BUILT_IN_CREATURES,
  BUILT_IN_WORLDS,
  DEFAULT_CLASS,
  DEFAULT_SETTINGS,
} from '../data/builtInWorlds';
import {
  ClassRoster,
  OnScreenTimer,
  SafariCreature,
  SafariSettings,
  SafariWorld,
  StageCreatureInstance,
} from '../types/safari';

const DB_NAME = 'shy-safari-studio-db';
const DB_VERSION = 1;
const STORE_NAME = 'app-state';

export const WORLDS_KEY = 'custom_and_modified_worlds';
export const CREATURES_KEY = 'custom_and_modified_creatures';
export const CLASSES_KEY = 'safari_classes_v1';
export const SETTINGS_KEY = 'safari_settings_v1';
export const ACTIVE_CLASS_KEY = 'safari_active_class_v1';
export const ONSCREEN_TIMERS_KEY = 'safari_onscreen_timers_v1';
export const STAGE_PROGRESS_KEY = 'safari_stage_progress_v1';
export const STAGE_SYNC_EVENT = 'shy-safari-stage-synced';
export const DELETED_WORLDS_KEY = 'safari_deleted_worlds_v1';

export const MIN_SPAWN_PACE_SECONDS = 120;

export function loadDeletedWorldIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DELETED_WORLDS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function markWorldDeleted(worldId: string): void {
  try {
    const set = loadDeletedWorldIds();
    set.add(worldId);
    localStorage.setItem(DELETED_WORLDS_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // Ignore storage error
  }
}

export function clearDeletedWorldIds(): void {
  try {
    localStorage.removeItem(DELETED_WORLDS_KEY);
  } catch {
    // Ignore storage error
  }
}

export interface StageProgressSnapshot {
  visibleCreatureIds: string[];
  stageInstances?: StageCreatureInstance[];
  calmAccumMs: number;
  paused: boolean;
  autoPausedReason: string | null;
  timerSecondsRemaining: number | null;
  updatedAt: number;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  }
}

function loadSyncClasses(): ClassRoster[] | null {
  try {
    const raw = localStorage.getItem(CLASSES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ClassRoster[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

const REMOVED_BUILT_IN_CREATURE_IDS = new Set([
  'cr-xmas-candle-mouse',
  // Replaced Deep Space animals with authentic cosmic phenomena
  'cr-space-jelly',
  'cr-space-rabbit',
  'cr-space-crystal-crab',
  'cr-space-hummingbird',
  'cr-space-snail',
  'cr-space-puffin',
  'cr-space-axolotl',
  'cr-space-fox',
  'cr-space-moth',
  'cr-space-owl',
  'cr-space-tortoise',
  'cr-space-seahorse',
  'cr-space-octopus',
  'cr-space-crow',
  'cr-space-whale',
  'cr-space-plasma-ray',
  'cr-space-serpent',
  'cr-space-cat',
  'cr-space-deer',
  'cr-space-koi',
  'cr-space-starfish',
  'cr-space-firefly',
  'cr-space-panda',
  'cr-space-bat',
  'cr-space-chameleon',
  'cr-space-flamingo',
  'cr-space-penguin',
  'cr-space-pegasus',
  'cr-space-phoenix',
  'cr-space-dragon',
]);

export async function loadSafariState(): Promise<{
  worlds: SafariWorld[];
  creatures: SafariCreature[];
  classes: ClassRoster[];
  activeClassId: string;
  settings: SafariSettings;
}> {
  const savedWorlds = await idbGet<SafariWorld[]>(WORLDS_KEY);
  const savedCreatures = await idbGet<SafariCreature[]>(CREATURES_KEY);
  const syncClasses = loadSyncClasses();
  const savedClasses = syncClasses ?? (await idbGet<ClassRoster[]>(CLASSES_KEY));
  const deletedWorldIds = loadDeletedWorldIds();

  let settings = { ...DEFAULT_SETTINGS };
  try {
    const rawSettings = localStorage.getItem(SETTINGS_KEY);
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings) as Partial<SafariSettings>;
      settings = {
        ...DEFAULT_SETTINGS,
        ...parsed,
        spawnPaceSeconds: Math.max(
          MIN_SPAWN_PACE_SECONDS,
          parsed.spawnPaceSeconds ?? DEFAULT_SETTINGS.spawnPaceSeconds
        ),
      };
    }
  } catch {
    settings = { ...DEFAULT_SETTINGS };
  }

  // Merge missing built-in worlds (respecting permanently deleted worlds)
  const builtInWorldMap = new Map(BUILT_IN_WORLDS.map((w) => [w.id, w]));
  let worlds = BUILT_IN_WORLDS.filter((w) => !deletedWorldIds.has(w.id));
  if (savedWorlds && savedWorlds.length > 0) {
    const visibleSaved = savedWorlds.filter((w) => !deletedWorldIds.has(w.id));
    const existingIds = new Set(visibleSaved.map((w) => w.id));
    const missingBuiltIns = BUILT_IN_WORLDS.filter(
      (w) => !existingIds.has(w.id) && !deletedWorldIds.has(w.id)
    );
    const hydrated = visibleSaved.map((w) => {
      const def = builtInWorldMap.get(w.id);
      if (!def) return w;
      return {
        ...w,
        subtitle: def.id === 'world-deep-space' ? def.subtitle : w.subtitle,
        backdropUrl: w.backdropUrl?.startsWith('data:') ? w.backdropUrl : def.backdropUrl,
        fallbackGradient: def.fallbackGradient,
        proceduralConfig: def.proceduralConfig,
        stormConfig: def.stormConfig,
        soundPreset: w.soundPreset ?? def.soundPreset,
      };
    });
    const combined = [...hydrated, ...missingBuiltIns];
    worlds = combined.length > 0 ? combined : [BUILT_IN_WORLDS[0]];
  } else if (worlds.length === 0) {
    worlds = [BUILT_IN_WORLDS[0]];
  }

  // Merge missing built-in creatures & drop legacy replaced built-ins
  const builtInCreatureMap = new Map(BUILT_IN_CREATURES.map((c) => [c.id, c]));
  const activeWorldIdSet = new Set(worlds.map((w) => w.id));
  let creatures = BUILT_IN_CREATURES.filter((c) => activeWorldIdSet.has(c.worldId));
  if (savedCreatures && savedCreatures.length > 0) {
    const filteredSaved = savedCreatures.filter((c) => !REMOVED_BUILT_IN_CREATURE_IDS.has(c.id));
    const existingIds = new Set(filteredSaved.map((c) => c.id));
    const missingBuiltIns = BUILT_IN_CREATURES.filter(
      (c) => !existingIds.has(c.id) && activeWorldIdSet.has(c.worldId)
    );
    const hydrated = filteredSaved.map((c) => {
      const def = builtInCreatureMap.get(c.id);
      if (!def) {
        return {
          ...c,
          rarity: c.rarity ?? 'common',
        };
      }
      // Refresh built-in coordinates, layer depth, scale, and rarity while keeping custom media
      if (
        (def.worldId === 'world-circus' ||
          def.worldId === 'world-deep-space' ||
          def.worldId === 'world-red-carpet') &&
        !c.customImageUrl
      ) {
        return {
          ...c,
          name: def.name,
          speciesTag: def.speciesTag,
          fact: def.fact,
          artworkType: def.artworkType,
          presetId: def.presetId,
          x: def.x,
          y: def.y,
          layer: def.layer,
          scale: def.scale,
          rarity: def.rarity,
          shyness: def.shyness,
          soundPreset: c.soundPreset ?? def.soundPreset,
          movementStyle: def.movementStyle,
          emergenceStyle: def.emergenceStyle,
          idleMotion: def.idleMotion,
        };
      }
      return {
        ...c,
        x: def.x,
        y: def.y,
        layer: def.layer,
        scale: def.scale,
        rarity: def.rarity,
        shyness: def.shyness,
        soundPreset: c.soundPreset ?? def.soundPreset,
        movementStyle: c.movementStyle ?? def.movementStyle,
      };
    });
    creatures = [...hydrated, ...missingBuiltIns];
  }

  const rawClasses =
    savedClasses && savedClasses.length > 0 ? savedClasses : [{ ...DEFAULT_CLASS }];
  const classes = rawClasses.map((cls) => ({
    ...cls,
    excludedCreatureIds: cls.excludedCreatureIds || [],
    excludedWorldIds: cls.excludedWorldIds || [],
  }));

  const savedClassId = localStorage.getItem(ACTIVE_CLASS_KEY) || classes[0].id;
  const activeClassId = classes.some((c) => c.id === savedClassId) ? savedClassId : classes[0].id;

  return {
    worlds,
    creatures,
    classes,
    activeClassId,
    settings,
  };
}

export async function saveWorlds(worlds: SafariWorld[]): Promise<void> {
  await idbSet(WORLDS_KEY, worlds);
}

export async function saveCreatures(creatures: SafariCreature[]): Promise<void> {
  await idbSet(CREATURES_KEY, creatures);
}

export async function saveClasses(classes: ClassRoster[]): Promise<void> {
  try {
    localStorage.setItem(CLASSES_KEY, JSON.stringify(classes));
  } catch {
    // Ignore quota errors
  }
  await idbSet(CLASSES_KEY, classes);
}

export function saveSettings(settings: SafariSettings): void {
  try {
    const clamped = {
      ...settings,
      spawnPaceSeconds: Math.max(MIN_SPAWN_PACE_SECONDS, settings.spawnPaceSeconds),
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(clamped));
  } catch {
    // Ignore storage error
  }
}

export function saveActiveClassId(classId: string): void {
  try {
    localStorage.setItem(ACTIVE_CLASS_KEY, classId);
  } catch {
    // Ignore storage error
  }
}

export function getStageProgressKey(classId: string, worldId: string): string {
  return `${classId}::${worldId}`;
}

export function loadAllStageProgress(): Record<string, StageProgressSnapshot> {
  try {
    const raw = localStorage.getItem(STAGE_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, StageProgressSnapshot>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function loadStageProgress(classId: string, worldId: string): StageProgressSnapshot | null {
  if (!classId || !worldId) return null;
  const all = loadAllStageProgress();
  const snap = all[getStageProgressKey(classId, worldId)];
  if (!snap || !Array.isArray(snap.visibleCreatureIds)) return null;
  return snap;
}

export function saveStageProgress(
  classId: string,
  worldId: string,
  snapshot: StageProgressSnapshot
): void {
  if (!classId || !worldId) return;
  try {
    const all = loadAllStageProgress();
    all[getStageProgressKey(classId, worldId)] = snapshot;
    localStorage.setItem(STAGE_PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage error
  }
}

export function clearClassStageProgress(classId: string): void {
  if (!classId) return;
  try {
    const all = loadAllStageProgress();
    const prefix = `${classId}::`;
    const next: Record<string, StageProgressSnapshot> = {};
    for (const [key, val] of Object.entries(all)) {
      if (!key.startsWith(prefix)) {
        next[key] = val;
      }
    }
    localStorage.setItem(STAGE_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
}

export function replaceClassStageProgress(
  classId: string,
  worldSnapshots: Record<string, StageProgressSnapshot>
): void {
  if (!classId) return;
  try {
    const all = loadAllStageProgress();
    const prefix = `${classId}::`;
    const next: Record<string, StageProgressSnapshot> = {};
    for (const [key, val] of Object.entries(all)) {
      if (!key.startsWith(prefix)) {
        next[key] = val;
      }
    }
    for (const [worldId, snap] of Object.entries(worldSnapshots)) {
      if (worldId && snap) {
        next[getStageProgressKey(classId, worldId)] = snap;
      }
    }
    localStorage.setItem(STAGE_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
}

export function notifyStageProgressSynced(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(STAGE_SYNC_EVENT));
  } catch {
    // Ignore event error
  }
}

export function clearAllStageProgress(): void {
  try {
    localStorage.removeItem(STAGE_PROGRESS_KEY);
  } catch {
    // Ignore storage error
  }
}

export function loadOnScreenTimers(): OnScreenTimer[] {
  try {
    const raw = localStorage.getItem(ONSCREEN_TIMERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<OnScreenTimer>[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((t, index) => ({
      id: t.id || `timer-${Date.now()}-${index}`,
      kind: t.kind === 'text' ? 'text' : 'timer',
      label: typeof t.label === 'string' ? t.label : 'Class Note',
      durationSeconds: typeof t.durationSeconds === 'number' ? t.durationSeconds : 300,
      remainingSeconds: typeof t.remainingSeconds === 'number' ? t.remainingSeconds : 300,
      running: false, // Always start paused safely on reload
      x: typeof t.x === 'number' ? t.x : 24,
      y: typeof t.y === 'number' ? t.y : 120 + index * 110,
      width: typeof t.width === 'number' ? t.width : undefined,
      height: typeof t.height === 'number' ? t.height : undefined,
      soundOverride: t.soundOverride,
    }));
  } catch {
    return [];
  }
}

export function saveOnScreenTimers(timers: OnScreenTimer[]): void {
  try {
    localStorage.setItem(ONSCREEN_TIMERS_KEY, JSON.stringify(timers));
  } catch {
    // Ignore storage error
  }
}
