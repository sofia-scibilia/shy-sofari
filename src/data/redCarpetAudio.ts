export type RedCarpetEmbedStatus = 'verified' | 'silent' | 'unverified';

export interface RedCarpetAudioEntry {
  presetId: string;
  /** Official YouTube video ID (never invented; null when unverified or intentionally silent). */
  youtubeId: string | null;
  /** Official YouTube channel name verified via oEmbed. */
  channel: string | null;
  /** Clip start timestamp in seconds. */
  startSec: number;
  /** Clip end timestamp in seconds. */
  endSec: number;
  /** Short descriptive label for the premiere mini-screen header (not a speech balloon). */
  label: string;
  /** Verification / availability state. */
  embedStatus: RedCarpetEmbedStatus;
  /** Internal note explaining silent/unverified status. */
  note?: string;
}

const blockedEmbedIds = new Set<string>();

export function markRedCarpetEmbedBlocked(youtubeId: string): void {
  if (youtubeId) blockedEmbedIds.add(youtubeId);
}

export function isRedCarpetEmbedBlocked(youtubeId: string | null | undefined): boolean {
  return Boolean(youtubeId && blockedEmbedIds.has(youtubeId));
}

export const RED_CARPET_AUDIO_MAP: Record<string, RedCarpetAudioEntry> = {
  // ---- ACTIVE YOUTUBE EMBEDS (25 active + 1 Khaby Lame silent) ----
  rc_enrico_papi: {
    presetId: 'rc_enrico_papi',
    youtubeId: 'fruLjnHrzug',
    channel: 'Riofreddo',
    startSec: 0,
    endSec: 3,
    label: 'Clip vocale ufficiale',
    embedStatus: 'verified',
  },
  rc_gerry_scotti: {
    presetId: 'rc_gerry_scotti',
    youtubeId: 'fsDltXXuMIA',
    channel: 'Mediaset Infinity',
    startSec: 0,
    endSec: 4,
    label: 'Caduta libera · Promo',
    embedStatus: 'verified',
  },
  rc_mrbeast: {
    presetId: 'rc_mrbeast',
    youtubeId: '0e3GPea1Tyg',
    channel: 'MrBeast',
    startSec: 0,
    endSec: 4,
    label: 'Intro ufficiale',
    embedStatus: 'verified',
  },
  rc_john_cena: {
    presetId: 'rc_john_cena',
    youtubeId: 'svjMiqVeiG8',
    channel: 'WWE Music',
    startSec: 0,
    endSec: 5,
    label: 'The Time Is Now',
    embedStatus: 'verified',
  },
  rc_the_rock: {
    presetId: 'rc_the_rock',
    youtubeId: 'xG_bocuI54M',
    channel: 'WWE Music',
    startSec: 0,
    endSec: 5,
    label: 'Electrifying',
    embedStatus: 'verified',
  },
  rc_rdj: {
    presetId: 'rc_rdj',
    youtubeId: 'XNCQZ0wxphY',
    channel: 'MarvelMusicVEVO',
    startSec: 0,
    endSec: 5,
    label: 'The Avengers Theme',
    embedStatus: 'verified',
  },
  rc_taylor_swift: {
    presetId: 'rc_taylor_swift',
    youtubeId: 'nfWlot6h_JM',
    channel: 'Taylor Swift',
    startSec: 0,
    endSec: 5,
    label: 'Shake It Off',
    embedStatus: 'verified',
  },
  rc_ariana_grande: {
    presetId: 'rc_ariana_grande',
    youtubeId: 'gl1aHhXnN1k',
    channel: 'ArianaGrandeVevo',
    startSec: 0,
    endSec: 5,
    label: 'thank u, next',
    embedStatus: 'verified',
  },
  rc_dua_lipa: {
    presetId: 'rc_dua_lipa',
    youtubeId: 'TUVcZfQe-Kw',
    channel: 'Dua Lipa',
    startSec: 0,
    endSec: 5,
    label: 'Levitating',
    embedStatus: 'verified',
  },
  rc_ed_sheeran: {
    presetId: 'rc_ed_sheeran',
    youtubeId: 'JGwWNGJdvx8',
    channel: 'Ed Sheeran',
    startSec: 0,
    endSec: 5,
    label: 'Shape of You',
    embedStatus: 'verified',
  },
  rc_shakira: {
    presetId: 'rc_shakira',
    youtubeId: 'pRpeEdMmmQ0',
    channel: 'shakiraVEVO',
    startSec: 0,
    endSec: 5,
    label: 'Waka Waka',
    embedStatus: 'verified',
  },
  rc_annalisa: {
    presetId: 'rc_annalisa',
    youtubeId: 'qz88Dx-_lA4',
    channel: 'annalisaufficiale',
    startSec: 0,
    endSec: 5,
    label: 'Bellissima',
    embedStatus: 'verified',
  },
  rc_angelina_mango: {
    presetId: 'rc_angelina_mango',
    youtubeId: 'psiytW9Or2s',
    channel: 'Angelina Mango',
    startSec: 0,
    endSec: 5,
    label: 'La noia',
    embedStatus: 'verified',
  },
  rc_olly: {
    presetId: 'rc_olly',
    youtubeId: 'guIQwWgjATY',
    channel: 'OllyOfficialVEVO',
    startSec: 0,
    endSec: 5,
    label: 'Balorda nostalgia',
    embedStatus: 'verified',
  },

  // ---- SILENT BY DESIGN (1) ----
  rc_khaby_lame: {
    presetId: 'rc_khaby_lame',
    youtubeId: null,
    channel: null,
    startSec: 0,
    endSec: 0,
    label: 'Silenzioso',
    embedStatus: 'silent',
    note: 'Personaggio intenzionalmente silenzioso',
  },

  // ---- ADDITIONAL APPROVED EMBEDS (11) ----
  rc_amadeus: {
    presetId: 'rc_amadeus',
    youtubeId: 'mJvMZJfRj9c',
    channel: 'Lucenzodst',
    startSec: 0,
    endSec: 6,
    label: 'Sigla Affari Tuoi',
    embedStatus: 'verified',
  },
  rc_carlo_conti: {
    presetId: 'rc_carlo_conti',
    youtubeId: 'MAxNKAgxSd0',
    channel: 'Giorgio Messina',
    startSec: 0,
    endSec: 6,
    label: 'Sigla Tale e Quale Show',
    embedStatus: 'verified',
  },
  rc_michelle_hunziker: {
    presetId: 'rc_michelle_hunziker',
    youtubeId: 'x7Wyfj-oxnI',
    channel: 'SounDiego',
    startSec: 0,
    endSec: 6,
    label: 'Sigla Striscia la Notizia',
    embedStatus: 'verified',
  },
  rc_mara_venier: {
    presetId: 'rc_mara_venier',
    youtubeId: 'V40_t-xKg7E',
    channel: 'Lucenzodst',
    startSec: 0,
    endSec: 6,
    label: 'Sigla Domenica In',
    embedStatus: 'verified',
  },
  rc_me_contro_te: {
    presetId: 'rc_me_contro_te',
    youtubeId: 'NLwIJd8Av6g',
    channel: 'Me contro Te Music',
    startSec: 0,
    endSec: 6,
    label: 'Sigla Me contro Te',
    embedStatus: 'verified',
  },
  rc_tom_holland: {
    presetId: 'rc_tom_holland',
    youtubeId: 'QMQcrvCS8e4',
    channel: 'Sterben',
    startSec: 0,
    endSec: 6,
    label: 'Spider-Man theme',
    embedStatus: 'verified',
  },
  rc_ronaldo: {
    presetId: 'rc_ronaldo',
    youtubeId: '2ZQFlGLVtXg',
    channel: '90 Minutes - 433',
    startSec: 0,
    endSec: 6,
    label: 'Siuuu',
    embedStatus: 'verified',
  },
  rc_messi: {
    presetId: 'rc_messi',
    youtubeId: '0zE99wI-JaQ',
    channel: 'ValenRT',
    startSec: 0,
    endSec: 6,
    label: 'Vamos Argentina',
    embedStatus: 'verified',
  },
  rc_sinner: {
    presetId: 'rc_sinner',
    youtubeId: 'Y2TcVDSjdyI',
    channel: 'JannikSinner_Updates',
    startSec: 0,
    endSec: 6,
    label: 'Forza Jannik',
    embedStatus: 'verified',
  },
  rc_yamal: {
    presetId: 'rc_yamal',
    youtubeId: 'mXh8fBhSAbg',
    channel: 'BARCA 360',
    startSec: 0,
    endSec: 6,
    label: 'Lamine Yamal chant',
    embedStatus: 'verified',
  },
  rc_egonu: {
    presetId: 'rc_egonu',
    youtubeId: 'rgSwn-C04Sc',
    channel: 'Piccolo Coro TAB',
    startSec: 0,
    endSec: 6,
    label: 'Inno di Mameli',
    embedStatus: 'verified',
  },
};

export function getRedCarpetAudio(presetId?: string): RedCarpetAudioEntry | undefined {
  if (!presetId) return undefined;
  return RED_CARPET_AUDIO_MAP[presetId];
}

export function getPlayableRedCarpetEmbed(presetId?: string): RedCarpetAudioEntry | null {
  const entry = getRedCarpetAudio(presetId);
  if (
    !entry ||
    entry.embedStatus !== 'verified' ||
    !entry.youtubeId ||
    entry.endSec <= entry.startSec ||
    isRedCarpetEmbedBlocked(entry.youtubeId)
  ) {
    return null;
  }
  return entry;
}

export function hasPlayableRedCarpetEmbed(presetId?: string): boolean {
  return Boolean(getPlayableRedCarpetEmbed(presetId));
}
