// R679. Record one browser at a time. The live frame always comes first.
// Only AFTER closing the page may we delta pictures against an earlier
// one. Every decoded layer must reproduce both original GL witnesses.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {driver,space} from './van-xr-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {tape,layers,marks} from './lockstep-live.mjs';
import {stock,build as installed,open as previous} from './vitrine-run.mjs';

const eq=assert.deepStrictEqual,w='out/work/',n=640;
const raw={width:2*n,height:n,channels:3},json=x=>Buffer.from(JSON.stringify(x)+'\n');
export const commands='93519adcf5f2258dfb1ab9a67190dde7b3efc5bef95984a1c97788486e7de507';
export const program='7b6db4c0bac3cd6d830a663f8fef7505a21f158809b5b5afe5fce5a2643e6752';
const root=id=>{assert(['game','trial'].includes(id));return w+'lockstep526-'+id+'-stable';};
const read=f=>{eq(fs.realpathSync(f),resolve(f));assert(fs.statSync(f).isFile());return fs.readFileSync(f);};
const write=(f,b)=>{space(b.length+1024*1024);fs.writeFileSync(f,b,{flag:'wx',flush:true});assert(b.equals(read(f)));};
const pin=id=>JSON.parse(read(w+(id==='game'?'trial523':'trial526')+'.package'));

async function base(id){
  if(id==='trial'){
    const old=await open('game');
    return {digest:old.digest,at:s=>old.images(old.visit.shots.find(t=>t.step===s.step))};
  }
  const old=previous('old'),shots=old.visits.secure.shots;
  eq(old.record.summary,pin('game'));
  const key=await old.layers('secure',shots.find(s=>s.step===36091));
  return {digest:old.digest,at:async s=>{
    if(s.step<=36135)return {live:key.bare};
    const match=shots.find(t=>t.step===s.step);assert(match);
    return {live:(await old.layers('secure',match)).live};
  }};
}
const check=(f,b)=>{
  eq(sha(b),f.rgb,f.mode);eq(b.length,6*n*n);
  eq(f.gl,[0,1].map(e=>gl(b,n,e)),f.mode+' GPU readback');
};
const pixels=async b=>{
  const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[2*n,n,3]);return data;
};
function parent(id,name,hasBoard){
  if(id==='trial'||name==='live')return '@'+name;
  if(name==='clear')return hasBoard?'bare':'held';
  if(name==='noTablet')return 'clear';
  if(/^bare[A-Z]/.test(name))return name[4].toLowerCase()+name.slice(5);
  if(/^clear[A-Z]/.test(name))return 'clear';
  return name==='settling'||name==='held'?'live':'held';
}
function valid(v,id){
  eq([v.mode,v.eye,v.iwer,v.program,v.commands,v.log.length],['secure',n,driver,program,commands,1235]);
  eq(v.shots.map(s=>s.step),marks);
  eq(v.summary,pin(id));eq(v.script,v.summary.js);assert(v.card.includes('SwiftShader'));
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  for(const s of v.shots)eq(s.frames.map(f=>f.mode),layers(s),String(s.step));
}

