// R806. Where does picture 1791 first cut through the shelf? Run the
// installed game again. This observer supplies no inputs or corrections.
// node --max-old-space-size=3900 tools/mug-shelf.mjs
import assert from 'node:assert/strict';
import {Box3,Matrix4,Ray,Triangle,Vector3} from 'three';
import {map,hash} from './lib/listener-walk.mjs';
import {lab} from './lib/matins-room.mjs';
import {tape,replay} from './mug-relay.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a);
const shelf=map.furn.find(v=>v.id==='kettle');
eq([shelf.room,shelf.shape,shelf.h],['office','rect',.9]);
// The cap is solid across the two bays (rooms/office.py, shelf).
// Exclude touching surfaces and float32 placement noise. Also require
// an actual horizontal wood face above a penetrating ceramic vertex.
const e=.00001,{x0,x1,y0:z0,y1:z1,h}=shelf;
const inside=new Box3(V(x0+e,h-.04+e,z0+e),V(x1-e,h-e,z1-e));
const verts=(g,m)=>Array.from({length:g.attributes.position.count},
  (_,i)=>V().fromBufferAttribute(g.attributes.position,i).applyMatrix4(m));
function faces(g,p){
  const a=g.index.array,out=[];
  for(let i=0;i<a.length;i+=3)out.push(new Triangle(p[a[i]],p[a[i+1]],p[a[i+2]]));
  return out;
}
const mm=v=>Math.round(v*1e5)/100;
const path=[],frames=[];
let tops;
function inspect({serial,k,label,scene,game,api,hand}){
  if(serial!==2||k<209||k>246)return;
  eq(hand,'right');
  const broken=!!game.body.makers[30].broken;
  eq(broken,k===246);
  if(broken){
    eq(api.copyAt('N31/broken').at[1],0);
    return;
  }
  const o=scene.getObjectByName('copies: mugs crock'),m=new Matrix4();
  o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);
  assert(o.visible&&api.copyAt('N31').shown&&Math.abs(m.determinant()-1)<e);
  assert(V().setFromMatrixPosition(m).distanceTo(V(...api.copyAt('N31').at))<e);
  if(!tops){
    const wood=scene.getObjectByName('office_wood');
    assert(wood.visible);
    tops=faces(wood.geometry,verts(wood.geometry,wood.matrixWorld))
      .filter(t=>[t.a,t.b,t.c].every(p=>Math.abs(p.y-h)<e));
    assert(tops.length);
  }
  const p=verts(o.geometry,m),tri=faces(o.geometry,p);
  eq(tri.length,784);
  const crossed=tri.filter(t=>inside.intersectsTriangle(t)).length;
  const low=Math.min(...p.map(v=>v.y)),high=Math.max(...p.map(v=>v.y));
  const point=p.find(v=>inside.containsPoint(v));
  if(point){
    const up=new Ray(point,V(0,1,0)),hit=V();
    assert(tops.some(t=>up.intersectTriangle(t.a,t.b,t.c,false,hit)&&Math.abs(hit.y-h)<e));
    assert(crossed>0);
  }
  const row={k,label,foot:mm(low-h),rim:mm(high-h),crossed,witness:!!point};
  if(crossed)frames.push(k);
  if([210,212,220,221,229,245].includes(k))console.log('Shelf',JSON.stringify(row));
  path.push(row);
}
const r=await replay(await lab(),tape('left','keep','both'),inspect);
eq(r.controls,'128afc830e9cb397dc5e7b64cff0cffd2ea14886742e1f9bff2a3c0b46eeccd9');
eq(r.restart,'794027c9bc6143b015df6fefb481020b58b19ecf3bf2938e246abf091bc62ed6');
eq(path.map(row=>row.k),Array.from({length:37},(_,i)=>209+i));
eq(frames[0],212);
for(const k of [212,229])assert(path.find(v=>v.k===k).witness);
eq(path.at(-1).crossed,0);
console.log('Reproduced shelf fault',JSON.stringify({frames,trace:hash(path),events:r.pickup}));
