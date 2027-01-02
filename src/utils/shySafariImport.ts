import { BUILT_IN_CREATURES, BUILT_IN_WORLDS } from '../data/builtInWorlds';
import {
  ClassRoster,
  CreatureRarity,
  ExportedPresentCreature,
  ExportedWorldStageSnapshot,
  MovementStyle,
  SafariCreature,
  SafariWorld,
  ShySafariProgressExport,
  SoundPresetId,
  StageCreatureInstance,
} from '../types/safari';
import { inferMovementFromText } from './creatureLocomotion';
import type { StageProgressSnapshot } from './storage';

// Maps original www.shysafari.com sightings keys ("biome:slug") to our built-in creature IDs
export const ORIGINAL_TO_INTERNAL_MAP: Record<string, string> = {
  // Savanna
  'savanna:meerkat': 'cr-sav-meerkat',
  'savanna:zebra': 'cr-sav-zebra',
  'savanna:giraffe': 'cr-sav-giraffe',
  'savanna:elephant': 'cr-sav-elephant',
  'savanna:lion': 'cr-sav-lion',
  'savanna:cheetah': 'cr-sav-cheetah',
  'savanna:rhino': 'cr-sav-rhino',
  'savanna:hippo': 'cr-sav-hippo',
  'savanna:ostrich': 'cr-sav-ostrich',
  'savanna:gazelle': 'cr-sav-gazelle',
  'savanna:warthog': 'cr-sav-warthog',
  'savanna:hornbill': 'cr-sav-hornbill',
  'savanna:baboon': 'cr-sav-baboon',
  'savanna:wildebeest': 'cr-sav-wildebeest',
  'savanna:pangolin': 'cr-sav-pangolin',
  'savanna:serval': 'cr-sav-serval',
  'savanna:african-wild-dog': 'cr-sav-wild-dog',
  'savanna:honey-badger': 'cr-sav-honey-badger',
  'savanna:secretary-bird': 'cr-sav-secretary',
  'savanna:crowned-crane': 'cr-sav-crowned-crane',
  'savanna:okapi': 'cr-sav-okapi',

  // Reef
  'reef:clownfish': 'cr-reef-clownfish',
  'reef:seahorse': 'cr-reef-seahorse',
  'reef:sea-turtle': 'cr-reef-turtle',
  'reef:octopus': 'cr-reef-octopus',
  'reef:manta-ray': 'cr-reef-manta',
  'reef:pufferfish': 'cr-reef-pufferfish',
  'reef:hammerhead-shark': 'cr-reef-hammerhead',
  'reef:crab': 'cr-reef-hermit-crab',
  'reef:dolphin': 'cr-reef-dolphin',
  'reef:jellyfish': 'cr-reef-jellyfish',
  'reef:starfish': 'cr-reef-starfish',
  'reef:lionfish': 'cr-reef-lionfish',
  'reef:moray-eel': 'cr-reef-moray',
  'reef:angelfish': 'cr-reef-angelfish',
  'reef:parrotfish': 'cr-reef-parrotfish',
  'reef:dugong': 'cr-reef-dugong',
  'reef:nautilus': 'cr-reef-nautilus',
  'reef:whale-shark': 'cr-reef-whale-shark',

  // Forest / Woodland
  'forest:hedgehog': 'cr-wood-hedgehog',
  'forest:barn-owl': 'cr-wood-owl',
  'forest:great-horned-owl': 'cr-wood-owl',
  'forest:red-fox': 'cr-wood-fox',
  'forest:badger': 'cr-wood-badger',
  'forest:white-tailed-deer': 'cr-wood-fawn',
  'forest:gray-squirrel': 'cr-wood-squirrel',
  'forest:raccoon': 'cr-wood-raccoon',
  'forest:cottontail': 'cr-wood-cottontail',
  'forest:woodpecker': 'cr-wood-woodpecker',
  'forest:beaver': 'cr-wood-beaver',
  'forest:river-otter': 'cr-wood-otter',
  'forest:moose': 'cr-wood-moose',
  'forest:skunk': 'cr-wood-skunk',
  'forest:porcupine': 'cr-wood-porcupine',
  'forest:robin': 'cr-wood-robin',
  'forest:gray-wolf': 'cr-wood-timber-wolf',

  // Space (Cosmic Phenomena)
  'space:ring-nebula': 'cr-space-crab-nebula',
  'space:pulsar': 'cr-space-pulsar',
  'mythical:moon-rabbit': 'cr-space-ice-moon',
  'space:comet': 'cr-space-halley-comet',
  'space:asteroid': 'cr-space-asteroid-belt',

  // Arctic
  'arctic:penguin': 'cr-arc-penguin',
  'arctic:arctic-fox': 'cr-arc-fox',
  'arctic:narwhal': 'cr-arc-narwhal',
  'arctic:polar-bear': 'cr-arc-polarbear',
  'arctic:walrus': 'cr-arc-walrus',
  'arctic:beluga': 'cr-arc-beluga',
  'arctic:snowy-owl': 'cr-arc-snowy-owl',
  'arctic:harp-seal': 'cr-arc-seal',
  'arctic:puffin': 'cr-arc-puffin',
  'arctic:caribou': 'cr-arc-reindeer',
  'arctic:arctic-hare': 'cr-arc-hare',
  'arctic:musk-ox': 'cr-arc-musk-ox',
  'arctic:lemming': 'cr-arc-lemming',
  'arctic:ptarmigan': 'cr-arc-ptarmigan',
  'arctic:arctic-tern': 'cr-arc-tern',
  'arctic:eider': 'cr-arc-king-eider',
  'arctic:bowhead-whale': 'cr-arc-bowhead-whale',
  'arctic:arctic-wolf': 'cr-arc-wolf',
};

