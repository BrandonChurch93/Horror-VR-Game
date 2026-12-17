// R430. Optional cross-check of VR 229's recorded *placements*. No import
// from the reporting script or its branch. Use the skin measured in Chromium,
// not a duplicate of the finger recipe, and the original parts on disk.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {Matrix4,Vector3} from 'three';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {XR} from '../../src/xr/numbers.js';
import {contact,faces} from './repair-grasp-geometry.mjs';

const events=['before: the open hand at the part','take','retake','mid-turn','completion',
  'first opening after','half a second after the opening'];
const V=a=>new Vector3().fromArray(a),M=a=>new Matrix4().fromArray(a);
const maxDelta=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
export function replay(report,ref,local,inputs){
  assert.equal(report.dirty,false);
  assert.equal(report.base,'4939cbdf9799634cb84b8e3dc9eacfad58dfa2a8');
  assert.equal(report.rows.length,inputs.takes.length*events.length);
  for(const [f,item] of Object.entries(report.files)){
    assert(['hands/left.glb','props/case_key.glb','props/window_latch.glb'].includes(f));
    const bytes=read('public/'+f);assert.equal(bytes.length,item.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);
  }
  assert.equal(Object.keys(report.files).length,3);
  for(const hand of ['left','right'])assert.deepEqual(report.gripOffset[hand],metaQuestTouchPlus.layout[hand].gripOffsetMatrix);
  assert.equal(report.numbers.grip,XR.fix.grip);assert.equal(report.numbers.hold,XR.fix.hold);
  const takes=report.rows.filter(x=>x.moment==='take').map(x=>[
    x.code,x.usingController,x.place,x.rig.position,x.rig.yawDeg,x.controller.ray.position,
    x.controller.ray.orientation,x.game.gripPoint,x.controller.buttons.trigger]);
  assert.deepEqual(inputs.takes,takes);
  const rows=[];
  for(const [code,hand,place] of takes){
    const group=report.rows.filter(r=>r.code===code&&r.usingController===hand&&r.place===place);
    const job=ref.get(code);assert.deepEqual(group.map(r=>r.moment),events);
    for(const [i,r] of group.entries()){
      const {glove,game,count,controller,partPose}=r;
      const down=i>=1&&i<=4,mirrored=hand==='right';
      assert.equal(r.part,job.part.body+'@'+code);assert.equal(controller.handedness,hand);
      assert.equal(r.light,mirrored?'left':'right');assert.equal(glove.mirrored,mirrored);
      assert.equal(game.takes,[0,1,2,2,2,2,2][i]);assert.equal(game.lets,[0,0,1,1,1,2,2][i]);
      assert.equal(controller.buttons.grip,down);assert.equal(controller.buttons.trigger,down&&place==='Bt');
      assert(game.withinGrip&&game.withinHold&&game.far_mm<=1000*XR.fix.grip);
      assert.equal(game.held,down);assert.equal(game.use,down);
      assert.equal(count.secs,job.spec.secs);
      if(i<=1){assert.equal(count.prog,job.first);assert.equal(game.value,job.part.from);}
      if(i>=4){
        assert(count.fixedAt>=0);assert.equal(count.prog,job.spec.secs);assert.equal(game.value,job.part.to);
        assert.equal(count.fixedAt,group[4].count.fixedAt);
      }
      const pose=M(glove.matrixWorld);
      assert(Math.abs(pose.determinant()-1)<5e-6);
      assert(maxDelta(glove.palmMiddleWorld,game.fixHand)<=1e-5);
      assert(maxDelta(pose.elements.slice(12,15),glove.palmMiddleWorld)<=1e-5);
      const {firstFinger,otherThreeAndThumb}=glove.closed;
      const curl=[firstFinger,otherThreeAndThumb];
      assert.deepEqual(curl,[Number(controller.buttons.trigger),Number(down)]);
      const skin=local.get(curl.join(','));
      assert(skin&&skin.index.length===glove.triangles*3);
      if(mirrored)pose.multiply(new Matrix4().makeScale(-1,1,1));
      // Match getVertexPosition: the common translation is weighted too.
      const origin=new Vector3().setFromMatrixPosition(pose);
      const points=skin.points.map((v,n)=>V(v).applyMatrix4(pose)
        .addScaledVector(origin,skin.sums[n]-1).toArray());
      const parent=M(partPose.matrixWorld);
      // Six decimals on transforms, three on angles. Do not silently
      // substitute the part pose for the hand or compare rounded pair counts
      // as if they were computed from full-precision vertices.
      assert(maxDelta(parent.elements,job.world(game.value).elements)<1e-5);
      assert(maxDelta(game.gripPoint,job.point(game.value))<1e-5);
      const result=contact(faces({...skin,points}),faces(job.model(parent)));
      rows.push({code,hand,place,moment:r.moment,held:down,stated:r.cross.pairs,pairs:result.pairs,
        measureMm:result.gapMm,statedMm:r.gap_mm,witness:result.witness});
    }
    assert.equal(group[5].picture-group[4].picture,1);
    assert.equal(group[6].picture-group[5].picture,30);
  }
  const differences=rows.filter(r=>r.pairs!==r.stated);
  const verdicts=rows.filter(r=>Boolean(r.stated)!==Boolean(r.pairs));
  const gapError=Math.max(...rows.map(r=>Math.abs(r.measureMm-r.statedMm)));
  console.log('Nominal poses from recorded transforms only:',rows.length,
    'counts differing',differences.length,'cross/no-cross differences',verdicts.length,
    'max difference from rounded surface gap (mm)',gapError);
  console.log('Count differences:',JSON.stringify(differences.map(r=>[r.code,r.hand,r.place,r.moment,r.stated,r.pairs])));
  return {rows,differentCounts:differences.length,differentCrossing:verdicts.length,maxGapDifferenceMm:gapError};
}
