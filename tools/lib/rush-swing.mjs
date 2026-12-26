// R729. Is the 90-degree hinge in the way of a previously clear part?
// Model alternate opening angles without changing the aperture or backing.
// node tools/lib/rush-swing.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Triangle} from 'three';
import {map,hash} from './listener-walk.mjs';
import {trial} from './rush-depth.mjs';
import {recorded,folder} from './rush-replay.mjs';
import {distances} from './parallax-depth.mjs';

const eq=assert.deepStrictEqual,hands=['left','right'],original=[90,105,120,135,150,165,180];
const box=map.furn.find(f=>f.id==='sarcophagus'),z=Math.fround(box.y0);
const f=Math.fround;
export function more(set,hand,degrees){
  const pin=f(hand==='left'?box.x0:box.x1),dir=hand==='left'?-1:1;
  const angle=(degrees-90)*Math.PI/180,s=Math.sin(angle),c=Math.cos(angle);
  const lid=set.faces.filter(q=>q.name==='lid'||q.name==='reverse lid');eq(lid.length,36);
  return lid.map(({tri,name})=>{
    const rotated=tri.map(p=>{
      eq(p.x,pin);const d=z-p.z;
      return p.clone().set(f(pin+dir*d*s),p.y,f(z-c*d));
    });
    const area=xs=>new Triangle(...xs).getArea();
    assert(Math.abs(area(rotated)-area(tri))<1e-5);
    return {name,tri:rotated};
  });
}

export async function arc(run=recorded(),angles=original){
  eq(angles[0],90); // Always cross-check the actual trial before varying the opening.
  assert(angles.every(a=>Number.isFinite(a)&&a>=90&&a<270));
  const saved=new Map(),rows=[];
  const {evidence}=await trial(run,({age,e,actor,closed,left,right,q,camera,sets})=>{
    if(age<7)return;
    if(!saved.has(camera))saved.set(camera,hands.map(hand=>angles.map(a=>
      distances(camera,more(sets[hand],hand,a)).depth)));
    const masks=saved.get(camera);
    const byHand={};
    for(const [i,h] of hands.entries()){
      const prior=i?right:left;
      const losses=angles.map(angle=>({angle,total:0,parts:{}}));
      for(let j=0;j<actor.owner.length;j++){
        const id=actor.owner[j],d=actor.depth[j];
        if(!id||closed.depth[j]>d)continue;
        if(prior.depth[j]>d)assert(['lid','reverse lid'].includes(prior.names[prior.owner[j]]));
        for(let k=0;k<angles.length;k++)if(masks[i][k][j]>d){
          const t=losses[k],part=actor.names[id];
          t.total++;t.parts[part]=(t.parts[part]??0)+1;
        }
      }
      eq(losses[0].total,q[h].all.lost);
      for(const [part,count] of Object.entries(q[h].parts))eq(losses[0].parts[part]??0,count.lost);
      byHand[h]=losses;
    }
    rows.push({age,e,byHand});
  });
  eq([hash(evidence),saved.size,rows.length],['ffb105e0b8a66092e791f0cc60905a65b517bcffca97db5144e89f3165e8297d',2,156]);
  const summary=hands.flatMap(hand=>angles.map((angle,k)=>({
    hand,angle,eyes:[0,1].map(e=>{
      const a=rows.filter(r=>r.e===e).map(r=>({age:r.age,...r.byHand[hand][k]}));
      const parts={};
      for(const r of a)for(const [part,n] of Object.entries(r.parts))parts[part]=Math.max(n,parts[part]??0);
      const max=Math.max(...a.map(t=>t.total));
      return {poses:a.filter(t=>t.total>0).length,parts,max,age:max?a.find(t=>t.total===max).age:null};
    })
  })));
  return {summary,hash:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await arc(recorded(process.argv[2]??folder));
  for(const row of proof.summary)console.log('Swing',JSON.stringify(row));
  console.log('Arc',hash(proof),proof.hash);
}
