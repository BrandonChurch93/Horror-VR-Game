// R604. Only after finding a lost figure on the installed route. Apply
// the two original VR 511 edits in a Vite pre-transform, never on disk.
// node tools/lib/trolley-turn-trial.mjs pin | capture out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'vite';
import {byName,media} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {candidate,joined} from './passage-live.mjs';
import {proposal,audit} from './trolley-turn-pane.mjs';
import {record} from './trolley-turn-live.mjs';

const eq=assert.deepStrictEqual;
const control='040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20';
const room='rooms/corridor.glb',original='dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5';
const manifest=files=>hash([...files].sort(byName).map(([name,f])=>{
  eq(sha(f.b),f.hash,name);eq(media(name),f.type);
  return [name,f.b.length,f.hash,f.type];
}));
export async function copies(){
  const base=await candidate(),geometry=await audit();
  eq(geometry.digest,'e52f27774b93ccd29364d1e2b48c0a1ba3dd29273d22add5d0dbd11f2d03f62a');
  const {summary:prior,files:old}=base;
  eq([prior.manifest,manifest(old),old.get(room).hash],[control,control,original]);
  const edits=proposal(),seen=new Set(),paths=new Map();
  for(const e of edits){
    const id=resolve(e.file);eq(id,realpathSync(id));
    eq(sha(read(id)),e.before);eq(sha(e.text),e.after);
    assert(!paths.has(id)&&e.before!==e.after);paths.set(id,e);
  }
  const plugin={name:'trolley-slot-VR-511',enforce:'pre',transform(s,id){
    if(!paths.has(id))return;
    const edit=paths.get(id);
    eq(sha(s),edit.before);assert(!seen.has(id));seen.add(id);
    return {code:edit.text,map:null};
  }};
  const built=await build({logLevel:'warn',plugins:[plugin],define:{__COMMIT__:JSON.stringify(joined.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  eq(seen,new Set(paths.keys()));
  const files=new Map(old),fresh=new Map();
  for(const f of built.output){
    const name=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source);
    assert(!fresh.has(name));fresh.set(name,{b,hash:sha(b),type:media(name)});
  }
  const html=fresh.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const js=fresh.get(asset);
  assert(!old.has(asset)&&old.has(prior.asset)&&!fresh.has(prior.asset));
  eq(html.b.toString(),old.get('index.html').b.toString().replace(prior.asset,asset));
  eq(js.b.toString().split(joined.slice(0,7)).length,2);
  assert(js.hash!==prior.js&&js.b.toString().includes('[31.6,11.4]'));
  // Reject unrelated changes even in chunks fetched only by other game modes.
  for(const [name,f] of fresh){
    if(name!==asset&&name!=='index.html')eq(f,old.get(name),name);
  }
  files.delete(prior.asset);files.set(asset,js);files.set('index.html',html);
  eq(files.size,132);eq(manifest(old),control);
  const summary={...prior,asset,js:js.hash,html:html.hash,manifest:manifest(files),control,
    slot:geometry};
  const clean=()=>{
    base.site.clean();eq(sha(read('public/'+room)),original);
    for(const [path,e] of paths)eq(sha(read(path)),e.before);
    eq([manifest(files),manifest(old),files.get(room).hash],[summary.manifest,control,original]);
  };
  clean();
  return {base,trial:{...base,files,summary,site:{asset,clean}}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(op==='pin'?!dir:op==='capture'&&dir);
  const {trial}=await copies();
  try{
    console.log('Trial opening',JSON.stringify(trial.summary));
    if(op==='capture')await record(dir,trial);
  }finally{trial.site.clean();}
}
