// R704. Replay full stick inputs into the independent body and AI. Keep
// quarter ticks for physical checks, not as extra claimed browser images.
// DIORAMA=out/work/diorama532 node tools/lib/faceout-track.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {hz,rules,map,nav,hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {projection} from './diorama-eyes.mjs';
import {progress} from './catch-poses.mjs';
import {hit} from './latched-live.mjs';
import {program} from './latched-run.mjs';
import {actorOf} from './creature-geometry.mjs';
import {lockerFaces} from './latched-live.mjs';
import {triangles} from './pass-room.mjs';
import {office} from './latched-rays.mjs';
import {sweep,runs} from './gable-shell.mjs';
import {nearest} from './gable-track.mjs';
import {schedule} from './faceout-run.mjs';
import {open,samples} from './faceout-window.mjs';

const eq=assert.deepStrictEqual,C=rules.stage.catch;
const V=(...a)=>new Vector3(...a),M=a=>new Matrix4().fromArray(a);
const round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<2e-8,a+' vs '+b);
const file='public/rooms/office.glb';
const target='5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b';
export async function motion(outward=true){
  const p=program(),{api}=await engine(),cast=buildCreatures(map,rules);
  const a=actorOf(()=>cast,0);
  let game,at,steps=0;
  const ref=await leaveGallery({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(a){
      f.frame(a);
      if(game)return;
      game=o.game;
      const b=game.body.state,s=game.session,step=s.step;
      eq(b.steps,0);
      s.step=()=>{
        step();eq(b.steps,++steps);
        at=[0,1,2].map(i=>s.creature(i,1));
        const j=at[2].heard;
        cast.step(at,j<0?null:[nav.x[j],nav.y[j]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      };
    }};
  }},{...p,commands:hash(p.rows)});
  const {root,head,shapes}=cast.rigs[0],b=game.body.state,pose=cast.contactPose();
  eq([steps,ref.summary.body,b.phase,b.hidden,b.x,b.z,pose],
    [hit,'d90861dd0543309a238d49f6f677450949dd79aec4bbb1aa2a9b58a7ee115ad5','hidden',21,21.2,39.5,null]);
  const shape=shapes.find(q=>q.on===head),radii=shape.ball;
  eq([shape.at,radii],[[0,0,0],[.13,.2,.15]]);
  const flat=game.body.view(0,steps/hz).pos,from=[at[0].x,at[0].z],cm=from.map(x=>+x.toFixed(2));
  const angle=([x,z])=>Math.atan2(flat[0]-x,flat[2]-z);
  // The rule and lunge keep the unrounded origin. Only the XR turn
  // uses the public, centimetre-rounded report of where it started.
  const yaw=angle(cm),inverse=new Matrix4().makeRotationY(yaw).setPosition(...flat).invert();
  const frames=[];
  for(let tick=0;tick<=4*(C.turn+C.face)*hz;tick++){
    const age=tick/4,t=age/hz,{u,lit,shake}=progress(0,t);
    if(age&&Number.isInteger(age))cast.step(at.map((q,j)=>({...q,vx:0,vz:0,...(j?{}:{lit})})),null);
    cast.place(at);
    cast.lunge(0,from,flat,angle(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn),pose);
    const w=Math.min(1,t/C.turn),d=(outward?0:-Math.PI)-yaw;
    const look=yaw+Math.atan2(Math.sin(d),Math.cos(d))*w;
    const xr=new Matrix4().makeRotationY(look).setPosition(b.x,rules.hand.eye,b.z);
    root.updateMatrix();
    xr.multiply(inverse).multiply(root.matrix).decompose(root.position,root.quaternion,V());
    cast.group.updateMatrixWorld(true);
    const matrix=head.matrixWorld.toArray(),centre=matrix.slice(12,15);
    const skin=M(matrix).multiply(new Matrix4().makeScale(...radii));
    const halfZ=Math.hypot(...[2,6,10].map(j=>skin.elements[j]));
    frames.push({k:age,pose:a.take(),age,look,lit,u,cm,matrix,centre,inverse:skin.invert(),
      z:[centre[2]-halfZ,centre[2]+halfZ].map(round)});
  }
  eq([frames.length,cm],[337,[22.95,37.86]]);
  return {a,frames,trace:{from,cm,flat,steps,body:ref.summary.body,poses:hash(frames.map(q=>q.matrix))}};
}

