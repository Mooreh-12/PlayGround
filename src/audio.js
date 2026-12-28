// Lekki syntezator efektów dźwiękowych oparty na Web Audio API.
// Nie wymaga żadnych plików audio — wszystko powstaje proceduralnie.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.24;
    this.noiseBuffer = null;
  }

  setEnabled(v) {
    this.enabled = !!v;
    if (this.enabled) this.unlock();
    if (this.master) this.master.gain.value = this.enabled ? this.volume : 0;
  }

  unlock() {
    if (!this.enabled) return;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch { /* audio niedostępne */ }
  }

  tone({ freq = 440, end = null, type = 'sine', dur = 0.18, vol = 0.5, delay = 0, attack = 0.006, curve = 'exp' }) {
    if (!this.enabled) return;
    this.unlock();
    if (!this.ctx) return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (end != null) {
        if (curve === 'exp') osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), t0 + dur);
        else osc.frequency.linearRampToValueAtTime(Math.max(20, end), t0 + dur);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch { /* ignore */ }
  }

  noise({ dur = 0.2, vol = 0.4, delay = 0, freq = 900, q = 0.8, type = 'lowpass', endFreq = null }) {
    if (!this.enabled) return;
    this.unlock();
    if (!this.ctx) return;
    try {
      if (!this.noiseBuffer) {
        const len = Math.floor(this.ctx.sampleRate * 1.2);
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      const t0 = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.setValueAtTime(freq, t0);
      if (endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + dur);
      filter.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter).connect(g).connect(this.master);
      src.start(t0);
      src.stop(t0 + dur + 0.03);
    } catch { /* ignore */ }
  }

  ui() { this.tone({ freq: 620, end: 760, type: 'triangle', dur: 0.07, vol: 0.22 }); }
  open() { this.tone({ freq: 330, end: 520, type: 'triangle', dur: 0.14, vol: 0.3 }); this.tone({ freq: 660, end: 880, type: 'sine', dur: 0.12, vol: 0.16, delay: 0.05 }); }
  close() { this.tone({ freq: 480, end: 300, type: 'triangle', dur: 0.12, vol: 0.24 }); }
  error() { this.tone({ freq: 170, end: 110, type: 'sawtooth', dur: 0.18, vol: 0.24 }); }
  attack() {
    this.noise({ dur: 0.12, vol: 0.3, freq: 1800, endFreq: 500, type: 'bandpass', q: 1.3 });
    this.tone({ freq: 190, end: 90, type: 'triangle', dur: 0.1, vol: 0.32 });
  }
  hit() {
    this.tone({ freq: 150, end: 55, type: 'square', dur: 0.11, vol: 0.22 });
    this.noise({ dur: 0.08, vol: 0.38, freq: 600, endFreq: 180, type: 'lowpass' });
  }
  crit() {
    this.hit();
    this.tone({ freq: 900, end: 1400, type: 'triangle', dur: 0.12, vol: 0.28, delay: 0.02 });
  }
  fire() {
    this.noise({ dur: 0.35, vol: 0.4, freq: 1400, endFreq: 240, type: 'lowpass' });
    this.tone({ freq: 260, end: 110, type: 'sawtooth', dur: 0.28, vol: 0.14 });
  }
  ice() {
    this.tone({ freq: 1300, end: 620, type: 'sine', dur: 0.28, vol: 0.3 });
    this.tone({ freq: 1900, end: 900, type: 'triangle', dur: 0.22, vol: 0.18, delay: 0.03 });
    this.noise({ dur: 0.18, vol: 0.2, freq: 3800, type: 'highpass' });
  }
  lightning() {
    this.noise({ dur: 0.18, vol: 0.55, freq: 2800, endFreq: 240, type: 'bandpass', q: 0.7 });
    this.tone({ freq: 90, end: 45, type: 'sawtooth', dur: 0.26, vol: 0.3 });
    this.tone({ freq: 1700, end: 420, type: 'square', dur: 0.1, vol: 0.1, delay: 0.02 });
  }
  slash() {
    this.noise({ dur: 0.2, vol: 0.42, freq: 3200, endFreq: 700, type: 'bandpass', q: 1.6 });
    this.tone({ freq: 520, end: 190, type: 'sawtooth', dur: 0.16, vol: 0.16 });
  }
  arrow() {
    this.tone({ freq: 1250, end: 420, type: 'triangle', dur: 0.11, vol: 0.2 });
    this.noise({ dur: 0.16, vol: 0.18, freq: 3800, endFreq: 1700, type: 'highpass' });
  }
  heal() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.32, vol: 0.2, delay: i * 0.07 }));
  }
  buff() {
    [196, 261, 329, 392].forEach((f, i) => this.tone({ freq: f, end: f * 1.5, type: 'sawtooth', dur: 0.3, vol: 0.12, delay: i * 0.05 }));
  }
  levelUp() {
    [392, 523, 659, 784, 1046, 1318].forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', dur: 0.5, vol: 0.28, delay: i * 0.09 });
      this.tone({ freq: f * 2, type: 'sine', dur: 0.35, vol: 0.1, delay: i * 0.09 + 0.02 });
    });
  }
  coin() {
    this.tone({ freq: 1318, end: 1568, type: 'triangle', dur: 0.08, vol: 0.22 });
    this.tone({ freq: 1760, type: 'triangle', dur: 0.12, vol: 0.18, delay: 0.06 });
  }
  loot() {
    this.tone({ freq: 880, end: 1320, type: 'triangle', dur: 0.12, vol: 0.22 });
  }
  bite() {
    this.tone({ freq: 740, end: 980, type: 'sine', dur: 0.1, vol: 0.36 });
    this.tone({ freq: 980, end: 740, type: 'sine', dur: 0.1, vol: 0.3, delay: 0.1 });
  }
  splash() {
    this.noise({ dur: 0.35, vol: 0.3, freq: 1300, endFreq: 320, type: 'bandpass', q: 0.7 });
  }
  catchFish() {
    [523, 659, 880, 1174].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.26, vol: 0.25, delay: i * 0.08 }));
  }
  quest() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.38, vol: 0.24, delay: i * 0.1 }));
    this.tone({ freq: 1568, type: 'sine', dur: 0.8, vol: 0.16, delay: 0.34 });
  }
  death() {
    [330, 277, 220, 165, 110].forEach((f, i) => this.tone({ freq: f, end: f * 0.86, type: 'sawtooth', dur: 0.5, vol: 0.16, delay: i * 0.16 }));
  }
  admin() {
    this.tone({ freq: 220, end: 440, type: 'triangle', dur: 0.16, vol: 0.2 });
    this.tone({ freq: 660, type: 'triangle', dur: 0.2, vol: 0.18, delay: 0.11 });
  }
  broadcast() {
    [659, 880, 1318].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.4, vol: 0.24, delay: i * 0.13 }));
  }
}

export const sound = new SoundEngine();
