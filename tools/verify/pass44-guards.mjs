/* Pass 44 historical source boundary.
   Parts: pinned exact coin jar, animation and ledger-trigger regions.
   Flow: require each reviewed region SHA-256, restore its Pass 43 form, retain every other byte.
   Invariants: no payment, access, storage, sync, PIN or other view normalization is permitted;
   the render hook is one exact line. CSS is outside the JavaScript token proof, as before.
   Tests: pass44.mjs proves the live behavior; historical suites compare all remaining tokens. */
import assert from 'node:assert/strict';
import {normalizePass45App,normalizePass45Release} from './pass45-guards.mjs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const PASS44_HEAD='d0871582786cd1b54a3556fb1f538dde634ae4f3';
const ROOT=new URL('../../',import.meta.url);
const REGIONS=[
  [
    "ledger trigger",
    "    /* Append a dated ledger entry;",
    "    /* =============== parent PIN",
    "    /* Append a dated ledger entry;",
    "dd65676b3c31ae182c1552a7d63dd320d68bd73bbd89c00e34ad8bcc2af0e570"
  ],
  [
    "coin jars and animation",
    "    /* Reward artwork is a balance illustration",
    "    /* Bind only navigation in these read-only detail views;",
    "    /* Reward artwork is a balance illustration",
    "d088ec0babc68995dbdd3290b84367617f22b53e213bfd67f9c222c9c4898e1d"
  ],
  [
    "reversal trigger",
    "          const before=balance(original.person)",
    "\n        }\n        closeDlg();render();",
    "          DB.ledger.push({id:uid(),person:original.person",
    "3e6e9db9c828a6164a59482ce347988a9254df1cb1a074ca7c3d67e6d5c65cb8"
  ]
];
const RENDER_HOOK="      playPendingCoinAnimations();\n";
/* Remove only the exact approved Pass 44 implementation for a historical source comparison. */
export function normalizePass44App(input){
 input=normalizePass45App(input);
 if(!input.includes('    /* Reward artwork is a balance illustration, never a goal or a substitute for exact ledger math.\n       Pass 44 coin jars'))return input;
 const prior=execFileSync('git',['show',PASS44_HEAD+':app/index.html'],{cwd:ROOT,encoding:'utf8'});
 let text=input;
 assert.equal(text.split(RENDER_HOOK).length,2,'Exactly one Pass 44 render hook');
 text=text.replace(RENDER_HOOK,'');
 for(const [name,start,end,oldStart,hash]of REGIONS){
  const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,name+' current markers');
  assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),hash,name+' reviewed implementation');
  const oa=prior.indexOf(oldStart),ob=prior.indexOf(end,oa);assert(oa>=0&&ob>oa,name+' prior markers');
  text=text.slice(0,a)+prior.slice(oa,ob)+text.slice(b);
 }
 return text;
}
/* Permit exactly one factual release entry while comparing every earlier byte. */
export function normalizePass44Release(input){
 input=normalizePass45Release(input);
 const entry="<!-- PASS44 ENTRY START -->\n          <h3>Coins worth watching</h3>\n          <p>Coin banks now have glass jars with gold circuit hearts that fill as real balances grow. When someone earns, gold coins drop into their jar. Exact balances still come from your family ledger.</p>\n<!-- PASS44 ENTRY END -->\n";
 if(!input.includes('<!-- PASS44 ENTRY START -->'))return input;
 assert.equal(input.split(entry).length,2,'Exactly the reviewed Pass 44 release entry');
 return input.replace(entry,'');
}