const INTERNAL_TO_ORIGINAL_MAP: Record<string, string> = Object.entries(
  ORIGINAL_TO_INTERNAL_MAP
).reduce(
  (acc, [origKey, internalId]) => {
    if (!acc[internalId]) {
      acc[internalId] = origKey;
    }
    return acc;
  },
  {} as Record<string, string>
);

const BIOME_TO_BUILT_IN_WORLD: Record<string, string> = {
  savanna: 'world-savanna',
  reef: 'world-coral-reef',
  forest: 'world-woodland',
  woodland: 'world-woodland',
  space: 'world-deep-space',
  arctic: 'world-arctic',
  christmas: 'world-christmas',
  'tour-de-france': 'world-tour-de-france-2027',
  'tour-de-france-2027': 'world-tour-de-france-2027',
  wimbledon: 'world-wimbledon',
};

interface BiomePresetTemplate {
  worldId: string;
  name: string;
  subtitle: string;
  gradient: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  terrainPrimary: string;
  terrainSecondary: string;
  coverStyle: SafariWorld['proceduralConfig']['coverStyle'];
  sunMoonStyle: SafariWorld['proceduralConfig']['sunMoonStyle'];
  ambientParticles: SafariWorld['ambientParticles'];
  stormType: SafariWorld['stormConfig']['type'];
  stormColor: string;
  warningLabel: string;
  soundPreset: SoundPresetId;
}

const SHY_SAFARI_BIOME_TEMPLATES: Record<string, BiomePresetTemplate> = {
  halloween: {
    worldId: 'world-shysafari-halloween',
    name: 'Halloween Hollow',
    subtitle: 'Moonlit pumpkin patch & twilight storybook woods',
    gradient: 'linear-gradient(180deg, #1E1B4B 0%, #4C1D95 58%, #2E1065 100%)',
    skyTop: '#1E1B4B',
    skyMid: '#3B256B',
    skyHorizon: '#EA580C',
    terrainPrimary: '#312E4B',
    terrainSecondary: '#1B182E',
    coverStyle: 'ferns',
    sunMoonStyle: 'moon',
    ambientParticles: 'fireflies',
    stormType: 'leaves',
    stormColor: '#F97316',
    warningLabel: 'Too loud — spooky midnight gusts are swirling through the hollow',
    soundPreset: 'owl-hoot',
  },
  jungle: {
    worldId: 'world-shysafari-jungle',
    name: 'Emerald Jungle',
    subtitle: 'Canopy waterfalls, tropical blooms & mossy rainforest',
    gradient: 'linear-gradient(180deg, #064E3B 0%, #10B981 55%, #065F46 100%)',
    skyTop: '#0F766E',
    skyMid: '#34D399',
    skyHorizon: '#A7F3D0',
    terrainPrimary: '#15803D',
    terrainSecondary: '#064E3B',
    coverStyle: 'ferns',
    sunMoonStyle: 'sun',
    ambientParticles: 'fireflies',
    stormType: 'rain',
    stormColor: '#6EE7B7',
    warningLabel: 'Too loud — a tropical rain shower is rustling the canopy',
    soundPreset: 'savanna-bird',
  },
  prehistoric: {
    worldId: 'world-shysafari-prehistoric',
    name: 'Prehistoric Valley',
    subtitle: 'Fern canyons, ancient volcanoes & wandering dinosaurs',
    gradient: 'linear-gradient(180deg, #7C2D12 0%, #D97706 52%, #4D7C0F 100%)',
    skyTop: '#9A3412',
    skyMid: '#EA580C',
    skyHorizon: '#FDE68A',
    terrainPrimary: '#65A30D',
    terrainSecondary: '#365314',
    coverStyle: 'ferns',
    sunMoonStyle: 'sun',
    ambientParticles: 'dustMotes',
    stormType: 'dust',
    stormColor: '#F59E0B',
    warningLabel: 'Too loud — volcanic ash gusts are drifting across the valley',
    soundPreset: 'lion-roar',
  },
  mythical: {
    worldId: 'world-shysafari-mythical',
    name: 'Mythical Realm',
    subtitle: 'Starlit enchanted glade of legends & folklore creatures',
    gradient: 'linear-gradient(180deg, #311042 0%, #6D28D9 55%, #1E293B 100%)',
    skyTop: '#2E1065',
    skyMid: '#7C3AED',
    skyHorizon: '#F9A8D4',
    terrainPrimary: '#334155',
    terrainSecondary: '#1E1B4B',
    coverStyle: 'crystals',
    sunMoonStyle: 'moon',
    ambientParticles: 'stars',
    stormType: 'solar',
    stormColor: '#C084FC',
    warningLabel: 'Too loud — shimmering enchantment winds are sweeping the glade',
    soundPreset: 'gentle-chime',
  },
  winter: {
    worldId: 'world-shysafari-winter',
    name: 'Winter Sanctuary',
    subtitle: 'Frosted pine hills & playful snow-pal friends',
    gradient: 'linear-gradient(180deg, #1E3A8A 0%, #60A5FA 55%, #E0F2FE 100%)',
    skyTop: '#1E3A8A',
    skyMid: '#60A5FA',
    skyHorizon: '#E0F2FE',
    terrainPrimary: '#E2E8F0',
    terrainSecondary: '#64748B',
    coverStyle: 'ice',
    sunMoonStyle: 'moon',
    ambientParticles: 'snowflakes',
    stormType: 'snow',
    stormColor: '#F8FAFC',
    warningLabel: 'Too loud — a swirling winter flurry is blowing in',
    soundPreset: 'sleigh-bells',
  },
};

