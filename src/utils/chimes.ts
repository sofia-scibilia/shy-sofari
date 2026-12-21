import { SafariCreature, SafariSettings, SafariWorld, SoundPresetId } from '../types/safari';

export const SOUND_PRESET_OPTIONS: Array<{ id: SoundPresetId; label: string }> = [
  { id: 'lion-roar', label: 'Savanna · Lion Roar' },
  { id: 'elephant-trumpet', label: 'Savanna · Elephant Trumpet' },
  { id: 'savanna-bird', label: 'Savanna · Bird Chirp' },
  { id: 'whale-song', label: 'Ocean · Whale Song' },
  { id: 'dolphin-whistle', label: 'Ocean · Dolphin Whistle' },
  { id: 'owl-hoot', label: 'Woodland · Owl Hoot' },
  { id: 'wolf-howl', label: 'Arctic · Tundra Howl' },
  { id: 'penguin-chirp', label: 'Arctic · Playful Chirp' },
  { id: 'frog-croak', label: 'Pond · Frog Croak' },
  { id: 'bee-buzz', label: 'Meadow · Bee Buzz' },
  { id: 'horse-neigh', label: 'Pasture · Horse Neigh' },
  { id: 'fox-yip', label: 'Brush · Fox Yip & Bark' },
  { id: 'tennis-volley', label: 'Wimbledon · Tennis Thwack' },
  { id: 'bicycle-bell', label: 'Tour · Peloton Bicycle Bell' },
  { id: 'race-engine', label: 'Grand Prix · Race Car & Start Chime' },
  { id: 'olympus-lyre', label: 'Olympus · Apollo Golden Lyre' },
  { id: 'ballet-music-box', label: 'Dance · Studio Music Box & Piano' },
  { id: 'battle-island', label: 'Battle Island · Supply Drop & Loot' },
  { id: 'circus-fanfare', label: 'Circus · Big-Top Calliope & Fanfare' },
  { id: 'prehistoric-roar', label: 'Prehistoric · Dinosaur Roar & Valley' },
  { id: 'volleyball-rally', label: 'Volleyball · Crisp Bump, Set & Whistle' },
  { id: 'pokemon-spark', label: 'Pokémon · Meadow Sparkle & Elemental Call' },
  { id: 'red-carpet-applause', label: 'Red Carpet · Premiere Sparkle' },
  { id: 'space-cosmic', label: 'Space · Cosmic Nebula Synth' },
  { id: 'sleigh-bells', label: 'Christmas · Sleigh Bells' },
  { id: 'chime-bell', label: 'Classroom Bell Chime' },
  { id: 'gentle-chime', label: 'Soft Sanctuary Sparkle' },
];

let sharedAudioCtx: AudioContext | null = null;
const decodedSampleCache = new Map<string, AudioBuffer>();
const pendingSampleLoads = new Map<string, Promise<AudioBuffer | null>>();

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function withActiveAudioCtx(fn: (ctx: AudioContext) => void): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (ctx.state === 'running') {
    fn(ctx);
    return;
  }
  ctx.resume()
    .then(() => fn(ctx))
    .catch(() => {});
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 1000;
}

function pitchScaleFromId(id?: string, spread = 0.12): number {
  if (!id) return 1;
  const ratio = hashSeed(id) / 1000;
  return 1 - spread / 2 + ratio * spread;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const size = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function loadSampleBuffer(url: string): Promise<AudioBuffer | null> {
  const cached = decodedSampleCache.get(url);
  if (cached) return Promise.resolve(cached);

  const existing = pendingSampleLoads.get(url);
  if (existing) return existing;

  const ctx = getAudioCtx();
  if (!ctx || typeof fetch === 'undefined') return Promise.resolve(null);

  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((buf) => ctx.decodeAudioData(buf))
    .then((decoded) => {
      decodedSampleCache.set(url, decoded);
      pendingSampleLoads.delete(url);
      return decoded;
    })
    .catch(() => {
      pendingSampleLoads.delete(url);
      return null;
    });

  pendingSampleLoads.set(url, promise);
  return promise;
}

interface SamplePlayOptions {
  rate?: number;
  volume?: number;
  delaySec?: number;
  maxDurationSec?: number;
  lowpassHz?: number;
  highpassHz?: number;
  fallback?: () => void;
}

function playSampleBuffer(ctx: AudioContext, buffer: AudioBuffer, opts: SamplePlayOptions): void {
  const now = ctx.currentTime + (opts.delaySec ?? 0);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const rate = Math.max(0.55, Math.min(1.85, opts.rate ?? 1));
  src.playbackRate.setValueAtTime(rate, now);

  const rawDuration = buffer.duration / rate;
  const playDuration = opts.maxDurationSec ? Math.min(rawDuration, opts.maxDurationSec) : rawDuration;

  const gain = ctx.createGain();
  const vol = Math.max(0.05, Math.min(1.0, opts.volume ?? 0.72));
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(vol, now + Math.min(0.04, playDuration * 0.15));
  if (playDuration > 0.25) {
    gain.gain.setValueAtTime(vol, now + playDuration - 0.18);
    gain.gain.exponentialRampToValueAtTime(0.001, now + playDuration);
  }

  let tail: AudioNode = src;
  if (opts.highpassHz) {
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(opts.highpassHz, now);
    tail.connect(hp);
    tail = hp;
  }
  if (opts.lowpassHz) {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(opts.lowpassHz, now);
    tail.connect(lp);
    tail = lp;
  }

  tail.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + playDuration + 0.04);
}

function playRealAnimalSample(filename: string, opts: SamplePlayOptions = {}): void {
  const url = `${import.meta.env.BASE_URL}src/assets/sounds/${filename}`;
  const ctx = getAudioCtx();
  const cached = decodedSampleCache.get(url);

  if (ctx && cached) {
    if (ctx.state === 'running') {
      playSampleBuffer(ctx, cached, opts);
      return;
    }
    ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          playSampleBuffer(ctx, cached, opts);
        } else {
          opts.fallback?.();
        }
      })
      .catch(() => {
        opts.fallback?.();
      });
    return;
  }

  // Warm the decoded Web Audio buffer for crisp pitch-shifted subsequent plays
  void loadSampleBuffer(url);

  // Play immediately on first click/arrival via HTMLAudioElement so there is zero load lag
  if (typeof Audio !== 'undefined') {
    const startImmediate = () => {
      try {
        const audio = new Audio(url);
        audio.volume = Math.max(0.05, Math.min(1.0, opts.volume ?? 0.75));
        const rate = Math.max(0.6, Math.min(1.75, opts.rate ?? 1));
        const audioAny = audio as unknown as {
          preservesPitch?: boolean;
          mozPreservesPitch?: boolean;
          webkitPreservesPitch?: boolean;
        };
        audioAny.preservesPitch = false;
        audioAny.mozPreservesPitch = false;
        audioAny.webkitPreservesPitch = false;
        audio.playbackRate = rate;
        audio.play().catch(() => {
          opts.fallback?.();
        });
      } catch {
        opts.fallback?.();
      }
    };

    if (opts.delaySec && opts.delaySec > 0) {
      window.setTimeout(startImmediate, Math.round(opts.delaySec * 1000));
    } else {
      startImmediate();
    }
    return;
  }

  opts.fallback?.();
}

// ---------- Fallback & Synth Animal Voices ----------

function playLionRoarSynth(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  const duration = 1.65;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';
  sub.type = 'triangle';
  lfo.type = 'sine';

  osc1.frequency.setValueAtTime(105 * pitch, now);
  osc1.frequency.linearRampToValueAtTime(148 * pitch, now + 0.24);
  osc1.frequency.exponentialRampToValueAtTime(64 * pitch, now + duration);

  osc2.frequency.setValueAtTime(158 * pitch, now);
  osc2.frequency.linearRampToValueAtTime(215 * pitch, now + 0.22);
  osc2.frequency.exponentialRampToValueAtTime(88 * pitch, now + duration);

  sub.frequency.setValueAtTime(58 * pitch, now);
  sub.frequency.exponentialRampToValueAtTime(38 * pitch, now + duration);

  lfo.frequency.setValueAtTime(28, now);
  lfoGain.gain.setValueAtTime(14, now);
  lfo.connect(lfoGain);
  lfoGain.connect(osc1.frequency);

  const formant = ctx.createBiquadFilter();
  formant.type = 'bandpass';
  formant.frequency.setValueAtTime(280, now);
  formant.frequency.linearRampToValueAtTime(520, now + 0.28);
  formant.frequency.exponentialRampToValueAtTime(190, now + duration);
  formant.Q.setValueAtTime(1.8, now);

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, duration);
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(420, now);
  noiseFilter.Q.setValueAtTime(1.1, now);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.24, now + 0.16);
  master.gain.setValueAtTime(0.22, now + 0.65);
  master.gain.exponentialRampToValueAtTime(0.001, now + duration);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.14, now + 0.18);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc1.connect(formant);
  osc2.connect(formant);
  sub.connect(master);
  formant.connect(master);
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  master.connect(ctx.destination);

  lfo.start(now);
  osc1.start(now);
  osc2.start(now);
  sub.start(now);
  noise.start(now);

  lfo.stop(now + duration + 0.05);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
  sub.stop(now + duration + 0.05);
  noise.stop(now + duration + 0.05);
}

function playElephantTrumpetSynth(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  const dur = 1.15;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(240 * pitch, now);
  osc.frequency.exponentialRampToValueAtTime(590 * pitch, now + 0.18);
  osc.frequency.linearRampToValueAtTime(510 * pitch, now + 0.55);
  osc.frequency.exponentialRampToValueAtTime(320 * pitch, now + dur);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(950, now);
  filter.Q.setValueAtTime(2.5, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.05);
}

function playSavannaBirdSynth(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  [0, 0.2, 0.42].forEach((offset, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = (idx === 1 ? 1240 : 980) * pitch;
    osc.frequency.setValueAtTime(base, now + offset);
    osc.frequency.exponentialRampToValueAtTime(base * 1.42, now + offset + 0.08);
    osc.frequency.exponentialRampToValueAtTime(base * 0.9, now + offset + 0.15);
    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.linearRampToValueAtTime(0.09, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.18);
  });
}

function playWhaleSongSynth(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  const dur = 1.9;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'sine';
  osc2.type = 'triangle';

  osc1.frequency.setValueAtTime(165 * pitch, now);
  osc1.frequency.exponentialRampToValueAtTime(255 * pitch, now + 0.7);
  osc1.frequency.exponentialRampToValueAtTime(140 * pitch, now + dur);

  osc2.frequency.setValueAtTime(330 * pitch, now);
  osc2.frequency.exponentialRampToValueAtTime(510 * pitch, now + 0.7);
  osc2.frequency.exponentialRampToValueAtTime(280 * pitch, now + dur);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + 0.35);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);
  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + dur + 0.05);
  osc2.stop(now + dur + 0.05);
}

function playDolphinWhistle(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  // Expressive echolocation click burst followed by rising dolphin whistle
  [0, 0.055, 0.11, 0.165, 0.22].forEach((offset) => {
    const click = ctx.createBufferSource();
    click.buffer = createNoiseBuffer(ctx, 0.025);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3400 * pitch, now + offset);
    bp.Q.setValueAtTime(4.5, now + offset);
    const cGain = ctx.createGain();
    cGain.gain.setValueAtTime(0.001, now + offset);
    cGain.gain.linearRampToValueAtTime(0.12, now + offset + 0.004);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.024);
    click.connect(bp);
    bp.connect(cGain);
    cGain.connect(ctx.destination);
    click.start(now + offset);
    click.stop(now + offset + 0.026);
  });

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1450 * pitch, now + 0.26);
  osc.frequency.exponentialRampToValueAtTime(2850 * pitch, now + 0.48);
  osc.frequency.exponentialRampToValueAtTime(1920 * pitch, now + 0.68);
  osc.frequency.exponentialRampToValueAtTime(3100 * pitch, now + 0.92);

  gain.gain.setValueAtTime(0.001, now + 0.26);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.31);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.98);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now + 0.26);
  osc.stop(now + 1.02);
}

function playUnderwaterReefSound(
  ctx: AudioContext,
  pitch = 1,
  style: 'tiny-bubbles' | 'reef-chime' | 'deep-glide' | 'crab-click' | 'jelly-drift' | 'splash-slap'
): void {
  const now = ctx.currentTime;

  if (style === 'crab-click') {
    [0, 0.11, 0.19, 0.34, 0.44].forEach((offset, idx) => {
      const click = ctx.createBufferSource();
      click.buffer = createNoiseBuffer(ctx, 0.035);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime((2100 + idx * 240) * pitch, now + offset);
      bp.Q.setValueAtTime(5.5, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.16, now + offset + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.032);
      click.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      click.start(now + offset);
      click.stop(now + offset + 0.035);
    });
    return;
  }

  if (style === 'deep-glide') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 1.35);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(180 * pitch, now);
    lp.frequency.linearRampToValueAtTime(420 * pitch, now + 0.45);
    lp.frequency.exponentialRampToValueAtTime(140 * pitch, now + 1.35);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.16, now + 0.35);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
    noise.connect(lp);
    lp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    const sub = ctx.createOscillator();
    const sGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(92 * pitch, now);
    sub.frequency.exponentialRampToValueAtTime(54 * pitch, now + 1.25);
    sGain.gain.setValueAtTime(0.001, now);
    sGain.gain.linearRampToValueAtTime(0.1, now + 0.25);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
    sub.connect(sGain);
    sGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 1.32);
    return;
  }

  if (style === 'splash-slap') {
    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(160 * pitch, now);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.16);
    tGain.gain.setValueAtTime(0.001, now);
    tGain.gain.linearRampToValueAtTime(0.24, now + 0.012);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    thud.connect(tGain);
    tGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.24);

    const splash = ctx.createBufferSource();
    splash.buffer = createNoiseBuffer(ctx, 0.55);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1400, now + 0.03);
    bp.frequency.exponentialRampToValueAtTime(520, now + 0.52);
    bp.Q.setValueAtTime(1.1, now + 0.03);
    const sGain = ctx.createGain();
    sGain.gain.setValueAtTime(0.001, now + 0.03);
    sGain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
    splash.connect(bp);
    bp.connect(sGain);
    sGain.connect(ctx.destination);
    splash.start(now + 0.03);
    splash.stop(now + 0.56);
    return;
  }

  if (style === 'jelly-drift') {
    [392, 523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = idx * 0.14;
      osc.frequency.setValueAtTime(freq * pitch, now + start);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * 1.04, now + start + 0.8);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.linearRampToValueAtTime(0.065, now + start + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + start + 1.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + 1.1);
    });
    return;
  }

  // Water bubble pops ('tiny-bubbles' or 'reef-chime')
  const offsets = style === 'tiny-bubbles' ? [0, 0.08, 0.15, 0.24, 0.31, 0.41] : [0, 0.14, 0.29, 0.46];
  const baseHz = style === 'tiny-bubbles' ? 680 : 410;
  offsets.forEach((offset, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const f = (baseHz + idx * 125) * pitch;
    osc.frequency.setValueAtTime(f * 0.68, now + offset);
    osc.frequency.exponentialRampToValueAtTime(f * 1.48, now + offset + 0.085);
    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.linearRampToValueAtTime(0.11, now + offset + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.12);
  });
}

