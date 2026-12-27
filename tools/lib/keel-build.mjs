// R775. Two in-memory Vite builds from one game tree, one exact swap.
// No app switches, QA helpers, alternate assets, dist/ writes or uploads.
// node tools/lib/keel-build.mjs
import assert from 'node:assert/strict';
import {realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {baseline,installed} from './rush-build.mjs';
import {match} from './keyway-id.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {receipt} from './service-build.mjs';
import {source,file,revision,clean as check} from './keel-drop.mjs';
const eq=assert.deepStrictEqual;

export async function compare(root='.'){
  root=resolve(root);eq(realpathSync(root),root);
  const a=await baseline(root);
  const target=join(root,file),modified=source(root);
  const clean=()=>{a.site.clean();check(root);};
  const {build}=await import('vite'),loads=[];
  const result=await build({
    root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'keel',enforce:'pre',load(id){
      if(id!==target)return;
      loads.push(id);return modified;
    }}],
    define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},
    build:{copyPublicDir:false,write:false}
  });
  eq(loads,[target]);eq(sha(modified),revision);
  const files=new Map(a.files),deps=[];
  assert(files.delete(installed.asset)&&files.delete('index.html'));
  for(const f of result.output){
    if(f.type==='chunk')for(const id of Object.keys(f.modules)){
      assert(!id.startsWith(join(root,'tools')+'/'),id);
      if(id===target)deps.push(f.fileName);
    }
    const k=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(k);
    assert(type&&b.length);
    if(files.has(k))assert(files.get(k).b.equals(b),k);
    files.set(k,{b,type,hash:sha(b)});
  }
  const html=files.get('index.html'),page=html.b.toString();
  const asset=page.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  eq(deps,[asset]);assert(asset!==installed.asset);eq(files.size,installed.files);
  eq(page,a.files.get('index.html').b.toString().replace(installed.asset,asset));
  const before=a.files.get(installed.asset).b,after=files.get(asset).b;
  eq(after.toString().split(installed.game.slice(0,7)).length,2);
  for(const n of ['.16475','.05525']){
    assert(!before.includes(n)&&after.includes(n),n);
  }
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial:revision,asset,js:sha(after),html:sha(html.b),manifest:hash(rows)};
  const b={files,summary,iwer:a.iwer,site:{asset,clean}};
  const rest=pkg=>receipt(pkg).rows.filter(([p])=>p!==pkg.summary.asset&&p!=='index.html');
  const kept=rest(a);eq(kept,rest(b));
  eq([kept.length,hash(kept),sha(b.iwer)],[match.unchanged,match.assets,match.driver]);
  for(const [p,n,d,t] of kept){
    const f=files.get(p);eq([f.b.length,sha(f.b),f.type],[n,d,t]);
    assert(f.b.equals(a.files.get(p).b),p);
  }
  const size=b=>[b.length,gzipSync(b,{level:9}).length];
  const proof={control:a.summary,trial:summary,unchanged:kept.length,assets:hash(kept),
    driver:sha(b.iwer),before:size(before),after:size(after)};
  clean();return {a,b,proof};
}
export async function candidate(root='.'){return (await compare(root)).b;}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const {proof}=await compare();
  console.log('Build',hash(proof),JSON.stringify(proof));
}
