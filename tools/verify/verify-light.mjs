// MotherBoard live verification harness.
// Loads the live site in headless Chrome at phone and desktop widths,
// seeds the sample family if the first-run flow appears, screenshots the
// Board, and reports layout measurements as JSON.
// Usage: node verify.mjs [url]
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const TARGET = process.argv[2] || 'https://mothering.app/?v=verify';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = new globalThis.URL('./out/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function clickByText(page, patterns, never) {
  const clicked = await page.evaluate((pats, nev) => {
    const btns = [...document.querySelectorAll('button, [role="button"], a')];
    for (const b of btns) {
      const t = (b.textContent || '').trim();
      if (!t || b.offsetParent === null) continue;
      if (nev.some(n => new RegExp(n, 'i').test(t))) continue;
      if (pats.some(p => new RegExp(p, 'i').test(t))) { b.click(); return t; }
    }
    return null;
  }, patterns, never);
  return clicked;
}

async function run(browser, name, viewport) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await page.setViewport(viewport);
  await page.goto(TARGET, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(1200);
  // First-run flow: bring in the sample family, then step through gently.
  const NEVER = ['unlock', 'buy', 'pay', 'delete', 'remove', 'sign out', 'reset'];
  let t = await clickByText(page, ['sample family'], NEVER);
  if (t) {
    await sleep(800);
    for (let i = 0; i < 6; i++) {
      const c = await clickByText(page, ['^continue$', '^next$', '^start', '^done$', '^skip', 'get started', "let's go", '^finish$'], NEVER);
      if (!c) break;
      await sleep(700);
    }
  }
  await sleep(600);
  const metrics = await page.evaluate(() => {
    const de = document.documentElement;
    const header = document.querySelector('header.top');
    const tabs = [...document.querySelectorAll('nav.tabs button, .tabs button')].map(b => Math.round(b.getBoundingClientRect().height));
    const cards = [...document.querySelectorAll('.boardgrid .card h2, .grid .card h2')].map(h => h.textContent.trim());
    const mealTag = [...document.querySelectorAll('.tag')].find(s => /breakfast/i.test(s.textContent || ''));
    return {
      innerWidth: window.innerWidth,
      scrollWidth: de.scrollWidth,
      horizontalOverflow: de.scrollWidth > window.innerWidth + 1,
      headerHeight: header ? Math.round(header.getBoundingClientRect().height) : null,
      tabHeights: tabs,
      cardTitles: cards,
      breakfastTagLines: mealTag ? Math.round(mealTag.getBoundingClientRect().height / parseFloat(getComputedStyle(mealTag).lineHeight || 20)) : null,
      hasDeviceMenu: !!document.querySelector('.device-menu summary'),
      verseInHeader: header ? /Proverbs 31:27/.test(header.textContent || '') : false,
    };
  });
  await page.screenshot({ path: OUT + name + '.png', fullPage: true });
  await page.close();
  return { name, ...metrics };
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars'],
  userDataDir: '/tmp/mb-verify-profile',
});
try {
  const mobile = await run(browser, 'board-mobile-390', { width: 390, height: 844, isMobile: true, hasTouch: true });
  const desktop = await run(browser, 'board-desktop-1440', { width: 1440, height: 900 });
  console.log(JSON.stringify({ mobile, desktop }, null, 2));
} finally {
  await browser.close();
}
