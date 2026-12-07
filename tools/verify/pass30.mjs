/* Pass 30 coin synthesis verification.
   Parts: fictional ledger math, old-document comparison, real dialogs/PIN, chore defaults, and captures.
   Run: serve this repository on 127.0.0.1:8128, then node tools/verify/pass30.mjs [capture directory].
   Invariants: headless sandboxed Chrome, isolated profiles, no external service writes or live family data.
   Evidence: verification.json and light screenshots at both brief viewports. */
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
const BASE='http://127.0.0.1:8128';
const OUT=process.argv[2]||'/Users/trewright/Applications/Custom_Apps/pass30-shots';
const BASELINE=execFileSync('git',['show','848463d:app/index.html'],{encoding:'utf8'});
const VIEWPORTS=[{width:1180,height:820},{width:1920,height:1080}];
const SETTLE_MS=650;
const CAPTURE_NAV_CLEARANCE_PX=16;
const report={pageErrors:[],captures:[],checks:[]};
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
/* Open an isolated device; intercept optional services so every mutation stays fictional. */
async function profile(old=false){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',error=>report.pageErrors.push(error.message));
  await page.setViewport(VIEWPORTS[0]);await page.emulateTimezone('America/Chicago');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.setRequestInterception(true);
  page.on('request',/* Serve only localhost resources and the explicit prior-commit comparison. */request=>{
    const url=new URL(request.url());
    if(old&&url.href===BASE+'/app/')return request.respond({status:200,contentType:'text/html',body:BASELINE});
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.goto(BASE+'/app/',{waitUntil:'networkidle0'});return {context,page};
}
/* Reset through the real migration and save paths; the fixture intentionally has no new fields. */
async function seed(page,fixture,route='coins'){
  await page.evaluate((data,route)=>{closeDlg();DB=migrate(structuredClone(data));firstRun=false;exampleSession=null;viewer='all';pinUnlocked=false;view=route;save();render();document.querySelector('#celebrate').classList.remove('show');window.scrollTo(0,0);},fixture,route);
}
/* Navigate without changing fixture data or bypassing the view's normal event wiring. */
async function route(page,name){await page.evaluate(name=>{view=name;render();window.scrollTo(0,0);},name);}
/* Read numbers from actual rendered progress, rather than substituting helper output for UI checks. */
async function surfaces(page,amount,linked=true){
  await route(page,'vision');
  const vision=await page.$eval('[data-target-id="goal"]',el=>({text:el.textContent,width:el.querySelector('.bar i').style.width,manual:el.querySelectorAll('[data-tg-plus],[data-tg-minus]').length}));
  assert(vision.text.includes(`${amount} / 100 coins`));assert.equal(vision.width,`${amount}%`);assert.equal(vision.manual,linked?0:2);assert.equal(vision.text.includes('from coins'),linked);
  await route(page,'board');
  const board=await page.$eval('.bcard-vision [data-target-id="goal"]',el=>({text:el.textContent,width:el.querySelector('.bar i').style.width}));
  const ring=await page.$$eval('.bcard-pulse .pulse',els=>els.find(el=>el.querySelector('.ringlbl').textContent==='Goals').querySelector('.ringpct').textContent);
  assert(board.text.includes(`${amount} / 100 coins`));assert.equal(board.width,vision.width);assert.equal(ring,`${amount}%`);
  return {amount,vision,board,ring};
}
/* Use a DOM event only for date input because headless platform date pickers are not portable. */
async function date(page,prefix,value){await page.$eval('#'+prefix+'Date',(el,value)=>{el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));},value);}
/* Wait for established motion/fonts, then capture the actual viewport at the requested dimensions. */
async function shot(page,name,viewport){
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
  await new Promise(resolve=>setTimeout(resolve,SETTLE_MS));
  const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,dialogOverflow:document.querySelector('#dlg').open&&document.querySelector('#dlg').scrollWidth>document.querySelector('#dlg').clientWidth}));
  assert.equal(layout.overflow,false);assert.equal(layout.dialogOverflow,false);
  const file=`${name}-${viewport.width}x${viewport.height}.png`;await page.screenshot({path:OUT+'/'+file});report.captures.push({file,...viewport,...layout});
}
try{
  const {page}=await profile();
  const fixture=await page.evaluate(()=>{
    const data=seedData();data.license.unlocked=true;data.settings.setupDismissed=true;data.settings.appearance='light';
    data.people=[{id:'alex',name:'Alex',role:'parent',color:'#46583f'},{id:'sam',name:'Sam',role:'child',color:'#5b84ad'}];
    data.ledger=[{id:'a-earn',person:'alex',delta:40,reason:'Chores earned',date:'2026-12-07'},{id:'a-spend',person:'alex',delta:-10,reason:'Redeemed: Movie night',date:'2026-12-07'},{id:'a-take',person:'alex',delta:-5,reason:'Parent adjustment',date:'2026-12-07'},{id:'s-earn',person:'sam',delta:20,reason:'Garden job',date:'2026-12-07'},{id:'s-spend',person:'sam',delta:-4,reason:'Redeemed: Choose dessert',date:'2026-12-07'}];
    data.vision={framing:'Together, one day at a time',mission:'Make room for family adventures',statement:'Small efforts add up.',values:[],targets:[{id:'goal',name:'Family adventure',cur:17,goal:100,unit:'coins'}],cards:[],cleared:true};
    data.rewards=[{id:'movie',name:'Movie night',cost:10},{id:'trip',name:'Weekend away',cost:100}];data.chores=[];return data;
  });
  writeFileSync(OUT+'/fixture.json',JSON.stringify(fixture,null,2));await seed(page,fixture);
  const totals=await page.evaluate(()=>({balances:DB.people.map(p=>balance(p.id)),lifetimes:DB.people.map(p=>lifetime(p.id)),family:familyLifetime(),manual:targetCur(DB.vision.targets[0])}));
  assert.deepEqual(totals,{balances:[25,16],lifetimes:[40,20],family:60,manual:17});report.totals=totals;
  assert.match(await page.$eval('[data-coin-person="alex"]',el=>el.textContent),/40 earned so far/);
  assert.deepEqual(await page.evaluate(()=>({ledger:DB.ledger,targets:DB.vision.targets})),{ledger:fixture.ledger,targets:fixture.vision.targets});
  /* Compare actual old and new rendering for the same pre-pass document. */
  const old=await profile(true);await seed(old.page,fixture,'vision');
  const priorVision=await old.page.evaluate(()=>({balance:DB.people.map(p=>balance(p.id)),text:document.querySelector('[data-tg-plus]').parentElement.querySelector('.muted').textContent,width:document.querySelector('[data-tg-plus]').closest('[style="margin:.6rem 0"]').querySelector('.bar i').style.width}));
  await route(old.page,'board');const priorRing=await old.page.$eval('.bcard-pulse .pulse:nth-child(2) .ringpct',el=>el.textContent);
  report.manual=await surfaces(page,17,false);assert.deepEqual(priorVision.balance,totals.balances);assert(report.manual.vision.text.includes(priorVision.text));assert.equal(priorVision.width,report.manual.vision.width);assert.equal(priorRing,report.manual.ring);await old.context.close();
  report.checks.push('Pre-Pass-30 migration preserves ledger, balances, manual target values, Vision bar and Pulse ring');
  await route(page,'vision');await page.click('[data-tg-edit="goal"]');assert.equal(await page.$eval('#teCoins',el=>el.checked),false);await page.click('#teCoins');assert.equal(await page.$eval('#teManual',el=>el.hidden),true);await page.click('#teSave');
  assert.equal(await page.evaluate(()=>DB.vision.targets[0].cur),17);report.linked=await surfaces(page,60);
  await route(page,'vision');await page.click('[data-tg-edit="goal"]');await page.click('#teCoins');assert.equal(await page.$eval('#teManual',el=>el.hidden),false);assert.equal(await page.$eval('#teCur',el=>el.value),'17');await page.click('#teSave');await surfaces(page,17,false);
  await page.evaluate(()=>{DB.vision.targets[0].link='coins';save();});
  await route(page,'vision');await page.type('#tgName','Second goal');await page.click('#tgCoins');await page.click('#tgAdd');assert.equal(await page.evaluate(()=>DB.vision.targets[1].link),'coins');assert.equal(await page.evaluate(()=>DB.vision.targets[1].cur),0);
  await page.evaluate(()=>{DB.vision.targets.pop();save();});await page.reload({waitUntil:'networkidle0'});assert.equal(await page.evaluate(()=>DB.vision.targets[0].link),'coins');await surfaces(page,60);
  report.checks.push('Add/edit linking, hidden manual controls, saved manual fallback, reload, three matching goal surfaces');
  /* Redeem cancellation and double dispatch must leave zero or exactly one append. */
  await route(page,'coins');assert.equal(await page.$eval('[data-redeem="alex:trip"]',el=>el.disabled),true);
  await page.evaluate(()=>{window.celebrations=0;const real=celebrate;celebrate=(...args)=>{window.celebrations++;real(...args);};});
  await page.click('[data-redeem="alex:movie"]');assert.equal(await page.$eval('#redeemMath',el=>el.textContent),"Alex buys Movie night? That's 10 coins out of 25 coins.");await page.click('#coinCancel');assert.equal(await page.evaluate(()=>DB.ledger.length),5);assert.equal(await page.evaluate(()=>celebrations),0);
  await page.click('[data-redeem="alex:movie"]');await page.$eval('#coinBuy',el=>{el.click();el.click();});
  assert.equal(await page.evaluate(()=>DB.ledger.length),6);assert.deepEqual(await page.evaluate(()=>({balance:balance('alex'),lifetime:lifetime('alex'),family:familyLifetime(),celebrations,show:$('#celebrate').classList.contains('show'),title:$('#celTitle').textContent})),{balance:15,lifetime:40,family:60,celebrations:1,show:true,title:'Reward redeemed!'});
  assert.equal(await page.evaluate(()=>DB.ledger.at(-1).reason),'Redeemed: Movie night');
  await page.evaluate(()=>$('#celebrate').classList.remove('show'));await page.click('[data-redeem="alex:movie"]');await page.evaluate(()=>addCoins('alex',1,'Simulated incoming fixture update'));await page.click('#coinBuy');assert.equal(await page.evaluate(()=>DB.ledger.length),7);assert.equal(await page.$eval('#redeemMath',el=>el.textContent),"Alex buys Movie night? That's 10 coins out of 16 coins.");await page.click('#coinCancel');
  report.checks.push('Redeem exact math, unaffordable disabled, Not now zero writes, Buy it one write and unchanged celebration, stale math re-confirmation');
  /* Negative reversal raises lifetime by its positive compensating delta; originals never mutate. */
  await seed(page,fixture);await page.evaluate(async()=>{DB.vision.targets[0].link='coins';DB.settings.pinSalt='fixture-only';DB.settings.pinDigest=await pinDigestFor('1234','fixture-only');save();render();});
  await page.click('[data-coin-reverse="a-take"]');assert.match(await page.$eval('#dlgBody',el=>el.textContent),/Parent PIN/);await page.click('#pinCancel');assert.equal(await page.evaluate(()=>DB.ledger.length),5);
  await page.click('[data-coin-reverse="a-take"]');for(const digit of '1234')await page.click('[data-pin-d="'+digit+'"]');await page.waitForSelector('#coinReverseConfirm');
  assert.match(await page.$eval('#dlgBody',el=>el.textContent),/Reverse this\? -5 for Alex: Parent adjustment\. A correcting entry will be added; the original stays in the history\./);await page.click('#coinCancel');assert.equal(await page.evaluate(()=>DB.ledger.length),5);
  await page.click('[data-coin-reverse="a-take"]');await page.$eval('#coinReverseConfirm',el=>{el.click();el.click();});assert.equal(await page.evaluate(()=>DB.ledger.length),6);
  const reversal=await page.evaluate(()=>DB.ledger.at(-1));assert.deepEqual({person:reversal.person,delta:reversal.delta,reason:reversal.reason,revOf:reversal.revOf},{person:'alex',delta:5,reason:'Reversal: Parent adjustment',revOf:'a-take'});
  assert.deepEqual(await page.evaluate(()=>DB.ledger.slice(0,5)),fixture.ledger);assert.match(await page.$eval('[data-ledger-id="a-take"]',el=>el.textContent),/Reversed/);assert.equal(await page.$('[data-coin-reverse="a-take"]'),null);assert.equal(await page.$('[data-coin-reverse="'+reversal.id+'"]'),null);
  assert.deepEqual(await page.evaluate(()=>({balance:balance('alex'),lifetime:lifetime('alex'),family:familyLifetime()})),{balance:30,lifetime:45,family:65});report.afterNegativeReversal=await surfaces(page,65);
  await route(page,'coins');await page.evaluate(()=>{reverseCoinDialog('a-take');});assert.equal(await page.$eval('#dlg',el=>el.open),false);
  /* A positive award reversal must reduce balance while leaving positive-sum lifetime intact. */
  await page.click('[data-coin-reverse="s-earn"]');await page.click('#coinReverseConfirm');assert.equal(await page.evaluate(()=>DB.ledger.length),7);report.afterPositiveReversal=await page.evaluate(()=>({balance:balance('sam'),lifetime:lifetime('sam'),family:familyLifetime()}));assert.deepEqual(report.afterPositiveReversal,{balance:-4,lifetime:20,family:65});await surfaces(page,65);
  report.checks.push('PIN gate and cancellation, confirmation cancellation, one compensating append, untouched originals, no second reversal, no reversal of corrections, both signs of lifetime math');
  /* Capture a compact family with a real correction so all requested details are readable. */
  await page.evaluate(()=>{DB.ledger.pop();save();});
  for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);
    /* A child's normal Coins view leaves room for the ledger at tablet height; the shop stays real. */
    await page.evaluate(()=>{viewer='sam';DB.rewards=DB.rewards.filter(reward=>reward.id==='movie');});
    await route(page,'coins');
    /* Fixed navigation overlays content; scroll only enough to keep the corrected row above it. */
    await page.evaluate(clearance=>{const row=document.querySelector('[data-ledger-id="a-take"]').getBoundingClientRect(),nav=document.querySelector('#tabs').getBoundingClientRect();window.scrollBy(0,Math.max(0,row.bottom-(innerWidth>=1180?innerHeight:nav.top)+clearance));},CAPTURE_NAV_CLEARANCE_PX);
    const visible=await page.$eval('[data-ledger-id="a-take"]',el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.bottom<(innerWidth>=1180?innerHeight:document.querySelector('#tabs').getBoundingClientRect().top);});
    assert.equal(visible,true,'The reversed row must be visible together with lifetime and balance');
    await shot(page,'coins',viewport);
    await page.evaluate(rewards=>{viewer='all';DB.rewards=rewards;},fixture.rewards);
    await route(page,'vision');await page.$eval('[data-target-id="goal"]',el=>el.closest('.card').scrollIntoView({block:'center'}));await shot(page,'vision-linked',viewport);
    await route(page,'coins');await page.click('[data-redeem="alex:movie"]');assert.equal(await page.$eval('#redeemMath',el=>el.textContent),"Alex buys Movie night? That's 10 coins out of 30 coins.");await shot(page,'redeem',viewport);await page.click('#coinCancel');
  }
  /* Chore values are owned by the user after the first keystroke or chip, including zero. */
  await route(page,'chores');await page.$eval('#chCoins',el=>el.closest('details').open=true);assert.equal(await page.$eval('#chCoins',el=>el.value),'1');
  await page.click('input[name="chSched"][value="onedate"]');assert.equal(await page.$eval('#chCoins',el=>el.value),'1');await date(page,'ch','2026-12-12');assert.equal(await page.$eval('#chCoins',el=>el.value),'5');await date(page,'ch','');assert.equal(await page.$eval('#chCoins',el=>el.value),'1');
  for(const amount of [0,1,2,5,10,20]){await page.click('#chCoinPicks [data-coin-pick="'+amount+'"]');assert.equal(await page.$eval('#chCoins',el=>el.value),String(amount));assert.equal(await page.$$eval('#chCoinPicks [aria-pressed="true"]',els=>els.map(el=>+el.dataset.coinPick)).then(JSON.stringify),JSON.stringify([amount]));}
  await page.click('#chCoinPicks [data-coin-pick="0"]');await date(page,'ch','2026-12-12');assert.equal(await page.$eval('#chCoins',el=>el.value),'0');
  await route(page,'chores');await page.$eval('#chCoins',el=>el.closest('details').open=true);await page.$eval('#chCoins',el=>{el.value='7';el.dispatchEvent(new Event('input',{bubbles:true}));});await page.click('input[name="chSched"][value="onedate"]');await date(page,'ch','2026-12-12');assert.equal(await page.$eval('#chCoins',el=>el.value),'7');assert.equal(await page.$('#chCoinPicks [aria-pressed="true"]'),null);
  await page.type('#chTitle','Saved seven');await page.click('.chWho[value="alex"]');await page.click('#chAdd');const choreId=await page.evaluate(()=>DB.chores.at(-1).id);assert.equal(await page.evaluate(()=>DB.chores.at(-1).coins),7);
  await page.click('[data-chedit="'+choreId+'"]');assert.equal(await page.$eval('#ceCoins',el=>el.value),'7');await page.click('input[name="ceSched"][value="everyday"]');assert.equal(await page.$eval('#ceCoins',el=>el.value),'7');await page.click('#ceCoinPicks [data-coin-pick="2"]');assert.equal(await page.$eval('#ceCoins',el=>el.value),'2');assert.equal(await page.$eval('#ceCoinPicks [data-coin-pick="2"]',el=>el.getAttribute('aria-pressed')),'true');await page.click('#ceSave');assert.equal(await page.evaluate(()=>DB.chores.at(-1).coins),2);
  const beforeTick=await page.evaluate(()=>DB.ledger.length);await page.click('[data-chdone="'+choreId+'"]');await page.evaluate(()=>$('#celebrate').classList.remove('show'));await page.click('[data-chdone="'+choreId+'"]');assert.equal(await page.evaluate(()=>DB.ledger.length),beforeTick+2);assert.deepEqual(await page.evaluate(()=>DB.ledger.slice(-2).map(entry=>entry.delta)),[2,-2]);
  report.checks.push('All six chips and pressed states, standing default 1, real date default 5, clear date 1, touched zero/custom preserved, saved edit value, edit quick pick, tick/untick append unchanged');
  /* Check affected screens at phone/tablet sizes and both palettes, including longer authored history. */
  await page.evaluate(()=>{DB.ledger[0].reason='A long family-authored reason '.repeat(12);save();});
  for(const theme of ['light','dark'])for(const width of [390,834,1180,1920]){
    await page.setViewport({width,height:1080});await page.evaluate(theme=>{DB.settings.appearance=theme;save();},theme);
    for(const name of ['coins','vision','chores','board']){await route(page,name);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${theme} ${width} ${name}`);}
    await route(page,'coins');await page.click('[data-redeem="alex:movie"]');assert.equal(await page.$eval('#dlg',el=>el.scrollWidth>el.clientWidth),false);await page.click('#coinCancel');
  }
  report.checks.push('No overflow on affected screens at 390, 834, 1180 and 1920 in light and dark');
  assert.deepEqual(report.pageErrors,[]);writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
}finally{await browser.close();}
