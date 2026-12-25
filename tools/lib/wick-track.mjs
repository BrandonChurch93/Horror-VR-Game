// R694. Rebuild the Lamplighter from the title, not by teleporting
// to the end point. The gate for a geometry experiment is agreement
// with the original two-eye route, including the first settling step.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Euler,Matrix4,Vector3,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_DT as dt} from '../../src/core/time.js';
import {actorOf,round} from './creature-geometry.mjs';
import {progress} from './catch-poses.mjs';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,rules,map,nav,hz} from './listener-walk.mjs';
import {close} from './crossing-play.mjs';
import {play} from './bolt-play.mjs';
import {cut,route} from './bolt-route.mjs';
import {previousHash} from './wick-run.mjs';
import {metalFaces} from './wick-live.mjs';
import {triangles} from './pass-room.mjs';
import {nearest} from './gable-track.mjs';

const eq=assert.deepStrictEqual,C=rules.stage.catch;
const V=(...x)=>new Vector3(...x),M=()=>new Matrix4();
const pt=o=>o.getWorldPosition(V()).toArray();
const look=(f,t)=>Math.atan2(f[0]-t[0],f[2]-t[1]);
const end=Math.round((C.turn+C.face)*hz);
const same=(a,b,name)=>{eq(a.length,b.length);a.forEach((v,j)=>close(v,b[j],name+' '+j,3e-8));};
export function logOf(dir='out/work/bolt540/tablet',id='tablet'){
  const {visits:[v],records}=JSON.parse(gunzipSync(readFileSync(dir+'/room.json.gz')));
  eq(v.mode,id);eq(sha(JSON.stringify(v)+'\n'),records[id]);
  if(dir==='out/work/bolt540/tablet')eq(records.tablet,previousHash);
  return v;
}
export async function room(){
  const b=readFileSync('public/rooms/staff.glb');
  eq(sha(b),'72d2998dbf39aefc31c3480fe9a4b9132ee47ff9989141ad8e0edb808cedfac2');
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const m=scene.getObjectByName('staff_metal'),groups=metalFaces(m.geometry,assert);
  const faces=triangles(m,m.matrixWorld,m.name);
  eq(faces.length,294);
  const select=a=>a.map(i=>faces[i/3].t);
  const other=groups.steel.filter(i=>!groups.case.includes(i)&&!groups.plate.includes(i));
  const steel=select(groups.steel),plate=select(groups.plate),back=select(groups.case);
  const span=parts=>{
    const b=new Box3().setFromPoints(parts.flatMap(t=>[t.a,t.b,t.c]));
    return [b.min,b.max].map(v=>v.toArray().map(x=>Math.round(x*1000)));
  };
  const extents=[steel,plate,back].map(span);
  eq(extents,[[[46800,0,200],[49600,1900,900]],[[48810,100,880],[49590,1860,900]],[[46800,0,200],[49600,1900,880]]]);
  return {groups,extents,steel,plate,back,other:select(other)};
}

