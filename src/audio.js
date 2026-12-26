export class SoundFX {
  constructor(muted = false) {
    this.muted = muted;
    this.ctx = null;
    this.master = null;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch {
      this.ctx = null;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.02);
    }
  }

  tone(freq, { to = freq, dur = 0.16, type = 'sine', vol = 0.15, delay = 0 } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  noise({ dur = 0.08, vol = 0.08, freq = 1800, q = 0.8, delay = 0 } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const length = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t0);
  }

  play(name) {
    if (!this.ctx || this.muted) return;
    switch (name) {
      case 'pickup-bottle':
        this.tone(760, { to: 1180, dur: 0.11, type: 'triangle', vol: 0.13 });
        this.tone(1560, { dur: 0.09, type: 'sine', vol: 0.07, delay: 0.045 });
        break;
      case 'pickup-can':
        this.tone(520, { to: 820, dur: 0.09, type: 'triangle', vol: 0.13 });
        this.noise({ dur: 0.07, vol: 0.07, freq: 2600, q: 1.4, delay: 0.02 });
        break;
      case 'full':
        this.tone(430, { dur: 0.09, type: 'triangle', vol: 0.12 });
        this.tone(310, { dur: 0.14, type: 'triangle', vol: 0.12, delay: 0.09 });
        break;
      case 'machine-start':
        this.tone(150, { to: 95, dur: 0.22, type: 'sawtooth', vol: 0.07 });
        this.noise({ dur: 0.22, vol: 0.04, freq: 700, q: 0.7 });
        break;
      case 'clink':
        this.tone(940, { to: 610, dur: 0.1, type: 'triangle', vol: 0.11 });
        this.noise({ dur: 0.05, vol: 0.06, freq: 2400, q: 1.2 });
        break;
      case 'coin':
        this.tone(1318, { dur: 0.13, type: 'triangle', vol: 0.1 });
        this.tone(1760, { dur: 0.22, type: 'triangle', vol: 0.1, delay: 0.075 });
        break;
      case 'upgrade':
        [523, 659, 784, 1046].forEach((f, i) => this.tone(f, { dur: 0.18, type: 'triangle', vol: 0.12, delay: i * 0.085 }));
        this.tone(1318, { dur: 0.34, type: 'sine', vol: 0.08, delay: 0.34 });
        break;
      case 'error':
        this.tone(190, { to: 145, dur: 0.18, type: 'square', vol: 0.06 });
        break;
      case 'jump':
        this.tone(300, { to: 560, dur: 0.14, type: 'sine', vol: 0.09 });
        break;
      case 'click':
        this.tone(620, { to: 760, dur: 0.05, type: 'triangle', vol: 0.06 });
        break;
      case 'open':
        this.tone(520, { dur: 0.07, type: 'triangle', vol: 0.08 });
        this.tone(780, { dur: 0.09, type: 'triangle', vol: 0.08, delay: 0.06 });
        break;
      case 'close':
        this.tone(620, { to: 420, dur: 0.08, type: 'triangle', vol: 0.07 });
        break;
      default:
        break;
    }
  }
}
