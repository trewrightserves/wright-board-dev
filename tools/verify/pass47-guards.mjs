/* Pass 47 exact palette, member-default and brand boundary.
   Validate each reviewed byte range before restoring Pass 46 for historical safety comparisons.
   No payment, digest, ledger, PIN, weather or sync region is normalized by a wildcard. */
import assert from 'node:assert/strict';import {createHash}from'node:crypto';import{execFileSync}from'node:child_process';import{readFileSync}from'node:fs';
const HEAD='403fa77c8066d4a29f8cf93fcf731b5ada4fffe7',FILES=JSON.parse(readFileSync(new URL('./pass47-regions.json',import.meta.url)));
const sha=input=>createHash('sha256').update(input).digest('hex');
/* Historical files pass through. Current review spans fail closed on any changed byte. */
export function normalizePass47File(input,file){
 const info=FILES[file];if(!info)return input;const bytes=Buffer.from(input),hash=sha(bytes);
 const marked=file==='app/index.html'?bytes.includes('Pass 47 Warm Paper'):file.endsWith('.html')?bytes.includes('?v=47'):true;
 if(hash===info.prior||(!marked&&hash!==info.current))return input;
 const prior=execFileSync('git',['show',HEAD+':'+file]);let output=bytes;
 for(const[a,b,c,d,expected]of info.regions.slice().reverse()){
  assert.equal(sha(bytes.subarray(a,b)),expected,'Exact Pass 47 reviewed bytes: '+file+' @ '+a);
  output=Buffer.concat([output.subarray(0,a),prior.subarray(c,d),output.subarray(b)]);
 }
 return typeof input==='string'?output.toString('utf8'):output;
}
export const normalizePass47App=input=>normalizePass47File(input,'app/index.html');
export const normalizePass47Release=input=>normalizePass47File(input,'whats-new/index.html');
