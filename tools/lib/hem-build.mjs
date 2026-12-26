// R726. Run the installed game build first and confirm its exact stamp,
// then load only the three VR modules in memory. No tree writes.
// node tools/lib/hem-build.mjs
import {source,originals} from './hem-source.mjs';
import {candidate as stock} from './taper-build.mjs';
import {match} from './keyway-id.mjs';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const installed={
  "game": "cf8d2e7ff7d00685bfd979702fcfe903b1bec036",
  "tree": "bcb76b249530f07b448db1d30dfb7926d176fc2e",
  "asset": "assets/index-BM6r9iJ2.js",
  "js": "2d62056c0f9e5505eb52363f5961382f9eeae836b6bff2e98423475580026045",
  "html": "8b4bd4fa04154abdca405b2f2aba966d0a23a0badf1d7cd2464724eb426fb73e",
  "files": 135,
  "manifest": "39477041ddfe9673bcdfbc076b09f2df64457115ec7ff34f3a30ae4f4b3d234b"
};
export const current={
  ...installed,
  asset:"assets/index-BJhEojOG.js",
  js:"48426dc14cf3fe8a3e6c840e88ec2ad5b892b7f5f05d7f447d59ca1c592fa2b1",
  html:"e3aa4edf57d03d9cd16a1e58f44099331a4d29f0dd5acb4abff89fa5a727994a",
  manifest:"3a659036347d39bc289a902e0226f8da46db35ca76da43a1361791065a4276c6",
  trial:"c6ca484d91fc5634617c66c9f24c610752459d305bb0fb9457b69895523c7b9e"
};
export async function candidate(root='.'){
  root=resolve(root);
  const a=await stock(root,installed.game),{iwer}=a;eq(a.summary,installed);
  eq(sha(iwer),match.driver);
  const modified=source(root),paths=Object.keys(originals);
  const modules=new Map(paths.map(k=>[join(root,k),modified[k]]));
  const trial=hash(paths.map(k=>[k,sha(modified[k])]));
  for(const path of paths){
    eq(sha(read(join(root,path))),originals[path]);
    assert.notEqual(sha(modified[path]),originals[path]);
  }
  const {build}=await import('vite');
  const loads=new Set();
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'hem-aisle',enforce:'pre',load(id){
      if(!modules.has(id))return;
      assert(!loads.has(id));loads.add(id);return modules.get(id);
    }}],
    define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  eq([...loads].sort(),[...modules.keys()].sort());
  const files=new Map(a.files);
  for(const name of [installed.asset,'index.html'])assert(files.delete(name));
  for(const f of out.output){
    const name=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(name);
    assert(type&&b.length);
    if(files.has(name))assert(files.get(name).b.equals(b),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,135);
  assert(entry.hash!==installed.js&&asset!==installed.asset);
  eq(html.b.toString(),a.files.get('index.html').b.toString().replace(installed.asset,asset));
  eq(entry.b.toString().split(installed.game.slice(0,7)).length,2);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial,asset,js:entry.hash,html:html.hash,manifest:hash(rows)};
  const b={files,summary,iwer,site:{asset,clean:a.site.clean}};
  const rest=t=>receipt(t).rows.filter(([k])=>k!==t.summary.asset&&k!=='index.html');
  const fixed=rest(b);eq(fixed,rest(a));
  eq([fixed.length,hash(fixed)],[match.unchanged,match.assets]);
  for(const [k,,,type] of fixed){
    const f=files.get(k);eq([f.type,sha(f.b)],[type,a.files.get(k).hash]);
    assert(f.b.equals(a.files.get(k).b));
  }
  a.site.clean();
  console.log('Hem package',JSON.stringify(summary));
  eq(summary,current);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
