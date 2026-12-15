/* Pass 32 Board fill verification.
   Parts: prior-commit comparison, fictional fixture, responsive geometry and stress checks.
   Run: serve the repository on 127.0.0.1:8128, then node tools/verify/pass32.mjs [output directory].
   Invariants: isolated data, intercepted optional services, sandboxed headless Chrome.
   Evidence: light screenshots, fixture.json and measured before/after verification.json. */
import assert from 'node:assert/strict';
/* Pass 39 compares historical cards under the same approved local typography and explicit presentation delta. */
import {historicalTypography} from './pass39-historical.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Configuration keeps the baseline fixed after this pass is committed.
   Flow: compare identical fixtures, then exercise visibility, long content and phone sizing.
   Invariants: only local requests proceed; failures close Chrome. Tests: this module. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass32-evidence';
const BASELINE=historicalTypography(execFileSync('git',['show','50fad3e:app/index.html'],{encoding:'utf8'}));
const VIEWPORTS=[{width:1180,height:820},{width:1920,height:1080},{width:2560,height:1440},{width:390,height:844}];
const TOLERANCE_PX=1;
const SETTLE_MS=1150; // Existing staggered card entrances finish before measurement.
const report={measurements:[],checks:[],pageErrors:[]};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});

/* Open a fresh fictional device and serve the actual prior HTML when requested. */
async function profile(before=false){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setViewport(VIEWPORTS[0]);
  await page.emulateTimezone('America/Chicago');
  await page.evaluateOnNewDocument(()=>{
    const RealDate=Date;
    window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:['2026-12-07T16:00:00Z']));}static now(){return new RealDate('2026-12-07T16:00:00Z').getTime();}};
  });
  await page.setRequestInterception(true);
  page.on('request',/* Prevent all optional service calls from reaching a real household. */request=>{
    const url=new URL(request.url());
    if(before&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:BASELINE});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});
  return {context,page};
}

/* Seed the existing fictional example through migration, preserving all normal card behavior. */
async function seed(page,fixture){
  await page.evaluate(data=>{DB=migrate(structuredClone(data));firstRun=false;exampleSession=null;setupDismissed=true;viewer='all';view='board';save();render();window.scrollTo(0,0);},fixture);
}

/* Wait for fonts, images and entrance motion without altering the measured geometry. */
async function settle(page){
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
  await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));
}

/* Measure visible descendants and the responsive shell boundary so hidden clipping cannot pass. */
async function measure(page){
  return page.evaluate(()=>{
    /* Keep only stable layout fields in the JSON evidence. */
    function box(el){const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height};}
    const grid=document.querySelector('.boardgrid'),menu=document.querySelector('nav.tabs');
    const rail=getComputedStyle(menu).flexDirection==='column';
    const shellBottom=box(document.querySelector('#bottomRibbon')||menu).top;
    const cards=[...grid.children].map(el=>{
      const bounds=box(el);
      const escaped=[...el.querySelectorAll('*')].filter(child=>{
        if(!child.checkVisibility()||child.closest('svg'))return false;
        const r=box(child);
        return r.width&&r.height&&(r.bottom>bounds.bottom+1||r.top<bounds.top-1||r.left<bounds.left-1||r.right>bounds.right+1);
      }).map(child=>child.className||child.tagName);
      let footer=el.querySelector(':scope > .card-actions, :scope > .clock-verse');
      if(el.matches('.bcard-routines,.bcard-vision,.bcard-pulse'))footer=el.lastElementChild;
      const style=getComputedStyle(el);
      const footerGap=footer?bounds.bottom-box(footer).bottom-parseFloat(style.paddingBottom)-parseFloat(style.borderBottomWidth):null;
      return {title:el.querySelector('h2').textContent,...bounds,footerGap,scrollX:el.scrollWidth>el.clientWidth+1,scrollMode:getComputedStyle(el).overflowY,overflow:el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1,escaped};
    });
    const rows=[];
    for(const card of cards){let row=rows.find(row=>Math.abs(row.top-card.top)<1);if(!row){row={top:card.top,cards:[]};rows.push(row);}row.cards.push(card);}
    return {grid:box(grid),menu:box(document.querySelector('#bottomRibbon')||menu),shellBottom,footerHeight:rail?0:document.querySelector('.board-footer')?.getBoundingClientRect().height||0,gap:parseFloat(getComputedStyle(grid).rowGap),bottomGap:shellBottom-Math.max(...cards.map(card=>card.bottom)),horizontalOverflow:document.documentElement.scrollWidth>innerWidth,rows,cards};
  });
}