function playButterflyFlutter(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  [0, 0.1, 0.2, 0.3, 0.4].forEach((offset, idx) => {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.07);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((900 + idx * 140) * pitch, now + offset);
    bp.Q.setValueAtTime(2.6, now + offset);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + offset);
    g.gain.linearRampToValueAtTime(0.08, now + offset + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.068);
    noise.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    noise.start(now + offset);
    noise.stop(now + offset + 0.07);
  });
  [880, 1174.66].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f * pitch, now + 0.12 + idx * 0.15);
    g.gain.setValueAtTime(0.001, now + 0.12 + idx * 0.15);
    g.gain.linearRampToValueAtTime(0.045, now + 0.16 + idx * 0.15);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + idx * 0.15);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + 0.12 + idx * 0.15);
    osc.stop(now + 0.5 + idx * 0.15);
  });
}

function playForagingSnuffle(ctx: AudioContext, pitch = 1, deep = false): void {
  const now = ctx.currentTime;
  const base = (deep ? 120 : 210) * pitch;
  [0, 0.22, 0.45].forEach((offset, idx) => {
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base * (idx === 1 ? 1.15 : 1), now + offset);
    osc.frequency.exponentialRampToValueAtTime(base * 0.72, now + offset + 0.14);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(deep ? 520 : 880, now + offset);
    g.gain.setValueAtTime(0.001, now + offset);
    g.gain.linearRampToValueAtTime(0.11, now + offset + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
    osc.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.18);

    const rustle = ctx.createBufferSource();
    rustle.buffer = createNoiseBuffer(ctx, 0.15);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1100, now + offset);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, now + offset);
    rg.gain.linearRampToValueAtTime(0.055, now + offset + 0.03);
    rg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
    rustle.connect(bp);
    bp.connect(rg);
    rg.connect(ctx.destination);
    rustle.start(now + offset);
    rustle.stop(now + offset + 0.15);
  });
}

function playBunnyHopAndSqueak(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  [0, 0.22].forEach((offset) => {
    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(135, now + offset);
    thump.frequency.exponentialRampToValueAtTime(52, now + offset + 0.08);
    tg.gain.setValueAtTime(0.001, now + offset);
    tg.gain.linearRampToValueAtTime(0.14, now + offset + 0.01);
    tg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
    thump.connect(tg);
    tg.connect(ctx.destination);
    thump.start(now + offset);
    thump.stop(now + offset + 0.1);
  });
  const pip = ctx.createOscillator();
  const pg = ctx.createGain();
  pip.type = 'sine';
  pip.frequency.setValueAtTime(1650 * pitch, now + 0.28);
  pip.frequency.exponentialRampToValueAtTime(2200 * pitch, now + 0.36);
  pg.gain.setValueAtTime(0.001, now + 0.28);
  pg.gain.linearRampToValueAtTime(0.055, now + 0.3);
  pg.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  pip.connect(pg);
  pg.connect(ctx.destination);
  pip.start(now + 0.28);
  pip.stop(now + 0.42);
}

// ---------- Bespoke Mythical & Holiday Soundscapes ----------

function playSleighBells(ctx: AudioContext): void {
  const now = ctx.currentTime;
  [0, 0.14, 0.28, 0.46, 0.6, 0.76].forEach((offset, idx) => {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.18);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(idx % 2 === 0 ? 5200 : 6400, now + offset);
    hp.Q.setValueAtTime(6, now + offset);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now + offset);
    nGain.gain.linearRampToValueAtTime(0.14, now + offset + 0.01);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.17);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now + offset);
    noise.stop(now + offset + 0.18);

    const bell = ctx.createOscillator();
    const bGain = ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(idx % 2 === 0 ? 2093 : 2637, now + offset);
    bGain.gain.setValueAtTime(0.001, now + offset);
    bGain.gain.linearRampToValueAtTime(0.045, now + offset + 0.01);
    bGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);
    bell.connect(bGain);
    bGain.connect(ctx.destination);
    bell.start(now + offset);
    bell.stop(now + offset + 0.3);
  });
}

function playSantaJingle(ctx: AudioContext): void {
  playSleighBells(ctx);
  const now = ctx.currentTime;
  // Jolly "Ho, ho, ho!" warm bass cadence layered over sleigh bells
  [146.83, 130.81, 110].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    overtone.type = 'sine';
    const start = 0.08 + idx * 0.26;
    osc.frequency.setValueAtTime(freq, now + start);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.86, now + start + 0.19);
    overtone.frequency.setValueAtTime(freq * 2, now + start);
    overtone.frequency.exponentialRampToValueAtTime(freq * 1.72, now + start + 0.19);
    gain.gain.setValueAtTime(0.001, now + start);
    gain.gain.linearRampToValueAtTime(0.11, now + start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + start + 0.22);
    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    overtone.start(now + start);
    osc.stop(now + start + 0.24);
    overtone.stop(now + start + 0.24);
  });
}

function playMythicalVoice(
  ctx: AudioContext,
  kind:
    | 'phoenix'
    | 'silver-stag'
    | 'starlight-stag'
    | 'elf-workshop'
    | 'lantern-gnome'
    | 'gingerbread'
    | 'snowman'
    | 'holiday-train'
    | 'angel-shimmer',
  pitch = 1
): void {
  const now = ctx.currentTime;

  if (kind === 'phoenix') {
    // Majestic fiery wind sweep + radiant golden harp arpeggio
    const sweep = ctx.createBufferSource();
    sweep.buffer = createNoiseBuffer(ctx, 1.3);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(2200, now + 0.55);
    bp.frequency.exponentialRampToValueAtTime(750, now + 1.25);
    bp.Q.setValueAtTime(1.8, now);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.linearRampToValueAtTime(0.14, now + 0.2);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 1.28);
    sweep.connect(bp);
    bp.connect(sg);
    sg.connect(ctx.destination);
    sweep.start(now);

    [440, 554.37, 659.25, 880, 1108.73, 1318.51].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t = idx * 0.075;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 1.15);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 1.2);
    });
    return;
  }

  if (kind === 'silver-stag' || kind === 'starlight-stag') {
    // Forest mist horn resonance + crystalline antler bell shimmer
    const horn = ctx.createOscillator();
    const horn2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const hg = ctx.createGain();
    horn.type = 'sawtooth';
    horn2.type = 'triangle';
    const base = kind === 'silver-stag' ? 196 : 220;
    horn.frequency.setValueAtTime(base * pitch, now);
    horn.frequency.linearRampToValueAtTime(base * 1.12 * pitch, now + 0.35);
    horn.frequency.exponentialRampToValueAtTime(base * 0.96 * pitch, now + 1.2);
    horn2.frequency.setValueAtTime(base * 1.5 * pitch, now);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, now);
    hg.gain.setValueAtTime(0.001, now);
    hg.gain.linearRampToValueAtTime(0.085, now + 0.16);
    hg.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
    horn.connect(lp);
    horn2.connect(lp);
    lp.connect(hg);
    hg.connect(ctx.destination);
    horn.start(now);
    horn2.start(now);
    horn.stop(now + 1.3);
    horn2.stop(now + 1.3);

    const chimes = kind === 'silver-stag' ? [1174.66, 1479.98, 1760] : [1046.5, 1318.51, 1567.98, 2093];
    chimes.forEach((f, idx) => {
      const bell = ctx.createOscillator();
      const bg = ctx.createGain();
      bell.type = 'sine';
      const t = 0.08 + idx * 0.12;
      bell.frequency.setValueAtTime(f * pitch, now + t);
      bg.gain.setValueAtTime(0.001, now + t);
      bg.gain.linearRampToValueAtTime(0.055, now + t + 0.015);
      bg.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.85);
      bell.connect(bg);
      bg.connect(ctx.destination);
      bell.start(now + t);
      bell.stop(now + t + 0.9);
    });
    return;
  }

  if (kind === 'holiday-train') {
    // Steam whistle fifth chord + rhythmic chug-chug steam puffs
    [523.25, 659.25, 783.99].forEach((f) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + 0.85);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1600, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.06, now + 0.05);
      g.gain.setValueAtTime(0.055, now + 0.42);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.95);
    });
    [0.55, 0.72, 0.89, 1.06].forEach((offset) => {
      const steam = ctx.createBufferSource();
      steam.buffer = createNoiseBuffer(ctx, 0.11);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1200, now + offset);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.001, now + offset);
      sg.gain.linearRampToValueAtTime(0.09, now + offset + 0.015);
      sg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
      steam.connect(bp);
      bp.connect(sg);
      sg.connect(ctx.destination);
      steam.start(now + offset);
      steam.stop(now + offset + 0.11);
    });
    return;
  }

  if (kind === 'elf-workshop') {
    // Playful wooden toy-mallet tap + cheerful xylophone notes
    [659.25, 783.99, 987.77, 1318.51].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t = idx * 0.095;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.095, now + t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.24);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.26);
    });
    return;
  }

  if (kind === 'lantern-gnome') {
    // Cozy warm glass lantern glow + gentle wooden pipe fifth
    [293.66, 440, 587.33].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = idx * 0.14;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.75);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.8);
    });
    return;
  }

  if (kind === 'gingerbread') {
    // Bouncy sweet music-box marimba cadence
    [783.99, 987.77, 880, 1174.66].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = idx * 0.1;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.085, now + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.35);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.38);
    });
    return;
  }

  if (kind === 'snowman') {
    // Crisp winter breeze + icy crystalline sparkle
    const wind = ctx.createBufferSource();
    wind.buffer = createNoiseBuffer(ctx, 0.85);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(820, now);
    bp.frequency.linearRampToValueAtTime(1350, now + 0.4);
    bp.frequency.linearRampToValueAtTime(640, now + 0.85);
    bp.Q.setValueAtTime(2.8, now);
    const wg = ctx.createGain();
    wg.gain.setValueAtTime(0.001, now);
    wg.gain.linearRampToValueAtTime(0.08, now + 0.2);
    wg.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    wind.connect(bp);
    bp.connect(wg);
    wg.connect(ctx.destination);
    wind.start(now);

    [1567.98, 2093, 2637.02].forEach((f, idx) => {
      const bell = ctx.createOscillator();
      const bg = ctx.createGain();
      bell.type = 'sine';
      const t = 0.08 + idx * 0.14;
      bell.frequency.setValueAtTime(f * pitch, now + t);
      bg.gain.setValueAtTime(0.001, now + t);
      bg.gain.linearRampToValueAtTime(0.05, now + t + 0.015);
      bg.gain.exponentialRampToValueAtTime(0.001, now + t + 0.55);
      bell.connect(bg);
      bg.connect(ctx.destination);
      bell.start(now + t);
      bell.stop(now + t + 0.6);
    });
    return;
  }

  // 'angel-shimmer': soft ethereal celestial harp chord
  [659.25, 830.61, 987.77, 1318.51].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const t = idx * 0.08;
    osc.frequency.setValueAtTime(f * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.05, now + t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.9);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + 0.95);
  });
}

// ---------- Distinct NASA-Sonification Deep Space Voices ----------

type CosmicKind =
  | 'gravity'
  | 'pulsar'
  | 'magnetar'
  | 'telemetry'
  | 'comet'
  | 'supernova'
  | 'nebula'
  | 'aurora'
  | 'ice-moon'
  | 'galaxy';

function playSpaceCosmic(ctx: AudioContext, pitch = 1, kind: CosmicKind = 'nebula'): void {
  const now = ctx.currentTime;

  if (kind === 'gravity') {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    sub.type = 'triangle';
    osc.frequency.setValueAtTime(118 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(42 * pitch, now + 1.55);
    sub.frequency.setValueAtTime(58 * pitch, now);
    sub.frequency.exponentialRampToValueAtTime(28 * pitch, now + 1.55);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
    osc.connect(gain);
    sub.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    sub.start(now);
    osc.stop(now + 1.65);
    sub.stop(now + 1.65);
    return;
  }

  if (kind === 'pulsar' || kind === 'magnetar') {
    const offsets = kind === 'magnetar' ? [0, 0.11, 0.22, 0.33, 0.44, 0.55] : [0, 0.18, 0.36, 0.54];
    offsets.forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'magnetar' ? 'triangle' : 'sine';
      const f = (kind === 'magnetar' ? 920 + idx * 140 : 720 + idx * 95) * pitch;
      osc.frequency.setValueAtTime(f, now + offset);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.08, now + offset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });
    return;
  }

  if (kind === 'telemetry') {
    [880, 1318.5, 1046.5, 1567.98, 1760].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2100, now + idx * 0.1);
      osc.frequency.setValueAtTime(freq * pitch, now + idx * 0.1);
      gain.gain.setValueAtTime(0.001, now + idx * 0.1);
      gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.1 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.085);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.1);
    });
    return;
  }

  if (kind === 'supernova') {
    const burst = ctx.createBufferSource();
    burst.buffer = createNoiseBuffer(ctx, 1.4);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(280, now);
    lp.frequency.exponentialRampToValueAtTime(3200, now + 0.25);
    lp.frequency.exponentialRampToValueAtTime(420, now + 1.4);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.001, now);
    bg.gain.linearRampToValueAtTime(0.16, now + 0.14);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
    burst.connect(lp);
    lp.connect(bg);
    bg.connect(ctx.destination);
    burst.start(now);

    [220, 329.63, 440, 659.25].forEach((freq) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(1400, now);
      osc.frequency.setValueAtTime(freq * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * 1.18, now + 1.2);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      osc.connect(f);
      f.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    });
    return;
  }

  if (kind === 'ice-moon') {
    [1318.51, 1760, 2349.32, 2637.02].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = idx * 0.11;
      osc.frequency.setValueAtTime(freq * pitch, now + t);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * 0.92, now + t + 0.5);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.06, now + t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.7);
    });
    return;
  }

  if (kind === 'comet') {
    const whoosh = ctx.createBufferSource();
    whoosh.buffer = createNoiseBuffer(ctx, 1.1);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(480, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.45);
    bp.frequency.exponentialRampToValueAtTime(520, now + 1.05);
    bp.Q.setValueAtTime(2.5, now);
    const wg = ctx.createGain();
    wg.gain.setValueAtTime(0.001, now);
    wg.gain.linearRampToValueAtTime(0.11, now + 0.25);
    wg.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
    whoosh.connect(bp);
    bp.connect(wg);
    wg.connect(ctx.destination);
    whoosh.start(now);
  }

  const chord =
    kind === 'aurora'
      ? [392, 493.88, 587.33, 783.99]
      : kind === 'galaxy'
        ? [261.63, 392, 523.25, 659.25]
        : [329.63, 493.88, 659.25, 987.77];

  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * pitch, now + idx * 0.08);
    osc.frequency.exponentialRampToValueAtTime(
      freq * pitch * (kind === 'comet' ? 1.32 : 1.04),
      now + 1.4
    );
    gain.gain.setValueAtTime(0.001, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.055, now + idx * 0.08 + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.08);
    osc.stop(now + 1.6);
  });
}