function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildWorldForBiome(biomeRaw: string): SafariWorld {
  const biome = biomeRaw.toLowerCase();
  const tpl = SHY_SAFARI_BIOME_TEMPLATES[biome];
  if (tpl) {
    return {
      id: tpl.worldId,
      name: tpl.name,
      subtitle: tpl.subtitle,
      isBuiltIn: false,
      backdropType: 'procedural',
      fallbackGradient: tpl.gradient,
      proceduralConfig: {
        skyTop: tpl.skyTop,
        skyMid: tpl.skyMid,
        skyHorizon: tpl.skyHorizon,
        terrainPrimary: tpl.terrainPrimary,
        terrainSecondary: tpl.terrainSecondary,
        coverStyle: tpl.coverStyle,
        sunMoonStyle: tpl.sunMoonStyle,
      },
      stormConfig: {
        type: tpl.stormType,
        color: tpl.stormColor,
        intensity: 1.05,
        warningLabel: tpl.warningLabel,
      },
      ambientParticles: tpl.ambientParticles,
      textTheme: 'dark',
      soundPreset: tpl.soundPreset,
      createdAt: Date.now(),
    };
  }

  const label = biome.charAt(0).toUpperCase() + biome.slice(1).replace(/-/g, ' ');
  return {
    id: `world-shysafari-${biome}`,
    name: `${label} Sanctuary`,
    subtitle: `Imported from Shy Safari (${label})`,
    isBuiltIn: false,
    backdropType: 'procedural',
    fallbackGradient: 'linear-gradient(180deg, #334155 0%, #64748B 55%, #1E293B 100%)',
    proceduralConfig: {
      skyTop: '#1E293B',
      skyMid: '#475569',
      skyHorizon: '#CBD5E1',
      terrainPrimary: '#4D7C0F',
      terrainSecondary: '#14532D',
      coverStyle: 'ferns',
      sunMoonStyle: 'sun',
    },
    stormConfig: {
      type: 'leaves',
      color: '#FDE047',
      intensity: 1.0,
      warningLabel: `Too loud — gusty winds are sweeping ${label}`,
    },
    ambientParticles: 'fireflies',
    textTheme: 'dark',
    soundPreset: 'gentle-chime',
    createdAt: Date.now(),
  };
}

export function getShySafariCreatureId(origKey: string): string {
  const mapped = ORIGINAL_TO_INTERNAL_MAP[origKey];
  if (mapped) return mapped;
  const clean = origKey.toLowerCase().replace(/[^a-z0-9:_-]+/g, '-').replace(/:/g, '-');
  return `cr-ss-${clean}`;
}

