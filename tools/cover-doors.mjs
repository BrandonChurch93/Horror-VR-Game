// node tools/cover-doors.mjs — use the game's room meshes, not test cubes.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Box3, Group, Raycaster, Scene, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCoverDoor } from '../src/game/cover-doors.js';
import { buildHollowTree } from '../src/game/hollow-tree.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { XR } from '../src/xr/numbers.js';

const { api: { makeWay } } = await engine();
const map = JSON.parse(readFileSync('data/map.json'));
const hides = JSON.parse(readFileSync('data/nav.json')).hides.map((item, i) => {
  const spot = map.hides.find(h => h.code === item.code);
  const [lx, lz] = spot.look ?? [item.ex, item.ey];
  return { ...item, i, z: item.y, ez: item.ey, eye: spot.eye ?? 1.62, lx, lz,
    coverGoneWhenShut: ['H19','H21'].includes(item.code) };
});
const room = new Scene(), group = new Group(), coverDoors = new Map();
room.add(group);
const hideOpen = new Uint8Array(hides.length).fill(1);
const way = makeWay({ scene: room, game: { body: { hides }, things: { coverDoors }, session: { night: { hideOpen } } },
  lookOut: h => Math.atan2(h.x - h.lx, h.z - h.lz) });
const live = way.group.getObjectByName('way edge'), outside = live.geometry, finish = live.material;
// Read the actual lathe colours, not a second copy of the grip state.
// Two rows bound each collar, lip and raised rib on either end.
function pushBands() {
  const { position, color } = live.geometry.attributes;
  const blue = new Set(), green = new Set();
  for (let i = 0; i < color.count; i++) {
    const y = position.getY(i), r = color.getX(i), g = color.getY(i), b = color.getZ(i);
    if (b > r && b > g) blue.add(y);
    if (g > r && g > b) green.add(y);
  }
  return [blue.size / 4, green.size / 4];
}
const point = new Vector3();
for (const [code, removed] of [['H1', 314], ['H3', 64], ['H4', 72], ['H5', 72], ['H6', 52], ['H7', 0], ['H8', 190], ['H10', 256], ['H11', 4], ['H12', 4], ['H13', 0], ['H14', 286], ['H16', 16], ['H17', 58], ['H18', 114], ['H19', 0], ['H20', 70], ['H21', 0], ['H22', 977], ['H23', 38]]) {
  const h = hides.find(h => h.code === code), out = Math.sign(h.ez - h.z);
  const booth = code === 'H5', boiler = code === 'H7', alcove = code === 'H19';
  const scaffold = code === 'H13', sheets = code === 'H4', tent = code === 'H12';
  const rail = code === 'H21', cupboard = code === 'H8' || code === 'H10';
  const slide = sheets || booth || boiler || alcove || scaffold || tent || rail, riser = code === 'H10';
  const bytes = readFileSync('public/rooms/' + h.room + '.glb');
  const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '');
  const staff = code === 'H6', crate = code === 'H1', court = code === 'H14';
  const lid = code === 'H17', keeper = code === 'H16', shrine = code === 'H18';
  const west = code === 'H20', east = code === 'H3', lockable = west || east;
  const panelHeight = lockable || court ? .52 : 1.13, facing = Math.sign(h.ex-h.x);
  const shell = scene.getObjectByName(h.room + (rail ? '_wood' : court ? '_boards' : scaffold ? '_cloth' : sheets || tent ? '_plaster' : slide || riser || staff || lid || shrine || code === 'H22' ? '_metal' : '_wood'));
  let original;
  if (shrine) {
    // Both objects are cut from the same indexed mesh in the room.
    // Check the exact remaining indices, not just the triangle count.
    const single = shell.geometry.clone();
    assert(buildCoverDoor(new Group(), single, h));
    assert.equal(single.index.count, 858-114*3);
    assert(buildCoverDoor(new Group(), shell.geometry, hides.find(v => v.code === 'H17')));
    assert.equal(shell.geometry.index.count, 858-58*3);
    original = shell.geometry.index.array;
  }
  const count = shell.geometry.index.count, input = scaffold || court ? shell : shell.geometry;
  const steel = scaffold && scene.getObjectByName('sculpture_steel').geometry.attributes.position;
  const beforeRail = steel && steel.clone();
  const door = buildCoverDoor(group, input, h);
  const tab = scaffold && group.getObjectByName('Scaffold · grip chevrons');
  function checkTab(edge) {
    assert(tab.visible && tab.parent.visible && door.fittedEntry);
    tab.updateWorldMatrix(true, false);
    const bounds = new Box3().setFromObject(tab, true), centre = bounds.getCenter(new Vector3());
    // Over the actual collar, on the same side as this hand. Do not
    // float a second arrow at the old position during a slide.
    assert(Math.abs(centre.z - edge[2]) < 1e-5 && Math.abs(centre.x - edge[0]) < .03);
    assert(bounds.min.y <= edge[1] + .12 && bounds.max.y > edge[1] + .22);
  }
  assert.equal(count - shell.geometry.index.count, 3 * removed);
  coverDoors.set(h.i, door);
  // A second installation must not cut another hole or leave extra props.
  assert.equal(buildCoverDoor(group, input, h), null);
  assert.equal(group.children.length, coverDoors.size);
  function blocked(y, x = 0, z = 1, dx = scaffold ? .14 : .032, dy = 0, lean = 0) {
    room.updateMatrixWorld(true);
    shell.updateWorldMatrix(true, false);
    const across = lockable || scaffold || keeper || tent || rail;
    const origin = across ? new Vector3(h.x+facing*lean, y, h.z+dx) : new Vector3(h.x+dx, y, h.z+out*lean);
    const direction = across ? new Vector3(facing*z, dy, x) : new Vector3(x, dy, out*z);
    const ray = new Raycaster(origin, direction.normalize(), 0, keeper ? 2.6 : tent ? 2.5 : court ? 1.9 : boiler || scaffold ? 1.85 : booth ? 1.35 : 1.1);
    const meshes = [shell];
    // Include the fixed steel and deck, not just the two cloth skins.
    if (scaffold) scene.traverseVisible(m => { if (m.isMesh && m !== shell) meshes.push(m); });
    group.traverseVisible(m => { if (m.isMesh) meshes.push(m); });
    return ray.intersectObjects(meshes, false).length > 0;
  }
  const hidden = { phase: 'hidden', hidden: h.i };
  if (keeper) {
    assert.deepEqual([h.entry,h.kind],['quiet','among']);
    const outside = way.edgeOf(h,'in');
    assert.deepEqual(outside.rest, [40.548,1.02,14.26]);
    assert.equal(outside.wide,.61);
    assert.equal(way.edgeHint(h,false),'pull');
    assert.equal(way.edgeHint(h,true),'push');
    assert(blocked(1.62) && blocked(.45), 'missing keeper panel');
    assert(buildHollowTree(new Group(),input,hides.find(h=>h.code==='H15')), 'keeper cut damaged the hollow tree');
    door.show({phase:'entering',hidden:h.i},1);
    assert(!blocked(.45) && !blocked(1.62), 'passage obstructed');
    const foot = new Raycaster(new Vector3(h.x,h.eye,h.z),new Vector3(0,-1,0),0,2);
    const floor = foot.intersectObjects([shell,group],true)[0];
    assert(floor && floor.point.y < .04, 'guard stuck in exhibit base');
    for (const light of ['left','right']) {
      door.show(hidden,1,false,light);
      assert(blocked(h.eye) && !door.state().opening, 'keeper door stayed open');
      for (const offset of [-.032,.032]) for (const lean of [0,.18]) {
        // Seed 9: search and return, both sides of the guard's look.
        const eye = new Vector3(h.x+offset,h.eye,h.z+lean);
        for (const [x,z] of [[38.55,16.92],[39.25,15.45],[38.75,15.45],[37.55,15.45],[36.35,15.45]]) {
          for (const y of [1.48,1.85,2.12]) {
            const dir = new Vector3(x,y,z).sub(eye);
            const ray = new Raycaster(eye,dir.clone().normalize(),0,dir.length());
            assert(!ray.intersectObjects([shell,group],true).length,'keeper blocks Statue: '+[offset,lean,x,y,z]);
          }
        }
      }
    }
    door.show(null);
  } else if (rail) {
    const coats = group.getObjectByName('Cloakroom · overcoats');
    const grip = group.getObjectByName(h.name+' · outside grip');
    const inside = group.getObjectByName(h.name+' · inside grip');
    const edge = way.edgeOf(h,'in');
    assert.deepEqual(edge.rest,[33.04,1.05,35.595]);
    assert.equal(edge.way[2],1);
    assert(blocked(1.38) && blocked(.70) && coats.visible && grip.parent.visible);
    // The first sleeve used to hide the amber grip at the end of the
    // Lobby run. A player must see both collars before moving the rail.
    for (const eye of [-.032,.032]) {
      const from = new Vector3(h.ex,1.62,h.ez - 1/60 + eye); // seed 1180, step 2664
      for (const dy of [-.097,0,.097]) for (const dz of [-.016,0,.016]) {
        const to = new Vector3(...edge.rest).add(new Vector3(0,dy,dz)).sub(from);
        const ray = new Raycaster(from,to.clone().normalize(),0,to.length());
        assert(!ray.intersectObject(coats,false).length,'coat hides grip: '+[eye,dy,dz]);
      }
    }
    // Check the far cuff too: neither runner should pass through a
    // sleeve, even on the opposite side of the direction plate.
    const runners = new Box3().setFromObject(group.getObjectByName(h.name+' · outside rails'));
    const cloth = coats.geometry.attributes.position;
    for (let i=0; i<cloth.count; i++) {
      const v = point.fromBufferAttribute(cloth,i).applyMatrix4(coats.matrixWorld);
      if (v.y >= runners.min.y && v.y <= runners.max.y)
        assert(v.x > runners.max.x, 'sleeve in front of runner: '+v.toArray());
    }
    hideOpen[h.i] = 0;
    door.block(true);
    const closed = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    assert(way.absent(h));
    way.step(closed,{left:{grip:edge.rest}},{grab:true,closed:true,at:edge.rest});
    way.frame({presenting:true,dt:1,head:[h.ex,h.ez],b:closed});
    assert(!way.state().drawn, 'a bare rail must not offer a grip');
    way.hide();
    door.show(hidden,1);
    assert(!coats.visible && !grip.parent.visible && !inside.parent.visible && !blocked(1.38));
    assert(!door.state().hung && !door.state().peeking && !door.state().opening);
    hideOpen[h.i] = 1;
    door.block(false);
    door.show(null);
    assert(coats.visible && grip.parent.visible && blocked(1.38), 'missing on next night');
    for (const light of ['left','right']) for (const eye of [-.032,.032]) {
      door.show(hidden,1,false,light);
      assert.equal(door.state().peeking,1);
      // The fixed south end board already hides the far edge of the
      // glass. No new sleeve should narrow the view in either eye.
      for (let x=28.3; x<=31.7; x+=.025) {
        const ray = new Raycaster(new Vector3(h.x,h.eye,h.z+eye),
          new Vector3(x-h.x,1.50-h.eye,39.85-h.z-eye).normalize(),0,1.1);
        if (!ray.intersectObject(shell,false).length)
          assert(!blocked(h.eye,39.85-h.z-eye,h.x-x,eye,1.50-h.eye), 'coats across glass: '+[x,eye,light]);
      }
      for (const [x,y,z] of [[30,1.52,39.85],[28.4,1.6,39.85],[30.45,1.5,39.85],
        [30.55,.78,34.8],[31.55,.76,35.65],[32.4,.76,35.85],[32.35,1.11,35.8]])
        assert(!blocked(h.eye,z-h.z-eye,h.x-x,eye,y-h.eye), 'coats across Lobby: '+[x,y,z,eye,light]);
    }
    door.show(hidden,1,true);
    assert.equal(door.state().opening,1);
    door.show(null);
  } else if (tent) {
    const grip = way.edgeOf(h,'in').rest, laces = group.getObjectByName('Campaign tent · crossed laces');
    assert.deepEqual(grip, [13,1.05,28]);
    assert(blocked(h.eye) && blocked(2.08) && !laces.visible, 'canvas or gable missing');
    door.block(true);
    const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    way.step(b, { left:{ grip } }, { grab:true, closed:true, at:grip });
    way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
    assert(!way.state().drawn.open && !way.state().drawn.d && door.state().locked && laces.visible);
    assert(live.visible && live.material === finish && live.material.color.getHex() === 0xcd4435);
    assert.equal(way.barGrip(b, grip), null, 'closed flap fitted the glove');
    assert.equal(typeof way.edgeHint(h, false), 'string', 'blocked slide offered progress');
    door.show({phase:'entering', hidden:h.i},1);
    assert(!door.state().opening && blocked(h.eye), 'laced flap opened');
    way.hide();
    door.block(false);
    door.show(null);
    assert(!door.state().locked && !laces.visible, 'still laced after reset');
    for (const light of ['left','right']) for (const eye of [-.032,.032]) {
      door.show(hidden,1,false,light);
      assert.equal(door.state().peeking,1);
      // Both ends of the Statue's pass, and the Listener down at the seam.
      for (const [x,z] of [[9.55,30.09],[9.42,29.92],[10.32,28.38],[10.72,27.41],[9.95,28]]) {
        for (const y of [.76,1.62,2.85,3])
          assert(!blocked(h.eye,z-h.z-eye,h.x-x,eye,y-h.eye), 'canvas across the patrol: '+[x,y,z,eye,light]);
      }
      assert(blocked(.21,.28,1,eye) && blocked(h.eye,0,-1,eye) && blocked(h.eye,1,0,eye) &&
        blocked(h.eye,-1,0,eye) && blocked(h.eye,0,0,eye,1), 'tent hem, walls or ridge missing');
    }
    door.show(null);
  } else if (scaffold) {
    // This court's east tube and its two clamps only. The other rails
    // meet them at the corners but must not move with them.
    for (let i = 0; i < steel.count; i++) {
      const original = new Vector3().fromBufferAttribute(beforeRail, i);
      if (i >= 568 && i < 672) original.y -= .6;
      assert(original.distanceTo(point.fromBufferAttribute(steel, i)) < 1e-6, 'scaffold steel at vertex ' + i);
    }
    const plate = group.getObjectByName('Scaffold · turn chevrons');
    assert(plate.visible && plate.material.depthTest && plate.material.depthWrite);
    assert.equal(plate.parent, tab.parent.parent, 'turn plate must not slide with the grip');
    plate.updateWorldMatrix(true, false);
    const target = plate.getWorldPosition(new Vector3());
    for (const z of [36.933, 33.533]) for (const eye of [-.032, .032]) {
      const origin = new Vector3(.933 + eye, 1.62, z);
      const ray = new Raycaster(origin, target.clone().sub(origin).normalize());
      assert.equal(ray.intersectObjects([plate, shell])[0]?.object, plate, 'cloth across turn marker');
    }
    assert.deepEqual(way.edgeOf(h, 'in').rest, [2.8,1.05,31.32]);
    assert(new Vector3(...way.edgeOf(h, 'in').way).equals(new Vector3(0,0,1)));
    assert(tab.material.isMeshBasicMaterial && tab.material.vertexColors && tab.material.depthTest && tab.material.depthWrite);
    assert.equal(tab.parent, group.getObjectByName(h.name + ' · outside slide').parent);
    assert(blocked(h.eye) && shell.visible);
    // All four returns of the wrap use the same mesh. Only the entry
    // should move; neither the UVs nor the room triangles are replaced.
    const g = shell.geometry, p = g.attributes.position;
    for (const pose of g.morphAttributes.position) {
      for (let i = 0; i < p.count; i++) {
        if (p.getX(i) < 2.59 || Math.abs(p.getZ(i)-h.z) >= 1.02)
          assert.deepEqual(new Vector3().fromBufferAttribute(pose,i), new Vector3().fromBufferAttribute(p,i));
      }
    }
    for (const light of ['left','right']) for (const eye of [-.032,.032]) {
      XR.hands.light = light;
      door.show(null, 0, false, light);
      const rest = way.edgeOf(h, 'in').rest;
      checkTab(rest);
      const origin = new Vector3(h.ex, h.eye, h.ez + eye);
      const target = new Vector3(rest[0] - .004, rest[1] + .19, rest[2]);
      const ray = new Raycaster(origin, target.clone().sub(origin).normalize());
      assert.equal(ray.intersectObjects([tab, shell])[0]?.object, tab, 'cloth across scaffold grip tab');
      door.show(hidden, 1, false, light);
      assert(!plate.visible && !tab.parent.visible && !tab.visible);
      assert.equal(door.state().peeking, 1);
      for (const [x,z] of [[6.45,31.55],[8.106,31.925],[7.885,30.767],[h.lx,h.lz]])
        assert(!blocked(h.eye, z-h.z-eye, x-h.x, eye, 1.62-h.eye), 'scaffold across the patrol: '+[x,z,eye,light]);
      // The bucket chase on seed 19. Track the low pass left to right,
      // then the return toward the bucket, not just the top of the head.
      for (const [x,z] of [[3.45,31.25],[3.45,31.625],[3.354,31.981],[3.21,32.327],[3.07,32.67],[4.53,31.58]])
        for (const y of [.4,.55,.65,.76])
          assert(!blocked(h.eye, z-h.z-eye, x-h.x, eye, y-h.eye), 'scaffold across the Listener: '+[x,y,z,eye,light]);
      assert(blocked(.28, .28, 1, eye) && blocked(h.eye, 0, -1, eye) &&
        blocked(h.eye, 1, 0, eye) && blocked(h.eye, -1, 0, eye), 'scaffold hem or lining missing');
    }
    door.show(null);
    door.block(true);
    assert(!plate.visible && !tab.visible && !door.fittedEntry);
    const grip = way.edgeOf(h, 'in').rest;
    const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    way.step(b, { left:{ grip } }, { grab:true, closed:true, at:grip });
    way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
    assert(!way.state().drawn.open && !way.state().drawn.d && door.state().locked);
    assert(!tab.visible && !way.barGrip(b, grip, true) && !way.barBounce(b, grip));
    assert(blocked(1.57, 0, 1, 0), 'boards missing at the seam');
    door.show({ phase:'entering', hidden:h.i }, 1);
    assert(!door.state().opening && shell.visible, 'blocked sheet moved');
    door.block(false);
    door.show(null);
    assert(plate.visible && plate.getWorldPosition(point).equals(target));
    checkTab(grip);
    assert(!door.state().locked && !blocked(1.57, 0, 1, 0), 'boards stayed up after reset');
    way.hide();
  } else if (sheets) {
    assert.deepEqual([h.kind,h.entry], ['among','quiet']);
    assert(blocked(h.eye) && !door.block && !door.takeDown);
    assert.deepEqual(way.edgeOf(h, 'in').rest, [28.4,1.05,2.3]);
    door.show(hidden, 1);
    assert.equal(door.state().peeking, 1);
    for (const dx of [-.032,.032]) {
      // The Listener crosses the aisle at z=5.05, low to the ground.
      for (const x of [27.267,28.4,29.067]) for (const y of [.58,.76,1.62])
        assert(!blocked(h.eye,x-h.x-dx,5.05-h.z,dx,y-h.eye), 'sheet across patrol: '+[x,y,dx]);
      assert(blocked(.22,.38,1,dx), 'hanging hem missing');
    }
    door.show(null);
    const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    const grip = way.edgeOf(h,'in').rest;
    way.step(b, { left:{ grip } }, { grab:true, closed:true, at:grip });
    way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
    assert(!way.state().drawn.open && !door.state().opening && blocked(h.eye));
    assert.equal(live.material, finish);
    assert.equal(live.material.color.getHex(), 0xcd4435);
    assert.equal(way.barGrip(b, grip), null);
    way.hide();
  } else if (alcove) {
    assert(door.state().hung && blocked(h.eye), 'velvet missing before entry');
    door.show(hidden, 1);
    assert.equal(door.state().peeking, 1);
    for (const dx of [-.032, .032]) {
      for (const x of [-.86, 0, .86]) {
        assert(!blocked(h.eye, x, 1, dx), 'velvet across eye slit');
        assert(!blocked(h.eye, x, 1, dx, -.46), 'hunter hidden by lower seam');
      }
      assert(blocked(.22, .56, 1, dx), 'lifted hem');
    }
    door.show(null);
    door.takeDown(true);
    hideOpen[h.i] = 0;
    const closed = { phase: 'free', focus: { kind: 'hide', o: h, open: false } };
    const grip = way.edgeOf(h, 'in').rest;
    assert(way.absent(h));
    door.show(closed, 1);
    way.step(closed, { left: { grip } }, { grab: true, closed: true, at: grip });
    way.frame({ presenting: true, dt: 1, head: [h.ex, h.ez], b: closed });
    assert(!way.state().drawn && !way.holds() && !live.visible && !way.state().inner, 'grip without a curtain');
    assert.equal(way.barGrip(closed, grip), null);
    assert(!door.state().hung && !blocked(h.eye), 'cloth stayed in boarded opening');
    way.hide();
    hideOpen[h.i] = 1;
    door.takeDown(false);
    assert(blocked(h.eye), 'missing on next night');
  } else if (boiler) {
    assert(blocked(h.eye), 'steam hoses missing before entry');
    assert(!door.block && !door.state().shutter);
    door.show(hidden, 1);
    for (const dx of [-.032, .032]) for (const x of [-.135, 0, .135]) {
      assert(!blocked(h.eye, x, 1, dx), 'hoses across aisle');
      assert(!blocked(h.eye, x, 1, dx, -.28), 'hoses across low hunter');
    }
    assert(blocked(h.eye, 1, 0) && blocked(h.eye, -1, 0), 'boiler casing missing');
    door.show(null);
  } else if (booth) {
    assert(blocked(h.eye), 'vinyl missing before entry');
    door.show(hidden, 1);
    for (const dx of [-0.032, 0.032]) for (const x of [-0.42, 0, 0.42]) {
      assert(!blocked(h.eye, x, 1, dx), 'aisle hidden behind strips');
      assert(!blocked(h.eye, x, 1, dx, -0.28), 'low hunter hidden behind strips');
    }
    assert(blocked(0.42), 'hem did not settle');
    assert(blocked(h.eye, 0, -1) && blocked(h.eye, 1, 0) && blocked(h.eye, -1, 0)
      && blocked(h.eye, 0, 0, 0, 1), 'lining missing');
    door.show(null);
    door.block(true);
    assert(door.state().shutter && blocked(h.eye));
    const b = { phase: 'free', focus: { kind: 'hide', o: h, open: false } };
    const grip = way.edgeOf(h, 'in').rest;
    way.step(b, { left: { grip } }, { grab: true, closed: true, at: grip });
    way.frame({ presenting: true, dt: 1, head: [h.ex, h.ez], b });
    assert(!way.state().drawn.open && !door.state().opening && blocked(h.eye));
    door.block(false);
    way.hide();
  } else {
    assert(!blocked(h.eye), code + ': aisle hidden at eye level');
    assert(blocked(panelHeight), code + ': solid lower door missing');
  }
  if (shrine) {
    const keep = [], p = shell.geometry.attributes.position;
    for (let i=0; i<original.length; i+=3) {
      const tri = original.slice(i,i+3);
      if (!tri.every(k => p.getX(k) > 56.99 && p.getX(k) < 58.21 &&
        p.getZ(k) > 16.39 && p.getZ(k) < 17.61 && p.getY(k) <= 2.001)) keep.push(...tri);
    }
    assert.deepEqual([...shell.geometry.index.array], keep);
    const grip = way.edgeOf(h,'in').rest, seal = group.getObjectByName('Gilded shrine · wire and seal');
    assert.deepEqual(grip, [57.6,1.05,17.6]);
    door.block(true);
    const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    way.step(b,{ left:{ grip } },{ grab:true, closed:true, at:grip });
    way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
    door.show({ phase:'entering', hidden:h.i },1);
    assert(!way.state().drawn.open && !way.state().drawn.d && door.state().locked && seal.visible);
    assert.equal(way.barGrip(b, grip), null, 'a sealed shrine must not take the glove');
    assert.equal(live.material, finish);
    assert.equal(door.state().opening, 0);
    way.hide();
    door.block(false);
    door.show(null);
    assert(!seal.visible && !door.state().locked);
    assert(blocked(h.eye,0,-1) && blocked(.64,-1,0) && blocked(.64,1,0) &&
      blocked(h.eye,0,0,0,1), 'shrine missing a wall or roof');
    // From the west door, around the corner and then out through the
    // south door. The Statue bends below the low ceiling of the tomb.
    door.show(hidden, 1);
    for (const [x,z] of [[53.047,18.151],[54.22,18.341],[55.344,18.747],[55.95,19.05],[55.95,19.65]]) {
      const right = new Vector3(h.z-z,0,x-h.x).normalize();
      for (const offset of [-.032,.032]) for (const rise of [0,.06]) {
        const eye = new Vector3(h.x,h.eye+rise,h.z).addScaledVector(right,offset);
        for (const y of [1.35,1.62,2.12,2.43]) {
          const dir = new Vector3(x,y,z).sub(eye);
          assert(!blocked(eye.y,dir.x,dir.z,eye.x-h.x,dir.y,eye.z-h.z),
            'shrine across the Statue: '+[offset,rise,x,y,z]);
        }
      }
    }
    door.show(null);
  } else if (crate || court) {
    const expected = court ? [16.38,1.05,38.1] : [10.9,1.05,1.8];
    assert(new Vector3(...way.edgeOf(h, 'in').rest).distanceTo(new Vector3(...expected)) < 1e-5);
    door.show(hidden, 1);
    // Watch the lane, the Storage doorway and the van through the
    // actual boards, not a transparent cutout or a wall hidden in VR.
    for (const dx of [-.032,.032]) {
      if (court) {
        // Seed 29: the Statue comes from the right while the guard
        // watches, both at rest and leaning down through the slats.
        for (const [drop, lean] of [[0, 0], [.19, .185]]) {
          const eye = h.eye - drop;
          for (const [x,z] of [[17.162,36.45],[16.869,36.416],[16.2,36.3],[14.67,36.1]])
            for (const y of [1.48, 2.5, 2.86, 3.0])
              assert(!blocked(eye,x-h.x-dx,h.z-z-lean,dx,y-eye,lean), 'upper boards across Statue '+[eye,dx,x,z,y]);
        }
        // The exact centre is a joint between two of the floorboards.
        assert(blocked(h.eye,0,-1,dx) && blocked(.68,1,0,dx) && blocked(.68,-1,0,dx)
          && blocked(h.eye,0,0,dx,1) && blocked(h.eye,0,-.05,dx,-1), 'court crate lost a wall, lid or floor');
        continue;
      }
      for (const [x,z] of [[10.9,4.7],[12,5],[6,10],[3.8,6.45]]) {
        for (const y of [.58,1.62,2.8])
          assert(!blocked(h.eye,x-h.x-dx,z-h.z,dx,y-h.eye),'crate obscures patrol '+[dx,x,y,z]);
      }
      assert(blocked(h.eye,0,-1,dx) && blocked(.68,1,0,dx) && blocked(.68,-1,0,dx)
        && blocked(h.eye,0,0,dx,1), 'crate missing back, sides or lid');
    }
    if (court) {
      const faces = group.getObjectsByProperty('name', 'Bronze crate · slatted front');
      assert.equal(faces.length, 2);
      for (const face of faces) {
        assert.equal(face.material, shell.material);
        assert.equal(face.geometry.attributes.uv1.count, 119 * 4);
      }
    }
    door.show(null);
    door.block(true);
    const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
    const grip = way.edgeOf(h,'in').rest;
    assert(way.step(b,{ left:{ grip } },{ grab:true, closed:true, at:grip }));
    way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
    assert(!way.state().drawn.open && blocked(h.eye), 'no nails across the blocked crate');
    assert.equal(live.material, finish);
    assert.equal(live.material.color.getHex(), 0xcd4435);
    assert.equal(way.state().drawn.d, 0);
    assert.equal(way.barGrip(b, grip), null);
    assert(!way.step(b, { left: { grip } }, { grab: true, closed: false, at: grip }));
    door.show({ phase:'entering', hidden:h.i },1);
    assert(door.state().locked && !door.state().opening);
    door.block(false);
    door.show(null);
    assert(!door.state().locked && !blocked(h.eye), 'braces left in place on restart');
    way.hide();
  } else if (lockable) {
    door.show(hidden, 1);
    for (const dx of [-.032, .032]) for (const lean of [0, .18]) {
      // A crawling Listener passes just outside the opening after
      // J8 or J4. Trace from both eyes through the moving leaves and the
      // original room, including a lean and the bottom of the jaw.
      for (const y of [.58,.76,1,1.62]) for (const side of [-.12,0,.12])
        assert(!blocked(h.eye,side-dx,(east ? h.ex-h.x : h.x-58.05)-lean,dx,y-h.eye,lean),
          code + ' obscures the Listener: ' + [dx,lean,y,side]);
    }
    assert(blocked(h.eye,0,-1) && blocked(h.eye,1,0) && blocked(h.eye,-1,0) &&
      blocked(h.eye,0,0,0,1), code + ' lining missing');
    if (east) {
      // After the valve on seed 1 the Listener approaches at an angle,
      // not along the straight ray from the wardrobe to the handle.
      // Turn the eye baseline with the head to look down the aisle.
      for (const [x,z] of [[14.48,5.73],[14.23,6.33],[15.69,4.58]]) {
        const right = new Vector3(h.z-z,0,x-h.x).normalize();
        for (const offset of [-.032,.032]) for (const y of [.58,.76,1]) {
          const eye = new Vector3(h.x,h.eye,h.z).addScaledVector(right,offset);
          assert(!blocked(h.eye,z-eye.z,x-eye.x,eye.z-h.z,y-h.eye,eye.x-h.x),
            'Wardrobe blocks the Listener in the valve aisle: '+[x,z,y,offset]);
        }
      }
      assert(blocked(.9,-.4,.48,0), 'missing base under the wardrobe grille');
    }
    assert(!blocked(1.05), 'bar fitted on an open night');
    door.block(true);
    {
      const bolt = group.getObjectByName(east ? 'Wardrobe · padlock' : 'Confessional · padlocked bar');
      const b = { phase:'free', focus:{ kind:'hide', o:h, open:false } };
      for (const light of ['left','right']) {
        XR.hands.light = light;
        const grip = way.edgeOf(h,'in').rest;
        way.step(b, { left:{ grip } }, { grab:true, closed:true, at:grip });
        way.frame({ presenting:true, dt:1, head:[h.ex,h.ez], b });
        assert(bolt.visible && !way.state().drawn.open && !way.state().drawn.d);
        assert(live.visible && live.material === finish && live.material.color.getHex() === 0xcd4435);
        if (east) {
          // Looking in from the aisle, the iron strap must be behind
          // the back of the grip even at the two raised trim edges.
          const gripBox = new Box3().setFromObject(live);
          for (const y of [1.022, 1.05, 1.078]) {
            const ray = new Raycaster(new Vector3(h.ex, y, grip[2]), new Vector3(-1, 0, 0));
            const strap = ray.intersectObject(bolt)[0];
            assert(strap && strap.point.x < gripBox.min.x, 'wardrobe lock clips the red grip');
          }
        }
        assert.equal(way.barGrip(b, grip), null, 'locked pull fitted the glove');
        assert.equal(typeof way.edgeHint(h, false), 'string', 'padlock offered pull progress');
        assert(!door.state().opening && blocked(1.05), 'locked doors moved');
        way.hide();
      }
    }
    door.show({ phase: 'entering', hidden:h.i }, 1);
    assert(door.state().locked && !door.state().opening && blocked(1.05));
    door.block(false);
    door.show(null);
    assert(!door.state().locked && !blocked(1.05), 'lock did not reset');
  } else if (lid) {
    // The Statue crosses the *corner* of the eye slit after the case
    // repair. Rotate the eye baseline with the player's look, not the lid.
    // Its position is a floor mark, not the front of the moving mask.
    // Test the leading edge and both temples, including a small head
    // lift. A single ray up the centre cleared the roof over its eyes.
    const crown = map.creatures.find(c => c.id === 'statue').tall;
    const marks = [[1.42,0,0], [h.eye,0,0], [crown-.35,0,0], [crown-.2,0,0], [crown-.05,0,0]];
    for (const across of [-.17, 0, .17]) {
      marks.push([crown-.23,.5,across], [crown+.035,.5,across]);
    }
    for (const [x, z] of [[49.38, 25.80], [48.77, 27.63], [49.78, 26.15]]) {
      const right = new Vector3(h.z - z, 0, x - h.x).normalize();
      const back = new Vector3(-right.z, 0, right.x);
      for (const side of [-.032, .032]) for (const rise of [0, .06]) {
        const eye = new Vector3(h.x, h.eye + rise, h.z).addScaledVector(right, side);
        for (const [y, near, across] of marks) {
          const target = new Vector3(x, y, z).addScaledVector(back, near).addScaledVector(right, across);
          const ray = new Raycaster(eye, target.sub(eye).normalize(), 0, 1.1);
          assert(!ray.intersectObjects([shell, group], true).length,
            'sarcophagus blocks the Statue: ' + [x, y, z, side, rise, near, across]);
        }
      }
    }
    for (const side of [-.032, .032]) {
      assert(!blocked(h.eye, 0, 1, side), 'visor blocked');
      assert(!blocked(h.eye, 48.77-h.x-side, h.z-27.63, side, -.26), 'Statue hidden at the case');
      assert(!blocked(h.eye, 1, 0, side), 'side opening blocked');
      assert(blocked(1.13, 1, 0, side) && blocked(h.eye, 0, -1, side), 'lining missing');
    }
    door.block(true);
    door.show({ phase: 'entering', hidden: h.i }, 1);
    assert(door.state().sealed && !door.state().opening && blocked(1.13));
    door.block(false);
    door.show(null);
    assert(!door.state().sealed);
  } else if (code === 'H8' || riser) {
    assert(way.edgeOf(h, 'out').way[0] * out < -0.99, 'inside grip must face along the aisle');
    assert.equal(way.edgeOf(h, 'in').way[2], out, 'outside handle must pull into the aisle');
    assert(blocked(1.62, 0, -1) && blocked(0.71, -1, 0) && blocked(0.71, 1, 0), 'cupboard lining missing');
    for (const [x, y, z] of [[h.lx, h.eye, h.lz], [h.x-3, 0.76, h.z+.95*out],
      [h.x+3, 0.76, h.z+.95*out], [h.x+5.15, 1.30, h.z+.05*out], [h.x, 0.78, h.z+1.05*out]]) {
      const len = Math.hypot(x - h.x, z - h.z);
      for (const side of [-0.032, 0.032]) {
        const eye = new Vector3(h.x + side * (z - h.z) / len, h.eye, h.z - side * (x - h.x) / len);
        const ray = new Raycaster(eye, new Vector3(x, y, z).sub(eye).normalize(), 0, 0.9);
        assert(!ray.intersectObjects([shell, group], true).length, 'cupboard blocks ' + [x, y, z, side]);
      }
    }
  } else if (code === 'H11') {
    assert(!blocked(0.71, -1, 0.78), 'Listener hidden in lower corner');
    assert(blocked(1.4, -1, 0.78), 'missing return above lower corner');
  } else if (staff) {
    for (const dx of [-.032, .032]) {
      const eye = new Vector3(h.x + dx, h.eye, h.z);
      // Through both leaves at guard height, down at a low hunter and
      // diagonally through the next bay to the far end of the counter.
      for (const dest of [[49.1, 1.62, 3], [49.2, .76, 2.6], [46, 1.76, 3.2], [42.9, 1.48, 2.2]]) {
        const ray = new Raycaster(eye, new Vector3(...dest).sub(eye).normalize(), 0, 1.85);
        assert(!ray.intersectObjects([shell, group], true).length, 'staff sightline blocked: ' + dest);
      }
    }
    assert(blocked(h.eye, 0, -1) && blocked(h.eye, 1, 0) && blocked(h.eye, 0, 0, 0, 1),
      'staff locker back, return or roof missing');
  } else if (code === 'H22') {
    for (const dx of [-0.032, 0.032]) {
      const eye = new Vector3(h.x + dx, h.eye, h.z);
      for (const dest of [[26, 0.81, 37.5], [23, 0.68, 37.4], [21.2, 0.8, 37.75]]) {
        const ray = new Raycaster(eye, new Vector3(...dest).sub(eye).normalize(), 0, 1.1);
        assert(!ray.intersectObjects([shell, group], true).length, 'office sightline blocked: ' + dest);
      }
    }
    assert(blocked(1.62, 0, -1) && blocked(1.62, 1, 0), 'locker back or side missing');
  } else if (code === 'H23') {
    const stall = group.getObjectByName(h.name);
    const surround = stall.getObjectByName(h.name + ' · fixed surround');
    const pull = stall.getObjectByName(h.name + ' · pull grip');
    const contact = way.edgeOf(h, 'in').rest;
    assert.deepEqual(contact, [36.705, 1.015, 38.407]);
    assert(pull.getWorldPosition(point).distanceTo(new Vector3(...contact)) < 1e-5);
    for (const dx of [-.032, .032]) {
      assert(!blocked(.08, 0, 1, dx), 'no gap under stall');
      // From both eyes, through the closed leaves to the patrol aisle.
      for (const across of [-.48, 0, .48]) for (const y of [1.43, h.eye, 1.78])
        assert(!blocked(h.eye, across - dx, 1.55, dx, y - h.eye), 'stall hides the mask');
      const eye = new Vector3(h.ex + dx, h.eye, h.ez);
      const ray = new Raycaster(eye, new Vector3(...contact).sub(eye).normalize());
      assert.equal(ray.intersectObjects([shell, stall], true)[0]?.object.name, pull.name, 'obstructed stall pull');
    }
    // Test each fixed part separately: a box around the whole batch would
    // span all three doors. Include sockets, stays and both bars in the swing.
    const parts = surround.userData.parts.map(({ piece, start, end }) => {
      const box = new Box3();
      for (let i = start; i < end; i++)
        box.expandByPoint(point.fromBufferAttribute(surround.geometry.attributes.position, i));
      return { piece, box: box.applyMatrix4(surround.matrixWorld) };
    });
    const locks = parts.filter(p => p.piece === 'padlock');
    assert.equal(locks.length, 2);
    assert(locks.some(p => p.box.max.x < h.x) && locks.some(p => p.box.min.x > h.x));
    for (const t of [0, .05, .1, .15, .2]) {
      door.show({ phase: 'entering', hidden: h.i }, t);
      stall.updateWorldMatrix(true, true);
      for (const side of ['west', 'east']) {
        const leaf = stall.getObjectByName(h.name + ' · ' + side + ' hinge');
        const swing = new Box3().setFromObject(leaf, true);
        for (const { piece, box } of parts)
          assert(!swing.intersectsBox(box), side + ' stall leaf hits ' + piece);
      }
    }
    assert(!blocked(1.13) && !blocked(.23), 'stall blocked in transit');
    door.show(null);
  }

  if (code === 'H11' || code === 'H23' || lockable || shrine || crate || court || cupboard) {
    const fittings = ['grip', cupboard ? 'stays' : 'sockets'].map(name => group.getObjectByName(h.name + ' · pull ' + name));
    door.mark(false);
    const shut = fittings.map(m => m.material.emissive.getHex());
    door.mark(true);
    assert(fittings.every((m,i) => m.material.emissive.getHex() > shut[i]));
    door.mark(false);
    assert.deepEqual(fittings.map(m => m.material.emissive.getHex()), shut);
    door.mark(true);
  }

  for (const light of ['left', 'right']) for (const inside of [false, true]) {
    XR.hands.light = light;
    way.hide();
    const b = inside ? { phase: 'hidden', hidden: h.i } : { phase: 'free', focus: { kind: 'hide', o: h, open: true } };
    const e = way.edgeOf(h, inside ? 'out' : 'in');
    if (slide) {
      assert.equal(e.kind,'soft');
      assert.equal(e.need,inside ? .15 : .2);
      assert.equal(way.edgeHint(h,inside),rail && !inside ? 'right' : light === 'right' ? 'left' : 'right');
    }
    const name = slide || keeper ? (inside ? 'inside' : 'outside') : (inside ? 'push' : 'pull');
    const grip = group.getObjectByName((keeper ? 'Wolf diorama' : h.name) + ' · ' + name + ' grip');
    if (code !== 'H11') {
      door.show(b, 1, false, light);
      assert(grip.visible && grip.getWorldPosition(point).distanceTo(new Vector3(...e.rest)) < 1e-5,
        code + ': resting grip moved when the player approached');
    }
    const move = (grip, grab, closed = false) => way.step(b, { left: { grip } }, { grab, closed, at: grip });
    {
      const draw = () => way.frame({ presenting: true, dt: 1, head: [h.ex, h.ez], b });
      const miss = [e.rest[0] + .5, e.rest[1], e.rest[2]];
      move(miss, true, true);
      draw();
      assert(!way.holds() && !way.state().near);
      assert(live.visible && live.material.depthTest && live.material.depthWrite && !live.material.transparent);
      assert.deepEqual(live.geometry.attributes.position.array, outside.attributes.position.array);
      const color = live.geometry.attributes.color, idle = color.array.slice();
      move(e.rest, true); // Already closed before reaching the handle.
      draw();
      assert(!way.holds() && way.state().near);
      assert.equal(way.edgeHint(h, inside), 'retry');
      const amber = color.array.slice();
      assert.notDeepEqual(amber, idle);
      assert.deepEqual(pushBands(), [0, 0]);
      move(e.rest, false);
      move(e.rest, true, true);
      draw();
      assert.deepEqual(pushBands(), [2, 0]);
      const remaining = () => way.edgeHint(h, inside)[slide ? 'slideLeft' : inside ? 'pushLeft' : 'pullLeft'];
      assert.equal(remaining(), inside ? .15 : .20);
      const half = e.rest.map((v, i) => v + e.way[i] * e.need / 2);
      assert.equal(move(half, true), false);
      draw();
      assert.deepEqual(pushBands(), [5, 0]);
      assert(Math.abs(remaining() - e.need / 2) < 1e-6);
      const version = color.version;
      draw();
      assert.equal(color.version, version, 'holding still must not advance or repaint the ribs');
      move(half, false);
      draw();
      assert(!way.holds() && !way.state().cur.d);
      if (scaffold && !inside) checkTab(e.rest);
      assert.deepEqual(color.array, amber);
      coverDoors.delete(h.i);
      draw();
      if (inside) {
        assert(!live.visible && way.state().inner);
        assert.equal(way.group.getObjectByName('way edge inside').geometry, outside);
      } else {
        assert(live.visible && !way.state().inner);
        assert.equal(live.geometry, outside);
        assert.equal(live.material, finish);
      }
      coverDoors.set(h.i, door);
    }
    move(e.rest, false);
    move(e.rest, true, true);
    assert(way.holds());
    if (code !== 'H11') {
      const half = e.rest.map((v, i) => v + e.way[i] * e.need / 2);
      assert.equal(move(half, true), false);
      way.frame({ presenting: true, dt: 1 / 60, head: [h.ex, h.ez], b });
      assert(door.state().opening > 0);
      assert.equal(move(half, false), false);
      door.show(b, 1, false, light);
      way.frame({ presenting: true, dt: 1, head: [h.ex, h.ez], b });
      assert(!way.holds() && !door.state().opening, code + ': short release left it open');
      move(e.rest, true, true);
      assert(way.holds());
    }
    for (const fraction of [0, 0.5, 1]) {
      assert.equal(move(e.rest.map((p, i) => p + fraction * e.need * e.way[i]), true), fraction === 1);
      door.show(b, 1, false, light);
      way.frame({ presenting: true, dt: 1 / 60, head: [h.ex, h.ez], b });
      const state = way.state();
      assert.deepEqual(pushBands(), fraction === 1 ? [0, 8] : [2 + fraction * 6, 0]);
      if ((crate || shrine) && !inside) assert.equal(door.state().outside, light === 'right' ? 1 : -1);
      if (court) assert.equal(inside ? door.state().inside : door.state().outside, (light === 'right') === inside ? 1 : -1);
      assert.deepEqual(state.bar, state.drawn.handle);
      if (scaffold && !inside) checkTab(state.bar);
      assert.equal(state.inner, null);
      assert.equal(!!state.panel, !inside);
      if (slide && !inside) {
        // The plate's local +X is the slide axis. Its visible face decides
        // which side carries the mounting screws and which way the arrow points.
        const a = state.panel.turn * Math.PI / 180;
        const arrow = Math.sin(a) * e.out2[0] + Math.cos(a) * e.out2[1] > 0 ? 'right' : 'left';
        const hint = way.edgeHint(h, false);
        assert.equal(arrow, hint.slide ?? hint, code + ': arrow contradicts the grip prompt');
        assert(Math.cos(a) * e.way[0] - Math.sin(a) * e.way[2] > 0.999, 'plate faces against the slide');
      }
      assert.equal(door.state().opening > 0, fraction > 0);
      assert(!grip.visible && grip.getWorldPosition(point).distanceTo(new Vector3(...state.bar)) < 1e-5,
        code + ': fittings separated from the live bar');
    }
    door.show({ phase: inside ? 'exiting' : 'entering', hidden: h.i }, 0.3);
    assert.equal(door.state().opening, 1);
    assert(!blocked(panelHeight), code + ': blocked in transit');
    door.show(null);
  }
  if (code === 'H22') {
    // The Listener reaches the locker low, roughly 40° off centre.
    // Simply opening the two centre leaves leaves a hinge across its face.
    const sight = solid => {
      room.updateMatrixWorld(true);
      for (const dx of [-0.032, 0.032]) for (const side of [-1, 1]) {
        const eye = new Vector3(h.x + dx, h.eye, h.z);
        const ray = new Raycaster(eye, new Vector3(side * 0.84, -1, out).normalize(), 0, 1.1);
        assert.equal(ray.intersectObjects([shell, group], true).length > 0, solid,
          solid ? 'side panel did not reset' : 'locker across the Listener during its lunge');
      }
    };
    door.show(hidden, 0, true);
    sight(true);
    door.show(hidden, 8 / 60, true);
    sight(false);
    door.show(null);
    sight(true);
  }
  door.show(hidden, 1, true);
  assert(!blocked(panelHeight), code + ': catch behind the door');
  door.show(null);
  assert(blocked(panelHeight));
}
console.log('Loose crate, wardrobe, sheeted figures, spray booth, Staff locker, boiler gap, cleaning and Riser cupboards, sentry box, campaign tent, sheeted scaffold, bronze crate, wolf diorama, sarcophagus, gilded shrine, gallery curtain, confessional, cloakroom rail, office locker and stall: room cuts, sightlines, both grips, lock, slide, push, pull, catch and reset passed.');