function playTennisVolley(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  [0, 0.34].forEach((offset, idx) => {
    const thump = ctx.createOscillator();
    const tGain = ctx.createGain();
    thump.type = 'triangle';
    const base = (idx === 0 ? 185 : 210) * pitch;
    thump.frequency.setValueAtTime(base, now + offset);
    thump.frequency.exponentialRampToValueAtTime(72, now + offset + 0.09);

    tGain.gain.setValueAtTime(0.001, now + offset);
    tGain.gain.linearRampToValueAtTime(0.22, now + offset + 0.008);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);

    thump.connect(tGain);
    tGain.connect(ctx.destination);
    thump.start(now + offset);
    thump.stop(now + offset + 0.14);

    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.09);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(idx === 0 ? 1900 : 2250, now + offset);
    hp.Q.setValueAtTime(2.6, now + offset);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now + offset);
    nGain.gain.linearRampToValueAtTime(0.12, now + offset + 0.005);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.085);
    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now + offset);
    noise.stop(now + offset + 0.09);
  });
}

function playBicycleBell(ctx: AudioContext, pitch = 1): void {
  const now = ctx.currentTime;
  [0, 0.19].forEach((offset, idx) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const f = (idx === 0 ? 1975.5 : 2217.5) * pitch;
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(f, now + offset);
    osc2.frequency.setValueAtTime(f * 2.02, now + offset);

    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.linearRampToValueAtTime(0.12, now + offset + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + offset + 0.55);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now + offset);
    osc2.start(now + offset);
    osc1.stop(now + offset + 0.6);
    osc2.stop(now + offset + 0.6);
  });
}

type OlympusSoundKind =
  | 'lyre'
  | 'thunder'
  | 'trident'
  | 'forge'
  | 'panpipes'
  | 'hermes'
  | 'sun';

function playOlympusSound(
  ctx: AudioContext,
  pitch = 1,
  kind: OlympusSoundKind = 'lyre'
): void {
  const now = ctx.currentTime;

  if (kind === 'thunder') {
    // Distant storybook Olympus thunder roll + bright royal brass bell
    const rumble = ctx.createBufferSource();
    rumble.buffer = createNoiseBuffer(ctx, 1.35);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(190, now);
    lp.frequency.exponentialRampToValueAtTime(75, now + 1.3);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, now);
    rg.gain.linearRampToValueAtTime(0.24, now + 0.08);
    rg.gain.exponentialRampToValueAtTime(0.001, now + 1.32);
    rumble.connect(lp);
    lp.connect(rg);
    rg.connect(ctx.destination);
    rumble.start(now);

    [293.66, 440, 587.33, 880].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t = 0.06 + idx * 0.08;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.9);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.95);
    });
    return;
  }

  if (kind === 'trident') {
    // Resounding spiral conch shell fifth + sparkling Aegean splash
    [220, 329.63].forEach((f, idx) => {
      const horn = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      horn.type = 'sawtooth';
      const t = idx * 0.14;
      horn.frequency.setValueAtTime(f * pitch * 0.95, now + t);
      horn.frequency.linearRampToValueAtTime(f * pitch, now + t + 0.16);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(760, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.085, now + t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.95);
      horn.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      horn.start(now + t);
      horn.stop(now + t + 1.0);
    });
    playUnderwaterReefSound(ctx, pitch, 'reef-chime');
    return;
  }

  if (kind === 'forge') {
    // Warm crisp bronze anvil strikes + cheerful hearth ember chime
    [0, 0.24].forEach((offset, idx) => {
      const base = (idx === 0 ? 1046.5 : 1318.51) * pitch;
      [1, 1.52, 2.38].forEach((ratio, harmIdx) => {
        const bell = ctx.createOscillator();
        const g = ctx.createGain();
        bell.type = 'sine';
        bell.frequency.setValueAtTime(base * ratio, now + offset);
        g.gain.setValueAtTime(0.001, now + offset);
        g.gain.linearRampToValueAtTime(0.09 / (harmIdx + 1), now + offset + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0005, now + offset + 0.65);
        bell.connect(g);
        g.connect(ctx.destination);
        bell.start(now + offset);
        bell.stop(now + offset + 0.7);
      });
    });
    return;
  }

  if (kind === 'panpipes') {
    // Airy wooden syrinx panpipe melody
    [523.25, 659.25, 783.99, 987.77, 783.99].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.12;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.26);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.28);
    });
    return;
  }

  if (kind === 'hermes') {
    // Crisp swift winged-sandal chime glissando
    [783.99, 987.77, 1174.66, 1567.98, 1975.53].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.055;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.065, now + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.45);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.48);
    });
    return;
  }

  if (kind === 'sun') {
    // Radiant golden sun-chariot harp chord
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.065;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.07, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 1.0);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 1.05);
    });
    return;
  }

  // 'lyre': Classic sunlit Apollo golden lyre arpeggio (D major pentatonic)
  [392, 493.88, 587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const over = ctx.createOscillator();
    const g = ctx.createGain();
    const t = idx * 0.085;
    osc.type = 'triangle';
    over.type = 'sine';
    osc.frequency.setValueAtTime(f * pitch, now + t);
    over.frequency.setValueAtTime(f * 2 * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.075, now + t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.85);
    osc.connect(g);
    over.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    over.start(now + t);
    osc.stop(now + t + 0.9);
    over.stop(now + t + 0.9);
  });
}

type DanceSoundKind =
  | 'celesta'
  | 'piano'
  | 'tap'
  | 'castanets'
  | 'strings'
  | 'hiphop'
  | 'flute'
  | 'fairy';

function playDanceStudioSound(
  ctx: AudioContext,
  pitch = 1,
  kind: DanceSoundKind = 'celesta'
): void {
  const now = ctx.currentTime;

  if (kind === 'tap') {
    // Crisp wooden tap-shoe shuffle-ball-change rhythm
    [0, 0.11, 0.19, 0.34, 0.45].forEach((offset, idx) => {
      const click = ctx.createBufferSource();
      click.buffer = createNoiseBuffer(ctx, 0.04);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime((idx % 2 === 0 ? 1550 : 2150) * pitch, now + offset);
      bp.Q.setValueAtTime(4.2, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.18, now + offset + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.036);
      click.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      click.start(now + offset);
      click.stop(now + offset + 0.04);

      const wood = ctx.createOscillator();
      const wg = ctx.createGain();
      wood.type = 'triangle';
      wood.frequency.setValueAtTime((idx % 2 === 0 ? 480 : 620) * pitch, now + offset);
      wood.frequency.exponentialRampToValueAtTime(190, now + offset + 0.04);
      wg.gain.setValueAtTime(0.001, now + offset);
      wg.gain.linearRampToValueAtTime(0.11, now + offset + 0.003);
      wg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);
      wood.connect(wg);
      wg.connect(ctx.destination);
      wood.start(now + offset);
      wood.stop(now + offset + 0.05);
    });
    return;
  }

  if (kind === 'castanets') {
    // Spanish flamenco wooden castanet triplet + bright guitar chord
    [0, 0.08, 0.16, 0.32, 0.4].forEach((offset, idx) => {
      const clack = ctx.createBufferSource();
      clack.buffer = createNoiseBuffer(ctx, 0.035);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime((2400 + idx * 180) * pitch, now + offset);
      bp.Q.setValueAtTime(5.0, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.17, now + offset + 0.003);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.032);
      clack.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      clack.start(now + offset);
      clack.stop(now + offset + 0.035);
    });
    [329.63, 440, 523.25, 659.25].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = 0.22 + idx * 0.035;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.07, now + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.55);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.6);
    });
    return;
  }

  if (kind === 'hiphop') {
    // Groovy upbeat classroom kick-clap + bright marimba pop
    [0, 0.28].forEach((offset) => {
      const kick = ctx.createOscillator();
      const kg = ctx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(145, now + offset);
      kick.frequency.exponentialRampToValueAtTime(48, now + offset + 0.11);
      kg.gain.setValueAtTime(0.001, now + offset);
      kg.gain.linearRampToValueAtTime(0.22, now + offset + 0.008);
      kg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      kick.connect(kg);
      kg.connect(ctx.destination);
      kick.start(now + offset);
      kick.stop(now + offset + 0.15);
    });
    const clap = ctx.createBufferSource();
    clap.buffer = createNoiseBuffer(ctx, 0.08);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(1900, now + 0.15);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.001, now + 0.15);
    cg.gain.linearRampToValueAtTime(0.14, now + 0.158);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    clap.connect(hp);
    hp.connect(cg);
    cg.connect(ctx.destination);
    clap.start(now + 0.15);
    [523.25, 659.25, 783.99].forEach((f, idx) => {
      const m = ctx.createOscillator();
      const mg = ctx.createGain();
      const t = 0.05 + idx * 0.11;
      m.type = 'triangle';
      m.frequency.setValueAtTime(f * pitch, now + t);
      mg.gain.setValueAtTime(0.001, now + t);
      mg.gain.linearRampToValueAtTime(0.08, now + t + 0.01);
      mg.gain.exponentialRampToValueAtTime(0.001, now + t + 0.22);
      m.connect(mg);
      mg.connect(ctx.destination);
      m.start(now + t);
      m.stop(now + t + 0.24);
    });
    return;
  }

  if (kind === 'strings') {
    // Expressive studio violin & cello arco waltz motif
    [440, 523.25, 659.25, 880].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = idx * 0.12;
      osc.type = 'sawtooth';
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1750, now + t);
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.06, now + t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0008, now + t + 0.65);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.7);
    });
    return;
  }

  if (kind === 'flute') {
    // Airy classical conservatory flute trill
    [659.25, 783.99, 987.77, 1046.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.1;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.34);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.36);
    });
    return;
  }

  if (kind === 'piano') {
    // Warm upright accompaniment grand-waltz triad (G major)
    [392, 493.88, 587.33, 783.99, 987.77].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.095;
      osc.type = 'triangle';
      over.type = 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      over.frequency.setValueAtTime(f * 2 * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.085, now + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.8);
      osc.connect(g);
      over.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      over.start(now + t);
      osc.stop(now + t + 0.85);
      over.stop(now + t + 0.85);
    });
    return;
  }

  // 'celesta' or 'fairy': Twinkling Sugar-Plum music box waltz arpeggio
  const notes =
    kind === 'fairy'
      ? [1046.5, 1318.51, 1567.98, 2093, 1975.53, 1567.98]
      : [783.99, 987.77, 1174.66, 1567.98, 1318.51];
  notes.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = idx * 0.09;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.07, now + t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.72);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + 0.76);
  });
}

type RaceSoundKind = 'formula' | 'v8' | 'electric' | 'kart' | 'chopper' | 'blimp' | 'gt';

function playRaceEngineSound(
  ctx: AudioContext,
  pitch = 1,
  kind: RaceSoundKind = 'gt'
): void {
  const now = ctx.currentTime;

  if (kind === 'electric') {
    // Smooth futuristic EV turbine hum + crisp start chime
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(220 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(640 * pitch, now + 0.38);
    osc.frequency.exponentialRampToValueAtTime(360 * pitch, now + 0.78);
    osc2.frequency.setValueAtTime(440 * pitch, now);
    osc2.frequency.exponentialRampToValueAtTime(1280 * pitch, now + 0.38);
    osc2.frequency.exponentialRampToValueAtTime(720 * pitch, now + 0.78);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.82);
    osc2.stop(now + 0.82);
    return;
  }

  if (kind === 'chopper') {
    // Gentle rhythmic helicopter rotor whoosh
    [0, 0.11, 0.22, 0.33, 0.44, 0.55].forEach((offset) => {
      const puff = ctx.createBufferSource();
      puff.buffer = createNoiseBuffer(ctx, 0.08);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420 * pitch, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.11, now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.075);
      puff.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      puff.start(now + offset);
      puff.stop(now + offset + 0.08);
    });
    return;
  }

  if (kind === 'blimp') {
    // Warm stadium airship brass chord
    [261.63, 329.63, 392].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const t = idx * 0.09;
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.07, now + t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.75);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.78);
    });
    return;
  }

  // Smooth classroom-friendly engine rev glide (warm filtered sawtooth + sub)
  const osc = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const lp = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  const baseFreq =
    kind === 'v8' ? 76 : kind === 'kart' ? 145 : kind === 'formula' ? 165 : 108;
  const peakFreq =
    kind === 'v8' ? 175 : kind === 'kart' ? 310 : kind === 'formula' ? 430 : 265;

  osc.type = 'sawtooth';
  sub.type = 'triangle';
  osc.frequency.setValueAtTime(baseFreq * pitch, now);
  osc.frequency.exponentialRampToValueAtTime(peakFreq * pitch, now + 0.28);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.15 * pitch, now + 0.72);

  sub.frequency.setValueAtTime(baseFreq * 0.5 * pitch, now);
  sub.frequency.exponentialRampToValueAtTime(peakFreq * 0.5 * pitch, now + 0.28);
  sub.frequency.exponentialRampToValueAtTime(baseFreq * 0.55 * pitch, now + 0.72);

  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(480, now);
  lp.frequency.linearRampToValueAtTime(kind === 'formula' ? 1450 : 980, now + 0.28);
  lp.frequency.exponentialRampToValueAtTime(420, now + 0.72);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + 0.07);
  gain.gain.setValueAtTime(0.095, now + 0.34);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.76);

  osc.connect(lp);
  sub.connect(lp);
  lp.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  sub.start(now);
  osc.stop(now + 0.8);
  sub.stop(now + 0.8);
}

