// R705. Same sticks, headset and rule ticks. More pictures of the drive,
// no diagnostic redraw that removes room steel, lining, plaster or fade.
// DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1 node tools/lib/pintle-window.mjs plan|read|run locker|latched
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hit,mode} from './latched-live.mjs';
import {dictionary} from './latched-run.mjs';
import {hash,sha} from './listener-walk.mjs';
import {windowed,action as control} from './faceout-window.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './pintle-build.mjs';
const eq=assert.deepStrictEqual,dir=id=>'out/work/pintle552-'+id;
const memo=new Map();
const pins={latched:'2fc19399a9a59cb9441e6102168531e0938ef2ee515dedfe626a17172108ab8a',
  locker:'30d011dacec35df9e7cd6c677e429aa8ba965413e5da0c7278b55856468c8c18'};
const archives={latched:'f3e68d2a08780db600b0f6555ddaed65fed31fb9a2a702f6498fbfdb673c88d3',
  locker:'b2ca38470718aea5d85040e1f1f3ce1f790f8d81d37daceccc0b9f8b0889fab6'};
const scripts={latched:'93f87a4cc530c86d2ea78fcb834f26349485d96604258848515afd6c4cda42b6',
  locker:'096ba54bf058aa0227750fd132883228a243e0ac83eea72afd6a7e76847e4258'};
