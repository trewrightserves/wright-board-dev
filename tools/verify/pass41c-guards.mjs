/* Pass 41c boundary guard. Parts: digest-only rotation normalization and bounded entry edits.
   Called by historical suites; fixture unlock behavior is tested in pass41c.mjs. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
/* Hide only the two valid hex digest values from token comparisons so parent rotation is allowed. */
export function normalizeUnlockDigests(html){
 return html.replace(/(const CODE_DIGESTS=\{)([\s\S]*?)(\};)/,function(all,start,body,end){
  let count=0;
  const normalized=body.replace(/((?:founding|regular):\s*')([a-fA-F0-9]{64})(')/g,function(match,key,hex,quote){count++;return key+'ROTATED_DIGEST_HEX'+quote;});
  assert.equal(count,2,'Both tier digests remain valid 64-character hex literals');
  return start+normalized+end;
 });
}
/* Reverse only the exact reviewed entry block, bindings and Settings field for the old token proof. */
export function normalizePass41cApp(input,prior){
 let text=input;
 const start=text.indexOf('    /* Grouped unlock entry only.'),end=text.indexOf('    /* Show remaining trial time',start);
 assert(start>=0&&end>start,'Grouped entry section is present');
 const entry=text.slice(start,end);
 assert.equal(createHash('sha256').update(entry).digest('hex'),'18bbd812a5f284844b62341622a550f73708a3eae2a8f237632010244d7561a0','Reviewed grouped entry implementation remains exact');
 const priorStart=prior.indexOf('    /* Return the tier for a matching salted code,'),priorEnd=prior.indexOf('    /* Show remaining trial time',priorStart);
 assert(priorStart>=0&&priorEnd>priorStart);
 text=text.slice(0,start)+prior.slice(priorStart,priorEnd)+text.slice(end);
 for(const binding of ["    wireUnlockInput($('#lockCode'));\n","      wireUnlockInput($('#licCode'));\n"]){assert.equal(text.split(binding).length,2);text=text.replace(binding,'');}
 const fieldStart="        '<label for=\"licCode\">Unlock code</label>",fieldEnd="      if(st==='unlocked'){";
 const a=text.indexOf(fieldStart),b=text.indexOf(fieldEnd,a);
 const oldA=prior.indexOf("        '<label>Unlock code</label>"),oldB=prior.indexOf(fieldEnd,oldA);
 assert(a>=0&&b>a&&oldA>=0&&oldB>oldA);
 assert.equal(createHash('sha256').update(text.slice(a,b)).digest('hex'),'731543e4e94bda5bbea72f1ee1ed8abbdcf4bb19f7215f494a4df11d1819da4b','Reviewed Settings entry markup remains exact');
 return text.slice(0,a)+prior.slice(oldA,oldB)+text.slice(b);
}
