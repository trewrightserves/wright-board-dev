// MotherBoard live verification harness.
// Loads the live site in headless Chrome at phone and desktop widths,
// opens the current example-board action if setup appears, screenshots the
// Board, and reports layout measurements as JSON.
// Usage: node verify.mjs [url]
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';

const TARGET = process.argv[2] || 'https://mothering.app/?v=verify';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = process.env.MB_VERIFY_OUT || new globalThis.URL('./out/pass29/light/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Open only a visible matching action, while excluding destructive and payment choices. */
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

/* Exercise the current example flow and assert a real headerless board before capturing it. */
async function run(browser, name, viewport) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await page.setViewport(viewport);
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request',request=>{
    const url=new URL(request.url());
    if(url.origin===new URL(TARGET).origin||['data:','blob:'].includes(url.protocol))request.continue();
    else request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(TARGET, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(1200);
  // First-run flow: bring in the sample family, then step through gently.
  const NEVER = ['unlock', 'buy', 'pay', 'delete', 'remove', 'sign out', 'reset'];
  let t = await clickByText(page, ['^Explore the example board first$', 'sample family'], NEVER);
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
    const header = document.querySelector('header.setup-shell');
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
      hasMoreScreenControls: !!document.querySelector('#moreControls #viewerSel'),
      verseInHeader: header ? /Proverbs 31:27/.test(header.textContent || '') : false,
    };
  });
  assert.equal(metrics.horizontalOverflow,false);
  assert(metrics.cardTitles.includes('Calendar')&&await page.$('#boardClockTime'),'The harness must reach the actual hero Board');
  assert.equal(metrics.headerHeight,null);
  assert.deepEqual(errors,[]);
  await page.screenshot({ path: OUT + name + '.png', fullPage: true });
  await page.close();
  return { name, ...metrics };
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--disable-gpu', '--hide-scrollbars'],
});
try {
  const mobile = await run(browser, 'board-mobile-390', { width: 390, height: 844, isMobile: true, hasTouch: true });
  const desktop = await run(browser, 'board-desktop-1440', { width: 1440, height: 900 });
  console.log(JSON.stringify({ mobile, desktop }, null, 2));
} finally {
  await browser.close();
}
