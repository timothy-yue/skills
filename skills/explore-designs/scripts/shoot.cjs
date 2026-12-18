#!/usr/bin/env node
// Renders a self-contained HTML mock to PNGs with a browser already on this
// machine. Needs Node and any Chrome or Chromium; installs nothing.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const USAGE = `usage: node shoot.cjs <mock.html> [options]

Captures each element marked data-view on its own, in light and dark, as
<mock>-<view>-<theme>.png beside the mock. A mock with no data-view is
captured whole as <mock>-<theme>.png. Each capture is also cut into
screen-height pieces at full size, <name>-screen1.png, <name>-screen2.png
and so on, for looking at without shrinking. Reports horizontal overflow,
broken images, script errors and views that #<view> does not open; exits 1
if it finds any.

  --view <id,id>   capture only these views
  --theme <name>   capture only light or only dark
  --width <px>     page width (default 1600)
  --height <px>    screen height for the screen captures (default 1000)
  --run <js>       run an expression before each capture, such as a click
  --name <suffix>  add a suffix, so --run captures keep the plain ones
  --out <dir>      write the PNGs somewhere else

CHROME_PATH overrides the browser it finds.`;

function fail(message, code = 2) {
  console.error(message);
  process.exit(code);
}

function parseArgs(argv) {
  const options = { width: '1600', height: '1000' };
  const known = ['view', 'theme', 'width', 'height', 'run', 'name', 'out'];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      process.exit(0);
    }
    if (!arg.startsWith('--')) {
      if (options.file) fail(`unexpected argument: ${arg}\n\n${USAGE}`);
      options.file = arg;
      continue;
    }
    const name = arg.slice(2);
    if (!known.includes(name)) fail(`unknown option: ${arg}\n\n${USAGE}`);
    if (argv[i + 1] === undefined) fail(`${arg} needs a value`);
    options[name] = argv[(i += 1)];
  }
  if (!options.file) fail(USAGE);
  if (!fs.existsSync(options.file)) fail(`no such file: ${options.file}`);
  if (!/^[1-9]\d*$/.test(options.width)) fail('--width needs a number of pixels');
  if (!/^[1-9]\d*$/.test(options.height)) fail('--height needs a number of pixels');
  if (options.theme && !['light', 'dark'].includes(options.theme)) fail('--theme is light or dark');
  return options;
}

function findBrowser() {
  const home = os.homedir();
  const candidates = [
    process.env.CHROME_PATH,
    ...['', home].flatMap((root) => [
      `${root}/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`,
      `${root}/Applications/Chromium.app/Contents/MacOS/Chromium`,
      `${root}/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge`,
      `${root}/Applications/Brave Browser.app/Contents/MacOS/Brave Browser`,
    ]),
    ...(process.env.PATH ?? '').split(path.delimiter).flatMap((dir) =>
      ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map((bin) => path.join(dir, bin))),
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  const found = candidates.find((file) => file && fs.existsSync(file));
  if (!found) fail('No Chrome or Chromium found. Set CHROME_PATH, or capture with another browser tool.', 1);
  return found;
}

// Chrome DevTools Protocol over a pipe: null-delimited JSON on fds 3 and 4.
function connect(browser) {
  const pending = new Map();
  const listeners = new Set();
  let buffer = '';
  let nextId = 0;

  browser.stdio[4].setEncoding('utf8');
  browser.stdio[4].on('data', (chunk) => {
    const messages = (buffer + chunk).split('\0');
    buffer = messages.pop();
    for (const raw of messages) {
      const message = JSON.parse(raw);
      if (!message.id) {
        for (const listener of listeners) listener(message);
        continue;
      }
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
  });

  function rejectAll(reason) {
    for (const { reject } of pending.values()) reject(new Error(reason));
    pending.clear();
  }
  browser.on('error', (error) => rejectAll(`could not start the browser: ${error.message}`));
  browser.on('exit', () => rejectAll('the browser closed early'));
  browser.stdio[3].on('error', () => rejectAll('the browser closed early'));

  return {
    listeners,
    send(method, params = {}, sessionId) {
      nextId += 1;
      const id = nextId;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        browser.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
      });
    },
  };
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function openPage(client, url, width, screenHeight) {
  const { targetId } = await client.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await client.send('Target.attachToTarget', { targetId, flatten: true });
  const errors = [];
  let loaded;
  const load = new Promise((resolve) => { loaded = resolve; });
  const listener = (message) => {
    if (message.sessionId !== sessionId) return;
    if (message.method === 'Page.loadEventFired') loaded();
    if (message.method === 'Runtime.exceptionThrown') {
      const details = message.params.exceptionDetails;
      errors.push((details.exception?.description ?? details.text).split('\n')[0]);
    }
  };
  client.listeners.add(listener);

  const send = (method, params) => client.send(method, params, sessionId);
  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) {
      throw new Error((result.exceptionDetails.exception?.description ?? result.exceptionDetails.text).split('\n')[0]);
    }
    return result.result.value;
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height: screenHeight, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  // A slow remote font or photo should not hang the capture.
  await Promise.race([load, wait(15000)]);

  return {
    send,
    evaluate,
    errors,
    async close() {
      client.listeners.delete(listener);
      await client.send('Target.closeTarget', { targetId });
    },
  };
}

// Leaves only this view showing, including in mocks that lay every view out on
// one page. Returns whether the mock had already opened it from the URL hash.
const isolate = (view) => `(() => {
  const all = [...document.querySelectorAll('[data-view]')];
  const wanted = all.find((el) => el.dataset.view === ${JSON.stringify(view)});
  const opened = wanted.getClientRects().length > 0;
  for (const el of all) {
    el.hidden = el !== wanted;
    if (el !== wanted) el.style.setProperty('display', 'none', 'important');
  }
  scrollTo(0, 0);
  return opened;
})()`;

const settle = `Promise.race([
  document.fonts.ready.then(() => new Promise((done) => setTimeout(done, 350))),
  new Promise((done) => setTimeout(done, 5000)),
])`;

const measure = `(() => {
  const root = document.documentElement;
  const shown = [...document.images].filter((img) => img.getClientRects().length);
  return {
    height: Math.ceil(Math.max(document.body.getBoundingClientRect().bottom + scrollY, 200)),
    overflow: root.scrollWidth - root.clientWidth,
    broken: shown.filter((img) => img.complete && !img.naturalWidth).map((img) => img.currentSrc.slice(0, 100) || '(no src)'),
  };
})()`;

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const source = path.resolve(options.file);
  const url = pathToFileURL(source).href;
  const width = Number(options.width);
  const screenHeight = Number(options.height);
  const outDir = path.resolve(options.out ?? path.dirname(source));
  const themes = options.theme ? [options.theme] : ['light', 'dark'];
  const stem = path.basename(source, path.extname(source));
  fs.mkdirSync(outDir, { recursive: true });

  const executable = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'shoot-'));
  const browser = spawn(executable, [
    '--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--disable-gpu', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const exited = new Promise((resolve) => { browser.on('exit', resolve); browser.on('error', resolve); });

  const problems = new Set();
  const client = connect(browser);
  try {

    const probe = await openPage(client, url, width, screenHeight);
    const all = await probe.evaluate("[...document.querySelectorAll('[data-view]')].map((el) => el.dataset.view)");
    await probe.close();

    let views = all.length ? all : [undefined];
    if (options.view) {
      views = options.view.split(',').map((view) => view.trim());
      const missing = views.filter((view) => !all.includes(view));
      if (missing.length) throw new Error(`no data-view "${missing.join('", "')}"; the mock has: ${all.join(', ') || 'none'}`);
    }

    for (const view of views) {
      for (const theme of themes) {
        const where = view ?? 'page';
        const page = await openPage(client, view === undefined ? url : `${url}#${encodeURIComponent(view)}`, width, screenHeight);
        await page.evaluate(`document.documentElement.dataset.theme = '${theme}'`);
        if (view !== undefined && !(await page.evaluate(isolate(view)))) {
          problems.add(`${where}: #${view} does not open this view`);
        }
        if (options.run) await page.evaluate(options.run);
        await page.evaluate(settle);
        const { height, overflow, broken } = await page.evaluate(measure);

        const capture = async (y, h) => {
          const { data } = await page.send('Page.captureScreenshot', {
            format: 'png',
            captureBeyondViewport: true,
            clip: { x: 0, y, width, height: h, scale: 1 },
          });
          return Buffer.from(data, 'base64');
        };
        const name = [stem, view?.replace(/[^\w-]+/g, '-'), options.name, theme].filter(Boolean).join('-');
        const file = path.join(outDir, `${name}.png`);
        fs.writeFileSync(file, await capture(0, height));
        console.log(`${file}  ${width}x${height}`);

        const screens = Math.ceil(height / screenHeight);
        for (let n = 0; n < screens; n += 1) {
          const y = n * screenHeight;
          fs.writeFileSync(path.join(outDir, `${name}-screen${n + 1}.png`), await capture(y, Math.min(screenHeight, height - y)));
        }
        console.log(`  + ${screens} screen capture${screens === 1 ? '' : 's'}, ${name}-screen1.png to -screen${screens}.png`);

        if (overflow > 0) problems.add(`${where}: ${overflow}px wider than the ${width}px page`);
        for (const src of broken) problems.add(`${where}: image did not load: ${src}`);
        for (const error of page.errors) problems.add(`${where}: ${error}`);
        await page.close();
      }
    }
  } finally {
    // Let the browser shut down its helpers, or they recreate the profile.
    client.send('Browser.close').catch(() => {});
    await Promise.race([exited, wait(5000)]);
    browser.kill();
    await exited;
    await wait(200);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }

  for (const problem of problems) console.error(`PROBLEM  ${problem}`);
  if (problems.size) process.exitCode = 1;
}

main().catch((error) => fail(`shoot: ${error.message}`, 1));
