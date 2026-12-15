/* Pass 47 public and brand visual gate. Actual computed fills, responsive overflow and local links.
   All resources remain local; fictional setup only; no checkout, join, email or code entry. */
import assert from 'node:assert/strict';import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import puppeteer from'puppeteer-core';import{closePass47Browser}from'./pass47-browser.mjs';
const BASE='http://127.0.0.1:8147',WORK='/Users/trewright/pass47-work',OUT=WORK+'/screenshots';mkdirSync(OUT,{recursive:true});
const report={checks:[],routes:[],errors:[],outside:0};
const banned=['#f1dfa0','#d2e1c9','#c8dfe9','#edc6ad','#ead6a2','#e6b69e','#f4f8f1','#fdf6e0','#fdf1e7','#dce7d5','#edf3eb','#fbf1e7','#edf4f8','#f1e5ef'];
const rgb=hex=>'rgb('+hex.slice(1).match(/../g).map(v=>parseInt(v,16)).join(', ')+')';
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});const page=await browser.newPage();
page.on('pageerror',e=>report.errors.push(e.message));await page.setRequestInterception(true);page.on('request',r=>{const u=new URL(r.url());if(u.origin===BASE||['data:','blob:'].includes(u.protocol))return r.continue();report.outside++;r.respond({status:200,contentType:'application/json',body:'{}'});});await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
try{
 for(const route of ['/','/start/','/help/','/whats-new/','/roadmap/','/app/'])for(const width of [1180,390]){
  await page.setViewport({width,height:width===1180?820:844});await page.goto(BASE+route,{waitUntil:'networkidle0'});await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
  const state=await page.evaluate(banned=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),bad:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().width>80&&e.getBoundingClientRect().height>24&&banned.includes(getComputedStyle(e).backgroundColor)).map(e=>e.className||e.tagName),broken:[...document.images].filter(i=>i.hasAttribute('src')&&(!i.complete||!i.naturalWidth)).map(i=>i.getAttribute('src'))}),banned.map(rgb));
  assert.equal(state.overflow,0,route+' '+width);assert.deepEqual(state.bad,[],route+' retains pastel fills');assert.deepEqual(state.broken,[]);report.routes.push({route,width,...state});
  if(width===1180)await page.screenshot({path:OUT+'/'+(route==='/'?'landing':route==='/app/'?'setup-or-lock':'public-'+route.split('/')[1])+'.png'});
 }
 assert.deepEqual(report.errors,[]);report.checks.push('Six real routes at desktop and phone: no banned pastel fills, horizontal overflow or broken images');
 const files=['favicon.svg','favicon-micro.svg','assets/motherboard-primary.svg','assets/motherboard-small.svg','assets/motherboard-icon.svg','assets/motherboard-large.svg'];
 for(const file of files){const text=readFileSync(new URL('../../'+file,import.meta.url),'utf8');assert(!/<image|<filter|base64|<text/.test(text));}report.checks.push('All production vector marks are path/circle artwork without raster, filters or icon text');
 report.result='PASS';
}catch(error){report.result='FAIL';report.error=error.stack;process.exitCode=1;}finally{await closePass47Browser(browser);writeFileSync(WORK+'/logs/pass47-public.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));process.exit(process.exitCode||0);}
