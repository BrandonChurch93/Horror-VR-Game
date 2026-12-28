// R791. Compile both games in memory. Nothing under src, public or
// dist changes. This checks packaging, not a browser or headset run.
// node tools/lib/pushbar-build.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import {baseline,installed} from './rush-build.mjs';
import {variant} from './pushbar-game.mjs';
import {sha,hash} from './listener-walk.mjs';
import {match} from './keyway-id.mjs';
import {receipt} from './service-build.mjs';
import {byName,media} from './static-night-package.mjs';

const eq=assert.deepStrictEqual;
export const current={...installed,
  asset:'assets/index-ClfvfWxv.js',
  js:'f33eb17d838c0d2efbca3b7aa48d19c1ed6bb4eaf46f3cc5c1569c7296970979',
  html:'fff972db2ba44f6815db5ef82afabdabd2b630457c7562fc9626b1d6084fdf22',
  manifest:'e7dd86ad6ef4f6f9b5c63cf2903c3888ae96c5738f53ede477992d713937d2b0',
  trial:'c23e3d99b8ec5f4c6520de7da3e76f982361c029b54708aacd14b20afd97c1f5'};
const helpers=new Map([
  ['tools/lib/vernier-stop.mjs','ba1ca577642592281dedd2cdae028b406cf76cc8223efec2f109fe80c195ccfa'],
  ['tools/lib/pushbar-stop.mjs','7ac358e6e125f8abc9b7b98214775267f43d159c27aef8ab90063f102e9077ad']
]);
export function modules(root){
  const {source,urls}=variant(...[...helpers.keys()].map(k=>'../../'+k));
  const node=variant(),code=new Map();
  eq(source.input,node.source.input);
  for(const name of ['input','way']){
    const file=join(root,'src/xr/'+name+'.js');
    eq(fileURLToPath(urls[name]),file);
    code.set(file,source[name]);
  }
  let resolved=source.way;
  for(const [helper,pin] of helpers){
    const file=join(root,helper),text=read(file,'utf8');
    eq(sha(text),pin);code.set(file,text);
    resolved=resolved.replace('../../'+helper,pathToFileURL(file).href);
  }
  eq(resolved,node.source.way);
  return code;
}
export async function candidate(root='.'){
  root=resolve(root);
  const a=await baseline(root),{build}=await import('vite');
  const edits=modules(root),loads=new Set();
  const trial=hash([...edits].map(([id,code])=>[id.slice(root.length+1),sha(code)]));
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'pushbar-stroke',enforce:'pre',load(id){
      if(!edits.has(id))return;
      assert(!loads.has(id));loads.add(id);return edits.get(id);
    }}],
    define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  eq([...loads].sort(),[...edits.keys()].sort());
  const files=new Map(a.files);
  for(const name of ['index.html',installed.asset])assert(files.delete(name));
  for(const f of out.output){
    const name=f.fileName,type=media(name),b=Buffer.from(f.type==='chunk'?f.code:f.source);
    assert(type&&b.length);
    if(files.has(name))assert(files.get(name).b.equals(b),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  const page=files.get('index.html'),html=page.b.toString();
  const asset=html.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1],script=files.get(asset);
  const js=script.b.toString();
  eq(html,a.files.get('index.html').b.toString().replace(installed.asset,asset));
  eq(files.size,installed.files);assert(asset!==installed.asset&&script.hash!==installed.js);
  eq(js.split(installed.game.slice(0,7)).length,2);
  assert(!js.includes(root)&&!js.includes('?vernier')&&!js.includes('?pushbar'));
  const compiled=out.output.find(f=>f.fileName===asset).modules;
  for(const file of edits.keys())assert(compiled[file].renderedLength>0);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial,asset,js:script.hash,html:page.hash,manifest:hash(rows)};
  const b={files,summary,iwer:a.iwer,site:{asset,clean:a.site.clean}};
  const other=pkg=>receipt(pkg).rows.filter(([k])=>k!=='index.html'&&k!==pkg.summary.asset);
  const fixed=other(b);eq(fixed,other(a));eq([fixed.length,hash(fixed)],[match.unchanged,match.assets]);
  for(const [name] of fixed)assert(files.get(name).b.equals(a.files.get(name).b),name);
  a.site.clean();
  console.log('Pushbar package',JSON.stringify(summary));
  eq(summary,current);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
