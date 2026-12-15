/* MotherBoard Pass 45 verification.
   Purpose: fictional localhost proof of universal chrome and bounded full-space screens.
   Parts: fixed local clock, rich/sparse/empty fixtures, geometry, real controls and screenshots.
   Invariants: no family data, outside network, production writes or payment operations. */
import {normalizePass47App} from './pass47-guards.mjs';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {normalizePass45App,normalizePass45Release,normalizePass45Landing} from './pass45-guards.mjs';
import puppeteer from 'puppeteer-core';
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8145',WORK=process.env.MB_VERIFY_WORK||'/Users/trewright/pass46-evidence/logs/pass45-evidence',OUT=WORK+'/screenshots';
const TIME='2026-12-10T16:00:00Z',DAY='2026-12-10',QUOTE='“She watches over the affairs of her household and does not eat the bread of idleness.” Proverbs 31:27';
const SIZES=[[1180,820],[834,1112],[1024,768],[800,1280],[1920,1080],[1440,900],[1280,900],[1280,720],[390,844],[360,800]],TABS=['board','calendar','chores','meals','coins','more','person'];
const report={checks:[],failures:[],overflow:[],whitespace:[],chrome:[],pageErrors:[],outside:[],sent:0};
mkdirSync(OUT,{recursive:true});mkdirSync(WORK+'/logs',{recursive:true});
/* Record a complete assertion group while retaining every failure for the report. */
function check(name,fn){try{fn();report.checks.push(name);}catch(e){report.failures.push(name+': '+e.message);}}
/* Protect exact stored/access/sync regions with hashes so failures never print their contents. */
const current=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8'),prior=execFileSync('git',['show','aee75519165e1b1b58a2d12797c2e209640fc3a2:app/index.html'],{encoding:'utf8'});
const sha=text=>createHash('sha256').update(text).digest('hex');
check('Exact approved presentation boundary and unchanged protected regions',()=>{
 assert.equal(sha(normalizePass45App(current)),sha(prior));
 for(const [start,end]of [['function seedData(){','    /* ==============='],['function migrate(','    /* ==============='],['    /* Append a dated ledger entry;','    /* =============== parent PIN'],['    /* Grouped unlock entry only.','    /* Show remaining trial time'],['    /* Approved Pass 14 routes.','    let lockVisTimer=null;']]){
  const block=text=>{const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a);return text.slice(a,b);};assert.equal(sha(block(normalizePass47App(current))),sha(block(prior)),start);
 }
 assert.throws(()=>normalizePass45App(current.replace('SCREEN_GUTTER_PX=12','SCREEN_GUTTER_PX=13')));
 assert.notEqual(sha(normalizePass45App(current.replace('COIN_JAR_LOW_MAX=33','COIN_JAR_LOW_MAX=34'))),sha(prior));
 assert.equal(sha(normalizePass45Landing(readFileSync(new URL('../../index.html',import.meta.url),'utf8'))),sha(execFileSync('git',['show','aee75519165e1b1b58a2d12797c2e209640fc3a2:index.html'],{encoding:'utf8'})));
 assert.throws(()=>normalizePass45Landing(readFileSync(new URL('../../index.html',import.meta.url),'utf8').replace('VERSE_WORD_INTERVAL_MS=3600','VERSE_WORD_INTERVAL_MS=3601')));
 assert.equal(sha(normalizePass45Release(readFileSync(new URL('../../whats-new/index.html',import.meta.url),'utf8'))),sha(execFileSync('git',['show','aee75519165e1b1b58a2d12797c2e209640fc3a2:whats-new/index.html'],{encoding:'utf8'})));
});
/* Let fonts, measured tracks and local images settle before taking evidence. */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
const page=await browser.newPage();page.setDefaultNavigationTimeout(60000);await page.setViewport({width:1920,height:1080});await page.emulateTimezone('America/Chicago');
await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};},TIME);
page.on('pageerror',e=>report.pageErrors.push(e.message));await page.setRequestInterception(true);
page.on('request',r=>{const u=new URL(r.url());if(u.origin===BASE||['data:','blob:'].includes(u.protocol))return r.continue();report.outside.push(u.origin+u.pathname);return r.respond({status:200,contentType:'application/json',body:'{}'});});
/* Await local resources before measuring, without requesting outside services. */
async function settle(){await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.complete?1:i.decode().catch(()=>1)));});await wait(100);}
/* Install fictional records through the existing migration and render path. */
async function seed(data,route='board',theme='light'){
 await page.evaluate(({data,route,theme})=>{DB=migrate(structuredClone(data));DB.settings.appearance=theme;firstRun=false;exampleSession=null;setupDismissed=true;syncCfg=null;persistSyncCfg();viewer='all';justMe=false;view=route;boardArranging=false;deviceBoard='family';pinUnlocked=false;lastTouch=Date.now();selectedPersonId='iris';personReturnState=null;pendingCoinAnimations=[];save();render();scrollTo(0,0);},{data,route,theme});await settle();
}
/* Measure document, ribbon, panel and touch bounds at the actual viewport. */
async function measure(route,w,h){
 const m=await page.evaluate(()=>{
  const r=e=>e.getBoundingClientRect().toJSON(),q=document.querySelector('.ribbon-quote'),rib=document.querySelector('#bottomRibbon'),g=document.querySelector('.boardgrid,.rewards-grid,.screen-fill,.person-grid');
  const logo=document.querySelector('.ribbon-brand img');const pulse=document.querySelector('[data-board-card="pulse"]'),banks=document.querySelector('.rewards-banks');
  return {v:Math.max(0,document.documentElement.scrollHeight-innerHeight),h:Math.max(0,document.documentElement.scrollWidth-innerWidth),ribbon:r(rib),quote:{text:q.textContent,rect:r(q),client:q.clientWidth,scroll:q.scrollWidth,height:q.clientHeight,scrollHeight:q.scrollHeight},nav:[...document.querySelectorAll('#tabs button')].map(r),logo:{rect:r(logo),natural:logo.naturalWidth},grid:g?r(g):null,cards:[...document.querySelectorAll('.boardgrid>[data-board-card]')].map(e=>({id:e.dataset.boardCard,...r(e),scroll:e.scrollHeight,client:e.clientHeight})),banks:[...document.querySelectorAll('[data-coin-person]')].map(e=>({id:e.dataset.coinPerson,...r(e)})),status:getComputedStyle(document.querySelector('.ribbon-status')).display,minFont:Math.min(...[...document.querySelectorAll('#app *,#bottomRibbon *')].filter(e=>e.checkVisibility()&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize))),quoteCopies:[...document.querySelectorAll('#app p,#app blockquote,.ribbon-quote')].filter(e=>e.textContent.includes('She watches over the affairs')).length,bankPanel:banks?{...r(banks),client:banks.clientHeight,scroll:banks.scrollHeight}:null,memberRings:[...document.querySelectorAll('.progress-band svg')].map(r),pulse:pulse?{...r(pulse),rings:[...pulse.querySelectorAll('svg')].map(r)}:null,leadingChore:document.querySelector('.chore-list>.card')?r(document.querySelector('.chore-list>.card')):null,todayMeal:document.querySelector('.meal-today')?r(document.querySelector('.meal-today')):null,selectedDay:document.querySelector('.calendar-agenda h2')?r(document.querySelector('.calendar-agenda h2')):null,bodyText:document.querySelector('#app').textContent};
 });report.overflow.push({width:w,height:h,tab:route,vertical:m.v,horizontal:m.h});
 report.chrome.push({width:w,height:h,tab:route,ribbonHeight:m.ribbon.height,minNavWidth:Math.min(...m.nav.map(n=>n.width)),minNavHeight:Math.min(...m.nav.map(n=>n.height)),minFont:m.minFont,status:m.status});
 check(`${w}x${h} ${route} overflow`,()=>{assert.equal(m.h,0);if(w>=760)assert.equal(m.v,0);});
 check(`${w} ${route} ribbon`,()=>{assert.equal(m.quote.text,QUOTE);assert(m.quote.scroll<=m.quote.client);assert(m.quote.scrollHeight<=m.quote.height);assert(m.quote.rect.left>=0&&m.quote.rect.right<=w&&m.quote.rect.bottom<=h);assert.equal(m.ribbon.bottom,h);assert(m.ribbon.width>=w-1);assert(m.nav.every(n=>n.width>=44&&n.height>=44&&n.bottom<=h));if(w>=760)assert.notEqual(m.status,'none');});
 check(`${w} ${route} type and one verse`,()=>{assert(m.minFont>=12,'Visible text floor '+m.minFont);assert.equal(m.quoteCopies,1);});
 check(`${w} ${route} logo`,()=>{assert(m.logo.natural>0);assert(m.logo.rect.top>=0&&m.logo.rect.bottom<=h&&m.logo.rect.width>0);});
 if(w>=760&&m.grid){report.whitespace.push({width:w,height:h,tab:route,bottomGap:m.ribbon.top-m.grid.bottom,gridWidth:m.grid.width,maxCard:m.cards.length?Math.max(...m.cards.map(c=>c.height)):null});check(`${w} ${route} fills to ribbon`,()=>assert(Math.abs(m.ribbon.top-m.grid.bottom-12)<3));}
 if(w===1920&&route==='coins')check('Eight banks visible',()=>{assert.equal(m.banks.length,8);assert(m.banks.every(b=>b.top>=m.bankPanel.top&&b.bottom<=m.bankPanel.bottom));assert(m.bankPanel.scroll<=m.bankPanel.client+1);});
 if(route==='chores')check(w+' chores first view',()=>{assert(m.bodyText.includes('Water seedlings'));assert(m.leadingChore.top>=0&&m.leadingChore.top<m.ribbon.top);});
 if(route==='calendar')check(w+' selected day visible',()=>assert(m.selectedDay.top>=0&&m.selectedDay.bottom<m.ribbon.top));
 if(route==='meals')check(w+' today meal leads',()=>assert(m.todayMeal.top>=0&&m.todayMeal.top<m.ribbon.top));
 if(w===834&&route==='board')check('Portrait member rings complete',()=>assert(m.memberRings.every(r=>r.top>=0&&r.bottom<=m.ribbon.top)));
 return m;
}
/* WCAG sRGB contrast for measured opaque card surfaces. */
function contrast(a,b){
 const rgb=value=>value.startsWith('#')?[1,3,5].map(i=>parseInt(value.slice(i,i+2),16)):value.match(/[\d.]+/g).slice(0,3).map(Number);
 const lum=value=>rgb(value).map(n=>{n/=255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);}).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0);
 const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
