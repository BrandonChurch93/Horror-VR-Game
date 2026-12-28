// R807. Measure what was actually drawn, not the contact rule's own
// opinion. No continuous-collision or headset claim from these samples.
// node --max-old-space-size=3900 tools/mug-timber.mjs left keep edge
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle,Vector3,Ray,Matrix4} from 'three';
import {map,hash} from './lib/listener-walk.mjs';
import {contact} from './lib/pass-room.mjs';
import {compare} from './mug-retake.mjs';
import {experiment} from './mug-rest.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a),e=1e-5;
const {x0,x1,y0:z0,y1:z1,h}=map.furn.find(v=>v.id==='kettle');
eq([x0,x1,z0,z1,h],[24.4,25.8,39.2,39.85,.9]);
const solid=new Box3(V(x0+e,h-.04+e,z0+e),V(x1-e,h-e,z1-e));
const mm=x=>+(1000*x).toFixed(3);
function points(mesh,world){
  if(mesh.isSkinnedMesh)mesh.skeleton.update();
  return Array.from({length:mesh.geometry.attributes.position.count},
    (_,i)=>mesh.getVertexPosition(i,V()).applyMatrix4(world));
}
function faces(mesh,pts){
  const a=mesh.geometry.index.array,out=[];
  for(let i=0;i<a.length;i+=3)out.push(new Triangle(pts[a[i]],pts[a[i+1]],pts[a[i+2]]));
  return out;
}
const box=t=>new Box3().setFromPoints([t.a,t.b,t.c]);
// A short tree of real cup faces. Test even the seams on the palms,
// including the mirrored wrist and the unoccupied glove on the torch.
function tree(tri){
  const bounds=new Box3();
  for(const q of tri)bounds.union(q.bb);
  if(tri.length<=8)return {bounds,tri};
  const size=bounds.getSize(V()),axis=['x','y','z'].sort((a,b)=>size[b]-size[a])[0];
  const loc=f=>f.bb.max[axis]+f.bb.min[axis];
  tri.sort((a,b)=>loc(a)-loc(b));
  const mid=tri.length>>1;
  return {bounds,a:tree(tri.slice(0,mid)),b:tree(tri.slice(mid))};
}
function touches(root,tri,bb){
  if(!root.bounds.intersectsBox(bb))return false;
  if(root.tri)return root.tri.some(q=>q.bb.intersectsBox(bb)&&contact(q.t,tri));
  return touches(root.a,tri,bb)||touches(root.b,tri,bb);
}
const shapes=new WeakMap();
function obstacle(mesh){
  if(!shapes.has(mesh.geometry)){
    const triangles=faces(mesh,points(mesh,new Matrix4()));
    shapes.set(mesh.geometry,tree(triangles.filter(t=>t.getArea()>1e-14).map(t=>({t,bb:box(t)}))));
  }
  return shapes.get(mesh.geometry);
}
function test(root,inverse,o,mat){
  const vertices=points(o,new Matrix4().multiplyMatrices(inverse,mat));
  const bounds=new Box3().setFromPoints(vertices);
  if(!bounds.intersectsBox(root.bounds))return 0;
  let hits=0;
  for(const t of faces(o,vertices))if(t.getArea()>1e-14&&touches(root,t,box(t)))hits++;
  return hits;
}
function top(scene){
  const wood=scene.getObjectByName('office_wood');
  for(let p=wood;p;p=p.parent)assert(p.visible);
  const tris=faces(wood,points(wood,wood.matrixWorld))
    .filter(t=>[t.a,t.b,t.c].every(p=>Math.abs(p.y-h)<e));
  const hit=V();
  function above(p){
    const r=new Ray(V(p.x,h-.05,p.z),V(0,1,0));
    return tris.some(t=>r.intersectTriangle(t.a,t.b,t.c,false,hit)&&Math.abs(hit.y-h)<e);
  }
  for(const x of [x0+.001,x1-.001])for(const z of [z0+.001,z1-.001])assert(above(V(x,0,z)));
  return {above,hash:hash(tris)};
}
const spans=a=>{
  const s=[];
  for(const k of a){if(s.at(-1)?.[1]+1===k)s.at(-1)[1]=k;else s.push([k,k]);}
  return s;
};
export function monitor(){
  let deck;
  const rows=[];
  function inspect(ctx,trial,{m,at,mesh,broken}){
    const {k,scene,game}=ctx;
    deck??=top(scene);
    assert(scene.getObjectByName('office_wood').visible);
    const p=points(mesh,m),tri=faces(mesh,p),bounds=new Box3().setFromPoints(p);
    eq(tri.length,broken?504:784);
    const interior=tri.filter(t=>solid.intersectsTriangle(t)).length;
    const witness=p.find(v=>solid.containsPoint(v));
    if(witness){assert(deck.above(witness));assert(interior>0);}
    const low=bounds.min.y,foot=p.filter(v=>v.y<low+e);
    const onTop=Math.abs(low-h)<e&&foot.every(deck.above);
    if(!broken){
      const radius=Math.max(...foot.map(v=>Math.hypot(at[0]-v.x,at[2]-v.z)));
      assert(Math.abs(radius-.055)<e);
    }
    const held=game.body.state.holding===30;
    if(trial){
      eq(interior,0,'wood at '+k);
      if(k<=362||broken&&at[1]===h)assert(onTop,'support '+k);
      if(broken&&at[1]===0)assert(bounds.max.z<z0,'clear edge '+k);
      if(broken&&at[1]===h)assert(p.every(deck.above),'unsupported pieces '+k);
    }
    const root=obstacle(mesh),inverse=m.clone().invert(),hands=['left','right'].map(role=>{
      const hand=scene.getObjectByName('hand: '+role);
      assert(hand.isSkinnedMesh&&hand.visible);
      return test(root,inverse,hand,hand.matrixWorld);
    });
    const torch=scene.getObjectByName('copies: torch metal'),matrix=new Matrix4();
    eq([torch.isInstancedMesh,torch.count],[true,1]);torch.getMatrixAt(0,matrix);
    const lamp=test(root,inverse,torch,matrix.premultiply(torch.matrixWorld));
    const gap=mm(ctx.state.hands.lowest.left-bounds.max.y);
    rows.push({k,held,broken,interior,witness:!!witness,onTop,low:mm(low-h),
      left:hands[0],right:hands[1],lamp,gap});
  }
  function finish(trial){
    eq(rows.map(q=>q.k),Array.from({length:278},(_,i)=>209+i));
    const ranges=key=>spans(rows.filter(r=>r[key]).map(r=>r.k));
    const hits=ranges('interior');
    if(trial)eq(hits,[]);else eq(hits,[[212,235]]);
    const range=key=>[ranges(key),Math.max(...rows.map(r=>r[key]))];
    const section=rows.filter(r=>r.held);
    const phases=[209,212,221,229,246,281,305,335,359,361,362,387,423,424,435,436,452,486];
    return {wood:deck.hash,trace:hash(rows),hits,supported:ranges('onTop'),
      grip:range('left'),lightHand:range('right'),torch:range('lamp'),
      heldGap:Math.min(...section.map(r=>r.gap)),heldHits:section.filter(r=>r.left).length,
      samples:rows.filter(r=>phases.includes(r.k)).map(r=>[r.k,r.low,r.interior,r.left,r.right,r.lamp,r.gap])};
  }
  return {inspect,finish};
}
export async function measure(f,hand,key,where,each=()=>{}){
  const a=monitor(),b=monitor();
  const r=await compare(f,hand,key,where,(ctx,trial,obj)=>{
    (trial?b:a).inspect(ctx,trial,obj);each(ctx,trial,obj);
  });
  const game=a.finish(false),trial=b.finish(true);
  eq(game.wood,trial.wood);
  console.log('Visit',JSON.stringify([hand,key,where,r.pair,r.prefix,r.trial.controls,r.trial.run,r.trial.title,r.trial.path]));
  for(const [s,q] of [['game',game],['trial',trial]]){
    const {hit,cue,at,retake}=r[s];
    console.log('Contact',s,JSON.stringify({retake,hit,cue,at,...q}));
  }
  return {pair:r.pair,game,trial};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,3);
  await measure(await experiment(),...args);
}
