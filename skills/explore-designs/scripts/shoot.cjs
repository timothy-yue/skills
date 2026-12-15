#!/usr/bin/env node
// Renders a self-contained HTML mock to PNGs with the Playwright already
// installed in the current project. Run it from the project root.
//
//   node shoot.cjs <mock.html> [--show <js>] [--scroll <selector>]
//                              [--name <suffix>] [--out <dir>] [--narrow <px>]
//
// Writes <mock>[-suffix]-light.png and -dark.png (full page, 1600 wide) and
// <mock>[-suffix]-light-viewport.png (1512x950). With --narrow, also writes
// <mock>[-suffix]-light-<px>.png (full page at that width).

const path = require('node:path');
const { pathToFileURL } = require('node:url');

const args = process.argv.slice(2);
const file = args.find((arg, index) => !arg.startsWith('--') && !(args[index - 1] ?? '').startsWith('--'));

function option(name) {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? undefined : args[index + 1];
}

if (!file) {
  console.error('usage: node shoot.cjs <mock.html> [--show <js>] [--scroll <selector>] [--name <suffix>] [--out <dir>] [--narrow <px>]');
  process.exit(2);
}

function loadPlaywright() {
  for (const name of ['playwright', '@playwright/test', 'playwright-core']) {
    try {
      return require(require.resolve(name, { paths: [process.cwd()] }));
    } catch {
      // try the next package name
    }
  }
  console.error(`No Playwright found from ${process.cwd()}. Run this from a project that has it installed; do not install it.`);
  process.exit(1);
}

const show = option('show');
const narrow = option('narrow') === undefined ? undefined : Number(option('narrow'));
if (narrow !== undefined && !(Number.isInteger(narrow) && narrow > 0)) {
  console.error('--narrow needs a width in pixels, such as 390');
  process.exit(2);
}
const scroll = option('scroll');
const suffix = option('name') ? `-${option('name')}` : '';
const source = path.resolve(file);
const outDir = path.resolve(option('out') ?? path.dirname(source));
const base = path.join(outDir, path.basename(source, path.extname(source)) + suffix);

async function open(browser, viewport, colorScheme) {
  const page = await browser.newPage({ viewport, colorScheme });
  await page.goto(pathToFileURL(source).href);
  // Mocks open in light mode; force the theme being captured.
  await page.evaluate((theme) => { document.documentElement.dataset.theme = theme; }, colorScheme);
  await page.evaluate(() => document.fonts.ready);
  if (show) await page.evaluate(show);
  await page.waitForTimeout(300);
  return page;
}

(async () => {
  const { chromium } = loadPlaywright();
  let browser;
  try {
    browser = await chromium.launch();
  } catch (error) {
    console.error(`Playwright could not launch Chromium: ${error.message.split('\n')[0]}`);
    console.error('The project has Playwright but not its browser build. Do not install it; ask the owner or use another browser.');
    process.exit(1);
  }

  try {
    for (const theme of ['light', 'dark']) {
      const page = await open(browser, { width: 1600, height: 1000 }, theme);
      await page.screenshot({ path: `${base}-${theme}.png`, fullPage: true });
      console.log(`${base}-${theme}.png`);
      await page.close();
    }

    const page = await open(browser, { width: 1512, height: 950 }, 'light');
    if (scroll) {
      const found = await page.evaluate((selector) => {
        const target = document.querySelector(selector);
        if (!target) return false;
        scrollTo(0, target.getBoundingClientRect().top + scrollY);
        return true;
      }, scroll);
      if (!found) console.warn(`--scroll: nothing matches ${scroll}`);
      await page.waitForTimeout(200);
    }
    await page.screenshot({ path: `${base}-light-viewport.png` });
    console.log(`${base}-light-viewport.png`);

    const overflowsX = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    console.log(overflowsX ? 'WARNING: the page scrolls horizontally at 1512px' : 'no horizontal overflow at 1512px');
    await page.close();

    if (narrow) {
      const small = await open(browser, { width: narrow, height: 900 }, 'light');
      await small.screenshot({ path: `${base}-light-${narrow}.png`, fullPage: true });
      console.log(`${base}-light-${narrow}.png`);
      const smallOverflows = await small.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      console.log(smallOverflows ? `WARNING: the page scrolls horizontally at ${narrow}px` : `no horizontal overflow at ${narrow}px`);
      await small.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