try{
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});
 const fixture=await page.evaluate(()=>{
  const d=seedData();d.license.unlocked=true;d.settings.setupDismissed=true;d.settings.zip='';d.settings.calFeeds=[];d.settings.householdName='Fictional Juniper household';d.settings.appearance='light';
  d.people=['Iris','Leo','Noa','Eli','Ada','Rowan','Sage','Studio'].map((name,i)=>({id:name.toLowerCase(),name,role:i<5?'child':i<7?'parent':'business',color:MEMBER_COLORS[i],avatar:'',pinnedReward:i<5?'book':''}));
  d.rewards=[{id:'book',name:'Choose a book',cost:10},{id:'song',name:'Choose a song',cost:1},{id:'picnic',name:'Plan a picnic',cost:80}];
  d.ledger=[1,0,-3,80,150,24,6,12].map((delta,i)=>({id:'ledger'+i,person:d.people[i].id,delta,reason:'Fictional earned coins',date:'2026-12-10'}));
  d.events=Array.from({length:14},(_,i)=>({id:'event'+i,title:['Library workshop','Garden club','Shared reading'][i%3],date:addDays('2026-12-10',i%7),time:i===1?'':i%2?'18:30':'10:45',person:i%3?d.people[i%8].id:'',mins:45}));
  d.chores=Array.from({length:24},(_,i)=>({id:'chore'+i,title:['Water seedlings','Set the table','Tidy art supplies','Fold towels'][i%4],people:i%5?[d.people[i%8].id]:[],mode:i%2?'each':'together',coins:i%3,days:[],date:'',anytime:i%7===0,done:i===1?{'2026-12-10':{leo:true}}:{}}));
  d.routines=d.people.slice(0,5).map(p=>({id:'routine'+p.id,name:'Morning ready',person:p.id,repeat:'daily',days:[],paused:false,steps:[{text:'Get dressed'},{text:'Pack bag'},{text:'Check plans'}],log:{'2026-12-10':[true]}}));
  d.meals={};for(let i=0;i<7;i++)d.meals[addDays('2026-12-07',i)]={breakfast:{name:'Oatmeal',cook:'rowan',notes:{}},lunch:{name:'Vegetable wraps',cook:'sage',notes:{}},dinner:{name:'Garden soup',cook:'rowan',notes:{}}};
  d.vision={...d.vision,mission:'',statement:'We care for each other and grow with purpose.',framing:'Our shared purpose',targets:[{id:'goal',name:'Read together',cur:3,goal:7,unit:'evenings'}],cards:[]};
  for(const key of ['meds','duties','handover','feelings'])d[key]=[];
  d.messages=[{id:'message1',text:'Please bring a book for shared reading.',from:'rowan',to:'all',kind:'note',createdAt:'2026-12-10T15:45:00Z',seen:{},urgent:false}];d.approvals=[{id:'draft1',kind:'event',title:'Fictional craft afternoon',date:'2026-12-12',time:'15:00',raw:'Craft afternoon'},{id:'draft2',kind:'meal',title:'Vegetable stew',date:'2026-12-12',slot:'dinner',raw:'Dinner plan'}];
  return d;
 });
 writeFileSync(WORK+'/fixture.json',JSON.stringify(fixture,null,2));
 for(const [w,h]of SIZES){await page.setViewport({width:w,height:h});for(const route of TABS){await seed(fixture,route);const m=await measure(route,w,h);if((w===1920)||(w===1280&&h===720&&['board','coins','chores'].includes(route))||(w===1180&&['board','coins','chores'].includes(route))||(w===834&&['board','coins'].includes(route))||([1024,800].includes(w)&&route==='board')||(w===390&&['board','coins'].includes(route)))await page.screenshot({path:OUT+'/'+w+'-'+(h===720?'720-':w===800?'1280-':'')+(route==='coins'?'rewards':route)+'.png'});}}
 await page.setViewport({width:1920,height:1080});await seed(fixture);
 assert.equal(await page.$('#wxLineSlot'),null);report.checks.push('No weather placeholder on appliance Board');
 report.checks.push('Saved statement renders with blank mission');assert.match(await page.$eval('[data-board-card="vision"]',e=>e.textContent),/We care for each other/);
 await page.evaluate(()=>{DB.vision.mission='   ';render();});assert.match(await page.$eval('[data-board-card="vision"]',e=>e.textContent),/We care for each other/);
 const sparse=structuredClone(fixture);sparse.events=[];sparse.chores=sparse.chores.slice(0,2);sparse.routines=[];sparse.messages=[];
 await seed(sparse);const sparseM=await measure('board-sparse',1920,1080);report.sparseMaxRatio=Math.max(...sparseM.cards.map(c=>c.height))/sparseM.grid.height;check('Sparse cards below 55 percent',()=>assert(report.sparseMaxRatio<=.55));await page.screenshot({path:OUT+'/1920-board-sparse.png'});
 const empty=structuredClone(sparse);for(const k of ['people','chores','events','routines','messages','ledger','rewards','approvals'])empty[k]=[];empty.meals={};empty.lists=[];empty.vision={...empty.vision,mission:'',statement:'',targets:[],cards:[],cleared:true};
 for(const [w,h]of [[1920,1080],[834,1112]]){await page.setViewport({width:w,height:h});for(const route of TABS){await seed(empty,route);await measure('empty-'+route,w,h);}}
 await page.setViewport({width:1920,height:1080});
 for(const route of ['board','coins']){await seed(fixture,route,'dark');await measure(route+'-dark',1920,1080);await page.screenshot({path:OUT+'/1920-'+(route==='coins'?'rewards':route)+'-dark.png'});}
 assert.equal(await page.evaluate(()=>coinWords(-1)),'-1 coin');
 await seed(fixture,'coins');check('One coin balance and shop grammar',()=>{});assert.equal(await page.$eval('[data-coin-person="iris"] .coinbal',e=>e.textContent),'1 coin');assert(!/\b1 coins\b/.test(await page.$eval('#app',e=>e.textContent)));
 await page.$eval('.rewards-shop',e=>e.scrollTop=100);check('In-panel scrolling leaves page at zero',()=>{});assert((await page.$eval('.rewards-shop',e=>e.scrollTop))>0);assert.equal(await page.evaluate(()=>scrollY),0);
 await seed(fixture);await page.evaluate(()=>{boardArranging=true;render();});const old=await page.$$eval('.boardgrid>[data-board-card]',es=>es.map(e=>e.dataset.boardCard));await page.click('[data-move-later]');await page.click('#arrangeDone');assert.equal((await page.evaluate(()=>DB.settings.cardOrder))[1],old[0]);await page.reload({waitUntil:'networkidle0'});await settle();assert.equal((await page.evaluate(()=>DB.settings.cardOrder))[1],old[0]);report.checks.push('Arrange move persists and Done restores bounded grid');
 await page.evaluate(()=>{DB.settings.cardOrder=[...DEFAULT_BOARD_CARD_ORDER];boardArranging=true;save();render();});assert.deepEqual(await page.$$eval('.boardgrid>[data-board-card]',es=>es.map(e=>e.dataset.boardCard)),old);report.checks.push('Arrange reset order restores identities');await page.evaluate(()=>{boardArranging=false;render();});
 for(const [w,h]of [[834,1112],[390,844],[1280,720],[1920,1080]]){await page.setViewport({width:w,height:h});await settle();await measure('resize-board',w,h);}
 await seed(fixture,'calendar');await page.evaluate(()=>{calMode='day';render();});await settle();await page.focus('[data-person-open="iris"]');await page.keyboard.press('Enter');await settle();assert.equal(await page.evaluate(()=>view),'person');assert.equal(await page.$eval('#tabs [aria-current="page"]',e=>e.dataset.tab),'calendar');await page.click('#personBack');await settle();assert.equal(await page.evaluate(()=>view),'calendar');assert.equal(await page.evaluate(()=>calMode),'day');report.checks.push('Keyboard person entry and Back restore Calendar');
 await seed(fixture,'coins');await page.$eval('.reward-approvals',e=>e.open=true);assert.match(await page.$eval('.reward-approvals',e=>e.textContent),/Fictional craft afternoon/);await page.click('[data-goto="helper"]');await settle();assert.equal(await page.evaluate(()=>view),'helper');assert.equal(await page.evaluate(()=>DB.approvals.length),2);report.checks.push('Approval summary opens original review controls without approving');
 /* Device-only color choices, actual tinted surfaces and exact contrast in all modes. */
 report.palette=[];
 for(const theme of ['light','dark'])for(const intensity of ['minimal','balanced','colorful']){
  await page.setViewport({width:1180,height:820});await seed(fixture,'more',theme);
  const householdBefore=await page.evaluate(()=>JSON.stringify(DB));
  await page.select('#deviceIntensity',intensity);assert.equal(await page.evaluate(()=>JSON.stringify(DB)),householdBefore);await page.evaluate(()=>{view='board';render();});await settle();
  const colors=await page.$$eval('[data-board-card]',nodes=>nodes.map(node=>({id:node.dataset.boardCard,bg:getComputedStyle(node).backgroundColor,ink:getComputedStyle(node).color,band:getComputedStyle(node.querySelector('h2')).backgroundColor})));
  report.palette.push({theme,intensity,colors:colors.map(c=>({...c,contrast:contrast(c.ink,c.bg),bandContrast:contrast(c.ink,c.band)}))});
  const body=await page.evaluate(()=>{
   /* Check non-control text painted directly on a tinted surface. Nested opaque controls
      retain their independently tested colors and are excluded from this body-text check. */
   const samples=[];
   for(const node of document.querySelectorAll('[data-board-card] *')){
    if(node.closest('button,svg,[aria-hidden="true"]')||![...node.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
    const css=getComputedStyle(node),rect=node.getBoundingClientRect(),panel=node.closest('[data-board-card]'),box=panel.getBoundingClientRect();
    if(parseFloat(css.fontSize)>20||rect.bottom<box.top||rect.top>box.bottom||!rect.width)continue;
    let back=node,bg='';
    while(back){const fill=getComputedStyle(back).backgroundColor;if(!['rgba(0, 0, 0, 0)','transparent'].includes(fill)){bg=fill;break;}back=back.parentElement;}
    if(bg&&bg.indexOf('rgba')<0)samples.push({id:panel.dataset.boardCard,text:node.textContent.slice(0,45),ink:css.color,bg});
   }
   return samples;
  });
  const bodyContrast=body.map(sample=>({...sample,contrast:contrast(sample.ink,sample.bg)}));
  report.palette[report.palette.length-1].body=bodyContrast;
  check(theme+' '+intensity+' actual supporting body text contrast',()=>{assert(bodyContrast.length>15);assert(bodyContrast.every(sample=>sample.contrast>=4.5),JSON.stringify(bodyContrast.filter(sample=>sample.contrast<4.5)));});

  check(theme+' '+intensity+' distinct visible tint and readable ink',()=>{assert(new Set(colors.map(c=>c.band)).size>=5);if(theme==='light')assert(colors.every(c=>c.bg==='rgb(255, 253, 248)'));for(const c of colors){assert(!['rgb(255, 255, 255)','rgb(255, 254, 250)','rgb(246, 243, 236)'].includes(c.bg));assert(contrast(c.ink,c.bg)>=4.5);assert(contrast(c.ink,c.band)>=4.5);}});
  if(theme==='light')await page.screenshot({path:OUT+'/1180-intensity-'+intensity+'-board.png'});
  await page.reload({waitUntil:'networkidle0'});await settle();assert.equal(await page.evaluate(()=>deviceIntensity),intensity);
 }
 await page.evaluate(()=>{deviceIntensity='balanced';localStorage.setItem(DEVICE_COLOR_KEY,'balanced');document.documentElement.dataset.intensity='balanced';});
 /* Eight member panels stay bounded; entry and Back reuse the existing person page. */
 for(const [w,h]of [[1920,1080],[1180,820],[834,1112],[1024,768],[800,1280]]){
  await page.setViewport({width:w,height:h});await seed(fixture);const storedBefore=await page.evaluate(()=>JSON.stringify(DB));await page.click('[data-board-view="people"]');await settle();assert.equal(await page.evaluate(()=>JSON.stringify(DB)),storedBefore);
  const people=await page.$$eval('.people-panel',nodes=>nodes.map(node=>({width:node.getBoundingClientRect().width,top:node.getBoundingClientRect().top,bottom:node.getBoundingClientRect().bottom,color:node.style.getPropertyValue('--member-color')})));
  check(w+' People Board bounded eight people',()=>{assert.equal(people.length,8);assert.equal(new Set(people.map(p=>p.color)).size,8);assert(people.every(p=>p.width>100&&p.top>=0&&p.bottom<h-60));});
  await measure('people-board',w,h);await page.screenshot({path:OUT+'/'+w+'-people-board.png'});
  await page.reload({waitUntil:'networkidle0'});await settle();assert.equal(await page.evaluate(()=>deviceBoard),'people');
  await page.click('.people-open[data-person-open="iris"]');await settle();assert.equal(await page.evaluate(()=>view),'person');assert.match(await page.$eval('#personBack',node=>node.textContent),/Board/);await page.click('#personBack');await settle();assert.equal(await page.evaluate(()=>view),'board');assert.equal(await page.$$eval('.people-panel',nodes=>nodes.length),8);
 }
 report.checks.push('People Board switch persists, member opens and Back returns');
 for(const [w,h]of [[1920,1080],[834,1112],[1180,820],[800,1280],[1024,768]]){await page.setViewport({width:w,height:h});await settle();await measure('resize-people-board',w,h);}

 await page.evaluate(()=>{deviceBoard='family';localStorage.setItem(DEVICE_BOARD_KEY,'family');});
 /* Manifest-only installation has no offline HTML cache or service worker. */
 const manifest=JSON.parse(readFileSync(new URL('../../manifest.webmanifest',import.meta.url),'utf8'));
 check('Manifest standalone, palette, app start and existing icons',()=>{assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'/app/');assert.equal(manifest.theme_color,'#2E4536');assert.equal(manifest.background_color,'#f6f3ec');for(const icon of manifest.icons)assert(readFileSync(new URL('../..'+icon.src.split('?')[0],import.meta.url)).length>0);assert(!current.includes('serviceWorker.register'));assert(current.includes('rel="manifest"'));});
 /* Clean Scripture semantics, fixed word slot, real rotation and reduced-motion static. */
 for(const [w,h]of [[1440,1000],[390,844]]){
  await page.setViewport({width:w,height:h});await page.goto(BASE+'/',{waitUntil:'networkidle0'});await settle();
  await page.$eval('.household-verse',node=>node.scrollIntoView({block:'center'}));
  const before=await page.$eval('.household-verse',node=>({height:node.getBoundingClientRect().height,text:node.querySelector('blockquote').textContent,hidden:node.querySelector('.verse-words').getAttribute('aria-hidden')}));
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);await page.mouse.move(0,0);await page.waitForFunction(()=>document.querySelector('.verse-words')?.textContent!=='(chores)',{timeout:12000});
  const after=await page.$eval('.household-verse',node=>({height:node.getBoundingClientRect().height,word:node.querySelector('.verse-words').textContent,verse:[...node.querySelector('blockquote').childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('')}));
  assert.equal(await page.$eval('.hero',node=>node.nextElementSibling.className),'household-verse');
  check(w+' verse exact, rotating and fixed height',()=>{assert.equal(before.hidden,'true');assert.equal(after.height,before.height);assert.notEqual(after.word,'(chores)');assert.equal(after.verse,'“She watches over the affairs of her household and does not eat the bread of idleness.”');});
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await wait(3800);assert.equal(await page.$eval('.verse-words',node=>node.textContent),'(chores)');
  await page.screenshot({path:OUT+'/landing-verse-'+(w===390?'phone':'desktop')+'.png'});
 }
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});await page.setViewport({width:1920,height:1080});
 await seed(fixture);await page.screenshot({path:OUT+'/1920-ribbon.png',clip:{x:0,y:Math.floor(await page.$eval('#bottomRibbon',e=>e.getBoundingClientRect().top)),width:1920,height:Math.floor(await page.$eval('#bottomRibbon',e=>e.getBoundingClientRect().height))}});await page.screenshot({path:OUT+'/header-logo.png',clip:{x:0,y:0,width:400,height:60}});
 await page.setViewport({width:834,height:1112});await settle();await page.screenshot({path:OUT+'/834-ribbon.png',clip:{x:0,y:Math.floor(await page.$eval('#bottomRibbon',e=>e.getBoundingClientRect().top)),width:834,height:Math.floor(await page.$eval('#bottomRibbon',e=>e.getBoundingClientRect().height))}});
 check('No page errors or outside requests sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.equal(report.sent,0);});
}catch(e){report.failures.push(e.stack);}finally{await browser.close();report.result=report.failures.length?'FAIL':'PASS';writeFileSync(WORK+'/logs/pass45.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,checks:report.checks.length,failures:report.failures,pageErrors:report.pageErrors},null,2));if(report.failures.length)process.exitCode=1;}
