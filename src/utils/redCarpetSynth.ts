import { RedCarpetSoundProfile } from '../data/redCarpetAudio';

export interface ActiveSynthInfo {
  presetId: string;
  creatureName: string;
  category: RedCarpetSoundProfile['category'];
  durationSec: number;
  startedAt: number;
}

type PlayResult = 'playing' | 'blocked' | 'silent' | 'unsupported';

interface ActiveSession {
  masterGain: GainNode;
  nodes: AudioNode[];
  stopTimerId: number | null;
  info: ActiveSynthInfo;
}

let synthCtx: AudioContext | null = null;
let noiseCache: AudioBuffer | null = null;
let activeSession: ActiveSession | null = null;
let blockedPendingProfile: {
  profile: RedCarpetSoundProfile;
  creatureName: string;
} | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!synthCtx) {
    synthCtx = new Ctor();
  }
  return synthCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseCache && noiseCache.sampleRate === ctx.sampleRate) {
    return noiseCache;
  }
  const length = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseCache = buffer;
  return buffer;
}

function semitone(rootHz: number, semis: number): number {
  return rootHz * Math.pow(2, semis / 12);
}

/** Immediately stop any currently playing Red Carpet jingle so clips never overlap. */
export function stopRedCarpetJingle(): void {
  const session = activeSession;
  activeSession = null;
  if (!session) return;

  if (session.stopTimerId !== null) {
    window.clearTimeout(session.stopTimerId);
  }

  const ctx = synthCtx;
  if (ctx) {
    try {
      const now = ctx.currentTime;
      session.masterGain.gain.cancelScheduledValues(now);
      session.masterGain.gain.setValueAtTime(Math.max(0.0001, session.masterGain.gain.value), now);
      session.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    } catch {
      // Ignore gain automation error during teardown
    }
    window.setTimeout(() => {
      for (const node of session.nodes) {
        try {
          if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
            (node as AudioScheduledSourceNode).stop();
          }
          node.disconnect();
        } catch {
          // Node may already have stopped
        }
      }
      try {
        session.masterGain.disconnect();
      } catch {
        // Already disconnected
      }
    }, 80);
  }
}

export function getActiveRedCarpetSynth(): ActiveSynthInfo | null {
  return activeSession?.info ?? null;
}

/** Attempt to unlock the Web Audio context from an existing game user gesture. */
export async function unlockRedCarpetAudio(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  return ctx.state === 'running';
}

/** Camera shutter / flash pops layered delicately for Red Carpet atmosphere. */
function scheduleCameraFlashes(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  startTime: number,
  durationSec: number,
  offsets: number[],
  volume = 0.22
): void {
  const noiseBuf = getNoiseBuffer(ctx);
  for (const relOffset of offsets) {
    const t = startTime + relOffset;
    if (t >= startTime + durationSec - 0.12) continue;

    // Crisp shutter click burst
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2400 + Math.random() * 900, t);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(4200, t);
    bp.Q.setValueAtTime(1.8, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    src.connect(hp);
    hp.connect(bp);
    bp.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(t + 0.07);
    nodes.push(src, hp, bp, g);

    // Subtle flash shimmer ping
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2100 + Math.random() * 700, t);
    osc.frequency.exponentialRampToValueAtTime(1400, t + 0.09);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.linearRampToValueAtTime(volume * 0.18, t + 0.006);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(og);
    og.connect(dest);
    osc.start(t);
    osc.stop(t + 0.12);
    nodes.push(osc, og);
  }
}

