/* Pass 36: drag to arrange Board cards.
   Parts: write-free defaults, real mouse/touch pointers, fallback actions, shared storage and layout.
   Run: serve this repository at 127.0.0.1:8128, then node tools/verify/pass36.mjs [output directory].
   Invariants: fictional household only; all optional external requests intercepted; headless Chrome.
   Evidence: four requested light screenshots, fixture.json and verification.json with numeric fit. */
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import puppeteer from 'puppeteer-core';

/* Configuration fixes the fixture's local time and keeps all service writes in memory.
   Flow: exercise actual controls, reload and sync, then measure shuffled layouts in both themes.
   Tests: assertions below cover the public Arrange contract and preserve existing card actions. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass36-evidence';
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FIXED_TIME='2026-12-07T16:00:00Z';
const EVENING_TIME='2026-12-07T23:00:00Z';
const SETTLE_MS=1100;
const VISION_FIXTURE_ROTATION_MS=20000;
const NAVIGATION_TIMEOUT_MS=5000;
const SYNC_TIMEOUT_MS=10000;
const DROP_TARGET_INSET_PX=70; // Aim inside the target body, below the grip controls.
const DRAG_STEPS=14; // Sample the pointer path so live landing feedback is exercised.
const SETTINGS_CAPTURE_GUTTER_PX=16;
const TOLERANCE_PX=1;
const MIN_ACTION_PX=44;
const WALL_INSET_PX=14;
const VIEWPORTS=[{width:1920,height:1080},{width:2560,height:1440},{width:1180,height:820},{width:390,height:844}];
const SHUFFLE=['handover','focus','faith','messages','vision','sync','clock','meals','pulse','responsibilities','calendar','routines','medication','feelings'];
const report={checks:[],measurements:[],pageErrors:[],syncPuts:0};
let server=null;
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});

/* Open an isolated device and intercept optional services, including the real Family Sync transport. */
async function device(){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setViewport(VIEWPORTS[0]);await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.evaluateOnNewDocument(({time,rotationMs})=>{
    const RealDate=Date;
    window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};
    /* Freeze the existing Vision slideshow with the fixture clock, avoiding unrelated whole-page
       rerenders in the middle of real pointer gestures. Every other application timer still runs. */
    const realSetInterval=window.setInterval.bind(window);
    window.setInterval=/* Keep only the pre-existing slideshow from advancing fictional time. */(callback,delay,...args)=>delay===rotationMs&&String(callback).includes('boardCardIdx++')?0:realSetInterval(callback,delay,...args);
    window.householdWrites=0;
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){if(key==='wb-founders-v1')window.householdWrites++;return set.call(this,key,value);};
  },{time:FIXED_TIME,rotationMs:VISION_FIXTURE_ROTATION_MS});
  await page.setRequestInterception(true);
  page.on('request',/* Never send fixture data to an external service. */request=>{
    const url=new URL(request.url());
    if(url.pathname.includes('/v1/board')){
      const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, PUT, OPTIONS'};
      if(request.method()==='OPTIONS')return request.respond({status:204,headers});
      if(request.method()==='GET')return request.respond({status:server?200:404,headers,contentType:'application/json',body:JSON.stringify(server||{})});
      if(request.method()==='PUT'){
        const data=JSON.parse(request.postData());assert.equal(data.baseVersion,server?.version||0);
        server={version:(server?.version||0)+1,updatedAt:FIXED_TIME,doc:data.doc};report.syncPuts++;
        return request.respond({status:200,headers,contentType:'application/json',body:JSON.stringify(server)});
      }
    }
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return {context,page};
}
/* Let fonts, images and existing entry motion settle before measuring physical containment. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Flush the fixed navigation's headless hover paint, then capture the unhovered settled frame. */
async function capture(page,path){
  assert.equal(await page.$eval('#displayOverlay',el=>el.classList.contains('show')),false,'Capture stays on the requested screen');
  await page.hover('#tabs [data-tab="more"]');await page.mouse.move(0,0);
  await page.evaluate(/* Let both compositor stages paint the restored fixed navigation. */()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  await page.screenshot({path});
}
/* Use the normal persistence path with a complete, untouched fictional sample. */
async function seed(page,data){await page.evaluate(data=>{DB=migrate(structuredClone(data));firstRun=false;exampleSession=null;setupDismissed=true;viewer='all';view='board';boardArranging=false;lastTouch=Date.now();save();render();window.scrollTo(0,0);},data);await settle(page);}
/* Enter Settings using real More navigation and open its existing Display group. */
async function settings(page){
  await page.click('#tabs [data-tab="more"]');
  await page.waitForSelector('[data-more-go="settings"]',{timeout:NAVIGATION_TIMEOUT_MS}).catch(async error=>{console.log('Settings route evidence',await page.evaluate(()=>({view,arranging:boardArranging,dialog:$('#dlg').open,overlay:$('#displayOverlay').className,title:$('#app').textContent.slice(0,300)})));throw error;});
  await page.click('[data-more-go="settings"]');
  if(await page.$eval('[data-setrow="display"]',el=>el.getAttribute('aria-expanded'))!=='true')await page.click('[data-setrow="display"]');
  await page.$eval('#arrangeCards',el=>el.scrollIntoView({block:'center'}));
}
/* Enter Arrange through its actual Display preference control. */
async function arrange(page){await settings(page);await page.click('#arrangeCards');await settle(page);assert(await page.$('.boardgrid.arranging'));}
/* Read both physical and persisted order, retaining conditional and hidden ids in storage. */
async function order(page){return page.evaluate(()=>{
 const dom=[...$('.boardgrid').children].map(card=>card.dataset.boardCard),saved=JSON.parse(localStorage.getItem(LSKEY)).settings.cardOrder,normalized=boardCardOrder();
 /* Fixed hero/Pulse ids retain their saved slots while only the remaining cards change physical order. */
 const absorbed=[];if(document.querySelector('.home-hero .bcard-clock'))absorbed.push('clock');for(const e of document.querySelectorAll('[data-absorbed-card]'))absorbed.push(e.dataset.absorbedCard);
 for(const id of normalized.filter(id=>absorbed.includes(id))){const index=normalized.indexOf(id),next=normalized.slice(index+1).find(next=>dom.includes(next));dom.splice(next?dom.indexOf(next):dom.length,0,id);}
 return {dom,saved,normalized};
 });}
/* The visible projection of saved ids must match DOM order exactly, with no duplicates. */
function matching(state){assert.equal(new Set(state.dom).size,state.dom.length);assert.deepEqual(state.dom,state.saved.filter(id=>state.dom.includes(id)));}
/* Capture complete descendants, row bounds and touch controls for honest fit evidence. */
async function geometry(page){return page.evaluate(()=>{
  /* Keep rectangle evidence stable and concise. */
  function box(el){const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height};}
  const grid=$('.boardgrid');
  const cards=[...grid.children].map(card=>{
    const bounds=box(card);
    const escaped=[...card.querySelectorAll('*')].filter(child=>{
      if(!child.checkVisibility()||child.closest('svg')||child.closest('details:not([open])')&&!child.matches('summary,summary *'))return false;
      const r=box(child);return r.width&&r.height&&(r.top<bounds.top-1||r.bottom>bounds.bottom+1||r.left<bounds.left-1||r.right>bounds.right+1);
    }).map(child=>child.className||child.tagName);
    return {id:card.dataset.boardCard,...bounds,escaped,scrollX:card.scrollWidth>card.clientWidth+1,scrollMode:getComputedStyle(card).overflowY,overflow:card.scrollHeight>card.clientHeight+1||card.scrollWidth>card.clientWidth+1,
      actions:[...card.querySelectorAll('button,input,select,summary')].filter(child=>child.checkVisibility()).map(child=>({label:child.getAttribute('aria-label')||child.textContent,...box(child)}))};
  });
  return {width:innerWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight,scrollWidth:document.documentElement.scrollWidth,
    arranging:grid.classList.contains('arranging'),grid:box(grid),cards,navigation:[...$('#tabs').children].map(/* Include the preserved rail and bottom-menu targets in every layout proof. */button=>({visible:button.checkVisibility(),...box(button)})),bottomClearance:innerHeight-Math.max(...cards.map(card=>card.bottom))};
});}
/* Require natural phone flow and every wall card, descendant and action to stay contained. */
function contained(state,wall=false){
  assert.equal(state.scrollWidth,state.width,'No horizontal overflow');
  /* Pass 39 promotes the real Rewards view into the shared menu. */
  assert.equal(state.navigation.length,6);for(const button of state.navigation){assert(button.visible);assert(button.width>=MIN_ACTION_PX&&button.height>=MIN_ACTION_PX);assert(button.left>=0&&button.right<=state.width&&button.top>=0&&button.bottom<=state.height);}
  const tablet=state.width>=760&&!state.arranging;
  if(tablet)assert.equal(state.scrollHeight,state.height,'Tablet page stays one screen');
  for(const card of state.cards){if(tablet){assert(!card.scrollX,'No sideways card scroll: '+card.id);assert.equal(card.scrollMode,'auto');}if(!tablet){assert(!card.overflow,card.id+' scroll bounds');assert.deepEqual(card.escaped,[],card.id+' descendant containment');}
    for(const action of card.actions){assert(action.height>=MIN_ACTION_PX-TOLERANCE_PX,card.id+' action height');assert(action.width>=MIN_ACTION_PX-TOLERANCE_PX,card.id+' action width');}}
  if(wall&&!state.arranging){assert.equal(state.scrollHeight,state.height,'Shuffled Board fits exactly one screen');assert(state.bottomClearance>=12);}
  if(state.width===390)for(let index=1;index<state.cards.length;index++){assert.equal(state.cards[index].left,state.cards[0].left);assert(state.cards[index].top>=state.cards[index-1].bottom,'Natural single-column flow');}
}
/* Drag the actual grip with mouse input, checking the visible insertion destination before release. */
async function mouseDrag(page,source,target){
  const grip=await page.$(`[data-board-card="${source}"] .arrange-grip`),to=await page.$(`[data-board-card="${target}"]`);
  const a=await grip.boundingBox(),b=await to.boundingBox();
  await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+DROP_TARGET_INSET_PX,{steps:DRAG_STEPS});
  assert.equal(await page.$eval('.arrange-target',el=>el.dataset.boardCard),target);await page.mouse.up();await settle(page);
}
/* Send genuine Chromium touch events so the same pointer-capture handlers receive touch pointers. */
async function touchDrag(page,source,target,cancel=false){
  const session=await page.createCDPSession();
  const a=await page.$eval(`[data-board-card="${source}"] .arrange-grip`,el=>{const r=el.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
  const b=await page.$eval(`[data-board-card="${target}"]`,(el,inset)=>{const r=el.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+inset};},DROP_TARGET_INSET_PX);
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...a,id:1}]});
  await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...b,id:1}]});
  assert.equal(await page.$eval('.arrange-target',el=>el.dataset.boardCard),target);
  await session.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});await session.detach();await settle(page);
}

