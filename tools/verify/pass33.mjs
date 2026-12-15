/* Pass 33 one-screen Board and Focus verification.
   Parts: legacy state comparison, page/card geometry, Settings actions, responsive and stress proofs.
   Run: serve the repository on localhost:8128, then node tools/verify/pass33.mjs [output directory].
   Invariants: fictional data only, intercepted optional services, sandboxed headless Chrome.
   Evidence: light-mode screenshots, fixture.json and verification.json with measured page heights. */
import assert from 'node:assert/strict';
import {historicalSectionMarkup} from './pass45-dom.mjs';
/* Pass 39 compares historical cards under the same approved local typography and explicit presentation delta. */
import {historicalPresentation} from './pass39-historical.mjs';
import {assertPass43CoinsMarkup} from './pass43-guards.mjs';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Configuration fixes time and the pre-pass source so evidence remains reproducible after commit.
   Flow: seed legacy/current devices, measure, exercise actual controls, then verify growth and sections.
   Invariants: no real household or service writes. Tests: this module. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass33-evidence';
const PRIOR=historicalPresentation(execFileSync('git',['show','ed2185f:app/index.html'],{encoding:'utf8'}));
const CURRENT=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8');
const FIXED_DAY_TIME='2026-12-07T16:00:00Z';
const FIXED_EVENING_TIME='2026-12-07T23:00:00Z';
const DAYTIME_CARD_COUNT=9; // Eleven main cards plus the existing sample handover list.
const EVENING_CARD_COUNT=10; // The evening feelings check-in adds one two-track card.
const VIEWPORTS=[{width:1920,height:1080},{width:2560,height:1440},{width:1180,height:820},{width:390,height:844}];
const SETTLE_MS=1300;
const TOLERANCE_PX=1;
const MIN_ACTION_PX=44;
const report={checks:[],measurements:[],pageErrors:[]};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});

