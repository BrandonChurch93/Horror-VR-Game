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
// What a unit is, in the scene: the parts of a child of the group `rooms` (its name is the room), a child of `props`
// (its name, `<prop>@<place>`, if the table has it, else its room), and a child of `greybox` that belongs to one room.
// The floor plan knows nothing of height, so a part that rises above its room's ceiling is never left out: the sky
// over the court's skylights and its roof lantern can be seen from the Great Hall through the hall's glass roof.
import * as THREE from 'three';
import TABLE from './visible.json';

const NX = TABLE.nx, NZ = TABLE.nz, CELL = TABLE.cell;
const packed = atob(TABLE.table), table = new Uint32Array(NX * NZ);
for (let i = 0; i < table.length; i++) {
  table[i] = (packed.charCodeAt(i * 4) | (packed.charCodeAt(i * 4 + 1) << 8) | (packed.charCodeAt(i * 4 + 2) << 16) | (packed.charCodeAt(i * 4 + 3) << 24)) >>> 0;
}
const bitOf = new Map(TABLE.units.map((u, i) => [u, (1 << i) >>> 0]));
const GROUPS = ['rooms', 'props', 'greybox'];

const state = { on: false, test: true, last: null };
// the setting says whether (pipeline.configure)
export function setUnseen(draw) { state.on = !!draw?.hideUnseen; }
// tests only: draw everything again without changing the setting, to show the picture is the same (tools/measure.mjs --same)
export const unseenFacts = { test(on) { state.test = !!on; return state.test; }, last: () => state.last, units: TABLE.units.length, cell: CELL };

const box = new THREE.Box3();
// The parts of one group that may be left out, each with its unit's bit. Made once for each group and again if the
// group gains or loses a child. A light is never switched off (the count of lights is part of every material's
// program), nor a part that rises above its room's ceiling (TABLE.ceil), nor a part that belongs to no unit.
function parts(g) {
  const had = g.userData.playParts;
  if (had && had.count === g.children.length) return had.list;
  const list = [];
  const low = (o, room) => { box.setFromObject(o); return box.max.y <= (TABLE.ceil[room] ?? -1) + 1e-3; };
  for (const o of g.children) {
    if (o.isLight) continue;
    if (g.name === 'rooms') {
      const b = bitOf.get('room:' + o.name);
      if (b) for (const part of o.children) if (!part.isLight && low(part, o.name)) list.push([part, b]);
    } else if (g.name === 'props') {
      const b = bitOf.get(o.name) ?? bitOf.get('room:' + o.userData.room);
      if (b && low(o, o.userData.room)) list.push([o, b]);
    } else if (o.userData.room) {
      const b = bitOf.get('room:' + o.userData.room);
      if (b && low(o, o.userData.room)) list.push([o, b]);
    }
  }
  g.userData.playParts = { count: g.children.length, list };
  return list;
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
    if (!state.on || !state.test || target?.isWebGLCubeRenderTarget) return;
    const e = camera.matrixWorld.elements, cx = Math.floor(e[12] / CELL), cz = Math.floor(e[14] / CELL);
    if (!(cx >= 0 && cz >= 0 && cx < NX && cz < NZ)) return;
    for (const o of s.children) if (o.isDirectionalLight && o.castShadow && o.visible && (o.shadow.autoUpdate || o.shadow.needsUpdate)) return;
    const seen = table[cz * NX + cx];
    for (const g of s.children) {
      if (!GROUPS.includes(g.name)) continue;
      for (const [o, b] of parts(g)) if (!(seen & b) && o.visible) { o.visible = false; hidden.push(o); }
    }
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
