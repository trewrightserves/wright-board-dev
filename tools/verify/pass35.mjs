/* Pass 35 landing positioning verification.
   Parts: source preservation, served verbatim copy, CTA links, responsive geometry and light captures.
   Run: serve the repository on localhost:8128, then node tools/verify/pass35.mjs [output directory].
   Invariants: sandboxed headless Chrome, local resources only, no app or household writes.
   Evidence: three requested screenshots and verification.json in the output directory. */
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';

/* Configuration pins the shipped landing so this proof still works after the local commit.
   Flow: compare protected sources, inspect prior content, then inspect and capture the served page.
   Invariants: compare authored words without normalizing punctuation or apostrophes. Tests: this module. */
const BASE='http://127.0.0.1:8128';
const OUT=process.argv[2]||new URL('./out/pass35/',import.meta.url).pathname;
const BASELINE_COMMIT='c6f7854';
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const HEADLINE='A Connected Home for Intentional Families';
const FEATURES_HEADING='Plan, organize, and steward your household together.';
const COPY={
  '.hero-subhead':"MotherBoard is a vision-driven family operating system that brings your family’s calendar, responsibilities, routines, meals, goals and faith together in one beautiful place.",
  '.positioning-statement':'Everything has a place. Everyone has a part. Every day has a purpose.',
  '.ownership-note':'Use the devices you already own. Pay once. No subscription required.'
};
/* Pass 36 intentionally changes the app. Its verifier owns Board behavior; the four public
   companion pages remain pinned to the landing-copy baseline. */
const PROTECTED_FILES=['start/index.html','help/index.html','whats-new/index.html','roadmap/index.html'];
const VIEWPORTS=[{width:1920,height:1080},{width:1180,height:820},{width:390,height:844}];
const FOREST='rgb(70, 88, 63)';
const WARM_WHITE='rgb(253, 251, 247)';
const BOUNDS_TOLERANCE_PX=1; // Fractional text and rectangle rounding may differ by one pixel.
const report={protectedFiles:[],viewports:[],pageErrors:[],consoleErrors:[],failedRequests:[]};

