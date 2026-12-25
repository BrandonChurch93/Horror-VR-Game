// R684. Directly follow the skinned rig in a deterministic replay, not the
// apparent motion of a silhouette clipped by the side of the display.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {hash,hz,map,rules} from './listener-walk.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {replay,sampled,end} from './dusk-replay.mjs';
import {shoulder,armour} from './dusk-posture.mjs';
import {point,clearance} from './sidestep-sight.mjs';
import {progress} from './catch-poses.mjs';
import {maker} from './wrist-source.mjs';
import {stress} from './stoop-motion.mjs';
import {round} from './creature-geometry.mjs';

const eq=assert.deepStrictEqual;
export const tags=['A','B','S','C'];
const carry=tag=>tag==='B'||tag==='C';
export const factory=async tag=>{
  assert(tags.includes(tag));
  return tag==='A'?buildCreatures:tag==='S'?shoulder():maker(tag);
};
function positions(a){
  const r=a.r;
  const joints=[point(r,'head')];
  for(const i of [0,1]){
    const name='hands '+i,h=r.shapes.find(s=>s.name===name);
    const wrist=new Vector3().fromArray(h.at);
    wrist.y+=h.box[1]/2;
    // The sleeve and the hand turn separately. Their sockets may not part.
    const cuff=wrist.clone().applyMatrix4(r.arms[i].matrixWorld);
    wrist.applyMatrix4(h.on.matrixWorld);
    assert(cuff.distanceTo(wrist)<1e-7);
    const tip=point(r,name);
    assert(Math.abs(tip.distanceTo(wrist)-h.box[1])<1e-7);
    joints.push(wrist,tip);
  }
  return joints;
}
function spine(a){
  const {root,body,neck,head,legs}=a.r;
  return [root,body,neck,head,...legs].map(o=>o.matrixWorld.toArray());
}
const angles=r=>r.arms.map(a=>a.quaternion.toArray());
export async function playback(tag){
  let contact,poseRef;
  const m=await replay(await factory(tag),({a,at,pose})=>{
    const {lit,mode,vx,vz,awake}=at[0];
    eq([awake,lit,mode],[true,false,'chase']);assert(Math.hypot(vx,vz)>.05);
    const arm=angles(a.r);
    if(carry(tag)){
      eq(Object.keys(pose),['arms']);poseRef=pose.arms;
      eq(pose.arms.map(q=>q.toArray()),arm);
      for(const [i,q] of pose.arms.entries())assert(q!==a.r.arms[i].quaternion);
    }else eq(pose,null);
    contact={arm,mode,lit,velocity:[vx,vz]};
  });
  if(carry(tag))eq(poseRef.map(q=>q.toArray()),contact.arm,'contact pose changed during redraw');
  const {a,saved}=m;
  let previous;
  const rows=[];
  for(let k=-2;k<=end;k++){
    const t=saved.get(k);a.at(t.pose);
    const joints=positions(a);
    const motion=previous?joints.map((q,j)=>round(q.distanceTo(previous[j]))):null;
    if(k===0&&carry(tag)){
      // The hand's end may still move, because the upper body and the
      // line of the attack can both turn between stride and flash.
      const q=angles(a.r);
      for(let i=0;i<2;i++)for(let j=0;j<4;j++)assert(Math.abs(q[i][j]-contact.arm[i][j])<1e-7);
    }
    rows.push({k,lit:t.beam,u:t.u,spine:hash(spine(a)),pose:hash(t.pose),motion});
    previous=joints;
  }
  return {m,tag,contact,rows};
}
function peaks(rows){
  return rows[0].motion.map((_,i)=>{
    const most=rows.reduce((a,b)=>a.motion[i]>=b.motion[i]?a:b);
    return [most.k,most.motion[i]];
  });
}
function describe(run){
  const {rows,contact,tag}=run,active=rows.slice(2);
  eq([active.length,active[0].k,active.at(-1).k],[end+1,0,end]);
  const reach=active.find(q=>q.u===1).k;
  assert(reach>0&&reach<=sampled.at(-2));
  const stride=rows[1].motion,flash=rows[2].motion,next=rows[3].motion;
  return {tag,contact,reach,stride,flash,next,peakAfter:peaks(active.slice(1)),
    dark:peaks(active.filter(r=>!r.lit)),poses:hash(rows)};
}
// Compare the same shoulder version with and without the carry. The
// running pose, optical target, spine and endpoint must be bit-identical.
export function contrast(p,q){
  const x=describe(p),y=describe(q),changed=[];
  eq([p.m.trace,p.m.height,p.contact,x.reach],[q.m.trace,q.m.height,q.contact,y.reach]);
  for(const [i,t] of p.rows.entries()){
    const u=q.rows[i];
    eq([t.k,t.lit,t.u,t.spine,t.motion?.[0]],[u.k,u.lit,u.u,u.spine,u.motion?.[0]]);
    if(t.pose===u.pose)continue;
    assert(t.k>=0&&t.k<x.reach);changed.push(t.k);
  }
  assert(changed.includes(0));
  const reduced=y.flash.map((v,i)=>v<x.flash[i]);
  const late=y.peakAfter.map(([,v],i)=>v>=x.flash[i]);
  return {base:x,test:y,changed,reduced,late};
}
// A lit, sleeping, idle or searching Statue must not acquire swinging
// arms from the preceding chase. Reset again while a swing is active.
function hold(make){
  const cast=make(map,rules),r=cast.rigs[0];
  const one={x:0,z:0,awake:true,lit:false,mode:'chase',vx:0,vz:-rules.statue.chase};
  const tick=(diff={},eye=[.4,rules.hand.eye,-1.2])=>{
    const c={...one,...diff};cast.step([c],null,eye);cast.place([c]);r.root.updateWorldMatrix(true,true);
    return [r.root,...r.shapes.map(h=>h.on)].flatMap(o=>o.matrixWorld.toArray());
  };
  cast.reset();cast.face(0,0,-1);eq(cast.contactPose(),null);
  let theRun;
  for(let j=0;j<hz;j++)theRun=tick();
  const pose=cast.contactPose();eq(Object.keys(pose),['arms']);
  const original=pose.arms.map(q=>q.toArray());eq(original,angles(r));
  for(let j=0;j<hz;j++){
    eq(tick({lit:true},[.4,rules.hand.crouch,-4]),theRun);eq(cast.contactPose(),null);
  }
  const resuming=tick();assert.notDeepStrictEqual(resuming,theRun);
  eq(pose.arms.map(q=>q.toArray()),original);
  const off=[{awake:false},{vz:0},{mode:'patrol'},{mode:'search'},{mode:'open'}];
  for(const c of off){
    tick();assert(cast.contactPose()?.arms);tick(c);eq(cast.contactPose(),null);
  }
  tick({mode:'hunt'});assert(cast.contactPose()?.arms);
  cast.reset();eq(cast.contactPose(),null);
  return {still:hz,held:hash(theRun),released:hash(resuming),off};
}
// Preserve the original sentry-box input and body steps. At contact,
// model the lunge in its own world frame before the headset transform.
// Distances here are to the midpoint, not a claim about visible pixels.
function rushTest(){
  let last,summary;
  function observe({actors,c,b,count,s}){
    if(count===32730){
      last=actors.map(({a,cast})=>{
        cast.place([s.creature(0,0)]);cast.group.updateMatrixWorld(true);
        return positions(a);
      });
      return;
    }
    eq([count,!!s.over,c.lit],[32731,true,false]);assert(last);
    const eye=[b.px,b.peye,b.pz],from=[c.x,c.z],turn=Math.atan2(eye[0]-c.x,eye[2]-c.z)+Math.PI;
    const lens={view:new Matrix4().makeTranslation(...eye).toArray(),proj:[...Array(10).fill(0),-1,0,0,0,-.1,0]};
    const poses=actors.map(({cast})=>cast.contactPose());
    const views=actors.map(({a,cast},id)=>{
      let prior=last[id],min=Infinity,at;
      const rows=[];
      for(let k=0;k<=end;k++){
        const t=k/hz,{u,lit,shake}=progress(0,t),C=rules.stage.catch;
        if(k)cast.step([{...c,lit,vx:0,vz:0}],null);
        cast.place([c]);cast.lunge(0,from,eye,turn,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn),poses[id]);
        cast.group.updateMatrixWorld(true);
        const joints=positions(a),motion=joints.map((v,j)=>round(v.distanceTo(prior[j])));
        const parts=['arms 0','hands 0','arms 1','hands 1'];
        const gaps=clearance(lens,a.geometry('world',parts.map(n=>a.piece(n))));
        for(const [j,q] of gaps.entries())if(q.metres<min){min=q.metres;at=[k,parts[j]];}
        prior=joints;rows.push({k,motion,spine:hash(spine(a)),full:u===1?hash(a.take()):null});
      }
      return {min,at,rows};
    });
    const paths=views.map(v=>v.rows.map(({spine,full})=>[spine,full]));eq(...paths);
    assert(paths[0].at(-1)[1]);
    summary={from,eye,mode:c.mode,fields:poses.map(p=>Object.keys(p??{})),trace:hash(paths[0]),
      trials:views.map(({min,at,rows})=>({min,at,flash:rows[0].motion,next:rows[1].motion,peakAfter:peaks(rows.slice(1))}))};
  }
  return {observe,result(){assert(summary);return summary;}};
}
async function controls(tag){
  assert(carry(tag));
  const make=await factory(tag),freeze=hold(make);
  const extra=rushTest(),rush=await armour('rush',make,extra.observe),wait=await armour('wait',make);
  const lunge=extra.result();
  for(const t of [rush,wait]){
    eq(t.different,[]);
    for(const s of t.samples)eq(s.views[0],s.views[1]);
  }
  console.log('Controls',JSON.stringify({tag,freeze,rush,wait,lunge}),hash({freeze,rush,wait,lunge}));
  stress(make);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...more]=process.argv.slice(2);eq(more,[]);
  if(carry(op))await controls(op);
  else{
    eq(op,'motion');
    const runs={};
    for(const k of tags)runs[k]=await playback(k);
    const pairs=[contrast(runs.A,runs.B),contrast(runs.S,runs.C)];
    const across=runs.B.rows.filter((t,i)=>t.k>=0&&t.pose!==runs.C.rows[i].pose).map(t=>t.k);
    for(const p of pairs)console.log('Sweep',JSON.stringify(p));
    console.log('Interaction',JSON.stringify(across),'Motion',hash({pairs,across}));
  }
}
