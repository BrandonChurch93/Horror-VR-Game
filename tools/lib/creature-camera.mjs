// QA 12. Actor-only pinhole masks and plain-light orthographic inspection.
// This does NOT reproduce the light, depth buffer or AA of a game screenshot.
import assert from 'node:assert/strict';
import {OrthographicCamera,PerspectiveCamera,Raycaster,Vector2,Vector3} from 'three';
import {sha} from './catch-routes.mjs';
import {round} from './creature-geometry.mjs';

const xRange=vs=>[Math.min(...vs.map(v=>v.x)),Math.max(...vs.map(v=>v.x))];
const yRange=vs=>[Math.min(...vs.map(v=>v.y)),Math.max(...vs.map(v=>v.y))];
const transform=(v,m)=>v.clone().applyMatrix4(m);
const eps=2e-7;
const rad=d=>d*Math.PI/180;
const hex=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16));
const sun=new Vector3(-.6,.8,.55).normalize();
const rim=new Vector3(.65,.38,-.6).normalize();
function light(n,c){
  const k=.56+.56*Math.max(0,n.dot(sun))+.28*Math.max(0,n.dot(rim));
  return c.map(v=>Math.min(255,Math.round(v*k)));
}
const roundUp=v=>Math.ceil(v-.5);

// The raster below clips triangles. Do not infer that a whole part is
// in frame from the bounds of only the vertices that survived clipping.
// Count a shared corner once, even on a box with separate face normals.
function framing(values,cam){
  const unique=new Map(values.map(p=>[p.toArray().join(','),p]));
  const result={points:unique.size,near:0,far:0,edge:0,inside:0};
  for(const point of unique.values()){
    const p=transform(point,cam.matrixWorldInverse);
    if(-p.z<cam.near){result.near++;continue;}
    if(-p.z>cam.far){result.far++;continue;}
    const q=transform(p,cam.projectionMatrix);
    assert(Number.isFinite(q.x)&&Number.isFinite(q.y)&&Math.abs(q.z)<=1+eps);
    result[Math.max(Math.abs(q.x),Math.abs(q.y))>1?'edge':'inside']++;
  }
  return result;
}