/** Filtered noise applause burst with natural clatter modulation. */
function scheduleApplause(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  startTime: number,
  durationSec: number,
  volume = 0.24
): void {
  const noiseBuf = getNoiseBuffer(ctx);
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1150, startTime);
  filter.Q.setValueAtTime(0.65, startTime);

  const lfo = ctx.createOscillator();
  lfo.type = 'triangle';
  lfo.frequency.setValueAtTime(9.5, startTime);
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(volume * 0.35, startTime);

  const env = ctx.createGain();
  const peak = Math.min(0.45, durationSec * 0.2);
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume * 0.85, startTime + peak);
  env.gain.setValueAtTime(volume * 0.65, Math.max(startTime + peak + 0.05, startTime + durationSec - 0.8));
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  lfo.connect(lfoGain);
  lfoGain.connect(env.gain);
  src.connect(filter);
  filter.connect(env);
  env.connect(dest);

  src.start(startTime);
  lfo.start(startTime);
  src.stop(startTime + durationSec + 0.05);
  lfo.stop(startTime + durationSec + 0.05);
  nodes.push(src, filter, lfo, lfoGain, env);
}

/** Original pop arpeggio / hook motif for Singers (no real song melodies copied). */
function scheduleSingerJingle(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  profile: RedCarpetSoundProfile,
  t0: number
): void {
  const { rootHz, tempoScale, patternIndex, timbreOffset, durationSec } = profile;
  const patterns: number[][] = [
    [0, 4, 7, 12, 11, 7, 9, 12],
    [0, 7, 4, 9, 12, 16, 14, 12],
    [0, 2, 4, 7, 12, 9, 7, 14],
    [4, 7, 12, 14, 16, 12, 9, 12],
  ];
  const seq = patterns[patternIndex % patterns.length];
  const step = Math.min(0.32, Math.max(0.19, 0.26 / tempoScale));
  const brighten = 1 + timbreOffset * 0.35;

  // Soft warm synth bass/pad underneath
  const padNotes = [rootHz / 2, semitone(rootHz / 2, 7)];
  for (const freq of padNotes) {
    const pad = ctx.createOscillator();
    pad.type = 'triangle';
    pad.frequency.setValueAtTime(freq, t0);
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(750 * brighten, t0);
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, t0);
    padGain.gain.linearRampToValueAtTime(0.11, t0 + 0.22);
    padGain.gain.setValueAtTime(0.09, Math.max(t0 + 0.3, t0 + durationSec - 0.75));
    padGain.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);
    pad.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(dest);
    pad.start(t0);
    pad.stop(t0 + durationSec + 0.05);
    nodes.push(pad, padFilter, padGain);
  }

  // Bright pop pluck/hook notes
  seq.forEach((semi, idx) => {
    const t = t0 + idx * step;
    if (t >= t0 + durationSec - 0.2) return;
    const freq = semitone(rootHz, semi);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800 * brighten, t);
    filter.frequency.exponentialRampToValueAtTime(1100 * brighten, t + step * 1.4);

    const gain = ctx.createGain();
    const isLast = idx === seq.length - 1;
    const noteLen = isLast ? Math.min(1.1, durationSec - (t - t0)) : step * 1.5;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(isLast ? 0.26 : 0.2, t + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.14, noteLen));

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.28, t);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + noteLen + 0.06);
    osc2.stop(t + noteLen + 0.06);
    nodes.push(osc1, osc2, overtoneGain, filter, gain);
  });

  // Final pop sparkle chord tail
  const chordStart = t0 + Math.min(seq.length * step, durationSec - 1.15);
  for (const semi of [0, 4, 7, 12]) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(semitone(rootHz, semi), chordStart);
    const g = ctx.createGain();
    const tail = Math.max(0.25, durationSec - (chordStart - t0));
    g.gain.setValueAtTime(0.0001, chordStart);
    g.gain.linearRampToValueAtTime(0.08, chordStart + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, chordStart + tail);
    o.connect(g);
    g.connect(dest);
    o.start(chordStart);
    o.stop(chordStart + tail + 0.05);
    nodes.push(o, g);
  }

  scheduleCameraFlashes(ctx, dest, nodes, t0, durationSec, [0.12, 0.65, 1.4, 2.35], 0.16);
  scheduleApplause(ctx, dest, nodes, t0 + 0.45, Math.max(1.2, durationSec - 0.55), 0.13);
}

