// R799. An opening made from the vented office mesh, not a second
// animation in front of a closed cabinet. For the replay lab only.
import assert from 'node:assert/strict';
import * as T from 'three';
import {map,hash,sha,hz} from './listener-walk.mjs';
import {fit as vent,vents} from './grille-front.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const {x0,x1,y0:z,y1:rear,h}=map.furn.find(q=>q.id==='office_lockers');
eq([x0,x1,z,rear,h,hz],[20.3,22.1,39.15,39.85,1.9,60]);
const metal='office_metal',split=21.5,depth=.025,relief=.002;
export const pocket=[21.23,21.47,1.05,1.19],pull=[21.38,1.02,z];
const from=[x0+relief,split+.001],to=[split-.001,x1-relief];
export const axes=[[from[0],0,z],[to[1],0,z+depth]];
const vec=u=>V(...u.slice(0,3));
const front=([x,y,d])=>x>=x0-1e-5&&x<=x1+1e-5&&y>=-1e-5&&y<=h+1e-5&&d>=z-1e-5&&d<=z+depth+1e-5;
const area=([a,b,c])=>new T.Triangle(vec(a),vec(b),vec(c)).getArea();
function clip(p,k,cut,sign){
  const out=[];
  for(const [i,a] of p.entries()){
    const b=p[(i+1)%p.length],u=sign*(a[k]-cut),v=sign*(b[k]-cut);
    if(u>=0)out.push(a);
    if(u*v<0)out.push(a.map((q,j)=>k===j?cut:q+(b[j]-q)*u/(u-v)));
  }
  return out;
}
// Subtract a rectangle, keeping UVs and normals on each clipped edge.
// Each discarded half-plane goes to the output at most once.
function subtract(p,[l,r,b,t]){
  if(p.every(q=>q[0]<=l)||p.every(q=>q[0]>=r)||p.every(q=>q[1]<=b)||p.every(q=>q[1]>=t))return [p];
  const out=[];
  for(const [k,v,s] of [[0,l,1],[0,r,-1],[1,b,1],[1,t,-1]]){
    out.push(clip(p,k,v,-s));p=clip(p,k,v,s);
  }
  return out;
}
function builder(){
  const attrs=[],ix=[];
  function fan(p){
    if(p.length<3)return;
    const base=attrs.length;attrs.push(...p);
    for(let i=2;i<p.length;i++)if(area([p[0],p[i-1],p[i]])>1e-12)ix.push(base,base+i-1,base+i);
  }
  function quad(pts,n){
    const [a,b,c]=pts.map(vec);
    if(b.sub(a).cross(c.sub(a)).dot(V(...n))<0)pts.reverse();
    fan(pts.map(([x,y,d])=>[x,y,d,...n,n[0]?d-z:x-x0,n[1]?d-z:y,0,0]));
  }
  function finish(){
    const g=new T.BufferGeometry();
    for(const [key,j,n] of [['position',0,3],['normal',3,3],['uv',6,2],['uv1',8,2]])
      g.setAttribute(key,new T.Float32BufferAttribute(attrs.flatMap(a=>a.slice(j,j+n)),n));
    g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();return g;
  }
  return {fan,quad,finish};
}
function edges(b,i){
  // Close both cut stiles down the stepped front. The original foot
  // has two skins at the same depth. Do not invent a projecting sill.
  const l=from[i],r=to[i],back=z+.018;
  for(const [x,s] of [[l,-1],[r,1]])for(const [lo,hi,d] of [[.1,1.28,.014],[1.28,1.826,.004],[1.826,h-relief,.014]])
    b.quad([[x,lo,z+d],[x,hi,z+d],[x,hi,back],[x,lo,back]],[s,0,0]);
  b.quad([[l,h-relief,z+.014],[r,h-relief,z+.014],[r,h-relief,back],[l,h-relief,back]],[0,1,0]);
}
function returns(b){
  const [l,r,low,high]=pocket,F=z+.004,B=z+.018;
  for(const [x,s] of [[l,1],[r,-1]])b.quad([[x,low,F],[x,high,F],[x,high,B],[x,low,B]],[s,0,0]);
  b.quad([[l,high,F],[r,high,F],[r,high,B],[l,high,B]],[0,-1,0]);
  // The sill follows the actual 4 mm bevel of the central pull plate.
  const points=[[l,F],[21.355,F],[21.373,z],[21.387,z],[21.405,F],[r,F]];
  for(let i=1;i<points.length;i++){
    const [a,u]=points[i-1],[c,v]=points[i];
    b.quad([[a,low,u],[c,low,v],[c,low,B],[a,low,B]],[0,1,0]);
  }
}
function cut(g,slot){
  const {position:p,normal:n,uv:u,uv1:v}=g.attributes,body=builder(),leaves=[builder(),builder()];
  const point=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),u.getX(i),u.getY(i),v.getX(i),v.getY(i)];
  const picked=[];
  for(let k=0;k<g.index.count;k+=3){
    const a=[0,1,2].map(j=>point(g.index.getX(k+j)));
    if(!a.every(front)){body.fan(a);continue;}
    picked.push(k/3);
    for(const [i,b] of leaves.entries()){
      let poly=clip(clip(a,0,from[i],1),0,to[i],-1);
      if(poly.length<3)continue;
      poly=clip(clip(poly,1,relief,1),1,h-relief,-1);
      for(const q of slot&&!i?subtract(poly,pocket):[poly])b.fan(q);
    }
  }
  eq([g.index.count/3,picked.length],[1294,819]);
  for(const [i,b] of leaves.entries())edges(b,i);
  if(slot)returns(leaves[0]);
  // Lap the 2 mm meeting seam on its room side, leaving the 12 mm
  // divider between vents intact. The lap belongs to the long leaf.
  const l=split-.004,r=split+.004,f=z+.001,t=z+.003,b=leaves[0];
  for(const [d,s] of [[f,-1],[t,1]])b.quad([[l,.10,d],[r,.10,d],[r,h-relief,d],[l,h-relief,d]],[0,0,s]);
  for(const [x,s] of [[l,-1],[r,1]])b.quad([[x,.10,f],[x,.10,t],[x,h-relief,t],[x,h-relief,f]],[s,0,0]);
  for(const [y,s] of [[.10,-1],[h-relief,1]])b.quad([[l,y,f],[r,y,f],[r,y,t],[l,y,t]],[0,s,0]);
  // Weld the lap to its stile rather than leave a floating strip.
  for(const [a,c,d] of [[.1,1.28,.014],[1.28,1.826,.004],[1.826,h-relief,.014]])
    for(const [x,s] of [[l,-1],[to[0],1]])b.quad([[x,a,t],[x,c,t],[x,c,z+d],[x,a,z+d]],[s,0,0]);
  // The old shell was one-sided on the outside. Line its sides,
  // back and roof, never the opening. The office already has a floor.
  const face=z+.014;
  for(const [x,s] of [[x0,1],[x1,-1]])body.quad([[x,0,face],[x,h,face],[x,h,rear],[x,0,rear]],[s,0,0]);
  body.quad([[x0,0,rear],[x1,0,rear],[x1,h,rear],[x0,h,rear]],[0,0,-1]);
  body.quad([[x0,h,face],[x1,h,face],[x1,h,rear],[x0,h,rear]],[0,-1,0]);
  const fixed=body.finish(),sheets=leaves.map(b=>b.finish());
  const counts=[fixed,...sheets].map(g=>g.index.count/3);
  const stamp=hash([picked,...[fixed,...sheets].map(g=>[sha(g.attributes.position.array),sha(g.index.array)])]);
  for(let j=0;j<fixed.index.count;j+=3)
    assert(![0,1,2].every(i=>front(V().fromBufferAttribute(fixed.attributes.position,fixed.index.getX(j+i)).toArray())));
  return {fixed,sheets,proof:{removed:picked.length,counts,stamp,axes,slot:slot?pocket:null}};
}
export function angle(step){
  const u=T.MathUtils.clamp(step/12,0,1);
  return Math.PI/2*u*u*(3-2*u);
}
export function breach(ctx){
  if(ctx.phase!=='caught')return false;
  const b=ctx.game.body.state;
  return b.phase==='hidden'&&ctx.game.body.hides[b.hidden]?.code==='H22'&&ctx.game.caught().who==='listener';
}
export function mount(pool,{slot=true}={}){
  const insert=vent(pool),{mesh,proof:ventsProof}=insert,original=mesh.geometry;
  const pivots=[],doors=[],old=[...mesh.children];
  let rig;
  function restore(){
    for(const q of pivots)mesh.remove(q);
    if(rig)for(const g of [rig.fixed,...rig.sheets])g.dispose();
    mesh.geometry=original;insert.restore();eq(mesh.children,old);
  }
  try{
    rig=cut(original,slot);mesh.geometry=rig.fixed;
    for(const [i,g] of rig.sheets.entries()){
      const pivot=new T.Group(),door=new T.Mesh(g,mesh.material);
      pivot.position.set(...axes[i]);door.position.copy(pivot.position).negate();
      door.name=metal;pivot.name=i?'H22 east hinge':'H22 west and centre hinge';
      mesh.add(pivot);pivot.add(door);pivots.push(pivot);doors.push(door);
    }
    let current;
    function set(a){
      assert(a>=0&&a<=Math.PI/2);
      if(current!==a){
        for(const p of pivots)p.rotation.y=a;
        mesh.updateWorldMatrix(true,true);current=a;
      }
      return a;
    }
    const drive=ctx=>set(breach(ctx)?angle(ctx.elapsed):0);
    const hit=(x,y,dir)=>{
      const ray=new T.Raycaster(V(x,y,z+(dir>0?-.04:.06)),V(0,0,dir),0,.105);
      return ray.intersectObject(mesh,true)[0];
    };
    set(0);
    let probes=0;
    for(const d of [-1,1]){
      for(const [a,b] of vents){
        for(const x of [20.6,21.2,21.8]){assert(!hit(x,(a+b)/2,d));probes++;}
        for(const x of [20.9,21.5]){assert(hit(x,(a+b)/2,d));probes++;}
      }
      for(const x of [21.25,21.38,21.45]){
        eq(!hit(x,1.12,d),slot);assert(hit(x,1.02,d));probes+=2;
      }
    }
    const grip=hit(...pull.slice(0,2),1);
    assert(grip.object===doors[0]&&grip.point.distanceTo(V(...pull))<.000005);
    set(angle(12));
    for(const x of [20.6,21.2,21.38,21.5,21.8])for(const y of [.04,.30,1.02,1.67,1.87])
      for(const d of [-1,1]){assert(!hit(x,y,d));probes++;}
    set(0);
    // This control only enters the diagnostic reader. Never add it to
    // the room, even for one pose, or retain it after the test.
    const control=new T.Mesh(original,mesh.material);control.name=metal;
    return {doors,mesh,control,drive,set,restore,proof:{...rig.proof,probes,ventsProof}};
  }catch(e){restore();throw e;}
}
