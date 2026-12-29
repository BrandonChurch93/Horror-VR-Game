// node tools/cover-doors.mjs — the two real room meshes, not a test cube.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Raycaster, Scene, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCoverDoor } from '../src/game/cover-doors.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { XR } from '../src/xr/numbers.js';

const { api: { makeWay } } = await engine();
const hides = JSON.parse(readFileSync('data/nav.json')).hides.map((item, i) =>
  ({ ...item, i, z: item.y, ez: item.ey, eye: 1.62 }));
const room = new Scene(), group = new Group(), coverDoors = new Map();
room.add(group);
const way = makeWay({ scene: room, game: { body: { hides }, things: { coverDoors } },
  lookOut: h => Math.atan2(h.x - h.ex, h.z - h.ez) });
const point = new Vector3();
for (const [code, removed] of [['H11', 4], ['H23', 38]]) {
  const h = hides.find(h => h.code === code), out = Math.sign(h.ez - h.z);
  const bytes = readFileSync('public/rooms/' + h.room + '.glb');
  const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '');
  const wood = scene.getObjectByName(h.room + '_wood');
  const count = wood.geometry.index.count;
  const door = buildCoverDoor(group, wood.geometry, h);
  assert.equal(count - wood.geometry.index.count, 3 * removed);
  coverDoors.set(h.i, door);
  // A second installation must not cut another hole or leave extra props.
  assert.equal(buildCoverDoor(group, wood.geometry, h), null);
  assert.equal(group.children.length, coverDoors.size);
  function blocked(y, x = 0, z = 1) {
    room.updateMatrixWorld(true);
    wood.updateWorldMatrix(true, false);
    const ray = new Raycaster(new Vector3(h.x + 0.032, y, h.z),
      new Vector3(x, 0, out * z).normalize(), 0, 1.1);
    return ray.intersectObjects([wood, group], true).length > 0;
  }
  assert(!blocked(h.eye), code + ': aisle hidden at eye level');
  assert(blocked(1.13), code + ': solid lower door missing');
  if (code === 'H11') {
    assert(!blocked(0.71, -1, 0.78), 'Listener hidden in lower corner');
    assert(blocked(1.4, -1, 0.78), 'missing return above lower corner');
  } else assert(!blocked(0.08), 'no gap under stall');

  for (const light of ['left', 'right']) for (const inside of [false, true]) {
    XR.hands.light = light;
    way.hide();
    const b = inside ? { phase: 'hidden', hidden: h.i } : { phase: 'free', focus: { kind: 'hide', o: h, open: true } };
    const e = way.edgeOf(h, inside ? 'out' : 'in');
    const move = (grip, grab, closed = false) => way.step(b, { left: { grip } }, { grab, closed, at: grip });
    move(e.rest, false);
    move(e.rest, true, true);
    assert(way.holds());
    for (const fraction of [0, 0.5, 1]) {
      assert.equal(move(e.rest.map((p, i) => p + fraction * e.need * e.way[i]), true), fraction === 1);
      door.show(b, 1);
      way.frame({ presenting: true, dt: 1 / 60, head: [h.ex, h.ez], b });
      const state = way.state();
      assert.deepEqual(state.bar, state.drawn.handle);
      assert.equal(state.inner, null);
      assert.equal(!!state.panel, !inside);
      assert.equal(door.state().opening > 0, fraction > 0);
      const grip = group.getObjectByName(h.name + (inside ? ' · push grip' : ' · pull grip'));
      assert(!grip.visible && grip.getWorldPosition(point).distanceTo(new Vector3(...state.bar)) < 1e-5,
        code + ': fittings separated from the live bar');
    }
    door.show({ phase: inside ? 'exiting' : 'entering', hidden: h.i }, 0.3);
    assert.equal(door.state().opening, 1);
    assert(!blocked(1.13), code + ': blocked in transit');
    door.show(null);
  }
  door.show({ phase: 'hidden', hidden: h.i }, 1, true);
  assert(!blocked(1.13), code + ': catch behind the door');
  door.show(null);
  assert(blocked(1.13));
}
console.log('Sentry box and stall: room cuts, sightlines, both grips, push, pull, catch and reset passed.');
