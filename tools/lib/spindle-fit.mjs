// R765. Clearance is not the same as a grip. On two horizontal cuts
// through the moving glove, measure the wrap and gap around the actual
// leather. This does not infer a grasp force or a solid from a thin mesh.
// node tools/lib/spindle-fit.mjs
import * as T from 'three';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {exposed} from './alms-contact.mjs';
import {capture} from './alms-plates.mjs';
import {seed} from './alms-check.mjs';
import {prepare,run} from './tins-route.mjs';
import {layout} from './spindle-check.mjs';
import {mount,radius} from './spindle-object.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const mm=v=>Math.round(v*1e6)/1e3;
function sliced(parts,inv,h){
  const faces=[];
  for(const {pts,idx} of parts){
    const v=pts.map(p=>V().fromArray(p).applyMatrix4(inv));
    for(let j=0;j<idx.length;j+=3){
      const a=v[idx[j]],b=v[idx[j+1]],c=v[idx[j+2]];
      if(Math.min(a.y,b.y,c.y)<=h&&Math.max(a.y,b.y,c.y)>=h)faces.push([a,b,c]);
    }
  }
  assert(faces.length>0);
  return faces;
}
function slice(scene,glove,name){
  const inv=glove.group.matrixWorld.clone().invert();
  const joint=glove.mesh.skeleton.bones.find(b=>b.name===name+'2');
  const h=V().setFromMatrixPosition(joint.matrixWorld).applyMatrix4(inv).y;
  const sleeve=sliced(scene.prop.filter(p=>['handle','stitch'].includes(p.piece)),inv,h);
  const skin=sliced(scene.glove,inv,h);
  const origin=V(radius,h,0),ray=new T.Ray(origin,V()),p=V(),profile=[];
  for(let j=0;j<360;j++){
    const a=j*Math.PI/180;ray.direction.set(Math.cos(a),0,Math.sin(a));
    let inner=0,outer=Infinity;
    for(const f of sleeve)if(ray.intersectTriangle(...f,false,p))inner=Math.max(inner,p.distanceTo(origin));
    for(const f of skin)if(ray.intersectTriangle(...f,false,p))outer=Math.min(outer,p.distanceTo(origin));
    assert(inner>.012&&inner<.014&&outer>inner);
    profile.push(Number.isFinite(outer)?mm(outer-inner):null);
  }
  const seen=profile.filter(v=>v!==null);
  const air=profile.map(x=>x===null?'_':'.').join('');
  const opening=Math.min(360,Math.max(0,...[...(air+air).matchAll(/_+/g)].map(m=>m[0].length)));
  return {level:mm(h),rays:seen.length,opening,closest:Math.min(...seen),
    within5:seen.filter(v=>v<=5).length,profile:hash(profile)};
}
export async function fit(install=mount,pattern=layout,route=()=>exposed('drop'),fixture){
  const pool=fixture??await prepare('N29'),tests={};
  const steps=[314,315,351,363,442,443,475];
  for(const hand of ['left','right']){
    const rows=tests[hand]=[];
    await run(pool,route(hand),{hand,seed,mount:install,observe(q){
      const step=q.b.steps;
      if(!steps.includes(step))return;
      const scene=capture(q,true,pattern),held=q.b.holding===q.i;
      eq(held,step!==314&&step!==442);
      // At rest transforms can leave a sub-picometre residue. A held
      // shaft must still be exactly home, per the linkage check.
      if(held)eq(q.trial.joint.extension,0);
      else assert(Math.abs(q.trial.joint.extension)<1e-10);
      const row={step,held};
      for(const name of ['ring','little'])row[name]=slice(scene,pool.hands.left,name);
      rows.push(row);
      console.log('Sections',hand,step,JSON.stringify(row));
    }});
    eq(rows.map(t=>t.step),steps);
    for(const row of rows){
      const metrics=({level,rays,opening,closest,within5})=>[level,rays,opening,closest,within5];
      eq(metrics(row.ring),row.held?[-11,198,162,1.196,108]:[-11,175,185,1.196,75]);
      eq(metrics(row.little),row.held?[-32,178,182,3.504,46]:[-32,167,193,3.504,46]);
    }
  }
  const digest=hash(tests);
  console.log('Fit',digest);
  return tests;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await fit();
