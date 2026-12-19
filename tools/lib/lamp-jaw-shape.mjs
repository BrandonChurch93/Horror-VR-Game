// R447. Inspect the actual production mesh, not just the pivot. Hold the
// camera, screen position, head orientation and catch enlargement separate.
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Ray} from 'three';
import {C,hz} from './catch-routes.mjs';
import {actorOf,jaw,round} from './creature-geometry.mjs';
import {cameraView} from './creature-camera.mjs';
import {progress} from './catch-poses.mjs';
import {digest} from './locker-night.mjs';
import {hit} from './lamp-jaw-route.mjs';

const eq=assert.deepEqual;
export const range=xs=>[Math.min(...xs),Math.max(...xs)].map(round);
const close=(a,b)=>assert(Math.abs(a-b)<2e-7,a+' != '+b);
const json=value=>JSON.parse(JSON.stringify(value));

// The head and jaw are asymmetric in pitch: a gap behind the head is
// not an opening in front. In addition to the three old vertical probes
// report the face-on projected extents. A negative value is overlap, not
// proof of solid penetration. The world-axis result is not the local one.
function separation(a,space){
  const [h,j]=a.geometry(space,[a.piece('head'),a.piece('jaw')]);
  const height=(v,op)=>op(...v.values.map(p=>p.y));
  return round(height(h,Math.min)-height(j,Math.max));
}
// Cut the real triangles at the centre of the face and look along +Z
// in the face frame. Each front surface contributes a straight segment.
// Include crossings in the sweep: the lip can emerge partway down the
// projected skull. No pixel scale or assumed ellipsoid radius here.
function profile(parts){
  const segments=[],eps=1e-10;
  for(const {name,pts,tri} of parts)for(const face of tri){
    const [a,b,c]=face.map(i=>pts[i]);
    if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>=-1e-14)continue;
    const hits=[];
    for(const [p,q] of [[a,b],[b,c],[c,a]]){
      if(Math.abs(p.x)<eps)hits.push(p);
      if(p.x*q.x<0)hits.push(p.clone().lerp(q,p.x/(p.x-q.x)));
    }
    if(hits.length<2)continue;
    hits.sort((u,v)=>u.y-v.y);
    const lo=hits[0],hi=hits.at(-1);
    if(hi.y-lo.y<eps)continue;
    const m=(hi.z-lo.z)/(hi.y-lo.y);
    segments.push({name,lo:lo.y,hi:hi.y,m,b:lo.z-lo.y*m});
  }
  const ends=segments.flatMap(s=>[s.lo,s.hi]);
  for(const [i,u] of segments.entries())for(const v of segments.slice(i+1)){
    if(Math.abs(u.m-v.m)<eps)continue;
    const y=(v.b-u.b)/(u.m-v.m);
    if(y>Math.max(u.lo,v.lo)&&y<Math.min(u.hi,v.hi))ends.push(y);
  }
  ends.sort((a,b)=>b-a);
  const bands=[];
  for(let i=1;i<ends.length;i++){
    const hi=ends[i-1],lo=ends[i],y=(hi+lo)/2;
    if(hi-lo<eps)continue;
    let front=Infinity,name=null;
    for(const s of segments){
      if(y<s.lo||y>s.hi)continue;
      const z=s.m*y+s.b;
      if(z<front){front=z;name=s.name;}
    }
    if(bands.at(-1)?.name===name)bands.at(-1).lo=lo;
    else bands.push({name,lo,hi});
  }
  // Verify an interior point of each run independently, with a 3D ray.
  const ray=new Ray(new Vector3(),new Vector3(0,0,1)),point=new Vector3();
  for(const band of bands){
    ray.origin.set(0,(band.hi+band.lo)/2,-1);
    let front=Infinity,name=null;
    for(const p of parts)for(const [i,j,k] of p.tri){
      if(!ray.intersectTriangle(p.pts[i],p.pts[j],p.pts[k],true,point))continue;
      if(point.z<front){front=point.z;name=p.name;}
    }
    eq(name,band.name,'face centre ray');
  }
  const i=bands.findIndex((v,j)=>v.name==='maw'&&bands[j-1]?.name==='head'&&bands[j+1]?.name==='jaw');
  return {opening:i<0?0:round(bands[i].hi-bands[i].lo),
    bands:bands.map(v=>[v.name,round(v.hi),round(v.lo)])};
}
export function measure(a){
  const j=jaw(a);
  // Preserve QA 12's labelled probes on the original jaw. For comparisons
  // between revisions, express both head shapes in the same frame. Use
  // the top of the leading edge, not the highest point at the hinge.
  const [skull,block]=a.geometry('face',[a.piece('head'),a.piece('jaw')]);
  const head=digest(skull.values.map(p=>p.toArray().map(round)));
  const v=block.mesh.geometry.parameters;
  const lip=new Vector3(0,v.height/2,(a.r.maw?1:-1)*v.depth/2)
    .applyMatrix4(a.space('face').multiply(block.mesh.matrixWorld));
  const bottom=Math.min(...skull.values.map(p=>p.y));
  // 'front' is only a signed offset below the absolute lowest point of
  // the skull. It is NOT a gap at the tip's depth, nor the opening.
  const section=a.r.maw?profile([skull,block,...a.geometry('face',[a.piece('maw')])]):{};
  return {...j,...section,head,lip:lip.toArray().map(round),front:round(bottom-lip.y),
    silhouette:separation(a,'face'),upright:separation(a,'root')};
}
export function identify(a){
  const nodes=[];
  a.r.root.traverse(o=>nodes.push(o));
  const block=a.piece('jaw').mesh;
  const mouth=[],pieces=[block];
  if(a.r.maw)pieces.push(a.piece('maw').mesh);
  for(const child of pieces){
    for(let m=child;m!==a.r.n3;m=m.parent){
      assert(m&&nodes.includes(m)&&m!==a.r.root);
      if(m!==child)eq(m.children.length,1);
      mouth.push(nodes.indexOf(m));
    }
  }
  eq(mouth.length,a.r.maw?4:1);
  const keep=rows=>rows.filter((_,j)=>!mouth.includes(j));
  const index=keep(nodes);
  const tree=index.map(o=>[o.type,o.name,index.indexOf(o.parent),o.geometry?.type??null]);
  const bits=a.meshes.map(m=>({id:nodes.indexOf(m),type:m.geometry.type,color:m.material.color.getHexString(),
    position:Array.from(m.geometry.attributes.position.array),index:Array.from(m.geometry.index.array)}));
  const part=a.meshes.indexOf(block);
  eq([block.geometry.type,block.geometry.attributes.position.count],['BoxGeometry',24]);
  assert(part===4||a.r.maw&&part===5);
  const keepMeshes=rows=>rows.filter((_,i)=>!pieces.includes(a.meshes[i]));
  return {mouth,part,keep,keepMeshes,tree,bits:json(bits)};
}
function validate(a,p){
  a.at(p.transforms);
  eq(a.meshes.length,p.worlds.length);
  a.meshes.forEach((m,j)=>{
    const world=p.worlds[j];eq(world.length,16);
    m.matrixWorld.toArray().forEach((v,i)=>close(v,world[i]));
  });
  eq(p.worlds[a.meshes.indexOf(a.piece('bulb').mesh)],p.bulb);
  close(new Vector3().setFromMatrixPosition(a.r.head.matrixWorld).distanceTo(new Vector3(...p.head)),0);
}
// Count the unbroken spans where the dark interior is below the head
// and above the jaw in the actual viewport. Keep edge cuts separate.
function opening(front,head,throat,lip,w,h){
  if(throat===null)return null;
  let columns=0,longest=0,cut=0,visible=0,run=0,widest=0;
  for(let x=0;x<w;x++){
    let linked=false,edge=false,any=false;
    for(let y=0;y<h;){
      if(front[y*w+x]!==throat){y++;continue;}
      const start=y;
      while(y<h&&front[y*w+x]===throat)y++;
      any=true;
      if(y===h)edge=true;
      if(start>0&&front[(start-1)*w+x]===head&&y<h&&front[y*w+x]===lip){
        linked=true;longest=Math.max(longest,y-start);
      }
    }
    if(linked)columns++;
    if(edge)cut++;
    if(any)visible++;
    run=linked?run+1:0;widest=Math.max(widest,run);
  }
  return {columns,longest,widest,cut,visible};
}
function project(a,p,c,xr,left){
  const [,,width,height]=c.viewport;
  const {data,front}=cameraView(a,{width,height,xr,pose:{...c,head:p.head}});
  eq(data.targets,['jaw']);
  const target=data.stats.find(s=>s.name==='jaw');
  const head=data.stats.find(s=>s.name==='head');
  eq(target.visible,data.area.front);eq(target.projected,target.visible+data.area.behind);
  eq(target.behind,data.blockers);
  const interior=data.stats.find(s=>s.name==='maw')??null;
  const lip=data.stats.indexOf(target),throat=interior?data.stats.indexOf(interior):null;
  const span=opening(front,data.stats.indexOf(head),throat,lip,width,height);
  return {left,front,lip,throat,stats:{width,height,head:head.visible,mask:data.mask,check:data.check,target,interior,span,
    area:data.area,blockers:data.blockers,extent:data.extent}};
}

