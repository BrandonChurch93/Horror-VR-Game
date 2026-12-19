// R454. For each ray to the temporary plug, retain every distinct
// obstructing solid. A closer glove does not clear a board behind it;
// removing a board in a diagnostic does not make a glove transparent.
import assert from 'node:assert/strict';
import {Matrix4,Ray,Vector3} from 'three';
import {block,drawFaces} from './inset-arc.mjs';
import {packed} from './inset-room.mjs';
import {triangles,close,mm} from './inset-record.mjs';
import {sight} from './repair-grasp-geometry.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual,eps=1e-7;
const I=new Matrix4().toArray();
const key=t=>t.p.map(p=>p.toArray().join(',')).sort().join(';');
const hand=['working glove','light glove'],seat='socket plate';
const isHand=name=>hand.includes(name);
const named=(geo,faces)=>{
  const a=geo.userData.parts;
  eq(geo.index,null);assert(a.length);
  let i=0;
  const result=[];
  for(const r of a){
    eq(r.start,3*i);assert(r.count>0&&r.count%3===0);
    for(let j=0;j<r.count/3;j++,i++){
      eq(faces[i].n,i);result.push({...faces[i],name:r.name});
    }
  }
  eq(i,faces.length);return result;
};

// The grafted geometry no longer has per-part labels. Match the actual
// triangles by their world vertices, not by how many old faces survived.
export function labelled(t){
  const index=new Map();
  for(const [material,g] of Object.entries(t.model.fixed)){
    for(const f of named(g,drawFaces(packed({geometry:g}),I,material))){
      const id=key(f);assert(!index.has(id));index.set(id,[material,f.name]);
    }
  }
  const stationary=t.solids.map(f=>{
    const id=key(f),part=index.get(id);
    if(!part)return {...f,name:'carcass: '+f.name};
    eq(f.name,'sculpture_'+part[0]);index.delete(id);
    return {...f,name:part[1]};
  });
  eq(index.size,0);
  const moving=f=>named(t.model.leaf.children[0].geometry,t.movingAt(f));
  return {stationary,moving};
}

// Solve the plane for ray distance and then test triangle coordinates.
// Compare totals independently with the earlier intersectTriangle pass.
// Ignore shading and culling just as that local two-sided test does.
function cast(ray,faces,limit){
  const hits=new Map(),p=new Vector3(),bc=new Vector3(),tmp=new Vector3();
  for(const f of faces){
    if(!ray.intersectsBox(f.box))continue;
    const d=f.normal.dot(ray.direction);
    if(Math.abs(d)<1e-13)continue;
    const distance=f.normal.dot(tmp.subVectors(f.t.a,ray.origin))/d;
    if(distance<=0||distance>limit+eps)continue;
    ray.at(distance,p);
    if(!f.t.getBarycoord(p,bc)||Math.min(bc.x,bc.y,bc.z)<-1e-10)continue;
    if(Number.isFinite(limit))assert(Math.abs(limit-distance)>eps,'plug depth tie');
    if(!hits.has(f.name)||hits.get(f.name).d>distance)
      hits.set(f.name,{name:f.name,n:f.n,d:distance,p:p.toArray()});
  }
  return [...hits.values()].sort((a,b)=>a.d-b.d||a.name.localeCompare(b.name));
}
const incr=(obj,k)=>{obj[k]=(obj[k]||0)+1;};
const rayInput=(eye,plug)=>{
  const [,,w,h]=eye.viewport;
  eq([w,h],[640,640]);eq(eye.world.length,16);eq(eye.projection.length,16);
  const transform=new Matrix4().fromArray(eye.world),projection=new Matrix4().fromArray(eye.projection);
  const origin=new Vector3().setFromMatrixPosition(transform);
  const local=transform.clone().invert(),clip=projection.clone().multiply(local);
  const corners=plug.flatMap(f=>f.p.map(p=>p.clone().applyMatrix4(clip)));
  assert(corners.every(p=>p.toArray().every(s=>Math.abs(s)<1)));
  const xs=corners.map(p=>w*(p.x+1)/2),ys=corners.map(p=>h*(1-p.y)/2);
  const rect=[Math.floor(Math.min(...xs)),Math.floor(Math.min(...ys)),Math.ceil(Math.max(...xs)),Math.ceil(Math.max(...ys))];
  const back=transform.clone().multiply(projection.clone().invert());
  const [x0,y0,x1,y1]=rect,rays=[];
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const direction=new Vector3(2*(x+.5)/w-1,1-2*(y+.5)/h,0).applyMatrix4(back).sub(origin).normalize();
    const ray=new Ray(origin,direction),at=cast(ray,plug,Infinity)[0];
    if(!at)continue;
    const check=new Vector3(...at.p).applyMatrix4(clip);
    close([(check.x+1)*w/2,(1-check.y)*h/2],[x+.5,y+.5]);
    rays.push({x,y,at,ray});
  }
  assert(rays.length);
  return {rays,rect,eye:{...eye,view:local.toArray()}};
};

