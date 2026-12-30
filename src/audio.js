// Fully procedural audio: a quiet generated score, ocean/wind bed and punchy synthesized SFX.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.started = false;
    this.nextNote = 0;
    this.noteIndex = 0;
    this.timer = null;
    this.intensity = 0;
    this.musicTimer = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      this.ctx = new Ctx();
    } catch {
      return;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.85;
    this.master.connect(this.ctx.destination);
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.62;
    this.sfxBus.connect(this.master);
    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = 0.3;
    this.musicBus.connect(this.master);
    this.ambBus = this.ctx.createGain();
    this.ambBus.gain.value = 0.2;
    this.ambBus.connect(this.master);
    this.startAmbience();
    this.startMusic();
    this.ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.08);
    }
  }

  noiseBuffer(seconds = 1.2) {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.2 + white * 0.18;
    }
    return buf;
  }

  startAmbience() {
    const ctx = this.ctx;
    // Ocean wash: filtered noise with a slow, breathing gain.
    const sea = ctx.createBufferSource();
    sea.buffer = this.noiseBuffer(4);
    sea.loop = true;
    const seaFilter = ctx.createBiquadFilter();
    seaFilter.type = 'lowpass';
    seaFilter.frequency.value = 480;
    const seaGain = ctx.createGain();
    seaGain.gain.value = 0.16;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.09;
    lfo.connect(lfoGain).connect(seaGain.gain);
    sea.connect(seaFilter).connect(seaGain).connect(this.ambBus);
    sea.start();
    lfo.start();

    // Warm, slow-moving pad.
    const chord = [110, 164.81, 220, 277.18];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? 'triangle' : 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 5;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340 + i * 60;
      filter.Q.value = 0.7;
      const gain = ctx.createGain();
      gain.gain.value = 0.055 / (1 + i * 0.28);
      const trem = ctx.createOscillator();
      trem.frequency.value = 0.05 + i * 0.017;
      const tremGain = ctx.createGain();
      tremGain.gain.value = 0.022;
      trem.connect(tremGain).connect(gain.gain);
      trem.start();
      osc.connect(filter).connect(gain).connect(this.musicBus);
      osc.start();
    });
  }

  startMusic() {
    // Gentle pentatonic plucks, scheduled slightly ahead of the audio clock.
    const scale = [0, 3, 5, 7, 10, 12, 15, 12, 10, 7, 5, 3];
    const roots = [220, 196, 261.63, 174.61];
    this.noteIndex = 0;
    this.nextNote = this.ctx.currentTime + 1.2;
    const schedule = () => {
      if (!this.ctx) return;
      while (this.nextNote < this.ctx.currentTime + 0.8) {
        const bar = Math.floor(this.noteIndex / 6) % roots.length;
        const step = this.noteIndex % 6;
        const base = roots[bar];
        const semi = scale[(this.noteIndex * 5 + bar * 2) % scale.length];
        if (step !== 3 || bar % 2 === 0) {
          this.pluck(base * Math.pow(2, semi / 12), this.nextNote, 0.085 + this.intensity * 0.025);
        }
        if (this.noteIndex % 12 === 0) this.pluck(base * 0.5, this.nextNote, 0.11, 2.4);
        this.nextNote += 0.68 - this.intensity * 0.08;
        this.noteIndex++;
      }
    };
    this.timer = setInterval(schedule, 180);
  }

  pluck(freq, when, vol = 0.1, dur = 1.4) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2.002;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, when);
    filter.frequency.exponentialRampToValueAtTime(420, when + dur);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(vol, when + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(this.musicBus);
    osc.start(when);
    osc2.start(when);
    osc.stop(when + dur + 0.05);
    osc2.stop(when + dur + 0.05);
  }

  tone(freq, dur, { type = 'sine', vol = 0.3, when = 0, slide = null, attack = 0.005, bus = null } = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(bus || this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  noise(dur, { freq = 900, q = 0.8, vol = 0.35, type = 'bandpass', when = 0, slide = null } = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(Math.max(0.2, dur + 0.1));
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t);
    if (slide) filter.frequency.exponentialRampToValueAtTime(slide, t + dur);
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(gain).connect(this.sfxBus);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  play(name, opts = {}) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    switch (name) {
      case 'ui':
        this.tone(620, 0.06, { type: 'triangle', vol: 0.12 });
        break;
      case 'uiOpen':
        this.tone(392, 0.1, { type: 'triangle', vol: 0.13 });
        this.tone(587, 0.12, { type: 'triangle', vol: 0.1, when: 0.05 });
        break;
      case 'uiClose':
        this.tone(440, 0.09, { type: 'triangle', vol: 0.11, slide: 300 });
        break;
      case 'swing':
        this.noise(0.16, { freq: 1500, slide: 500, q: 1.1, vol: 0.22 + (opts.power || 0) * 0.1 });
        break;
      case 'hit':
        this.tone(150, 0.11, { type: 'square', vol: 0.24, slide: 62 });
        this.noise(0.1, { freq: 700, q: 0.6, vol: 0.3 });
        break;
      case 'break':
        this.noise(0.3, { freq: 950, slide: 240, q: 0.5, vol: 0.42, type: 'lowpass' });
        this.tone(110, 0.22, { type: 'sawtooth', vol: 0.16, slide: 45 });
        break;
      case 'breakBig':
        this.noise(0.55, { freq: 500, slide: 110, q: 0.4, vol: 0.55, type: 'lowpass' });
        this.tone(82, 0.45, { type: 'sawtooth', vol: 0.25, slide: 30 });
        break;
      case 'pickup':
        this.tone(880 + (opts.pitch || 0) * 70, 0.08, { type: 'triangle', vol: 0.13, slide: 1320 + (opts.pitch || 0) * 70 });
        break;
      case 'hurt':
        this.tone(220, 0.22, { type: 'sawtooth', vol: 0.25, slide: 88 });
        this.noise(0.16, { freq: 350, q: 0.7, vol: 0.2, type: 'lowpass' });
        break;
      case 'dodge':
        this.noise(0.22, { freq: 600, slide: 1900, q: 0.9, vol: 0.22 });
        break;
      case 'heal':
        this.tone(523, 0.2, { type: 'sine', vol: 0.18 });
        this.tone(659, 0.24, { type: 'sine', vol: 0.15, when: 0.08 });
        this.tone(784, 0.3, { type: 'sine', vol: 0.13, when: 0.16 });
        break;
      case 'levelup':
        [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.42, { type: 'triangle', vol: 0.2, when: i * 0.09 }));
        this.noise(0.7, { freq: 3200, q: 0.5, vol: 0.06, when: 0.1 });
        break;
      case 'quest':
        [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 0.55, { type: 'sine', vol: 0.16, when: i * 0.12 }));
        break;
      case 'explosion':
        this.noise(0.65, { freq: 380, slide: 60, q: 0.4, vol: 0.65, type: 'lowpass' });
        this.tone(70, 0.5, { type: 'sine', vol: 0.5, slide: 28 });
        break;
      case 'zombie':
        this.tone(105 + Math.random() * 22, 0.55, { type: 'sawtooth', vol: 0.1, slide: 74, attack: 0.12 });
        this.noise(0.5, { freq: 240, q: 1.7, vol: 0.09, type: 'bandpass' });
        break;
      case 'roar':
        this.tone(72, 1.1, { type: 'sawtooth', vol: 0.36, slide: 42, attack: 0.1 });
        this.tone(108, 1.0, { type: 'square', vol: 0.16, slide: 56, attack: 0.14 });
        this.noise(1.0, { freq: 260, q: 0.7, vol: 0.3, type: 'lowpass' });
        break;
      case 'tower':
        [261.63, 329.63, 392, 523.25, 659.25].forEach((f, i) => this.tone(f, 1.2, { type: 'triangle', vol: 0.18, when: i * 0.13 }));
        this.noise(0.9, { freq: 1800, q: 0.4, vol: 0.08, when: 0.2 });
        break;
      case 'campfire':
        this.noise(0.6, { freq: 700, slide: 1600, q: 0.5, vol: 0.24 });
        break;
      case 'hurtPlayer':
        this.tone(180, 0.25, { type: 'square', vol: 0.22, slide: 70 });
        this.noise(0.18, { freq: 420, q: 0.6, vol: 0.24, type: 'lowpass' });
        break;
      case 'barrier':
        this.tone(90, 0.5, { type: 'sawtooth', vol: 0.22, slide: 150 });
        this.tone(300, 0.4, { type: 'sine', vol: 0.12, slide: 180, when: 0.1 });
        break;
      case 'splash':
        this.noise(0.35, { freq: 1200, slide: 600, q: 0.5, vol: 0.18 });
        break;
      default:
        this.tone(500, 0.08, { type: 'triangle', vol: 0.12 });
    }
  }
}
