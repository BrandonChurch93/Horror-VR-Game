import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import PROPS from '../../data/props.json';
import MAP from '../../data/map.json';

// The copies (request R286, ruled Dec 14): the shapes that stand in many places, drawn as copies of one mesh.
// A kind is one model of data/props.json that says `copies`: true (built by pipeline/blender/room.py --loose 1 from
// pipeline/blender/loose.py): a kind of noise maker (clatter, shatter, clang), the leaf of a fire door. Each of its
// surfaces is one mesh of as many copies as the record has places, so a kind costs one draw call a surface in each
// eye's picture and one in each shadow map it casts into (its glass casts none), however many copies there are,
// wherever they stand and however they are turned. No copy costs anything beyond that.
//
// One mesh stands in many rooms, so its material cannot be pointed at one room's air, as a body's is (world/props.js).
// Each copy carries the light of the air at its own place instead: six colours, read from the lattice of the room it
// stands in at the middle of the copy (world/air.js, `at`), once when it is placed and again whenever it is moved or
// turned. The shader gives each point of the copy the share of the six that its own side faces. Flashlight, moon and
// lamps light a copy as they light anything, and it casts and takes their shadows.
//
// By code, from the night's own files. The code is the map's code of the thing (data/map.json; data/props.json,
// `place`): 'N7' for a noise maker, 'D2' for a fire door. Where two copies stand under one code (the two leaves of a
// door) every call below speaks to both, or to one of them with `n` (0: the first place of the record, the west leaf).
//   showCopy('N7')                  shows it; showCopy('N7', false) leaves it out. EVERY COPY STARTS LEFT OUT: the night's
//                                   rules show a copy in the same change that takes their own box away, so the two are
//                                   never drawn together, and a setting that runs no night (the Film) draws none.
//   placeCopy('N7', x, y, z)        where its foot point stands (metres, as the scene counts: y up)
//   turnCopy('N7', ry, rx, rz)      its turn in radians, as a Group's rotation in the order YXZ: about the upright,
//                                   then tipped. A thing lying on its side is turned so and placed half its width up.
//   swingCopy('D2', angle)          a leaf, turned on its hinge line: 0 is shut, a positive angle (radians) opens it
//                                   toward the side it stands open on (pi / 2 square to the wall, pi flat against the
//                                   wall), a negative angle to the other side. Any angle, each frame.
//   homeCopy('N7')                  back where the record has it, turned as the record turns it (a leaf: shut)
//   copyAt('N7')                    what it is and where: { kind, code, n, room, shown, at: [x, y, z], turn: [ry, rx, rz],
//                                   home: { x, y, z, rot (radians), swing } }, or null on a page that holds none
// Each gives true when the copy is there and now stands as asked, and false on a page that holds no copies (?props=0),
// so a night may call them on every setting and keep its own box where the answer is false. A code no kind has stops
// with the codes there are.
// A copy needs no change of room: its light is read where it stands, from the lattice of the room the map has there.

// Two kinds whose code is not the map's (request R303); `all` (tools) leaves both out, each is shown, placed and turned
// as any copy, by its own code only:
//   a second shape of a kind: what is left of a thing that shatters is a kind of its own (shatter_broken beside
//   shatter), and its record places it under '<code>/broken' ('N3/broken'), never under the plain code, so every call
//   on 'N3' speaks to the jar alone:
//     showCopy('N3', false); placeCopy('N3/broken', x, 0, z); showCopy('N3/broken')    the jar gone, its shards there
//   the flashlight in the hand, the one copy of the kind torch, under the code 'torch': it stands upright on its tail
//   cap at its foot point, the lens looks along -z and its middle is 0.150 m up and 0.050 m ahead of the foot point
//   (the light leaves from there); the fist closes on the tube from 0.024 m to 0.128 m up. Placed and turned each frame
//   it takes the air of the room it is carried through:
//     showCopy('torch'); placeCopy('torch', x, y, z); turnCopy('torch', ry, rx, rz)
const KNOWN = new Set(Object.values(PROPS).filter((p) => p.copies).flatMap((p) => p.place.map((at) => at.code)));
const BY = new Map();      // code -> its copies, in the record's order
const KINDS = [];          // { id, meshes, matrix, light: [six attributes], mid, list, shown }
const FACES = ['Xp', 'Xn', 'Yp', 'Yn', 'Zp', 'Zn'];
// surfaces that cast no shadow and take none: a sheet of glass
const CLEAR = new Set(['glass']);
// tests only: ?copycull=0 draws a shown kind in every picture, whether a copy of it lies in the picture or not
const CULL = new URLSearchParams(globalThis.location?.search ?? '').get('copycull') !== '0';

