// node tools/light-switches.mjs — read the actual instance transforms and
// colours from the night, including the three plates on one hallway circuit.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Color, Matrix4, MathUtils, Vector3 } from 'three';
import { engine } from './lib/dock-throw-replay.mjs';
import { map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';

const { api: { buildThings } } = await engine();
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const fresh = () => openSession({ map, nav, rules, sim, body, seed: 1912, source: {} });
const scene = buildThings({ body, map, nav, rules });
const trim = scene.group.getObjectByName('Room light bezels');
const caps = scene.group.getObjectByName('Room light rockers');
const batch = scene.boxes.all, places = body.switches;
const at = (mesh, i) => { const m = new Matrix4(); mesh.getMatrixAt(i, m); return m; };
const relative = (mesh, i, k = i) => at(trim, i).invert().multiply(at(mesh, k));
const color = i => { const c = new Color(); batch.getColorAt(2 * i + 1, c); return c.getHexString(); };
const near = (x, y) => assert(Math.abs(x - y) < .00001, x + ' vs ' + y);
const angle = i => MathUtils.radToDeg(Math.asin(relative(caps, i).elements[6]));
let session = fresh();
const draw = (time, t = session.night.t) => scene.show(session, t, 0, [], time, 0);
draw(0);
assert.deepEqual([places.length, trim.count, caps.count], [16, 16, 16]);
for (const { i, x, z, room } of places) {
  const frame = at(trim, i);
  const origin = new Vector3(x, rules.stage.switchAt, z);
  near(new Vector3().setFromMatrixPosition(frame).distanceTo(origin), 0);
  const roomData = map.rooms.find(r => r.id === room);
  const inside = d => {
    const p = new Vector3(0, 0, d).applyMatrix4(frame);
    return roomData.rects.some(([l,t,r,b]) => p.x > l && p.x < r && p.z > t && p.z < b);
  };
  assert(inside(.5) && !inside(-.21), room + ' faces the room, not the wall');
  const back = relative(batch, i, 2 * i).elements;
  const lamp = relative(batch, i, 2 * i + 1).elements;
  assert(back[14] - back[10] / 2 <= map.wall - .2 && back[14] + back[10] / 2 > .024);
  near(lamp[13], .075);
  assert(lamp[14] + lamp[10] / 2 > trim.geometry.boundingBox.max.z);
  near(angle(i), 16);
  assert.equal(color(i), '3dff7a');
}

const corridor = places.filter(s => s.room === 'corridor').map(s => s.i);
const hall = places.find(s => s.room === 'hall').i;
const { roomLit, coolUntil, F } = session.night;
const r = session.R.corridor;
assert.equal(corridor.length, 3);
function check(degrees, pilot) {
  for (const i of corridor) {
    near(angle(i), degrees);
    assert.equal(color(i), pilot);
    // The labelled face must not sink into the dark recess at either stop.
    for (const y of [-.052, .052])
      assert(new Vector3(0, y, .018).applyMatrix4(relative(caps, i)).z > .0415);
  }
  near(angle(hall), 16);
  assert.equal(color(hall), F.dark ? '301010' : '3dff7a');
}
roomLit[r] = 1;
draw(1); check(16, 'fff2c0');
draw(1.05); check(0, 'fff2c0');
draw(1.05); check(0, 'fff2c0'); // held game clock
draw(1.1); check(-16, 'fff2c0');
F.dark = true;
draw(2); check(-16, '301010');
F.dark = false;
draw(3); check(-16, 'fff2c0');
const off = rules.lights.hold;
roomLit[r] = 0; coolUntil[r] = off + rules.lights.cool;
draw(off, off); check(-16, 'ff8a20');
draw(off + .05, off); check(0, 'ff8a20');
draw(off + .11, off); check(16, 'ff8a20');
draw(coolUntil[r], coolUntil[r]); check(16, '3dff7a');

// Room-supplied face, with and without an external indicator. No second
// key may reappear while the hidden switch travels to the other stop.
const i = corridor[1], code = 'corridor switch 2';
const own = info => scene.leaveTo({ by: new Map([[code, { code, ...info }]]) });
const lamp = () => at(batch, i * 2 + 1);
own({ tell: [31, 1.25, 12.8], face: [0, -1] });
roomLit[r] = 1;
draw(80); draw(81);
for (const [mesh, k] of [[trim, i], [caps, i], [batch, i * 2]]) near(at(mesh, k).determinant(), 0);
near(lamp().elements[14], 12.794);
assert.equal(color(i), 'fff2c0');
own({});
near(lamp().determinant(), 0);
scene.leaveTo(null);
check(-16, 'fff2c0');
near(relative(batch, i, i * 2 + 1).elements[13], .075);
session = fresh();
draw(82); check(16, '3dff7a');
console.log('16 inward-facing switches; 3 linked keys; light, pause, outage, cooldown, ownership and retry passed.');
