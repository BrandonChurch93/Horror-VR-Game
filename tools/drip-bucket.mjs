// Actual floor, steps and sound mix from Security. Never move a hunter,
// mark the cupboard open or call the bucket animation to trigger a fall.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3 } from 'three';
import { hz, per, map, nav, rules, sim, world, pathTo, look, program } from './lib/listener-walk.mjs';
import { prepare } from './lib/caddy-route.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';
import { makeFirstWarning } from '../src/game/directions.js';

const { api, room } = await prepare({ withBucket: true }), finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const coverMeshes = { riser: room.group.getObjectByName('corridor_metal').geometry };
const things = api.buildThings({ body, map, nav, rules, own, finished, coverMeshes });
const b = body.state, pail = things.dripBucket, m = body.makers.find(m => m.code === 'N14');
const h = body.hides.find(h => h.code === 'H10');
const mesh = things.group.getObjectByName('N14 striped bucket');
const eq = assert.deepEqual, near = (x, y) => assert(Math.abs(x - y) < 1e-5, x + ' != ' + y);
const bounds = () => new Box3().setFromObject(mesh, true);
assert(things.physicalCover(h.i));

function attempt(when, outcome) {
  const p = pathTo([18.2, 11.5]), k = when * hz, start = 171 * hz;
  p.moves.push([51*hz, 90*hz, 1, 0, 'sneak'],
    [k-7*per, k-5*per, 0, -1, 'sneak'], [k-5*per, k-3*per, 0, 1, 'sneak'],
    [k-per, k, 0, -1, 'walk']);
  look(p, k-130, [m.x, 11.5], [m.x, m.z], 30, -.71);
  p.end = k + 10*hz;
  if (outcome === 'pass') {
    // Back out, let the cooldown expire, then walk through a second time.
    p.moves.push([k+2*hz, k+2*hz+per, 0, 1, 'walk'], [k+9*hz, p.end, 0, -1, 'walk']);
  } else if (outcome === 'escape') {
    p.moves.push([k+30, k+96, 0, 1, 'sneak'], [start, start+496, -1, -.45/8.25, 'sneak']);
    look(p, start-hz, [m.x, 12.1], [h.ex, h.ez], 42);
    look(p, start+360, [50, 11.5], [50, h.z], 42, -.45);
    p.actions.push([start+507, 'use']);
    p.end = 185*hz;
  }
  const seq = program(p);
  const s = openSession({ sim, nav, map, rules, body, seed: 1912, source: { read: v => seq[v.steps] } });
  const night = s.night, impacts = [], warnings = [], slopes = [];
  const listen = makeFirstWarning(null, null, night.hideOpen[h.i] ? h : null);
  s.onStep(sounds => {
    impacts.push(...sounds.filter(e => e.thing === m.code));
    const line = listen(sounds, b, night.t, false)?.text;
    if (line && night.t >= when) {
      if (line.includes('Riser')) assert(!sounds.some(e => e.what === 'sting' ||
        (e.what === 'music' && e.near?.length) || (e.what === 'heartbeat' && e.hunted)));
      if (warnings.at(-1) !== line) warnings.push(line);
    }
  });
  function draw() {
    things.show(s, b.steps / hz);
    eq(api.copyAt(m.code).shown, false);
    const a = things.boxes.makers.instanceMatrix.array, j = m.i * 16;
    eq([a[j], a[j+5], a[j+10]], [0, 0, 0]);
    assert.notEqual(b.offer, m.i);
    assert.notEqual(body.takeable(), m.i);
    return pail.state();
  }
  pail.reset();
  const home = draw();
  eq([things.as(m.i), things.drawn(m.i), m.canThrow, home.tilt, home.spill], ['bucket', 'standing', false, 0, 0]);
  eq(home.at, [57.2, 0, 10.6]);
  near(bounds().min.y, 0); near(bounds().max.y, m.tall);
  pail.show(1, .35);
  assert(pail.state().drip > home.level && pail.state().drip < home.drip);
  pail.show(1, .75);
  assert(pail.state().ripple > 0 && pail.state().drip === null);
  let old = home;
  while (!s.over && b.steps < p.end) {
    s.step();
    pail.step(night.nmDone);
    if (b.steps === k-5*per) {
      assert(Math.hypot(b.x-m.x, b.z-m.z) < m.knock);
      eq([draw().tilt, impacts.length], [0, 0]);
    }
    if (b.steps < k || b.steps > k+65) continue;
    const next = draw(), slope = Math.sign(next.tilt - old.tilt);
    if (slope && slopes.at(-1) !== slope) slopes.push(slope);
    assert(next.spill >= old.spill && next.level <= old.level);
    pail.show(.5);
    const box = bounds();
    assert(Math.abs(box.min.y) < .0011 && box.min.z > 10.38 && box.max.z < 10.82);
    if (slope) assert((pail.state().tilt - old.tilt) * slope > 0 && (next.tilt - pail.state().tilt) * slope > 0);
    old = next;
  }
  const down = draw();
  eq(slopes, [1, -1, 1, -1, 1]);
  eq(impacts.map(e => [e.what, e.kind]), [['knocked', 'clang']]);
  eq(things.drawn(m.i), 'fallen');
  near(down.spill, .655); near(down.level, .006);
  assert(down.bail > home.bail && down.at[0] > m.x && down.tilt > 1.4);
  pail.show(1, .76);
  assert(pail.state().ripple > 0);
  if (outcome === 'caught') eq(night.result.caughtBy, 'listener');
  if (outcome === 'escape') {
    assert.match(warnings[0], /Sneak back, then stop/);
    assert(warnings.some(t => t.includes('Wait for the music')));
    assert(warnings.some(t => t.includes('Riser cupboard ahead')));
    eq([s.over, b.phase, b.hidden], [false, 'hidden', h.i]);
  }
}
attempt(96, 'pass');
attempt(147.5, 'caught');
attempt(147.5, 'escape');
console.log('BUCKET PASS: silent sneak, one clang, spill, two bounces, clear aisle, no pickup, catch, reset and escape into H10.');
