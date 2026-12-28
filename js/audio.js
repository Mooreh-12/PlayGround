// Delikatne dźwięki generowane przez WebAudio (bez plików zewnętrznych)
export class Sfx {
  constructor(enabled = true) {
    this.enabled = enabled;
    this.ctx = null;
    this.master = null;
  }

  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) this.unlock();
  }

  tone(freq, start, dur, type = 'sine', vol = 0.06, endFreq = null) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime + start;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g).connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  catchFish(rarity = 1, golden = false) {
    if (!this.enabled) return;
    this.unlock();
    const base = [0, 392, 440, 523, 587][rarity] || 440;
    this.tone(base, 0, 0.13, 'triangle', 0.055);
    this.tone(base * 1.5, 0.06, 0.16, 'sine', 0.045);
    if (golden) {
      [1046, 1318, 1568, 2093].forEach((f, i) => this.tone(f, 0.08 + i * 0.06, 0.24, 'sine', 0.04));
    } else if (rarity >= 3) {
      this.tone(base * 2, 0.12, 0.25, 'sine', 0.04);
      this.tone(base * 2.5, 0.2, 0.3, 'sine', 0.032);
    }
  }

  pull() {
    if (!this.enabled || !this.ctx) return;
    this.tone(540, 0, 0.045, 'sine', 0.018, 760);
  }

  upgrade() {
    if (!this.enabled) return;
    this.unlock();
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, i * 0.055, 0.16, 'triangle', 0.05));
  }

  quest() {
    if (!this.enabled) return;
    this.unlock();
    [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, i * 0.065, 0.22, 'triangle', 0.05));
  }

  zone() {
    if (!this.enabled) return;
    this.unlock();
    [392, 523, 659, 784].forEach((f, i) => this.tone(f, i * 0.08, 0.3, 'sine', 0.055));
  }

  levelUp() {
    if (!this.enabled) return;
    this.unlock();
    [659, 784, 988, 1318].forEach((f, i) => this.tone(f, i * 0.07, 0.24, 'triangle', 0.045));
  }

  error() {
    if (!this.enabled) return;
    this.unlock();
    this.tone(190, 0, 0.1, 'sine', 0.035, 140);
  }
}