/** Stadium chant swell + filtered-noise whistle tone for Athletes. */
function scheduleAthleteJingle(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  profile: RedCarpetSoundProfile,
  t0: number
): void {
  const { rootHz, tempoScale, patternIndex, timbreOffset, durationSec } = profile;
  const noiseBuf = getNoiseBuffer(ctx);
  const whistleBase = 2400 + patternIndex * 180 + timbreOffset * 200;

  // Crowd roar bed (warm low-mid filtered noise)
  const crowd = ctx.createBufferSource();
  crowd.buffer = noiseBuf;
  crowd.loop = true;
  const crowdFilter = ctx.createBiquadFilter();
  crowdFilter.type = 'bandpass';
  crowdFilter.frequency.setValueAtTime(620 + timbreOffset * 90, t0);
  crowdFilter.frequency.linearRampToValueAtTime(920 + timbreOffset * 90, t0 + durationSec * 0.45);
  crowdFilter.frequency.linearRampToValueAtTime(580, t0 + durationSec);
  crowdFilter.Q.setValueAtTime(0.9, t0);
  const crowdGain = ctx.createGain();
  crowdGain.gain.setValueAtTime(0.0001, t0);
  crowdGain.gain.linearRampToValueAtTime(0.24, t0 + 0.35);
  crowdGain.gain.setValueAtTime(0.22, Math.max(t0 + 0.5, t0 + durationSec - 0.75));
  crowdGain.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);
  crowd.connect(crowdFilter);
  crowdFilter.connect(crowdGain);
  crowdGain.connect(dest);
  crowd.start(t0);
  crowd.stop(t0 + durationSec + 0.05);
  nodes.push(crowd, crowdFilter, crowdGain);

  // Rhythmic stadium chant pulses (formant-like detuned saws)
  const chantOffsets = patternIndex % 2 === 0 ? [0, 0.55, 1.15, 2.0] : [0, 0.45, 0.9, 1.75];
  const chantSemis = [0, 4, 7, 12];
  chantOffsets.forEach((rel, i) => {
    const t = t0 + rel / tempoScale;
    const len = 0.42 / tempoScale;
    if (t + len > t0 + durationSec) return;
    const freq = semitone(rootHz, chantSemis[i % chantSemis.length]);
    for (const detune of [-8, 8]) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.detune.setValueAtTime(detune, t);
      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.setValueAtTime(860 + i * 110, t);
      formant.Q.setValueAtTime(2.6, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      osc.connect(formant);
      formant.connect(g);
      g.connect(dest);
      osc.start(t);
      osc.stop(t + len + 0.05);
      nodes.push(osc, formant, g);
    }
  });

  // Referee / arena whistle synthesized from filtered noise + pea-whistle vibrato tone
  const wStart = t0 + 0.14;
  const wPattern = patternIndex % 2 === 0 ? [0.42, 0.55] : [0.28, 0.25, 0.52];
  let cursor = wStart;
  for (const wLen of wPattern) {
    if (cursor + wLen > t0 + durationSec - 0.15) break;

    const wOsc = ctx.createOscillator();
    wOsc.type = 'sine';
    wOsc.frequency.setValueAtTime(whistleBase, cursor);
    const peaLfo = ctx.createOscillator();
    peaLfo.type = 'sine';
    peaLfo.frequency.setValueAtTime(34, cursor);
    const peaDepth = ctx.createGain();
    peaDepth.gain.setValueAtTime(65, cursor);
    peaLfo.connect(peaDepth);
    peaDepth.connect(wOsc.frequency);

    const wNoise = ctx.createBufferSource();
    wNoise.buffer = noiseBuf;
    const wBp = ctx.createBiquadFilter();
    wBp.type = 'bandpass';
    wBp.frequency.setValueAtTime(whistleBase, cursor);
    wBp.Q.setValueAtTime(10, cursor);

    const wGain = ctx.createGain();
    wGain.gain.setValueAtTime(0.0001, cursor);
    wGain.gain.linearRampToValueAtTime(0.12, cursor + 0.025);
    wGain.gain.setValueAtTime(0.1, cursor + wLen - 0.04);
    wGain.gain.exponentialRampToValueAtTime(0.0001, cursor + wLen);

    wOsc.connect(wGain);
    wNoise.connect(wBp);
    wBp.connect(wGain);
    wGain.connect(dest);

    wOsc.start(cursor);
    peaLfo.start(cursor);
    wNoise.start(cursor);
    wOsc.stop(cursor + wLen + 0.03);
    peaLfo.stop(cursor + wLen + 0.03);
    wNoise.stop(cursor + wLen + 0.03);
    nodes.push(wOsc, peaLfo, peaDepth, wNoise, wBp, wGain);

    cursor += wLen + 0.12;
  }

  scheduleCameraFlashes(ctx, dest, nodes, t0, durationSec, [0.3, 1.35, 2.5], 0.15);
  scheduleApplause(ctx, dest, nodes, t0 + 0.25, Math.max(1.2, durationSec - 0.3), 0.2);
}

