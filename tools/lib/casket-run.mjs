// R676: test the installed game and an isolated candidate on the same
// software renderer. No runtime state, screenshots or saves as inputs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {compare} from './valve-glance-stage.mjs';
import {openPackage} from './shroud-run.mjs';
import {identity} from './chiller-run.mjs';
import {hash,sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {tape,plans} from './casket-live.mjs';

const eq=assert.deepStrictEqual,w='out/work',prior=join(w,'effigy522-cpu');
export const stock=join(w,'effigy522-stage'),trial=join(w,'trial523');
export const programs='8c32feee5f01b19540efc881c06ef77141919920233c520e2c14603864922592';
const pin='58ef9fd35876dcd776ecc3e453f9e17b94afc1ffe28e160911264a5d26f9babe';
export const sets={old:['veil'],fresh:['dash','veil']};
const dir=id=>{assert(Object.hasOwn(sets,id));return join(w,'casket523-'+id);};
const bytes=p=>{eq(fs.realpathSync(p),resolve(p));assert(fs.lstatSync(p).isFile());return fs.readFileSync(p);};
const json=x=>Buffer.from(JSON.stringify(x)+'\n');
const write=(path,b)=>{
  space(b.length+1048576);fs.writeFileSync(path,b,{flag:'wx',flush:true});
  assert(bytes(path).equals(b));
};
const unpack=b=>JSON.parse(gunzipSync(b));
function controls(){
  const raw=bytes(join(prior,'index.json'));eq(sha(raw),pin);
  const doc=JSON.parse(raw);
  eq([doc.software,doc.game,doc.programs],[true,identity(w).game,sha(bytes(join(stock,'tests.json')))]);
  assert(doc.renderer.includes('SwiftShader'));
  return doc;
}
function reference(catalog,key){
  const b=bytes(join(prior,key));eq([b.length,sha(b)],catalog.entries[key],key);return b;
}
export function earlier(m){
  assert(sets.fresh.includes(m));
  return unpack(reference(controls(),m+'/visit.json.gz'));
}
function valid(v,p,summary,doc){
  eq([v.card,v.version,v.eye,v.summary,v.script,v.program,v.commands,v.log.length,v.shots.length],
    [doc.renderer,doc.browser,640,summary,summary.js,p.program,p.commands,p.packets,p.marks.length]);
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);eq(v.shots.map(s=>s.step),p.marks);
}
// Address identical encoded pictures only AFTER measuring both eyes
// independently. No links, rewrites or copies into the sealed R675 set.
function pool(id,ref){
  const table=new Map();
  for(const [key,[,h]] of Object.entries(ref.entries))if(key.endsWith('.webp'))table.set(h,['R675',key]);
  if(id==='fresh'){
    const prev=JSON.parse(bytes(join(dir('old'),'record.json')));
    eq([prev.id,prev.programs,prev.basis],['old',programs,pin]);
    for(const [key,[,h,side,name]] of Object.entries(prev.entries)){
      if(side==='old'&&key.endsWith('.webp'))table.set(h,[side,name]);
    }
  }
  return table;
}
function member(side,key,ref){
  assert(/^(veil|dash|probe)\/(step-\d+-[a-zA-Z]+\.webp|visit\.json\.gz)$/.test(key),key);
  return side==='R675'?reference(ref,key):bytes(join(dir(side),key));
}
export function open(id,expect=null){
  const root=dir(id),ref=controls(),raw=bytes(join(root,'record.json')),r=JSON.parse(raw);
  eq([r.id,r.programs,r.basis,r.modes],[id,programs,pin,sets[id]]);
  if(expect)eq(sha(raw),expect);
  const files=new Set(),visits={},physical=['record.json',...sets[id]],local=[];
  function get(key){
    const [size,h,side,name]=r.entries[key];
    assert(side===id||side==='R675'||id==='fresh'&&side==='old');
    if(!key.endsWith('.webp'))eq([side,name],[id,key]);
    const b=member(side,name,ref);eq([b.length,sha(b)],[size,h],key);
    files.add(key);if(side===id)local.push(name);
    return b;
  }
  eq(fs.readdirSync(root).sort(),physical.sort());
  const names=[];
  for(const m of r.modes){
    visits[m]=unpack(get(m+'/visit.json.gz'));eq(visits[m].mode,m);
    for(const s of visits[m].shots)for(const f of s.frames){
      if(f.copy===null)get(m+'/'+f.image.file);
    }
    names.push(...fs.readdirSync(join(root,m)).map(k=>m+'/'+k));
  }
  eq([...files].sort(),Object.keys(r.entries).sort());eq([...new Set(local)].sort(),names.sort());
  const layers=(m,s)=>decode(s,640,key=>get(m+'/'+key));
  return {visits,layers,digest:sha(raw),record:r,local:names.length};
}
export async function build(id){
  if(id==='old')return openPackage(stock,identity(w));
  eq(id,'fresh');
  const {candidate}=await import('./casket-build.mjs');
  return candidate(trial);
}
async function capture(id){
  assert(!process.env.GAME_GPU);const root=dir(id),modes=sets[id],ref=controls();
  const doc=plans();eq(sha(json(doc)),programs);
  const b=await build(id),summary=b.summary,pending=[];
  // Close Chromium before storing the lossless layers. The page cannot
  // see this archive or its byte-equality comparisons.
  await compare(id==='old'?stock:trial,root,modes,()=>b,tape,v=>{
    eq(v.mode,modes[pending.length]);valid(v,doc.cases[v.mode],summary,ref);
    pending.push(v);
  });
  eq(pending.map(v=>v.mode),modes);
  const entries={},known=pool(id,ref);
  let saved=0,repeated=0;
  function store(key,data){
    assert(!Object.hasOwn(entries,key));const h=sha(data);
    const seen=key.endsWith('.webp')&&known.get(h);
    if(seen){
      assert(member(...seen,ref).equals(data));repeated++;
    }else{
      write(join(root,key),data);saved+=data.length;
      if(key.endsWith('.webp'))known.set(h,[id,key]);
    }
    entries[key]=[data.length,h,...seen||[id,key]];
  }
  const n=640,prefix='data:image/png;base64,';
  for(const v of pending){
    const m=v.mode;fs.mkdirSync(join(root,m));
    for(const s of v.shots){
      const layer=new Map();
      for(const f of s.frames){
        const name=f.mode;assert(/^[A-Za-z]+$/.test(name)&&!layer.has(name));
        let rgb;
        if(f.copy!==null){
          eq(f.url,null);rgb=layer.get(f.copy);assert(rgb);
        }else{
          assert(f.url.startsWith(prefix));
          const png=Buffer.from(f.url.slice(prefix.length),'base64');f.png=sha(png);
          const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
          eq([info.width,info.height,info.channels],[2*n,n,3]);rgb=data;
          const delta=name!=='live',buf=Buffer.from(data);
          if(delta){
            const base=layer.get('live');assert(base);
            for(let i=0;i<buf.length;i++)buf[i]=(buf[i]-base[i])&255;
          }
          const webp=await sharp(buf,{raw:{width:2*n,height:n,channels:3}}).webp({lossless:true,effort:3}).toBuffer();
          const file='step-'+(s.step+(s.age??0))+'-'+name+'.webp';
          store(m+'/'+file,webp);f.image={file,webp:sha(webp),delta};
        }
        delete f.url;f.rgb=sha(rgb);layer.set(name,rgb);
        eq(f.gl,[0,1].map(e=>gl(rgb,n,e)));
      }
      const read=await decode(s,n,key=>member(...entries[m+'/'+key].slice(2),ref));
      for(const [name,rgb] of layer)assert(read[name].equals(rgb));
      if(read.held)assert(read.live.equals(read.held)&&read.held.equals(read.again));
    }
    const zip=gzipSync(json(v));store(m+'/visit.json.gz',zip);
    console.log('Logged',m,sha(zip),v.shots.length,v.log.length,v.beats.length);
  }
  const data=json({id,modes,summary,programs,basis:pin,entries});write(join(root,'record.json'),data);
  const check=open(id,sha(data));eq(json(Object.values(check.visits)),json(pending));
  console.log('Visible record',id,check.digest,hash(entries),Object.keys(entries).length,check.local,repeated,saved);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,id,...args]=process.argv.slice(2);eq(args,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='capture')await capture(id);
  else{
    eq(op,'check');const saved=open(id);
    for(const [m,v] of Object.entries(saved.visits)){
      for(const s of v.shots)await saved.layers(m,s);
      console.log(m,v.shots.length,v.commands);
    }
    console.log('Verified',saved.digest,saved.local);
  }
}
