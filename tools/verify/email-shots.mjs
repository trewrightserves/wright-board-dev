// MotherBoard email template previews.
// Purpose: render the four draft email templates as PNG previews at
// desktop email width, plus one phone-width shot of the trial-open email.
// Run: node email-shots.mjs <dir-with-html> <out-dir>
import puppeteer from 'puppeteer-core';
import path from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const srcDir = process.argv[2];
const outDir = process.argv[3];
const FILES = [
  'trial-open.html',
  'welcome-trial-started.html',
  'trial-ending-founding.html',
  'announcement-general.html',
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  timeout: 120000,
  protocolTimeout: 120000,
});
for (const file of FILES) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: 'light' },
  ]);
  await page.setViewport({ width: 680, height: 1000, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(srcDir, file), {
    waitUntil: 'networkidle2',
    timeout: 60000,
  });
  await new Promise((r) => setTimeout(r, 800));
  const base = file.replace('.html', '');
  await page.screenshot({
    path: path.join(outDir, base + '-680.png'),
    fullPage: true,
  });
  if (file === 'trial-open.html') {
    await page.setViewport({ width: 375, height: 800, deviceScaleFactor: 2 });
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({
      path: path.join(outDir, base + '-375.png'),
      fullPage: true,
    });
  }
  await page.close();
  console.log('shot', file);
}
await browser.close();
console.log('DONE');
