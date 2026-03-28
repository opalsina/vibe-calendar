// Web Audio API sound effects & real MP3 music – themed for Historical and Fiction

let audioCtx: AudioContext | null = null;
let currentAudio: HTMLAudioElement | null = null;

const getCtx = (): AudioContext => {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
};

/** Stop any currently playing music with optional fade */
export const stopMusic = (fadeDuration = 0.5) => {
  if (!currentAudio) return;
  const audio = currentAudio;
  currentAudio = null;
  if (fadeDuration <= 0) {
    audio.pause();
    return;
  }
  const steps = 20;
  const stepTime = (fadeDuration * 1000) / steps;
  const volStep = audio.volume / steps;
  const interval = setInterval(() => {
    if (audio.volume - volStep <= 0) {
      audio.volume = 0;
      audio.pause();
      clearInterval(interval);
    } else {
      audio.volume -= volStep;
    }
  }, stepTime);
};

/** Play an MP3/M4A file from public/assets, auto-stop after duration with fade */
const playMusicFile = (src: string, duration = 5, fadeOut = 1) => {
  stopMusic(0.3);
  const audio = new Audio(src);
  audio.volume = 0.4;
  currentAudio = audio;
  audio.play().catch(() => {});
  
  // Start fading out before the end
  const fadeStart = (duration - fadeOut) * 1000;
  if (fadeStart > 0) {
    setTimeout(() => {
      if (currentAudio !== audio) return;
      const steps = 20;
      const stepTime = (fadeOut * 1000) / steps;
      const volStep = audio.volume / steps;
      const interval = setInterval(() => {
        if (audio.volume - volStep <= 0) {
          audio.volume = 0;
          audio.pause();
          clearInterval(interval);
          if (currentAudio === audio) currentAudio = null;
        } else {
          audio.volume -= volStep;
        }
      }, stepTime);
    }, fadeStart);
  }
};

/** Historical music: uploaded theme */
export const playGoldenBrownMusic = () => {
  playMusicFile("/assets/historical-theme.m4a", 5, 1);
};

/** Fiction music: uploaded fantasy theme */
export const playDorianConceptMusic = () => {
  playMusicFile("/assets/fiction-theme.m4a", 5, 1);
};

/** Darth Vader: Imperial March – plays continuously until stopped */
export const playImperialMarch = () => {
  stopMusic(0.3);
  const audio = new Audio("/assets/imperial-march.mp3");
  audio.volume = 0.4;
  currentAudio = audio;
  audio.play().catch(() => {});
};

/** Historical: parchment rustle / quill scratch */
export const playParchmentSfx = () => {
  const ctx = getCtx();
  const now = ctx.currentTime;
  const duration = 0.35;

  const bufferSize = ctx.sampleRate * duration;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.4;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(3200, now);
  bp.Q.setValueAtTime(1.5, now);

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(800, now);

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
