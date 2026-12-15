/* MotherBoard Pass 40 tablet presentation verification.
   Parts: exact-tree guards, intercepted local profiles, responsive measurements and circuit interactions.
   Run: serve this repository on 127.0.0.1:8129; node tools/verify/pass40.mjs [output directory].
   Invariants: real sample text, unchanged app and offer, no outside requests sent, task-owned headless Chrome.
   Evidence: hero screenshots, a device close-up and verification.json with baseline font comparisons. */
import {normalizePass47File} from './pass47-guards.mjs';
import {normalizePass45Landing} from './pass45-guards.mjs';

import assert from 'node:assert/strict';
import {normalizePass42Release} from './pass42-guards.mjs';
import {normalizePass41bApp} from './pass41b-guards.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* One exact origin prevents this harness from reaching live family or payment services.
   Geometry tolerates one CSS pixel for fractional text bounds, never horizontal page overflow. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8129',BASELINE='324cb73c2cb822c8dc94108e01fb2f3eb5b73cb2';
const ROOT=new URL('../../',import.meta.url),OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass40-evidence';
const VIEWPORTS=[[1440,900],[1180,820],[834,1112],[390,844],[360,800]];
const TOLERANCE=1,SETTLE_MS=800,MIN_PHONE_CTA_HEIGHT=52,MIN_LABEL_SIZE=10;
const PHONE_CTA_BASELINES={390:{top:693,bottom:745},360:{top:716,bottom:768}};
const EXPECTED_TASKS=[['Pack lunches','Dad'],['Feed the dog','Ava'],['Take bins out','Dad'],['Tidy the shoes','Noah'],['Sign permission slip','Mom']];
const report={result:'RUNNING',passed:0,failed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],localHttpFailures:[],blockedExternalRequests:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
/* Count meaningful assertion groups and preserve the specific failure for the report. */
function check(name,fn){try{fn();report.passed++;report.checks.push(name);}catch(error){report.failed++;throw new Error(name+': '+error.message,{cause:error});}}
/* Resolve source independently of the shell's working directory. */
function source(file){return normalizePass47File(readFileSync(new URL(file,ROOT),'utf8'),file);}
/* Read the approved baseline without switching or changing the user's checkout. */
function prior(file){return execFileSync('git',['show',BASELINE+':'+file],{cwd:ROOT,encoding:'utf8'});}
const baselineLanding=prior('index.html');

/* Scope guards protect all real flows, brand geometry, exact copy and landing scripts.
   Flow: compare repository bytes, then compare the served page against those same bytes. */
check('Approved baseline HEAD',()=>assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:ROOT,encoding:'utf8'}).trim(),'403fa77c8066d4a29f8cf93fcf731b5ada4fffe7') /* Pass 44 baseline. */);
for(const file of ['start/index.html','help/index.html','roadmap/index.html','whats-new/index.html','assets/motherboard-b-nav.svg','assets/motherboard-b-emblem.svg']){
 check(file+' unchanged',()=>assert.equal(file==='whats-new/index.html'?normalizePass42Release(source(file)):source(file),prior(file)));
}
check('Pass 41b app authorized boundary',()=>normalizePass41bApp(source('app/index.html')));
check('Canonical positioning, headline, relief, logo SVGs and scripts unchanged',()=>{
 for(const cls of ['hero-subhead','positioning-statement','ownership-note','relief']){
  const paragraph=baselineLanding.match(new RegExp('<p class="'+cls+'">.*?</p>'))[0];assert(source('index.html').includes(paragraph));
 }
 assert.equal(source('index.html').match(/<h1>.*?<\/h1>/s)[0],baselineLanding.match(/<h1>.*?<\/h1>/s)[0]);
 assert.deepEqual(source('index.html').match(/<svg\b[\s\S]*?<\/svg>/g),baselineLanding.match(/<svg\b[\s\S]*?<\/svg>/g));
 /* Pass 41 adds isolated cycle and person-preview scripts; original scripts stay byte-identical. */
 assert.deepEqual(normalizePass45Landing(source('index.html')).match(/<script\b[\s\S]*?<\/script>/g).filter(script=>!/^<script id="(?:device-cycle|person-color-preview-script)">/.test(script)),baselineLanding.match(/<script\b[\s\S]*?<\/script>/g));
 assert(!source('index.html').includes('\u2014'));
});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Open an isolated local page. Baseline mode substitutes only the old landing HTML;
   both versions load the same unchanged local fonts and logo assets for a fair comparison. */
