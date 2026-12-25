// R686. Size the top of the H16 opening from the R685 player lenses.
// No scene redraw or assumption that the sight test uses these rays.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {pathToFileURL} from 'node:url';
import {open} from './diorama-run.mjs';
import {pane,projection} from './diorama-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,n=640;
export const anchor='c6375240364b4dc8a2f10ec9de218174753058190314a3e3c0706f9dbeffcbc3';
// R685 used three dictionaries. A single uninterrupted rerun has one.
// Compare every decoded visit, accounting for the order concurrent GETs
// finish but not changing their content, multiplicity, or game events.
export function original({result,store}){
  const sequence=Object.values(result).map(({v})=>
    hash({...v,requests:v.requests.map(r=>hash(r)).sort()}));
  eq(hash(sequence),'b261d7d2da16384237bfaebb424f7f0b74c18425459c1aec8b697dcb89072c52');
  return hash(store);
}
const v=a=>new Vector3().fromArray(a),mat=a=>new Matrix4().fromArray(a);
const rounded=x=>+x.toFixed(6);
const range=values=>{
  if(!values.length)return null;
  values.sort((a,b)=>a-b);
  return [0,.5,.95,1].map(q=>rounded(values[Math.floor((values.length-1)*q)]));
};
export function rayAt(lens,h){
  // view is the eye's world matrix. Use the saved asymmetric frustum
  // and the two distinct origins, including during the forward lean.
  const world=mat(lens.view),o=new Vector3().setFromMatrixPosition(world);
  const inv=world.multiply(mat(lens.proj).invert()),c=v(h.place),F=v(h.at).sub(c);
  const far=F.length();F.normalize();assert(Math.abs(far-.5)<1e-8);
  const R=new Vector3(-F.z,0,F.x),d0=far-o.clone().sub(c).dot(F);
  return (x,y)=>{
    const d=new Vector3(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(inv).sub(o);
    const t=d0/d.dot(F);
    if(!(t>0))return null;
    const q=o.clone().addScaledVector(d,t).sub(c);
    return {x:q.dot(R),y:q.y,glass:pane(o.toArray(),d.toArray())};
  };
}
export function trace({s,b,r},e){
  const lens=s.draw.eyes[e],h=r.hide,at=rayAt(lens,h);
  eq([h.i,h.on,h.dim,h.place,h.side,h.corner],[15,true,.25,[38.6,1.62,14],null,null]);
  const spans=projection(s.drawnPose.head,lens,e);
  eq(spans,s.head[e]);
  const seen=compareEye(b.held,b.pursuer,n,e,spans);
  const unlined=compareEye(b.slot,b.slotPursuer,n,e,spans);
  const heights=[],horizontal=[],glass=[],rays=[];
  for(const [start,len] of spans)for(let j=start;j<start+len;j++){
    const y=Math.floor(j/n),x=j%n,i=3*((y*2+e)*n+x);
    const sum=a=>a[i]+a[i+1]+a[i+2];
    if(Math.abs(sum(b.slot)-sum(b.slotPursuer))<=9)continue;
    const p=at(x,y);assert(p);
    rays.push([j,p.x,p.y,p.glass]);
    if(!p.glass)continue;
    glass.push(p.glass[1]);horizontal.push(p.x);
    if(p.x>=-h.left&&p.x<=h.right)heights.push(p.y);
  }
  eq(rays.length,unlined.headStrong);
  return {step:s.step,e,live:seen.headStrong,withoutLining:rays.length,glass:glass.length,
    withinWidth:heights.length,aboveOld:heights.filter(y=>y>h.over+h.soft.over).length,
    height:range(heights),x:range(horizontal),glassHeight:range(glass),trace:hash(rays)};
}
export function analyse({result,store}){
  original({result,store});
  const rows=[];
  for(const mode of ['still','lean']){
    const shots=result[mode].observations.filter(t=>t.b.slot);
    eq(shots.map(t=>t.s.step),[4726,4801,5041,5071]);
    for(const shot of shots)for(const e of [0,1])rows.push({mode,...trace(shot,e)});
  }
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const rows=analyse(await open(process.argv[2]));
  for(const row of rows)console.log('Rays',JSON.stringify(row));
  console.log('Geometry',hash(rows));
}
