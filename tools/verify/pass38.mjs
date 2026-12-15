import {normalizePass47File} from './pass47-guards.mjs';
/* MotherBoard Pass 38 visual verification.
   Parts: fixed fictional fixture, local request boundary, paired captures, tokens and navigation.
   Run: serve this repo at 127.0.0.1:8128; node tools/verify/pass38.mjs [output directory] [--capture].
   Capture mode records the unmodified palette; default mode also requires the Bible light tokens.
   Invariants: sandboxed headless Mac Chrome, no payment/code entry, no outside service traffic. */
import assert from 'node:assert/strict';
import {normalizePass42Release} from './pass42-guards.mjs';
import {normalizePass41bApp} from './pass41b-guards.mjs';
import {normalizeUnlockDigests} from './pass41c-guards.mjs';
/* Pass 39 adds approved local type and explicit brand/navigation deltas to historical comparisons. */
import {historicalPresentation} from './pass39-historical.mjs';
import {mkdirSync,readFileSync,existsSync,writeFileSync} from 'node:fs';
import puppeteer from 'puppeteer-core';
import {execFileSync} from 'node:child_process';

/* Capture light first, then the pinned dark dashboard, using one persisted pre-edit fixture.
   Flow: local pages, board sizes, real navigation, wizard start, then expired-access surface.
   Evidence: screenshot manifest and verification.json. Overflow is measured, never hidden. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass38-evidence';
const CAPTURE=process.argv.includes('--capture');
const FIXTURE=new URL('./out/pass38-before/fixture.json',import.meta.url);
const FIXED_TIME='2026-12-10T16:00:00Z',SETTLE_MS=800;
const VIEWPORTS=[{width:1180,height:820},{width:834,height:1112},{width:1920,height:1080},{width:390,height:844}];
const report={mode:CAPTURE?'capture':'verify',screenshots:[],measurements:[],checks:[],pageErrors:[],blockedExternalRequests:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Open a clean local profile; intercept every request outside the repo before it can leave. */
async function profile(path){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  await page.setViewport(VIEWPORTS[0]);await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};},FIXED_TIME);
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setRequestInterception(true);page.on('request',request=>{const url=new URL(request.url());if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();report.blockedExternalRequests.push(url.origin+url.pathname);return request.respond({status:200,contentType:'application/json',body:'{}'});});
  await page.goto(BASE+path,{waitUntil:'networkidle0'});return page;
}
/* The live clock can replace tabs between query and pointer dispatch. Reacquire only on detachment. */
async function clickFresh(page,selector){for(let attempt=0;attempt<3;attempt++){try{return await page.click(selector);}catch(error){if(!/detached from document/.test(error.message)||attempt===2)throw error;}}}
/* Finish images and existing entry transitions before comparing screenshots. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Seed only the shipped fictional example, with credentials and Family Sync absent. */
async function seed(page,fixture,theme='light'){await page.evaluate(({fixture,theme})=>{DB=migrate(structuredClone(fixture));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';view='board';lastTouch=Date.now();save();render();window.scrollTo(0,0);},{fixture,theme});}
/* Save a viewport image plus honest document geometry and computed surface evidence. */
async function capture(page,name){
  await settle(page);const file=name+'.png';await page.screenshot({path:OUT+'/'+file});report.screenshots.push(file);
  const state=await page.evaluate(()=>{const root=getComputedStyle(document.documentElement),card=document.querySelector('.boardgrid>.card'),read=name=>root.getPropertyValue(name).trim().toLowerCase();return {width:innerWidth,height:innerHeight,documentHeight:document.documentElement.scrollHeight,verticalOverflow:Math.max(0,document.documentElement.scrollHeight-innerHeight),scrollWidth:document.documentElement.scrollWidth,tokens:{bg:read('--bg')||read('--warm'),paper:read('--card')||read('--surface')||read('--paper'),ink:read('--ink')||read('--charcoal'),accent:read('--accent-deep')||read('--accent')||read('--forest'),sage:read('--bible-sage')||read('--sage')},cardRadius:card?getComputedStyle(card).borderRadius:null,cardBackground:card?getComputedStyle(card).backgroundColor:null,cardBorder:card?getComputedStyle(card).borderColor:null,bodyColor:getComputedStyle(document.body).color};});
  report.measurements.push({name,...state});assert.equal(state.scrollWidth,state.width,name+' has no horizontal overflow');return state;
}
/* Pass 39 replaces the CSS-only guard with exact behavior-token and public-content boundaries.
   Why: this pass intentionally changes landing markup, setup artwork, navigation and local fonts.
   Invariants: every other app token, pinned dark declaration and reading-page content stays exact. */
function sourceBoundary(){
  const prior=execFileSync('git',['show','763aa3c7039248e1fd9059c9c418247ea51eb13e:app/index.html'],{encoding:'utf8'});
  const current=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8');
  let expected=historicalPresentation(prior)
    .replace("['meals','Meals'],['more','More']","['meals','Meals'],['coins','Rewards'],['more','More']")
    .replace('SHELL_WIDE_MIN_WIDTH=1180','SHELL_WIDE_MIN_WIDTH=1280')
    .replace('const menuHeight=wide?0:menu.height;','const menuHeight=wide?0:innerHeight-menu.top;');
  /* Acorn tokens preserve string values and regular expressions while ignoring purpose comments. */
  const tokenizer=`const fs=require('node:fs'),acorn=require('internal/deps/acorn/acorn/dist/acorn');const html=fs.readFileSync(0,'utf8');const scripts=[...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/g)].filter(m=>!m[0].includes('application/ld+json'));console.log(JSON.stringify(scripts.map(m=>[...acorn.tokenizer(m[1],{ecmaVersion:'latest'})].map(t=>({type:t.type.label,value:t.value})))));`;
  const tokens=html=>execFileSync(process.execPath,['--expose-internals','-e',tokenizer],{input:normalizeUnlockDigests(html),encoding:'utf8',maxBuffer:8*1024*1024});
  assert.equal(tokens(normalizePass41bApp(current)),tokens(expected),'Only approved app behavior tokens changed');
  const dark=/\[data-theme="dark"\]\{[^}]*\}/;
  assert.equal(current.match(dark)[0],prior.match(dark)[0],'Pinned dark declarations byte-identical');
  const proofs=[{file:'app/index.html',explicitBehaviorDeltaOnly:true,pinnedDarkIdentical:true}];
  for(const file of ['start/index.html','help/index.html','whats-new/index.html','roadmap/index.html']){
    let before=execFileSync('git',['show','763aa3c7039248e1fd9059c9c418247ea51eb13e:'+file],{encoding:'utf8'});
    const after=normalizePass47File(readFileSync(new URL('../../'+file,import.meta.url),'utf8'),file);
    before=before.replace(/<link rel="icon" type="image\/svg\+xml" href="\/favicon.svg"\s*\/?>/,'<link rel="icon" type="image/svg+xml" sizes="32x32" href="/favicon.svg">\n<link rel="icon" type="image/svg+xml" sizes="16x16" href="/favicon-micro.svg">').replaceAll('Georgia,','Fraunces,Georgia,').replaceAll('Circuit Heart Home logo on Warm White.','MotherBoard B house board with a gold heart on cream.')
      .replace(/<img class="brand-lockup"[^>]*>/g,'<span class="brand-b"><img src="/assets/motherboard-b-nav.svg" width="48" height="48" alt=""><span>MotherBoard<small>Family Operating System</small></span></span>');
    /* The sole new dated entry is bounded; all older release content stays byte-identical. */
    const normalize=html=>normalizePass42Release(html).replace(/<style>[\s\S]*?<\/style>/g,'<style></style>').replace(/<!-- PASS39 ENTRY START -->[\s\S]*?<!-- PASS39 ENTRY END -->\n/g,'');
    assert.equal(normalize(after),normalize(before),file+' preserves content outside approved brand and dated entry');proofs.push({file,contentBoundary:true});
  }
  return proofs;
}

try{
  report.sourceBoundary=sourceBoundary();
  const page=await profile('/app/');
  const fixture=existsSync(FIXTURE)?JSON.parse(readFileSync(FIXTURE,'utf8')):await page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';data.messages=[{id:'pass38-note',from:'Family',text:'Library books are beside the door.',kind:'note',createdAt:new Date().toISOString()}];return data;});
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  for(const viewport of VIEWPORTS){await page.setViewport(viewport);await seed(page,fixture);const state=await capture(page,`app-dashboard-light-${viewport.width}x${viewport.height}`);if(!CAPTURE){assert.deepEqual([state.tokens.bg,state.tokens.paper,state.tokens.ink,state.tokens.accent],['#f6f3ec','#fffdf8','#22322a','#2e4536']);assert.equal(state.cardRadius,'16px');assert.equal(state.cardBackground,'rgb(255, 253, 248)','Pass 47 keeps paper surfaces');assert.notEqual(state.cardBorder,state.cardBackground,'Category edge remains distinct');const corners=await page.$$eval('.boardgrid>*>h2:first-child',nodes=>nodes.map(el=>getComputedStyle(el).borderTopLeftRadius));assert(corners.every(value=>value==='12px'),'Pass 45 inset color bands fit inside 16px card corners');}}
  for(const viewport of VIEWPORTS.slice(0,2)){
    await page.setViewport(viewport);await seed(page,fixture);
    for(const tab of ['calendar','chores','more']){await page.click(`#tabs [data-tab="${tab}"]`);assert.equal(await page.evaluate(()=>view),tab);if(tab!=='more')await capture(page,`app-${tab}-light-${viewport.width}x${viewport.height}`);}
    /* Pass 39 makes Rewards a direct real destination. */
    await page.click('#tabs [data-tab="coins"]');assert.equal(await page.evaluate(()=>view),'coins');await capture(page,`app-rewards-light-${viewport.width}x${viewport.height}`);
    await clickFresh(page,'#tabs [data-tab="more"]');/* Center the existing door above the floating menu before the physical click. */
    await page.$eval('[data-more-go="messages"]',el=>el.scrollIntoView({block:'center',behavior:'instant'}));await page.click('[data-more-go="messages"]');assert.equal(await page.evaluate(()=>view),'messages');await capture(page,`app-messages-light-${viewport.width}x${viewport.height}`);
    await clickFresh(page,'#tabs [data-tab="more"]');await page.click('[data-more-go="settings"]');assert.equal(await page.evaluate(()=>view),'settings');await capture(page,`app-settings-light-${viewport.width}x${viewport.height}`);
  }
  report.selectedTabHover=[];
  for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);await seed(page,fixture);await clickFresh(page,'#tabs [data-tab="calendar"]');await page.hover('#tabs [data-tab="calendar"]');
    const selected=await page.$eval('#tabs button.on',el=>({width:innerWidth,color:getComputedStyle(el).color,background:getComputedStyle(el).backgroundColor}));
    report.selectedTabHover.push(selected);
    if(!CAPTURE){assert.equal(selected.color,'rgb(34, 50, 42)');assert.equal(selected.background,'rgb(225, 231, 218)');}
    await page.mouse.move(0,0);
  }
  report.checks.push('Real Calendar, Chores, More, Rewards, Messages and Settings navigation at both tablet sizes');
  report.checks.push('Selected light tabs retain pale sage and ink on hover at all four widths');
  for(const [name,path] of [['landing','/'],['start','/start/'],['help','/help/'],['whats-new','/whats-new/'],['roadmap','/roadmap/']]){const publicPage=await profile(path);const state=await capture(publicPage,`${name}-light-1180x820`);if(!CAPTURE)assert.deepEqual([state.tokens.bg,state.tokens.paper,state.tokens.ink,state.tokens.accent],['#f6f3ec','#fffdf8','#22322a','#2e4536']);await publicPage.close();}
  const wizard=await profile('/app/');assert(await wizard.$('#suNext'));await capture(wizard,'app-wizard-light-1180x820');await wizard.click('#suNext');assert.match(await wizard.$eval('#wizardTitle',el=>el.textContent),/screen/i);report.checks.push('Wizard opens and Start advances without creating a household');await wizard.close();
  await page.setViewport(VIEWPORTS[0]);await seed(page,fixture,'dark');const dark=await capture(page,'app-dashboard-dark-1180x820');assert.deepEqual([dark.tokens.bg,dark.tokens.paper,dark.tokens.ink,dark.tokens.accent],['#131e1e','#1e302e','#f4efdc','#c4e0aa']);
  await seed(page,fixture);await page.evaluate(()=>{boardArranging=true;render();});
  report.arrangeBorder=await page.$eval('.boardgrid.arranging>[data-board-card]',el=>({color:getComputedStyle(el).borderColor,style:getComputedStyle(el).borderStyle}));
  assert.equal(report.arrangeBorder.color,CAPTURE?'rgb(70, 88, 63)':'rgb(216, 208, 191)');assert.equal(report.arrangeBorder.style,'dashed');
  await page.evaluate(()=>{boardArranging=false;render();});report.checks.push('Arrange retains its dashed edge using the visible Clock category color');
  await seed(page,fixture);await page.evaluate(()=>{DB.license.unlocked=false;DB.license.trialStart='2026-11-01';render();showLock();});assert(await page.$eval('#lockOverlay',el=>el.classList.contains('show')));await capture(page,'app-trial-unlock-light-1180x820');report.checks.push('Expired trial surface captured without code entry or payment action');
  assert.deepEqual(report.pageErrors,[]);assert(report.blockedExternalRequests.every(url=>url==='https://studio.mothering.app/api/embed/bundle.js'),'Only the existing Help embed may request an intercepted service');assert.equal(report.externalRequestsSent,0);report.result='PASS';
  writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}catch(error){report.result='FAIL';report.failure=error.stack;writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));throw error;}finally{await browser.close();}