export function materializeCreatureFromOrigKey(
  origKey: string,
  targetWorldId: string,
  indexSeed = 0
): SafariCreature {
  const [biomeRaw, slugRaw] = origKey.includes(':') ? origKey.split(':', 2) : ['custom', origKey];
  const biome = biomeRaw.toLowerCase();
  const slug = slugRaw.toLowerCase();
  const formatted = formatLegacyCreatureLabel(origKey);
  const movement: MovementStyle = inferMovementFromText(`${biome} ${slug}`);

  const h = hashCode(origKey) + indexSeed * 17;
  const x = 14 + (h % 72);
  const y =
    movement === 'fly'
      ? 18 + (h % 22)
      : movement === 'swim'
        ? 34 + (h % 36)
        : 58 + (h % 26);

  const rarityRoll = h % 12;
  const rarity: CreatureRarity =
    rarityRoll >= 11
      ? 'legendary'
      : rarityRoll >= 9
        ? 'epic'
        : rarityRoll >= 7
          ? 'rare'
          : rarityRoll >= 4
            ? 'uncommon'
            : 'common';
  const shyness: 1 | 2 | 3 =
    rarity === 'legendary' || rarity === 'epic' ? 3 : rarity === 'rare' || rarity === 'uncommon' ? 2 : 1;

  return {
    id: getShySafariCreatureId(origKey),
    worldId: targetWorldId,
    name: formatted.name,
    speciesTag: `${formatted.biome} · Shy Safari`,
    fact: `Imported from Shy Safari's ${formatted.biome} habitat. Appears calmly when the classroom stays quiet.`,
    artworkType: 'preset',
    presetId: `ss_${biome}_${slug}`,
    x,
    y,
    scale: 0.9,
    flipX: h % 3 === 0,
    shyness,
    rarity,
    movementStyle: movement,
    emergenceStyle:
      movement === 'fly'
        ? 'swoop-down'
        : movement === 'swim'
          ? 'fade-in'
          : h % 2 === 0
            ? 'walk-left'
            : 'peek-up',
    idleMotion: movement === 'fly' || movement === 'swim' ? 'float' : 'breathe',
    layer: movement === 'fly' ? 'back' : y > 72 ? 'front' : 'mid',
    soundPreset: SHY_SAFARI_BIOME_TEMPLATES[biome]?.soundPreset || 'gentle-chime',
    isBuiltIn: false,
  };
}

export function isShySafariProgressFile(data: unknown): data is ShySafariProgressExport {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Partial<ShySafariProgressExport>;
  return obj.format === 'shy-safari-progress' && Array.isArray(obj.classes);
}

export function extractShySafariContentFromProgress(
  payload: ShySafariProgressExport,
  existingWorlds: SafariWorld[],
  existingCreatures: SafariCreature[]
): {
  newWorlds: SafariWorld[];
  newCreatures: SafariCreature[];
  mergedWorlds: SafariWorld[];
  mergedCreatures: SafariCreature[];
} {
  const worldMap = new Map(existingWorlds.map((w) => [w.id, w]));
  const creatureMap = new Map(existingCreatures.map((c) => [c.id, c]));
  const newWorlds: SafariWorld[] = [];
  const newCreatures: SafariCreature[] = [];

  const allKeys = new Set<string>();
  payload.classes.forEach((cls) => {
    if (!cls || typeof cls !== 'object') return;
    Object.keys(cls.sightings || {}).forEach((k) => allKeys.add(k));
    if (Array.isArray(cls.presentCreatures)) {
      cls.presentCreatures.forEach((item) => {
        if (item && typeof item === 'object' && typeof item.speciesKey === 'string' && item.speciesKey.trim()) {
          allKeys.add(item.speciesKey.trim());
        }
      });
    }
    if (cls.onStageByWorld && typeof cls.onStageByWorld === 'object') {
      Object.values(cls.onStageByWorld).forEach((snap) => {
        if (!snap || typeof snap !== 'object' || !Array.isArray(snap.stageInstances)) return;
        snap.stageInstances.forEach((item) => {
          if (item && typeof item === 'object' && typeof item.speciesKey === 'string' && item.speciesKey.trim()) {
            allKeys.add(item.speciesKey.trim());
          }
        });
      });
    }
  });

  let idx = 0;
  allKeys.forEach((origKey) => {
    if (ORIGINAL_TO_INTERNAL_MAP[origKey] && creatureMap.has(ORIGINAL_TO_INTERNAL_MAP[origKey])) {
      return;
    }
    const creatureId = getShySafariCreatureId(origKey);
    if (creatureMap.has(creatureId)) return;

    const [biomeRaw] = origKey.includes(':') ? origKey.split(':', 2) : ['custom'];
    const biome = biomeRaw.toLowerCase();
    const builtInWorldId = BIOME_TO_BUILT_IN_WORLD[biome];
    let targetWorldId = builtInWorldId || `world-shysafari-${biome}`;

    if (!worldMap.has(targetWorldId)) {
      const createdWorld = buildWorldForBiome(biome);
      targetWorldId = createdWorld.id;
      worldMap.set(targetWorldId, createdWorld);
      newWorlds.push(createdWorld);
    }

    const createdCreature = materializeCreatureFromOrigKey(origKey, targetWorldId, idx++);
    creatureMap.set(createdCreature.id, createdCreature);
    newCreatures.push(createdCreature);
  });

  return {
    newWorlds,
    newCreatures,
    mergedWorlds: [...existingWorlds, ...newWorlds],
    mergedCreatures: [...existingCreatures, ...newCreatures],
  };
}

function getSpeciesKeyForCreature(
  creatureId: string,
  creature?: SafariCreature
): string {
  const mapped = INTERNAL_TO_ORIGINAL_MAP[creatureId];
  if (mapped) return mapped;
  if (creatureId.startsWith('cr-ss-')) {
    const rest = creatureId.replace(/^cr-ss-/, '');
    const dashIdx = rest.indexOf('-');
    return dashIdx > 0 ? `${rest.slice(0, dashIdx)}:${rest.slice(dashIdx + 1)}` : rest;
  }
  if (creature) {
    return `${creature.worldId.replace('world-', '')}:${creature.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}`;
  }
  return creatureId;
}

