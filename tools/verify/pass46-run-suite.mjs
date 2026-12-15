/* Pass 46 localhost suite runner.
   Purpose: isolate suite outputs and release Node transport handles after all assertions finish.
   Invariants: original modules execute unchanged assertions; no public target or production writes.
   Run: node tools/verify/pass46-run-suite.mjs pass45. */
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const suite=process.argv[2],allowed=['pass46','pass45','pass44','pass43','pass42','pass41','pass41b','pass41c','pass40','pass39','pass32','pass33','pass34','pass36','pass37','pass38','verify','verify-light'];
if(!allowed.includes(suite))throw Error('Unknown verification suite');
const evidence='/Users/trewright/pass46-evidence/logs/'+suite+'-evidence';mkdirSync(evidence+'/logs',{recursive:true});
process.env.MB_VERIFY_BASE='http://127.0.0.1:8146';process.env.MB_VERIFY_WORK=evidence;process.env.MB_VERIFY_OUT=evidence+'/';
const target=new URL('./'+suite+'.mjs',import.meta.url);process.argv=[process.argv[0],target.pathname];if(suite.startsWith('verify'))process.argv.push('http://127.0.0.1:8146/app/');
const sourceHash=()=>createHash('sha256').update(readFileSync(new URL('../../app/index.html',import.meta.url))).digest('hex'),before=sourceHash(),startedAt=new Date().toISOString();
/* Save the real exit result and prove the app source stayed fixed throughout this run. */
function finish(code){const after=sourceHash();if(after!==before)code=1;writeFileSync(evidence+'/'+(process.env.MB_VERIFY_FOCUS?'focus-run-status.json':'run-status.json'),JSON.stringify({suite,exitCode:code,startedAt,finishedAt:new Date().toISOString(),sourceBefore:before,sourceAfter:after},null,2)+'\n');process.exit(code);}
try{await import(target.href);finish(process.exitCode||0);}catch(error){console.error(error.stack);finish(1);}
