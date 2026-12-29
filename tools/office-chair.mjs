// Contact and swivel are pictures only. The noise maker does not move.
import assert from 'node:assert/strict';
import { Group } from 'three';
import { readFileSync } from 'node:fs';
import { buildOfficeChair } from '../src/game/office-chair.js';

const read = f => JSON.parse(readFileSync(f, 'utf8'));
const prop = read('data/props.json').clatter.place.find(v => v.code === 'N30');
const n = read('data/map.json').noise.find(v => v.code === prop.code);
const maker = Object.freeze({x:n.x, z:n.y, i:0, knock:.45});
const group = new Group(), seat = buildOfficeChair(group, maker, prop.rot);
const home = seat.state();
assert.deepEqual(home, {x:maker.x, z:maker.z, turn:0});
const casters = group.children[0].children.filter(c => c.isInstancedMesh);
assert.deepEqual(casters.map(c => c.count), [5, 5]);
function advance(z, knock = 0, fraction = 1) {
  seat.step({x:home.x, z:home.z + z}, [knock]);
  seat.show(fraction);
  const state = seat.state();
  assert(state.z >= 36.445 - 1e-6);
  return state;
}
const before = advance(.48);
assert.deepEqual(before, home);
const half = advance(.42, 0, .5);
seat.show();
const full = seat.state();
assert(Math.abs(half.x * 2 - full.x - home.x) < 1e-6 && full.x < half.x && half.x < home.x);
for (let i = 0; i <= 23; i++) {
  const gap = .42 - i / 30;
  const curr = advance(gap);
  assert(Math.hypot(curr.x-home.x, curr.z-home.z-gap) >= maker.knock - 1e-6);
}
const quiet = seat.state();
assert(quiet.turn > 0);
seat.reset();
assert.deepEqual(seat.state(), home);
for (let i = 0; i < 24; i++) advance(.42 - i / 30, 6);
assert(seat.state().turn > quiet.turn);
for (let i = 0; i < 150; i++) advance(1.2, 6);
assert.deepEqual(seat.state(), home);
const rev = casters[0].instanceMatrix.version;
advance(1.2, 6);
assert.equal(casters[0].instanceMatrix.version, rev);
console.log('CHAIR PASS: five wheel/fork pairs, interpolated contact, desk clearance, quiet pass, clatter, return and reset.');
