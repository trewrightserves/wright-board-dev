import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const exe = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = process.env.ICONDIR;
const b = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--no-sandbox', '--force-device-scale-factor=1'] });
async function shot(svgPath, size, out) {
  const svg = fs.readFileSync(svgPath, 'utf8');
  const p = await b.newPage();
  await p.setViewport({ width: size, height: size });
  await p.setContent(`<html><body style="margin:0;padding:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 250));
  await p.screenshot({ path: out, omitBackground: true });
  await p.close();
}
await shot(`${dir}/motherboard-favicon.svg`, 512, `${dir}/icon-512.png`);
await shot(`${dir}/motherboard-favicon.svg`, 192, `${dir}/icon-192.png`);
await shot(`${dir}/motherboard-favicon.svg`, 180, `${dir}/apple-touch-icon.png`);
await shot(`${dir}/motherboard-favicon.svg`, 48, `${dir}/icon-48.png`);
await shot(`${dir}/motherboard-favicon.svg`, 32, `${dir}/icon-32.png`);
await shot(`${dir}/motherboard-logo-a.svg`, 480, `${dir}/logo-a-480.png`);
await b.close();
console.log('icons rendered');
