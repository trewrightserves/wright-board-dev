/* Pass 21 discovery and visual verification.
   Parts: source preservation, local discovery files, metadata, page hygiene, and preview export.
   Flow: serve the repo on 127.0.0.1:8121, then run node tools/verify/pass21.mjs.
   Invariants: public page content, styles, and behavior match 5452b78; no external requests.
   Evidence: assets/pass21/verification.json records checks and paired screenshot hashes. */
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';

/* Shared fixtures keep the baseline, canonical home, viewport sizes, and output explicit. */
const BASE = 'http://127.0.0.1:8121';
const HOME = 'https://mothering.app';
const BASELINE = '5452b78';
const OUT = 'assets/pass21';
const PAGES = ['index.html', 'start/index.html', 'app/index.html', 'help/index.html'];
const ROUTES = ['/', '/start/', '/app/', '/help/'];
const VIEWPORTS = [{width:834,height:1112}, {width:1180,height:820}, {width:390,height:844}];
const report = {_comment:'Pass 21 verification record: source, discovery, metadata, page hygiene, and visual comparisons. Rebuild with tools/verify/pass21.mjs against a local server on port 8121.', baseline:BASELINE, discovery:{}, pages:[], visualPairs:[], pageErrors:[]};
mkdirSync(OUT, {recursive:true});
/* Hash equal-size screenshots to compare the entire rendered page without saving duplicate images. */
function hash(buffer) { return createHash('sha256').update(buffer).digest('hex'); }
/* Read the known live baseline without changing the worktree or branch. */
function before(file) { return execFileSync('git', ['show', `${BASELINE}:${file}`], {encoding:'utf8'}); }
/* Compare every style, executable script, and all markup outside the document head. */
function unchangedContent(old, current) {
  const blocks = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi'))]
    .filter(match => !match[0].includes('application/ld+json')).map(match => match[0]);
  assert.deepEqual(blocks(current, 'style'), blocks(old, 'style'));
  assert.deepEqual(blocks(current, 'script'), blocks(old, 'script'));
  assert.equal(current.split('</head>')[1], old.split('</head>')[1]);
  assert.equal(current.split('<head>')[0], old.split('<head>')[0]);
}
for (const file of PAGES) unchangedContent(before(file), readFileSync(file, 'utf8'));
report.source = {allFourBodiesIdentical:true, allStylesIdentical:true, allExecutableScriptsIdentical:true};
for (const path of ['/sitemap.xml','/robots.txt','/llms.txt']) {
  const response = await fetch(BASE + path);
  assert.equal(response.status, 200);
  const source = await response.text();
  assert.equal(source, readFileSync(path.slice(1), 'utf8'));
  report.discovery[path] = {status:response.status, readbackMatches:true};
}
const robots = readFileSync('robots.txt','utf8');
assert.match(robots, /^User-agent: \*$/m);
assert.match(robots, /^Allow: \/$/m);
assert.match(robots, /^Sitemap: https:\/\/mothering.app\/sitemap.xml$/m);
const guide = readFileSync('llms.txt','utf8');
for (const phrase of ['No app download','no account','three-word family code','5 days','No card','$23','$38','no subscription']) assert(guide.includes(phrase));
for (const route of ROUTES) assert(guide.includes(`](${HOME}${route})`));
const tracked = execFileSync('git', ['ls-files','-z'], {encoding:'utf8'}).split('\0').filter(Boolean);
const noindex = tracked.filter(file => /\.(html?|js|mjs|xml|txt)$/i.test(file) && !file.startsWith('tools/verify/') && /\bnoindex\b/i.test(readFileSync(file,'utf8')));
assert.deepEqual(noindex, []);
report.noindex = {trackedSiteFilesChecked:true, matches:noindex};

