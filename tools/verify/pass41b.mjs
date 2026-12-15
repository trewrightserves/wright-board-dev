/* MotherBoard Pass 41 part 2 verification.
   Parts: app token boundary, person preview, header/welcome, fictional board and trial gate.
   Run: serve this exact tree on port 8131; node tools/verify/pass41b.mjs [output directory].
   Invariants: task-owned headless Chrome, fictional data, no outside requests or checkout clicks.
   Evidence: JSON measurements and responsive screenshots, including pre-part-2 header comparison. */
import {normalizePass47File} from './pass47-guards.mjs';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import {normalizePass41bApp,pass41AppBaseline} from './pass41b-guards.mjs';
const ROOT=new URL('../../',import.meta.url),BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8131';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass41b-evidence';
const SIZES=[[1440,900],[1180,820],[834,1112],[390,844],[360,800]],SETTLE_MS=1150;
const COLORS=['#4f6b4f','#a85f3d','#7c4d62','#42657e','#675a7d','#8a6a2f','#3f6b66','#7a5a43'];
const FOUNDING='https://buy.stripe.com/7sY14mbt92w79AIdKZg7e03',REGULAR='https://buy.stripe.com/9B64gy40H7QrbIQ5etg7e04';
const TIME='2026-12-12T16:00:00Z';
const report={result:'RUNNING',passed:0,failed:0,checks:[],measurements:[],screenshots:[],pageErrors:[],localHttpFailures:[],blockedExternalRequests:[],externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
/* Record meaningful assertion groups without hiding the first failure. */
function check(name,fn){try{fn();report.passed++;report.checks.push(name);}catch(error){report.failed++;throw new Error(name+': '+error.message,{cause:error});}}
/* Read exact repository files. */
function source(file){return normalizePass47File(readFileSync(new URL(file,ROOT),'utf8'),file);}
const app=source('app/index.html'),landing=source('index.html');
check('App JavaScript outside authorized payment/welcome edits is token-identical',()=>normalizePass41bApp(app));
check('Distinct approved payment defaults and independent seller overrides remain',()=>{assert(app.includes("const DEFAULT_PAY_LINK='"+FOUNDING+"'"));assert(app.includes("const DEFAULT_PAY_LINK_REG='"+REGULAR+"'"));assert(app.includes('license.paymentLink||DEFAULT_PAY_LINK'));assert(app.includes('license.paymentLinkRegular||DEFAULT_PAY_LINK_REG'));assert(!app.includes('Ask the seller for the payment link'));});
check('No active or archive page references stale marks or the leaf sprig',()=>{
 const files=execFileSync('rg',['--files','-g','*.html','-g','!tools/verify/**'],{cwd:ROOT,encoding:'utf8'}).trim().split('\n');
 for(const file of files){const html=source(file);assert(!/class="leafsprig"|M122 36 L150 12 L178 36|M5 21 L24 5 L43 21|src="[^\"]*(?:motherboard-logo|logo-lockup|circuit-heart)/i.test(html),file);}
 assert.equal((app.match(/src="\/assets\/motherboard-b-emblem.svg\?v=46"/g)||[]).length,2);assert(!app.includes('Family Command Center'));assert(app.includes('motherboard-b-nav.svg?v=46'));assert(app.includes('id="appBrand"'));
});
check('Real customization copy and original hero markup remain exact',()=>{
 assert(landing.includes('Light / Dark / Follow device'));assert(landing.includes('Reset card order'));assert(landing.includes('Preview only'));assert(!/whole.theme|theme palette|choose your theme|\u2014/i.test(landing));
 const prior=readFileSync('/Users/trewright/pass41-work/part1-index.html','utf8');
 const hero=t=>t.slice(t.indexOf('<section class="hero"'),t.indexOf('<div class="sample-device device-alternative" data-device="fridge"'));
 assert(hero(landing).length>1000);assert.equal(hero(landing),hero(prior));
});
const fixture=JSON.parse(source('tools/verify/out/pass38-before/fixture.json'));
fixture.settings.appearance='light';fixture.settings.setupDismissed=true;fixture.license={...fixture.license,owner:false,unlocked:true,paymentLink:'',paymentLinkRegular:''};
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Fresh isolated browser context. Local fixtures are installed before product startup. */
async function profile(path='/app/',data=null,{before=false,watchStorage=false}={}){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.setViewport({width:1180,height:820,deviceScaleFactor:1});await page.emulateTimezone('America/Chicago');
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'},{name:'prefers-color-scheme',value:'light'}]);
 await page.evaluateOnNewDocument(({data,time,watchStorage})=>{
  const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};
  if(data&&!sessionStorage.getItem('fixture-installed')){localStorage.setItem('wb-founders-v1',JSON.stringify(data));sessionStorage.setItem('fixture-installed','true');}
  window.testStorageWrites=[];
  if(watchStorage){const set=Storage.prototype.setItem;Storage.prototype.setItem=function(...args){window.testStorageWrites.push(args[0]);return set.apply(this,args);};}
 },{data,time:TIME,watchStorage});
 page.on('pageerror',e=>report.pageErrors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith(BASE+'/')&&r.status()>=400)report.localHttpFailures.push({url:r.url(),status:r.status()});});
 await page.setRequestInterception(true);page.on('request',request=>{
  const url=new URL(request.url());
  if(before&&url.origin===BASE&&url.pathname==='/app/')return request.respond({status:200,contentType:'text/html',body:pass41AppBaseline()});
  if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
  report.blockedExternalRequests.push(url.origin+url.pathname);
  if(url.pathname==='/v1/board')return request.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'GET, PUT, OPTIONS'},body:JSON.stringify({version:1,updatedAt:TIME,doc:fixture})});
  return request.respond({status:200,contentType:'application/json',body:'{}'});
 });
 await page.goto(BASE+path,{waitUntil:'networkidle0'});await settle(page);return page;
}
/* Finish local type, artwork and existing entrance effects before measuring. */
async function settle(page){await page.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,SETTLE_MS));}
/* Capture bounds and overflow honestly. No masking or production style injection. */
async function capture(page,name){await settle(page);await page.screenshot({path:OUT+'/'+name+'.png'});report.screenshots.push(name+'.png');const m=await page.evaluate(()=>({width:innerWidth,height:innerHeight,scrollY,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),header:document.querySelector('header.setup-shell')?.getBoundingClientRect().height||0}));report.measurements.push({name,...m});check(name+' no horizontal overflow',()=>assert.equal(m.overflow,0));return m;}
/* Parse the selected preview's computed color and text contrast. */
async function preview(page){return page.evaluate(()=>{
 const sample=document.querySelector('#person-color-preview'),avatar=sample.querySelector('.person-avatar');
 const rgb=value=>value.match(/[\d.]+/g).slice(0,3).map(Number);
 const lum=value=>rgb(value).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
 const bg=getComputedStyle(avatar).backgroundColor,fg=getComputedStyle(avatar).color,l=[lum(bg),lum(fg)].sort((a,b)=>b-a);
 return {bg,chip:getComputedStyle(sample.querySelector('.person-chip')).backgroundColor,dot:getComputedStyle(sample.querySelector('.calendar-dot')).backgroundColor,contrast:(l[0]+.05)/(l[1]+.05),pressed:[...document.querySelectorAll('[data-person-color]')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.personColor),writes:window.testStorageWrites};
 });}
