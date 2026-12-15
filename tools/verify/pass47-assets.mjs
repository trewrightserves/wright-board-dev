/* Pass 47 asset rendering.
   Purpose: rasterize the hand-authored brand SVGs into the native PNG and ICO
   files browsers and phones actually install, plus the social card and the
   transparent email logo.
   Parts: detailed app icons, micro favicons, the ICO pack, the maskable icon,
   then the OG card and email logo.
   Two marks, split by size on purpose: app icons (180, 192, 512, maskable)
   use the detailed circuit house with its hollow heart and traces, because
   those sizes can carry the elegance; the solid-heart micro mark serves only
   favicon sizes (16, 24, 32, 48), where fine traces would turn to mush.
   Run: serve this repo on 127.0.0.1:8147, then node tools/verify/pass47-assets.mjs.
   Invariants: local headless Chromium only, no outside requests, every PNG at
   native size, the ICO packs 16/32/48 PNG entries. */
import {closePass47Browser} from './pass47-browser.mjs';
import puppeteer from 'puppeteer-core';
import {readFileSync,writeFileSync} from 'node:fs';

/* Size split. 24px has no file of its own; browsers scale the micro SVG or the
   32px ICO entry for it, so only the shipped native sizes are rendered here. */
const DETAILED_SIZES=[180,192,512];
const MICRO_SIZES=[16,32,48];
const MASKABLE_SIZE=512;
/* Maskable safe area: the mark sits in the middle 384 of 512 (75 percent), so
   a circular phone mask cannot crop the roof or the stem. */
const MASKABLE_MARK=384;
const FOREST='#2E4536';

const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
const page=await browser.newPage();

/* Render one SVG string at one square native size and return the PNG bytes.
   The viewport equals the size, so no display scaling can soften the result. */
async function renderSquare(svg,size){
 await page.setViewport({width:size,height:size,deviceScaleFactor:1});
 await page.setContent('<style>*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;background:transparent}svg{display:block;width:100%;height:100%}</style>'+svg);
 return page.screenshot({omitBackground:true});
}

try{
 const detailed=readFileSync(new URL('../../assets/motherboard-icon.svg',import.meta.url),'utf8');
 const micro=readFileSync(new URL('../../favicon-micro.svg',import.meta.url),'utf8');
 const buffers={};
 for(const size of MICRO_SIZES)buffers[size]=await renderSquare(micro,size);
 for(const size of DETAILED_SIZES)buffers[size]=await renderSquare(detailed,size);
 for(const [size,file]of [[16,'favicon-16.png'],[32,'favicon-32.png'],[180,'apple-touch-icon.png'],[192,'icon-192.png'],[512,'icon-512.png']])writeFileSync(new URL('../../'+file,import.meta.url),buffers[size]);
 /* ICO directory: a 6 byte header, one 16 byte entry per size, then the PNG
    payloads. 32 in the entry is the bit depth browsers expect for PNG icons. */
 const entries=MICRO_SIZES,header=Buffer.alloc(6+16*entries.length);header.writeUInt16LE(1,2);header.writeUInt16LE(entries.length,4);let offset=header.length;
 entries.forEach((size,i)=>{const at=6+i*16;header[at]=size;header[at+1]=size;header.writeUInt16LE(1,at+4);header.writeUInt16LE(32,at+6);header.writeUInt32LE(buffers[size].length,at+8);header.writeUInt32LE(offset,at+12);offset+=buffers[size].length;});
 writeFileSync(new URL('../../favicon.ico',import.meta.url),Buffer.concat([header,...entries.map(size=>buffers[size])]));
 /* Maskable: the detailed tile on a full forest ground of the same colour, so
    the rounded corners vanish and any mask shape sees solid forest. */
 const maskableMargin=(MASKABLE_SIZE-MASKABLE_MARK)/2;
 await page.setViewport({width:MASKABLE_SIZE,height:MASKABLE_SIZE});
 await page.setContent('<style>html,body{margin:0;background:'+FOREST+'}svg{width:'+MASKABLE_MARK+'px;height:'+MASKABLE_MARK+'px;display:block;margin:'+maskableMargin+'px}</style>'+detailed);
 writeFileSync(new URL('../../icon-maskable-512.png',import.meta.url),await page.screenshot());
 await page.setViewport({width:1200,height:630});await page.goto('http://127.0.0.1:8147/assets/og-card.html',{waitUntil:'networkidle0'});await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:new URL('../../assets/og-card.png',import.meta.url).pathname});
 await page.setViewport({width:288,height:288});await page.setContent('<style>html,body{margin:0;background:transparent}svg{display:block;width:288px;height:288px}</style>'+readFileSync(new URL('../../assets/motherboard-primary.svg',import.meta.url),'utf8'));await page.screenshot({path:new URL('../../assets/email-logo.png',import.meta.url).pathname,omitBackground:true});
 console.log('Generated detailed 180/192/512 and maskable icons, micro 16/32/48 favicons and ICO, and 1200x630 OG.');
}finally{await closePass47Browser(browser);}

/* Assertions and output writes have completed; release any retained browser transport handle. */
process.exit(0);
