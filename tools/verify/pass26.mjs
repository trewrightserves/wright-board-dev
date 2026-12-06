/* MotherBoard Pass 26 production-host isolation check.
 * Parts: executable guard proof, local browser setup, and landing/app assertions.
 * Run: serve the repo, then node tools/verify/pass26.mjs [http://127.0.0.1:8126].
 * Invariants: never use the dev hostname here; block external requests; send no feedback.
 * Tests: this script is the repeatable proof; full capture QA lives in PASS26-CHANGES.md.
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import puppeteer from 'puppeteer-core';

/* Guard proof.
 * Flow: inspect the first statement, then execute negative-host branches without browser APIs.
 * Invariants: any attempted DOM, listener, or network access must fail this isolated check.
 * Tests: the assertions below run before Chrome starts.
 */
const source = await readFile(new URL('../../assets/dev-feedback.js', import.meta.url), 'utf8');
assert(source.replace(/^\/\*[\s\S]*?\*\//, '').trimStart()
  .startsWith('if (location.hostname !== "dev.mothering.app")'));
for (const hostname of ['mothering.app', 'localhost', '127.0.0.1', 'www.dev.mothering.app', 'dev.mothering.app.example']) {
  runInNewContext(source, { location: { hostname } });
}

/* Browser proof.
 * Flow: load both local routes, observe vendor requests, and assert that no widget exists.
 * Invariants: use headless system Chrome with its sandbox; close it even on failed assertions.
 * Tests: each route prints its zero counts for review or future regression checks.
 */
const TARGET = new URL(process.argv[2] || 'http://127.0.0.1:8126');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const NAVIGATION_TIMEOUT_MS = 30000;
assert(['127.0.0.1', 'localhost'].includes(TARGET.hostname), 'Use a local non-dev hostname');
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true, args: ['--disable-gpu', '--disable-dev-shm-usage']
});
try {
  for (const route of ['/', '/app/']) {
    const page = await browser.newPage();
    const vendorRequests = [];
    await page.setRequestInterception(true);
    page.on('request', /* Record library attempts and prevent any request from reaching an external service. */(request) => {
      const url = new URL(request.url());
      if (url.pathname.includes('/assets/vendor/')) vendorRequests.push(url.pathname);
      if (url.origin === TARGET.origin || ['data:', 'blob:'].includes(url.protocol)) request.continue();
      else request.abort('blockedbyclient');
    });
    const response = await page.goto(new URL(route, TARGET).href, {
      waitUntil: 'networkidle0', timeout: NAVIGATION_TIMEOUT_MS
    });
    assert.equal(response.status(), 200);
    const proof = await page.evaluate(/* Return only widget markers; the surrounding app may have its own listeners. */() => ({
      widgetNodes: document.querySelectorAll('#dev-feedback,[id^="feedback-"]').length,
      feedbackButtons: [...document.querySelectorAll('button')]
        .filter(/* Match the exact launcher label rather than unrelated prose. */(button) => button.textContent.trim() === 'Feedback').length,
      libraryGlobal: typeof window.htmlToImage
    }));
    assert.equal(proof.widgetNodes, 0);
    assert.equal(proof.feedbackButtons, 0);
    assert.equal(proof.libraryGlobal, 'undefined');
    assert.deepEqual(vendorRequests, []);
    console.log(JSON.stringify({ route, ...proof, vendorRequests }));
    await page.close();
  }
} finally {
  await browser.close();
}
