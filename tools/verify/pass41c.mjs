/* MotherBoard Pass 41c grouped unlock verification.
   Parts: strict source boundaries, runtime-only fictional digests, real input editing, access and palette.
   Run: serve this tree on 8132; node tools/verify/pass41c.mjs [output directory].
   Headless Chrome intercepts every external request; no checkout or real credential is used. */
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';
import {normalizePass41bApp,appTokens,pass41AppBaseline} from './pass41b-guards.mjs';
const ROOT=new URL('../../',import.meta.url),BASE=process.env.MB_VERIFY_BASE||'http://127.0.0.1:8132';
const OUT=process.argv[2]||'/Users/trewright/pass46-evidence/logs/pass41c-evidence';
const FICTION='FAKET-ESTAB-CDEFG',RAW=FICTION.replaceAll('-',''),TIME='2026-12-12T16:00:00Z';
const app=readFileSync(new URL('app/index.html',ROOT),'utf8');
const salt=app.match(/const CODE_SALT='([^']+)'/)[1];
const digest=createHash('sha256').update(salt+FICTION).digest('hex');
const fixture=JSON.parse(readFileSync(new URL('tools/verify/out/pass38-before/fixture.json',ROOT),'utf8'));
fixture.settings.appearance='light';fixture.settings.setupDismissed=true;fixture.vision.mission='';fixture.vision.cards=[];
fixture.license={...fixture.license,owner:false,unlocked:false,tier:'',trialStart:'2026-11-01',paymentLink:'',paymentLinkRegular:''};
const report={result:'RUNNING',checks:[],screenshots:[],pageErrors:[],blockedExternalRequests:0,externalRequestsSent:0};
mkdirSync(OUT,{recursive:true});
/* Count a group only after all related assertions complete. */
async function check(name,fn){await fn();report.checks.push(name);}
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Install an isolated fictional board; inject its digest into the intercepted response only. */
async function profile({license={},tier='founding'}={}){
 const context=await browser.createBrowserContext(),page=await context.newPage();
 await page.setViewport({width:1440,height:900});await page.emulateTimezone('America/Chicago');
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await page.evaluateOnNewDocument(({data,time})=>{
  const RealDate=Date;window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return new RealDate(time).getTime();}};
  if(!sessionStorage.getItem('seeded')){localStorage.setItem('wb-founders-v1',JSON.stringify(data));sessionStorage.setItem('seeded','true');}
 },{data:{...fixture,license:{...fixture.license,...license}},time:TIME});
 page.on('pageerror',error=>report.pageErrors.push(error.message));
 await page.setRequestInterception(true);page.on('request',request=>{
  const url=new URL(request.url());
  if(url.origin===BASE&&url.pathname==='/app/'){
   const body=app.replace(/(const CODE_DIGESTS=\{)([\s\S]*?)(\};)/,function(all,start,values,end){return start+values.replace(new RegExp("("+tier+":\\s*')[a-fA-F0-9]{64}(')"),'$1'+digest+'$2')+end;});
   return request.respond({status:200,contentType:'text/html',body});
  }
  if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
  report.blockedExternalRequests++;return request.respond({status:200,contentType:'application/json',body:'{}'});
 });
 await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return page;
}
/* Read both the formatted value and caret after native editing. */
async function entry(page,id){return page.$eval(id,e=>({value:e.value,start:e.selectionStart,end:e.selectionEnd}));}
/* Clear through a native selection and delete, preserving the real event path. */
async function clear(page,id){await page.focus(id);await page.$eval(id,e=>e.select());await page.keyboard.press('Backspace');}
/* Insert a pasted string through Chrome's native text insertion, triggering the shared input handler. */
async function paste(page,id,text){await clear(page,id);await page.keyboard.sendCharacter(text);}
/* Exercise the same typing, insertion, deletion and selection sequence on either public field. */
async function inputChecks(page,id){
 await check(id+' has associated label and accessible hint plus keyboard attributes',async()=>{
  const attributes=await page.$eval(id,e=>({label:document.querySelector('label[for="'+e.id+'"]').textContent,hint:document.getElementById(e.getAttribute('aria-describedby')).textContent,autocomplete:e.autocomplete,capitalize:e.autocapitalize,spellcheck:e.spellcheck}));
  assert(attributes.label.includes('Unlock code'));assert(attributes.hint.includes('15 characters'));assert.equal(attributes.autocomplete,'off');assert.equal(attributes.capitalize,'characters');assert.equal(attributes.spellcheck,false);
 });
 await check(id+' typing fifteen lowercase characters produces 5-5-5 and caps extra input',async()=>{
  await clear(page,id);await page.type(id,RAW.toLowerCase());assert.deepEqual(await entry(page,id),{value:FICTION,start:17,end:17});await page.type(id,'ZZ');assert.equal((await entry(page,id)).value,FICTION);
 });
 await check(id+' lowercase paste with spaces, no dashes and mixed separators normalizes',async()=>{
  for(const text of [RAW.toLowerCase(),'faket estab cdefg','faket-estab-cdefg','faket / estab._cdefg']){await paste(page,id,text);assert.deepEqual(await entry(page,id),{value:FICTION,start:17,end:17});}
 });
 await check(id+' backspace over first and second dash removes preceding character without trapping caret',async()=>{
  await paste(page,id,'faket');assert.equal((await entry(page,id)).value,'FAKET-');await page.keyboard.press('Backspace');assert.deepEqual(await entry(page,id),{value:'FAKE',start:4,end:4});
  await paste(page,id,'faketestab');await page.keyboard.press('Backspace');assert.deepEqual(await entry(page,id),{value:'FAKET-ESTA',start:10,end:10});
  await page.keyboard.press('Backspace');assert.equal((await entry(page,id)).value,'FAKET-EST');
 });
 await check(id+' mid-string insert, dash deletion and selection replacement keep a usable caret',async()=>{
  await paste(page,id,'faketestab');await page.$eval(id,e=>e.setSelectionRange(6,6));await page.keyboard.press('Backspace');assert.deepEqual(await entry(page,id),{value:'FAKEE-STAB',start:4,end:4});
  await page.keyboard.sendCharacter('t');assert.deepEqual(await entry(page,id),{value:'FAKET-ESTAB-',start:6,end:6});
  await page.$eval(id,e=>e.setSelectionRange(6,11));await page.keyboard.sendCharacter('cdefg');assert.deepEqual(await entry(page,id),{value:'FAKET-CDEFG-',start:12,end:12});
 });
}
try{
 await check('Full token boundary and rotation tolerate only valid digest hex values',()=>{
  normalizePass41bApp(app);
  const rotated=app.replace(/(const CODE_DIGESTS=\{)([\s\S]*?)(\};)/,function(all,start,body,end){return start+body.replace(/'[a-fA-F0-9]{64}'/g,"'"+'a'.repeat(64)+"'")+end;});
  normalizePass41bApp(rotated);assert.equal(appTokens(app),appTokens(rotated));
  assert.throws(()=>normalizePass41bApp(rotated.replace('return trialDaysLeft()>0','return trialDaysLeft()>1')));
  assert.throws(()=>normalizePass41bApp(rotated.replace("'"+'a'.repeat(64)+"'","'bad-digest'")));
  const body=text=>text.slice(text.indexOf('    /* Return unlocked, trial, or expired'),text.indexOf('    /* Return the tier for a matching salted code,')>=0?text.indexOf('    /* Return the tier for a matching salted code,'):text.indexOf('    /* Grouped unlock entry only.'));
  assert.equal(body(app),body(pass41AppBaseline()));
  assert(!app.includes(FICTION));assert(!app.includes(digest),'Fictional digest is never shipped in the app');
 });
 const locked=await profile();
 for(const [width,height] of [[390,844],[1440,900]]){await locked.setViewport({width,height});await locked.screenshot({path:OUT+'/expired-'+width+'.png',fullPage:false});report.screenshots.push('expired-'+width+'.png');assert.equal(await locked.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth)),0);}
 await locked.setViewport({width:1440,height:900});await inputChecks(locked,'#lockCode');
 await check('Hash normalization groups fifteen alphanumerics and malformed values fail safely',async()=>{
  assert.equal(await locked.evaluate(()=>normalizeUnlockCode('  faket / estab_cdefg  ')),FICTION);
  assert.deepEqual(await locked.evaluate(values=>Promise.all(values.map(value=>tryUnlock(value))),['faketestabcdefg','  faket estab cdefg  ','faket / estab_cdefg']),['founding','founding','founding']);
  assert.deepEqual(await locked.evaluate(async()=>{
   const old=sha256hex,seen=[];sha256hex=async text=>{seen.push(text.slice(CODE_SALT.length));return 'no-match';};
   try{for(const value of ['',null,undefined,123,'  wrong!  ','abcd','abcdefghijklmnop'])await tryUnlock(value);}finally{sha256hex=old;}
   return seen;
  }),['123','WRONG!','ABCD','ABCDEFGHIJKLMNOP']);
 });
 await check('Wrong code leaves stored board and gate unchanged',async()=>{
  const stored=await locked.evaluate(()=>localStorage.getItem(LSKEY));await paste(locked,'#lockCode','wrong');await locked.click('#lockUnlockBtn');await locked.waitForFunction(()=>document.querySelector('#lockErr').textContent.includes('didn'));
  assert.equal(await locked.evaluate(()=>localStorage.getItem(LSKEY)),stored);assert(await locked.$eval('#lockOverlay',e=>e.classList.contains('show')));
 });
 await check('Fictional founding digest injected only at runtime unlocks expired fixture and survives reload',async()=>{
  await paste(locked,'#lockCode','faket estab cdefg');await locked.click('#lockUnlockBtn');await locked.waitForFunction(()=>DB.license.unlocked&&!document.querySelector('#lockOverlay').classList.contains('show'));
  assert.equal(await locked.evaluate(()=>DB.license.tier),'founding');await locked.reload({waitUntil:'networkidle0'});assert.equal(await locked.evaluate(()=>licenseState()),'unlocked');assert(!await locked.$eval('#lockOverlay',e=>e.classList.contains('show')));
 });await locked.close();
 const settings=await profile({tier:'regular',license:{trialStart:'2026-12-12'}});
 await settings.evaluate(()=>{view='settings';settingsOpen.license=true;render();});await inputChecks(settings,'#licCode');
 await check('Settings wrong code is safe and fictional regular fixture unlocks',async()=>{
  const stored=await settings.evaluate(()=>localStorage.getItem(LSKEY));await paste(settings,'#licCode','wrong');await settings.click('#licUnlock');await settings.waitForFunction(()=>document.querySelector('#licMsg').textContent.includes('didn'));assert.equal(await settings.evaluate(()=>localStorage.getItem(LSKEY)),stored);
  await paste(settings,'#licCode',RAW.toLowerCase());await settings.click('#licUnlock');await settings.waitForFunction(()=>DB.license.unlocked);assert.equal(await settings.evaluate(()=>DB.license.tier),'regular');
 });await settings.close();
 for(const license of [{unlocked:true,tier:'founding'},{owner:true}]){const page=await profile({license});await check((license.owner?'Owner':'Paid')+' expired-date board retains access without overlay',async()=>{assert.equal(await page.evaluate(()=>licenseState()),'unlocked');assert(!await page.$eval('#lockOverlay',e=>e.classList.contains('show')));});await page.close();}
 const palette=await profile();await palette.goto(BASE+'/?sample-device=modern',{waitUntil:'networkidle0'});
 await check('Landing swatches equal member colors and canonical palette/circuit gold are current',async()=>{
  const colors=app.match(/const MEMBER_COLORS=(\[[^;]+\])/)[1].replaceAll("'",'"');assert.deepEqual(await palette.$$eval('[data-person-color]',els=>els.map(e=>e.dataset.personColor)),JSON.parse(colors));
  const tokens=await palette.evaluate(()=>{const css=getComputedStyle(document.documentElement);return ['--cream','--paper','--ink','--sage','--sage-dark','--gold'].map(name=>css.getPropertyValue(name).trim());});assert.deepEqual(tokens,['#f6f3ec','#FFFDF8','#22322A','#526357','#2E4536','#c5a46d']);assert.equal(await palette.$eval('.trace-map>rect',e=>getComputedStyle(e).stroke),'rgb(197, 164, 109)');
 });await palette.close();
 await check('No browser errors or outside traffic sent',()=>{assert.deepEqual(report.pageErrors,[]);assert.equal(report.externalRequestsSent,0);});
 report.result='PASS';
}catch(error){report.result='FAIL';report.error=error.stack;console.error(error.stack);process.exitCode=1;}finally{await browser.close();writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({result:report.result,groups:report.checks.length,screenshots:report.screenshots.length}));}
