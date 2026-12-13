/* Pass 34 responsive side rail verification.
   Parts: shell geometry, real navigation, phone/setup equivalence and full-height wall fit.
   Run: serve the repository on localhost:8128, then node tools/verify/pass34.mjs [output directory].
   Invariants: fictional data only, intercepted optional services, sandboxed headless Chrome.
   Evidence: light-mode screenshots, fixture.json and verification.json with measured page heights. */
import assert from 'node:assert/strict';
/* Pass 39 compares historical cards under the same approved local typography and explicit presentation delta. */
import {historicalPresentation} from './pass39-historical.mjs';
import {assertPass43CoinsMarkup} from './pass43-guards.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Configuration fixes time and the pre-pass source so evidence remains reproducible after commit.
   Flow: seed legacy/current devices, measure, exercise actual controls, then verify resize and sections.
   Invariants: no real household or service writes. Tests: this module. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/Applications/Custom_Apps/pass34-shots';
const PRIOR=historicalPresentation(execFileSync('git',['show','9d76648:app/index.html'],{encoding:'utf8'}));
const FIXED_DAY_TIME='2026-12-07T16:00:00Z';
const FIXED_EVENING_TIME='2026-12-07T23:00:00Z';
// Pass 39 moves only the floating shell threshold; tablet cards remain content-sized.
const WIDE_MIN_WIDTH=1280;
const DAYTIME_CARD_COUNT=12; // Eleven main cards plus the existing sample handover list.
const EVENING_CARD_COUNT=13; // The evening feelings check-in adds one two-track card.
const VIEWPORTS=[{width:1920,height:1080},{width:2560,height:1440},{width:1180,height:820},{width:390,height:844}];
const SETTLE_MS=1300;
const TOLERANCE_PX=1;
const MIN_ACTION_PX=44;
const WALL_GAP_PX=14;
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
  return {width:innerWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight,overflowPx:document.documentElement.scrollHeight-innerHeight,scrollWidth:document.documentElement.scrollWidth,grid:box(grid),menu:box(menu),footer:$('.board-footer')?box($('.board-footer')):null,shellBottom:innerWidth>=1280?innerHeight:box(menu).top,bottomClearance:(innerWidth>=1280?innerHeight:box(menu).top)-Math.max(...cards.map(card=>card.bottom)),rows,cards};
});}
/* Require every shown descendant to fit; long data may expand the page instead of being clipped. */
function contained(state){
  assert.equal(state.scrollWidth,state.width,'No horizontal page overflow');
  const tablet=state.width>=760&&state.width<1280;
  if(tablet)assert.equal(state.scrollHeight,state.height,'Tablet page stays one screen');
  for(const card of state.cards){if(tablet){assert(!card.scrollX,'No sideways card scroll');assert.equal(card.scrollMode,'auto');}if(!tablet){assert(!card.overflow,card.title+' scroll bounds');assert.deepEqual(card.escaped,[],card.title+' descendant containment');}
    if(state.width>=760)assert(card.previewFlex.every(grow=>grow==='1'),card.title+' preview rows share spare space');
    for(const action of card.actions){assert(action.height>=MIN_ACTION_PX-TOLERANCE_PX,card.title+' readable touch height');assert(action.width>=MIN_ACTION_PX-TOLERANCE_PX,card.title+' touch width');}}
  for(const row of state.rows)assert(Math.max(...row.heights)-Math.min(...row.heights)<=TOLERANCE_PX,'Pass 32 equal row shells');
}
/* Navigate through normal rendering without changing household records. */
async function route(page,name){await page.evaluate(name=>{view=name;render();window.scrollTo(0,0);},name);}
/* Measure the one shared menu as physically rendered, including every icon and label. */
async function shell(page){return page.evaluate(()=>{
  /* Normalize rectangles to stable numeric fields for comparison and evidence. */
  function box(el){const r=el.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};}
  const tabs=$('#tabs'),style=getComputedStyle(tabs),wrap=$('.wrap');
  return {width:innerWidth,height:innerHeight,count:$$('nav.tabs').length,visible:tabs.checkVisibility(),direction:style.flexDirection,
    menu:box(tabs),wrap:box(wrap),bottomPadding:getComputedStyle(wrap).paddingBottom,overflow:document.documentElement.scrollWidth>innerWidth,
    frame:getComputedStyle(document.body,'::before').content,
    buttons:[...tabs.children].map(el=>({route:el.dataset.tab,label:el.textContent,active:el.classList.contains('on'),...box(el),
      icon:getComputedStyle(el,'::before').maskImage,iconWidth:getComputedStyle(el,'::before').width,
      color:getComputedStyle(el).color,background:getComputedStyle(el).backgroundColor}))};
});}
/* Pass 38 intentionally remaps only the two historical light navigation colors.
   Keep exact geometry, icons, markup and every dark color compared to the original source. */
