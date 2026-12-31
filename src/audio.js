// ─────────────────────────────────────────────────────────────
//  Dźwięk, muzyka i dubbing „lektora” (MP3 + Speech Synthesis)
// ─────────────────────────────────────────────────────────────

import { VOICE_CLIPS, VOICE_BY_TEXT } from './voiceData.js'

const midi = n => 440 * Math.pow(2, (n - 69) / 12)

// Autorska, prosta melodia w duchu lat 80. (bez cytatów)
const BARS = [
  { root: 45, chord: [57, 60, 64], melody: [[0, 76, 2], [3, 72, 2], [6, 69, 2], [8, 72, 2], [11, 74, 2], [14, 76, 2]] },
  { root: 45, chord: [57, 60, 64], melody: [[0, 76, 4], [6, 79, 2], [8, 76, 2], [11, 72, 2], [14, 74, 2]] },
  { root: 41, chord: [53, 57, 60], melody: [[0, 77, 2], [3, 72, 2], [6, 69, 2], [8, 72, 2], [11, 77, 2], [14, 76, 2]] },
  { root: 43, chord: [55, 59, 62], melody: [[0, 74, 2], [3, 71, 2], [6, 67, 2], [8, 71, 2], [11, 74, 2], [14, 79, 2]] },
  { root: 45, chord: [57, 60, 64], melody: [[0, 69, 2], [3, 72, 2], [6, 76, 2], [8, 81, 2], [11, 79, 2], [14, 76, 2]] },
  { root: 45, chord: [57, 60, 64], melody: [[0, 72, 2], [3, 76, 2], [6, 74, 2], [8, 72, 2], [11, 71, 2], [14, 69, 2]] },
  { root: 38, chord: [50, 53, 57], melody: [[0, 74, 2], [3, 77, 2], [6, 81, 2], [8, 77, 2], [11, 76, 2], [14, 74, 2]] },
  { root: 40, chord: [52, 56, 59], melody: [[0, 71, 2], [3, 68, 2], [6, 64, 2], [8, 68, 2], [11, 71, 2], [14, 74, 2]] },
]

export class AudioManager {
  constructor() {
    this.ctx = null
    this.master = null
    this.musicBus = null
    this.sfxBus = null
    this.noiseBuffer = null
    this.schedulerId = null
    this.nextNoteTime = 0
    this.step = 0
    this.soundOn = true
    this.voiceOn = true
    this.voice = null
    this.polishVoiceFound = false
    this.voicesReady = false
    this.currentUtterance = null
    this.pendingSpeech = null
    this.boundSpeechText = ''
    this.mp3Clip = null
    this.mp3Url = ''
    this._loadVoices = this._loadVoices.bind(this)
  }

  init() {
    if (this.ctx) return
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.soundOn ? 0.8 : 0
      this.master.connect(this.ctx.destination)

      this.musicBus = this.ctx.createGain()
      this.musicBus.gain.value = 0.34
      this.musicBus.connect(this.master)

      this.sfxBus = this.ctx.createGain()
      this.sfxBus.gain.value = 0.7
      this.sfxBus.connect(this.master)

      // Bufor szumu (szum tła + perkusja)
      const len = this.ctx.sampleRate * 2
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const data = this.noiseBuffer.getChannelData(0)
      let last = 0
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1
        last = (last + 0.02 * white) / 1.02
        data[i] = last * 3.2
      }

      this._startAmbience()
      this.nextNoteTime = this.ctx.currentTime + 0.15
      this.schedulerId = setInterval(() => this._scheduler(), 110)

