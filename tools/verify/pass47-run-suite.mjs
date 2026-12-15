/* Pass 47 isolated historical runner. Outputs are redirected before importing each original suite.
   A fresh uniquely named module retains relative imports and fixture locations. Product source is hashed.
   This runner never writes or restores any pre-existing verify output. */
import{mkdirSync,readFileSync,writeFileSync,unlinkSync}from'node:fs';import{createHash}from'node:crypto';
const suite=process.argv[2],allowed=['pass46','pass45','pass44','pass43','pass42','pass41','pass41b','pass41c','pass40','pass39','pass32','pass33','pass34','pass36','pass37','pass38','verify','verify-light'];
if(!allowed.includes(suite))throw Error('Unknown suite');
const evidence='/Users/trewright/pass47-work/logs/'+(process.env.MB_VERIFY_RUN||'regression')+'/'+suite;mkdirSync(evidence+'/logs',{recursive:true});
process.env.MB_VERIFY_BASE='http://127.0.0.1:8147';process.env.MB_VERIFY_WORK=evidence;process.env.MB_VERIFY_OUT=evidence+'/';
const original=new URL('./'+suite+'.mjs',import.meta.url),target=new URL('./.pass47-isolated-'+suite+'.mjs',import.meta.url);
let source=readFileSync(original,'utf8').replaceAll('await browser.close()','await closePass47Browser(browser)')+"\nimport {closePass47Browser} from './pass47-browser.mjs';\n";
writeFileSync(target,source);process.argv=[process.argv[0],target.pathname,suite.startsWith('verify')?'http://127.0.0.1:8147/app/':evidence];
const sha=()=>createHash('sha256').update(readFileSync(new URL('../../app/index.html',import.meta.url))).digest('hex'),before=sha(),startedAt=new Date().toISOString();
/* Release hanging transport handles only after the imported suite has returned all assertions. */
function finish(code){const after=sha();if(before!==after)code=1;writeFileSync(evidence+'/run-status.json',JSON.stringify({suite,exitCode:code,startedAt,finishedAt:new Date().toISOString(),sourceBefore:before,sourceAfter:after},null,2)+'\n');unlinkSync(target);process.exit(code);}
try{await import(target.href);finish(process.exitCode||0);}catch(error){console.error(error.stack);finish(1);}
