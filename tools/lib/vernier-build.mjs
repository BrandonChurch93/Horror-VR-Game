// R790. Compile both games in memory. Nothing under src, public or
// dist changes. This checks packaging, not a browser or headset run.
// node tools/lib/vernier-build.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import {baseline,installed} from './rush-build.mjs';
import {variant} from './vernier-game.mjs';
import {sha,hash} from './listener-walk.mjs';
import {match} from './keyway-id.mjs';
import {receipt} from './service-build.mjs';
import {byName,media} from './static-night-package.mjs';

const eq=assert.deepStrictEqual;
const helper='tools/lib/vernier-stop.mjs';
const pin='ba1ca577642592281dedd2cdae028b406cf76cc8223efec2f109fe80c195ccfa';
export const current={...installed,
  asset:'assets/index-CY2TZuZo.js',
  js:'4586a4a1e3ae965743fa1e81ee2cea8b9c226c97eefb163abc34b50d7bf0df64',
  html:'1063626ac2cdb11efa9b02cac4684a87a933eb01828a9df54a1ddf7021d1f644',
  manifest:'2f32bd2f3e941edf8a24d6b8d9987b5005cbe163941f45e7e2d86a193a5dde19',
  trial:'161b188b1c218ad7bf5c137ae6277b345e0e3cfe5dfe22ae5ff9a0052db277ac'};
export function modules(root){
  const {source,urls}=variant('../../'+helper),node=variant();
  const stop=join(root,helper),data=read(stop,'utf8');
  eq(sha(data),pin);
  eq(source.input,node.source.input);
  eq(source.way.replace('../../'+helper,pathToFileURL(stop).href),node.source.way);
  const code=new Map();
  for(const name of ['input','way']){
    const file=join(root,'src/xr/'+name+'.js');
    eq(fileURLToPath(urls[name]),file);
    code.set(file,source[name]);
  }
  code.set(stop,data);
  return code;
}
export async function candidate(root='.'){
  root=resolve(root);
  const a=await baseline(root),{build}=await import('vite');
  const edits=modules(root),loads=new Set();
  const trial=hash([...edits].map(([id,code])=>[id.slice(root.length+1),sha(code)]));
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'vernier-pull',enforce:'pre',load(id){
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
  assert(!js.includes(root)&&!js.includes('?vernier'));
  const compiled=out.output.find(f=>f.fileName===asset).modules;
  for(const file of edits.keys())assert(compiled[file].renderedLength>0);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial,asset,js:script.hash,html:page.hash,manifest:hash(rows)};
  const b={files,summary,iwer:a.iwer,site:{asset,clean:a.site.clean}};
  const other=pkg=>receipt(pkg).rows.filter(([k])=>k!=='index.html'&&k!==pkg.summary.asset);
  const fixed=other(b);eq(fixed,other(a));eq([fixed.length,hash(fixed)],[match.unchanged,match.assets]);
  for(const [name] of fixed)assert(files.get(name).b.equals(a.files.get(name).b),name);
  a.site.clean();
  eq(summary,current);console.log('Vernier package',JSON.stringify(summary));
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
