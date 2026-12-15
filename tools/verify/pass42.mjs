/* MotherBoard Pass 42 verification.
   Parts: baseline guards, isolated fictional records, controlled time, geometry and real controls.
   Run: serve the exact tree on loopback 8142, then node tools/verify/pass42.mjs.
   Invariants: no outside requests sent, no real family data, task-owned headless browser only. */
import {normalizePass47File,normalizePass47App} from './pass47-guards.mjs';
import {normalizePass45Landing} from './pass45-guards.mjs';

import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
const ROOT=new URL('../../',import.meta.url),BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8142',HEAD='04db89e2e0d310dd94f33617f165c9cb41259a30';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass42-evidence',DAY='2026-12-10',TIME='2026-12-10T16:00:00Z',SETTLE_MS=150;
const report={passed:0,checks:[],measurements:[],pageErrors:[],blocked:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
/* Count meaningful groups while retaining the first failure. */
function check(name,fn){fn();report.passed++;report.checks.push(name);}
const current=readFileSync(new URL('app/index.html',ROOT),'utf8'),prior=execFileSync('git',['show',HEAD+':app/index.html'],{encoding:'utf8'});
/* Extract exact bounded regions without printing sensitive source. */
function block(text,start,end){const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,start);return text.slice(a,b);}
check('Protected access, payment, storage, sync and archive source unchanged',()=>{
 for(const [start,end] of [['    /* Grouped unlock entry only.','    /* Show remaining trial time'],['    /* Approved Pass 14 routes.','    let lockVisTimer=null;'],['function seedData(){','    /* ==============='],['function migrate(','    /* ===============']])assert.equal(block(normalizePass47App(current),start,end),block(prior,start,end));
 for(const regex of [/const CODE_DIGESTS=\{[\s\S]*?\};/,/const CODE_SALT='[^']*'/])assert.equal(current.match(regex)?.[0],prior.match(regex)?.[0]);
 for(const file of ['wright-board-founders-edition.html','board-sync.js','index.html','start/index.html','help/index.html','roadmap/index.html']){
  try{assert.equal(file==='index.html'?normalizePass45Landing(readFileSync(new URL(file,ROOT),'utf8')):normalizePass47File(readFileSync(new URL(file,ROOT),'utf8'),file),execFileSync('git',['show',HEAD+':'+file],{encoding:'utf8',stdio:['ignore','pipe','ignore']}));}catch(e){if(file==='board-sync.js'&&e.code==='ENOENT')continue;throw e;}
 }
});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Create an isolated browser with a controllable local clock and interception before navigation. */
async function profile(){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.setViewport({width:1180,height:820,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await page.evaluateOnNewDocument(time=>{window.fixtureTime=time;const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[window.fixtureTime]));}static now(){return new RealDate(window.fixtureTime).getTime();}};},TIME);
 page.on('pageerror',e=>report.pageErrors.push(e.message));await page.setRequestInterception(true);
 page.on('request',r=>{const u=new URL(r.url());if(u.origin===BASE||['data:','blob:'].includes(u.protocol))return r.continue();report.blocked.push(u.origin+u.pathname);return r.respond({status:200,contentType:'application/json',body:'{}'});});
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return page;
}
/* Use the app's existing migration and save path; no production services or credentials exist here. */
async function seed(page,data,theme='light'){
 await page.evaluate(({data,theme})=>{DB=migrate(structuredClone(data));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';view='board';boardArranging=false;lastTouch=Date.now();save();render();scrollTo(0,0);},{data,theme});await settle(page);
}
/* Await local fonts and responsive observers before measuring. */
async function settle(page){await page.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,SETTLE_MS));}
/* Measure scroll boundaries, actual grid fill, nav targets and the smallest rendered type. */
async function geometry(page,name){
 await settle(page);
 const m=await page.evaluate(()=>{
  const rect=el=>el.getBoundingClientRect().toJSON(),grid=document.querySelector('.boardgrid'),nav=rect(document.querySelector('#bottomRibbon'));
  const cards=[...grid.children].map(c=>({id:c.dataset.boardCard,...rect(c),client:c.clientHeight,scroll:c.scrollHeight,overflowY:getComputedStyle(c).overflowY,horizontal:c.scrollWidth-c.clientWidth,cue:c.dataset.scrollable}));
  const fonts=[...document.querySelectorAll('#app *,#tabs *')].filter(el=>el.checkVisibility()&&[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(el=>parseFloat(getComputedStyle(el).fontSize));
  return {width:innerWidth,height:innerHeight,vertical:Math.max(0,document.documentElement.scrollHeight-innerHeight),horizontal:Math.max(0,document.documentElement.scrollWidth-innerWidth),nav,grid:rect(grid),cards,minFont:Math.min(...fonts),navTargets:[...document.querySelectorAll('#tabs button')].map(rect),footer:document.querySelector('.board-footer')?rect(document.querySelector('.board-footer')):null};
 });report.measurements.push({name,...m});return m;
}
/* Save scale-one viewport evidence without altering product geometry. */
async function shot(page,name){await settle(page);await page.screenshot({path:OUT+'/'+name+'.png'});}
/* Assert actual one-screen geometry; page overflow is never hidden to force this result. */
/* Pass 45: the ribbon owns the former footer; all tablet cards remain independently reachable. */
function tablet(m){assert.equal(m.vertical,0);assert.equal(m.horizontal,0);assert(m.nav.bottom<=m.height);assert(m.nav.top>=0);assert(m.navTargets.every(t=>t.width>=44&&t.height>=44));assert(m.cards.every(c=>c.horizontal<=1),'No sideways card scroll');assert(m.cards.filter(c=>c.scroll>c.client+1).every(c=>c.cue==='true'),'Overflowing cards show a scroll cue');assert(m.cards.every(c=>c.bottom<=m.grid.bottom+1&&c.top>=m.grid.top-1));assert(Math.abs(Math.max(...m.cards.map(c=>c.bottom))-m.grid.bottom)<2);assert(Math.abs(m.cards.at(-1).right-m.grid.right)<2,'Last row fills its width');assert.equal(m.footer,null);assert(m.grid.bottom<=m.nav.top);}

try{
 const page=await profile();
 const fixture=await page.evaluate(()=>{const d=seedData();d.license.unlocked=true;d.settings.setupDismissed=true;d.settings.appearance='light';d.settings.householdName='Juniper household';d.settings.calFeeds=[];d.people.forEach(p=>delete p.avatar);d.events=[{id:'next',title:'Library workshop',date:'2026-12-10',time:'10:45',person:d.people[2].id,mins:60},{id:'later',title:'Evening reading',date:'2026-12-10',time:'18:30',person:''}];d.chores=[{id:'c1',title:'Set the table',people:[d.people[2].id,d.people[3].id],mode:'each',coins:2,date:'',done:{'2026-12-10':{[d.people[2].id]:true}}},{id:'c2',title:'Tidy together',people:[d.people[2].id,d.people[3].id],mode:'together',coins:2,date:'',done:{'2026-12-10':{all:true}}},{id:'c3',title:'Water the plant',people:[],mode:'together',coins:0,date:'',done:{}}];return d;});
 writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
 const tall=structuredClone(fixture);tall.meds=Array.from({length:30},(_,i)=>({id:'med'+i,name:'Fictional supply '+i+' with a long reminder to keep the label readable',person:fixture.people[2].id,stock:1,reorderAt:5}));
 tall.lists.push({id:'long-list',name:'Pantry use soon',template:'usesoon',items:Array.from({length:20},(_,i)=>({id:'i'+i,text:'Fictional pantry item '+i+' '+('long words '.repeat(12)),useBy:DAY,done:false}))});
 tall.events=Array.from({length:20},(_,i)=>({...fixture.events[0],id:'e'+i,title:'Fictional event '+i+' '+('a long complete title '.repeat(10))}));
 tall.vision.mission='A long family mission. '.repeat(80);tall.settings.weatherFallback='A detailed fictional weather note. '.repeat(80);
 const empty=structuredClone(fixture);for(const key of ['people','chores','events','routines','duties','meds','messages','lists','handover','ledger','feelings'])empty[key]=[];empty.vision={...empty.vision,targets:[],cards:[],mission:'',statement:'',cleared:true};
 const hidden=structuredClone(fixture);hidden.settings.displayCards={clock:false,focus:false,vision:false,weather:false,feelings:false,duties:false,handover:false,coins:false};
 const ordered=structuredClone(fixture);ordered.settings.cardOrder=['responsibilities','calendar','pulse','clock','messages'];
 for(const [name,data] of Object.entries({normal:fixture,tall,empty,hidden,ordered}))for(const [width,height]of [[1180,820],[834,1112]]){
  await page.setViewport({width,height});await seed(page,data);const m=await geometry(page,name+'-'+width);check('Tablet '+name+' '+width,()=>tablet(m));
  if(name==='hidden')check('Saved hidden preferences '+width,()=>{assert(!m.cards.some(c=>['clock','vision','focus'].includes(c.id)));});
  if(name==='ordered')check('Saved custom order '+width,()=>assert.deepEqual(m.cards.slice(0,3).map(c=>c.id),ordered.settings.cardOrder.filter(id=>!['clock','responsibilities','sync'].includes(id))));
  if(name==='tall'){
   assert(m.cards.some(c=>c.id==='medication'),'Low-stock tall card is real');
   await page.focus('[data-board-card="medication"]');const scroll=await page.evaluate(()=>{const c=[...document.querySelector('.boardgrid').children].find(c=>c.dataset.boardCard==='medication');c.scrollTop=Math.min(40,(c.scrollHeight-c.clientHeight)/2);return {id:c.dataset.boardCard,top:c.scrollTop,height:c.clientHeight,scroll:c.scrollHeight};});check('In-card scroll moves '+width,()=>{assert(scroll.top>0);assert(scroll.scroll>scroll.height);});await page.keyboard.press('PageDown');await page.waitForFunction(start=>document.querySelector('[data-board-card="medication"]').scrollTop>start,{timeout:3000},scroll.top);assert(await page.$eval('[data-board-card="medication"]',(e,start)=>e.scrollTop>start,scroll.top));check('Keyboard scroll moves tall card '+width,()=>{});await shot(page,'board-tall-'+width+'x'+height);
  }else if(name==='normal'||name==='empty')await shot(page,'board-'+name+'-'+width+'x'+height);
 }
 for(const [width,height]of [[390,844],[360,800],[1280,900],[1440,900]]){
  await page.setViewport({width,height});await seed(page,fixture);const m=await geometry(page,'normal-'+width);
  check('Phone or wall geometry '+width,()=>{assert.equal(m.horizontal,0);assert(m.navTargets.every(t=>t.width>=44&&t.height>=44));if(width<760){assert(m.vertical>0);assert(m.minFont>=12);}});
  if(width<760){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));const last=await page.$eval('[data-board-card="messages"]',e=>e.getBoundingClientRect().bottom),top=await page.$eval('#tabs',e=>e.getBoundingClientRect().top);check('Phone last card reachable '+width,()=>assert(last<top));await page.evaluate(()=>scrollTo(0,0));}
  await shot(page,'board-normal-'+width+'x'+height);
 }
 await page.setViewport({width:1180,height:820});await seed(page,fixture,'dark');tablet(await geometry(page,'dark-1180'));await shot(page,'board-dark-1180x820');
 await seed(page,fixture);
 const next=await page.$eval('#boardNextUp',el=>({state:el.firstChild.dataset.nextState,text:el.textContent}));
 check('Next Up exact upcoming and real owner/time',()=>{assert.equal(next.state,'upcoming');assert(next.text.includes('45min to start'));assert(next.text.includes('10:45 AM'));assert(next.text.includes(fixture.people[2].name));assert(!/leave|travel|drive/i.test(next.text));});await shot(page,'next-upcoming');
 const newFonts=await page.$$eval('#boardNextUp *, .chore-counter *',els=>els.filter(e=>e.checkVisibility()&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)));check('New summary text keeps Pass 46 twelve-pixel supporting floor',()=>assert(newFonts.every(n=>n>=12)));
 await page.evaluate(()=>{DB.events=[{id:'far',title:'Fictional evening plan',date:todayStr(),time:'18:30'}];refreshBoardClock();});assert.match(await page.$eval('.next-count',e=>e.textContent),/8h 30m/);tablet(await geometry(page,'far-next-up'));check('Far start is honest hours and minutes',()=>{});
 await seed(page,fixture);
 await page.evaluate(()=>{DB.people[2].avatar='/assets/avatar-maya.webp';refreshBoardClock();});assert.equal(await page.$('#boardNextUp img'),null);check('Next Up always uses initials, never member photos',()=>{});
 await page.evaluate(()=>{fixtureTime='2026-12-10T16:01:00Z';});
 await page.waitForFunction(()=>document.querySelector('.next-count')?.textContent.includes('44min to start'),{timeout:32000});check('Production thirty-second rhythm refreshes countdown',()=>{});
 await page.evaluate(()=>{DB.events=[];DB.settings.calFeeds=[{id:'fixture-feed',name:'Community calendar',person:DB.people[2].id}];feedCache['fixture-feed']=[{title:'Fictional art hour',location:'Community hall',date:todayStr(),time:'11:30',allDay:false,spanDays:1,rrule:''}];refreshBoardClock();});
 const feedText=await page.$eval('#boardNextUp',e=>e.textContent);check('Real connected event place, owner and AM/PM',()=>{assert(feedText.includes('Community hall'));assert(feedText.includes('11:30 AM'));assert(feedText.includes(fixture.people[2].name));});
 await page.evaluate(()=>{DB.settings.calFeeds=[];});await seed(page,fixture);
 await page.evaluate(()=>{fixtureTime='2026-12-10T17:00:00Z';refreshBoardClock();});check('Explicit duration supports in progress',()=>{});assert.equal(await page.$eval('[data-next-state]',e=>e.dataset.nextState),'progress');await shot(page,'next-progress');
 await page.evaluate(()=>{delete DB.events[0].mins;fixtureTime='2026-12-10T16:50:00Z';refreshBoardClock();});assert.equal(await page.$eval('[data-next-state]',e=>e.dataset.nextState),'started');check('No duration uses just started, never late',()=>{});
 await page.evaluate(()=>{DB.events=[{id:'all',title:'Fictional quiet day',date:todayStr(),allDay:true}];refreshBoardClock();});check('All day truthful',()=>{});assert.match(await page.$eval('#boardNextUp',e=>e.textContent),/All day/);
 await page.evaluate(()=>{DB.events=[{id:'untimed',title:'Fictional plan',date:todayStr(),time:''}];refreshBoardClock();});assert.match(await page.$eval('#boardNextUp',e=>e.textContent),/Any time today/);check('Legacy untimed never called all day',()=>{});
 await page.evaluate(()=>{DB.events=[];refreshBoardClock();});assert.equal(await page.$eval('[data-next-state]',e=>e.dataset.nextState),'empty');await shot(page,'next-empty');check('Empty has no invented event',()=>{});
 for(const [hour,label]of [[9,'Good morning'],[14,'Good afternoon'],[20,'Good evening']]){await page.evaluate(hour=>{fixtureTime='2026-12-10T'+String(hour+6).padStart(2,'0')+':00:00Z';if(hour===20)fixtureTime='2026-12-11T02:00:00Z';refreshBoardClock();},hour);assert.equal(await page.$eval('#boardGreeting',e=>e.textContent),label);check('Local greeting '+label,()=>{});}
 await page.evaluate(time=>fixtureTime=time,TIME);await seed(page,fixture);
 const counts=await page.$$eval('[data-counter-owner]',els=>els.map(e=>({id:e.dataset.counterOwner,count:e.querySelector('b').textContent,text:e.textContent,height:e.getBoundingClientRect().height})));
 check('Counter exact people, shared work and Anyone',()=>{assert.equal(counts.find(c=>c.id===fixture.people[2].id).count,'2/2');assert.equal(counts.find(c=>c.id===fixture.people[3].id).count,'1/2');assert.equal(counts.find(c=>c.id==='').count,'0/1');assert(counts.filter(c=>![fixture.people[2].id,fixture.people[3].id,''].includes(c.id)).every(c=>c.count==='–'&&c.text.includes('No chores today')));assert(counts.every(c=>c.height>=44));});
 check('Pulse counts include same unassigned work without shared double count',()=>{});assert.match(await page.$eval('[data-board-card="pulse"]',e=>e.textContent),/2 of 4 responsibilities done today/);assert.equal(await page.$eval('.pulse .ringpct',e=>e.textContent),'50%');
 await page.$eval('[data-counter-owner]',e=>e.scrollIntoView({block:'nearest'}));await page.click('[data-counter-owner]');assert.equal(await page.evaluate(()=>view),'person');await page.click('#personBack');assert.equal(await page.evaluate(()=>view),'board');check('Counter opens the real person day and Back restores Board',()=>{});
 for(const tab of ['calendar','coins','more','board']){await page.click('#tabs [data-tab="'+tab+'"]');assert.equal(await page.evaluate(()=>view),tab);if(tab==='board')tablet(await geometry(page,'return-board'));else assert.equal(await page.$('.screen-board'),null);check('Switch '+tab,()=>{});}
 const legacy=structuredClone(fixture);delete legacy.settings.cardOrder;legacy.settings.displayCards={vision:false};await seed(page,legacy);assert(await page.$('#boardClockTime'));assert(await page.$('[data-board-card="focus"]'));assert.equal(await page.$('[data-board-card="vision"]'),null);tablet(await geometry(page,'legacy-merge'));check('Old saved display preferences and order merge safely',()=>{});await seed(page,fixture);
 await page.click('#tabs [data-tab="more"]');await page.click('[data-more-go="settings"]');await page.evaluate(()=>{settingsOpen.display=true;render();});await page.$eval('#arrangeCards',e=>e.scrollIntoView());await page.click('#arrangeCards');assert(await page.$('.arranging'));assert.equal(await page.$('.screen-board'),null);const old=await page.$$eval('.boardgrid>[data-board-card]',els=>els.map(e=>e.dataset.boardCard));await page.click('.boardgrid>[data-board-card]:first-child [data-move-later]');await page.click('#arrangeDone');let order=await page.$$eval('.boardgrid>[data-board-card]',els=>els.map(e=>e.dataset.boardCard));assert.equal((await page.evaluate(()=>DB.settings.cardOrder))[1],old[0]);assert.deepEqual(order,(await page.evaluate(()=>boardCardOrder())).filter(id=>order.includes(id)));tablet(await geometry(page,'arrange-done'));await page.reload({waitUntil:'networkidle0'});await settle(page);assert.deepEqual(await page.$$eval('.boardgrid>[data-board-card]',els=>els.map(e=>e.dataset.boardCard)),order);tablet(await geometry(page,'arrange-reload'));check('Arrange move persists, Done and reload fit',()=>{});
 await page.evaluate(()=>{view='settings';settingsOpen.display=true;render();});await page.$eval('#resetCardOrder',e=>e.scrollIntoView());await page.click('#resetCardOrder');await page.click('#tabs [data-tab="board"]');assert.deepEqual(await page.$$eval('.boardgrid>[data-board-card]',els=>els.map(e=>e.dataset.boardCard)),old.filter(id=>!['clock','responsibilities','sync'].includes(id)));assert(await page.evaluate(()=>JSON.stringify(boardCardOrder())===JSON.stringify(defaultBoardCardOrder())));tablet(await geometry(page,'reset'));check('Reset restores original visible order',()=>{});
 for(const [width,height]of [[834,1112],[390,844],[1180,820],[1440,900],[1180,820]]){await page.setViewport({width,height});const m=await geometry(page,'resize-'+width);if(width>=760)tablet(m);else assert.equal(await page.$('.screen-board'),null);}check('Orientation and breakpoint resize restore flow',()=>{});
 check('Six tabs and zero page errors or outside requests sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.equal(report.externalRequestsSent,0);});assert.deepEqual(await page.$$eval('#tabs button',els=>els.map(e=>e.dataset.tab)),['board','calendar','chores','meals','coins','more']);
 report.result='PASS';
}catch(e){report.result='FAIL';report.failure=e.stack;throw e;}finally{writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,failure:report.failure,pageErrors:report.pageErrors}));await browser.close();}
