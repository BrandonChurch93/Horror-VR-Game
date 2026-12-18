// R436. Direct room sight, NOT the person on Camera 1. One live view per
// build plus the matching staged empty views from the lateral comparison.
// node tools/lib/valve-room-check.mjs ASIDE_REPORT OLD_DIRECT NEW_DIRECT
// Optionally append OLD_DIRECT_WITHOUT_ACTION NEW_DIRECT_WITHOUT_ACTION.
// No second layout, timer change or new pose. Rebuild the same comparison
// from all eight images; don't infer a cause from where text ought to be.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {Matrix4,Vector4} from 'three';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
import {polygons,near} from './valve-sight-pixels.mjs';
import {site} from './valve-room-live.mjs';

const [prior,oldTag,newTag,...omit]=process.argv.slice(2),eq=assert.deepEqual,w='out/work/';
assert(omit.length===0||omit.length===2);
assert.equal(new Set([oldTag,newTag,...omit]).size,2+omit.length);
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
function verify({r},ref,mode='live'){
  eq(r.subject,expected);eq(r.sight,mode);eq(ref.r.subject.visibility,'absent');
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
const without=omit.map(t=>load(t));
function confirmOmission(sample,i){
  const live=[old,trial][i].r;
  // Empty scenes from the signed pair carry the independently observed
  // state of the texture swap, its exact text runs and the notices.
  verify(sample,[readOld,readNew][i][1],'action');
  eq(sample.r.observed,live.observed);
  for(const row of sample.r.rows){
    const ref=at(live,row.id);
    if(!row.draw){eq(row,ref);continue;}
    const hasAction=!!ref.draw.paint?.parts.some(p=>p.key==='action');
    eq([ref.draw.swapped,row.draw.swapped,row.draw.restored],[false,hasAction,true]);
    eq({...row,draw:{...row.draw,swapped:false}},ref);
    if(hasAction)assert(row.draw.paint.parts.some(p=>p.key==='seconds'));
  }
}
const damaged=[r=>at(r,'turn').draw.swapped=false,r=>at(r,'turn').draw.paint.parts.pop(),
  r=>at(r,'lower').grips[0].down=false,r=>r.observed.draws[5].points[0][0]+=.01,
  r=>at(r,'turn').draw.restored=false,r=>r.sight='live'];
for(const [i,sample] of without.entries()){
  confirmOmission(sample,i);
  for(const damage of damaged){
    const bad=structuredClone(sample);damage(bad.r);
    assert.throws(()=>confirmOmission(bad,i),{code:'ERR_ASSERTION'});
  }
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
  const {data:raw,info}=await sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[N*2,N,3]);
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
if(without.length)out.rejectedOmissions=damaged.length*without.length;
// Scope of this deliberately close test. Bound the distance of a possible
// *root*, not camera depth, and not whether a catch can or will happen.
// The eight draws have parallel forward eyes (no turn). The envelope is
// for this mesh, its sampled poses and these panels only. No claim about
// the future creature, other animations, head angles or actual pursuit.
const north=Math.min(...json('data/nav.json').y),catchR=json('config/rules.json').catchR;
function envelope(d,row,panel){
  const {x,z}=row.pose,[ex,,ez]=d.at.slice(12,15);
  eq(d.at,new Matrix4().makeTranslation(...d.at.slice(12,15)).toArray());
  eq([d.proj[0],d.proj[4],d.proj[8],d.proj[12],d.proj[3],d.proj[7],d.proj[11],d.proj[15]],
    [1,0,0,0,0,0,-1,0]);
  eq([x,z,ez],[...expected.face,z]);
  const radius=Math.max(...d.points.map(([px,,pz])=>Math.hypot(px-d.pose[12],pz-d.pose[14])));
  const xs=panel.p.map(p=>p[0]);
  const slopes=[Math.floor(Math.min(...xs)),Math.ceil(Math.max(...xs))].map(v=>2*v/N-1);
  // For ray slope s, a mesh point offset (u,v) from the root gives
  // rootX - guardX = ex - x + s*(ez-rootZ) - (u+s*v).
  // The disk of radius r bounds the last term by r*hypot(1,s).
  // Any graph edge is at or south of north, and at least one point
  // must be in front of the eye. For fixed s the upper bound on range
  // is convex in rootZ, and vice versa, so its corner maximum suffices.
  const range=Math.max(...slopes.flatMap(s=>[north,ez+radius].map(rootZ=>
    Math.hypot(Math.abs(ex-x+s*(ez-rootZ))+radius*Math.hypot(1,s),rootZ-z))));
  const placed=Math.hypot(expected.at[0]-x,expected.at[1]-z);
  assert(north<=expected.at[1]&&placed<=range&&Number.isFinite(range)&&catchR>0);
  return {north,radius,slopes,range,placed,catchR};
}
for(const id of Object.keys(old.r.shots)){
  const [x0,x1,a,b,c,d,y0,y1]=await Promise.all([old,trial,...readOld,...readNew,...without].map(t=>frame(t,id)));
  if(!active.includes(id)){
    assert(x0.equals(x1));
    if(y0){
      assert(y0.equals(y1));
      if(!at(without[0].r,id).draw.swapped)assert(x0.equals(y0));
    }
    continue;
  }
  for(const eye of [0,1]){
    const row=at(old.r,id),left=polygons(row,eye),right=polygons(at(trial.r,id),eye);
    const skin=mask(draw(old.r,id,eye));
    const z={id,step:row.step,eye:row.views[eye].eye,skin:0,diff:0,byText:0,other:0,unchanged:0,
      total:counts(),thresholds:counts(),box:[N,N,-1,-1]};
    if(y0){
      z.action={outside:0,old:counts(),moved:counts(),matched:0,exact:counts(),mask:[]};
      z.envelope=envelope(draw(trial.r,id,eye),row,right.panel);
    }
    for(let y=0;y<N;y++)for(let x=0,k=(y*2+eye)*N*3;x<N;x++,k+=3){
      const u=x+.5,v=y+.5,was=left.panel.inside(u,v),now=right.panel.inside(u,v);
      if(diff(x0,x1,k))assert(was||now,'change beyond the two panels');
      if(y0){
        if(diff(x0,y0,k)||diff(a,b,k))assert(was,'old omission outside panel');
        if(diff(x1,y1,k)||diff(c,d,k))assert(now,'new omission outside panel');
        if(diff(y0,y1,k)||diff(b,d,k))assert(was||now,'unrelated change without action');
      }
      if(!skin[y*N+x])continue;
      z.skin++;
      const pre=diff(x0,a,k),post=diff(x1,c,k);
      count(z.total,pre,post);
      if(y0&&!right.slab.inside(u,v)){
        const o=z.action;o.outside++;
        // For each placement compare the figure against *its own* empty
        // control with seconds still on, then with the action back on.
        count(o.old,diff(y0,b,k),pre);
        count(o.moved,diff(y1,d,k),post);
      }
      if(pre===post){z.unchanged++;continue;}
      z.diff++;
      // Strict lower bound. Demand a new actual action letter at this
      // pixel in the matched empty controls, no old board here and no
      // tablet. Do not charge the timer, notice, silhouette box or shadows.
      if(!now||was||right.slab.inside(u,v)||!diff(c,d,k)||diff(a,b,k)){z.other++;continue;}
      z.byText++;
      // Stricter than the original lower bound. The omission actually
      // changes the occupied room. Each trial RGB triplet without action
      // must return exactly to BOTH original controls at this coordinate,
      // in the occupied AND the empty room. A moved timer, warning, or
      // antialiased junction that fails that equality earns no credit.
      if(y0&&diff(x1,y1,k)&&!diff(x0,y0,k)&&!diff(y0,y1,k)&&!diff(b,d,k)){
        const o=z.action;o.matched++;
        count(o.exact,pre,post);
        if(pre>8&&post<=8)o.mask.push(y*N+x);
      }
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
    if(y0){
      const o=z.action;assert(o.matched<=z.byText&&z.byText<=o.outside&&o.outside<=z.skin);
      eq(o.mask.length,o.exact[1].lost);
      for(const [j,v] of o.exact.entries()){
        for(const f of ['lost','new','original','trial'])assert(v[f]<=z.thresholds[j][f]);
        assert(v.lost<=o.moved[j].lost);
        for(const t of [v,o.old[j],o.moved[j]]){eq(t.net,t.new-t.lost);eq(t.net,t.trial-t.original);}
      }
      console.log('target present, words removed',id,z.eye,'exactly restored >8',o.exact[1].lost,
        'of',z.thresholds[1].lost,'all action losses',o.old[1].lost,'to',o.moved[1].lost);
    }
    console.log('room',id,z.eye,'silhouette',z.skin,'all >8',z.total[1],'changed under new action',z.byText,
      'strong lost',z.thresholds[1].lost,'over',z.box?.join(',')??'none');
    out.rows.push(z);
  }
}
eq(out.rows.length,8);
if(without.length)console.log('R436 fixed view, staged range',out.rows[0].envelope.placed,
  'upper bound for trial panel',Math.max(...out.rows.map(z=>z.envelope.range)),'catch radius setting',catchR);
for(const [tag,digest] of Object.entries(reports))eq(hash(read(source(tag)+'report.json')),digest);
const bytes=JSON.stringify(out)+'\n';
if(process.env.ROOM_REPORT){check(process.env.ROOM_REPORT);write(w+'valve-room-'+process.env.ROOM_REPORT+'.json',bytes,{flag:'wx'});}
console.log('R436 direct room readback',bad.length,'negative controls',hash(bytes));
if(out.rows.some(z=>z.thresholds[1].lost))process.exitCode=2;