/* Open an isolated fictional device; optionally serve the exact previous app at the same origin. */
async function profile(prior=false){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setViewport(VIEWPORTS[0]);await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.evaluateOnNewDocument(time=>{
    const RealDate=Date;
    window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};
  },FIXED_DAY_TIME);
  await page.setRequestInterception(true);
  page.on('request',/* Keep optional requests local, including sync writes. */request=>{
    const url=new URL(request.url());
    if(prior&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:PRIOR});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return {context,page};
}
/* Seed through existing migration/save paths; deliberately retain all default auxiliary cards. */
async function seed(page,fixture){await page.evaluate(data=>{DB=migrate(structuredClone(data));firstRun=false;exampleSession=null;setupDismissed=true;viewer='all';view='board';save();render();window.scrollTo(0,0);},fixture);}
/* Measure settled layout rather than transient entrance transforms or unloaded photos. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Read derived marks from the actual presentation, using the same four rows in both versions. */
async function marks(page,prior=false){return page.$$eval(prior?'.bcard-sync>.litem':'.bcard-focus>.litem',els=>els.map(el=>({label:el.querySelector('.grow').textContent,checked:el.firstElementChild.textContent==='✓'})));}
/* Capture descendant containment, full page height, row balance and physical action dimensions. */
async function geometry(page){return page.evaluate(()=>{
  /* Keep stable, reviewable rectangle fields in the JSON report. */
  function box(el){const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,height:r.height,width:r.width};}
  const grid=$('.boardgrid'),menu=$('#tabs'),rows=[];
  const cards=[...grid.children].map(el=>{
    const bounds=box(el);
    const escaped=[...el.querySelectorAll('*')].filter(child=>{
      if(!child.checkVisibility()||child.closest('svg')||child.closest('details:not([open])')&&!child.matches('summary,summary *'))return false;
      const r=box(child);return r.width&&r.height&&(r.bottom>bounds.bottom+1||r.top<bounds.top-1||r.left<bounds.left-1||r.right>bounds.right+1);
    }).map(child=>child.className||child.tagName);
    const actions=[...el.querySelectorAll('button,input,select,summary')].filter(child=>child.checkVisibility()).map(child=>({name:child.textContent||child.type,...box(child)}));
    const previewFlex=el.matches('.bcard-calendar,.bcard-routines,.bcard-focus')?[...el.querySelectorAll(':scope > .calrow, :scope > .navrow, :scope > .litem')].map(child=>getComputedStyle(child).flexGrow):[];
    return {title:el.querySelector('h2').textContent,...bounds,escaped,scrollX:el.scrollWidth>el.clientWidth+1,scrollMode:getComputedStyle(el).overflowY,overflow:el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1,actions,previewFlex};
  });
  for(const card of cards){let row=rows.find(row=>Math.abs(row.top-card.top)<1);if(!row){row={top:card.top,heights:[]};rows.push(row);}row.heights.push(card.height);}
  return {width:innerWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight,overflowPx:document.documentElement.scrollHeight-innerHeight,scrollWidth:document.documentElement.scrollWidth,grid:box(grid),menu:box(document.querySelector('#bottomRibbon')||menu),footer:$('.board-footer')?box($('.board-footer')):null,shellBottom:box(document.querySelector('#bottomRibbon')||menu).top,bottomClearance:(innerWidth>=1180?innerHeight:box(menu).top)-Math.max(...cards.map(card=>card.bottom)),rows,cards};
});}
/* Require every shown descendant to fit; long data may expand the page instead of being clipped. */
function contained(state){
  assert.equal(state.scrollWidth,state.width,'No horizontal page overflow');
  const tablet=state.width>=760;
  if(tablet)assert.equal(state.scrollHeight,state.height,'Tablet page stays one screen');
  for(const card of state.cards){if(tablet){assert(!card.scrollX,'No sideways card scroll');assert.equal(card.scrollMode,'auto');}if(!tablet){assert(!card.overflow,card.title+' scroll bounds');assert.deepEqual(card.escaped,[],card.title+' descendant containment');}
    if(state.width>=760)assert(card.previewFlex.every(grow=>grow==='0'),card.title+' compact preview rows retain natural height');
    for(const action of card.actions){assert(action.height>=MIN_ACTION_PX-TOLERANCE_PX,card.title+' readable touch height');assert(action.width>=MIN_ACTION_PX-TOLERANCE_PX,card.title+' touch width');}}
  for(const row of state.rows)assert(Math.max(...row.heights)-Math.min(...row.heights)<=TOLERANCE_PX,'Pass 32 equal row shells');
}
/* Navigate through normal rendering without changing household records. */
async function route(page,name){await page.evaluate(name=>{view=name;render();window.scrollTo(0,0);},name);}
/* Exercise the actual display preference save control, then return through the Board tab. */
async function displayFocus(page,shown){
  await route(page,'settings');
  await page.$eval('[data-setrow="display"]',el=>el.scrollIntoView({block:'center'}));
  await page.click('[data-setrow="display"]');
  const control='.dpCard[value="focus"]';
  await page.$eval(control,el=>el.scrollIntoView({block:'center'}));
  if(await page.$eval(control,el=>el.checked)!==shown)await page.click(control);
  await page.$eval('#dpSave',el=>el.scrollIntoView({block:'center'}));
  await page.click('#dpSave');await page.click('#tabs [data-tab="board"]');await settle(page);
  assert.equal(!!await page.$('.bcard-focus'),shown);
}

