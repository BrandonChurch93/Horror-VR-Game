// R780. A fresh title, three repairs, the office diversion and a whole
// H22 visit. The only variation is a pre-recorded headset movement.
// No game, shell or creature state is written by the test.
import assert from 'node:assert/strict';
import {Euler,Quaternion,MathUtils} from 'three';
import {hash,hz,per,map} from './listener-walk.mjs';
import {play} from './matins-room.mjs';
import {plan,dawn,H,seed} from './clink-input.mjs';
import {flight} from './clink-flight.mjs';
import {hearing} from './clink-hearing.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const first=42316,last=dawn-1;
export const looks={
  still:[0,0,-.18],down:[0,0,-28*Math.PI/180],
  near:[.18,0,-28*Math.PI/180],peek:[.18,.16,-28*Math.PI/180],
  short:[0,0,-.18]
};
const locker=map.furn.find(o=>o.id===H.obj);
eq([locker.y0,locker.h],[39.15,1.9]);
eq([hz,per,seed,dawn,H.code,H.obj],[60,15,19,43186,'H22','office_lockers']);
// Move in one second, hold through the search, then settle back.
// Fixed keyframes, not tracking: no simulation input to this function.
export function pose(key,k){
  const [forward,rise,pitch]=looks[key],s=MathUtils.smoothstep(Math.min(k-42376,43171-k),0,hz);
  return [forward*s,rise*s,-.18+(pitch+.18)*s];
}
export function take(hand,key){
  assert(Object.hasOwn(looks,key)&&['left','right'].includes(hand));
  const p=plan(hand,key==='short'?'short':'cast'),m=p.marks;
  eq([m.release,m.pull,m.enter,m.hidden,m.outlook,m.before,m.end],[41805,42169,42181,42256,first,last,dawn]);
  let n=p.rows.length,end=dawn;
  while(end>first)end-=p.rows[--n].n;
  eq(end,first);
  const base=p.rows[n-1],rows=p.rows.slice(0,n);
  eq([base.head[0],base.head[2],base.n],[0,0,1]);
  const prefix=hash(rows),original=p.commands;
  for(const r of p.rows.slice(n)){
    eq({...r,n:1},base);
    for(let i=0;i<r.n;i++){
      const [f,u,pitch]=pose(key,++end);
      assert(f<XR.hide.leanFrom&&u<XR.hide.riseFrom);
      const row=structuredClone(base);
      row.head[1]+=u;row.head[2]-=f;
      // Keep the original quaternion bit for bit when the movement
      // starts/ends. It was interpolated on the way to the locker.
      if(pitch!==-.18)row.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch,0,0,'YXZ')).toArray());
      rows.push(row);
    }
  }
  eq([end,rows.at(-1),hash(rows.slice(0,n))],[dawn,base,prefix]);
  return {...p,rows,commands:hash(rows),original,prefixToHide:prefix};
}
export async function replay(pool,hand,key,watch=()=>{}){
  const p=take(hand,key),a=flight(p),b=hearing(p),loss=key==='short',heads=[],actors=[];
  let beats,held=0;
  const r=await play(pool,p,ctx=>{
    a.watch(ctx);b.watch(ctx);
    const {phase,k,game,rig,state:s,cameras}=ctx;
    if(k<first)return;
    if(phase==='night'){
      eq(k,first+held++);
      const g=game.body.state;
      eq([g.x,g.z,g.phase,g.hidden,g.tablet,g.torch,s.hide.on,s.hide.i,s.veil.dark,s.way.pulses],
         [H.x,H.y,'hidden',21,false,false,true,21,0,7]);
      eq([s.hide.place,s.hide.at,s.way.cur?.mode,s.way.cur?.code],[[H.x,1.62,H.y],[H.x,1.62,39],'out','H22']);
      const [f,u,pitch]=pose(key,k);
      const [l,r]=cameras.map(c=>c.matrixWorld.elements.slice(12,15));
      const mid=l.map((v,j)=>(v+r[j])/2);
      // Reference-space translation is a Float32 before adding the
      // hide lift. Comparing independently rounded decimals loses a
      // micrometre at some half-unit boundaries of the smoothstep.
      const start=Math.fround(1.7),y=1.62+(Math.fround(start+u)-start);
      assert(Math.hypot(mid[0]-H.x,mid[1]-y,mid[2]-H.y+Math.fround(f))<1e-9);
      for(const [i,c] of cameras.entries()){
        const m=c.matrixWorld.elements;
        assert(Math.abs(m[12]-H.x-Math.fround((i-.5)*.063))<1e-9);
        assert(Math.abs(Math.atan2(-m[9],m[10])-pitch)<2e-7);
      }
      assert(mid[1]<locker.h-XR.hide.clear&&mid[2]>locker.y0+XR.hide.clear);
      // Camera centres alone cannot distinguish a downward glance
      // from resting in place. Record orientation independently.
      heads.push([k,l,r,s.words.at.prompt,cameras.map(c=>c.matrixWorld.toArray().slice(0,12))]);
      const meshes=[];
      rig.root.traverse(o=>{if(o.isMesh)meshes.push(o.matrixWorld.toArray());});
      eq(meshes.length,9);
      actors.push([k,game.session.night.C[2].mode,rig.root.position.toArray(),meshes]);
    }
    watch(ctx);
  },raw=>{beats=raw.beats;});
  const air=a.finish(),heard=b.finish(air,beats,r);
  eq([r.stop,r.finish,r.report.win,r.report.jobsFixed,held],
    loss?[42376,'caught',false,3,60]:[dawn,'dawn',true,3,870]);
  eq(r.calls.at(-1),[42169,'H22','in']);
  eq([air.release,air.floor[0],heard.impact.k,heard.entry.k],[41805,41860,41865,42255]);
  eq(r.events.filter(e=>e[1]==='fixed'),[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']]);
  if(loss){
    eq([heard.reach.age,heard.contact.k,heard.contact.hidden,r.ages.length],[2,42375,21,180]);
    for(const [i,[age,dark]] of r.ages.entries())eq([age,dark],[i,+(i>=85)]);
  }else{
    eq([heard.reach.k,heard.reach.age,heard.search,heard.end,heard.contact],[42465,3.5,42495,43095,null]);
    eq([r.doors[0][1],r.doors[210][1],r.verdict[0][0]],[0,1,74]);
  }
  eq(r.next,'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8');
  return {hand,key,held,stop:r.stop,report:r.report.line,next:r.next,original:p.original,
    prefix:p.prefixToHide,controls:p.commands,game:hash(r),body:r.body,rules:r.rules,
    actors:hash(actors),eyes:hash(heads),centres:hash(heads.map(q=>q.slice(0,3))),
    attitude:hash(heads.map(q=>q[4])),air:hash(air),sound:hash(heard),cues:heard.events};
}