export async function analyse(pkg,v){
  const {buildCreatures:make}=await pkg.site.load('src/creatures/standins.js');
  const a=actorOf(make,1),{key,frames,parts}=v.r,{bits,part,mouth,keep,keepMeshes,tree}=identify(a);
  eq([a.ids,bits],[parts.ids,parts.geometry]);
  const xr=key==='stereo',record=[],views=new Map();
  for(const f of frames){
    if(!f.pose)continue;
    const {offset:k,pose:p}=f;
    validate(a,p);
    const m=measure(a);
    const mouthParts=a.parts.filter(p=>p.name==='jaw'||p.name==='maw');
    const points=a.geometry('world',mouthParts).flatMap(p=>p.values);
    const full=k>=0&&progress(1,(k+f.alpha)/hz).u>=1-1e-10;
    if(k>=0){
      const u=progress(1,(k+f.alpha)/hz).u;
      close(p.transforms[0][7],1+(C.loom[1]-1)*u*u*(3-2*u));
      eq(p.spill,C.spill.candela);
    }
    const eyes=p.lenses.map(c=>{
      const inv=new Matrix4().fromArray(c.camera).invert();
      const depths=points.map(v=>-v.clone().applyMatrix4(inv).z);
      const margin=Math.min(...depths)-c.near;
      const out={near:round(c.near),head:round(c.minDepth),depth:range(depths),
        margin:round(margin),sent:c.draws[part]};
      // Inspect the transition separately. In a standing catch the head
      // can straddle the bottom edge without crossing the near plane.
      // No saved RGB at these offsets: report triangles, never colours.
      const onset=a.r.maw&&[-1,0,3,6,9,12].includes(k);
      if(!full&&!v.pictures.has(k)&&!onset)return out;
      const mask=project(a,p,c,xr,c.viewport[0]);
      if(mask.stats.target.visible)assert(c.draws[part]>0);
      if(mask.stats.interior?.visible)assert(c.draws[a.meshes.indexOf(a.piece('maw').mesh)]>0);
      if(v.pictures.has(k)){
        if(!views.has(k))views.set(k,[]);
        views.get(k).push(mask);
      }
      out.mask=mask.stats;
      return out;
    });
    const fixed=digest({other:keep(p.transforms),world:keepMeshes(p.worlds),
      lenses:p.lenses.map(({draws,...c})=>({...c,draws:keepMeshes(draws)})),
      light:[p.bulb,p.glow,p.spill],head:p.head});
    record.push({k,full,m,eyes,fixed});
  }
  const at=k=>record.find(f=>f.k===k);
  const held=record.filter(f=>f.full),all=record.flatMap(f=>f.eyes);
  const stats=all.map(e=>e.mask).filter(Boolean);
  const seen=held.filter(f=>f.eyes.every(e=>e.mask.target.visible>0)).map(f=>f.k);
  const open=held.filter(f=>f.eyes.every(e=>e.mask.interior?.visible>0)).map(f=>f.k);
  const bounded=held.filter(f=>f.eyes.every(e=>e.mask.span?.columns>0)).map(f=>f.k);
  const poses=rows=>new Set(rows.map(f=>f.m.shape)).size;
  const summary={key,tree:digest(tree),mouth,graph:digest(keepMeshes(bits).map(({id,...m})=>m)),
    frames:record.length,views:all.length,poses:poses(record),approachPoses:poses(record.filter(f=>f.k<0)),
    full:held.map(t=>t.k),seen,open,bounded,near:range(all.map(e=>e.near)),head:range(all.map(e=>e.head)),
    depth:range(all.map(e=>e.depth[0])),margin:range(all.map(e=>e.margin)),tilt:range(record.map(f=>f.m.tilt)),
    gap:range(held.map(f=>f.m.front)),heldPixels:range(held.flatMap(f=>f.eyes.map(e=>e.mask.target.visible))),
    interiorPixels:range(held.flatMap(f=>f.eyes.map(e=>e.mask.interior?.visible??0))),
    masks:stats.length,rays:stats.reduce((s,m)=>s+m.check.samples,0),
    contact:at(hit),approach:at(-15),late:at(60),history:digest(record)};
  if(a.r.maw){
    summary.opening=range(held.map(f=>f.m.opening));
    summary.onset=record.filter(f=>f.k>=-1&&f.k<16).map(({k,eyes})=>({
      k,eyes:eyes.map(({sent,margin,mask})=>{
        const {height,head,target,interior,span}=mask;
        // If all corners are in the depth interval, the vertical bounds
        // of these convex boxes certify a complete miss below the frame.
        const part=t=>{
          const {framing,projected,visible,behind}=t;
          const within=framing.near===0&&framing.far===0;
          const y=within?t.span.slice(2):null,below=within&&y[0]>height;
          if(below)eq(projected,0);
          return {projected,visible,behind,y,below};
        };
        return {height,head,margin,sent,columns:span.columns,lip:part(target),inside:part(interior)};
      })
    }));
  }
  return {key,summary,record,views};
}

