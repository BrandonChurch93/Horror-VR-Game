// R687. Re-run the five R686 games. Save each new observation while its
// browser is closed. The reference is a lossless dictionary, never input
// to the browser. Missing or out-of-order layers must not go unnoticed.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {gl} from './xr-edge-pair.mjs';
import {open as controls,control as earlier} from './skylip-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {order} from './diorama-route.mjs';
import {schedule,plans,extra} from './sill-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {hash,sha} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,n=640,raw={width:2*n,height:n,channels:3};
const serial=x=>Buffer.from(JSON.stringify(x)+'\n');
const path=p=>{eq(realpathSync(p),resolve(p));return p;};
const header='data:image/png;base64,';
export const folder='out/work/sill534';
export const program='a802645ced6c8acaeb859462102f75618972164e6a97d1ff552f5831947af209';
export const anchor='c9261456c64b282bd18cb099de053731136c344162b146992d02ef4c06487966';
const black=Buffer.alloc(6*n*n);
function original({result,store}){
  const sequence=order.map(k=>result[k].v).map(v=>
    hash({...v,requests:v.requests.map(r=>hash(r)).sort()}));
  eq(hash(sequence),'d74cbb46ece9f003894fc8fb35bcf187cefae881ad8b0a7d21f9413dc84ce6a3');
  return hash(store);
}
export async function control(from){
  const a=await controls(from,await earlier(process.env.DIORAMA));
  const dictionary=original(a);
  if(from===undefined)eq(dictionary,anchor);
  eq(sha(serial(plans())),program);
  return a;
}
async function rgb(image){
  const {data,info:{width,height,channels}}=await sharp(image,{limitInputPixels:2*n*n}).removeAlpha()
    .raw().toBuffer({resolveWithObject:true});
  eq({width,height,channels},raw);return data;
}
function delta(b,base,sign){
  eq(b.length,base.length);
  const a=Buffer.allocUnsafe(b.length);
  for(let j=0;j<b.length;j++)a[j]=b[j]+sign*base[j];
  return a;
}
function visit(v,a){
  const k=v.mode,p=schedule(k),old=a.v;
  eq(v.summary,current);eq(v.script,current.js);assert(old.card.includes('SwiftShader'));
  for(const f of ['mode','version','card','device','iwer','eye','query','commands','stop',
    'errors','failed','blocked'])eq(v[f],old[f],k+' '+f);
  eq([v.commands,v.program,v.log.length,v.shots.map(q=>q.step)],
    [p.commands,p.program,old.log.length,p.marks]);
}
// One delta per unique RGB result. The SHA-256 of the reference is
// retained too: matching frame numbers alone are not proof of identity.
async function layers(v,a,write,parts,bytes){
  visit(v,a);
  const modes=new Map(),observations=[];let pos=0;
  let matched=0;
  for(const s of v.shots){
    const added=extra[v.mode]?.includes(s.step),before=added?null:a.observations[matched++],b={};
    const entry=before?.s;
    if(entry)eq([s.index,s.step,s.age],[entry.index,entry.step,entry.age]);
    else assert(added);
    const names=entry?entry.frames.map(f=>f.mode):['live','held','bare','pursuer','barePursuer','again'];
    const expected=names.flatMap(name=>name==='barePursuer'?[name,'bareHands','bareGrip']:[name]);
    eq(s.frames.map(f=>f.mode),expected);
    // On a new pose start from black; otherwise use the actual old frame.
    // Removed-hand and removed-grip layers are deltas from this visit's
    // no-text picture. Every stored RGB hash must survive decompression.
    for(const f of s.frames){
      const q=before?.b[f.mode]??b.bare??b.live??black,ref=sha(q);let data;
      if(write){
        if(f.copy!==null){eq(f.url,null);data=b[f.copy];assert(data);}
        else{
          assert(f.url.startsWith(header));
          const png=Buffer.from(f.url.slice(header.length),'base64');
          data=await rgb(png);f.png=sha(png);
        }
        delete f.url;f.rgb=sha(data);
      }
      const id=f.rgb;eq(Object.hasOwn(f,'url'),false);
      if(!modes.has(id)){
        if(id===ref)data=q;
        else if(write){
          const enc=await sharp(delta(data,q,-1),{raw}).webp({lossless:true,effort:2}).toBuffer();
          assert(delta(await rgb(enc),q,1).equals(data));
          parts.push({id,ref,n:enc.length,sha:sha(enc)});bytes.push(enc);
        }else{
          const item=parts[modes.size-bytes.same];assert(item);
          const chunk=bytes.input.subarray(pos,pos+=item.n);
          eq(item,{id,ref,n:chunk.length,sha:sha(chunk)});
          data=delta(await rgb(chunk),q,1);
        }
        if(!write&&id===ref)bytes.same++;
        modes.set(id,data);
      }
      if(write)assert(modes.get(id).equals(data));
      data=modes.get(id);
      if(f.copy!==null)assert(data.equals(b[f.copy]));
      eq([data.length,sha(data),[0,1].map(e=>gl(data,n,e))],[6*n*n,id,f.gl]);
      b[f.mode]=data;
    }
    assert(b.live.equals(b.held)&&b.held.equals(b.again));
    observations.push({s,b,r:v.log[s.index]});
  }
  eq(matched,a.observations.length);
  if(!write)eq([pos,parts.length],[bytes.input.length,modes.size-bytes.same]);
  return {v,observations,visit:sha(serial(v))};
}
async function store(v,dest,a,dictionary){
  const parts=[],chunks=[],k=v.mode;
  const {visit}=await layers(v,a,true,parts,chunks);
  const zip=gzipSync(serial({anchor:dictionary,visit,v,parts}),{level:9}),bin=Buffer.concat(chunks);
  space(zip.length+bin.length+1024**2);
  for(const [ext,bytes] of [['bin',bin],['json.gz',zip]]){
    const file=join(dest,k+'.'+ext);
    writeFileSync(file,bytes,{flag:'wx',flush:true});assert(readFileSync(path(file)).equals(bytes));
  }
  console.log('Captured',k,visit,v.log.length,v.beats.length,v.shots.length,parts.length,zip.length+bin.length,sha(zip),sha(bin));
}
export async function readVisit(dir,k,baseVisit,dictionary=anchor){
  assert(order.includes(k));const base=join(path(dir),k);
  const zip=readFileSync(path(base+'.json.gz')),input=readFileSync(path(base+'.bin'));
  const d=JSON.parse(gunzipSync(zip));
  eq([d.anchor,d.v.mode,sha(serial(d.v))],[dictionary,k,d.visit]);
  const run=await layers(d.v,baseVisit,false,d.parts,{input,same:0});
  return {run,receipt:{visit:run.visit,meta:sha(zip),rgb:sha(input),bytes:zip.length+input.length,parts:d.parts.length}};
}
export async function open(dir=folder,base=null){
  base??=await control();
  const dictionary=original(base);
  eq(readdirSync(path(dir)).sort(),order.flatMap(k=>[k+'.bin',k+'.json.gz']).sort());
  const result={},store={};
  for(const k of order){
    const {run,receipt}=await readVisit(dir,k,base.result[k],dictionary);result[k]=run;store[k]=receipt;
  }
  return {result,store};
}
async function run(dest,root,from){
  eq(resolve(dest,'..'),resolve('out/work'));
  const a=await control(from),saved=[];
  const dictionary=hash(a.store);
  console.log('Inputs',program,dictionary);
  await compare(root,dest,order,candidate,schedule,async(v,d)=>{
    eq(v.mode,order[saved.length]);await store(v,d,a.result[v.mode],dictionary);saved.push(v.mode);
  });
  eq(saved,order);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,d,root='.',base,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await run(d,root,base);
  else{
    eq(op,'read');const {store}=await open(d,await control(base));
    console.log('Restored',hash(store),JSON.stringify(store));
  }
}