// Clip in eye space before dividing by W. Only near/far can change the
// winding across the camera. The four image edges bound the sample loops.
function clip(poly,z,less){
  const result=[];
  for(let k=0;k<poly.length;k++){
    const a=poly[k],b=poly[(k+1)%poly.length];
    const inside=p=>less?p.z<=z:p.z>=z;
    if(inside(a))result.push(a);
    if(inside(a)!==inside(b))result.push(a.clone().lerp(b,(z-a.z)/(b.z-a.z)));
  }
  return result;
}
// When looking for a lost surface one micron in front of the eye a
// triangle can project millions of pixels past the image. Bound the
// polygon *before* dividing by w. This leaves the sample positions and
// depth tolerance unchanged, including the pixels at the four corners.
function sides(poly,m){
  for(const axis of [0,1])for(const sign of [-1,1]){
    if(!poly.length)return poly;
    const d=p=>(m[3]+sign*m[axis])*p.x+(m[7]+sign*m[axis+4])*p.y+
      (m[11]+sign*m[axis+8])*p.z+m[15]+sign*m[axis+12];
    const result=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],u=d(a),v=d(b);
      if(u>=0)result.push(a);
      if((u<0)!==(v<0))result.push(a.clone().lerp(b,u/(u-v)));
    }
    poly=result;
  }
  return poly;
}
function raster(parts,cam,width,height,accent=[],mask=false,bound=false){
  const size=width*height;
  const depth=new Float64Array(size).fill(Infinity),front=new Int8Array(size).fill(-1);
  const cover=new Uint16Array(size),rgb=Buffer.alloc(size*3);
  assert(parts.length<16);
  rgb.fill(Buffer.from(mask?[25,33,40]:[61,72,81]));
  const screen=p=>{
    const q=transform(p,cam.projectionMatrix);
    q.x=(1+q.x)*width/2;q.y=(1-q.y)*height/2;
    return q;
  };
  const bounds={};
  function triangle(a,b,c,tint,label){
    const dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y;
    const area=dx*ey-dy*ex;
    if(area>=-1e-12)return; // FrontSide. Screen Y points down.
    const x0=Math.max(0,roundUp(Math.min(a.x,b.x,c.x)));
    const y0=Math.max(0,roundUp(Math.min(a.y,b.y,c.y)));
    const x1=Math.min(width-1,Math.floor(Math.max(a.x,b.x,c.x)-.5));
    const y1=Math.min(height-1,Math.floor(Math.max(a.y,b.y,c.y)-.5));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const px=x+.5-a.x,py=y+.5-a.y;
      const u=(px*ey-py*ex)/area,v=(dx*py-dy*px)/area;
      if(u< -1e-12||v< -1e-12||u+v>1+1e-12)continue;
      const i=y*width+x,z=a.z+u*(b.z-a.z)+v*(c.z-a.z);
      cover[i]|=1<<label;
      if(z>=depth[i])continue;
      depth[i]=z;front[i]=label;
      rgb[3*i]=tint[0];rgb[3*i+1]=tint[1];rgb[3*i+2]=tint[2];
    }
  }
  for(const [id,part] of parts.entries()){
    const {pts,vertices,tri,name}=part;
    const eyes=[],base=hex(accent.includes(name)?'f3ae4b':part.color);
    const ids=vertices.map(j=>eyes[j]=transform(pts[j],cam.matrixWorldInverse));
    const usable=ids.filter(p=>-p.z>=cam.near&&-p.z<=cam.far),dots=usable.map(screen);
    // Extrema here are projections of retained vertices, NOT the mask.
    bounds[name]=dots.length?[...xRange(dots),...yRange(dots)]:null;
    for(const [i,j,k] of tri){
      const [a,b,c]=[eyes[i],eyes[j],eyes[k]];
      const norm=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      const kept=clip(clip([a,b,c],-cam.near,true),-cam.far,false);
      const poly=(bound?sides(kept,cam.projectionMatrix.elements):kept).map(screen);
      const tint=light(norm,base);
      for(let q=1;q<poly.length-1;q++)triangle(poly[0],poly[q],poly[q+1],tint,id);
    }
  }
  return {front,cover,depth,bounds,rgb,width,height};
}

// Verify independently with Three's triangle ray tests. Compare *all*
// covered parts as well as the first hit, including the joined skin.
function rays(a,cam,{front,cover,depth,width:w,height:h},witness,approach=false){
  const ray=new Raycaster(),sample=new Set(witness);
  for(let y=15;y<h;y+=30)for(let x=16;x<w;x+=32)sample.add(y*w+x);
  // A run past the lens can leave only one part in view. Instead of
  // assuming the sparse grid must include a layered pixel, find one in
  // the complete mask and independently intersect it if it exists.
  // The approach test separately requires the head itself to be visible.
  let first=-1,layer=-1;
  if(approach){
    first=cover.findIndex(v=>v!==0);
    layer=cover.findIndex(v=>(v&(v-1))!==0);
    if(first>=0)sample.add(first);
    if(layer>=0)sample.add(layer);
  }
  let fg=0,overlap=0;
  for(const n of sample){
    const x=n%w,y=Math.floor(n/w);
    ray.setFromCamera(new Vector2(2*(x+.5)/w-1,1-2*(y+.5)/h),cam);
    const hits=ray.intersectObjects(a.meshes,false)
      .map(hit=>({point:transform(hit.point,cam.matrixWorldInverse),id:a.meshIds.get(hit.object)[hit.face.a]}))
      .filter(hit=>-hit.point.z>=cam.near&&-hit.point.z<=cam.far);
    const want=hits.reduce((s,h)=>s|(1<<h.id),0);
    const label='ray '+x+','+y;
    assert.equal(cover[n],want,label+' coverage');
    assert.equal(front[n],hits[0]?.id??-1,label+' nearest');
    if(hits.length){
      const expected=transform(hits[0].point,cam.projectionMatrix).z;
      assert(Math.abs(expected-depth[n])<eps,label+' depth '+depth[n]+' vs '+expected);
      fg++;
    }
    if(want&(want-1))overlap++;
  }
  if(approach){
    assert.equal(fg>0,first>=0);
    assert.equal(overlap>0,layer>=0);
  }else assert(fg>0&&overlap>0);
  return {samples:sample.size,fg,overlap};
}

