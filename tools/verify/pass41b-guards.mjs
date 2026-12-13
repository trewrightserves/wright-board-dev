/* Pass 41b app boundary proof.
   Parts: exact baseline join extraction, authorized UI/payment/entry normalization, Acorn tokens.
   Use: called by Pass 41b and historical suites; no product code or family state runs here. */
import assert from 'node:assert/strict';
import {normalizePass42App} from './pass42-guards.mjs';
import {normalizePass41cApp,normalizeUnlockDigests} from './pass41c-guards.mjs';
import {execFileSync} from 'node:child_process';
const ROOT=new URL('../../',import.meta.url);
export const PASS41_HEAD='a8f2cb61387cc5e6ab2f277f30bf06fd348761a6';
/* Read pinned pre-part-2 app bytes without changing the checkout. */
export function pass41AppBaseline(){return execFileSync('git',['show',PASS41_HEAD+':app/index.html'],{cwd:ROOT,encoding:'utf8'});}
/* Return a required bounded source block; a missing marker fails closed. */
function block(text,start,end){const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,start);return text.slice(a,b);}
/* Tokenize actual JavaScript, retaining strings and regexes while ignoring purpose comments. */
export function appTokens(html){
 const program=`const fs=require('node:fs'),acorn=require('internal/deps/acorn/acorn/dist/acorn');const html=fs.readFileSync(0,'utf8');console.log(JSON.stringify([...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/g)].filter(m=>!m[0].includes('application/ld+json')).map(m=>[...acorn.tokenizer(m[1],{ecmaVersion:'latest'})].map(t=>({type:t.type.label,value:t.value})))));`;
 return execFileSync(process.execPath,['--expose-internals','-e',program],{input:normalizeUnlockDigests(html),encoding:'utf8',maxBuffer:12*1024*1024});
}
/* Reverse only named payment, welcome and grouped-entry edits for historical behavior comparison.
   Join transport must match the former inline handler; only gate release is added.
   CSS and static header/overlay HTML are intentionally outside this JavaScript proof. */
export function normalizePass41bApp(input){
 const prior=pass41AppBaseline();let text=normalizePass41cApp(normalizePass42App(input),prior);
 const joinStart="      if($('#suJoin'))$('#suJoin').onclick=",joinEnd="      if($('#suAdd'))";
 const oldJoin=block(prior,joinStart,joinEnd);
 const oldBody=oldJoin.slice(oldJoin.indexOf('()=>{')+5,oldJoin.lastIndexOf('};'));
 const extracted=block(text,'    function openFamilyBoard(){','    /* Paint the current setup step');
 const newBody=extracted.slice(extracted.indexOf('{')+1,extracted.lastIndexOf('}'));
 assert.equal(appTokens('<script>'+newBody.replace('closeDlg();hideLock();startSyncPolling();','closeDlg();startSyncPolling();')+'</script>'),appTokens('<script>'+oldBody+'</script>'),'Extracted join body unchanged apart from gate release');
 text=text.replace(block(text,'    /* Share the existing family-code dialog','    /* Paint the current setup step'),'');
 text=text.replace(block(text,'    /* Approved Pass 14 routes.','    let lockVisTimer=null;'),'');
 text=text.replace("        el.innerHTML='';\n        el.hidden=!DB.vision.mission&&!cards.length;\n",'');
 text=text.replace("      $('#lockPayBtns').innerHTML=paymentRoutesHTML();\n",block(prior,"      const pay=$('#lockPayBtns');","      document.querySelectorAll('header.setup-shell"));
 text=text.replace("    $('#lockJoin').addEventListener('click',openFamilyBoard);\n",'');
 text=text.replace("['This is your family board.'","['A little setup. A home that works together.'");
 text=text.replace(block(text,"      h+='<h1 id=\"wizardTitle\"",'      if(step===1)'),block(prior,'      /* Put returning families first','      if(step===1)'));
 text=text.replace("(step===0?'Start setup':","(step===0?'Start':");
 text=text.replace(block(text,joinStart,joinEnd),oldJoin);
 text=text.replace(block(text,"        '<label for=\"licPay\">","        '<label>Unlock code</label>"),block(prior,"        '<label>Payment link (set by the seller)","        '<label>Unlock code</label>"));
 text=text.replace("L.paymentLinkRegular=$('#licPayReg').value.trim();",'');
 assert.equal(appTokens(text),appTokens(prior),'All other app JavaScript tokens match pinned HEAD');
 return text;
}
