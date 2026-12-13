/* MotherBoard Pass 39 local verification.
   Parts: source/brand guards, fictional fixture, live navigation, responsive geometry and screenshots.
   Run: serve this exact repo on 127.0.0.1:8128; node tools/verify/pass39.mjs [output directory].
   Invariants: only fictional seed data, no code or payment entry, all outside requests answered locally.
   Evidence: verification.json includes every assertion count, attempted requests and honest overflow. */
import assert from 'node:assert/strict';
import {normalizePass42App} from './pass42-guards.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Configuration uses the Pass 38 fixture and clock for paired Board measurements.
   Flow: public surfaces first in light, then real app controls, setup and pinned dark.
   Invariants: the app owns formatting, access and layout; no injected product styles. */
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8128',BASELINE='763aa3c7039248e1fd9059c9c418247ea51eb13e';
const OUT=process.argv[2]||'/Users/trewright/pass39-work/screenshots';
const ROOT=new URL('../../',import.meta.url);
const TIME='2026-12-10T16:00:00Z',SETTLE_MS=850,MIN_TARGET=44,TOLERANCE=1;
const SIZES=[[1180,820],[834,1112],[390,844],[360,800],[1279,820],[1280,900],[1440,900]];
const SURFACES=['index.html','app/index.html','start/index.html','help/index.html','whats-new/index.html','roadmap/index.html'];
const report={result:'RUNNING',passed:0,failed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],blockedExternalRequests:[],externalRequestsSent:0,localHttpFailures:[]};
mkdirSync(OUT,{recursive:true});
/* Count one meaningful assertion group, preserving the original assertion error when a group fails. */
function check(name,fn){try{fn();report.passed++;report.checks.push(name);}catch(error){report.failed++;throw new Error(name+': '+error.message,{cause:error});}}
/* Count an actual asynchronous interaction only after its DOM and state assertions complete. */
async function interaction(name,fn){try{await fn();report.passed++;report.checks.push(name);}catch(error){report.failed++;throw new Error(name+': '+error.message,{cause:error});}}
/* Read repo files using a fixed root rather than the caller's working directory. */
function source(file){return readFileSync(new URL(file,ROOT),'utf8');}
/* Guard canonical metadata and exact attributed wording, plus supplied vector geometry and local fonts. */
function sourceChecks(){
 const old=execFileSync('git',['show',BASELINE+':index.html'],{encoding:'utf8'});
 for(const cls of ['hero-subhead','positioning-statement','ownership-note']){const text=old.match(new RegExp('<p class="'+cls+'">(.*?)</p>'))[1];check('Verbatim canonical '+cls,()=>assert(source('index.html').includes('<p class="'+cls+'">'+text+'</p>')));}
 for(const file of SURFACES){const current=source(file),prior=execFileSync('git',['show',BASELINE+':'+file],{encoding:'utf8'});
  check(file+' preserves discovery metadata',()=>{for(const tag of prior.match(/<(?:meta|link)\b[^>]*(?:canonical|og:|twitter:|name="description")[^>]*>/g)||[]){if(tag.includes(':alt'))continue;assert(current.includes(tag),tag);}});
  check(file+' local brand, favicon and typography',()=>{assert(current.includes('motherboard-b-nav.svg')||current.includes('motherboard-b-emblem.svg?v=41')||current.includes('mbn-heart'));assert(current.includes('/favicon.svg'));assert(current.includes('@font-face'));assert(current.includes('font-display:swap'));assert(!/fonts\.googleapis|fonts\.gstatic/.test(current));assert(!/#(?:e8492f|f05338|cf3520|ff8a66|ffc9ad|f04a2e|ffd2bd)\b|232,73,47|255,150,105/i.test(current));});
 }
 check('Approved B geometry and palette remain exact',()=>{for(const [file,input] of [['assets/motherboard-b-nav.svg','nav-inline.svg'],['assets/motherboard-b-emblem.svg','emblem-inline.svg'],['favicon.svg','svg/favicon.svg'],['favicon-micro.svg','svg/favicon-micro.svg']])assert.equal(source(file),readFileSync('/Users/trewright/pass39-work/input/iteration2/logo-system/'+input,'utf8'));for(const color of ['#f7e3b8','#cda873','#a9824f','#f0dcb0'])assert(source('assets/motherboard-b-emblem.svg').includes(color));});
 check('Landing live truth and no prototype claims',()=>{const s=source('index.html');assert(!/hero-family|signup is not active|__FONTS__|__NAV__|__EMBLEM__|testimonials?|\bHelper\b|\bpush\b|\breminders?\b/i.test(s));assert(s.includes('A closed phone gets no buzz.'));assert(s.includes('Anyone with your family code can join'));});
 check('One verified release entry, no new prices, and route-owned tab art',()=>{const entry=source('whats-new/index.html').match(/<!-- PASS39 ENTRY START -->([\s\S]*?)<!-- PASS39 ENTRY END -->/g)||[];assert.equal(entry.length,1);assert(!/\$|Ship Gate|9\.5/.test(entry[0]));for(const term of ['gold heart logo','floating menu','Rewards tab','AM/PM','front door'])assert(entry[0].includes(term));assert(!/nav\.tabs button:nth-child/.test(source('app/index.html')));assert(source('app/index.html').includes('m12%203%202.8%205.7'));});
 /* Compare the real Pulse implementation byte for byte, allowing only the approved ring font. */
 check('Family Pulse source matches baseline behavior and markup',()=>{
  const current=normalizePass42App(source('app/index.html')),prior=execFileSync('git',['show',BASELINE+':app/index.html'],{encoding:'utf8'});
  const boundaries=[['tallies','      /* ---- shared tallies behind the concept cards ---- */','      /* Clock and Calendar lead'],['markup and status',"      /* 8 · Family Pulse",'      h+=messagesCardHTML();'],['ring CSS','      /* Family Pulse rings */','      .moregroup{'],['routine schedule','    /* Test whether routine r belongs','    /* Count consecutive completed days']];
  report.familyPulseSource={baseline:BASELINE,blocks:[],fontDeltas:['.pulse .ringpct: font-family:Georgia,serif -> font-family:Fraunces,Georgia,serif','h1,h2,h3: font-family:Georgia,"Times New Roman",serif -> font-family:Fraunces,Georgia,"Times New Roman",serif']};
  for(const [name,start,end] of boundaries){
   const slice=text=>{const from=text.indexOf(start),to=text.indexOf(end,from);assert(from>=0&&to>from,name+' boundaries');return text.slice(from,to);};
   const before=slice(prior),after=slice(current),expected=name==='ring CSS'?before.replace('font-family:Georgia,serif','font-family:Fraunces,Georgia,serif'):before;
   assert.equal(after,expected,name);
   report.familyPulseSource.blocks.push({name,bytes:Buffer.byteLength(after),baselineSha256:createHash('sha256').update(before).digest('hex'),currentSha256:createHash('sha256').update(after).digest('hex')});
  }
  const heading=text=>text.match(/h1,h2,h3\{[^}]*\}/)[0];
  assert.equal(heading(current),heading(prior).replace('font-family:Georgia,','font-family:Fraunces,Georgia,'));
  assert.equal(current.match(/const targetCur=[^;]+;/)[0],prior.match(/const targetCur=[^;]+;/)[0]);
 });
 check('Data model and persisted defaults are unchanged',()=>{const a=source('app/index.html'),b=execFileSync('git',['show',BASELINE+':app/index.html'],{encoding:'utf8'});for(const start of ['function seedData(){','function migrate(']){const from=b.indexOf(start),end=b.indexOf('\n    /* ===============',from);assert(from>=0&&end>from);assert(a.includes(b.slice(from,end)));}});
}
sourceChecks();
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Use an isolated profile and intercept every outside request before it can leave the computer. */
async function profile(path){
 const context=await browser.createBrowserContext(),page=await context.newPage();await page.setViewport({width:1180,height:820,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
 await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};},TIME);
 page.on('pageerror',error=>report.pageErrors.push(error.message));page.on('response',response=>{if(response.url().startsWith(BASE+'/')&&response.status()>=400)report.localHttpFailures.push({url:response.url(),status:response.status()});});await page.setRequestInterception(true);page.on('request',request=>{const url=new URL(request.url());if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();report.blockedExternalRequests.push(url.origin+url.pathname);return request.respond({status:200,contentType:'application/json',body:'{}'});});
 await page.goto(BASE+path,{waitUntil:'networkidle0'});return page;
}
/* Finish local fonts, images and the established entrances before measuring. */
async function settle(page){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));}
/* Save viewport proof with honest page geometry, never hiding page overflow. */
async function capture(page,name){await settle(page);await page.screenshot({path:OUT+'/'+name+'.png'});report.screenshots.push(name+'.png');const state=await page.evaluate(()=>({width:innerWidth,height:innerHeight,documentHeight:document.documentElement.scrollHeight,verticalOverflow:Math.max(0,document.documentElement.scrollHeight-innerHeight),horizontalOverflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),fraunces:[...document.fonts].some(f=>f.family==='Fraunces'&&f.status==='loaded')}));report.measurements.push({name,...state});check(name+' horizontal bounds and loaded Fraunces',()=>{assert.equal(state.horizontalOverflow,0);assert(state.fraunces);});return state;}
/* Seed via the existing migration/save/render path, with sync absent and no license code. */
async function seed(page,fixture,theme='light'){await page.evaluate(({fixture,theme})=>{DB=migrate(structuredClone(fixture));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';view='board';boardArranging=false;pinUnlocked=false;lastTouch=Date.now();save();render();window.scrollTo(0,0);},{fixture,theme});}
/* Calculate expectations from saved fictional records independently of product functions or rendered text. */
function expectedPulse(fixture){
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(TIME));
 const date=value=>new Date(value+'T12:00:00'),weekday=date(day).getDay();
 const due=fixture.chores.filter(c=>c.days?.length?c.days.includes(weekday):!c.date||c.date===day);
 const responsibilities=new Map();
 for(const chore of due)for(const person of chore.people){const key=chore.mode==='each'?person:'all';responsibilities.set(chore.id+':'+key,Boolean(chore.done[day]?.[key]));}
 const respTotal=responsibilities.size,respDone=[...responsibilities.values()].filter(Boolean).length;
 const routines=fixture.routines.filter(r=>{
  if(r.paused)return false;
  if(r.repeat==='weekly')return r.days.includes(weekday);
  if(r.repeat==='everyother'){const anchor=Object.keys(r.log).sort()[0]||day;return Math.round((date(day)-date(anchor))/86400000)%2===0;}
  return true;
 });
 const stepsTotal=routines.reduce((n,r)=>n+r.steps.length,0),stepsDone=routines.reduce((n,r)=>n+(r.log[day]||[]).filter(Boolean).length,0);
 const targets=fixture.vision.targets,cards=fixture.vision.cards.filter(c=>c.progress!=null&&c.progress!=='');
 assert(targets.every(t=>t.link!=='coins'),'This fictional fixture uses direct cumulative goal records');
 const goals=targets.length?Math.round(targets.reduce((n,t)=>n+(t.goal?Math.min(100,t.cur/t.goal*100):0),0)/targets.length):cards.length?Math.round(cards.reduce((n,c)=>n+Number(c.progress),0)/cards.length):null;
 const values=[respTotal?Math.round(respDone/respTotal*100):null,goals,stepsTotal?Math.round(stepsDone/stepsTotal*100):null];
 const present=values.filter(v=>v!==null),average=present.length?Math.round(present.reduce((a,b)=>a+b,0)/present.length):null;
 const status=average===null?'No data yet':average>=70?'On Track':average>=40?'Making progress':'Just getting started';
 const note=average===null?'Nothing due or recorded yet today. The rings fill in as the day takes shape.':(respTotal?`${respDone} of ${respTotal} responsibilities done today`:'No responsibilities due today')+(stepsTotal?` · ${stepsTotal-stepsDone} routine steps to go`:'');
 return {day,respTotal,respDone,stepsTotal,stepsDone,values,average,status,note};
}
/* Assert text and actual SVG fill from records, including muted rings and all status branches. */
async function verifyPulse(page,fixture,name){
 await seed(page,fixture);await settle(page);
 const expected=expectedPulse(fixture);
 const actual=await page.evaluate(()=>{
  const card=document.querySelector('.boardgrid > [data-board-card="pulse"]');
  if(!card)return null;
  return {view,heading:card.querySelector('h2').textContent,visible:card.checkVisibility(),description:card.querySelector('p').textContent,status:card.querySelector(':scope > .row .tag').textContent,note:card.querySelector(':scope > .row .muted').textContent,rings:[...card.querySelectorAll('.pulse')].map(r=>({label:r.querySelector('.ringlbl').textContent,value:r.querySelector('.ringpct').textContent,noData:r.querySelector('.ringpct').classList.contains('nd'),note:r.querySelector('.ringnote')?.textContent||'',svgCount:r.querySelectorAll('svg').length,offset:r.querySelector('[stroke-dashoffset]')?.getAttribute('stroke-dashoffset')??null}))};
 });
 check('Family Pulse '+name+' present on real Board',()=>{assert(actual);assert.equal(actual.view,'board');assert(actual.visible);assert.equal(actual.heading,'Family Pulse');assert.equal(actual.description,'Whole family. Responsibilities and routines are for today; goals show cumulative progress.');});
 check('Family Pulse '+name+' has three labeled rings',()=>{assert.deepEqual(actual.rings.map(r=>r.label),['Responsibilities','Goals','Routines']);assert(actual.rings.every(r=>r.svgCount===1));});
 check('Family Pulse '+name+' values and SVG fills derive from fixture',()=>{
  actual.rings.forEach((ring,i)=>{const value=expected.values[i];assert.equal(ring.noData,value===null);assert.equal(ring.value,value===null?'\u2013':value+'%');assert.equal(ring.note,value===null?'No data today':'');assert.equal(ring.offset,value===null?null:(188.5*(1-Math.max(0,Math.min(100,value))/100)).toFixed(1));});
 });
 check('Family Pulse '+name+' status and note derive from fixture',()=>{assert.equal(actual.status,(expected.average!==null&&expected.average>=70?'✓ ':'')+expected.status);assert.equal(actual.note,expected.note);});
 (report.familyPulse||=[]).push({name,expected,actual});
}
/* Scroll the complete real card above the floating menu before saving viewport evidence. */
async function capturePulse(page,name){
 await page.$eval('[data-board-card="pulse"]',el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 await capture(page,name);
 const bounds=await page.evaluate(()=>{const card=document.querySelector('[data-board-card="pulse"]').getBoundingClientRect(),menu=document.querySelector('#tabs').getBoundingClientRect();return {left:card.left,right:card.right,top:card.top,bottom:card.bottom,menuTop:menu.top,width:innerWidth,height:innerHeight};});
 check(name+' entire Family Pulse visible above menu',()=>{assert(bounds.left>=0&&bounds.right<=bounds.width);assert(bounds.top>=0&&bounds.bottom<=Math.min(bounds.height,bounds.menuTop));});
 report.measurements.push({name:name+'-visibility',...bounds});
}
/* Read the physically rendered menu and card containment, including overflowing descendants. */
async function geometry(page){return page.evaluate(()=>{
 /* Stable rectangles make screenshots and measurements comparable. */
 function box(el){const r=el.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};}
 const menu=document.querySelector('#tabs'),wrap=document.querySelector('.wrap');
 const cards=[...document.querySelectorAll('.boardgrid>[data-board-card]')].map(card=>{const bounds=box(card);const escaped=[...card.querySelectorAll('*')].filter(el=>{if(!el.checkVisibility()||el.closest('svg')||el.closest('details:not([open])')&&!el.matches('summary,summary *'))return false;const r=box(el);return r.width&&r.height&&(r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1);}).map(el=>el.className||el.tagName);return {id:card.dataset.boardCard,...bounds,escaped,overflow:card.scrollWidth>card.clientWidth+1||card.scrollHeight>card.clientHeight+1};});
 return {width:innerWidth,height:innerHeight,menu:box(menu),wrap:box(wrap),direction:getComputedStyle(menu).flexDirection,buttons:[...menu.children].map(el=>({route:el.dataset.tab,text:el.textContent,icon:getComputedStyle(el,'::before').maskImage,...box(el)})),cards,actions:[...document.querySelectorAll('.boardgrid button,.boardgrid input,.boardgrid select,.boardgrid summary')].filter(el=>el.checkVisibility()).map(el=>({name:el.textContent||el.type,...box(el)})),overflow:document.documentElement.scrollWidth-innerWidth};
});}
/* Exercise a real More door without bypassing its click handler. */
async function more(page,name){await page.click('#tabs [data-tab="more"]');await page.$eval(`[data-more-go="${name}"]`,el=>el.scrollIntoView({block:"center",behavior:"instant"}));await page.click(`[data-more-go="${name}"]`);}
try{
 const landing=await profile('/');
 for(const [width,height] of SIZES.slice(0,4)){await landing.setViewport({width,height});await landing.evaluate(()=>scrollTo(0,0));await capture(landing,`landing-light-${width}x${height}`);const state=await landing.evaluate(()=>({label:document.querySelector('.board-example').textContent,visible:document.querySelector('.board-example').checkVisibility(),emblem:document.querySelector('.emblem').getBoundingClientRect().width,cta:document.querySelector('#hero-cta').getBoundingClientRect().toJSON(),dinner:document.querySelector('.dinner').getBoundingClientRect().toJSON(),relief:document.querySelector('.relief').getBoundingClientRect().toJSON()}));report.measurements.push({name:'landing-hierarchy-'+width,...state});check('Phone-readable illustrative label and 96px emblem at '+width,()=>{assert(state.visible);assert.equal(state.label,'ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY');assert(state.emblem>=96);});}
 const truth=await landing.evaluate(()=>({text:document.body.innerText,links:[...document.querySelectorAll('a')].map(a=>({text:a.textContent,href:a.getAttribute('href')}))}));
 check('Trial, email, prices and live doors',()=>{for(const term of ['$23','$38','No subscription','No card','Email required','Five free days'])assert(truth.text.includes(term),term);for(const href of ['/start/','/app/','/help/','/whats-new/','/roadmap/'])assert(truth.links.some(a=>a.href===href));assert(truth.links.filter(a=>/trial/i.test(a.text)).every(a=>a.href==='/start/'));});
 for(const area of ['dashboard','calendar','responsibilities','meals','vision','messages']){await landing.click(`[data-area="${area}"]`);const state=await landing.evaluate(()=>({traces:[...document.querySelectorAll('.trace.lit')].map(el=>el.dataset.trace),nodes:[...document.querySelectorAll('.node.lit')].map(el=>el.dataset.node),label:document.querySelector('#preview .lab').textContent,pressed:document.querySelectorAll('#controls [aria-pressed="true"]').length}));check('Circuit '+area+' selects one trace and node',()=>{assert.deepEqual(state.traces,[area]);assert.deepEqual(state.nodes,[area]);assert.equal(state.pressed,1);assert(state.label.includes('EXAMPLE'));});}
 for(const [width,height] of [[1180,820],[390,844]]){await landing.setViewport({width,height});for(const [id,name] of [['how','circuit'],['pricing','offer']]){await landing.$eval('#'+id,el=>el.scrollIntoView({block:'start',behavior:'instant'}));await capture(landing,`landing-${name}-light-${width}x${height}`);const sectionFile=`landing-${name}-section-light-${width}x${height}.png`;await (await landing.$('#'+id)).screenshot({path:OUT+'/'+sectionFile});report.screenshots.push(sectionFile);}}
 await landing.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await landing.evaluate(()=>scrollTo(0,0));const reduced=await landing.$eval('.emblem .mb-glow',el=>({animation:getComputedStyle(el).animationName,opacity:parseFloat(getComputedStyle(el).opacity)}));check('Reduced motion stays lit and still',()=>{assert.equal(reduced.animation,'none');assert(reduced.opacity>=.7);});report.reducedMotion=reduced;
 for(const path of ['start','help','whats-new','roadmap']){const page=await profile('/'+path+'/');check(path+' B header resolves',()=>assert(source(path+'/index.html').includes('motherboard-b-nav.svg')));for(const [width,height] of [[1180,820],[390,844]]){await page.setViewport({width,height});await capture(page,path+'-header-light-'+width+'x'+height);}await page.close();}
 const page=await profile('/app/');
 const beforeFixture='/Users/trewright/pass39-work/screenshots/before/fixture.json';
 const fixture=existsSync(beforeFixture)?JSON.parse(readFileSync(beforeFixture,'utf8')):await page.evaluate(()=>{const d=seedData();d.license.unlocked=true;d.settings.setupDismissed=true;d.settings.appearance='light';d.messages=[{id:'pass39-note',from:'Family',text:'Library books are beside the door.',kind:'note',createdAt:new Date().toISOString()}];return d;});
 report.fixtureSource=existsSync(beforeFixture)?beforeFixture:'shipped fictional seedData';
 writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));
 await verifyPulse(page,fixture,'saved fixture');
 for(const [width,height] of [[1180,820],[390,844]]){await page.setViewport({width,height});await capturePulse(page,`app-family-pulse-light-${width}x${height}`);}
 const active=structuredClone(fixture),day=expectedPulse(fixture).day;
 active.chores[0].done[day]={[active.chores[0].people[0]]:true};
 active.chores[1].done[day]={all:true};
 active.routines.forEach((r,i)=>{r.log[day]=r.steps.map((_,step)=>step<i+2);});
 await verifyPulse(page,active,'recorded activity');
 const complete=structuredClone(active);
 complete.chores.forEach(c=>{c.done[day]=Object.fromEntries((c.mode==='each'?c.people:['all']).map(id=>[id,true]));});
 complete.routines.forEach(r=>{r.log[day]=r.steps.map(()=>true);});
 await verifyPulse(page,complete,'completed today');
 const empty=structuredClone(fixture);empty.chores=[];empty.routines=[];empty.vision.targets=[];empty.vision.cards=[];empty.vision.cleared=true;
 await verifyPulse(page,empty,'no data');
 for(const [width,height] of [[1180,820],[390,844]]){await page.setViewport({width,height});await capturePulse(page,`app-family-pulse-no-data-light-${width}x${height}`);}
 const goalsOnly=structuredClone(empty);goalsOnly.vision.targets=structuredClone(fixture.vision.targets);
 await verifyPulse(page,goalsOnly,'goals only with no due work');
 const fallback=structuredClone(empty);fallback.vision.cards=structuredClone(fixture.vision.cards);
 await verifyPulse(page,fallback,'cumulative card progress fallback');
 writeFileSync(OUT+'/family-pulse-fixtures.json',JSON.stringify({active,complete,empty,goalsOnly,fallback},null,2));

 for(const [width,height] of SIZES){await page.setViewport({width,height});await seed(page,fixture);await capture(page,`app-board-light-${width}x${height}`);const state=await geometry(page);report.measurements.push({name:'shell-'+width,...state});check('Floating shell and real card bounds at '+width,()=>{assert.equal(state.overflow,0);assert.deepEqual(state.buttons.map(b=>b.route),['board','calendar','chores','meals','coins','more']);for(const b of state.buttons){assert(b.width>=MIN_TARGET);assert(b.height>=MIN_TARGET);assert(b.icon.startsWith('url("data:image/svg+xml,'),'Real inline SVG icon');assert(b.left>=0&&b.right<=width&&b.top>=0&&b.bottom<=height);}assert(state.menu.left>0&&state.menu.right<width);assert(state.menu.bottom<=height-14+TOLERANCE);if(width>=1280){assert.equal(state.direction,'column');assert(state.menu.right<=state.wrap.left);}else{assert(state.menu.width>state.menu.height);assert(state.buttons.every(b=>b.top===state.buttons[0].top));}for(const action of state.actions){assert(action.width>=MIN_TARGET-TOLERANCE,action.name+' target width');assert(action.height>=MIN_TARGET-TOLERANCE,action.name+' target height');}for(const card of state.cards){if(width>=760&&width<1280){assert(card.bottom<=state.menu.top-1,card.id+' bounded above nav');}else{assert(!card.overflow,card.id+' scroll bounds');assert.deepEqual(card.escaped,[],card.id+' descendant bounds');}}});
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));const bottom=await geometry(page);check('Final real card clears floating bar after scroll at '+width,()=>{if(width<1280)assert(Math.max(...bottom.cards.map(c=>c.bottom))<=bottom.menu.top-TOLERANCE);});await page.evaluate(()=>scrollTo(0,0));
 }
 await page.setViewport({width:1180,height:820});await seed(page,fixture);
 for(const tab of ['calendar','chores','meals','coins','more','board']){await page.click(`#tabs [data-tab="${tab}"]`);const activeView=await page.evaluate(()=>view);check('Real '+tab+' tab routes',()=>assert.equal(activeView,tab));if(tab==='coins'){await interaction('Rewards opens real saved coins view with direct active state',async()=>{assert.equal(await page.$eval('.rewards-title',el=>el.textContent),'Big wins start with little helpers.');assert.match(await page.$eval('#app',el=>el.textContent),/FAMILY REWARDS/);assert.equal(await page.$eval('#tabs button.on',el=>el.dataset.tab),'coins');assert.equal(await page.$('#backMore'),null);});await capture(page,'app-rewards-light-1180x820');await page.setViewport({width:390,height:844});await capture(page,'app-rewards-light-390x844');await page.setViewport({width:1180,height:820});}}
 await page.evaluate(()=>{DB.approvals=[{id:'pass39-draft',kind:'event',title:'Fictional draft'}];render();});await interaction('Helper pending badge and unique Rewards door',async()=>{assert.equal(await page.$eval('#tabs [data-tab="more"] .tabbadge',el=>el.textContent),'1');await page.click('#tabs [data-tab="more"]');assert.equal(await page.$eval('[data-more-go="helper"] .tabbadge',el=>el.textContent),'1');assert.equal(await page.$('[data-more-go="coins"]'),null);await capture(page,'app-more-light-1180x820');});
 await interaction('Messages composer and Display open without sending',async()=>{await more(page,'messages');assert.match(await page.$eval('#app',el=>el.textContent),/Messages/);await page.click('[data-message-compose]');assert(await page.$eval('#dlg',el=>el.open));await capture(page,'app-message-composer-light-1180x820');await page.evaluate(()=>closeDlg());
 await more(page,'display');assert.match(await page.$eval('#app',el=>el.textContent),/Display/);await page.click('#dspOpen');assert(await page.$eval('#displayOverlay',el=>el.classList.contains('show')));await capture(page,'app-display-light-1180x820');await page.evaluate(()=>closeDisplay());});
 await interaction('Settings retains parent PIN gate without code entry',async()=>{await seed(page,fixture);await page.evaluate(()=>{DB.settings.pinSalt='fictional-gate';DB.settings.pinDigest='fictional-nonmatching-digest';pinUnlocked=false;});await more(page,'settings');assert(await page.$eval('#dlg',el=>el.open));assert.match(await page.$eval('#app',el=>el.textContent),/Parent PIN needed/);await capture(page,'app-settings-pin-gate-light-1180x820');await page.evaluate(()=>closeDlg());});
 await interaction('Real Arrange entry and Done',async()=>{await seed(page,fixture);await more(page,'settings');await page.evaluate(()=>{settingsOpen.display=true;render();});await page.$eval('#arrangeCards',el=>el.scrollIntoView({block:'center',behavior:'instant'}));await page.click('#arrangeCards');assert(await page.$('.boardgrid.arranging'));await capture(page,'app-arrange-light-1180x820');await page.click('#arrangeDone');assert.equal(await page.$('.boardgrid.arranging'),null);});
 await interaction('18:30 displays 6:30 PM on Board and Calendar, edit/reload preserve HH:MM',async()=>{const timed=structuredClone(fixture);timed.events=[{id:'pass39-evening',title:'Fictional supper',date:'2026-12-10',time:'18:30',person:''}];await seed(page,timed);assert.match(await page.$eval('.bcard-calendar',el=>el.textContent),/6:30 PM/);await capture(page,'app-board-ampm-light-1180x820');await page.click('#tabs [data-tab="calendar"]');await page.evaluate(()=>{calMode='list';render();});assert.match(await page.$eval('#app',el=>el.textContent),/6:30 PM/);await capture(page,'app-calendar-ampm-light-1180x820');await page.click('[data-ev-edit="pass39-evening"]');assert.equal(await page.$eval('#evTime',el=>el.value),'18:30');await page.evaluate(()=>closeDlg());await page.reload({waitUntil:'networkidle0'});assert.equal(await page.evaluate(()=>DB.events.find(e=>e.id==='pass39-evening').time),'18:30');});
 await interaction('Onboarding keeps branded shell, hidden tabs and working Start',async()=>{const wizard=await profile('/app/');assert(await wizard.$('#suNext'));assert.equal(await wizard.$eval('#tabs',el=>getComputedStyle(el).display),'none');await capture(wizard,'app-setup-light-1180x820');await wizard.setViewport({width:390,height:844});await capture(wizard,'app-setup-light-390x844');await wizard.evaluate(()=>{DB.settings.appearance='dark';render();});await capture(wizard,'app-setup-dark-390x844');await wizard.click('#suNext');assert(await wizard.$('#wizardTitle'));await wizard.close();});
 await seed(page,fixture,'dark');await page.setViewport({width:1180,height:820});await capture(page,'app-board-dark-1180x820');await page.setViewport({width:390,height:844});await capture(page,'app-board-dark-390x844');
 for(const asset of ['/favicon.svg','/favicon-micro.svg','/favicon.ico','/apple-touch-icon.png','/icon-192.png','/icon-512.png','/assets/og-card.png']){const response=await page.goto(BASE+asset);check(asset+' resolves',()=>assert.equal(response.status(),200));}
 check('Zero page errors and zero outside requests sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.equal(report.externalRequestsSent,0);assert.deepEqual(report.localHttpFailures,[]);});report.result='PASS';
}catch(error){report.result='FAIL';if(!report.failed)report.failed=1;report.failure=error.stack;throw error;}finally{writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,failed:report.failed,pageErrors:report.pageErrors,externalRequestsSent:report.externalRequestsSent,failure:report.failure},null,2));await browser.close();}
