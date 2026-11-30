import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

export const DEFAULT_BUNDLE_PATH = 'file://' + resolve('bundle/dist/index.html');

export const VERIFY_ACTIONS = {
  'status': 'Queries current simulation state snapshot',
  'step': 'Advances simulation by specified seconds or ticks',
  'pause': 'Pauses active simulation stage',
  'resume': 'Resumes paused simulation stage',
  'mark': 'Simulates a Marker press event on the active stage',
};

export async function runVerifyCli(options = {}) {
  const {
    bundleUrl = DEFAULT_BUNDLE_PATH,
    command = 'status',
    stepSeconds = 1.0,
    screenshotPath = null,
    tracePath = null,
    viewport = { width: 360, height: 640 },
  } = options;

  const customChrome = process.env.CHROME_BIN || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const defaultLinuxChrome = '/usr/bin/google-chrome';
  const executablePath = customChrome || (existsSync(defaultLinuxChrome) ? defaultLinuxChrome : undefined);

  const launchOptions = {
    args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
  };
  if (executablePath) {
    launchOptions.executablePath = executablePath;
  }

  const browser = await chromium.launch(launchOptions);

  const context = await browser.newContext({ viewport });
  if (tracePath) {
    await context.tracing.start({ screenshots: true, snapshots: true });
  }

  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('Framebuffer status: Framebuffer Unsupported')) {
        consoleErrors.push(text);
      }
    }
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  try {
    await page.goto(bundleUrl);
    await page.waitForTimeout(1000);

    let resultState = null;

    if (command === 'status') {
      resultState = await page.evaluate(() => {
        const s = window.__leadmate?.scene?.();
        if (!s || !s.sim) return null;
        return {
          time: s.sim.time,
          reaction_tier: s.sim.tier,
          dog_mode: s.sim.dogMode,
          tension_ratio: s.sim.tensionRatio ?? (s.sim.leash ? s.sim.leash.ratio : null),
          handler: s.sim.handler ? { x: s.sim.handler.x, y: s.sim.handler.y } : null,
          dog: s.sim.dog ? { x: s.sim.dog.x, y: s.sim.dog.y } : null,
          meters: s.sim.meters ? s.sim.meters.map((m) => ({ id: m.id, value: m.value, target: m.target })) : [],
          is_paused: Boolean(s.isPaused),
        };
      });
    } else if (command === 'step') {
      resultState = await page.evaluate((secs) => {
        const s = window.__leadmate?.scene?.();
        if (!s || !s.sim) return null;
        const ticks = Math.round(secs * 30);
        for (let i = 0; i < ticks; i++) {
          if (s.stepSimulation) s.stepSimulation();
          else if (s.simTick) s.simTick();
        }
        return {
          time: s.sim.time,
          reaction_tier: s.sim.tier,
          dog_mode: s.sim.dogMode,
        };
      }, stepSeconds);
    } else if (command === 'pause' || command === 'resume') {
      resultState = await page.evaluate((cmd) => {
        const s = window.__leadmate?.scene?.();
        if (cmd === 'pause') s?.pauseStage?.();
        else s?.resumeStage?.();
        return { is_paused: Boolean(s?.isPaused) };
      }, command);
    } else if (command === 'mark') {
      await page.keyboard.press('Space');
      resultState = await page.evaluate(() => {
        const s = window.__leadmate?.scene?.();
        if (s && s.markerPressed !== undefined) s.markerPressed = true;
        if (!s || !s.sim) return null;
        return {
          time: s.sim.time,
          reaction_tier: s.sim.tier,
          dog_mode: s.sim.dogMode,
          tension_ratio: s.sim.tensionRatio ?? (s.sim.leash ? s.sim.leash.ratio : null),
          is_paused: Boolean(s.isPaused),
        };
      });
    }

    if (screenshotPath) {
      await page.screenshot({ path: screenshotPath });
    }

    if (tracePath) {
      await context.tracing.stop({ path: tracePath });
    }

    await browser.close();

    return {
      status: 'ok',
      command,
      sim_state: resultState,
      console_errors: consoleErrors,
      artifacts: {
        screenshot: screenshotPath ?? undefined,
        trace: tracePath ?? undefined,
      },
    };
  } catch (err) {
    if (tracePath) {
      await context.tracing.stop({ path: tracePath }).catch(() => {});
    }
    await browser.close().catch(() => {});
    return {
      status: 'error',
      command,
      error: err.message,
      console_errors: consoleErrors,
    };
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  let command = 'status';
  let snapshot = false;
  let screenshotPath = null;
  let tracePath = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--snapshot') snapshot = true;
    else if (args[i] === '--screenshot' && args[i + 1]) screenshotPath = args[++i];
    else if (args[i] === '--trace' && args[i + 1]) tracePath = args[++i];
    else if (!args[i].startsWith('--')) command = args[i];
  }

  runVerifyCli({ command, screenshotPath, tracePath }).then((res) => {
    if (snapshot || !process.stdout.isTTY) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log('LeadMate Verification CLI Result:');
      console.log(JSON.stringify(res, null, 2));
    }
  });
}
