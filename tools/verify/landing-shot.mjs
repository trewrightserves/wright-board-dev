// Landing screenshot: node landing-shot.mjs <url> <out.png>
import puppeteer from 'puppeteer-core';

const TARGET = process.argv[2];
const OUT = process.argv[3];
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setViewport({ width: 834, height: 1112, deviceScaleFactor: 1 });
await page.goto(TARGET, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise(r => setTimeout(r, 1200));
await page.screenshot({ path: OUT, fullPage: true });
await browser.close();
console.log('shot saved:', OUT);
