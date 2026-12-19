// R461 change detector, not a replacement for tools/eyeclear.mjs.
// Compare that tool's two full, unfiltered reports. No exclusion of a
// short start or eye height, no rounding away a flagged sample.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sha} from './locker-night.mjs';

const [oldPath,newPath,...extra]=process.argv.slice(2);
assert(oldPath&&newPath&&oldPath!==newPath&&!extra.length);
const eq=assert.deepEqual;
const arm=r=>r.who==='statue'&&/^(arms|hands) [01]$/.test(r.part);
const key=r=>r.who+' '+r.part;
const bad=r=>Boolean(r.stepsNearer||r.stepsInside||r.stepsCut)||
  r.nearest<.05||(r.deep!==null&&r.deep<.05);
function inspect(path){
  const raw=readFileSync(path),{rows,...grid}=JSON.parse(raw);
  eq([grid.eye,grid.far,grid.least,grid.view,grid.fine,grid.stepsASecond,grid.lastStep],
    ['1.2,1.62,1.7,1.95','0.4,0.7,1.0,1.5',.05,55,2,60,84]);
  eq(rows.length,27);eq(new Set(rows.map(key)).size,rows.length);
  eq(['statue','lamp','listener'].map(who=>rows.filter(r=>r.who===who).length),[8,10,9]);
  for(const r of rows){
    assert(Number.isFinite(r.nearest)&&(r.deep===null||Number.isFinite(r.deep)));
    for(const k of ['stepsNearer','stepsCut','stepsInside'])eq(typeof r[k],'string');
  }
  const limbs=rows.filter(arm);
  eq(limbs.map(key).sort(),['statue arms 0','statue arms 1','statue hands 0','statue hands 1']);
  const failures=rows.filter(bad);
  console.log('Full sweep',path,sha(raw),failures.length?'FAIL':'PASS',failures.map(key));
  console.log('Arm minima',limbs.map(r=>[r.part,r.nearest]));
  // The original diagnostic's distance summary uses rounded millimetres.
  // Check the unrounded event flags too, including the neck at 0.050.
  assert(!rows.some(r=>r.who==='statue'&&bad(r)),'Statue not clear');
  return {grid,fixed:rows.filter(r=>!arm(r)),failures,limbs};
}
const before=inspect(oldPath),after=inspect(newPath);
eq(after.grid,before.grid);
eq(after.fixed,before.fixed,'a non-reach part changed');
eq(after.failures,before.failures,'different failure set');
eq(after.failures.map(key).sort(),['lamp body','lamp head','lamp n3','lamp neck']);
for(const r of after.failures)eq([r.at.eye,r.deepAt.eye],[1.2,1.2]);
console.log('R461: Statue clear. All 23 other part records identical. Full sweep still FAILS for the Lamplighter.');