function bibleNavigationColor(value,theme='light'){
  if(theme==='dark')return value;
  const replacements={'rgb(228, 236, 219)':'rgb(228, 236, 228)','rgb(70, 88, 63)':'rgb(35, 51, 43)'};
  return replacements[value]||value;
}
/* Prove the rail and bottom bar are mutually exclusive layouts of the same six buttons. */
function checkShell(state,active){
  assert.equal(state.count,1);assert(state.visible);assert(!state.overflow);
  assert.deepEqual(state.buttons.map(button=>button.route),['board','calendar','chores','meals','coins','more']);
  assert.deepEqual(state.buttons.map(button=>button.label),['Board','Calendar','Chores','Meals','Rewards','More']);
  assert.deepEqual(state.buttons.filter(button=>button.active).map(button=>button.route),[active]);
  if(state.width>=WIDE_MIN_WIDTH){const selected=state.buttons.find(button=>button.active);assert.notEqual(selected.color,selected.background,'Rail label contrasts with its active pill, including hover');}
  for(const button of state.buttons){assert(button.width>=MIN_ACTION_PX);assert(button.height>=MIN_ACTION_PX);assert.notEqual(button.icon,'none');assert.equal(button.iconWidth,'27px');}
  if(state.width>=WIDE_MIN_WIDTH){
    assert.equal(state.direction,'column');assert.equal(state.menu.width,80);assert(state.menu.height>state.menu.width);
    assert(state.menu.right<=state.wrap.x);assert(state.menu.y>=14);assert(state.menu.bottom<=state.height-14);
    assert.equal(state.bottomPadding,'0px');assert.notEqual(state.frame,'none');
    for(let index=1;index<state.buttons.length;index++)assert(state.buttons[index].y>=state.buttons[index-1].bottom);
  }else{
    /* Pass 39 floats the same bottom menu with a real gap. */
    assert(state.menu.width<state.width);assert(state.menu.x>0);assert(state.menu.bottom<=state.height-14);
    for(const button of state.buttons)assert.equal(button.y,state.buttons[0].y);
  }
}
/* Require exact wall fit, one grid gap at the bottom, and every default card still visible. */
function checkWall(state,count){
  contained(state);assert.equal(state.cards.length,count);assert.equal(state.scrollHeight,state.height);
  const lowest=Math.max(...state.cards.map(card=>card.bottom));
  assert(Math.abs(state.height-lowest-WALL_GAP_PX)<=TOLERANCE_PX,'Last row ends one 14px gap above viewport edge');
  assert(state.footer.bottom<=state.grid.top+TOLERANCE_PX,'Footer content is preserved above the wide grid');
}

