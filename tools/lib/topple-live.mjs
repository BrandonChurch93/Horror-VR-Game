// R644. Extend R642's read-only observer, not the application. Keep every
// tick of all eight tapes; split only the packets spanning the end of the fall.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {routeFor,routes as main,pins,seed} from './rack-route.mjs';
import {observeNight,plan,look,checkTicks} from './rack-live.mjs';
import {tape} from './court-crate.mjs';
import {readPinned,recordPinned} from './between-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {game} from './topple-id.mjs';
import {compile,stock} from './topple-build.mjs';
export {checkTicks};
const eq=assert.deepStrictEqual;
export const routes=['probe',...main,'floor','upright','retreat'];
const expand=rows=>rows.slice(3).flatMap(({n,...rest})=>Array(n).fill(rest));
const range=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);

// A certificate for every actual posed vertex at each step. Reuse a
// shape only within 1 um, reporting the observed error in world space
// for an outward allowance in the collision check. Keep the index order.
function capture(){
  const saved={};
  return function take(id,m,matrix){
    const x=matrix.toArray(),g=m.geometry,n=g.attributes.position.count,v=m.position.clone(),u=v.clone();
    const old=saved[id],xyz=[];let error=0;
    for(let i=0;i<n;i++){
      m.getVertexPosition(i,v);xyz.push(v.x,v.y,v.z);
      if(old){
        u.fromArray(old,3*i).applyMatrix4(matrix);
        error=Math.max(error,u.distanceTo(v.applyMatrix4(matrix)));
      }
    }
    if(!xyz.every(Number.isFinite)||!Number.isFinite(error))throw Error('nonfinite hand');
    if(old&&error<1e-6)return {x,error};
    const index=g.index?Array.from(g.index.array):Array.from({length:n},(_,i)=>i);
    if(index.length%3||old&&old.length!==xyz.length)throw Error('changed topology');
    saved[id]=xyz;
    return {x,error:0,xyz,index};
  };
}
function replace(s,key,value){
  eq(s.split(key).length,2,'one observation site: '+key.slice(0,24));
  return s.replace(key,()=>value);
}
function observed(){
  let s=observeNight.toString();
  s=replace(s,'function moving(k){','const take=('+capture+')();function moving(k){');
  s=replace(s,'k<=2490','k<=2505');
  s=replace(s,'const gloves={};','const gloves={},shapes={};');
  s=replace(s,'gloves[id]=bounds(m,m.matrixWorld);',
    'gloves[id]=bounds(m,m.matrixWorld);shapes[id]=take(id,m,m.matrixWorld);');
  s=replace(s,'return {...gloves,torch:bounds(t,matrix),world:matrix.toArray()};',
    "shapes.torch=take('torch',t,matrix);return {...gloves,torch:bounds(t,matrix),world:matrix.toArray(),shapes};");
  return s;
}

// Separate inspection: same uncut approach through step 2460. At the
// impact, back away with the left stick and look toward the falling rack,
// squeezing the torch trigger only once. No part of this branch contributes
// to the eight pursuit/escape outcomes or substitutes for the normal run.
function retreat(){
  const a=tape(seed),from=a.rows.length,d=Math.PI/180;
  for(let j=1;j<=52;j++){
    const f=Math.min(j/32,1),q=f*f*(3-2*f);
    const glance=-90+34*q,dir=glance*d;
    const beam=new Quaternion().setFromEuler(new Euler((-9-24*q)*d,(4-49*q)*d,0,'YXZ'));
    a.send(1,'',{axes:j<=36?[-Math.cos(dir),-Math.sin(dir)]:[0,0],glance,pitch:-8-19*q,beam,trigger:j===8});
  }
  return a.rows.slice(from);
}
export function schedule(mode){
  assert(routes.includes(mode));
  const probe=mode==='probe',reverse=mode==='retreat',inspection=['floor','upright'].includes(mode);
  const p=inspection?look(mode):plan(probe||reverse?'knock199':mode,{only:probe?2442:reverse?2460:null});
  const timeline=[],rows=[],marks=probe?[2442]:reverse?[2442,2455,2460,2461,2464,2468,2472,2476,
    2480,2484,2488,2492,2496,2500,2502,2503,2505,2512]:
    mode==='knock199back'?[2442,2459,2460,2461,2462,2464,2468,2474,2482,2494,2503,...p.marks.filter(k=>k>2503)]:
    mode==='knock199'?[...new Set([...p.marks,2463,2465,2466,2473,2485,2495,2502,2503,2505])].sort((a,b)=>a-b):p.marks;
  const emit=(r,k,label='')=>{timeline.push({i:rows.length,k,label});rows.push(r);};
  for(const [i,r] of p.rows.entries()){
    const {k,label}=p.timeline[i];let a=k-r.n;
    if(i>2)for(let s=a+1;s<k;s++)if(s>=2491&&s<=2505||marks.includes(s)){
      emit({...r,n:s-a},s);a=s;
    }
    emit({...r,n:k-a},k,label);
  }
  if(reverse)for(const r of retreat())emit(r,timeline.at(-1).k+1);
  const steps=timeline.map(q=>q.k),end=steps.at(-1),full=expand(rows);
  eq(steps.filter(k=>marks.includes(k)),marks);
  eq(steps.filter(k=>k>=2430&&k<=2505),range(2430,Math.min(end,2505)));
  eq(hash(full.slice(0,reverse?2460:end)),p.expanded);
  if(main.includes(mode)){
    eq(p.source,pins[mode]);eq(hash(routeFor(mode).rows),p.source);
    eq(full.length,end);eq(hash(full),p.expanded);
  }
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={...p.payload,rows,steps,marks,omit};
  let code=replace(p.code,JSON.stringify(p.payload),JSON.stringify(payload));
  code=replace(code,observeNight.toString(),observed());
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {...p,mode,rows,timeline,marks,payload,code,commands:hash(rows),expanded:hash(full),
    inspection:inspection||reverse,reverse,last:reverse?end:p.last};
}
export function readVR(dir,mode,pin){
  const p=schedule(mode),record=readPinned(dir,p,pin);eq(record.v.summary,pin);checkTicks(record.v,p);return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,side,mode,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='anchor'){
    for(const name of routes){
      const p=schedule(name);
      console.log('Anchor',name,p.source,p.commands,p.expanded,sha(p.code),p.rows.length,p.last,p.marks.length);
    }
  }else{
    eq(op,'record');assert(['base','trial'].includes(side));assert(dir);
    const root='out/work/trial'+(side==='base'?489:491),pin=JSON.parse(read(root+'.package'));
    eq(pin.game,side==='base'?stock.game:game);
    const b=await compile(root,pin.game);eq(b.summary,pin);
    const p=schedule(mode);await recordPinned(dir,p,b,pin);
    const {v,visit}=readVR(dir,mode,pin);
    console.log('Passed',mode,visit,hash(v.ticks),hash(v.beats),v.shots.length,v.final.phase);
  }
}
