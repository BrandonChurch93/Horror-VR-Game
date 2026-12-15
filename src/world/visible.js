// What is behind walls from where the eye stands is not drawn (the Play settings; tiers.<setting>.draw.hideUnseen).
// The table is built by pipeline/visible.mjs from the floor plan: for each 0.5 m cell an eye can stand in, one bit for
// each unit (every room, every placed prop or cast) that can be seen from it. Before the scene is drawn from an eye, the
// units that cannot be seen from its cell are switched off; straight after, they are switched on again. So the picture,
// the flashlight's shadow pass, the tablet's camera pictures and each eye of a headset all leave them out, and nothing
// else in the program ever finds a thing hidden.
// Everything is drawn, as if this file were not here:
//   - on a setting that does not name hideUnseen (the Film setting names nothing of the Play settings);
//   - for a picture taken on the six faces of a cube (a room's reflection picture);
//   - in a frame in which the moon's shadow map is drawn again (it is drawn from the sky, over the whole building);
//   - from an eye outside the floor plan.
// The small things of a night (the group `night things`: switches, lamp fittings, fault boxes, hiding spots' frames, noise
// makers, cameras) are in no list of units: each is left out when none of the rooms it stands on or beside is seen.
// A placed prop that the night has moved, turned or carried into another room (world/props.js) no longer stands where its
// own unit was reckoned for: from then on it is left out with the room it is in (`userData.room`).
// A thing of the night has no unit and goes with the room it is in, but for the bodies at a place the table names
// (`places`, request R350: the four keys of the reset panel J6): those share the unit `place:<code>` while each stands
// within `slack` metres of where it was placed and is not turned (a key stands pressed 2 mm for as long as the night
// says; the unit's footprint reaches twice the slack past the body), and go with their room as soon as one does not.
// What a unit is, in the scene: the parts of a child of the group `rooms` (its name is the room), a child of `props`
// (its name, `<prop>@<place>`, if the table has it, else its place's unit, else its room), and a child of `greybox` that
// belongs to one room.
// The floor plan knows nothing of height, so a part that rises above its room's ceiling is never left out: the sky
// over the court's skylights and its roof lantern can be seen from the Great Hall through the hall's glass roof.
import * as THREE from 'three';
import TABLE from './visible.json';
import ROOMS from '../../data/rooms.json';

const NX = TABLE.nx, NZ = TABLE.nz, CELL = TABLE.cell;
const packed = atob(TABLE.table), table = new Uint32Array(NX * NZ);
for (let i = 0; i < table.length; i++) {
  table[i] = (packed.charCodeAt(i * 4) | (packed.charCodeAt(i * 4 + 1) << 8) | (packed.charCodeAt(i * 4 + 2) << 16) | (packed.charCodeAt(i * 4 + 3) << 24)) >>> 0;
}
const packedGround = atob(TABLE.ground), ground = new Uint16Array(NX * NZ);
for (let i = 0; i < ground.length; i++) ground[i] = packedGround.charCodeAt(i * 2) | (packedGround.charCodeAt(i * 2 + 1) << 8);
const CEIL = TABLE.units.map((u) => (u.startsWith('room:') ? TABLE.ceil[u.slice(5)] : Infinity));
const bitOf = new Map(TABLE.units.map((u, i) => [u, (1 << i) >>> 0]));
const placeOf = new Map(Object.entries(TABLE.places ?? {}).flatMap(([code, names]) => names.map((n) => [n, bitOf.get('place:' + code)])));
const SLACK = TABLE.slack ?? 0;
const GROUPS = ['rooms', 'props', 'greybox'];
// groups of small things that stand where the night's rules put them and are in no list of units (src/game/things.js):
// each child is left out when none of the rooms its box stands on or beside is seen
const LOOSE = ['night things'];

