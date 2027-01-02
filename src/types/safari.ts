export type StormType = 'dust' | 'bubbles' | 'leaves' | 'solar' | 'snow' | 'rain';

export type AmbientParticleType =
  | 'dustMotes'
  | 'bubbles'
  | 'fireflies'
  | 'stars'
  | 'snowflakes'
  | 'none';

export type CoverStyle = 'grass' | 'coral' | 'ferns' | 'crystals' | 'ice' | 'none';

export type EmergenceStyle = 'peek-up' | 'walk-left' | 'walk-right' | 'fade-in' | 'swoop-down';

export type IdleMotion = 'breathe' | 'float' | 'hop' | 'sway';

export type CreatureLayer = 'back' | 'mid' | 'front';

export type CreatureRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export type MovementStyle = 'fly' | 'swim' | 'walk';

export type SoundPresetId =
  | 'chime-bell'
  | 'gentle-chime'
  | 'lion-roar'
  | 'elephant-trumpet'
  | 'savanna-bird'
  | 'whale-song'
  | 'dolphin-whistle'
  | 'owl-hoot'
  | 'wolf-howl'
  | 'space-cosmic'
  | 'sleigh-bells'
  | 'penguin-chirp'
  | 'tennis-volley'
  | 'bicycle-bell'
  | 'frog-croak'
  | 'bee-buzz'
  | 'horse-neigh'
  | 'fox-yip'
  | 'race-engine'
  | 'olympus-lyre'
  | 'ballet-music-box'
  | 'battle-island'
  | 'circus-fanfare'
  | 'prehistoric-roar'
  | 'volleyball-rally'
  | 'pokemon-spark'
  | 'red-carpet-applause';

export type CustomBodyShape =
  | 'quadruped'
  | 'bird'
  | 'swimmer'
  | 'drifter'
  | 'critter'
  | 'reptile';

export type CustomMarkings = 'none' | 'spots' | 'stripes' | 'belly' | 'stars';

export type CustomAccessory = 'none' | 'antlers' | 'crest' | 'wings' | 'fins' | 'halo';

export interface ProceduralWorldConfig {
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  terrainPrimary: string;
  terrainSecondary: string;
  coverStyle: CoverStyle;
  sunMoonStyle: 'sun' | 'moon' | 'nebula' | 'none';
}

export interface StormConfig {
  type: StormType;
  color: string;
  intensity: number; // 0.5 - 1.5
  warningLabel: string;
}

export interface SafariWorld {
  id: string;
  name: string;
  subtitle: string;
  isBuiltIn?: boolean;
  backdropType: 'image' | 'procedural';
  backdropUrl?: string;
  fallbackGradient: string;
  proceduralConfig: ProceduralWorldConfig;
  stormConfig: StormConfig;
  ambientParticles: AmbientParticleType;
  textTheme: 'light' | 'dark';
  soundPreset?: SoundPresetId;
  customSoundUrl?: string;
  customSoundName?: string;
  createdAt: number;
}

export interface CustomCreatureDesign {
  bodyShape: CustomBodyShape;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  markings: CustomMarkings;
  accessory: CustomAccessory;
  eyeStyle: 'round' | 'sleepy' | 'sparkle';
}

export interface SafariCreature {
  id: string;
  worldId: string;
  name: string;
  speciesTag: string;
  fact: string;
  artworkType: 'preset' | 'custom-builder' | 'upload';
  presetId?: string;
  customDesign?: CustomCreatureDesign;
  customImageUrl?: string;
  x: number; // 8 - 92 (% from left)
  y: number; // 18 - 88 (% from top)
  scale: number; // 0.48 - 2.0
  flipX?: boolean;
  shyness: 1 | 2 | 3; // 1 = Curious, 2 = Cautious, 3 = Ultra-Shy
  rarity?: CreatureRarity;
  movementStyle?: MovementStyle;
  emergenceStyle: EmergenceStyle;
  idleMotion: IdleMotion;
  layer: CreatureLayer;
  soundPreset?: SoundPresetId;
  customSoundUrl?: string;
  customSoundName?: string;
  isBuiltIn?: boolean;
}

export interface SafariSettings {
  noiseThreshold: number; // 10 - 90
  sensitivity: number; // 0.3 - 3.5
  spawnPaceSeconds: number; // Minimum 120s (2 minutes)
  chimesEnabled: boolean;
  timerSoundEnabled: boolean;
  timerSoundPreference: 'world-and-bell' | 'world' | 'bell';
  fieldGuideEnabled: boolean;
  projectorCleanMode: boolean;
  timerDurationMinutes: number; // 0 = Free Play
}

export interface OnScreenTimer {
  id: string;
  kind: 'timer' | 'text';
  label: string;
  durationSeconds: number;
  remainingSeconds: number;
  running: boolean;
  x: number; // px from left
  y: number; // px from top
  width?: number; // px width for resizable cards
  height?: number; // px height for resizable notes
  soundOverride?: 'world-default' | SoundPresetId;
}

export interface ClassRoster {
  id: string;
  name: string;
  activeWorldId: string;
  sightings: Record<string, number>; // creatureId -> number of times seen
  legacySightings?: Record<string, number>; // original shysafari.com key -> count (preserved losslessly)
  excludedCreatureIds: string[]; // creatures toggled off for this class's roster
  excludedWorldIds?: string[]; // worlds disabled for this class
  createdAt: number;
}

export interface StageCreatureInstance {
  instanceId: string;
  creatureId: string;
  offsetX: number;
  offsetY: number;
  scaleMod: number;
  flipXMod?: boolean;
}

export type SanctuaryStatus = 'CALM' | 'WARNING' | 'STORM';

export interface ExportedPresentCreature {
  instanceId: string;
  creatureId: string;
  worldId: string;
  speciesKey?: string;
  name?: string;
  offsetX: number;
  offsetY: number;
  scaleMod: number;
  flipXMod?: boolean;
}

export interface ExportedWorldStageSnapshot {
  worldId: string;
  visibleCreatureIds: string[];
  stageInstances: ExportedPresentCreature[];
  calmAccumMs?: number;
  paused?: boolean;
  autoPausedReason?: string | null;
  timerSecondsRemaining?: number | null;
  updatedAt?: number;
}

export interface ShySafariProgressExport {
  format: 'shy-safari-progress';
  version: number;
  createdAt: string;
  currentId: string;
  classes: Array<{
    id: string;
    name: string;
    activeWorldId?: string;
    sightings: Record<string, number>;
    presentCreatures?: ExportedPresentCreature[];
    onStageByWorld?: Record<string, ExportedWorldStageSnapshot>;
  }>;
}