type BattleIslandSoundKind =
  | 'bus'
  | 'chest'
  | 'shield'
  | 'disco'
  | 'bounce'
  | 'hero';

function playBattleIslandSound(
  ctx: AudioContext,
  pitch = 1,
  kind: BattleIslandSoundKind = 'chest'
): void {
  const now = ctx.currentTime;

  if (kind === 'bus') {
    // Cheerful sky-bus warm brass fifth honk + airy balloon breeze
    [293.66, 392].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = idx * 0.16;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(920, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.09, now + t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + (idx === 0 ? 0.14 : 0.45));
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.48);
    });
    return;
  }

  if (kind === 'shield') {
    // Fizzy crystal shield/slurp sparkle bubbles
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.065;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * 0.82 * pitch, now + t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.15 * pitch, now + t + 0.16);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.08, now + t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.32);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.35);
    });
    return;
  }

  if (kind === 'disco') {
    // Upbeat funky disco bass-chord groove
    [220, 277.18, 329.63, 440].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = (idx % 2) * 0.14;
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.08, now + t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.55);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.58);
    });
    return;
  }

  if (kind === 'bounce') {
    // Springy launch-pad boing sweep
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(760 * pitch, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(420 * pitch, now + 0.48);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.54);
    return;
  }

  if (kind === 'hero') {
    // Uplifting storybook island victory fifth chord
    [392, 493.88, 587.33, 783.99].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.075;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.085, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.68);
    });
    return;
  }

  // 'chest': Magical glowing treasure chest hum & golden shimmer
  [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = idx * 0.065;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.075, now + t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.68);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + 0.72);
  });
}

type CircusSoundKind =
  | 'fanfare'
  | 'calliope'
  | 'clown'
  | 'cymbal'
  | 'cannon'
  | 'magic'
  | 'tuba';

function playCircusSound(
  ctx: AudioContext,
  pitch = 1,
  kind: CircusSoundKind = 'calliope'
): void {
  const now = ctx.currentTime;

  if (kind === 'clown') {
    // Cheerful gentle storybook clown bike-horn double toot
    [0, 0.2].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const base = (idx === 0 ? 349.23 : 440) * pitch;
      osc.frequency.setValueAtTime(base, now + offset);
      osc.frequency.linearRampToValueAtTime(base * 0.94, now + offset + 0.14);
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(920, now + offset);
      lp.Q.setValueAtTime(2.2, now + offset);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.14, now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
    return;
  }

  if (kind === 'cymbal') {
    // Crisp bright brass circus cymbal crash shimmer
    const burst = ctx.createBufferSource();
    burst.buffer = createNoiseBuffer(ctx, 0.85);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(3400, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
    burst.connect(hp);
    hp.connect(g);
    g.connect(ctx.destination);
    burst.start(now);
    return;
  }

  if (kind === 'cannon') {
    // Festive starlight confetti cannon poof + ascending chime
    const pop = ctx.createOscillator();
    const pg = ctx.createGain();
    pop.type = 'sine';
    pop.frequency.setValueAtTime(160 * pitch, now);
    pop.frequency.exponentialRampToValueAtTime(52, now + 0.18);
    pg.gain.setValueAtTime(0.001, now);
    pg.gain.linearRampToValueAtTime(0.24, now + 0.012);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    pop.connect(pg);
    pg.connect(ctx.destination);
    pop.start(now);
    pop.stop(now + 0.24);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = 0.1 + idx * 0.065;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0005, now + t + 0.55);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.6);
    });
    return;
  }

  if (kind === 'tuba') {
    // Playful oom-pah brass tuba bounce
    [130.81, 196, 130.81].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = idx * 0.18;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(480, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.12, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.16);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.18);
    });
    return;
  }

  if (kind === 'magic') {
    playDanceStudioSound(ctx, pitch, 'fairy');
    return;
  }

  if (kind === 'fanfare') {
    // Grand Ringmaster trumpet fanfare triad
    [392, 523.25, 659.25, 783.99].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = idx * 0.095;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1600, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + t + 0.65);
      osc.connect(lp);
      lp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.68);
    });
    return;
  }

  // 'calliope': Merry vintage steam calliope waltz notes
  [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = idx * 0.11;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.08, now + t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.25);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + 0.28);
  });
}

function playPrehistoricSound(
  ctx: AudioContext,
  pitch = 1,
  variant:
    | 'trex-roar'
    | 'raptor-chirp'
    | 'herbivore-bellow'
    | 'pterosaur-screech'
    | 'marine-splash'
    | 'sauropod-boom'
    | 'claw-rustle' = 'trex-roar'
): void {
  const now = ctx.currentTime;

  if (variant === 'trex-roar') {
    const sub = ctx.createOscillator();
    const growl = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();

    sub.type = 'triangle';
    sub.frequency.setValueAtTime(52 * pitch, now);
    sub.frequency.exponentialRampToValueAtTime(30 * pitch, now + 0.95);

    growl.type = 'sawtooth';
    growl.frequency.setValueAtTime(140 * pitch, now);
    growl.frequency.linearRampToValueAtTime(185 * pitch, now + 0.14);
    growl.frequency.exponentialRampToValueAtTime(66 * pitch, now + 0.95);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(24, now);
    lfoG.gain.setValueAtTime(12, now);
    lfo.connect(lfoG);
    lfoG.connect(growl.frequency);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(640, now);
    lp.frequency.exponentialRampToValueAtTime(210, now + 0.95);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.08);
    g.gain.setValueAtTime(0.16, now + 0.42);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.98);

    sub.connect(lp);
    growl.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);

    sub.start(now);
    growl.start(now);
    lfo.start(now);
    sub.stop(now + 1.0);
    growl.stop(now + 1.0);
    lfo.stop(now + 1.0);
    return;
  }

  if (variant === 'sauropod-boom') {
    const bass = ctx.createOscillator();
    const horn = ctx.createOscillator();
    const g = ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(62 * pitch, now);
    bass.frequency.exponentialRampToValueAtTime(34 * pitch, now + 0.28);

    horn.type = 'triangle';
    horn.frequency.setValueAtTime(118 * pitch, now + 0.06);
    horn.frequency.linearRampToValueAtTime(142 * pitch, now + 0.34);
    horn.frequency.exponentialRampToValueAtTime(84 * pitch, now + 0.95);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.09);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.98);

    bass.connect(g);
    horn.connect(g);
    g.connect(ctx.destination);
    bass.start(now);
    horn.start(now);
    bass.stop(now + 1.0);
    horn.stop(now + 1.0);
    return;
  }

  if (variant === 'herbivore-bellow') {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const bp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(185 * pitch, now);
    osc1.frequency.linearRampToValueAtTime(246 * pitch, now + 0.18);
    osc1.frequency.exponentialRampToValueAtTime(150 * pitch, now + 0.72);
    osc2.frequency.setValueAtTime(92.5 * pitch, now);
    osc2.frequency.exponentialRampToValueAtTime(75 * pitch, now + 0.72);

    bp.type = 'lowpass';
    bp.frequency.setValueAtTime(520, now);
    bp.Q.setValueAtTime(2.0, now);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.15, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

    osc1.connect(bp);
    osc2.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.78);
    osc2.stop(now + 0.78);
    return;
  }

  if (variant === 'raptor-chirp') {
    [0, 0.16].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const bp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const base = (i === 0 ? 540 : 620) * pitch;
      osc.frequency.setValueAtTime(base, now + offset);
      osc.frequency.exponentialRampToValueAtTime(base * 0.62, now + offset + 0.11);
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(980 * pitch, now + offset);
      bp.Q.setValueAtTime(2.2, now + offset);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.13, now + offset + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      osc.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.14);
    });
    return;
  }

  if (variant === 'pterosaur-screech') {
    const osc = ctx.createOscillator();
    const bp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(940 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(520 * pitch, now + 0.42);
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1100 * pitch, now);
    bp.Q.setValueAtTime(1.8, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
    return;
  }

  if (variant === 'marine-splash') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.48);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(750, now);
    bp.frequency.exponentialRampToValueAtTime(320, now + 0.44);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(0.11, now + 0.05);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(now);

    const hum = ctx.createOscillator();
    const hg = ctx.createGain();
    hum.type = 'sine';
    hum.frequency.setValueAtTime(165 * pitch, now + 0.05);
    hum.frequency.exponentialRampToValueAtTime(105 * pitch, now + 0.55);
    hg.gain.setValueAtTime(0.001, now + 0.05);
    hg.gain.linearRampToValueAtTime(0.11, now + 0.14);
    hg.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    hum.connect(hg);
    hg.connect(ctx.destination);
    hum.start(now + 0.05);
    hum.stop(now + 0.6);
    return;
  }

  // 'claw-rustle'
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.25);
  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.frequency.setValueAtTime(1350 * pitch, now);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.001, now);
  ng.gain.linearRampToValueAtTime(0.09, now + 0.03);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  noise.connect(hp);
  hp.connect(ng);
  ng.connect(ctx.destination);
  noise.start(now);
}

function playVolleyballSound(
  ctx: AudioContext,
  pitch = 1,
  variant: 'rally' | 'whistle' | 'spike' | 'cheer' | 'splash' = 'rally'
): void {
  const now = ctx.currentTime;

  if (variant === 'whistle') {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(2680 * pitch, now);
    osc2.frequency.setValueAtTime(2840 * pitch, now);
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(34, now);
    lfoG.gain.setValueAtTime(110, now);
    lfo.connect(lfoG);
    lfoG.connect(osc.frequency);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.02);
    g.gain.setValueAtTime(0.08, now + 0.24);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    osc.connect(g);
    osc2.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc2.start(now);
    lfo.start(now);
    osc.stop(now + 0.38);
    osc2.stop(now + 0.38);
    lfo.stop(now + 0.38);
    return;
  }

  if (variant === 'spike') {
    const slap = ctx.createBufferSource();
    slap.buffer = createNoiseBuffer(ctx, 0.14);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1850 * pitch, now);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.linearRampToValueAtTime(0.18, now + 0.008);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    slap.connect(bp);
    bp.connect(sg);
    sg.connect(ctx.destination);
    slap.start(now);

    const ball = ctx.createOscillator();
    const bg = ctx.createGain();
    ball.type = 'sine';
    ball.frequency.setValueAtTime(210 * pitch, now);
    ball.frequency.exponentialRampToValueAtTime(88 * pitch, now + 0.18);
    bg.gain.setValueAtTime(0.22, now);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    ball.connect(bg);
    bg.connect(ctx.destination);
    ball.start(now);
    ball.stop(now + 0.22);
    return;
  }

  if (variant === 'splash') {
    const surf = ctx.createBufferSource();
    surf.buffer = createNoiseBuffer(ctx, 0.45);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(360, now + 0.42);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    surf.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    surf.start(now);
    return;
  }

  if (variant === 'cheer') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.08, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.38);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.4);
    });
    return;
  }

  // 'rally': warm leather volleyball bump + soft set bounce + short referee chirp
  [
    { offset: 0, startF: 175, endF: 92, vol: 0.2 },
    { offset: 0.19, startF: 235, endF: 122, vol: 0.17 },
  ].forEach((hit) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(hit.startF * pitch, now + hit.offset);
    osc.frequency.exponentialRampToValueAtTime(hit.endF * pitch, now + hit.offset + 0.14);
    g.gain.setValueAtTime(0.001, now + hit.offset);
    g.gain.linearRampToValueAtTime(hit.vol, now + hit.offset + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + hit.offset + 0.16);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + hit.offset);
    osc.stop(now + hit.offset + 0.18);
  });

  const chirp = ctx.createOscillator();
  const cg = ctx.createGain();
  chirp.type = 'sine';
  chirp.frequency.setValueAtTime(2480 * pitch, now + 0.34);
  cg.gain.setValueAtTime(0.001, now + 0.34);
  cg.gain.linearRampToValueAtTime(0.055, now + 0.355);
  cg.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
  chirp.connect(cg);
  cg.connect(ctx.destination);
  chirp.start(now + 0.34);
  chirp.stop(now + 0.5);
}

function playPokemonSound(
  ctx: AudioContext,
  pitch = 1,
  variant: 'spark' | 'lullaby' | 'fire' | 'water' | 'leaf' | 'dragon' | 'psychic' | 'pokeball' = 'spark'
): void {
  const now = ctx.currentTime;

  if (variant === 'lullaby') {
    [523.25, 659.25, 783.99, 659.25].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.19;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.08, now + t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.35);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.38);
    });
    return;
  }

  if (variant === 'fire') {
    const flame = ctx.createBufferSource();
    flame.buffer = createNoiseBuffer(ctx, 0.52);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(480 * pitch, now);
    bp.frequency.exponentialRampToValueAtTime(1450 * pitch, now + 0.18);
    bp.frequency.exponentialRampToValueAtTime(340 * pitch, now + 0.5);
    const fg = ctx.createGain();
    fg.gain.setValueAtTime(0.001, now);
    fg.gain.linearRampToValueAtTime(0.15, now + 0.06);
    fg.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    flame.connect(bp);
    bp.connect(fg);
    fg.connect(ctx.destination);
    flame.start(now);

    const chirp = ctx.createOscillator();
    const cg = ctx.createGain();
    chirp.type = 'triangle';
    chirp.frequency.setValueAtTime(420 * pitch, now + 0.04);
    chirp.frequency.exponentialRampToValueAtTime(640 * pitch, now + 0.22);
    cg.gain.setValueAtTime(0.001, now + 0.04);
    cg.gain.linearRampToValueAtTime(0.08, now + 0.08);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    chirp.connect(cg);
    cg.connect(ctx.destination);
    chirp.start(now + 0.04);
    chirp.stop(now + 0.3);
    return;
  }

  if (variant === 'water') {
    [0, 0.1, 0.21].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const base = (440 + idx * 140) * pitch;
      osc.frequency.setValueAtTime(base * 0.72, now + offset);
      osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + offset + 0.11);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.1, now + offset + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });
    return;
  }

  if (variant === 'leaf') {
    [659.25, 783.99, 987.77].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.09;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.075, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.24);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.26);
    });
    return;
  }

  if (variant === 'dragon') {
    const low = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const lg = ctx.createGain();
    low.type = 'sawtooth';
    low.frequency.setValueAtTime(110 * pitch, now);
    low.frequency.linearRampToValueAtTime(165 * pitch, now + 0.16);
    low.frequency.exponentialRampToValueAtTime(72 * pitch, now + 0.72);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, now);
    lg.gain.setValueAtTime(0.001, now);
    lg.gain.linearRampToValueAtTime(0.14, now + 0.06);
    lg.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    low.connect(lp);
    lp.connect(lg);
    lg.connect(ctx.destination);
    low.start(now);
    low.stop(now + 0.78);
    return;
  }

  if (variant === 'psychic') {
    [783.99, 1046.5, 1318.51, 1567.98].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = idx * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * pitch, now + t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.08 * pitch, now + t + 0.25);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.065, now + t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.36);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.4);
    });
    return;
  }

  if (variant === 'pokeball') {
    [0, 0.22, 0.44].forEach((t, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const f = (idx === 2 ? 1046.5 : 659.25) * pitch;
      osc.frequency.setValueAtTime(f, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.linearRampToValueAtTime(0.085, now + t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + 0.18);
    });
    return;
  }

  // 'spark': bright electric zap chime
  [1174.66, 1567.98, 2093.0].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = idx * 0.055;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f * pitch, now + t);
    g.gain.setValueAtTime(0.001, now + t);
    g.gain.linearRampToValueAtTime(0.085, now + t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.2);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + 0.22);
  });
}

