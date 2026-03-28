// Web Audio API sound effects & music – themed for Historical and Fiction

let audioCtx: AudioContext | null = null;
let currentMusic: { nodes: AudioScheduledSourceNode[]; gain: GainNode } | null = null;

const getCtx = (): AudioContext => {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
};

/** Stop any currently playing music with optional fade */
export const stopMusic = (fadeDuration = 0.5) => {
  if (!currentMusic || !audioCtx) return;
  const now = audioCtx.currentTime;
  currentMusic.gain.gain.setValueAtTime(currentMusic.gain.gain.value, now);
  currentMusic.gain.gain.linearRampToValueAtTime(0, now + fadeDuration);
  const nodes = currentMusic.nodes;
  setTimeout(() => {
    nodes.forEach((n) => { try { n.stop(); } catch {} });
  }, fadeDuration * 1000 + 50);
  currentMusic = null;
};

/**
 * Historical music: Golden Brown style – harpsichord-like waltz in 3/4
 * Plays for `duration` seconds then fades out over the last 1.5s
 */
export const playGoldenBrownMusic = (duration = 5) => {
  stopMusic(0.3);
  const ctx = getCtx();
  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.15, now);
  // Fade out last 1.5s
  masterGain.gain.setValueAtTime(0.15, now + duration - 1.5);
  masterGain.gain.linearRampToValueAtTime(0, now + duration);
  masterGain.connect(ctx.destination);

  const nodes: AudioScheduledSourceNode[] = [];

  // Waltz tempo ~180bpm in 3/4 = beat every 0.333s, bar = 1s
  const beatDur = 0.333;
  // Golden Brown chord progression: Em → G → D → C (waltz feel)
  const chords = [
    [329.63, 392.00, 493.88], // Em (E4, G4, B4)
    [392.00, 493.88, 587.33], // G  (G4, B4, D5)
    [293.66, 369.99, 440.00], // D  (D4, F#4, A4)
    [261.63, 329.63, 392.00], // C  (C4, E4, G4)
  ];

  // Harpsichord-like: plucked square wave with fast decay
  const playNote = (freq: number, time: number, vol = 0.12) => {
    const osc = ctx.createOscillator();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, time);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(vol * 0.15, time + beatDur * 0.8);
    g.gain.linearRampToValueAtTime(0, time + beatDur * 0.95);
    // Slight detune for warmth
    osc.detune.setValueAtTime(Math.random() * 6 - 3, time);
    osc.connect(g).connect(masterGain);
    osc.start(time);
    osc.stop(time + beatDur);
    nodes.push(osc);
  };

  // Bass note (lower octave, beat 1 emphasis)
  const playBass = (freq: number, time: number) => {
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq / 2, time);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.1, time);
    g.gain.exponentialRampToValueAtTime(0.01, time + beatDur * 2.5);
    g.gain.linearRampToValueAtTime(0, time + beatDur * 2.8);
    osc.connect(g).connect(masterGain);
    osc.start(time);
    osc.stop(time + beatDur * 3);
    nodes.push(osc);
  };

  let t = now;
  while (t < now + duration) {
    for (const chord of chords) {
      if (t >= now + duration) break;
      // Beat 1: bass + full chord
      playBass(chord[0], t);
      chord.forEach((f) => playNote(f, t, 0.1));
      // Beats 2 & 3: lighter chord stabs
      if (t + beatDur < now + duration)
        chord.slice(1).forEach((f) => playNote(f, t + beatDur, 0.06));
      if (t + beatDur * 2 < now + duration)
        chord.slice(1).forEach((f) => playNote(f, t + beatDur * 2, 0.06));
      t += beatDur * 3; // 1 bar
    }
  }

  currentMusic = { nodes, gain: masterGain };
  setTimeout(() => stopMusic(0), duration * 1000 + 200);
};

/**
 * Fiction music: Dorian Concept style – electronic/glitchy arpeggios
 * Plays for `duration` seconds then fades out
 */
