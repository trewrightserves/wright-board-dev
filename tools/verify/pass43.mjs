/* MotherBoard Pass 43 local verification.
   Parts: exact protected-source proof, fictional records, controlled clock, real controls and geometry.
   Run: serve the exact working tree on loopback 8143; node tools/verify/pass43.mjs.
   Invariants: outside browser requests intercepted, zero sent, no production family data or payment entry. */
import {normalizePass47File} from './pass47-guards.mjs';
import {normalizePass45Landing} from './pass45-guards.mjs';

import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';
import {normalizePass43App,normalizePass43Release} from './pass43-guards.mjs';
import {normalizePass44App} from './pass44-guards.mjs';
import {normalizePass41bApp} from './pass41b-guards.mjs';
const ROOT=new URL('../../',import.meta.url),BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8143',HEAD='79c983bb9cbf869dcaf724a583b7e986bb32e6c5';
const WORK=process.env.MB_VERIFY_WORK||'/Users/trewright/pass43-work',OUT=WORK+'/screenshots',DAY='2026-12-10',TIME='2026-12-10T16:00:00Z',SETTLE_MS=180;
const TABLETS=[[1180,820],[834,1112]],PHONES=[[390,844],[360,800]];
const report={result:'RUNNING',passed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],blocked:[],localFailures:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});mkdirSync(WORK+'/logs',{recursive:true});
/* Hash sensitive regions without printing their values, including on assertion failure. */
const sha=text=>createHash('sha256').update(text).digest('hex');
/* Count assertions only after the complete meaningful group succeeds. */
function check(name,fn){fn();report.passed++;report.checks.push(name);}
/* Extract a required exact region with fail-closed markers. */
function block(text,start,end){const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,start);return text.slice(a,b);}
const current=normalizePass44App(readFileSync(new URL('app/index.html',ROOT),'utf8')) /* Pass 44 hash-pinned regions restored before Pass 43 proofs. */,prior=execFileSync('git',['show',HEAD+':app/index.html'],{encoding:'utf8'});
check('Required HEAD and exact protected regions, no secret values logged',()=>{
 assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),'403fa77c8066d4a29f8cf93fcf731b5ada4fffe7'); /* Pass 44: baseline moved to the Pass 43 commit; HEAD still names the Pass 42 prior. */
 for(const [start,end]of [['    /* Grouped unlock entry only.','    /* Show remaining trial time'],['    /* Approved Pass 14 routes.','    let lockVisTimer=null;'],['function seedData(){','    /* ==============='],['function migrate(','    /* ==============='],['    function redeemDialog(','    /* Append an opposite delta'],['    function reverseCoinDialog(','    /* Return behavior'],['function wireCoins(app){','    /* =============== MEALS']])assert(sha(block(current,start,end))===sha(block(prior,start,end)),'Protected region equality: '+start);
 for(const regex of [/const CODE_DIGESTS=\{[\s\S]*?\};/,/const CODE_SALT='[^']*'/])assert(sha(current.match(regex)?.[0]||'')===sha(prior.match(regex)?.[0]||''),'Access bytes unchanged');
 for(const file of ['index.html','start/index.html','help/index.html','roadmap/index.html','wright-board-founders-edition.html','favicon.svg','favicon.ico','assets/motherboard-b-emblem.svg','assets/motherboard-b-nav.svg'])assert(sha(file==='index.html'?normalizePass45Landing(readFileSync(new URL(file,ROOT),'utf8')):normalizePass47File(readFileSync(new URL(file,ROOT)),file))===sha(execFileSync('git',['show',HEAD+':'+file])),'Unchanged surface '+file);
});
check('Exact bounded historical normalization preserves every other app token',()=>{
 normalizePass41bApp(current);normalizePass43App(current);
 assert.throws(()=>normalizePass43App(current.replace('const COIN_JAR_VISUAL_CAP=100','const COIN_JAR_VISUAL_CAP=101')));
 assert.equal(normalizePass43Release(readFileSync(new URL('whats-new/index.html',ROOT),'utf8')),execFileSync('git',['show',HEAD+':whats-new/index.html'],{encoding:'utf8'}));
});
check('Local font hashes and OFL 1.1 license',()=>{
 for(const [file,hash]of [['DMSans.ttf','8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d'],['DMSans-Italic.ttf','22259c0cc8237221b80f44c76ba8d36e6bce3cda72779f5b2773643d499720ae'],['OFL.txt','9af36190332437f5ecd09974de43c1f7c77a310a996cdd8ceb25628b458840e1']])assert.equal(sha(readFileSync(new URL('assets/fonts/dm-sans/'+file,ROOT))),hash);
 assert(readFileSync(new URL('assets/fonts/dm-sans/OFL.txt',ROOT),'utf8').includes('SIL OPEN FONT LICENSE Version 1.1'));assert(!/fonts\.googleapis|fonts\.gstatic/.test(current));
});
check('Actual candidate PNG alpha has transparent corners',()=>{
 const result=JSON.parse(execFileSync('/Users/trewright/pass43-work/.venv/bin/python',['-c',"import json;from PIL import Image;from pathlib import Path;print(json.dumps([{'file':p.name,'mode':(i:=Image.open(p)).mode,'range':i.getchannel('A').getextrema(),'corners':[i.getpixel(x)[3] for x in [(0,0),(i.width-1,0),(0,i.height-1),(i.width-1,i.height-1)]]} for p in Path('/Users/trewright/pass43-work/logo').glob('*.png')]))"],{encoding:'utf8'}));
 assert.equal(result.length,4);for(const item of result){assert.equal(item.mode,'RGBA');assert.deepEqual(item.range,[0,255]);assert.deepEqual(item.corners,[0,0,0,0]);}report.logoAlpha=result;
});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Fresh isolated browser with interception installed before any navigation and a device-local fixed time. */
async function profile(){
 const context=await browser.createBrowserContext(),page=await context.newPage();await page.setViewport({width:1180,height:820,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};},TIME);
 page.on('pageerror',e=>report.pageErrors.push(e.message));page.on('response',r=>{if(r.url().startsWith(BASE+'/')&&r.status()>=400)report.localFailures.push(r.url());});await page.setRequestInterception(true);
 page.on('request',r=>{const u=new URL(r.url());if(u.origin===BASE||['data:','blob:'].includes(u.protocol))return r.continue();report.blocked.push(u.origin+u.pathname);return r.respond({status:200,contentType:'application/json',body:'{}'});});
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return page;
}
/* Install fictional data with the existing read migration and rendering, leaving sync unconfigured. */
async function seed(page,data,route='coins',theme='light'){
 await page.evaluate(({data,route,theme})=>{DB=migrate(structuredClone(data));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';justMe=false;view=route;boardArranging=false;pinUnlocked=false;lastTouch=Date.now();selectedPersonId=DB.people.find(p=>p.id==='iris')?.id||DB.people[0]?.id||'';personReturnState=null;save();render();scrollTo(0,0);},{data,route,theme});await settle(page);
}
/* Await the actual local font faces before any metric assertion or screenshot. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.load('italic 400 16px "DM Sans"');await document.fonts.ready;});await new Promise(r=>setTimeout(r,SETTLE_MS));}
/* Capture actual viewport and internal scroll metrics without injecting styles into the product. */
async function geometry(page,name,bounded=true){
 await settle(page);const m=await page.evaluate(()=>{
  const box=el=>el.getBoundingClientRect().toJSON();return {width:innerWidth,height:innerHeight,vertical:Math.max(0,document.documentElement.scrollHeight-innerHeight),horizontal:Math.max(0,document.documentElement.scrollWidth-innerWidth),nav:box(document.querySelector('#tabs')),tabs:[...document.querySelectorAll('#tabs button')].map(el=>({id:el.dataset.tab,...box(el)})),cards:[...document.querySelectorAll('.detail-scroll')].map(el=>({label:el.getAttribute('aria-label'),...box(el),scroll:el.scrollHeight,client:el.clientHeight,horizontal:el.scrollWidth-el.clientWidth,overflow:getComputedStyle(el).overflowY,tabIndex:el.tabIndex})),fonts:[...document.fonts].filter(f=>f.family.includes('DM Sans')).map(f=>({style:f.style,status:f.status})),bodyFont:getComputedStyle(document.body).fontFamily};
 });report.measurements.push({name,...m});
 check(name+' actual geometry and local fonts',()=>{
  assert.equal(m.horizontal,0,name+' horizontal');if(bounded){assert.equal(m.vertical,0,name+' vertical');assert(m.cards.every(c=>c.bottom<m.nav.top&&c.horizontal<=1&&c.overflow==='auto'&&c.tabIndex===0),name+' bounded card scroll');}
  assert(m.nav.bottom<=m.height);assert(m.tabs.every(t=>t.width>=44&&t.height>=44));assert.deepEqual(m.tabs.map(t=>t.id),['board','calendar','chores','meals','coins','more']);assert(m.bodyFont.startsWith('"DM Sans"'));assert(m.fonts.length===2&&m.fonts.every(f=>f.status==='loaded'));
 });return m;
}
/* Scale-one evidence is saved after all font swaps have completed. */
async function shot(page,name){await page.screenshot({path:OUT+'/'+name+'.png'});report.screenshots.push(name+'.png');}
try{
 const page=await profile();
 const fixture=await page.evaluate(()=>{
  const d=seedData();d.license.unlocked=true;d.settings.setupDismissed=true;d.settings.calFeeds=[];d.settings.householdName='Fictional Juniper family';
  d.people=[{id:'adult',name:'Robin',role:'parent',color:'#5f7f52',pinnedReward:'',avatar:''},{id:'iris',name:'Iris',role:'child',color:'#b85c7e',pinnedReward:'book',avatar:'/assets/avatar-maya.webp'},{id:'leo',name:'Leo',role:'child',color:'#5b84ad',pinnedReward:'',avatar:''},{id:'pet',name:'Fern',role:'pet',color:'#b08d3e',avatar:''}];
  d.rewards=[{id:'book',name:'Choose a new book',cost:30},{id:'outing',name:'Pick a family outing',cost:160}];
  d.ledger=[{id:'earned',person:'iris',delta:135,reason:'Fictional earned coins',date:'2026-12-10'},{id:'negative',person:'leo',delta:-7,reason:'Fictional correcting balance',date:'2026-12-10'}];
  d.chores=[{id:'i',title:'Iris waters seedlings',people:['iris'],mode:'each',coins:2,days:[],date:'',anytime:false,done:{'2026-12-10':{iris:true}}},{id:'l',title:'Leo sorts books',people:['leo'],mode:'each',coins:3,days:[],date:'',done:{}},{id:'shared',title:'Set the table together',people:['iris','leo'],mode:'together',coins:2,date:'',done:{}},{id:'anyone',title:'Shared kitchen tidy',people:[],mode:'together',coins:0,date:'',done:{}},{id:'anytime',title:'Iris optional craft tidy',people:['iris'],mode:'each',coins:1,date:'',anytime:true,done:{}},{id:'future',title:'Future private job',people:['leo'],mode:'each',coins:5,date:'2026-12-12',done:{}}];
  d.routines=[{id:'ri',name:'Iris morning',person:'iris',repeat:'daily',days:[],paused:false,steps:[{text:'Iris breakfast'},{text:'Iris bag'}],log:{'2026-12-10':[true,false]}},{id:'rl',name:'Leo evening',person:'leo',repeat:'daily',days:[],paused:false,steps:[{text:'Leo reading'}],log:{}}];
  d.events=[{id:'ei',title:'Iris art lesson',person:'iris',date:'2026-12-10',time:'11:00',mins:60},{id:'el',title:'Leo music lesson',person:'leo',date:'2026-12-10',time:'15:00'},{id:'es',title:'Family walk',person:'',date:'2026-12-10',time:''},{id:'em',title:'Shared library visit',person:'iris',people:['iris','leo'],date:'2026-12-10',time:'17:00'}];
  for(const key of ['meds','messages','duties','handover','feelings'])d[key]=[];return d;
 });
 writeFileSync(WORK+'/logs/fixture.json',JSON.stringify(fixture,null,2));
 const tall=structuredClone(fixture);for(const key of ['chores','events','routines','rewards','ledger'])tall[key]=Array.from({length:45},(_,i)=>({...structuredClone(fixture[key][i%fixture[key].length]),id:key+i,...(key==='ledger'?{delta:1}:{}),...(key==='rewards'?{name:'Fictional reward '+i+' '+('a long complete label '.repeat(12))}:{}),...(key==='events'?{title:'Fictional plan '+i+' '+('a long complete title '.repeat(12))}:{}),...(key==='chores'?{title:'Fictional responsibility '+i+' '+('a long complete title '.repeat(12))}:{}),...(key==='routines'?{name:'Fictional routine '+i+' '+('a long complete title '.repeat(12))}:{})}));
 const empty=structuredClone(fixture);for(const key of ['chores','events','routines','rewards','ledger'])empty[key]=[];empty.people=structuredClone(fixture.people.filter(p=>p.id==='iris'));empty.people[0].pinnedReward='';
 for(const route of ['coins','person'])for(const [name,data]of Object.entries({normal:fixture,tall,empty}))for(const [width,height]of [...TABLETS,...PHONES]){
  await page.setViewport({width,height,deviceScaleFactor:1});await seed(page,data,route);const label=(route==='coins'?'rewards':'person')+'-'+name+'-light-'+width+'x'+height;
  const m=await geometry(page,label,width>=760);await shot(page,label);
  if(width>=760&&name==='tall'){check(label+' actual internal scrolling',()=>assert(m.cards.some(c=>c.scroll>c.client+10)));const moves=await page.$$eval('.detail-scroll',els=>els.filter(e=>e.scrollHeight>e.clientHeight+10).map(e=>{e.focus({preventScroll:true});e.scrollTop=e.scrollHeight;const moved=e.scrollTop>0;e.scrollTop=0;return moved;}));assert(moves.every(Boolean));}
  if(width<760){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));check(label+' final content reachable',()=>{});const bottom=await page.$eval('.detail-shell',e=>e.getBoundingClientRect().bottom),nav=await page.$eval('#tabs',e=>e.getBoundingClientRect().top);assert(bottom<nav);}
 }
 for(const route of ['coins','person'])for(const [width,height]of [...TABLETS,[390,844]]){await page.setViewport({width,height,deviceScaleFactor:1});await seed(page,fixture,route,'dark');const name=route+'-normal-dark-'+width+'x'+height;await geometry(page,name,width>=760);await shot(page,name);}
 // Pair equality is checked against the exact pinned inline calculation, before trusting the helper's details.
 const original=block(prior.slice(prior.indexOf('/* ---- shared tallies')),'      const dow=new Date().getDay();','      const respTotal=');
 for(const data of [fixture,tall,empty]){await seed(page,data,'board');const proof=await page.evaluate(original=>{const old=new Function('DB','T',original+'return {pairs:duePairs,unique:[...dueUnique]};')(DB,todayStr());const shared=choreDueState(todayStr());return {old,next:{pairs:shared.pairs.map(({person,done})=>({person,done})),unique:[...shared.unique]},before:JSON.stringify(DB),after:(choreDueState(todayStr()),JSON.stringify(DB))};},original);check('Shared due helper matches pinned Board pairs/unique and is read-only '+data.chores.length,()=>{assert.deepEqual(proof.next,proof.old);assert.equal(proof.before,proof.after);});}
 for(const [name,data]of Object.entries({normal:fixture,tall,empty,hidden:{...fixture,settings:{...fixture.settings,displayCards:{clock:false,focus:false,vision:false}}},ordered:{...fixture,settings:{...fixture.settings,cardOrder:['responsibilities','calendar','pulse','clock']}}}))for(const [width,height]of TABLETS){await page.setViewport({width,height});await seed(page,data,'board');const m=await geometry(page,'board-'+name+'-'+width);assert(await page.$('.screen-board'));if(name==='normal')await shot(page,'board-light-'+width+'x'+height);}
 await seed(page,fixture);
 check('Canonical terracotta meets large-text contrast on cream, paper and dark pine',()=>{
  const luminance=hex=>{const c=hex.match(/[a-f\d]{2}/gi).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
  const ink=luminance('b37b52');report.terracottaContrast=Object.fromEntries(['f6f3ec','fffefa','131e1e'].map(bg=>{const ground=luminance(bg);return [bg,(Math.max(ink,ground)+.05)/(Math.min(ink,ground)+.05)];}));assert(Object.values(report.terracottaContrast).every(r=>r>=3));
 });
 assert.equal(await page.$eval('.rewards-title',e=>e.textContent),'Big wins start with little helpers.');assert.equal(await page.$eval('.rewards-title span',e=>getComputedStyle(e).color),'rgb(179, 123, 82)');assert(parseFloat(await page.$eval('.rewards-title span',e=>getComputedStyle(e).fontSize))>=24);
 const banks=await page.$$eval('[data-coin-person]',els=>els.map(e=>({id:e.dataset.coinPerson,balance:e.querySelector('.coinbal').textContent.trim(),visual:+e.querySelector('[data-visual-coins]').dataset.visualCoins,goal:!!e.querySelector('.bar'),photos:e.querySelectorAll('.avatar img').length})));
 check('Real owner banks, child-first, exact unbounded/negative/zero balances and capped illustration',()=>{assert.deepEqual(banks.map(b=>b.id),['iris','leo','adult']);assert.deepEqual(banks.map(b=>b.balance),['135 coins','-7 coins','0 coins']);assert.deepEqual(banks.map(b=>b.visual),[100,0,0]);assert.deepEqual(banks.map(b=>b.goal),[true,false,false]);assert(banks.every(b=>b.photos===0));});
 for(const [name,data]of Object.entries({noChild:{...fixture,people:fixture.people.filter(p=>p.role!=='child')},noPeople:{...fixture,people:[]},noRewards:{...fixture,rewards:[]},negativePinned:{...fixture,people:fixture.people.map(p=>({...p,pinnedReward:p.id==='leo'?'book':''}))}})){await seed(page,data);await geometry(page,name);if(name==='negativePinned')assert.equal(await page.$eval('[data-coin-person="leo"] .bar i',e=>e.style.width),'0%');if(name==='noRewards')assert.equal(await page.$('.bar'),null);if(name==='noPeople')assert.match(await page.$eval('.bank-grid',e=>e.textContent),/Add a family member/);check('Truthful '+name,()=>{});}
 await seed(page,fixture);await page.$eval('[data-redeem="iris:book"]',e=>e.scrollIntoView({block:'nearest'}));await page.click('[data-redeem="iris:book"]');assert.match(await page.$eval('#redeemMath',e=>e.textContent),/30 coins out of 135 coins/);await page.click('#coinCancel');assert.equal(await page.evaluate(()=>DB.ledger.length),2);check('Reward confirmation cancellation writes nothing',()=>{});
 await page.click('[data-redeem="iris:book"]');await page.evaluate(()=>{const button=document.querySelector('#coinBuy');button.click();button.click();});assert.equal(await page.evaluate(()=>DB.ledger.length),3);assert.equal(await page.evaluate(()=>balance('iris')),105);await page.evaluate(()=>document.querySelector('#celebrate').classList.remove('show'));check('Confirmation is single-write and exact cost',()=>{});
 await seed(page,fixture);await page.$eval('[data-redeem="iris:book"]',e=>e.scrollIntoView({block:'nearest'}));await page.click('[data-redeem="iris:book"]');await page.evaluate(()=>DB.rewards[0].cost=31);await page.click('#coinBuy');assert.equal(await page.evaluate(()=>DB.ledger.length),2);assert.match(await page.$eval('#redeemMath',e=>e.textContent),/31 coins/);await page.click('#coinCancel');check('Stale reward cost requires fresh confirmation',()=>{});
 await page.click('[data-redeem="iris:book"]');await page.evaluate(()=>DB.people=DB.people.filter(p=>p.id!=='iris'));await page.click('#coinBuy');assert.equal(await page.evaluate(()=>DB.ledger.length),2);assert.equal(await page.$eval('#dlg',e=>e.open),false);check('Removed person cannot redeem stale confirmation',()=>{});
 await seed(page,fixture);await page.evaluate(()=>{viewer='iris';render();});assert.equal(await page.$('#adjGive'),null);check('Child viewer has no parent adjustment controls',()=>{});
 await seed(page,fixture);await page.evaluate(async()=>{DB.settings.pinSalt='fictional-pin-salt';DB.settings.pinDigest=await pinDigestFor('2468','fictional-pin-salt');pinUnlocked=false;render();});await page.click('.parent-adjustments summary');await page.$eval('#adjGive',e=>e.scrollIntoView({block:'nearest'}));await page.click('#adjGive');assert.equal(await page.evaluate(()=>DB.ledger.length),2);assert(await page.$('.pinpad'));await page.evaluate(()=>closeDlg());check('Parent adjustment PIN gate preserves ledger before authorization',()=>{});
 // Return-state proof uses native keyboard activation and independent document/schedule scroll positions.
 await seed(page,fixture,'calendar');await page.evaluate(()=>{calMode='day';calSel='2026-12-09';calCursor='2026-12';calPersonFilter='leo';weekStart='2026-12-06';render();const el=document.querySelector('.day-scroll');el.scrollTop=380;el.scrollLeft=75;scrollTo(0,170);document.querySelector('[data-person-open="iris"]').focus({preventScroll:true});});
 const before=await page.evaluate(()=>({mode:calMode,date:calSel,cursor:calCursor,filter:calPersonFilter,week:weekStart,viewer,top:scrollY,dayTop:$('.day-scroll').scrollTop,dayLeft:$('.day-scroll').scrollLeft,stored:localStorage.getItem('wb-founders-v1')}));
 assert(await page.$eval('[data-person-open="iris"]',e=>e.getBoundingClientRect().height>=44));await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>view),'person');assert.equal(await page.$eval('#tabs .on',e=>e.dataset.tab),'calendar');
 let text=await page.$eval('.person-shell',e=>e.textContent);assert(text.includes('Iris morning')&&text.includes('Iris art lesson')&&text.includes('Shared · Whole family')&&text.includes('Family walk')&&text.includes('135 coins')&&text.includes('Anytime')&&!text.includes('Leo evening')&&!text.includes('Leo music lesson')&&!text.includes('Leo sorts books'));assert.equal(await page.$('.person-shell .avatar img'),null); /* Pass 44 jar art is allowed; avatar photos still are not. */assert(text.includes('1 of 2 steps done'));assert.equal(await page.$eval('.detail-eyebrow',e=>e.textContent),'Good morning');check('Keyboard person entry isolates assignments and marks shared records',()=>{});
 await page.click('#personBack');await settle(page);const after=await page.evaluate(()=>({mode:calMode,date:calSel,cursor:calCursor,filter:calPersonFilter,week:weekStart,viewer,top:scrollY,dayTop:$('.day-scroll').scrollTop,dayLeft:$('.day-scroll').scrollLeft,stored:localStorage.getItem('wb-founders-v1')}));check('Back restores exact Calendar session, tab, scroll and unchanged storage',()=>assert.deepEqual(after,before));assert.equal(await page.evaluate(()=>document.activeElement.dataset.personOpen),'iris');
 await page.evaluate(()=>openPersonDay('leo'));text=await page.$eval('.person-shell',e=>e.textContent);assert(text.includes('Leo evening')&&text.includes('Leo music lesson')&&text.includes('-7 coins')&&!text.includes('Iris morning')&&!text.includes('Iris art lesson')&&!text.includes('Iris waters seedlings'));check('Second disjoint member has no first-member leakage',()=>{});
 await page.evaluate(()=>{calFeedLastTry=Date.now();DB.settings.calFeeds=[{id:'iris-feed',name:'Iris connected calendar',url:'https://fictional.invalid/iris.ics',person:'iris'},{id:'leo-feed',name:'Leo connected calendar',url:'https://fictional.invalid/leo.ics',person:'leo'},{id:'shared-feed',name:'Shared connected calendar',url:'https://fictional.invalid/shared.ics',person:''}];for(const id of ['iris-feed','leo-feed','shared-feed'])feedCache[id]=[{title:id+' plan',location:'Fictional hall',date:todayStr(),time:'12:00',allDay:false,spanDays:1,rrule:''}];render();});text=await page.$eval('.person-shell',e=>e.textContent);assert(text.includes('leo-feed plan')&&text.includes('shared-feed plan')&&!text.includes('iris-feed plan'));check('Connected feed owners isolate correctly with explicit shared labeling',()=>{});
 /* Saved events are single-date records (the event form stores one date, no repeat field,
    and Calendar/Board filter that exact date). Recurrence exists only in connected feeds,
    expanded by feedOccurrences, so prove an earlier weekly start lands on today here. */
 await page.evaluate(()=>{feedCache['leo-feed']=[{title:'Leo weekly recurring practice',location:'Fictional hall',date:'2026-12-03',time:'13:00',allDay:false,spanDays:0,rrule:'FREQ=WEEKLY'}];render();});text=await page.$eval('.person-shell',e=>e.textContent);assert(text.includes('Leo weekly recurring practice'));check('Earlier weekly feed recurrence expands onto the person day',()=>{});
 await page.evaluate(()=>{DB.people=DB.people.filter(p=>p.id!=='leo');render();});assert.match(await page.$eval('#app',e=>e.textContent),/Member unavailable/);await page.click('#personBack');assert.equal(await page.evaluate(()=>view),'calendar');check('Removed member safely returns to Calendar',()=>{});
 await seed(page,empty,'person');text=await page.$eval('.person-shell',e=>e.textContent);assert(text.includes('No routines due today.')&&text.includes('Nothing scheduled today.')&&text.includes('No chores due today.')&&text.includes('0 coins'));check('True person empty states and exact zero coins',()=>{});
 await seed(page,fixture,'board');await page.$eval('[data-counter-owner]',e=>e.scrollIntoView({block:'nearest'}));await page.click('[data-counter-owner]');assert.equal(await page.evaluate(()=>view),'person');await page.click('#personBack');assert.equal(await page.evaluate(()=>view),'board');check('Board counter remains Chores',()=>{});
 check('Zero page errors, failed local resources or outside requests sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.localFailures,[]);assert.equal(report.externalRequestsSent,0);assert(!report.blocked.some(u=>/fonts\.google|gstatic/.test(u)));});
 report.result='PASS';
}catch(error){report.result='FAIL';report.failure=error.stack;process.exitCode=1;}finally{await browser.close();writeFileSync(WORK+'/logs/pass43.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,measurements:report.measurements.length,screenshots:report.screenshots.length,failure:report.failure,pageErrors:report.pageErrors,externalRequestsSent:report.externalRequestsSent},null,2));}
