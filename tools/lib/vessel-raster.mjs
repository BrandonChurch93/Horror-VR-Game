// R710. Diagnostic projection of the actual GLB triangles, not a game
// screenshot. No geometry substitute for the pedestal or the room floor.
import ok from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Matrix4,Vector3,Vector2} from 'three';
import {decode,registry,placement,models} from './vessel-check.mjs';

const eq=ok.deepStrictEqual;
export const room=JSON.parse(read('data/rooms.json')).antiq;
export const x=44.2,z=19.3;
export async function meshes(root){
  eq(room.sha256,'167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6');
  const index=registry(root);
  async function unpack(dir,rec,broken=null){
    const obj=broken!==null,world=obj?placement(broken):new Matrix4();
    // InstancedBufferAttribute stores float32, not double.
    world.elements=world.elements.map(Math.fround);
    const scene=await decode(dir,rec),parts=[];
    scene.traverse(m=>{
      if(!m.isMesh)return;
      const g=m.geometry.clone().applyMatrix4(m.matrixWorld);
      const {position,normal,uv}=g.attributes,pts=[];
      const name=m.name.split('__'),surface=obj?name[2]:m.name.slice('antiq_'.length);
      ok(obj?['crock','print'].includes(surface):room.parts.includes(surface));
      for(let i=0;i<position.count;i++){
        const p=new Vector3().fromBufferAttribute(position,i).applyMatrix4(world);
        const n=new Vector3().fromBufferAttribute(normal,i).transformDirection(world);
        const a=new Vector2().fromBufferAttribute(uv,i);
        pts.push([p.x,p.y,p.z,n.x,n.y,n.z,a.x,a.y]);
      }
      parts.push({pts,idx:g.index.array,obj,surface,piece:obj?name[1]:surface});
    });
    return parts;
  }
  const arch=await unpack('.',room),groups=[];
  eq(arch.map(p=>p.surface).sort(),room.parts);
  // A second, independent check of the actual stand dimensions.
  const wood=arch.find(p=>p.surface==='wood');
  const near=wood.pts.filter(([a,b,c])=>Math.hypot(a-x,c-z)<.19);
  const layers=[...new Set(near.map(p=>Math.round(p[1]*1000)))].sort((a,b)=>a-b);
  eq(layers,[0,40,90,300,480,660,820,860,900]);
  for(const [layer,radius] of [[0,180],[900,160]]){
    const ring=near.filter(p=>Math.round(p[1]*1000)===layer);
    eq(Math.round(Math.max(...ring.map(([a,b,c])=>Math.hypot(a-x,c-z)))*1000),radius);
  }
  for(const [name,dir] of [['shatter','.'],['amphora',root]]){
    for(const i of [0,1]){
      const rec=index[name+(i?'_broken':'')];
      const list=await unpack(dir,rec,i);
      eq(list.reduce((n,m)=>n+m.idx.length/3,0),rec.quads*2);
      groups.push(list);
    }
  }
  eq(models.map((m,i)=>index[m].file),['props/amphora.glb','props/amphora_broken.glb']);
  return {arch,groups};
}

// Pixel-centre sampling in camera space. A clipped triangle has no
// fewer than three and no more than four vertices. Keep its attributes
// in world space; interpolate them with reciprocal depth before shading.
function clip(points,near){
  const out=[];
  for(let i=0;i<3;i++){
    const a=points[i],b=points[(i+1)%3],inside=a[2]>=near;
    if(inside)out.push(a);
    if(inside!==(b[2]>=near)){
      const t=(near-a[2])/(b[2]-a[2]);
      out.push(a.map((u,j)=>u+(b[j]-u)*t));
    }
  }
  return out;
}

// Draw the object first, then the room into the same depth buffer.
// First pass is its footprint. Second pass tells which samples the room
// actually covers. No hands, prompts, fog or assumptions about lighting.
export function raster(camera,w,h,object,arch=[],attributes=false){
  camera.updateMatrixWorld(true);
  const ortho=camera.isOrthographicCamera;
  const m=camera.matrixWorldInverse.elements,proj=camera.projectionMatrix.elements;
  const fx=proj[0]*w/2,fy=proj[5]*h/2,length=w*h;
  const depth=new Float64Array(length).fill(Infinity),ids=new Uint16Array(length);
  const attrs=attributes?new Float32Array(8*length):null;
  const materials=[null],near=camera.near;
  function view(p){
    const [a,b,c]=p;
    return [m[0]*a+m[4]*b+m[8]*c+m[12],m[1]*a+m[5]*b+m[9]*c+m[13],
      -(m[2]*a+m[6]*b+m[10]*c+m[14]),...p];
  }
  function screen(p){
    const q=ortho?1:1/p[2];
    return [w/2+fx*p[0]*q-.5,h/2-fy*p[1]*q-.5,p[2],q,p];
  }
  function stamp(a,b,c,id){
    const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])));
    const x1=Math.min(w-1,Math.floor(Math.max(a[0],b[0],c[0])));
    const y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])));
    const y1=Math.min(h-1,Math.floor(Math.max(a[1],b[1],c[1])));
    if(x1<x0||y1<y0)return;
    const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1];
    const det=ux*vy-uy*vx;
    if(Math.abs(det)<1e-13)return;
    for(let j=y0;j<=y1;j++){
      const py=j-a[1];
      for(let i=x0;i<=x1;i++){
        const px=i-a[0];
        const v=(px*vy-py*vx)/det,t=(py*ux-px*uy)/det,u=1-v-t;
        if(v<-1e-10||t<-1e-10||u<-1e-10)continue;
        const k=j*w+i,aq=u*a[3],bq=v*b[3],cq=t*c[3];
        const d=ortho?u*a[2]+v*b[2]+t*c[2]:1/(aq+bq+cq);
        if(d>=depth[k]||d>camera.far)continue;
        depth[k]=d;ids[k]=id;
        if(attrs){
          const scale=ortho?1:d;
          for(let l=0;l<8;l++)
            attrs[k*8+l]=(aq*a[4][3+l]+bq*b[4][3+l]+cq*c[4][3+l])*scale;
        }
      }
    }
  }
  function draw(list){
    for(const part of list){
      const points=part.pts.map(view),screened=points.map(p=>p[2]>=near?screen(p):null);
      const idx=part.idx,id=materials.push(part)-1;
      for(let i=0;i<idx.length;i+=3){
        const a=idx[i],b=idx[i+1],c=idx[i+2];
        const A=screened[a],B=screened[b],C=screened[c];
        if(A&&B&&C)stamp(A,B,C,id);
        else if(A||B||C){
          const q=clip([points[a],points[b],points[c]],near).map(screen);
          for(let j=2;j<q.length;j++)stamp(q[0],q[j-1],q[j],id);
        }
      }
    }
  }
  draw(object);
  const front=arch.length?ids.slice():null;
  draw(arch);
  return {w,h,depth,front,ids,attrs,materials,camera};
}

export function count({front,ids,materials}){
  const pieces={},obstacles={};let footprint=0,seen=0,paint=0;
  for(let k=0;k<ids.length;k++){
    if(!front[k])continue;
    footprint++;
    const m=materials[ids[k]];
    if(!m.obj){obstacles[m.surface]=(obstacles[m.surface]??0)+1;continue;}
    eq(ids[k],front[k]);seen++;
    if(m.surface==='print')paint++;
    pieces[m.piece]=(pieces[m.piece]??0)+1;
  }
  eq(footprint,seen+Object.values(obstacles).reduce((a,b)=>a+b,0));
  return {footprint,seen,paint,pieces,obstacles};
}