export async function open(id,expect){
  const dir=root(id),prior=await base(id),manifest=read(join(dir,'record.json'));
  const r=JSON.parse(manifest),digest=sha(manifest);
  if(expect)eq(digest,expect);
  eq([r.id,r.ref],[id,prior.digest]);
  const names=new Set(['record.json']);
  function part(k){
    assert(k==='visit.json.gz'||/^[\da-f]{64}\.webp$/.test(k));
    const b=read(join(dir,k));eq([b.length,sha(b)],r.entries[k]);
    if(k.endsWith('.webp'))eq(sha(b)+'.webp',k);
    names.add(k);return b;
  }
  const visit=JSON.parse(gunzipSync(part('visit.json.gz')));
  valid(visit,id);
  for(const s of visit.shots)for(const f of s.frames)if(f.diff)part(f.diff);
  eq([...names].sort(),fs.readdirSync(dir).sort());eq(names.size,Object.keys(r.entries).length+1);
  async function images(s){
    assert(visit.shots.includes(s));const ref=await prior.at(s),out={};
    for(const f of s.frames){
      assert(!('url' in f)&&!out[f.mode]);
      let data;
      if(f.copy!==null){data=out[f.copy];assert(data&&!f.base&&!f.diff);}
      else{
        eq(f.base,parent(id,f.mode,!!s.draw.board));
        const a=f.base.startsWith('@')?ref[f.base.slice(1)]:out[f.base];
        assert(a,f.base);
        if(f.diff){
          data=await pixels(part(f.diff));
          for(let j=0;j<a.length;j++)data[j]=(a[j]+data[j])&255;
        }else data=a;
      }
      check(f,data);out[f.mode]=data;
    }
    assert(out.held.equals(out.again));return out;
  }
  return {id,digest,visit,images,record:r};
}
async function save(id,v){
  valid(v,id);
  const prior=await base(id),dir=root(id),entries={};let stored=0;
  const store=(k,b)=>{
    const h=sha(b);
    if(!Object.hasOwn(entries,k)){
      write(join(dir,k),b);entries[k]=[b.length,h];stored+=b.length;
    }else assert(b.equals(read(join(dir,k))));
  };
  for(const s of v.shots){
    const ref=await prior.at(s),out={},r=v.log[s.index];
    for(const f of s.frames){
      let data;
      if(f.copy!==null){eq(f.url,null);data=out[f.copy];assert(data);}
      else{
        const prefix='data:image/png;base64,';assert(f.url.startsWith(prefix));
        const png=Buffer.from(f.url.slice(prefix.length),'base64');f.png=sha(png);data=await pixels(png);
        f.base=parent(id,f.mode,!!s.draw.board);
        const a=f.base.startsWith('@')?ref[f.base.slice(1)]:out[f.base];assert(a,f.base);
        f.diff=null;
        if(!data.equals(a)){
          const diff=Buffer.from(data);
          for(let j=0;j<a.length;j++)diff[j]=(data[j]-a[j])&255;
          const encoded=await sharp(diff,{raw}).webp({lossless:true,effort:2}).toBuffer();
          assert((await pixels(encoded)).equals(diff));
          f.diff=sha(encoded)+'.webp';store(f.diff,encoded);
        }
      }
      delete f.url;f.rgb=sha(data);check(f,data);out[f.mode]=data;
    }
    assert(out.held.equals(out.again));
    console.log('Stereo',s.step,r.game.tablet,s.draw.drawn,r.cabinet.parts[1].held,r.alerts[2].worked,
      r.lampCase.set,r.prompt,s.draw.strip[1],s.frames.length,!out.live.equals(out.held),stored);
  }
  store('visit.json.gz',gzipSync(json(v),{level:8}));
  const data=json({id,ref:prior.digest,entries});write(join(dir,'record.json'),data);
  const saved=await open(id,sha(data));eq(hash(saved.visit),hash(v));
  console.log('Record',id,saved.digest,Object.keys(entries).length,stored,'base',prior.digest);
}
async function capture(id){
  assert(!process.env.GAME_GPU);const dir=root(id),p=tape();
  eq([p.commands,p.program],[commands,program]);assert(!fs.existsSync(dir));
  const b=id==='game'?await installed('old'):await (await import('./lockstep-build.mjs')).candidate();
  eq(b.summary,pin(id));let record=null;
  await compare(stock,dir,['secure'],()=>b,()=>p,v=>{eq(record,null);record=v;});
  await save(id,record);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,id,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='capture')await capture(id);
  else{
    eq(op,'check');const a=await open(id);let layers=0;
    for(const s of a.visit.shots)layers+=Object.keys(await a.images(s)).length;
    console.log('Reconstructed',a.digest,a.visit.shots.length,layers,a.visit.cameras.map(c=>c.step));
  }
}
