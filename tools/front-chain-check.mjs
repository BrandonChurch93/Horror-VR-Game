// node tools/front-chain-check.mjs — measure the actual vertices above the Lobby tile.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { Group, PerspectiveCamera, Scene, Vector3 } from 'three';
import forged from '../data/front-chain.json' with { type: 'json' };
import { N } from '../src/audio/numbers.js';
import { buildFrontDoors } from '../src/game/front-doors.js';
import { setup, sink, museum } from './lib/crosshand-game.mjs';
import { hz, rules } from './lib/listener-walk.mjs';

const group = new Group(), show = buildFrontDoors(group, { x: 0, z: 0 }, null, null);
const chain = group.getObjectByName('front door chain'), tile = group.getObjectByName('Chain contact on tile');
const pins = group.getObjectsByProperty('name', 'Release pin');
const { position, normal } = chain.geometry.attributes;
const hanging = position.array.slice(), smooth = normal.array.slice();
const point = new Vector3(), duration = rules.stage.dawn.doors * hz;
const strike = Math.round((N.dawn.chainAt + N.dawn.chainRun) * hz);
assert.equal(pins.length, 2);
assert.equal(forged.pieces.length, 10);
function height({ first }, index) {
  const end = forged.pieces[index + 1]?.first ?? position.count;
  let y = Infinity;
  for (let i = first; i < end; i++)
    y = Math.min(y, point.fromBufferAttribute(position, i).applyMatrix4(chain.matrix).y);
  return y;
}
let first, lastAirborne, lowest = Infinity, ends, updates = 0;
for (let k = 0; k <= duration; k++) {
  const prior = position.version;
  show(k / duration);
  if (position.version !== prior) updates++;
  if (k <= .3 * duration) assert.equal(position.version, prior);
  chain.updateMatrix();
  const y = forged.pieces.map(height);
  lowest = Math.min(lowest, ...y);
  if (y.at(-1) < 1e-6) first ??= k;
  if (Math.max(...y) > 1e-6) lastAirborne = k;
  if (k === strike) {
    ends = [y[0], y[8]];
    assert(ends.every(h => h > .3));
    assert(tile.visible && pins.every(p => p.scale.z < .02));
  }
}
assert(lowest > -1e-6, 'A piece passed through the tile');
assert.equal(first, strike);
assert(lastAirborne > strike && lastAirborne + 1 < duration);
const seated = position.array.slice(), version = position.version;
show(.99);
assert.equal(position.version, version);
show(0);
assert(!tile.visible && pins.every(p => p.scale.z === 1 && p.parent.rotation.y === 0));
assert.deepEqual(position.array, hanging);
assert.deepEqual(normal.array, smooth);
show(1);
assert.deepEqual(position.array, seated);
console.log({ first, outerMetres: ends, settled: lastAirborne + 1, lowest, updates });

// Shorten the test shift only, with no input. Use the game's own loss,
// report and retry paths rather than simulating a loss with show(0).
register('data:text/javascript,' + encodeURIComponent(
  'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const { makeGame } = await import('../src/game/game.js');
const env = setup(), scene = new Scene();
try {
  rules.night = 12;
  Object.assign(rules.jobs, { first: 1, tail: 3, jitter: 0 });
  const game = await museum(makeGame, scene, new PerspectiveCamera(), sink(), 1912);
  game.start();
  game.frame(0, 0);
  const locked = scene.getObjectByName('front door chain');
  const shade = scene.getObjectByName('Chain contact on tile');
  const initial = locked.geometry.attributes.position.version;
  for (let i = 0; game.phase === 'night' && i < rules.night * hz; i++) game.step();
  assert.equal(game.phase, 'dawn');
  const loss = game.nights[0];
  assert(!loss.win && loss.jobsFixed === 0 && loss.jobs.length === 3);
  const end = duration + rules.stage.dawn.words * hz;
  for (let k = 0; k < end; k++) {
    game.frame(0, 0);
    assert.equal(locked.geometry.attributes.position.version, initial);
    assert.equal(locked.position.y, 1.15);
    assert(!shade.visible);
    if (k === strike) assert.match(game.screens.text().words, /doors stay chained/);
    game.step();
  }
  assert.equal(game.phase, 'title');
  game.retry();
  game.frame(0, 0);
  assert.deepEqual([game.phase, game.session.seed, shade.visible], ['night', 1912, false]);
  assert.deepEqual(locked.geometry.attributes.position.array, hanging);
  console.log('Short shift: doors chained through', end, 'dawn steps; retry seed', game.session.seed);
} finally {
  env.restore();
}
