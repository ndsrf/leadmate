import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

export const DEFAULT_BUNDLE_PATH = 'file://' + resolve('bundle/dist/index.html');
export const DEFAULT_SHELL_URL = process.env.SHELL_URL || 'http://localhost:8081';

export const VERIFY_ACTIONS = {
  status: 'Queries current simulation state snapshot',
  move: 'Moves Handler freely in simulation: --direction <w|s|a|d|x,y> --seconds <n> --quick',
  cue: 'Simulates calling a Cue ("Let\'s Go" or "Leave It"): --cue <lets-go|leave-it>',
  pause: 'Pauses active simulation stage',
  resume: 'Resumes paused simulation stage',
  mark: 'Simulates a Marker press event on the active stage',
  shell: 'Inspects or navigates the React Native shell app outside the simulator: --url <url>',
  play: 'Launches an interactive browser window to freely play with the simulator or shell',
};

const CARDINAL_KEYS = {
  up: 'KeyW',
  w: 'KeyW',
  forward: 'KeyW',
  down: 'KeyS',
  s: 'KeyS',
  backward: 'KeyS',
  left: 'KeyA',
  a: 'KeyA',
  right: 'KeyD',
  d: 'KeyD',
};

const CUE_KEYS = {
  'lets-go': { key: 'KeyC', type: 'lets-go' },
  'leave-it': { key: 'KeyL', type: 'leave-it' },
};

async function readSimSnapshot(page, { includeMeters = false, beforePos = null } = {}) {
  return page.evaluate(({ withMeters, before }) => {
    const s = window.__leadmate?.scene?.();
    if (!s || !s.sim) return null;
    const handler = s.sim.handler ? { x: s.sim.handler.x, y: s.sim.handler.y } : null;
    const snap = {
      time: s.sim.time,
      reaction_tier: s.sim.tier,
      dog_mode: s.sim.dogMode,
      tension_ratio: s.sim.tensionRatio ?? (s.sim.leash ? s.sim.leash.ratio : null),
      handler,
      dog: s.sim.dog ? { x: s.sim.dog.x, y: s.sim.dog.y } : null,
      is_paused: Boolean(s.isPaused),
    };
    if (withMeters) {
      snap.meters = s.sim.meters ? s.sim.meters.map((m) => ({ id: m.id, value: m.value, target: m.target })) : [];
    }
    if (before && handler) {
      snap.distance_walked = Number(Math.hypot(handler.x - before.x, handler.y - before.y).toFixed(2));
    } else if (before !== null) {
      snap.distance_walked = 0;
    }
    return snap;
  }, { withMeters: includeMeters, before: beforePos });
}

