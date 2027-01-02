// node tools/cover-grips.mjs — drive the game's handles and read the
// rendered fingers. The hand can miss a bar even with a full squeeze.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Scene, Vector3, Quaternion, Box3, Triangle } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCoverDoor } from '../src/game/cover-doors.js';
import { buildHollowTree } from '../src/game/hollow-tree.js';
import { buildDeliveryVan } from '../src/game/delivery-van.js';
import { buildSheetedTrolley } from '../src/game/sheeted-trolley.js';
import { gloves } from './lib/pintle-hands.mjs';
import { makeBody } from '../src/game/body.js';
import { atEdgeOf, WORDS } from '../src/game/input.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { blank, map, nav, rules, world } from './lib/listener-walk.mjs';

const { api } = await engine();
const scene = new Scene(), rig = new Group(), tablet = { group: new Group() };
scene.add(rig, tablet.group);
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const game = { body, live: rules, tablet, phase: 'night', session: { night: { jobs: [] } }, things: { group: new Group() } };
async function loadShell(room, surface) {
  const bytes = readFileSync('public/rooms/' + room + '.glb');
  const gltf = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '');
  return gltf.scene.getObjectByName(room + '_' + surface);
}
// This guide is installed once at start-up, not in the cover door map.
const tree = body.hides.find(h => h.code === 'H15');
game.things.tree = buildHollowTree(scene, (await loadShell('hall', 'wood')).geometry, tree);
assert(game.things.tree);
const way = api.makeWay({ game, scene, lookOut: h => Math.atan2(h.x - h.lx, h.z - h.lz) });
const hands = api.makeHands({ game, rig, holdsCover: way.holds, barGrip: way.barGrip, barBounce: way.barBounce });
const b = body.state, turn = [0, .6, 0, .8];

function picture(grip, expected, { grab = true, index = 0, rest = Number(grab), presenting = true,
  gap = false, gripLost = false, opened = false } = {}) {
  const curl = { index, rest }, left = { grip, turn, gripLost };
  hands.frame({ hands: { left }, curl: { left: curl }, grab, fresh: { gap, opened } }, presenting, null);
  assert.deepEqual(hands.curls().left, [expected, rest]);
  assert.deepEqual(hands.state.hand, grip);
  assert.deepEqual(hands.shapes.left.quaternion.toArray(), turn);
  assert.equal(hands.shapes.left.scale.x, XR.hands.light === 'left' ? -1 : 1);
  assert.deepEqual(curl, { index, rest });
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  for (const h of body.hides) for (const mode of ['in', 'out']) {
    const inside = mode === 'out';
    b.phase = inside ? 'hidden' : 'free';
    b.hidden = inside ? h.i : -1;
    b.focus = inside ? null : { kind: 'hide', o: h, open: true };
    const edge = way.edgeOf(h, mode), bar = edge.rest;
    const high = [bar[0], bar[1] + .6, bar[2]];
    const step = (grip, grab, closed = false, lost = false) =>
      way.step(b, { left: { grip } }, { grab, closed, at: grip, lost });
    step(high, true, true);
    step(bar, true);
    assert(!way.holds());
    picture(bar, 0);
    step(bar, false);
    picture(bar, .4, { grab: false, index: .4 });
    step(bar, true, true);
    assert(way.holds());
    picture(bar, 1);
    game.phase = 'title';
    picture(bar, 0);
    game.phase = 'night';
    picture(bar, .7, { rest: .7 });
    picture(bar, .9, { rest: .7, index: .9 });
    picture(bar, 0, { presenting: false });
    picture(bar, 0, { gripLost: true });
    picture(bar, 0, { gap: true });
    picture(bar, 0, { opened: true });
    step(bar, true, false, true);
    assert(!way.holds());
    picture(bar, 0);
    step(bar, false);
    step(bar, true, true);
    const mid = edge.way ? bar.map((v, i) => v + edge.way[i] * edge.need / 2) : bar;
    step(mid, true);
    picture(mid, 1);
    b.holding = 0; // A carried object uses the trigger instead of the grip.
    picture(mid, .2, { index: .2 });
    b.holding = -1;
    picture(mid, 0, { grab: false });
    step(mid, false);
    assert(!way.holds());
    way.hide();
    hands.reset();
    picture(bar, 0);
  }
}
console.log('Cover grips:', body.hides.length, 'spots, inside and out, both hands, misses, regrips, tracking gaps, carrying and release passed.');