// the room a point of the plan lies in: the first room whose rectangle holds it, else the nearest
export function roomAt(x, z) {
  let best = null, d = Infinity;
  for (const r of MAP.rooms) for (const [x0, z0, x1, z1] of r.rects) {
    const dx = Math.max(x0 - x, 0, x - x1), dz = Math.max(z0 - z, 0, z - z1), q = dx * dx + dz * dz;
    if (q < d) { d = q; best = r.id; }
  }
  return best;
}

// makes a standard material take its soft light from the six colours each copy carries
function copyLit(material) {
  const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
  const ownKey = own && Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
  material.onBeforeCompile = (shader, renderer) => {
    if (own) own(shader, renderer);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${FACES.map((f) => `attribute vec3 copyAir${f};`).join('\n')}\nvarying vec3 vCopyAir;`)
      .replace('#include <defaultnormal_vertex>', [
        '#include <defaultnormal_vertex>',
        '{',
        '\tvec3 copyN = inverseTransformDirection( transformedNormal, viewMatrix );',
        '\tvec3 copyW = copyN * copyN;',
        '\tvCopyAir = copyW.x * ( copyN.x > 0.0 ? copyAirXp : copyAirXn ) + copyW.y * ( copyN.y > 0.0 ? copyAirYp : copyAirYn ) + copyW.z * ( copyN.z > 0.0 ? copyAirZp : copyAirZn );',
        '}',
      ].join('\n'));
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCopyAir;')
      .replace('#include <lights_fragment_maps>', [
        '#if defined( RE_IndirectDiffuse )',
        '\tirradiance = vCopyAir;',
        '#endif',
        '#include <lights_fragment_maps>',
      ].join('\n'));
  };
  material.customProgramCacheKey = () => (ownKey ? `copy-air+${ownKey}` : 'copy-air');
  material.needsUpdate = true;
  return material;
}

const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1), C = new THREE.Vector3();
const LO = new THREE.Vector3(), HI = new THREE.Vector3();
const NONE = new THREE.Matrix4().makeScale(0, 0, 0), SIX = new Float32Array(18);
let AIR = null;

// one copy onto its kind's mesh: where it stands, how it is turned, the light of the air at its middle
function write(c) {
  const k = c.kind;
  if (!c.shown) M.copy(NONE);
  else {
    M.compose(P.set(c.x, c.y, c.z), Q.setFromEuler(E.set(c.rx, c.ry, c.rz, 'YXZ')), ONE);
    C.copy(k.mid).applyMatrix4(M);
    c.mx = C.x; c.my = C.y; c.mz = C.z;
    c.room = roomAt(C.x, C.z);
    if (AIR) AIR.at(c.room, C.x, C.y, C.z, SIX); else SIX.fill(0);
    k.light.forEach((a, f) => { a.setXYZ(c.k, SIX[f * 3], SIX[f * 3 + 1], SIX[f * 3 + 2]); a.needsUpdate = true; });
  }
  M.toArray(k.matrix.array, c.k * 16);
  k.matrix.needsUpdate = true;
  bound(k);
}
// The bound of a kind (the lead's mail 357 of Dec 15): one sphere round every SHOWN copy of the kind, which all the
// kind's meshes share. With it the renderer's own test leaves a kind out of a picture in which none of its shown copies
// lies: each eye's picture, each shadow map, each camera of the tablet, the mirror's and the film's cameras, each
// with its own test. Before, a shown kind was drawn in every picture, also behind the eye (three calls for the
// broken bust at the probe's worst place). The sphere is made anew whenever a copy of the kind is shown, left out,
// placed or turned (every such change goes through write), so it is right before the next picture is drawn. It is
// the box of the shown copies' middles, and round its middle the farthest of them plus the model's own reach from
// its middle (its farthest point and a millimetre): a turned or tipped copy lies inside it too.
function bound(k) {
  let any = false;
  for (const c of k.list) {
    if (!c.shown) continue;
    if (!any) { LO.set(c.mx, c.my, c.mz); HI.copy(LO); any = true; }
    else { LO.x = Math.min(LO.x, c.mx); LO.y = Math.min(LO.y, c.my); LO.z = Math.min(LO.z, c.mz); HI.x = Math.max(HI.x, c.mx); HI.y = Math.max(HI.y, c.my); HI.z = Math.max(HI.z, c.mz); }
  }
  if (!any) { k.sphere.center.set(0, 0, 0); k.sphere.radius = -1; return; }      // an empty sphere: no shown copy (its meshes are not drawn at all)
  k.sphere.center.addVectors(LO, HI).multiplyScalar(0.5);
  let far = 0;
  for (const c of k.list) if (c.shown) far = Math.max(far, Math.hypot(c.mx - k.sphere.center.x, c.my - k.sphere.center.y, c.mz - k.sphere.center.z));
  k.sphere.radius = far + k.reach;
}
function shown(k) { const any = k.list.some((c) => c.shown); for (const m of k.meshes) m.visible = any; }

const find = (code, n) => {
  const list = BY.get(code);
  if (!list) { if (!KNOWN.has(code)) throw new Error(`there is no copy for "${code}" (there are: ${[...KNOWN].sort().join(', ') || 'none'})`); return null; }
  if (n === undefined || n === null) return list;
  if (!list[n]) throw new Error(`"${code}" has ${list.length} ${list.length === 1 ? 'copy' : 'copies'}, counted from 0; there is no ${n}`);
  return [list[n]];
};
export function showCopy(code, on = true, n) {
  const list = find(code, n);
  if (!list) return false;
  for (const c of list) if (!c.held && c.shown !== !!on) { c.shown = !!on; write(c); shown(c.kind); }
  return true;
}
export function placeCopy(code, x, y, z, n) {
  const list = find(code, n);
  if (!list) return false;
  for (const c of list) if (c.x !== x || c.y !== y || c.z !== z) { c.x = x; c.y = y; c.z = z; write(c); }
  return true;
}
export function turnCopy(code, ry = 0, rx = 0, rz = 0, n) {
  const list = find(code, n);
  if (!list) return false;
  for (const c of list) if (c.ry !== ry || c.rx !== rx || c.rz !== rz) { c.ry = ry; c.rx = rx; c.rz = rz; write(c); }
  return true;
}
export function swingCopy(code, angle = 0, n) {
  const list = find(code, n);
  if (!list) return false;
  for (const c of list) {
    if (!c.home.swing) throw new Error(`"${code}" is no leaf on a hinge line: it is a ${c.kind.id}`);
    const ry = c.home.rot + c.home.swing * angle;
    if (c.ry !== ry || c.rx !== 0 || c.rz !== 0) { c.ry = ry; c.rx = 0; c.rz = 0; write(c); }
  }
  return true;
}
export function homeCopy(code, n) {
  const list = find(code, n);
  if (!list) return false;
  for (const c of list) { const h = c.home; c.x = h.x; c.y = h.y; c.z = h.z; c.ry = h.rot; c.rx = 0; c.rz = 0; write(c); }
  return true;
}
const fact = (c) => ({ kind: c.kind.id, code: c.code, n: c.n, room: c.room, shown: c.shown, at: [c.x, c.y, c.z], turn: [c.ry, c.rx, c.rz], home: { ...c.home } });
export function copyAt(code, n = 0) { const list = find(code, n); return list ? fact(list[0]) : null; }
// every copy of this page, and what the kinds cost: [{ kind, surfaces, copies, shown, bound (the sphere round the
// shown copies: x, y, z, radius; null with none shown), triangles (one copy) }]
export function copies() { return [...BY.values()].flat().map(fact); }
export function copyKinds() { return KINDS.map((k) => ({ kind: k.id, surfaces: k.meshes.map((m) => m.userData.part), copies: k.list.length, shown: k.list.filter((c) => c.shown).length, bound: k.sphere.radius < 0 ? null : [k.sphere.center.x, k.sphere.center.y, k.sphere.center.z, k.sphere.radius], reach: k.reach, triangles: k.meshes.reduce((t, m) => t + m.geometry.index.count / 3, 0) })); }

// Tests and tools only: degrees here. The page word ?copies=<list> (tools/still.mjs, tools/measure.mjs and tools/clip.mjs
// pass --copies on) is read once, when the copies are made, and done in the order written, split by commas:
//   all            every copy shown where the record has it        all=0      every copy left out
//                  (the map's codes only: 'N3/broken' and 'torch' by their own code)
//   N7=1           shown                                           N7=0       left out
//   N7=at:x:y:z:turn[:tip:roll]   its foot point there, turned about the upright, tipped and rolled
//   D2=swing:90    both leaves of the door opened by that angle    D2#1=swing:-45   the second leaf alone
//   N7=home        back where the record has it
// A copy that the page word shows or leaves out is held so: the night's own showCopy leaves it as the word says. The probe
// page makes the night too, and the night settles its things after the word was done: since the night shows the broken shape
// of the bust itself (R342) it undid `N19/broken=1`, and the probe with the bust broken measured the bust whole (found Dec 15).
// `all` holds nothing, and a call of the tools after the page is loaded (__play.copies.say) holds nothing.
const rad = THREE.MathUtils.degToRad;
const TOOLS = {
  list: copies, kinds: copyKinds, show: showCopy, at: copyAt, home: homeCopy,
  // cull(false): every shown kind drawn in every picture, as before the bound; cull(true): the renderer's test again
  cull(on = true, kind = null) { for (const k of KINDS) if (kind === null || k.id === kind) for (const m of k.meshes) m.frustumCulled = !!on; return KINDS.length > 0; },   // kind: that kind alone
  // blank(true): no copy is drawn at all, to learn where the copies lie in a picture; blank(false): as they are shown
  blank(on = true) { for (const k of KINDS) { if (on) for (const m of k.meshes) m.visible = false; else shown(k); } return KINDS.length > 0; },
  all(on = true) { for (const code of BY.keys()) if (/^[A-Z]\d+$/.test(code)) showCopy(code, on); return BY.size > 0; },
  pose(code, x, y, z, ry = 0, rx = 0, rz = 0, n) { return placeCopy(code, x, y, z, n) && turnCopy(code, rad(ry), rad(rx), rad(rz), n); },
  swing(code, deg, n) { return swingCopy(code, rad(deg), n); },
  say(list, hold = false) {
    for (const one of String(list).split(',').filter(Boolean)) {
      const i = one.indexOf('='), [code, nth] = (i < 0 ? one : one.slice(0, i)).split('#'), what = i < 0 ? '1' : one.slice(i + 1), w = what.split(':');
      const n = nth === undefined ? undefined : Number(nth);
      if (code === 'all') TOOLS.all(what !== '0');
      else if (w[0] === 'at') TOOLS.pose(code, ...w.slice(1, 4).map(Number), ...[4, 5, 6].map((k) => Number(w[k] ?? 0)), n);
      else if (w[0] === 'swing') TOOLS.swing(code, Number(w[1]), n);
      else if (w[0] === 'home') homeCopy(code, n);
      else {
        const named = find(code, n) ?? [];
        for (const c of named) c.held = false;
        showCopy(code, what !== '0', n);
        if (hold) for (const c of named) c.held = true;
      }
    }
    return BY.size > 0;
  },
};
(globalThis.__play ??= {}).copies = TOOLS;

// kinds: [{ id, record (its entry of data/props.json), parts: [{ geo, piece, surface }] }], the parts about the model's
// own foot point (world/props.js reads the files). surface(name): a new material for a surface. air: from loadAir().
// Gives the group that holds every kind's meshes; it holds nothing shown until a copy is shown.
export async function makeCopies(kinds, { surface, air = null } = {}) {
  const group = new THREE.Group();
  group.name = 'copies';
  TOOLS.group = group;      // tests only: the group itself (its parent is the scene, once it is in one)
  BY.clear(); KINDS.length = 0; AIR = air;
  for (const { id, record, parts } of kinds) {
    const count = record.place.length;
    if (!count) continue;
    const matrix = new THREE.InstancedBufferAttribute(new Float32Array(count * 16), 16).setUsage(THREE.DynamicDrawUsage);
    const light = FACES.map(() => new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const [lo, hi] = record.box;
    // reach: how far the model's farthest point lies from its middle (read from the points themselves below, not from
    // the record's box), and a millimetre; sphere: round every shown copy (bound, above)
    const kind = { id, meshes: [], matrix, light, mid: new THREE.Vector3((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2), list: [],
      reach: 0.001, sphere: new THREE.Sphere(new THREE.Vector3(), -1) };
    for (const name of [...new Set(parts.map((p) => p.surface))].sort()) {
      // The lamp is already a single indexed surface, including its enamel,
      // rubber and brass colours. Other models share the plain merge path.
      const geo = id === 'torch' ? parts[0].geo : mergeGeometries(parts.filter((p) => p.surface === name).map((p) => {
        const g = new THREE.BufferGeometry();
        for (const a of ['position', 'normal', 'uv']) g.setAttribute(a, p.geo.getAttribute(a));
        g.setIndex(p.geo.getIndex());
        return g;
      }));
      const at = geo.getAttribute('position');
      for (let i = 0; i < at.count; i++) kind.reach = Math.max(kind.reach, Math.hypot(at.getX(i) - kind.mid.x, at.getY(i) - kind.mid.y, at.getZ(i) - kind.mid.z) + 0.001);
      FACES.forEach((f, i) => geo.setAttribute('copyAir' + f, light[i]));
      const lit = copyLit(await surface(name));
      if (id === 'torch') {
        lit.defines.HV_HANDHELD = 1;
        lit.vertexColors = true;
      }
      // a surface that carries its wear in the model's own point colours (the scanned casts): a copy's mesh carries no
      // point colours, and with none a point's colour reads as black. So a copy wears such a surface clean
      // (the broken bust's lumps were drawn near black in the flashlight, Dec 14)
      if (lit.vertexColors && !geo.getAttribute('color')) lit.vertexColors = false;
      const mesh = new THREE.InstancedMesh(geo, lit, count);
      mesh.instanceMatrix = matrix;
      mesh.name = `copies: ${id} ${name}`;
      mesh.userData = { prop: id, part: name, copies: true };
      mesh.castShadow = mesh.receiveShadow = !CLEAR.has(name);
      // glass after the solid things, as a room's glass is, and after every pane of the rooms' cases (world/rooms.js gives
      // those 2): the panes are drawn as one mesh before every other glass (world/joined.js, across the rooms), so a
      // leaf's glass that is sorted in among them by its distance is drawn in another order with the join than without
      // it, and where a pane and a leaf's glass lie over each other the two pictures differ (measure --same, Dec 14)
      mesh.renderOrder = CLEAR.has(name) ? 2.001 : 0;
      // its copies stand all over the building, so the mesh's own bound says nothing: the kind's sphere round its
      // shown copies stands in for it (bound, above). ?copycull=0 (tests only): drawn in every picture, as before
      mesh.boundingSphere = kind.sphere;
      mesh.frustumCulled = CULL;
      mesh.visible = false;
      kind.meshes.push(mesh);
      group.add(mesh);
    }
    const under = new Map();
    record.place.forEach((at, k) => {
      const n = under.get(at.code) ?? 0;
      under.set(at.code, n + 1);
      const home = { x: at.x, y: at.y ?? 0, z: at.z, rot: rad(at.rot ?? 0), swing: at.swing ?? 0 };
      const c = { kind, k, code: at.code, n, home, x: home.x, y: home.y, z: home.z, ry: home.rot, rx: 0, rz: 0, shown: false, room: at.room };
      kind.list.push(c);
      if (!BY.has(at.code)) BY.set(at.code, []);
      BY.get(at.code).push(c);
      write(c);
    });
    KINDS.push(kind);
  }
  const said = new URLSearchParams(globalThis.location?.search ?? '').get('copies');
  if (said) TOOLS.say(said, true);
  return group;
}
