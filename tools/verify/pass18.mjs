/* Family Messages integration regression.
   Parts: isolated sync transport, two devices, display chimes, conflicts, and captures.
   Run: serve on localhost:8118, then node tools/verify/pass18.mjs.
   Invariants: fictional data, intercepted service writes, existing message behavior.
   Pass 29 opens More before Display because Device controls moved there. */
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const before=execFileSync('git',['show','HEAD:app/index.html'],{encoding:'utf8'});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--disable-gpu']});
let server=null,gets=0,puts=0;const errors=[];
async function profile(old=false){const ctx=await browser.createBrowserContext();const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.setViewport({width:1180,height:820});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);await p.setRequestInterception(true);p.on('request',r=>{const url=r.url();if(url.includes('/v1/board')){const method=r.method();const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, PUT, OPTIONS'};if(method==='OPTIONS')return r.respond({status:204,headers});if(method==='GET'){gets++;return r.respond({headers,status:server?200:404,contentType:'application/json',body:JSON.stringify(server||{})});}if(method==='PUT'){puts++;const data=JSON.parse(r.postData());if(data.baseVersion!==(server?.version||0))return r.respond({headers,status:409,contentType:'application/json',body:JSON.stringify({currentVersion:server.version})});server={version:(server?.version||0)+1,updatedAt:new Date().toISOString(),doc:data.doc};return r.respond({headers,status:200,contentType:'application/json',body:JSON.stringify(server)});}}if(old&&url==='http://localhost:8118/app/')return r.respond({status:200,contentType:'text/html',body:before});if(!url.startsWith('http://localhost:8118')&&!url.startsWith('data:')&&!url.startsWith('blob:'))return r.respond({status:200,contentType:'application/json',body:'{}'});r.continue();});await p.goto('http://localhost:8118/app/',{waitUntil:'networkidle0'});await p.evaluate(()=>{DB=seedData();DB.license.unlocked=true;DB.settings.setupDismissed=true;firstRun=false;save();view='board';render();});return p;}
try{
 const a=await profile(),b=await profile();
 await a.evaluate(()=>{const legacy=JSON.parse(JSON.stringify(DB));delete legacy.messages;const migrated=migrate(legacy);if(migrated.messages.length||JSON.stringify(migrated.people)!==JSON.stringify(legacy.people))throw Error('migration');});
 const shared=await a.evaluate(()=>DB);server={version:1,updatedAt:new Date().toISOString(),doc:shared};
 for(const p of [a,b])await p.evaluate(doc=>{DB=migrate(doc);syncCfg={code:'test-family-only',version:1,pending:false};persistSyncCfg();setLastSyncedDoc(JSON.stringify(DB));startSyncPolling();render();window.chimes=0;const real=messageChime;messageChime=()=>{const played=real();if(played)window.chimes++;return played;};},shared);
 await b.bringToFront();await b.click('#tabs [data-tab="more"]');await b.click('#displayBtn');await b.waitForFunction(()=>$('#displayOverlay').classList.contains('show'),{timeout:2000}).catch(async e=>{console.log('display debug',await b.evaluate(()=>({display:$('#displayOverlay').className,controlsInMore:!!$('#app #moreControls'),audio:messageAudio?.state})),errors);throw e;});await b.waitForFunction(()=>messageAudio?.state==='running');
 await a.$eval('#sendMessage',e=>e.scrollIntoView({block:'center'}));await a.click('#sendMessage');await a.select('#messageFrom',shared.people[0].id);await a.click('[data-message-preset="0"]');await a.click('#messageUrgent');await a.click('#messageForm button[type=submit]');
 await b.bringToFront();assert.equal(await a.evaluate(()=>viewer),'all');const start=Date.now();await b.waitForSelector('#displayMessageAck',{timeout:18000}).catch(async e=>{console.log({server,gets,puts,errors,b:await b.evaluate(()=>({hidden:document.hidden,display:$('#displayOverlay').className,syncCfg,messages:DB.messages})),a:await a.evaluate(()=>({dialog:$('#dlg').open,messages:DB.messages}))});throw e;});assert(Date.now()-start<16500);await b.waitForFunction(()=>chimes===1);
 await b.screenshot({path:'assets/pass18/display-1180.png'});
 await b.waitForFunction(()=>chimes===2,{timeout:32000});
 await b.click('#displayMessageAck');await b.waitForFunction(()=>!pendingMessages().length);await a.evaluate(async()=>{await syncPull();render();});assert.match(await a.$eval('#messagesCard',e=>e.textContent),/Seen · Family screen/);
 const stopped=await b.evaluate(()=>chimes);await b.evaluate(()=>{messageSoundAt=0;paintDisplay();});assert.equal(await b.evaluate(()=>chimes),stopped);
 // Race two sends against the same version and ensure browser-side reconciliation retries.
 await a.evaluate(()=>{DB.messages.push({id:'race-a',from:'Alex',text:'Leaving now',createdAt:new Date().toISOString(),kind:'note',urgent:false,seen:[]});pushMessageChange();});
 await b.evaluate(()=>{DB.messages.push({id:'race-b',from:'Jordan',text:'On my way home',createdAt:new Date().toISOString(),kind:'note',urgent:false,seen:[]});pushMessageChange();});
 await new Promise(r=>setTimeout(r,3000));assert(server.doc.messages.some(m=>m.id==='race-a'));assert(server.doc.messages.some(m=>m.id==='race-b'));
 await a.evaluate(async()=>{await syncPull();render();});const note=await a.$eval('#messageNotes',e=>e.textContent);await a.waitForFunction(t=>document.querySelector('#messageNotes').textContent!==t,{timeout:12000},note);
 const old=await profile(true);
 for(const [w,h]of [[1180,820],[834,1112]]){
  for(const [p,name]of [[old,'before'],[a,'after']]){await p.setViewport({width:w,height:h});await p.evaluate(()=>{window.scrollTo(0,0);});await new Promise(r=>setTimeout(r,1200));await p.screenshot({path:`assets/pass18/${name}-${w}x${h}.png`});if(name==='after'){await p.$eval('#messagesCard',e=>{e.querySelector('details').open=true;e.scrollIntoView({block:'center'});});await p.screenshot({path:`assets/pass18/messages-${w}x${h}.png`});}assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
 }
 await a.$eval('#sendMessage',e=>e.scrollIntoView({block:'center'}));await a.click('#sendMessage');await a.screenshot({path:'assets/pass18/composer-834.png'});assert.equal(await a.$eval('#messageText',e=>e.maxLength),140);await a.select('#messageKind','note');assert(await a.$eval('#messageUrgentRow',e=>getComputedStyle(e).display==='none'));await a.evaluate(()=>closeDlg());
 await b.evaluate(()=>{DB.messages.push({id:'gate',from:'Alex',text:'Come downstairs',kind:'announce',createdAt:new Date().toISOString(),seen:[]});DB.license.unlocked=false;DB.license.trialStart='2020-01-01';paintDisplay();});assert(await b.$eval('#lockOverlay',e=>e.classList.contains('show')));
 assert.deepEqual(errors,[]);writeFileSync('assets/pass18/verification.json',JSON.stringify({migration:true,twoProfileFastPoll:true,urgentRechime:true,acknowledgmentSync:true,chimeStops:true,conflictingSendsPreserved:true,notesRotate:true,gateWins:true,senderDoesNotChangeViewer:true,textLimit:140,noOverflow:[1180,834],pageErrors:errors,gets,puts,transport:'isolated in-memory versioned Family Sync API mock; no production writes'},null,2));console.log(readFileSync('assets/pass18/verification.json','utf8'));
}finally{await browser.close();}