const state = { on: false, test: true, last: null, keep: -1, list: null, scene: null, camera: null, unlit: null, drop: -1, dropped: null, seen: 0, force: 0, renderer: null };
// the setting says whether (pipeline.configure)
export function setUnseen(draw) { state.on = !!draw?.hideUnseen; }
// tests only: draw everything again without changing the setting, to show the picture is the same (tools/measure.mjs --same)
// keep(i): the i-th thing that would be left out is drawn after all (-1: none), to find which of them a picture needs;
// names(): what was left out in the last drawing of a scene, in the order keep() counts in
export const unseenFacts = { test(on) { state.test = !!on; return state.test; }, last: () => state.last, units: TABLE.units.length, cell: CELL,
  keep(i) { state.keep = i | 0; return state.keep; },
  names: () => (state.list ?? []).map(nameOf),
  // drop(i): the i-th unit of the table is left out although it is seen (-1: none), to find where in a picture that
  // unit is drawn (tools/measure.mjs --through); seen(): the units seen from the eye of the last drawing, [index, name]
  drop(i) { state.drop = i | 0; return state.drop; },
  // force(name): the unit of that name counts as seen from everywhere until force(null) (the control of --through:
  // a thing that is known to be drawn through a wall, made one of the seen); gives the unit's index, -1 for none
  force(name) { const i = name ? TABLE.units.indexOf(name) : -1; state.force = i < 0 ? 0 : (1 << i) >>> 0; return i; },
  seen: () => TABLE.units.map((u, i) => [i, u]).filter(([i]) => state.seen & (1 << i)),
  // units(eye): one more drawing of the last scene from the last eye, into a picture of its own with one sample a
  // pixel, every solid thing flat in the number of its unit (red: the unit's index + 1; 250 for a solid thing of no
  // unit; 0 where nothing solid is) and every pane of glass in front of the solid things likewise in green (the highest
  // number where panes of several units lie over each other); points, lines and sprites are left out. A loose thing
  // has the number of the one unit it stands on. The joined meshes wear their parts' materials: draw
  // it with the joins apart (__play.joined.test(false)). Gives { w, h, px } with px as the graphics card reads it
  // (4 bytes a pixel, rows from the bottom), or null if the last drawing was not from `eye`.
  units(eye) {
    const s = state.scene, cam = state.camera, r = state.renderer, e = cam?.matrixWorld.elements;
    if (!s || !cam || !r || (eye && Math.hypot(e[12] - eye[0], e[13] - eye[1], e[14] - eye[2]) > 1e-3)) return null;
    const size = r.getDrawingBufferSize(new THREE.Vector2()), rt = new THREE.WebGLRenderTarget(size.x, size.y, { depthBuffer: true, samples: 0 });
    const unitOf = new Map(), made = new Map(), was = [], off = [], gone = new THREE.MeshBasicMaterial({ visible: false });
    for (const g of s.children) {
      if (GROUPS.includes(g.name)) for (const [o, b, now] of parts(g)) { const id = 32 - Math.clz32(now ? now() : b); o.traverse((c) => unitOf.set(c, id)); }
      else if (LOOSE.includes(g.name)) for (const o of g.children) { const b = roomsOf(o); if (b && !(b & (b - 1))) { const id = 32 - Math.clz32(b); o.traverse((c) => unitOf.set(c, id)); } }
    }
    const flat = (id, m, glass) => {
      const key = `${id}|${glass}|${m.side}|${m.polygonOffset}|${m.polygonOffsetFactor}|${m.polygonOffsetUnits}|${m.depthTest}|${m.depthWrite}`;
      if (!made.has(key)) made.set(key, new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(glass ? 0 : id / 255, glass ? id / 255 : 0, 0, THREE.LinearSRGBColorSpace), side: m.side, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits, depthTest: m.depthTest, depthWrite: glass ? false : m.depthWrite, toneMapped: false, fog: false,
        ...(glass ? { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor } : {}) }));
      return made.get(key);
    };
    s.traverse((o) => {
      if (o.isMesh) {
        const ms = [].concat(o.material), shown = ms.every((m) => m && m.visible && m.colorWrite), glass = shown && ms.every((m) => m.transparent), solid = shown && ms.every((m) => !m.transparent);
        was.push([o, o.material]); o.material = solid || glass ? flat(unitOf.get(o) ?? 250, ms[0], glass) : gone;
      } else if ((o.isPoints || o.isLine || o.isSprite) && o.visible) { o.visible = false; off.push(o); }
    });
    const target = r.getRenderTarget(), auto = r.shadowMap.autoUpdate, colour = r.getClearColor(new THREE.Color()), alpha = r.getClearAlpha(), px = new Uint8Array(size.x * size.y * 4), back = s.background;
    try {
      r.shadowMap.autoUpdate = false; s.background = null;
      r.setRenderTarget(rt); r.setClearColor(0x000000, 0); r.clear();
      r.render(s, cam);
      r.readRenderTargetPixels(rt, 0, 0, size.x, size.y, px);
    } finally {
      r.setRenderTarget(target); r.setClearColor(colour, alpha); r.shadowMap.autoUpdate = auto; s.background = back;
      for (const [o, m] of was) o.material = m;
      for (const o of off) o.visible = true;
      for (const m of made.values()) m.dispose();
      gone.dispose(); rt.dispose();
    }
    return { w: size.x, h: size.y, px };
  },
  // sight(points, size, eye): the lines of sight of the last picture through the window points [x, y] (pixels, y down;
  // size: the picture's [w, h]), against every solid thing that stands in the scene with nothing left out. For each
  // point: the thing met first, whether it is one that was left out, and the first left-out thing met behind it, with
  // their distances. null if the last drawing was not from `eye`. It tells a thing that is left out though it is seen
  // (it is met first) from one that the drawing let through a wall (it is met behind). Glass and air are passed through.
  sight(points, size, eye, dropped = false) {
    const s = state.scene, cam = state.camera, e = cam?.matrixWorld.elements;
    if (!s || !cam || (eye && Math.hypot(e[12] - eye[0], e[13] - eye[1], e[14] - eye[2]) > 1e-3)) return null;
    const out = new Set(), solid = [];
    // dropped: against what was left out for the dropped unit alone in the last drawing with one dropped (drop)
    for (const o of (dropped ? state.dropped : state.list) ?? []) o.traverse((c) => out.add(c));
    const walk = (o) => {
      if (!o.visible) return;
      if (o.isMesh && !o.userData.joined && [].concat(o.material).every((m) => m && m.visible && !m.transparent && m.colorWrite)) solid.push(o);
      for (const c of o.children) walk(c);
    };
    walk(s);
    const ray = new THREE.Raycaster(), at = new THREE.Vector2();
    ray.layers.mask = cam.layers.mask;
    return points.map(([x, y]) => {
      ray.setFromCamera(at.set(x / size[0] * 2 - 1, 1 - y / size[1] * 2), cam);
      const hits = ray.intersectObjects(solid, false), first = hits[0], behind = hits.find((h) => out.has(h.object));
      // a picture inside the picture (a mirror, a screen) is drawn from another eye: what differs in it is not judged here
      const inner = first && [].concat(first.object.material).some((m) => m.map?.isRenderTargetTexture);
      return first ? { first: nameOf(first.object), firstAt: first.distance, firstOut: out.has(first.object), inner, behind: behind ? nameOf(behind.object) : null, behindAt: behind ? behind.distance : null } : null;
    });
  },
  // shade(false): what was left out in the last drawing casts no shadow until shade(true); to show that a difference
  // between the two pictures is not a shadow of something left out
  shade(on) {
    if (on) { for (const o of state.unlit ?? []) o.castShadow = true; state.unlit = null; return 0; }
    state.unlit ??= [];
    for (const o of state.list ?? []) o.traverse((c) => { if (c.castShadow) { c.castShadow = false; state.unlit.push(c); } });
    return state.unlit.length;
  } };