function summarize(rows,rect,show){
  const first={},cover={},alone={},unique={},[x0,y0,x1,y1]=rect;
  const cells=Array.from({length:y1-y0},()=>Array(x1-x0).fill(' '));
  let caseFirst=0,handsFirst=0,bothClear=0,clear=0;
  for(const {x,y,hits} of rows){
    const names=hits.map(f=>f.name),layers=names.slice().sort();
    const glove=names.some(isHand),piece=names.some(n=>n!==seat&&!isHand(n));
    handsFirst+=+glove;caseFirst+=+piece;bothClear+=+(!glove&&!piece);clear+=+!hits.length;
    if(names.length){
      incr(first,names[0]);for(const n of names)incr(cover,n);
      if(names.length===1)incr(alone,names[0]);
      incr(unique,layers.join(' + '));
    }
    const wood=names.some(n=>!isHand(n));
    cells[y-y0][x-x0]=glove?(wood?'X':'G'):(wood?'C':'o');
  }
  const total=xs=>Object.values(xs).reduce((a,b)=>a+b,0);
  eq([total(first),total(unique)],[rows.length-clear,rows.length-clear]);
  return {samples:rows.length,caseFirst,handsFirst,bothClear,clear,first,cover,alone,unique,
    mask:show?cells.map(r=>r.join('')):undefined};
}

// Compare the SAME target samples. Count rays that were lost separately
// from ones that were gained; the net change could conceal both. For each
// blocker distinguish first, anywhere and the ONLY part on the ray.
function lost(original,candidate){
  const by={},alone={},first={},witnesses={},against=[];
  let count=0,gained=0;
  for(const [i,b] of candidate.entries()){
    const a=original[i];eq([a.x,a.y,a.at],[b.x,b.y,b.at]);
    if(a.hits.length&&!b.hits.length)gained++;
    if(a.hits.length||!b.hits.length)continue;
    count++;incr(first,b.hits[0].name);
    if(b.hits.length===1)incr(alone,b.hits[0].name);
    for(const hit of b.hits){
      const n=hit.name;assert(!isHand(n)&&n!==seat,'shared surface changed');
      incr(by,n);against.push(hit.p);
      witnesses[n]??={pixel:[b.x,b.y],face:hit.n,where:hit.p,plug:b.at.p,
        nearerMm:mm(b.at.d-hit.d)};
    }
  }
  const extentMm=!against.length?null:[0,1,2].map(j=>{
    const p=against.map(q=>q[j]);return [mm(Math.min(...p)),mm(Math.max(...p))];
  });
  return {count,gained,by,alone,first,witnesses,extentMm};
}

export function plugMap(a,tag,which,t,models,show=false){
  const {skin,frames}=a;
  const frame=frames.find(q=>q.tag===tag),s=frame.state,eye=s.views[which];
  const hits=skin.rows.filter(q=>q.k===s.k);eq(hits.length,1);
  const [r]=hits;eq(r.eyes[which],eye.world);eq(r.old,true);
  const slide=block(r.slide,'plug'),plate=block(r.plate,seat);
  const gloves=[r.working,r.light].flatMap((v,i)=>triangles(skin,v).map(q=>({...q,name:hand[i]})));
  const pose=new Matrix4().fromArray(r.swing).multiply(new Matrix4().makeTranslation(.15,0,0));
  const old=[...t.oldCase,...block([pose.toArray(),true,.3,.4,.02],'old panel'),...block(r.bar,'old pull')];
  const f=s.xr.travel[0],sets={game:old};
  for(const [key,v] of Object.entries(models))sets[key]=[...v.stationary,...v.moving(f)];
  const sample=rayInput(eye,slide),common=sample.rays.map(({ray,at})=>cast(ray,[...gloves,...plate],at.d));
  const reports={},positions=digest(sample.rays.map(x=>[x.x,x.y,x.at.p]));
  let reference=null;
  for(const [k,items] of Object.entries(sets)){
    const rows=sample.rays.map(({x,y,ray,at},i)=>({x,y,at,
      hits:[...common[i],...cast(ray,items,at.d)].sort((a,b)=>a.d-b.d)}));
    const summary=summarize(rows,sample.rect,show),b=sight(sample.eye,gloves,slide,[...items,...plate]);
    eq([summary.samples,summary.handsFirst,summary.clear,0],[b.samples,b.gloveFirst,b.samples-b.either,b.ties]);
    if(!reference)reference=rows;
    else{
      summary.loss=lost(reference,rows);
      eq(summary.clear,reports.game.clear-summary.loss.count+summary.loss.gained);
    }
    reports[k]=summary;
  }
  return {k:s.k,t:s.t,travel:s.xr.travel,rect:sample.rect,positions,reports};
}
