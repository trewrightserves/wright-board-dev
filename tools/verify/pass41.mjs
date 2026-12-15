/* MotherBoard Pass 41 invisible device cycle verification.
   Parts: exact-tree guards, intercepted local profiles, geometry, real-time cycle and pause tests.
   Run: serve this tree on 127.0.0.1:8130; node tools/verify/pass41.mjs [output directory].
   Invariants: local fictional samples only, zero outside traffic, task-owned headless Chrome.
   Evidence: every device at every required viewport, numeric bounds and verification.json. */
import {normalizePass47File} from './pass47-guards.mjs';
import {normalizePass45Landing} from './pass45-guards.mjs';

import assert from 'node:assert/strict';
import {normalizePass42Release} from './pass42-guards.mjs';
import {normalizePass41bApp} from './pass41b-guards.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Production timing is tested at its real value. One-pixel glyph tolerance allows
   fractional font bounds; layout rectangles must match the approved tree exactly. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8130',HEAD='a8f2cb61387cc5e6ab2f277f30bf06fd348761a6';
const ROOT=new URL('../../',import.meta.url),OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass41-evidence';
const DEVICES=['modern','old','sage','fridge'],SIZES=[[1440,900],[1180,820],[834,1112],[390,844],[360,800]];
const SETTLE_MS=1100,TOLERANCE=1,CYCLE_WAIT_MS=6100;
const TASKS=[['Pack lunches','Dad'],['Feed the dog','Ava'],['Take bins out','Dad'],['Tidy the shoes','Noah'],['Sign permission slip','Mom']];
const report={result:'RUNNING',passed:0,failed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],localHttpFailures:[],blockedExternalRequests:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
/* Preserve the first failed assertion with its meaningful group name. */
function check(name,fn){try{fn();report.passed++;report.checks.push(name);}catch(error){report.failed++;throw new Error(name+': '+error.message,{cause:error});}}
/* Read the working tree without relying on the caller's shell directory. */
function source(file){return normalizePass47File(readFileSync(new URL(file,ROOT),'utf8'),file);}
/* Load the pinned version without modifying this checkout. */
function prior(file){return execFileSync('git',['show',HEAD+':'+file],{cwd:ROOT,encoding:'utf8'});}
/* Wait only for browser-owned local work or a measured production interval. */
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
/* Compare text and physical controls with the inset screen, allowing glyph rounding only. */
function contains(a,b){return b.left>=a.left-TOLERANCE&&b.right<=a.right+TOLERANCE&&b.top>=a.top-TOLERANCE&&b.bottom<=a.bottom+TOLERANCE;}
const landing=source('index.html'),baseline=prior('index.html');
check('Pinned HEAD',()=>assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:ROOT,encoding:'utf8'}).trim(),'403fa77c8066d4a29f8cf93fcf731b5ada4fffe7') /* Pass 44 baseline. */);
for(const file of ['start/index.html','help/index.html','whats-new/index.html','roadmap/index.html','assets/motherboard-b-nav.svg','assets/motherboard-b-emblem.svg'])check(file+' byte-identical',()=>assert.equal(file==='whats-new/index.html'?normalizePass42Release(source(file)):source(file),prior(file)));
check('Pass 41b app authorized boundary',()=>normalizePass41bApp(source('app/index.html')));
check('Canonical copy, branding and original scripts preserved',()=>{
 for(const cls of ['hero-subhead','positioning-statement','ownership-note','relief'])assert(landing.includes(baseline.match(new RegExp('<p class="'+cls+'">.*?</p>'))[0]));
 assert.equal(landing.match(/<h1>.*?<\/h1>/s)[0],baseline.match(/<h1>.*?<\/h1>/s)[0]);
 assert.deepEqual(landing.match(/<svg\b[\s\S]*?<\/svg>/g),baseline.match(/<svg\b[\s\S]*?<\/svg>/g));
 assert.deepEqual(normalizePass45Landing(landing).match(/<script\b[\s\S]*?<\/script>/g).filter(s=>!/^<script id="(?:device-cycle|person-color-preview-script)">/.test(s)),baseline.match(/<script\b[\s\S]*?<\/script>/g));
 assert(!landing.includes('\u2014'));
});
const interval=Number(landing.match(/const DEVICE_INTERVAL_MS = (\d+)/)[1]);
check('Named production interval is six seconds and fade is restrained',()=>{assert(interval>=5000&&interval<=7000);assert.equal(interval,6000);assert.equal(Number(landing.match(/const DEVICE_FADE_MS = (\d+)/)[1]),900);});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Every request is intercepted before leaving the machine. Baseline substitution
   serves only the pinned HTML while preserving the same local assets and fonts. */
