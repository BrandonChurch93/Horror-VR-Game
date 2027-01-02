// node tools/sleeves.mjs — use the shipped skinned gloves and lamp. No WebGL.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Scene, MeshStandardMaterial, Vector3, Euler, Quaternion } from 'three';
import { XR } from '../src/xr/numbers.js';
import { makeBody } from '../src/game/body.js';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { engine } from './lib/dock-throw-replay.mjs';
import { gloves } from './lib/pintle-hands.mjs';

const { api } = await engine(), pair = await gloves();
const scene = new Scene(), rig = new Group(), tablet = { group: new Group() };
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const game = { body, tablet, live: rules, phase: 'night', session: { night: { jobs: [] } } };
const { torch } = JSON.parse(readFileSync('data/props.json'));
scene.add(rig, tablet.group, await api.makeCopies([{
  id: 'torch', record: torch, parts: [{ geo: pair.metal.geometry, surface: 'metal' }],
}], { surface: () => new MeshStandardMaterial() }));
rig.position.set(5, .03, 4);
rig.rotation.y = .52;
scene.updateMatrixWorld(true);
let bar = null;
const hands = api.makeHands({ game, rig, holdsCover: () => !!bar, barGrip: () => bar });
await hands.load();
assert.equal(hands.state.gloves, 'on');
const head = { x: .03, y: 1.62, z: .01, q: new Quaternion().setFromEuler(new Euler(-.42, .35, 0, 'YXZ')) };
const sleeve = k => hands.shapes[k].getObjectByName('uniform sleeve');
const visible = () => [sleeve('left').visible, sleeve('right').visible];
const point = (a, i) => new Vector3().fromBufferAttribute(a, i);
const near = (a, b) => assert(a.distanceTo(b) < 1e-6, a.toArray() + ' vs ' + b.toArray());
const sides = 20, step = sides + 1;
let fits = 0, compressed = 0;
function check(k, sign, floor) {
  const m = sleeve(k), glove = pair[k], { position: p, normal: n } = m.geometry.attributes;
  assert(m.visible && m.matrixWorld.equals(glove.group.matrixWorld));
  assert.equal(m.material.normalMap, glove.mesh.material.normalMap);
  assert.equal(m.material.userData.air, glove.mesh.material.userData.air);
  assert.equal(m.material.defines.HV_SLEEVE, 1);
  assert.equal(glove.mesh.material.defines.HV_SLEEVE, undefined);
  const toRig = rig.matrixWorld.clone().invert().multiply(m.matrixWorld);
  for (let j = 0; j < p.count; j += step) {
    near(point(p, j), point(p, j + sides));
    near(point(n, j), point(n, j + sides));
  }
  for (let i = 0; i < p.count; i++) {
    assert(Math.abs(point(n, i).length() - 1) < 1e-5);
    const v = point(p, i).applyMatrix4(toRig);
    assert(Number.isFinite(v.x + v.y + v.z));
    if (floor !== null) {
      assert(v.y >= floor - 1e-6);
      if (v.y < floor + 1e-6) compressed++;
    }
  }
  if (floor === null) {
    // The end face of the shipped glove sits INSIDE the sleeve. Test
    // actual vertices, including after the palm has snapped to a bar.
    const inSleeve = m.matrixWorld.clone().invert().multiply(glove.mesh.matrixWorld);
    const hem = new Vector3();
    let enclosed = 0;
    for (let i = 0; i < glove.mesh.geometry.attributes.position.count; i++) {
      glove.mesh.getVertexPosition(i, hem).applyMatrix4(inSleeve);
      if (hem.z < .115) continue;
      assert(hem.z < .12 && (Math.abs(hem.x) / .030) ** 2.4 + (Math.abs(hem.y + .002) / .039) ** 2.4 < 1);
      enclosed++;
    }
    assert(enclosed >= sides);
    // Opposite sides of the end cap, avoiding the raised seam at index 0.
    const end = p.count - step;
    const shoulder = point(p, end + sides / 4).lerp(point(p, end + 3 * sides / 4), .5);
    shoulder.applyMatrix4(toRig).sub(head).applyAxisAngle(new Vector3(0, 1, 0), -.35);
    near(shoulder, new Vector3(.19 * sign, -.22, .10));
  }
  fits++;
}
hands.frame({ hands: {} }, true, head);
assert.deepEqual(visible(), [false, false]);
for (const mirror of [1, -1]) {
  XR.hands.light = mirror === 1 ? 'right' : 'left';
  const read = (x, y, z) => ({ pos: [x, y, z], grip: [x, y, z + .04],
    turn: new Quaternion().setFromEuler(new Euler(.23, -.28 * mirror, .14 * mirror)).toArray() });
  const wish = { hands: { left: read(-.14 * mirror, 1.27, -.55), right: read(.23 * mirror, 1.35, -.42) },
    curl: { left: { index: 0, rest: 0 }, right: { index: .65, rest: .9 } } };
  for (const pose of ['reach', 'pull', 'floor']) {
    const floor = pose === 'floor' ? 1.39 : null;
    wish.grab = pose === 'pull';
    bar = wish.grab ? { point: rig.localToWorld(new Vector3(...wish.hands.left.grip)).toArray(), yaw: .69 } : null;
    hands.rest(wish, floor);
    hands.frame(wish, true, null);
    scene.updateMatrixWorld(true);
    assert.deepEqual(visible(), [false, false]);
    const before = hands.drawnAt(), input = structuredClone(wish);
    near(new Vector3(...before.torchInHand), new Vector3(...XR.torch.inHand));
    hands.frame(wish, true, head);
    scene.updateMatrixWorld(true);
    assert.deepEqual(hands.drawnAt(), before);
    assert.deepEqual(wish, input);
    assert.equal(pair.left.group.position.length() > 0, wish.grab);
    check('left', -mirror, floor);
    check('right', mirror, floor);
    if (floor !== null) assert(hands.state.rest.left > 0 && hands.state.rest.right > 0);
  }
  hands.frame({ ...wish, hands: { left: wish.hands.left } }, true, head);
  assert.deepEqual(visible(), [true, false]);
  hands.frame({ ...wish, hands: { right: wish.hands.right } }, true, head);
  assert.deepEqual(visible(), [false, true]);
}
assert(compressed > 0);
console.log(fits, 'sleeve fits: both layouts, cuffs, seams, shoulders, fingertip, lamp, tracking loss and low cover passed.');
