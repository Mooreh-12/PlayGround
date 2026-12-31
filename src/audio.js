/* Korona Cieni — syntezator dźwięku i muzyki (WebAudio, bez plików) */
(function () {
  const CG = (window.CG = window.CG || {});
  const THEMES = [
    { root: 38, scale: [0, 3, 5, 7, 10, 12, 15], wave: 'triangle', bpm: 60, pad: [0, 7, 12], filter: 520 },   // title / hub
    { root: 36, scale: [0, 1, 3, 5, 7, 8, 10], wave: 'sine', bpm: 52, pad: [0, 3, 7, 10], filter: 420 },      // crypt
    { root: 40, scale: [0, 2, 3, 7, 9, 10, 12], wave: 'triangle', bpm: 62, pad: [0, 5, 7, 12], filter: 600 },  // grove
    { root: 33, scale: [0, 1, 4, 5, 7, 8, 11], wave: 'sawtooth', bpm: 70, pad: [0, 4, 7, 11], filter: 380 },   // forge
    { root: 41, scale: [0, 2, 4, 6, 7, 9, 11], wave: 'sine', bpm: 54, pad: [0, 4, 9, 14], filter: 900 },       // citadel
    { root: 35, scale: [0, 1, 3, 5, 6, 8, 10], wave: 'sawtooth', bpm: 76, pad: [0, 1, 6, 8], filter: 340 },    // cathedral
    { root: 36, scale: [0, 2, 3, 5, 7, 9, 10], wave: 'triangle', bpm: 84, pad: [0, 3, 7, 10], filter: 500 }     // boss
  ];
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  class AudioEngine {
    constructor() {
      this.ctx = null; this.master = null; this.musicGain = null; this.sfxGain = null;
      this.enabled = true; this.themeIdx = 0; this.timer = null; this.step = 0; this.padNodes = [];
      this.lastStepTime = 0;
    }
    ensure() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain(); this.master.gain.value = 0.8; this.master.connect(this.ctx.destination);
        this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = this.enabled ? 0.26 : 0; this.musicGain.connect(this.master);
        this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = this.enabled ? 0.65 : 0; this.sfxGain.connect(this.master);
        this.startPad();
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => this.tick(), 90);
        this.ctx.resume().catch(() => {});
      } catch (e) { this.ctx = null; }
    }
    setEnabled(v) {
      this.enabled = !!v;
      if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.enabled ? 0.26 : 0, this.ctx.currentTime, 0.08);
      if (this.sfxGain) this.sfxGain.gain.setTargetAtTime(this.enabled ? 0.65 : 0, this.ctx.currentTime, 0.05);
    }
    setTheme(idx) {
      idx = Math.max(0, Math.min(THEMES.length - 1, idx | 0));
      if (idx === this.themeIdx) return;
      this.themeIdx = idx; this.step = 0;
      if (this.ctx) this.configurePad();
    }
    theme() { return THEMES[this.themeIdx]; }
    startPad() {
      if (!this.ctx || this.padNodes.length) return;
      for (let i = 0; i < 3; i++) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
        o.type = i === 0 ? 'sine' : 'triangle'; f.type = 'lowpass'; f.frequency.value = 500; f.Q.value = 0.8;
        g.gain.value = i === 0 ? 0.14 : 0.055;
        o.connect(f); f.connect(g); g.connect(this.musicGain);
        const lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
        lfo.frequency.value = 0.05 + i * 0.037; lg.gain.value = 0.04; lfo.connect(lg); lg.connect(g.gain); lfo.start();
        o.start(); this.padNodes.push({ o, f, g });
      }
      this.configurePad();
    }
    configurePad() {
      if (!this.ctx || !this.padNodes.length) return;
      const th = this.theme(), t = this.ctx.currentTime;
      this.padNodes.forEach((p, i) => {
        const semi = th.pad[i % th.pad.length];
        p.o.frequency.setTargetAtTime(midi(th.root + semi), t, 0.8);
        p.f.frequency.setTargetAtTime(th.filter * (i === 0 ? 0.8 : 1.25), t, 0.8);
      });
    }
    tick() {
      if (!this.ctx || !this.enabled || this.ctx.state !== 'running') return;
      const th = this.theme(), now = this.ctx.currentTime;
      const stepDur = 60 / th.bpm / 2;
      if (now - this.lastStepTime < stepDur) return;
      this.lastStepTime = now;
      const s = this.step++;
      // sparse generative melody
      const pat = s % 16;
      const shouldPlay = pat === 0 || pat === 3 || pat === 5 || pat === 8 || pat === 10 || pat === 12 || pat === 14;
      if (shouldPlay) {
        const deg = [0, 2, 1, 4, 3, 5, 2, 6, 1, 4, 0, 3, 5, 2, 4, 1][(s + Math.floor(s / 16) * 3) % 16];
        const oct = (pat === 0 || pat === 8) ? 12 : 24;
        const note = th.root + th.scale[deg % th.scale.length] + oct;
        this.musicTone(midi(note), stepDur * 2.6, pat === 0 ? 0.12 : 0.075, this.musicGain, 0.02);
        if (pat === 0 || pat === 8) this.musicTone(midi(th.root - 12), stepDur * 4, 0.11, this.musicGain, 0.08);
      }
      if (this.themeIdx >= 6 && pat % 2 === 0) this.noise(0.08, 0.028, 200 + (pat % 4) * 300, false, this.musicGain);
    }
    musicTone(freq, dur, vol, dest, attack = 0.01) {
      const t = this.ctx.currentTime, th = this.theme();
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
      o.type = th.wave; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = 1800;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(dest || this.sfxGain); o.start(t); o.stop(t + dur + 0.05);
    }
    blip(freq, dur, type = 'sine', vol = 0.15, slide = 0, dest) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest || this.sfxGain); o.start(t); o.stop(t + dur + 0.03);
    }
    noise(dur, vol, freq = 1000, highpass = false, dest) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime, len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource(); src.buffer = buf;
      const f = this.ctx.createBiquadFilter(); f.type = highpass ? 'highpass' : 'bandpass'; f.frequency.value = freq; f.Q.value = 0.9;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(dest || this.sfxGain); src.start(t);
    }
    sfx(name) {
      if (!this.ctx || !this.enabled) return;
      switch (name) {
        case 'swing': this.noise(0.13, 0.16, 1100, true); this.blip(280, 0.1, 'sawtooth', 0.04, -140); break;
        case 'hit': this.noise(0.09, 0.24, 240); this.blip(110, 0.12, 'square', 0.12, -55); break;
        case 'crit': this.noise(0.12, 0.28, 500); this.blip(520, 0.16, 'triangle', 0.16, 380); break;
        case 'hurt': this.noise(0.16, 0.24, 180); this.blip(180, 0.2, 'sawtooth', 0.14, -90); break;
        case 'dodge': this.noise(0.2, 0.12, 2200, true); this.blip(420, 0.12, 'sine', 0.05, 240); break;
        case 'fire': this.noise(0.4, 0.22, 700); this.blip(160, 0.42, 'sawtooth', 0.15, 240); break;
        case 'nova': this.blip(660, 0.5, 'sine', 0.2, -420); this.blip(990, 0.35, 'triangle', 0.1, 300); this.noise(0.35, 0.15, 2400, true); break;
        case 'judge': this.noise(0.5, 0.25, 900); this.blip(880, 0.5, 'sine', 0.16, -600); this.blip(220, 0.7, 'triangle', 0.14, -130); break;
        case 'explode': this.noise(0.45, 0.32, 130); this.blip(80, 0.4, 'sine', 0.22, -45); break;
        case 'potion': this.blip(420, 0.12, 'sine', 0.12, 220); this.blip(740, 0.18, 'sine', 0.1, 260); break;
        case 'pickup': this.blip(740, 0.08, 'triangle', 0.11, 200); break;
        case 'gold': this.blip(1180, 0.06, 'triangle', 0.09, 300); this.blip(1580, 0.1, 'sine', 0.07, 200); break;
        case 'level': [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => this.blip(f, 0.35, 'triangle', 0.15), i * 90)); break;
        case 'dialogue': this.blip(520 + Math.random() * 80, 0.045, 'triangle', 0.045); break;
        case 'open': this.noise(0.18, 0.1, 1600, true); this.blip(330, 0.14, 'sine', 0.07, 110); break;
        case 'close': this.blip(330, 0.14, 'sine', 0.07, -90); break;
        case 'click': this.blip(620, 0.05, 'triangle', 0.08); break;
        case 'error': this.blip(150, 0.18, 'square', 0.08, -30); break;
        case 'bossroar': this.blip(70, 1.3, 'sawtooth', 0.26, -22); this.noise(1.1, 0.22, 120); this.blip(105, 0.9, 'square', 0.1, -40); break;
        case 'projectile': this.blip(360, 0.14, 'sine', 0.07, -120); break;
        case 'portal': this.blip(220, 0.8, 'sine', 0.14, 520); this.noise(0.8, 0.12, 1600, true); break;
        case 'death': this.blip(220, 0.9, 'sawtooth', 0.18, -170); this.noise(0.7, 0.2, 220); break;
        case 'chest': this.noise(0.2, 0.12, 420); this.blip(392, 0.14, 'triangle', 0.12, 120); setTimeout(() => { if (this.ctx) { this.blip(659, 0.2, 'triangle', 0.11, 100); } }, 130); break;
        case 'shrine': [392, 523, 659, 784].forEach((f, i) => setTimeout(() => this.blip(f, 0.5, 'sine', 0.11), i * 120)); break;
        case 'victory': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => this.blip(f, 0.7, 'triangle', 0.14), i * 140)); break;
      }
    }
  }
  CG.AudioEngine = AudioEngine;
})();
