// From the office, walk to the actual chairs on the first night.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Raycaster, Scene, Vector3 } from 'three';
import { blank, hz, map, nav, rules, sim, world, per, pathTo } from './lib/listener-walk.mjs';
import { prepare } from './lib/caddy-route.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';
import { XR } from '../src/xr/numbers.js';

const { api, room } = await prepare(), finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const b = body.state, stack = things.stackedChairs;
const chairs = body.makers.find(m => m.code === 'N13'), slot = chairs.i;
const up = room.group.getObjectByName('corridor_chairs__wood'), down = api.propBody('chairs_fallen@N13');
const mesh = things.group.getObjectByName('N13 stacked chairs');
const eq = assert.deepStrictEqual, near = (a, n) => assert(Math.abs(a - n) < 1e-5, a + ' != ' + n);
const impacts = [];
let intent, session;
function step(n, x = 0, z = 0, pace = 'walk') {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  intent = { ...blank, pace, move: [x*c - z*s, -x*s - z*c] };
  for (let i = 0; i < n; i++) {
    assert(!session.over);
    session.step();
    stack.step(session.night.nmDone);
  }
  things.show(session, b.steps / hz);
  eq([up.userData.shown, down.visible, api.copyAt('N13').shown], [false, false, false]);
  const j = slot * 16, a = things.boxes.makers.instanceMatrix.array;
  eq([a[j], a[j+5], a[j+10]], [0, 0, 0]);
  assert.notEqual(b.offer, slot);
  assert.notEqual(body.takeable(), slot);
  return stack.state();
}
function start() {
  session = openSession({ sim, nav, map, rules, body, seed: 1912, source: { read: () => intent } });
  impacts.length = 0;
  session.onStep(s => impacts.push(...s.filter(e => e.thing === 'N13')));
  stack.reset();
  const home = step(0);
  eq([things.as(slot), things.drawn(slot), chairs.canThrow, home.tilt], ['stack', 'standing', false, 0]);
  eq(home.at, [25.8, 0, 10.55]);
  const bounds = new Box3().setFromObject(mesh, true);
  near(bounds.min.y, 0); near(bounds.max.y, chairs.tall);
  for (const [a, end, x, z] of pathTo([25.8, 11.5]).moves) step(end - a, x, z);
  near(b.x, 25.8); near(b.z, 11.5);
  eq(impacts, []);
}
start();
step(per, 0, -1, 'sneak');
assert(Math.hypot(b.x - chairs.x, b.z - chairs.z) < chairs.knock);
eq([impacts.length, stack.state().tilt], [0, 0]);
step(per, 0, 1, 'sneak');
for (let n = 0; !impacts.length && n < per; n++) step(1, 0, -1);
eq(impacts.length, 1);
eq(things.drawn(slot), 'fallen');
let old = stack.state();
const slopes = [];
for (let i = 0; i < 72; i++) {
  const next = step(1);
  stack.show(.5);
  const halfway = stack.state();
  if (old.tilt !== next.tilt) {
    assert(halfway.tilt > Math.min(old.tilt, next.tilt));
    assert(halfway.tilt < Math.max(old.tilt, next.tilt));
  }
  const bounds = new Box3().setFromObject(mesh, true);
  near(bounds.min.y, 0);
  assert(bounds.min.z > 10.2 && bounds.max.z < 10.9, 'foot or tag swings into aisle');
  stack.show(1);
  eq(stack.state(), next);
  const slope = Math.sign(next.tilt - old.tilt);
  if (slope && slopes.at(-1) !== slope) slopes.push(slope);
  old = next;
}
eq(slopes, [1, -1, 1, -1, 1]);
assert(old.tilt > Math.PI / 2);
step(per, 0, 1);
step(hz * 8);
eq(step(per, 0, -1), old);
eq(impacts.map(e => [e.what, e.kind]), [['knocked', 'clatter']]);
start();
console.log('CHAIRS PASS: quiet approach, one clatter, two bounces, floor contact, aisle clear, no pickup, retry.');

