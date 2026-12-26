// R732. Who is in front of the Antiquities key? Project the actual parts,
// then independently intersect view rays. Saved removal images are evidence,
// not a way of manufacturing the answer or a replacement for the player's view.
// AMBER=out/work/amber561 node tools/lib/keyhole-depth.mjs [out/work/turnkey568]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {open} from './turnkey-run.mjs';
import {measure} from './turnkey-eyes.mjs';
import {triangles} from './pass-room.mjs';
import {distances,fixed} from './parallax-depth.mjs';
import {gloves,handsAt} from './pintle-hands.mjs';

const eq=assert.deepStrictEqual,N=640,vec=(...xyz)=>new T.Vector3(...xyz);
const json=f=>JSON.parse(read(f)),rad=a=>a*Math.PI/180;
const prop=json('data/props.json'),casework=json('data/rooms.json').antiq.own_things.find(f=>f.code==='J7');
const [door,key]=casework.move,up=vec(0,1,0),forward=vec(0,0,1);
export const shown=[37860,37875,37876,37921,37965,37966,37996];
export const withdraw=[37969,37972,37975,37978,37981];
const round=x=>+x.toFixed(5);
const count=(o,k)=>o[k]=(o[k]??0)+1;
const face=({t:{a,b,c},name},index)=>({tri:[a,b,c],name,index});
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// Match props.partsOf: bake the GLB node into the float geometry first.
async function model(part){
  const m=prop[part.body],b=read('public/'+m.file),[loc]=m.place;
  eq([sha(b),b.length,loc.code,loc.rot,m.place.length],[m.sha256,m.bytes,'J7',-90,1]);
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(b).buffer,'');
  const names=[],solid=[];scene.updateMatrixWorld(true);
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const name=o.name.slice(part.body.length+2);
    names.push(name);
    if(name==='pane__glass')return; // Clear, depthWrite false.
    solid.push({geometry:o.geometry.clone().applyMatrix4(o.matrixWorld)});
  });
  eq(names.sort(),m.parts);
  const origin=vec(loc.x,loc.y,loc.z),axis=part===door?up:forward;
  const home=new T.Quaternion().setFromAxisAngle(up,rad(loc.rot));
  return record=>{
    eq(record.body,part.body+'@J7');
    const a=rad(record.value);
    const turn=home.clone().multiply(new T.Quaternion().setFromAxisAngle(axis,a));
    const world=new T.Matrix4().makeRotationFromQuaternion(turn).setPosition(origin);
    // The input handle starts at 'from'. Its angle and the visible model's
    // angle are not interchangeable. In particular 37,965 is not 90 degrees.
    const grip=vec(...part.grip).applyAxisAngle(axis,a-rad(part.from)).applyQuaternion(home).add(origin);
    assert(grip.distanceTo(vec(...(part===door?record.handle:record.at)))<1e-7);
    const faces=solid.flatMap(o=>triangles(o,world,part.body).map(face));
    eq(faces.length,part===key?10:52);
    return faces;
  };
}
export function signals(){
  const shape=new T.BoxGeometry(1,1,1);
  const code=read('src/game/things.js','utf8');
  assert(code.includes('fault: [0.12, 0.05, 0.012], lens: [0.03, 0.05, 0.012]'));
  eq(casework.face,[-1,0]);eq(json('data/materials.json').props.glass.clear,.12);
  const faces=['tell','lens'].flatMap(name=>{
    const [x,y,z]=casework[name],size=vec(name==='tell'?.12:.03,.05,.012);
    const m=new T.Matrix4().compose(vec(x-size.z/2,y,z),new T.Quaternion().setFromAxisAngle(up,-Math.PI/2),size);
    m.fromArray(m.elements.map(Math.fround)); // instanceMatrix
    return triangles({geometry:shape},m,name).map(face);
  });
  shape.dispose();return faces;
}

// The winning joint at a hit is the largest interpolated skin weight.
// A blended seam is not necessarily rigidly attached to one finger.
function influence(mesh,{tri,index,mirrored},p){
  const g=mesh.geometry,{skinWeight:w,skinIndex:j}=g.attributes;
  const bary=T.Triangle.getBarycoord(p,...tri,vec()).toArray(),a=new Map();
  for(let i=0;i<3;i++){
    const v=g.index.getX(3*index+(mirrored&&i?3-i:i));
    for(let c=0;c<w.itemSize;c++){
      const amount=bary[i]*w.getComponent(v,c);
      if(amount<=0)continue;
      const name=mesh.skeleton.bones[j.getComponent(v,c)].name;
      a.set(name,(a.get(name)??0)+amount);
    }
  }
  assert(Math.abs([...a.values()].reduce((s,v)=>s+v,0)-1)<1e-5);
  const [[label,weight]]=[...a.entries()].sort((a,b)=>b[1]-a[1]);
  return {label,weight};
}

