// R762. Build a private control and a test package in memory. Do not
// serve them, touch dist, edit way.js or replace the installed game.
// node tools/lib/crossbolt-build.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {build} from 'vite';
import {baseline,installed} from './rush-build.mjs';
import {source,plugin} from './crossbolt-cue.mjs';
import {pin} from './bivouac-room.mjs';
import {match} from './keyway-id.mjs';
import {receipt} from './service-build.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,root=fileURLToPath(new URL('../../',import.meta.url));
const path=fileURLToPath(new URL('../../src/xr/way.js',import.meta.url));
const revision='d0eea224337ae03021f60a66de62fd79b05fa5153badd30bc9c2de8ed7492f9e';
export async function candidate(){
  const control=await baseline(root),probe=plugin(),loads=[];
  const check=()=>{
    control.site.clean();
    eq([sha(read(path)),sha(source()),sha(control.iwer)],[pin,revision,match.driver]);
    eq(hash(receipt(control).rows),installed.manifest);
  };
  check();
  const out=await build({root,configFile:root+'vite.config.js',logLevel:'warn',
    define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},
    plugins:[{...probe,load(id){
      const b=probe.load(id);
      if(b!==null)loads.push([id,sha(b)]);
      return b;
    }}],build:{write:false,emptyOutDir:false,copyPublicDir:false}});
  eq(loads,[[path,revision]]);
  const files=new Map(control.files);
  for(const k of ['index.html',installed.asset])assert(files.delete(k));
  const emitted=new Set();
  for(const f of out.output){
    const name=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(name);
    assert(type&&b.length&&!emitted.has(name),name);emitted.add(name);
    if(files.has(name))assert(files.get(name).b.equals(b),name);
    files.set(name,{b,hash:sha(b),type});
  }
  const html=files.get('index.html'),page=html.b.toString();
  const asset=page.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1],entry=files.get(asset);
  assert(emitted.has(asset)&&asset!==installed.asset&&entry.hash!==installed.js);
  eq(page,control.files.get('index.html').b.toString().replace(installed.asset,asset));
  eq(entry.b.toString().split(installed.game.slice(0,7)).length,2);
  eq(files.size,installed.files);
  const rows=[...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]);
  const fixed=(list,js)=>list.filter(([name])=>name!==js&&name!=='index.html');
  const keep=fixed(rows,asset);
  eq(keep,fixed(receipt(control).rows,installed.asset));
  eq([keep.length,hash(keep)],[match.unchanged,match.assets]);
  for(const [name] of keep)assert(files.get(name).b.equals(control.files.get(name).b),name);
  const summary={...installed,trial:revision,asset,js:entry.hash,html:html.hash,manifest:hash(rows)};
  const result={files,summary,iwer:control.iwer,site:{asset,clean:check}};
  eq(receipt(result).rows,rows);check();
  console.log('Crossbolt package',JSON.stringify({summary,original:installed.manifest,
    fixed:keep.length,assets:hash(keep),scriptBytes:[control.files.get(installed.asset).b.length,entry.b.length]}));
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await candidate();
}