export const playDorianConceptMusic = (duration = 5) => {
  stopMusic(0.3);
  const ctx = getCtx();
  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.14, now);
  masterGain.gain.setValueAtTime(0.14, now + duration - 1.5);
  masterGain.gain.linearRampToValueAtTime(0, now + duration);
  masterGain.connect(ctx.destination);

  const nodes: AudioScheduledSourceNode[] = [];

  // Glitchy arpeggio notes (Dorian mode: D E F G A B C)
  const noteFreqs = [293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33];
  const stepDur = 0.1; // fast 16th-note arpeggios

  // Wobble filter for electronic feel
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.setValueAtTime(8, now);
  // LFO-like filter sweep
  const lfoSpeed = 2; // Hz
  const steps = Math.floor(duration / 0.05);
  for (let i = 0; i < steps; i++) {
    const time = now + i * 0.05;
    const lfo = Math.sin(2 * Math.PI * lfoSpeed * i * 0.05);
    filter.frequency.setValueAtTime(1200 + lfo * 800, time);
  }
  filter.connect(masterGain);

  let t = now;
  let noteIdx = 0;
  while (t < now + duration) {
    // Glitchy pattern: sometimes skip, sometimes double
    const skip = Math.random() < 0.15;
    if (!skip) {
      const freq = noteFreqs[noteIdx % noteFreqs.length];
      const osc = ctx.createOscillator();
      // Alternate waveforms for texture
      osc.type = noteIdx % 3 === 0 ? "sawtooth" : noteIdx % 3 === 1 ? "square" : "triangle";
      osc.frequency.setValueAtTime(freq, t);
      // Random pitch glitch
      if (Math.random() < 0.2) {
        osc.frequency.setValueAtTime(freq * 1.5, t + stepDur * 0.5);
        osc.frequency.setValueAtTime(freq, t + stepDur * 0.7);
      }
      osc.detune.setValueAtTime(Math.random() * 20 - 10, t);

      const g = ctx.createGain();
      const vol = 0.08 + Math.random() * 0.04;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 0.9);

      osc.connect(g).connect(filter);
      osc.start(t);
      osc.stop(t + stepDur);
      nodes.push(osc);
    }
    // Vary step timing for groove
    t += stepDur * (0.8 + Math.random() * 0.4);
    noteIdx++;
  }

  // Sub bass drone
  const sub = ctx.createOscillator();
  sub.type = "sine";
  sub.frequency.setValueAtTime(73.42, now); // D2
  const subG = ctx.createGain();
  subG.gain.setValueAtTime(0.08, now);
  subG.gain.setValueAtTime(0.08, now + duration - 1.5);
  subG.gain.linearRampToValueAtTime(0, now + duration);
  sub.connect(subG).connect(masterGain);
  sub.start(now);
  sub.stop(now + duration);
  nodes.push(sub);

  currentMusic = { nodes, gain: masterGain };
  setTimeout(() => stopMusic(0), duration * 1000 + 200);
};

/** Historical: parchment rustle / quill scratch */
export const playParchmentSfx = () => {
  const ctx = getCtx();
  const now = ctx.currentTime;
  const duration = 0.35;

  // Noise source for crinkle texture
  const bufferSize = ctx.sampleRate * duration;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.4;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  // Bandpass filter → papery texture
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(3200, now);
  bp.Q.setValueAtTime(1.5, now);

  // Highpass to thin it out
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(800, now);

  // Envelope
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.1);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(bp).connect(hp).connect(gain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + duration);
};

/** Fiction: magical shimmer / sparkle */
export const playMagicShimmerSfx = () => {
  const ctx = getCtx();
  const now = ctx.currentTime;
  const duration = 0.5;

  // Layer 1: rising sine sweep
  const osc1 = ctx.createOscillator();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(600, now);
  osc1.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.7);
  osc1.frequency.exponentialRampToValueAtTime(1800, now + duration);

  const g1 = ctx.createGain();
  g1.gain.setValueAtTime(0, now);
  g1.gain.linearRampToValueAtTime(0.12, now + 0.05);
  g1.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc1.connect(g1).connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + duration);

  // Layer 2: harmonic twinkle
  const osc2 = ctx.createOscillator();
  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(1200, now);
  osc2.frequency.exponentialRampToValueAtTime(3600, now + duration * 0.5);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0, now);
  g2.gain.linearRampToValueAtTime(0.08, now + 0.03);
  g2.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.6);

  osc2.connect(g2).connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + duration);

  // Layer 3: noise sparkle
  const bufSize = ctx.sampleRate * duration * 0.4;
  const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) {
    nd[i] = (Math.random() * 2 - 1) * 0.15;
  }

  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = noiseBuf;

  const hpf = ctx.createBiquadFilter();
  hpf.type = "highpass";
  hpf.frequency.setValueAtTime(6000, now);

  const g3 = ctx.createGain();
  g3.gain.setValueAtTime(0.06, now);
  g3.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.4);

  noiseSrc.connect(hpf).connect(g3).connect(ctx.destination);
  noiseSrc.start(now);
  noiseSrc.stop(now + duration * 0.4);
};

/** Fiction button: sword clang */
export const playSwordClangSfx = () => {
  const ctx = getCtx();
  const now = ctx.currentTime;

  // Metallic hit: high-freq sine with fast decay
  const osc = ctx.createOscillator();
  osc.type = "square";
  osc.frequency.setValueAtTime(1800, now);
  osc.frequency.exponentialRampToValueAtTime(400, now + 0.15);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.15, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
};

/** Historical button: quill scratch */
export const playQuillScratchSfx = () => {
  const ctx = getCtx();
  const now = ctx.currentTime;
  const dur = 0.15;

  const bufSize = ctx.sampleRate * dur;
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) {
    d[i] = (Math.random() * 2 - 1) * 0.3;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(5000, now);
  bp.Q.setValueAtTime(3, now);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.12, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + dur);

  src.connect(bp).connect(g).connect(ctx.destination);
  src.start(now);
  src.stop(now + dur);
};