// A second, world-space test (no projected edges or inverse-depth
// interpolation). Restrict work to the box from the eye to the whole key.
function rayTest(eye,target,others,working){
  const world=new T.Matrix4().fromArray(eye.view),origin=vec().setFromMatrixPosition(world);
  const near=eye.proj[14]/(eye.proj[10]-1);
  const box=new T.Box3().setFromPoints([origin,...target.flatMap(f=>f.tri)]).expandByScalar(1e-6);
  const groups=[target,others,working].map(set=>set.filter(f=>box.intersectsBox(new T.Box3().setFromPoints(f.tri))));
  const hit=vec(),ray=new T.Ray(origin,vec());
  return (x,y)=>{
    ray.direction.set((2*x+1)/N-1,1-(2*y+1)/N,-1).applyMatrix4(world).sub(origin);
    const scale=ray.direction.length();ray.direction.normalize();
    const layers=groups.map(g=>{
      let front=null,t=Infinity;
      for(const f of g){
        if(!ray.intersectTriangle(...f.tri,true,hit))continue;
        const distance=origin.distanceTo(hit);
        if(distance<near*scale||distance>=t)continue;
        front=f;t=distance;
      }
      return {front,z:t/scale,t};
    });
    const [part,rest,glove]=layers,first=glove.t<rest.t?glove:rest;
    if(!part.front)return null;
    return {z:part.z,other:rest.t<part.t,glove:glove.t<part.t,
      name:first.t<part.t?first.front.name:part.front.name,point:glove.front?ray.at(glove.t,vec()):null,
      face:glove.front,gap:(part.t-first.t)*1000};
  };
}
// Probe only disagreements. A clear ray somewhere inside a pixel can
// explain a changed colour. These are NOT the renderer's sample positions.
function edges(cast,points,n=8){
  return points.map(([x,y])=>{
    let through=0,clear=0;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      // cast takes pixel indices and adds 0.5 for the centre.
      const ray=cast(x+(i+.5)/n-.5,y+(j+.5)/n-.5);
      if(ray){through++;clear+=+(ray.name==='case_key');}
    }
    return [through,clear];
  });
}
export function compare(eye,e,poses,mesh,observation,metric){
  const {target,others,working}=poses,side=working[0].name,part=target[0].name;
  assert(target.every(f=>f.name===part)&&['case_key','lens'].includes(part));
  if(observation)eq(part,'case_key');
  assert(['left','right'].includes(side)&&working.every(f=>f.name===side));
  eq(eye.vp,[N*e,0,N,N]);
  const object=distances(eye,target),fixed=distances(eye,others,object.bounds);
  const glove=distances(eye,working,object.bounds),cast=rayTest(eye,target,others,working);
  const q={mesh:0,noGlove:0,visible:0,behindGlove:0,behindOther:{},first:{},joint:{},mixed:0};
  const gap=[],weights=[],samples=[],rgbOnly=[],geometryOnly=[];
  const b=observation?.b;
  let changed=0,noWords=0,conflict=0;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=y*N+x,k=3*((2*y+e)*N+x),depth=object.depth[i];
    const seen=b&&different(b.live,b.key,k);
    const plain=b&&different(b.bare??b.live,b.bareKey??b.key,k);
    if(b){
      changed+=+seen;noWords+=+plain;conflict+=+(seen!==plain);
    }
    if(!depth&&!seen&&!plain)continue;
    const covered=glove.depth[i]>depth,blocked=fixed.depth[i]>depth;
    const visible=!!depth&&!covered&&!blocked;
    let owner=null,joint=null;
    if(depth){
      const surface=fixed.names[fixed.owner[i]];
      owner=visible?part:glove.depth[i]>fixed.depth[i]?side:surface;
      const ray=cast(x,y);
      assert(ray);
      assert(Math.abs(1/depth-ray.z)<1e-7);
      eq([blocked,covered,owner],[ray.other,ray.glove,ray.name]);
      q.mesh++;q.noGlove+=+!blocked;q.visible+=+visible;
      q.behindGlove+=+(!blocked&&covered);count(q.first,owner);
      if(blocked)count(q.behindOther,surface);
      if(owner===side){
        const {label,weight}=influence(mesh,ray.face,ray.point);
        joint=label;count(q.joint,label);weights.push(weight);gap.push(ray.gap);
        q.mixed+=+(weight<.99999);
      }
    }
    if(b&&seen&&!visible)rgbOnly.push([x,y]);
    if(b&&!seen&&visible)geometryOnly.push([x,y]);
    samples.push({x,y,owner,joint,seen:seen??null,plain:plain??null});
  }
  eq(q.noGlove,q.visible+q.behindGlove);assert(q.mesh>0);
  q.gapMm=gap.length?[Math.min(...gap),Math.max(...gap)].map(round):null;
  q.minWeight=weights.length?round(Math.min(...weights)):null;
  const points=samples.filter(p=>p.owner),xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  q.box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  if(b){
    const {key,lens}=metric.eyes[e].casework;
    eq([changed,noWords,conflict],[key.drawn,key.possible,key.lost+key.gained]);
    const probes=edges(cast,rgbOnly),missed=rgbOnly.filter((_,i)=>!probes[i][1]);
    const fine=edges(cast,missed,64).map(([hit,clear],i)=>[...missed[i],hit,clear]);
    q.image={changed,noWords,conflict,strong:key.strong,rgbOnly,geometryOnly,lens,probes,fine};
    eq(q.visible+rgbOnly.length-geometryOnly.length,changed);
  }
  q.digest=hash(samples);
  // Independent runs compare the same centres even if one has no RGB.
  q.mask=hash(points.map(({x,y,owner,joint})=>[x,y,owner,joint]));
  return {q,samples};
}