// Mount the actual doors after testing fallback hands. As in the game,
// let the hardware spring back before fitting the drawn glove.
const { left: glove, right: torchHand } = await gloves();
await hands.load();
assert.equal(hands.state.gloves, 'on');
const bar = way.group.getObjectByName('way edge'), plate = way.group.getObjectByName('way panel');
const { mesh } = glove, { attributes } = mesh.geometry;
const entries = new Set(), exits = new Set(), palms = new Set();
let closestPalm = Infinity, closestRetreat = Infinity, retreats = 0;
function tint(test) {
  const colors = bar.geometry.attributes.color;
  for (let i = 0; i < colors.count; i++)
    if (test(colors.getX(i), colors.getY(i), colors.getZ(i))) return true;
  return false;
}
const amber = () => tint((r, g, b) => r > .6 && g > .25 && b < .05);
const green = () => tint((r, g, b) => g > .55 && r < .2 && b > .15);
// No room lattice in this fixture. Read just the reflected part that
// the renderer sends to the fabric, not an extra light in the scene.
function air(hand = glove) {
  hand.mesh.onBeforeRender();
  return hand.mesh.material.userData.air.value;
}
// A hand at the crate seam can touch either leaf; in the cupboards
// the return and its rails are perpendicular to the door. Test every
// exposed face, not just the hardware attached to the current grip.
const freight = new Set(['H1', 'H8', 'H10', 'H14']);
function checkFist(h, fist, root = scene.getObjectByName(h.name), shaft) {
  const tri = new Triangle();
  let faces = 0;
  root.traverseVisible(m => {
    if (!m.isMesh) return;
    const { index } = m.geometry;
    for (let i = 0; i < index.count; i += 3) {
      if (shaft?.rod === m && i >= shaft.first && i < shaft.first + shaft.count) continue;
      // Include the sheet at its current lift rather than its rest pose.
      m.getVertexPosition(index.getX(i), tri.a).applyMatrix4(m.matrixWorld);
      m.getVertexPosition(index.getX(i+1), tri.b).applyMatrix4(m.matrixWorld);
      m.getVertexPosition(index.getX(i+2), tri.c).applyMatrix4(m.matrixWorld);
      if (fist.intersectsTriangle(tri)) {
        const piece = m.userData.parts?.find(p => i >= p.first && i < p.first + p.count);
        assert.fail(h.code + ' glove in ' + m.name + ' ' + (piece?.piece ?? '') + ' at ' + way.state().cur.d);
      }
      faces++;
    }
  });
  assert(faces > 0);
}
// The return rods are shared by both hands. In bar space the selected
// half must extend to both collars, even under the angled trolley.
function checkRail(h, inside, inverse) {
  const van = h.code === 'H2';
  const name = van ? (inside ? 'H2 · transit van fittings' : 'H2 · low grip')
    : (inside ? 'H9 · brass and enamel porter frame' : 'H9 · canvas lift');
  const part = van ? (inside ? 'inside grip' : 'outside grip') : (inside ? 'inside handle' : 'grip');
  const rod = scene.getObjectByName(name), p = rod.geometry.attributes.position;
  const { start, end, first, count } = rod.userData.parts.find(q => q.piece === part);
  const v = new Vector3(), bounds = new Box3();
  for (let i = start; i < end; i++)
    bounds.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(rod.matrixWorld).sub(bar.position).applyQuaternion(inverse));
  assert(bounds.min.y < -bar.scale.y / 2 && bounds.max.y > bar.scale.y / 2, h.code + ' short rail');
  const centre = bounds.getCenter(v);
  assert(Math.hypot(centre.x, centre.z) < .0001, h.code + ' grip off the rail');
  assert(bar.material.isMeshBasicMaterial && bar.material.depthTest && bar.material.vertexColors);
  assert.equal(way.state().inner, null, 'second handle over the view');
  return { rod, first, count, root: scene.getObjectByName(van ? 'H2 · delivery van' : 'H9 sheeted trolley') };
}
function fitted(h, inside, openPalm = false, withdrawing = false) {
  scene.updateMatrixWorld(true);
  // An axis-aligned box around a swinging plate includes the empty
  // wedge in front of it. Check in plate space, including the enamel.
  const mounts = [], toPlate = plate.matrixWorld.clone().invert();
  let localMounts, leafSpace, lid, shaft;
  const fist = new Box3();
  const backing = new Box3();
  const sign = new Box3(new Vector3(-.5, -.5, -.56), new Vector3(.5, .5, .56));
  const v = new Vector3(), u = new Vector3(), gaps = { hand: 1, thumb: 1, index: 1, middle: 1, ring: 1, little: 1 };
  const inverse = bar.quaternion.clone().invert(), rail = way.kindOf(h) === 'take';
  const outward = openPalm && way.edgeOf(h, inside ? 'out' : 'in').out2;
  assert(bar.visible && plate.visible === (!inside && h !== tree && !rail));
  if (rail) {
    shaft = checkRail(h, inside, inverse);
  } else if (h === tree) {
    const guide = way.group.getObjectByName('Hollow tree · curtain slide');
    assert(guide.visible && guide.position.distanceTo(bar.position) < 1e-5);
    assert(guide.getObjectByName('Hollow tree · direction of pull').visible);
    assert.equal(guide.scale.z, way.state().cur.way[2]);
    assert.equal(guide.scale.x, inside ? -1 : 1);
    assert(bar.material.vertexColors && bar.material.isMeshBasicMaterial);
  } else if (way.kindOf(h) === 'soft') {
    const name = h.name + ' · ' + (inside ? 'inside' : 'outside') + ' slide';
    const car = scene.getObjectByName(name), p = car.geometry.attributes.position;
    // Measure the last box separately from the end sockets.
    assert(car.parent.visible);
    // The inside grip at the scaffold faces diagonally across the court.
    // Keep the sockets in the carriage's axes, not their larger world bounds.
    localMounts = car.matrixWorld.clone().invert();
    const brace = new Box3(), sockets = [new Box3(), new Box3()];
    for (let i = 0; i < p.count - 24; i++)
      sockets[Number(p.getY(i) > 0)].expandByPoint(v.fromBufferAttribute(p, i));
    for (let i = p.count - 24; i < p.count; i++)
      brace.expandByPoint(v.fromBufferAttribute(p, i));
    assert(sockets.every(end => !end.isEmpty()));
    mounts.push(brace, ...sockets);
  } else if (h.code === 'H16' && inside) {
    const grip = scene.getObjectByName('Wolf diorama · inside grip');
    assert(!grip.visible && grip.getWorldPosition(v).distanceTo(bar.position) < 1e-5);
    localMounts = grip.matrixWorld.clone().invert();
    for (const part of ['push rod', 'inside release pedestal']) {
      const m = scene.getObjectByName('Wolf diorama · ' + part), p = m.geometry.attributes.position;
      const box = new Box3();
      for (let i = 0; i < p.count; i++)
        box.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).applyMatrix4(localMounts));
      mounts.push(box);
    }
  } else if (h.code === 'H16') {
    // These fittings swing with the door. Work in the pull's own axes,
    // never in the larger world box swept out by the two posts.
    const grip = scene.getObjectByName('Wolf diorama · outside grip');
    const metal = scene.getObjectByName('Wolf diorama · hinges and paw medallion');
    assert(!grip.visible && grip.parent === metal.parent);
    assert(grip.getWorldPosition(v).distanceTo(bar.position) < 1e-5, 'keeper pull off the hinge arc');
    localMounts = grip.matrixWorld.clone().invert();
    const p = metal.geometry.attributes.position;
    const back = new Box3(), posts = [new Box3(), new Box3()], sockets = [new Box3(), new Box3()];
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).sub(grip.position);
      if (Math.abs(v.x) > .06) continue; // hinges and paw
      const end = Number(v.y > 0);
      if (Math.abs(v.y) > .15) back.expandByPoint(v);
      else if (Math.abs(v.z + .0215) > .0244 && Math.abs(v.z + .0215) < .0246) posts[end].expandByPoint(v);
      else sockets[end].expandByPoint(v);
    }
    mounts.push(back, ...posts, ...sockets);
    assert(mounts.every(part => !part.isEmpty()));
  } else {
    const fitting = h.name + (inside ? ' · push ' : ' · pull ');
    const grip = scene.getObjectByName(fitting + 'grip');
    assert(!grip.visible, 'two handles drawn');
    assert(grip.getWorldPosition(v).distanceTo(bar.position) < 1e-5, 'glove off the hinge arc');
    if (h.code === 'H20' || h.code === 'H3' || h.code === 'H18') {
      // Measure the raised wood and metal pad in the swinging leaf,
      // not a world box that cuts across the hand on the full pull.
      const leaf = grip.parent.parent;
      leafSpace = leaf.matrixWorld.clone().invert();
      const parts = h.code === 'H3' ? ['panel', 'sunburst and strap hinges'] : ['carved oak', 'open lattice'];
      const panels = h.code === 'H18' ? [leaf.getObjectByName('Gilded shrine · ' +
        (leaf.position.x > 0 ? 'east' : 'west') + ' guardian')] : parts.map(part => leaf.getObjectByName(h.name + ' · ' + part));
      for (const panel of panels) {
        const p = panel.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          if (Math.abs(v.y - grip.parent.position.y) < .12 && Math.abs(v.x) > .1) backing.expandByPoint(v);
        }
      }
      assert(!backing.isEmpty());
    }
    if (h.code === 'H17') {
      lid = grip.parent.getObjectByName(h.name + ' · painted mask').geometry;
      leafSpace = grip.parent.matrixWorld.clone().invert();
    }
    for (const part of freight.has(h.code) ? [] : lid ? ['pins'] : ['sockets', 'stays']) {
      const m = scene.getObjectByName(fitting + part), p = m.geometry.attributes.position;
      const ends = [new Box3(), new Box3()];
      for (let i = 0; i < p.count; i++)
        ends[Number(p.getY(i) > 0)].expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld));
      assert(ends.every(end => !end.isEmpty()));
      mounts.push(...ends);
    }
  }
  for (let i = 0; i < attributes.position.count; i++) {
    mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld);
    const test = localMounts ? u.copy(v).applyMatrix4(localMounts) : v;
    assert(!mounts.some(m => m.containsPoint(test)), h.code + ' knuckle inside a mounting');
    if (rail || freight.has(h.code) || h === tree) fist.expandByPoint(v);
    else if (lid) fist.expandByPoint(u.copy(v).applyMatrix4(leafSpace));
    else if (leafSpace) assert(!backing.containsPoint(u.copy(v).applyMatrix4(leafSpace)),
      h.code + ' glove inside the ' + (inside ? 'push' : 'pull') + ' backing at ' + way.state().cur.d);
    assert(!plate.visible || !sign.containsPoint(u.copy(v).applyMatrix4(toPlate)), h.code + ' glove in plate');
    v.sub(bar.position);
    if (openPalm) assert((v.x * outward[0] + v.z * outward[1]) * (inside ? -1 : 1) > 0,
      h.code + ' open finger behind bar');
    v.applyQuaternion(inverse);
    // A departing hand can rise beyond the pins. Still test every
    // vertex against the actual mounts, ribs and lid during release.
    if (!withdrawing) assert(Math.abs(v.y) < .08, 'glove at end socket');
    const gap = Math.hypot(v.x, v.z) - bar.scale.x * .508;
    const part = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name.replace(/\d+$/, '');
    gaps[part] = Math.min(gaps[part], gap);
  }
  if (rail) checkFist(h, fist, shaft.root, shaft);
  if (freight.has(h.code)) checkFist(h, fist);
  if (h === tree) checkFist(h, fist, way.group.getObjectByName('Hollow tree · curtain slide'));
  if (lid) {
    // A single bound around the whole relief would fill the recess
    // between the beads. Test the swept fist against the actual faces.
    const tri = new Triangle(), p = lid.attributes.position, idx = lid.index;
    assert(!fist.isEmpty() && idx.count);
    for (let i = 0; i < idx.count; i += 3) {
      tri.setFromAttributeAndIndices(p, idx.getX(i), idx.getX(i+1), idx.getX(i+2));
      assert(!fist.intersectsTriangle(tri), 'H17 fist in lid at ' + way.state().cur.d + ': ' + tri.a.toArray());
    }
  }
  if (openPalm) {
    const nearest = Math.min(...Object.values(gaps));
    assert(nearest > .002 && (withdrawing || nearest < .015), h.code + ' open palm clearance: ' + nearest);
    if (withdrawing) return;
    closestPalm = Math.min(closestPalm, nearest);
    palms.add([h.code, inside, XR.hands.light].join(':'));
    return;
  }
  for (const [part, gap] of Object.entries(gaps))
    assert(gap >= 0 && gap < .001, h.code + ' ' + part + ' clearance at grip: ' + gap);
}

