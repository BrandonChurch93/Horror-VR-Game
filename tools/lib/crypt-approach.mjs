// R723. A drawing experiment, not a new headset recording.
// AMBER=out/work/amber561 node tools/lib/crypt-approach.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Matrix4,Vector3,Triangle} from 'three';
import sharp from 'sharp';
import {setJoined,watchJoined,joinedShadows,joinedFacts,rejoin} from '../../src/world/joined.js';
import {hz,map,rules,sha,hash} from './listener-walk.mjs';
import {open} from './clasp-run.mjs';
import {order} from './clasp-live.mjs';
import {advance,nearest,skin} from './crypt-depth.mjs';
import {approach,interrupted,lidFor,progress,proposal} from './crypt-source.mjs';
import {exercise,load,geometryHash} from './crypt-trial.mjs';

const eq=assert.deepStrictEqual,c=rules.stage.catch,round=x=>+x.toFixed(7);
const anchor=map.hides.find(h=>h.code==='H17'),piece=map.furn.find(f=>f.id===anchor.obj);
const spot={...anchor,piece};
const at=m=>new Vector3().setFromMatrixPosition(m);
const view=r=>new Matrix4().makeRotationFromEuler(
  new Euler(r.catch.aim.pitch,r.catch.aim.yaw,0,'YXZ')).setPosition(r.head.x,r.head.y,r.head.z);

// Exercise the real joined shadow path. Verify the individual indices
// and coordinates of ALL casters; do not trust a geometry cache hit.
function shadow(scene,m){
  scene.updateMatrixWorld(true);scene.onBeforeRender(null,scene,null,null);
  joinedShadows(true);
  const job=scene.userData.playJoined.list.find(j=>j.body===m.parent);
  const set=job.shadow.find(a=>a.list.includes(m));
  assert(set.mesh.visible&&set.mesh.castShadow&&!m.castShadow&&m.visible);
  eq(set.list.map(o=>o.name).sort(),['antiq_metal','antiq_plaster','antiq_wood']);
  const g=set.mesh.geometry;
  let count=0;
  for(const part of set.list){
    const src=part.geometry;
    for(let j=0;j<src.index.count;j++){
      const a=new Vector3().fromBufferAttribute(src.attributes.position,src.index.getX(j)).applyMatrix4(part.matrix);
      const b=new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(count++));
      assert(a.equals(b));
    }
  }
  eq(count,g.index.count);eq(joinedFacts.last().shadow,1);
  const info={triangles:count/3,sha:geometryHash(g)};
  joinedShadows(false);scene.onAfterRender(null,scene,null);
  assert(!set.mesh.visible&&m.castShadow&&m.visible);
  return {info,g};
}

async function lifecycle(result){
  const {scene,m,g}=await load();
  setJoined({join:true});joinedFacts.test(true);watchJoined(scene);
  const before=shadow(scene,m),lid=lidFor(scene,rejoin,true),traces={};
  let disposals=0,retired=0;
  const track=q=>q.g.addEventListener('dispose',()=>retired++);
  track(before);
  const original=geometryHash(g);
  for(const mode of order){
    const v=result[mode].v,b=hash(v.log),ages=[];
    let prev=null,open=null,restored=null;
    for(const r of v.log){
      const h=map.hides[r.game.hidden];
      const need=interrupted(r.phase,r.game,h?.code==='H17'?spot:h,r.caught);
      const live=lid(need,'left');
      eq(live,mode==='sneak'&&r.phase==='caught'&&!r.caught.black);
      if(live){
        ages.push(r.catch.steps);
        if(!prev){
          assert(!open&&m.geometry!==g);
          prev=m.geometry;prev.addEventListener('dispose',()=>disposals++);
          const joined=shadow(scene,m);track(joined);open=joined.info;
          eq(open.triangles,before.info.triangles+58);
          assert(open.sha!==before.info.sha);
        }
        assert(m.geometry===prev);
      }else{
        assert(m.geometry===g);
        if(prev){
          eq([r.catch.steps,r.caught.black],[85,true]);
          eq(shadow(scene,m).info,before.info);restored=r.catch.steps;prev=null;
        }
      }
    }
    eq(hash(v.log),b);eq(geometryHash(g),original);
    eq(ranges(ages),mode==='sneak'?[0,84]:null);
    traces[mode]={records:v.log.length,selected:ages,restored,open,log:b};
  }
  eq([disposals,retired],[1,2]);
  // Leaving VR must restore the room even before the black cut.
  assert(lid(piece,'right'));const other=shadow(scene,m).info;
  assert(other.sha!==traces.sneak.open.sha);
  eq(lid(null),false);eq(shadow(scene,m).info,before.info);
  assert(m.geometry===g);
  const name=m.name;m.name='not the case';assert(!lid(piece,'left'));m.name=name;
  assert(m.geometry===g);eq(geometryHash(g),original);
  return {traces,before:before.info,other,disposals,retired};
}
function ranges(a){return a.length?[a[0],a.at(-1)]:null;}

