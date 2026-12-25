// R684. Live stereo pairs from the original sprint and the arms-only test.
// node tools/lib/wrist-stills.mjs write|read
import assert from 'node:assert/strict';
import {plates} from './sidestep-stills.mjs';
import {proof} from './wrist-check.mjs';

const spec=[
  [1414,'Last stride and the Statue stand-in at the first flash in the game and arm test in emulated VR',[
    ['A',-1,'Last stride  /  Running past the case','Flashlight off'],
    ['A',0,'Game  /  Both arms drop','First flash'],
    ['B',0,'Test  /  Keep the running pose','First flash']]],
  [1415,'Both hands one tick into the Statue catch in the game and arm test in emulated VR',[
    ['A',1,'Game  /  The guard stops','After 1 tick'],
    ['B',1,'Test  /  Same view','After 1 tick']]],
  [1416,'Statue stand-in through the flicker and at full reach in the arm test in emulated VR',[
    ['B',22,'Test  /  The light cuts out','After 22 ticks'],
    ['B',42,'Test  /  Back in the beam','After 42 ticks'],
    ['B',72,'Both versions  /  Full reach','After 72 ticks']]]
];
const [op,...extra]=process.argv.slice(2);assert.deepStrictEqual(extra,[]);
const {libs:{A,B},report}=proof();
assert.deepStrictEqual(report.straight.changed.filter(k=>k>=50),[]);
await plates({op,spec,sources:{A,B},proof:report,dest:'out/work/proof441',rows:8,
  mark:id=>id==='B'});
