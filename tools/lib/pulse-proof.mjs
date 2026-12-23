// R640. Reproject the actual letter edges. A wider board can carry smaller
// letters at one end, and a button release can precede the last tablet draw.
// Read real poses in both eyes (or a proposed pose in the offline preflight).
import assert from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspect,compare} from './repair-line-pair.mjs';
import {hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
const eq=assert.deepStrictEqual;
const rect=([l,t,r,b])=>[[l,t],[r,t],[r,b],[l,b]];
const matrix=a=>new Matrix4().fromArray(a);
const span=poly=>poly.map(([x,y],i)=>Math.hypot(poly[(i+1)%4][0]-x,poly[(i+1)%4][1]-y));
function project(eye,m,n){
 const p=matrix(eye.proj).multiply(matrix(eye.view).invert()).multiply(matrix(m.world));
 return (u,v,z=0)=>{
  const q=new Vector4((u-.5)*m.size[0],(.5-v)*m.size[1],z,1).applyMatrix4(p);
  assert(q.w>0&&Math.abs(q.z)<=q.w);
  return [(1+q.x/q.w)*n/2,(1-q.y/q.w)*n/2];
 };
}
// Maximum separation on a tested axis, in eye pixels. Positive is a
// lower bound on Euclidean clearance, not an estimate of legibility.
function gap(a,b){
 let best=-Infinity;
 for(const p of [a,b])for(let i=0;i<p.length;i++){
  const [x,y]=p[i],[s,t]=p[(i+1)%p.length],k=Math.hypot(t-y,s-x);
  if(k===0)continue;
  const axis=([u,v])=>(u*(t-y)-v*(s-x))/k,j=a.map(axis),h=b.map(axis);
  best=Math.max(best,Math.min(...j)-Math.max(...h),Math.min(...h)-Math.max(...j));
 }
 assert(Number.isFinite(best));return best;
}
export function pose(d,board,n,e){
 const lens=d.eyes[e],p=project(lens,board,n),normal=project(lens,d.board,n);
 const [W,H]=d.paint.size;
 const calls=d.calls.filter(([,i])=>e===i).map(([name])=>name);
 const faces=[];
 for(const k of ['tiles','picture','strip','slab']){
  if(!calls.includes(k))continue;
  const at=project(lens,d.faces[k],n);
  const q=rect([0,0,1,1]);
  const poly=q.map(([x,y])=>at(x,y));
  if(k==='slab')for(const z of [-d.depth/2,d.depth/2])for(const [x,y] of q)poly.push(at(x,y,z));
  faces.push([k,poly]);
 }
 for(const q of d.subjects)if(q.e===e&&q.box)faces.push([q.name,rect(q.box)]);
 const margin={},ratios=[];
 for(const {box} of d.paint.parts){
  const part=rect(box),warp=m=>part.map(([x,y])=>m(x/W,y/H));
  const old=span(warp(normal)),now=warp(p),ext=span(now);
  ratios.push(...ext.map((v,i)=>v/old[i]));
  for(const [name,polygon] of faces)margin[name]=Math.min(margin[name]??Infinity,gap(now,polygon));
 }
 const closest=Math.min(...Object.values(margin)),whole=plane(lens,board,n).worst;
 return {margin,closest,whole,ratios};
}
const testCases={release:[136,22584],full:[0,null],key:[47,7220],left:[17,259],right:[17,259]};
export async function control(dir,mode,base=join(dir,'base-'+mode),trial=join(dir,'trial-'+mode)){
 const x=await inspect(base),y=await inspect(trial),pair=compare(x,y);
 eq(mode,x.v.mode);const n=x.v.eye,[count,first]=testCases[mode];
 const rows=[],down=[],restore=[],inks=new Set(),worst={},where={},history=[];
 let moved=0;
 for(const [i,s] of x.v.shots.entries()){
  const t=y.v.shots[i],a=s.frames[0],b=t.frames[0],d=a.draw,f=b.draw;
  eq([s.step,d.drawn,d.ink,d.paint,d.font,d.labels,d.prompt],[t.step,f.drawn,f.ink,f.paint,f.font,f.labels,f.prompt]);
  const same=hash(d.board??null)===hash(f.board??null);
  if(!d.drawn||!d.board){
   if(!same||a.rgb!==b.rgb)down.push([s.step,same,a.rgb===b.rgb]);
   if(s.step===first){
    assert(d.board&&!d.drawn);restore.push([s.step,same,!!a.rgb,a.rgb===b.rgb,!!a.image]);
   }
   continue;
  }
  assert(d.ink);inks.add(d.ink);if(!same)moved++;
  const at=f.board.world.slice(12,15);
  history.push(at);
  for(let e=0;e<2;e++){
   const q=pose(d,f.board,n,e);
   for(const [k,v] of Object.entries(q.margin)){
    if(!(k in worst)||worst[k]>v){worst[k]=v;where[k]=[s.step,e];}
   }
   rows.push({k:s.step,e,...q});
  }
 }
 eq(rows.length,count*2);eq(restore.length,+!!count);
 const ratios=rows.flatMap(q=>q.ratios);eq(ratios.length,count*24);
 const short=(e,j)=>Math.min(...rows.filter(q=>q.e===e).flatMap(q=>q.ratios.filter((v,k)=>k%2===j)));
 const perEye=[0,1].map(e=>({width:short(e,0),height:short(e,1)}));
 const noShrink=ratios.every(x=>Number.isFinite(x)&&x>=1-1e-7);
 const noHit=rows.every(q=>q.whole<=1+1e-7&&q.closest>0);
 const pass=pair.clear&&noHit&&noShrink&&!down.length&&moved===count;
 const distances=history.slice(1).map((z,i)=>Math.hypot(...z.map((v,j)=>v-history[i][j])));
 return {mode,pass,count,moved,perEye,edges:ratios.length,inks:inks.size,noShrink,noHit,
   worst,where,down,restore,largestStep:Math.max(0,...distances),poses:hash(rows),pair};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [kind,dir,...modes]=process.argv.slice(2);assert(['report','gate'].includes(kind));
 const names=modes.length?modes:Object.keys(testCases);eq(names,[...new Set(names)]);
 const result=[];
 for(const mode of names){
   const q=await control(dir,mode);console.log('Clearance',mode,JSON.stringify(q));result.push(q);
 }
 const ok=result.every(x=>x.pass);
 console.log('Projection',ok?'PASS':'HOLD',hash(result),result.reduce((i,r)=>i+r.edges,0),'edges');
 if(kind==='gate')assert(ok);
}