async function profile(baseline=false){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
 page.on('pageerror',error=>report.pageErrors.push(error.message));
 page.on('response',response=>{if(response.url().startsWith(BASE+'/')&&response.status()>=400)report.localHttpFailures.push({url:response.url(),status:response.status()});});
 await page.setRequestInterception(true);
 page.on('request',request=>{
  const url=new URL(request.url());
  if(baseline&&url.href===BASE+'/')return request.respond({status:200,contentType:'text/html',body:baselineLanding});
  if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
  report.blockedExternalRequests.push(url.origin+url.pathname);
  return request.respond({status:200,contentType:'application/json',body:'{}'});
 });
 /* Pin the primary visual so this historical suite cannot race the new cycle. */
 await page.goto(BASE+(baseline?'/':'/?sample-device=modern'),{waitUntil:'networkidle0'});return page;
}
/* Wait for actual local font and image readiness plus the existing entrance duration. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Measure real text nodes rather than hidden descendants or empty layout wrappers.
   Range bounds expose clipped glyph lines even when the parent card itself fits. */
async function geometry(page){return page.evaluate(()=>{
 /* Copy rectangles into JSON so reports retain fractional CSS pixel measurements. */
 function box(el){const r=el.getBoundingClientRect?el.getBoundingClientRect():el;return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};}
 const board=document.querySelector('.board'),screen=document.querySelector('.tablet-screen'),text=[];
 const walker=document.createTreeWalker(board,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const el=node.parentElement;if(!node.textContent.trim()||!el.checkVisibility())continue;
  const range=document.createRange();range.selectNodeContents(node);
  text.push({text:node.textContent.trim(),font:parseFloat(getComputedStyle(el).fontSize),color:getComputedStyle(el).color,rects:[...range.getClientRects()].map(box)});
 }
 const tablet=document.querySelector('.tablet'),camera=document.querySelector('.tablet-camera');
 return {viewport:innerWidth+'x'+innerHeight,width:innerWidth,height:innerHeight,tablet:tablet?box(tablet):null,screen:screen?box(screen):null,
  cta:box(document.querySelector('#hero-cta')),relief:box(document.querySelector('.relief')),board:box(board),text,
  emblem:box(document.querySelector('.emblem')),
  tasks:[...board.querySelectorAll('.resp-card .task')].map(el=>({visible:[el,el.querySelector('.what'),el.querySelector('.who')].every(node=>node.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})),rect:box(el),title:el.querySelector('.what').textContent,assignee:el.querySelector('.who').textContent})),
  dinner:{visible:board.querySelector('.dinner').checkVisibility(),rect:box(board.querySelector('.dinner'))},
  calendar:{present:!!board.querySelector('.cal-card'),visible:board.querySelector('.cal-card').checkVisibility(),rows:board.querySelectorAll('.cal-card .wrow').length},
  vision:{present:!!board.querySelector('.board-foot'),visible:board.querySelector('.board-foot').checkVisibility()},
  minSampleFont:Math.min(...text.map(t=>t.font)),minContentFont:Math.min(...text.filter(t=>!t.text.match(/^(ILLUSTRATIVE|CHORES|CALENDAR|MEALS|FAMILY VISION|WED|THU|FRI|TODAY|✓)/)).map(t=>t.font)),
  horizontalOverflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),
  sampleFonts:Object.fromEntries(['.board-example','.lab','.board-head h3','.resp-title h4','.share','.task','.task .what','.who','.wrow .what','.when','.dinner h4','.dinner p','.daytag .today'].map(selector=>[selector,parseFloat(getComputedStyle(board.querySelector(selector)).fontSize)])),
  calendarRows:[...board.querySelectorAll('.cal-card .wrow')].filter(el=>el.checkVisibility()).map(el=>({day:box(el.querySelector('.daytag')),today:el.querySelector('.today')?box(el.querySelector('.today')):null,text:box(el.querySelector('.what').parentElement)})),
  white:tablet?getComputedStyle(document.querySelector('.tablet-bezel')).backgroundColor:null,
  gold:tablet?getComputedStyle(document.querySelector('.tablet-rim')).backgroundImage:null,
  radius:tablet?parseFloat(getComputedStyle(tablet).borderRadius):null,camera:camera?box(camera):null,
  cameraColor:camera?getComputedStyle(camera).backgroundColor:null,glass:screen?{border:getComputedStyle(screen).borderTopWidth,color:getComputedStyle(screen).borderTopColor}:null,
  hiddenDecoration:tablet?[...tablet.querySelectorAll('.tablet-rim,.tablet-bezel,.tablet-camera')].every(el=>el.getAttribute('aria-hidden')==='true'&&getComputedStyle(el).pointerEvents==='none'):null};
});}
/* Check inclusion with a small glyph tolerance for font ascenders and fractional layout. */
function contains(outer,inner){return inner.left>=outer.left-TOLERANCE&&inner.right<=outer.right+TOLERANCE&&inner.top>=outer.top-TOLERANCE&&inner.bottom<=outer.bottom+TOLERANCE;}