/** Classic upbeat TV show / premiere brassy synth stabs + studio applause for Hosts/Creators. */
function scheduleHostJingle(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  profile: RedCarpetSoundProfile,
  t0: number
): void {
  const { rootHz, tempoScale, patternIndex, timbreOffset, durationSec } = profile;
  const chordSeqs: Array<Array<{ at: number; len: number; semis: number[] }>> = [
    [
      { at: 0.0, len: 0.24, semis: [0, 4, 7] },
      { at: 0.28, len: 0.24, semis: [2, 5, 9] },
      { at: 0.56, len: 0.3, semis: [4, 7, 11] },
      { at: 0.92, len: 1.35, semis: [0, 4, 7, 12] },
    ],
    [
      { at: 0.0, len: 0.22, semis: [0, 7, 12] },
      { at: 0.26, len: 0.22, semis: [0, 4, 7] },
      { at: 0.54, len: 0.28, semis: [5, 9, 12] },
      { at: 0.9, len: 1.4, semis: [7, 11, 14, 19] },
    ],
    [
      { at: 0.0, len: 0.2, semis: [0, 4, 7] },
      { at: 0.24, len: 0.2, semis: [0, 4, 7] },
      { at: 0.48, len: 0.26, semis: [5, 9, 12] },
      { at: 0.82, len: 1.45, semis: [0, 4, 7, 12, 16] },
    ],
    [
      { at: 0.0, len: 0.26, semis: [0, 4, 7] },
      { at: 0.32, len: 0.26, semis: [5, 9, 12] },
      { at: 0.68, len: 0.26, semis: [7, 11, 14] },
      { at: 1.0, len: 1.35, semis: [0, 4, 7, 12] },
    ],
  ];

  const hits = chordSeqs[patternIndex % chordSeqs.length];
  const cutoff = 1850 + timbreOffset * 500;

  for (const hit of hits) {
    const t = t0 + hit.at / tempoScale;
    const len = Math.min(hit.len / tempoScale, Math.max(0.25, durationSec - (t - t0)));
    if (t >= t0 + durationSec - 0.15) break;

    for (const semi of hit.semis) {
      const freq = semitone(rootHz, semi);
      for (const detune of [-6, 6]) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);
        osc.detune.setValueAtTime(detune, t);
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(cutoff * 1.45, t);
        filter.frequency.exponentialRampToValueAtTime(cutoff * 0.52, t + len);
        const g = ctx.createGain();
        const amp = 0.095 / Math.max(1, hit.semis.length * 0.55);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.02);
        g.gain.setValueAtTime(amp * 0.72, Math.max(t + 0.05, t + len * 0.55));
        g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        osc.connect(filter);
        filter.connect(g);
        g.connect(dest);
        osc.start(t);
        osc.stop(t + len + 0.05);
        nodes.push(osc, filter, g);
      }
    }
  }

  // Cheerful bass punch on the final fanfare hit
  const finalAt = t0 + (hits[hits.length - 1]?.at ?? 0.9) / tempoScale;
  const bass = ctx.createOscillator();
  bass.type = 'triangle';
  bass.frequency.setValueAtTime(rootHz / 2, finalAt);
  const bg = ctx.createGain();
  bg.gain.setValueAtTime(0.0001, finalAt);
  bg.gain.linearRampToValueAtTime(0.24, finalAt + 0.025);
  bg.gain.exponentialRampToValueAtTime(0.0001, Math.min(t0 + durationSec, finalAt + 1.4));
  bass.connect(bg);
  bg.connect(dest);
  bass.start(finalAt);
  bass.stop(t0 + durationSec + 0.04);
  nodes.push(bass, bg);

  scheduleCameraFlashes(ctx, dest, nodes, t0, durationSec, [0.06, 0.58, 1.12, 1.9, 2.7], 0.2);
  scheduleApplause(ctx, dest, nodes, t0 + 0.35, Math.max(1.4, durationSec - 0.4), 0.26);
}

