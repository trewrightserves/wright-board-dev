import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const out='/tmp/mb-pass16-shots';mkdirSync(out,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--disable-gpu']});
try{
const page=await browser.newPage();await page.setViewport({width:834,height:1112});
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.setRequestInterception(true);page.on('request',r=>{if(!r.url().startsWith('http://localhost:8117')&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))r.respond({status:200,contentType:'application/json',body:'{}'});else r.continue()});
await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
await page.goto('http://localhost:8117/app/',{waitUntil:'networkidle0'});
await page.evaluate(()=>{DB=seedData();DB.license.unlocked=true;firstRun=false;save();view='play';render()});
await page.$eval('.focus-card',e=>e.scrollIntoView({block:'start'}));
await page.screenshot({path:out+'/card-light.png'});
await page.click('#focusToggle');await page.waitForFunction(()=>focusAudio.readyState>=3&&!focusAudio.paused);
assert.match(await page.$eval('audio',a=>a.src),/focus-peace-guided-1.mp3$/);
await page.evaluate(()=>{window.originalAudio=focusAudio;focusAudio.currentTime=focusAudio.duration-.2});
await page.waitForFunction(()=>focusIndex===1&&!focusAudio.paused&&focusAudio.readyState>=3);
assert.match(await page.$eval('#focusPart',e=>e.textContent),/Part 2 of 9 · Settling and Breath/);
await page.evaluate(()=>{view='board';render()});
const before=await page.$eval('audio',a=>a.currentTime);await new Promise(r=>setTimeout(r,600));
assert(await page.evaluate(()=>focusAudio===window.originalAudio&&!focusAudio.paused));
assert((await page.$eval('audio',a=>a.currentTime))>before);
await page.evaluate(()=>{view='play';render()});assert.equal(await page.$eval('#focusToggle',e=>e.textContent),'Pause');
assert.match(await page.$eval('#focusPart',e=>e.textContent),/Part 2 of 9/);
assert.equal(await page.evaluate(()=>navigator.mediaSession.metadata.artist),'Lofi Nia');
await page.$eval('.focus-card',e=>e.scrollIntoView({block:'start'}));await page.screenshot({path:out+'/player-mid-session.png'});
await page.click('#focusToggle');assert(await page.$eval('audio',a=>a.paused));await page.click('#focusNext');assert.match(await page.$eval('#focusPart',e=>e.textContent),/Part 3/);await page.click('#focusPrev');assert.match(await page.$eval('#focusPart',e=>e.textContent),/Part 2/);
await page.click('#focusStop');assert(await page.evaluate(()=>focusIndex===0&&focusAudio.paused&&focusAudio.currentTime===0));
await page.click('[data-focus-mode="immersive"]');await page.click('#focusToggle');await page.waitForFunction(()=>focusAudio.readyState>=3&&!focusAudio.paused);assert.match(await page.$eval('audio',a=>a.src),/focus-peace-immersive-1.mp3$/);
await page.evaluate(()=>{focusLoad(6);focusPlay()});await page.waitForFunction(()=>focusAudio.readyState>=3&&!focusAudio.paused);await page.evaluate(()=>focusAudio.currentTime=focusAudio.duration-.2);await page.waitForFunction(()=>focusComplete&&focusAudio.paused);assert.equal(await page.$eval('#focusProgress',e=>e.value),1);
for(const theme of ['light','dark']){await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme}]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
assert.deepEqual(errors,[]);console.log(JSON.stringify({guidedPlayable:true,autoAdvance:true,tabPersistence:true,controls:true,immersivePlayable:true,sessionEnd:true,mediaMetadata:true,consoleErrors:errors,overflow834:{light:false,dark:false},screenshots:out},null,2));
}finally{await browser.close()}