// ---------- Exported Chime & Preset Functions ----------

export function playSessionCompleteChime(): void {
  withActiveAudioCtx((ctx) => {
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      harmonic.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.13);
      harmonic.frequency.setValueAtTime(freq * 2, now + idx * 0.13);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.095, now + idx * 0.13 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.13 + 0.95);

      osc.connect(gain);
      harmonic.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.13);
      harmonic.start(now + idx * 0.13);
      osc.stop(now + idx * 0.13 + 1.0);
      harmonic.stop(now + idx * 0.13 + 1.0);
    });
  });
}

export function playCreatureChime(shyness: 1 | 2 | 3, pitch = 1): void {
  withActiveAudioCtx((ctx) => {
    const now = ctx.currentTime;
    const notes =
      shyness === 1
        ? [523.25 * pitch, 659.25 * pitch]
        : shyness === 2
          ? [587.33 * pitch, 783.99 * pitch]
          : [659.25 * pitch, 880 * pitch, 1046.5 * pitch];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.065, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.6);
    });
  });
}

export function playStormRustle(): void {
  withActiveAudioCtx((ctx) => {
    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.5);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(340, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  });
}

export function playSoundPreset(presetId: SoundPresetId, pitchScale = 1): void {
  switch (presetId) {
    case 'lion-roar':
      playRealAnimalSample('lion.mp3', {
        rate: pitchScale,
        fallback: () => withActiveAudioCtx((c) => playLionRoarSynth(c, pitchScale)),
      });
      break;
    case 'elephant-trumpet':
      playRealAnimalSample('elephant.mp3', {
        rate: pitchScale,
        fallback: () => withActiveAudioCtx((c) => playElephantTrumpetSynth(c, pitchScale)),
      });
      break;
    case 'savanna-bird':
      playRealAnimalSample('robin.mp3', {
        rate: pitchScale,
        fallback: () => withActiveAudioCtx((c) => playSavannaBirdSynth(c, pitchScale)),
      });
      break;
    case 'whale-song':
      playRealAnimalSample('whale.mp3', {
        rate: pitchScale,
        fallback: () => withActiveAudioCtx((c) => playWhaleSongSynth(c, pitchScale)),
      });
      break;
    case 'dolphin-whistle':
      playRealAnimalSample('dolphin.mp3', {
        rate: pitchScale,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, pitchScale)),
      });
      break;
    case 'owl-hoot':
      playRealAnimalSample('owl.mp3', { rate: pitchScale });
      break;
    case 'wolf-howl':
      playRealAnimalSample('wolf.mp3', { rate: pitchScale });
      break;
    case 'frog-croak':
      playRealAnimalSample('frog.mp3', { rate: pitchScale });
      break;
    case 'bee-buzz':
      playRealAnimalSample('bee.mp3', { rate: pitchScale });
      break;
    case 'horse-neigh':
      playRealAnimalSample('horse.mp3', { rate: pitchScale });
      break;
    case 'fox-yip':
      playRealAnimalSample('fox.mp3', { rate: pitchScale });
      break;
    case 'tennis-volley':
      withActiveAudioCtx((c) => playTennisVolley(c, pitchScale));
      break;
    case 'bicycle-bell':
      withActiveAudioCtx((c) => playBicycleBell(c, pitchScale));
      break;
    case 'race-engine':
      playRealAnimalSample('race_f1.mp3', {
        rate: pitchScale,
        volume: 0.72,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, pitchScale, 'gt')),
      });
      break;
    case 'olympus-lyre':
      withActiveAudioCtx((c) => playOlympusSound(c, pitchScale, 'lyre'));
      break;
    case 'ballet-music-box':
      withActiveAudioCtx((c) => playDanceStudioSound(c, pitchScale, 'celesta'));
      break;
    case 'battle-island':
      withActiveAudioCtx((c) => playBattleIslandSound(c, pitchScale, 'chest'));
      break;
    case 'circus-fanfare':
      withActiveAudioCtx((c) => playCircusSound(c, pitchScale, 'calliope'));
      break;
    case 'prehistoric-roar':
      withActiveAudioCtx((c) => playPrehistoricSound(c, pitchScale, 'trex-roar'));
      break;
    case 'volleyball-rally':
      withActiveAudioCtx((c) => playVolleyballSound(c, pitchScale, 'rally'));
      break;
    case 'pokemon-spark':
      withActiveAudioCtx((c) => playPokemonSound(c, pitchScale, 'spark'));
      break;
    case 'red-carpet-applause':
      playCreatureChime(2, pitchScale);
      break;
    case 'space-cosmic':
      withActiveAudioCtx((c) => playSpaceCosmic(c, pitchScale, 'nebula'));
      break;
    case 'sleigh-bells':
      withActiveAudioCtx((c) => playSleighBells(c));
      break;
    case 'penguin-chirp':
      playRealAnimalSample('penguin.mp3', { rate: pitchScale });
      break;
    case 'chime-bell':
      playSessionCompleteChime();
      break;
    case 'gentle-chime':
    default:
      playCreatureChime(2, pitchScale);
      break;
  }
}

export function playCustomOrPresetSound(opts: {
  customSoundUrl?: string;
  soundPreset?: SoundPresetId;
  pitchScale?: number;
}): void {
  if (opts.customSoundUrl) {
    try {
      const audio = new Audio(opts.customSoundUrl);
      audio.volume = 0.85;
      audio.play().catch(() => {
        if (opts.soundPreset) {
          playSoundPreset(opts.soundPreset, opts.pitchScale);
        }
      });
      return;
    } catch {
      // fallback below
    }
  }
  if (opts.soundPreset) {
    playSoundPreset(opts.soundPreset, opts.pitchScale);
  } else {
    playSessionCompleteChime();
  }
}