function sanitizeFiniteNumber(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

function resolveImportedCreature(
  raw: Record<string, unknown>,
  creatureMap: Map<string, SafariCreature>
): SafariCreature | undefined {
  if (typeof raw.creatureId === 'string' && creatureMap.has(raw.creatureId)) {
    return creatureMap.get(raw.creatureId);
  }
  if (typeof raw.speciesKey === 'string' && raw.speciesKey.trim()) {
    const key = raw.speciesKey.trim();
    const mappedId = ORIGINAL_TO_INTERNAL_MAP[key];
    if (mappedId && creatureMap.has(mappedId)) return creatureMap.get(mappedId);
    const ssId = getShySafariCreatureId(key);
    if (creatureMap.has(ssId)) return creatureMap.get(ssId);
    if (creatureMap.has(key)) return creatureMap.get(key);
  }
  return undefined;
}

function sanitizeImportedInstance(
  raw: unknown,
  fallbackWorldId: string | undefined,
  creatureMap: Map<string, SafariCreature>,
  validWorldIds: Set<string>,
  usedInstanceIds: Set<string>,
  index: number
): { worldId: string; instance: StageCreatureInstance } | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const creature = resolveImportedCreature(obj, creatureMap);
  if (!creature) return null;

  const rawWorldId =
    typeof obj.worldId === 'string' && obj.worldId.trim() ? obj.worldId.trim() : fallbackWorldId;
  const worldId =
    rawWorldId && (validWorldIds.size === 0 || validWorldIds.has(rawWorldId))
      ? rawWorldId
      : creature.worldId;

  const baseId =
    typeof obj.instanceId === 'string' && obj.instanceId.trim()
      ? obj.instanceId.trim()
      : `inst-import-${index}-${creature.id}`;
  let instanceId = baseId;
  let suffix = 1;
  while (usedInstanceIds.has(instanceId)) {
    instanceId = `${baseId}-dup${suffix++}`;
  }
  usedInstanceIds.add(instanceId);

  const instance: StageCreatureInstance = {
    instanceId,
    creatureId: creature.id,
    offsetX: sanitizeFiniteNumber(obj.offsetX, 0, -60, 60),
    offsetY: sanitizeFiniteNumber(obj.offsetY, 0, -60, 60),
    scaleMod: sanitizeFiniteNumber(obj.scaleMod, 1, 0.25, 2.5),
    ...(typeof obj.flipXMod === 'boolean' ? { flipXMod: obj.flipXMod } : {}),
  };

  return { worldId, instance };
}

export interface ImportedShySafariProgressResult {
  classes: ClassRoster[];
  activeClassId: string;
  importedCount: number;
  mappedCount: number;
  restoredPresentCount: number;
  /** Populated ONLY for classes whose export included stage data (v2+). Legacy v1 omits keys here. */
  stageProgressByClassId: Record<string, Record<string, StageProgressSnapshot>>;
}

