/* Pass 19 equivalence checker: removes actual HTML, CSS, and JavaScript comments.
   Flow: parse comment ranges, remove only those bytes, compare each product file.
   Invariant: strings, regexes, templates, whitespace, and line endings remain intact.
   Run: node tools/verify/strip-comments.mjs BEFORE_DIRECTORY AFTER_DIRECTORY.
   Self-test: node tools/verify/strip-comments.mjs --self-test.
   Uses Acorn bundled with Node; relaunches with internal modules exposed if needed. */
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
let acorn;
try{acorn=require('internal/deps/acorn/acorn/dist/acorn');}
catch{
  if(process.execArgv.includes('--expose-internals'))throw Error('This Node build does not include Acorn.');
  const child=spawnSync(process.execPath,['--expose-internals',fileURLToPath(import.meta.url),...process.argv.slice(2)],{stdio:'inherit'});
  process.exit(child.status??1);
}
/* Keep the bytes outside the supplied comment ranges, without normalizing spaces. */
function removeRanges(source,ranges){let end=0,out='';for(const [a,b]of ranges.sort((x,y)=>x[0]-y[0])){assert(a>=end,'overlapping comment ranges');out+=source.slice(end,a);end=b;}return out+source.slice(end);}
/* Respect CSS strings and escapes so URLs and quoted comment markers survive. */
function cssRanges(source){const ranges=[];let quote='';for(let i=0;i<source.length;i++){if(source[i]==='\\'){i++;continue;}if(quote){if(source[i]===quote)quote='';continue;}if(source[i]==='"'||source[i]==="'"){quote=source[i];continue;}if(source.slice(i,i+2)==='/*'){const end=source.indexOf('*/',i+2);assert(end>=0,'unclosed CSS comment');ranges.push([i,end+2]);i=end+1;}}return ranges;}
/* Let a JavaScript parser distinguish comments from strings, templates, and regexes. */
function jsRanges(source){const ranges=[];acorn.parse(source,{ecmaVersion:'latest',onComment:(_block,_text,start,end)=>ranges.push([start,end])});return ranges;}
/* Follow HTML raw-text boundaries; quoted attributes cannot create false tags. */
export function stripComments(source){const ranges=[];let i=0;while(i<source.length){if(source.startsWith('<!--',i)){const end=source.indexOf('-->',i+4);assert(end>=0,'unclosed HTML comment');ranges.push([i,end+3]);i=end+3;continue;}if(source[i]!=='<'){i++;continue;}let end=i+1,quote='';for(;end<source.length;end++){const c=source[end];if(quote){if(c===quote)quote='';}else if(c==='"'||c==="'")quote=c;else if(c==='>')break;}const tag=source.slice(i,end+1).match(/^<(script|style)\b/i);i=end+1;if(!tag)continue;const close=new RegExp('</'+tag[1]+'\\s*>','ig');close.lastIndex=i;const match=close.exec(source);assert(match,'unclosed raw-text element');const raw=source.slice(i,match.index);for(const [a,b]of(tag[1].toLowerCase()==='script'?jsRanges(raw):cssRanges(raw)))ranges.push([i+a,i+b]);i=close.lastIndex;}return removeRanges(source,ranges);}
/* Exercise syntax traps that a regex-only comment remover would corrupt. */
function selfTest(){const source=`<!-- header --><style>a{content:"/* kept */";background:url("https://x/y")}/* gone */</style><script>const u="https://x/y",r=/a\\/\\/b/,t=\`/* kept */ \${1/* gone */}\`;// gone\n/* gone */</script>`;const stripped=stripComments(source);assert(stripped.includes('https://x/y'));assert(stripped.includes('"/* kept */"'));assert(stripped.includes('/a\\/\\/b/'));assert(stripped.includes('`/* kept */ ${1}`'));assert(!stripped.includes('gone'));assert.equal(stripComments('<p title="<!-- literal -->">x</p>'),'<p title="<!-- literal -->">x</p>');assert.equal(stripComments('a<!--x--> b'),'a b');console.log('Comment stripper self-test: PASS');}
/* Compare every requested file and return a failing status for any byte difference. */
function compare(before,after){let failed=false;for(const file of ['app/index.html','index.html','start/index.html','help/index.html']){const a=Buffer.from(stripComments(readFileSync(resolve(before,file),'utf8'))),b=Buffer.from(stripComments(readFileSync(resolve(after,file),'utf8')));const same=a.equals(b);console.log(JSON.stringify({file,identical:same,beforeBytes:a.length,afterBytes:b.length,sha256:createHash('sha256').update(a).digest('hex')}));failed||=!same;}if(failed)process.exitCode=1;}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){if(process.argv[2]==='--self-test')selfTest();else if(process.argv.length===4)compare(process.argv[2],process.argv[3]);else{console.error('Usage: node tools/verify/strip-comments.mjs BEFORE_DIRECTORY AFTER_DIRECTORY | --self-test');process.exitCode=2;}
}
