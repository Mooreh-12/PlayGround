#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  TARGOWISKO '80 — capture desktop + mobile screenshots of a running preview.
#  Env: CAPTURE_URL (required), CAPTURE_DIR (required).
#  Exit codes: 0 ok, 75 temporary navigation/browser failure, 1 script/rendering defect.
#  Leaves the app running; writes only into CAPTURE_DIR.
# ─────────────────────────────────────────────────────────────
set -euo pipefail

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo 'CAPTURE_URL and CAPTURE_DIR must be set.' >&2
  exit 1
fi

timed() {
  local label="$1"; shift
  local started ended status
  started=$(date +%s%3N)
  set +e
  "$@"
  status=$?
  set -e
  ended=$(date +%s%3N)
  printf '[timing] %s: %d ms (exit %d)\n' "$label" "$((ended - started))" "$status" >&2
  return "$status"
}

CAPTURE_DIR_ABS="$(mkdir -p "$CAPTURE_DIR" && cd "$CAPTURE_DIR" && pwd)"
export CAPTURE_DIR="$CAPTURE_DIR_ABS"
export CAPTURE_URL

RUNNER_FILE="$(mktemp "${TMPDIR:-/tmp}/targowisko-capture.XXXXXX.mjs")"
trap 'rm -f "$RUNNER_FILE"' EXIT

cat > "$RUNNER_FILE" <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync, unlinkSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const TARGET_URL = process.env.CAPTURE_URL
const OUT_DIR = process.env.CAPTURE_DIR
if (!TARGET_URL || !OUT_DIR) {
  console.error('[capture] CAPTURE_URL and CAPTURE_DIR are required.')
  process.exit(1)
}

const clock = () => Number(process.hrtime.bigint() / 1000000n)
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const STARTED = clock()
const phase = (label, from) => console.log(`[timing] ${label}: ${clock() - from} ms`)

mkdirSync(OUT_DIR, { recursive: true })
const DESKTOP_FILE = join(OUT_DIR, 'final-desktop.png')
const MOBILE_FILE = join(OUT_DIR, 'final-mobile.png')
for (const file of [DESKTOP_FILE, MOBILE_FILE]) {
  try { unlinkSync(file) } catch {}
}

