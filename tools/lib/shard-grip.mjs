// Keep the extra right-hand follow shot in the contact tests. A mug
// that lands in the right place can still travel through the hand.
// node tools/lib/shard-grip.mjs baseline|strict R597_ROOT GAME SHA_TREE VISIT_DIR...
// baseline documents one known failure on R598. A fix must pass strict.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {Matrix4, Vector3} from 'three';
import {load} from './cover-audit.mjs';
import {inspect,letGo} from './rim-check.mjs';
import {surface,toleranceMM} from './rim-surface.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
const [mode,root,game,tree,...dirs]=process.argv.slice(2);
assert(mode==='strict'||mode==='baseline');
const prior=resolve(root),current=process.cwd();
for(const file of ['public/props/mugs.glb','public/hands/left.glb']){
  assert(read(resolve(prior,file)).equals(read(file)),file);
}
// The original reader also validates the pre-R598 instance registry.
// Leave that test intact; source just the two unchanged meshes there.
let model;
try{process.chdir(prior);model=surface();}finally{process.chdir(current);}
const specs=[
  ['flight-right',15,555],['toss-left',12,491],['carry-left',91,null],['carry-right',91,null],
  ['low',12,4091],['high',12,4091],['tilt-left',21,501],['tilt-right',21,501]
];
eq(dirs.length,specs.length);
const all=[],faults=[];
for(const [i,dir] of dirs.entries()){
  const {v,visit}=load(dir),[name,visible,start]=specs[i];
  eq([v.summary.game,v.summary.tree,v.config.name,v.errors,v.failed,v.blocked,v.stop],
    [game,tree,name,[],[],[],null]);
  const rows=v.visits.flatMap(q=>q.log);
  const {summary,samples,release}=inspect(rows,model);
  eq([summary.n,summary.ok,summary.faults,release.n],[visible,visible,[],start===null?0:12]);
  assert(summary.distance[1]<=toleranceMM);
  const motion=start===null?null:letGo(name,rows);
  if(motion){
    eq(motion.step,start);
    assert(motion.jumpMM<.005&&motion.turnDeg<.005&&motion.skinMM<.005);
  }
  let forwardMM=null;
  if(i<2){
    // Project the last contact, not a nominal wrist offset, onto the
    // actual horizontal direction of travel relative to the controller.
    const a=rows.find(f=>f.step===start-1),b=rows.find(f=>f.step===start);
    const m=new Matrix4().fromArray(a.pad.visual.whole.matrix),last=samples.at(-1);
    eq(last.step,a.step);
    const rim=new Vector3().fromArray(last.nearest.cupUM).multiplyScalar(.000001)
      .applyMatrix4(m).sub(new Vector3().setFromMatrixPosition(m));
    const unit=new Vector3().fromArray(b.thing.at).sub(new Vector3().fromArray(b.gripWorld));
    unit.y=0;assert(unit.length()>.06);
    forwardMM=+(1000*rim.dot(unit.normalize())).toFixed(3);
  }
  for(const cut of release.crossings)faults.push([name,...cut]);
  const row={name,visit,held:summary.ok,distance:summary.distance,contact:summary.signature,forwardMM,
    free:release.n,flight:release.signature,crossings:release.crossings,motion};
  console.log('Contact',JSON.stringify(row));all.push(row);
}
console.log('Intersections',JSON.stringify(faults));
if(mode==='baseline'){
  eq([game,tree],['b5a5e928f063b2daa6e6589fae36414254b95c16','cfe559186edae013f736064551095ed2a9834d31']);
  eq(faults,[[555,26,0],[556,258,0],[557,0,32]].map(t=>['flight-right',...t]));
  console.log('Known failure reproduced, not cleared',hash(all));
}else{
  eq(faults,[],'mugs cross the glove after release');
  console.log('No crossings in these eight recordings',hash(all));
}
