// R778. Inspection camera on the actual doorway cross-section or the
// office floor. Only the middle view of the top sheet is between frames;
// it uses the contact pose, not the unconstrained end or an eased blend.
import assert from 'node:assert/strict';
import {Matrix3,Matrix4,Vector3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {expose} from './alms-plates.mjs';
const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a);
export const angles={
  face:[[25.637,2.05,37.502],[-.507,-.219,1.47],.615],
  floor:[[25.075,.168,37.496],[-.66,.612,1.14],.56]
};
export const shots={rising:41796,touch:41797,back:41805,low:41834,chips:41835};
function group(part,pts,idx,obj,tint){
  eq(idx.length%3,0);assert(idx.length&&pts.length);
  return {part,piece:part,surface:part,pts,idx,obj,tint};
}
function draw(o,part,world,obj){
  const {attributes:{position:P,normal:N},index}=o.geometry;
  const normal=new Matrix3().getNormalMatrix(world),a=V(),n=V(),pts=[];
  for(let j=0;j<P.count;j++){
    a.fromBufferAttribute(P,j).applyMatrix4(world);
    n.fromBufferAttribute(N,j).applyNormalMatrix(normal);
    pts.push([a.x,a.y,a.z,n.x,n.y,n.z,0,0]);
  }
  const idx=index?Array.from(index.array):pts.map((_,i)=>i);
  return group(part,pts,idx,obj,o.material.color.toArray());
}
function lintel(ctx,shape){
  const byMesh=new Map();
  for(const f of shape.wall){
    const [name,id]=f.id.split('#');
    const obj=ctx.scene.getObjectByName(name);
    const {index,attributes:{position}}=obj.geometry;
    if(!byMesh.has(name))byMesh.set(name,[]);
    const pts=byMesh.get(name);
    // Check the installed vertices again in the frame being photographed.
    for(const [i,a] of f.vertices.entries()){
      const k=3*Number(id)+i;
      const v=V().fromBufferAttribute(position,index?index.getX(k):k).applyMatrix4(obj.matrixWorld);
      eq(v.toArray(),a.toArray());pts.push([...v.toArray(),...f.norm.toArray(),0,0]);
    }
  }
  eq(byMesh.size,2);
  return [...byMesh].map(([name,pts])=>{
    eq(pts.length,120);
    // Neutral work-light pigment for both sides of the plaster.
    return group(name,pts,pts.map((_,i)=>i),false,[.275,.248,.202]);
  });
}
export function freeze(ctx,history,shape,row){
  const k=shots[row],broken=row==='chips',key=['low','chips'].includes(row)?'floor':'face';
  eq([ctx.phase,ctx.hand,ctx.k,ctx.game.body.makers[30].broken],['night','left',k,broken]);
  const kind=broken?'mugs_broken':'mugs',o=ctx.scene.getObjectByName('copies: '+kind+' crock');
  const m=new Matrix4();o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);
  const drawn=V().setFromMatrixPosition(m),b=ctx.game.body.makers[30];
  assert(drawn.distanceTo(V(b.x,b.y,b.z))<3e-6&&Math.abs(m.determinant()-1)<1e-6);
  const event=row==='touch'?history.events.at(-1):null;
  if(row==='touch'){
    eq(event.k,k);assert(event.point&&event.t>0&&event.t<1);
    eq(m.clone().setPosition(0,0,0).toArray(),shape.rot.toArray());
    m.setPosition(...event.at);
  }
  const prop=[draw(o,kind,m,true)],base=[],deck=[];
  if(key==='face')deck.push(...lintel(ctx,shape));
  else{
    const floor=ctx.scene.getObjectByName('office_floor');
    base.push(draw(floor,'floor',floor.matrixWorld,false));
  }
  const at=V().setFromMatrixPosition(m).toArray(),p=prop[0];
  eq(p.pts.length,broken?1008:1568);
  if(event){
    assert(p.pts.some(a=>V(...a.slice(0,3)).distanceTo(V(...event.point))<1e-10));
    assert(deck.find(g=>g.part==='office_plaster'));
  }
  const notes={key:'high',hand:ctx.hand,step:k,mark:row==='touch'?'contact':String(k),
    sample:row==='touch'?'solver':'instance',drawn:drawn.toArray(),at,point:event?.point??null,
    fraction:event?.t??null,prop:hash(prop),geometry:hash([deck,base]),source:o.name,
    angles:angles[key],vertices:p.pts.length,triangles:p.idx.length/3};
  return {key,scene:{prop,deck,base,glove:[],notes}};
}
export async function inspection({key,scene}){
  const r=await expose(scene,key,false,angles);
  const {coverage:c}=r.notes;
  assert(c.seen>0&&c.footprint>=c.seen);
  r.notes.full=sha(r.pixels);
  return r;
}
