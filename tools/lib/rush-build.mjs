// R729. Both variants compile from the R728 installation; the second
// has one in-memory module swap, never installed on disk or published.
// node tools/lib/rush-build.mjs
import {source,original,game,path} from './rush-door.mjs';
import {candidate as stock} from './ledge-install.mjs';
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
  game,tree:'3935a436e984b335961fce5fde3a03bbc0001aee',asset:'assets/index-IJyQyAog.js',
  js:'ebb5c5633e13e662083ddcdfd0e982b43487669ee2ea28f5262cc2aa23a56c16',
  html:'4adf4fce95aa8a6179ad62a77be27c248e768f9c6886ece9e2409b63cddeec2f',
  files:135,manifest:'c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a'
};
export const revision='54e6ebae401dcb45de5ce436db2c4fc30055e54e40309c76e2e03836e9736fd6';
export const current={...installed,trial:revision,asset:'assets/index-Bu8TUB_0.js',
  js:'67f0a13f199f42d70add00a61be232b543969613e19d56b3e3ac14fd726c20e9',
  html:'6e4f7489dbdae4887be22c4562c4decb6051dbbfafe35d603decb2389af5e2f1',
  manifest:'675c29c5564ddbce429c2167ffd90c08b5665dc3c730e673a854e32c3108dfbd'};
export async function baseline(root='.'){
  const a=await stock(resolve(root),game);
  eq(a.summary,installed);eq(sha(a.iwer),match.driver);eq(hash(receipt(a).rows),installed.manifest);
  return a;
}
export async function candidate(root='.'){
  root=resolve(root);
  const a=await baseline(root),{iwer}=a;
  const modified=source(root),trial=sha(modified);
  eq(sha(read(join(root,path))),original);eq(trial,revision);
  const modules=new Map([[join(root,path),modified]]);
  const {build}=await import('vite');
  const loads=new Set();
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'rush-lid',enforce:'pre',load(id){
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
  console.log('Rush package',JSON.stringify(summary));
  eq(summary,current);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
