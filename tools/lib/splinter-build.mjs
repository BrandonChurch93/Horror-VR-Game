// R711. Build in memory, with the installed revision marker fixed. The
// comparison is not a release and doesn't write to public, data or dist.
// node tools/lib/splinter-build.mjs out/work/<prepared input>
import ok from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'vite';
import {candidate as stock,current} from './sunrise-build.mjs';
import {trial,code,motion} from './splinter-stage.mjs';
import {digest,models} from './vessel-check.mjs';
import {byName,media,resources,checkLinks} from './static-night-package.mjs';
import {hash} from './listener-walk.mjs';
const eq=ok.deepStrictEqual;
const json='data/props.json',page='index.html';

export async function compare(root){
  root=resolve(root);eq(realpathSync(root),root);
  const {index,files:checked}=trial(root),base=await stock();
  const add=models.map(id=>index[id].file);
  const supply=new Map([json,...code].map(k=>[resolve(k),k]));
  const seen=new Set();
  const app=await build({root:process.cwd(),configFile:resolve('vite.config.js'),logLevel:'warn',
    plugins:[{name:'n22-staged-fracture',enforce:'pre',
      resolveId(id,from){
        if(id==='./splinter.js'&&from===resolve('src/world/copies.js'))return resolve(motion);
        return null;
      },
      load(id){
        const k=supply.get(id);
        if(!k)return null;
        const bytes=read(join(root,k));eq(digest(bytes),checked[k]);ok(!seen.has(k));
        seen.add(k);return bytes.toString();
      }
    }],define:{__COMMIT__:JSON.stringify(current.game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  eq([...seen].sort(),[json,...code].sort());
  const crc=models.map(id=>index[id].sha256);
  const files=new Map();
  function put(key,b){
    ok(!files.has(key)&&media(key),key);
    files.set(key,{b,type:media(key),hash:digest(b)});
  }
  for(const f of app.output)put(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  const emitted=[...files.keys()];
  for(const k of base.files.keys()){
    if(k===page||k===current.asset||k.startsWith('assets/'))continue;
    put(k,read(join('public',k)));
  }
  for(const [i,k] of add.entries()){
    ok(!base.files.has(k));
    const data=read(join(root,'public',k));
    eq(data.length,index[models[i]].bytes);eq(digest(data),crc[i]);
    eq(resources(k,data),[]);put(k,data);
  }
  const html=files.get(page).b.toString();
  const asset=html.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1],entry=files.get(asset);
  ok(asset!==current.asset);
  eq(html.replace(asset,'ENTRY'),base.files.get(page).b.toString().replace(current.asset,'ENTRY'));
  const js=entry.b.toString();
  for(const tag of ['crackStep','N22 cannot share a moving batch','N22 surface range','N22 pieces']){
    ok(js.includes(tag),tag);ok(!base.files.get(current.asset).b.includes(tag),tag);
  }
  for(const [i,k] of add.entries()){
    eq(js.split(k).length,2,k);eq(js.split(crc[i]).length,2);
    ok(!base.files.get(current.asset).b.includes(k));
  }
  const rest=[...base.files.keys()].filter(p=>p!==page&&p!==current.asset).sort();
  eq(rest.length,133);eq([...files.keys()].sort(),[...rest,asset,page,...add].sort());
  for(const k of rest)ok(files.get(k).b.equals(base.files.get(k).b),k);
  const refs=emitted.flatMap(k=>resources(k,files.get(k).b));
  const edges=checkLinks(refs,new Set(files.keys()));eq(edges.faults,[]);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const sum=list=>[...list.values()].reduce((a,x)=>a+x.b.length,0);
  const diff=sum(files)-sum(base.files);
  const summary={control:current.manifest,inputs:hash(checked),manifest:hash(rows),trialFiles:files.size,asset,
    js:entry.hash,html:files.get(page).hash,modelBytes:add.reduce((a,k)=>a+files.get(k).b.length,0),
    changeBytes:diff,unchanged:rest.length,unchangedHash:hash(rest.map(k=>[k,files.get(k).hash])),
    checkedLinks:edges.edges.length};
  base.site.clean();
  return {summary,base,files,rows,site:{asset,clean:base.site.clean},iwer:base.iwer};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...extra]=process.argv.slice(2);eq(extra,[]);ok(dir);
  const {summary}=await compare(dir);
  console.log('Paired package',JSON.stringify(summary));
}
