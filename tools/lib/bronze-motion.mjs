// R724. The tape has no display between +42 and +72. Inspect the
// mathematical pose there, including the exact five lit holds. These
// samples are not new renders, a frame-rate test or a comfort judgement.
// node tools/lib/bronze-motion.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {hash,hz,rules} from './listener-walk.mjs';
import {capture,inspect,skin} from './crypt-depth.mjs';
import {control} from './crypt-trial.mjs';
import {sweep,clearance} from './crypt-approach.mjs';
import {headFit} from './crypt-clear.mjs';
import {folder} from './clasp-run.mjs';

const eq=assert.deepStrictEqual,c=rules.stage.catch,round=x=>+x.toFixed(9);
// Tangents of an eye-space ellipsoid to the planes x+t*z=0 and
// y+t*z=0. Compute the uncut silhouette: cropping a head on the way
// in must not look like a reduction in scale. Not a colour mask.
function extent(cam,head){
  const p=cam.proj,m=new Matrix4().fromArray(cam.view).invert().multiply(head).elements;
  eq([cam.vp[2],cam.vp[3],p[0],p[5],p[8],p[9]],[640,640,1,1,0,0]);
  const prod=(a,b)=>m[12+a]*m[12+b]-m[a]*m[b]-m[4+a]*m[4+b]-m[8+a]*m[8+b];
  const z=prod(2,2);assert(z>0&&m[14]<0);
  return [0,1].map(j=>{
    const a=prod(j,2),b=prod(j,j),w=Math.sqrt(a*a-z*b);
    assert(w>0);
    return 640*w/z;
  });
}

function peak(rows,offset,value){
  let max=-1,when;
  for(let i=offset;i<rows.length;i++){
    const a=rows[i-offset],b=rows[i],v=value(a,b);
    if(v>max){when=[a.age,b.age];max=v;}
  }
  assert(when);return [...when,round(max)];
}

export async function motion(v){
  const fit=headFit(),rows=[],pulses=new Map();
  const base=await inspect(v,null,frame=>{
    if(frame.age!==84)return;
    const table=sweep(frame,({name,age,k,beam,rig,aim,mesh,eyes})=>{
      if(name!=='held')return;
      const old=eyes.flatMap(cam=>extent(cam,mesh.head));
      const size=rig.head.scale.clone(),scale=fit.apply(rig,aim,c.clear);
      const candidate=skin(rig),midpoint=clearance(candidate,eyes)[0];
      const now=eyes.flatMap(cam=>extent(cam,candidate.head));
      fit.clear();
      eq(rig.head.scale,size);assert(midpoint>=c.clear);
      const position=head=>new Vector3().setFromMatrixPosition(head);
      eq(position(mesh.head),position(candidate.head));
      const centre=position(candidate.head).toArray();
      if(scale===1)eq(old,now);
      else assert(now.every((x,i)=>x<old[i]));
      const change=now.map((x,i)=>x/old[i]-1);
      if(beam){
        const value=[scale,candidate.bones,...now];
        if(!pulses.has(k))pulses.set(k,value);
        eq(pulses.get(k),value,'pose changed on lit hold '+k);
      }
      rows.push({age,k,beam,scale,old,now,centre,change,midpoint});
    });
    eq(table.compared[2].path,'e89b16028586764b87a590bb88bada94b349fbc010a4b53e8f32beeb942c4645');
  });
  eq(hash(base),control);
  eq([rows.length,pulses.size,rows[0].age,rows.at(-1).age],
    [Math.round(c.face*hz*4)+1,c.flickers,c.turn*hz,(c.turn+c.face)*hz]);
  const maxDelta=field=>(a,b)=>Math.max(...a[field].map((x,i)=>Math.abs(x-b[field][i])));
  const ds=(a,b)=>Math.abs(b.scale-a.scale);
  const moving=rows.filter(x=>x.scale<1);
  const pairs=[1,4].map(offset=>({steps:offset/4,scale:peak(rows,offset,ds),
    relativeToUnfitted:peak(rows,offset,maxDelta('change')),
    rawExtent:peak(rows,offset,maxDelta('old')),fittedExtent:peak(rows,offset,maxDelta('now')),
    travel:peak(rows,offset,(a,b)=>new Vector3(...a.centre).distanceTo(new Vector3(...b.centre)))}));
  const changes=rows.filter((q,i)=>i>0&&q.scale!==rows[i-1].scale);
  for(const q of changes)assert(!q.beam||!rows[rows.indexOf(q)-1].beam);
  // The maxima above include fractional starting phases. Also check the
  // 60 Hz game steps, including each eye separately, as the fit starts.
  // Width or height can keep growing even as the head scale falls.
  const whole=rows.filter(r=>Number.isInteger(r.age));
  const first=Math.floor(moving[0].age),least=Math.min(...rows.map(q=>q.scale));
  const low=rows.find(r=>r.scale===least).age;
  const onset=rows.filter(q=>q.age>=first-1&&q.age<=Math.ceil(low)+1&&
    (Number.isInteger(q.age)||q.age===low||q===moving[0]));
  const stride=peak(whole,1,ds);
  const byStep={low,stride,
    relativeToUnfitted:peak(whole,1,maxDelta('change')),
    fittedExtent:peak(whole,1,maxDelta('now')),
    onset:onset.map(q=>({age:q.age,lit:q.beam,scale:round(q.scale),
      raw:q.old.map(round),fitted:q.now.map(round)}))};
  const examples=rows.filter(q=>[12,22,27,42,72,84].includes(q.age)||
    Math.abs(q.age-moving[0].age)<=.5||pairs.some(p=>p.scale.slice(0,2).includes(q.age)));
  return {hash:hash(rows),samples:rows.length,held:[...pulses.keys()],adjusted:moving.length,
    first:moving[0].age,minimum:round(least),byStep,
    gap:round(Math.min(...rows.map(q=>q.midpoint))),changes:changes.length,pairs,
    examples:examples.map(a=>[a.age,a.beam,round(a.scale),...a.change.map(round)])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=await motion(capture(process.argv[2]??folder));
  console.log('Motion',hash(out),JSON.stringify(out));
}