// Point-to-triangle distance in metres, not distance to a handful of
// vertices. Also bound camera-space depth, including out-of-frame parts.
export function clearance(mesh,eyes){
  const views=eyes.map(e=>new Matrix4().fromArray(e.view)),mid=at(views[0]).lerp(at(views[1]),.5);
  const samples=[mid,...views.map(at)],dist=samples.map(()=>Infinity),depth=[Infinity,Infinity];
  const p=new Vector3(),inverse=views.map(m=>m.clone().invert());
  for(const {tri} of mesh.faces){
    const t=new Triangle(...tri);
    for(const [i,eye] of samples.entries())dist[i]=Math.min(dist[i],t.closestPointToPoint(eye,p).distanceTo(eye));
    for(const [i,m] of inverse.entries())for(const v of tri)depth[i]=Math.min(depth[i],-p.copy(v).applyMatrix4(m).z);
  }
  return [...dist,...depth];
}

// The taped headset is stationary after the normal catch turn. Sample
// the underlying motion four times per body step at that fixed view.
// Interpolated poses are not additional recorded frames.
export function sweep({r,s,frozen},observe=null){
  const {actors,at:standing,pose,eye}=frozen,rig=actors.rigs[0];
  const from=[standing.x,standing.z],face=p=>Math.atan2(eye[0]-p[0],eye[2]-p[1]);
  const flat=new Matrix4().makeRotationY(face(r.caught.from)).setPosition(...eye).invert();
  const aim=view(r),eyes=s.draw.eyes;
  const tracks=['stock','early','held'].map(name=>({name,low:Array(5).fill(Infinity),
    worst:[],pulses:new Map(),path:[],under:0,advance:0,retreat:0,last:Infinity}));
  const near=eyes.map(e=>e.proj[14]/(e.proj[10]-1));
  for(let n=c.turn*hz*4;n<=Math.round((c.turn+c.face)*hz)*4;n++){
    const time=n/(4*hz),{k,beam,t}=advance(time);
    assert(Math.abs(progress(time,c)-k)<1e-12);
    actors.place([standing]);
    actors.lunge(0,from,eye,face(from)+Math.PI,k,t,beam,c.weaveHeadset??c.weave,1,pose);
    const root=rig.root;root.updateMatrix();
    new Matrix4().copy(flat).multiply(root.matrix).premultiply(aim).decompose(root.position,root.quaternion,new Vector3());
    const stock=root.position.clone();
    let reference;
    for(const tr of tracks){
      const {name,low,worst,pulses,path}=tr;
      root.position.copy(stock);
      if(name!=='stock')approach(rig,piece,aim,time,c,name==='held');
      if(k===1)assert(stock.equals(root.position));
      const mesh=skin(rig),bounds=clearance(mesh,eyes);
      if(observe)observe({name,age:n/4,k,beam,rig,aim,mesh,bounds,eyes});
      if(name==='stock')reference=mesh.bones;
      if(k===1)eq(mesh.bones,reference);
      if(beam){
        if(!pulses.has(k))pulses.set(k,mesh.bones);
        eq(pulses.get(k),mesh.bones,'figure moved during a lit interval');
      }
      const z=-at(mesh.head).applyMatrix4(aim.clone().invert()).z;
      if(path.length)tr.advance=Math.max(tr.advance,tr.last-z);
      tr.retreat=Math.max(tr.retreat,z-tr.last);tr.last=z;
      bounds.forEach((d,i)=>{if(d<low[i]){low[i]=d;worst[i]=n/4;}});
      if(bounds[0]<c.clear)tr.under++;
      path.push([n,mesh.bones,beam,...bounds.map(round)]);
    }
    root.position.copy(stock);
  }
  eq(hash(tracks[1].path),'9121b8219f4e2d4646a143fee0125d01c03ac4b5cc8bbe608f4b94133fb7b40a');
  const compared=tracks.map(({name,low,worst,pulses,path,under,advance,retreat})=>{
    eq(pulses.size,c.flickers);
    const final=path.filter(([n])=>progress(n/(4*hz),c)===1);
    return {name,samples:path.length,path:hash(path),pulses:[...pulses.keys()],min:low.map(round),worst,
      middleClear:low[0]>c.clear,under,advance:round(advance),retreat:round(retreat),
      near:near.map(round),outsideNear:near.every((d,i)=>low[i+3]>d),unchanged:final.length};
  });
  return {compared,atLeastStock:tracks[2].low.map((v,i)=>v>=tracks[0].low[i]-1e-9)};
}