      if ('speechSynthesis' in window) {
        window.speechSynthesis.addEventListener?.('voiceschanged', this._loadVoices)
        this._loadVoices()
      }
    } catch (err) {
      console.warn('Audio niedostępne:', err)
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {})
  }

  setSound(on) {
    this.soundOn = on
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime)
      this.master.gain.linearRampToValueAtTime(on ? 0.8 : 0, this.ctx.currentTime + 0.15)
    }
    if (on && this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.08
      this.resume()
    }
  }

  setVoice(on) {
    this.voiceOn = on
    if (!on) this.stopSpeaking()
  }

  // ── Dubbing ────────────────────────────────────────────────
  _loadVoices() {
    if (!('speechSynthesis' in window)) return
    const voices = window.speechSynthesis.getVoices() || []
    if (!voices.length) return
    const pl = voices.filter(v => /^pl\b|^pl[-_]/i.test(v.lang || ''))
    // Preferuj głos męski (klasyczny lektor), jeśli dostępny
    const male = pl.find(v => /male|męski|meski|jacek|jan|marek|krzysztof|adam|zbigniew|piotr/i.test(v.name))
    this.voice = male || pl[0] || null
    this.polishVoiceFound = !!this.voice
    this.voicesReady = true
    // Jeśli lektor próbował mówić, zanim przeglądarka wczytała głosy — odtwórz zaległą kwestię.
    if (this.voice && this.pendingSpeech && this.voiceOn) {
      const text = this.pendingSpeech
      this.pendingSpeech = null
      this.speak(text)
    }
  }

  speak(text) {
    if (!this.voiceOn || !text) return

    // Przerwij poprzednią kwestię, niezależnie od tego, czy była MP3 czy TTS.
    this.stopSpeaking()

    const clipKey = VOICE_BY_TEXT[text]
    if (clipKey && VOICE_CLIPS[clipKey]) {
      const url = `${import.meta.env.BASE_URL}voice/${VOICE_CLIPS[clipKey]}`
      this.pendingSpeech = null
      this._playMp3(url, text)
      return
    }

    this._fallbackTts(text)
  }

  _playMp3(url, text) {
    try {
      const clip = new Audio(url)
      this.mp3Clip = clip
      this.mp3Url = url
      clip.preload = 'auto'
      clip.volume = 1
      clip.onerror = () => {
        if (this.mp3Clip === clip) this.mp3Clip = null
        this._fallbackTts(text)
      }
      clip.onended = () => {
        if (this.mp3Clip === clip) this.mp3Clip = null
      }
      const playPromise = clip.play()
      if (playPromise?.catch) {
        playPromise.catch(() => {
          if (this.mp3Clip === clip) this.mp3Clip = null
          this._fallbackTts(text)
        })
      }
    } catch {
      this._fallbackTts(text)
    }
  }

  _fallbackTts(text) {
    if (!this.voiceOn || !('speechSynthesis' in window)) return
    try {
      if (!this.voicesReady) this._loadVoices()
      if (!this.voice) {
        // Głosy mogą jeszcze się wczytywać (Chrome/Safari).
        this.pendingSpeech = text
        return
      }
      this.pendingSpeech = null
      const u = new SpeechSynthesisUtterance(text)
      u.voice = this.voice
      u.lang = this.voice.lang || 'pl-PL'
      u.rate = 1.06
      u.pitch = 0.82
      u.volume = 1
      u.onerror = () => {}
      this.currentUtterance = u
      window.speechSynthesis.speak(u)
    } catch {}
  }

  stopSpeaking() {
    if (this.mp3Clip) {
      try {
        this.mp3Clip.pause()
        this.mp3Clip.currentTime = 0
      } catch {}
      this.mp3Clip = null
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel() } catch {}
    }
    this.currentUtterance = null
  }

  // ── Podstawowe generatory ──────────────────────────────────
  _tone({ freq = 440, freqEnd = null, dur = 0.15, type = 'sine', gain = 0.1, when = 0, bus = null, attack = 0.006, detune = 0 }) {
    if (!this.ctx) return
    const t = this.ctx.currentTime + when
    const osc = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    if (detune) osc.detune.value = detune
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(g)
    g.connect(bus || this.sfxBus || this.master)
    osc.start(t)
    osc.stop(t + dur + 0.03)
  }

  _noise({ dur = 0.1, gain = 0.1, when = 0, filterFreq = 2000, filterType = 'highpass', bus = null }) {
    if (!this.ctx || !this.noiseBuffer) return
    const t = this.ctx.currentTime + when
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    const filter = this.ctx.createBiquadFilter()
    filter.type = filterType
    filter.frequency.value = filterFreq
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(filter)
    filter.connect(g)
    g.connect(bus || this.sfxBus || this.master)
    src.start(t)
    src.stop(t + dur + 0.03)
  }

  _startAmbience() {
    if (!this.ctx || !this.noiseBuffer) return
    // Gwar targowy – cichy, filtrowany szum
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true
    const f = this.ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = 420
    f.Q.value = 0.55
    const g = this.ctx.createGain()
    g.gain.value = 0.055
    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 0.13
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.value = 0.022
    lfo.connect(lfoGain)
    lfoGain.connect(g.gain)
    src.connect(f)
    f.connect(g)
    g.connect(this.musicBus)
    src.start()
    lfo.start()
  }

  // ── Muzyka ─────────────────────────────────────────────────
  _scheduler() {
    if (!this.ctx || !this.soundOn) return
    const stepDur = 60 / 104 / 4
    if (this.nextNoteTime < this.ctx.currentTime - 0.05) this.nextNoteTime = this.ctx.currentTime + 0.05
    while (this.nextNoteTime < this.ctx.currentTime + 0.22) {
      this._playStep(this.step, this.nextNoteTime)
      this.step = (this.step + 1) % (8 * 16)
      this.nextNoteTime += stepDur
    }
  }

  _playStep(step, time) {
    const when = Math.max(0, time - this.ctx.currentTime)
    const bar = Math.floor(step / 16)
    const s = step % 16
    const info = BARS[bar]
    const stepDur = 60 / 104 / 4
    const bus = this.musicBus

    // Stopa – „boom” na 1 i 3
    if (s === 0 || s === 8 || (bar % 2 === 1 && s === 14)) {
      this._tone({ freq: 140, freqEnd: 46, dur: 0.16, type: 'sine', gain: 0.55, when, bus })
    }
    // Werbel – „czik” na 2 i 4
    if (s === 4 || s === 12) {
      this._noise({ dur: 0.11, gain: 0.2, when, filterFreq: 1600, filterType: 'bandpass', bus })
      this._tone({ freq: 190, freqEnd: 150, dur: 0.07, type: 'triangle', gain: 0.12, when, bus })
    }
    // Płyta / hi-hat
    if (s % 2 === 0) {
      this._noise({ dur: 0.035, gain: s % 4 === 2 ? 0.065 : 0.04, when, filterFreq: 6500, filterType: 'highpass', bus })
    }
    // Bas
    if ([0, 3, 6, 8, 11, 14].includes(s)) {
      const note = info.root + (s === 6 || s === 14 ? 7 : s === 11 ? 12 : 0)
      this._tone({ freq: midi(note), dur: stepDur * 1.7, type: 'triangle', gain: 0.22, when, bus })
      this._tone({ freq: midi(note), dur: stepDur * 1.2, type: 'sawtooth', gain: 0.045, when, bus })
    }
    // Akord (akordeonowy posmak)
    if (s === 0 || s === 6 || s === 10) {
      const dur = s === 0 ? stepDur * 4.4 : stepDur * 2.2
      for (const note of info.chord) {
        this._tone({ freq: midi(note), dur, type: 'sawtooth', gain: 0.034, when, bus, attack: 0.03, detune: 4 })
        this._tone({ freq: midi(note), dur, type: 'square', gain: 0.014, when, bus, attack: 0.04, detune: -5 })
      }
    }
    // Melodia
    for (const [ms, note, len] of info.melody) {
      if (ms === s) {
        const dur = stepDur * len * 0.92
        this._tone({ freq: midi(note), dur, type: 'square', gain: 0.055, when, bus, attack: 0.015 })
        this._tone({ freq: midi(note + 12), dur: dur * 0.7, type: 'triangle', gain: 0.025, when, bus, attack: 0.02 })
      }
    }
  }

  // ── Efekty ─────────────────────────────────────────────────
  click() { this._tone({ freq: 620, freqEnd: 420, dur: 0.045, type: 'square', gain: 0.05 }) }
  key() { this._tone({ freq: 980 + Math.random() * 160, dur: 0.025, type: 'square', gain: 0.035 }) }
  beep() { this._tone({ freq: 880, dur: 0.08, type: 'square', gain: 0.055 }) }
  error() {
    this._tone({ freq: 180, freqEnd: 110, dur: 0.22, type: 'sawtooth', gain: 0.085 })
    this._tone({ freq: 120, freqEnd: 90, dur: 0.26, type: 'square', gain: 0.045, when: 0.1 })
  }
  cash() {
    this._noise({ dur: 0.06, gain: 0.12, filterFreq: 2500, filterType: 'bandpass' })
    this._tone({ freq: 1318, dur: 0.12, type: 'triangle', gain: 0.1, when: 0.01 })
    this._tone({ freq: 1760, dur: 0.24, type: 'triangle', gain: 0.11, when: 0.09 })
    this._tone({ freq: 2637, dur: 0.2, type: 'sine', gain: 0.05, when: 0.09 })
  }
  sale() {
    this._tone({ freq: 660, dur: 0.08, type: 'square', gain: 0.05 })
    this._tone({ freq: 880, dur: 0.08, type: 'square', gain: 0.055, when: 0.07 })
    this._tone({ freq: 1320, dur: 0.16, type: 'triangle', gain: 0.07, when: 0.14 })
  }
  computerOn() {
    this._tone({ freq: 120, freqEnd: 620, dur: 0.28, type: 'sawtooth', gain: 0.045 })
    this._tone({ freq: 990, dur: 0.09, type: 'square', gain: 0.045, when: 0.3 })
    this._tone({ freq: 1320, dur: 0.12, type: 'square', gain: 0.04, when: 0.4 })
  }
  computerOff() {
    this._tone({ freq: 620, freqEnd: 90, dur: 0.22, type: 'sawtooth', gain: 0.04 })
  }
  order() {
    for (let i = 0; i < 5; i++) this._noise({ dur: 0.025, gain: 0.09, when: i * 0.055, filterFreq: 3000, filterType: 'bandpass' })
    this._tone({ freq: 740, dur: 0.1, type: 'square', gain: 0.05, when: 0.32 })
    this._tone({ freq: 988, dur: 0.16, type: 'square', gain: 0.055, when: 0.42 })
    this._tone({ freq: 1318, dur: 0.22, type: 'triangle', gain: 0.06, when: 0.52 })
  }
  upgrade() {
    ;[523, 659, 784, 1047].forEach((f, i) => this._tone({ freq: f, dur: 0.2, type: 'triangle', gain: 0.075, when: i * 0.08 }))
  }
  rankUp() {
    ;[392, 523, 659, 784, 1047, 1318].forEach((f, i) => {
      this._tone({ freq: f, dur: 0.32, type: 'triangle', gain: 0.09, when: i * 0.1 })
      this._tone({ freq: f * 0.5, dur: 0.34, type: 'square', gain: 0.03, when: i * 0.1 })
    })
  }
  alarm() {
    for (let i = 0; i < 4; i++) {
      this._tone({ freq: i % 2 ? 760 : 560, dur: 0.22, type: 'sawtooth', gain: 0.06, when: i * 0.24 })
    }
  }
  siren() {
    for (let i = 0; i < 6; i++) {
      this._tone({ freq: i % 2 ? 880 : 640, dur: 0.26, type: 'square', gain: 0.045, when: i * 0.27 })
    }
  }
  whoosh() { this._noise({ dur: 0.25, gain: 0.06, filterFreq: 700, filterType: 'bandpass' }) }
}