const nameOf = (o) => `${o.parent?.parent?.isScene ? '' : (o.parent?.parent?.name ?? '') + ' / '}${o.parent?.name ?? ''} / ${o.name}`;

const box = new THREE.Box3();
// The parts of one group that may be left out, each with its unit's bit. Made once for each group and again if the
// group gains or loses a child. A light is never switched off (the count of lights is part of every material's
// program), nor a part that rises above its room's ceiling (TABLE.ceil), nor a part that belongs to no unit.
function parts(g) {
  const had = g.userData.playParts;
  if (had && had.count === g.children.length) return had.list;
  const list = [];
  // a rough room's file holds a roof that is never seen, a little above its ceiling (data/rooms.json, `cover`; made by
  // pipeline/blender/room.py to keep the moon out): it faces down, so nothing sees it over the walls, and it may pass
  const low = (o, room, cover = 0) => { box.setFromObject(o); return box.max.y <= (TABLE.ceil[room] ?? -1) + cover + 1e-3; };
  for (const o of g.children) {
    if (o.isLight) continue;
    if (g.name === 'rooms') {
      const b = bitOf.get('room:' + o.name);
      if (b) for (const part of o.children) if (!part.isLight && low(part, o.name, ROOMS[o.name]?.cover ?? 0)) list.push([part, b]);
    } else if (g.name === 'props') {
      // its own unit while it stands where it was placed; else, and for a prop with no unit of its own, its room's now
      const place = !bitOf.has(o.name) && placeOf.has(o.name), own = bitOf.get(o.name) ?? placeOf.get(o.name), home = o.userData.home ?? [o.position.x, o.position.y, o.position.z, o.quaternion.x, o.quaternion.y, o.quaternion.z, o.quaternion.w];
      const b = own ?? bitOf.get('room:' + o.userData.room);
      const now = () => {
        const p = o.position, q = o.quaternion;
        const there = place ? Math.hypot(p.x - home[0], p.y - home[1], p.z - home[2]) <= SLACK : p.x === home[0] && p.y === home[1] && p.z === home[2];
        if (own && there && q.x === home[3] && q.y === home[4] && q.z === home[5] && q.w === home[6]) return own;
        return bitOf.get('room:' + o.userData.room) ?? 0;
      };
      if (b && low(o, o.userData.room)) list.push([o, b, now]);
    } else if (o.userData.room) {
      const b = bitOf.get('room:' + o.userData.room);
      if (b && low(o, o.userData.room)) list.push([o, b]);
    }
  }
  g.userData.playParts = { count: g.children.length, list };
  return list;
}