export async function inspect(dir){
  const data=await open(dir),{v,observations,visit}=data.result.sneak;
  eq(hash(data.store),'7c7316ac927a839e86ea6178d9e1c0aaa1136a902795a5b6de5c78deae853103');
  eq(visit,'2aa606e3e7e7715ab5694d013ee68be17b482f844956f379fd9f2a9ec28bfe2a');
  const scores=await measure(data),verified=hash(scores);
  const metrics=new Map(scores.rows.filter(q=>q.mode==='sneak').map(q=>[q.k,q]));
  eq(verified,'a505d7c9edae0b1abb29772d516c4c6a1a13345b44d797ad6bd9a06ad393c23e');
  const raw=new Map(observations.filter(a=>shown.includes(a.s.step)).map(a=>[a.s.step,a]));
  eq([...raw.keys()],shown);
  const room=await fixed({recording:false}),leds=signals(),pool=await gloves();
  const poseDoor=await model(door),poseKey=await model(key);
  const frames=new Map(),maps=new Map();
  for(const k of [...shown,...withdraw]){
    const [r]=v.log.filter(r=>r.game.steps===k);
    const a=raw.get(k),[d,t]=r.cabinet.parts;
    // The handle has let go at 37,875 but the last half-degree of the
    // door's displayed swing completes on the next step, not on release.
    const closing=Math.max(0,37876-k);
    eq([r.player.room,r.phase,r.game.torch,r.game.tablet,d.held],['antiq','night',true,false,k===37860]);
    assert(Math.abs(d.value-door.from*closing/90)<1e-9);
    if(a)eq(a.r,r);
    const hands=handsAt(r,pool),left=hands.left.map(face),target=poseKey(t);
    const others=[...room.faces,...poseDoor(d),...leds,...hands.right.map(face),...hands.lamp.map(face)];
    frames.set(k,{r,left,target,others});
  }
  const at=k=>frames.get(k).r,rel=at(37966),red=at(37965),after=at(37996);
  const pin=r=>[r.hand,r.controls.left.rot,r.controls.head,r.fit.inRig,r.controls.right];
  eq(pin(red),pin(rel));eq(red.i+1,rel.i);
  eq([red.fit.curls.left,rel.fit.curls.left,after.fit.curls.left],[[0,1],[0,0],[0,0]]);
  for(const k of shown.slice(0,-1))eq(raw.get(k).s.draw.eyes,raw.get(37966).s.draw.eyes);
  assert.notDeepEqual(raw.get(37996).s.draw.eyes,raw.get(37966).s.draw.eyes);
  for(const k of withdraw){
    const r=at(k);
    eq([r.controls.head,r.rig,r.head,r.controls.right.rot,r.fit.rightAt,r.fit.curls],
      [rel.controls.head,rel.rig,rel.head,rel.controls.right.rot,rel.fit.rightAt,rel.fit.curls]);
    eq([r.cabinet.parts[1].value,r.controls.n,r.lampCase.set],[90,3,'#30d060']);
  }
  const rows=[],tests=[];
  function run(k,hand=k,camera=k,recorded=true){
    const {r,target,others}=frames.get(k),left=frames.get(hand).left;
    const a=recorded?raw.get(k):null,m=recorded?metrics.get(k):null;
    const pair=raw.get(camera).s.draw.eyes.map((eye,e)=>compare(eye,e,{target,others,working:left},pool.left.mesh,a,m));
    const row={k,hand,camera,recorded,angle:r.cabinet.parts[1].value,held:r.cabinet.parts[1].held,
      led:r.lampCase.set,handShiftMm:round(vec(...at(hand).hand).distanceTo(vec(...rel.hand))*1000),
      eyes:pair.map(p=>p.q)};
    if(a){
      eq([m.live,m.led],[sha(a.b.live),row.led]);
      maps.set(k,{a,row,pair});
    }
    rows.push(row);tests.push({row,pair});
  }
  for(const k of shown)run(k);
  for(const k of withdraw)run(k,k,37966,false); // No RGB captured in this interval.
  // Cross the two eye pairs with the two hand poses. Keep the key locked,
  // the room fixed and the right glove and lamp at their release poses.
  run(37966,37996,37966,false);
  run(37966,37966,37996,false);
  run(37966,37996,37996,false);
  const expected=[
    // step, key angle, grip, changed RGB, through centres, clear without working glove
    [37860,0,false,[129,131],[118,112],[118,112]],
    [37875,0,false,[78,78],[68,60],[118,112]],
    [37876,0,true,[78,78],[68,60],[118,112]],
    [37921,36,true,[8,1],[2,1],[88,87]],
    [37965,88.8,true,[0,0],[0,0],[117,115]],
    [37966,90,false,[0,0],[0,0],[117,114]],
    [37996,90,false,[122,122],[110,110],[110,110]]
  ];
  const both=(r,field)=>r.eyes.map(v=>v[field]);
  eq(rows.filter(r=>r.recorded).map(r=>[r.k,r.angle,r.held,r.eyes.map(v=>v.image.changed),
    both(r,'visible'),both(r,'noGlove')]),expected);
  for(const k of [37921,37965,37966,37996]){
    const {row}=maps.get(k);
    for(const v of row.eyes)eq([v.image.geometryOnly,v.image.conflict,v.image.lens.ink],[[],0,0]);
    if(k===37965||k===37966){
      const colour=k===37965?'red':'green';
      eq(row.eyes.map(v=>v.image.lens[colour]),[387,400]);
      for(const v of row.eyes){
        eq(v.first,{left:k===37965?185:186});
        assert(v.gapMm[0]>0&&v.joint.hand+v.joint.thumb1+v.joint.thumb2>v.mesh/2);
      }
    }
  }
  for(const k of withdraw){
    const row=rows.find(r=>r.k===k);
    eq(both(row,'visible'),[117,114]);assert(row.eyes.every(v=>!v.first.left));
  }
  eq(rows.slice(-3).map(r=>both(r,'visible')),[[117,114],[0,0],[110,110]]);
  const all=rows.filter(q=>q.recorded).flatMap(q=>q.eyes);
  const sum=op=>all.reduce((n,v)=>n+op(v),0);
  const edge={rgb:sum(v=>v.image.changed),centre:sum(v=>v.visible),missing:sum(v=>v.image.geometryOnly.length),
    partial:sum(v=>v.image.probes.filter(([t,c])=>c>0&&c<=t).length),fine:all.flatMap(v=>v.image.fine)};
  eq([edge.rgb,edge.centre,edge.missing,edge.partial,edge.fine.map(p=>p.slice(0,2))],[825,709,0,115,[[359,246]]]);
  eq(edge.rgb,edge.centre+edge.partial+edge.fine.length);
  eq(edge.fine,[[359,246,4096,0]]); // retain the disagreement, do not round it away
  eq(rows.flatMap(r=>r.eyes.flatMap((q,e)=>q.image?.fine.length?[[r.k,e]]:[])),[[37921,0]]);
  eq(hash(rows.slice(0,shown.length+withdraw.length).sort((a,b)=>a.k-b.k).map(r=>[r.k,r.eyes.map(q=>q.mask)])),
    '18e45e39733b25fadf9d02f573fcd84363668eabbb25faad48dcc39527365408');
  const proof={store:hash(data.store),verified,room:room.stamp,visit,edge,rows};
  return {proof,maps,tests,frames,renderer:v.card};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const {proof}=await inspect(process.argv[2]);
  for(const q of proof.rows)console.log('Key',JSON.stringify(q));
  console.log('Edges',JSON.stringify(proof.edge));
  console.log('Keyhole',hash(proof));
}
