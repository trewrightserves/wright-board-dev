/* Pass 42 historical source boundary.
   Parts: pinned exact Board-only regions and read-only restoration for older token guards.
   Flow: require each reviewed region's SHA-256, restore its HEAD form, retain every other byte.
   Invariants: no payment, access, storage, sync or other view normalization is permitted.
   Tests: pass42 guards actual protected bytes; historical suites still compare all remaining tokens. */
import {normalizePass43App,normalizePass43Release} from './pass43-guards.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const PASS42_HEAD='04db89e2e0d310dd94f33617f165c9cb41259a30';
const ROOT=new URL('../../',import.meta.url);
const REGIONS=[
  [
    "Board summaries",
    "    /* Pass 42 Board summaries.",
    "    /* Wall clock.",
    "    /* Pass 42 Board summaries.",
    "ce82e0c1b32e2261c22872c89f2d80c679208f87efc0140c03a6c17cd202a46c"
  ],
  [
    "Clock and refresh",
    "    function clockCardHTML(){",
    "    /* Board fill boundary.",
    "    function clockCardHTML(){",
    "93bedc5179536788396be36a5e2391ac46c3b3f6efa2daa67070fb44bf03e022"
  ],
  [
    "Layout constants",
    "    const BOARD_TABLET_MIN_WIDTH=760;",
    "    let boardPlacements=[];",
    "    const BOARD_COMPACT_MIN_WIDTH=1000;",
    "e6bda99dc04ac46660cf314364f02cfba68b19cddd5e5abbf65aaaac40b93fec"
  ],
  [
    "Responsive card placement",
    "    function arrangeBoardContent(){",
    "    const boardFillObserver=",
    "    function arrangeBoardContent(){",
    "705cca6186909bd71f3a5486100cf3a573138c940367880b35e3fe02a84ff9bb"
  ],
  [
    "Board renderer",
    "function vBoard(app){",
    "    /* Update Board extras",
    "function vBoard(app){",
    "f573c5f969fe958de84080dddbd5a6701d4369879ff9802828c9b043524bd53d"
  ]
];
/* Remove only the exact approved Board implementation for a historical source comparison. */
export function normalizePass42App(input){
 input=normalizePass43App(input);
 if(!input.includes('    /* Pass 42 Board summaries.'))return input;
 const prior=execFileSync('git',['show',PASS42_HEAD+':app/index.html'],{cwd:ROOT,encoding:'utf8'});
 let text=input;
 for(const [name,start,end,oldStart,hash]of REGIONS){
  const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,name+' current markers');
  assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),hash,name+' reviewed implementation');
  const oa=prior.indexOf(oldStart),ob=prior.indexOf(end,oa);
  const replacement=name==='Board summaries'?'':prior.slice(oa,ob);
  if(name!=='Board summaries')assert(oa>=0&&ob>oa,name+' prior markers');
  text=text.slice(0,a)+replacement+text.slice(b);
 }
 return text;
}

/* Permit exactly one factual release entry while comparing every earlier byte. */
export function normalizePass42Release(input){
 input=normalizePass43Release(input);
 const entry="<!-- PASS42 ENTRY START -->\n          <h3>A tablet board that stays in view</h3>\n          <p>The tablet Board now fits one screen, with scrolling inside each card. Next Up shows real calendar plans, and Chores today shows each person's progress. Your saved card order and visibility choices stay with your board.</p>\n<!-- PASS42 ENTRY END -->\n";
 if(!input.includes('<!-- PASS42 ENTRY START -->'))return input;
 assert.equal(input.split(entry).length,2,'Exactly the reviewed Pass 42 release entry');
 return input.replace(entry,'');
}
