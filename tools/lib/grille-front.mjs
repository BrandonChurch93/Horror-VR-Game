// R798. Removable vent bank for the *test scene* only. Replace the strip
// of shallow grooves in the exported office. Keep the original surround,
// base, all three low sets of louvres, pull plates and other furniture.
// Neither a stencil nor back-face culling cuts the new openings.
import assert from 'node:assert/strict';
import * as T from 'three';
import {map,hash,sha} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const {x0,x1,y0:z,h}=map.furn.find(f=>f.id==='office_lockers');
eq([x0,x1,z,h],[20.3,22.1,39.15,1.9]);
const a=1.28,b=1.826,front=z+.004,back=z+.018;
export const lower={edge:.38,soft:.02};
export const vents=[[1.326,1.48],[1.494,1.59],[1.604,1.706],[1.72,1.79]];
const close=(x,y)=>Math.abs(x-y)<.000005;
const xyz=([x,y,z])=>new T.Vector3(x,y,z);

// Intersect the original triangles in attribute space. The two cuts
// are through flat sections, not through a sill, bevel or pull plate.
function clip(v,y,sign){
  const p=[];
  for(const [k,u] of v.entries()){
    const next=v[(k+1)%v.length],inA=sign*(u[1]-y)>=0,inB=sign*(next[1]-y)>=0;
    if(inA)p.push(u);
    if(inA!==inB){
      const t=(y-u[1])/(next[1]-u[1]);
      p.push(u.map((value,i)=>i===1?y:value+t*(next[i]-value)));
    }
  }
  return p;
}
function punched(g,post){
  const {position:p,normal:n,uv:u,uv1:v}=g.attributes;
  eq([g.index.count,p.count,g.groups.length],[4356,2904,0]);
  eq(sha(g.index.array),'13a7b64f8d430767649ea50495d9a6cb5c961c8725047ffd67ba448c6ce7c275');
  eq(sha(p.array),'d7a0ae9356f35b343e6412b80e06aa53ee64c4d15c6c7dfcc0c2c008a31a4327');
  const out=[],indices=[],original=[],retained=[];
  const point=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),
    u.getX(i),u.getY(i),v.getX(i),v.getY(i)];
  function fan(poly){
    if(poly.length<3)return;
    const i=out.length;out.push(...poly);
    for(let j=2;j<poly.length;j++)indices.push(i,i+j-1,i+j);
  }
  for(let i=0;i<g.index.count;i+=3){
    const tri=[0,1,2].map(j=>point(g.index.getX(i+j)));
    if(!tri.every(([x,y,d])=>x>=x0-1e-5&&x<=x1+1e-5&&y>=-1e-5&&y<=h+1e-5&&
      d>=z-1e-5&&d<=z+.02501)){fan(tri);continue;}
    original.push(tri.map(xyz));
    if(tri.every(q=>q[1]<=a)||tri.every(q=>q[1]>=b)){
      fan(tri);retained.push(tri);continue;
    }
    fan(clip(tri,a,-1));fan(clip(tri,b,1));
  }
  eq([original.length,hash(original)],[977,'533227fbaaba6ae985ba1ba17608381ebe8bb1785876b7b3706e0d46f7644526']);
  // The solid pull at the exact place the player takes it survives.
  assert(retained.some(t=>t.every(([x,y,d])=>x>21.35&&x<21.41&&y>.94&&y<1.1&&close(d,z))));
  const start=indices.length;
  // Two skins and precisely four inward returns per hole. Emit only
  // exposed faces: no overlapping box ends or double-sided material.
  const xs=[x0,x0+.04,20.9-post/2,20.9+post/2,21.5-post/2,21.5+post/2,x1-.04,x1];
  const ys=[a,...vents.flat(),b];
  const solid=(i,j)=>i>=0&&i<xs.length-1&&j>=0&&j<ys.length-1&&!(i%2&&j%2);
  function quad(coords,dir){
    const [A,B,C]=coords.map(xyz),N=xyz(dir);
    if(B.sub(A).cross(C.sub(A)).dot(N)<0)coords.reverse();
    // New metal has local UVs only. Do not reuse the room's light
    // bake across changed topology; a new unwrap and bake are owed.
    fan(coords.map(([x,y,d])=>[x,y,d,...dir,dir[0]?d-z:x-x0,dir[1]?d-z:y,0,0]));
  }
  function plane(l,r,t,w,d,sign){
    quad([[l,t,d],[r,t,d],[r,w,d],[l,w,d]],[0,0,sign]);
  }
  for(let i=0;i+1<xs.length;i++)for(let j=0;j+1<ys.length;j++){
    if(!solid(i,j))continue;
    const l=xs[i],r=xs[i+1],t=ys[j],w=ys[j+1];
    plane(l,r,t,w,front,-1);plane(l,r,t,w,back,1);
    for(const s of [-1,1]){
      const x=s<0?l:r,y=s<0?t:w;
      if(!solid(i+s,j))quad([[x,t,front],[x,w,front],[x,w,back],[x,t,back]],[s,0,0]);
      if(!solid(i,j+s))quad([[l,y,front],[r,y,front],[r,y,back],[l,y,back]],[0,s,0]);
    }
  }
  const end=indices.length;
  // The old front only had a room side. Give both remaining pieces
  // real inside faces so a lowered surround cannot see through them.
  plane(x0,x1,0,.10,z+.025,1);plane(x0,x1,.10,a,back,1);plane(x0,x1,b,h,back,1);
  const geometry=new T.BufferGeometry();
  for(const [key,i,count] of [['position',0,3],['normal',3,3],['uv',6,2],['uv1',8,2]])
    geometry.setAttribute(key,new T.Float32BufferAttribute(out.flatMap(v=>v.slice(i,i+count)),count));
  geometry.setIndex(indices);geometry.computeBoundingBox();geometry.computeBoundingSphere();
  // Each geometric edge of the cassette must have one reverse mate,
  // including the silhouettes of all twelve openings.
  const verts=geometry.attributes.position,mates=new Map();
  const at=i=>new T.Vector3().fromBufferAttribute(verts,indices[i]);
  for(let k=start;k<end;k+=3){
    const tri=[at(k),at(k+1),at(k+2)];
    const normal=new T.Triangle(...tri).getNormal(new T.Vector3());
    const alignment=normal.dot(new T.Vector3().fromBufferAttribute(geometry.attributes.normal,indices[k]));
    assert(Math.abs(1-alignment)<1e-12);
    for(let j=0;j<3;j++){
      const v=tri[j].toArray()+'|'+tri[(j+1)%3].toArray();assert(!mates.has(v));mates.set(v,true);
    }
  }
  for(const edge of mates.keys())assert(mates.has(edge.split('|').reverse().join('|')));
  return {geometry,xs,ys,proof:{post,thickness:+(back-front).toFixed(6),before:g.index.count/3,
    after:indices.length/3,insert:(end-start)/3,edges:mates.size/2,mesh:hash([sha(verts.array),sha(geometry.index.array)])}};
}
// Raycast the actual assembled front from either side, including the
// untouched office metal. Check through each aperture and beside each
// lip, plus shallow rays that go through the front but hit a return.
function check(mesh,xs,ys){
  mesh.updateWorldMatrix(true,false);
  assert(mesh.matrixWorld.equals(new T.Matrix4()));
  let clear=0,stopped=0;
  function test(x,y,side,open,dx=0,dy=0){
    const start=side===1?front:back,dir=new T.Vector3(dx,dy,side).normalize();
    const ray=new T.Raycaster(new T.Vector3(x,y,start).addScaledVector(dir,-.035),dir,0,.092);
    const hit=ray.intersectObject(mesh,false)[0];
    eq(!hit,open,[x,y,side,open,dx,dy].join('/'));
    if(open)clear++;else stopped++;
  }
  for(const s of [1,-1]){
    for(let i=0;i+1<xs.length;i++)for(let j=0;j+1<ys.length;j++){
      const x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2,open=!!(i%2&&j%2);
      test(x,y,s,open);
      if(!open)continue;
      for(const sign of [-1,1]){
        const X=xs[i+(sign>0)],Y=ys[j+(sign>0)];
        test(X-sign*.002,y,s,true);test(X+sign*.002,y,s,false);
        test(x,Y-sign*.002,s,true);test(x,Y+sign*.002,s,false);
        test(X-sign*.002,y,s,false,.5*sign);test(x,Y-sign*.002,s,false,0,.5*sign);
      }
    }
    for(const y of [.18,.82,1.02,1.17,1.27,1.835,1.87])test(21.38,y,s,false);
  }
  eq([clear,stopped],[120,308]);return {clear,stopped};
}
export function fit(f,post=.012){
  assert([.012,.08].includes(post));
  const mesh=f.pool.room.group.getObjectByName('office_metal');
  const g=mesh.geometry,prior=hash(XR.hide.under);
  eq([mesh.material.side,mesh.material.transparent,XR.hide.under.H22],[T.FrontSide,false,undefined]);
  const {geometry,xs,ys,proof}=punched(g,post);
  function restore(){
    mesh.geometry=g;delete XR.hide.under.H22;geometry.dispose();
    eq(hash(XR.hide.under),prior);eq(mesh.geometry,g);
  }
  mesh.geometry=geometry;
  try{
    const rays=check(mesh,xs,ys);
    XR.hide.under.H22={...lower};
    return {mesh,proof:{...proof,...rays},restore};
  }catch(e){restore();throw e;}
}
