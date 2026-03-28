// Web Audio API sound effects – themed for Historical (parchment) and Fiction (magic)

let audioCtx: AudioContext | null = null;

const getCtx = (): AudioContext => {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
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