/* Headless browser checks use an isolated temporary profile and block all non-local requests. */
const browser = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:'new', args:['--disable-gpu']});
try {
  const xmlPage = await browser.newPage();
  const urls = await xmlPage.evaluate(/* Let the browser validate XML namespaces and detect parse errors. */ xml => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Invalid sitemap XML');
    if (doc.documentElement.namespaceURI !== 'http://www.sitemaps.org/schemas/sitemap/0.9') throw new Error('Incorrect sitemap namespace');
    return [...doc.querySelectorAll('loc')].map(node => node.textContent);
  }, readFileSync('sitemap.xml','utf8'));
  assert.deepEqual(urls, ROUTES.map(route => HOME + route));
  report.discovery['/sitemap.xml'].validXML = true;
  report.discovery['/sitemap.xml'].urls = urls;
  await xmlPage.close();

  /* Render preview artwork from its editable local source at the requested export size. */
  const card = await browser.newPage();
  await card.setViewport({width:1200,height:630,deviceScaleFactor:1});
  await card.goto(BASE + '/assets/og-card.html', {waitUntil:'networkidle0'});
  await card.evaluate(/* Font and logo completion must precede the export. */async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
  });
  const cardState = await card.evaluate(/* Check the visible words, pinned colors, logo, and canvas before export. */() => ({
    title:document.querySelector('h1').textContent,
    tagline:document.querySelector('p').textContent,
    background:getComputedStyle(document.body).backgroundColor,
    ink:getComputedStyle(document.body).color,
    logo:document.querySelector('img').getAttribute('src'),
    fits:[...document.querySelectorAll('main > *')].every(el => { const r=el.getBoundingClientRect(); return r.left>=0 && r.right<=1200 && r.top>=0 && r.bottom<=630; })
  }));
  assert.equal(cardState.title, 'MotherBoard');
  assert.equal(cardState.tagline, 'A Connected Home for Intentional Families.');
  assert.equal(cardState.background, 'rgb(253, 251, 247)');
  assert.equal(cardState.ink, 'rgb(70, 88, 63)');
  assert.equal(cardState.logo, 'logo-page.svg');
  assert(cardState.fits);
  const png = Buffer.from(await card.screenshot({path:'assets/og-card.png'}));
  assert.equal(png.readUInt32BE(16),1200);
  assert.equal(png.readUInt32BE(20),630);
  report.preview = {...cardState, width:1200, height:630, sha256:hash(png)};
  await card.close();

  /* Compare each public page to its baseline at tablet and phone sizes, with deterministic time. */
  for (let i=0; i<PAGES.length; i++) {
    for (const viewport of VIEWPORTS) {
      const captures = [];
      for (const baseline of [true,false]) {
        const context = await browser.createBrowserContext();
        try {
          const page = await context.newPage();
          page.on('pageerror', error => report.pageErrors.push(error.message));
          await page.setViewport(viewport);
          await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
          await page.evaluateOnNewDocument(/* Fix the fixture clock and generated identifiers without changing application files. */() => {
            const OriginalDate=Date, now=new OriginalDate('2026-12-05T18:00:00Z').getTime();
            window.Date=class extends OriginalDate { constructor(...args){super(...(args.length?args:[now]));} static now(){return now;} };
            let seed=21;
            Math.random=()=>{seed=(seed*16807)%2147483647; return(seed-1)/2147483646;};
          });
          await page.setRequestInterception(true);
          page.on('request', /* Serve the exact baseline at the same address; keep every request local. */request => {
            if (baseline && request.url()===BASE+ROUTES[i]) return request.respond({status:200,contentType:'text/html',body:before(PAGES[i])});
            if (!request.url().startsWith(BASE) && !/^(data|blob):/.test(request.url())) return request.abort();
            return request.continue();
          });
          await page.goto(BASE+ROUTES[i], {waitUntil:'networkidle0'});
          await page.waitForSelector('h1');
          await page.evaluate(/* Complete fonts and local images so paired captures compare settled artwork. */async () => {
            await document.fonts.ready;
            await Promise.all([...document.images].filter(img=>img.getAttribute('src')).map(img=>img.decode().catch(()=>{})));
          });
          if (!baseline && viewport.width===834) {
            const source = await (await fetch(BASE+ROUTES[i])).text();
            const state = await page.evaluate(/* Parse the original response head independently of the running app. */source => {
              const doc=new DOMParser().parseFromString(source,'text/html');
              return {
                title:doc.title,
                metas:[...doc.head.querySelectorAll('meta')].map(el=>({key:el.getAttribute('name')||el.getAttribute('property'),value:el.content})),
                canonical:[...doc.querySelectorAll('link[rel="canonical"]')].map(el=>el.getAttribute('href')),
                json:[...doc.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent)),
                h1:[...document.querySelectorAll('h1')].map(el=>el.textContent),
                headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(el=>el.checkVisibility()).map(el=>({level:Number(el.tagName.slice(1)),text:el.textContent})),
                images:[...document.images].map(img=>({src:img.getAttribute('src'),alt:img.getAttribute('alt'),group:img.closest('[role="img"]')?.getAttribute('aria-label')||null})),
                links:[...doc.querySelectorAll('a[href]')].map(el=>el.getAttribute('href'))
              };
            }, source);
            assert.equal(state.h1.length,1);
            assert(state.headings.length && state.headings[0].level===1);
            state.headings.forEach((heading,n)=>{if(n)assert(heading.level<=state.headings[n-1].level+1);});
            assert.deepEqual(state.canonical,[HOME+ROUTES[i]]);
            const meta = key => { const found=state.metas.filter(item=>item.key===key); assert.equal(found.length,1,key); return found[0].value; };
            assert(meta('description').length>0);
            for (const prefix of ['og','twitter']) {
              assert.equal(meta(prefix+':title'),state.title);
              assert.equal(meta(prefix+':description'),meta('description'));
              assert.equal(meta(prefix+':url'),HOME+ROUTES[i]);
              assert.equal(meta(prefix+':image'),HOME+'/assets/og-card.png');
            }
            assert.equal(meta('og:type'),'website');
            assert.equal(meta('twitter:card'),'summary_large_image');
            if (i===0) {
              assert.equal(state.json.length,1);
              const [app,org]=state.json[0]['@graph'];
              assert.equal(app['@type'],'WebApplication');
              assert.equal(org['@type'],'Organization');
              assert.deepEqual(app.offers.map(offer=>[offer.price,offer.priceCurrency]),[['23','USD'],['38','USD']]);
            }
            for (const href of state.links) {
              const url=new URL(href,HOME+ROUTES[i]);
              if(url.origin!==HOME) continue;
              assert(ROUTES.includes(url.pathname),href);
              const response=await fetch(BASE+url.pathname);
              assert.equal(response.status,200);
              if(url.hash){const target=await response.text(); assert(target.includes(`id="${url.hash.slice(1)}"`),href);}
            }
            assert(state.images.every(image=>image.alt!==null));
            report.pages.push({file:PAGES[i],route:ROUTES[i],...state,sourceHeadChecked:true,internalLinksReturn200:true});
          }
          captures.push(hash(Buffer.from(await page.screenshot({fullPage:true}))));
        } finally { await context.close(); }
      }
      assert.equal(captures[0],captures[1],`${PAGES[i]} visual change at ${viewport.width}`);
      report.visualPairs.push({file:PAGES[i],...viewport,identical:true,sha256:captures[0]});
    }
  }
  assert.deepEqual(report.pageErrors,[]);
  writeFileSync(`${OUT}/verification.json`,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({source:report.source,discovery:report.discovery,noindex:report.noindex,visualPairs:report.visualPairs.length,pageErrors:report.pageErrors,preview:report.preview},null,2));
} finally { await browser.close(); }