// Draw an open hand back to the player's side as in the stall. Use the
// actual bar normal so the same motion works on rotated doors and either hand.
function withdraw(h, edge, inside) {
  const [x, z] = edge.out2.map(n => inside ? n : -n), [sx, sz] = edge.left2;
  const turn = rig.quaternion.clone().invert()
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.atan2(-x, -z))).toArray();
  const v = new Vector3(), wrist = new Vector3();
  const start = way.state().pulses;
  for (let i = 0; i <= 16; i++) {
    const back = i * .01, side = back * .5;
    const pos = new Vector3(...edge.rest).add(new Vector3(sx * side - x * back, -.74 * back, sz * side - z * back));
    const left = { grip: rig.worldToLocal(pos.clone()).toArray(), turn };
    assert(!way.step(b, { left: { grip: pos.toArray() } }, { grab: false }));
    way.frame({ presenting: true, dt: 1 / 60, head: [b.x, b.z], b });
    hands.frame({ hands: { left }, grab: false, curl: { left: { index: 0, rest: 0 } } }, true, null);
    assert(pos.distanceTo(v.fromArray(hands.state.hand)) < 1e-8);
    assert(!way.holds() && way.state().pulses === start);
    scene.updateMatrixWorld(true);
    mesh.skeleton.update();
    for (let j = 0; j < attributes.position.count; j++) {
      mesh.getVertexPosition(j, v).applyMatrix4(mesh.matrixWorld).sub(bar.position);
      if (Math.abs(v.y) > bar.scale.y / 2) continue;
      const gap = Math.hypot(v.x, v.z) - bar.scale.x * .508;
      assert(gap > .002, h.code + ' open finger on brass at ' + back + ' m: ' + gap);
      closestRetreat = Math.min(closestRetreat, gap);
    }
    glove.group.getWorldPosition(wrist);
    if (i === 13) assert(wrist.distanceTo(pos) < .015, h.code + ' wrist still hanging on bar');
    if (i === 16) assert(wrist.distanceTo(pos) < 1e-8 && glove.group.quaternion.w === 1);
  }
  retreats++;
}

