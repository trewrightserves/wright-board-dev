import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
const out='/tmp/mb-pass15-final-shots';mkdirSync(out,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--disable-gpu']});
try{
const page=await browser.newPage();await page.setViewport({width:834,height:1112});
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.setRequestInterception(true);page.on('request',r=>{if(!r.url().startsWith('http://localhost:8115')&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))r.respond({status:200,contentType:'application/json',body:'{}'});else r.continue()});
await page.goto('http://localhost:8115/app/',{waitUntil:'networkidle0'});
await page.evaluate(()=>{DB=seedData();DB.settings.householdName='Pass 15 Family';DB.license.unlocked=true;firstRun=false;save();syncCfg={code:'test-family-backup-1234',version:7,lastSyncedAt:'2026-12-04T12:00:00.000Z',pending:false,forcePush:false};persistSyncCfg();view='settings';settingsOpen.backup=true;render()});
const session=await browser.target().createCDPSession();await session.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:out,eventsEnabled:true});
await page.$eval('#backupDownload',b=>b.scrollIntoView({block:'center'}));await new Promise(r=>setTimeout(r,300));await page.click('#backupDownload');
let file;for(let i=0;i<50;i++){file=readdirSync(out).find(n=>/^motherboard-backup-.*\.json$/.test(n));if(file)break;await new Promise(r=>setTimeout(r,100));}
assert(file);const raw=readFileSync(out+'/'+file,'utf8'),backup=JSON.parse(raw);assert.equal(backup.kind,'motherboard-backup');assert.equal(backup.board.settings.householdName,'Pass 15 Family');assert.deepEqual(backup.board,await page.evaluate(()=>JSON.parse(JSON.stringify(DB))));
await page.evaluate(()=>{syncCfg=null;persistSyncCfg();DB.settings.householdName='Changed Family';save();render()});
await (await page.$('#backupFile')).uploadFile(out+'/'+file);await page.waitForSelector('#backupRestoreNo');await page.click('#backupRestoreNo');assert.equal(await page.evaluate(()=>DB.settings.householdName),'Changed Family');
await (await page.$('#backupFile')).uploadFile(out+'/'+file);await page.waitForSelector('#backupRestoreYes');await page.click('#backupRestoreYes');assert.equal(await page.evaluate(()=>DB.settings.householdName),'Pass 15 Family');assert.match(await page.$eval('#backupMsg',e=>e.textContent),/restored/);
assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(LSKEY)).settings.householdName),'Pass 15 Family');
assert.equal(await page.evaluate(()=>syncCfg.code),'test-family-backup-1234');assert.equal(await page.evaluate(()=>syncCfg.version),7);
const before=await page.evaluate(()=>JSON.stringify(DB));
for(const [name,body] of [['invalid.json','{"hello":true}'],['broken.json','{'],['missing.json',JSON.stringify({...backup,board:{people:[]}})]]){writeFileSync(out+'/'+name,body);await (await page.$('#backupFile')).uploadFile(out+'/'+name);await page.waitForFunction(()=>document.querySelector('#backupMsg').textContent.includes('not a MotherBoard backup'));assert.equal(await page.evaluate(()=>JSON.stringify(DB)),before);}
await page.evaluate(()=>{backupRestored=true;render()});
for(const theme of ['light','dark']){await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme}]);await page.$eval('[data-setgroup="backup"]',e=>e.scrollIntoView({block:'center'}));await new Promise(r=>setTimeout(r,250));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:out+'/settings-backup-'+theme+'.png'});}
assert.deepEqual(errors,[]);console.log(JSON.stringify({export:true,roundTrip:true,cancel:true,invalidFiles:3,consoleErrors:errors,overflow834:{light:false,dark:false},screenshots:out},null,2));
}finally{await browser.close()}
