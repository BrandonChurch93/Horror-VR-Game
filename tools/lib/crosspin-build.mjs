// R743. Compile A and B for a future SAME-browser draw. Return packages in
// memory only. There is no runtime flag, file in public/, or live upload.
// node tools/lib/crosspin-build.mjs
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {baseline,installed} from './rush-build.mjs';
import {match} from './keyway-id.mjs';
import {byName,media} from './static-night-package.mjs';
import {receipt} from './service-build.mjs';
import {sha,hash} from './listener-walk.mjs';
import {prepare} from './shackle-run.mjs';
import {recipe} from './shackle-mesh.mjs';

const eq=assert.deepStrictEqual;
const allowed={
  'src/main.js':'e4109d1a7796dcdbd641902f07cdf0f22daff2facc01fbd5a3ab4a5837e9e951',
  'tools/lib/crosspin-mount.mjs':'79351d92c3b48e182e182e3870d252a684b0c89b7e733f49c00fcca2dc41e50b',
  'tools/lib/shackle-object.mjs':'564f37a4dd0c9e6b947f3f9dee40531bb44b607637487002145d3f70e065c609'
};
const payload='0072fe6990151900098d0fa4029a94ec37946e4ec58d39a48cfa9c208f021ae8';
const anchor='  app.game = game;';
export async function compare(root='.'){
  root=resolve(root);eq(root,realpathSync(root));
  const a=await baseline(root),path=join(root,'src/main.js');
  const sources=new Map(),seen=new Set();
  function clean(){
    a.site.clean();
    for(const [file,digest] of Object.entries(allowed)){
      const p=join(root,file);eq(realpathSync(p),p);eq(sha(read(p)),digest);
    }
  }
  clean();
  for(const file of Object.keys(allowed)){
    const p=join(root,file);sources.set(p,read(p,'utf8'));
  }
  const entry=sources.get(path),raw=JSON.stringify(recipe(await prepare()).data);
  eq(sha(raw),payload);eq(entry.split(anchor).length,2);
  assert(entry.indexOf('const game = await makeGame(')<entry.indexOf(anchor));
  assert(entry.indexOf(anchor)<entry.indexOf('xr = installXR('));
  const imports="import {mountChain as boltTrial} from '../tools/lib/crosspin-mount.mjs';\n";
  const hook="  if (mode === 'live') boltTrial(game, JSON.parse("+JSON.stringify(raw)+"));\n";
  const js=imports+entry.replace(anchor,()=>hook+anchor);
  eq(js.slice(imports.length).replace(hook,''),entry);
  sources.set(path,js);
  const trial=hash([allowed,payload,sha(js)]);
  const {build}=await import('vite');
  const result=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'front-door-rehearsal',enforce:'pre',load(id){
      if(!sources.has(id))return;
      assert(!seen.has(id));seen.add(id);return sources.get(id);
    }}],define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  eq([...seen].sort(),[...sources.keys()].sort());
  const files=new Map(a.files),deps=[];
  assert(files.delete(installed.asset)&&files.delete('index.html'));
  for(const f of result.output){
    if(f.type==='chunk')for(const p of Object.keys(f.modules)){
      if(p.startsWith(join(root,'tools')+'/'))deps.push(p);
    }
    const k=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(k);
    assert(b.length&&type);
    if(files.has(k))assert(files.get(k).b.equals(b),k);
    files.set(k,{b,type,hash:sha(b)});
  }
  eq(deps.sort(),[...sources.keys()].filter(p=>p!==path).sort());
  const html=files.get('index.html'),page=html.b.toString();
  const asset=page.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  assert(asset!==installed.asset);eq(files.size,installed.files);
  eq(a.files.get('index.html').b.toString(),page.replace(asset,installed.asset));
  const before=a.files.get(installed.asset).b,after=files.get(asset).b;
  const name='Front door trial: ';
  assert(!before.includes(name)&&after.includes(name)&&!before.includes(raw));
  eq(after.toString().split(installed.game.slice(0,7)).length,2);
  eq(after.toString().split(raw).length,2,'recipe must survive minification exactly once');
  const rows=[...files].sort(byName).map(([p,v])=>[p,v.b.length,v.hash,v.type]);
  const summary={...installed,trial,asset,js:sha(after),html:html.hash,manifest:hash(rows)};
  const b={summary,files,iwer:a.iwer,site:{asset,clean}};
  const fixed=pkg=>receipt(pkg).rows.filter(([k])=>k!==pkg.summary.asset&&k!=='index.html');
  const kept=fixed(b);eq(kept,fixed(a));
  eq([kept.length,hash(kept),sha(b.iwer)],[match.unchanged,match.assets,match.driver]);
  for(const [k,n,d,t] of kept){
    const file=files.get(k);assert(file.b.equals(a.files.get(k).b));
    eq([file.b.length,sha(file.b),file.type],[n,d,t]);
  }
  const measure=b=>[b.length,gzipSync(b,{level:9}).length];
  const proof={control:a.summary,trial:summary,unchanged:kept.length,assets:hash(kept),
    modules:allowed,main:sha(js),mesh:payload,bytes:Buffer.byteLength(raw),before:measure(before),after:measure(after)};
  clean();return {a,b,proof};
}
export async function candidate(root='.'){return (await compare(root)).b;}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const {proof}=await compare();
  console.log('Build',hash(proof),JSON.stringify(proof));
}