export function cameraView(a,f){
  const {camera,view,near,bounds,minDepth,clipped,head}=f.pose;
  const cam=new PerspectiveCamera();
  cam.matrixAutoUpdate=false;
  cam.matrix.fromArray(camera);cam.updateMatrixWorld(true);
  // WebXRManager.updateCamera in r187 inverts the submitted world matrix
  // directly. Camera.updateMatrixWorld instead removes scale, including
  // tiny Float32 round-off. The ray unprojects with the unmodified matrix,
  // so match XR's inverse rather than widening the depth tolerance.
  if(f.xr)cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  cam.projectionMatrix.fromArray(view);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.near=near;cam.far=view[14]/(view[10]+1);
  assert(Math.abs(view[14]/(view[10]-1)-near)<eps&&cam.far>cam.near);
  assert(new Vector3().setFromMatrixPosition(a.r.head.matrixWorld).distanceTo(new Vector3(...head))<eps);
  const w=f.width,h=f.height,parts=a.geometry();
  const verts=parts.find(p=>p.name==='head').values.map(p=>-transform(p,cam.matrixWorldInverse).z);
  assert(Math.abs(Math.min(...verts)-minDepth)<eps);
  assert.equal(verts.filter(d=>d<near).length,clipped);
  const draw=raster(parts,cam,w,h,[],true);
  const [x0,x1,y0,y1]=draw.bounds.head;
  [x0/w,y0/h,x1/w,y1/h].forEach((n,j)=>assert(Math.abs(n-bounds[j])<eps));
  const stats=parts.map(({name,values})=>({name,framing:framing(values,cam),projected:0,visible:0,behind:{},
    span:draw.bounds[name]?.map(round)??null}));
  const sample=new Map();
  for(let n=0;n<draw.front.length;n++){
    const win=draw.front[n];
    if(win<0){assert(!draw.cover[n]);continue;}
    stats[win].visible++;
    let bits=draw.cover[n];
    assert(bits&(1<<win));
    while(bits){
      const j=31-Math.clz32(bits&-bits);
      bits&=bits-1;stats[j].projected++;
      const key=j+':'+win;
      if(!sample.has(key))sample.set(key,n);
      if(j===win)continue;
      const cover=stats[j].behind,other=parts[win].name;
      cover[other]=(cover[other]??0)+1;
    }
  }
  for(const p of stats)assert.equal(p.visible+Object.values(p.behind).reduce((l,k)=>l+k,0),p.projected);
  const check=rays(a,cam,draw,sample.values());
  const targets=[['hands 0','hands 1'],['jaw'],['ear 0','ear 1']][a.i];
  const select=parts.reduce((v,p,k)=>targets.includes(p.name)?v|(1<<k):v,0);
  const marked=Buffer.from(draw.rgb),area={front:0,behind:0},blockers={};
  let left=w,top=h,right=-1,bottom=-1;
  for(let n=0;n<draw.cover.length;n++){
    if(!(draw.cover[n]&select))continue;
    // Union of the targets, not a sum: one ear may cover another.
    const seen=Boolean(select&(1<<draw.front[n]));
    area[seen?'front':'behind']++;
    if(!seen){
      const other=parts[draw.front[n]].name;
      blockers[other]=(blockers[other]??0)+1;
    }
    marked.set(seen?[95,226,203]:[251,169,68],n*3);
    const x=n%w,y=Math.floor(n/w);
    left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
  }
  const extent=right<0?null:[left,top,right,bottom];
  assert.equal(Object.values(blockers).reduce((x,y)=>x+y,0),area.behind);
  return {marked,front:draw.front,data:{check,stats,targets,area,blockers,extent,mask:sha(draw.front),rgb:sha(draw.rgb),marked:sha(marked)}};
}