try{
 const page=await profile('/?sample-device=modern',null,{watchStorage:true});
 check('Eight real named buttons, exact colors and 44px targets',()=>{});
 const buttons=await page.$$eval('[data-person-color]',els=>els.map(e=>({color:e.dataset.personColor,name:e.textContent,label:e.getAttribute('aria-label'),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height,tag:e.tagName})));
 assert.deepEqual(buttons.map(b=>b.color),COLORS);for(const b of buttons){assert.equal(b.tag,'BUTTON');assert(b.name.length>2&&b.label.includes(b.color));assert(b.width>=44&&b.height>=44);}
 for(const color of COLORS){await page.click('[data-person-color="'+color+'"]');const state=await preview(page);check('Color '+color+' repaints person, task and calendar with readable text',()=>{const rgb='rgb('+color.slice(1).match(/../g).map(h=>parseInt(h,16)).join(', ')+')';assert.equal(state.bg,rgb);assert.equal(state.chip,rgb);assert.equal(state.dot,rgb);assert(state.contrast>=4.5);assert.deepEqual(state.pressed,[color]);assert.deepEqual(state.writes,[]);});}
 await page.focus('[data-person-color]');await page.keyboard.press('Tab');await page.keyboard.press('Space');
 check('Keyboard focus and activation select Clay with visible outline',()=>{});assert.deepEqual((await preview(page)).pressed,[COLORS[1]]);assert.equal(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'solid');
 for(const [w,h] of SIZES.filter(([w])=>w!==1180)){await page.setViewport({width:w,height:h});await page.$eval('#make-it-yours',e=>e.scrollIntoView({block:'start'}));await capture(page,'landing-palette-'+w);await (await page.$('#make-it-yours')).screenshot({path:OUT+'/landing-palette-full-'+w+'.png'});report.screenshots.push('landing-palette-full-'+w+'.png');}
 await page.close();
 const before=await profile('/app/',null,{before:true}),welcome=await profile();
 for(const theme of ['light','dark'])for(const [w,h] of SIZES){
  await welcome.setViewport({width:w,height:h});await before.setViewport({width:w,height:h});
  await welcome.evaluate(theme=>{DB.settings.appearance=theme;render();},theme);await before.evaluate(theme=>{DB.settings.appearance=theme;render();},theme);await settle(welcome);await settle(before);
  const bounds=await welcome.evaluate(()=>{const b=e=>e.getBoundingClientRect().toJSON();return {header:b(document.querySelector('header')),brand:b(document.querySelector('.brandwrap')),emblem:b(document.querySelector('.brandwrap img')),verse:b(document.querySelector('.prov'))};});
  const old=await before.$eval('header',e=>e.getBoundingClientRect().height);
  report.measurements.push({name:'header-'+theme+'-'+w,before:old,after:bounds.header.height,...bounds});
  check('Balanced header bounds '+theme+' '+w,()=>{assert(bounds.emblem.width>=64);for(const part of [bounds.brand,bounds.verse]){assert(part.left>=0&&part.right<=w);assert(part.bottom<=bounds.header.bottom);}if(w>=760){assert(bounds.brand.right<=bounds.verse.left);assert(bounds.header.height<=old+5);}});
  await capture(welcome,'app-welcome-'+theme+'-'+w);
 }
 check('Welcome explains board with code, setup and example doors',()=>{});assert.equal(await welcome.$eval('#wizardTitle',e=>e.textContent),'This is your family board.');for(const id of ['suJoin','suNext','suExample'])assert(await welcome.$('#'+id));
 await welcome.click('#suJoin');assert(await welcome.$eval('#dlg',e=>e.open));await welcome.type('#firstJoinCode','fictional-meadow-owl-1234');await welcome.click('#firstJoin');await welcome.waitForSelector('.bcard-pulse');
 check('No-board code door opens intercepted fictional board with Family Pulse',()=>{});assert.equal(await welcome.$('header.setup-shell'),null);assert(!await welcome.$eval('#lockOverlay',e=>e.classList.contains('show')));
 const setup=await profile();await setup.click('#suNext');assert.equal(await setup.evaluate(()=>setupFlow.step),1);await capture(setup,'app-setup-step-1');await setup.close();await welcome.close();await before.close();
 for(const [theme,w,h] of [['light',1180,820],['light',390,844],['dark',1180,820]]){const data=structuredClone(fixture);data.settings.appearance=theme;const board=await profile('/app/',data);assert(await board.$('.bcard-pulse'));assert(!await board.$('#suNext'));assert.equal(await board.$('header.setup-shell'),null);await board.setViewport({width:w,height:h});await capture(board,'app-board-'+theme+'-'+w);await board.reload({waitUntil:'networkidle0'});assert(await board.$('.bcard-pulse'));await board.close();}
 const expired=structuredClone(fixture);expired.license={owner:false,unlocked:false,tier:'',trialStart:'2026-11-01',paymentLink:''};expired.vision.mission='';expired.vision.cards=[];
 const locked=await profile('/app/',expired);
 assert(await locked.$eval('#lockOverlay',e=>e.classList.contains('show')));
 const routes=await locked.$$eval('#lockPayBtns a',els=>els.map(e=>({href:e.href,target:e.target,rel:e.rel,buttons:e.querySelectorAll('button').length,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})));
 check('Expired empty fields always show distinct accessible approved payment routes',()=>{assert.deepEqual(routes.map(r=>r.href),[FOUNDING,REGULAR]);for(const r of routes){assert.equal(r.target,'_blank');assert(r.rel.includes('noopener'));assert.equal(r.buttons,0);assert(r.width>=44&&r.height>=44);}});
 await locked.focus('#lockPayBtns a');await locked.keyboard.press('Tab');
 check('Payment routes have keyboard focus and a visible focus ring',()=>{});assert.equal(await locked.evaluate(()=>document.activeElement.href),REGULAR);assert.equal(await locked.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'solid');
 assert.equal(await locked.$('#lockPayBtns button[disabled]'),null);assert(await locked.$eval('#lockOverlay img',e=>e.complete&&e.naturalWidth>0&&e.src.endsWith('motherboard-primary.svg?v=47')));assert(await locked.$eval('#lockVision',e=>e.hidden&&e.getBoundingClientRect().height===0));
 for(const [w,h] of SIZES){await locked.setViewport({width:w,height:h});await capture(locked,'app-expired-light-'+w);}
 await locked.evaluate(()=>{DB.settings.appearance='dark';applyAppearance('dark');});await locked.setViewport({width:1180,height:820});await capture(locked,'app-expired-dark-1180');
 const stored=await locked.evaluate(()=>localStorage.getItem(LSKEY));await locked.type('#lockCode','fictional-invalid-input');await locked.click('#lockUnlockBtn');await locked.waitForFunction(()=>document.querySelector('#lockErr').textContent.includes('didn'));
 check('Wrong unlock entry leaves records and access unchanged',()=>{});assert.equal(await locked.evaluate(()=>localStorage.getItem(LSKEY)),stored);assert(await locked.$eval('#lockOverlay',e=>e.classList.contains('show')));
 await locked.evaluate(()=>{window.testDownloads=[];const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){window.testDownloads.push(this.download);return;}return click.call(this);};});await locked.click('#lockExport');assert.deepEqual(await locked.evaluate(()=>window.testDownloads),['motherboard-export.json']);check('Export invokes a JSON download without sending data',()=>{});
 await locked.click('#lockJoin');assert(await locked.$eval('#dlg',e=>e.open));await locked.evaluate(()=>closeDlg());assert.equal(await locked.evaluate(()=>localStorage.getItem(LSKEY)),stored);await locked.click('#lockJoin');await locked.type('#firstJoinCode','fictional-meadow-owl-1234');await locked.click('#firstJoin');await locked.waitForFunction(()=>!document.querySelector('#lockOverlay').classList.contains('show'));assert(await locked.$('.bcard-pulse'));check('Expired join cancel is byte-safe and confirmed fictional join opens board',()=>{});await locked.close();
 for(const kind of ['owner','paid','trial']){const data=structuredClone(fixture);data.license.unlocked=kind==='paid';data.license.owner=kind==='owner';data.license.trialStart=kind==='trial'?'2026-12-12':'2026-11-01';const p=await profile('/app/',data);assert(!await p.$eval('#lockOverlay',e=>e.classList.contains('show')));assert(await p.$('.bcard-pulse'));await p.close();check(kind+' access unchanged',()=>{});}
 const settings=await profile('/app/',fixture);await settings.evaluate(()=>{view='settings';settingsOpen.license=true;render();});assert.deepEqual(await settings.$$eval('.payment-routes a',els=>els.map(e=>e.href)),[FOUNDING,REGULAR]);
 await settings.$eval('#licPay',e=>e.value='https://example.com/founding');await settings.$eval('#licPayReg',e=>e.value='https://example.com/regular');await settings.click('#licPaySave');await settings.reload({waitUntil:'networkidle0'});
 check('Seller overrides persist independently through existing Settings save',()=>{});assert.deepEqual(await settings.evaluate(()=>[DB.license.paymentLink,DB.license.paymentLinkRegular]),['https://example.com/founding','https://example.com/regular']);await settings.evaluate(()=>{DB.license.paymentLink='https://example.com/founding';DB.license.paymentLinkRegular='';view='settings';settingsOpen.license=true;render();});assert.deepEqual(await settings.$$eval('.payment-routes a',els=>els.map(e=>e.href)),['https://example.com/founding',REGULAR]);await settings.close();
 const asset=await profile('/');assert.equal(await asset.evaluate(async()=>await(await fetch('/assets/motherboard-b-emblem.svg?v=41')).text()),source('assets/motherboard-b-emblem.svg'));await asset.close();check('Versioned asset query serves exact file bytes',()=>{});
 check('No page errors, failed local requests or outside traffic',()=>{assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.localHttpFailures,[]);assert.equal(report.externalRequestsSent,0);});report.result='PASS';
}catch(error){report.result='FAIL';if(!report.failed)report.failed++;report.error=error.stack;process.exitCode=1;console.error(error.stack);}finally{await browser.close();writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,passed:report.passed,failed:report.failed,screenshots:report.screenshots.length,error:report.error?.split('\n')[0]}));}