/* Require content containment and equal row heights while allowing a tall Board to scroll. */
function checkGeometry(state,viewport,expectFit=true){
  assert(!state.horizontalOverflow,`No horizontal overflow at ${viewport.width}`);
  const tablet=viewport.width>=760;
  if(tablet)assert(state.grid.bottom<=state.menu.top,'Tablet grid stays above the floating menu');
  for(const card of state.cards){
    if(tablet){assert(!card.scrollX,card.title+' has no sideways card scroll');assert.equal(card.scrollMode,'auto');}
    if(!tablet){assert(!card.overflow,`${card.title} scroll bounds fit at ${viewport.width}`);assert.deepEqual(card.escaped,[],`${card.title} content fits at ${viewport.width}`);}
    if(viewport.width>=760)assert(card.bottom<=state.grid.bottom+TOLERANCE_PX,'Card stays in measured grid');
  }
  for(const row of state.rows)assert(Math.max(...row.cards.map(card=>card.height))-Math.min(...row.cards.map(card=>card.height))<=TOLERANCE_PX,'Equal card heights per row');
  for(let index=1;index<state.rows.length;index++)assert(Math.abs(state.rows[index].top-Math.max(...state.rows[index-1].cards.map(card=>card.bottom))-state.gap)<=TOLERANCE_PX,'Only the grid gap separates rows');
  if(viewport.width>=1920&&expectFit){assert(state.bottomGap>=-TOLERANCE_PX,'Default fixture fits above menu');assert(state.bottomGap<=state.gap+state.footerHeight+TOLERANCE_PX,'Last row reaches the reserved Board footer within grid gap');}
}

