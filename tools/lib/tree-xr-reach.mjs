// R558. A geometry query, not a change to the scene. Use both recorded
// controllers from first sight of the cloth through the completed slide.
// node tools/lib/tree-xr-reach.mjs left DIR [right DIR ...]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {contact,faces,controls as testGeometry} from './repair-grasp-geometry.mjs';
import {map,sha,hash} from './listener-walk.mjs';
import {saved,row,controls,gesture} from './tree-xr-check.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,up=new T.Vector3(0,1,0);
const json=f=>JSON.parse(read(f)),vec=a=>new T.Vector3(...a);
const index=json('data/hands.json'),{hall}=json('data/rooms.json'),{torch}=json('data/props.json');
const tree=map.furn.find(f=>f.id==='trunk'),hide=map.hides.find(f=>f.code==='H15');
const {bar,leaf,high,aside}=XR.way,L=XR.torch;
const mid=hide.ex-XR.way.in,z=hide.ey,top=high+leaf.tall/2;
const box=new T.BoxGeometry(1,1,1);
// hands.shapes.right still parents two fallback cylinders when the GLB
// torch is visible. Box3.setFromObject includes those invisible objects.
// Reconstruct them for the readback only, NEVER for a collision test.
const proxy=new T.Group();
{
  const head=new T.Mesh(new T.CylinderGeometry(.024,.020,.070,12));
  const grip=new T.Mesh(new T.CylinderGeometry(.017,.017,.130,12));
  head.rotation.x=Math.PI/2;head.position.z=.035;
  grip.position.set(0,-.075,.05);proxy.add(head,grip);
}
function bytes(p){
  const b=read('public/'+p.file);
  eq([b.length,sha(b)],[p.bytes,p.sha256]);return b;
}
function meshFaces(m){
  const g=m.geometry;
  const points=Array.from({length:g.attributes.position.count},(_,i)=>
    m.getVertexPosition(i,new T.Vector3()).applyMatrix4(m.matrixWorld).toArray());
  return faces({points,index:Array.from(g.index.array),name:m.name});
}
function corners(name,at,scale){
  const m=new T.Mesh(box);m.name=name;
  m.scale.fromArray(scale);m.position.fromArray(at);m.updateMatrixWorld(true);
  const triangles=meshFaces(m);m.material.dispose();return triangles;
}
async function shapes(){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const {loadHands,handsSet}=await import('../../src/world/hands.js');
  const base='https://fixture.invalid/',todo=new Map([index.left,index.right].map(p=>[base+p.file,p]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  const glb=async p=>(await new GLTFLoader().parseAsync(Uint8Array.from(bytes(p)).buffer,'')).scene;
  try{
    globalThis.fetch=async req=>{
      const f=todo.get(req.url);assert(f,req.url);todo.delete(req.url);return new Response(bytes(f));
    };
    globalThis.ProgressEvent??=class{constructor(type,p){Object.assign(this,p);}};
    proto.loadAsync=async()=>new T.Texture();
    handsSet({base});
    const pair=await loadHands();eq(todo.size,0);
    const room=await glb(hall);room.updateMatrixWorld(true);
    const wood=meshFaces(room.getObjectByName('hall_wood'));eq(wood.length,4384);
    const inTree=p=>Math.hypot(p.x-tree.cx,p.z-tree.cy)<=tree.r+.0001&&p.y>=-.001&&p.y<tree.h+.001;
    const trunk=wood.filter(f=>f.p.every(inTree));
    assert(trunk.length>0&&trunk.length<wood.length);
    eq(wood.filter(f=>f.p.some(inTree)).length,trunk.length);
    const lamp=await glb(torch),parts=[];lamp.traverse(m=>{if(m.isMesh)parts.push(m);});
    eq(parts.length,1);
    return {...pair,trunk,lamp,metal:parts[0]};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}
const mirrored=(p,s)=>[p[0]*s,p[1],p[2]];
const part=(v,m,q,s=1)=>{
  v.position.copy(m);v.quaternion.copy(q);v.scale.set(s,1,1);v.updateMatrixWorld(true);
};
const gap=(a,b)=>vec(a).distanceTo(vec(b));
const range=xs=>[Math.min(...xs),Math.max(...xs)];
function surfaces(r,pool,hand){
  const s=hand==='left'?1:-1,origin=vec(r.fit.rightAt);
  eq([r.light,r.gloves,r.fit.leftShown,r.fit.rightShown,r.fit.floor],
    [s===1?'right':'left','gloves',true,true,null]);
  const turn=k=>new T.Quaternion().setFromAxisAngle(up,r.rig.yaw*rad).multiply(new T.Quaternion(...r.controls[k].rot));
  const use=turn(hand),beam=turn(r.light);
  const foot=new T.Vector3(0,-L.up,L.ahead).applyQuaternion(beam).add(origin);
  const fist=foot.clone().sub(vec(mirrored(L.inHand,s)).applyQuaternion(beam));
  assert(gap(r.fit.rightAt,r.torch.pos)<1e-6);
  assert(gap(r.drawn.torchInHand,L.inHand)<1e-6);
  const aim=vec(r.torch.aim).sub(origin).normalize();
  assert(aim.distanceTo(new T.Vector3(0,0,-1).applyQuaternion(beam))<1e-6);
  function glove(side,pos,rot){
    const {group,curl,mesh}=pool[side];
    const [i,j]=r.fit.curls[side];curl(i,j,side==='right'?L.thumb:j);
    part(group,pos,rot,s);mesh.skeleton.update();
    const out=meshFaces(mesh);eq(out.length,index[side].triangles);
    let low=Math.min(...out.flatMap(f=>f.p.map(p=>p.y)));
    if(side==='right'){
      part(proxy,origin,beam,s);
      low=Math.min(low,new T.Box3().setFromObject(proxy,true).min.y);
    }
    assert(Math.abs(low-r.fit.lowest[side])<2e-6,side+' glove '+r.game.steps+' low '+low+' vs '+r.fit.lowest[side]);
    return out;
  }
  const useGlove=glove('left',vec(r.hand),use),lampGlove=glove('right',fist,beam);
  // The lamp is posed as a separate room copy, never scaled by the
  // mirrored hand. Reproduce the rotation's YXZ round trip.
  const euler=new T.Euler().setFromQuaternion(beam,'YXZ');
  part(pool.lamp,foot,new T.Quaternion().setFromEuler(euler));
  const lamp=meshFaces(pool.metal);
  return {useGlove,lampGlove,lamp};
}
// Cover the whole swept width of the proposed top including the front
// face, in either direction of travel. Pad all six faces another mm;
// contact on a long edge must not be mistaken for a clearance.
function bridge(trunk){
  const back=new T.Vector3(-1,0,0),cast=new T.Ray(),hit=new T.Vector3();
  const xs=[];
  for(let i=0;i<=36;i++){
    const v=new T.Vector3(mid,top,z-aside+2*aside*i/36);
    cast.set(v,back);let x=-Infinity;
    for(const f of trunk){
      if(cast.intersectTriangle(...f.p,false,hit))x=Math.max(x,hit.x);
    }
    assert(Number.isFinite(x)&&x<mid-leaf.thick/2);
    xs.push(x);
  }
  const [a,b]=range(xs),pad=.001,end=mid+leaf.thick/2+pad,start=end-aside-2*pad;
  assert(start<a-leaf.thick/2);
  const volume=corners('top envelope',[(end+start)/2,top,z],[end-start,leaf.thick+2*pad,2*(aside+pad)]);
  const limits=new T.Box3();for(const f of volume)limits.union(f.box);
  const crossing=contact(volume,trunk);
  assert(crossing.pairs>0);
  return {volume,limits,probe:{x:[start,end],y:[top-leaf.thick/2-pad,top+leaf.thick/2+pad],z:[z-aside-pad,z+aside+pad],
    rays:xs.length,firstWood:[a,b],requiredMm:1000*(mid-leaf.thick/2-a),
    depthMm:1000*(end-start),witness:crossing.witness}};
}
function nearest(mesh,trunk){
  // The distance to any vertex in the other mesh gives an upper bound.
  // Use a cheap enclosing-box lower bound to cull before triangle tests.
  const bbox=new T.Box3();
  for(const f of mesh)bbox.union(f.box);
  const p=mesh[0].p[0],radius=Math.min(...trunk.map(f=>f.p[0].distanceTo(p)));
  bbox.expandByScalar(radius+1e-8);
  const result=contact(mesh,trunk.filter(f=>bbox.intersectsBox(f.box)));
  assert(result.gapMm/1000<=radius+1e-8);
  return result;
}
function dist(a,b){
  const {pairs,gapMm}=nearest(a,b);
  return {pairs,gapMm};
}
export async function reach(items){
  testGeometry();
  const pool=await shapes(),{volume,probe,limits}=bridge(pool.trunk),result=[];
  for(const [mode,dir] of items){
    const {v,plan:p,visit}=saved(dir,mode);
    controls(v,p);gesture(v,p);
    const start=row(v,p,'past-pier').i;
    const rows=v.log.slice(start,row(v,p,'slide').i+1).filter(r=>r.panel);
    assert(rows.some(r=>r.game.steps<p.labels.offer)&&rows.at(-1).game.steps===p.slide);
    const cache=new Map(),poses=[];
    for(const r of rows){
      eq([r.edge.code,r.panel.turn,r.edge.kind],['H15',p.hand==='left'?-90:90,'soft']);
      const current=surfaces(r,pool,p.hand);
      const cloth=corners('existing cloth',r.panel.at,[leaf.thick,leaf.tall,r.panel.wide]);
      const grip=corners('existing bar',r.bar,[bar.thick,bar.long,bar.thick]);
      const joins=dist(cloth,volume);assert(joins.pairs>0);
      const entry={step:r.game.steps,near:r.near,held:r.cur?.held??false};
      for(const [k,m] of Object.entries(current)){
        const key=hash([k,r.rig,r.controls[k==='useGlove'?p.hand:r.light],r.fit.curls,r.panel,r.bar]);
        if(!cache.has(key)){
          const inside=m.some(f=>f.p.some(p=>limits.containsPoint(p)));
          const top=dist(m,volume);
          if(inside)assert(top.pairs>0,'embedded '+k+' at '+r.game.steps);
          cache.set(key,{wood:dist(m,pool.trunk),top,cloth:dist(m,cloth),bar:dist(m,grip)});
        }
        entry[k]=cache.get(key);
      }
      poses.push(entry);
    }
    const minima=[];
    for(const k of ['useGlove','lampGlove','lamp'])for(const target of ['wood','top','cloth','bar']){
      const best=poses.reduce((a,b)=>a[k][target].gapMm<=b[k][target].gapMm?a:b);
      minima.push({part:k,target,step:best.step,mm:best[k][target].gapMm,
        crossings:poses.filter(v=>v[k][target].pairs>0).map(v=>v.step)});
    }
    result.push({mode,visit,firstNear:poses.find(r=>r.near).step,minima,poses});
  }
  return {hall:hall.sha256,gloves:[index.left.sha256,index.right.sha256],torch:torch.sha256,trunk:pool.trunk.length,probe,result};
}
// R558: use the triangles of the actual moving panel, not just its bounding
// box, to test the new top against the actual bark. Grip and bar measured
// on the recorded control rigs. No placement, visibility or input changes.
async function meet(items){
  const {engine}=await import('./dock-throw-replay.mjs');
  const {checked,device}=await import('./tree-xr-device.mjs');
  const {run}=await import('./tree-xr-replay.mjs');
  testGeometry();
  const {api}=await engine(),pool=await shapes(),{limits}=bridge(pool.trunk);
  const routes=[];
  for(const [mode,dir] of items){
    const {v,plan:p,visit}=saved(dir,mode);
    const {ref}=checked(api,v,p),frames=[],tests=new Map();
    const byStep=new Map(v.log.filter(r=>r.phase==='night').map(r=>[r.game.steps,r]));
    const wrapped={...api,makeWay(args){
      const way=api.makeWay(args),[cloth,handle]=way.group.children;
      return {...way,frame(o){
        way.frame(o);
        if(!way.group.visible||!cloth.visible||way.state().drawn?.code!=='H15')return;
        const step=o.b.steps,r=byStep.get(step);assert(r?.panel);
        eq(way.state().bar,r.bar);eq(way.state().panel,r.panel);
        cloth.updateWorldMatrix(true,false);handle.updateWorldMatrix(true,false);
        const m=meshFaces(cloth),b=meshFaces(handle);
        eq([m.length,b.length],[20,12]);
        // Include all faces even at the smallest width. Every crossing
        // needs a strict interior witness on both surfaces.
        const touching=contact(m,pool.trunk);
        assert(touching.pairs>0&&touching.witness,'floating cloth at '+step);
        const {point:hit}=touching.witness;
        assert(limits.containsPoint(vec(hit)),mode+' intersection outside the upper seam');
        const key=hash([r.rig,r.hand,r.controls,r.fit.curls,r.panel,r.bar]);
        if(!tests.has(key)){
          const parts=surfaces(r,pool,p.hand);
          const distances=Object.fromEntries(Object.entries(parts).map(([part,surface])=>
            [part,{cloth:dist(surface,m),edge:dist(surface,b)}]));
          tests.set(key,distances);
        }
        const d=tests.get(key);
        for(const name of ['lamp','lampGlove'])for(const x of Object.values(d[name]))
          assert(x.gapMm>0&&x.pairs===0,mode+' '+name+' step '+step);
        if(step>=p.labels.hover&&step<=p.slide)assert(d.useGlove.cloth.pairs&&d.useGlove.edge.pairs);
        frames.push({step,pairs:touching.pairs,hit,travel:way.state().drawn.d,...d});
      }};
    }};
    const tested=run(device(wrapped,p.hand),p);
    eq(tested.steps,ref.steps);eq(tested.beats,ref.beats);
    const active=frames.filter(f=>f.step>=p.labels.hover&&f.step<=p.slide);
    eq(active.length,p.late?14:13);
    const all=v.log.filter(r=>r.phase==='night'&&r.edge?.code==='H15'&&r.panel);
    eq(frames.map(f=>f.step),all.map(r=>r.game.steps));
    const extent=key=>{
      const a=frames.map(key);return [Math.min(...a),Math.max(...a)];
    };
    routes.push({mode,visit,measured:frames.length,working:active.length,
      crossings:extent(f=>f.pairs),woodX:extent(f=>f.hit[0]),lampMm:extent(f=>f.lamp.cloth.gapMm),
      otherGloveMm:extent(f=>f.lampGlove.cloth.gapMm),frames});
  }
  return {hall:hall.sha256,trunk:pool.trunk.length,routes};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),items=[];
  const test=args[0]==='--meet';
  if(test)args.shift();
  assert(args.length&&args.length%2===0);while(args.length)items.push(args.splice(0,2));
  const report=await (test?meet:reach)(items);
  console.log(JSON.stringify(report));console.log(test?'Verified moving join':'Verified approach and upper envelope',hash(report));
}
