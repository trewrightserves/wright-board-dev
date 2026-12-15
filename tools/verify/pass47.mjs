/* MotherBoard Pass 47 verification.
   Purpose: fictional localhost proof of universal chrome and bounded full-space screens.
   Parts: fixed clock, real-response weather fixtures, hero/progress geometry, controls and screenshots.
   Invariants: no family data, outside network, production writes or payment operations. */
import {closePass47Browser} from './pass47-browser.mjs';
import {normalizePass47App} from './pass47-guards.mjs';
import assert from 'node:assert/strict';

import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';
const BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8147',WORK=process.env.MB_VERIFY_WORK||'/Users/trewright/pass47-work',OUT=WORK+'/screenshots';
const VERIFY_FOCUS=Boolean(process.env.MB_VERIFY_FOCUS),REPORT_NAME=VERIFY_FOCUS?'pass47-focus':'pass47';
const TIME='2026-12-15T16:00:00Z',DAY='2026-12-15',QUOTE='“She watches over the affairs of her household and does not eat the bread of idleness.” Proverbs 31:27';
const SIZES=[[1180,820],[834,1112],[1024,768],[800,1280],[1920,1080],[1440,900],[1280,900],[1280,720],[390,844],[360,800]],TABS=['board','calendar','chores','meals','coins','more','person'];
const report={mode:VERIFY_FOCUS?'focused':'full',checks:[],failures:[],overflow:[],whitespace:[],chrome:[],pageErrors:[],outside:[],sent:0};
mkdirSync(OUT,{recursive:true});mkdirSync(WORK+'/logs',{recursive:true});
/* Record a complete assertion group while retaining every failure for the report. */
function check(name,fn){try{fn();report.checks.push(name);}catch(e){report.failures.push(name+': '+e.message);}}
/* Protect exact stored/access/sync regions with hashes so failures never print their contents. */
const current=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8'),prior=execFileSync('git',['show','HEAD:app/index.html'],{encoding:'utf8'});
const sha=text=>createHash('sha256').update(text).digest('hex');
check('Required baseline and protected access, ledger and sync bytes',()=>{
 assert.equal(sha(normalizePass47App(current)),sha(prior));
 assert.throws(()=>normalizePass47App(current.replace('COLOR_CATEGORIES={stone:', 'COLOR_CATEGORIES={broken:')));
 assert.notEqual(sha(normalizePass47App(current.replace('COIN_JAR_LOW_MAX=33','COIN_JAR_LOW_MAX=34'))),sha(prior));
 assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),'403fa77c8066d4a29f8cf93fcf731b5ada4fffe7');
 for(const [start,end]of [['    /* Append a dated ledger entry;','    /* =============== parent PIN'],['    /* Grouped unlock entry only.','    /* Show remaining trial time'],['    /* Approved Pass 14 routes.','    let lockVisTimer=null;'],['    /* =============== Family Sync','    /* ===============']]){
  if(!current.includes(start))continue;
  const block=text=>{const a=text.indexOf(start),b=text.indexOf(end,a+start.length);assert(a>=0&&b>a);return text.slice(a,b);};assert.equal(sha(block(current)),sha(block(prior)),start);
 }
 for(const regex of [/const CODE_DIGESTS=\{[\s\S]*?\};/,/const CODE_SALT='[^']*'/])assert.equal(sha(current.match(regex)[0]),sha(prior.match(regex)[0]));
 assert(!current.includes('open-meteo.com'));assert(!current.includes('serviceWorker.register'));
});
/* Let fonts, measured tracks and local images settle before taking evidence. */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
const page=await browser.newPage();await page.setViewport({width:1920,height:1080});await page.emulateTimezone('America/Chicago');
await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
await page.evaluateOnNewDocument(time=>{const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[window.fixtureTime||time]));}static now(){return new RealDate(window.fixtureTime||time).getTime();}};},TIME);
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
  return {v:Math.max(0,document.documentElement.scrollHeight-innerHeight),h:Math.max(0,document.documentElement.scrollWidth-innerWidth),ribbon:r(rib),quote:{text:q.textContent,rect:r(q),client:q.clientWidth,scroll:q.scrollWidth,height:q.clientHeight,scrollHeight:q.scrollHeight},nav:[...document.querySelectorAll('#tabs button')].map(r),logo:{rect:r(logo),natural:logo.naturalWidth},grid:g?r(g):null,cards:[...document.querySelectorAll('.boardgrid>[data-board-card]')].map(e=>({id:e.dataset.boardCard,...r(e),scroll:e.scrollHeight,client:e.clientHeight})),banks:[...document.querySelectorAll('[data-coin-person]')].map(e=>({id:e.dataset.coinPerson,...r(e)})),status:getComputedStyle(document.querySelector('.ribbon-status')).display,minFont:Math.min(...[...document.querySelectorAll('#app *,#bottomRibbon *')].filter(e=>e.checkVisibility()&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize))),quoteCopies:[...document.querySelectorAll('#app p,#app blockquote,.ribbon-quote')].filter(e=>e.textContent.includes('She watches over the affairs')).length,bankPanel:banks?{...r(banks),client:banks.clientHeight,scroll:banks.scrollHeight}:null,pulse:pulse?{...r(pulse),rings:[...pulse.querySelectorAll('svg')].map(r)}:null,leadingChore:document.querySelector('.chore-list>.card')?r(document.querySelector('.chore-list>.card')):null,todayMeal:document.querySelector('.meal-today')?r(document.querySelector('.meal-today')):null,selectedDay:document.querySelector('.calendar-agenda h2')?r(document.querySelector('.calendar-agenda h2')):null,hero:document.querySelector('.home-hero')?r(document.querySelector('.home-hero')):null,clockFont:document.querySelector('#boardClockTime')?getComputedStyle(document.querySelector('#boardClockTime')).fontSize:null,next:document.querySelector('.hero-next')?r(document.querySelector('.hero-next')):null,bodyText:document.querySelector('#app').textContent};
 });report.overflow.push({width:w,height:h,tab:route,vertical:m.v,horizontal:m.h});
 report.chrome.push({width:w,height:h,tab:route,hero:m.hero,next:m.next,clockFont:m.clockFont,ribbonHeight:m.ribbon.height,minNavWidth:Math.min(...m.nav.map(n=>n.width)),minNavHeight:Math.min(...m.nav.map(n=>n.height)),minFont:m.minFont,status:m.status});
 check(`${w}x${h} ${route} overflow`,()=>{assert.equal(m.h,0);if(w>=760)assert.equal(m.v,0);});
 check(`${w} ${route} ribbon`,()=>{assert.equal(m.quote.text,QUOTE);assert(m.quote.scroll<=m.quote.client);assert(m.quote.scrollHeight<=m.quote.height);assert(m.quote.rect.left>=0&&m.quote.rect.right<=w&&m.quote.rect.bottom<=h);assert.equal(m.ribbon.bottom,h);assert(m.ribbon.width>=w-1);assert(m.nav.every(n=>n.width>=44&&n.height>=44&&n.bottom<=h));if(w>=760)assert.notEqual(m.status,'none');});
 check(`${w} ${route} type and one verse`,()=>{assert(m.minFont>=12,'Visible text floor '+m.minFont);assert.equal(m.quoteCopies,1);});
 check(`${w} ${route} logo`,()=>{assert(m.logo.natural>0);if(w>=760)assert(m.logo.rect.top>=0&&m.logo.rect.bottom<=h&&m.logo.rect.width>0);});
 if(w>=760&&m.grid){report.whitespace.push({width:w,height:h,tab:route,bottomGap:m.ribbon.top-m.grid.bottom,gridWidth:m.grid.width,maxCard:m.cards.length?Math.max(...m.cards.map(c=>c.height)):null});check(`${w} ${route} fills to ribbon`,()=>assert(Math.abs(m.ribbon.top-m.grid.bottom-12)<3));}
 if(w===1920&&route==='coins')check('Eight banks visible',()=>{assert.equal(m.banks.length,8);assert(m.banks.every(b=>b.top>=m.bankPanel.top&&b.bottom<=m.bankPanel.bottom));assert(m.bankPanel.scroll<=m.bankPanel.client+1);});
 if(route==='chores')check(w+' chores first view',()=>{assert(m.bodyText.includes('Water seedlings'));assert(m.leadingChore.top>=0&&m.leadingChore.top<m.ribbon.top);});
 if(route==='calendar')check(w+' selected day visible',()=>assert(m.selectedDay.top>=0&&m.selectedDay.bottom<m.ribbon.top));
 if(route==='meals')check(w+' today meal leads',()=>assert(m.todayMeal.top>=0&&m.todayMeal.top<m.ribbon.top));
 if(w===834&&route==='board')check('Portrait Pulse rings complete',()=>assert(m.pulse.rings.every(r=>r.top>=m.pulse.top&&r.bottom<=m.pulse.bottom)));
 if(route==='board'){if(!report.boardCards)report.boardCards=[];report.boardCards.push({width:w,height:h,cards:m.cards});}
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
  d.ledger=[1,0,-3,80,150,24,6,12].map((delta,i)=>({id:'ledger'+i,person:d.people[i].id,delta,reason:'Fictional earned coins',date:'2026-12-15'}));
  d.events=Array.from({length:14},(_,i)=>({id:'event'+i,title:['Library workshop','Garden club','Shared reading'][i%3],date:addDays('2026-12-15',i%7),time:i===1?'':i%2?'18:30':'10:45',person:i===0?'iris':i%3?d.people[i%8].id:'',mins:45}));
  d.chores=Array.from({length:27},(_,i)=>{const owner=i%9,p=owner<8?d.people[owner]:null,done=Math.floor(i/9)<[1,2,1,2,1,2,1,1,1][owner];return {id:'chore'+i,title:['Water seedlings','Set the table','Tidy art supplies','Fold towels'][i%4],people:p?[p.id]:[],mode:'each',coins:i%3,days:[],date:'',anytime:false,done:done?{'2026-12-15':{[p?p.id:'all']:true}}:{}};});
  d.routines=d.people.slice(0,5).map(p=>({id:'routine'+p.id,name:'Morning ready',person:p.id,repeat:'daily',days:[],paused:false,steps:[{text:'Get dressed'},{text:'Pack bag'},{text:'Check plans'}],log:{'2026-12-15':[true]}}));
  d.meals={};for(let i=0;i<7;i++)d.meals[addDays('2026-12-14',i)]={breakfast:{name:'Oatmeal',cook:'rowan',notes:{}},lunch:{name:'Vegetable wraps',cook:'sage',notes:{}},dinner:{name:'Garden soup',cook:'rowan',notes:{}}};
  d.vision={...d.vision,mission:'',statement:'We care for each other and grow with purpose.',framing:'Our shared purpose',targets:[{id:'goal',name:'Read together',cur:3,goal:7,unit:'evenings'}],cards:[]};
  for(const key of ['meds','duties','handover','feelings'])d[key]=[];
  d.messages=[{id:'message1',text:'Please bring a book for shared reading.',from:'rowan',to:'all',kind:'note',createdAt:'2026-12-15T15:45:00Z',seen:{},urgent:false}];d.approvals=[{id:'draft1',kind:'event',title:'Fictional craft afternoon',date:'2026-12-12',time:'15:00',raw:'Craft afternoon'},{id:'draft2',kind:'meal',title:'Vegetable stew',date:'2026-12-12',slot:'dinner',raw:'Dinner plan'}];
  return d;
 });
 writeFileSync(WORK+'/fixture.json',JSON.stringify(fixture,null,2));
 /* Pass 47 contract: exact tokens, paper at every intensity, and atomic member migration. */
 const migration=await page.evaluate(()=>{
  const data=seedData();data.settings.appearance='light';data.settings.memberPaletteVersion=undefined;
  data.people=LEGACY_MEMBER_COLORS.map((color,i)=>({id:'legacy'+i,name:'Fictional '+i,color:i%2?color.toUpperCase():color,note:'keep'})).concat([{id:'custom',name:'Custom',color:'#123456',note:'keep'},{id:'other',color:'#abcdef'}]);
  const before=JSON.stringify(data),migrated=migrate(data),again=migrate(migrated);
  const originalElsewhere=structuredClone(data),resultElsewhere=structuredClone(migrated);delete originalElsewhere.people;delete resultElsewhere.people;delete originalElsewhere.settings.memberPaletteVersion;delete resultElsewhere.settings.memberPaletteVersion;
  const personFields=people=>people.map(({color,...fields})=>fields);const peopleData=JSON.stringify(personFields(data.people))===JSON.stringify(personFields(migrated.people));
  const firstColors=migrated.people.map(p=>p.color);migrated.people[0].color=LEGACY_MEMBER_COLORS[0];
  const chosenAfter=migrate(migrated).people[0].color;
  return {untouched:before===JSON.stringify(data),defaults:firstColors.slice(0,8),expected:MEMBER_COLORS,custom:firstColors.slice(8),idempotent:JSON.stringify(again)===JSON.stringify(migrate(again)),peopleData,otherData:JSON.stringify(originalElsewhere)===JSON.stringify(resultElsewhere),chosenAfter,legacy:LEGACY_MEMBER_COLORS[0],ids:migrated.people.map(p=>p.id)};
 });
 check('Exact old defaults remap once; custom choices and all other records survive',()=>{assert(migration.untouched);assert.deepEqual(migration.defaults,migration.expected);assert.deepEqual(migration.custom,['#123456','#abcdef']);assert(migration.idempotent&&migration.otherData&&migration.peopleData);assert.equal(migration.chosenAfter,migration.legacy);assert.equal(migration.ids.length,10);});report.migration=migration;
 const expectedTokens={'--bg':'#f6f3ec','--card':'#fffdf8','--card2':'#f7f2e8','--ink':'#22322a','--ink2':'#526357','--line':'#ddd6c8','--accent':'#2e4536','--ring-track':'#e3ddcf'};
 await seed(fixture);
 const tokens=await page.evaluate(keys=>Object.fromEntries(keys.map(key=>[key,getComputedStyle(document.documentElement).getPropertyValue(key).trim().toLowerCase()])),Object.keys(expectedTokens));
 check('Exact A light root tokens',()=>assert.deepEqual(tokens,expectedTokens));report.tokens=tokens;
 report.intensity=[];
 for(const intensity of ['minimal','balanced','colorful']){
  await page.evaluate(intensity=>{deviceIntensity=intensity;document.documentElement.dataset.intensity=intensity;applyDevicePresentation($('#app'));},intensity);
  const measured=await page.evaluate(()=>({cards:[...document.querySelectorAll('.boardgrid>.card')].map(e=>({surface:getComputedStyle(e).backgroundColor,band:e.style.getPropertyValue('--panel-band')})),next:getComputedStyle(document.querySelector('.hero-next')).backgroundColor,rules:[...document.querySelectorAll('.progress-band button')].map(e=>({width:getComputedStyle(e).borderTopWidth,color:getComputedStyle(e).borderTopColor})),banned:[...document.querySelectorAll('#app *')].map(e=>getComputedStyle(e).backgroundColor).filter(c=>['rgb(241, 223, 160)','rgb(210, 225, 201)','rgb(200, 223, 233)','rgb(237, 198, 173)','rgb(234, 214, 162)','rgb(230, 182, 158)','rgb(247, 240, 217)','rgb(237, 244, 248)','rgb(251, 241, 231)','rgb(241, 229, 239)'].includes(c))}));
  check(intensity+' paper cards, forest hero, member rules and no banned pastel fills',()=>{assert(measured.cards.every(c=>c.surface==='rgb(255, 253, 248)'));assert.equal(measured.next,'rgb(46, 69, 54)');assert(measured.rules.every(r=>r.width==='4px'));assert.deepEqual(measured.banned,[]);});report.intensity.push({intensity,...measured});
 }
 check('Intensity changes bands without changing surfaces',()=>assert.equal(new Set(report.intensity.map(v=>v.cards[0].band)).size,3));
 await page.evaluate(()=>{deviceIntensity='balanced';document.documentElement.dataset.intensity='balanced';});
 /* PNG IHDR and ICO directory prove native dimensions, independent of browser display sizing. */
 for(const [file,size]of [['favicon-16.png',16],['favicon-32.png',32],['apple-touch-icon.png',180],['icon-192.png',192],['icon-512.png',512],['icon-maskable-512.png',512]])check(file+' native dimensions',()=>{const bytes=readFileSync(new URL('../../'+file,import.meta.url));assert.equal(bytes.toString('ascii',1,4),'PNG');assert.equal(bytes.readUInt32BE(16),size);assert.equal(bytes.readUInt32BE(20),size);});
 check('ICO contains 16/32/48 native entries',()=>{const bytes=readFileSync(new URL('../../favicon.ico',import.meta.url));assert.equal(bytes.readUInt16LE(2),1);assert.equal(bytes.readUInt16LE(4),3);assert.deepEqual([0,1,2].map(i=>bytes[6+16*i]),[16,32,48]);});
 check('Transparent line primary and purposeful small vector without raster or filters',()=>{for(const file of ['primary','small','icon','large']){const svg=readFileSync(new URL('../../assets/motherboard-'+file+'.svg',import.meta.url),'utf8');assert(svg.includes('<path')&&svg.includes('<circle'));assert(!/<image|base64|<filter|<text/i.test(svg));if(['primary','small','large'].includes(file))assert(!svg.includes('<rect'));}const primary=readFileSync(new URL('../../assets/motherboard-primary.svg',import.meta.url),'utf8');assert(/M120 184C[^>]+fill="none"/.test(primary));});
 /* Icon size split, guarded at the source and in the shipped pixels. The
    first icon build shipped the chunky solid-heart micro mark at 180 and 512
    and lost the Nano Banana traces; these checks fail closed if that returns.
    Detailed geometry means the primary heart path, hollow, with every node. */
 check('Detailed app icon source keeps hollow heart, chimney, stem, traces and nodes; micro stays favicon only',()=>{
  const icon=readFileSync(new URL('../../assets/motherboard-icon.svg',import.meta.url),'utf8');
  const primary=readFileSync(new URL('../../assets/motherboard-primary.svg',import.meta.url),'utf8');
  const micro=readFileSync(new URL('../../favicon-micro.svg',import.meta.url),'utf8');
  const assets=readFileSync(new URL('./pass47-assets.mjs',import.meta.url),'utf8');
  assert(icon.includes('fill="#2E4536"'));
  /* Same house, heart, echo and trace paths as the primary, not a redraw. */
  for(const path of primary.match(/d="([^"]+)"/g).map(m=>m.slice(3,-1)))assert(icon.includes(path),'icon missing primary path '+path.slice(0,24));
  assert(/M120 184C[^>]+fill="none"/.test(icon));
  assert.equal((icon.match(/<circle/g)||[]).length,11);
  assert(!icon.includes('#DDBE82'),'solid micro heart must not enter the app icon');
  assert(micro.includes('#DDBE82'));
  assert(assets.includes('DETAILED_SIZES=[180,192,512]')&&assets.includes('MICRO_SIZES=[16,32,48]'));
 });
 /* Sample the real PNGs over the local server. A hollow heart means the pixel
    at the heart centre is plain forest; a solid heart would be gold there.
    Gold coverage in the roof band proves traces and nodes rendered, and the
    32px favicon centre stays gold because the micro heart is solid. */
 const iconPixels=await page.evaluate(async base=>{
  const sample=async (file,centreY)=>{
   const img=new Image();img.src=base+'/'+file+'?v=47';await img.decode();
   const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
   const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
   const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
   const pixel=(x,y)=>{const at=(Math.round(y)*canvas.width+Math.round(x))*4;return [data[at],data[at+1],data[at+2],data[at+3]];};
   /* Gold lines are warm and bright; forest is dark and green leaning. */
   let gold=0,roofGold=0;
   for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const [r,g,b,a]=pixel(x,y);if(a>200&&r>140&&r>g&&g>b){gold++;if(y<canvas.height*0.42)roofGold++;}}
   return {file,size:canvas.width,centre:pixel(canvas.width/2,centreY*canvas.height),gold,roofGold};
  };
  /* Heart centre sits at 55.5 percent of the detailed tile; the maskable
     mark is inset to the middle 75 percent, which moves it to 54.2 percent.
     The micro solid heart centre is near 58 percent of the favicon. */
  return [await sample('apple-touch-icon.png',0.555),await sample('icon-192.png',0.555),await sample('icon-512.png',0.555),await sample('icon-maskable-512.png',0.542),await sample('favicon-32.png',0.58)];
 },BASE);
 report.iconPixels=iconPixels;
 check('Shipped 180/192/512/maskable pixels are hollow-heart detailed; 32px micro stays solid',()=>{
  for(const icon of iconPixels.slice(0,4)){
   assert.deepEqual(icon.centre.slice(0,3),[46,69,54],icon.file+' heart centre must be forest, got '+icon.centre);
   assert(icon.roofGold>icon.size,icon.file+' roof traces and nodes missing');
   assert(icon.gold>icon.size*3,icon.file+' gold linework too faint');
  }
  const micro=iconPixels[4];assert(micro.centre[0]>140&&micro.centre[0]>micro.centre[2],'micro heart must stay solid gold');
 });
 check('All live HTML icon/brand links resolve; no B or inline legacy logo remains',()=>{for(const file of ['index.html','app/index.html','start/index.html','help/index.html','whats-new/index.html','roadmap/index.html','wright-board-founders-edition.html']){const html=readFileSync(new URL('../../'+file,import.meta.url),'utf8');assert(!/motherboard-b-|mbn-heart|mb-board/.test(html),file);for(const match of html.matchAll(/(?:href|src)="([^"]*(?:favicon|apple-touch-icon|motherboard-(?:small|primary)|manifest)[^"]*)"/g)){const path=match[1].split('?')[0];assert(readFileSync(new URL('../../'+path.replace(/^\//,''),import.meta.url)).length>0);}}});
 check('Versioned manifest, maskable safe area and no service worker',()=>{const manifest=JSON.parse(readFileSync(new URL('../../manifest.webmanifest',import.meta.url)));assert.equal(manifest.theme_color,'#2E4536');assert.equal(manifest.start_url,'/app/');assert(manifest.icons.some(i=>i.purpose==='maskable'));for(const icon of manifest.icons){assert(icon.src.endsWith('?v=47'));assert(readFileSync(new URL('../../'+icon.src.slice(1).split('?')[0],import.meta.url)).length>0);}});
 check('One Pass 47 release entry without prices',()=>{const release=readFileSync(new URL('../../whats-new/index.html',import.meta.url),'utf8');const entries=release.match(/<!-- PASS47 ENTRY START -->[\s\S]*?<!-- PASS47 ENTRY END -->/g);assert.equal(entries.length,1);assert(!/\$|\u2014/.test(entries[0]));});

 for(const [w,h]of (VERIFY_FOCUS?[SIZES[0]]:SIZES)){await page.setViewport({width:w,height:h});for(const route of TABS){await seed(fixture,route);const m=await measure(route,w,h);if((w===1920)||(w===1280&&h===720&&['board','coins','chores'].includes(route))||(w===1180&&['board','coins','chores'].includes(route))||(w===834&&['board','coins'].includes(route))||([1024,800].includes(w)&&route==='board')||(w===390&&['board','coins'].includes(route)))await page.screenshot({path:OUT+'/'+w+'-'+(h===720?'720-':w===800?'1280-':'')+(route==='coins'?'rewards':route)+'.png'});}}
 await page.setViewport({width:1920,height:1080});await seed(fixture);


 /* Weather parses recorded real public responses; all simulated requests are intercepted locally. */
 const weatherFixtures=Object.fromEntries(['zip','points','hourly','daily'].map(name=>[name,JSON.parse(readFileSync(new URL('./fixtures/pass46/'+name+'.json',import.meta.url),'utf8'))]));
 await page.setViewport({width:1180,height:820});await seed(fixture);
 await page.screenshot({path:OUT+'/no-location-board.png'});await page.click('[data-weather-setup]');await page.screenshot({path:OUT+'/weather-setup.png'});await page.evaluate(()=>closeDlg());
 const weatherTests=await page.evaluate(async fixtures=>{
  const results=[],before=JSON.stringify(DB),original=window.fetch,requests=[],requestOptions=[];
  const oldCache=localStorage.getItem(WEATHER_CACHE_KEY);localStorage.setItem(WEATHER_CACHE_KEY,JSON.stringify({key:'invalid'}));results.push(readWeatherLocal(WEATHER_CACHE_KEY)===null);if(oldCache)localStorage.setItem(WEATHER_CACHE_KEY,oldCache);else localStorage.removeItem(WEATHER_CACHE_KEY);
  const place=weatherPlace(fixtures.zip.body);if(String(place.lat).split('.')[1]?.length>3)throw Error('Unrounded latitude');
  weatherLocation=place;weatherLocation.unit='C';results.push(weatherTemperature(32)===0);weatherLocation.unit='F';results.push(weatherTemperature(0,'C')===32);
  let misses=false;try{weatherPlace({});}catch(e){misses=true;}results.push(misses);let malformed=false;try{parseWeather({properties:{periods:{}}},{});}catch(e){malformed=true;}results.push(malformed);
  let unsafe=false;try{nwsURL('https://example.com/forecast');}catch(e){unsafe=true;}results.push(unsafe);
  window.fetch=async (url,options)=>{requests.push(String(url));requestOptions.push({referrer:options.referrer,credentials:options.credentials});const fixture=Object.values(fixtures).find(f=>f.url===String(url));return {ok:!!fixture,status:fixture?200:404,json:async()=>fixture.body};};
  weatherSnapshot=null;weatherAttempt=0;await loadWeather();results.push(!!weatherSnapshot&&weatherSnapshot.hours.length>5);results.push(!weatherLineHTML().includes('<button')&&weatherLineHTML().includes('Hourly forecast'));const count=requests.length;await loadWeather();results.push(requests.length===count);
  const period=weatherSnapshot.hours.find(p=>new Date(p.endTime).getTime()>Date.now()),oldForecast=period.shortForecast,oldPop=period.probabilityOfPrecipitation;period.shortForecast='Chance Light Rain';period.probabilityOfPrecipitation={value:50};results.push(weatherCardHTML().includes('50% rain chance from'));period.probabilityOfPrecipitation={value:0};results.push(!weatherCardHTML().includes('rain chance'));period.shortForecast=oldForecast;period.probabilityOfPrecipitation=oldPop;
  const saved=weatherSnapshot;weatherSnapshot.at=Date.now()-WEATHER_TTL_MS-1;weatherAttempt=0;window.fetch=async()=>{throw Error('Fixture offline');};await loadWeather();results.push(wxErr&&weatherSnapshot===saved&&weatherCardHTML().includes('Stale'));
  results.push(JSON.stringify(DB)===before);results.push(requestOptions.every(options=>options.referrer===''&&options.credentials==='omit'));
  weatherSnapshot=null;storeWeatherLocal(WEATHER_CACHE_KEY,null);weatherAttempt=0;let resolvePoint;window.fetch=()=>new Promise(resolve=>{resolvePoint=resolve;});const pending=loadWeather();weatherLocation=null;resolvePoint({ok:true,json:async()=>fixtures.points.body});await pending;results.push(weatherSnapshot===null&&readWeatherLocal(WEATHER_CACHE_KEY)===null&&weatherCardHTML().includes('Add weather'));
  window.fetch=original;weatherLocation=null;weatherSnapshot=null;weatherAttempt=0;wxErr=false;return {results,requests};
 },weatherFixtures);
 check('Weather fixture parsing, units, cache, failure, privacy',()=>{assert(weatherTests.results.every(Boolean),JSON.stringify(weatherTests));assert(weatherTests.requests.every(url=>/^https:\/\/api\.weather\.gov\//.test(url)));assert(!weatherTests.requests.some(url=>/family|household|iris|juniper/i.test(url)));});report.weather=weatherTests;
 /* Real-fetched fixture screenshot uses its actual collection day, without invented weather. */
 await page.evaluate(({fixtures,time})=>{window.fixtureTime=time;weatherLocation=weatherPlace(fixtures.zip.body);weatherSnapshot={key:weatherLocation.lat+','+weatherLocation.lon,at:Date.now(),urls:{hourly:fixtures.hourly.url,daily:fixtures.daily.url},...parseWeather(fixtures.hourly.body,fixtures.daily.body)};render();},{fixtures:weatherFixtures,time:new Date().toISOString()});await settle();await page.screenshot({path:OUT+'/1180-weather-board.png'});
 report.weatherGeometry=await page.evaluate(()=>({hero:document.querySelector('.home-hero').getBoundingClientRect().toJSON(),text:document.querySelector('#heroWeather').textContent}));
 await page.evaluate(()=>{weatherLocation=null;weatherSnapshot=null;window.fixtureTime=null;});
 /* Five plain calendar records versus an eight-row list, using real saved event fields. */
 report.listProof=[];
 for(const width of [1180,1920])for(const count of [5,8]){await page.setViewport({width,height:width===1180?820:1080});const listFixture=structuredClone(fixture);listFixture.events=Array.from({length:count},(_,i)=>({id:'proof'+i,title:'Workshop '+(i+1),date:DAY,time:'1'+i+':30',person:'iris',mins:30}));await seed(listFixture);const proof=await page.$eval('[data-board-card="calendar"]',e=>({height:e.clientHeight,scroll:e.scrollHeight,rows:[...e.querySelectorAll('.calrow')].map(n=>({top:n.offsetTop,height:n.offsetHeight})),card:e.getBoundingClientRect().toJSON()}));report.listProof.push({width,count,...proof});await page.screenshot({path:OUT+'/'+width+'-'+count+'-items.png'});if(count===5)check(width+' five calendar rows visible',()=>assert(proof.scroll<=proof.height+1,JSON.stringify(proof)));}
 await page.setViewport({width:1920,height:1080});await seed(fixture);await page.evaluate(()=>{boardArranging=true;render();});const ids=await page.$$eval('.boardgrid>[data-board-card]',es=>es.map(e=>e.dataset.boardCard));assert(ids.includes('clock')&&ids.includes('sync')&&ids.includes('responsibilities'));await page.click('[data-move-later]');await page.click('#arrangeDone');const savedOrder=await page.evaluate(()=>DB.settings.cardOrder);await page.reload({waitUntil:'networkidle0'});assert.deepEqual(await page.evaluate(()=>DB.settings.cardOrder),savedOrder);report.checks.push('Arrange absorbed ids retained and saved move survives reload');
 await seed(fixture);const progress=await page.evaluate(()=>{const expected=choreDueState(todayStr()).pairs;return [...document.querySelectorAll('.progress-band [data-counter-owner]')].map(e=>{const rows=expected.filter(x=>x.person===e.dataset.counterOwner);return {text:e.querySelector('b').textContent,expected:rows.length?rows.filter(x=>x.done).length+'/'+rows.length:'–'};});});check('Member rings match existing chore due pairs',()=>assert(progress.every(p=>p.text===p.expected)));await page.click('.progress-band [data-counter-owner="iris"]');assert.equal(await page.evaluate(()=>view),'person');await page.click('#personBack');assert.equal(await page.evaluate(()=>view),'board');report.checks.push('Progress opens real person detail and Back restores Board');
 const geographic=await page.evaluate(async()=>{let requested=0;const descriptor=Object.getOwnPropertyDescriptor(navigator,'geolocation');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(success,error){requested++;error({code:1});}}});openWeatherSetup();const before=requested;$('#weatherLocate').click();const after=requested,text=$('#weatherSetupStatus').textContent;closeDlg();if(descriptor)Object.defineProperty(navigator,'geolocation',descriptor);else delete navigator.geolocation;return {before,after,text};});check('Geolocation runs only on explicit tap and handles denial',()=>{assert.equal(geographic.before,0);assert.equal(geographic.after,1);assert.match(geographic.text,/Enter a US ZIP/);});
 report.heroContrast=[];
 for(const theme of ['light','dark']){await page.setViewport({width:1180,height:820});await seed(fixture,'board',theme);const colors=await page.$$eval('.home-hero .card,.progress-band button',nodes=>nodes.map(e=>({ink:getComputedStyle(e).color,bg:getComputedStyle(e).backgroundColor})).filter(c=>c.bg!=='rgba(0, 0, 0, 0)'));const samples=colors.map(c=>({...c,ratio:contrast(c.ink,c.bg)}));report.heroContrast.push({theme,samples});check(theme+' hero and member body contrast',()=>{assert(samples.length>=9);assert(samples.every(c=>c.ratio>=4.5));});}
 check('No browser page errors',()=>assert.deepEqual(report.pageErrors,[]));
 await page.setViewport({width:1180,height:820});await seed(fixture);await page.evaluate(fixtures=>{weatherLocation=weatherPlace(fixtures.zip.body);const data=parseWeather(fixtures.hourly.body,fixtures.daily.body);weatherSnapshot={...data,key:weatherLocation.lat+','+weatherLocation.lon,at:Date.now()};render();},weatherFixtures);await settle();await page.screenshot({path:OUT+'/1180-board-weather.png'});
 await page.setViewport({width:1920,height:1080});await seed(fixture,'board','dark');await page.screenshot({path:OUT+'/dark-board.png'});
 await seed(fixture,'board');await page.click('#fullscreenToggle');await settle();await page.screenshot({path:OUT+'/fullscreen-state.png'});
 report.fullscreen=await page.$eval('#fullscreenToggle',e=>({label:e.getAttribute('aria-label'),pressed:e.getAttribute('aria-pressed')}));
 await page.click('#fullscreenToggle');
 const fallback=await page.evaluate(async()=>{const root=document.documentElement,request=root.requestFullscreen,webkit=root.webkitRequestFullscreen;root.requestFullscreen=undefined;root.webkitRequestFullscreen=undefined;await toggleFullscreen();const text=$('#dlg').textContent;root.requestFullscreen=request;root.webkitRequestFullscreen=webkit;return text;});check('Fullscreen unsupported fallback is honest',()=>assert.match(fallback,/Add to Home Screen/));await page.screenshot({path:OUT+'/fullscreen-fallback.png'});await page.evaluate(()=>closeDlg());
 await seed(fixture);await page.evaluate(()=>{deviceBoard='people';render();});await settle();await page.screenshot({path:OUT+'/1920-people-board.png'});
 for(const width of [1920,1180]){await page.setViewport({width,height:width===1920?1080:820});await seed(fixture);const box=await page.$eval('#bottomRibbon',e=>e.getBoundingClientRect().toJSON());await page.screenshot({path:OUT+'/'+width+'-ribbon.png',clip:{x:0,y:box.y,width,height:box.height}});}
}catch(e){report.failures.push(e.stack);}finally{await closePass47Browser(browser);report.result=report.failures.length?'FAIL':'PASS';writeFileSync(WORK+'/logs/'+REPORT_NAME+'.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,checks:report.checks.length,failures:report.failures,pageErrors:report.pageErrors},null,2));if(report.failures.length)process.exitCode=1;process.exit(process.exitCode||0);}
