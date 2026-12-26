#!/usr/bin/env node
// Captures fresh desktop and mobile screenshots of KAUCA RUSH.
// Exit 0: both screenshots captured. Exit 75: transient browser/navigation failure.
// Exit 1: script, HTTP, or rendering defect.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const url = process.env.CAPTURE_URL;
const outputDir = process.env.CAPTURE_DIR;
if (!url || !outputDir) {
  console.error('[capture] Set CAPTURE_URL and CAPTURE_DIR.');
  process.exit(1);
}
const output = resolve(outputDir);
mkdirSync(output, { recursive: true });

class CaptureError extends Error {
  constructor(message, exitCode = 1) {
    super(message);
    this.exitCode = exitCode;
  }
}
const transient = (message) => new CaptureError(message, 75);

// Locate the preinstalled Playwright runtime and launch configuration.
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright');
let chromium;
let config;
try {
  const require = createRequire(join(runtime, 'package.json'));
  ({ chromium } = require('playwright'));
  const configName = process.platform === 'darwin' ? 'metal.json' : 'linux.json';
  config = JSON.parse(readFileSync(join(runtime, configName), 'utf8'));
  if (process.platform === 'linux') {
    const displayFile = join(runtime, 'display');
    if (!process.env.DISPLAY && existsSync(displayFile)) {
      process.env.DISPLAY = ':' + readFileSync(displayFile, 'utf8').trim();
    }
  }
} catch (error) {
  console.error(`[capture] Playwright runtime unavailable: ${error.message}`);
  process.exit(1);
}

const devices = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];

let browser;
try {
  try {
    browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 });
  } catch (error) {
    throw transient(`Browser launch failed: ${error.message}`);
  }

  for (const device of devices) {
    let context;
    try {
      context = await browser.newContext({
        viewport: { width: device.width, height: device.height },
        deviceScaleFactor: 1,
        isMobile: device.mobile,
        hasTouch: device.mobile,
        locale: 'pl-PL',
      });
    } catch (error) {
      throw transient(`Could not create ${device.name} browser context: ${error.message}`);
    }
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    const failures = [];
    page.on('pageerror', (error) => failures.push(`pageerror: ${error.message}`));
    page.on('response', (response) => {
      if (response.status() >= 400) {
        try {
          if (new URL(response.url()).origin === new URL(url).origin) {
            failures.push(`HTTP ${response.status()}: ${response.url()}`);
          }
        } catch { /* ignore malformed URLs */ }
      }
    });

    let response;
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    } catch (error) {
      throw transient(`${device.name}: navigation failed: ${error.message}`);
    }
    if (!response) throw transient(`${device.name}: navigation returned no response`);
    if (!response.ok()) {
      const status = response.status();
      const code = !status || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1;
      throw new CaptureError(`${device.name}: HTTP ${status} loading ${url}`, code);
    }

    // Wait for the game to finish booting and reporting a live world.
    try {
      await page.waitForFunction(
        () => window.__kauca?.ready === true && document.body.dataset.ready === 'true',
        null,
        { timeout: 30000 },
      );
    } catch (error) {
      const state = await page.evaluate(() => ({
        ready: document.body.dataset.ready || null,
        error: document.getElementById('error-text')?.textContent || null,
        loaderDone: !!document.getElementById('loader')?.classList.contains('loader-done'),
      })).catch(() => null);
      throw new CaptureError(`${device.name}: game did not become ready (${JSON.stringify(state)})`, 1);
    }

    // Wait for the loading overlay to clear and the first frames to settle.
    try {
      await page.waitForFunction(() => {
        const loader = document.getElementById('loader');
        if (!loader) return true;
        const style = getComputedStyle(loader);
        return style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) < 0.05;
      }, null, { timeout: 12000 });
    } catch {
      throw new CaptureError(`${device.name}: loading overlay did not clear`, 1);
    }
    await page.waitForTimeout(700);

    const snapshot = await page.evaluate(() => window.__kauca?.snapshot?.() || null);
    if (!snapshot || !snapshot.ready) throw new CaptureError(`${device.name}: game snapshot is not ready`, 1);
    if (!Array.isArray(snapshot.activePickups) || snapshot.activePickups.length < 8) {
      throw new CaptureError(`${device.name}: collectibles did not spawn (${snapshot.activePickups?.length})`, 1);
    }
    if (snapshot.activePickups.length && snapshot.activePickups.every((p, i, all) => i > 0 && p.x === all[0].x && p.z === all[0].z)) {
      throw new CaptureError(`${device.name}: collectibles are stacked at one point`, 1);
    }
    if (device.mobile) {
      const touchVisible = await page.evaluate(() => {
        const controls = document.getElementById('touch-controls');
        const joystick = document.getElementById('joystick');
        const upgrade = document.getElementById('upgrade-btn');
        if (!controls || !joystick || !upgrade) return false;
        return getComputedStyle(controls).display !== 'none'
          && getComputedStyle(joystick).display !== 'none'
          && upgrade.getBoundingClientRect().width > 0;
      });
      if (!touchVisible) throw new CaptureError('mobile: touch controls are not visible at 390x844', 1);
    }

    const file = join(output, `final-${device.name}.png`);
    try {
      await page.screenshot({ path: file, fullPage: false, animations: 'allow', timeout: 30000 });
    } catch (error) {
      if (error.name === 'TimeoutError' || !browser.isConnected()) {
        throw transient(`${device.name}: screenshot failed: ${error.message}`);
      }
      throw new CaptureError(`${device.name}: screenshot failed: ${error.message}`, 1);
    }
    if (!existsSync(file) || statSync(file).size < 1024 || readFileSync(file).subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
      throw new CaptureError(`${device.name}: screenshot did not produce a valid PNG`, 1);
    }
    if (failures.length) {
      throw new CaptureError(`${device.name}: page failures: ${failures.join('; ')}`, 1);
    }

    console.log(
      `[capture] ${device.name}: ${file} (${statSync(file).size} bytes) · pickups=${snapshot.activePickups.length}`
      + ` · money=${snapshot.money} · capacity=${snapshot.capacity}`,
    );
    await context.close();
  }
} catch (error) {
  console.error(`[capture] ${error.message}`);
  process.exitCode = error.exitCode || 1;
} finally {
  await browser?.close().catch((error) => {
    console.error(`[capture] browser close failed: ${error.message}`);
    process.exitCode ||= 75;
  });
}