function changed(b,e){
  const a=b.live,z=b.pursuer;
  return j=>{
    const i=3*(1280*Math.floor(j/640)+e*640+j%640);
    return a[i]!==z[i]||a[i+1]!==z[i+1]||a[i+2]!==z[i+2];
  };
}

export async function evaluate(data,draw=null){
  const {result,store}=data;
  eq(hash(store),'72839a6290dd954b3f727f7c91b0a133ea377fab7ad1da9f46f1df5b13bc52ad');
  const joins=await lifecycle(result),{v,observations}=result.sneak;
  const rows=[];let span=null,origin=null;
  const trial=await exercise(v,draw,(frame,sets)=>{
    const {s,r,age,frozen,mesh,eyes,room}=frame,rig=frozen.actors.rigs[0],aim=view(r);
    const b=observations.find(o=>o.s.index===s.index).b;
    eq(sha(b.live),s.frames[0].rgb);
    const real=s.draw.eyes.map((eye,e)=>{
      const {changed:diff,...same}=nearest(eye,mesh,room.faces,s.head[e],changed(b,e));
      eq(same,eyes[e]);return diff;
    });
    if(!origin)origin=s.draw.eyes;
    eq(s.draw.eyes,origin);
    const before=rig.root.position.clone();
    const away=new Matrix4().makeRotationY(0).setPosition(r.head.x,r.head.y,r.head.z);
    approach(rig,piece,away,age/hz,c);assert(rig.root.position.equals(before));
    approach(rig,piece,aim,age/hz,c);
    const moved=skin(rig),offset=rig.root.position.clone().sub(before);
    const base=room.faces.filter(o=>o.name!=='sarcophagus'),out={};
    for(const id of ['lined','linedRight']){
      const solid=base.concat(sets[id].faces);
      out[id]=s.draw.eyes.map((eye,e)=>nearest(eye,moved,solid,null,null,
        id==='lined'?draw?.(age,'guide',e):null));
    }
    if(r.caught.k===1){
      eq(mesh.bones,moved.bones);assert(offset.length()===0);
      eq(out.lined.map(q=>q.head.front),[300692,309585]);
    }
    rows.push({age,lit:r.caught.beam,k:r.caught.k,real,offset:offset.toArray().map(round),
      centre:at(moved.head).toArray().map(round),bounds:clearance(moved,s.draw.eyes).map(round),...out});
    rig.root.position.copy(before);eq(skin(rig).bones,mesh.bones);
    if(age===84)span=sweep(frame);
  });
  assert(span);
  return {joins,trial,span,rows,code:sha(proposal('.',true,true))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const a=await evaluate(await open(process.argv[2]));
  console.log('Shadows',JSON.stringify(a.joins));
  console.log('Sweep',JSON.stringify(a.span));
  for(const r of a.rows)console.log('Step',r.age,r.lit,JSON.stringify(r.real),
    JSON.stringify(r.lined.map(q=>[q.all.front,q.head.front,q.head.projected,q.hands.front,q.hands.projected,q.by])),
    JSON.stringify(r.bounds),JSON.stringify(r.centre));
  console.log('Opening',hash(a.trial),'Guided',hash(a),'Module',a.code);
}