export async function rebuild(v=logOf()){
  const {api}=await engine(),p=route('tablet'),cast=buildCreatures(map,rules),actor=actorOf(()=>cast,1);
  const {root,head}=actor.r;
  let n=0,game,b,at;
  const ref=await play({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(args){
      f.frame(args);
      if(game)return;
      game=o.game;b=game.body.state;eq(b.steps,0);
      const s=game.session,step=s.step;
      s.step=()=>{
        step();eq(b.steps,++n);
        at=[0,1,2].map(i=>s.creature(i,1));
        const h=at[2].heard;
        cast.step(at,h<0?null:[nav.x[h],nav.y[h]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      };
    }};
  }},p);
  eq([n,ref.summary.t,b.phase,b.hidden,p.commands,v.commands],[cut,300.75,'entering',5,p.commands,p.commands]);
  const shots=v.shots.filter(s=>s.step===cut&&s.age!==end+1);
  const taps=shots.map(s=>[s.age??0,v.log[s.index],s]);
  const hit=taps[0][1],rest=taps[1][1],flat=game.body.view(0,n*dt).pos;
  const from=[at[1].x,at[1].z],rounded=from.map(x=>+x.toFixed(2));
  eq([end,hit.caught.from,rounded,hit.game.shownX,hit.game.shownZ,rest.head.x,rest.head.z],
    [84,[47.56,2.03],[47.56,2.03],flat[0],flat[2],b.x,b.z]);
  const theta=look(flat,rounded),to=b.yaw-theta,spin=Math.atan2(Math.sin(to),Math.cos(to));
  const source=M().makeRotationY(theta).setPosition(...flat).invert(),poses=new Map(),matched=[];
  for(let tick=0;tick<=4*end;tick++){
    const k=tick/4,t=k*dt,{u,lit,shake}=progress(1,t),w=Math.min(1,t/C.turn);
    if(k&&Number.isInteger(k))cast.step(at.map((o,i)=>({...o,vx:0,vz:0,...i===1?{lit:false}:{}})),null);
    cast.place(at);
    cast.lunge(1,from,flat,look(flat,from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn));
    const a=hit.head,h=rest.head,f=Math.min(1,k);
    const centre=V(a.x,a.y,a.z).lerp(V(h.x,h.y,h.z),f);
    const yaw=theta+w*spin,pitch=h.pitch*Math.PI/180*w;
    // catchOnHead aims at the body's final hx/eye/hz. The rendered
    // headset rig is still one interpolation behind on the contact shot.
    const xr=M().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ')).setPosition(b.x,b.eye,b.z);
    root.updateMatrix();
    xr.multiply(source).multiply(root.matrix).decompose(root.position,root.quaternion,V());
    cast.group.updateMatrixWorld(true);
    const bulb=pt(actor.piece('bulb').mesh),eye=pt(head),feet=pt(root);
    const tap=taps.find(([a])=>a===k);
    if(tap){
      const [,r,s]=tap;
      eq([r.catch.steps,r.catch.who,r.caught.beam,r.caught.k,r.caught.black],[k,1,lit,+u.toFixed(3),false]);
      same(centre.toArray(),[r.head.x,r.head.y,r.head.z],'headset '+k);
      same([yaw,pitch],[r.catch.aim.yaw,r.catch.aim.pitch],'turn '+k);
      same(eye,r.catch.head,'face '+k);
      same(bulb,s.lantern.bulb,'bulb '+k);same(feet,s.lantern.feet,'feet '+k);
      matched.push(k);
    }
    const eyes=taps[k===0?0:1][2].draw.eyes;
    const lenses=eyes.map(e=>V().setFromMatrixPosition(M().fromArray(e.view)));
    if(k>0&&k<1)for(const v of lenses)v.add(centre).sub(V(h.x,h.y,h.z));
    same(lenses[0].clone().lerp(lenses[1],.5).toArray(),centre.toArray(),'lens centre '+k);
    poses.set(k,{k,pose:actor.take(),eye,bulb,feet,centre,lenses,eyes,w,u});
  }
  eq(matched,taps.map(t=>t[0]));
  return {poses,actor,trace:{steps:n,tape:p.commands,rules:ref.summary.rules,body:ref.summary.body,
    samples:poses.size,from,flat,matched,seal:hash([...poses.values()].map(o=>[o.k,o.eye,o.bulb,o.feet]))}};
}

export function bounds({actor,poses},change=null){
  return [...poses.values()].map(o=>{
    actor.at(o.pose);
    if(change){change(actor,o);actor.at(actor.take());}
    const geo=actor.geometry(),part=geo.find(p=>p.name==='head');
    const box=new Box3().setFromPoints(part.values);
    const near=nearest(geo,[...o.lenses,o.centre]);
    const gap=Math.min(...near.flat()),nearestPart=geo[near.findIndex(b=>b.includes(gap))].name;
    return {k:o.k,centre:pt(actor.r.head).map(round),front:round(box.max.z),rear:round(box.min.z),
      gap,nearestPart,bulb:pt(actor.piece('bulb').mesh).map(round)};
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log('Steel',(await room()).extents);
  const t=await rebuild(logOf(process.argv[2])),b=bounds(t);
  console.log('Track',JSON.stringify(t.trace),'Sweep',hash(b));
  for(const r of b)if(Number.isInteger(r.k)&&(r.k<=24||t.trace.matched.includes(r.k)))console.log('Pose',r.k,
    r.centre.join('/'),r.rear,r.front,r.gap,r.nearestPart,r.bulb.join('/'));
}
