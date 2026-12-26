// R685. Retain all raw observations on one software renderer. Inter-frame
// storage references are local to this set; no other test data is needed.
// node tools/lib/diorama-run.mjs run|read out/work/diorama532
// Optional final argument to run: first visit of a shorter suffix.
// To keep independent batches, place each under its first visit name.
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {readFileSync as read,writeFileSync,realpathSync,readdirSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './diorama-route.mjs';
import {schedule,plans} from './diorama-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {candidate} from './keyway-build.mjs';
import {current} from './keyway-id.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,n=640,raw={width:2*n,height:n,channels:3};
const serial=x=>Buffer.from(JSON.stringify(x)+'\n');
const file='room.json.gz',headers='data:image/png;base64,';
export const folder='out/work/diorama532';
const clean=p=>{p=resolve(p);eq(realpathSync(p),p);return p;};
const verify=(f,b)=>eq([b.length,f.rgb,f.gl],[6*n*n,sha(b),[0,1].map(e=>gl(b,n,e))]);
async function rgb(b){
  const {info:{width,height,channels},data}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq({width,height,channels},raw);
  return data;
}
function sum(b,c,s){
  if(!c)return b;eq(b.length,c.length);
  const out=Buffer.allocUnsafe(b.length);
  for(let j=0;j<b.length;j++)out[j]=b[j]+s*c[j];
  return out;
}
function nearest(b,keys){
  let best=null,score=Infinity;
  for(const [id,c] of keys){
    let d=0;
    for(let i=0;i<b.length&&d<score;i+=221)d+=b[i]!==c[i];
    if(d<score){best=id;score=d;}
  }
  return score<.55*Math.ceil(b.length/221)?best:null;
}
// The daybreak recorder takes just the moving view once the catch
// cuts to black, when the doors open, on the title and on Night 2.
// Never accept a missing stopped comparison on the playable approach.
function restored(v,s,b){
  if(b.held||b.again){
    assert(b.held&&b.again&&b.held.equals(b.again));
    return;
  }
  const r=v.log[s.index],hit=v.interruption;
  assert(hit&&v.nextBeats&&s.index>=hit.i);
  eq([s.frames.map(f=>f.mode),s.frames[0].copy,s.draw.mode,r.i,r.clock-hit.clock],
    [['live'],null,'moving',s.index,s.age??0]);
  if(r.night===2)eq([r.phase,r.started],['night',2]);
  else{
    eq([r.night,r.game.steps],[1,hit.step]);
    if(r.phase==='caught')eq([hit.phase,r.caught.black],['caught',true]);
    else assert(r.phase==='title'||(r.phase==='dawn'&&hit.phase==='dawn'));
  }
}
// An optional comparison recording can supply identical pixels only.
// Never skip the new GPU readback, PNG decode or GL and byte checks.
export async function save(dir,visits,dictionary=null,metadata=null){
  const atlas=new Map(),frames={},chunks=[],records={};
  for(const v of visits){
    const {mode,shots}=v;
    const before=chunks.length;
    for(const s of shots){
      const here={};
      for(const f of s.frames){
        let b;
        if(f.copy!==null){
          eq(f.url,null);b=here[f.copy];assert(b);
        }else{
          assert(f.url.startsWith(headers));
          const png=Buffer.from(f.url.slice(headers.length),'base64');
          b=await rgb(png);f.png=sha(png);
        }
        delete f.url;
        const id=f.rgb=sha(b);verify(f,b);
        if(!atlas.has(id)&&dictionary?.has(id)){
          assert(dictionary.get(id).equals(b));
          frames[id]={same:true};atlas.set(id,b);
        }else if(!atlas.has(id)){
          const ref=nearest(b,atlas),a=atlas.get(ref);
          const delta=sum(b,a,-1);
          const encoded=await sharp(delta,{raw}).webp({lossless:true,effort:3}).toBuffer();
          assert(sum(await rgb(encoded),a,1).equals(b));
          frames[id]={ref,bytes:encoded.length,sha:sha(encoded)};
          chunks.push(encoded);atlas.set(id,b);
        }else assert(atlas.get(id).equals(b));
        here[f.mode]=b;
      }
      restored(v,s,here);
    }
    records[mode]=sha(serial(v));
    console.log('Captured',mode,records[mode],v.log.length,'packets',shots.length,'stereo taps',
      chunks.length-before,'new layers',chunks.slice(before).reduce((a,b)=>a+b.length,0),'encoded bytes');
  }
  const plain=serial({visits,records,frames});
  const zipped=metadata?metadata.pack(plain):gzipSync(plain,{level:9});
  if(metadata)assert(metadata.unpack(zipped).equals(plain));
  const payload=Buffer.concat(chunks);
  const output=[[metadata?.file??file,zipped],['eyes.bin',payload]];
  const total=output.reduce((a,[,b])=>a+b.length,0);
  console.log('Stored',atlas.size,'different stereo images',total,'bytes');
  space(total+2*1024**2);
  eq(readdirSync(dir),[]);
  for(const [name,b] of output){
    const path=join(dir,name);
    writeFileSync(path,b,{flag:'wx',flush:true});
    assert(read(clean(path)).equals(b));
    console.log('Archive',name,b.length,sha(b));
  }
}
export async function batch(dir){
  return restoreBatch(dir,{order,current,schedule});
}
export async function restoreBatch(dir,{order,current,schedule,dictionary,metadata}){
  const source=metadata?.file??file;
  eq(readdirSync(clean(dir)).sort(),['eyes.bin',source]);
  const extract=k=>read(clean(join(clean(dir),k)));
  const data=extract(source),binary=extract('eyes.bin');
  const {visits,records,frames}=JSON.parse(metadata?metadata.unpack(data):gunzipSync(data));
  const atlas=new Map(),used=new Set();
  let offset=0;
  for(const [id,record] of Object.entries(frames)){
    if(record.same){
      eq(record,{same:true});assert(dictionary?.has(id));
      const ref=dictionary.get(id);eq(sha(ref),id);atlas.set(id,ref);
      continue;
    }
    const {ref,bytes,sha:seal}=record;
    const chunk=binary.subarray(offset,offset+=bytes);
    eq(sha(chunk),seal);
    assert(ref===null||atlas.has(ref));
    const b=sum(await rgb(chunk),atlas.get(ref),1);
    eq(sha(b),id);atlas.set(id,b);
  }
  eq(offset,binary.length);
  const result={};
  for(const v of visits){
    const {mode}=v;
    eq(sha(serial(v)),records[mode]);
    eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    const expected=schedule(mode);
    eq([v.program,v.commands,v.log.length,v.shots.map(s=>s.step)],
      [expected.program,expected.commands,expected.rows.length+(expected.ages?.length??0),expected.marks]);
    const observations=v.shots.map(s=>{
      const b={};
      for(const f of s.frames){
        const bytes=atlas.get(f.rgb);assert(bytes);used.add(f.rgb);
        verify(f,bytes);b[f.mode]=bytes;
        if(f.copy!==null)eq(bytes===b[f.copy],true);
      }
      restored(v,s,b);
      return {s,b,r:v.log[s.index]};
    });
    result[mode]={v,observations,visit:records[mode]};
  }
  const start=order.indexOf(visits[0].mode);assert(start>=0);
  eq(Object.keys(result),order.slice(start,start+visits.length));
  eq(Object.keys(records),Object.keys(result));eq(visits.length,Object.keys(records).length);
  eq(atlas.size,used.size);
  return {result,store:{meta:sha(data),rgb:sha(binary),unique:atlas.size,bytes:binary.length+data.length,records}};
}
export async function open(dir=folder){
  const contents=readdirSync(clean(dir));
  if(contents.includes(file)){
    const data=await batch(dir);
    eq(Object.keys(data.result),order);
    return data;
  }
  // Never treat a prefix as a complete recording. Each folder has its
  // own delta dictionary. No copy in one can refer to a different run.
  const keys=order.filter(m=>contents.includes(m));
  eq(keys.length,contents.length);
  const result={},records={},parts=[];
  for(const key of keys){
    eq(key,order[Object.keys(result).length]);
    const group=await batch(join(dir,key));
    eq(Object.keys(group.result)[0],key);
    Object.assign(result,group.result);
    Object.assign(records,group.store.records);
    parts.push(group.store);
  }
  eq(Object.keys(result),order);
  const unique=new Set(Object.values(result).flatMap(({v})=>v.shots.flatMap(s=>s.frames.map(f=>f.rgb)))).size;
  return {result,store:{parts,records,unique,bytes:parts.reduce((s,p)=>s+p.bytes,0)}};
}
export async function run(dir=folder,start=order[0]){
  const visits=[];
  assert(order.includes(start));
  const modes=order.slice(order.indexOf(start));
  eq(resolve(dir,'..'),resolve('out/work'));
  const programs=plans();
  console.log('Programs',sha(serial(programs)));
  await compare(process.cwd(),dir,modes,candidate,schedule,async v=>{
    eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    eq(v.program,programs.cases[v.mode].program);
    eq(v.log.length,programs.cases[v.mode].packets);
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),modes);
  // Chromium is closed and every network receipt validated before any
  // frame is stored. A same-colour frame still needs its own GL probe.
  await save(clean(dir),visits);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,path,start,...extra]=process.argv.slice(2);
  eq(extra,[]);sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await run(path,start);
  else{eq([op,start],['read',undefined]);console.log('Restored',JSON.stringify((await open(path)).store));}
}
