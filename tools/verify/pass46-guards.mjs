/* Pass 46 exact review boundary.
   Purpose: pin every directed presentation/weather edit to an exact SHA-256 region.
   Flow: verify current UTF-8 byte ranges then restore their pinned Pass 45 bytes.
   Invariants: all bytes outside these ranges remain subject to prior safety guards.
   Mutations of reviewed code fail closed; protected stored/access/sync blocks also compare directly. */
import {normalizePass47File} from './pass47-guards.mjs';
import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import {readFileSync} from 'node:fs';
const HEAD='6653cda1dea4e0d5d0060c6cf780f84c2cb0c071';
const REGIONS=JSON.parse(readFileSync(new URL('./pass46-regions.json',import.meta.url)));
/* Byte offsets avoid treating an emoji's UTF-16 width as its UTF-8 source width. */
function normalize(input,file){
 input=normalizePass47File(input,file);
 if(file==='app/index.html'&&!input.includes('const APP_VERSION=46'))return input;
 if(file==='whats-new/index.html'&&!input.includes('<!-- PASS46 ENTRY START -->'))return input;
 const prior=execFileSync('git',['show',HEAD+':'+file]),current=Buffer.from(input);let output=current;
 for(const [a,b,oa,ob,hash]of REGIONS[file].slice().reverse()){
  assert.equal(createHash('sha256').update(current.subarray(a,b)).digest('hex'),hash,'Exact Pass 46 reviewed region '+file+' byte '+a);
  output=Buffer.concat([output.subarray(0,a),prior.subarray(oa,ob),output.subarray(b)]);
 }
 return output.toString('utf8');
}
export const normalizePass46App=input=>normalize(input,'app/index.html');
export const normalizePass46Release=input=>normalize(input,'whats-new/index.html');