export function importShySafariProgress(
  payload: ShySafariProgressExport,
  allCreatures: SafariCreature[] = BUILT_IN_CREATURES,
  allWorlds: SafariWorld[] = BUILT_IN_WORLDS
): ImportedShySafariProgressResult {
  const creatureMap = new Map(allCreatures.map((c) => [c.id, c]));
  const creatureById = new Set(creatureMap.keys());
  const validWorldIds = new Set(allWorlds.map((w) => w.id));
  const defaultWorldId = allWorlds[0]?.id || BUILT_IN_WORLDS[0].id;
  let mappedCount = 0;
  let restoredPresentCount = 0;
  const stageProgressByClassId: Record<string, Record<string, StageProgressSnapshot>> = {};

  const importedClasses: ClassRoster[] = payload.classes
    .filter((rawClass): rawClass is NonNullable<typeof rawClass> =>
      Boolean(rawClass && typeof rawClass === 'object')
    )
    .map((rawClass, idx) => {
      const classId =
        typeof rawClass.id === 'string' && rawClass.id.trim()
          ? rawClass.id.trim()
          : `imported-class-${Date.now()}-${idx}`;
      const sightings: Record<string, number> = {};
      const legacySightings: Record<string, number> = {};

      if (rawClass.sightings && typeof rawClass.sightings === 'object') {
        Object.entries(rawClass.sightings).forEach(([origKey, rawCount]) => {
          const count = Math.max(0, Number(rawCount) || 0);
          if (count <= 0) return;

          // Always preserve the original key losslessly in legacySightings
          legacySightings[origKey] = count;

          const mappedId =
            ORIGINAL_TO_INTERNAL_MAP[origKey] ||
            (creatureById.has(getShySafariCreatureId(origKey))
              ? getShySafariCreatureId(origKey)
              : undefined);

          if (mappedId && creatureById.has(mappedId)) {
            sightings[mappedId] = (sightings[mappedId] || 0) + count;
            mappedCount += 1;
          } else if (creatureById.has(origKey)) {
            sightings[origKey] = (sightings[origKey] || 0) + count;
            mappedCount += 1;
          }
        });
      }

      // Restore present creatures & per-world stage snapshots (v2+; defensively skipped for legacy v1)
      const hasOnStageByWorld =
        Boolean(rawClass.onStageByWorld) &&
        typeof rawClass.onStageByWorld === 'object' &&
        !Array.isArray(rawClass.onStageByWorld);
      const hasPresentArray = Array.isArray(rawClass.presentCreatures);

      if (hasOnStageByWorld || hasPresentArray) {
        const worldSnapshots: Record<string, StageProgressSnapshot> = {};
        const usedInstanceIds = new Set<string>();
        let instCounter = 0;

        const addSnapshotInstance = (
          worldId: string,
          instance: StageCreatureInstance,
          meta?: Partial<ExportedWorldStageSnapshot>
        ) => {
          if (!worldSnapshots[worldId]) {
            worldSnapshots[worldId] = {
              visibleCreatureIds: [],
              stageInstances: [],
              calmAccumMs:
                typeof meta?.calmAccumMs === 'number' && Number.isFinite(meta.calmAccumMs)
                  ? Math.max(0, meta.calmAccumMs)
                  : 0,
              paused: typeof meta?.paused === 'boolean' ? meta.paused : false,
              autoPausedReason:
                typeof meta?.autoPausedReason === 'string' ? meta.autoPausedReason : null,
              timerSecondsRemaining:
                typeof meta?.timerSecondsRemaining === 'number' &&
                Number.isFinite(meta.timerSecondsRemaining)
                  ? meta.timerSecondsRemaining
                  : null,
              updatedAt:
                typeof meta?.updatedAt === 'number' && Number.isFinite(meta.updatedAt)
                  ? meta.updatedAt
                  : Date.now(),
            };
          }
          const snap = worldSnapshots[worldId];
          if (!snap.stageInstances) snap.stageInstances = [];
          snap.stageInstances.push(instance);
          if (!snap.visibleCreatureIds.includes(instance.creatureId)) {
            snap.visibleCreatureIds.push(instance.creatureId);
          }
          restoredPresentCount += 1;
          // Ensure non-preview restored creatures are also marked seen without lowering higher counts
          if (
            !instance.instanceId.startsWith('inst-preview-') &&
            (sightings[instance.creatureId] || 0) === 0
          ) {
            sightings[instance.creatureId] = 1;
          }
        };

        // Prefer structured onStageByWorld snapshots when present
        if (hasOnStageByWorld && rawClass.onStageByWorld) {
          for (const [keyWorldId, rawSnap] of Object.entries(rawClass.onStageByWorld)) {
            if (!rawSnap || typeof rawSnap !== 'object') continue;
            const snapObj = rawSnap as Partial<ExportedWorldStageSnapshot>;
            const fallbackWorldId =
              typeof snapObj.worldId === 'string' && snapObj.worldId.trim()
                ? snapObj.worldId.trim()
                : keyWorldId;
            if (Array.isArray(snapObj.stageInstances) && snapObj.stageInstances.length > 0) {
              for (const rawInst of snapObj.stageInstances) {
                const sanitized = sanitizeImportedInstance(
                  rawInst,
                  fallbackWorldId,
                  creatureMap,
                  validWorldIds,
                  usedInstanceIds,
                  instCounter++
                );
                if (sanitized) {
                  addSnapshotInstance(sanitized.worldId, sanitized.instance, snapObj);
                }
              }
            } else if (Array.isArray(snapObj.visibleCreatureIds)) {
              for (const rawId of snapObj.visibleCreatureIds) {
                if (typeof rawId !== 'string') continue;
                const sanitized = sanitizeImportedInstance(
                  { creatureId: rawId, worldId: fallbackWorldId },
                  fallbackWorldId,
                  creatureMap,
                  validWorldIds,
                  usedInstanceIds,
                  instCounter++
                );
                if (sanitized) {
                  addSnapshotInstance(sanitized.worldId, sanitized.instance, snapObj);
                }
              }
            }
          }
        }

        // Also process flat presentCreatures for any world not already populated by onStageByWorld
        // (supports simplified exports that only include presentCreatures)
        if (hasPresentArray && rawClass.presentCreatures) {
          const worldsFromSnap = new Set(Object.keys(worldSnapshots));
          for (const rawItem of rawClass.presentCreatures) {
            const sanitized = sanitizeImportedInstance(
              rawItem,
              undefined,
              creatureMap,
              validWorldIds,
              usedInstanceIds,
              instCounter++
            );
            if (!sanitized) continue;
            if (worldsFromSnap.has(sanitized.worldId)) continue;
            addSnapshotInstance(sanitized.worldId, sanitized.instance);
          }
        }

        stageProgressByClassId[classId] = worldSnapshots;
      }

      const activeWorldId =
        typeof rawClass.activeWorldId === 'string' &&
        (validWorldIds.size === 0 || validWorldIds.has(rawClass.activeWorldId))
          ? rawClass.activeWorldId
          : Object.keys(stageProgressByClassId[classId] || {})[0] || defaultWorldId;

      return {
        id: classId,
        name:
          typeof rawClass.name === 'string' && rawClass.name.trim()
            ? rawClass.name.trim()
            : `Imported Class ${idx + 1}`,
        activeWorldId,
        sightings,
        legacySightings,
        excludedCreatureIds: [],
        createdAt: Date.now(),
      };
    });

  const activeClassId =
    importedClasses.find((c) => c.id === payload.currentId)?.id ||
    importedClasses[0]?.id ||
    '';

  return {
    classes: importedClasses,
    activeClassId,
    importedCount: importedClasses.length,
    mappedCount,
    restoredPresentCount,
    stageProgressByClassId,
  };
}