const runtimeDir = join(process.env.HOME || '', '.local/share/omgithub-playwright')
let chromium
let launchOptions
try {
  const require = createRequire(join(runtimeDir, 'package.json'))
  ;({ chromium } = require('playwright'))
  const config = JSON.parse(readFileSync(join(runtimeDir, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
  launchOptions = config.browser?.launchOptions || config.launchOptions || {}
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    process.env.DISPLAY = ':' + readFileSync(join(runtimeDir, 'display'), 'utf8').trim()
  }
} catch (error) {
  console.error(`[capture] temporary browser infrastructure unavailable: ${error.message}`)
  process.exit(75)
}

let startForCapture = null
if (process.env.RUNTIME_DIR) {
  try {
    const helperUrl = pathToFileURL(join(process.env.RUNTIME_DIR, 'scripts', 'capture-start.mjs')).href
    ;({ startForCapture } = await import(helperUrl))
  } catch {}
}

const VIEWS = [
  { name: 'desktop', file: DESKTOP_FILE, options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'mobile', file: MOBILE_FILE, options: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
]

async function captureAttempt(attempt) {
  let browser = null
  const timings = []
  const track = (label, from) => timings.push([label, clock() - from])
  try {
    let step = clock()
    browser = await chromium.launch({ ...launchOptions, timeout: 30000 })
    track('browser launch', step)

    for (const view of VIEWS) {
      const viewStarted = clock()
      const context = await browser.newContext(view.options)
      const page = await context.newPage()
      page.setDefaultTimeout(20000)

      const pageErrors = []
      const failedResources = []
      page.on('pageerror', error => pageErrors.push(error.message))
      page.on('response', response => {
        try {
          if (response.status() >= 400 && new URL(response.url()).origin === new URL(TARGET_URL).origin) {
            failedResources.push(`HTTP ${response.status()} ${response.url()}`)
          }
        } catch {}
      })

      // 1. Navigate to the exact URL. Network/HTTP failures are treated as temporary.
      let response
      try {
        response = await page.goto(TARGET_URL, { waitUntil: 'load', timeout: 30000 })
      } catch (error) {
        throw Object.assign(new Error(`navigation failed (${view.name}): ${error.message}`), { transient: true })
      }
      if (!response || response.status() < 200 || response.status() >= 300) {
        const status = response ? `HTTP ${response.status()}` : 'no HTTP response'
        throw Object.assign(new Error(`${status} loading ${TARGET_URL} (${view.name})`), { transient: true })
      }

      // 2. Wait for rendered content (fonts, body, and the game render loop if present).
      step = clock()
      let isGame = false
      try {
        await page.waitForSelector('body', { state: 'visible', timeout: 15000 })
        await page.evaluate(() => document.fonts?.ready ?? Promise.resolve())
        isGame = await page.evaluate(() => typeof window.__targowisko !== 'undefined').catch(() => false)
        if (isGame) {
          await page.waitForFunction(() => window.__targowisko.frames > 2, null, { timeout: 15000 })
        }
      } catch (error) {
        throw Object.assign(new Error(`page did not render (${view.name}): ${error.message}`), { defect: true })
      }
      track(`${view.name} render`, step)

      // 3. Click Start so the screenshot shows gameplay rather than only the title screen.
      step = clock()
      if (startForCapture) {
        const result = await startForCapture(page, { enabled: true, selector: '', timeout: 3000 })
        if (!result.clicked) console.error(`[capture] auto-start (${view.name}): ${result.reason}`)
      } else {
        const button = page.locator('#btn-start')
        if (await button.count() && await button.first().isVisible()) await button.first().click().catch(() => {})
      }
      if (isGame) {
        await page.waitForFunction(
          () => window.__targowisko.game && window.__targowisko.game.phase === 'play' && window.__targowisko.frames > 4,
          null,
          { timeout: 10000 },
        ).catch(() => {})
      }
      await page.waitForTimeout(1200)
      track(`${view.name} start + settle`, step)

      if (pageErrors.length) {
        throw Object.assign(new Error(`page error (${view.name}): ${pageErrors.join(' | ')}`), { defect: true })
      }
      const assetErrors = failedResources.filter(item => !/\/favicon\.ico$/.test(item))
      if (assetErrors.length) {
        throw Object.assign(new Error(`failed resource (${view.name}): ${assetErrors.join(' | ')}`), { defect: true })
      }

      // 4. Capture the screenshot.
      step = clock()
      await page.screenshot({ path: view.file, timeout: 30000 })
      track(`${view.name} screenshot`, step)
      const size = statSync(view.file).size
      if (size < 1000) {
        throw Object.assign(new Error(`screenshot is empty (${view.name}): ${size} bytes`), { defect: true })
      }
      console.log(`[capture] ${view.name}: ${view.file} (${size} bytes)`)
      track(`${view.name} total`, viewStarted)
      await context.close().catch(() => {})
    }
    console.log(`[timing] attempt ${attempt} total: ${clock() - STARTED} ms`)
    return { ok: true, timings }
  } catch (error) {
    return { ok: false, error, timings }
  } finally {
    await browser?.close().catch(() => {})
  }
}

const MAX_ATTEMPTS = 5
let lastError = null
for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
  const result = await captureAttempt(attempt)
  for (const [label, ms] of result.timings) console.log(`[timing]   ${label}: ${ms} ms`)
  if (result.ok) {
    console.log(`[capture] done in ${clock() - STARTED} ms (attempt ${attempt})`)
    process.exit(0)
  }
  lastError = result.error
  if (result.error?.defect) {
    console.error(`[capture] rendering/script defect: ${result.error.message}`)
    process.exit(1)
  }
  console.error(`[capture] attempt ${attempt}/${MAX_ATTEMPTS} temporary failure: ${result.error?.message || result.error}`)
  if (attempt < MAX_ATTEMPTS) await sleep(2000 * attempt)
}
console.error(`[capture] giving up after temporary failures: ${lastError?.message || 'unknown'}`)
process.exit(75)
NODE

timed "capture desktop + mobile" node "$RUNNER_FILE"
