// R436. Direct room sight, NOT the person on Camera 1. One live view per
// build plus the matching staged empty views from the lateral comparison.
// node tools/lib/valve-room-check.mjs ASIDE_REPORT OLD_DIRECT NEW_DIRECT
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {Matrix4,Vector4} from 'three';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
import {polygons,near} from './valve-sight-pixels.mjs';
import {site} from './valve-room-live.mjs';

const [prior,oldTag,newTag]=process.argv.slice(2),eq=assert.deepEqual,w='out/work/';
const check=t=>assert(typeof t==='string'&&/^[a-z0-9-]+$/i.test(t));
for(const t of [prior,oldTag,newTag])check(t);
const json=f=>JSON.parse(read(f)),base=w+'valve-target-295first.json',aside=w+'valve-aside-'+prior+'.json';
eq(hash(read(base)),'c4b7fb22dfa63fa9d24aecd8ba592b608af383e62c5a15b4dbf0c2cac7e8bf20');
const before=json(base),after=json(aside);
eq(hash(read(aside)),'4585f68c312dca41c44e07e84b36659e72582a366c5538069ab4de55bc291b78');
eq(after.node,before.subject.node);eq(after.damaged,10);eq(after.shared,false);
eq(after.rev,'320e12d3d49dfe270219e12db9cc0b09f9345f85');
const source=t=>w+'tablet-warning-'+t+'/',reports={};
function load(t,ref){
  check(t);
  const b=read(source(t)+'report.json'),r=JSON.parse(b);
  reports[t]=hash(b);
  if(ref)eq(reports[t],ref.reports[t]);
  eq([r.errors,r.network,r.complete,r.size],[[],[],true,[1280,640]]);
  return {t,r};
}
const readOld=Object.keys(before.reports).slice(-2).map(t=>load(t,before));
const readNew=Object.keys(after.reports).slice(-2).map(t=>load(t,after));
const old=load(oldTag),trial=load(newTag),N=640,at=(r,id)=>r.rows.find(row=>row.id===id);
const expected=site(json('data/nav.json'),json('data/map.json'),12,'room');
const active=['valve','grasp','turn','lower'];
function verify({r},ref){
  eq(r.subject,expected);eq(r.sight,'live');eq(ref.r.subject.visibility,'absent');
  eq(Object.keys(r),Object.keys(ref.r));
  // Includes identical security camera exposures (raw float hashes),
  // board, wheel, body state, pose, both grips, timer and every input.
  const copy={...ref.r,subject:r.subject,shots:r.shots,observed:r.observed};
  for(const k of Object.keys(copy))eq(r[k],copy[k],k+' changed');
  eq(Object.keys(r.shots),Object.keys(ref.r.shots));
  eq(r.rows.length,13);eq(r.observed.draws.length,8);
  for(const id of active)for(const eye of [0,1]){
    const row=at(r,id),d=draw(r,id,eye);
    eq(d.step,row.step);eq(d.proj,row.draw.eyes[eye].proj);
    eq([d.id,d.eye],[id,eye]);
    near(d.pose[12],expected.at[0]);near(d.pose[14],expected.at[1]);
    const cam=new Matrix4().fromArray(d.at);
    const rig=new Matrix4().makeRotationY(row.pose.yaw);
    rig.setPosition(row.pose.x,row.pose.y,row.pose.z);
    const exp=rig.multiply(new Matrix4().fromArray(row.draw.eyes[eye].at));
    for(let j=0;j<16;j++)near(cam.elements[j],exp.elements[j]);
    eq(d.points.length,beforeShape);eq(d.indices.length%3,0);
    assert(d.indices.length>100&&d.indices.every(i=>Number.isInteger(i)&&i>=0&&i<d.points.length));
    assert(d.points.every(p=>p.length===3&&p.every(Number.isFinite)));
  }
}
const beforeShape=load(Object.keys(before.reports)[2],before).r.observed.sensors[0].geometry.points.length;
const draw=(r,id,eye)=>r.observed.draws.find(d=>d.id===id&&d.eye===eye);
verify(old,readOld[0]);verify(trial,readNew[0]);
eq(old.r.observed,trial.r.observed);
const bad=[r=>r.subject.node++,r=>r.passes[2].hash='',r=>at(r,'turn').job.worked++,
  r=>r.observed.draws[0].pose[12]+=.001,r=>r.observed.draws[2].step--,
  r=>r.observed.draws[4].at[13]+=.002,r=>r.observed.draws[7].indices[1]=-1];