export async function runVerifyCli(options = {}) {
  const {
    bundleUrl = DEFAULT_BUNDLE_PATH,
    shellUrl = DEFAULT_SHELL_URL,
    command = 'status',
    direction = 'forward',
    stepSeconds = 1.0,
    strength = 1.0,
    quick = false,
    cueType = 'lets-go',
    clickSelector = null,
    target = 'sim',
    interactive = false,
    timeoutMs = 60000,
    screenshotPath = null,
    tracePath = null,
    viewport = { width: 360, height: 640 },
  } = options;

  const isPlay = command === 'play' || command === 'open' || interactive;
  const customChrome = process.env.CHROME_BIN || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const defaultLinuxChrome = '/usr/bin/google-chrome';
  const executablePath = customChrome || (existsSync(defaultLinuxChrome) ? defaultLinuxChrome : undefined);

  const launchOptions = {
    headless: !isPlay,
    args: isPlay
      ? ['--no-sandbox']
      : ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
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
    if (command === 'shell') {
      try {
        await page.goto(shellUrl, { timeout: 10000 });
        if (clickSelector) {
          await page.click(clickSelector, { timeout: 5000 });
          await page.waitForTimeout(500);
        }
        const shellState = await page.evaluate(() => {
          const dog = localStorage.getItem('leadmate.dog');
          return {
            title: document.title,
            text_preview: document.body?.innerText?.slice(0, 300).replace(/\n+/g, ' ') || '',
            has_dog_record: Boolean(dog),
            url: window.location.href,
          };
        });
        if (screenshotPath) await page.screenshot({ path: screenshotPath });
        return {
          status: 'ok',
          command: 'shell',
          shell_state: shellState,
          console_errors: consoleErrors,
          artifacts: { screenshot: screenshotPath ?? undefined, trace: tracePath ?? undefined },
        };
      } catch (err) {
        return {
          status: 'unreachable',
          command: 'shell',
          message: `Could not connect to shell at ${shellUrl}. Start the web shell with: npm run web`,
          error: err.message,
        };
      }
    }

    if (isPlay) {
      const targetUrl = target === 'shell' ? shellUrl : bundleUrl;
      await page.goto(targetUrl);
      console.log(`Interactive play session launched at ${targetUrl}. Use keyboard and mouse to play. (Closing window ends session).`);
      await Promise.race([
        new Promise((resolve) => page.on('close', resolve)),
        new Promise((resolve) => setTimeout(resolve, timeoutMs)),
      ]);
      return { status: 'ok', command: 'play', target: targetUrl };
    }

    await page.goto(bundleUrl);
    await page.waitForTimeout(1000);

    let resultState = null;

    if (command === 'status') {
      resultState = await readSimSnapshot(page, { includeMeters: true });
    } else if (command === 'move') {
      const beforePos = await page.evaluate(() => {
        const s = window.__leadmate?.scene?.();
        return s?.sim?.handler ? { x: s.sim.handler.x, y: s.sim.handler.y } : null;
      });

      const normalizedDir = String(direction).toLowerCase().trim();
      const cardinalKey = CARDINAL_KEYS[normalizedDir];
      if (cardinalKey) {
        const key = quick ? 'Digit2' : cardinalKey;
        await page.keyboard.down(key);
        await page.waitForTimeout(Math.round(stepSeconds * 1000));
        await page.keyboard.up(key);
      } else if (normalizedDir.includes(',')) {
        const [rawDx, rawDy] = normalizedDir.split(',').map(Number);
        const dx = Number.isFinite(rawDx) ? rawDx : 1;
        const dy = Number.isFinite(rawDy) ? rawDy : 0;
        await page.evaluate(({ dx, dy, str }) => {
          const s = window.__leadmate?.scene?.();
          if (s) {
            s.joy = {
              id: 999,
              base: { x: 100, y: 100 },
              knob: { x: 100 + dx * 50 * str, y: 100 + dy * 50 * str },
            };
          }
        }, { dx, dy, str: strength });
        await page.waitForTimeout(Math.round(stepSeconds * 1000));
        await page.evaluate(() => {
          const s = window.__leadmate?.scene?.();
          if (s && s.joy?.id === 999) s.joy = null;
        });
      } else {
        const fallbackKey = quick ? 'Digit2' : 'KeyW';
        await page.keyboard.down(fallbackKey);
        await page.waitForTimeout(Math.round(stepSeconds * 1000));
        await page.keyboard.up(fallbackKey);
      }

      resultState = await readSimSnapshot(page, { beforePos });
    } else if (command === 'pause' || command === 'resume') {
      resultState = await page.evaluate((cmd) => {
        const s = window.__leadmate?.scene?.();
        if (cmd === 'pause') s?.pauseStage?.();
        else s?.resumeStage?.();
        return { is_paused: Boolean(s?.isPaused) };
      }, command);
    } else if (command === 'mark') {
      await page.keyboard.press('Space');
      await page.evaluate(() => {
        const s = window.__leadmate?.scene?.();
        if (s && s.markerPressed !== undefined) s.markerPressed = true;
      });
      resultState = await readSimSnapshot(page);
    } else if (command === 'cue') {
      const normalizedCue = String(cueType).toLowerCase().trim();
      const cueSpec = CUE_KEYS[normalizedCue] ?? CUE_KEYS['lets-go'];
      await page.keyboard.press(cueSpec.key);
      await page.waitForTimeout(100);
      await page.evaluate((type) => {
        const s = window.__leadmate?.scene?.();
        if (s && s.cuePressed === null) s.cuePressed = type;
      }, cueSpec.type);
      resultState = await readSimSnapshot(page);
    } else {
      throw new Error(`Unknown command '${command}'. Expected one of: ${Object.keys(VERIFY_ACTIONS).join(', ')}`);
    }

    if (screenshotPath) {
      await page.screenshot({ path: screenshotPath });
    }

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
    return {
      status: 'error',
      command,
      error: err.message,
      console_errors: consoleErrors,
    };
  } finally {
    if (tracePath) {
      await context.tracing.stop({ path: tracePath }).catch(() => {});
    }
    await browser.close().catch(() => {});
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  let command = 'status';
  let snapshot = false;
  let screenshotPath = null;
  let tracePath = null;
  let direction = 'forward';
  let stepSeconds = 1.0;
  let strength = 1.0;
  let quick = false;
  let cueType = 'lets-go';
  let shellUrl = process.env.SHELL_URL || 'http://localhost:8081';
  let interactive = false;
  let timeoutMs = 60000;
  let target = 'sim';
  let clickSelector = null;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--snapshot') snapshot = true;
    else if (a === '--screenshot' && args[i + 1]) screenshotPath = args[++i];
    else if (a === '--trace' && args[i + 1]) tracePath = args[++i];
    else if (a === '--direction' && args[i + 1]) direction = args[++i];
    else if (a === '--seconds' && args[i + 1]) stepSeconds = Number(args[++i]);
    else if (a === '--strength' && args[i + 1]) strength = Number(args[++i]);
    else if (a === '--quick') quick = true;
    else if (a === '--cue' && args[i + 1]) cueType = args[++i];
    else if (a === '--url' && args[i + 1]) shellUrl = args[++i];
    else if (a === '--target' && args[i + 1]) target = args[++i];
    else if (a === '--click' && args[i + 1]) clickSelector = args[++i];
    else if (a === '--interactive' || a === '--headful') interactive = true;
    else if (a === '--timeout' && args[i + 1]) timeoutMs = Number(args[++i]);
    else if (!a.startsWith('--')) command = a;
  }

  runVerifyCli({
    command,
    direction,
    stepSeconds,
    strength,
    quick,
    cueType,
    shellUrl,
    target,
    clickSelector,
    interactive,
    timeoutMs,
    screenshotPath,
    tracePath,
  }).then((res) => {
    if (snapshot || !process.stdout.isTTY) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log('LeadMate Verification CLI Result:');
      console.log(JSON.stringify(res, null, 2));
    }
  });
}
