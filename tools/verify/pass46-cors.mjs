/* Pass 46 public weather transport proof. No household data or custom User-Agent. */
import puppeteer from 'puppeteer-core';import {writeFileSync,mkdirSync} from 'node:fs';
const out='/Users/trewright/pass46-evidence';mkdirSync(out+'/logs',{recursive:true});
const browser=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});
try{const page=await browser.newPage();await page.goto('http://127.0.0.1:8146/app/',{waitUntil:'domcontentloaded'});const results=[];
for(const url of ['https://api.zippopotam.us/us/60601']){results.push(await page.evaluate(async url=>{const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);try{const r=await fetch(url,{signal:ctl.signal});return {url,status:r.status,type:r.type,body:await r.json()};}catch(e){return {url,error:e.name+': '+e.message};}finally{clearTimeout(timer);}},url));}
const zip=results.find(r=>r.url.includes('zippopotam')&&r.body);if(zip){const p=zip.body.places[0],url='https://api.weather.gov/points/'+(Math.round(Number(p.latitude)*1000)/1000)+','+(Math.round(Number(p.longitude)*1000)/1000);results.push(await page.evaluate(async url=>{const r=await fetch(url);return {url,status:r.status,type:r.type,body:await r.json()};},url));}
const points=results.find(r=>r.url.includes('weather.gov/points/')&&r.body);if(points){for(const url of [points.body.properties.forecastHourly,points.body.properties.forecast])results.push(await page.evaluate(async url=>{const r=await fetch(url);return {url,status:r.status,type:r.type,body:await r.json()};},url));}
writeFileSync(out+'/logs/live-cors.json',JSON.stringify(results,null,2));console.log(results.map(({body,...rest})=>rest));}finally{await browser.close();}
