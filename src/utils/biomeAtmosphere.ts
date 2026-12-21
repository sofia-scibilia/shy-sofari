import { CreatureLayer, SafariWorld } from '../types/safari';

export interface BiomeColorMatrix {
  rScale: number;
  gScale: number;
  bScale: number;
  ambR: number;
  ambG: number;
  ambB: number;
}

export interface BiomeAtmosphereProfile {
  key: string;
  backdropScaleClass: string;
  groundShadowRgba: string;
  nestleBottomFeet: boolean;
  underwaterTint: boolean;
  cosmicRimShadow: string | null;
  midHazeGradient: string;
  sunbeamColor: string | null;
  sunbeamOpacity: number;
  foregroundTuftColor: string;
  foregroundTuftHighlight: string;
  foregroundCoverStyle: 'grass' | 'ferns' | 'coral' | 'crystals' | 'ice' | 'road-meadow';
  matrices: Record<CreatureLayer, BiomeColorMatrix>;
}

function makeMatrix(
  rScale: number,
  gScale: number,
  bScale: number,
  ambR: number,
  ambG: number,
  ambB: number
): BiomeColorMatrix {
  return { rScale, gScale, bScale, ambR, ambG, ambB };
}

const BIOME_PROFILES: Record<string, BiomeAtmosphereProfile> = {
  savanna: {
    key: 'savanna',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(72, 42, 14, 0.44)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(254, 232, 185, 0.06) 15%, rgba(238, 182, 108, 0.16) 58%, rgba(196, 134, 62, 0.08) 100%)',
    sunbeamColor: 'rgba(255, 232, 179, 0.24)',
    sunbeamOpacity: 0.75,
    foregroundTuftColor: '#6F5422',
    foregroundTuftHighlight: '#9A7832',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.93, 0.87, 0.76, 0.11, 0.08, 0.04),
      mid: makeMatrix(0.97, 0.92, 0.83, 0.06, 0.04, 0.015),
      front: makeMatrix(1.0, 0.96, 0.89, 0.03, 0.02, 0.005),
    },
  },
  reef: {
    key: 'reef',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(10, 56, 66, 0.36)',
    nestleBottomFeet: false,
    underwaterTint: true,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(103, 232, 249, 0.10) 0%, rgba(20, 140, 156, 0.20) 58%, rgba(12, 74, 92, 0.18) 100%)',
    sunbeamColor: 'rgba(186, 246, 255, 0.28)',
    sunbeamOpacity: 0.95,
    foregroundTuftColor: '#195458',
    foregroundTuftHighlight: '#2B7A78',
    foregroundCoverStyle: 'coral',
    matrices: {
      back: makeMatrix(0.68, 0.88, 0.92, 0.03, 0.13, 0.16),
      mid: makeMatrix(0.78, 0.93, 0.96, 0.015, 0.08, 0.11),
      front: makeMatrix(0.88, 0.97, 0.99, 0.005, 0.045, 0.065),
    },
  },
  woodland: {
    key: 'woodland',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(26, 44, 22, 0.46)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(235, 244, 212, 0.08) 15%, rgba(145, 179, 136, 0.16) 62%, rgba(44, 72, 42, 0.12) 100%)',
    sunbeamColor: 'rgba(246, 243, 200, 0.22)',
    sunbeamOpacity: 0.8,
    foregroundTuftColor: '#2B4223',
    foregroundTuftHighlight: '#4E7038',
    foregroundCoverStyle: 'ferns',
    matrices: {
      back: makeMatrix(0.84, 0.91, 0.81, 0.06, 0.09, 0.06),
      mid: makeMatrix(0.90, 0.95, 0.87, 0.03, 0.055, 0.03),
      front: makeMatrix(0.95, 0.98, 0.92, 0.015, 0.03, 0.012),
    },
  },
  space: {
    key: 'space',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(12, 14, 38, 0.55)',
    nestleBottomFeet: false,
    underwaterTint: false,
    cosmicRimShadow: 'drop-shadow(0 0 10px rgba(125, 211, 252, 0.28))',
    midHazeGradient: 'none',
    sunbeamColor: null,
    sunbeamOpacity: 0,
    foregroundTuftColor: '#13182B',
    foregroundTuftHighlight: '#334155',
    foregroundCoverStyle: 'crystals',
    matrices: {
      back: makeMatrix(0.74, 0.78, 0.94, 0.05, 0.06, 0.13),
      mid: makeMatrix(0.82, 0.85, 0.98, 0.03, 0.04, 0.09),
      front: makeMatrix(0.90, 0.92, 1.0, 0.015, 0.02, 0.05),
    },
  },
  arctic: {
    key: 'arctic',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(38, 72, 98, 0.34)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(110, 231, 183, 0.05) 12%, rgba(186, 230, 253, 0.16) 56%, rgba(224, 242, 254, 0.12) 100%)',
    sunbeamColor: 'rgba(167, 243, 208, 0.16)',
    sunbeamOpacity: 0.65,
    foregroundTuftColor: '#B8D4E3',
    foregroundTuftHighlight: '#E6F4FA',
    foregroundCoverStyle: 'ice',
    matrices: {
      back: makeMatrix(0.84, 0.92, 0.97, 0.06, 0.10, 0.13),
      mid: makeMatrix(0.90, 0.95, 0.99, 0.03, 0.055, 0.075),
      front: makeMatrix(0.95, 0.98, 1.0, 0.015, 0.03, 0.04),
    },
  },
  christmas: {
    key: 'christmas',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(42, 58, 92, 0.36)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(147, 197, 253, 0.08) 0%, rgba(226, 232, 240, 0.14) 55%, rgba(253, 224, 171, 0.08) 100%)',
    sunbeamColor: 'rgba(253, 230, 178, 0.15)',
    sunbeamOpacity: 0.55,
    foregroundTuftColor: '#254437',
    foregroundTuftHighlight: '#DCE9F5',
    foregroundCoverStyle: 'ice',
    matrices: {
      back: makeMatrix(0.87, 0.89, 0.97, 0.06, 0.07, 0.12),
      mid: makeMatrix(0.92, 0.93, 0.99, 0.035, 0.038, 0.065),
      front: makeMatrix(0.97, 0.97, 1.0, 0.018, 0.018, 0.03),
    },
  },
  tourDeFrance: {
    key: 'tour-de-france',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(44, 56, 34, 0.38)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(224, 242, 254, 0.05) 10%, rgba(254, 240, 138, 0.10) 52%, rgba(132, 204, 22, 0.06) 100%)',
    sunbeamColor: 'rgba(254, 249, 195, 0.20)',
    sunbeamOpacity: 0.65,
    foregroundTuftColor: '#3F6212',
    foregroundTuftHighlight: '#FACC15',
    foregroundCoverStyle: 'road-meadow',
    matrices: {
      back: makeMatrix(0.93, 0.94, 0.89, 0.06, 0.07, 0.05),
      mid: makeMatrix(0.97, 0.97, 0.93, 0.03, 0.035, 0.02),
      front: makeMatrix(1.0, 0.99, 0.97, 0.012, 0.012, 0.008),
    },
  },
  wimbledon: {
    key: 'wimbledon',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(20, 62, 34, 0.36)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(224, 242, 254, 0.05) 10%, rgba(167, 243, 208, 0.08) 54%, rgba(34, 197, 94, 0.06) 100%)',
    sunbeamColor: 'rgba(254, 249, 195, 0.22)',
    sunbeamOpacity: 0.72,
    foregroundTuftColor: '#166534',
    foregroundTuftHighlight: '#A855F7',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.92, 0.95, 0.91, 0.05, 0.07, 0.045),
      mid: makeMatrix(0.96, 0.98, 0.95, 0.025, 0.035, 0.02),
      front: makeMatrix(1.0, 1.0, 0.98, 0.01, 0.015, 0.008),
    },
  },
  halloween: {
    key: 'halloween',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(24, 14, 46, 0.54)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: 'drop-shadow(0 0 8px rgba(249, 115, 22, 0.22))',
    midHazeGradient:
      'linear-gradient(180deg, rgba(76, 29, 149, 0.12) 0%, rgba(234, 88, 12, 0.10) 60%, rgba(30, 27, 75, 0.18) 100%)',
    sunbeamColor: 'rgba(251, 146, 60, 0.16)',
    sunbeamOpacity: 0.6,
    foregroundTuftColor: '#1E1B4B',
    foregroundTuftHighlight: '#EA580C',
    foregroundCoverStyle: 'ferns',
    matrices: {
      back: makeMatrix(0.82, 0.77, 0.92, 0.08, 0.04, 0.11),
      mid: makeMatrix(0.89, 0.85, 0.96, 0.045, 0.025, 0.065),
      front: makeMatrix(0.95, 0.92, 0.99, 0.02, 0.012, 0.03),
    },
  },
  stable: {
    key: 'stable',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(54, 42, 22, 0.44)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(254, 240, 138, 0.08) 12%, rgba(217, 119, 6, 0.12) 54%, rgba(69, 26, 3, 0.08) 100%)',
    sunbeamColor: 'rgba(254, 243, 199, 0.25)',
    sunbeamOpacity: 0.78,
    foregroundTuftColor: '#3F6212',
    foregroundTuftHighlight: '#84CC16',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.95, 0.92, 0.84, 0.09, 0.07, 0.03),
      mid: makeMatrix(0.98, 0.95, 0.89, 0.045, 0.035, 0.015),
      front: makeMatrix(1.0, 0.98, 0.94, 0.02, 0.015, 0.005),
    },
  },
  motorsport: {
    key: 'motorsport',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(18, 24, 34, 0.46)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(224, 242, 254, 0.05) 10%, rgba(253, 224, 71, 0.09) 55%, rgba(22, 101, 52, 0.06) 100%)',
    sunbeamColor: 'rgba(254, 243, 199, 0.22)',
    sunbeamOpacity: 0.72,
    foregroundTuftColor: '#365314',
    foregroundTuftHighlight: '#EF4444',
    foregroundCoverStyle: 'road-meadow',
    matrices: {
      back: makeMatrix(0.93, 0.94, 0.91, 0.05, 0.06, 0.05),
      mid: makeMatrix(0.97, 0.98, 0.95, 0.025, 0.03, 0.02),
      front: makeMatrix(1.0, 1.0, 0.98, 0.01, 0.012, 0.008),
    },
  },
  olympus: {
    key: 'olympus',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(68, 52, 28, 0.38)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(254, 249, 195, 0.08) 10%, rgba(253, 230, 138, 0.12) 56%, rgba(163, 230, 53, 0.05) 100%)',
    sunbeamColor: 'rgba(255, 243, 196, 0.28)',
    sunbeamOpacity: 0.85,
    foregroundTuftColor: '#4D7C0F',
    foregroundTuftHighlight: '#A3E635',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.95, 0.93, 0.88, 0.08, 0.07, 0.05),
      mid: makeMatrix(0.98, 0.97, 0.93, 0.04, 0.035, 0.02),
      front: makeMatrix(1.0, 0.99, 0.97, 0.015, 0.012, 0.008),
    },
  },
  dance: {
    key: 'dance',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(84, 54, 34, 0.34)',
    nestleBottomFeet: false,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(255, 244, 224, 0.07) 10%, rgba(253, 224, 198, 0.12) 56%, rgba(214, 172, 134, 0.08) 100%)',
    sunbeamColor: 'rgba(255, 240, 206, 0.28)',
    sunbeamOpacity: 0.78,
    foregroundTuftColor: '#785134',
    foregroundTuftHighlight: '#D4A574',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.96, 0.92, 0.89, 0.07, 0.05, 0.04),
      mid: makeMatrix(0.99, 0.96, 0.94, 0.035, 0.025, 0.02),
      front: makeMatrix(1.0, 0.99, 0.98, 0.012, 0.01, 0.008),
    },
  },
  battleIsland: {
    key: 'battle-island',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(28, 62, 34, 0.36)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(186, 230, 253, 0.06) 10%, rgba(167, 243, 208, 0.10) 56%, rgba(34, 197, 94, 0.06) 100%)',
    sunbeamColor: 'rgba(254, 249, 195, 0.24)',
    sunbeamOpacity: 0.78,
    foregroundTuftColor: '#15803D',
    foregroundTuftHighlight: '#4ADE80',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.94, 0.96, 0.95, 0.05, 0.06, 0.05),
      mid: makeMatrix(0.98, 0.99, 0.97, 0.02, 0.03, 0.025),
      front: makeMatrix(1.0, 1.0, 0.99, 0.01, 0.012, 0.01),
    },
  },
  circusBigTop: {
    key: 'circus-big-top',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(72, 32, 18, 0.36)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(254, 240, 138, 0.08) 12%, rgba(253, 186, 116, 0.12) 56%, rgba(185, 28, 28, 0.06) 100%)',
    sunbeamColor: 'rgba(254, 240, 138, 0.28)',
    sunbeamOpacity: 0.84,
    foregroundTuftColor: '#991B1B',
    foregroundTuftHighlight: '#FBBF24',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.97, 0.91, 0.84, 0.08, 0.05, 0.03),
      mid: makeMatrix(0.99, 0.95, 0.90, 0.04, 0.025, 0.015),
      front: makeMatrix(1.0, 0.98, 0.96, 0.015, 0.01, 0.005),
    },
  },
  prehistoric: {
    key: 'prehistoric',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(42, 54, 24, 0.44)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(254, 243, 199, 0.07) 12%, rgba(217, 179, 106, 0.12) 56%, rgba(45, 92, 62, 0.08) 100%)',
    sunbeamColor: 'rgba(254, 243, 199, 0.25)',
    sunbeamOpacity: 0.78,
    foregroundTuftColor: '#365314',
    foregroundTuftHighlight: '#84CC16',
    foregroundCoverStyle: 'ferns',
    matrices: {
      back: makeMatrix(0.91, 0.94, 0.86, 0.07, 0.08, 0.04),
      mid: makeMatrix(0.96, 0.97, 0.91, 0.035, 0.04, 0.02),
      front: makeMatrix(0.99, 0.99, 0.96, 0.015, 0.018, 0.008),
    },
  },
  volleyball: {
    key: 'volleyball',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(116, 78, 32, 0.34)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(186, 230, 253, 0.06) 10%, rgba(254, 243, 199, 0.12) 56%, rgba(245, 158, 11, 0.06) 100%)',
    sunbeamColor: 'rgba(255, 247, 214, 0.28)',
    sunbeamOpacity: 0.82,
    foregroundTuftColor: '#65A30D',
    foregroundTuftHighlight: '#FACC15',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.95, 0.96, 0.92, 0.06, 0.065, 0.04),
      mid: makeMatrix(0.98, 0.99, 0.96, 0.025, 0.03, 0.02),
      front: makeMatrix(1.0, 1.0, 0.99, 0.01, 0.012, 0.008),
    },
  },
  pokemon: {
    key: 'pokemon',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(34, 68, 32, 0.38)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient:
      'linear-gradient(180deg, rgba(224, 242, 254, 0.06) 10%, rgba(254, 243, 199, 0.10) 54%, rgba(74, 222, 128, 0.07) 100%)',
    sunbeamColor: 'rgba(254, 249, 195, 0.24)',
    sunbeamOpacity: 0.78,
    foregroundTuftColor: '#3F6212',
    foregroundTuftHighlight: '#84CC16',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.95, 0.96, 0.91, 0.055, 0.065, 0.04),
      mid: makeMatrix(0.98, 0.99, 0.95, 0.025, 0.03, 0.018),
      front: makeMatrix(1.0, 1.0, 0.98, 0.01, 0.012, 0.008),
    },
  },
  redCarpet: {
    key: 'red-carpet',
    backdropScaleClass: 'scale-100',
    groundShadowRgba: 'rgba(68, 12, 18, 0.42)',
    nestleBottomFeet: true,
    underwaterTint: false,
    cosmicRimShadow: null,
    midHazeGradient: 'none',
    sunbeamColor: 'rgba(255, 238, 188, 0.16)',
    sunbeamOpacity: 0.48,
    foregroundTuftColor: '#7F1D1D',
    foregroundTuftHighlight: '#FBBF24',
    foregroundCoverStyle: 'grass',
    matrices: {
      back: makeMatrix(0.96, 0.94, 0.92, 0.04, 0.025, 0.02),
      mid: makeMatrix(0.99, 0.97, 0.96, 0.02, 0.012, 0.01),
      front: makeMatrix(1.0, 1.0, 1.0, 0.0, 0.0, 0.0),
    },
  },
};

