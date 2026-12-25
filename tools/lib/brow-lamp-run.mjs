// R677 second and third tapes. The compressed files are deltas from the same
// exposure's own live RGB, NOT from a different eye, marker or run.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {compare} from './valve-glance-stage.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {build,trial} from './casket-run.mjs';
import {match} from './casket-check.mjs';
import {space} from './van-xr-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {reopen,original,check,encode} from './brow-run.mjs';
import {lightModes,testLight,receipt} from './brow-light.mjs';

const eq=assert.deepStrictEqual;
const json=x=>Buffer.from(JSON.stringify(x)+'\n');
const key=k=>/^(?:step-\d+-[a-zA-Z]+\.webp|visit\.json\.gz|record\.json)$/.test(k);
const directory=plinth=>plinth?'out/work/brow524-plinth':'out/work/brow524-light';
const reader=dir=>k=>{
  assert(key(k));const file=join(dir,k);
  eq(fs.realpathSync(file),resolve(file));assert(fs.lstatSync(file).isFile());
  return fs.readFileSync(file);
};
function audit(v,p,control){
  const old=control.v;check(v,old,p);
  const shots=v.shots.map((s,i)=>{
    receipt(s,p.plinth);
    const o=old.shots[i],frames=s.frames.filter(f=>!lightModes.includes(f.mode));
    eq([s.index,frames.map(f=>f.mode),hash(s.surface??null)],[o.index,o.frames.map(f=>f.mode),hash(o.surface??null)]);
    return {...s,frames};
  });
  eq(shots.length,old.shots.length);
  return match({...v,shots},old,'veil',false);
}
function member(k,entry,control,read){
  assert(key(k)&&entry&&entry.length===3);
  const [n,h,prior]=entry;
  assert(typeof prior==='boolean');
  if(prior)eq(control.entries[k],[n,h]);
  const data=prior?control.get(k):read(k);
  eq([data.length,sha(data)],[n,h]);return data;
}
export function lamps(expected,plinth=false){
  const dir=directory(plinth),read=reader(dir);
  const b=read('record.json'),doc=JSON.parse(b),local=['record.json'],keys=new Set();
  if(expected)eq(sha(b),expected);
  const {entries,basis}=doc;eq(basis,original);
  const control=reopen(basis);
  const get=k=>{keys.add(k);return member(k,entries[k],control,read);};
  const v=JSON.parse(gunzipSync(get('visit.json.gz'))),p=testLight('veil',plinth),trace=audit(v,p,control);
  for(const s of v.shots)for(const f of s.frames)if(f.copy===null)get(f.image.file);
  for(const [k,[,,prior]] of Object.entries(entries))if(!prior)local.push(k);
  eq([...keys].sort(),Object.keys(entries).sort());eq(local.sort(),fs.readdirSync(dir).sort());
  return {p,v,control,trace,digest:sha(b),get,layers:s=>decode(s,640,get)};
}
async function capture(plinth){
  const dir=directory(plinth),read=reader(dir);
  assert(!process.env.GAME_GPU);const p=testLight('veil',plinth),control=reopen();
  const b=await build('fresh');eq(b.summary,control.v.summary);
  let v;
  await compare(trial,dir,['veil'],()=>b,()=>p,q=>{assert(!v);v=q;});
  check(v,control.v,p);
  const entries={};let written=0,shared=0;
  function save(k,data){
    assert(key(k)&&!Object.hasOwn(entries,k));
    const h=sha(data),same=control.entries[k]?.[1]===h;
    if(same){
      assert(control.get(k).equals(data));shared++;
    }else{
      space(data.length+1048576);
      fs.writeFileSync(join(dir,k),data,{flag:'wx',flush:true});
      assert(read(k).equals(data));written+=data.length;
    }
    if(k!=='record.json')entries[k]=[data.length,h,same];
  }
  const count=await encode(v,save,k=>member(k,entries[k],control,read));
  save('visit.json.gz',gzipSync(json(v)));save('record.json',json({basis:control.digest,entries}));
  console.log('Saved H17',sha(read('record.json')),written,'bytes',shared,'references',count,'layers');
  const q=lamps(null,plinth);eq(hash(q.v),hash(v));
  console.log(plinth?'Third tape':'Second tape',q.digest,q.p.commands,q.p.program,JSON.stringify(q.trace));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,what='light',...args]=process.argv.slice(2);eq(args,[]);
  assert(['light','plinth'].includes(what));const plinth=what==='plinth';
  if(op==='capture')await capture(plinth);
  else{
    eq(op,'check');const q=lamps(null,plinth);let matched=0;
    for(const [i,s] of q.v.shots.entries()){
      const b=await q.layers(s),a=await q.control.layers(q.control.v.shots[i]);
      for(const k of Object.keys(a)){assert(a[k].equals(b[k]),k);matched++;}
    }
    console.log('Verified',q.digest,q.v.shots.length,'stereo samples',matched,'unchanged layers');
  }
}