/** Cinematic orchestral-style synth swell for Actors. */
function scheduleActorJingle(
  ctx: AudioContext,
  dest: AudioNode,
  nodes: AudioNode[],
  profile: RedCarpetSoundProfile,
  t0: number
): void {
  const { rootHz, patternIndex, timbreOffset, durationSec } = profile;
  const voicings: number[][] = [
    [0, 7, 12, 16, 19],
    [0, 7, 12, 14, 19],
    [0, 5, 12, 16, 24],
    [0, 7, 11, 14, 19],
  ];
  const semis = voicings[patternIndex % voicings.length];
  const swellPeak = t0 + durationSec * 0.52;

  // Deep cinematic sub/timpani entrance
  const sub = ctx.createOscillator();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(rootHz * 0.65, t0);
  sub.frequency.exponentialRampToValueAtTime(rootHz * 0.5, t0 + 0.55);
  const subG = ctx.createGain();
  subG.gain.setValueAtTime(0.0001, t0);
  subG.gain.linearRampToValueAtTime(0.32, t0 + 0.06);
  subG.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);
  sub.connect(subG);
  subG.connect(dest);
  sub.start(t0);
  sub.stop(t0 + 1.6);
  nodes.push(sub, subG);

  // Lush sweeping string/horn chord swell
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(260, t0);
  filter.frequency.exponentialRampToValueAtTime(1950 + timbreOffset * 550, swellPeak);
  filter.frequency.exponentialRampToValueAtTime(620, t0 + durationSec);
  filter.Q.setValueAtTime(1.1, t0);

  const chordGain = ctx.createGain();
  chordGain.gain.setValueAtTime(0.0001, t0);
  chordGain.gain.linearRampToValueAtTime(0.38, swellPeak);
  chordGain.gain.setValueAtTime(0.32, Math.max(swellPeak + 0.1, t0 + durationSec - 0.85));
  chordGain.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);

  filter.connect(chordGain);
  chordGain.connect(dest);
  nodes.push(filter, chordGain);

  for (const semi of semis) {
    const freq = semitone(rootHz, semi);
    for (const [type, detune, gainVal] of [
      ['sawtooth', -7, 0.14],
      ['triangle', 7, 0.18],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      osc.detune.setValueAtTime(detune, t0);
      const vg = ctx.createGain();
      vg.gain.setValueAtTime(gainVal, t0);
      osc.connect(vg);
      vg.connect(filter);
      osc.start(t0);
      osc.stop(t0 + durationSec + 0.05);
      nodes.push(osc, vg);
    }
  }

  // High shimmering crest bell at peak of swell
  const crestFreq = semitone(rootHz, 24);
  const bell = ctx.createOscillator();
  bell.type = 'sine';
  bell.frequency.setValueAtTime(crestFreq, swellPeak - 0.12);
  const bellG = ctx.createGain();
  bellG.gain.setValueAtTime(0.0001, swellPeak - 0.12);
  bellG.gain.linearRampToValueAtTime(0.11, swellPeak);
  bellG.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);
  bell.connect(bellG);
  bellG.connect(dest);
  bell.start(swellPeak - 0.12);
  bell.stop(t0 + durationSec + 0.05);
  nodes.push(bell, bellG);

  scheduleCameraFlashes(ctx, dest, nodes, t0, durationSec, [0.22, 0.95, 1.85, 2.75], 0.18);
  scheduleApplause(ctx, dest, nodes, t0 + 0.8, Math.max(1.2, durationSec - 0.9), 0.16);
}

