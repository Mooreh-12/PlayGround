/* NEONOWY KURIER — syntezator dźwięku (WebAudio, bez plików) */
(function () {
  'use strict';

  const STORAGE_KEY = 'neonowy-kurier-muted-v1';
  const AC = window.AudioContext || window.webkitAudioContext;

  class GameAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.sfxBus = null;
      this.engine = null;
      this.noiseBuffer = null;
      this.muted = false;
      try { this.muted = localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { /* ignore */ }
      this._lastEngine = 0;
    }

    get supported() { return !!AC; }

    unlock() {
      if (!AC) return;
      if (!this.ctx) {
        try {
          this.ctx = new AC();
          this._build();
        } catch (e) { this.ctx = null; return; }
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }

    _build() {
      const ctx = this.ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.78;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 20;
      comp.ratio.value = 5;
      comp.attack.value = 0.004;
      comp.release.value = 0.22;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.master = master;

      const sfx = ctx.createGain();
      sfx.gain.value = 0.9;
      sfx.connect(master);
      this.sfxBus = sfx;

      // 1-sekundowy bufor szumu
      const len = Math.floor(ctx.sampleRate * 1.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      // silnik / wiatr
      const bus = ctx.createGain();
      bus.gain.value = 0;
      bus.connect(master);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 380;
      lp.Q.value = 2.4;
      lp.connect(bus);

      const o1 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.value = 52;
      const g1 = ctx.createGain(); g1.gain.value = 0.2;
      o1.connect(g1); g1.connect(lp); o1.start();

      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.value = 78;
      const g2 = ctx.createGain(); g2.gain.value = 0.24;
      o2.connect(g2); g2.connect(lp); o2.start();

      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.value = 27;
      const gs = ctx.createGain(); gs.gain.value = 0.3;
      sub.connect(gs); gs.connect(bus); sub.start();

      const wind = ctx.createBufferSource();
      wind.buffer = buf;
      wind.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 900;
      bp.Q.value = 0.6;
      const wg = ctx.createGain(); wg.gain.value = 0;
      wind.connect(bp); bp.connect(wg); wg.connect(bus); wind.start();

      this.engine = { bus, lp, o1, o2, sub, bp, wg };
    }

    setMuted(muted) {
      this.muted = !!muted;
      try { localStorage.setItem(STORAGE_KEY, this.muted ? '1' : '0'); } catch (e) { /* ignore */ }
      if (this.master && this.ctx) {
        const t = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(t);
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.78, t, 0.035);
      }
    }

    toggleMuted() {
      this.setMuted(!this.muted);
      if (!this.muted) this.click();
      return this.muted;
    }

    /** Aktualizuje brzmienie silnika. Wywoływane z pętli gry (throttlowane). */
    setEngine({ speed = 0, boost = false, active = false, menu = false } = {}) {
      if (!this.ctx || !this.engine) return;
      const now = this.ctx.currentTime;
      if (now - this._lastEngine < 0.06) return;
      this._lastEngine = now;
      const e = this.engine;
      const sn = Math.max(0, Math.min(1, speed));
      const base = 46 + sn * 46 + (boost ? 21 : 0);
      const tc = 0.08;
      e.o1.frequency.setTargetAtTime(base, now, tc);
      e.o2.frequency.setTargetAtTime(base * 1.503, now, tc);
      e.sub.frequency.setTargetAtTime(base * 0.5, now, tc);
      e.lp.frequency.setTargetAtTime(300 + sn * 720 + (boost ? 760 : 0), now, tc);
      e.bp.frequency.setTargetAtTime(720 + sn * 950 + (boost ? 420 : 0), now, tc);
      const busGain = active ? 0.062 + sn * 0.03 + (boost ? 0.036 : 0) : (menu ? 0.014 : 0.0);
      e.bus.gain.setTargetAtTime(busGain, now, 0.12);
      e.wg.gain.setTargetAtTime(active ? 0.016 + sn * 0.03 + (boost ? 0.034 : 0) : (menu ? 0.007 : 0), now, 0.14);
    }

    // ── pomocnicze ─────────────────────────────────────────
    _tone(freq, dur, { type = 'sine', vol = 0.1, when = 0, slideTo = null, attack = 0.006, bus = null } = {}) {
      if (!this.ctx || this.muted) return;
      const ctx = this.ctx;
      const t = ctx.currentTime + Math.max(0, when);
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(Math.max(20, freq), t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus || this.sfxBus);
      o.start(t); o.stop(t + dur + 0.03);
    }

    _noise(dur, { vol = 0.1, when = 0, type = 'lowpass', freq = 800, q = 0.8, slideTo = null, attack = 0.006 } = {}) {
      if (!this.ctx || this.muted || !this.noiseBuffer) return;
      const ctx = this.ctx;
      const t = ctx.currentTime + Math.max(0, when);
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.setValueAtTime(Math.max(30, freq), t);
      f.Q.value = q;
      if (slideTo) f.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.sfxBus);
      src.start(t); src.stop(t + dur + 0.03);
    }

    // ── SFX ────────────────────────────────────────────────
    click() {
      this._tone(680, 0.055, { type: 'triangle', vol: 0.055, slideTo: 920 });
      this._tone(1380, 0.05, { type: 'sine', vol: 0.03, when: 0.025 });
    }

    start() {
      const notes = [392, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => this._tone(f, 0.2, { type: 'triangle', vol: 0.085, when: i * 0.055 }));
      this._tone(1046.5, 0.42, { type: 'sine', vol: 0.07, when: 0.3 });
      this._noise(0.45, { vol: 0.06, type: 'bandpass', freq: 500, slideTo: 2800, q: 1.1, when: 0.02 });
    }

    pickup(combo = 1) {
      const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31];
      const st = steps[Math.min(steps.length - 1, Math.max(0, combo - 1))];
      const f = 523.25 * Math.pow(2, st / 12);
      this._tone(f, 0.11, { type: 'triangle', vol: 0.085 });
      this._tone(f * 2, 0.15, { type: 'sine', vol: 0.05, when: 0.035 });
      this._tone(f * 1.5, 0.12, { type: 'triangle', vol: 0.03, when: 0.07 });
    }

    shield() {
      [392, 587.33, 880].forEach((f, i) => this._tone(f, 0.24, { type: 'triangle', vol: 0.07, when: i * 0.055 }));
      this._noise(0.3, { vol: 0.045, type: 'bandpass', freq: 1200, slideTo: 3200, q: 1.4 });
    }

    heart() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, 0.2, { type: 'sine', vol: 0.075, when: i * 0.06 }));
      this._tone(261.63, 0.35, { type: 'triangle', vol: 0.05 });
    }

    nearMiss() {
      this._noise(0.2, { vol: 0.075, type: 'bandpass', freq: 1700, slideTo: 480, q: 1.2 });
    }

    boostStart() {
      this._noise(0.36, { vol: 0.08, type: 'bandpass', freq: 420, slideTo: 2400, q: 0.9 });
      this._tone(86, 0.28, { type: 'sawtooth', vol: 0.055, slideTo: 184 });
      this._tone(172, 0.25, { type: 'triangle', vol: 0.045, slideTo: 360, when: 0.02 });
    }

    milestone(level = 1) {
      const root = 523.25 * Math.pow(2, Math.min(2, Math.floor((level - 1) / 3)) / 12);
      [0, 4, 7, 12, 16].forEach((semi, i) => {
        this._tone(root * Math.pow(2, semi / 12), 0.24, { type: 'triangle', vol: 0.08, when: i * 0.075 });
        this._tone(root * 2 * Math.pow(2, semi / 12), 0.2, { type: 'sine', vol: 0.035, when: i * 0.075 + 0.02 });
      });
      this._tone(root / 2, 0.42, { type: 'triangle', vol: 0.07 });
      this._noise(0.5, { vol: 0.035, type: 'highpass', freq: 2600, when: 0.1 });
    }

    hit() {
      this._noise(0.36, { vol: 0.34, type: 'lowpass', freq: 520, slideTo: 110, q: 0.9 });
      this._tone(150, 0.4, { type: 'sawtooth', vol: 0.14, slideTo: 42 });
      this._tone(74, 0.5, { type: 'sine', vol: 0.2, slideTo: 38 });
      this._tone(920, 0.08, { type: 'square', vol: 0.035, slideTo: 300 });
    }

    shieldBreak() {
      this._noise(0.28, { vol: 0.16, type: 'highpass', freq: 2400, slideTo: 800, q: 0.8 });
      this._tone(1280, 0.28, { type: 'sine', vol: 0.09, slideTo: 360 });
      this._tone(640, 0.22, { type: 'triangle', vol: 0.08, slideTo: 240, when: 0.02 });
      this._tone(210, 0.25, { type: 'sine', vol: 0.1, slideTo: 80, when: 0.03 });
    }

    crash() {
      this._noise(0.95, { vol: 0.5, type: 'lowpass', freq: 680, slideTo: 90, q: 0.8 });
      this._noise(0.3, { vol: 0.2, type: 'highpass', freq: 1800, slideTo: 500 });
      this._tone(190, 0.85, { type: 'sawtooth', vol: 0.2, slideTo: 30 });
      this._tone(62, 1.0, { type: 'sine', vol: 0.28, slideTo: 28 });
      this._tone(860, 0.5, { type: 'square', vol: 0.045, slideTo: 110, when: 0.02 });
    }

    gameOver() {
      this._tone(110, 0.8, { type: 'sine', vol: 0.1, slideTo: 55 });
      [392, 329.63, 261.63, 196].forEach((f, i) => {
        this._tone(f, 0.34, { type: 'triangle', vol: 0.08, when: 0.35 + i * 0.17 });
        this._tone(f / 2, 0.36, { type: 'sine', vol: 0.06, when: 0.35 + i * 0.17 });
      });
      this._noise(0.8, { vol: 0.05, type: 'lowpass', freq: 700, slideTo: 200, when: 0.3 });
    }

    // ── online ─────────────────────────────────────────────
    send() {
      this._tone(659.25, 0.12, { type: 'triangle', vol: 0.07 });
      this._tone(880, 0.16, { type: 'sine', vol: 0.06, when: 0.09 });
    }

    notify() {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => {
        this._tone(f, 0.22, { type: 'triangle', vol: 0.085, when: i * 0.075 });
        this._tone(f * 2, 0.18, { type: 'sine', vol: 0.035, when: i * 0.075 + 0.015 });
      });
      this._noise(0.25, { vol: 0.035, type: 'highpass', freq: 2400, when: 0.04 });
    }

    accept() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, 0.28, { type: 'triangle', vol: 0.09, when: i * 0.055 }));
      this._tone(261.63, 0.5, { type: 'sawtooth', vol: 0.045, slideTo: 392, when: 0.05 });
      this._noise(0.55, { vol: 0.05, type: 'bandpass', freq: 500, slideTo: 2600, q: 1, when: 0.05 });
    }

    victory() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
        this._tone(f, 0.36, { type: 'triangle', vol: 0.095, when: i * 0.095 });
        this._tone(f / 2, 0.4, { type: 'sine', vol: 0.055, when: i * 0.095 });
      });
      this._tone(1046.5, 0.75, { type: 'sine', vol: 0.075, when: 0.5 });
      this._noise(0.6, { vol: 0.045, type: 'highpass', freq: 2200, when: 0.44 });
    }

    defeat() {
      this._tone(110, 0.7, { type: 'sine', vol: 0.11, slideTo: 55 });
      [392, 349.23, 293.66, 220].forEach((f, i) => {
        this._tone(f, 0.38, { type: 'triangle', vol: 0.085, when: 0.1 + i * 0.16 });
        this._tone(f / 2, 0.4, { type: 'sawtooth', vol: 0.04, when: 0.1 + i * 0.16 });
      });
      this._noise(0.5, { vol: 0.04, type: 'lowpass', freq: 600, slideTo: 180, when: 0.1 });
    }
  }

  window.GameAudio = GameAudio;
})();
