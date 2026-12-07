/* Pass 28 Warm Circuit verification.
   Parts: isolated fixture, paired viewport captures, layout checks, and sound/fullscreen proof.
   Run: serve this repo on 127.0.0.1:8128, then node tools/verify/pass28.mjs before|after [output directory].
   Invariants: headless sandboxed Chrome, fictional data, no external requests or production writes.
   Tests: assertions here produce reviewable JSON beside the requested screenshots. */
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

const PHASE=process.argv[2]||'after';
const OUT=process.argv[3]||'/Users/trewright/Applications/Custom_Apps/pass28-shots';
const BASE='http://127.0.0.1:8128';
const VIEWPORTS=[{width:1920,height:1080},{width:1180,height:820},{width:834,height:1112}];
const SETTLE_MS=1100;
const FIXED_TIME='2026-12-07T16:00:00.000Z';
const BASELINE=execFileSync('git',['show','6c2e049:app/index.html'],{encoding:'utf8'});
const CURRENT=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8');
mkdirSync(OUT,{recursive:true});
const report={phase:PHASE,viewports:[],sound:{},pageErrors:[]};

/* Prove the broad unchanged scope directly, including wizard copy, model, sync, and all other handlers. */
function preservedSource(){
  /* Inline application code is separate from metadata and the first-paint theme script. */
  const main=html=>[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)][1][1];
  const restored=main(CURRENT)
    .replace(/    \/\* Device sound preference\.[\s\S]*?(?=    let messageNoteIdx)/,'')
    .replace("/* Respect this device's sound choice before scheduling tones; false leaves existing re-chime timing untouched. */",'/* Play a short two-tone cue; return whether playback was scheduled so the caller can track re-chime timing. */')
    .replace("if(!soundAlertsEnabled||!messageAudio||messageAudio.state!=='running')", "if(!messageAudio||messageAudio.state!=='running')");
  assert.equal(restored,main(BASELINE));
  const oldStyles=BASELINE.match(/<style>[\s\S]*?<\/style>/)[0];
  assert(CURRENT.includes(oldStyles.replace('    </style>','')));
  return {allExistingAppCodeExceptChimeGateIdentical:true,allExistingCSSPreserved:true};
}
if(PHASE==='after')report.source=preservedSource();
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});

/* Create a fresh device with fixed local time so paired images compare the same family day. */
async function profile(viewport){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',/* Retain actual JavaScript errors independently of screenshot success. */error=>report.pageErrors.push(error.message));
  await page.setViewport({...viewport,deviceScaleFactor:1});
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.evaluateOnNewDocument(/* Fix the clock without replacing browser timer behavior. */time=>{
    const Clock=Date;
    window.Date=class extends Clock{constructor(...args){super(...(args.length?args:[time]));}static now(){return new Clock(time).getTime();}};
    window.fullscreenAttempts=0;
    Element.prototype.requestFullscreen=/* Count requests and verify their target without changing the capture viewport. */function(){window.fullscreenAttempts++;window.fullscreenTargetIsRoot=this===document.documentElement;return Promise.resolve();};
  },FIXED_TIME);
  await page.setRequestInterception(true);
  page.on('request',/* Keep every optional service inside this fictional local run. */request=>{
    const url=new URL(request.url());
    if(PHASE==='before'&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:BASELINE});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))request.continue();
    else request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});
  return {context,page};
}

/* Read geometry and colors without changing the layout being measured. */
async function measure(page){return page.evaluate(()=>{
  /* Keep only stable box fields, so tablet equality proves the card layout did not move. */
  function box(el){const r=el.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};}
  const grid=document.querySelector('.boardgrid'),tabs=document.querySelector('nav.tabs');
  return {overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme,
    header:box(document.querySelector('.topbar')),wrap:box(document.querySelector('.wrap')),tabs:box(tabs),
    tabWidths:[...tabs.children].map(el=>box(el).width),grid:box(grid),columns:getComputedStyle(grid).gridTemplateColumns,
    cards:[...grid.children].map(el=>({title:el.querySelector('h2')?.textContent,box:box(el)})),
    cardHTML:grid.innerHTML,primaryGlow:getComputedStyle(document.querySelector('#sendMessage')).boxShadow,
    activeGlow:getComputedStyle(tabs.querySelector('.on')).boxShadow,
    headerBackground:getComputedStyle(document.querySelector('header.top')).backgroundColor,
    frame:getComputedStyle(grid,'::before').content};
});}

