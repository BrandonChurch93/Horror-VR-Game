// R677. A grid can pass because something behind the figure got lighter,
// or because we lit the figure. Only the first would be consistent with
// an unfrozen Statue. Do not pool the two eyes, or select a grid origin.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Box3,Matrix4,Vector3,Ray} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {views} from './brow-live.mjs';
import {fitting,envelope,lightNames} from './brow-light.mjs';
import {drum} from './brow-plinth.mjs';
import {lamps} from './brow-lamp-run.mjs';
import {lining,regress,silhouette} from './brow-rays.mjs';
import {opaque} from './sarcophagus-occlusion.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast,sensitivity} from './xr-booth-meter.mjs';

const n=640,len=n*n,eq=assert.deepStrictEqual;
const mat=x=>new Matrix4().fromArray(x),v=()=>new Vector3();
const start=v().fromArray(fitting.from),axis=v().fromArray(fitting.to).sub(start).normalize();
const edge=Math.cos(fitting.angle),sum=(a,k)=>a[k]+a[k+1]+a[k+2];
const modes=['live',...lightNames],empty=m=>m==='live'?'pursuer':m+'Empty';
const raw=p=>fs.readFileSync('out/work/'+p+'.json');
const vec=v(),hit=v(),ray=new Ray(start);
function inside(p){
  vec.subVectors(p,start);
  const d=vec.length();
  return d>0&&d<fitting.reach&&vec.dot(axis)>d*edge;
}
function blocked(p,faces){
  ray.direction.subVectors(p,start);
  const distance=ray.direction.length();ray.direction.normalize();
  for(const f of faces){
    if(!ray.intersectsBox(f.box)||!ray.intersectTriangle(f.a,f.b,f.c,false,hit))continue;
    if(hit.distanceTo(start)<distance-1e-5)return true;
  }
  return false;
}
// Core pixels are at least one whole pixel inside the projected model.
// Ignore the antialiased boundary for direct light attribution, not for
// either of the original contrast measures.
function core(w,j){
  const x=j%n;
  if(!x||x===n-1||j<n||j>=len-n)return false;
  for(let i=-n;i<=n;i+=n)if(!w[j+i-1]||!w[j+i]||!w[j+i+1])return false;
  return true;
}
// For the stone-only redraws, bound the footprint independently of the
// shader. The smaller and larger radii bracket the faceted drum. Allow
// one sample at either lip for interpolation and MSAA coverage.
function byDrum(o,d){
  const x=o.x-drum.cx,z=o.z-drum.cz;
  const a=d.x*d.x+d.z*d.z,b=x*d.x+z*d.z,c=x*x+z*z;
  for(const radius of [drum.r+.012,drum.r-.012]){
    const delta=b*b-a*(c-radius*radius);
    if(delta<0)continue;
    const t=(-b-Math.sqrt(delta))/a,y=o.y+t*d.y;
    if(t>0&&y>.13&&y<drum.lip+.03)return true;
  }
  return false;
}
export function rays(s,e,room,plinth=false){
  const c=s.draw.eyes[e],a=s.surface,mask=lining(a.front);
  const {z,who,box}=silhouette(a,c),camera=mat(c.view),un=mat(c.proj).invert();
  const origin=v().setFromMatrixPosition(camera),inv=mat(a.world).invert(),eye=origin.clone().applyMatrix4(inv);
  const solid=new Uint8Array(len),model=new Uint8Array(len),cone=new Uint8Array(len);
  const extent=box.clone().expandByPoint(start);
  const faces=plinth?[]:room.filter(t=>t.box.intersectsBox(extent));
  const stone=plinth?new Uint8Array(len):null;
  const d=v(),p=v(),ld=v();
  let covered=0,inCone=0,interior=0,behind=0;
  for(let j=0;j<len;j++){
    d.set((j%n+.5)*2/n-1,1-(Math.floor(j/n)+.5)*2/n,.5).applyMatrix4(un);
    d.multiplyScalar(-1/d.z).applyMatrix4(camera).sub(origin);
    ld.copy(origin).add(d).applyMatrix4(inv).sub(eye);
    const t=(-.5-eye.z)/ld.z;assert(t>0);
    solid[j]=+(mask.read(eye.x+t*ld.x,eye.y+t*ld.y)>=1-1e-7);
    if(plinth)stone[j]=+byDrum(origin,d);
    if(solid[j]){covered++;continue;}
    if(!who[j]||!core(who,j))continue;
    model[j]=1;interior++;
    // z is the RECIPROCAL of distance along the camera's forward axis.
    // d is a world direction scaled to go one metre along that axis.
    p.copy(origin).addScaledVector(d,1/z[j]);
    if(!plinth&&inside(p)){
      cone[j]=1;inCone++;
      if(blocked(p,faces)){cone[j]=2;behind++;}
    }
  }
  return {solid,model,who,cone,stone,meta:{covered,inCone,interior,behind}};
}
function metered(b,m,e,r){
  const a=b[m],z=b[empty(m)],src=b.live,bg=b.pursuer;
  const counts={changed:0,changedEmpty:0,opaque:0,passedThrough:0,head:0,body:0,edge:0,
    outside:0,coreBrighter:0,direct:0,obstructed:0,background:0,clip:0,newClip:0,peak:0,
    offStone:0,backed:0,coreChanged:0,corePixels:0,coreMax:0};
  if(r.stone)counts.offStonePixels=[];
  for(let j=0;j<len;j++){
    const k=3*((2*Math.floor(j/n)+e)*n+j%n),u=sum(a,k),d=u-sum(src,k),f=sum(z,k)-sum(bg,k);
    const strong=Math.abs(u-sum(z,k))>9;
    counts.peak=Math.max(counts.peak,u);
    const clip=a[k]===255||a[k+1]===255||a[k+2]===255;
    if(clip){counts.clip++;if(src[k]!==255&&src[k+1]!==255&&src[k+2]!==255)counts.newClip++;}
    if(Math.abs(d)>9)counts.changed++;
    if(Math.abs(f)>9)counts.changedEmpty++;
    if(r.stone&&!r.stone[j]&&(Math.abs(d)>9||Math.abs(f)>9)){
      counts.offStone++;
      counts.offStonePixels.push([j%n,Math.floor(j/n),...[src,a,bg,z].map(t=>t.subarray(k,k+3).toString('hex'))]);
    }
    if(r.solid[j]){
      if(Math.abs(d)>9||Math.abs(f)>9)counts.opaque++;
      if(strong)counts.passedThrough++;
      continue;
    }
    if(strong)counts[['edge','head','body'][r.who[j]]]++;
    if(!r.who[j]&&f>9)counts.background++;
    if(r.model[j]){
      const diff=Math.max(Math.abs(a[k]-src[k]),Math.abs(a[k+1]-src[k+1]),Math.abs(a[k+2]-src[k+2]));
      counts.coreMax=Math.max(counts.coreMax,diff);
      counts.corePixels++;
      if(diff)counts.coreChanged++;
      if(f>9&&!diff)counts.backed++;
    }
    if(!r.model[j]||d<=9)continue;
    counts.coreBrighter++;
    if(r.cone[j]===1)counts.direct++;
    else if(r.cone[j]===2)counts.obstructed++;
    else counts.outside++;
  }
  eq(counts.coreBrighter,counts.direct+counts.obstructed+counts.outside);
  return counts;
}
export async function meter(q=lamps()){
  const plinth=!!q.p.plinth;
  const data=raw('pixels524'),control=JSON.parse(data),{stamp,faces}=await opaque(q.v);
  eq([control.room,control.faces,control.visit],[stamp,faces.length,q.control.digest]);
  eq(control.results.map(r=>r.step),views);
  const result=[];
  for(const [i,s] of q.v.shots.entries()){
    const r=q.v.log[s.index],b=await q.layers(s),a=await q.control.layers(q.control.v.shots[i]);
    for(const k of Object.keys(a))assert(a[k].equals(b[k]),k);
    if(!views.includes(s.step))continue;
    eq([r.game.steps,r.actors[0].lit,r.game.torch,r.player.hidden,r.veil.dark],[s.step,false,false,'H17',0]);
    const prev=control.results.find(t=>t.step===s.step);
    eq([hash(s.surface),r.figures[0].at],[prev.geom,prev.actor]);
    const pair=[0,1].map(e=>rays(s,e,faces,plinth)),byMode={};
    for(const m of modes){
      const on=b[m],off=b[empty(m)],grid=contrast(on,off,n),offsets=sensitivity(on,off,n,grid);
      byMode[m]=pair.map((ray,e)=>{
        const pixels=compareEye(on,off,n,e,s.head[e]),counts=metered(b,m,e,ray);
        const {head,body,edge,passedThrough,opaque,direct,newClip,obstructed}=counts;
        eq(head+body+edge+passedThrough,pixels.strong);
        if(m==='live'){
          const before=prev.eyes[e];regress(s.step,before);
          const c=before.channels.live;
          eq([grid[e],pixels,head,body],[c.grid,c.measure,c.head.strong,c.body.strong]);
        }
        console.log(s.step,m,e,grid[e].changed,grid[e].meanDifference,grid[e].clears,
          offsets[e].originsClearing,head,body,'direct',direct,'blocked',obstructed,'masked',opaque,passedThrough,
          'clipped',newClip,'outside',counts.outside,'background',counts.background,
          'core',counts.coreChanged,counts.coreMax,'backed',counts.backed,'offStone',counts.offStone);
        return {grid:grid[e],offsets:offsets[e],pixels,counts};
      });
    }
    const vertices=s.surface.vertices.map(t=>v().fromArray(t));
    const box=new Box3().setFromPoints(vertices).expandByPoint(start);
    const nearby=faces.filter(t=>t.box.intersectsBox(box));
    const inBeam=plinth?[]:vertices.filter(inside),unblocked=inBeam.filter(p=>!blocked(p,nearby));
    result.push({step:s.step,mode:r.actors[0].mode,lit:r.actors[0].lit,actor:prev.actor,
      vertices:vertices.length,inBeam:inBeam.length,unblocked:unblocked.length,
      eyes:pair.map(t=>t.meta),byMode,images:Object.fromEntries(s.frames.map(f=>[f.mode,f.rgb]))});
  }
  eq(result.map(q=>q.step),views);
  const test=m=>{
    const rows=result.flatMap(t=>t.byMode[m]);
    const total=k=>rows.reduce((n,q)=>n+q.counts[k],0);
    return {passed:rows.filter(q=>q.grid.clears).length,robust:rows.filter(q=>q.offsets.originsClearing===16).length,
      failures:result.flatMap(t=>t.byMode[m].filter(q=>!q.grid.clears).map(q=>[t.step,q.grid.eye])),
      lost:result.flatMap(t=>t.byMode[m].filter((q,i)=>!q.grid.clears&&t.byMode.live[i].grid.clears).map(q=>[t.step,q.grid.eye])),
      through:total('passedThrough'),masked:total('opaque'),obstructed:total('obstructed'),
      direct:total('direct'),newClip:total('newClip'),backed:total('backed'),offStone:total('offStone'),
      corePixels:total('corePixels'),coreChanged:total('coreChanged'),coreBrighter:total('coreBrighter')};
  };
  const summary=Object.fromEntries(modes.map(m=>[m,test(m)]));
  return {control:sha(data),light:q.digest,program:q.p.program,commands:q.p.commands,
    fitting:plinth?drum:fitting,limits:plinth?null:envelope(),result,summary};
}
function controls(a,plinth){
  const {result,summary}=a;
  eq(result.map(t=>[t.step,t.lit]),views.map(k=>[k,false]));
  eq(summary.live.failures,[[38085,'left'],[38085,'right'],[38116,'left']]);
  eq([summary.live.passed,summary.live.robust],[9,8]);
  for(const mode of modes){
    const q=summary[mode];
    eq([q.through,q.masked,q.newClip,q.obstructed],[0,0,0,0]);
    for(const s of result){
      for(const [e,t] of s.byMode[mode].entries()){
        eq(t.counts.corePixels,s.eyes[e].interior);
        if([38116,38131,38146].includes(s.step))eq(t.counts.head,0);
        if(!plinth&&s.step<=38116&&mode!=='live')assert(t.counts.direct>0);
      }
    }
    if(mode==='live')continue;
    if(!plinth){
      eq([q.passed,q.robust,q.lost],[12,12,[]]);
      eq(q.direct,{low:15869,middle:52847,high:83287}[mode]);
    }else{
      assert(q.backed>0,'the subject did not cross the fixed wash');
      eq([q.direct,q.coreBrighter],[0,0]);
    }
  }
}
export function validate(a,plinth){
  controls(a,plinth);
  if(plinth)for(const m of lightNames)assert.equal(a.summary[m].offStone,0,'changed outside the pedestal');
}
// This fixture is a failure, not an alternate tolerance for validate().
// Record it separately so a later clean implementation cannot accidentally
// turn a failed experiment into a passing one or overwrite the control.
export function verifyRejection(a){
  controls(a,true);
  assert.throws(()=>validate(a,true),{code:'ERR_ASSERTION',message:/changed outside the pedestal/});
  for(const m of lightNames){
    const q=a.summary[m];
    eq([q.passed,q.robust,q.coreChanged,q.offStone,q.lost],[12,12,0,6,[]]);
    for(const t of a.result){
      const [left,right]=t.byMode[m].map(z=>z.counts);
      eq([left.offStone,left.offStonePixels,right.offStone],[0,[],1]);
      const visible=t.step===38146?['02040a','02040a']:['151721','0e111d'];
      eq(right.offStonePixels,[[198,304,...visible,'151721','0e111d']]);
    }
  }
  console.log('REJECTED: changed outside the pedestal in the right eye, 198 304');
}
// Check the rejected sample against the room mesh, not just the cylindrical
// footprint. These are empty-scene rays: no creature or glass depth write.
// Test the centre and corners to rule out an outline grazing the pixel.
async function traceRejection(a,q){
  const {faces}=await opaque(q.v);
  for(const t of a.result){
    const c=q.v.shots.find(s=>s.step===t.step).draw.eyes[1];
    const camera=mat(c.view),un=mat(c.proj).invert(),o=v().setFromMatrixPosition(camera);
    const [x,y]=t.byMode.low[1].counts.offStonePixels[0];
    const sample=([sx,sy])=>{
      const d=v().set(2*(x+sx)/n-1,1-2*(y+sy)/n,.5).applyMatrix4(un)
        .applyMatrix4(camera).sub(o).normalize();
      const sight=new Ray(o,d),point=v();
      let nearest=Infinity,front;
      for(const f of faces){
        if(!sight.intersectsBox(f.box)||!sight.intersectTriangle(f.a,f.b,f.c,true,point))continue;
        const distance=point.distanceTo(o);
        if(distance<nearest){
          nearest=distance;
          front={name:f.name,radius:Math.hypot(point.x-drum.cx,point.z-drum.cz)};
        }
      }
      assert(front&&front.name===drum.mesh&&front.radius>drum.r);
      // Every ray in the pixel travels away from the drum in x for this pose.
      assert(o.x<drum.cx-drum.r&&d.x<0);
      return +front.radius.toFixed(4);
    };
    const radii=[[.5,.5],[0,0],[0,1],[1,0],[1,1]].map(sample);
    console.log('Plaster away from drum',t.step,x,y,'centre and corners in metres',radii.join(' '));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,kind='light',...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['light','plinth'].includes(kind));const plinth=kind==='plinth';
  const rejected=op==='write-rejection'||op==='check-rejection';
  assert(['inspect','write','check'].includes(op)||rejected&&plinth);
  const q=lamps(null,plinth),audit=await meter(q),b=Buffer.from(JSON.stringify(audit,null,2)+'\n');
  const path=plinth?'out/work/stone524.json':'out/work/display524.json';
  if(rejected){verifyRejection(audit);await traceRejection(audit,q);}
  else if(op!=='inspect')validate(audit,plinth);
  if(op==='write'||op==='write-rejection')fs.writeFileSync(path,b,{flag:'wx',flush:true});
  if(op!=='inspect')assert(fs.readFileSync(path).equals(b));
  console.log(plinth?'Stone':'Display',sha(b),audit.light,JSON.stringify(audit.summary));
}
