// R704. A coloured pixel alone cannot prove there is a clear path.
// DIORAMA=out/work/diorama532 node tools/lib/faceout-gate.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Ray,FrontSide,BackSide,DoubleSide} from 'three';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {tests} from './faceout-run.mjs';
import {open} from './faceout-window.mjs';
import {inspect} from './faceout-check.mjs';
import {motion,trackOf,surfaces,physical} from './faceout-track.mjs';
import {both} from './faceout-rays.mjs';
import {witnesses} from './faceout-witness.mjs';

const eq=assert.deepStrictEqual,n=640,V=(...a)=>new Vector3(...a);
const M=a=>new Matrix4().fromArray(a),round=x=>+x.toFixed(6);

// An independent second test on a fixed 16-pixel lattice over the
// entire view. Use the triangles after skinning, not an ellipsoid or
// the creature's anchor. Keep the nearest front-facing part and demand
// a real colour difference with the Statue removed at the same pose.
// A conservative 1 mm margin keeps equal-depth seams out of the proof.
function screen(eye,e,groups,wall){
  const o=V().setFromMatrixPosition(M(eye.view));
  const unproject=M(eye.view).multiply(M(eye.proj).invert()),p=V();
  const cache=new Map();
  function pixel(x,y){
    const key=y*n+x;
    if(cache.has(key))return cache.get(key);
    const d=V(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(unproject).sub(o).normalize();
    assert(d.z<0);
    const ray=new Ray(o,d);
    let solid=Infinity,rendered=Infinity,blocker=null;
    for(const [name,faces] of Object.entries(groups)){
      const side=wall[name==='plaster'?'plaster':'steel'].side;
      for(const {a,b,c} of faces){
        if(!ray.intersectTriangle(a,b,c,false,p))continue;
        const z=o.z-p.z;
        if(z<solid){solid=z;blocker=name;}
        if(side===DoubleSide||(side===BackSide?ray.intersectTriangle(c,b,a,true,p):
          ray.intersectTriangle(a,b,c,true,p)))rendered=Math.min(rendered,z);
      }
    }
    const hit={ray,solid,rendered,blocker};cache.set(key,hit);return hit;
  }
  return ({live,pursuer},model)=>{
    let changed=0,skin=0,behind=0,skull=0,open=0;
    const by={},parts={};
    let example=null;
    for(let y=8;y<n;y+=16)for(let x=8;x<n;x+=16){
      const i=3*((2*y+e)*n+x);
      const delta=live[i]+live[i+1]+live[i+2]-pursuer[i]-pursuer[i+1]-pursuer[i+2];
      if(Math.abs(delta)<=9)continue;
      changed++;
      const {ray,solid,rendered,blocker}=pixel(x,y);
      let z=Infinity,part=null;
      for(const {pts,tri,name} of model)for(const [a,b,c] of tri){
        if(!ray.intersectTriangle(pts[a],pts[b],pts[c],true,p))continue;
        if(o.z-p.z<z){z=o.z-p.z;part=name;}
      }
      if(!part||z+.001>=rendered)continue;
      assert(z>0);skin++;
      if(z+.001<solid)open++;
      if(z<=solid+.001)continue;
      behind++;skull+=+(part==='head');
      by[blocker]=(by[blocker]??0)+1;parts[part]=(parts[part]??0)+1;
      if(!example||part==='head'&&example.part!=='head'||
          part===example.part&&Math.abs(delta)>Math.abs(example.delta)){
        example={x,y,part,delta,blocker,solid:round(solid),skin:round(z),
          live:[...live.subarray(i,i+3)],absent:[...pursuer.subarray(i,i+3)]};
      }
    }
    assert(skull<=behind&&behind+open<=skin&&skin<=changed);
    return {changed,skin,behind,skull,open,by,parts,example};
  };
}
export function bodyRays(path,raw,groups,print=false){
  const {eyes,wall,taps,times}=path,{a,frames}=raw;
  const see=eyes.map((eye,e)=>screen(eye,e,groups,wall));
  const rows=taps.map(({b},i)=>{
    const age=times[i];
    const q=frames[4*age];eq(q.k,age);a.at(q.pose);
    const model=a.geometry();
    for(const {mesh} of model){
      const {side,transparent,depthTest,depthWrite}=mesh.material;
      eq([side,transparent,depthTest,depthWrite],[FrontSide,false,true,true]);
      assert(mesh.matrixWorld.determinant()>0);
    }
    const pair=see.map(read=>read(b,model));
    if(print&&tests.includes(age))console.log('Skin rays',JSON.stringify([age,...pair]));
    return pair;
  });
  const keys=['changed','skin','behind','skull','open'];
  const first=Object.fromEntries(keys.map(k=>[k,[0,1].map(e=>times[rows.findIndex(r=>r[e][k])]??-1)]));
  const totals=Object.fromEntries(keys.map(k=>[k,[0,1].map(e=>rows.reduce((v,r)=>v+r[e][k],0))]));
  const summary={first,totals,stamp:hash({times,rows})};
  if(print)console.log('Mesh summary',JSON.stringify(summary));
  return {rows,summary};
}
export async function gate(print=false){
  const data=await open('latched'),path=trackOf(data),raw=await motion(),groups=await surfaces(path);
  const {film,summary:visit}=inspect(data);
  const shape=physical(raw,path,groups,print);
  if(print)console.log('Body',JSON.stringify(shape.summary));
  const sight=both(path,raw,groups,film,print),mesh=bodyRays(path,raw,groups,print);
  const direct=await witnesses(path,raw,mesh,print);
  const failed=[];
  if(!shape.summary.qualified)failed.push('clearance');
  if(shape.summary.intersections.length)failed.push('solid contact');
  if(sight.summary.totals.coveredStrong.some(Boolean))failed.push('covered footprint');
  if(mesh.summary.totals.behind.some(Boolean))failed.push('visible behind solid');
  if(visit.first.clears.some(x=>x<0||x>=40))failed.push('no earlier contrast');
  const proof={record:visit.store,steps:film.length,times:path.times,triangles:Object.values(groups).map(g=>g.length),
    shape:shape.summary,sight:sight.summary,mesh:mesh.summary,direct:direct.summary,first:visit.first,failed};
  if(print)console.log('Decision',hash(proof),JSON.stringify(proof));
  return {proof,shape,sight,mesh,direct};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);await gate(true);
}
