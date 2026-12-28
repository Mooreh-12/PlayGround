// Procedural WebAudio: subtle generative score + compact sound effects.
const SCALES = {
  landing: [0, 3, 5, 7, 10, 12, 15],
  meadow: [0, 2, 4, 7, 9, 12, 14, 16],
  forest: [0, 3, 5, 7, 10, 12, 15, 17],
  ash: [0, 1, 5, 7, 8, 12, 13, 15],
  frost: [0, 3, 5, 7, 10, 12, 14, 15],
};
const ROOTS = { landing: 220, meadow: 196, forest: 164.8, ash: 146.8, frost: 174.6 };
const PENT = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.muted = false;
    this.biome = 'landing';
    this.nextNote = 0;
    this.step = 0;
    this.noise = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.6;
      this.sfxGain.connect(this.master);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.22;
      const delay = this.ctx.createDelay(1.2);
      delay.delayTime.value = 0.42;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.32;
      this.musicGain.connect(this.master);
      this.musicGain.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(this.master);
      // noise buffer
      const len = this.ctx.sampleRate * 0.6;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.nextNote = this.ctx.currentTime + 0.2;
    } catch { this.ctx = null; }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.05);
  }

  setBiome(b) {
    this.biome = SCALES[b] ? b : 'meadow';
    this.step = 0;
  }

  tone({ freq = 440, type = 'sine', dur = 0.18, vol = 0.2, slide = 0, delay = 0, dest = null }) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(dest || this.sfxGain);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  noiseBurst({ dur = 0.2, vol = 0.2, freq = 900, q = 0.8, delay = 0, sweep = 0 }) {
    if (!this.ctx || this.muted || !this.noise) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, t);
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(80, freq + sweep), t + dur);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  tick() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    if (this.nextNote > now + 0.3) return;
    const scale = SCALES[this.biome] || SCALES.meadow;
    const root = ROOTS[this.biome] || 220;
    // sparse melody
    const seq = [0, 2, 4, 3, 5, 4, 2, 1, 0, 3, 5, 6, 4, 2];
    const deg = seq[this.step % seq.length];
    const semis = scale[deg % scale.length] + 12 * Math.floor(deg / scale.length);
    const freq = root * Math.pow(2, semis / 12) * (this.step % 8 === 7 ? 2 : 1);
    const bar = Math.floor(this.step / 8) % 4;
    const chords = [[0, 7, 12], [0, 5, 12], [-2, 5, 10], [0, 7, 15]];
    if (this.step % 8 === 0) {
      for (const c of chords[bar]) {
        this.tone({ freq: root * Math.pow(2, c / 12) * 0.5, type: 'sine', dur: 3.6, vol: 0.10, dest: this.musicGain });
      }
    }
    if (this.step % 2 === 0 || this.step % 7 === 3) {
      this.tone({ freq, type: 'triangle', dur: 0.9, vol: 0.09, dest: this.musicGain });
      this.tone({ freq: freq * 2, type: 'sine', dur: 0.55, vol: 0.035, dest: this.musicGain, delay: 0.02 });
    }
    this.step++;
    this.nextNote = now + (this.step % 4 === 0 ? 1.05 : 0.52);
  }

  // ── effects ─────────────────────────────────────────────────────
  click() { this.tone({ freq: 660, type: 'triangle', dur: 0.07, vol: 0.12, slide: 120 }); }
  open() { this.tone({ freq: 392, type: 'sine', dur: 0.14, vol: 0.14, slide: 196 }); }
  close() { this.tone({ freq: 520, type: 'sine', dur: 0.12, vol: 0.1, slide: -160 }); }
  error() { this.tone({ freq: 190, type: 'square', dur: 0.12, vol: 0.08 }); this.tone({ freq: 150, type: 'square', dur: 0.16, vol: 0.07, delay: 0.1 }); }
  swing() { this.noiseBurst({ dur: 0.16, vol: 0.24, freq: 1500, q: 1.2, sweep: -900 }); }
  arrow() { this.tone({ freq: 920, type: 'triangle', dur: 0.1, vol: 0.1, slide: -520 }); this.noiseBurst({ dur: 0.1, vol: 0.1, freq: 2800, q: 1.5 }); }
  fire() { this.noiseBurst({ dur: 0.32, vol: 0.24, freq: 480, q: 0.7, sweep: -260 }); this.tone({ freq: 180, type: 'sawtooth', dur: 0.28, vol: 0.08, slide: -90 }); }
  ice() { this.tone({ freq: 1480, type: 'sine', dur: 0.22, vol: 0.12, slide: 500 }); this.tone({ freq: 1980, type: 'triangle', dur: 0.18, vol: 0.07, delay: 0.04 }); }
  hit() { this.noiseBurst({ dur: 0.1, vol: 0.22, freq: 600, q: 0.8, sweep: -300 }); this.tone({ freq: 150, type: 'triangle', dur: 0.12, vol: 0.16, slide: -60 }); }
  crit() { this.hit(); this.tone({ freq: 880, type: 'triangle', dur: 0.16, vol: 0.14, slide: 360 }); }
  hurt() { this.tone({ freq: 220, type: 'sawtooth', dur: 0.16, vol: 0.11, slide: -90 }); }
  whoosh() { this.noiseBurst({ dur: 0.28, vol: 0.24, freq: 900, q: 0.6, sweep: 1300 }); }
  heal() { [523, 659, 784].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.3, vol: 0.1, delay: i * 0.07 })); }
  coin() { this.tone({ freq: 1318, type: 'triangle', dur: 0.08, vol: 0.1 }); this.tone({ freq: 1760, type: 'triangle', dur: 0.16, vol: 0.09, delay: 0.06 }); }
  pickup() { this.tone({ freq: 784, type: 'triangle', dur: 0.09, vol: 0.11 }); this.tone({ freq: 1046, type: 'triangle', dur: 0.12, vol: 0.1, delay: 0.06 }); }
  accept() { [392, 523, 659].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.2, vol: 0.12, delay: i * 0.08 })); }
  quest() { [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.42, vol: 0.13, delay: i * 0.095 })); }
  levelup() { [392, 523, 659, 784, 1046, 1318, 1568].forEach((f, i) => { this.tone({ freq: f, type: 'triangle', dur: 0.55, vol: 0.14, delay: i * 0.085 }); this.tone({ freq: f * 2, type: 'sine', dur: 0.4, vol: 0.05, delay: i * 0.085 }); }); this.noiseBurst({ dur: 0.7, vol: 0.08, freq: 3200, q: 0.5, delay: 0.2 }); }
  death() { [392, 329, 261, 196].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.7, vol: 0.15, delay: i * 0.18 })); }
  travel() { this.noiseBurst({ dur: 0.7, vol: 0.22, freq: 500, q: 0.5, sweep: 2200 }); [392, 587, 880].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.7, vol: 0.1, delay: i * 0.1 })); }
  boss() { this.tone({ freq: 92, type: 'sawtooth', dur: 0.8, vol: 0.2, slide: -25 }); this.noiseBurst({ dur: 0.7, vol: 0.16, freq: 240, q: 0.6, sweep: -80 }); }
}