/* Compare baseline and current at every requested size, then test content-driven growth. */
try{
  const current=await profile(),prior=await profile(true);
  const fixture=await current.page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;return data;});
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  for(const viewport of VIEWPORTS){
    for(const device of [prior,current]){await device.page.setViewport(viewport);await seed(device.page,fixture);await settle(device.page);}
    const before=await measure(prior.page),after=await measure(current.page);
    checkGeometry(after,viewport);
    /* Pass 33 splits Focus from Sync and joins existing auxiliary cards to the landscape grid.
       Retain the historic ordering and phone-size proof for every unchanged card. */
    const oldTitles=new Set(before.cards.filter(card=>!['Clock','Responsibilities','Family Sync'].includes(card.title)).map(card=>card.title));
    assert.deepEqual(after.cards.filter(card=>oldTitles.has(card.title)).map(card=>card.title),before.cards.filter(card=>!['Clock','Responsibilities','Family Sync'].includes(card.title)).map(card=>card.title),'Existing card order and visibility unchanged');
    if(viewport.width===390)for(const card of after.cards.filter(card=>oldTitles.has(card.title)&&!['Family Sync','Clock','Calendar','Responsibilities','Daily Routines','Family Pulse'].includes(card.title))){
      const prior=before.cards.find(c=>c.title===card.title);assert(card.height<=prior.height+1,card.title+' remaining natural phone card stays compact');assert(card.height>100,'Phone cards retain readable content height');
    }
    await current.page.screenshot({path:`${OUT}/board-${viewport.width}x${viewport.height}.png`});
    await prior.page.screenshot({path:`${OUT}/before-board-${viewport.width}x${viewport.height}.png`});
    report.measurements.push({...viewport,before,after});
    await current.page.evaluate(()=>{DB.settings.appearance='dark';render();});await settle(current.page);
    const dark=await measure(current.page);checkGeometry(dark,viewport);
    assert.deepEqual(dark.cards.map(card=>card.height),after.cards.map(card=>card.height),'Dark geometry matches light');
  }
  report.checks.push('Requested sizes, equal rows, gap-only row separation, shell containment, phone natural heights and dark geometry');
  /* Visibility and long-content cases use saved settings and real expanders, never test-only CSS. */
  const hidden=structuredClone(fixture);hidden.settings.displayCards.clock=false;hidden.settings.displayCards.vision=false;
  await current.page.setViewport(VIEWPORTS[1]);await seed(current.page,hidden);await settle(current.page);
  const filtered=await measure(current.page);checkGeometry(filtered,VIEWPORTS[1]);
  assert(!filtered.cards.some(card=>['Clock','Family Vision'].includes(card.title)));
  report.checks.push('settings.displayCards retains hidden Clock and Vision and fills remaining rows');
  /* Resize an already mounted Board, including a taller phone, without asking render to repair it. */
  await seed(current.page,fixture);
  for(const viewport of [...VIEWPORTS,{width:390,height:1440},VIEWPORTS[1]]){
    await current.page.setViewport(viewport);await settle(current.page);
    const state=await measure(current.page);checkGeometry(state,viewport);
    if(viewport.width===390)assert.deepEqual(state.cards.map(card=>card.height),report.measurements.find(item=>item.width===390).after.cards.map(card=>card.height),'Taller phone retains natural heights');
  }
  report.checks.push('Mounted Board resizes without rendering; taller phones retain natural heights; bounded tracks stay aligned');
  const long=structuredClone(fixture);
  for(const routine of long.routines)routine.name='A longer family routine with every step ready to review. '.repeat(5);
  for(const event of long.events)event.title='A long calendar event title with family plans. '.repeat(8);
  for(const target of long.vision.targets)target.name='A meaningful family goal with a detailed description. '.repeat(5);
  long.messages=Array.from({length:4},(_,index)=>({id:'stress-'+index,from:long.people[0].id,text:'Please join the family downstairs when you are ready. '.repeat(2),kind:'announce',createdAt:'2026-12-07T15:00:00Z',seen:[]}));
  report.stress=[];
  for(const viewport of [...VIEWPORTS,{width:834,height:1112}]){
    await current.page.setViewport(viewport);await seed(current.page,long);
    await current.page.evaluate(()=>{document.querySelector('.board-duties')?.setAttribute('open','');document.querySelector('.scripture-preview')?.setAttribute('open','');});
    await settle(current.page);const state=await measure(current.page);checkGeometry(state,viewport,false);
    if(viewport.width>=760){assert(state.cards.some(card=>card.overflow),'Long content scrolls inside tablet cards');assert(state.grid.bottom<=state.shellBottom,'Tablet grid remains bounded');}
    else assert(state.grid.bottom>state.shellBottom,'Long content grows the Board beyond the menu');
    await current.page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
    const scrolled=await measure(current.page);assert(Math.abs(scrolled.grid.height-state.grid.height)<=TOLERANCE_PX,'Scrolling does not change minimum fill');
    report.stress.push({viewport,gridHeight:state.grid.height,contentOverflow:state.cards.some(card=>card.overflow||card.escaped.length),horizontalOverflow:state.horizontalOverflow});
  }
  report.checks.push('Long titles, targets, announcements and expanded details stay reachable through in-card scrolling, with natural phone flow');
  console.log(JSON.stringify(report.measurements.map(({width,height,before,after})=>({width,height,beforeGap:before.bottomGap,afterGap:after.bottomGap,gridGap:after.gap,rows:after.rows.map(row=>row.cards.map(card=>card.height))})),null,2));
  assert.deepEqual(report.pageErrors,[]);
  writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));
}finally{await browser.close();}