export interface ExportProgressOptions {
  /** All saved stage progress snapshots keyed by "classId::worldId". */
  allStageProgress?: Record<string, StageProgressSnapshot>;
  /** Live active stage snapshot (ensures even just-spawned creatures are exported immediately). */
  liveStage?: {
    classId: string;
    worldId: string;
    snapshot: StageProgressSnapshot;
  };
}

export function exportShySafariProgress(
  classes: ClassRoster[],
  currentClassId: string,
  allCreatures: SafariCreature[],
  options?: ExportProgressOptions
): ShySafariProgressExport {
  const creatureMap = new Map(allCreatures.map((c) => [c.id, c]));
  const combinedSnapshots: Record<string, StageProgressSnapshot> = {
    ...(options?.allStageProgress || {}),
  };
  if (options?.liveStage && options.liveStage.classId && options.liveStage.worldId) {
    combinedSnapshots[`${options.liveStage.classId}::${options.liveStage.worldId}`] =
      options.liveStage.snapshot;
  }

  return {
    format: 'shy-safari-progress',
    version: 2,
    createdAt: new Date().toISOString(),
    currentId: currentClassId,
    classes: classes.map((cls) => {
      const mergedSightings: Record<string, number> = {
        ...(cls.legacySightings || {}),
      };

      Object.entries(cls.sightings).forEach(([creatureId, count]) => {
        if (count <= 0) return;
        const origKey = getSpeciesKeyForCreature(creatureId, creatureMap.get(creatureId));
        mergedSightings[origKey] = Math.max(mergedSightings[origKey] || 0, count);
      });

      const prefix = `${cls.id}::`;
      const presentCreatures: ExportedPresentCreature[] = [];
      const onStageByWorld: Record<string, ExportedWorldStageSnapshot> = {};

      for (const [key, snap] of Object.entries(combinedSnapshots)) {
        if (!key.startsWith(prefix) || !snap || typeof snap !== 'object') continue;
        const worldId = key.slice(prefix.length);
        if (!worldId) continue;

        const rawInstances: StageCreatureInstance[] =
          Array.isArray(snap.stageInstances) && snap.stageInstances.length > 0
            ? snap.stageInstances
            : Array.isArray(snap.visibleCreatureIds)
              ? snap.visibleCreatureIds.map((id, idx) => ({
                  instanceId: `inst-exp-${idx}-${id}`,
                  creatureId: id,
                  offsetX: 0,
                  offsetY: 0,
                  scaleMod: 1,
                }))
              : [];

        const exportedInstances: ExportedPresentCreature[] = rawInstances
          .filter((inst) => inst && typeof inst.creatureId === 'string' && inst.creatureId.length > 0)
          .map((inst, idx) => {
            const c = creatureMap.get(inst.creatureId);
            return {
              instanceId: inst.instanceId || `inst-exp-${idx}-${inst.creatureId}`,
              creatureId: inst.creatureId,
              worldId,
              speciesKey: getSpeciesKeyForCreature(inst.creatureId, c),
              ...(c?.name ? { name: c.name } : {}),
              offsetX: Number.isFinite(inst.offsetX) ? inst.offsetX : 0,
              offsetY: Number.isFinite(inst.offsetY) ? inst.offsetY : 0,
              scaleMod: Number.isFinite(inst.scaleMod) && inst.scaleMod > 0 ? inst.scaleMod : 1,
              ...(typeof inst.flipXMod === 'boolean' ? { flipXMod: inst.flipXMod } : {}),
            };
          });

        if (exportedInstances.length === 0) continue;

        const visibleCreatureIds = Array.from(
          new Set(exportedInstances.map((inst) => inst.creatureId))
        );

        presentCreatures.push(...exportedInstances);
        onStageByWorld[worldId] = {
          worldId,
          visibleCreatureIds,
          stageInstances: exportedInstances,
          calmAccumMs: typeof snap.calmAccumMs === 'number' ? Math.max(0, snap.calmAccumMs) : 0,
          paused: Boolean(snap.paused),
          autoPausedReason: snap.autoPausedReason ?? null,
          timerSecondsRemaining:
            typeof snap.timerSecondsRemaining === 'number' ? snap.timerSecondsRemaining : null,
          updatedAt: typeof snap.updatedAt === 'number' ? snap.updatedAt : Date.now(),
        };
      }

      return {
        id: cls.id,
        name: cls.name,
        activeWorldId: cls.activeWorldId,
        sightings: mergedSightings,
        presentCreatures,
        onStageByWorld,
      };
    }),
  };
}