// Validate the two seams from R703 and use the same indexed vertices
// as the reversible browser masks. Include the entire office plaster mesh,
// not just the flat rectangles directly behind the guard.
export async function surfaces({wall,faces}){
  const seams=await office(wall);
  const bin=readFileSync(file);eq(sha(bin),target);
  const {scene}=await new GLTFLoader().parseAsync(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.length),'');
  scene.updateMatrixWorld(true);
  const m=scene.getObjectByName('office_metal'),p=scene.getObjectByName('office_plaster');
  eq(lockerFaces(m.geometry,assert),faces);
  const front=new Set(faces.front);
  const steel=triangles(m,m.matrixWorld,m.name),plaster=triangles(p,p.matrixWorld,p.name);
  eq([steel.length,plaster.length],[1452,506]);
  const groups={
    front:faces.front.map(i=>steel[i/3].t),
    case:faces.steel.filter(i=>!front.has(i)).map(i=>steel[i/3].t),
    plaster:plaster.map(o=>o.t)
  };
  eq(Object.values(groups).map(g=>g.length),[977,151,506]);
  for(const q of [...seams.inner,...seams.outer])assert(groups.plaster[q.index]);
  for(const q of seams.back)assert(groups.case.includes(steel[q.index].t));
  const bounds=new Box3().setFromPoints([...groups.front,...groups.case].flatMap(t=>[t.a,t.b,t.c]));
  eq([bounds.min,bounds.max].map(v=>v.toArray().map(x=>Math.round(x*1000))),
    [[20300,0,39150],[22100,1900,39850]]);
  return groups;
}

export function confirm({s,r},q,e){
  const {age,cm,lit,u,look,centre,matrix}=q;
  eq([r.catch.steps,r.catch.shown,r.caught.from,r.caught.beam,r.caught.k,r.catch.aim.pitch,r.head.pitch],
     [age,true,cm,lit,+u.toFixed(3),0,0]);
  near(r.head.yaw,0);near(Math.cos(r.catch.aim.yaw),Math.cos(look));near(Math.sin(r.catch.aim.yaw),Math.sin(look));
  eq(r.catch.head,r.catch.aim.head);centre.forEach((v,i)=>near(v,r.catch.head[i]));
  const spans=projection(matrix,s.draw.eyes[e],e);
  eq(hash(spans),hash(s.head[e]),'head footprint '+age+' '+e);
  return spans;
}
export function trackOf(data){
  const taps=data.observations.filter(o=>o.s.step===hit&&o.r.phase==='caught'&&!o.r.caught.black);
  const times=samples(data.plan??schedule());
  eq(taps.map(o=>o.s.age??0),times);
  const [{s:{draw:{eyes}},r}]=taps;
  const {wall,faces}=taps.find(o=>o.s.age===17).s;
  assert(wall&&faces);
  const lenses=eyes.map(e=>V().setFromMatrixPosition(M(e.view)));
  const centre=V(r.head.x,r.head.y,r.head.z);
  near(lenses[0].clone().lerp(lenses[1],.5).distanceTo(centre),0);
  near(centre.distanceTo(V(21.2,rules.hand.eye,39.5)),0);
  for(const o of taps){
    eq(o.s.draw.eyes,eyes);eq(o.r.head,r.head);eq(o.r.rig,r.rig);
    if(o.s.wall){eq(o.s.wall,wall);eq(o.s.faces,faces);}
  }
  return {taps,times,eyes,lenses:[...lenses,centre],wall,faces};
}

export function physical({a,frames,trace},{eyes,lenses},groups,print=false){
  const cuts={},touch={},whole=new Set(frames.map(q=>q.k));
  for(const [name,faces] of Object.entries(groups)){
    const rows=sweep({a,eyes},frames,{faces});
    cuts[name]=rows;
    const parts=[...new Set(rows.flatMap(row=>row.touch))];
    touch[name]=Object.fromEntries(parts.map(key=>[key,runs(rows.filter(r=>r.touch.includes(key)).map(r=>r.k))]));
    for(const {k,borders} of rows)if(!borders.every(b=>b&&Math.min(...b)>0))whole.delete(k);
  }
  const distances=[],limits=lenses.map(()=>[Infinity]);
  const hits=[];
  for(const [i,q] of frames.entries()){
    a.at(q.pose);
    const g=a.geometry(),d=nearest(g,lenses);
    const head=g.find(o=>o.name==='head');
    const b=new Box3().setFromPoints(head.values);
    const gaps=lenses.map((_,j)=>{
      const all=d.map(row=>row[j]),gap=Math.min(...all),part=g[all.indexOf(gap)].name;
      if(gap<limits[j][0])limits[j]=[gap,q.k,part];
      return [gap,part];
    });
    const collision=Object.fromEntries(Object.keys(cuts).map(key=>[key,cuts[key][i].touch]));
    if(Object.values(collision).some(names=>names.length))hits.push(q.k);
    const row={k:q.k,head:q.centre.map(round),z:[b.min.z,b.max.z].map(round),gaps,collision};
    distances.push(row);
    if(print&&Number.isInteger(q.k))console.log('Physical',JSON.stringify(row));
  }
  const summary={trace,clear:C.clear,limits,qualified:limits.every(([v])=>v>=C.clear),
    whole:runs([...whole]),intersections:runs(hits),touch,seal:hash({cuts,distances})};
  return {summary,distances};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const data=await open('latched'),path=trackOf(data),raw=await motion(),groups=await surfaces(path);
  for(const [i,o] of path.taps.entries())for(const e of [0,1])confirm(o,raw.frames[4*path.times[i]],e);
  const result=physical(raw,path,groups,true);
  console.log('Skin',hash(result.summary),JSON.stringify(result.summary));
}