let synthRequestSeq = 0;

function startSynthSession(
  ctx: AudioContext,
  profile: RedCarpetSoundProfile,
  creatureName: string,
  onEnded?: () => void
): void {
  const durationSec = Math.max(3, Math.min(5, profile.durationSec || 4));
  const t0 = ctx.currentTime + 0.02;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.55, t0);
  masterGain.connect(ctx.destination);

  const nodes: AudioNode[] = [];
  if (profile.category === 'singer') {
    scheduleSingerJingle(ctx, masterGain, nodes, profile, t0);
  } else if (profile.category === 'athlete') {
    scheduleAthleteJingle(ctx, masterGain, nodes, profile, t0);
  } else if (profile.category === 'host') {
    scheduleHostJingle(ctx, masterGain, nodes, profile, t0);
  } else if (profile.category === 'actor') {
    scheduleActorJingle(ctx, masterGain, nodes, profile, t0);
  }

  const info: ActiveSynthInfo = {
    presetId: profile.presetId,
    creatureName,
    category: profile.category,
    durationSec,
    startedAt: Date.now(),
  };

  const stopTimerId = window.setTimeout(() => {
    if (activeSession?.info.startedAt === info.startedAt) {
      stopRedCarpetJingle();
      onEnded?.();
    }
  }, Math.ceil(durationSec * 1000) + 120);

  activeSession = {
    masterGain,
    nodes,
    stopTimerId,
    info,
  };
}

/**
 * Play a self-contained 3–5s synthesized Red Carpet jingle for a character.
 * Always stops any previous jingle immediately so sounds never overlap.
 */
export function playRedCarpetJingle(
  profile: RedCarpetSoundProfile | null,
  creatureName: string,
  options?: {
    onEnded?: () => void;
    onBlocked?: () => void;
    onStarted?: () => void;
  }
): PlayResult {
  synthRequestSeq += 1;
  const requestId = synthRequestSeq;

  // Always silence whatever was playing before (even when Khaby Lame arrives)
  stopRedCarpetJingle();
  blockedPendingProfile = null;

  if (!profile || profile.category === 'silent') {
    return 'silent';
  }

  const ctx = getAudioContext();
  if (!ctx) {
    return 'unsupported';
  }

  if (ctx.state === 'running') {
    startSynthSession(ctx, profile, creatureName, options?.onEnded);
    options?.onStarted?.();
    return 'playing';
  }

  // Suspended: try resuming immediately (succeeds inside a user gesture)
  blockedPendingProfile = { profile, creatureName };
  ctx.resume()
    .then(() => {
      if (requestId !== synthRequestSeq) return;
      if (ctx.state === 'running') {
        blockedPendingProfile = null;
        startSynthSession(ctx, profile, creatureName, options?.onEnded);
        options?.onStarted?.();
      } else {
        options?.onBlocked?.();
      }
    })
    .catch(() => {
      if (requestId !== synthRequestSeq) return;
      options?.onBlocked?.();
    });

  // Fallback check if browser silently leaves resume() pending without user gesture
  window.setTimeout(() => {
    if (requestId !== synthRequestSeq) return;
    if (ctx.state !== 'running' && blockedPendingProfile?.profile.presetId === profile.presetId) {
      options?.onBlocked?.();
    }
  }, 180);

  return 'blocked';
}

/** Resume AudioContext on a user gesture and replay any blocked Red Carpet arrival jingle. */
export async function resumeAndPlayPendingRedCarpetJingle(options?: {
  onEnded?: () => void;
}): Promise<boolean> {
  const ok = await unlockRedCarpetAudio();
  if (!ok) return false;
  if (!blockedPendingProfile) return true;
  const pending = blockedPendingProfile;
  blockedPendingProfile = null;
  playRedCarpetJingle(pending.profile, pending.creatureName, options);
  return true;
}

export function hasBlockedRedCarpetJingle(): boolean {
  return Boolean(blockedPendingProfile);
}