// Each eye uses its own viewport and its own depth mask. An actor mask
// is not a screenshot: how many native pixels changed at those locations?
// The colour-sum cutoff of 9 matches the earlier VR edge controls.
export function difference(before,after,mask,part='lip'){
  const {stats,front,left}=mask,{width:w,height:h}=stats;
  assert(['lip','throat'].includes(part)&&Number.isInteger(mask[part]));
  const pitch=before.length/(3*h);
  eq(before.length,after.length);assert([w,2*w].includes(pitch)&&left+w<=pitch);
  const v={pixels:0,changed:0,over9:0,largestSquare:0,where:null,before:0,after:0,delta:0};
  let prev=new Uint16Array(w+1);
  for(let y=0;y<h;y++){
    const row=new Uint16Array(w+1);
    for(let x=0;x<w;x++){
      if(front[y*w+x]!==mask[part])continue;
      const j=(y*pitch+left+x)*3;
      const sum=a=>a[j]+a[j+1]+a[j+2];
      const u=sum(before),z=sum(after),d=Math.abs(u-z);
      v.pixels++;v.before+=u;v.after+=z;v.delta+=d;
      if(!before.subarray(j,j+3).equals(after.subarray(j,j+3)))v.changed++;
      if(d<=9)continue;
      v.over9++;
      const side=row[x+1]=1+Math.min(prev[x],prev[x+1],row[x]);
      if(side>v.largestSquare){v.largestSquare=side;v.where=[x+1-side,y+1-side];}
    }
    prev=row;
  }
  eq(v.pixels,(part==='lip'?stats.target:stats.interior).visible);
  for(const k of ['before','after','delta'])v[k]=v.pixels?round(v[k]/(3*v.pixels)):null;
  return v;
}