export function countClassAnimals(cls: ClassRoster): {
  uniqueAnimals: number;
  totalSightings: number;
} {
  let uniqueAnimals = 0;
  let totalSightings = 0;
  const accountedIds = new Set<string>();

  Object.entries(cls.sightings || {}).forEach(([id, rawCount]) => {
    const count = Math.max(0, Number(rawCount) || 0);
    if (count > 0) {
      uniqueAnimals += 1;
      totalSightings += count;
      accountedIds.add(id);
    }
  });

  Object.entries(cls.legacySightings || {}).forEach(([origKey, rawCount]) => {
    const count = Math.max(0, Number(rawCount) || 0);
    if (count <= 0) return;
    const internalId = ORIGINAL_TO_INTERNAL_MAP[origKey];
    const ssId = getShySafariCreatureId(origKey);
    if (
      (internalId && accountedIds.has(internalId)) ||
      accountedIds.has(ssId) ||
      accountedIds.has(origKey)
    ) {
      return;
    }
    uniqueAnimals += 1;
    totalSightings += count;
  });

  return { uniqueAnimals, totalSightings };
}

export function formatLegacyCreatureLabel(key: string): {
  biome: string;
  name: string;
} {
  const [biomeRaw, slugRaw] = key.includes(':') ? key.split(':', 2) : ['archive', key];
  const biome = biomeRaw.charAt(0).toUpperCase() + biomeRaw.slice(1);
  const name = slugRaw
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return { biome, name };
}

export function parseShySafariCreatureListUpload(
  parsed: unknown,
  targetWorldId: string
): SafariCreature[] {
  const list: Record<string, unknown>[] = Array.isArray(parsed)
    ? (parsed as Record<string, unknown>[])
    : parsed &&
        typeof parsed === 'object' &&
        Array.isArray((parsed as { creatures?: unknown[] }).creatures)
      ? ((parsed as { creatures: Record<string, unknown>[] }).creatures)
      : [];

  return list.map((item, index) => {
    const name =
      typeof item.name === 'string' && item.name.trim()
        ? item.name.trim()
        : `Shy Safari Creature ${index + 1}`;
    const movement =
      item.movementStyle === 'fly' ||
      item.movementStyle === 'swim' ||
      item.movementStyle === 'walk'
        ? item.movementStyle
        : inferMovementFromText(`${name} ${String(item.speciesTag || '')}`);
    const imageUrl =
      typeof item.customImageUrl === 'string'
        ? item.customImageUrl
        : typeof item.imageUrl === 'string'
          ? item.imageUrl
          : typeof item.spriteUrl === 'string'
            ? item.spriteUrl
            : undefined;
    const presetId = typeof item.presetId === 'string' ? item.presetId : undefined;
    const yDefault = movement === 'fly' ? 24 : movement === 'swim' ? 52 : 70;

    return {
      id:
        typeof item.id === 'string' && item.id.trim()
          ? item.id
          : `cr-ss-upload-${Date.now()}-${index}`,
      worldId: targetWorldId,
      name,
      speciesTag:
        typeof item.speciesTag === 'string' && item.speciesTag.trim()
          ? item.speciesTag.trim()
          : 'Shy Safari Import',
      fact:
        typeof item.fact === 'string' && item.fact.trim()
          ? item.fact.trim()
          : 'Imported from a Shy Safari creature file. Ventures out when the room grows peaceful.',
      artworkType: imageUrl ? 'upload' : 'preset',
      presetId: imageUrl ? undefined : presetId || `ss_custom_${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      customImageUrl: imageUrl,
      x: typeof item.x === 'number' ? item.x : 18 + ((index * 19) % 68),
      y: typeof item.y === 'number' ? item.y : yDefault,
      scale: typeof item.scale === 'number' ? item.scale : 0.94,
      shyness: item.shyness === 1 || item.shyness === 2 || item.shyness === 3 ? item.shyness : 2,
      rarity:
        item.rarity === 'common' ||
        item.rarity === 'uncommon' ||
        item.rarity === 'rare' ||
        item.rarity === 'epic' ||
        item.rarity === 'legendary'
          ? item.rarity
          : 'uncommon',
      movementStyle: movement,
      emergenceStyle:
        movement === 'fly' ? 'swoop-down' : movement === 'swim' ? 'fade-in' : 'walk-left',
      idleMotion: movement === 'fly' || movement === 'swim' ? 'float' : 'breathe',
      layer: movement === 'fly' ? 'back' : 'mid',
      isBuiltIn: false,
    };
  });
}
