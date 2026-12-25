// R689. Compare actual, articulated skin against the finite box.
// Intersections at the back of the enlarged close-up are still
// intersections even if no *view* ray meets the wood before the head.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Box3,Triangle} from 'three';
import {hash,rules} from './listener-walk.mjs';
import {contact} from './pass-room.mjs';
import {round} from './creature-geometry.mjs';
import {wood} from './crossing-cover.mjs';
import {walk,poses,marks} from './gable-track.mjs';
import {source,across,outside,inside} from './gable-source.mjs';

const eq=assert.deepStrictEqual,V=(...x)=>new Vector3(...x);
export function guide({a,q,aim,state,start},fn=across){
  fn(state,{...aim,head:{pitch:state.pitch}},start,q.w,rules.stage.catch,a.r,V(),q.undo,q.flat);
}
function hit({values,pts,tri},walls){
  const box=new Box3().setFromPoints(values);
  const test=walls.filter(w=>box.intersectsTriangle(w));
  if(!test.length)return false;
  const t=new Triangle();
  for(const [i,j,k] of tri){
    t.set(pts[i],pts[j],pts[k]);
    if(t.getArea()>0&&test.some(w=>contact(t,w)))return true;
  }
  return false;
}
export function sweep({a,eyes},p,oak){
  const inv=eyes.map(e=>new Matrix4().fromArray(e.view).invert());
  const proj=eyes.map(e=>new Matrix4().fromArray(e.proj));
  const rows=[];
  for(const x of p){
    a.at(x.pose);
    const g=a.geometry(),head=g.find(q=>q.name==='head'),touch=g.filter(q=>hit(q,oak.faces)).map(q=>q.name);
    const borders=inv.map((m,i)=>{
      const vs=head.values.map(v=>v.clone().applyMatrix4(m));
      const near=Math.min(...vs.map(v=>-v.z));
      const ndc=vs.map(v=>v.applyMatrix4(proj[i]));
      const ext=new Box3().setFromPoints(ndc);
      const px=[1+ext.min.x,1-ext.max.x,1+ext.min.y,1-ext.max.y].map(v=>Math.floor(v*320));
      return near>0?[round(near),...px]:null;
    });
    rows.push({k:x.k,touch,borders});
  }
  return rows;
}
export function runs(xs){
  const groups=[];
  for(const v of xs){
    const prev=groups.at(-1);
    if(prev&&prev[1]+.25===v)prev[1]=v;
    else groups.push([v,v]);
  }
  return groups;
}
export function physical(poses,rows){
  const parts=[...new Set(rows.flatMap(t=>t.touch))];
  const hits=Object.fromEntries(parts.map(name=>[name,runs(rows.filter(r=>r.touch.includes(name)).map(r=>r.k))]));
  const whole=runs(rows.filter(r=>r.borders.every(b=>b&&Math.min(...b)>0)).map(r=>r.k));
  return {...marks(poses),hits,whole,stamp:hash(rows)};
}
export async function test(d,log=false,fn=across){
  const track=await walk(d),oak=await wood(),base=poses(track),trial=poses(track,x=>guide(x,fn));
  const pairs=[base,trial].map(p=>sweep(track,p,oak));
  const report={trial:source('.',fn).trial,trace:track.trace,original:physical(base,pairs[0]),test:physical(trial,pairs[1])};
  eq(hash(base),'d9673556e2c373021dd7576e3ca84a9467733b4fbed5c3caded27bcd4e57e0e8');
  for(const [i,x] of trial.entries()){
    if(x.k===0||x.k>=41)eq(x.pose,base[i].pose,'protected '+x.k);
    // The first unchanged pose can still follow a changed pose. Compare
    // travel only when both ends of the 1/60 s interval are protected.
    if(x.k===0||x.k>=42)eq(x.travel,base[i].travel);
  }
  if(log){
    console.log('Geometry',JSON.stringify(report));
    for(const [i,x] of trial.entries())if(Number.isInteger(x.k)&&x.k<=44){
      const r=pairs[1][i];
      console.log('Trial',x.k,x.lit?'lit':'dim',...x.at[0],x.nearest,x.part,x.rear,
        r.touch.join(','),r.borders.map(b=>b?.slice(1).join(' ')??'-').join(' / '));
    }
  }
  return {track,base,trial,pairs,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [, ,d,id='C']=process.argv,fn={A:outside,B:inside,C:across}[id];assert(fn);
  const {report}=await test(d,true,fn);
  console.log('Shell',hash(report));
}
