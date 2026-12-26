// R730. The exact assembly in stow-room as an in-memory Vite package.
// No new output in public, dist, src or the installed game.
// node tools/lib/stow-build.mjs
import {source} from './stow-room.mjs';
import {original,path} from './rush-door.mjs';
import {baseline,installed} from './rush-build.mjs';
export {baseline,installed};
import {match} from './keyway-id.mjs';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;

export const revision='84cf8c5143c1a27779b5b24b43018c8f395d7e03edd4564b365e968c73670c8c';
export const current={...installed,trial:revision,asset:'assets/index-CxVJtzRe.js',
  js:'aa63efdbb2e756823bc0c29a9f07e4450191e06793229122fd5caae7851b1b25',
  html:'b4e5b49898b3de02022f52c2c9d250b33850022d6d02208891618792c5206e3e',
  manifest:'3aba91976b80da4ac75a1565360fcc5b64c89091b3a1b9840a51dfc4a1af0f93'};
export async function candidate(root='.'){
  root=resolve(root);
  const a=await baseline(root),{iwer}=a;
  const modified=source(root),trial=sha(modified);
  eq(sha(read(join(root,path))),original);eq(trial,revision);
  const modules=new Map([[join(root,path),modified]]);
  const {build}=await import('vite');
  const loads=new Set();
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'stowed-lid',enforce:'pre',load(id){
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
  eq(summary,current);
  console.log('Stow package',JSON.stringify(summary));
  eq(sha(read(join(root,path))),original);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
