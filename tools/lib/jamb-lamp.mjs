// R779. Inspect the two faces of the same post. Use the actual visible
// buffers, including the trim. Only the middle rows are sub-frame poses.
import assert from 'node:assert/strict';
import {Matrix3,Matrix4,Vector3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {expose} from './alms-plates.mjs';
const V=(...p)=>new Vector3(...p),eq=assert.deepStrictEqual;
export const shots={
  postN:{incoming:41796,face:41797,back:41805},
  edgeN:{inside:41798,side:41800,away:41802}
};
export const cameras={
  postN:[[25.639,1.669,36.8],[-.64,.34,1.27],.515],
  edgeN:[[26.254,1.676,36.914],[.48,.36,1.26],.558]
};
const group=(part,pts,idx,obj,tint)=>({part,piece:part,surface:part,pts,idx,obj,tint});
function section(ctx,shape){
  const objects=new Map();
  for(const f of shape.wall){
    const [name,id]=f.id.split('#'),obj=ctx.scene.getObjectByName(name);
    assert(obj.isMesh&&obj.visible&&!obj.isInstancedMesh);
    const {attributes:{position:p},index}=obj.geometry;
    if(!objects.has(name))objects.set(name,[]);
    const pts=objects.get(name);
    for(const [i,a] of f.vertices.entries()){
      const k=3*Number(id)+i;
      const q=V().fromBufferAttribute(p,index?index.getX(k):k).applyMatrix4(obj.matrixWorld);
      eq(q.toArray(),a.toArray());
      pts.push([...q.toArray(),...f.norm.toArray(),0,0]);
    }
  }
  eq(objects.size,2);
  return [...objects].map(([name,pts])=>{
    eq(pts.length,3*({office_plaster:165,lobby_plaster:172})[name]);
    return group(name,pts,pts.map((_,i)=>i),false,[.275,.248,.202]);
  });
}
export function freeze(ctx,history,shape,key,row){
  const k=shots[key][row],contact=['face','side'].includes(row);
  const b=ctx.game.body.makers[30];
  eq([ctx.phase,ctx.hand,ctx.k,b.broken,b.air],['night','left',k,false,true]);
  const o=ctx.scene.getObjectByName('copies: mugs crock');
  eq([o.isInstancedMesh,o.count,o.visible],[true,1,true]);
  const m=new Matrix4();o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);
  eq(m.clone().setPosition(0,0,0).toArray(),shape.rot.toArray());
  const drawn=V().setFromMatrixPosition(m);
  assert(drawn.distanceTo(V(b.x,b.y,b.z))<3e-6);
  const event=contact?history.events.at(-1):null;
  if(contact){
    eq([event.k,event.feature,history.events.length],[k,'rim',1]);
    assert(event.t>0&&event.t<1);
    m.setPosition(...event.at);
  }
  const {attributes:{position:p,normal:n},index}=o.geometry;
  const normal=new Matrix3().getNormalMatrix(m),pts=[];
  eq([p.count,index.count],[1568,2352]);
  for(let i=0;i<p.count;i++){
    const a=V().fromBufferAttribute(p,i).applyMatrix4(m);
    const q=V().fromBufferAttribute(n,i).applyNormalMatrix(normal);
    pts.push([...a.toArray(),...q.toArray(),0,0]);
  }
  const prop=[group('mugs',pts,Array.from(index.array),true,o.material.color.toArray())];
  const deck=section(ctx,shape);
  if(contact){
    assert(pts.some(a=>V(...a.slice(0,3)).distanceTo(V(...event.point))<1e-10));
    assert(deck.some(g=>event.wall.startsWith(g.part+'#')));
  }
  const at=V().setFromMatrixPosition(m).toArray();
  const notes={key,hand:ctx.hand,step:k,mark:contact?'contact':String(k),
    sample:contact?'solver':'instance',drawn:drawn.toArray(),at,point:event?.point??null,
    fraction:event?.t??null,prop:hash(prop),geometry:hash(deck),source:o.name,
    angles:cameras[key],vertices:pts.length,triangles:index.count/3};
  return {key,scene:{prop,deck,base:[],glove:[],notes}};
}
export async function inspection({key,scene}){
  const r=await expose(scene,key,false,cameras),c=r.notes.coverage;
  assert(c.seen>0&&c.footprint>=c.seen);
  r.notes.full=sha(r.pixels);return r;
}
