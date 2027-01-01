import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { propSurface, propSurfaceNow } from './materials.js';
import { airLit } from './air.js';
import { mirrorLit } from './mirror.js';
import { rejoin } from './joined.js';
import { makeCopies } from './copies.js';
import { flashlightGeometry } from './flashlight.js';
import { handsSet } from './hands.js';
import PROPS from '../../data/props.json';
import STATUES from '../../data/statues.json';
import LIGHT from '../../data/light.json';

// The ticket bell is small enough to disappear against the oak when the
// beam goes past it. Reflect a narrow, world-fixed strip of window light
// in the brass. The other metal props keep their worn iron surface.
function ticketBrass() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffc968, roughness: .29, metalness: .56 });
  m.name = 'ticket brass';
  m.customProgramCacheKey = () => 'ticket-brass';
  m.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      vec3 glint = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
      float pane = pow(max(0., dot(glint, normalize(vec3(-.48, .73, .49)))), 16.);
      float rim = smoothstep(.84, 1., 1. - abs(glint.y - .18));
      totalEmissiveRadiance += diffuseColor.rgb * (.038 + .085 * max(glint.y, 0.) + .21 * rim + .61 * pane);
    `);
  };
  return m;
}

// Loose props: the things that can be knocked over, carried or broken (the noise makers, the throwables).
// Each is a model file of its own, built by `pipeline/blender/room.py --props 1` about its own foot point and
// listed in data/props.json with the places it stands. A prop has no place on a room's baked sheet: it takes its
// soft light from the air lattice of the room it stands in, and casts live shadows in the flashlight and the moon.
// A mesh is named <prop>__<piece>__<surface>: a piece is what will move as one body once things can fall.
// The scanned sculptures (data/statues.json, built by pipeline/blender/statue.py) come the same way: a statue on
// its pedestal and the plaster bust are models of their own, with the wear of an old cast in their vertex colours.
//
// By name (request R286, ruled Dec 14): what is one of a kind and moves in a night (the moving half of a fault, a thing
// that falls, a thing in the hand) is a body here, a THREE.Group named <prop>@<code>, where the code is the map's code
// of the thing it is (data/props.json, `place`). A night's rules, from their own files:
//   propBody('fuse_lever@plant')    the body, or null: set its position and its turn (quaternion or rotation) as any
//                                   Group's. Its foot point is the model's own: the middle of its foot on the floor,
//                                   or for a door leaf (`foot`: "hinge" in its record) its hinge line at the floor, so
//                                   a turn about the upright swings the leaf.
//   propBodies('N18')               every body that stands for that code (two things may make one noise maker)
//   showProp(name, on)              shows it or leaves it out. A thing of the night (`night` in its record: every
//                                   shape of pipeline/blender/loose.py and of a rough room's LOOSE) starts left out
//   propRoom(name, 'corridor')      the change of room: from then on it is lit by that room's air and mirror light and
//                                   is left out with that room when the room is behind walls
// showProp and propRoom give true when the body is there and now stands as asked, and false on a page that holds no
// such body (?props=0; a room that is not finished), so that a night may call them on every setting. A name that
// data/props.json and the scans do not have stops with the names there are.
// A body costs one draw call for each of its surfaces in each eye's picture and one in each shadow map it casts into,
// however it is turned (world/joined.js); for the many of one kind there are the copies (world/copies.js): a model
// whose record says `copies`: true has no body here. It is one mesh a surface there, with a copy for each place.

// surfaces that are too thin or too flat to cast a shadow of their own
const NO_SHADOW = new Set(['print', 'water', 'glass']);

// The models that stand with their light copy beside them (shadowCopies). On such a model (a child of the group `props`)
// userData.full is the list of its own parts and userData.light the list of its light copy's parts.
// lightCopies(true) puts every light copy in its model's place, lightCopies(false) puts the models back. Calls may be
// nested (the shadow maps inside a camera's picture): the models come back with the last `false`. Where no model has a
// copy beside it (the Quest setting, which loads only the copies; the Film setting, which has none) it does nothing.
const COPIES = [];
let depth = 0;
export function lightCopies(on) {
  if (on ? depth++ > 0 : depth === 0 || --depth > 0) return;
  for (const body of COPIES) {
    if (on) { body.userData.shown = body.userData.full.map((m) => m.visible); for (const m of body.userData.full) m.visible = false; }
    else body.userData.full.forEach((m, i) => { m.visible = body.userData.shown[i]; });
    for (const m of body.userData.light) m.visible = on;
  }
}
// The smallest bodies of the night cast no shadow on a setting that names `noShadowUnder` (request R351, ruled Dec 15;
// config/showcase.json, tiers.<setting>.draw): a body of the night whose record's box is shorter than that many metres
// on its longest side. Such a body (a key of 16 mm that stands 5 mm proud of its panel) cost one draw call in every
// shadow map it stood in, for a shadow of a few millimetres. Only bodies of the night: no placed prop and no cast is
// touched, and the Film setting, which names nothing and shows no body of the night, draws what it drew.
let under = 0;
const casts = (body, mesh) => !NO_SHADOW.has(mesh.userData.part) && !(body.userData.night && body.userData.side < under);
export function setSmall(draw) {
  const u = draw?.noShadowUnder ?? 0;
  if (u === under) return;
  under = u;
  for (const body of BODIES.values()) {
    if (!body.userData.night) continue;
    let changed = false;
    for (const m of body.children) if (m.isMesh && m.castShadow !== casts(body, m)) { m.castShadow = casts(body, m); changed = true; }
    if (changed) rejoin(body);   // its joined shadow mesh, if it had one, cast for the parts as they were
  }
}
// The setting in use (pipeline.configure): one that names lightCopies shows the copies for as long as it is the setting.
let always = false;
export function setCopies(draw) { const want = !!draw?.lightCopies; if (want !== always) { always = want; lightCopies(want); } }

// the bodies of this page by name, every name the records hold (data/props.json, data/statues.json), and what a
// surface made later needs (propRoom)
const BODIES = new Map();
const KNOWN = new Set(Object.entries({ ...PROPS, ...STATUES }).flatMap(([id, p]) => (p.copies ? [] : p.place ?? []).map((at) => `${id}@${at.code}`)));
const MADE = { surfaces: null, res: '1k' };
const find = (name) => {
  const body = BODIES.get(name);
  if (!body && !KNOWN.has(name)) throw new Error(`there is no prop "${name}" (there are: ${[...KNOWN].sort().join(', ') || 'none'})`);
  return body ?? null;
};
export function propBody(name) { return find(name); }
export function propBodies(code) { return [...BODIES.values()].filter((b) => b.userData.code === code); }
export function showProp(name, on = true) {
  const body = find(name);
  if (!body) return false;
  if (!body.userData.held) body.visible = !!on;   // held: as the page word ?things= has it (say, below)
  return true;
}
export function propRoom(name, roomId) {
  const body = find(name);
  if (!body) return false;
  if (body.userData.room === roomId) return true;
  for (const mesh of body.children) {
    if (!mesh.isMesh) continue;
    const key = `${mesh.userData.part}@${roomId}`;
    if (!MADE.surfaces.has(key)) {
      // made at once from files that have come; the same shader as its fellows in the other rooms, so no new program
      const m = propSurfaceNow(mesh.userData.part, { res: MADE.res });
      airLit(m, roomId); mirrorLit(m, roomId);
      MADE.surfaces.set(key, m);
    }
    mesh.material = MADE.surfaces.get(key);
    mesh.userData.room = roomId;
  }
  body.userData.room = roomId;
  rejoin(body);      // its joined meshes wore the old room's materials
  return true;
}
// every body of this page: [{ name, prop, code, room, shown, at: [x, y, z], night }]
export function props() {
  return [...BODIES.values()].map((b) => ({ name: b.name, prop: b.userData.prop, code: b.userData.code, room: b.userData.room, shown: b.visible, at: b.position.toArray(), night: !!b.userData.night }));
}
// tests and tools (tools/still.mjs, tools/measure.mjs): pose sets a body at a map point, turned about the upright (ry),
// then tipped (rx, rz), all in degrees. say does a list as the tools write it, `radio@N8=1,bell@N27=0`, or the one word
// `night`, which shows every body of the night; it is also the page's word ?things=, done once the bodies are loaded
// (the probe page walks by itself, so a tool cannot show a body there by hand). No night's rules call it.
// A body that the page word shows or leaves out is held so (hold): the night's own showProp leaves it as the word says. The
// probe page makes the night too, which settles its things after the word was done and showed the bust again that
// `plaster_bust@N19=0` had left out (found Dec 15). The word `night` holds nothing, nor does a call after the page is loaded.
(globalThis.__play ??= {}).props = {
  list: props, show: showProp, room: propRoom,
  say(list, hold = false) {
    if (list === 'night') return [...BODIES.values()].filter((b) => b.userData.night).map((b) => [b.name, '1', showProp(b.name, true)]);
    return String(list).split(',').map((s) => {
      const i = s.indexOf('='), name = s.slice(0, i), what = s.slice(i + 1), w = what.split(':');
      return [name, what, w[0] === 'at' ? this.pose(name, ...w.slice(1).map(Number)) : w[0] === 'room' ? propRoom(name, w[1]) : this.hold(name, what !== '0', hold)];
    });
  },
  hold(name, on, hold) {
    const body = find(name);
    if (!body) return false;
    body.userData.held = false; showProp(name, on); body.userData.held = !!hold;
    return true;
  },
  pose(name, x, y, z, ry = 0, rx = 0, rz = 0) {
    const body = find(name);
    if (!body) return false;
    body.position.set(x, y, z);
    body.rotation.set(THREE.MathUtils.degToRad(rx), THREE.MathUtils.degToRad(ry), THREE.MathUtils.degToRad(rz), 'YXZ');
    return true;
  },
};

// Fetch models alongside the rooms, but don't build or light their surfaces
// until the rooms' materials have all been made in their normal order.
export async function fetchPropFiles(index, base, draw) {
  const loader = new GLTFLoader();
  const ids = Object.keys(index).sort();
  const fileOf = (id) => (draw?.lightCopies && LIGHT[id] ? LIGHT[id].file : index[id].file);
  const both = (id) => !draw?.lightCopies && draw?.shadowCopies && LIGHT[id];
  const [files, copies] = await Promise.all([
    Promise.all(ids.map((id) => id === 'torch' ? null : loader.loadAsync(base + fileOf(id)))),
    Promise.all(ids.map((id) => (both(id) ? loader.loadAsync(base + LIGHT[id].file) : null))),
  ]);
  return { ids, files, copies };
}

// index: the contents of data/props.json. air: the room air from loadAir().
// draw: the setting's drawing numbers (config/showcase.json, tiers.<setting>.draw), of the setting the page starts on.
// A model may have a light copy (data/light.json, made by pipeline/blender/lightcopy.py): the same model, place and
// material with fewer triangles.
//   lightCopies   the light copy is loaded in place of the model (the Quest setting);
//   shadowCopies  the model is loaded and its light copy with it, standing in the same place and not shown. The copy is
//                 what the shadow maps are drawn from, and what lightCopies(true) below puts in the model's place.
export async function loadProps(index, base = './', { res = '1k', aniso = 4, air = null, draw = null, models = null } = {}) {
  const group = new THREE.Group();
  group.name = 'props';
  under = draw?.noShadowUnder ?? 0;   // of the setting the page starts on; setSmall follows a change of setting
  const { ids, files, copies } = models ?? await fetchPropFiles(index, base, draw);
  // the parts of one model file, each moved to the model's own foot point
  const partsOf = (file, id) => {
    // The turned lamp replaces the rough GLB without changing its placement record.
    if (id === 'torch') return [{ geo: flashlightGeometry(), piece: id, surface: 'metal' }];
    const meshes = [];
    file.scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
    meshes.sort((a, b) => (a.name < b.name ? -1 : 1));
    const parts = [];
    for (const src of meshes) {
      const [, piece, surface] = src.name.split('__');
      if (!piece || !surface) throw new Error(`the prop ${id} has a part with no piece or surface in its name: ${src.name}`);
      src.updateWorldMatrix(true, false);
      const geo = src.geometry.clone().applyMatrix4(src.matrixWorld);
      // the file format counts v downward; turn it back so v is metres upward, as the builder wrote it
      const uv = geo.getAttribute('uv');
      if (uv) { for (let k = 0; k < uv.count; k++) uv.setY(k, 1 - uv.getY(k)); uv.needsUpdate = true; }
      parts.push({ geo, piece, surface });
    }
    return parts;
  };
  const surfaces = new Map();   // one material for each surface in each room: a material is pointed at one room's air
  BODIES.clear(); MADE.surfaces = surfaces; MADE.res = res;
  const standIns = [];
  const kinds = [];             // the models that are drawn as copies (world/copies.js), not as a body for each place
  for (const [i, id] of ids.entries()) {
    const parts = partsOf(files[i], id), light = copies[i] ? partsOf(copies[i], id) : null;
    if (index[id].copies) { kinds.push({ id, record: index[id], parts }); continue; }
    for (const place of index[id].place) {
      const body = new THREE.Group();
      body.name = `${id}@${place.code}`;
      const bell = body.name === 'bell@N27';
      const surfaceKey = p => `${bell ? 'ticket-brass' : p.surface}@${place.room}`;
      body.position.set(place.x, place.y ?? 0, place.z);   // y: what it stands on (a statue on its pedestal), 0 for the floor
      body.rotation.y = THREE.MathUtils.degToRad(place.rot ?? 0);
      // side: the longest side of the record's box, metres (setSmall above)
      body.userData = { prop: id, code: place.code, room: place.room, night: !!index[id].night, side: Math.max(...index[id].box[1].map((v, k) => v - index[id].box[0][k])) };
      for (const p of parts) {
        const key = surfaceKey(p);
        if (!surfaces.has(key)) {
          const m = bell ? ticketBrass() : await propSurface(p.surface, { base, res, aniso });
          if (air) air.lit(m, place.room);
          surfaces.set(key, m);
        }
        const mesh = new THREE.Mesh(p.geo, surfaces.get(key));
        mesh.name = `${id}__${p.piece}__${p.surface}`;
        mesh.userData = { prop: id, piece: p.piece, part: p.surface, room: place.room };
        mesh.castShadow = casts(body, mesh);
        mesh.receiveShadow = true;
        body.add(mesh);
        if ((index[id].stand_ins ?? []).includes(p.piece)) standIns.push(mesh.name);
      }
      if (light) {
        const full = [...body.children], copy = [];
        for (const p of light) {
          const mesh = new THREE.Mesh(p.geo, surfaces.get(surfaceKey(p)) ?? full[0].material);
          mesh.name = `${id}__${p.piece}__${p.surface}__light`;
          mesh.userData = { prop: id, piece: p.piece, part: p.surface, room: place.room, lightCopy: true };
          mesh.castShadow = !NO_SHADOW.has(p.surface);
          mesh.receiveShadow = true;
          mesh.visible = false;
          body.add(mesh); copy.push(mesh);
        }
        body.userData.full = full; body.userData.light = copy;
        COPIES.push(body);
      }
      // a thing of the night stands left out until the night's rules show it (showProp): what the night draws in its
      // place today and the body are never both drawn, and the Film setting, which runs no night, never shows one
      if (body.userData.night) body.visible = false;
      body.updateMatrixWorld(true);
      // where it was placed: its own unit in the table of what is seen holds only while it stands there (world/visible.js)
      body.userData.home = [...body.position.toArray(), ...body.quaternion.toArray()];
      BODIES.set(body.name, body);
      group.add(body);
    }
  }
  // The copies stand beside the props in the scene, not among them: what the page does with every prop (a room's
  // mirror light, leaving out by room) is not for a mesh that stands in many rooms. They come and go with the props.
  const many = await makeCopies(kinds, { surface: (name) => propSurface(name, { base, res, aniso }), air });
  group.addEventListener('added', () => group.parent?.add(many));
  // the VR player's hands (world/hands.js) are lit by the same air and read the same files; nothing of them is fetched here
  handsSet({ base, res, aniso, air, parent: group });
  group.addEventListener('removed', () => many.removeFromParent());
  const said = new URLSearchParams(globalThis.location?.search ?? '').get('things');
  if (said) globalThis.__play.props.say(said, true);
  return { group, ids, standIns, lightCopies, copies: many };
}