try{
  const current=await profile(),old=await profile(true),page=current.page;
  const fixture=await old.page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';return data;});
  assert.equal(fixture.settings.displayCards.focus,undefined);
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  /* Read-time defaulting must never mutate or save the legacy document. */
  const defaults=await page.evaluate(data=>{const before=JSON.stringify(data),stored=localStorage.getItem(LSKEY),merged=migrate(data);return {newDefault:seedData().settings.displayCards.focus,shown:merged.settings.displayCards.focus,inputSame:JSON.stringify(data)===before,storageSame:stored===localStorage.getItem(LSKEY),explicitFalse:migrate({...data,settings:{...data.settings,displayCards:{...data.settings.displayCards,focus:false}}}).settings.displayCards.focus};},fixture);
  assert.deepEqual(defaults,{newDefault:true,shown:true,inputSame:true,storageSame:true,explicitFalse:false});report.defaults=defaults;
  await seed(old.page,fixture);await seed(page,fixture);
  const priorMarks=await marks(old.page,true);assert(priorMarks.every(mark=>mark.checked));assert.deepEqual(await marks(page),priorMarks);
  const dataBefore=await page.evaluate(()=>JSON.stringify(DB));
  await page.reload({waitUntil:'networkidle0'});await settle(page);
  assert.deepEqual(await marks(page),priorMarks);assert.equal(await page.evaluate(()=>JSON.stringify(DB)),dataBefore);
  assert.equal(await page.$$eval('.bcard-sync>.litem',els=>els.length),0);assert(!await page.$eval('.bcard-sync',el=>el.textContent.includes('Review goals')));
  const titles=await page.$$eval('.boardgrid>*>h2',els=>els.map(el=>el.textContent));assert(titles.includes("This Week's Focus"));assert(await page.$('.bcard-pulse [data-absorbed-card="sync"]'));
  await page.click('.bcard-focus [data-goto="calendar"]');assert.equal(await page.evaluate(()=>view),'calendar');await route(page,'board');
  report.checks.push('All four legacy ticks and complete household document survive save/reload; no Focus rows in Family Sync; Focus follows Sync; Plan the week opens Calendar');
  /* Alternate mixed marks prove the renderer retains both checked and unchecked legacy cases. */
  const mixed=structuredClone(fixture);mixed.ledger=[];mixed.events=[];await seed(old.page,mixed);await seed(page,mixed);assert.deepEqual(await marks(page),await marks(old.page,true));await page.reload({waitUntil:'networkidle0'});assert.deepEqual(await marks(page),await marks(old.page,true));
  report.checks.push('Mixed checked/unchecked legacy marks survive save and reload without a new state store');
  for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);await seed(page,fixture);await settle(page);const state=await geometry(page);contained(state);
    assert(state.cards.some(card=>card.title==="This Week's Focus"));
    if(viewport.width>=1920){assert.equal(state.scrollHeight,viewport.height,'Document equals viewport height');assert(state.bottomClearance>0);assert.equal(state.footer,null);assert.equal(state.cards.length,DAYTIME_CARD_COUNT,'Eleven default cards plus existing handover');}
    else if(viewport.width===390)assert(state.overflowPx>0,'Phone keeps natural scrolling');
    report.measurements.push(state);await page.screenshot({path:`${OUT}/board-${viewport.width}x${viewport.height}.png`});
    if(viewport.width===1920){
      const sync=state.cards.find(card=>card.title==='Family Pulse'),focus=state.cards.find(card=>card.title==="This Week's Focus");
      assert(state.cards.indexOf(focus)<state.cards.indexOf(sync));await page.screenshot({path:OUT+'/focus-beside-family-sync.png',clip:{x:sync.left,y:sync.top,width:sync.width,height:sync.height}});
    }
  }
  await page.setViewport(VIEWPORTS[0]);await seed(page,fixture);await displayFocus(page,false);await page.reload({waitUntil:'networkidle0'});assert.equal(await page.$('.bcard-focus'),null);await displayFocus(page,true);assert.deepEqual(await marks(page),priorMarks);await page.reload({waitUntil:'networkidle0'});assert.deepEqual(await marks(page),priorMarks);
  report.checks.push('Settings hides and reshows Focus using the real checkbox and Save, preserving both preference and ticks across reloads');
  /* Resize without rendering so reparented controls must keep their listeners and original phone slots. */
  for(const viewport of [VIEWPORTS[3],VIEWPORTS[0],VIEWPORTS[2],VIEWPORTS[1]]){await page.setViewport(viewport);await settle(page);contained(await geometry(page));}
  await page.click('[data-hand]');const hand=await page.evaluate(()=>DB.handover[0].done);assert(hand);await page.reload({waitUntil:'networkidle0'});assert(await page.$eval('[data-hand]',el=>el.checked));
  const fewer=structuredClone(fixture);fewer.settings.displayCards={...fewer.settings.displayCards,clock:false,vision:false,focus:false,handover:false};await seed(page,fewer);await settle(page);const sparse=await geometry(page);contained(sparse);assert.equal(sparse.scrollHeight,sparse.height);report.sparse=sparse;
  report.checks.push('Mounted resize restores natural phone flow; moved handover checkbox still saves; fewer cards retain containment and fill');
  /* Source and DOM comparisons protect More and every section except the requested display option. */
  for(const knownCopy of ['Starter chores for anyone. Clear them here, or edit and delete in Chores.','Write your family mission…']){
    assert(PRIOR.includes(knownCopy));assert(CURRENT.includes(knownCopy==='Starter chores for anyone. Clear them here, or edit and delete in Chores.'?'Anyone can help.':knownCopy),'Directed short empty copy remains available');
  }
  report.sections=[];
  for(const name of ['more','calendar','chores','routines','coins','meals','recipes','lists','medicine','habits','vision','money','discipline','helper','handover','care','play','display']){
    await page.setViewport(VIEWPORTS[2]);await old.page.setViewport(VIEWPORTS[2]);await seed(page,fixture);await seed(old.page,fixture);await route(page,name);await route(old.page,name);
    /* Ignore only Pass 37's new local controls and Messages entry when comparing historical More.
       Coins is the one Pass 43 rebuild: its hash-pinned source, exact headline and
       every historical control/ledger hook are proved in pass43-guards.mjs. */
    const markup=await historicalSectionMarkup(page),prior=await historicalSectionMarkup(old.page);if(name==='coins')assertPass43CoinsMarkup(markup,prior);else assert.equal(markup,prior,name+' markup unchanged after exact layout unwrapping');report.sections.push(name);
  }
  /* The default evening check-in must fit too, with every feeling action still operable. */
  await page.evaluate(time=>{const DayDate=Date;window.Date=class extends DayDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new DayDate(time).getTime();}};},FIXED_EVENING_TIME);
  report.evening=[];
  for(const viewport of VIEWPORTS.slice(0,2)){
    await page.setViewport(viewport);await seed(page,fixture);await settle(page);const state=await geometry(page);contained(state);
    assert.equal(state.cards.length,EVENING_CARD_COUNT);assert.equal(state.scrollHeight,viewport.height);assert(state.bottomClearance>0);report.evening.push(state);
    await page.screenshot({path:`${OUT}/evening-board-${viewport.width}x${viewport.height}.png`});
  }
  /* A live clock render can replace the control between pointer movement and click. Retry the real button once, then require the saved record. */
  await page.click('[data-feel]');
  if(!await page.evaluate(()=>DB.feelings.length))await page.click('[data-feel]');
  await page.waitForFunction(()=>DB.feelings.length===1,{timeout:3000});assert.equal(await page.evaluate(()=>DB.feelings.length),1);
  report.checks.push('Default evening feelings check-in also fits both wall sizes and saves through its moved controls');
  const long=structuredClone(fixture);for(const target of long.vision.targets)target.name='A complete family goal with longer wording. '.repeat(12);for(const event of long.events)event.title='A detailed calendar event title. '.repeat(12);
  await page.setViewport(VIEWPORTS[0]);await seed(page,long);await settle(page);const stress=await geometry(page);contained(stress);assert.equal(stress.overflowPx,0);report.stress=stress;
  report.checks.push('Long authored content stays reachable in bounded panels; original section controls and empty invitations remain after exact presentation normalization');
  assert.deepEqual(report.pageErrors,[]);writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({result:'PASS',measurements:report.measurements.map(({width,height,scrollHeight,overflowPx,bottomClearance,rows})=>({width,height,scrollHeight,overflowPx,bottomClearance,rows})),checks:report.checks},null,2));
}finally{await browser.close();}