async function mount(code, surface) {
  const h = body.hides.find(o => o.code === code), room = nav.hides[h.i].room;
  const shell = h === tree ? null : await loadShell(room, surface);
  const door = h === tree ? game.things.tree
    : buildCoverDoor(scene, code === 'H14' || code === 'H13' ? shell : shell.geometry, h);
  game.things.coverDoors = new Map(h === tree ? [] : [[h.i, door]]);
  for (const light of ['right', 'left']) {
    exercise(h, door, light, false);
    exercise(h, door, light, true);
  }
}
function exercise(h, door, light, inside) {
  XR.hands.light = light;
  body.start();
  body.words(light === 'right' ? WORDS.headset : WORDS['headset, flashlight left'], null, atEdgeOf(way));
  const night = { P: { hidden: inside ? h.i : -1 }, hideOpen: body.hides.map(() => 1), nmDone: [], jobs: [] };
  if (!inside) assert(body.put(h.ex, h.ez, h.x, h.z));
  body.step(blank, night);
  assert.equal(inside ? b.hidden : b.focus?.o.i, h.i);
  const edge = way.edgeOf(h, inside ? 'out' : 'in');
  rig.position.set(h.x, .03, inside ? h.z : h.ez);
  rig.rotation.y = inside ? -.4 : 2.7;
  rig.updateMatrixWorld(true);
  const rail = edge.kind === 'take';
  const push = inside && edge.kind === 'shut' && door.fittedPush;
  const entry = !inside && (h.code === 'H13' || h.code === 'H17');
  const guide = rail || push || entry;
  function draw(fraction, grab, closed = false, lift = .03, index = 0, rest = +grab, dt = 1) {
    const pos = new Vector3(...edge.rest);
    if (edge.way) pos.addScaledVector(new Vector3(...edge.way), edge.need * fraction);
    pos.y += lift; // The hand may grasp above the centre of the shaft.
    const grip = pos.toArray(), local = rig.worldToLocal(pos.clone()).toArray();
    const pulse = way.step(b, { left: { grip } }, { grab, closed, at: grip });
    body.step({ ...blank, use: pulse }, night);
    const wish = { hands: { left: { grip: local, turn } }, grab, curl: { left: { index, rest } } };
    door.show?.(b, 1, false, light);
    way.frame({ presenting: true, dt, head: [b.x, b.z], b });
    hands.frame(wish, true, null);
    assert(pos.distanceTo(new Vector3(...hands.state.hand)) < 1e-8);
    assert.deepEqual(hands.shapes.left.position.toArray(), local);
    assert.deepEqual(hands.shapes.left.quaternion.toArray(), turn);
    const distance = pos.distanceTo(bar.position);
    if (way.holds() && b.focus?.open !== false) {
      assert.deepEqual([...hands.curls().left, glove.state.thumb], XR.way.slide.curl);
      fitted(h, inside);
    } else if (guide && !grab && way.state().cur.open && distance < XR.way.hold) {
      assert.deepEqual([...hands.curls().left, glove.state.thumb], [index, rest, rest]);
      // The lid swings away from the player on release. Once the
      // bar is behind the palm it should ease back to tracking, not
      // stay centred on the returning fittings.
      const back = (pos.x - bar.position.x) * edge.out2[0] + (pos.z - bar.position.z) * edge.out2[1];
      const withdrawing = !!edge.pivot && back > XR.way.slide.pushReach.releaseFrom;
      if (distance <= XR.way.grip) fitted(h, inside, true, withdrawing);
      if (withdrawing && distance <= XR.way.grip) {
        const wrist = glove.group.getWorldPosition(new Vector3());
        assert(wrist.distanceTo(bar.position) > back, h.code + ' palm followed the lid instead of letting go');
      }
    } else {
      assert.equal(glove.group.position.length(), 0);
      assert.equal(glove.group.quaternion.w, 1);
    }
    return pulse;
  }
  function released(fraction) {
    const pending = inside ? 'Getting out' : 'Getting in';
    assert.equal(b.prompt, pending);
    assert(!draw(fraction, false));
    assert(!way.holds() && !way.state().cur.spent);
    assert.deepEqual([...hands.curls().left, glove.state.thumb], [0, 0, 0]);
    assert.equal(b.prompt, pending);
    assert(green() && !amber(), h.code + ' lost green on release: ' + pending);
    assert.equal(b.entryQueued, inside ? -1 : h.i);
    if (inside || rail || entry) assert(air().some(Boolean));
    if (!inside && h.code === 'H9') {
      // Another open rail must not inherit the trolley's pending entry.
      const van = body.hides.find(o => o.code === 'H2');
      assert(body.put(van.ex, van.ez, van.x, van.z));
      body.step(blank, night);
      assert(!way.step(b, { left: { grip: way.edgeOf(van, 'in').rest } }, { grab: false }));
      way.frame({ presenting: true, dt: 0, b });
      assert.equal(way.state().drawn.code, van.code);
      assert(amber() && !green() && b.prompt !== pending);
      assert(body.put(h.ex, h.ez, h.x, h.z));
      body.step(blank, night);
    }
    assert.equal(b.exitQueued, inside);
    const use = body.human();
    assert.equal(use.hide, inside ? -1 : h.i);
    assert.equal(use.leave, inside);
    assert.equal(b.entryQueued, -1);
    assert(!draw(0, false) && amber() && !green() && b.prompt !== pending);
    const next = body.human();
    assert(!b.exitQueued && !next.leave && next.hide === -1);
    (inside ? exits : entries).add(h.code + ':' + light);
  }
  assert(!draw(0, true, true, .16));
  assert(!draw(0, true));
  assert(!way.holds());
  draw(0, false);
  assert(way.state().near && amber() && !green(), h.code + ' missing amber reach');
  assert(!air(torchHand).some(Boolean));
  if (inside || rail || entry) {
    const top = air()[7];
    assert(top > air()[1] && air()[1] > air()[10] && air()[10] > 0);
    draw(0, false, false, (XR.way.grip + XR.way.hold) / 2);
    assert.equal(air()[7], top / 2);
    draw(0, false, false, XR.way.hold + .01);
    assert(!air().some(Boolean));
    draw(0, false);
    assert(air().some(Boolean));
    hands.reset();
    assert(!air().some(Boolean));
    draw(0, false);
  } else assert(!air().some(Boolean));
  if (guide) {
    const skin = glove.group, tracked = hands.shapes.left;
    const neutral = new Quaternion(), near = skin.getWorldPosition(new Vector3()), angle = skin.quaternion.angleTo(neutral);
    if (push || entry) withdraw(h, edge, inside);
    // Lifting vertically still uses the rail's ordinary distance fade.
    const halfway = (XR.way.grip + XR.way.hold) / 2;
    assert(!draw(0, false, false, halfway));
    const mid = tracked.getWorldPosition(new Vector3()).lerp(near, .5);
    assert(skin.getWorldPosition(new Vector3()).distanceTo(mid) < 1e-8);
    assert(Math.abs(skin.quaternion.angleTo(neutral) - angle / 2) < 1e-8);
    assert(!draw(0, false, false, XR.way.hold + .01));
    assert(!draw(0, false, false, 0, .85, .3));
    const left = { grip: tracked.position.toArray(), turn };
    const open = { hands: { left }, grab: false, curl: { left: { index: 0, rest: 0 } } };
    const unchanged = (wish = open, presenting = true) => {
      hands.frame(wish, presenting, null);
      assert.equal(skin.position.length(), 0);
      assert.equal(skin.quaternion.w, 1);
      assert(!air().some(Boolean));
    };
    unchanged({ ...open, fresh: { gap: true } });
    unchanged({ ...open, hands: { left: { ...left, gripLost: true } } });
    unchanged({ ...open, hands: {} });
    unchanged(open, false);
    game.phase = 'title'; unchanged(); game.phase = 'night';
    b.holding = 0; unchanged(); b.holding = -1;
    if (inside) {
      b.hidden = -1; unchanged(); b.hidden = h.i;
      b.phase = 'leaving'; unchanged(); b.phase = 'hidden';
    } else {
      // The last input step still says open; the picture has newer focus.
      const focus = b.focus;
      b.focus = null; unchanged();
      b.focus = { ...focus, kind: 'switch' }; unchanged();
      b.focus = { ...focus, o: tree }; unchanged();
      b.focus = { ...focus, open: false }; unchanged();
      b.focus = focus;
      if (entry) {
        // A seal can appear before the next input sample. The stale
        // open offer must not pose or light the hand on locked hardware.
        assert(door.fittedEntry);
        door.block(true);
        assert(!door.fittedEntry);
        unchanged();
        door.block(false);
      }
      b.phase = 'entering'; unchanged(); b.phase = 'free';
    }
    assert(!draw(0, false) && !way.holds() && amber());
  }
  if (rail) {
    assert.equal(edge.way, null);
    assert.equal(edge.need, 0);
    assert(draw(0, true, true) && way.holds());
    assert(green(), 'missing green confirmation');
    assert(air().some(Boolean) && !air(torchHand).some(Boolean));
    assert(!draw(0, true) && way.holds());
    assert.deepEqual(bar.position.toArray(), edge.rest);
    assert.equal(way.state().cur.d, 0);
    // Release can arrive on a picture before the next body tick.
    hands.frame({ hands: { left: { grip: hands.shapes.left.position.toArray(), turn } }, grab: false,
      curl: { left: { index: 0, rest: 0 } }, fresh: { opened: true } }, true, null);
    assert(way.holds() && green());
    assert.deepEqual([...hands.curls().left, glove.state.thumb], [0, 0, 0]);
    fitted(h, inside, true);
    released(0);
    if (!inside) {
      // On a separate attempt keep squeezing through to the exit grip.
      assert(draw(0, true, true) && body.human().hide === h.i);
      night.P.hidden = h.i;
      body.step(blank, night);
      const grip = way.edgeOf(h, 'out').rest;
      assert(!way.step(b, { left: { grip } }, { grab: true, closed: false, at: grip }));
      assert(!way.holds() && way.edgeHint(h, true) === 'release');
      assert(!way.step(b, { left: { grip } }, { grab: false, closed: false, at: grip }));
      assert.equal(way.edgeHint(h, true), 'take');
      night.P.hidden = -1;
      night.hideOpen[h.i] = 0;
      body.step(blank, night);
      door.block?.(true);
      assert(draw(0, true, true), 'blocked notice');
      assert(!way.state().last.open && !way.barGrip(b, edge.rest));
      assert(!air().some(Boolean), 'blocked entrance lit the glove');
      assert.equal(bar.material.color.getHex(), 0xcd4435);
      assert(!draw(0, false) && body.human().hide === -1);
      assert.equal(bar.material.color.getHex(), 0xcd4435);
      door.block?.(false);
    }
    way.hide();
    return;
  }
  assert(!draw(0, true, true) && way.holds());
  for (const part of [.1, .25, .5]) assert(!draw(part, true) && way.holds());
  if (push || entry) {
    // The hand stays put as the released bar springs back.
    const dt = 5 / 60, d = edge.need * (.5 - dt / XR.way.back);
    assert(!draw(.5, false, false, .03, 0, 0, dt));
    assert(!way.holds() && Math.abs(way.state().cur.d - d) < 1e-8);
    // An outside pull swings back around the hinge; slides and
    // inside pushes return in a straight line.
    const home = new Vector3(...edge.rest).addScaledVector(new Vector3(...edge.way), d);
    if (edge.pivot) {
      const [x, z] = edge.left2;
      home.addScaledVector(new Vector3(x, 0, z), Math.sqrt(edge.wide ** 2 - d ** 2) - edge.wide);
    }
    assert(bar.position.distanceTo(home) < 1e-8);
  }
  draw(.5, false);
  assert(!way.holds() && !door.state().opening);
  const partial = body.human();
  assert(!partial.leave && partial.hide === -1 && amber() && !green(), h.code + ' accepted a partial stroke');
  draw(0, true, true);
  draw(.5, true, false, .31);
  assert(!way.holds());
  draw(0, false);
  draw(0, true, true);
  for (const part of [.75, .9, .99]) assert(!draw(part, true) && way.holds());
  assert(draw(1, true));
  assert(!draw(1, true));
  released(1);
  way.hide();
}
await mount('H1', 'wood');
await mount('H3', 'wood');
await mount('H4', 'plaster');
await mount('H5', 'metal');
await mount('H6', 'metal');
await mount('H7', 'metal');
await mount('H8', 'wood');
await mount('H10', 'metal');
await mount('H11', 'wood');
await mount('H12', 'plaster');
await mount('H13', 'cloth');
await mount('H14', 'boards');
await mount('H15');
await mount('H16', 'wood');
await mount('H17', 'metal');
await mount('H18', 'metal');
await mount('H19', 'metal');
await mount('H20', 'wood');
await mount('H21', 'wood');
await mount('H22', 'metal');
await mount('H23', 'wood');
for (const [code, key, build] of [['H2', 'deliveryVan', buildDeliveryVan], ['H9', 'sheetedTrolley', buildSheetedTrolley]]) {
  const h = body.hides.find(o => o.code === code);
  const rail = game.things[key] = build(scene, h);
  for (const light of ['right', 'left']) for (const inside of [false, true]) exercise(h, rail, light, inside);
}
assert.equal(entries.size, body.hides.length * 2);
assert.equal(exits.size, body.hides.length * 2);
const pushes = body.hides.filter(h => way.kindOf(h) === 'shut').length;
assert.equal(palms.size, 8 + 2 * pushes + 4);
assert.equal(retreats, 2 * pushes + 4);
console.log(retreats, 'open hand retreats: nearest sampled vertex', (closestRetreat * 1000).toFixed(2), 'mm clear of ribs.');
console.log(palms.size, 'open poses on rails, scaffold slide, sarcophagus pull and', pushes, 'inside pushes: nearest sampled glove vertex', (closestPalm * 1000).toFixed(2), 'mm clear of ribs.');
console.log(entries.size, 'entry and', exits.size, 'exit grips: green through release with open fingers, amber after a short stroke, reflected light confined to the free glove.');
console.log('All hinged, sliding and squeeze-only hiding places: both gloves, palm and five fingers within 1 mm of ribs; release, spring, withdrawal and single use passed.');
