import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

process.chdir(fileURLToPath(new URL('../../', import.meta.url)));
const API = 'https://sync.mothering.app';
const APP = 'http://localhost:8118/app/';
const CODE = 'test-cedar-orbit-7301';
const ANNOUNCEMENT = 'Real service test: dinner is ready';
const NOTE = 'Real service test: see you soon';
const output = 'assets/pass18/realservice.json';
mkdirSync('assets/pass18', {recursive:true});
const productFiles = ['app/index.html', 'index.html', 'start/index.html', 'help/index.html', 'design.md'];
const hashes = () => Object.fromEntries(productFiles.map(path => [path, createHash('sha256').update(readFileSync(path)).digest('hex')]));
const report = {
  startedAt: new Date().toISOString(), transport: API, app: APP, familyCode: CODE,
  requestInterception: false,
  browserLaunch: {package:'puppeteer-core', executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:'new', args:['--disable-gpu']},
  browserProfilesStarted: 0,
  checks: Object.fromEntries(Array.from({length:7}, (_,i) => [String(i+1),false])),
  steps: {}, timings: {}, pageErrors: {A:[], B:[]}, consoleErrors: {A:[], B:[]},
  console: [], failedRequests: [], serviceResponses: [], serviceRequests: [],
  productHashesBefore: hashes(), error: null, failingStep: null, status: 'RUNNING',
  methods: {
    A: 'Isolated fresh browser context; seedData(), unlock and dismiss setup; assign only throwaway sync configuration; app syncPush().',
    B: 'Isolated fresh browser context; first-run Join UI; household is not seeded by the test.',
    messages: 'Submit the app composer UI and tap the Display Got it button.',
    receipt: 'A remains visible and receives the receipt through its normal 60-second polling loop.',
    note: 'B remains in Display mode for its normal 15-second polling loop, then exits Display to inspect the Messages card.'
  }
};
const start = performance.now();
const iso = () => new Date().toISOString();
const delay = ms => new Promise(r => setTimeout(r,ms));
const saveReport = () => writeFileSync(output, JSON.stringify(report,null,2)+'\n');
let browser, currentStep = 1, stepStart, fatal;
const pages = {};
const pendingBodies = new Set();
const names = {
  1: 'Profile A pushes demo household to production and independent GET confirms it',
  2: 'Fresh Profile B joins and pulls A household',
  3: 'A sends announcement through app composer and production stores it',
  4: 'B Display receives announcement and renders takeover within 45 seconds',
  5: 'B Got it receipt syncs back and A displays Seen',
  6: 'A short note appears on B Messages card',
  7: 'Zero page errors in both profiles throughout'
};
function guard() { if(fatal) throw fatal; }
async function step(n, run) {
  currentStep=n; stepStart=performance.now();
  report.steps[n]={name:names[n],status:'running',startedAt:iso()}; saveReport();
  console.log(`Step ${n}: ${names[n]}`);
  const evidence=await run(); guard();
  report.checks[n]=true;
  Object.assign(report.steps[n], {status:'passed',durationMs:Math.round(performance.now()-stepStart),evidence});
  saveReport(); console.log(`Step ${n}: PASS (${report.steps[n].durationMs} ms)`);
}
async function waitFor(check, timeoutMs, label) {
  const began=performance.now();
  while(performance.now()-began < timeoutMs) {
    guard(); const value=await check(); if(value) return value; await delay(100);
  }
  throw Error(`${label}: timed out after ${timeoutMs} ms`);
}
async function rawGet(path, timeoutMs=45000) {
  const began=performance.now();
  const entry={source:'independent Node fetch',step:currentStep,at:iso(),url:API+path,method:'GET'};
  try {
    const r=await fetch(API+path,{headers:path==='/v1/board'?{'X-Family-Code':CODE}:{},signal:AbortSignal.timeout(timeoutMs)});
    Object.assign(entry,{status:r.status,headers:Object.fromEntries(r.headers),rawBody:await r.text(),durationMs:Math.round(performance.now()-began)});
    report.serviceResponses.push(entry); saveReport();
    return {status:r.status,body:entry.rawBody,json:()=>JSON.parse(entry.rawBody)};
  } catch(e) {entry.error=e.stack||String(e);report.serviceResponses.push(entry);saveReport();throw e;}
}
async function profile(name) {
  const context=await browser.createBrowserContext(); const p=await context.newPage(); pages[name]=p;
  p.on('pageerror',e=>{
    report.pageErrors[name].push({at:iso(),step:currentStep,text:e.stack||e.message});
    fatal=Error(`Step 7: Profile ${name} page error during step ${currentStep}: ${e.message}`); saveReport();
  });
  p.on('console',msg=>{
    const item={profile:name,at:iso(),step:currentStep,type:msg.type(),text:msg.text(),location:msg.location()};
    report.console.push(item);if(msg.type()==='error')report.consoleErrors[name].push(item);saveReport();
  });
  p.on('requestfailed',r=>{report.failedRequests.push({profile:name,at:iso(),step:currentStep,url:r.url(),method:r.method(),error:r.failure()});saveReport();});
  p.on('request',r=>{
    if(!r.url().startsWith(API))return;
    report.serviceRequests.push({profile:name,at:iso(),step:currentStep,url:r.url(),method:r.method(),headers:r.headers(),rawBody:r.postData()??null});saveReport();
  });
  p.on('response',r=>{
    if(!r.url().startsWith(API))return;
    const entry={source:`browser ${name}`,at:iso(),step:currentStep,url:r.url(),method:r.request().method(),status:r.status(),headers:r.headers(),fromCache:r.fromCache(),fromServiceWorker:r.fromServiceWorker()};
    report.serviceResponses.push(entry);
    const task=(async()=>{try{entry.rawBody=await r.text();}catch(e){entry.bodyReadError=String(e);}saveReport();})();
    pendingBodies.add(task);task.finally(()=>pendingBodies.delete(task));
  });
  await p.setViewport({width:1180,height:820});
  await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await p.goto(APP,{waitUntil:'networkidle0'});guard();
  assert.equal(await p.evaluate(()=>SYNC_API),API,'App must use its default production service');
  report.browserProfilesStarted++;saveReport();return p;
}
async function send(p,text,kind) {
  await p.$eval('#sendMessage',e=>e.scrollIntoView({block:'center'}));await p.click('#sendMessage');
  const sender=await p.$eval('#messageFrom',e=>[...e.options].find(o=>o.value)?.value);
  assert(sender,'No sender in composer');await p.select('#messageFrom',sender);
  await p.type('#messageText',text);await p.select('#messageKind',kind);
  const sentAt=Date.now();await p.click('#messageForm button[type=submit]');
  const message=await p.evaluate(text=>DB.messages.find(m=>m.text===text),text);
  assert(message, 'Composer did not create message');return {message,sentAt};
}
async function waitPush(p,label) {
  await waitFor(()=>p.evaluate(()=>syncCfg&&!syncBusy&&!syncCfg.pending),65000,label);
}
try {
  let a,b,household,announcement;
  await step(1,async()=>{
    const healthStart=performance.now();let health;
    while(performance.now()-healthStart<90000) {
      try {health=await rawGet('/health',Math.max(1,90000-Math.ceil(performance.now()-healthStart)));}
      catch(e) {if(performance.now()-healthStart>=90000)throw e;}
      if(health?.status===200)break;await delay(1000);
    }
    assert.equal(health?.status,200,'Production health did not return 200 within 90 seconds');
    report.timings.healthWakeMs=Math.round(performance.now()-healthStart);
    const existing=await rawGet('/v1/board');
    assert([200,404].includes(existing.status),`Initial board GET returned ${existing.status}: ${existing.body}`);
    const baseVersion=existing.status===200?existing.json().version:0;
    browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--disable-gpu']});
    a=await profile('A');
    household=await a.evaluate(()=>{
      DB=seedData();DB.license.unlocked=true;DB.settings.setupDismissed=true;firstRun=false;setupDismissed=true;save();view='board';render();return DB;
    });
    const pushStart=performance.now();
    const pushed=await a.evaluate(async({code,baseVersion})=>{
      syncCfg={code,version:baseVersion,lastSyncedAt:'',pending:true,forcePush:false};persistSyncCfg();setLastSyncedDoc(null);
      const result=await syncPush();startSyncPolling();render();return {result,syncCfg};
    },{code:CODE,baseVersion});
    assert.equal(pushed.result,true,'A app syncPush returned false');
    const remote=await rawGet('/v1/board');assert.equal(remote.status,200,remote.body);
    assert.deepEqual(remote.json().doc.people,household.people);assert.equal(remote.json().doc.license.unlocked,true);
    assert(report.serviceResponses.some(r=>r.source==='browser A'&&r.method==='PUT'&&r.status===200),'No successful real browser PUT captured');
    report.timings.initialPushAndReadbackMs=Math.round(performance.now()-pushStart);
    return {version:remote.json().version,priorDisposableBoardVersion:baseVersion,people:household.people.map(p=>({id:p.id,name:p.name})),unlocked:true};
  });
  await step(2,async()=>{
    b=await profile('B');assert.equal(await b.evaluate(()=>localStorage.getItem(SYNC_KEY)),null);
    await b.click('#suJoin');await b.type('#firstJoinCode',CODE);const began=performance.now();await b.click('#firstJoin');
    await waitFor(()=>b.evaluate(code=>syncCfg?.code===code&&!firstRun, CODE),65000,'B join');
    const pulled=await b.evaluate(()=>({people:DB.people,unlocked:DB.license.unlocked,version:syncCfg.version}));
    assert.deepEqual(pulled.people,household.people);assert.equal(pulled.unlocked,true);
    report.timings.joinPullMs=Math.round(performance.now()-began);
    await b.$eval('.device-menu',e=>e.open=true);await b.click('#displayBtn');
    await waitFor(()=>b.$eval('#displayOverlay',e=>e.classList.contains('show')),2000,'B Display open');
    await waitPush(b,'B Display settings push');
    // Bring A up to date after B saves sleepTried, using the app's normal pull path.
    const pull=await a.evaluate(async()=>{const result=await syncPull();render();return result;});
    assert.notEqual(pull,'fail');
    return {version:pulled.version,identicalPeopleIds:true,unlocked:pulled.unlocked,freshProfile:true,displayOpened:true};
  });
  await step(3,async()=>{
    announcement=await send(a,ANNOUNCEMENT,'announce');
    await b.bringToFront();await waitPush(a,'Announcement push');
    const remote=await rawGet('/v1/board');assert.equal(remote.status,200,remote.body);
    const m=remote.json().doc.messages.find(m=>m.id===announcement.message.id);
    assert.equal(m?.text,ANNOUNCEMENT);assert.equal(m.kind,'announce');assert.deepEqual(m.seen,[]);
    report.timings.announcementPushAndReadbackMs=Date.now()-announcement.sentAt;
    return {messageId:m.id,text:m.text,kind:m.kind,version:remote.json().version};
  });
  await step(4,async()=>{
    const remaining=45000-(Date.now()-announcement.sentAt);assert(remaining>0,'Announcement already exceeded 45 seconds');
    await waitFor(()=>b.evaluate(({text,id})=>{
      const overlay=document.querySelector('#displayOverlay'),region=document.querySelector('.message-announcement'),ack=document.querySelector('#displayMessageAck');
      if(!overlay?.classList.contains('show')||!region||!ack||!region.textContent.includes(text)||overlay.dataset.messageId!==id)return false;
      const bounds=region.getBoundingClientRect();
      return bounds.width>0&&bounds.height>0&&getComputedStyle(region).visibility!=='hidden'?{text:region.textContent,hidden:document.hidden,receivedAt:Date.now()}:false;
    },{text:ANNOUNCEMENT,id:announcement.message.id}),remaining,'B announcement takeover');
    const observation=await b.evaluate(()=>({text:document.querySelector('.message-announcement').textContent,hidden:document.hidden,receivedAt:Date.now(),version:syncCfg.version}));
    report.timings.announcementSendToObservedTakeoverMs=observation.receivedAt-announcement.sentAt;
    assert(report.timings.announcementSendToObservedTakeoverMs<=45000);
    await b.screenshot({path:'assets/pass18/realservice-takeover.png'});
    return {...observation,limitMs:45000,pollIntervalMs:15000,manualPull:false};
  });
  await step(5,async()=>{
    const began=Date.now();await b.click('#displayMessageAck');await waitPush(b,'Got it receipt push');
    const remote=await rawGet('/v1/board');assert.equal(remote.status,200,remote.body);
    const m=remote.json().doc.messages.find(m=>m.id===announcement.message.id);
    assert(m?.seen?.some(r=>r.by==='Family screen'),'Service missing Family screen receipt');
    report.timings.acknowledgmentPushAndReadbackMs=Date.now()-began;
    await a.bringToFront();
    await waitFor(()=>a.evaluate(id=>{
      const message=DB.messages.find(m=>m.id===id),card=document.querySelector('#messagesCard');
      return message?.seen?.length&&card?.textContent.includes('Seen · Family screen');
    },announcement.message.id),75000,'A Seen receipt via normal polling');
    report.timings.acknowledgmentToASeenMs=Date.now()-began;
    await a.$eval('#messagesCard details',e=>e.open=true);
    await a.$eval('#messagesCard',e=>e.scrollIntoView({block:'center'}));
    await a.screenshot({path:'assets/pass18/realservice-seen.png'});
    return {receipt:m.seen,cardText:await a.$eval('#messagesCard',e=>e.textContent),manualPull:false,normalPollIntervalMs:60000};
  });
  await step(6,async()=>{
    const note=await send(a,NOTE,'note');await b.bringToFront();await waitPush(a,'Note push');
    await waitFor(()=>b.evaluate(id=>DB.messages.some(m=>m.id===id&&m.kind==='note'),note.message.id),45000,'B note poll');
    await b.click('#displayOverlay');
    await waitFor(()=>b.evaluate(text=>!document.querySelector('#displayOverlay').classList.contains('show')&&document.querySelector('#messageNotes')?.textContent.includes(text),NOTE),2000,'B Messages card note');
    report.timings.noteSendToMessagesCardMs=Date.now()-note.sentAt;
    const remote=await rawGet('/v1/board');assert.equal(remote.status,200,remote.body);
    assert(remote.json().doc.messages.some(m=>m.id===note.message.id&&m.text===NOTE&&m.kind==='note'));
    await b.$eval('#messagesCard',e=>e.scrollIntoView({block:'center'}));await b.screenshot({path:'assets/pass18/realservice-note.png'});
    return {messageId:note.message.id,text:NOTE,cardText:await b.$eval('#messagesCard',e=>e.textContent),manualPull:false};
  });
  await step(7,async()=>{assert.deepEqual(report.pageErrors,{A:[],B:[]});return {A:0,B:0};});
  report.status='PASS';
} catch(e) {
  report.status='FAIL';report.failingStep=fatal?7:currentStep;
  report.error=e.stack||String(e);
  // Stop automatic sync work in these test contexts before collecting evidence.
  report.syncAtFailure=Object.fromEntries(await Promise.all(Object.entries(pages).map(async([name,p])=>{
    try{return [name,await p.evaluate(()=>{const snapshot=structuredClone(syncCfg);clearInterval(syncPollTimer);clearTimeout(syncTimer);syncCfg=null;return snapshot;})];}
    catch(error){return [name,{captureError:String(error)}];}
  })));
  if(report.steps[currentStep])Object.assign(report.steps[currentStep],{status:'failed',durationMs:Math.round(performance.now()-stepStart),error:report.error});
  for(const [name,p]of Object.entries(pages)) {
    try{
      report[`failureState${name}`]=await p.evaluate(()=>({url:location.href,hidden:document.hidden,view,firstRun,syncCfg,syncBusy,messages:DB.messages,people:DB.people,body:document.body.innerText}));
      await p.screenshot({path:`assets/pass18/realservice-failure-${name}.png`});
    }catch(error){report[`failureCaptureError${name}`]=String(error);}
  }
  // Read-only failure evidence. No retries, new writes, or app changes follow failure.
  if(browser){try{await rawGet('/v1/board');}catch{}}
} finally {
  await Promise.allSettled([...pendingBodies]);
  if(browser)await browser.close();
  report.productHashesAfter=hashes();
  report.productFilesUnchanged=JSON.stringify(report.productHashesBefore)===JSON.stringify(report.productHashesAfter);
  if(!report.productFilesUnchanged){report.status='FAIL';report.error=(report.error||'')+'\nProduct file hashes changed during test';}
  for(let n=1;n<=7;n++)if(!report.steps[n])report.steps[n]={name:names[n],status:'not_run',durationMs:null};
  report.applicationFlowVerified=Object.values(report.checks).every(Boolean);
  report.productionSyncWritesObserved=report.serviceResponses.filter(r=>r.method==='PUT'&&r.status===200).length;
  report.finishedAt=iso();report.timings.totalMs=Math.round(performance.now()-start);saveReport();
  console.log(`Report: ${resolve(output)}`);
  console.log(`REAL-SERVICE TEST: ${report.status}${report.status==='FAIL'?` — Step ${report.failingStep}: ${names[report.failingStep]}`:''}`);
  if(report.status!=='PASS')process.exitCode=1;
}
