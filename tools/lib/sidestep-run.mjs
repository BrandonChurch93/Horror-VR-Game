// R683. Title to Night 2, starting with the original display schedule.
// Store the actual new observations before comparing the two runs.
// A matching old frame is a storage reference, never a rendered result.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {archive,visit as basis} from './dusk-exposure.mjs';
import {compare} from './valve-glance-stage.mjs';
import {tape} from './casket-live.mjs';
import {candidate} from './keyway-build.mjs';
import {current} from './keyway-id.mjs';
import {gl} from './xr-edge-pair.mjs';
import {hash,sha} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,n=640,raw={width:2*n,height:n,channels:3};
export const key=s=>s.step+':'+(s.age??'');
export function folder(id){
  if(/^wrist[ABC]$/.test(id))return resolve('out/work/wrist531-'+id.at(-1));
  assert(['A','B','strideA','strideB'].includes(id));
  return resolve('out/work/sidestep530-'+id);
}
function put(d,name,data){
  eq(realpathSync(d),d);space(data.length+1048576);
  const file=join(d,name);
  writeFileSync(file,data,{flag:'wx',flush:true});
  assert(read(file).equals(data),name);
}
async function rgb(data){
  const q=await sharp(data).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const {width,height,channels}=q.info;
  eq({width,height,channels},raw);
  return q.data;
}
function difference(a,b,sign){
  assert(Buffer.isBuffer(a)&&Buffer.isBuffer(b));
  eq(a.length,b.length);
  const v=Buffer.allocUnsafe(a.length);
  for(let j=0;j<v.length;j++)v[j]=a[j]+sign*b[j];
  return v;
}
const verify=(f,bytes)=>{
  eq([bytes.length,f.rgb,f.gl],[6*n*n,sha(bytes),[0,1].map(e=>gl(bytes,n,e))]);
};
// For the original schedule, first prove the R680/R676 store under the
// two checksums in dusk-exposure. Additional new taps have no old image.
// For strideB, use the newly acquired strideA as the lossless delta base.
function baseFor(id){
  const lib=id==='strideB'?open('strideA'):archive();
  const map=new Map(lib.v.shots.map((s,i)=>[key(s),i]));
  eq(map.size,lib.v.shots.length);
  return {base:lib.visit??basis,async read(s){
    const i=map.get(key(s));
    if(i===undefined){eq(id,'strideA');return {};}
    return (await lib.get(i)).b;
  }};
}
function layer(original,drawn,f,kind){
  if(kind==='base')return original[f.mode];
  if(kind==='live')return drawn.live;
  assert.fail('unexpected reference '+kind);
}
export async function save(id,v,d){
  eq(d,folder(id));
  const source=baseFor(id);
  let written=0,shared=0,copied=0,bytes=0;
  const header='data:image/png;base64,';
  for(const [i,s] of v.shots.entries()){
    const old=await source.read(s),drawn={};
    for(const [j,f] of s.frames.entries()){
      let pixels;
      if(f.copy!==null){
        eq(f.url,null);pixels=drawn[f.copy];assert(pixels);copied++;
      }else{
        assert(f.url.startsWith(header));
        const png=Buffer.from(f.url.slice(header.length),'base64');
        pixels=await rgb(png);f.png=sha(png);
        if(old[f.mode]?.equals(pixels)){
          f.store={same:'base'};shared++;
        }else{
          const kind=old[f.mode]?'base':drawn.live?'live':null;
          const base=kind?layer(old,drawn,f,kind):null;
          const data=base?difference(pixels,base,-1):pixels;
          const encoded=await sharp(data,{raw}).webp({lossless:true,effort:3}).toBuffer();
          const decoded=await rgb(encoded);
          assert(data.equals(decoded));
          if(base)assert(pixels.equals(difference(decoded,base,1)));
          const name=i+'-'+j+'.webp';
          put(d,name,encoded);f.store={name,delta:kind,file:sha(encoded)};
          bytes+=encoded.length;written++;
        }
      }
      delete f.url;f.rgb=sha(pixels);verify(f,pixels);drawn[f.mode]=pixels;
    }
    if(drawn.held)assert(drawn.live.equals(drawn.held)&&drawn.live.equals(drawn.again));
  }
  const visit=hash(v),storage={written,shared,copied,bytes};
  const seal=gzipSync(JSON.stringify({version:1,id,base:source.base,visit,storage,v}),{level:7});
  put(d,'visit.json.gz',seal);eq(hash(JSON.parse(gunzipSync(seal)).v),visit);
  console.log('Saved',id,JSON.stringify({visit,file:sha(seal),length:seal.length,storage,
    manifest:v.summary.manifest,commands:v.commands,program:v.program,packets:v.log.length,
    shots:v.shots.length,beats:v.beats.length,layers:written+shared+copied}));
}
export function open(id){
  const dir=folder(id),source=baseFor(id);
  const file=name=>{
    const p=join(dir,name);eq(realpathSync(p),p);return read(p);
  };
  const seal=file('visit.json.gz'),record=JSON.parse(gunzipSync(seal)),{v,visit,storage}=record;
  eq([record.id,record.version,record.base,visit],[id,1,source.base,hash(v)]);
  async function get(i){
    const s=v.shots[i],old=await source.read(s),b={};
    for(const [j,f] of s.frames.entries()){
      const t=f.store;
      let data;
      if(f.copy!==null){eq(t,undefined);data=b[f.copy];}
      else if(t.same){eq(t.same,'base');data=old[f.mode];}
      else{
        eq(t.name,i+'-'+j+'.webp');
        const bytes=file(t.name);eq(sha(bytes),t.file);
        data=await rgb(bytes);
        if(t.delta)data=difference(data,layer(old,b,f,t.delta),1);
      }
      verify(f,data);b[f.mode]=data;
    }
    if(b.held)assert(b.live.equals(b.held)&&b.live.equals(b.again));
    return {s,r:v.log[s.index],b};
  }
  return {v,get,visit,storage,file:sha(seal)};
}
export async function plan(id){
  folder(id);
  if(id.startsWith('stride'))return (await import('./sidestep-tape.mjs')).strideTape;
  return tape;
}
export async function run(id){
  assert(!process.env.GAME_GPU);
  const dir=folder(id);assert(!existsSync(dir));
  const control=id.endsWith('A'),test=await plan(id);
  const make=control?candidate:(await import('./sidestep-build.mjs')).shoulder;
  const p=test('dash');
  eq([p.query.seed,p.last,p.eye,p.commands,p.program],[12,36406,n,hash([...p.rows,...p.extra]),sha(p.code)]);
  const lib=archive();
  if(!id.startsWith('stride'))eq([p.commands,p.program],[lib.v.commands,lib.v.program]);
  const build=await make();
  if(control)eq(build.summary,current);
  await compare('.',dir,['dash'],()=>build,test,(v,d)=>save(id,v,d));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.concurrency(1);sharp.cache(false);
  await run(id);
}
