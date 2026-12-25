// R689. A stationary recording cannot certify a headset user who turns
// after contact. Leave the body, rule contact and skinned animation
// alone. Vary only the tracked head in the XR presentation. This is a
// geometry stress test, not extra controller recordings or player data.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Euler,Vector3,Box3,Triangle} from 'three';
import {walk} from './gable-track.mjs';
import {hash,sha,rules,hz,map} from './listener-walk.mjs';
import {across} from './gable-source.mjs';
import {round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
const eq=assert.deepStrictEqual,C=rules.stage.catch;
const rad=x=>x*Math.PI/180,V=(...a)=>new Vector3(...a);
const turn=(a,b,w)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*w;
const rot=(pitch,yaw)=>new Matrix4().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ'));

// No sampling of corners, bounds or joints as substitutes for the skin.
// A common rigid transform on a rig is an inverse transform on each
// lens. Check minimum distance against the same triangles in that frame.
const t=new Triangle(),point=V();
function closest(g,lenses){
  let best=Infinity,hit=null;
  for(const {box,name,tri,pts} of g)for(const [e,o] of lenses.entries()){
    if(box.distanceToPoint(o)>=best)continue;
    for(const [i,j,k] of tri){
      t.set(pts[i],pts[j],pts[k]);if(!t.getArea())continue;
      const d=t.closestPointToPoint(o,point).distanceTo(o);
      if(d<best){best=d;hit=[name,e?'right':'left'];}
    }
  }
  return [round(best),...hit];
}
function release(path){
  const {a,state,start,aim,saved}=path,checks=[];
  const one=saved.get(hz*C.turn);
  for(const p of [
    {...state,phase:'entering'},{...state,phase:'hidden'},{...state,focus:null},
    {...state,focus:{...state.focus,open:true}},
    ...map.hides.filter(o=>o.code!=='H11').map(o=>({...state,focus:{...state.focus,o:{piece:map.furn.find(q=>q.id===o.obj)}}}))
  ]){
    a.at(one.pose);
    across(p,{...aim,head:{pitch:state.pitch}},start,one.w,C,a.r,V(),one.undo,one.flat);
    eq(a.take(),one.pose);checks.push([p.phase,p.focus?.o?.piece?.id,p.focus?.open]);
  }
  eq(checks.length,26);
  for(const [from,look] of [[start,Math.PI],[[start[0],state.z-.1],aim.look]]){
    a.at(one.pose);
    across(state,{...aim,look,head:{pitch:state.pitch}},from,one.w,C,a.r,V(),one.undo,one.flat);
    eq(a.take(),one.pose);checks.push([from,look]);
  }
  return checks;
}

// A short Euclidean distance is only a warning. A surface may be
// behind the viewer or beyond an image edge. At selected warnings,
// reproject the *full* skin at both cutoffs, using the recorded eye
// projections and 640 x 640 sample grid. The ray tests in nearLoss
// use the actual meshes, not a sphere standing in for the head.
function inspect(path,row,k){
  const {a,eyes,trace,saved,aim}=path,q=saved.get(k);
  const pitch=rad(row.pitch),yaw=rad(row.yaw),centre=V(aim.hx,aim.eye,aim.hz+row.dz);
  const blade=pitch*(pitch>0?(+q.u.toFixed(3))**2:q.w);
  const frame=rot(blade,turn(trace.turn,yaw,q.w)).setPosition(centre);
  const flat=new Matrix4().makeRotationY(trace.turn).setPosition(...q.flat);
  const reverse=flat.multiply(frame.invert()).premultiply(q.undo.clone().invert());
  const r=row.data[k];eq(r.k,k);
  a.at(q.pose);
  const half=path.lenses[0].distanceTo(path.lenses[1])/2;
  const actual=eyes.map((eye,e)=>{
    const cam=rot(pitch,yaw).setPosition(centre).multiply(new Matrix4().makeTranslation(e?half:-half,0,0));
    if(!row.yaw&&row.pitch===-25&&!row.dz)
      cam.elements.forEach((v,j)=>assert(Math.abs(v-eye.view[j])<2e-6,'recorded eye '+e+' component '+j));
    const check=offset=>{
      const eyeInRig=cam.clone().premultiply(new Matrix4().makeTranslation(...offset.map(v=>-v))).premultiply(reverse);
      const lens={camera:eyeInRig.toArray(),view:eye.proj,viewport:[e*640,0,640,640],near:eye.proj[14]/(eye.proj[10]-1)};
      const p=nearLoss(a,lens,true,true);
      return {lost:p.summary.lost,counts:p.summary.counts,extent:p.summary.extent,head:p.surface.front,
        mask:sha(p.removed),check:[p.summary.unclipped.samples,p.summary.clipped.samples]};
    };
    return {before:check([0,0,0]),after:check(r.exact)};
  });
  return {yaw:row.yaw,pitch:row.pitch,dz:row.dz,k,old:r.old,next:r.next,eyes:actual};
}
export async function variations(dir,log=false){
  const path=await walk(dir),{a,state,start,aim,saved,eyes,trace}=path;
  const off=release(path),poses=[],pitch0=state.pitch,heading=trace.turn;
  const near=eyes[0].proj[14]/(eyes[0].proj[10]-1);
  const half=path.lenses[0].distanceTo(path.lenses[1])/2;
  eq([round(near),round(half)],[.05,.0315]);
  const rows=[];
  for(const yaw of [-45,-30,-15,0,15,30,45])for(const pitch of [-45,-25,-10,0,15,30,45])
    for(const dz of [-.1,-.05,0,.1,.18])rows.push({yaw,pitch,dz,data:[]});
  for(let k=0;k<=41;k++){
    const q=saved.get(k);a.at(q.pose);
    const g=a.geometry().map(o=>({...o,box:new Box3().setFromPoints(o.values)}));
    const original=a.r.head.getWorldPosition(V());
    const flat=new Matrix4().makeRotationY(heading).setPosition(...q.flat).invert();
    const fixed=rot(pitch0*q.w,turn(heading,aim.look,q.w)).setPosition(...trace.centre).multiply(flat);
    const check=fixed.clone().multiply(q.undo);
    check.elements.forEach((x,j)=>assert(Math.abs(x-(j%5===0?1:0))<1e-9));
    for(const row of rows){
      const pitch=rad(row.pitch),yaw=rad(row.yaw),centre=V(aim.hx,aim.eye,aim.hz+row.dz);
      const xr={...aim,look:yaw,hz:centre.z,head:{pitch}};
      // The game uses caught().k, rounded to thousandths, when looking up.
      const blade=pitch*(pitch>0?(+q.u.toFixed(3))**2:q.w);
      const stage=rot(blade,turn(heading,yaw,q.w)).setPosition(centre).multiply(flat);
      const move=stage.clone().multiply(q.undo),reverse=move.clone().invert();
      const head=original.clone().applyMatrix4(move);
      const offset=V(),rig={root:{position:offset,scale:a.r.root.scale},head:{getWorldPosition:p=>p.copy(head)}};
      across(state,xr,start,q.w,C,rig,V(),stage.clone().invert(),q.flat);
      if(!k||k===41)eq(offset.toArray(),[0,0,0]);
      const left=V(half*Math.cos(yaw),0,-half*Math.sin(yaw));
      const lenses=[centre.clone().sub(left),centre.clone().add(left)];
      const test=shift=>closest(g,lenses.map(o=>o.clone().sub(shift).applyMatrix4(reverse)));
      const old=test(V()),next=offset.lengthSq()?test(offset):old;
      row.data.push({k,old,next,offset:offset.toArray().map(round),exact:offset.toArray()});
      if(row.yaw===0&&row.pitch===-25&&row.dz===0)poses.push([k,...head.add(offset).toArray().map(round)]);
    }
  }
  const worst=(xs,key)=>xs.reduce((a,b)=>b[key][0]<a[key][0]?b:a);
  const cases=rows.map(({yaw,pitch,dz,data})=>{
    const before=worst(data,'old'),after=worst(data,'next');
    const points=data.filter(x=>x.next[0]<near&&x.old[0]>=near);
    return {yaw,pitch,dz,before:[before.k,...before.old],after:[after.k,...after.next],
      risk:points.length,first:points[0]??null,trace:hash(data)};
  });
  const select=cases.filter(c=>c.risk>0),worstCase=cases.reduce((a,b)=>a.after[1]<b.after[1]?a:b);
  const simple=cases.filter(r=>r.yaw===0&&r.dz===0);
  const report={alternative:'head tracking only',ticks:poses.length,tested:cases.length,
    pairs:poses.length*cases.length,skips:off.length,near,risks:select.length,
    visits:select.reduce((n,c)=>n+c.risk,0),worstCase,recorded:simple.find(r=>r.pitch===-25),mask:hash(off),grid:hash(cases)};
  const picked=new Map();
  const add=(s,k=s?.after[0])=>{
    if(!s)return;
    const i=cases.indexOf(s);
    picked.set(i+':'+k,[rows[i],k]);
  };
  // Match the actual tilt once. Then take a nearby changed tilt,
  // a translation, and the extremes. Do not infer grid-wide losses
  // from these individual reprojections.
  add(report.recorded,32);add(worstCase);
  const byMotion=(a,b)=>Math.abs(a.yaw)+Math.abs(a.pitch+25)+Math.abs(a.dz)*100-
    Math.abs(b.yaw)-Math.abs(b.pitch+25)-Math.abs(b.dz)*100;
  const closestChange=[...select].sort(byMotion);
  for(const s of [closestChange[0],closestChange.find(r=>!r.dz),closestChange.find(r=>r.dz&&!r.yaw),
    closestChange.find(r=>r.pitch===-25&&!r.yaw),closestChange.find(r=>r.pitch>0)])
    if(s)add(s,s.first.k);
  const samples=Array.from(picked.values(),([row,k])=>inspect(path,row,k));
  const example=samples[0];eq(example.eyes.map(e=>[e.before.lost,e.after.lost]),[[0,0],[0,0]]);
  report.reprojections=hash(samples);
  if(log){
    for(const q of simple)console.log('Pitch',q.pitch,q.before,q.after,q.risk);
    for(const t of select)console.log('Risk',JSON.stringify(t));
    for(const s of samples)console.log('Raster',JSON.stringify(s));
    console.log('Scope',hash(report),JSON.stringify(report));
  }
  return {report,cases,poses,samples};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await variations(process.argv[2],true);