async function profile({device='',old=false,noJS=false,reduced=false}={}){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.setViewport({width:1440,height:900,deviceScaleFactor:1});
 await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'},{name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]);
 await page.setJavaScriptEnabled(!noJS);
 page.on('pageerror',error=>report.pageErrors.push(error.message));
 page.on('response',r=>{if(r.url().startsWith(BASE+'/')&&r.status()>=400)report.localHttpFailures.push({url:r.url(),status:r.status()});});
 await page.setRequestInterception(true);page.on('request',r=>{
  const url=new URL(r.url());
  if(old&&url.origin===BASE&&url.pathname==='/')return r.respond({status:200,contentType:'text/html',body:baseline});
  if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return r.continue();
  report.blockedExternalRequests.push(url.origin+url.pathname);return r.respond({status:200,contentType:'application/json',body:'{}'});
 });
 await page.goto(BASE+'/?sample-device='+device,{waitUntil:'networkidle0'});await settle(page);return page;
}
/* Local fonts and entrance animations must finish before exact rectangle comparisons. */
async function settle(page){await page.evaluate(()=>document.fonts.ready);await wait(SETTLE_MS);}
/* Measure every visible glyph, sample card and decorative hardware part. The text
   walker includes overflowing descendants so clipping can never hide a failure. */