for(const update of bad){
  const v=structuredClone(trial);update(v.r);assert.throws(()=>verify(v,readNew[0]),{code:'ERR_ASSERTION'});
}
// Use only samples actually inside a posed triangle. Clip the raster to
// the eye, not the vertices: this is a close, partly out-of-frame subject.
function mask(d){
  const out=new Uint8Array(N*N);
  const m=new Matrix4().fromArray(d.proj).multiply(new Matrix4().fromArray(d.at).invert());
  const p=d.points.map(point=>{
    const v=new Vector4(...point,1).applyMatrix4(m);
    assert(v.w>0&&Math.abs(v.z)<v.w);
    return [(1+v.x/v.w)*N/2,(1-v.y/v.w)*N/2];
  });
  const cross=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
  for(let k=0;k<d.indices.length;k+=3){
    const [a,b,c]=d.indices.slice(k,k+3).map(i=>p[i]);
    if(Math.abs(cross(a,b,...c))<1e-10)continue;
    const lo=i=>Math.max(0,Math.floor(Math.min(a[i],b[i],c[i])));
    const hi=i=>Math.min(N,Math.ceil(Math.max(a[i],b[i],c[i])));
    const l=lo(0),r=hi(0),u=lo(1),v=hi(1);
    for(let y=u;y<v;y++)for(let x=l;x<r;x++){
      const s=cross(a,b,x+.5,y+.5),t=cross(b,c,x+.5,y+.5),j=cross(c,a,x+.5,y+.5);
      if((s>=0&&t>=0&&j>=0)||(s<=0&&t<=0&&j<=0))out[y*N+x]=1;
    }
  }
  return out;
}
async function frame({t,r},id){
  const s=r.shots[id];eq(s.name,id+'.webp');eq(s.step,at(r,id).step);check(s.reuse??t);
  const b=read(source(s.reuse??t)+s.name);eq(hash(b),s.digest);
  const raw=await sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer();
  eq([raw.length,hash(raw)],[N*N*6,s.rgb]);return raw;
}
const diff=(a,b,j)=>Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
// Do not use the changing subset as the denominator. Report the entire
// silhouette as well as the subset newly covered by the actual letters.
const counts=()=>[0,8,16].map(gt=>({gt,original:0,trial:0,lost:0,new:0,net:0}));
function count(values,pre,post){
  for(const v of values){
    const yes=pre>v.gt,next=post>v.gt;
    v.original+=+yes;v.trial+=+next;v.lost+=+(yes&&!next);v.new+=+(!yes&&next);v.net+=Number(next)-Number(yes);
  }
}
const out={reports,expected,rejected:bad.length,rows:[]};
for(const id of Object.keys(old.r.shots)){
  const [x0,x1,a,b,c,d]=await Promise.all([old,trial,...readOld,...readNew].map(t=>frame(t,id)));
  if(!active.includes(id)){assert(x0.equals(x1));continue;}
  for(const eye of [0,1]){
    const row=at(old.r,id),left=polygons(row,eye),right=polygons(at(trial.r,id),eye);
    const skin=mask(draw(old.r,id,eye));
    const z={id,step:row.step,eye:row.views[eye].eye,skin:0,diff:0,byText:0,other:0,unchanged:0,
      total:counts(),thresholds:counts(),box:[N,N,-1,-1]};
    for(let y=0;y<N;y++)for(let x=0,k=(y*2+eye)*N*3;x<N;x++,k+=3){
      const u=x+.5,v=y+.5,was=left.panel.inside(u,v),now=right.panel.inside(u,v);
      if(diff(x0,x1,k))assert(was||now,'change beyond the two panels');
      if(!skin[y*N+x])continue;
      z.skin++;
      const pre=diff(x0,a,k),post=diff(x1,c,k);
      count(z.total,pre,post);
      if(pre===post){z.unchanged++;continue;}
      z.diff++;
      // Strict lower bound. Demand a new actual action letter at this
      // pixel in the matched empty controls, no old board here and no
      // tablet. Do not charge the timer, notice, silhouette box or shadows.
      if(!now||was||right.slab.inside(u,v)||!diff(c,d,k)||diff(a,b,k)){z.other++;continue;}
      z.byText++;
      if(pre>8&&post<=8){
        const box=z.box;box[0]=Math.min(x,box[0]);box[1]=Math.min(y,box[1]);
        box[2]=Math.max(x,box[2]);box[3]=Math.max(y,box[3]);
      }
      count(z.thresholds,pre,post);
    }
    eq(z.diff,z.other+z.byText);eq(z.skin,z.diff+z.unchanged);assert(z.skin>0);
    for(const [j,v] of z.thresholds.entries()){
      const all=z.total[j];
      for(const t of [all,v]){eq(t.net,t.trial-t.original);eq(t.net,t.new-t.lost);}
      for(const f of ['original','trial','lost','new'])assert(v[f]<=z.byText&&v[f]<=all[f]&&all[f]<=z.skin);
    }
    if(!z.thresholds[1].lost)z.box=null;
    console.log('room',id,z.eye,'silhouette',z.skin,'all >8',z.total[1],'changed under new action',z.byText,
      'strong lost',z.thresholds[1].lost,'over',z.box?.join(',')??'none');
    out.rows.push(z);
  }
}
eq(out.rows.length,8);
for(const [tag,digest] of Object.entries(reports))eq(hash(read(source(tag)+'report.json')),digest);
const bytes=JSON.stringify(out)+'\n';
if(process.env.ROOM_REPORT){check(process.env.ROOM_REPORT);write(w+'valve-room-'+process.env.ROOM_REPORT+'.json',bytes,{flag:'wx'});}
console.log('R436 direct room readback',bad.length,'negative controls',hash(bytes));
if(out.rows.some(z=>z.thresholds[1].lost))process.exitCode=2;
