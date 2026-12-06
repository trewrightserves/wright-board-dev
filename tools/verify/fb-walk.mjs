import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const OUT = '/tmp/fb-walk';
fs.mkdirSync(OUT, { recursive: true });
const EMAIL = 'tre+wb-study4@onecubeup.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const log = m => { console.log(m); fs.appendFileSync(OUT + '/status.txt', m + '\n'); };

const exe = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--no-sandbox'], userDataDir: '/tmp/fb-walk-profile' });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await p.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');

async function heading() {
  return await p.evaluate(() => {
    const h = document.querySelector('h1, h2, h3');
    return h ? h.textContent.trim().slice(0, 80) : '(no heading)';
  }).catch(() => '(err)');
}
async function shot(name) { await sleep(1200); await p.screenshot({ path: `${OUT}/${name}.png` }); log('shot ' + name + ' :: ' + await heading()); }
async function clickText(texts, opts = {}) {
  const found = await p.evaluate(ts => {
    const els = [...document.querySelectorAll('button, a, [role="button"]')];
    for (const t of ts) {
      const el = els.find(e => (e.textContent || '').trim() === t) || els.find(e => (e.textContent || '').trim().startsWith(t));
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); return t; }
    }
    return null;
  }, texts);
  log('click ' + JSON.stringify(texts) + ' -> ' + found);
  await sleep(opts.wait ?? 1800);
  return found;
}
// Type into the nth visible text-like input (0-based), optionally filtered by a predicate on attributes.
async function typeNth(n, value, label, attrMatch) {
  const handles = await p.$$('input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="submit"]):not([type="button"]), textarea');
  const vis = [];
  for (const h of handles) { if (await h.boundingBox()) vis.push(h); }
  let target = null;
  if (attrMatch) {
    for (const h of vis) {
      const ok = await p.evaluate((el, m) => ((el.getAttribute('placeholder') || '') + '|' + (el.getAttribute('name') || '') + '|' + (el.getAttribute('type') || '') + '|' + (el.getAttribute('autocomplete') || '')).toLowerCase().includes(m), h, attrMatch);
      if (ok) { target = h; break; }
    }
  }
  if (!target) target = vis[n];
  if (!target) { log('MISS input ' + label + ' (visible inputs: ' + vis.length + ')'); return false; }
  await target.click(); await target.type(value, { delay: 30 });
  const val = await p.evaluate(el => el.value, target);
  log('typed ' + label + ' -> "' + val + '"');
  await sleep(500); return val === value;
}

try {
  await p.goto('https://fridgeboard.me/app', { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(2500);
  await shot('01-intro');
  await clickText(["Let's start", 'Let’s start', 'Get started', 'Start']);
  await shot('02-app-store-note');
  await clickText(['Next: put it on this phone', 'Next', 'Continue']);
  await shot('03-install');
  await clickText(['Skip for now and sign in here', 'Skip for now', 'Skip', 'Next']);
  await shot('04-email');
  if (!await typeNth(0, EMAIL, 'email', 'mail')) throw new Error('email input not found');
  await clickText(['Email me a code', 'Continue', 'Sign in', 'Next', 'Send code', 'Submit']);
  await shot('05-code');
  let code = '';
  for (let i = 0; i < 720; i++) {
    if (fs.existsSync('/tmp/fb-code.txt')) { code = fs.readFileSync('/tmp/fb-code.txt', 'utf8').trim(); if (code) break; }
    await sleep(5000);
  }
  if (!code) throw new Error('code file never arrived');
  log('code received');
  if (!await typeNth(0, code, 'code')) throw new Error('code input not found');
  await p.keyboard.press('Enter');
  await sleep(800);
  await clickText(['Sign in', 'Verify', 'Continue', 'Next']);
  await sleep(2500);
  await shot('06-profile');
  await typeNth(0, 'Tre', 'first name', 'sam');
  // scroll down to reveal the terms row, tick the checkbox if present
  await p.evaluate(() => window.scrollBy(0, 600));
  await sleep(600);
  const cbState = await p.evaluate(() => {
    const cb = document.querySelector('input[type="checkbox"]');
    if (!cb) return 'none';
    if (!cb.checked) { const lab = cb.closest('label') || cb; lab.click(); }
    return cb.checked ? 'checked' : 'still-unchecked';
  });
  log('terms checkbox: ' + cbState);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sleep(500);
  await clickText(['Next', 'Continue']);
  await shot('07-household');
  await typeNth(0, 'Study Four', 'household name');
  await typeNth(1, 'Chicago', 'town', 'town');
  await sleep(2200);
  await clickText(['Chicago'], { wait: 1200 });
  await clickText(['Next', 'Continue']);
  await shot('08-members');
  await clickText(['Next', 'Continue', 'Skip', 'Done']);
  await shot('09-shared-screen');
  await clickText(['Set up Study Four', 'Next', 'Continue', 'Save']);
  await shot('10-reminders');
  await clickText(['Skip for now', 'Skip', 'Next', 'Continue']);
  await shot('11-screen-question');
  await clickText(['Do this later', 'Later', 'Not now']);
  await shot('12-reminder-timing');
  await clickText(['No reminder', 'No thanks', 'Skip']);
  await sleep(2500);
  await shot('13-board');
  await clickText(['Get started'], { wait: 1500 });
  await shot('14-board-get-started-checklist');
  log('WALK COMPLETE');
} catch (e) {
  log('ERROR: ' + e.message);
  try { await p.screenshot({ path: OUT + '/error-state.png' }); } catch {}
} finally {
  await b.close();
}
