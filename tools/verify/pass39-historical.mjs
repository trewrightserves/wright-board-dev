/* Pass 39 historical comparison adapters.
   Parts: explicit typography and intentional presentation deltas for older fixtures.
   Use: imported by historical harnesses; run the complete regression battery on localhost.
   Invariants: never remove assertions, card records or functional controls to obtain a pass.
   These adapters let exact old/new comparisons retain meaning under the approved font and menu changes. */
import {readFileSync} from 'node:fs';
const CURRENT=readFileSync(new URL('../../app/index.html',import.meta.url),'utf8');
const FACES=CURRENT.match(/@font-face\{[^}]+\}/g).join('\n');
/* Compare natural heights with the same supplied typeface, retaining the historical layout and body text. */
export function historicalTypography(source){return source.replaceAll('Georgia,','Fraunces,Georgia,').replace('</style>',FACES+'</style>');}
/* Apply only the approved Pass 39 view-copy/routing/display deltas before exact historical DOM comparisons. */
export function historicalPresentation(source){
 return historicalTypography(source)
  .replace("['routines','coins','lists'","['routines','lists'")
  .replace("          ['coins','Coins & Rewards','Balances, the shop, and pinned goals'],\n",'')
  .replace('The five tabs above stay put wherever you go.','The six tabs stay within reach wherever you go.')
  .replaceAll('esc(e.time)','esc(fmtTimeHM(e.time))')
  .replace("text:e.title+(e.time?' · '+e.time:'')","text:e.title+(e.time?' · '+fmtTimeHM(e.time):'')")
  .replace("title:e.title+(e.time?' '+e.time:'')","title:e.title+(e.time?' '+fmtTimeHM(e.time):'')")
  .replace(/\s*<img class="logo logo-light"[^>]+>\s*<img class="logo logo-dark"[^>]+>/,'\n          <img class="logo logo-b" src="/assets/motherboard-b-nav.svg" width="54" height="54" alt="" />');
}