// The escape at the next doorway uses a real sheet, not the black
// enclosure. Check the rise, the two grips and the sightlines under it.
const h = body.hides.find(v => v.code === 'H9'), trolley = things.sheetedTrolley;
const root = things.group.getObjectByName('H9 sheeted trolley');
const oldSheet = room.group.getObjectByName('corridor_trolley__plaster');
assert(things.physicalCover(h.i) && !oldSheet.userData.shown && session.night.hideOpen[h.i]);
const scene = new Scene();
scene.add(things.group);
const way = api.makeWay({ scene, game: { body, things, session },
  lookOut: v => Math.atan2(v.x - v.lx, v.z - v.lz) });
const hit = (x, y, z, side = 0) => {
  root.updateWorldMatrix(true, true);
  const d = Math.hypot(x - h.x, z - h.z) || 1;
  const eye = new Vector3(h.x + side * (z - h.z) / d, h.eye, h.z - side * (x - h.x) / d);
  const dir = new Vector3(x, y, z).sub(eye);
  const ray = new Raycaster(eye, dir.clone().normalize(), 0, dir.length());
  return ray.intersectObject(root, true)[0];
};
const inside = { phase: 'hidden', hidden: h.i };
const free = { phase: 'free', focus: { kind: 'hide', o: h, open: true } };
const lift = root.getObjectByName('H9 · canvas lift');
const closed = { opening: 0, peeking: 0 }, open = { opening: 1, peeking: 0 };
eq(trolley.state(), closed);
eq(hit(h.ex, h.eye, h.ez).object.name, 'H9 · gathered dust sheet');
near(lift.position.y, .8);
for (const phase of ['entering', 'exiting']) {
  trolley.show({ ...inside, phase }, .1);
  assert(trolley.state().opening > 0 && trolley.state().opening < 1);
  trolley.show({ ...inside, phase }, .25);
  eq(trolley.state(), open);
  assert(!hit(h.ex, h.eye, h.ez));
  trolley.show(inside, .5);
  eq(trolley.state(), { opening: 0, peeking: 1 });
  near(lift.position.y, 1.266);
  const roof = hit(h.x, 2, h.z).point.y;
  assert(h.roof > h.eye && h.roof <= roof && roof - h.roof < .04);
  assert(hit(h.x, h.eye, h.z - 1), 'missing rear panel');
  for (const side of [-.032, .032]) {
    for (const [x, y, z] of [[h.lx, h.eye, h.lz], [30.55, .76, 11.45], [29.5, .82, 11.6],
      [26, 1.7, 11.46], [31.8, .78, 11.4], [32.3, .77, 11.5]]) {
      assert(!hit(x, y, z, side), 'blocked escape view ' + [x, y, z, side]);
    }
  }
}
for (const light of ['right', 'left']) for (const mode of ['in', 'out']) {
  XR.hands.light = light;
  way.hide();
  const b = mode === 'in' ? free : inside;
  trolley.show(b, 1);
  const { rest, need, kind } = way.edgeOf(h, mode);
  eq([kind, need], ['take', 0]);
  if (mode === 'in') {
    near(rest[0], h.x);
    near(rest[1], lift.position.y);
    near(rest[2], h.z + .4);
  }
  else {
    near(rest[1], .7);
    assert((rest[2] > h.z) === (light === 'right'));
    assert(hit(...rest), 'inside grip not on rail');
  }
  const squeeze = grab => way.step(b, { left: { grip: rest } }, { grab, closed: grab, at: rest });
  eq(squeeze(false), false);
  eq(squeeze(true), true);
  way.frame({ presenting: true, dt: 1 / hz, head: [h.ex, h.ez], b });
  const state = way.state();
  eq(state.inner, null);
  eq(state.bar, state.drawn.handle);
  eq(squeeze(false), false);
}
trolley.show(inside, 1, true);
eq(trolley.state(), open);
things.before();
eq(trolley.state(), closed);
eq(oldSheet.userData.shown, false);
console.log('SHEET PASS: grip with either hand, entry, two-eye views, overhead clearance, exit, catch and reset.');
