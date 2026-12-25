// Pass 48 Helper strip screenshots against the live site.
// Purpose: capture the new Helper advertisement strip in place at tablet
// and phone widths, light mode, scrolled to the strip.
// Run from tools/verify: node pass48-helper-shot.mjs
import puppeteer from 'puppeteer-core';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SHOTS = [
  [1180, 820, 'landing-helper-strip-1180x820.png'],
  [390, 844, 'landing-helper-strip-390x844.png'],
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox'],
});
for (const [width, height, name] of SHOTS) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: 'light' },
  ]);
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto('https://mothering.app/', {
    waitUntil: 'networkidle2',
    timeout: 60000,
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.evaluate(() => {
    document.querySelector('.helper-strip').scrollIntoView({ block: 'center' });
  });
  // Smooth scroll plus the reveal transition need a beat to settle.
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: '/tmp/' + name });
  await page.close();
  console.log('shot saved:', name);
}
await browser.close();