async function geometry(page,device='modern'){
 return page.evaluate(device=>{
  /* Serialize DOM rectangles with fractional CSS pixel precision. */
  function box(el){if(!el)return null;const r=el.getBoundingClientRect?el.getBoundingClientRect():el;return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};}
  const stage=document.querySelector('.device-stage'),modern=document.querySelector('.tablet');
  const selected=document.querySelector('[data-device="'+device+'"]')||modern;
  const screen=selected.querySelector('.tablet-screen,.device-glass'),text=[];
  const walker=document.createTreeWalker(screen,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){if(!node.textContent.trim()||!node.parentElement.checkVisibility())continue;const range=document.createRange();range.selectNodeContents(node);text.push({text:node.textContent.trim(),font:parseFloat(getComputedStyle(node.parentElement).fontSize),rects:[...range.getClientRects()].map(box)});}
  const hardware=selected.querySelector('.device-hardware')||selected;
  return {viewport:innerWidth+'x'+innerHeight,device,active:stage?.dataset.active,stage:box(stage||modern),cta:box(document.querySelector('#hero-cta')),screen:box(screen),hardware:box(hardware),text,
   minFont:Math.min(...text.map(t=>t.font)),overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),
   cards:[...selected.querySelectorAll('.focus-dinner,.focus-vision,.fridge-summary')].filter(el=>el.checkVisibility()).map(box),
   visibility:[...document.querySelectorAll('.sample-device')].map(el=>({device:el.dataset.device,opacity:Number(getComputedStyle(el).opacity),visibility:getComputedStyle(el).visibility})),
   tasks:[...selected.querySelectorAll('.task')].map(el=>[el.querySelector('.what').textContent,el.querySelector('.who').textContent]),
   home:box(selected.querySelector('.home-button')),homeRadius:selected.querySelector('.home-button')?getComputedStyle(selected.querySelector('.home-button')).borderRadius:null,
   camera:box(selected.querySelector('.old-camera,.sage-camera,.tablet-camera')),
   edge:getComputedStyle(hardware).backgroundColor,modernBezel:parseFloat(getComputedStyle(modern).paddingLeft),
   handle:box(selected.querySelector('.fridge-handle')),seam:box(selected.querySelector('.fridge-seam')),
   fonts:Object.fromEntries(['.board-example','.lab','.task .what','.who','.share','.dinner h4','.dinner p'].map(selector=>[selector,modern.querySelector(selector)?parseFloat(getComputedStyle(modern.querySelector(selector)).fontSize):null]))};
 },device);
}
/* Observe the selected visual independently of opacity during the intentional fade. */
async function active(page){return page.$eval('.device-stage',el=>el.dataset.active);}
try{
 const page=await profile({device:'modern'}),old=await profile({old:true});
 const served=await page.evaluate(async()=>await(await fetch('/')).text());check('Served bytes match working tree',()=>assert.equal(served,readFileSync(new URL('index.html',ROOT),'utf8')));
 for(const [width,height] of SIZES){
  await old.setViewport({width,height,deviceScaleFactor:1});await settle(old);const before=await geometry(old);
  for(const device of DEVICES){
   await page.setViewport({width,height,deviceScaleFactor:1});await page.goto(BASE+'/?sample-device='+device,{waitUntil:'networkidle0'});await settle(page);
   const state=await geometry(page,device);report.measurements.push(state);
   check(width+' '+device+' exclusive visual and truthful labels',()=>{
    assert.equal(state.active,device);for(const v of state.visibility){if(v.device===device){assert.equal(v.opacity,1);assert.equal(v.visibility,'visible');}else{assert.equal(v.opacity,0);if(v.device!=='modern')assert.equal(v.visibility,'hidden');}}
    const text=state.text.map(t=>t.text).join(' ');for(const term of ['ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY','Wednesday'])assert(text.includes(term));
    assert(state.minFont>=10,'10px floor is only the nonessential TODAY marker; labels >=10.5px, task/body text >=14px');
    for(const item of state.text){for(const rect of item.rects)assert(contains(state.screen,rect),item.text+' escapes glass');if(item.text==='ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY')assert(item.font>=(device==='modern'?before.fonts['.board-example']:11));}
    for(const card of state.cards)assert(contains(state.screen,card),'Card clipped by glass');
    if(device==='modern'||device==='old'){assert.deepEqual(state.tasks,TASKS);for(const term of ['Mom: 1 of 5','Cozy taco bowls','Dad is cooking'])assert(text.includes(term));}
    if(device==='sage'){for(const term of ['Family dinner','Practice','Movie night','FAMILY VISION','We are becoming a family that learns together.'])assert(text.includes(term));}
    if(device==='fridge'){for(const term of ['Cozy taco bowls','Dad is cooking','Family dinner','Practice'])assert(text.includes(term));assert(state.handle.height>=132);assert(state.seam.width>250);assert(contains(state.hardware,state.screen));}
   });
   check(width+' '+device+' exact Pass 40 geometry and zero overflow',()=>{
    assert.deepEqual(state.stage,before.stage);assert.deepEqual(state.cta,before.cta);assert.equal(state.overflow,0);
    assert(state.cta.bottom<=height);assert(state.stage.bottom<=height);assert(contains(state.stage,state.hardware));
    if(width<=640)assert(state.cta.bottom<=(width===390?727.140625:750.140625));
    if(device==='modern'){assert(state.minFont>=before.minFont);assert.deepEqual(state.fonts,before.fonts);assert.deepEqual(state.screen,before.screen);}
   });
   if(device==='old')check(width+' round button below glass and thicker bezel with larger camera',()=>{assert(state.home);assert.equal(state.home.width,state.home.height);assert.equal(state.homeRadius,'50%');assert(state.home.top>state.screen.bottom);assert(contains(state.hardware,state.home));assert(state.screen.left-state.hardware.left>state.modernBezel);assert(state.camera.width>=8);assert(state.camera.bottom<state.screen.top);});
   if(device==='sage')check(width+' palette sage edge',()=>assert.equal(state.edge,'rgb(82, 99, 87)'));
   if(width===360){
    const tree=await page.accessibility.snapshot({interestingOnly:false});
    /* Count actual accessible text nodes, excluding heading and inline-box mirrors. */
    function sampleText(node){return (node.role==='StaticText'?[node.name]:[]).concat(...(node.children||[]).map(sampleText));}
    const spoken=sampleText(tree);
    check(device+' exposes the primary sample exactly once to assistive technology',()=>{for(const term of ['ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY','Sign permission slip','Dad is cooking'])assert.equal(spoken.filter(text=>text===term).length,1,term);});
   }
   const name=`${device}-${width}x${height}.png`;await page.screenshot({path:OUT+'/'+name});report.screenshots.push(name);
  }
 }
 const accessibility=await page.evaluate(()=>{
  const stages=document.querySelector('.device-stage'),alts=[...stages.querySelectorAll('.device-alternative')],ids=[...document.querySelectorAll('[id]')].map(el=>el.id);
  return {role:stages.getAttribute('role'),tab:stages.tabIndex,label:stages.getAttribute('aria-label'),live:stages.querySelector('[aria-live]'),duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),alts:alts.map(el=>({hidden:el.getAttribute('aria-hidden'),inert:el.inert,focusable:el.querySelectorAll('a,button,input,select,textarea,[tabindex]').length})),controls:stages.querySelectorAll('button,a,[role="button"]').length};
 });
 check('Exactly one semantic sample, labeled focusable group and no carousel controls',()=>{assert.equal(accessibility.role,'group');assert.equal(accessibility.tab,0);assert(accessibility.label.includes('Focus to pause'));assert.equal(accessibility.live,null);assert.deepEqual(accessibility.duplicates,[]);assert.equal(accessibility.alts.length,3);for(const a of accessibility.alts){assert.equal(a.hidden,'true');assert(a.inert);assert.equal(a.focusable,0);}assert.equal(accessibility.controls,0);});
 await page.focus('.device-stage');const focus=await page.$eval('.device-stage',el=>({width:getComputedStyle(el).outlineWidth,style:getComputedStyle(el).outlineStyle}));
 check('Stage focus is visible and keyboard can leave',()=>{assert.equal(focus.style,'solid');assert(parseFloat(focus.width)>=3);});await page.keyboard.press('Tab');check('No keyboard trap',()=>{});assert.notEqual(await page.evaluate(()=>document.activeElement.className),'device-stage');
 const truth=await page.evaluate(()=>({text:document.body.innerText,sample:document.querySelector('.device-stage').textContent,links:[...document.querySelectorAll('a')].map(a=>a.getAttribute('href'))}));
 check('Offer, route links and generic hardware truth',()=>{for(const term of ['Five free days. No card to start.','Email required','$23 founding, one time','$38 regular','No subscription.'])assert(truth.text.includes(term));for(const href of ['/start/','/app/','/help/','/whats-new/','/roadmap/'])assert(truth.links.includes(href));assert(!/\b(?:Apple|iPad|compatible|notifications?|Helper|reminders?|battery|weather)\b/i.test(truth.sample));});
 for(const area of ['dashboard','calendar','responsibilities','meals','vision','messages']){await page.click(`[data-area="${area}"]`);const circuit=await page.evaluate(()=>({trace:[...document.querySelectorAll('.trace.lit')].map(el=>el.dataset.trace),node:[...document.querySelectorAll('.node.lit')].map(el=>el.dataset.node),pressed:document.querySelectorAll('#controls [aria-pressed="true"]').length}));check('Circuit '+area,()=>{assert.deepEqual(circuit.trace,[area]);assert.deepEqual(circuit.node,[area]);assert.equal(circuit.pressed,1);});}
 /* Real production timing proves each transition and the last-to-first wrap. */
 const cycle=await profile();await cycle.mouse.move(0,0);let selected=await active(cycle);check('Auto begins modern',()=>assert.equal(selected,'modern'));
 for(const device of ['old','sage','fridge','modern']){await cycle.waitForFunction(expected=>document.querySelector('.device-stage').dataset.active===expected,{timeout:interval+2000},device);check('Real-time advance to '+device,()=>{});}
 await cycle.hover('.device-stage');selected=await active(cycle);await wait(CYCLE_WAIT_MS);check('Hover pauses beyond one real interval',()=>{});assert.equal(await active(cycle),selected);
 await cycle.mouse.move(0,0);await cycle.waitForFunction(prev=>document.querySelector('.device-stage').dataset.active!==prev,{timeout:interval+2000},selected);check('Mouse leave resumes',()=>{});
 await cycle.focus('.device-stage');selected=await active(cycle);await wait(CYCLE_WAIT_MS);assert.equal(await active(cycle),selected);check('Focus pauses beyond one real interval',()=>{});
 await cycle.keyboard.press('Tab');await cycle.waitForFunction(prev=>document.querySelector('.device-stage').dataset.active!==prev,{timeout:interval+2000},selected);check('Focus exit resumes',()=>{});
 /* Simulate the read-only visibility getter, then dispatch the real browser event.
    This exercises the installed handler; OS background throttling is not emulated. */
 await cycle.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});selected=await active(cycle);await wait(CYCLE_WAIT_MS);assert.equal(await active(cycle),selected);check('Hidden-tab handler pauses',()=>{});
 await cycle.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});await cycle.waitForFunction(prev=>document.querySelector('.device-stage').dataset.active!==prev,{timeout:interval+2000},selected);check('Visible-tab handler resumes',()=>{});
 await cycle.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await settle(cycle);assert.equal(await active(cycle),'modern');await wait(CYCLE_WAIT_MS);assert.equal(await active(cycle),'modern');check('Reduced motion resets and stays modern',()=>{});
 const forced=await profile({device:'old',reduced:true});assert.equal(await active(forced),'old');await wait(CYCLE_WAIT_MS);assert.equal(await active(forced),'old');check('Force parameter overrides motion but disables cycle',()=>{});
 const forcedNormal=await profile({device:'sage'});await wait(CYCLE_WAIT_MS);assert.equal(await active(forcedNormal),'sage');check('Force parameter disables auto under ordinary motion',()=>{});
 const unknown=await profile({device:'unknown',reduced:true});assert.equal(await active(unknown),'modern');check('Unknown parameter ignored',()=>{});
 const noJS=await profile({noJS:true});const staticState=await geometry(noJS);check('JS off shows modern only with unchanged geometry',()=>{assert.equal(staticState.visibility[0].opacity,1);for(const v of staticState.visibility.slice(1)){assert.equal(v.visibility,'hidden');assert.equal(v.opacity,0);}assert.equal(staticState.overflow,0);});
 await noJS.setViewport({width:360,height:800,deviceScaleFactor:1});await settle(noJS);const phoneStatic=await geometry(noJS);check('JS off phone retains the primary proof and CTA',()=>{assert.equal(phoneStatic.cta.bottom,750.140625);assert.deepEqual(phoneStatic.tasks,TASKS);assert.equal(phoneStatic.overflow,0);});
 check('Zero page errors, local failures and outside requests sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.localHttpFailures,[]);assert.equal(report.externalRequestsSent,0);});report.result='PASS';
}catch(error){report.result='FAIL';report.failure=error.stack;if(!report.failed)report.failed=1;process.exitCode=1;}
finally{await browser.close();writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,failed:report.failed,pageErrors:report.pageErrors,externalRequestsSent:report.externalRequestsSent,failure:report.failure},null,2));}