export function fingerprint(m){
  const g=m.geometry,values=[['index',g.index],...Object.entries(g.attributes).sort(([a],[b])=>a<b?-1:a>b?1:0)];
  const buffers=values.map(([name,f])=>{
    const a=f.array;
    let sum=2166136261;
    const bytes=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
    for(const x of bytes)sum=Math.imul(sum^x,16777619)>>>0;
    return [name,a.constructor.name,f.count,f.itemSize,sum];
  });
  return buffers;
}
// Record the room exactly as drawn, before even the actor-only redraw.
function observe(find,stamp){
  const shell=find('office_metal'),wall=find('office_plaster');
  const leaf=shell.getObjectByName('H22 middle door');
  function snapshot(m){
    let visible=true;
    for(let q=m;q;q=q.parent)visible=visible&&q.visible;
    const {side,depthTest,depthWrite,transparent}=m.material;
    return {visible,side,depthTest,depthWrite,transparent,matrix:m.matrixWorld.toArray(),
      layers:m.layers.mask,buffers:stamp(m)};
  }
  const room={shell:snapshot(shell),wall:snapshot(wall),leaf:null,pose:null};
  if(leaf){
    room.leaf=snapshot(leaf);room.shared=leaf.material===shell.material&&leaf.parent===shell;
    const rig=find('statue');
    room.pose=[];rig.traverse(o=>room.pose.push([...o.position,...o.quaternion,...o.scale]));
  }
  return room;
}
export const extraAges=[32,37,40,46,47,50];
export function schedule(id){
  if(memo.has(id))return memo.get(id);
  assert([mode,'locker'].includes(id));
  const p=windowed(id);
  let code=p.code,ages=p.ages,extra=p.extra,marks=p.marks;
  const once=(a,b)=>{eq(code.split(a).length,2,a.slice(0,70));code=code.replace(a,()=>b);};
  const between=(a,b)=>{
    const j=code.indexOf(a),k=code.indexOf(b,j);
    assert(j>0&&k>j&&code.lastIndexOf(a)===j,a);
    code=code.slice(0,j)+code.slice(k);
  };
  if(id===mode){
    between("if(r.phase==='caught'&&[17].includes(t.catch.steps)){","list.push('again');");
    between("const name=mode.replace(/Pursuer$/,'');","if(mode==='pursuer'||mode.endsWith('Pursuer')){");
    once("if(mode==='pursuer'||mode.endsWith('Pursuer')){","if(mode==='pursuer'){");
    extra=[];ages=[];let k=0;
    for(const [i,row] of p.extra.entries()){
      const end=k+row.n;eq(end,p.ages[i]);
      for(const stop of [...extraAges.filter(t=>t>k&&t<end),end]){
        extra.push({...row,n:stop-k});ages.push(stop);k=stop;
      }
    }
    const expand=rows=>rows.flatMap(({n,...q})=>n?Array(n).fill(q):[{zero:q}]);
    eq(expand(extra),expand(p.extra));
    once('"after":'+JSON.stringify(p.extra),'"after":'+JSON.stringify(extra));
    marks=[...p.taps,...Array(extra.length-2).fill(hit),0,15];
    eq(marks.length,p.marks.length+extraAges.length);
  }else{
    once(JSON.stringify(p.homeward.opening)+'.includes(step)','[].includes(step)');
  }
  const first="save('live',live,probe,r.draws);";
  once(first,first+'\n    s.hinge=('+observe.toString()+')(find,('+fingerprint.toString()+'));');
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(|noFront|noCase|noFittings|noLining|unveiled/.test(code));
  const result={...p,code,ages,extra,marks,commands:hash([...p.rows,...extra]),program:sha(code),
    homeward:{...p.homeward,opening:[]},wall:null,latched:null};
  eq(result.program,scripts[id]);
  memo.set(id,result);
  return result;
}
// Authenticate the R704 visit and its containing archive separately.
// Do this before opening the browser; neither hash describes the other.
export async function reference(id,ref=null){
  ref??=await control(id);
  eq([ref.visit,ref.store.records[id],sha(JSON.stringify(ref.v)+'\n')],Array(3).fill(pins[id]));
  eq(hash(ref.store),archives[id]);
  return ref;
}
export async function action(id,record=false,ref=null){
  eq(process.env.FACEOUT_WINDOW,'1');
  const plan=schedule(id),folder=dir(id);
  ref=await reference(id,ref);
  const dict=dictionary(ref);
  let digest;
  if(record)await compare(process.cwd(),folder,[id],candidate,schedule,async v=>{
    eq([v.commands,v.program,v.summary],[plan.commands,plan.program,current]);
    assert(v.card.includes('SwiftShader'));
    await save(folder,[v],dict);digest=hash(v);
  });
  const {store,result}=await restoreBatch(folder,{order:[id],current,schedule,dictionary:dict});
  const data=result[id];if(record)eq(hash(data.v),digest);
  for(const k of ['mode','version','card','iwer','query','eye','first','beats','nextBeats'])
    eq(hash(data.v[k]),hash(ref.v[k]),k);
  // The pose under test changes the point at which the existing flicker
  // aims. Verify those head coordinates against the mesh in pintle-gate,
  // NOT against the rejected path. Compare every other field unchanged.
  const event=v=>{
    const e=structuredClone(v.interruption);
    if(id===mode){
      eq(e.catch.head,e.catch.aim.head);
      eq(e.catch.head.length,3);assert(e.catch.head.every(Number.isFinite));
      delete e.catch.head;delete e.catch.aim.head;
    }
    return e;
  };
  eq(event(data.v),event(ref.v));
  return {...data,store,plan,ref};
}
// The museum also contains a static object called "statue". Keep the
// original, independently pinned recording. In a second complete visit
// change ONLY the readback scope, and require the same inputs, game
// state, lenses and pictures before using even one of its joints.
export async function scoped(data,record=false){
  const p=data.plan,folder=dir('joints'),dict=dictionary(data);
  const before="const rig=find('statue');";
  eq(p.program,scripts.latched);eq(p.code.split(before).length,2);
  const code=p.code.replace(before,"const rig=find('night creatures').getObjectByName('statue');");
  const plan={...p,code,program:sha(code)};
  eq(plan.program,'d94c56c8fc29b1cece684e95b7fea937bc93f7bab7f810d6b926b9c8c7b18ae5');
  const get=id=>{eq(id,mode);return plan;};
  if(record)await compare(process.cwd(),folder,[mode],candidate,get,async v=>{
    eq([v.commands,v.program,v.summary,v.card],[p.commands,plan.program,current,data.v.card]);
    await save(folder,[v],dict);
  });
  const {store,result}=await restoreBatch(folder,{order:[mode],current,schedule:get,dictionary:dict});
  const q=result[mode];
  for(const k of ['summary','script','version','card','iwer','query','eye','mode','commands','errors','failed',
    'blocked','first','beats','log','interruption','final','nextBeats'])eq(hash(q.v[k]),hash(data.v[k]),k);
  eq(q.observations.length,data.observations.length);
  let poses=0;
  const same=({hinge,...s})=>({...s,hinge:{...hinge,pose:null}});
  for(const [i,o] of q.observations.entries()){
    const old=data.observations[i];
    eq(same(o.s),same(old.s),'shot '+i);
    for(const f of o.s.frames)assert(o.b[f.mode].equals(old.b[f.mode]),i+' / '+f.mode);
    const {leaf,pose}=o.s.hinge;
    if(!leaf){eq(pose,null);continue;}
    eq(old.s.hinge.pose,[[9.6,.5,35.4,0,0,0,1,1,1,1]]);
    eq(pose.length,11);poses++;
    for(const row of pose){eq(row.length,10);assert(row.every(Number.isFinite));}
  }
  eq(poses,17);
  return {...q,store,plan,ref:data.ref};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...ids]=process.argv.slice(2);
  assert(['plan','read','run','joints','recount'].includes(op)&&ids.length&&new Set(ids).size===ids.length);
  for(const id of ids){
    const p=schedule(id);
    console.log('Plan',id,p.rows.length,p.ages.length,p.marks.length,p.commands,p.program);
    if(op!=='plan'){
      const data=await action(id,op==='run');
      const {store}=op==='joints'||op==='recount'?await scoped(data,op==='joints'):data;
      console.log('Visit',id,hash(store),JSON.stringify(store));
    }
  }
}
