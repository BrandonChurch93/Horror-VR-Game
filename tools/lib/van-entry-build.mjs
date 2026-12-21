// R495. The trial is NEVER a release. No checkout is edited. Compile the
// owner's single change in memory and pin all 130 served files against
// the exact R494 comparison package, including the common build label.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,vanProposal} from './comfort-release.mjs';
import {byName,media} from './static-night-package.mjs';
import {sha,digest} from './locker-night.mjs';
import {changed} from './van-right-route.mjs';

const eq=assert.deepEqual;
export const rootGame='dc876e8903dbf50eeddb1af8e7d8129b84cafacc';
export const target='src/xr/numbers.js';
export const candidate='117f37399f404fe423212597590596f8ee39b55cb57a999ae6b027016ea26ac8';
const old='turnAway: 35, walkAway: 0.4',rev=vanProposal.game;
const git=(...args)=>execFileSync('git',args,{maxBuffer:8e6}).toString().trim();
const exact=(s,from,to)=>{
  const parts=s.split(from);eq(parts.length,2,'expected exactly one target');
  return parts.join(to);
};
export function owner(before){
  eq(sha(before),changed[target]);
  const b=Buffer.from(exact(before.toString(),old,old.replace('35','12')));
  eq([b.length,sha(b)],[48981,candidate]);
  return b;
}
function inputs(dir){
  eq(realpathSync(dir),resolve(dir));
  eq(git('rev-parse',rootGame+'^{tree}'),'912ec01c8af47eb8b2cc20b66324a1dd28dd99ee');
  const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
  eq(git('diff','--name-only',rev,rootGame,'--',...paths),'');
  eq(git('diff','--name-only',rootGame,'--',...paths),'');
  eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
  const pkg=inspectBuild(dir);eq(pkg.summary.game,rev);
  for(const [key,pin] of Object.entries(changed)){
    eq(sha(read(key)),pin);eq(sha(pkg.site.read(key)),pin);
  }
  return pkg;
}
const bytes=chunk=>Buffer.from(chunk.type==='chunk'?chunk.code:chunk.source);
export function inspectVariant(pkg,asset,html,script){
  const base=vanProposal.asset;
  assert(/^assets\/index-[-\w]+\.js$/.test(asset)&&asset!==base);
  assert(!pkg.files.has(asset));
  const files=new Map(pkg.files);
  // Test the compiler output, not a string-edited executable. If Vite
  // changed anything else the comparison is invalid, even whitespace.
  const index=exact(files.get('index.html').b.toString(),base,asset);
  const js=exact(files.get(base).b.toString(),'turnAway:35,walkAway:.4','turnAway:12,walkAway:.4');
  assert(Buffer.from(js).equals(script),'more than the angle changed in the executable');
  assert(Buffer.from(index).equals(html),'more than the script name changed in HTML');
  files.delete(base);
  for(const [name,b] of [[asset,script],['index.html',html]])files.set(name,{b,type:media(name),hash:sha(b)});
  const list=[...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]);
  eq(list.length,130);
  const summary={base:rev,source:rootGame,override:candidate,degrees:12,
    asset,html:sha(html),js:sha(script),files:files.size,manifest:digest(list)};
  return {site:{asset,clean:pkg.site.clean},files,summary,list};
}
export async function compile(dir,attachment){
  const pkg=inputs(dir),replacement=owner(read(target));
  if(attachment)assert(read(attachment).equals(replacement),'wrong owner file');
  const {build}=await import('vite');
  const visited=[];
  const result=await build({
    logLevel:'warn',
    define:{__COMMIT__:JSON.stringify(rev.slice(0,7))},
    build:{write:false,copyPublicDir:false},
    plugins:[{name:'test-r495',enforce:'pre',transform(code,id){
      if(id!==resolve(target))return;
      assert(read(target).equals(Buffer.from(code)));
      visited.push(id);return {code:replacement.toString(),map:null};
    }}]
  });
  eq(visited,[resolve(target)]);
  const out=new Map(result.output.map(f=>[f.fileName,bytes(f)]));
  const html=out.get('index.html'),asset=html.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const arm=inspectVariant(pkg,asset,html,out.get(asset));
  eq([...out.keys()].sort(),[...arm.files.keys()].filter(f=>f==='index.html'||f.startsWith('assets/')).sort());
  for(const [key,b] of out)assert(b.equals(arm.files.get(key).b),key);
  for(const [key,f] of arm.files)if(!out.has(key))
    assert(f.b.equals(read(join('public',key)))&&f.b.equals(pkg.site.read(join('public',key))),key);
  arm.site.clean();return arm;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,file,...rest]=process.argv.slice(2);eq(rest,[]);assert(dir);
  const {summary}=await compile(dir,file);console.log(JSON.stringify(summary));
}
