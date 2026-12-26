// R727. The upright sarcophagus prompt is the only placement changed.
// No trial files enter the installed game. Refuse a changed stock build.
import {source} from './ledge-source.mjs';
import {originals} from './hem-source.mjs';
import {installed} from './hem-build.mjs';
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
export const current={
  game:'cf8d2e7ff7d00685bfd979702fcfe903b1bec036',
  tree:'bcb76b249530f07b448db1d30dfb7926d176fc2e',
  asset:'assets/index-CunWZiRQ.js',
  js:'3030c05bf6b7af730a36474c38138c38b19589c6d482f61b5bea195e5d4fe6d3',
  html:'2817a2d539c3fbc2508e5ed2a0144548279f92bea91ae14adc65bacbecc6956d',
  files:135,
  manifest:'b9be1eb184f3d799f0aa506ffdbad16542dea375979680c6e9f1f1a3f1c390b9',
  trial:'aed7cc0564e7cfd9f6ee36459be8b3170f4e007d3c9d5a7943e8e5c63873db5c'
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
    plugins:[{name:'ledge-aisle',enforce:'pre',load(id){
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
  console.log('Ledge package',JSON.stringify(summary));
  eq(summary,current);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
