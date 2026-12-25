// R685. Rebuild the walking joints at body rate, without pictures or
// rounded browser coordinates. Check the reconstruction at the actual
// taps. A geometric bearing between taps is NOT a delivered picture.
// node tools/lib/diorama-motion.mjs model|check [out/work/diorama532]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_DT} from '../../src/core/time.js';
import {engine} from './dock-throw-replay.mjs';
import {nav,map,rules,hz,hash} from './listener-walk.mjs';
import {wolves} from './trolley-pass-play.mjs';
import {order,contacts} from './diorama-route.mjs';
import {schedule} from './diorama-live.mjs';
import {open} from './diorama-run.mjs';
import {bearing,pane} from './diorama-eyes.mjs';

const eq=assert.deepStrictEqual;
const H=map.hides[15],mid=[H.x,rules.hand.eye,H.y];
const round=n=>+n.toFixed(6);
const point=(k,t,mode,pose)=>{
  const q=bearing(pose,mid);
  // Distance of the root to the guard and distance from the *plane*
  // differ. Only count a perpendicular to the actual front pane.
  const [x,,z]=pose.feet.slice(12,15);
  const at=pane([x,mid[1],z],[0,0,-1]);
  return {k,t,mode,feet:q.feet,distance:q.distance,front:at!==null&&q.gap>=0,
    normal:q.gap,head:q.head,along:q.alongRow,angle:q.toGuard,through:q.aimedThrough,
    ear:q.yawRelativeToFeet,between:q.between};
};
const min=(samples,field)=>samples.reduce((a,b)=>b[field]<a[field]?b:a);
function describe(rows){
  const out={};
  for(const name of ['search','patrol']){
    const segment=rows.filter(r=>r.mode===name),front=segment.filter(r=>r.front);
    if(!front.length){out[name]=null;continue;}
    const nearest=min(front,'distance');
    const span=f=>[Math.min(...front.map(f)),Math.max(...front.map(f))];
    const whole=front.filter(q=>q.through);
    out[name]={first:front[0].k,last:front.at(-1).k,steps:front.length,
      nearest,atPane:min(front,'normal'),along:min(front,'along'),atGuard:min(front,'angle'),
      through:whole.length,across:span(r=>r.feet[0]),turn:span(r=>r.ear)};
  }
  return out;
}
export function model(api,mode){
  const tape=schedule(mode);
  const cast=buildCreatures(map,rules),rig=cast.rigs[0];
  const poses=new Map(),rows=[],states=[],need=new Set(tape.marks);
  let steps=0,hook=false,stop=null;
  cast.reset();
  eq(rig.shapes.find(v=>v.on===rig.head).ball,[.13,.2,.15]);
  const ref=wolves({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(arg){
      f.frame(arg);
      if(hook)return;
      hook=true;
      const session=o.game.session,b=o.game.body.state;
      eq(b.steps,0);
      const next=session.step;
      session.step=()=>{
        next();eq(b.steps,++steps);
        const actors=alpha=>[0,1,2].map(i=>session.creature(i,alpha));
        const at=actors(1),j=at[2].heard,who=at[0],t=session.night.t;
        cast.step(at,j<0?null:[nav.x[j],nav.y[j]],b.phase==='free'?[b.x,b.eye,b.z]:null);
        if(states.at(-1)?.[1]!==who.mode)states.push([t,who.mode,steps]);
        if(session.over){
          eq(steps,contacts[mode]);stop={step:steps,t,foot:[who.x,who.z],by:session.night.result.caughtBy};
          return; // The XR catch does a separate move from here.
        }
        const inside=b.phase==='hidden'&&b.hidden===15;
        if(!inside&&!need.has(steps))return;
        // X.hold advances full steps: the rendered position uses alpha
        // zero. The joints have already been stepped with alpha one.
        cast.place(actors(0));cast.group.updateMatrixWorld(true);
        const pose={feet:rig.root.matrixWorld.toArray(),neck:rig.neck.matrixWorld.toArray(),
          head:rig.head.matrixWorld.toArray()};
        if(need.has(steps))poses.set(steps,pose);
        if(inside){
          eq([b.x,b.z,b.torch,b.tablet],[H.x,H.y,false,false]);
          rows.push(point(steps,t,who.mode,pose));
        }
      };
    }};
  }},tape);
  eq([hook,steps,ref.summary.steps],[true,tape.last,tape.last]);
  eq([...poses.keys()],tape.marks.filter(k=>k!==contacts[mode]));
  const summary={mode,steps,body:ref.summary.body,rules:ref.summary.rules,states,stop,
    rows:rows.length,stepsDigest:hash(rows),taps:poses.size,poseDigest:hash([...poses]),
    bands:describe(rows)};
  return {poses,rows,summary};
}

export function match(test,v){
  const {summary:q,poses}=test;
  const taps=v.shots.filter(s=>v.log[s.index].phase==='night');
  eq([v.mode,taps.map(s=>s.step)],[q.mode,[...poses.keys()]]);
  let worst=0,values=0;
  for(const {step,index,drawnPose:actual} of taps){
    const pose=poses.get(step),r=v.log[index];
    eq(r.figures[0].at,pose.feet.slice(12,15).map(n=>+n.toFixed(2)));
    for(const key of ['feet','head','neck'])for(let j=0;j<16;j++){
      const error=Math.abs(pose[key][j]-actual[key][j]);
      assert(error<1e-9,[q.mode,step,key,j,pose[key][j],actual[key][j]].join(':'));
      worst=Math.max(worst,error);values++;
    }
  }
  if(q.stop){
    const r=v.log[v.interruption.i];
    eq([r.caught.from,r.t,r.caught.who],[q.stop.foot.map(n=>+n.toFixed(2)),q.stop.t,q.stop.by]);
  }
  return {values,worst};
}
export async function motion(archive=null,log=false){
  eq([hz,BODY_DT,mid],[60,1/60,[38.6,1.62,14]]);
  const {api}=await engine(),out={},all={};
  for(const m of order){
    const a=all[m]=model(api,m);
    out[m]={...a.summary,...(archive?{checked:match(a,archive.result[m].v)}:{})};
    if(log){
      console.log('Motion',JSON.stringify(out[m]));
      if(m==='still')for(const r of a.rows)if(a.poses.has(r.k))console.log('Facing',JSON.stringify(r));
    }
  }
  for(const m of ['stick','lean']){
    eq(all[m].rows,all.still.rows);
    for(const [k,s] of all[m].poses)if(all.still.poses.has(k))eq(s,all.still.poses.get(k));
  }
  eq(all.early.rows,all.still.rows.slice(0,all.early.rows.length));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir]=process.argv.slice(2);
  assert(['model','check'].includes(op));
  const rows=await motion(op==='check'?await open(dir):null,true);
  console.log('Movement',op,hash(rows));
}
