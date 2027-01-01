// Check the interior clearance from each side of the Lobby.
import assert from 'node:assert/strict';
import { Box3, Raycaster, Vector3 } from 'three';
import { buildDoorSigns } from '../../src/game/door-signs.js';
import { map, nav } from './listener-walk.mjs';

// Check the actual projecting cornice and sign faces, not just the
// navigation rectangles. The node fixture needs no pixels in its atlas.
export function signFixture(pen = {}) {
  const old = globalThis.document, noop = () => {};
  const ctx = { fillRect:noop, fillText:noop, beginPath:noop, lineTo:noop, fill:noop, ...pen };
  globalThis.document = { createElement:() => ({ getContext:() => ctx }) };
  try { return buildDoorSigns(map, nav); }
  finally { if (old) globalThis.document = old; else delete globalThis.document; }
}

export function labels() { return signFixture().mesh; }

// Exercise the real atlas placement code; node doesn't need texture pixels.
export function thingsFixture(build) {
  const old = globalThis.document, words = [];
  const gradient = () => ({ addColorStop() {} });
  const pen = new Proxy({
    fillText(text){ words.push(text); },
    getImageData(x,y,w,h){ return { data:new Uint8ClampedArray(w*h*4) }; },
    createLinearGradient:gradient, createRadialGradient:gradient,
  }, { get:(target,name) => name in target ? target[name] : () => {} });
  globalThis.document = { createElement:() => ({ getContext:() => pen }) };
  try {
    const things = build();
    const signs = ['HIDE','CLOSED','NO HIDING'];
    assert.deepEqual(words.filter(w => signs.includes(w)), signs);
    return things;
  } finally { if (old) globalThis.document = old; else delete globalThis.document; }
}

export function sight(a, b, meshes) {
  const start = new Vector3(...a), delta = new Vector3(...b).sub(start);
  const ray = new Raycaster(start, delta.clone().normalize(), 0, delta.length());
  return ray.intersectObjects(meshes, false)[0]?.object;
}

export function checkTrim(trim, room, id, codes, x, z) {
  assert.equal(trim.userData.room, id);
  const plaster = room.group.getObjectByName(id + '_plaster'), signs = labels();
  const plan = map.rooms.find(r => r.id === id);
  const [[west, north, east, south]] = plan.rects;
  trim.updateWorldMatrix(true, true);
  const box = new Box3().setFromObject(trim, true);
  const near = (a, b) => assert(Math.abs(a-b) < .00001, a + ' != ' + b);
  near(box.min.x, west + map.wall); near(box.max.x, east - map.wall);
  near(box.min.z, north + map.wall); near(box.max.z, south - map.wall);
  assert(box.min.y >= 0 && box.max.y <= plan.ceil);
  const doors = map.doors.filter(d => d.a === id || d.b === id);
  assert.deepEqual(doors.map(d => d.code), codes);
  for (const door of doors) {
    for (const dz of [-.69, 0, .69]) for (const y of [.1, 1.62, 2.09]) {
      const hit = sight([trim.position.x, y, door.y+dz], [door.x, y, door.y+dz], [trim, plaster]);
      assert(!hit, door.code + ': blocked by ' + hit?.name);
    }
    for (const eye of [-.032, .032]) for (const dz of [-.78, 0, .78]) for (const y of [2.31, 2.44, 2.575]) {
      const face = door.x + Math.sign(x-door.x)*(map.wall+.128);
      const hit = sight([x, 1.62, z+eye], [face, y, door.y+dz], [signs, trim, plaster]);
      assert(hit === signs, door.code + ': obscured sign at ' + [eye, dz, y]);
    }
  }
}
