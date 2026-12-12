/* MotherBoard Pass 39 deterministic brand exports.
   Parts: approved SVG raster export, multi-size ICO assembly, native icon proof and OG capture.
   Run: serve the repo on 127.0.0.1:8128; node tools/verify/pass39-assets.mjs [screenshot directory].
   Invariants: no generated geometry, outside requests or family data. Tests: pass39.mjs. */
import puppeteer from 'puppeteer-core';
import {writeFileSync,mkdirSync} from 'node:fs';
const BASE='http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass39-work/screenshots';
const ROOT=new URL('../../',import.meta.url);
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const EXPORTS=[['apple-touch-icon.png',180],['icon-192.png',192],['icon-512.png',512]];
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Render SVG in Chromium at the actual export dimensions, with transparent surroundings. */
async function raster(page,asset,size){
  await page.setViewport({width:size,height:size,deviceScaleFactor:1});
  await page.setContent(`<style>html,body{margin:0;width:100%;height:100%}img{display:block;width:100%;height:100%}</style><img src="${BASE}/${asset}">`);
  await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>img.decode()));});
  return Buffer.from(await page.screenshot({omitBackground:true}));
}
try{
 const page=await browser.newPage();await page.setRequestInterception(true);
 page.on('request',request=>{const url=new URL(request.url());if(url.origin===BASE||['data:','about:'].includes(url.protocol))return request.continue();return request.abort();});
 for(const [name,size] of EXPORTS)writeFileSync(new URL(name,ROOT),await raster(page,'assets/motherboard-b-nav.svg',size));
 // PNG payloads are supported in ICO. Distinct supplied optical masters preserve 16px legibility.
 const frames=[];for(const size of [16,32,48])frames.push({size,png:await raster(page,size===16?'favicon-micro.svg':'favicon.svg',size)});
 const header=Buffer.alloc(6+16*frames.length);header.writeUInt16LE(1,2);header.writeUInt16LE(frames.length,4);
 let offset=header.length;frames.forEach(({size,png},index)=>{const at=6+index*16;header[at]=size;header[at+1]=size;header.writeUInt16LE(1,at+4);header.writeUInt16LE(32,at+6);header.writeUInt32LE(png.length,at+8);header.writeUInt32LE(offset,at+12);offset+=png.length;});
 writeFileSync(new URL('favicon.ico',ROOT),Buffer.concat([header,...frames.map(frame=>frame.png)]));
 // Screenshot proofs use native CSS pixels on simulated light and dark tab grounds, without scaling.
 for(const [theme,bg] of [['light','#f6f3ec'],['dark','#202124']]){
  await page.setViewport({width:320,height:120,deviceScaleFactor:1});
  await page.setContent(`<style>body{margin:0;padding:20px;background:${bg};color:${theme==='light'?'#23332b':'#fffefa'};font:14px system-ui}div{display:flex;align-items:center;gap:24px}img{object-fit:contain}</style><p>Native 16 / 32 px, ${theme} tab ground</p><div><img src="${BASE}/favicon-micro.svg" width="16" height="16"><img src="${BASE}/favicon.svg" width="32" height="32"><img src="${BASE}/favicon.ico" width="16" height="16"><img src="${BASE}/favicon.ico" width="32" height="32"></div>`);
  await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>img.decode()));});await page.screenshot({path:OUT+`/favicon-native-${theme}-16-32.png`});
 }
 await page.setViewport({width:1200,height:630,deviceScaleFactor:1});await page.goto(BASE+'/assets/og-card.html',{waitUntil:'networkidle0'});await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:new URL('assets/og-card.png',ROOT).pathname});await page.screenshot({path:OUT+'/og-card-1200x630.png'});
 console.log('PASS: 3 PNG icons, ICO (16/32/48), OG card, 3 proof screenshots; 0 outside requests sent.');
}finally{await browser.close();}
