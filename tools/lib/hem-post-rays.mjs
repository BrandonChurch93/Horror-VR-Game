// R428: the two eye buffers are side by side, not a pair of centred cameras.
// Test the surface facing each real pixel, never the centre of a buried box.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {Box3, Matrix4, Ray, Vector3} from 'three';
import sharp from 'sharp';

export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const close=(a,b,t=1e-5)=>Math.abs(a-b)<t;
const matrix=a=>new Matrix4().fromArray(a);
const point=(...p)=>new Vector3(...p);
const unit=new Box3(point(-.5,-.5,-.5),point(.5,.5,.5));
const size=box=>box.getSize(point()).toArray();

// A transformed axis-aligned unit cube, or a suppressed instance. Reject a
// rotated box: enclosing it in an AABB could invent an obstruction.
function solid(m,expected){
  const a=m.elements;
  if(a[0]===0&&a[5]===0&&a[10]===0)return null;
  for(const i of [1,2,3,4,6,7,8,9,11])assert(close(a[i],0));
  assert.equal(a[15],1);
  const box=unit.clone().applyMatrix4(m);
  assert(size(box).every((v,i)=>close(v,expected[i])));
  return box;
}

export function frame(row){
  const at=i=>matrix(row.boxes).multiply(matrix(row.matrices[i]));
  const shape=[.06,1.9,.06],west=solid(at(0),shape),east=solid(at(1),shape);
  const top=solid(at(2),[.86,.06,.06]);
  const grip=row.drawn==='H19'&&row.mode==='in'&&row.handle?
    solid(matrix(row.handle),[.035,.24,.035]):null;
  if(grip)assert(grip.getCenter(point()).distanceTo(point(...row.bar))<1e-6);
  return {grip,posts:{west,east,top}};
}

export async function pixels(folder,row){
  if(!row.file)return null;
  assert(/^[a-z0-9-]+$/i.test(row.key));
  assert(['.png','.webp'].includes(row.file.slice(row.key.length))&&row.file.startsWith(row.key));
  const bytes=readFileSync(folder+'/'+row.file);
  assert.equal(sha(bytes),row.hash);
  const {data,info}=await sharp(bytes).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[...row.size,3]);
  const hash=sha(data);
  if(row.rgb)assert.equal(hash,row.rgb);
  return {data,hash,black:!data.some(Boolean),w:info.width,h:info.height};
}

// Classify an entirely rearward grip before division by w. The camera turns
// away during entry; the first walkable frame after exit can face the room.
// Negative depths are *not* an occlusion result. Any straddling box still
// has to fail the clip guard, never to be silently skipped.
export function depth(eye,box){
  const local=box.clone().applyMatrix4(matrix(eye.view));
  return [-local.max.z,-local.min.z];
}
function bounds(box,project,w,h){
  const b=new Box3();
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
    const p=point(x,y,z).applyMatrix4(project);
    assert(p.z>=-1&&p.z<=1,'near/far clip: do not count as a clear handle');
    b.expandByPoint(point((1+p.x)*w/2,(1-p.y)*h/2,0));
  }
  return [b.min.x,b.min.y,b.max.x,b.max.y];
}

// The second image (if present) must be the same eye and pose, checked by
// the caller. A changed pixel is not necessarily a pixel of the handle.
export function measure(eye,grip,posts,picture,control){
  const [ox,oy,w,h]=eye.viewport;
  assert(eye.boxes&&eye.bar&&oy===0&&picture.h===h&&picture.w===2*w&&(ox===0||ox===w));
  const view=matrix(eye.view),transform=matrix(eye.lens).multiply(view);
  assert(depth(eye,grip)[0]>0,'grip behind or across eye plane');
  const origin=point().setFromMatrixPosition(view.clone().invert());
  const world=transform.clone().invert(),ray=new Ray(origin),near=point(),test=point();
  assert(!grip.containsPoint(origin));
  const rect=bounds(grip,transform,w,h),[x0,y0,x1,y1]=rect;
  const allIn=x0>=0&&x1<=w&&y0>=0&&y1<=h;
  const names=Object.entries(posts).filter(([,box])=>box);
  const totals=()=>({samples:0,west:0,east:0,top:0,blocked:0,amber:0,mint:0,changed:0,
    newAmber:0,nonblack:0,greenest:0,greenestEast:0,brightNeutral:0});
  const all=totals(),upper=totals();
  const upperY=grip.max.y-size(grip)[1]/4;
  const first=point();
  for(let y=Math.max(0,Math.floor(y0));y<Math.min(h,Math.ceil(y1));y++){
    for(let x=Math.max(0,Math.floor(x0));x<Math.min(w,Math.ceil(x1));x++){
      ray.direction.set(2*(x+.5)/w-1,1-2*(y+.5)/h,0).applyMatrix4(world).sub(origin).normalize();
      if(!ray.intersectBox(grip,near))continue;
      const k=3*(y*picture.w+ox+x),r=picture.data[k],g=picture.data[k+1],b=picture.data[k+2];
      const distance=origin.distanceTo(near);
      const blocked=names.filter(([,box])=>ray.intersectBox(box,test)&&origin.distanceTo(test)+1e-6<distance);
      for(const m of near.y>=upperY?[all,upper]:[all]){
        m.samples++;
        for(const [key] of blocked)m[key]++;
        if(blocked.length)m.blocked++;
        // Same strong colour counts as curtain-view-check. Not a silhouette
        // mask: highlights and the hand change the actual rendered image.
        const changed=control&&(r!==control.data[k]||g!==control.data[k+1]||b!==control.data[k+2]);
        if(r>=210&&g>=160&&b<=130&&r-b>=100&&g-b>=60){m.amber++;if(changed)m.newAmber++;}
        if(g>=220&&r<=180&&b>=120&&g-r>=60)m.mint++;
        if(changed)m.changed++;
        if(r||g||b)m.nonblack++;
        if(g>r&&g>b){m.greenest++;if(blocked.some(([key])=>key==='east'))m.greenestEast++;}
        if(Math.min(r,g,b)>=128&&Math.max(r,g,b)-Math.min(r,g,b)<=32)m.brightNeutral++;
      }
    }
  }
  const centre=grip.getCenter(point());
  ray.direction.copy(centre).sub(origin).normalize();
  assert(ray.intersectBox(grip,first));
  const middle=names.filter(([,box])=>ray.intersectBox(box,test)&&origin.distanceTo(test)+1e-6<origin.distanceTo(first)).map(([side])=>side);
  return {origin:origin.toArray(),rect,allIn,middle,all,upper};
}
