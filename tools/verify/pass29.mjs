/* Pass 29 headerless wall board verification.
   Parts: paired fixture captures, source invariants, clock time, persistent More controls, and setup.
   Run: serve the repo on 127.0.0.1:8128, then node tools/verify/pass29.mjs before|after [output directory].
   Invariants: headless sandboxed Chrome; fictional data; optional services are intercepted locally.
   Evidence: viewport PNGs and JSON proofs in the output directory. */
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
const PHASE=process.argv[2]||'after';
const OUT=process.argv[3]||'/Users/trewright/Applications/Custom_Apps/pass29-shots';
const BASE='http://127.0.0.1:8128';
const VIEWPORTS=[{width:1920,height:1080},{width:1180,height:820},{width:834,height:1112}];
const FIXED_TIME='2026-12-07T16:00:00.000Z';
const SETTLE_MS=1100;
const BASELINE=execFileSync('git',['show','d104a99:app/index.html'],{encoding:'utf8'});
const CURRENT=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8');
const report={phase:PHASE,viewports:[],pageErrors:[]};
mkdirSync(OUT,{recursive:true});
/* Keep comparisons focused on unchanged modules, rather than historic layout selectors. */
function sourceProof(){
  /* Read a complete module using its existing boundary comments. */
  function module(html,start,end){return html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));}
  const soundSpan=['    const SOUND_ALERTS_KEY=','    let messageNoteIdx='];
  // Setup has a different next module label, so compare its actual functions by their known bounds.
  const setupStart='    /* Begin guided household setup',setupEnd='    /* ===============';
  const start=BASELINE.indexOf(setupStart),end=BASELINE.indexOf(setupEnd,start);
  assert(end>start);assert(CURRENT.includes(BASELINE.slice(start,end)),'Setup logic and copy stay identical');
  assert.equal(module(CURRENT,...soundSpan),module(BASELINE,...soundSpan),'Sound switch handler stays identical');
  for(const [start,end]of [['    /* Return message m\'s receipt','    /* Give the audio context'],['    /* Play a short two-tone cue','    /* Paint the highest']]){
    const text=module(BASELINE,start,end);if(text.length&&BASELINE.includes(end))assert(CURRENT.includes(text));
  }
  assert(!/topbar|device-menu|device-controls|header\.top/.test(CURRENT));
  const changed=execFileSync('git',['diff','--name-only'],{encoding:'utf8'}).trim().split('\n');
  /* Pass 35 owns the landing page change; its verifier pins that copy verbatim and guards the other
     public pages against the pre-pass commit, so this guard keeps the remaining four pages. */
  assert(!changed.some(path=>['start/index.html','help/index.html','whats-new/index.html','roadmap/index.html'].includes(path)));
  return {setupLogicAndCopyIdentical:true,soundHandlerIdentical:true,removedShellReferences:0,otherPagesUntouched:true};
}
if(PHASE==='after')report.source=sourceProof();
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Each capture is a fresh device in the household timezone; Date advances only when the test asks. */
async function profile(viewport,before=PHASE==='before'){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setViewport({...viewport,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.evaluateOnNewDocument(time=>{
    const RealDate=Date;window.clockOffset=0;
    window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[new RealDate(time).getTime()+window.clockOffset]));}static now(){return new RealDate(time).getTime()+window.clockOffset;}};
    window.fullscreenAttempts=0;
    Element.prototype.requestFullscreen=function(){window.fullscreenAttempts++;window.fullscreenTargetIsRoot=this===document.documentElement;return Promise.resolve();};
  },FIXED_TIME);
  let syncServer=null;
  await page.setRequestInterception(true);
  page.on('request',request=>{
    const url=new URL(request.url());
    if(before&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:BASELINE});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, PUT, POST, OPTIONS'};
    if(url.pathname==='/v1/board'&&request.method()==='PUT'){const data=JSON.parse(request.postData());syncServer={version:(syncServer?.version||0)+1,updatedAt:FIXED_TIME,doc:data.doc};return request.respond({status:200,headers,contentType:'application/json',body:JSON.stringify(syncServer)});}
    if(url.pathname==='/v1/board'&&request.method()==='GET')return request.respond({status:syncServer?200:404,headers,contentType:'application/json',body:JSON.stringify(syncServer||{})});
    request.respond({status:request.method()==='OPTIONS'?204:200,headers,contentType:'application/json',body:request.method()==='OPTIONS'?'':JSON.stringify({version:1})});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return {context,page};
}
/* Seed the same fictional family used in the baseline images. */
async function seed(page,fixture){await page.evaluate(data=>{DB=migrate(data);firstRun=false;setupDismissed=true;view='board';save();render();},fixture);}
/* Let actual fonts, photography, and the existing entrance settle before a screenshot. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Capture layout and paint data without changing the measured page. */
async function measure(page){return page.evaluate(()=>{
  /* Exclude unstable DOMRect fields so comparisons are reviewable. */
  function box(el){const r=el.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};}
  const grid=document.querySelector('.boardgrid'),tabs=document.querySelector('nav.tabs');
  return {overflow:document.documentElement.scrollWidth>innerWidth,headerCount:document.querySelectorAll('header').length,
    wrap:box(document.querySelector('.wrap')),tabs:box(tabs),tabWidths:[...tabs.children].map(el=>box(el).width),grid:box(grid),columns:getComputedStyle(grid).gridTemplateColumns,
    cards:[...grid.children].map(el=>({title:el.querySelector('h2')?.textContent,box:box(el),surface:getComputedStyle(el).backgroundColor,titleSurface:getComputedStyle(el.querySelector('h2')).backgroundColor,titleColor:getComputedStyle(el.querySelector('h2')).color})),
    clock:document.querySelector('#boardClockTime')?.textContent,date:document.querySelector('#boardClockDate')?.textContent,
    glow:getComputedStyle(tabs.querySelector('.on')).boxShadow,frame:getComputedStyle(document.body,'::before').content};
});}
/* Use the real navigation button, preserving all normal render and listener paths. */
async function more(page){await page.click('#tabs [data-tab="more"]');}
try{
  let fixture=PHASE==='before'?null:JSON.parse(readFileSync(OUT+'/fixture.json','utf8'));
  for(const viewport of VIEWPORTS){
    const {context,page}=await profile(viewport);
    if(!fixture){fixture=await page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;return data;});writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture));}
    await seed(page,fixture);await settle(page);const state=await measure(page);assert.equal(state.overflow,false);
    if(PHASE==='after'){
      const prior=JSON.parse(readFileSync(OUT+'/before-verification.json','utf8')).viewports.find(v=>v.width===viewport.width);
      assert.equal(state.headerCount,0);
      /* Pass 34 preserves column counts while reserving the left rail lane. Portrait tracks stay exact. */
      if(viewport.width<1180)assert.equal(state.columns,prior.columns);
      else if(viewport.width===1180)assert.equal(state.columns.split(' ').length,4);
      else assert.equal(state.columns.split(' ').length,6);
      /* Pass 34 rotates the same navigation into a rail at the inclusive wide boundary. */
      if(viewport.width<1180){assert.deepEqual(state.tabs,prior.tabs);assert.deepEqual(state.tabWidths,prior.tabWidths);}
      else{assert.equal(state.tabs.width,80);assert(state.tabs.height>state.tabs.width);assert(state.tabWidths.every(width=>width>=44));}
      if(viewport.width<1180)assert.equal(state.grid.y,14);else assert(state.grid.y>60);assert.equal(state.cards[0].title,'Clock');assert.equal(state.cards[1].title,'Calendar');assert.equal(state.cards.filter(c=>c.title==='Calendar').length,1);
      assert.equal(state.clock,'10:00 AM');assert.equal(state.date,'Monday, December 7, 2026');assert.notEqual(state.glow,'none');
      for(const c of state.cards){assert.equal(c.surface,'rgb(255, 254, 250)');assert.equal(c.titleSurface,c.surface);assert.equal(c.titleColor,'rgb(36, 41, 35)');}
      const oldByTitle=new Map(prior.cards.map(c=>[c.title,c]));
      for(const c of state.cards.filter(c=>oldByTitle.has(c.title)&&c.title!=='Clock')){
        if(viewport.width<1180)assert.equal(c.box.width,oldByTitle.get(c.title).box.width);
        else assert(Math.abs(c.box.width-state.cards[0].box.width)<1,'Wall tracks share width within browser pixel rounding');
      }
      if(viewport.width>1180)assert.notEqual(state.frame,'none');
    }
    await page.screenshot({path:`${OUT}/${PHASE}-${viewport.width}x${viewport.height}.png`});report.viewports.push({...viewport,...state});await context.close();
  }
  if(PHASE==='after'){
    const {context,page}=await profile(VIEWPORTS[0]);await seed(page,fixture);
    await page.click('.bcard-clock');assert.equal(await page.$eval('#dlg',el=>el.open),false);
    await page.evaluate(()=>{window.clockOffset=60000;});
    await page.waitForFunction(()=>document.querySelector('#boardClockTime').textContent==='10:01 AM',{timeout:32000});
    report.clock={fixture:'10:00 AM',advanced:'10:01 AM',intervalMs:await page.evaluate(()=>BOARD_CLOCK_REFRESH_MS),displayOnly:true};
    await page.evaluate(()=>{window.clockOffset=50400000;refreshBoardClock();});
    assert.equal(await page.$eval('#boardClockDate',el=>el.textContent),'Tuesday, December 8, 2026');report.clock.midnightDateRolls=true;
    await page.evaluate(()=>{window.clockOffset=0;refreshBoardClock();});
    for(const name of ['calendar','chores','meals','more']){
      await page.click(`#tabs [data-tab="${name}"]`);assert.equal(await page.$$eval('header',els=>els.length),0);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    }
    await page.evaluate(()=>{window.originalControls=document.querySelector('#moreControls');});
    await settle(page);await page.screenshot({path:OUT+'/after-more-1920x1080.png'});
    const personId=fixture.people[0].id;await page.select('#viewerSel',personId);assert.equal(await page.evaluate(()=>viewer),personId);
    assert.equal(await page.evaluate(()=>originalControls===document.querySelector('#moreControls')),true);
    await page.click('#tabs [data-tab="board"]');assert.equal(await page.evaluate(()=>visiblePeople().length),1);
    await more(page);assert.equal(await page.$eval('#viewerSel',el=>el.value),personId);await page.select('#viewerSel','all');
    report.viewer={filterChanges:true,survivesNavigation:true,persistentElement:true};
    await page.click('#privacyBtn');assert.equal(await page.$eval('#displayOverlay',el=>el.classList.contains('show')),true);
    assert.equal(await page.evaluate(()=>dispMode),'privacy');await page.evaluate(()=>closeDisplay());
    await page.click('#displayBtn');assert.equal(await page.$eval('#displayOverlay',el=>el.classList.contains('show')),true);await page.evaluate(()=>closeDisplay());
    await page.click('#syncBtn');assert.equal(await page.evaluate(()=>view),'settings');assert.equal(await page.$eval('[data-setgroup="sync"]',el=>el.classList.contains('open')),true);
    await more(page);report.device={privacy:true,display:true,syncSettings:true};
    await page.evaluate(()=>{window.oscillators=0;const create=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){window.oscillators++;return create.call(this);};window.fullscreenAttempts=0;});
    await page.click('#soundAlerts');
    const off=await page.evaluate(()=>({enabled:soundAlertsEnabled,chime:messageChime(),oscillators,fullscreenAttempts}));
    assert.deepEqual(off,{enabled:false,chime:false,oscillators:0,fullscreenAttempts:1});
    await page.reload({waitUntil:'networkidle0'});await more(page);assert.equal(await page.$eval('#soundAlerts',el=>el.getAttribute('aria-checked')),'false');assert.equal(await page.evaluate(()=>fullscreenAttempts),0);
    await page.evaluate(()=>{window.oscillators=0;const create=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){window.oscillators++;return create.call(this);};});
    await page.click('#soundAlerts');await page.waitForFunction(()=>messageAudio?.state==='running');
    const on=await page.evaluate(()=>({enabled:soundAlertsEnabled,chime:messageChime(),oscillators,fullscreenAttempts,targetIsRoot:fullscreenTargetIsRoot}));
    assert.deepEqual(on,{enabled:true,chime:true,oscillators:2,fullscreenAttempts:1,targetIsRoot:true});
    for(const failure of ['reject','missing','throw']){
      await page.evaluate(failure=>{document.documentElement.requestFullscreen=failure==='missing'?undefined:()=>{if(failure==='throw')throw Error('test');return Promise.reject(Error('test'));};},failure);
      await page.click('#soundAlerts');assert.equal(await page.evaluate(()=>messageChime()),await page.evaluate(()=>soundAlertsEnabled));
    }
    report.sound={off,on,persistedAcrossReload:true,noBootFullscreen:true,rejectionMissingAndThrowContained:true};
    await page.evaluate(()=>openPinSetDialog());
    await page.type('#pinNew1','1234');await page.type('#pinNew2','1234');await page.click('#pinSetSave');await page.waitForFunction(()=>isPinSet()&&!document.querySelector('#dlg').open);
    await page.waitForFunction(()=>!document.querySelector('#celebrate').classList.contains('show'));
    await page.click('#pinLockBtn');assert.equal(await page.evaluate(()=>pinUnlocked),false);
    await page.click('#pinLockBtn');for(const digit of '1234')await page.click('[data-pin-d="'+digit+'"]');await page.waitForFunction(()=>pinUnlocked);
    report.device.pinLockAndUnlock=true;
    await page.click('#syncBtn');await page.click('#syncTurnOn');
    await page.waitForFunction(()=>syncOn()&&!syncCfg.pending&&!!document.querySelector('#syncNowBtn'));
    await page.click('#syncNowBtn');await page.waitForFunction(()=>document.querySelector('#syncNowMsg')?.textContent.includes('All synced'));
    report.device.syncEnableAndSyncNow=true;
    await more(page);await page.mouse.move(0,0);await settle(page);await page.screenshot({path:OUT+'/after-more-1920x1080.png'});
    for(const width of [390,834,1180]){await page.setViewport({width,height:1112});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
    await page.setViewport(VIEWPORTS[0]);
    await page.click('#tabs [data-tab="board"]');await page.evaluate(()=>{DB.settings.appearance='dark';save();render();});await settle(page);
    await page.mouse.move(0,0);await page.screenshot({path:OUT+'/after-dark-1920x1080.png'});
    const dark=await measure(page);assert.equal(dark.overflow,false);assert.equal(dark.headerCount,0);
    assert(dark.cards.every(c=>c.surface==='rgb(30, 48, 46)'&&c.titleSurface===c.surface&&c.titleColor==='rgb(244, 239, 220)'));
    report.dark={neutralPineSlateCards:true,creamTitles:true,overflow:false};
    report.boundaries=[];for(const width of [390,1181,1440,2560]){await page.setViewport({width,height:1080});const v=await measure(page);assert.equal(v.overflow,false);report.boundaries.push({width,columns:v.columns,overflow:v.overflow});}
    await page.evaluate(()=>{DB.settings.displayCards.clock=false;save();render();});assert.equal(await page.$('.bcard-clock'),null);
    await page.reload({waitUntil:'networkidle0'});assert.equal(await page.$('.bcard-clock'),null);
    report.clock.savedVisibilityRespected=true;
    await context.close();
    const oldWizard=await profile(VIEWPORTS[1],true);
    const oldHeader=await oldWizard.page.$eval('.topbar',el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,brand:el.querySelector('.brand').textContent,verse:el.querySelector('.prov').textContent}));
    await oldWizard.context.close();
    const wizard=await profile(VIEWPORTS[1]);
    const newHeader=await wizard.page.$eval('.setup-header',el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,brand:el.querySelector('.brand').textContent,verse:el.querySelector('.prov').textContent}));
    assert.deepEqual(newHeader,oldHeader);
    await wizard.page.waitForSelector('header.setup-shell');await wizard.page.click('#suNext');await wizard.page.click('#suNext');
    await wizard.page.type('#suName','Fixture household');await wizard.page.type('#suZip','36801');await wizard.page.type('#suOwn','Alex');await wizard.page.click('#suNext');await wizard.page.click('#suSkip');await wizard.page.click('#suSkip');
    await wizard.page.type('#suEmail','fixture@example.invalid');await wizard.page.click('#suNext');await wizard.page.waitForSelector('.bcard-clock');
    assert.equal(await wizard.page.$$eval('header',els=>els.length),0);assert.equal(await wizard.page.evaluate(()=>DB.settings.householdName),'Fixture household');
    report.wizard={headerRendered:true,headerGeometryAndCopyPreserved:true,completedAllSteps:true,headerRemovedAfterCompletion:true};await wizard.context.close();
    const sections=await profile(VIEWPORTS[2]);await seed(sections.page,fixture);report.sectionSurfaces=[];
    for(const theme of ['light','dark']){
      for(const route of ['calendar','chores','routines','coins','meals','recipes','lists','medicine','habits','vision','money','discipline','helper','handover','care','play','display','more','settings']){
        const proof=await sections.page.evaluate(({route,theme})=>{
          view=route;DB.settings.appearance=theme;render();
          return {route,theme,headers:document.querySelectorAll('header').length,overflow:document.documentElement.scrollWidth>innerWidth,
            cards:[...document.querySelectorAll('#app .card>h2:first-child')].map(el=>({title:el.textContent,surface:getComputedStyle(el).backgroundColor,card:getComputedStyle(el.parentElement).backgroundColor}))};
        },{route,theme});
        assert.equal(proof.headers,0);assert.equal(proof.overflow,false);
        for(const card of proof.cards)assert.equal(card.surface,card.card,route+' keeps neutral card titles');
        report.sectionSurfaces.push(proof);
      }
    }
    await sections.context.close();
  }
  assert.deepEqual(report.pageErrors,[]);writeFileSync(`${OUT}/${PHASE}-verification.json`,JSON.stringify(report,null,2));
  console.log(JSON.stringify({...report,viewports:report.viewports.map(({width,height,overflow,clock,columns})=>({width,height,overflow,clock,columns}))},null,2));
}finally{await browser.close();}
