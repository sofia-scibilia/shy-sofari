export type RedCarpetAudioCategory = 'singer' | 'athlete' | 'host' | 'actor' | 'silent';

export interface RedCarpetSoundProfile {
  presetId: string;
  category: RedCarpetAudioCategory;
  /** Target jingle length in seconds (strictly 3–5s for non-silent characters). */
  durationSec: number;
  /** Base musical pitch in Hz (varied per character so each arrival feels unique). */
  rootHz: number;
  /** Slight tempo multiplier (0.9 - 1.15) for per-character variety. */
  tempoScale: number;
  /** Selects one of several original synthesized motif patterns inside the category. */
  patternIndex: number;
  /** Filter / timbre brightness shift (-1 to +1). */
  timbreOffset: number;
  /** Short category description (no copyrighted titles, no speech balloons). */
  label: string;
}

/**
 * Self-contained Red Carpet sound profiles synthesized entirely via Web Audio API.
 * No YouTube embeds, no external streams, no downloaded audio files, no copied melodies.
 */
export const RED_CARPET_SOUND_PROFILES: Record<string, RedCarpetSoundProfile> = {
  // ---- TV HOSTS, ENTERTAINERS & CREATORS (8) ----
  rc_enrico_papi: {
    presetId: 'rc_enrico_papi',
    category: 'host',
    durationSec: 3.6,
    rootHz: 261.63, // C4
    tempoScale: 1.08,
    patternIndex: 0,
    timbreOffset: 0.4,
    label: 'TV Show Jingle',
  },
  rc_gerry_scotti: {
    presetId: 'rc_gerry_scotti',
    category: 'host',
    durationSec: 3.9,
    rootHz: 220.0, // A3
    tempoScale: 0.96,
    patternIndex: 1,
    timbreOffset: -0.25,
    label: 'TV Show Jingle',
  },
  rc_amadeus: {
    presetId: 'rc_amadeus',
    category: 'host',
    durationSec: 4.1,
    rootHz: 293.66, // D4
    tempoScale: 1.05,
    patternIndex: 2,
    timbreOffset: 0.3,
    label: 'Festival Fanfare',
  },
  rc_carlo_conti: {
    presetId: 'rc_carlo_conti',
    category: 'host',
    durationSec: 3.8,
    rootHz: 246.94, // B3
    tempoScale: 1.0,
    patternIndex: 3,
    timbreOffset: 0.05,
    label: 'TV Show Jingle',
  },
  rc_michelle_hunziker: {
    presetId: 'rc_michelle_hunziker',
    category: 'host',
    durationSec: 3.7,
    rootHz: 329.63, // E4
    tempoScale: 1.1,
    patternIndex: 1,
    timbreOffset: 0.6,
    label: 'Bright Show Sting',
  },
  rc_mara_venier: {
    presetId: 'rc_mara_venier',
    category: 'host',
    durationSec: 4.0,
    rootHz: 233.08, // Bb3
    tempoScale: 0.92,
    patternIndex: 0,
    timbreOffset: -0.4,
    label: 'Warm Show Jingle',
  },
  rc_me_contro_te: {
    presetId: 'rc_me_contro_te',
    category: 'host',
    durationSec: 3.5,
    rootHz: 349.23, // F4
    tempoScale: 1.14,
    patternIndex: 2,
    timbreOffset: 0.75,
    label: 'Playful Duo Sting',
  },
  rc_mrbeast: {
    presetId: 'rc_mrbeast',
    category: 'host',
    durationSec: 4.2,
    rootHz: 277.18, // C#4
    tempoScale: 1.12,
    patternIndex: 3,
    timbreOffset: 0.5,
    label: 'Hype Show Sting',
  },

  // ---- SINGERS (8) — original pop arpeggio / hook motifs ----
  rc_ed_sheeran: {
    presetId: 'rc_ed_sheeran',
    category: 'singer',
    durationSec: 4.1,
    rootHz: 293.66, // D4
    tempoScale: 0.96,
    patternIndex: 0,
    timbreOffset: -0.3,
    label: 'Pop Arpeggio',
  },
  rc_olly: {
    presetId: 'rc_olly',
    category: 'singer',
    durationSec: 3.9,
    rootHz: 261.63, // C4
    tempoScale: 1.03,
    patternIndex: 1,
    timbreOffset: 0.1,
    label: 'Pop Arpeggio',
  },
  rc_annalisa: {
    presetId: 'rc_annalisa',
    category: 'singer',
    durationSec: 4.0,
    rootHz: 329.63, // E4
    tempoScale: 1.08,
    patternIndex: 2,
    timbreOffset: 0.45,
    label: 'Pop Arpeggio',
  },
  rc_angelina_mango: {
    presetId: 'rc_angelina_mango',
    category: 'singer',
    durationSec: 3.8,
    rootHz: 349.23, // F4
    tempoScale: 1.12,
    patternIndex: 3,
    timbreOffset: 0.55,
    label: 'Pop Arpeggio',
  },
  rc_shakira: {
    presetId: 'rc_shakira',
    category: 'singer',
    durationSec: 4.2,
    rootHz: 311.13, // Eb4
    tempoScale: 1.14,
    patternIndex: 1,
    timbreOffset: 0.35,
    label: 'Upbeat Pop Hook',
  },
  rc_dua_lipa: {
    presetId: 'rc_dua_lipa',
    category: 'singer',
    durationSec: 4.0,
    rootHz: 277.18, // C#4
    tempoScale: 1.06,
    patternIndex: 2,
    timbreOffset: 0.65,
    label: 'Disco Pop Hook',
  },
  rc_ariana_grande: {
    presetId: 'rc_ariana_grande',
    category: 'singer',
    durationSec: 4.3,
    rootHz: 392.0, // G4
    tempoScale: 1.02,
    patternIndex: 0,
    timbreOffset: 0.8,
    label: 'Sparkle Pop Hook',
  },
  rc_taylor_swift: {
    presetId: 'rc_taylor_swift',
    category: 'singer',
    durationSec: 4.4,
    rootHz: 369.99, // F#4
    tempoScale: 1.0,
    patternIndex: 3,
    timbreOffset: 0.25,
    label: 'Shimmer Pop Hook',
  },

  // ---- ATHLETES (5) — stadium chant + filtered-noise whistle ----
  rc_yamal: {
    presetId: 'rc_yamal',
    category: 'athlete',
    durationSec: 3.9,
    rootHz: 246.94, // B3
    tempoScale: 1.1,
    patternIndex: 0,
    timbreOffset: 0.35,
    label: 'Stadium Chant & Whistle',
  },
  rc_egonu: {
    presetId: 'rc_egonu',
    category: 'athlete',
    durationSec: 3.8,
    rootHz: 293.66, // D4
    tempoScale: 1.06,
    patternIndex: 1,
    timbreOffset: 0.55,
    label: 'Arena Cheer & Whistle',
  },
  rc_ronaldo: {
    presetId: 'rc_ronaldo',
    category: 'athlete',
    durationSec: 4.2,
    rootHz: 220.0, // A3
    tempoScale: 0.98,
    patternIndex: 2,
    timbreOffset: 0.15,
    label: 'Stadium Roar & Whistle',
  },
  rc_messi: {
    presetId: 'rc_messi',
    category: 'athlete',
    durationSec: 4.3,
    rootHz: 261.63, // C4
    tempoScale: 0.95,
    patternIndex: 3,
    timbreOffset: 0.0,
    label: 'Stadium Chant & Whistle',
  },
  rc_sinner: {
    presetId: 'rc_sinner',
    category: 'athlete',
    durationSec: 3.7,
    rootHz: 277.18, // C#4
    tempoScale: 1.04,
    patternIndex: 1,
    timbreOffset: 0.4,
    label: 'Court Cheer & Whistle',
  },

  // ---- ACTORS (4) — cinematic orchestral synth swell ----
  rc_john_cena: {
    presetId: 'rc_john_cena',
    category: 'actor',
    durationSec: 4.3,
    rootHz: 146.83, // D3
    tempoScale: 1.05,
    patternIndex: 0,
    timbreOffset: 0.4,
    label: 'Cinema Swell',
  },
  rc_the_rock: {
    presetId: 'rc_the_rock',
    category: 'actor',
    durationSec: 4.5,
    rootHz: 130.81, // C3
    tempoScale: 0.94,
    patternIndex: 1,
    timbreOffset: -0.25,
    label: 'Heroic Cinema Swell',
  },
  rc_tom_holland: {
    presetId: 'rc_tom_holland',
    category: 'actor',
    durationSec: 4.0,
    rootHz: 174.61, // F3
    tempoScale: 1.1,
    patternIndex: 2,
    timbreOffset: 0.5,
    label: 'Action Cinema Swell',
  },
  rc_rdj: {
    presetId: 'rc_rdj',
    category: 'actor',
    durationSec: 4.6,
    rootHz: 164.81, // E3
    tempoScale: 0.98,
    patternIndex: 3,
    timbreOffset: 0.2,
    label: 'Premiere Orchestra Swell',
  },

  // ---- SILENT BY DESIGN (1) ----
  rc_khaby_lame: {
    presetId: 'rc_khaby_lame',
    category: 'silent',
    durationSec: 0,
    rootHz: 0,
    tempoScale: 1,
    patternIndex: 0,
    timbreOffset: 0,
    label: 'Silent',
  },
};

export function getRedCarpetSoundProfile(presetId?: string): RedCarpetSoundProfile | null {
  if (!presetId) return null;
  return RED_CARPET_SOUND_PROFILES[presetId] ?? null;
}

export function hasPlayableRedCarpetSound(presetId?: string): boolean {
  const profile = getRedCarpetSoundProfile(presetId);
  return Boolean(profile && profile.category !== 'silent');
}
