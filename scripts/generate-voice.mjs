// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — generator dubbingu lektora (mp3)
//  Użycie: node scripts/generate-voice.mjs  (wymaga internetu)
//  Tworzy public/voice/*.mp3 oraz src/voiceData.js
// ─────────────────────────────────────────────────────────────

import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  NARRATION, NARRATION_EXTRA, RANKS, sayForRankUp,
} from '../src/data.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'voice')
mkdirSync(outDir, { recursive: true })

// Liczebniki porządkowe dla dni (1–30)
const DAY_ORDINALS = [
  'pierwszy', 'drugi', 'trzeci', 'czwarty', 'piąty', 'szósty', 'siódmy', 'ósmy', 'dziewiąty', 'dziesiąty',
  'jedenasty', 'dwunasty', 'trzynasty', 'czternasty', 'piętnasty', 'szesnasty', 'siedemnasty', 'osiemnasty', 'dziewiętnasty', 'dwudziesty',
  'dwudziesty pierwszy', 'dwudziesty drugi', 'dwudziesty trzeci', 'dwudziesty czwarty', 'dwudziesty piąty',
  'dwudziesty szósty', 'dwudziesty siódmy', 'dwudziesty ósmy', 'dwudziesty dziewiąty', 'trzydziesty',
]
const DIGIT_WORDS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć']

// Teksty wypowiadane przez lektora (mogą się różnić od napisów, np. liczba słownie)
const SPOKEN_OVERRIDES = {
  intro: 'Lipiec tysiąc dziewięćset osiemdziesiątego roku. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.',
  first_computer: 'Unitra Merkury osiemdziesiąt. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.',
}

const lines = [] // { key, text, spoken, matchText? }
const add = (key, spoken, matchText = spoken) => lines.push({ key, spoken, matchText })

// ── Narracja z data.js ──────────────────────────────────────
for (const [key, text] of Object.entries(NARRATION)) {
  add(key, SPOKEN_OVERRIDES[key] || text, text)
}
for (const [key, text] of Object.entries(NARRATION_EXTRA)) {
  add(key, text, text)
}

// ── Awans (osobna kwestia dla każdej rangi) ─────────────────
RANKS.slice(1).forEach((rank, i) => {
  const text = sayForRankUp(rank.name)
  lines.push({ key: `rankup_${i + 1}`, spoken: text, matchText: text })
})

// ── Milicja: wpadka przy przeszukaniu ───────────────────────
add(
  'inspection_fail',
  'No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę.',
)

// ── Próbka lektora ──────────────────────────────────────────
add('lektor_ready', 'Lektor gotowy do pracy.')

// ── Dni: „Dzień X za nami.” ─────────────────────────────────
DAY_ORDINALS.forEach((ord, i) => {
  add(`day_${i + 1}`, `Dzień ${ord} za nami.`)
})

// ── Kasa: cyfry + okalające frazy ───────────────────────────
add('cash_prefix', 'W kasie')
DIGIT_WORDS.forEach((w, d) => add(`digit_${d}`, w))
add(
  'cash_suffix',
  'złotych. Jutro znowu otwieramy. Mam nadzieję, że z czystym sumieniem.',
)

// ── Generowanie plików ──────────────────────────────────────
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function synth(text, key) {
  const url = new URL('https://translate.google.com/translate_tts')
  url.searchParams.set('ie', 'UTF-8')
  url.searchParams.set('q', text)
  url.searchParams.set('tl', 'pl')
  url.searchParams.set('client', 'tw-ob')
  url.searchParams.set('total', '1')
  url.searchParams.set('idx', '0')
  url.searchParams.set('textlen', String(text.length))
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
          'Referer': 'https://translate.google.com/',
        },
      })
      const type = res.headers.get('content-type') || ''
      if (!res.ok || !type.startsWith('audio/')) throw new Error(`HTTP ${res.status} (${type})`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 800) throw new Error(`za krótki plik (${buf.length} B)`)
      return buf
    } catch (err) {
      if (attempt === 5) throw new Error(`${key}: ${err.message}`)
      await sleep(700 * attempt)
    }
  }
}

const force = process.argv.includes('--force')
let made = 0
let skipped = 0
for (let i = 0; i < lines.length; i++) {
  const { key, spoken } = lines[i]
  const file = join(outDir, `${key}.mp3`)
  if (!force && existsSync(file) && statSync(file).size > 800) {
    skipped++
    continue
  }
  const buf = await synth(spoken, key)
  writeFileSync(file, buf)
  made++
  process.stdout.write(`  [${String(i + 1).padStart(2)}/${lines.length}] ${key}.mp3 (${(buf.length / 1024).toFixed(1)} kB) — ${spoken.slice(0, 48)}\n`)
  await sleep(180)
}

// ── Manifest dla aplikacji ──────────────────────────────────
const clips = {}
const byText = {}
for (const { key, matchText } of lines) {
  clips[key] = `${key}.mp3`
  if (matchText && !(matchText in byText)) byText[matchText] = key
}

const out = `// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — manifest wygenerowanego dubbingu (auto)
//  Pliki: public/voice/*.mp3 • regeneracja: node scripts/generate-voice.mjs
// ─────────────────────────────────────────────────────────────

export const VOICE_CLIPS = ${JSON.stringify(clips, null, 2)}

export const VOICE_BY_TEXT = ${JSON.stringify(byText, null, 2)}

export const VOICE_DAY_COUNT = ${DAY_ORDINALS.length}
`
writeFileSync(join(root, 'src', 'voiceData.js'), out)
console.log(`Gotowe: ${made} nowych, ${skipped} pominiętych, ${lines.length} klipów w manifeście.`)