export function playCreatureSound(creature: SafariCreature, world?: SafariWorld): void {
  if (creature.customSoundUrl) {
    playCustomOrPresetSound({
      customSoundUrl: creature.customSoundUrl,
      soundPreset: creature.soundPreset || world?.soundPreset || 'gentle-chime',
    });
    return;
  }

  const id = (creature.presetId || creature.id || '').toLowerCase();
  const key = `${id} ${creature.name} ${creature.speciesTag}`.toLowerCase().replace(/_/g, ' ');
  const jitter = pitchScaleFromId(creature.id, 0.08);

  // ---------- 1. Mythical & Festive Characters (Bespoke Believable Soundscapes) ----------
  if (id === 'santa_claus' || key.includes('santa claus')) {
    withActiveAudioCtx((c) => playSantaJingle(c));
    return;
  }
  if (id === 'santa_sleigh') {
    withActiveAudioCtx((c) => playSleighBells(c));
    return;
  }
  if (id === 'holiday_train') {
    withActiveAudioCtx((c) => playMythicalVoice(c, 'holiday-train', jitter));
    return;
  }
  if (id === 'christmas_elf') {
    withActiveAudioCtx((c) => playMythicalVoice(c, 'elf-workshop', jitter));
    return;
  }
  if (id === 'lantern_gnome') {
    withActiveAudioCtx((c) => playMythicalVoice(c, 'lantern-gnome', jitter));
    return;
  }
  if (id === 'gingerbread_pal') {
    withActiveAudioCtx((c) => playMythicalVoice(c, 'gingerbread', jitter));
    return;
  }
  if (id === 'snowman_scarf') {
    withActiveAudioCtx((c) => playMythicalVoice(c, 'snowman', jitter));
    return;
  }
  if (id === 'north_star_phoenix' || key.includes('phoenix')) {
    playRealAnimalSample('eagle.mp3', {
      rate: 1.08 * jitter,
      volume: 0.58,
      fallback: () => withActiveAudioCtx((c) => playMythicalVoice(c, 'phoenix', jitter)),
    });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'phoenix', jitter));
    return;
  }
  if (id === 'silver_stag_spirit') {
    playRealAnimalSample('stag.mp3', { rate: 1.02 * jitter, volume: 0.68 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'silver-stag', jitter));
    return;
  }
  if (id === 'starlight_stag' || id === 'tdf_elysees_white_stag' || id === 'wim_centre_court_stag') {
    playRealAnimalSample('stag.mp3', { rate: 1.06 * jitter, volume: 0.68 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'starlight-stag', jitter));
    return;
  }
  if (id === 'angel_cat') {
    playRealAnimalSample('cat.mp3', { rate: 1.18 * jitter, volume: 0.72 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'angel-shimmer', jitter));
    return;
  }
  if (id === 'snow_angel_owl') {
    playRealAnimalSample('owl.mp3', { rate: 1.06 * jitter, volume: 0.72 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'angel-shimmer', 1.15 * jitter));
    return;
  }
  if (id === 'aurora_swan') {
    playRealAnimalSample('swan.mp3', { rate: 1.05 * jitter, volume: 0.68 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'angel-shimmer', 0.92 * jitter));
    return;
  }
  if (id === 'bell_penguin') {
    playRealAnimalSample('penguin.mp3', { rate: 1.12 * jitter, volume: 0.68 });
    withActiveAudioCtx((c) => playSleighBells(c));
    return;
  }
  if (id === 'north_pole_narwhal') {
    playRealAnimalSample('whale.mp3', { rate: 1.32 * jitter, volume: 0.68 });
    withActiveAudioCtx((c) => playMythicalVoice(c, 'angel-shimmer', 1.2 * jitter));
    return;
  }
  if (id === 'tdf_hedgehog_trike') {
    playRealAnimalSample('hedgehog.mp3', { rate: 1.06 * jitter, volume: 0.74 });
    withActiveAudioCtx((c) => playBicycleBell(c, jitter));
    return;
  }
  if (id.startsWith('oly_') || creature.worldId === 'world-olympus') {
    if (id === 'oly_athena_owl') {
      playRealAnimalSample('owl.mp3', { rate: 1.04 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'oly_zeus_eagle') {
      playRealAnimalSample('eagle.mp3', { rate: 0.96 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'oly_hera_peacock') {
      playRealAnimalSample('peacock.mp3', { rate: jitter, volume: 0.74 });
      return;
    }
    if (id === 'oly_aphrodite') {
      playRealAnimalSample('dove.mp3', { rate: 1.04 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playOlympusSound(c, 1.12 * jitter, 'lyre'));
      return;
    }
    if (id === 'oly_pegasus') {
      playRealAnimalSample('horse.mp3', { rate: 1.12 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'sun'));
      return;
    }
    if (id === 'oly_centaur') {
      playRealAnimalSample('horse.mp3', { rate: 0.86 * jitter, volume: 0.72 });
      return;
    }
    if (id === 'oly_cerberus') {
      playRealAnimalSample('dog.mp3', { rate: 0.88 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'oly_dolphin_delphin') {
      playRealAnimalSample('dolphin.mp3', {
        rate: jitter,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, jitter)),
      });
      return;
    }
    if (id === 'oly_artemis') {
      playRealAnimalSample('deer.mp3', { rate: 1.15 * jitter, volume: 0.7 });
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'lyre'));
      return;
    }
    if (id === 'oly_poseidon' || id === 'oly_triton' || id === 'oly_hippocampus') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'trident'));
      return;
    }
    if (id === 'oly_zeus' || id === 'oly_hades' || id === 'oly_ares') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'thunder'));
      return;
    }
    if (id === 'oly_hephaestus') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'forge'));
      return;
    }
    if (id === 'oly_pan' || id === 'oly_zephyrus' || id === 'oly_dryad') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'panpipes'));
      return;
    }
    if (id === 'oly_hermes' || id === 'oly_nike') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'hermes'));
      return;
    }
    if (id === 'oly_phoenix_helios') {
      withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'sun'));
      return;
    }
    withActiveAudioCtx((c) => playOlympusSound(c, jitter, 'lyre'));
    return;
  }
  if (id.startsWith('ballet_') || creature.worldId === 'world-dance-academy') {
    if (id === 'ballet_tap_dancer') {
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'tap'));
      return;
    }
    if (id === 'ballet_hedgehog') {
      playRealAnimalSample('hedgehog.mp3', { rate: 1.05 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'tap'));
      return;
    }
    if (id === 'ballet_flamenco_girl') {
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'castanets'));
      return;
    }
    if (id === 'ballet_hiphop_kid') {
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'hiphop'));
      return;
    }
    if (id === 'ballet_violin_sparrow') {
      playRealAnimalSample('songbird.mp3', { rate: 1.08 * jitter, volume: 0.68 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'strings'));
      return;
    }
    if (id === 'ballet_cello_badger') {
      playRealAnimalSample('badger.mp3', { rate: 0.96 * jitter, volume: 0.7 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, 0.72 * jitter, 'strings'));
      return;
    }
    if (id === 'ballet_pianist_fox') {
      playRealAnimalSample('fox.mp3', { rate: 1.06 * jitter, volume: 0.66 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'piano'));
      return;
    }
    if (id === 'ballet_swan_queen' || id === 'ballet_swan_partner' || id === 'ballet_starlight_swan') {
      playRealAnimalSample('swan.mp3', { rate: 1.04 * jitter, volume: 0.64 });
      withActiveAudioCtx((c) =>
        playDanceStudioSound(c, jitter, id === 'ballet_starlight_swan' ? 'fairy' : 'flute')
      );
      return;
    }
    if (id === 'ballet_sugarplum_fairy' || id === 'ballet_prima_spotlight') {
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'fairy'));
      return;
    }
    if (id === 'ballet_firebird') {
      playRealAnimalSample('eagle.mp3', { rate: 1.06 * jitter, volume: 0.64 });
      withActiveAudioCtx((c) => playMythicalVoice(c, 'phoenix', jitter));
      return;
    }
    if (id === 'ballet_poodle') {
      playRealAnimalSample('dog.mp3', { rate: 1.18 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'ballet_kitten') {
      playRealAnimalSample('cat.mp3', { rate: 1.2 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'ballet_bear_cub') {
      playRealAnimalSample('bear.mp3', { rate: 1.18 * jitter, volume: 0.74 });
      return;
    }
    if (id === 'ballet_frog_leaper') {
      playRealAnimalSample('frog.mp3', { rate: 1.16 * jitter, volume: 0.74 });
      return;
    }
    if (id === 'ballet_acorn_mouse') {
      playRealAnimalSample('mouse.mp3', { rate: 1.12 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'ballet_twirl_bunny') {
      playRealAnimalSample('rabbit.mp3', {
        rate: 1.08 * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playBunnyHopAndSqueak(c, jitter)),
      });
      return;
    }
    if (id === 'ballet_music_box_deer') {
      playRealAnimalSample('deer.mp3', { rate: 1.12 * jitter, volume: 0.7 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'celesta'));
      return;
    }
    if (id === 'ballet_aurora_peacock') {
      playRealAnimalSample('peacock.mp3', { rate: jitter, volume: 0.65 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'flute'));
      return;
    }
    if (id === 'ballet_bluebird_duo') {
      playRealAnimalSample('songbird.mp3', { rate: 1.16 * jitter, volume: 0.66 });
      withActiveAudioCtx((c) => playDanceStudioSound(c, 1.15 * jitter, 'flute'));
      return;
    }
    if (id === 'ballet_instructor' || id === 'ballet_grand_pas_duo') {
      withActiveAudioCtx((c) => playDanceStudioSound(c, jitter, 'piano'));
      return;
    }
    withActiveAudioCtx((c) =>
      playDanceStudioSound(
        c,
        jitter,
        id === 'ballet_ribbon_girl' ? 'flute' : 'celesta'
      )
    );
    return;
  }
  if (id.startsWith('fn_') || creature.worldId === 'world-battle-island') {
    if (id === 'fn_loot_llama') {
      playRealAnimalSample('llama.mp3', { rate: 1.02 * jitter, volume: 0.76 });
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'chest'));
      return;
    }
    if (id === 'fn_dj_llama') {
      playRealAnimalSample('llama.mp3', { rate: 1.08 * jitter, volume: 0.7 });
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'disco'));
      return;
    }
    if (id === 'fn_cuddle_bear' || id === 'fn_mecha_bear') {
      playRealAnimalSample('bear.mp3', { rate: (id === 'fn_mecha_bear' ? 0.9 : 1.06) * jitter, volume: 0.76 });
      if (id === 'fn_mecha_bear') {
        withActiveAudioCtx((c) => playBattleIslandSound(c, 1.1 * jitter, 'hero'));
      }
      return;
    }
    if (id === 'fn_meowscles_cat') {
      playRealAnimalSample('cat.mp3', { rate: 0.96 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'fn_raven_scout') {
      playRealAnimalSample('crow.mp3', { rate: 0.94 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'fn_drift_fox') {
      playRealAnimalSample('fox.mp3', { rate: 1.04 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'fn_storm_dragon') {
      playRealAnimalSample('lion.mp3', { rate: 0.88 * jitter, volume: 0.74 });
      playRealAnimalSample('eagle.mp3', { rate: 0.95 * jitter, delaySec: 0.08, volume: 0.62 });
      return;
    }
    if (id === 'fn_bush_ranger') {
      playRealAnimalSample('songbird.mp3', { rate: 1.06 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'fn_fishstick_pal') {
      withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, 'tiny-bubbles'));
      return;
    }
    if (id === 'fn_battle_bus') {
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'bus'));
      return;
    }
    if (id === 'fn_shield_potion' || id === 'fn_slurp_blob' || id === 'fn_chug_barrel') {
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'shield'));
      return;
    }
    if (id === 'fn_boogie_disco') {
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'disco'));
      return;
    }
    if (id === 'fn_launch_pad') {
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'bounce'));
      return;
    }
    if (id === 'fn_glider_scout' || id === 'fn_unicorn_pickaxe' || id === 'fn_supply_crate' || id === 'fn_loot_chest') {
      withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'chest'));
      return;
    }
    withActiveAudioCtx((c) => playBattleIslandSound(c, jitter, 'hero'));
    return;
  }
  if (id.startsWith('cir_') || creature.worldId === 'world-circus') {
    if (id === 'cir_circus_poodle') {
      playRealAnimalSample('dog.mp3', { rate: 1.18 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_unicycle_bear') {
      playRealAnimalSample('bear.mp3', { rate: 1.02 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'cir_accordion_panda') {
      playRealAnimalSample('bear.mp3', { rate: 1.12 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'calliope'));
      return;
    }
    if (id === 'cir_seal_ball') {
      playRealAnimalSample('seal.mp3', { rate: 1.05 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_trick_pony') {
      playRealAnimalSample('horse.mp3', { rate: 1.14 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_carousel_horse') {
      playRealAnimalSample('horse.mp3', { rate: 1.04 * jitter, volume: 0.7 });
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'calliope'));
      return;
    }
    if (id === 'cir_tightrope_fox') {
      playRealAnimalSample('fox.mp3', { rate: 1.06 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'cir_drum_monkey') {
      playRealAnimalSample('baboon.mp3', { rate: 1.14 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'cymbal'));
      return;
    }
    if (id === 'cir_umbrella_rabbit') {
      playRealAnimalSample('rabbit.mp3', { rate: 1.08 * jitter, volume: 0.76 });
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'magic'));
      return;
    }
    if (id === 'cir_fire_hoop_tiger') {
      playRealAnimalSample('tiger.mp3', { rate: 1.02 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_elephant_dumbo') {
      playRealAnimalSample('elephant.mp3', { rate: 1.08 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_knife_target_owl') {
      playRealAnimalSample('owl.mp3', { rate: 1.04 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'cir_peacock_fan') {
      playRealAnimalSample('peacock.mp3', { rate: jitter, volume: 0.76 });
      return;
    }
    if (id === 'cir_royal_lion') {
      playRealAnimalSample('lion.mp3', { rate: 0.96 * jitter, volume: 0.8 });
      return;
    }
    if (id === 'cir_golden_griffin') {
      playRealAnimalSample('eagle.mp3', { rate: 1.04 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'fanfare'));
      return;
    }
    if (id === 'cir_clown_poppy') {
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'clown'));
      return;
    }
    if (id === 'cir_cannon_stunt') {
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'cannon'));
      return;
    }
    if (id === 'cir_strongman_bruno') {
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'tuba'));
      return;
    }
    if (id === 'cir_magician_hocus') {
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'magic'));
      return;
    }
    if (id === 'cir_ringmaster') {
      withActiveAudioCtx((c) => playCircusSound(c, jitter, 'fanfare'));
      return;
    }
    withActiveAudioCtx((c) => playCircusSound(c, jitter, 'calliope'));
    return;
  }
  if (id.startsWith('pre_') || creature.worldId === 'world-prehistoric') {
    if (id === 'pre_woolly_mammoth') {
      playRealAnimalSample('elephant.mp3', {
        rate: 0.86 * jitter,
        volume: 0.8,
        fallback: () => withActiveAudioCtx((c) => playElephantTrumpetSynth(c, 0.86 * jitter)),
      });
      return;
    }
    if (id === 'pre_smilodon') {
      playRealAnimalSample('tiger.mp3', { rate: 0.9 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pre_sarcosuchus') {
      playRealAnimalSample('hippo.mp3', { rate: 0.78 * jitter, lowpassHz: 750, volume: 0.78 });
      withActiveAudioCtx((c) => playPrehistoricSound(c, jitter, 'marine-splash'));
      return;
    }
    if (id === 'pre_diplocaulus') {
      playRealAnimalSample('frog.mp3', { rate: 0.92 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'pre_archaeopteryx') {
      playRealAnimalSample('eagle.mp3', { rate: 1.14 * jitter, volume: 0.74 });
      return;
    }
    if (id === 'pre_pteranodon' || id === 'pre_quetzalcoatlus') {
      playRealAnimalSample('eagle.mp3', {
        rate: (id === 'pre_quetzalcoatlus' ? 0.76 : 0.98) * jitter,
        volume: 0.7,
      });
      withActiveAudioCtx((c) =>
        playPrehistoricSound(c, (id === 'pre_quetzalcoatlus' ? 0.78 : 1.04) * jitter, 'pterosaur-screech')
      );
      return;
    }
    if (id === 'pre_ichthyosaurus') {
      playRealAnimalSample('dolphin.mp3', {
        rate: 1.02 * jitter,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, jitter)),
      });
      return;
    }
    if (id === 'pre_plesiosaurus' || id === 'pre_mosasaurus') {
      playRealAnimalSample('whale.mp3', {
        rate: (id === 'pre_mosasaurus' ? 0.82 : 1.08) * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playPrehistoricSound(c, jitter, 'marine-splash')),
      });
      withActiveAudioCtx((c) => playPrehistoricSound(c, jitter, 'marine-splash'));
      return;
    }
    if (id === 'pre_trilobite' || id === 'pre_ammonite') {
      withActiveAudioCtx((c) =>
        playUnderwaterReefSound(c, jitter, id === 'pre_trilobite' ? 'crab-click' : 'jelly-drift')
      );
      return;
    }
    if (
      id === 'pre_tyrannosaurus' ||
      id === 'pre_giganotosaurus' ||
      id === 'pre_allosaurus' ||
      id === 'pre_carnotaurus' ||
      id === 'pre_spinosaurus'
    ) {
      const rate =
        id === 'pre_tyrannosaurus'
          ? 0.68
          : id === 'pre_giganotosaurus'
            ? 0.72
            : id === 'pre_spinosaurus'
              ? 0.76
              : id === 'pre_allosaurus'
                ? 0.82
                : 0.88;
      playRealAnimalSample('lion.mp3', {
        rate: rate * jitter,
        lowpassHz: 950,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playPrehistoricSound(c, rate * jitter, 'trex-roar')),
      });
      withActiveAudioCtx((c) => playPrehistoricSound(c, rate * jitter, 'trex-roar'));
      return;
    }
    if (
      id === 'pre_velociraptor' ||
      id === 'pre_compsognathus' ||
      id === 'pre_oviraptor' ||
      id === 'pre_gallimimus' ||
      id === 'pre_therizinosaurus'
    ) {
      const chirpPitch =
        id === 'pre_compsognathus'
          ? 1.32
          : id === 'pre_oviraptor'
            ? 1.15
            : id === 'pre_therizinosaurus'
              ? 0.78
              : 1.0;
      withActiveAudioCtx((c) => playPrehistoricSound(c, chirpPitch * jitter, 'raptor-chirp'));
      return;
    }
    if (id === 'pre_brachiosaurus' || id === 'pre_argentinosaurus') {
      withActiveAudioCtx((c) =>
        playPrehistoricSound(
          c,
          (id === 'pre_argentinosaurus' ? 0.82 : 0.96) * jitter,
          'sauropod-boom'
        )
      );
      return;
    }
    if (id === 'pre_ankylosaurus' || id === 'pre_dimetrodon') {
      withActiveAudioCtx((c) => playPrehistoricSound(c, jitter, 'claw-rustle'));
      withActiveAudioCtx((c) => playPrehistoricSound(c, 0.92 * jitter, 'herbivore-bellow'));
      return;
    }
    withActiveAudioCtx((c) => playPrehistoricSound(c, jitter, 'herbivore-bellow'));
    return;
  }
  if (id.startsWith('vb_') || creature.worldId === 'world-volleyball') {
    if (id === 'vb_sandcastle_pup') {
      playRealAnimalSample('dog.mp3', { rate: 1.18 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'vb_beach_cat') {
      playRealAnimalSample('cat.mp3', { rate: 1.12 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_seagull_ace' || id === 'vb_pelican_coach') {
      playRealAnimalSample('seagull.mp3', {
        rate: (id === 'vb_pelican_coach' ? 0.82 : 1.04) * jitter,
        volume: 0.74,
      });
      return;
    }
    if (id === 'vb_net_sparrow') {
      playRealAnimalSample('songbird.mp3', { rate: 1.12 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_line_rabbit') {
      playRealAnimalSample('rabbit.mp3', { rate: 1.06 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'whistle'));
      return;
    }
    if (id === 'vb_referee_owl') {
      playRealAnimalSample('owl.mp3', { rate: 1.04 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'whistle'));
      return;
    }
    if (id === 'vb_fox_server') {
      playRealAnimalSample('fox.mp3', { rate: 1.06 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'spike'));
      return;
    }
    if (id === 'vb_otter_libero') {
      playRealAnimalSample('otter.mp3', { rate: 1.05 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'splash'));
      return;
    }
    if (id === 'vb_dolphin_spiker') {
      playRealAnimalSample('dolphin.mp3', {
        rate: 1.04 * jitter,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, jitter)),
      });
      return;
    }
    if (id === 'vb_flamingo_cheer') {
      playRealAnimalSample('flamingo.mp3', { rate: 1.02 * jitter, volume: 0.74 });
      return;
    }
    if (id === 'vb_penguin_waterboy') {
      playRealAnimalSample('penguin.mp3', { rate: 1.08 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_alpaca_fan') {
      playRealAnimalSample('llama.mp3', { rate: 1.04 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_panda_coach') {
      playRealAnimalSample('bear.mp3', { rate: 1.08 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'whistle'));
      return;
    }
    if (id === 'vb_swan_ace') {
      playRealAnimalSample('swan.mp3', { rate: 1.04 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_lion_captain') {
      playRealAnimalSample('lion.mp3', { rate: 0.96 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'vb_eagle_ace') {
      playRealAnimalSample('eagle.mp3', { rate: 0.98 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'vb_turtle_keeper' || id === 'vb_sand_crab') {
      withActiveAudioCtx((c) =>
        playUnderwaterReefSound(c, jitter, id === 'vb_sand_crab' ? 'crab-click' : 'deep-glide')
      );
      return;
    }
    if (id === 'vb_spiker_zoe' || id === 'vb_kangaroo_jumper') {
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'spike'));
      return;
    }
    if (id === 'vb_golden_mvp') {
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'spike'));
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'cheer'));
      return;
    }
    if (id === 'vb_kite_glider' || id === 'vb_camera_blimp' || id === 'vb_gold_trophy') {
      withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'cheer'));
      return;
    }
    withActiveAudioCtx((c) => playVolleyballSound(c, jitter, 'rally'));
    return;
  }
  if (id.startsWith('rc_') || creature.worldId === 'world-red-carpet') {
    // Red Carpet audio is handled exclusively via verified official YouTube embeds (no TTS / no unofficial fallback).
    return;
  }
  if (id.startsWith('pk_') || creature.worldId === 'world-pokemon') {
    if (id === 'pk_pikachu' || id === 'pk_pichu') {
      playRealAnimalSample('mouse.mp3', {
        rate: (id === 'pk_pichu' ? 1.24 : 1.08) * jitter,
        volume: 0.72,
      });
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'spark'));
      return;
    }
    if (id === 'pk_pidgey') {
      playRealAnimalSample('songbird.mp3', { rate: 1.08 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'pk_rattata') {
      playRealAnimalSample('mouse.mp3', { rate: 1.02 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'pk_bulbasaur') {
      playRealAnimalSample('frog.mp3', { rate: 0.96 * jitter, volume: 0.76 });
      return;
    }
    if (id === 'pk_caterpie' || id === 'pk_oddish') {
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'leaf'));
      return;
    }
    if (id === 'pk_charmander') {
      withActiveAudioCtx((c) => playPokemonSound(c, 1.08 * jitter, 'fire'));
      return;
    }
    if (id === 'pk_squirtle' || id === 'pk_magikarp') {
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'water'));
      return;
    }
    if (id === 'pk_jigglypuff') {
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'lullaby'));
      return;
    }
    if (id === 'pk_meowth') {
      playRealAnimalSample('cat.mp3', { rate: 1.06 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pk_eevee' || id === 'pk_vulpix') {
      playRealAnimalSample('fox.mp3', {
        rate: (id === 'pk_vulpix' ? 1.12 : 1.04) * jitter,
        volume: 0.76,
      });
      return;
    }
    if (id === 'pk_psyduck') {
      playRealAnimalSample('duck.mp3', { rate: 1.08 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pk_growlithe') {
      playRealAnimalSample('dog.mp3', { rate: 1.14 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pk_butterfree') {
      withActiveAudioCtx((c) => playButterflyFlutter(c, jitter));
      return;
    }
    if (id === 'pk_togepi') {
      withActiveAudioCtx((c) => playPokemonSound(c, 1.16 * jitter, 'pokeball'));
      return;
    }
    if (id === 'pk_ponyta') {
      playRealAnimalSample('horse.mp3', { rate: 1.12 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'fire'));
      return;
    }
    if (id === 'pk_vaporeon') {
      playRealAnimalSample('dolphin.mp3', {
        rate: 1.04 * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, jitter)),
      });
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'water'));
      return;
    }
    if (id === 'pk_snorlax') {
      playRealAnimalSample('bear.mp3', { rate: 0.78 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pk_lapras' || id === 'pk_gyarados') {
      playRealAnimalSample('whale.mp3', {
        rate: (id === 'pk_gyarados' ? 0.78 : 1.08) * jitter,
        volume: 0.74,
      });
      withActiveAudioCtx((c) => playPokemonSound(c, jitter, id === 'pk_gyarados' ? 'dragon' : 'water'));
      return;
    }
    if (id === 'pk_gengar') {
      withActiveAudioCtx((c) => playPokemonSound(c, 0.92 * jitter, 'psychic'));
      return;
    }
    if (id === 'pk_charizard') {
      playRealAnimalSample('lion.mp3', { rate: 0.86 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playPokemonSound(c, 0.9 * jitter, 'fire'));
      return;
    }
    if (id === 'pk_dragonite') {
      withActiveAudioCtx((c) => playPokemonSound(c, 1.04 * jitter, 'dragon'));
      return;
    }
    if (id === 'pk_lucario') {
      playRealAnimalSample('wolf.mp3', { rate: 1.06 * jitter, volume: 0.78 });
      return;
    }
    if (id === 'pk_articuno') {
      playRealAnimalSample('eagle.mp3', { rate: 1.04 * jitter, volume: 0.74 });
      withActiveAudioCtx((c) => playMythicalVoice(c, 'snowman', jitter));
      return;
    }
    if (id === 'pk_lugia') {
      playRealAnimalSample('whale.mp3', { rate: 0.96 * jitter, volume: 0.72 });
      withActiveAudioCtx((c) => playPokemonSound(c, 0.88 * jitter, 'dragon'));
      return;
    }
    if (id === 'pk_mew') {
      playRealAnimalSample('cat.mp3', { rate: 1.32 * jitter, volume: 0.68 });
      withActiveAudioCtx((c) => playPokemonSound(c, 1.18 * jitter, 'psychic'));
      return;
    }
    withActiveAudioCtx((c) => playPokemonSound(c, jitter, 'spark'));
    return;
  }
  if (id.startsWith('gp_') || creature.worldId === 'world-grand-prix') {
    if (id === 'gp_tv_chopper') {
      playRealAnimalSample('race_chopper.mp3', {
        rate: jitter,
        volume: 0.72,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'chopper')),
      });
      return;
    }
    if (id === 'gp_goodyear_blimp') {
      playRealAnimalSample('race_blimp.mp3', {
        rate: 0.94 * jitter,
        volume: 0.7,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'blimp')),
      });
      return;
    }
    if (id === 'gp_safety_car' || id === 'gp_medical_wagon') {
      playRealAnimalSample('race_safety.mp3', {
        rate: (id === 'gp_medical_wagon' ? 1.06 : 0.96) * jitter,
        volume: 0.68,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'gt')),
      });
      return;
    }
    if (id === 'gp_electric_sprint' || id === 'gp_camera_drone' || id === 'gp_pit_buggy') {
      withActiveAudioCtx((c) =>
        playRaceEngineSound(c, jitter * (id === 'gp_pit_buggy' ? 0.85 : 1.0), 'electric')
      );
      return;
    }
    if (id === 'gp_formula_apex' || id === 'gp_formula_junior') {
      playRealAnimalSample('race_f1.mp3', {
        rate: (id === 'gp_formula_junior' ? 1.12 : 1.0) * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'formula')),
      });
      return;
    }
    if (id === 'gp_golden_f1' || id === 'gp_hypercar_v12') {
      playRealAnimalSample('race_formula_v12.mp3', {
        rate: (id === 'gp_hypercar_v12' ? 0.94 : 1.02) * jitter,
        volume: 0.75,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'formula')),
      });
      return;
    }
    if (
      id === 'gp_italian_berlinetta' ||
      id === 'gp_gold_cup_gt' ||
      id === 'gp_checkered_trophy_gt'
    ) {
      playRealAnimalSample('race_supercar.mp3', {
        rate: (id === 'gp_checkered_trophy_gt' ? 1.06 : 1.0) * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'gt')),
      });
      return;
    }
    if (id === 'gp_le_mans_proto') {
      playRealAnimalSample('race_lemans.mp3', {
        rate: jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'formula')),
      });
      return;
    }
    if (id === 'gp_rally_hatch' || id === 'gp_rally_legend') {
      playRealAnimalSample('race_rally.mp3', {
        rate: (id === 'gp_rally_hatch' ? 1.08 : 0.98) * jitter,
        volume: 0.74,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'gt')),
      });
      return;
    }
    if (id === 'gp_desert_baja' || id === 'gp_dragster') {
      playRealAnimalSample('race_baja.mp3', {
        rate: (id === 'gp_dragster' ? 0.84 : 1.0) * jitter,
        volume: 0.76,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'v8')),
      });
      return;
    }
    if (id === 'gp_muscle_v8' || id === 'gp_stock_car') {
      playRealAnimalSample('race_v8.mp3', {
        rate: (id === 'gp_stock_car' ? 1.06 : 0.98) * jitter,
        volume: 0.75,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'v8')),
      });
      return;
    }
    if (id === 'gp_go_kart' || id === 'gp_hot_hatch' || id === 'gp_coupe_gt') {
      playRealAnimalSample('race_hatch.mp3', {
        rate: (id === 'gp_go_kart' ? 1.28 : id === 'gp_coupe_gt' ? 0.94 : 1.04) * jitter,
        volume: 0.72,
        fallback: () =>
          withActiveAudioCtx((c) =>
            playRaceEngineSound(c, jitter, id === 'gp_go_kart' ? 'kart' : 'gt')
          ),
      });
      return;
    }
    if (id === 'gp_vintage_spider' || id === 'gp_roadster_sky') {
      playRealAnimalSample('race_vintage.mp3', {
        rate: (id === 'gp_roadster_sky' ? 1.08 : 0.98) * jitter,
        volume: 0.72,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'gt')),
      });
      return;
    }
    if (id === 'gp_pit_crew_rig') {
      playRealAnimalSample('race_rig.mp3', {
        rate: 0.95 * jitter,
        volume: 0.72,
        fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'v8')),
      });
      return;
    }
    // gp_gt3_racer, gp_touring_sedan, gp_drift_coupe & any default gp car
    playRealAnimalSample('race_gt.mp3', {
      rate: (id === 'gp_drift_coupe' ? 1.08 : 1.0) * jitter,
      volume: 0.74,
      fallback: () => withActiveAudioCtx((c) => playRaceEngineSound(c, jitter, 'gt')),
    });
    return;
  }

  // ---------- 2. Deep Space Phenomena (NASA-Sonification Synths) ----------
  if (
    creature.worldId === 'world-deep-space' ||
    /\b(black hole|quasar|pulsar|magnetar|supernova|nebula|wormhole|dyson|exoplanet|galaxy|comet|meteor|asteroid|eclipse)\b/.test(
      key
    )
  ) {
    withActiveAudioCtx((c) => {
      if (/\b(black hole|wormhole|dark matter|gravity)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'gravity');
      } else if (/\b(magnetar)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'magnetar');
      } else if (/\b(pulsar|white dwarf|binary)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'pulsar');
      } else if (/\b(probe|telescope|dyson|station)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'telemetry');
      } else if (/\b(supernova|solar flare|hypergiant|supergiant|quasar|lava)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'supernova');
      } else if (/\b(ice moon|europa|kuiper|ringed)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'ice-moon');
      } else if (/\b(comet|meteor|asteroid)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'comet');
      } else if (/\b(aurora|eclipse|crescent)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'aurora');
      } else if (/\b(galaxy|cluster)\b/.test(key)) {
        playSpaceCosmic(c, jitter, 'galaxy');
      } else {
        playSpaceCosmic(c, jitter, 'nebula');
      }
    });
    return;
  }

  // ---------- 3. Real Animal Recordings Mapped Per Species ----------

  // Big Cats & Felines
  if (/\b(lion cub|yellow lion)\b/.test(key) || (key.includes('lion') && key.includes('cub'))) {
    playRealAnimalSample('lion.mp3', {
      rate: 1.26 * jitter,
      volume: 0.72,
      fallback: () => withActiveAudioCtx((c) => playLionRoarSynth(c, 1.24 * jitter)),
    });
    return;
  }
  if (/\b(lion)\b/.test(key) && !key.includes('lionfish')) {
    playRealAnimalSample('lion.mp3', {
      rate: 0.96 * jitter,
      volume: 0.78,
      fallback: () => withActiveAudioCtx((c) => playLionRoarSynth(c, 0.95 * jitter)),
    });
    return;
  }
  if (/\b(tiger)\b/.test(key)) {
    playRealAnimalSample('tiger.mp3', { rate: 1.0 * jitter, volume: 0.78 });
    return;
  }
  if (/\b(leopard|jaguar|panther)\b/.test(key)) {
    playRealAnimalSample('big_cat_growl.mp3', { rate: 0.98 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(cheetah)\b/.test(key)) {
    playRealAnimalSample('cheetah.mp3', { rate: 1.04 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(lynx|caracal|serval)\b/.test(key)) {
    playRealAnimalSample('cat.mp3', { rate: 0.88 * jitter, volume: 0.76 });
    return;
  }
  if (id === 'ornament_cat' || key.includes('kitten')) {
    playRealAnimalSample('cat.mp3', { rate: 1.3 * jitter, volume: 0.78 });
    return;
  }
  if (/\b(cat)\b/.test(key)) {
    playRealAnimalSample('cat.mp3', { rate: 1.04 * jitter, volume: 0.75 });
    return;
  }

  // Megafauna & Primates
  if (/\b(elephant|mammoth)\b/.test(key)) {
    playRealAnimalSample('elephant.mp3', {
      rate: jitter,
      volume: 0.76,
      fallback: () => withActiveAudioCtx((c) => playElephantTrumpetSynth(c, jitter)),
    });
    return;
  }
  if (/\b(hippo|hippopotamus)\b/.test(key)) {
    playRealAnimalSample('hippo.mp3', { rate: 0.96 * jitter, volume: 0.78 });
    return;
  }
  if (/\b(rhino|rhinoceros)\b/.test(key)) {
    playRealAnimalSample('hippo.mp3', { rate: 0.78 * jitter, lowpassHz: 750, volume: 0.76 });
    return;
  }
  if (/\b(baboon|monkey|macaque)\b/.test(key)) {
    playRealAnimalSample('baboon.mp3', { rate: jitter, volume: 0.74 });
    return;
  }

  // Bears & Boars
  if (id === 'polar_bear') {
    playRealAnimalSample('bear.mp3', { rate: 1.22 * jitter, volume: 0.72 });
    return;
  }
  if (/\b(bear)\b/.test(key)) {
    playRealAnimalSample('bear.mp3', { rate: 0.94 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(boar|warthog)\b/.test(key)) {
    playRealAnimalSample('boar.mp3', {
      rate: (key.includes('warthog') ? 1.14 : 0.98) * jitter,
      volume: 0.75,
    });
    return;
  }

  // Wolves, Dogs & Foxes
  if (/\b(wolf)\b/.test(key)) {
    playRealAnimalSample('wolf.mp3', { rate: jitter, volume: 0.75 });
    return;
  }
  if (/\b(husky)\b/.test(key)) {
    playRealAnimalSample('wolf.mp3', { rate: 1.2 * jitter, volume: 0.72 });
    return;
  }
  if (id === 'african_wild_dog') {
    playRealAnimalSample('wild_dog.mp3', { rate: 1.04 * jitter, volume: 0.78 });
    return;
  }
  if (id === 'snow_puppy' || key.includes('puppy')) {
    playRealAnimalSample('dog.mp3', { rate: 1.24 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(dog|corgi|collie|bulldog|retriever|scottie|terrier)\b/.test(key)) {
    const breedRate = key.includes('terrier') || key.includes('corgi') || key.includes('scottie')
      ? 1.18
      : key.includes('bulldog')
        ? 0.9
        : 1.0;
    playRealAnimalSample('dog.mp3', { rate: breedRate * jitter, volume: 0.74 });
    return;
  }
  if (/\b(jackal)\b/.test(key)) {
    playRealAnimalSample('fox.mp3', { rate: 0.86 * jitter, volume: 0.74 });
    return;
  }
  if (/\b(fox)\b/.test(key)) {
    const foxRate = key.includes('arctic') || key.includes('bat') ? 1.16 : 1.0;
    playRealAnimalSample('fox.mp3', { rate: foxRate * jitter, volume: 0.74 });
    return;
  }

  // Hoofed Animals (Horses, Zebras, Cows, Goats, Deer, Giraffes)
  if (/\b(pegasus)\b/.test(key)) {
    playRealAnimalSample('horse.mp3', { rate: 1.12 * jitter, volume: 0.74 });
    withActiveAudioCtx((c) => playSpaceCosmic(c, jitter, 'nebula'));
    return;
  }
  if (/\b(zebra)\b/.test(key)) {
    playRealAnimalSample('horse.mp3', { rate: 1.18 * jitter, volume: 0.74 });
    return;
  }
  if (/\b(donkey|mule)\b/.test(key)) {
    playRealAnimalSample('donkey.mp3', { rate: jitter, volume: 0.78 });
    return;
  }
  if (/\b(horse|steed|pony|foal|colt|filly|stallion|mare|thoroughbred|palomino|pinto|clydesdale|haflinger|warmblood|friesian|appaloosa|showjumper)\b/.test(key)) {
    const horseRate =
      key.includes('clydesdale')
        ? 0.78
        : key.includes('friesian') || key.includes('warmblood')
          ? 0.88
          : key.includes('foal') || key.includes('miniature')
            ? 1.32
            : key.includes('shetland') || key.includes('welsh') || key.includes('pony')
              ? 1.18
              : 1.0;
    playRealAnimalSample('horse.mp3', { rate: horseRate * jitter, volume: 0.76 });
    return;
  }
  if (/\b(cow)\b/.test(key)) {
    playRealAnimalSample('cow.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(musk ox|wildebeest)\b/.test(key) || id === 'wildebeest' || id === 'musk_ox') {
    playRealAnimalSample('cow.mp3', {
      rate: (id === 'musk_ox' ? 0.76 : 0.86) * jitter,
      lowpassHz: 900,
      volume: 0.74,
    });
    return;
  }
  if (/\b(moose)\b/.test(key)) {
    playRealAnimalSample('moose.mp3', { rate: jitter, volume: 0.78 });
    return;
  }
  if (/\b(stag|reindeer|caribou)\b/.test(key)) {
    playRealAnimalSample('stag.mp3', {
      rate: (key.includes('reindeer') || key.includes('caribou') ? 1.12 : 0.98) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(ibex|goat|chamois)\b/.test(key)) {
    playRealAnimalSample('goat.mp3', {
      rate: (key.includes('chamois') ? 1.16 : 1.0) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(sheep|lamb)\b/.test(key)) {
    playRealAnimalSample('sheep.mp3', {
      rate: (key.includes('lamb') ? 1.24 : 1.0) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(gazelle|impala|fawn|kudu|okapi|giraffe)\b/.test(key)) {
    playRealAnimalSample('deer.mp3', {
      rate: (key.includes('giraffe') || key.includes('kudu') ? 0.84 : key.includes('fawn') ? 1.22 : 1.02) * jitter,
      volume: 0.74,
    });
    return;
  }

  // Marine Mammals & Reef Sea Life
  if (/\b(orca)\b/.test(key)) {
    playRealAnimalSample('orca.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(beluga|narwhal)\b/.test(key)) {
    playRealAnimalSample('whale.mp3', { rate: 1.38 * jitter, volume: 0.74 });
    return;
  }
  if (/\b(whale|dugong)\b/.test(key)) {
    const whaleRate = key.includes('blue whale') ? 0.8 : key.includes('whale shark') ? 0.72 : 0.96;
    playRealAnimalSample('whale.mp3', {
      rate: whaleRate * jitter,
      volume: 0.76,
      fallback: () => withActiveAudioCtx((c) => playWhaleSongSynth(c, whaleRate * jitter)),
    });
    return;
  }
  if (/\b(dolphin|porpoise)\b/.test(key)) {
    playRealAnimalSample('dolphin.mp3', {
      rate: (key.includes('porpoise') ? 1.12 : 1.0) * jitter,
      volume: 0.76,
      fallback: () => withActiveAudioCtx((c) => playDolphinWhistle(c, jitter)),
    });
    return;
  }
  if (/\b(walrus)\b/.test(key)) {
    playRealAnimalSample('walrus.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(seal)\b/.test(key)) {
    playRealAnimalSample('seal.mp3', {
      rate: (key.includes('pup') ? 1.18 : 1.0) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(otter|beaver)\b/.test(key)) {
    if (key.includes('beaver')) {
      withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, 'splash-slap'));
    } else {
      playRealAnimalSample('otter.mp3', { rate: 1.02 * jitter, volume: 0.76 });
    }
    return;
  }
  if (/\b(crab|shrimp|krill)\b/.test(key)) {
    withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, 'crab-click'));
    return;
  }
  if (/\b(manta|ray|hammerhead|turtle|sunfish)\b/.test(key)) {
    withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, 'deep-glide'));
    return;
  }
  if (/\b(jellyfish|sea dragon|dragonet|mandarin|nautilus|octopus|cuttlefish)\b/.test(key)) {
    withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, 'jelly-drift'));
    return;
  }
  if (/\b(clownfish|seahorse|tang|starfish|angelfish|parrotfish|pufferfish|lionfish|eel|damselfish|butterflyfish|blenny|boxfish|goby)\b/.test(key)) {
    const tiny = /\b(clownfish|seahorse|goby|blenny|damselfish)\b/.test(key);
    withActiveAudioCtx((c) => playUnderwaterReefSound(c, jitter, tiny ? 'tiny-bubbles' : 'reef-chime'));
    return;
  }

  // Birds of All Feathers
  if (/\b(owl)\b/.test(key)) {
    playRealAnimalSample('owl.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(eagle|hawk|goshawk|kite|falcon|gyrfalcon)\b/.test(key)) {
    const raptorRate = key.includes('falcon') ? 1.2 : key.includes('hawk') || key.includes('kite') ? 1.1 : 0.96;
    playRealAnimalSample('eagle.mp3', { rate: raptorRate * jitter, volume: 0.74 });
    return;
  }
  if (/\b(rooster)\b/.test(key)) {
    playRealAnimalSample('rooster.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(peacock)\b/.test(key)) {
    playRealAnimalSample('peacock.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(pheasant|ptarmigan)\b/.test(key)) {
    playRealAnimalSample('pheasant.mp3', {
      rate: (key.includes('ptarmigan') ? 1.18 : 1.0) * jitter,
      volume: 0.74,
    });
    return;
  }
  if (/\b(flamingo)\b/.test(key)) {
    playRealAnimalSample('flamingo.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(heron|crane|secretary|ostrich)\b/.test(key)) {
    const rate = key.includes('ostrich') ? 0.74 : key.includes('crane') ? 1.12 : 1.0;
    playRealAnimalSample('heron.mp3', { rate: rate * jitter, volume: 0.74 });
    return;
  }
  if (/\b(kingfisher)\b/.test(key)) {
    playRealAnimalSample('kingfisher.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(woodpecker)\b/.test(key)) {
    playRealAnimalSample('woodpecker.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(cardinal)\b/.test(key)) {
    playRealAnimalSample('cardinal.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(robin|weaver)\b/.test(key)) {
    playRealAnimalSample('robin.mp3', {
      rate: (key.includes('weaver') ? 1.18 : 1.0) * jitter,
      volume: 0.74,
    });
    return;
  }
  if (/\b(magpie|jay)\b/.test(key)) {
    playRealAnimalSample('magpie.mp3', {
      rate: (key.includes('jay') ? 1.12 : 1.0) * jitter,
      volume: 0.74,
    });
    return;
  }
  if (/\b(crow)\b/.test(key)) {
    playRealAnimalSample('crow.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(dove|turtledove|pigeon)\b/.test(key)) {
    playRealAnimalSample('dove.mp3', {
      rate: (key.includes('pigeon') ? 0.9 : 1.0) * jitter,
      volume: 0.74,
    });
    return;
  }
  if (/\b(tern|puffin|guillemot|petrel|pelican|gull|seagull)\b/.test(key)) {
    const seabirdRate = key.includes('pelican') ? 0.78 : key.includes('tern') ? 1.2 : 1.05;
    playRealAnimalSample('seagull.mp3', { rate: seabirdRate * jitter, volume: 0.72 });
    return;
  }
  if (/\b(penguin)\b/.test(key)) {
    playRealAnimalSample('penguin.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(swan)\b/.test(key)) {
    playRealAnimalSample('swan.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(goose|geese)\b/.test(key)) {
    playRealAnimalSample('geese.mp3', { rate: jitter, volume: 0.74 });
    return;
  }
  if (/\b(duck|duckling|mallard|eider)\b/.test(key)) {
    playRealAnimalSample('duck.mp3', {
      rate: (key.includes('duckling') ? 1.38 : 1.0) * jitter,
      volume: 0.74,
    });
    return;
  }
  if (/\b(swallow|sparrow|bunting|hornbill|bird)\b/.test(key)) {
    playRealAnimalSample('songbird.mp3', {
      rate: (key.includes('hornbill') ? 0.76 : 1.08) * jitter,
      volume: 0.74,
    });
    return;
  }

  // Amphibians, Reptiles, Insects & Small Woodland Critters
  if (/\b(gecko)\b/.test(key)) {
    playRealAnimalSample('gecko.mp3', { rate: 1.04 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(frog|toad|salamander|axolotl)\b/.test(key)) {
    playRealAnimalSample('frog.mp3', {
      rate: (key.includes('tree') ? 1.24 : 1.0) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(bee)\b/.test(key)) {
    playRealAnimalSample('bee.mp3', { rate: jitter, volume: 0.78 });
    return;
  }
  if (/\b(cricket|cicada)\b/.test(key)) {
    playRealAnimalSample(key.includes('cicada') ? 'cicada.mp3' : 'cricket.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(butterfly|moth|firefly)\b/.test(key)) {
    withActiveAudioCtx((c) => playButterflyFlutter(c, jitter));
    return;
  }
  if (/\b(squirrel|chipmunk|marmot|meerkat|hyrax)\b/.test(key)) {
    const rate = key.includes('chipmunk')
      ? 1.24
      : key.includes('marmot')
        ? 0.82
        : key.includes('hyrax')
          ? 0.9
          : 1.0;
    playRealAnimalSample('squirrel.mp3', { rate: rate * jitter, volume: 0.76 });
    return;
  }
  if (/\b(mouse|vole|dormouse|lemming|ermine)\b/.test(key)) {
    playRealAnimalSample('mouse.mp3', { rate: 1.04 * jitter, volume: 0.76 });
    return;
  }
  if (/\b(rabbit|bunny|hare|cottontail)\b/.test(key)) {
    playRealAnimalSample('rabbit.mp3', {
      rate: 1.04 * jitter,
      volume: 0.76,
      fallback: () => withActiveAudioCtx((c) => playBunnyHopAndSqueak(c, jitter)),
    });
    return;
  }
  if (/\b(hedgehog)\b/.test(key)) {
    playRealAnimalSample('hedgehog.mp3', { rate: jitter, volume: 0.76 });
    return;
  }
  if (/\b(badger|wolverine)\b/.test(key)) {
    playRealAnimalSample('badger.mp3', {
      rate: (key.includes('wolverine') ? 0.88 : 1.0) * jitter,
      volume: 0.76,
    });
    return;
  }
  if (/\b(raccoon|skunk|porcupine|pangolin|aardvark|marten)\b/.test(key)) {
    playRealAnimalSample('raccoon.mp3', {
      rate: (key.includes('porcupine') || key.includes('aardvark') ? 0.86 : 1.04) * jitter,
      volume: 0.76,
    });
    return;
  }

  // Fallback for user-created custom creatures
  if (creature.soundPreset) {
    playSoundPreset(creature.soundPreset, jitter);
    return;
  }
  if (world?.customSoundUrl || world?.soundPreset) {
    playCustomOrPresetSound({
      customSoundUrl: world.customSoundUrl,
      soundPreset: world.soundPreset,
      pitchScale: jitter,
    });
    return;
  }
  playCreatureChime(creature.shyness, jitter);
}

export function playTimerFinishedSound(
  world: SafariWorld | undefined,
  settings: SafariSettings,
  soundOverride?: 'world-default' | SoundPresetId
): void {
  if (!settings.timerSoundEnabled) return;

  if (soundOverride && soundOverride !== 'world-default') {
    if (soundOverride === 'chime-bell') {
      playSessionCompleteChime();
    } else {
      playSessionCompleteChime();
      window.setTimeout(() => playSoundPreset(soundOverride), 380);
    }
    return;
  }

  const pref = settings.timerSoundPreference || 'world-and-bell';
  if (pref === 'bell') {
    playSessionCompleteChime();
    return;
  }

  if (pref === 'world') {
    playCustomOrPresetSound({
      customSoundUrl: world?.customSoundUrl,
      soundPreset: world?.soundPreset || 'chime-bell',
    });
    return;
  }

  playSessionCompleteChime();
  if (world?.customSoundUrl || world?.soundPreset) {
    window.setTimeout(() => {
      playCustomOrPresetSound({
        customSoundUrl: world.customSoundUrl,
        soundPreset: world.soundPreset,
      });
    }, 420);
  }
}