try{
  let fixture=PHASE==='before'?null:JSON.parse(readFileSync(OUT+'/fixture.json','utf8'));
  for(const viewport of VIEWPORTS){
    const {context,page}=await profile(viewport);
    if(!fixture){fixture=await page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;return data;});writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture));}
    await page.evaluate(/* Seed the same fictional board without changing its card content or order. */data=>{
      DB=migrate(data);firstRun=false;setupDismissed=true;view='board';save();render();
    },fixture);
    await page.evaluate(/* Wait for local photographs before evaluating their final card positions. */async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
    await new Promise(/* Let the existing entrance complete before capturing static evidence. */resolve=>setTimeout(resolve,SETTLE_MS));
    const state=await measure(page);
    assert.equal(state.overflow,false);assert.equal(state.theme,'light');
    assert.equal(await page.evaluate(()=>fullscreenAttempts),0,'Boot and render must never request fullscreen');
    await page.screenshot({path:`${OUT}/${PHASE}-${viewport.width}x${viewport.height}.png`});
    if(PHASE==='after'){
      const prior=JSON.parse(readFileSync(OUT+'/before-verification.json','utf8')).viewports.find(item=>item.width===viewport.width);
      assert.equal(state.cardHTML,prior.cardHTML,'Card content and order stay unchanged');
      assert.notEqual(state.primaryGlow,'none');assert.notEqual(state.activeGlow,'none');
      if(viewport.width<=1180){
        for(const field of ['header','wrap','tabs','tabWidths','grid','columns','cards'])assert.deepEqual(state[field],prior[field],`Tablet ${field} changed`);
        assert.equal(state.headerBackground,prior.headerBackground);assert.equal(state.frame,'none');
      }else{
        assert.equal(state.tabs.x,0);assert.equal(state.tabs.width,viewport.width);
        assert.equal(state.wrap.width,viewport.width);assert.equal(state.header.width,viewport.width);
        assert(state.columns.split(' ').length>prior.columns.split(' ').length);
        assert.equal(state.headerBackground,'rgb(70, 88, 63)');assert.notEqual(state.frame,'none');
        assert(state.tabWidths.every(width=>Math.abs(width-state.tabWidths[0])<1));
      }
    }
    report.viewports.push({...viewport,...state});
    await context.close();
  }
  if(PHASE==='after'){
    const {context,page}=await profile(VIEWPORTS[1]);
    await page.evaluate(/* Open a fictional board and install a real-audio oscillator observer. */data=>{
      DB=migrate(data);firstRun=false;setupDismissed=true;save();render();
      window.oscillators=0;
      const create=AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator=function(){window.oscillators++;return create.call(this);};
    },fixture);
    await page.click('.device-menu summary');
    assert.equal(await page.$eval('#soundAlerts',el=>el.textContent),'Sound alerts');
    assert.equal(await page.$eval('#soundAlerts',el=>el.getAttribute('aria-checked')),'true');
    await page.click('#soundAlerts');
    const off=await page.evaluate(()=>({enabled:soundAlertsEnabled,chime:messageChime(),oscillators,fullscreenAttempts}));
    assert.deepEqual(off,{enabled:false,chime:false,oscillators:0,fullscreenAttempts:1});
    await page.reload({waitUntil:'networkidle0'});
    assert.equal(await page.$eval('#soundAlerts',el=>el.getAttribute('aria-checked')),'false');
    assert.equal(await page.evaluate(()=>fullscreenAttempts),0);
    await page.evaluate(/* Observe the real tone scheduling again in the reloaded device. */()=>{
      window.oscillators=0;
      const create=AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator=function(){window.oscillators++;return create.call(this);};
    });
    await page.click('.device-menu summary');await page.click('#soundAlerts');
    await page.waitForFunction(()=>messageAudio?.state==='running');
    const on=await page.evaluate(()=>({enabled:soundAlertsEnabled,chime:messageChime(),oscillators,fullscreenAttempts,targetIsRoot:fullscreenTargetIsRoot}));
    assert.deepEqual(on,{enabled:true,chime:true,oscillators:2,fullscreenAttempts:1,targetIsRoot:true});
    /* A refused or missing fullscreen API must leave the preference usable and silence intact. */
    await page.evaluate(()=>{document.documentElement.requestFullscreen=()=>{window.fullscreenAttempts++;return Promise.reject(new Error('Denied for test'));};});
    await page.click('#soundAlerts');
    assert.equal(await page.evaluate(()=>messageChime()),false);
    await page.evaluate(()=>{document.documentElement.requestFullscreen=undefined;});
    await page.click('#soundAlerts');
    assert.equal(await page.evaluate(()=>messageChime()),true);
    await page.evaluate(()=>{document.documentElement.requestFullscreen=()=>{throw new Error('Unsupported for test');};});
    await page.click('#soundAlerts');
    assert.equal(await page.evaluate(()=>messageChime()),false);
    report.sound={off,on,persistedAcrossReload:true,rejectedFullscreenContained:true,missingFullscreenContained:true,throwingFullscreenContained:true};
    await context.close();

    /* Boundary widths catch a column loss or sideways scroll just beyond the capped tablet. */
    const extra=await profile(VIEWPORTS[0]);
    const wizard=await extra.page.$eval('#suNext',el=>({glow:getComputedStyle(el).boxShadow,label:el.textContent}));
    assert.notEqual(wizard.glow,'none');assert.equal(wizard.label,'Start');
    await extra.page.evaluate(data=>{DB=migrate(data);firstRun=false;setupDismissed=true;save();render();},fixture);
    report.boundaries=[];
    for(const width of [390,1181,1440,2560]){
      await extra.page.setViewport({width,height:1080});
      const state=await measure(extra.page);assert.equal(state.overflow,false);
      if(width===1181)assert.equal(state.columns.split(' ').length,4);
      report.boundaries.push({width,columns:state.columns,overflow:state.overflow});
    }
    await extra.page.setViewport(VIEWPORTS[0]);
    const noticeWidth=await extra.page.$eval('#syncNotice',el=>{el.classList.add('show');return el.getBoundingClientRect().width;});
    assert.equal(noticeWidth,1920);
    await extra.page.$eval('#syncNotice',el=>el.classList.remove('show'));
    await new Promise(/* Finish the existing board entrance before the menu evidence shot. */resolve=>setTimeout(resolve,SETTLE_MS));
    await extra.page.click('.device-menu summary');
    await extra.page.screenshot({path:OUT+'/after-device-1920x1080.png'});
    report.wizardPrimaryGlows=true;report.wideSyncNoticeWidth=noticeWidth;
    await extra.page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await extra.page.evaluate(/* Re-enter the board so reduced-motion rules apply to its normal entrance. */()=>{motionView='';render();});
    report.reducedMotion=await extra.page.evaluate(()=>({animations:document.getAnimations().length,glow:getComputedStyle(document.querySelector('#sendMessage')).boxShadow}));
    assert.equal(report.reducedMotion.animations,0);assert.notEqual(report.reducedMotion.glow,'none');
    await extra.page.evaluate(/* Keep the pinned dark choice usable after changing the wide light header. */()=>{DB.settings.appearance='dark';save();render();});
    report.darkSmoke=await extra.page.evaluate(()=>({theme:document.documentElement.dataset.theme,bg:getComputedStyle(document.body).backgroundColor,primaryInk:getComputedStyle(document.querySelector('#sendMessage')).color,overflow:document.documentElement.scrollWidth>innerWidth}));
    assert.deepEqual(report.darkSmoke,{theme:'dark',bg:'rgb(19, 30, 30)',primaryInk:'rgb(29, 43, 22)',overflow:false});
    await extra.context.close();
  }
  assert.deepEqual(report.pageErrors,[]);
  writeFileSync(`${OUT}/${PHASE}-verification.json`,JSON.stringify(report,null,2));
  console.log(JSON.stringify({...report,viewports:report.viewports.map(({width,height,overflow,columns})=>({width,height,overflow,columns}))},null,2));
}finally{await browser.close();}
