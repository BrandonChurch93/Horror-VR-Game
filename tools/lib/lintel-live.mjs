// R602. Build the VR owner's proposal in memory over the exact R601
// thin-slat control. No room writes, Vite output, gameplay hook or bake.
// node tools/lib/lintel-live.mjs pin
// node tools/lib/lintel-live.mjs crate|lean out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'vite';
import {candidate,itinerary,joined} from './passage-live.mjs';
import {capture,variant,stockIntact,room,changed} from './slat-live.mjs';
import {byName,media} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {proposal,over} from './lintel-source.mjs';

const eq=assert.deepStrictEqual;
export const control='2f2c22a059eb03ea42d63840ceb4ec349f4047d4d360415e1b226daa98ad8cf6';
export const reference={
  crate:'25a7e767421e8e88971841417beaf0eda04ea6c39e7c5abd98dea9e8aea6d4fd',
  lean:'8dce63e025f7f11822dd712ecfeb51d59ec6edf1cc7738e5df9856ca71d68680'
};
const manifest=files=>hash([...files].sort(byName).map(([name,f])=>{
  eq(sha(f.b),f.hash,name);eq(media(name),f.type);
  return [name,f.b.length,f.hash,f.type];
}));
export async function copies(){
  const stock=await candidate(),base=variant(stock);
  const {summary:prior,files:old}=base;
  eq([prior.manifest,manifest(old),old.get(room).hash],[control,control,changed]);
  const edits=proposal(),seen=new Set(),paths=new Map();
  for(const e of edits){
    const id=resolve(e.file);eq(id,realpathSync(id));
    eq(sha(read(id)),e.before);eq(sha(e.text),e.after);
    assert(!paths.has(id)&&e.before!==e.after);paths.set(id,e);
  }
  const plugin={name:'fixed-crate-lintel',enforce:'pre',transform(s,id){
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
  assert(js.hash!==prior.js&&js.b.toString().includes(String(over).slice(1)));
  // Reject unrelated changes even in chunks fetched only by other game modes.
  for(const [name,f] of fresh){
    if(name!==asset&&name!=='index.html')eq(f,old.get(name),name);
  }
  files.delete(prior.asset);files.set(asset,js);files.set('index.html',html);
  eq(files.size,132);eq(manifest(old),control);
  const summary={...prior,asset,js:js.hash,html:html.hash,manifest:manifest(files),control,
    shell:{over,sources:edits.map(({text,...spec})=>spec)}};
  const clean=()=>{
    stock.site.clean();stockIntact();
    for(const [path,e] of paths)eq(sha(read(path)),e.before);
    eq([manifest(files),manifest(old),files.get(room).hash],[summary.manifest,control,changed]);
  };
  clean();
  return {base,trial:{...base,files,summary,site:{asset,clean}}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(mode==='pin'?!out:Object.hasOwn(reference,mode)&&out);
  const {trial}=await copies();
  console.log('Fixed opening',JSON.stringify(trial.summary));
  if(mode!=='pin')await capture(itinerary(mode),out,trial);
  trial.site.clean();
}
