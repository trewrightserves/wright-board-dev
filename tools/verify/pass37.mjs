/* Pass 37 device roles and message delivery verification.
   Parts: isolated local households, real controls, presentation history, audio timers and sync merging.
   Run: serve this repository on 127.0.0.1:8128, then node tools/verify/pass37.mjs [output directory].
   Invariants: headless sandboxed Chrome, Family Sync off, no external data or service writes. */
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import puppeteer from 'puppeteer-core';

/* Module: delivery integration.
   Flow: seed fictional local data, send through the real form, receive document updates, then reload.
   Evidence: required light screenshots and verification.json with timer, storage and geometry results. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass37-evidence';
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH=1920,HEIGHT=1080,SETTLE_MS=700,OLD_AGE_MS=16*60*1000;
const report={checks:[],pageErrors:[],externalRequests:0};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Open a separate browser profile, intercept all optional services, and record real interval setup. */
async function device(){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  await page.setViewport({width:WIDTH,height:HEIGHT});await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  page.on('pageerror',/* Retain uncaught failures from every device. */error=>report.pageErrors.push(error.message));
  await page.evaluateOnNewDocument(/* Observe timer setup without waiting twenty seconds. */()=>{
    window.deliveryIntervals=[];const interval=window.setInterval.bind(window);
    window.setInterval=/* Record the delay and return the actual browser timer. */(fn,delay,...args)=>{const id=interval(fn,delay,...args);deliveryIntervals.push({id,delay});return id;};
  });
  await page.setRequestInterception(true);page.on('request',/* Keep every fixture on this computer. */request=>{const url=new URL(request.url());if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();report.externalRequests++;return request.respond({status:200,contentType:'application/json',body:'{}'});});
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return page;
}
/* Seed an unlocked on-device household with no join credentials. */
async function seed(page,data){await page.evaluate(data=>{DB=migrate(data);firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();view='board';lastTouch=Date.now();save();render();},data);}
/* Let existing entry motion finish before measuring or capturing. */
async function settle(page){await page.evaluate(()=>document.fonts.ready);await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Use the actual local settings controls to choose a display role and name. */
async function display(page,name='Vibe board'){await page.click('#tabs [data-tab="more"]');await page.select('#deviceRole','display');await page.$eval('#deviceDisplayName',(input,name)=>{input.value=name;input.dispatchEvent(new Event('change',{bubbles:true}));},name);}
/* Inject a received document through the same reconciler used by a Family Sync GET, with networking off. */
async function receive(page,doc){await page.evaluate(doc=>{setLastSyncedDoc(JSON.stringify(DB));applyServerDoc(doc,1,new Date().toISOString());render();},doc);}
/* Return a compact serializable current delivery state. */
async function state(page){return page.evaluate(()=>({role:devicePreferences.role,name:devicePreferences.displayName,active:activeMessageId,open:$('#messageTakeover').open,queue:[...messageQueue],repeat:messageRepeatTimer!==null,presented:[...presentedMessageIds],sync:syncOn()}));}
/* Make a fixture message with an existing author field and optional extension fields. */
function message(id,from,text,extra={}){return {id,from,text,kind:'announce',createdAt:new Date().toISOString(),...extra};}
try{
  const phone=await device(),screen=await device();
  const fixture=await phone.evaluate(()=>{const data=seedData();data.license.unlocked=true;data.settings.appearance='light';data.settings.setupDismissed=true;data.messages=[];return data;});
  await seed(phone,fixture);await seed(screen,fixture);assert.equal((await state(screen)).role,'personal');
  const raw=await screen.evaluate(()=>localStorage.getItem(LSKEY));await display(screen);await screen.select('#deviceSender',fixture.people[0].id);
  assert.equal(await screen.evaluate(()=>localStorage.getItem(LSKEY)),raw,'Role and name write nothing to household');
  await screen.reload({waitUntil:'networkidle0'});assert.equal((await state(screen)).role,'display');assert.equal((await state(screen)).name,'Vibe board');assert.equal(await screen.evaluate(()=>devicePreferences.sender),fixture.people[0].id);assert.equal(await screen.evaluate(()=>localStorage.getItem(LSKEY)),raw);
  await screen.click('#tabs [data-tab="more"]');await settle(screen);await screen.screenshot({path:OUT+'/this-device-1920x1080.png'});
  report.checks.push('Personal default; immediate role choice; role/name persist locally; household bytes unchanged; Family Sync off');
  await phone.click('#sendMessage');assert.equal(await phone.$$eval('#messageFrom option',options=>options.length),fixture.people.filter(person=>person.role!=='pet').length+1);await phone.select('#messageFrom',fixture.people[0].id);
  for(let index=0;index<5;index++){await phone.click(`[data-message-preset="${index}"]`);assert.equal(await phone.$eval('#messageText',el=>el.value),['Dinner is ready','Come downstairs, please','Call me when you see this','On my way home','Five minutes to tidy up'][index]);}
  await phone.click('[data-message-preset="0"]');await phone.click('#messageUrgent');await settle(phone);await phone.screenshot({path:OUT+'/compose-1920x1080.png'});await phone.click('#messageForm button[type="submit"]');
  let doc=await phone.evaluate(()=>structuredClone(DB));const first=doc.messages[0];assert(first.urgent);assert.equal((await state(phone)).open,false);
  await phone.click('#sendMessage');assert.equal(await phone.$eval('#messageFrom',el=>el.value),fixture.people[0].id);await phone.evaluate(()=>closeDlg());
  const second=message('queued-second',fixture.people[1].id,'Come downstairs, please');doc.messages.push(second);await receive(screen,doc);
  assert.equal((await state(screen)).active,first.id);assert.equal((await state(screen)).repeat,true);assert(await screen.evaluate(()=>deliveryIntervals.some(timer=>timer.id===messageRepeatTimer&&timer.delay===URGENT_MESSAGE_RECHIME_MS)&&URGENT_MESSAGE_RECHIME_MS===20000));
  assert.match(await screen.$eval('#takeoverSender',el=>el.textContent),new RegExp(fixture.people[0].nickname||fixture.people[0].name));assert.equal(await screen.$eval('#takeoverText',el=>el.textContent),'Dinner is ready');
  const colour=await screen.$eval('.message-person-dot',el=>el.style.getPropertyValue('--person-color'));assert.equal(colour,fixture.people[0].color);
  await settle(screen);await screen.screenshot({path:OUT+'/display-takeover-1920x1080.png'});
  report.takeover=await screen.$eval('#messageTakeover',el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,scrollWidth:el.scrollWidth,scrollHeight:el.scrollHeight}));assert.equal(report.takeover.width,WIDTH);assert.equal(report.takeover.height,HEIGHT);
  await screen.click('#displayMessageAck');assert.equal((await state(screen)).active,second.id);assert.equal((await state(screen)).repeat,false);
  const receipt=await screen.evaluate(()=>DB.messages[0].seen[0]);assert.equal(receipt.device,'Vibe board');assert(Number.isFinite(Date.parse(receipt.at)));assert.equal(receipt.by,undefined);
  await screen.click('#displayMessageAck');assert.equal((await state(screen)).open,false);await receive(phone,await screen.evaluate(()=>structuredClone(DB)));assert.equal((await state(phone)).open,false);
  await phone.$eval('#messagesCard details',el=>{el.open=true;el.scrollIntoView({block:'center'});});await settle(phone);assert.match(await phone.$eval('#messagesCard',el=>el.textContent),/Seen on Vibe board,/);assert(await phone.$('[data-message-stop]'));await phone.click('#tabs [data-tab="more"]');await phone.click('[data-more-go="messages"]');await settle(phone);assert.match(await phone.$eval('#app',el=>el.textContent),/Seen on Vibe board,/);await phone.screenshot({path:OUT+'/messages-seen-1920x1080.png'});
  report.checks.push('Five editable replacement phrases; remembered sender; urgent flag and real 20000ms interval; sender name/colour; exact fullscreen bounds; oldest-first queue; appended screen receipt; next message; personal receives silently');
  /* Once presented, reload must not replay even a recent unacknowledged message. */
  doc=await screen.evaluate(()=>structuredClone(DB));doc.messages.push(message('reload-presented',fixture.people[0].id,'Already presented'));await receive(screen,doc);assert.equal((await state(screen)).open,true);await screen.reload({waitUntil:'networkidle0'});assert.equal((await state(screen)).open,false);
  /* Personal cancellation must close an active display and prevent presentation on a later screen. */
  const stopped=message('stop-live',fixture.people[0].id,'Please stop this message');doc.messages.push(stopped);await receive(screen,doc);await receive(phone,doc);await phone.$eval('[data-message-stop="stop-live"]',el=>el.click());doc=await phone.evaluate(()=>structuredClone(DB));assert(doc.messages.find(m=>m.id==='stop-live').stopped);await receive(screen,doc);assert.equal((await state(screen)).open,false);
  /* Local sends on a display follow the same queue and chime exactly once for normal delivery. */
  await screen.$eval('#sendMessage',el=>el.scrollIntoView({block:'center'}));await screen.click('#sendMessage');assert.equal(await screen.$eval('#messageFrom',el=>el.value),fixture.people[0].id);await screen.type('#messageText','A message sent on this screen');
  await screen.evaluate(()=>{window.normalChimeAttempts=0;const original=messageChime;messageChime=()=>{normalChimeAttempts++;return original();};});await screen.click('#messageForm button[type="submit"]');assert.equal((await state(screen)).open,true);assert.equal((await state(screen)).repeat,false);await screen.evaluate(()=>{refreshMessageDelivery();refreshMessageDelivery();});assert.equal(await screen.evaluate(()=>normalChimeAttempts),1);await screen.click('#displayMessageAck');
  /* Takeovers must leave an active Arrange session and its saved order intact underneath. */
  const order=await screen.evaluate(()=>{view='board';boardArranging=true;render();return JSON.stringify(DB.settings.cardOrder);});const arranged=await screen.evaluate(()=>structuredClone(DB));arranged.messages.push(message('arrange-overlay',fixture.people[0].id,'An announcement during Arrange'));await receive(screen,arranged);assert(await screen.$('.boardgrid.arranging'));assert.equal((await state(screen)).active,'arrange-overlay');await screen.click('#displayMessageAck');assert(await screen.$('.boardgrid.arranging'));assert.equal(await screen.evaluate(()=>JSON.stringify(DB.settings.cardOrder)),order);
  report.checks.push('Display-local compose delivers; normal chime attempted once; urgent timer absent; Arrange session and saved card order survive takeover and acknowledgment');
  const late=await device();await seed(late,fixture);await display(late,'Vibe board');await receive(late,doc);assert.equal((await state(late)).active,first.id,'Another screen still presents a message seen on Vibe board');await late.click('#displayMessageAck');assert.deepEqual(await late.evaluate(()=>DB.messages[0].seen.map(receipt=>receipt.device)),['Vibe board','Vibe board']);assert(!(await state(late)).presented.includes('stop-live'));assert.equal(await late.$('[data-message-stop]'),null);
  /* Keep live role switching safe while a takeover owns the top layer. */
  await late.evaluate(()=>{devicePreferences.role='personal';persistDevicePreferences();refreshMessageDelivery();});assert.equal((await state(late)).open,false);
  report.checks.push('Recent presented ids never replay on reload; Stop showing saved; active takeover closes after document sync; stopped message never presents on later screen; personal switch closes active takeover');
  report.checks.push('Independent same-named display presents and appends its own receipt; display lists have no Stop showing controls');
  const boot=await device();await seed(boot,fixture);await display(boot);
  const oldDoc=structuredClone(fixture);oldDoc.messages=[message('too-old',fixture.people[0].id,'Old unacknowledged',{createdAt:new Date(Date.now()-OLD_AGE_MS).toISOString()})];
  await boot.evaluate(doc=>localStorage.setItem(LSKEY,JSON.stringify(doc)),oldDoc);await boot.reload({waitUntil:'networkidle0'});assert.equal((await state(boot)).open,false);assert.equal(await boot.evaluate(()=>DB.messages[0].seen),undefined);
  const recentDoc=structuredClone(fixture);recentDoc.messages=[message('recent-at-load',fixture.people[0].id,'Recent and unacknowledged')];await boot.evaluate(doc=>localStorage.setItem(LSKEY,JSON.stringify(doc)),recentDoc);await boot.reload({waitUntil:'networkidle0'});assert.equal((await state(boot)).active,'recent-at-load');
  await boot.click('#displayMessageAck');await boot.evaluate(()=>{window.testChimes=0;messageChime=()=>{if(soundAlertsEnabled)testChimes++;};soundAlertsEnabled=false;delete DB.people[0].nickname;DB.messages.push({id:'silent',text:'Silent takeover',createdAt:new Date().toISOString()});refreshMessageDelivery();});assert.equal(await boot.evaluate(()=>testChimes),0);assert.equal((await state(boot)).active,'silent');assert.match(await boot.$eval('#takeoverSender',el=>el.textContent),/Family/);
  /* A stale local receipt and cancellation must survive a whole-document conflict together. */
  await boot.evaluate(()=>{const base=structuredClone(DB);setLastSyncedDoc(JSON.stringify(base));DB.messages[0].stopped=true;DB.messages[0].seen.push({device:'Kitchen',at:new Date().toISOString()});applyServerDoc(base,2,new Date().toISOString());});assert.equal(await boot.evaluate(()=>DB.messages[0].stopped),true);assert.equal(await boot.evaluate(()=>DB.messages[0].seen.length),2);
  const legacy=message('legacy-receipt','Family','Previously acknowledged',{seen:[{by:'Family screen',at:new Date().toISOString()}]});await boot.evaluate(legacy=>{DB.messages.push(legacy);refreshMessageDelivery();},legacy);assert(!(await state(boot)).queue.includes(legacy.id));
  report.checks.push('Old unacknowledged load skipped without message migration; recent unacknowledged load delivered; sound-off takeover silent; receipt and stopped survive a version conflict');
  assert.deepEqual(report.pageErrors,[]);report.result='PASS';report.namedUrgentRepeatMs=20000;report.loadWindowMs=15*60*1000;report.storage=await state(screen);writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}finally{await browser.close();}
