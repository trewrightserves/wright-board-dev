/* Pass 31 calendar cluster verification.
   Parts: prior-commit document/render comparison, measured day geometry, real forms, responsiveness and captures.
   Run: serve this repository on 127.0.0.1:8128, then node tools/verify/pass31.mjs [capture directory].
   Invariants: isolated fictional households, sandboxed headless Chrome, all optional services intercepted.
   Evidence: fixture.json, verification.json, and requested light-mode screenshot set. */
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
const BASE='http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/Applications/Custom_Apps/pass31-shots';
const BASELINE=execFileSync('git',['show','90c73d7:app/index.html'],{encoding:'utf8'});
const VIEWPORTS=[{width:1180,height:820},{width:1920,height:1080}];
const SETTLE_MS=650;
const CAPTURE_NAV_CLEARANCE_PX=16;
const report={pageErrors:[],captures:[],checks:[]};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Open an isolated device; intercept optional services so every mutation stays fictional. */
async function profile(old=false){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.evaluateOnNewDocument(()=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:['2026-12-07T16:00:00Z']));}static now(){return new RealDate('2026-12-07T16:00:00Z').getTime();}};});
  await page.setViewport(VIEWPORTS[0]);await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.setRequestInterception(true);
  page.on('request',/* Serve only localhost resources and the explicit prior-commit comparison. */request=>{
    const url=new URL(request.url());
    if(old&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:BASELINE});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return {context,page};
}
const FIXTURE_DAY='2026-12-07';
const GEOMETRY_TOLERANCE_PX=1;
/* Drive the same migration and save path as an existing household, with no network writes. */
async function seed(page,fixture,mode='day'){
  await page.evaluate((data,mode)=>{closeDlg();DB=migrate(structuredClone(data));firstRun=false;exampleSession=null;viewer='all';view='calendar';calMode=mode;calSel='2026-12-07';calCursor='2026-12';weekStart='2026-12-06';calPersonFilter='all';if(typeof calDayScroll!=='undefined')calDayScroll.clear();save();render();window.scrollTo(0,0);},fixture,mode);
}
/* A view change uses its normal renderer and event handlers. */
async function route(page,name,mode='day'){
  await page.evaluate((name,mode)=>{view=name;if(name==='calendar')calMode=mode;render();window.scrollTo(0,0);},name,mode);
}
/* Compare real legacy markup as well as text, so new defaults cannot quietly alter old views. */
async function legacySurface(page,mode){
  await route(page,mode==='board'?'board':'calendar',mode);
  return page.evaluate(mode=>{
    const el=document.querySelector(mode==='month'?'.calgrid':mode==='week'?'.weekrow':'.bcard-calendar');
    return {html:el.innerHTML,events:DB.events};
  },mode);
}
/* Read actual event bounds and painted stripe, rather than treating style declarations as geometry. */
async function geometry(page){
  return page.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.day-block')].map(el=>{
    const r=el.getBoundingClientRect(),title=el.querySelector('strong'),t=title.getBoundingClientRect();
    return [el.closest('[data-day-column]').dataset.dayColumn+':'+el.dataset.dayEvent,{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom,title:title.textContent,titleVisible:t.width>0&&t.height>0&&t.bottom<=r.bottom&&t.right<=r.right,stripe:getComputedStyle(el,'::before').backgroundImage}];
  })));
}
/* Native time controls are set through their input event, like typing a time in the form. */
async function setTime(page,time){await page.$eval('#evTime',(el,time)=>{el.value=time;el.dispatchEvent(new Event('input',{bubbles:true}));},time);}
/* Capture after layout and established entrance motion have settled. */
async function shot(page,name,viewport){
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
  await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));
  const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,dialogOverflow:document.querySelector('#dlg').open&&document.querySelector('#dlg').scrollWidth>document.querySelector('#dlg').clientWidth}));
  assert.equal(layout.overflow,false);assert.equal(layout.dialogOverflow,false);
  const file=`${name}-${viewport.width}x${viewport.height}.png`;await page.screenshot({path:OUT+'/'+file});report.captures.push({file,...viewport,...layout});
}
try{
  const {page}=await profile();
  const fixture=await page.evaluate(()=>{
    const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';data.settings.calFeeds=[];data.chores=[];
    data.people=[{id:'alex',name:'Alex',role:'parent',color:'#6d8d66'},{id:'sam',name:'Sam',role:'parent',color:'#5b84ad'},{id:'riley',name:'Riley',role:'child',color:'#ac7394'},{id:'jo',name:'Jo',role:'child',color:'#b78a45'}];
    const event=(id,title,person,time,mins)=>({id,title,person,time,date:'2026-12-07',notes:'',...(mins?{mins}:{})});
    data.events=[event('long','Studio morning','alex','08:00',120),event('hour','Project time','sam','08:00',60),event('half','Reading','riley','08:00',30),event('collision','Piano lesson','sam','08:15',60),{...event('pair','Library visit','alex','08:30',45),people:['alex','sam']},event('untimed','Bring sketchbook','riley',''),{...event('everyone','Repair visit today','alex',''),people:['alex','sam','riley','jo']},event('legacy','Legacy appointment','alex','13:00')];
    return data;
  });
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
  /* Prove migration and the existing month/week/Board output against the actual pre-pass app. */
  const legacy=structuredClone(fixture);legacy.events=legacy.events.filter(e=>!e.people).map(({mins,...e})=>e);
  const old=await profile(true);await seed(page,legacy,'month');await seed(old.page,legacy,'month');
  report.migration=[];
  for(const mode of ['month','week','board']){
    const current=await legacySurface(page,mode),prior=await legacySurface(old.page,mode);
    assert.deepEqual(current,prior,`Legacy ${mode} markup and events stay identical`);
    assert.deepEqual(current.events,legacy.events);report.migration.push({mode,identicalHTML:true,identicalEvents:true});
  }
  await old.context.close();
  await seed(page,fixture);
  report.geometry=await geometry(page);
  const g=report.geometry,long=g['alex:long'],hour=g['sam:hour'],half=g['riley:half'],collision=g['sam:collision'];
  assert(Math.abs(long.height-hour.height*2)<=GEOMETRY_TOLERANCE_PX);
  assert(Math.abs(long.height-half.height*4)<=GEOMETRY_TOLERANCE_PX);
  assert.equal(long.height,352);assert.equal(hour.height,176);assert.equal(half.height,88);
  assert(long.right<=hour.x);assert.equal(long.y,hour.y);assert.equal(hour.width,collision.width);assert(hour.right<=collision.x);
  assert(hour.titleVisible&&collision.titleVisible);assert.equal(g['alex:legacy'].height,hour.height);
  assert.equal(await page.$('.day-timeline [data-day-event="untimed"]'),null);
  assert(await page.$('[data-day-strip="riley"] [data-day-event="untimed"]'));
  assert.equal(await page.$eval('[data-day-person="jo"]',el=>el.textContent),'Jo');
  assert.equal(await page.$$eval('[data-day-column="jo"] .day-block',els=>els.length),0);
  assert.match(await page.$eval('[data-day-column="jo"]',el=>el.textContent),/Open day/);
  assert.equal(await page.$$eval('.day-hour',els=>els.map(el=>el.textContent)).then(JSON.stringify),JSON.stringify(Array.from({length:18},(_,i)=>(i+5)+':00')));
  assert.match(g['alex:pair'].stripe,/repeating-linear-gradient/);assert.equal(long.stripe,'none');
  assert.match(await page.$eval('[data-day-strip="jo"] [data-day-event="everyone"]',el=>el.textContent),/Everyone/);
  assert.match(await page.$eval('[data-day-event="everyone"]',el=>getComputedStyle(el,'::before').backgroundImage),/repeating-linear-gradient/);
  report.checks.push('Measured 352/176/88px duration blocks, separate people, collision lanes with visible titles, legacy 60min default, untimed strip, empty Jo column, complete 5:00 to 22:00 gutter, shared stripes and single-person no stripe');
  /* Real navigation retains the established Month/Week flow, with Month taps opening Day. */
  await page.click('[data-cal="next"]');assert.equal(await page.evaluate(()=>calSel),'2026-12-08');await page.click('[data-cal="prev"]');assert.equal(await page.evaluate(()=>calSel),FIXTURE_DAY);await page.click('[data-cal="today"]');assert.equal(await page.evaluate(()=>calSel),FIXTURE_DAY);
  await page.click('[data-cal="mode2"]');
  const month=await page.$eval('[data-day="2026-12-07"]',el=>({text:el.textContent,stripes:el.querySelectorAll('.event-stripe').length,paint:[...el.querySelectorAll('.event-stripe')].map(e=>getComputedStyle(e,'::before').backgroundImage)}));
  assert.match(month.text,/Everyone/);assert(month.stripes>=1);assert(month.paint.every(paint=>paint.includes('repeating-linear-gradient')));report.month=month;
  await page.click('[data-day="2026-12-07"]');assert.equal(await page.evaluate(()=>calMode),'day');
  await route(page,'board');
  const board=await page.$eval('.bcard-calendar',el=>({text:el.textContent,stripes:el.querySelectorAll('.event-stripe').length,paint:[...el.querySelectorAll('.event-stripe')].map(e=>getComputedStyle(e,'::before').backgroundImage)}));assert.match(board.text,/Everyone/);assert(board.stripes>=1);assert(board.paint.every(paint=>paint.includes('repeating-linear-gradient')));report.board=board;
  /* With an uncluttered preview both the pair and the announcement retain their painted stripes. */
  await page.evaluate(()=>{DB.events=DB.events.filter(e=>['pair','everyone','half'].includes(e.id));});
  await route(page,'calendar','month');assert.equal(await page.$$eval('[data-day="2026-12-07"] .event-stripe',els=>els.length),2);
  await route(page,'board');assert.equal(await page.$$eval('.bcard-calendar .event-stripe',els=>els.length),2);
  await seed(page,fixture,'week');await page.click('[data-pfilter="sam"]');assert.match(await page.$eval('.weekrow',el=>el.textContent),/Library visit/);assert.match(await page.$eval('.weekrow',el=>el.textContent),/Everyone/);
  report.checks.push('Prev/Today/Next, Month taps open Day, Everyone stays in bounded Month and Board previews, pair stripes on Month/Board, secondary-person filter includes shared events');
  /* Untouched legacy edits must save precisely the same event object. */
  await seed(page,legacy);
  await page.evaluate(()=>eventDialog(DB.events.find(e=>e.id==='legacy'),calSel));
  assert.equal(await page.$eval('#evMins',el=>el.value),'60');await page.click('#evSave');
  assert.deepEqual(await page.evaluate(()=>DB.events.find(e=>e.id==='legacy')),legacy.events.find(e=>e.id==='legacy'));
  await page.evaluate(()=>eventDialog(DB.events.find(e=>e.id==='untimed'),calSel));assert.equal(await page.$eval('#evDuration',el=>el.hidden),true);await page.click('#evSave');assert.deepEqual(await page.evaluate(()=>DB.events.find(e=>e.id==='untimed')),legacy.events.find(e=>e.id==='untimed'));
  /* Save duration and people through the live form, then reload to prove persistence. */
  await page.click('[data-cal="add"]');assert.equal(await page.$eval('#evDuration',el=>el.hidden),true);await page.type('#evTitle','New pair');await setTime(page,'11:00');assert.equal(await page.$eval('#evDuration',el=>el.hidden),false);assert.equal(await page.$eval('#evMins',el=>el.value),'60');assert.deepEqual(await page.$$eval('#evMins option',els=>els.map(el=>+el.value)),[15,30,45,60,90,120,180]);await page.select('#evMins','90');await page.select('#evPerson','alex');await page.click('.evAlso[value="sam"]');await page.click('#evSave');
  const newPair=await page.evaluate(()=>DB.events.at(-1));assert.equal(newPair.mins,90);assert.deepEqual(newPair.people,['alex','sam']);assert.equal(newPair.person,'alex');
  await page.click('[data-cal="add"]');await page.type('#evTitle','Everyone created');await page.select('#evPerson','__everyone');await page.click('#evSave');const everyone=await page.evaluate(()=>DB.events.at(-1));assert.deepEqual(everyone.people,fixture.people.map(p=>p.id));assert.equal(everyone.person,'alex');assert.equal(Object.hasOwn(everyone,'mins'),false);
  await page.reload({waitUntil:'networkidle0'});await route(page,'calendar');assert.match(await page.$eval('[data-day-event="'+everyone.id+'"]',el=>el.textContent),/Everyone/);assert.equal(await page.evaluate(()=>DB.events.find(e=>e.id===DB.events.find(e=>e.title==='New pair').id).mins),90);
  /* Removing additions and clearing a time removes their optional fields deliberately. */
  await page.evaluate(()=>eventDialog(DB.events.find(e=>e.title==='New pair'),calSel));await page.click('.evAlso[value="sam"]');await setTime(page,'');await page.click('#evSave');const cleared=await page.evaluate(()=>DB.events.find(e=>e.title==='New pair'));assert.equal(Object.hasOwn(cleared,'people'),false);assert.equal(Object.hasOwn(cleared,'mins'),false);assert.equal(cleared.person,'alex');
  /* Changing an existing shared event's primary retains the full assignment set. */
  await seed(page,fixture);await page.evaluate(()=>eventDialog(DB.events.find(e=>e.id==='pair'),calSel));await page.select('#evPerson','sam');await page.click('#evSave');assert.deepEqual(await page.evaluate(()=>({person:DB.events.find(e=>e.id==='pair').person,people:DB.events.find(e=>e.id==='pair').people})),{person:'sam',people:['sam','alex']});
  report.checks.push('Untouched timed and untimed legacy edits preserve exact shape; time reveals duration with 60 default; all duration choices; saves 90 mins and full people set; Everyone save/reload; deliberate removal; primary remains an actual participant');
  /* Verify chained and touching overlaps in rendered columns, and keep boundary events reachable. */
  await seed(page,fixture);
  await page.evaluate(()=>{
    DB.events.push({id:'chain',title:'Chain collision',date:calSel,time:'09:00',mins:60,person:'sam',notes:''},{id:'touch',title:'After collision',date:calSel,time:'10:00',mins:15,person:'sam',notes:''},{id:'early',title:'Early call',date:calSel,time:'04:00',mins:30,person:'riley',notes:''},{id:'clip',title:'Dawn visit',date:calSel,time:'04:30',mins:60,person:'riley',notes:''});render();
  });
  const boundaries=await geometry(page);assert(boundaries['sam:chain'].width<boundaries['sam:touch'].width);assert.equal(boundaries['sam:touch'].height,44);assert.equal(boundaries['riley:clip'].height,88);assert(await page.$('[data-day-strip="riley"] [data-day-event="early"]'));
  /* Feed events reuse their existing single-person assignment and read-only dialog. */
  await page.evaluate(()=>{
    DB.settings.calFeeds=[{id:'fixture-feed',name:'School calendar',url:'https://fixture.invalid/calendar.ics',person:'riley',color:'#ac7394',lastFetch:new Date().toISOString()}];
    feedCache['fixture-feed']=parseICS('BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART:20261207T120000\nSUMMARY:Imported class\nEND:VEVENT\nBEGIN:VEVENT\nDTSTART;VALUE=DATE:20261207\nSUMMARY:School notice\nEND:VEVENT\nEND:VCALENDAR');render();
  });
  assert(await page.$('[data-day-column="riley"] [data-feed-idx]'));assert(await page.$('[data-day-strip="riley"] [data-feed-idx]'));await page.$eval('[data-day-column="riley"] [data-feed-idx]',el=>el.click());assert.match(await page.$eval('#dlgBody',el=>el.textContent),/read-only/);await page.evaluate(()=>closeDlg());
  report.checks.push('Collision chains and exact-touch boundaries, 15min 44px target, crossing-hour clipping, out-of-hours strip, assigned imported timed/all-day records and existing read-only dialog');
  /* Empty households lead to the existing people setup, rather than a blank clock. */
  const empty=structuredClone(fixture);empty.people=[];empty.events=[];await seed(page,empty);await page.click('[data-cal="people"]');assert.equal(await page.evaluate(()=>view),'settings');assert(await page.$('#pAdd'));
  report.checks.push('No-people empty state opens the existing Settings people group');
  /* Capture the requested fixture, with the strip pinned while the clock is at 8:00. */
  await seed(page,fixture);
  for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);await route(page,'calendar');
    await page.evaluate(()=>document.querySelector('.day-scroll').scrollTop=(8-DAY_START_HOUR)*DAY_HOUR_PX);
    await shot(page,'day',viewport);
    const announcement=await page.$eval('[data-day-strip="jo"] [data-day-event="everyone"]',el=>{const r=el.getBoundingClientRect(),s=el.closest('.day-scroll').getBoundingClientRect();return r.top>=s.top&&r.bottom<=s.bottom;});assert(announcement,'Everyone remains visible while scrolling hours');
    await page.$eval('[data-day-column="alex"] [data-day-event="long"]',el=>el.click());assert.equal(await page.$eval('#evTitle',el=>el.value),'Studio morning');await page.click('.evAlso[value="sam"]');await shot(page,'event-form',viewport);await page.evaluate(()=>closeDlg());
  }
  /* Check both themes and all requested widths; only phone columns may scroll horizontally. */
  report.responsive=[];
  for(const theme of ['light','dark'])for(const width of [390,834,1180,1920]){
    await page.setViewport({width,height:1080});await page.evaluate(theme=>{DB.settings.appearance=theme;},theme);await route(page,'calendar');
    const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,columnsScroll:document.querySelector('.day-scroll').scrollWidth>document.querySelector('.day-scroll').clientWidth,people:document.querySelectorAll('[data-day-person]').length}));assert.equal(layout.overflow,false);assert.equal(layout.columnsScroll,width===390);assert.equal(layout.people,4);report.responsive.push({theme,width,...layout});
    await page.click('[data-cal="add"]');await setTime(page,'12:00');assert.equal(await page.$eval('#dlg',el=>el.scrollWidth>el.clientWidth),false);await page.evaluate(()=>closeDlg());
    if(theme==='light'&&width===390){await page.evaluate(()=>{const s=document.querySelector('.day-scroll');s.scrollTop=(8-DAY_START_HOUR)*DAY_HOUR_PX;s.scrollLeft=s.scrollWidth;});await shot(page,'day-phone-scrolled',{width,height:1080});}
  }
  assert.deepEqual(report.pageErrors,[]);writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}finally{await browser.close();}