export function resolveBiomeAtmosphere(world: SafariWorld): BiomeAtmosphereProfile {
  const id = world.id.toLowerCase();
  if (id.includes('red-carpet')) {
    return BIOME_PROFILES.redCarpet;
  }
  if (id.includes('pokemon') || id.includes('kanto')) {
    return BIOME_PROFILES.pokemon;
  }
  if (id.includes('volleyball') || id.includes('beach-volley')) {
    return BIOME_PROFILES.volleyball;
  }
  if (id.includes('prehistoric') || id.includes('dino')) {
    return BIOME_PROFILES.prehistoric;
  }
  if (id.includes('circus') || id.includes('big-top')) {
    return BIOME_PROFILES.circusBigTop;
  }
  if (id.includes('battle') || id.includes('fortnite') || id.includes('victory-island')) {
    return BIOME_PROFILES.battleIsland;
  }
  if (id.includes('dance') || id.includes('ballet')) {
    return BIOME_PROFILES.dance;
  }
  if (id.includes('olympus') || id.includes('greek')) {
    return BIOME_PROFILES.olympus;
  }
  if (
    id.includes('grand-prix') ||
    id.includes('speedway') ||
    id.includes('motorsport') ||
    id.includes('race-car')
  ) {
    return BIOME_PROFILES.motorsport;
  }
  if (id.includes('stable') || id.includes('riding') || id.includes('horse') || id.includes('paddock')) {
    return BIOME_PROFILES.stable;
  }
  if (id.includes('savanna')) return BIOME_PROFILES.savanna;
  if (id.includes('coral') || id.includes('reef')) return BIOME_PROFILES.reef;
  if (id.includes('woodland') || id.includes('jungle') || id.includes('forest')) {
    return BIOME_PROFILES.woodland;
  }
  if (id.includes('space') || id.includes('mythical')) return BIOME_PROFILES.space;
  if (id.includes('arctic')) return BIOME_PROFILES.arctic;
  if (id.includes('christmas') || id.includes('winter')) return BIOME_PROFILES.christmas;
  if (id.includes('tour-de-france')) return BIOME_PROFILES.tourDeFrance;
  if (id.includes('wimbledon') || id.includes('tennis')) return BIOME_PROFILES.wimbledon;
  if (id.includes('halloween')) return BIOME_PROFILES.halloween;

  if (world.stormConfig.type === 'bubbles') return BIOME_PROFILES.reef;
  if (world.stormConfig.type === 'snow') return BIOME_PROFILES.arctic;
  if (world.stormConfig.type === 'solar') return BIOME_PROFILES.space;
  if (world.stormConfig.type === 'dust') return BIOME_PROFILES.savanna;
  return BIOME_PROFILES.woodland;
}

export function formatColorMatrixValues(m: BiomeColorMatrix): string {
  return [
    m.rScale, 0, 0, m.ambR, 0,
    0, m.gScale, 0, m.ambG, 0,
    0, 0, m.bScale, m.ambB, 0,
    0, 0, 0, 1, 0,
  ].join(' ');
}
