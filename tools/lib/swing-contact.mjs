// R599. Extra live controls for the glove. Use alongside shard-grip strict,
// which still requires all eight original routes. A clear launch on its own
// is not a pass: each held pose must be close and the wrist cannot snap.
// node tools/lib/swing-contact.mjs baseline|strict R597_ROOT GAME TREE DETAIL REVERSE
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {Matrix4,Quaternion,Vector3} from 'three';
import {load} from './cover-audit.mjs';
import {inspect,letGo} from './rim-check.mjs';
import {surface,toleranceMM} from './rim-surface.mjs';
import {hash} from './listener-walk.mjs';
import {previous} from './swing-live.mjs';

const [mode,where,game,tree,...dirs]=process.argv.slice(2),eq=assert.deepEqual;
const baseline=mode==='baseline';
assert(baseline||mode==='strict');eq(dirs.length,2);eq(game===previous,baseline);
const current=process.cwd(),prior=resolve(where);
for(const f of ['public/props/mugs.glb','public/hands/left.glb'])
  assert(readFileSync(f).equals(readFileSync(resolve(prior,f))),f);
let model;
try{process.chdir(prior);model=surface();}finally{process.chdir(current);}
function local(f){
  const z=f.pad.visual;
  const m=new Matrix4().fromArray(z.anchor).invert().multiply(new Matrix4().fromArray(z.glove.world));
  return {p:new Vector3().setFromMatrixPosition(m),q:new Quaternion().setFromRotationMatrix(m)};
}
const mm=n=>+(1000*n).toFixed(5);
const results=[];
for(const [i,dir] of dirs.entries()){
  const {v,visit}=load(dir),name=i?'reverse-right':'detail-right',step=555-i;
  eq([v.config.name,v.config.hand,v.summary.game,v.summary.tree,v.errors,v.failed,v.blocked,v.stop],
    [name,'right',game,tree,[],[],[],null]);
  if(baseline)eq(visit,['6e58f3840aff06a47e4b8bb433bc83fb2358e771d40de2bdf3b25e9947081259',
    '04a504286862108351e9bf686d555ca52a16207d78a6876ecedcc3b3c48a267c'][i]);
  const rows=v.visits.flatMap(q=>q.log);
  const {summary:s,release:r,samples}=inspect(rows,model),exit=letGo(name,rows);
  eq([s.n,s.ok,s.faults,r.n,exit.step],[15-i,15-i,[],12,step]);
  assert(s.distance[1]<=toleranceMM);
  assert(exit.jumpMM<.005&&exit.turnDeg<.005&&exit.skinMM<.005);
  eq(r.crossings,baseline&&!i?[[555,26,0],[556,258,0],[557,0,32]]:[]);
  const take=rows.filter(f=>f.step>=step-4&&f.step<=step);
  eq(take.map(f=>f.step),[-4,-3,-2,-1,0].map(d=>d+step));
  const swing=[];
  for(let k=1;k<take.length;k++){
    const a=take[k-1],b=take[k],u=local(a),v=local(b);
    const gripMM=mm(Math.hypot(...a.gripWorld.map((x,j)=>x-b.gripWorld[j])));
    const rootMM=mm(u.p.distanceTo(v.p)),turnDeg=+(u.q.angleTo(v.q)*180/Math.PI).toFixed(5);
    // A per-step displacement larger than the tracked motion failed in
    // the first prototype. Also report angle, independent of translation.
    assert(rootMM<gripMM&&turnDeg<60,'excessive wrist correction at '+b.step);
    swing.push({step:b.step,rootMM,turnDeg,gripMM});
  }
  const line={name,visit,held:s.ok,distance:s.distance,contact:s.signature,free:r.n,flight:r.signature,
    cuts:r.crossings,exit,swing,tip:samples.slice(-4).map(q=>[q.step,q.nearest.part,q.nearest.cupUM])};
  console.log('Counterturn',JSON.stringify(line));results.push(line);
}
console.log('Extra contact verified',mode,hash(results));
