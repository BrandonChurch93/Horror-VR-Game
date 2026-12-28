// R792. Compile the installed game and the Settings shortcut without
// installing it, writing a dist tree or exposing a network service.
// node tools/lib/torchpass-build.mjs
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import {baseline,installed} from './rush-build.mjs';
import {variant} from './torchpass-game.mjs';
import {sha,hash} from './listener-walk.mjs';
import {match} from './keyway-id.mjs';
import {receipt} from './service-build.mjs';
import {byName,media} from './static-night-package.mjs';

const eq=assert.deepStrictEqual;
// Paired build, Vite version from the lock file. The commit identifier
// here identifies the installed control, not a published new version.
export const expected={...installed,
  asset:'assets/index-7LQ9UCx6.js',
  js:'19adbce480b8b6f96bec499cbd76d7bb5e6b225caf8e06577b86fff93c83d3c1',
  html:'fa90b26eaa2f8ca078f49afe2a174073337934e9e994dce48b54b05bc1fbd8e1',
  manifest:'6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e',
  trial:'270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9'
};
export function modules(root){
  const {source,urls}=variant(false),test=variant();
  const code=new Map();
  for(const name of ['index','input','settings']){
    const file=join(root,'src/xr/'+name+'.js');
    eq(fileURLToPath(urls[name]),file);
    eq(test.source[name].replaceAll('?torchpass',''),source[name]);
    code.set(file,source[name]);
  }
  return code;
}
export async function candidate(root='.'){
  root=resolve(root);
  const a=await baseline(root),{build}=await import('vite');
  const edits=modules(root),loads=new Set();
  const trial=hash([...edits].map(([id,code])=>[id.slice(root.length+1),sha(code)]));
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'torchpass-in-cover',enforce:'pre',load(id){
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
  assert(!js.includes(root)&&!js.includes('?torchpass')&&js.includes('passLight'));
  assert(!a.files.get(installed.asset).b.includes('passLight'));
  const compiled=out.output.find(f=>f.fileName===asset).modules;
  for(const file of edits.keys())assert(compiled[file].renderedLength>0);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial,asset,js:script.hash,html:page.hash,manifest:hash(rows)};
  eq(summary,expected);
  eq([a.files.get(installed.asset).b.length,script.b.length],[1409752,1410708]);
  const b={files,summary,iwer:a.iwer,site:{asset,clean:a.site.clean}};
  const other=pkg=>receipt(pkg).rows.filter(([k])=>k!=='index.html'&&k!==pkg.summary.asset);
  const fixed=other(b);eq(fixed,other(a));eq([fixed.length,hash(fixed)],[match.unchanged,match.assets]);
  for(const [name] of fixed)assert(files.get(name).b.equals(a.files.get(name).b),name);
  a.site.clean();
  console.log('Torchpass package',JSON.stringify(summary));
  console.log('Unchanged',fixed.length,hash(fixed),'JS bytes',a.files.get(installed.asset).b.length,script.b.length);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