// R475. Count only surfaces along actual in-frame rays, never points
// behind the viewer. Both passes use the recorded projection. The second
// pass changes only the CPU clipping threshold, not the player's lens.
export function nearLoss(a,lens,xr=false,approach=false,observe){
  const {camera,view,near,viewport:[x,y,w,h]}=lens,cam=new PerspectiveCamera();
  // A submitted eye has its own projection. Coordinates, mask and
  // witnesses below are local to that viewport, even in the right eye.
  assert((x===0||xr&&x===w)&&y===0&&near>1e-6&&Math.abs(view[14]/(view[10]-1)-near)<eps);
  cam.matrixAutoUpdate=false;cam.matrix.fromArray(camera);cam.updateMatrixWorld(true);
  if(xr)cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  cam.projectionMatrix.fromArray(view);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.far=view[14]/(view[10]+1);cam.near=near;
  const parts=a.geometry(),actual=raster(parts,cam,w,h);
  cam.near=1e-6;
  const all=raster(parts,cam,w,h,[],false,approach);
  const counts={},witness=new Set(),removed=Buffer.alloc(w*h);
  const name=k=>parts[k]?.name??'none';
  // A zero near-loss count does not imply that the head is in frame.
  // Count it within this actor, not through other actors or scenery.
  const head=parts.findIndex(p=>p.name==='head');
  assert(head>=0&&head<31);
  const surface={projected:0,front:0};
  let lost=0,left=w,right=-1,top=h,bottom=-1;
  for(let k=0;k<w*h;k++){
    if(actual.cover[k]&(1<<head))surface.projected++;
    if(actual.front[k]===head)surface.front++;
    // The real near plane maps to z = -1. The sample must also
    // precede the clipped surface, which may be another face.
    if(all.depth[k]>=-1)continue;
    assert(actual.depth[k]>=-1-eps&&all.front[k]!==-1);
    const label=name(all.front[k])+' -> '+name(actual.front[k]);
    if(!counts[label])witness.add(k);
    counts[label]=(counts[label]??0)+1;lost++;removed[k]=1;
    const u=k%w,v=(k-u)/w;
    left=Math.min(left,u);right=Math.max(right,u);
    top=Math.min(top,v);bottom=Math.max(bottom,v);
  }
  const unclipped=rays(a,cam,all,witness,approach);cam.near=near;
  const clipped=rays(a,cam,actual,witness,approach);
  const at=(u,v)=>{
    const k=u+w*v;
    return [name(all.front[k]),name(actual.front[k]),all.depth[k]<-1];
  };
  // Equal totals or bounding rectangles can conceal a different hole.
  assert(surface.front<=surface.projected);
  // Some approach poses have no in-frame head at all. Expose the same
  // ray-checked, clipped, eye-local mask to the mouth test. No change
  // to the stored clearance report or the second, unclipped projection.
  if(observe)observe(actual,parts.map(p=>p.name),parts.map(p=>framing(p.values,cam)));
  return {at,removed,surface,summary:{lost,counts,extent:lost?[left,top,right,bottom]:null,unclipped,clipped}};
}

// yaw +90 places the creature's forward direction on the right. A view
// can follow the body, or the isolated head and jaw, but cannot rotate
// the joints, add features, or simulate one of the missing attacks.
export function studio(a,spec,width,height){
  const {yaw,pitch=0,focus,frame='root',only,accent=[],pad=.09,window}=spec;
  const parts=a.geometry(frame,only?only.map(n=>a.piece(n)):a.parts);
  const cam=new OrthographicCamera(-1,1,1,-1,.01,40);
  const t=rad(yaw),p=rad(pitch);
  cam.position.set(Math.sin(t)*Math.cos(p),Math.sin(p),-Math.cos(t)*Math.cos(p)).multiplyScalar(15);
  cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
  const vs=parts.filter(v=>!focus||focus.includes(v.name)).flatMap(v=>v.values)
    .map(v=>transform(v,cam.matrixWorldInverse));
  assert(vs.length>0);
  const [l,r]=xRange(vs),[b,top]=yRange(vs);
  const [cx,cy,span]=window??[(l+r)/2,(b+top)/2,Math.max(r-l,(top-b)*width/height)*(1+2*pad)];
  const sh=span*height/width;
  Object.assign(cam,{left:cx-span/2,right:cx+span/2,bottom:cy-sh/2,top:cy+sh/2});
  cam.updateProjectionMatrix();
  const {rgb,front}=raster(parts,cam,width,height,accent);
  assert(front.some(n=>n>=0),'empty inspection');
  return {rgb,width,height,box:[cx,cy,span].map(round),mask:sha(front),pixels:sha(rgb)};
}