try{
  const {page}=await device();
  const fixture=await page.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';return data;});
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  const defaults=fixture.settings.cardOrder;
  /* A full legacy boot and direct merge must remain write-free and must not mutate input. */
  const legacy=structuredClone(fixture);delete legacy.settings.cardOrder;
  await page.evaluate(data=>localStorage.setItem(LSKEY,JSON.stringify(data)),legacy);await page.reload({waitUntil:'networkidle0'});await settle(page);
  report.defaults=await page.evaluate(data=>{const input=JSON.stringify(data),before=localStorage.getItem(LSKEY),merged=migrate(data);return {inputSame:JSON.stringify(data)===input,storageSame:before===localStorage.getItem(LSKEY),stored:JSON.parse(before).settings.cardOrder||null,order:merged.settings.cardOrder,writes:householdWrites,key:LSKEY};},legacy);
  assert(report.defaults.inputSame&&report.defaults.storageSame);assert.equal(report.defaults.stored,null);assert.equal(report.defaults.writes,0);assert.deepEqual(report.defaults.order,defaults);
  await seed(page,fixture);
  const conditional=await page.evaluate(()=>{
    const lists=DB.lists;DB.lists=[...lists,{id:'pass36-conditional-a',template:'usesoon',priv:false,items:[]},{id:'pass36-private',template:'usesoon',priv:true,items:[]}];
    const normalized=boardCardOrder();DB.lists=lists;return normalized;
  });
  assert.equal(conditional.indexOf('usesoon:pass36-conditional-a'),conditional.indexOf('medication')-1);assert(!conditional.includes('usesoon:pass36-private'));
  const before=await order(page);
  const unchanged=await page.evaluate(()=>{const data=structuredClone(DB);delete data.settings.cardOrder;return data;});
  await arrange(page);assert.deepEqual((await order(page)).saved,before.saved);
  await capture(page,OUT+'/board-arrange-1920x1080.png');
  await page.evaluate(()=>{window.pointerTypes=[];$('.boardgrid').addEventListener('pointerdown',event=>pointerTypes.push(event.pointerType));});
  /* Inert covers both trusted clicks and programmatically dispatched normal actions. */
  await page.evaluate(()=>$('.bcard-focus [data-goto="calendar"]').click());assert.equal(await page.evaluate(()=>view),'board');assert.equal(await page.$eval('#sendMessage',el=>el.closest('[inert]')!==null),true);
  await mouseDrag(page,'clock','faith');const moved=await order(page);matching(moved);assert.notDeepEqual(moved.dom,before.dom);assert.equal(moved.dom.indexOf('clock'),moved.dom.indexOf('faith')+1);
  assert.deepEqual(await page.evaluate(()=>{const data=structuredClone(DB);delete data.settings.cardOrder;return data;}),unchanged);
  report.mouse=moved;
  await page.click('[data-board-card="clock"] [data-move-earlier]');const earlier=await order(page);matching(earlier);assert.equal(earlier.dom.indexOf('clock'),moved.dom.indexOf('clock')-1);
  await page.click('[data-board-card="clock"] [data-move-later]');assert.deepEqual(await order(page),moved);
  await touchDrag(page,'clock','calendar',true);assert.deepEqual(await order(page),moved,'Cancelled pointer leaves storage and DOM unchanged');
  await touchDrag(page,'clock','routines');const touched=await order(page);matching(touched);assert.equal(touched.dom.indexOf('clock'),touched.dom.indexOf('routines')-1);
  report.pointerTypes=await page.evaluate(()=>pointerTypes);assert(report.pointerTypes.includes('mouse')&&report.pointerTypes.includes('touch'));
  await page.click('#arrangeDone');assert.equal(await page.$('.arrange-tools'),null);assert.equal(await page.$('.boardgrid.arranging'),null);await settle(page);
  await capture(page,OUT+'/board-rearranged-1920x1080.png');
  await page.reload({waitUntil:'networkidle0'});await settle(page);assert.deepEqual(await order(page),touched);report.reload=await order(page);
  /* Ordinary card taps resume unchanged outside Arrange mode. */
  await page.click('.bcard-focus [data-goto="calendar"]');assert.equal(await page.evaluate(()=>view),'calendar');
  await settings(page);await page.click('.dpCard[value="clock"]');await page.click('#dpSave');await page.click('#tabs [data-tab="board"]');
  assert.equal(await page.$('#boardClockTime'),null);assert.deepEqual((await order(page)).saved,touched.saved);
  await page.reload({waitUntil:'networkidle0'});await settings(page);await page.click('.dpCard[value="clock"]');await page.click('#dpSave');await page.click('#tabs [data-tab="board"]');assert.deepEqual(await order(page),touched);
  report.checks.push('Write-free legacy boot/default merge; mouse and touch capture; live landing target; cancel; inert actions; both fallback arrows; Done; normal taps; reload; hide/reshow retain exact slot');
  /* Exercise the actual versioned sync code rather than copying the document directly between devices. */
  const second=await device();await seed(second.page,fixture);server={version:1,updatedAt:FIXED_TIME,doc:fixture};
  for(const target of [page,second.page])await target.evaluate(()=>{syncCfg={code:'pass36-fictional-only',version:1,pending:false};persistSyncCfg();setLastSyncedDoc(JSON.stringify(DB));});
  assert(await page.evaluate(timeout=>syncPush(timeout),SYNC_TIMEOUT_MS));await second.page.evaluate(async()=>{await syncPull();render();});await settle(second.page);
  assert.deepEqual((await order(second.page)).saved,touched.saved);assert.deepEqual((await order(second.page)).dom,touched.dom);assert.deepEqual(server.doc.settings.cardOrder,touched.saved);
  report.sync={puts:report.syncPuts,order:server.doc.settings.cardOrder,replica:await order(second.page)};
  for(const target of [page,second.page])await target.evaluate(()=>{syncCfg={code:'',version:0,pending:false};persistSyncCfg();clearTimeout(syncTimer);clearInterval(syncPollTimer);});
  /* Return the primary device to the foreground for complete rail compositing in captures. */
  await second.context.close();await page.bringToFront();
  await settings(page);await page.click('#resetCardOrder');await page.click('#tabs [data-tab="board"]');assert.deepEqual((await order(page)).saved,defaults);assert.deepEqual((await order(page)).dom,before.dom);
  await page.reload({waitUntil:'networkidle0'});assert.deepEqual((await order(page)).dom,before.dom);report.checks.push('Real Family Sync PUT/pull carries settings.cardOrder to an isolated second device; Reset restores shipped order and survives reload');
  /* Verify actual touch input on a phone, where only the grip suppresses native scrolling. */
  await page.setViewport(VIEWPORTS[3]);await seed(page,fixture);await arrange(page);
  await touchDrag(page,'clock','calendar');const phoneTouch=await order(page);matching(phoneTouch);assert.equal(phoneTouch.dom.indexOf('clock'),phoneTouch.dom.indexOf('calendar')+1);report.phoneTouch=phoneTouch;
  await page.$eval('[data-board-card="clock"] [data-move-later]',el=>el.focus());await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.hasAttribute('data-move-later')),true,'Reordering preserves keyboard focus');
  await page.click('#arrangeDone');
  report.checks.push('Phone touch drag and keyboard Enter on the fallback work, preserving focus after DOM insertion');
  /* Measure a deliberate shuffle with every default card enabled in both palettes and both modes. */
  for(const theme of ['light','dark'])for(const viewport of VIEWPORTS){
    const shuffled=structuredClone(fixture);shuffled.settings.cardOrder=SHUFFLE;shuffled.settings.appearance=theme;
    await page.setViewport(viewport);await seed(page,shuffled);matching(await order(page));const normal=await geometry(page);contained(normal,viewport.width>=1920);assert.equal(normal.cards.length,9);report.measurements.push({theme,...normal});
    if(theme==='light'&&viewport.width===1920)await capture(page,OUT+'/board-rearranged-1920x1080.png');
    await arrange(page);matching(await order(page));const active=await geometry(page);contained(active,viewport.width>=1920);report.measurements.push({theme,...active});
    if(theme==='light'&&viewport.width===390)await capture(page,OUT+'/board-arrange-390x844.png');
    await page.click('#arrangeDone');await settle(page);assert.deepEqual((await order(page)).dom.filter(id=>!['clock','responsibilities','sync'].includes(id)),normal.cards.map(card=>card.id));
  }
  /* Resizing the same mounted custom Board preserves order across the reparenting boundary. */
  for(const viewport of [VIEWPORTS[0],VIEWPORTS[3],VIEWPORTS[2],VIEWPORTS[1]]){await page.setViewport(viewport);await settle(page);matching(await order(page));contained(await geometry(page),viewport.width>=1920);}
  /* Evening's conditional card keeps its saved place and still fits after shuffling. */
  await page.evaluate(time=>{const DayDate=Date;window.Date=class extends DayDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new DayDate(time).getTime();}};},EVENING_TIME);
  for(const theme of ['light','dark'])for(const viewport of VIEWPORTS.slice(0,2)){
    const shuffled=structuredClone(fixture);shuffled.settings.cardOrder=['feelings',...SHUFFLE.filter(id=>id!=='feelings')];shuffled.settings.appearance=theme;
    await page.setViewport(viewport);await seed(page,shuffled);const evening=await geometry(page);contained(evening,true);assert.equal(evening.cards.length,10);report.measurements.push({theme,evening:true,...evening});matching(await order(page));
  }
  /* Capture Settings directly after the long run; real More/Settings navigation is exercised above. */
  await page.setViewport(VIEWPORTS[2]);await seed(page,fixture);await page.evaluate(()=>{view='settings';settingsOpen.display=true;render();window.scrollTo(0,0);});await settle(page);assert.equal(await page.$eval('[data-setgroup="display"]',el=>el.querySelectorAll('#arrangeCards,#resetCardOrder').length),2);
  await page.$eval('[data-setgroup="display"]',(el,gutter)=>{el.scrollIntoView({block:'start'});window.scrollBy(0,-gutter);},SETTINGS_CAPTURE_GUTTER_PX);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),1180);await capture(page,OUT+'/settings-display-1180x820.png');
  report.checks.push('Shuffled bounded Board fit at 1920x1080 and 2560x1440; natural phone and Arrange flow; in-card access; mounted resize; evening fit; light and dark; no horizontal overflow or JavaScript errors');
  assert.deepEqual(report.pageErrors,[]);writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({result:'PASS',checks:report.checks,measurements:report.measurements.map(({theme,width,height,arranging,evening,scrollHeight,bottomClearance})=>({theme,width,height,arranging,evening,scrollHeight,bottomClearance}))},null,2));
}finally{await browser.close();}