try{
  const current=await profile(),old=await profile(true),page=current.page;
  const fixture=await old.page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';return data;});
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  report.navigation=[];report.sections=[];report.evening=[];
  const sections=['more','calendar','chores','routines','coins','meals','recipes','lists','medicine','habits','vision','money','discipline','helper','handover','care','play','display','settings'];
  for(const theme of ['light','dark'])for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);const themed=structuredClone(fixture);themed.settings.appearance=theme;await seed(page,themed);await settle(page);
    const state=await geometry(page);contained(state);const navigation=await shell(page);checkShell(navigation,'board');
    if(viewport.width>=1920)checkWall(state,DAYTIME_CARD_COUNT);
    await old.page.setViewport(viewport);await seed(old.page,themed);await page.mouse.move(0,0);await old.page.mouse.move(0,0);
    const priorNavigation=await shell(old.page),selected=(await shell(page)).buttons.find(button=>button.active),priorSelected=priorNavigation.buttons.find(button=>button.active);
    assert.equal(selected.background,bibleNavigationColor(priorSelected.background,theme));assert.equal(selected.color,bibleNavigationColor(priorSelected.color,theme));
    /* Existing route art stays byte-identical; the new Rewards star has its own explicit asset guard in pass39. */
    assert.deepEqual(navigation.buttons.filter(button=>button.route!=='coins').map(button=>button.icon),priorNavigation.buttons.map(button=>button.icon));
    report.measurements.push({theme,...state});report.navigation.push({theme,...navigation});
    if(theme==='light')await page.screenshot({path:`${OUT}/board-${viewport.width}x${viewport.height}.png`});
    /* Tap every destination through its existing listener and verify its active state. */
    for(const name of ['calendar','chores','meals','more','board']){
      await page.click(`#tabs [data-tab="${name}"]`);assert.equal(await page.evaluate(()=>view),name);
      checkShell(await shell(page),name);
      if(theme==='light'&&viewport.width===1920&&name==='calendar'){await settle(page);await page.screenshot({path:OUT+'/calendar-1920x1080.png'});}
    }
    /* More and all sub-screens must share the shell without changing section markup. */
    await old.page.setViewport(viewport);await seed(old.page,themed);
    for(const name of sections){
      await route(page,name);await route(old.page,name);const proof=await shell(page);
      const active=['calendar','chores','meals','coins'].includes(name)?name:'more';checkShell(proof,active);
      /* Exclude only the requested Pass 36 order controls and Pass 37 device controls and Messages link. */
      const currentMarkup=await page.$eval('#app',el=>{const copy=el.cloneNode(true);copy.querySelector('#cardArrangementControls')?.remove();const device=copy.querySelector('#thisDevice');if(device){device.previousSibling?.remove();device.remove();}copy.querySelector('[data-more-go="messages"]')?.remove();return copy.innerHTML;});
      /* Pass 41b changes only the bounded seller/payment controls in Licence.
         Pass 41c also changes the bounded unlock entry and hint.
         Full app token proof and route/input tests live in pass41b.mjs and pass41c.mjs. */
      const normalizePayment=html=>html.replace(/<label(?: for="licPay")?>Payment link[\s\S]*?(?=<label(?: for="licCode")?>Unlock code<\/label>)/,'<!-- Pass 41b payment controls -->').replace(/<label(?: for="licCode")?>Unlock code<\/label>[\s\S]*?<p id="licMsg"><\/p>/,'<!-- Pass 41c unlock entry controls -->');
      const priorMarkup=await old.page.$eval('#app',el=>el.innerHTML);
      /* Coins is the one Pass 43 rebuild: hash-pinned source, exact headline, historical hooks. */
      if(name==='coins')assertPass43CoinsMarkup(currentMarkup,priorMarkup);else assert.equal(normalizePayment(currentMarkup),normalizePayment(priorMarkup),name+' retains existing section markup apart from named Pass 36/37 controls and Pass 41b payment controls');
      report.sections.push({theme,width:viewport.width,route:name,overflow:proof.overflow,bottomPadding:proof.bottomPadding});
    }
  }
  report.checks.push('All four viewports in light and dark: one menu, six real tabs and five unchanged icons, real navigation, explicitly remapped light palette and exact dark palette, all More sub-screens, no horizontal overflow');
  /* Exact phone rectangles and card heights compare against the completed Pass 33 source. */
  await page.setViewport(VIEWPORTS[3]);await old.page.setViewport(VIEWPORTS[3]);await seed(page,fixture);await seed(old.page,fixture);await settle(page);await settle(old.page);
  await page.mouse.move(0,0);await old.page.mouse.move(0,0);
  /* The floating six-tab menu intentionally changes shell rectangles and available fill.
     Compare every complete phone card under matched typography and retain full containment. */
  checkShell(await shell(page),'board');const phoneNow=await geometry(page),phonePrior=await geometry(old.page);contained(phoneNow);
  assert.deepEqual(phoneNow.cards.filter(c=>!['Clock','Calendar','Responsibilities'].includes(c.title)).map(({title,height,escaped,overflow})=>({title,height,escaped,overflow})),phonePrior.cards.filter(c=>!['Clock','Calendar','Responsibilities'].includes(c.title)).map(({title,height,escaped,overflow})=>({title,height,escaped,overflow})));
  report.checks.push('390x844 complete card heights equal Pass 33 under matched Fraunces; floating six-tab shell and containment measured');
  /* Resize a mounted Board across the inclusive threshold without a render call. */
  report.resizes=[];
  for(const viewport of [{width:1279,height:820},{width:1280,height:820},VIEWPORTS[2],VIEWPORTS[0],VIEWPORTS[3],VIEWPORTS[1]]){
    await page.setViewport(viewport);await settle(page);const state=await geometry(page);contained(state);checkShell(await shell(page),'board');
    if(viewport.width>=1920)checkWall(state,DAYTIME_CARD_COUNT);report.resizes.push({width:viewport.width,bottomClearance:state.bottomClearance,scrollHeight:state.scrollHeight});
  }
  report.checks.push('Mounted resize switches at exactly 1280px, restores footer position and reserves no phantom menu height');
  /* Pass 41b replaces only the setup mark/tagline and balances the brand/verse row.
     Compare all other shell markup and bound the height delta at each requested size. */
  report.setup=[];
  for(const viewport of VIEWPORTS){
    for(const device of [page,old.page]){await device.setViewport(viewport);await device.evaluate(()=>{firstRun=true;render();});await settle(device);}
    const before=await old.page.$eval('.setup-shell',el=>({html:el.innerHTML,rect:el.getBoundingClientRect().toJSON()}));
    const after=await page.$eval('.setup-shell',el=>({html:el.innerHTML,rect:el.getBoundingClientRect().toJSON()}));
    /* Normalize only the approved mark slot, retired ornament, tagline and its why-comment. */
    const shellMarkup=html=>html.replace(/<svg class="leafsprig"[\s\S]*?<\/svg>/,'').replace(/<img class="logo logo-b"[^>]*>/,'<brand-mark>').replace('Family Command Center','Family Operating System').replace('<!-- Version 41 refreshes the flat mark to the approved detailed emblem. -->','').replace(/\s+/g,' ').trim();
    assert.equal(shellMarkup(after.html),shellMarkup(before.html));assert(after.rect.height<=before.rect.height+5);
    assert.equal(await page.$eval('#tabs',el=>el.checkVisibility()),false);report.setup.push({width:viewport.width,contentPreserved:true,beforeHeight:before.rect.height,afterHeight:after.rect.height});
  }
  /* Evening adds the existing feelings card; it must retain the same full-page fit.
     Refresh activity through the app's own pointer listener right after the test clock jump.
     Why: jumping seven hours without activity looks like seven idle hours, so the real idle
     overlay opens and covers the feelings button. A person arriving in the evening would
     have touched the board, and this keeps the fixture honest without changing app behavior. */
  await page.evaluate(time=>{const DayDate=Date;window.Date=class extends DayDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new DayDate(time).getTime();}};document.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));},FIXED_EVENING_TIME);
  for(const theme of ['light','dark'])for(const viewport of VIEWPORTS.slice(0,2)){
    await page.setViewport(viewport);const themed=structuredClone(fixture);themed.settings.appearance=theme;await seed(page,themed);await settle(page);
    const state=await geometry(page);checkWall(state,EVENING_CARD_COUNT);report.evening.push({theme,...state});
  }
  await page.click('[data-feel]');assert.equal(await page.evaluate(()=>DB.feelings.length),1);
  report.checks.push('Daytime and evening wall fit in both palettes, descendant containment, equal rows, 44px targets, saved feelings action');
  assert.deepEqual(report.pageErrors,[]);writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({result:'PASS',measurements:report.measurements.map(({theme,width,height,scrollHeight,bottomClearance,rows})=>({theme,width,height,scrollHeight,bottomClearance,rows})),checks:report.checks},null,2));
}finally{await browser.close();}