// A loose thing: the rooms its box stands on or beside, found again whenever the thing has been moved, turned or sized.
// 0 (never left out) for a light or anything holding one, for a thing off the plan, and for one that rises above the
// lowest ceiling among those rooms.
const hasLight = (o) => { let l = false; o.traverse((c) => { if (c.isLight) l = true; }); return l; };
function roomsOf(o) {
  let k = o.userData.playRooms;
  const p = o.position, q = o.quaternion, s = o.scale;
  if (k && k.n === o.children.length && k.px === p.x && k.py === p.y && k.pz === p.z && k.qx === q.x && k.qy === q.y && k.qz === q.z && k.qw === q.w && k.sx === s.x && k.sy === s.y && k.sz === s.z) return k.bits;
  k = o.userData.playRooms = { n: o.children.length, px: p.x, py: p.y, pz: p.z, qx: q.x, qy: q.y, qz: q.z, qw: q.w, sx: s.x, sy: s.y, sz: s.z, bits: 0 };
  if (hasLight(o)) return 0;
  box.setFromObject(o);
  if (box.isEmpty()) return 0;
  const x0 = Math.floor(box.min.x / CELL), x1 = Math.floor(box.max.x / CELL), z0 = Math.floor(box.min.z / CELL), z1 = Math.floor(box.max.z / CELL);
  if (x0 < 0 || z0 < 0 || x1 >= NX || z1 >= NZ) return 0;
  let bits = 0;
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) bits |= ground[z * NX + x];
  for (let i = 0; i < 16; i++) if (bits & (1 << i) && box.max.y > CEIL[i] + 1e-3) return 0;
  return (k.bits = bits);
}

// Called by the pipeline with each scene it draws; the scene is given its two handlers once.
export function watchUnseen(scene) {
  if (scene.userData.playUnseen) return;
  scene.userData.playUnseen = true;
  const before = scene.onBeforeRender, after = scene.onAfterRender, stack = [];
  scene.onBeforeRender = function (renderer, s, camera, target) {
    before.call(this, renderer, s, camera, target);
    const hidden = [];
    stack.push(hidden);
    if (!target?.isWebGLCubeRenderTarget) { state.scene = s; state.camera = camera; state.renderer = renderer; }   // tests only (sight, units)
    if (!state.on || !state.test || target?.isWebGLCubeRenderTarget) return;
    const e = camera.matrixWorld.elements, cx = Math.floor(e[12] / CELL), cz = Math.floor(e[14] / CELL);
    if (!(cx >= 0 && cz >= 0 && cx < NX && cz < NZ)) return;
    for (const o of s.children) if (o.isDirectionalLight && o.castShadow && o.visible && (o.shadow.autoUpdate || o.shadow.needsUpdate)) return;
    state.seen = (table[cz * NX + cx] | state.force) >>> 0;
    const seen = state.drop < 0 ? state.seen : (state.seen & ~(1 << state.drop)) >>> 0;   // tests only: a seen unit left out
    let n = 0;
    const out = state.keep < 0 ? null : [];   // tests only: every thing that would be left out, the kept one too
    const dropped = state.drop < 0 ? null : [];   // tests only: what is left out for the dropped unit alone
    const hide = (o, b) => { if (out) out.push(o); if (n++ === state.keep) return; o.visible = false; hidden.push(o); if (dropped && (state.seen & b)) dropped.push(o); };
    for (const g of s.children) {
      if (LOOSE.includes(g.name)) {
        for (const o of g.children) { if (!o.visible) continue; const b = roomsOf(o); if (b && !(seen & b)) hide(o, b); }
        continue;
      }
      if (!GROUPS.includes(g.name)) continue;
      for (const [o, b, now] of parts(g)) { const bit = now ? now() : b; if (bit && !(seen & bit) && o.visible) hide(o, bit); }
    }
    state.list = out ?? hidden;
    if (dropped) state.dropped = dropped;
    state.last = { cell: [cx, cz], hidden: hidden.length };
  };
  scene.onAfterRender = function (renderer, s, camera) {
    const hidden = stack.pop();
    if (hidden) for (const o of hidden) o.visible = true;
    after.call(this, renderer, s, camera);
  };
}

// tests only (tools/measure.mjs --same)
(globalThis.__play ??= {}).unseen = unseenFacts;
