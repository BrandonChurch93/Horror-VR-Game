// R694. A local presentation experiment, not imported by the game.
// Swing the head around the outside shoulder to skim across the front
// of H6, then join the existing close-up. The body, night and cameras
// have already finished moving. Never move the locker or the guard.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Matrix4,Quaternion,Ray,Vector3} from 'three';
import {hash,sha,map,rules} from './listener-walk.mjs';
import {round} from './creature-geometry.mjs';
import {nearest} from './gable-track.mjs';
import {sweep,runs} from './gable-shell.mjs';
import {rebuild,logOf,room} from './wick-track.mjs';
import {watch,cut,door} from './bolt-route.mjs';
const eq=assert.deepStrictEqual,C=rules.stage.catch,V=(...a)=>new Vector3(...a);
const locker=map.furn.find(x=>x.id==='staff_lockers');
const stock='45073f5fb6d3f37e5b0fec124459155abe7db4fdbd77c62725fd0151b22bfa0e';
const run=rows=>runs(rows.map(x=>x.k));

export function skim(r,from,w,u,rig){
  if(r.phase!=='caught'||r.result?.caughtBy!=='lamp'||r.game.phase!=='entering'||
      r.game.hidden!==5||r.player.room!=='staff'||w<=0||u>=8/9)return false;
  const {x,z,eye,yaw}=r.game,gap=z-locker.y1;
  if(from[1]<=z||Math.cos(yaw)<.9||gap<=2*C.clear||gap>=C.reach)return false;
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
  const side=Math.sign(from[0]-x);
  const amount=smooth((w-.12)/.67)*(1-smooth((u-1/3)/(8/9-1/3)));
  if(!amount||!side)return false;
  const root=rig.root,p=rig.head.getWorldPosition(V());
  const turn=new Quaternion().setFromAxisAngle(V(0,1,0),-side*Math.PI*.42*amount);
  const target=V(x+side*2*C.clear,eye-C.clear,locker.y1+1.25*C.clear);
  root.position.sub(p).applyQuaternion(turn).add(p.lerp(target,amount));
  root.quaternion.premultiply(turn);
  return true;
}

// Geometric sightline only. Check from each actual lens to vertices
// within its projection. This is NOT a pixel count. A clear segment
// doesn't prove a front face, illumination or absence of self-occlusion.
function segments(head,eye,origin,steel){
  const transform=new Matrix4().fromArray(eye.proj)
    .multiply(new Matrix4().fromArray(eye.view).invert());
  let inside=0,through=0;
  const ray=new Ray(origin),point=V(),direction=V();
  for(const vertex of head.values){
    const v=vertex.clone().applyMatrix4(transform);
    if(Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))>1)continue;
    inside++;
    const d=direction.subVectors(vertex,origin).length();
    ray.direction.copy(direction).normalize();
    if(steel.some(t=>ray.intersectTriangle(t.a,t.b,t.c,false,point)&&point.distanceTo(origin)<d-1e-7))through++;
  }
  return [inside,inside-through];
}
function measure(track,steel,hit,trial){
  const {actor:a,poses,trace}=track,rows=[];
  for(const q of poses.values()){
    a.at(q.pose);
    const changed=trial&&skim(hit,trace.from,q.w,q.u,a.r);
    const pose=changed?a.take():q.pose;
    if(q.k===0||q.k>=22){eq(changed,false);eq(pose,q.pose);}
    a.at(pose);
    const g=a.geometry(),head=g.find(p=>p.name==='head'),box=new Box3().setFromPoints(head.values);
    const d=nearest(g,[...q.lenses,q.centre]).map(m=>m.slice(0,3));
    const nearestByEye=q.lenses.map((_,j)=>Math.min(...d.map(v=>v[j])));
    const clearance=Math.min(...d.flat()),part=g[d.findIndex(v=>v.includes(clearance))].name;
    const rays=q.k<=22&&Number.isInteger(q.k)?q.eyes.map((e,j)=>segments(head,e,q.lenses[j],steel)):null;
    const [{touch}]=sweep({a,eyes:q.eyes},[{pose,k:q.k}],{faces:steel});
    rows.push({k:q.k,changed,clearance,part,nearestByEye,touch,rays,
      head:[round(box.min.z),round(box.max.z)],pose:hash(pose)});
  }
  const changed=rows.filter(r=>r.changed);
  const first=rows.reduce((a,b)=>b.clearance<a.clearance?b:a);
  const gap=rows.filter(r=>r.clearance<C.clear),contact=rows.filter(r=>r.touch.length);
  const summary={poses:rows.length,changed:run(changed),gap:run(gap),
    hits:run(contact),head:run(rows.filter(r=>r.touch.includes('head'))),
    closest:[first.k,first.clearance,first.part],eyes:[0,1].map(e=>Math.min(...rows.map(r=>r.nearestByEye[e]))),
    visiblePath:run(rows.filter(r=>r.rays&&r.rays.every(a=>a[1]>0)).map(r=>({k:r.k/4}))).map(p=>p.map(k=>4*k)),
    changedHits:contact.filter(r=>r.changed).length,at12:rows[48],stamp:hash(rows)};
  return {summary,rows};
}
export async function test(v=logOf(),escape=logOfEscape(),log=false){
  const track=await rebuild(v),walls=await room(),hit=v.log.find(r=>r.game.steps===cut);
  eq([track.trace.seal,hit.game.hidden,locker.y1,door.code,C.clear],[stock,5,.9,'H6',.11]);
  eq([escape.log.length,escape.log.at(-1).game.steps,escape.log.at(-1).game.phase],[667,watch,'hidden']);
  const guard=[...escape.log,...v.log.filter(r=>r.game.steps<cut)];
  // A null rig will also catch any accidental reach into a live night.
  for(const r of guard)eq(skim(r,track.trace.from,1,.35,null),false);
  for(const change of [{phase:'night'},{result:{caughtBy:'statue'}},{result:{caughtBy:'listener'}},
    {game:{...hit.game,hidden:4}},{game:{...hit.game,phase:'hidden'}},{player:{room:'office'}}])
    eq(skim({...hit,...change},track.trace.from,1,.35,null),false);
  const a=measure(track,walls.steel,hit,false),b=measure(track,walls.steel,hit,true);
  for(const [i,t] of b.rows.entries())if(!t.changed)eq(t,a.rows[i]);
  const report={trace:track.trace,control:guard.length,trial:sha(skim.toString()),original:a.summary,skim:b.summary,
    reject:b.summary.changedHits>0||b.summary.gap.length>0};
  if(log){
    for(const [i,q] of b.rows.entries())if(q.rays){
      const brief=t=>[t.head,t.nearestByEye,t.rays,t.touch];
      console.log('Skim',q.k,JSON.stringify([brief(a.rows[i]),brief(q)]));
    }
    console.log('Door',JSON.stringify(report));console.log('Geometry',hash(report));
  }
  return report;
}
function logOfEscape(){
  return logOf('out/work/bolt540/dash','dash');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await test(logOf(process.argv[2]),logOfEscape(),true);