/* Read the fixed pre-pass file directly from Git without altering the working tree. */
function prior(path){return execFileSync('git',['show',`${BASELINE_COMMIT}:${path}`],{encoding:'utf8'});}
for(const path of PROTECTED_FILES){
  assert.equal(readFileSync(new URL('../../'+path,import.meta.url),'utf8'),prior(path),path+' remains byte-identical');
  report.protectedFiles.push(path);
}
mkdirSync(OUT,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--disable-gpu','--disable-dev-shm-usage']});

/* Read all pre-existing text, link destinations and brand markup, excluding only the three additions. */
async function preservedContent(page){return page.evaluate(()=>{
  const body=document.body.cloneNode(true);
  body.querySelectorAll('.hero-subhead,.positioning,.ownership-note').forEach(/* Omit only the new copy modules. */node=>node.remove());
  return {
    text:body.textContent.replace(/\s+/g,' ').trim(),
    links:[...body.querySelectorAll('a')].map(/* Keep both words and literal destinations for every link. */link=>({text:link.textContent,href:link.getAttribute('href')})),
    brand:body.querySelector('.hero h1').outerHTML,
    navBrand:body.querySelector('.nav>.brand').outerHTML,
    headline:body.querySelector('.headline').outerHTML,
    trial:body.querySelector('.trial-cta').outerHTML
  };
});}

/* Browser checks use the actual HTTP response and visible text, then capture the settled light layout.
   Flow: a detached prior document provides preservation evidence; each viewport uses the served landing.
   Invariants: no external requests proceed, no hidden duplicate copy satisfies the checks. Tests: assertions below. */
try{
  const page=await browser.newPage();
  page.on('pageerror',/* Record uncaught JavaScript exceptions throughout navigation and resize. */error=>report.pageErrors.push(error.message));
  page.on('console',/* Treat browser console errors as failures as well as page exceptions. */message=>{if(message.type()==='error')report.consoleErrors.push(message.text());});
  page.on('requestfailed',/* Keep failed resources in the evidence instead of silently ignoring them. */request=>report.failedRequests.push(request.url()));
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
  await page.setRequestInterception(true);
  page.on('request',/* Permit local resources and inline images only. */request=>{
    const url=new URL(request.url());
    if(url.origin===BASE||['data:','blob:'].includes(url.protocol))return request.continue();
    return request.respond({status:200,contentType:'application/json',body:'{}'});
  });
  await page.setContent(prior('index.html'));
  const previous=await preservedContent(page);
  for(const viewport of VIEWPORTS){
    await page.setViewport(viewport);
    const response=await page.goto(BASE+'/',{waitUntil:'networkidle0'});
    assert.equal(response.status(),200);
    const served=await response.text();
    for(const text of Object.values(COPY))assert(served.includes(text),'Exact copy present in served HTML: '+text);
    assert(!served.includes('\u2014'),'No em dashes in the landing source');
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(/* Wait for all local artwork before measuring or capturing it. */image=>image.decode()));});
    assert.deepEqual(await preservedContent(page),previous,'Every existing word, link, headline and lockup stays unchanged');
    const measured=await page.evaluate((copy)=>{
      /* Return plain bounds so clipped or overlapping content is reviewable in JSON. */
      function box(element){const r=element.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};}
      const additions=Object.entries(copy).map(/* Require the exact visible node, its display palette and unclipped bounds. */([selector])=>{
        const element=document.querySelector(selector),style=getComputedStyle(element);
        return {selector,text:element.textContent,visible:element.checkVisibility(),font:style.fontFamily,color:style.color,...box(element),scrollWidth:element.scrollWidth,clientWidth:element.clientWidth};
      });
      return {width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,background:getComputedStyle(document.body).backgroundColor,additions,
        headline:document.querySelector('.headline').textContent,features:document.querySelector('.features h2').textContent,
        subheadDirectlyAfterHeadline:document.querySelector('.headline').nextElementSibling.matches('.hero-subhead'),
        statementAfterDevices:document.querySelector('.devices').nextElementSibling.matches('.positioning'),
        pricingSupportAfterPrice:document.querySelector('.ownership-note').previousElementSibling.matches('.price'),
        pricingSupportBeforeCTA:document.querySelector('.ownership-note').nextElementSibling.querySelector('.trial-cta')!==null,
        trial:{text:document.querySelector('.trial-cta').textContent,href:document.querySelector('.trial-cta').getAttribute('href')},
        hero:box(document.querySelector('.hero')),actions:box(document.querySelector('.hero-actions')),devices:box(document.querySelector('.devices'))};
    },COPY);
    assert.equal(measured.headline,HEADLINE);
    assert.equal(measured.features,FEATURES_HEADING);
    assert.equal(measured.background,WARM_WHITE);
    assert.equal(measured.scrollWidth,viewport.width,'No horizontal page overflow');
    for(const addition of measured.additions){
      assert.equal(addition.text,COPY[addition.selector]);assert(addition.visible);
      assert.equal(addition.color,FOREST,'New words use Deep Forest');
      assert(addition.left>=-BOUNDS_TOLERANCE_PX&&addition.right<=viewport.width+BOUNDS_TOLERANCE_PX,'Copy fits viewport');
      assert(addition.scrollWidth<=addition.clientWidth+BOUNDS_TOLERANCE_PX,'Copy has no internal horizontal overflow');
    }
    assert(measured.additions[1].font.startsWith('Georgia'),'Statement uses the shipped display family');
    assert(measured.subheadDirectlyAfterHeadline&&measured.statementAfterDevices&&measured.pricingSupportAfterPrice&&measured.pricingSupportBeforeCTA);
    assert.equal(measured.trial.href,'/start/');assert.equal(measured.trial.text,'Start your free 5-day trial\u00a0 →');
    assert(measured.actions.bottom<=measured.devices.top,'Device preview stays clear of hero actions');
    report.viewports.push(measured);
    if(viewport.width===1920){
      await page.screenshot({path:OUT+'/landing-hero-1920x1080.png'});
      await page.screenshot({path:OUT+'/landing-full-1920x1080.png',fullPage:true});
    }
    if(viewport.width===390)await page.screenshot({path:OUT+'/landing-hero-390x844.png'});
  }
  assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.consoleErrors,[]);assert.deepEqual(report.failedRequests,[]);
  writeFileSync(OUT+'/verification.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({pass35:'passed',viewports:report.viewports.map(/* Print compact fit evidence; full geometry remains in the report. */({width,height,scrollWidth})=>({width,height,scrollWidth})),pageErrors:report.pageErrors},null,2));
}finally{await browser.close();}
