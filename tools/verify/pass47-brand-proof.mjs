/* Pass 47 visual evidence.
   Purpose: one logo sheet a person can judge by eye, plus fresh OG, landing
   and setup screenshots from the local server.
   Parts: governing references beside the production vectors, the detailed
   app icons at native size, then the micro favicons and their enlarged pixels.
   The sheet mirrors the shipped size split on purpose: detailed circuit house
   for 180, 192, 512 and maskable, solid-heart micro only at 16, 24, 32, 48,
   so the evidence can never flatter a mark that does not ship at that size.
   Run: serve this repo on 127.0.0.1:8147, then node tools/verify/pass47-brand-proof.mjs.
   Invariants: governing references are embedded only in this local evidence
   sheet; one isolated headless process, closed in finally; no remote requests. */
import {closePass47Browser} from './pass47-browser.mjs';
import puppeteer from 'puppeteer-core';import{readFileSync}from'node:fs';
const WORK='/Users/trewright/pass47-work',ROOT=new URL('../../',import.meta.url),OUT=WORK+'/screenshots';
/* Read a production vector from assets as a data URI the sheet can embed. */
const svg=name=>'data:image/svg+xml;base64,'+readFileSync(new URL('assets/motherboard-'+name+'.svg',ROOT)).toString('base64');
/* Read a repo-root file (micro favicon SVG, maskable PNG) as a data URI. */
const rootFile=(name,type)=>'data:'+type+';base64,'+readFileSync(new URL(name,ROOT)).toString('base64');
const jpg=name=>'data:image/jpeg;base64,'+readFileSync(WORK+'/'+name+'.jpg').toString('base64');
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});const page=await browser.newPage();
try{
 await page.setViewport({width:1500,height:1350,deviceScaleFactor:1});
 const micro=rootFile('favicon-micro.svg','image/svg+xml');
 /* Detailed row at shipped native sizes. The maskable file is 512 native and
    shown at 180 only to fit the row; its label says so plainly. */
 const detailed=[512,192,180].map(size=>`<div><p>${size}px detailed actual</p><img width="${size}" height="${size}" src="${svg('icon')}"></div>`).join('')
  +`<div><p>Maskable 512 native, shown 180</p><img width="180" height="180" src="${rootFile('icon-maskable-512.png','image/png')}"></div>`
  +`<div><p>64px detailed actual</p><img width="64" height="64" src="${svg('icon')}"></div>`;
 const enlarged=[32,24,16].map(size=>`<div><p>${size}px micro enlarged 8x</p><canvas width="${size}" height="${size}" style="width:${size*8}px;height:${size*8}px;image-rendering:pixelated" data-size="${size}"></canvas></div>`).join('');
 await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;background:#F6F3EC;color:#22322A;font:15px system-ui}h1{margin:14px}section{display:flex;gap:26px;padding:14px 24px;align-items:flex-start}p{margin:0 0 8px}.reference-crop{width:260px;height:260px;overflow:hidden}.reference{display:block;width:470px;height:470px;max-width:none;transform:translate(-105px,-105px)}.compact{width:260px;height:260px;object-fit:cover}.dark{background:#22322A;color:#FFF8E8}img{object-fit:contain}canvas{display:block}</style><h1>Pass 47 · Governing reference and production vectors</h1><section><div><p>Governing compact crop</p><div class="reference-crop"><img class="reference" src="${jpg('governing-logo')}"></div></div><div><p>Primary · hollow heart, transparent</p><img width="260" height="260" src="${svg('primary')}"></div><div><p>Transparent small · 64px</p><img width="64" height="64" src="${svg('small')}"></div><div><p>Large governing reference</p><img width="300" height="260" src="${jpg('governing-large-brand')}"></div><div><p>Large vector</p><img width="290" height="260" src="${svg('large')}"></div></section><section>${detailed}</section><section class="dark"><div><p>Primary on dark</p><img width="180" height="180" src="${svg('primary')}"></div>${[48,32,24,16].map(size=>`<div><p>${size}px micro</p><img width="${size}" height="${size}" src="${micro}"></div>`).join('')}${enlarged}</section>`);
 /* Draw the micro mark into native-size canvases so the 8x views show real
    favicon pixels, not a smooth vector pretending to be small. */
 await page.evaluate(async icon=>{await Promise.all([...document.images].map(i=>i.decode()));const img=new Image();img.src=icon;await img.decode();for(const c of document.querySelectorAll('canvas'))c.getContext('2d').drawImage(img,0,0,c.width,c.height);},micro);
 await page.screenshot({path:OUT+'/logo-sheet.png',fullPage:true});
 await page.setViewport({width:1200,height:630});await page.goto('http://127.0.0.1:8147/assets/og-card.html',{waitUntil:'networkidle0'});await page.screenshot({path:OUT+'/og-card.png'});
 await page.setViewport({width:1440,height:1000});await page.goto('http://127.0.0.1:8147/',{waitUntil:'networkidle0'});await page.screenshot({path:OUT+'/landing.png'});
 await page.setViewport({width:1180,height:820});await page.goto('http://127.0.0.1:8147/app/',{waitUntil:'networkidle0'});await page.screenshot({path:OUT+'/setup-or-lock.png'});
}finally{await closePass47Browser(browser);}

/* Assertions and output writes have completed; release any retained browser transport handle. */
process.exit(0);
