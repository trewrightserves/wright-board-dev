/* Pass 20 Appearance verification.
   Parts: source invariants, first-paint probes, front-door journeys, palette pairs, and family sync.
   Flow: compare e51d3cf, drive isolated households at both tablet sizes, then exercise shared choices.
   Invariants: no production requests or real family data; both pinned palettes keep all declarations.
   Run: node --expose-internals tools/verify/pass20.mjs with this repo served on localhost:8118.
   Evidence: assets/pass20/ contains screenshots and verification.json. Chrome runs headless. */
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
const require=createRequire(import.meta.url),acorn=require('internal/deps/acorn/acorn/dist/acorn');
const BASE='http://localhost:8118',BASELINE='e51d3cf',OUT='assets/pass20';
const VIEWPORTS=[{width:834,height:1112},{width:1180,height:820}];
const LIGHT_BG='rgb(253, 251, 247)',DARK_BG='rgb(19, 30, 30)';
const STORAGE_KEY='wb-founders-v1',WAIT_MS=10000;
const results={baseline:BASELINE,frontDoor:[],settings:[],palettePairs:[],boot:[],sync:[],pageErrors:[],transport:'Isolated in-memory versioned API; all non-local requests intercepted.'};
mkdirSync(OUT,{recursive:true});
/* Read the exact requested baseline independently of the current branch tip. */
function before(file){return execFileSync('git',['show',`${BASELINE}:${file}`],{encoding:'utf8'});}
/* Read executable blocks so the new head boot cannot hide changes in the original app script. */
function scripts(html){return [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(/* Keep script source order so the main application remains the last block. */m=>m[1]);}
/* Remove parser positions while preserving every behavior-relevant AST field. */
function clean(node){if(Array.isArray(node))return node.map(clean);if(!node||typeof node!=='object')return node;const out={};for(const [key,value]of Object.entries(node)){if(!['start','end','raw'].includes(key))out[key]=clean(value);}return out;}
const appBefore=before('app/index.html'),appAfter=readFileSync('app/index.html','utf8');
const oldAST=acorn.parse(scripts(appBefore).at(-1),{ecmaVersion:'latest'}),newAST=acorn.parse(scripts(appAfter).at(-1),{ecmaVersion:'latest'});
const changedFunctions=new Set(['migrate','save','applyServerDoc','render','wireSettingsChrome','vSettings']);
/* Exclude only reviewed theme integration points; every other original statement must be identical. */
function outsideTheme(node){return !(node.type==='FunctionDeclaration'&&changedFunctions.has(node.id.name))&&!(node.type==='VariableDeclaration'&&node.declarations[0].id.name==='LSKEY')&&!(node.type==='ExpressionStatement'&&node.expression.callee?.object?.name==='appearanceDevice');}
assert.deepEqual(clean(newAST.body.filter(outsideTheme)),clean(oldAST.body.filter(outsideTheme)));
const oldSeed=oldAST.body.find(/* Locate the demo generator for an explicit unchanged-data check. */n=>n.id?.name==='seedData');
const newSeed=newAST.body.find(/* Locate the current generator without executing fictional data. */n=>n.id?.name==='seedData');
assert.deepEqual(clean(oldSeed),clean(newSeed));
assert.equal(readFileSync('index.html','utf8'),before('index.html'));
assert.equal((appBefore.match(/@media\s*\(prefers-color-scheme:\s*dark\)/g)||[]).length,6);
for(const file of ['app/index.html','start/index.html','help/index.html'])assert(!/@media\s*\(prefers-color-scheme/.test(readFileSync(file,'utf8')));
results.source={landingBytesIdentical:true,seedASTIdentical:true,statementsOutsideReviewedThemeFunctionsIdentical:true,convertedDarkMediaBlocks:6};
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--disable-gpu']});
let server=null,gets=0,puts=0;
/* Create an isolated browser profile with deterministic visuals and an entirely local fake transport.
   html overrides a route only for baseline pairs or boot-only probes. storage seeds boot edge cases. */
async function profile(viewport,device,{html,route='/app/',storage,disableStorage=false}={}){
  const context=await browser.createBrowserContext(),page=await context.newPage();
  page.on('pageerror',/* Retain every browser error across every navigation, including baseline runs. */e=>results.pageErrors.push(e.message));
  await page.setViewport(viewport);
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:device},{name:'prefers-reduced-motion',value:'reduce'}]);
  await page.evaluateOnNewDocument(/* Freeze only test clocks and randomness; record the first rendered frame before tests act. */(storage,disableStorage)=>{
    const RealDate=Date,now=new RealDate('2026-12-05T12:00:00-06:00').getTime();
    window.Date=class extends RealDate{
      /* Keep normal explicit dates while fixing the test's present moment. */
      constructor(...args){super(...(args.length?args:[now]));}
      /* Return the fixed present moment so trial and calendar labels stay comparable. */
      static now(){return now;}
    };
    let seed=20;
    /* Make generated household identifiers stable across paired pages. */
    Math.random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
    if(storage!==undefined&&!sessionStorage.getItem('pass20-seeded')){localStorage.setItem('wb-founders-v1',storage);sessionStorage.setItem('pass20-seeded','yes');}
    if(disableStorage)Object.defineProperty(window,'localStorage',{/* Exercise browser storage denial without making boot fatal. */get(){throw new DOMException('Test storage denial','SecurityError');}});
    requestAnimationFrame(/* Observe the first rendering opportunity, before any driver mutation. */()=>{
      window.firstFrame={theme:document.documentElement.dataset.theme||null,bg:document.body?getComputedStyle(document.body).backgroundColor:null,scheme:getComputedStyle(document.documentElement).colorScheme};
    });
  },storage,disableStorage);
  await page.setRequestInterception(true);
  page.on('request',/* Answer fake sync locally and keep all optional external services off the network. */request=>{
    const url=request.url(),headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, PUT, POST, OPTIONS'};
    if(url.includes('sync.mothering.app/v1/board')){
      if(request.method()==='OPTIONS')return request.respond({status:204,headers});
      if(request.method()==='GET'){gets++;return request.respond({status:server?200:404,headers,contentType:'application/json',body:JSON.stringify(server||{})});}
      if(request.method()==='PUT'){
        puts++;const data=JSON.parse(request.postData());
        if(data.baseVersion!==(server?.version||0))return request.respond({status:409,headers,contentType:'application/json',body:JSON.stringify({currentVersion:server.version})});
        server={doc:data.doc,version:(server?.version||0)+1,updatedAt:'2026-12-05T18:00:00.000Z'};
        return request.respond({status:200,headers,contentType:'application/json',body:JSON.stringify(server)});
      }
    }
    if(html&&url===BASE+route)return request.respond({status:200,contentType:'text/html',body:html});
    if(!url.startsWith(BASE)&&!url.startsWith('data:')&&!url.startsWith('blob:'))return request.respond({status:200,headers,contentType:'application/json',body:'{}'});
    return request.continue();
  });
  return {context,page};
}
/* Navigate with the real HTML and wait for the first-frame probe and local fonts. */
async function visit(page,route){await page.goto(BASE+route,{waitUntil:'networkidle0'});await page.waitForFunction(/* Rendering must have happened before assertions or screenshots. */()=>!!window.firstFrame,{timeout:WAIT_MS});await page.evaluate(/* Settle text metrics before comparing pixels. */()=>document.fonts.ready);}
/* Assert the actual root selection, body background, native control scheme, and horizontal fit. */
async function theme(page,expected,first=false){
  const state=await page.evaluate(/* Read rendered styles independently of the saved setting. */()=>({theme:document.documentElement.dataset.theme,bg:getComputedStyle(document.body).backgroundColor,scheme:getComputedStyle(document.documentElement).colorScheme,overflow:document.documentElement.scrollWidth>innerWidth,first:window.firstFrame}));
  assert.equal(state.theme,expected);assert.equal(state.bg,expected==='dark'?DARK_BG:LIGHT_BG);assert.equal(state.scheme,expected);assert.equal(state.overflow,false);
  if(first){assert.equal(state.first.theme,expected);assert.equal(state.first.bg,state.bg);assert.equal(state.first.scheme,expected);}
  return state;
}
/* Capture the visible viewport with a name that identifies device, surface, and tablet size. */
async function capture(page,name,viewport){await page.evaluate(/* Keep matching page positions in all evidence. */()=>window.scrollTo(0,0));return Buffer.from(await page.screenshot({path:`${OUT}/${name}-${viewport.width}x${viewport.height}.png`}));}
/* Advance the actual wizard using fictional household details and its normal button handlers. */
async function completeWizard(page){
  await page.click('#suNext');
  await page.type('#suName','Pass 20 Home');await page.type('#suZip','36801');await page.type('#suOwn','Taylor');await page.click('#suNext');
  await page.click('#suSkip');await page.click('#suSkip');await page.type('#suEmail','pass20@example.invalid');await page.click('#suNext');
  await page.waitForSelector('#messagesCard');
  assert.equal(await page.evaluate(/* Setup should start the usual trial and store only real household records. */()=>licenseState()),'trial');
  assert.equal(await page.evaluate(/* Theme work must not copy fictional demo family members into the new household. */()=>DB.people.length),1);
}
/* Read flattened CSS declarations without selectors or media wrappers, preserving exact order and values. */
async function declarations(page,html){return page.evaluate(/* Parse styles using the browser, including gradients and quoted data URLs. */html=>{
  const css=html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i)[1],sheet=new CSSStyleSheet();sheet.replaceSync(css);
  /* Flatten containers so moving a media rule to a theme selector cannot hide a declaration edit. */
  function flatten(rules){return [...rules].flatMap(/* Retain declarations in their original cascade order. */r=>r.cssRules?flatten(r.cssRules):r.style?[r.style.cssText]:[]);}
  return flatten(sheet.cssRules);
},html);}
try{
  /* Front-door journey: each device and size begins with empty local storage, then creates a real household. */
  for(const viewport of VIEWPORTS)for(const device of ['dark','light']){
    server=null;const {context,page}=await profile(viewport,device);
    for(const [surface,route]of [['landing','/'],['start','/start/'],['help','/help/']]){
      await visit(page,route);
      assert.equal(await page.evaluate(/* Public surfaces keep the same warm page regardless of the device. */()=>getComputedStyle(document.body).backgroundColor),LIGHT_BG);
      assert.equal(await page.evaluate(/* Public entry points must not offer an Appearance switch. */()=>!!document.querySelector('#appearanceChoice')),false);
      await capture(page,`${device}-${surface}`,viewport);
      results.frontDoor.push({device,...viewport,surface,light:true});
    }
    await visit(page,'/app/');await theme(page,'light',true);await capture(page,`${device}-wizard-welcome`,viewport);
    await page.click('#suNext');await theme(page,'light');await capture(page,`${device}-wizard-step1`,viewport);
    await completeWizard(page);await theme(page,'light');await capture(page,`${device}-fresh-board`,viewport);
    await page.reload({waitUntil:'networkidle0'});await page.waitForFunction(/* Wait for first-paint evidence after the household's first reload. */()=>!!window.firstFrame);
    await theme(page,'light',true);await capture(page,`${device}-fresh-board-reload`,viewport);
    assert.equal(await page.evaluate(/* Default Light belongs in the same persisted document as the household. */()=>JSON.parse(localStorage.getItem(LSKEY)).settings.appearance),'light');
    results.frontDoor.push({device,...viewport,surface:'wizard welcome, step 1, completed household, first board reload',light:true,trial:'trial',persisted:'light',firstFrameLight:true});
    await context.close();
  }
  /* Settings and family sync: exercise the control, not a direct assignment to the preference. */
  for(const viewport of VIEWPORTS){
    server=null;const a=await profile(viewport,'dark');await visit(a.page,'/app/');await a.page.click('#suNext');await completeWizard(a.page);
    await a.page.evaluate(/* Finish initial mock sync before changing the shared household choice. */async()=>{await syncPush();});
    const familyCode=await a.page.evaluate(/* Use the wizard-created code to connect another isolated screen. */()=>syncCfg.code);
    const b=await profile(viewport,'dark');await visit(b.page,'/app/');await b.page.click('#suJoin');await b.page.type('#firstJoinCode',familyCode);await b.page.click('#firstJoin');await b.page.waitForSelector('#messagesCard');
    for(const [choice,expected]of [['dark','dark'],['device','dark'],['light','light']]){
      await a.page.evaluate(/* Open the existing Settings group through its usual navigation helper. */()=>gotoSettings('appearance'));
      assert.equal(await a.page.$eval('#appearanceChoice',/* Confirm all three plain labels are present. */e=>[...e.options].map(/* Read visible option labels in their displayed order. */o=>o.textContent).join('|')),'Light|Dark|Follow device');
      await a.page.select('#appearanceChoice',choice);await theme(a.page,expected);await capture(a.page,`settings-${choice}`,viewport);
      assert.equal(await a.page.$eval('[data-setrow="appearance"] .setrow-sub',/* The collapsed row must show the current stored choice. */e=>e.textContent),{light:'Light',dark:'Dark',device:'Follow device'}[choice]);
      await a.page.evaluate(/* Flush the same scheduled document through the normal versioned sync path. */async()=>{await syncPush();});
      assert.equal(server.doc.settings.appearance,choice);
      await b.page.evaluate(/* Pull the shared document without a render to prove theme updates at application time. */async()=>{await syncPull();});
      await theme(b.page,expected);await b.page.reload({waitUntil:'networkidle0'});await theme(b.page,expected,true);
      await a.page.evaluate(/* Return to the Board before validating the visible palette. */()=>{view='board';render();});await theme(a.page,expected);await capture(a.page,`board-${choice}`,viewport);
      await a.page.reload({waitUntil:'networkidle0'});await theme(a.page,expected,true);await capture(a.page,`board-${choice}-reload`,viewport);
      assert.equal(await a.page.evaluate(/* Reload must preserve the user's exact preference, including Follow device. */()=>DB.settings.appearance),choice);
      if(choice==='device'){
        await a.page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'},{name:'prefers-reduced-motion',value:'reduce'}]);await a.page.waitForFunction(/* A running Follow device session responds to an OS preference change. */()=>document.documentElement.dataset.theme==='light');await theme(a.page,'light');
        await a.page.reload({waitUntil:'networkidle0'});await theme(a.page,'light',true);
        await a.page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'reduce'}]);await a.page.waitForFunction(/* Resolve back to dark without overwriting the saved device choice. */()=>document.documentElement.dataset.theme==='dark');
        assert.equal(await a.page.evaluate(/* Following the OS never turns the setting into an explicit palette choice. */()=>DB.settings.appearance),'device');
      }else{
        await a.page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'},{name:'prefers-reduced-motion',value:'reduce'}]);await theme(a.page,expected);
        await a.page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'reduce'}]);await theme(a.page,expected);
      }
      results.settings.push({...viewport,choice,resolved:expected,reloaded:true,firstFrameCorrect:true,deviceChangeCorrect:true});
      results.sync.push({...viewport,choice,secondProfileResolved:expected,reloaded:true});
    }
    await a.context.close();await b.context.close();
  }
  /* Boot-only probes disable the main script, proving palette selection does not rely on runtime rendering. */
  const bootOnly=appAfter.replace(/<script>(\s*"use strict";)/,'<script type="application/x-pass20-disabled">$1');
  for(const [name,stored,device,expected,disabled]of [
    ['unset',undefined,'dark','light',false],['legacy',JSON.stringify({settings:{}}),'dark','light',false],
    ['invalid',JSON.stringify({settings:{appearance:'other'}}),'dark','light',false],['malformed','{bad','dark','light',false],
    ['denied',undefined,'dark','light',true],['dark',JSON.stringify({settings:{appearance:'dark'}}),'light','dark',false],
    ['device-dark',JSON.stringify({settings:{appearance:'device'}}),'dark','dark',false],['device-light',JSON.stringify({settings:{appearance:'device'}}),'light','light',false]
  ]){
    const p=await profile(VIEWPORTS[0],device,{html:bootOnly,storage:stored,disableStorage:disabled});await visit(p.page,'/app/');await theme(p.page,expected,true);
    results.boot.push({name,device,resolved:expected,mainScriptDisabled:true,firstFrameCorrect:true});await p.context.close();
  }
  /* Paired visuals: match the old palette on each route and compare exact PNG bytes at both sizes. */
  for(const viewport of VIEWPORTS)for(const palette of ['light','dark']){
    let prior;
    for(const [version,html]of [['before',appBefore],['after',appAfter]]){
      const p=await profile(viewport,palette,{html});await visit(p.page,'/app/');
      if(version==='after')assert.deepEqual(await declarations(p.page,appBefore),await declarations(p.page,appAfter));
      await p.page.evaluate(/* Present identical seeded Board content in both versions while selecting the equivalent palette. */palette=>{DB=seedData();DB.license.unlocked=true;DB.settings.setupDismissed=true;if(typeof applyAppearance==='function')DB.settings.appearance=palette;firstRun=false;view='board';render();},palette);
      const bytes=await capture(p.page,`palette-${palette}-${version}`,viewport);
      if(prior)assert(bytes.equals(prior),`Palette pixels differ: ${palette} ${viewport.width}`);prior=bytes;await p.context.close();
    }
    results.palettePairs.push({...viewport,palette,pngBytesIdentical:true,allCSSDeclarationsIdentical:true});
  }
  for(const viewport of VIEWPORTS)for(const route of ['/','/start/','/help/']){
    const file=route==='/'?'index.html':route.slice(1)+'index.html';let prior;
    for(const [version,html]of [['before',before(file)],['after',readFileSync(file,'utf8')]]){
      const p=await profile(viewport,'light',{html,route});await visit(p.page,route);const bytes=await capture(p.page,`public-${route==='/'?'landing':route.split('/')[1]}-${version}`,viewport);
      if(prior)assert(bytes.equals(prior),`Public light pixels differ: ${route} ${viewport.width}`);prior=bytes;await p.context.close();
    }
  }
  results.source.publicLightPNGBytesIdentical=true;
  assert.deepEqual(results.pageErrors,[]);results.gets=gets;results.puts=puts;
  writeFileSync(`${OUT}/verification.json`,JSON.stringify(results,null,2)+'\n');
  console.log(JSON.stringify(results,null,2));
}finally{await browser.close();}
