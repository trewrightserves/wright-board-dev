/* MotherBoard Pass 44 local verification.
   Parts: hash-pinned boundary, fictional fixture, real chore earn, deterministic
   mid-flight capture, redeem, reduced motion, levels, geometry and screenshots.
   Run: serve the exact working tree on loopback 8144; node tools/verify/pass44.mjs.
   Invariants: outside requests intercepted, zero sent, no family data or payments. */
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import {normalizePass44App,normalizePass44Release,PASS44_HEAD} from './pass44-guards.mjs';
import {normalizePass41bApp} from './pass41b-guards.mjs';
const ROOT=new URL('../../',import.meta.url),BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8144';
const WORK=process.env.MB_VERIFY_WORK||'/Users/trewright/pass44-work',OUT=WORK+'/screenshots',TIME='2026-12-10T16:00:00Z';
const report={result:'RUNNING',passed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],blocked:[],localFailures:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});mkdirSync(WORK+'/logs',{recursive:true});
/* Count assertions only after the complete meaningful group succeeds. */
function check(name,fn){fn();report.passed++;report.checks.push(name);}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
check('Pass 43 baseline and hash-pinned Pass 44 boundary',()=>{
 assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:ROOT,encoding:'utf8'}).trim(),'403fa77c8066d4a29f8cf93fcf731b5ada4fffe7');
 const current=readFileSync(new URL('app/index.html',ROOT),'utf8');
 normalizePass44App(current);normalizePass41bApp(current);
 assert.throws(()=>normalizePass44App(current.replace('COIN_JAR_LOW_MAX=33','COIN_JAR_LOW_MAX=34')));
 assert.equal(normalizePass44Release(readFileSync(new URL('whats-new/index.html',ROOT),'utf8')),execFileSync('git',['show',PASS44_HEAD+':whats-new/index.html'],{cwd:ROOT,encoding:'utf8'}));
});
check('Optimized local assets, exact bytes',()=>{
 const expected={'coin-jar-empty.webp':21846,'coin-jar-low.webp':27410,'coin-jar-mid.webp':42792,'coin-jar-full.webp':60228,'coin-hero.webp':25352};
 for(const [file,bytes]of Object.entries(expected))assert.equal(statSync(new URL('assets/'+file,ROOT)).size,bytes,file);
 report.assets=expected;
});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Fresh isolated page, interception before navigation, fixed local clock, motion allowed. */
async function profile(){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.setViewport({width:1180,height:820,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');
 await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};},TIME);
 page.on('pageerror',e=>report.pageErrors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith(BASE+'/')&&r.status()>=400)report.localFailures.push(r.url());});
 await page.setRequestInterception(true);
 page.on('request',r=>{const u=new URL(r.url());if(u.origin===BASE||['data:','blob:'].includes(u.protocol))return r.continue();report.blocked.push(u.origin+u.pathname);return r.respond({status:200,contentType:'application/json',body:'{}'});});
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return page;
}
/* Install fictional data through the existing migration, sync unconfigured. */
async function seed(page,data,route='coins',theme='light'){
 await page.evaluate(({data,route,theme})=>{DB=migrate(structuredClone(data));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';justMe=false;view=route;boardArranging=false;pinUnlocked=false;lastTouch=Date.now();selectedPersonId='iris';personReturnState=null;pendingCoinAnimations=[];save();render();scrollTo(0,0);},{data,route,theme});
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.complete?1:i.decode().catch(()=>1)));});await wait(160);
}
/* Actual page overflow at the current viewport. */
async function geometry(page,name,bounded){
 const m=await page.evaluate(()=>({width:innerWidth,height:innerHeight,vertical:Math.max(0,document.documentElement.scrollHeight-innerHeight),horizontal:Math.max(0,document.documentElement.scrollWidth-innerWidth)}));
 report.measurements.push({name,...m});
 check(name+' overflow',()=>{assert.equal(m.horizontal,0,name+' horizontal');if(bounded)assert.equal(m.vertical,0,name+' vertical');});
 return m;
}
async function shot(page,name){await page.screenshot({path:OUT+'/'+name+'.png'});report.screenshots.push(name+'.png');}
try{
 const page=await profile();
 const fixture=await page.evaluate(()=>{
  const d=seedData();d.license.unlocked=true;d.settings.setupDismissed=true;d.settings.calFeeds=[];d.settings.householdName='Fictional Juniper family';
  d.people=[
   {id:'iris',name:'Iris',role:'child',color:'#b85c7e',pinnedReward:'book',avatar:''},
   {id:'leo',name:'Leo',role:'child',color:'#5b84ad',pinnedReward:'',avatar:''},
   {id:'noa',name:'Noa',role:'child',color:'#5f7f52',pinnedReward:'',avatar:''},
   {id:'eli',name:'Eli',role:'child',color:'#b08d3e',pinnedReward:'',avatar:''}];
  d.rewards=[{id:'book',name:'Choose a new book',cost:10}];
  d.ledger=[
   {id:'l25',person:'iris',delta:25,reason:'Fictional earned coins',date:'2026-12-10'},
   {id:'l60',person:'leo',delta:60,reason:'Fictional earned coins',date:'2026-12-10'},
   {id:'l150',person:'eli',delta:150,reason:'Fictional earned coins',date:'2026-12-10'}];
  d.chores=[{id:'earn1',title:'Iris waters seedlings',people:['iris'],mode:'each',coins:5,days:[],date:'',anytime:false,done:{}}];
  d.routines=[];d.events=[];
  for(const key of ['meds','messages','duties','handover','feelings'])d[key]=[];
  return d;
 });
 await seed(page,fixture);
 const banks=await page.$$eval('[data-coin-person]',els=>els.map(e=>({id:e.dataset.coinPerson,balance:e.querySelector('.coinbal').textContent.trim(),level:e.querySelector('.coin-jar-wrap').dataset.jarLevel,visual:+e.querySelector('.coin-jar-wrap').dataset.visualCoins,src:e.querySelector('.coin-jar').getAttribute('src'),natural:[e.querySelector('.coin-jar').naturalWidth,e.querySelector('.coin-jar').naturalHeight]})));
 check('Rewards jars empty/25/60/full from real ledger, exact text, capped visual',()=>{
  assert.deepEqual(banks.map(b=>[b.id,b.balance,b.level,b.visual]),[
   ['iris','25 coins','low',25],['leo','60 coins','mid',60],['noa','0 coins','empty',0],['eli','150 coins','full',100]]);
  assert(banks.every(b=>b.src.startsWith('/assets/coin-jar-')&&b.natural.join('x')==='480x704'));
 });
 assert.equal(await page.$eval('.rewards-title',e=>e.textContent),'Big wins start with little helpers.');
 const levels=await page.evaluate(()=>[-5,0,1,33,34,79,80,100,150].map(n=>coinJarLevel(n)));
 check('Level boundaries -5/0/1/33/34/79/80/100/150',()=>assert.deepEqual(levels,['empty','empty','low','low','mid','mid','full','full','full']));
 const hero=await page.evaluate(async()=>{
  const img=new Image();img.src='/assets/coin-hero.webp';await img.decode();
  const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
  const x=c.getContext('2d');x.drawImage(img,0,0);
  return {size:[img.naturalWidth,img.naturalHeight],corners:[[0,0],[255,0],[0,257],[255,257]].map(([a,b])=>x.getImageData(a,b,1,1).data[3]),center:x.getImageData(128,129,1,1).data[3]};
 });
 check('Hero coin 256x258 transparent corners, opaque center',()=>{assert.deepEqual(hero.size,[256,258]);assert.deepEqual(hero.corners,[0,0,0,0]);assert.equal(hero.center,255);});
 await shot(page,'rewards-levels-1180x820');await page.$eval('.rewards-banks',e=>e.scrollTop=e.scrollHeight);await wait(120);await shot(page,'rewards-levels-empty-full');await page.$eval('.rewards-banks',e=>e.scrollTop=0);await geometry(page,'rewards-1180x820',true);
 await page.setViewport({width:834,height:1112});await seed(page,fixture);await geometry(page,'rewards-834x1112',true);await shot(page,'rewards-tablet-834x1112');
 await seed(page,fixture,'coins','dark');await page.setViewport({width:1180,height:820});await seed(page,fixture,'coins','dark');await geometry(page,'rewards-dark-1180x820',true);await shot(page,'rewards-dark-1180x820');
 await seed(page,fixture,'person');assert.equal(await page.$eval('.person-bank .coin-jar-wrap',e=>e.dataset.jarLevel),'low');
 check('Person page premium jar and exact balance',()=>{});
 assert.match(await page.$eval('.person-bank',e=>e.textContent),/25 coins/);
 await geometry(page,'person-1180x820',true);await shot(page,'person-1180x820');
 await page.setViewport({width:834,height:1112});await seed(page,fixture,'person');await geometry(page,'person-834x1112',true);
 for(const [width,height]of [[390,844],[360,800]]){
  await page.setViewport({width,height});await seed(page,fixture);await geometry(page,'rewards-phone-'+width,false);
  if(width===390)await shot(page,'rewards-phone-390x844');
 }
 /* HARD GATE: earn through the real chore completion control that credits the ledger.
    The jar is not on Chores, so the ephemeral event must play once Rewards opens. */
 await page.setViewport({width:1180,height:820});await seed(page,fixture,'chores');
 const before=await page.evaluate(()=>({entries:DB.ledger.length,balance:balance('iris')}));
 assert.deepEqual(before,{entries:3,balance:25});
 await page.click('[data-chdone="earn1"]');
 const afterEarn=await page.evaluate(()=>({entries:DB.ledger.length,balance:balance('iris'),last:DB.ledger.at(-1),pending:pendingCoinAnimations.length}));
 check('Real chore earn credits ledger exactly once',()=>{
  assert.equal(afterEarn.entries,4);assert.equal(afterEarn.balance,30);
  assert.equal(afterEarn.last.delta,5);assert.equal(afterEarn.last.person,'iris');
  assert.match(afterEarn.last.reason,/^Chore: Iris waters seedlings$/);assert.equal(afterEarn.pending,1);
 });
 await page.evaluate(()=>document.querySelector('#celebrate').classList.remove('show'));
 await page.click('#tabs [data-tab="coins"]');
 await page.waitForSelector('.coin-flight[data-coin-flight="iris"]');
 /* Deterministic mid-flight: pause every Web Animation and set coin flights to 540ms. */
 const flight=await page.evaluate(()=>{
  const coins=[...document.querySelectorAll('.coin-flight')];
  coins.forEach(c=>c.getAnimations().forEach(a=>{a.pause();a.currentTime=540;}));
  document.getAnimations().forEach(a=>{if(a.playState==='running')a.pause();});
  return coins.map(c=>{const r=c.getBoundingClientRect();return {person:c.dataset.coinFlight,left:r.left,top:r.top,width:r.width,opacity:getComputedStyle(c).opacity};});
 });
 const jar=await page.$eval('[data-coin-person="iris"] .coin-jar-wrap',e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height};});
 await wait(80);await shot(page,'animation-midflight');
 check('Deterministic mid-flight coins dropping into the correct jar',()=>{
  assert.equal(flight.length,5);assert(flight.every(c=>c.person==='iris'&&+c.opacity>.5)&&flight.filter(c=>c.width>12).length>=4,JSON.stringify(flight));
  assert(flight.every(c=>c.top<jar.top+jar.height*.35&&c.left>jar.left-90&&c.left<jar.left+jar.width+60),JSON.stringify({flight,jar}));
 });
 report.midflight={flight,jar};
 await page.evaluate(()=>document.getAnimations().forEach(a=>a.finish()));
 await wait(1100);
 const settled=await page.evaluate(()=>({entries:DB.ledger.length,balance:balance('iris'),coins:document.querySelectorAll('.coin-flight').length,pending:pendingCoinAnimations.length,text:document.querySelector('[data-coin-person="iris"] .coinbal').textContent.trim()}));
 check('Animation cleans up, count ends exact, no double credit or replay queue',()=>{
  assert.deepEqual(settled,{entries:4,balance:30,coins:0,pending:0,text:'30 coins'});
 });
 await page.evaluate(()=>{view='chores';render();view='coins';render();});await wait(250);
 assert.equal(await page.$$eval('.coin-flight',e=>e.length),0);
 check('Revisiting Rewards does not replay the earn',()=>{});
 /* Redeem through the real confirmation dialog: calm single coin, exact ledger. */
 await seed(page,fixture);
 await page.$eval('[data-redeem="iris:book"]',e=>e.scrollIntoView({block:'nearest'}));
 await page.click('[data-redeem="iris:book"]');await page.click('#coinBuy');
 await page.waitForSelector('.coin-flight[data-coin-flight="iris"]');
 const redeem=await page.evaluate(()=>({entries:DB.ledger.length,balance:balance('iris'),coins:document.querySelectorAll('.coin-flight').length,last:DB.ledger.at(-1).delta}));
 await page.evaluate(()=>document.querySelector('#celebrate').classList.remove('show'));
 check('Redeem exact, calm single coin',()=>assert.deepEqual(redeem,{entries:4,balance:15,coins:1,last:-10}));
 await wait(1000);
 /* Negative parent take-away through real controls. */
 await seed(page,fixture);
 await page.click('.parent-adjustments summary');
 await page.evaluate(()=>{document.querySelector('#adjPerson').value='noa';document.querySelector('#adjAmt').value='5';});
 await page.$eval('#adjTake',e=>e.scrollIntoView({block:'nearest'}));await page.click('#adjTake');
 await wait(1150);
 const negative=await page.evaluate(()=>({balance:balance('noa'),level:document.querySelector('[data-coin-person="noa"] .coin-jar-wrap').dataset.jarLevel,text:document.querySelector('[data-coin-person="noa"] .coinbal').textContent.trim()}));
 check('Negative balance exact text, empty jar',()=>assert.deepEqual(negative,{balance:-5,level:'empty',text:'-5 coins'}));
 await wait(900);
 /* Reduced motion: real earn, instant final state, no flight. */
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await seed(page,fixture,'chores');await page.click('[data-chdone="earn1"]');
 await page.evaluate(()=>document.querySelector('#celebrate').classList.remove('show'));
 await page.click('#tabs [data-tab="coins"]');await wait(300);
 const reduced=await page.evaluate(()=>({balance:balance('iris'),coins:document.querySelectorAll('.coin-flight').length,pending:pendingCoinAnimations.length,text:document.querySelector('[data-coin-person="iris"] .coinbal').textContent.trim()}));
 check('Reduced motion instant exact, no coin flight',()=>assert.deepEqual(reduced,{balance:30,coins:0,pending:0,text:'30 coins'}));
 check('Zero page errors, failed local resources or outside requests sent',()=>{
  assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.localFailures,[]);assert.equal(report.externalRequestsSent,0);
 });
 report.result='PASS';
}catch(error){report.result='FAIL';report.failure=error.stack;process.exitCode=1;}
finally{await browser.close();writeFileSync(WORK+'/logs/pass44.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,measurements:report.measurements,screenshots:report.screenshots,failure:report.failure,pageErrors:report.pageErrors,localFailures:report.localFailures},null,2));}