/* Responsive proof keeps every visible sample glyph inside glass and the CTA in view.
   Larger screens retain the complete fictional board; phones require five named tasks and dinner. */
try{
 const page=await profile(),old=await profile(true);
 const served=await page.evaluate(async()=>await (await fetch('/')).text());
 check('Loopback serves exact uncommitted landing tree',()=>assert.equal(served,readFileSync(new URL('index.html',ROOT),'utf8')));
 for(const [width,height] of VIEWPORTS){
  await page.setViewport({width,height,deviceScaleFactor:1});await old.setViewport({width,height,deviceScaleFactor:1});
  await page.evaluate(()=>scrollTo(0,0));await settle(page);await settle(old);
  const state=await geometry(page),before=await geometry(old);state.pass39={minSampleFont:before.minSampleFont,minContentFont:before.minContentFont,cta:before.cta,sampleFonts:before.sampleFonts};
  report.measurements.push(state);
  check(width+' white face, white-gold rim, lens and inset glass',()=>{
   assert.equal(state.white,'rgb(255, 253, 248)');assert(state.gold.includes('linear-gradient'));assert(state.gold.includes('rgb(197, 164, 109)'));
   assert(state.radius>=(width<=640?28:38));assert(state.camera.width>=5&&state.camera.width<=6);assert(state.cameraColor!=='rgba(0, 0, 0, 0)');
   assert(Math.abs((state.camera.left+state.camera.right)/2-(state.tablet.left+state.tablet.right)/2)<TOLERANCE);
   assert(state.camera.bottom<state.screen.top);assert(state.hiddenDecoration);assert.equal(state.glass.border,'1px');
   assert(contains(state.tablet,state.screen));assert(state.screen.left-state.tablet.left>=11);assert(contains(state.screen,state.board));
  });
  check(width+' all real sample text fits within glass',()=>{
   for(const item of state.text)for(const rect of item.rects)assert(contains(state.screen,rect),item.text+' escapes glass');
   for(const row of state.calendarRows)assert((row.today?.right||row.day.right)<=row.text.left,'Calendar date and event text overlap');
   const text=state.text.map(t=>t.text).join(' ');
   for(const term of ['ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY','Wednesday','CHORES · TODAY, TOGETHER','MEALS · TONIGHT\'S DINNER','Responsibilities','Mom: 1 of 5','Cozy taco bowls','Dad is cooking'])assert(text.includes(term),term);
   if(width>640){for(const term of ['CALENDAR','This Week','Family dinner','FAMILY VISION','We are becoming a family that learns together.','Sign permission slip','Movie night'])assert(text.includes(term),term);}
   assert(state.minSampleFont>=MIN_LABEL_SIZE);assert(state.minSampleFont>=before.minSampleFont);assert(state.minContentFont>=before.minContentFont);
  });
  check(width+' five visible named responsibilities with assignees, then dinner',()=>{
   assert.equal(state.tasks.length,5);assert.deepEqual(state.tasks.map(task=>[task.title,task.assignee]),EXPECTED_TASKS);
   for(const task of state.tasks){assert(task.visible,task.title+' or assignee hidden');assert(state.text.some(item=>item.text===task.title),task.title+' has no visible text');assert(task.rect.height>0);assert(contains(state.screen,task.rect),task.title+' outside glass');}
   assert(state.dinner.visible);assert(contains(state.screen,state.dinner.rect));assert(state.dinner.rect.top>=state.tasks.at(-1).rect.bottom);
   for(const selector of ['.task','.task .what','.who','.share','.dinner h4','.dinner p','.board-example','.lab'])assert(state.sampleFonts[selector]>=before.sampleFonts[selector],selector+' smaller than Pass 39');
   assert(state.emblem.width>=96);assert(state.emblem.height>=96);
   assert(state.calendar.present);assert.equal(state.calendar.rows,3);assert(state.vision.present);
   if(width<=640){assert(!state.calendar.visible);assert(!state.vision.visible);assert(state.dinner.rect.bottom<state.cta.top);}
  });
  check(width+' zero sideways overflow and hero viewport bounds',()=>{
   assert.equal(state.horizontalOverflow,0);assert(state.tablet.left>=0&&state.tablet.right<=width);assert(state.tablet.top>=0&&state.tablet.bottom<=height);
   assert(state.cta.top>=0&&state.cta.bottom<=height);assert(state.cta.height>=MIN_PHONE_CTA_HEIGHT);
   if(width<=640){assert(state.relief.bottom<state.tablet.top);assert(state.tablet.bottom<state.cta.top);assert(state.cta.bottom<=PHONE_CTA_BASELINES[width].bottom+TOLERANCE);}
  });
  const filename=`landing-light-${width}x${height}.png`;await page.screenshot({path:OUT+'/'+filename});report.screenshots.push(filename);
 }
 const truth=await page.evaluate(()=>({text:document.body.innerText,links:[...document.querySelectorAll('a')].map(a=>({text:a.textContent,href:a.getAttribute('href')})),logo:document.querySelector('.emblem').getBoundingClientRect().width}));
 check('Brand, trial facts, prices, real links and generic device wording',()=>{
  for(const term of ['Five free days. No card to start.','Email required','$23 founding, one time','$38 regular','No subscription.'])assert(truth.text.includes(term),term);
  for(const href of ['/start/','/app/','/help/','/whats-new/','/roadmap/'])assert(truth.links.some(a=>a.href===href),href);
  assert(truth.links.filter(a=>/trial/i.test(a.text)).every(a=>a.href==='/start/'));assert(truth.logo>=96);
  assert(!/\b(?:Apple|iPad)\b/i.test(truth.text));assert(!/\b(?:Helper|push notifications|reminders)\b/i.test(truth.text));
 });
 for(const area of ['dashboard','calendar','responsibilities','meals','vision','messages']){
  await page.click(`[data-area="${area}"]`);
  const state=await page.evaluate(()=>({traces:[...document.querySelectorAll('.trace.lit')].map(el=>el.dataset.trace),nodes:[...document.querySelectorAll('.node.lit')].map(el=>el.dataset.node),pressed:document.querySelectorAll('#controls [aria-pressed="true"]').length,label:document.querySelector('#preview .lab').textContent}));
  check('Circuit interaction '+area,()=>{assert.deepEqual(state.traces,[area]);assert.deepEqual(state.nodes,[area]);assert.equal(state.pressed,1);assert(state.label.includes('EXAMPLE'));});
 }
 await page.setViewport({width:1440,height:900});await page.evaluate(()=>scrollTo(0,0));await settle(page);
 await (await page.$('.tablet')).screenshot({path:OUT+'/tablet-close-up.png'});report.screenshots.push('tablet-close-up.png');
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 const reduced=await page.evaluate(()=>({animations:[...document.querySelectorAll('.tablet,.tablet *, .board-figure,.hero-actions,.hero-copy>*')].filter(el=>getComputedStyle(el).animationName!=='none').map(el=>el.className),emblemAnimation:getComputedStyle(document.querySelector('.emblem')).animationName,loaded:document.querySelector('.emblem').complete&&document.querySelector('.emblem').naturalWidth>0}));
 check('Reduced motion and keyboard focus remain available',()=>{assert.deepEqual(reduced.animations,[]);assert.equal(reduced.emblemAnimation,'none');assert(reduced.loaded);});
 await page.focus('#hero-cta');await page.keyboard.press('Tab');await page.keyboard.down('Shift');await page.keyboard.press('Tab');await page.keyboard.up('Shift');
 const focus=await page.$eval('#hero-cta',el=>({focused:el===document.activeElement,width:getComputedStyle(el).outlineWidth,style:getComputedStyle(el).outlineStyle}));
 check('Trial CTA has a visible keyboard focus indicator',()=>{assert(focus.focused);assert(parseFloat(focus.width)>=3);assert.equal(focus.style,'solid');});
 check('No page errors, failed local resources or outside traffic',()=>{assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.localHttpFailures,[]);assert.equal(report.externalRequestsSent,0);});
 report.result='PASS';
}catch(error){report.result='FAIL';report.failure=error.stack;if(!report.failed)report.failed=1;process.exitCode=1;}
finally{await browser.close();writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,failed:report.failed,pageErrors:report.pageErrors,externalRequestsSent:report.externalRequestsSent,failure:report.failure},null,2));}
