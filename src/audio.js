// Tiny procedural sound engine (Web Audio, no samples). Unlocks on first gesture.
export class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.lastPickup = 0;
    this.lastTick = 0;
  }

  unlock() {
    if (!this.enabled) return;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.55;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch { /* audio is optional */ }
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.55 : 0, this.ctx.currentTime, 0.02);
    }
  }

  suspend() { try { this.ctx?.suspend(); } catch { /* ignore */ } }
  resume() { try { if (this.enabled) this.ctx?.resume(); } catch { /* ignore */ } }

  tone(freq, dur, { type = 'sine', gain = 0.05, slideTo = null, delay = 0 } = {}) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  pickup(kind = 0) {
    const now = performance.now();
    if (now - this.lastPickup < 65) return;
    this.lastPickup = now;
    const base = kind === 1 ? 330 : kind === 2 ? 760 : 480;
    const f = base + Math.random() * 160;
    this.tone(f, 0.075, { type: 'triangle', gain: kind === 2 ? 0.038 : 0.028, slideTo: f * 1.55 });
    if (kind === 2) this.tone(f * 2, 0.11, { type: 'sine', gain: 0.024, delay: 0.04 });
  }

  deposit() {
    const now = performance.now();
    if (now - this.lastTick < 110) return;
    this.lastTick = now;
    const f = 190 + Math.random() * 40;
    this.tone(f, 0.055, { type: 'square', gain: 0.022, slideTo: f * 0.7 });
    this.tone(920, 0.035, { type: 'triangle', gain: 0.018, delay: 0.035 });
  }

  coin() {
    this.tone(988, 0.09, { type: 'triangle', gain: 0.04 });
    this.tone(1319, 0.16, { type: 'triangle', gain: 0.035, delay: 0.065 });
  }

  buy() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.14, { type: 'triangle', gain: 0.05, delay: i * 0.065 });
    });
  }

  denied() {
    this.tone(150, 0.11, { type: 'sawtooth', gain: 0.028 });
    this.tone(118, 0.13, { type: 'sawtooth', gain: 0.022, delay: 0.09 });
  }

  whoosh() {
    this.tone(360, 0.28, { type: 'sine', gain: 0.035, slideTo: 720 });
    this.tone(720, 0.25, { type: 'triangle', gain: 0.022, slideTo: 480, delay: 0.12 });
  }

  levelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.17, { type: 'triangle', gain: 0.05, delay: i * 0.075 });
    });
    this.tone(1318.5, 0.34, { type: 'sine', gain: 0.04, delay: 0.3 });
  }

  fanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
      this.tone(f, 0.3, { type: 'triangle', gain: 0.06, delay: i * 0.1 });
    });
  }
}
