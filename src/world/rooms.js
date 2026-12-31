import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { surfacesFor, fetchSurfaces, shapeSurfaces } from './materials.js';
import { loadTexture } from './texture.js';
import { airLit } from './air.js';
import { takeCanvases } from './gallery-hang.js';
import { restroomTile } from './restroom-tile.js';
import { floorLit, ownStandIns } from '../core/play.js';
import MAP from '../../data/map.json';

// Finished rooms, built by pipeline/blender/room.py and listed in data/rooms.json.
// Each replaces its part of the grey-box: its own floor, ceiling, wall faces and half of every door reveal.
// The part of a mesh's name after the room id says what it is.

// Plain surfaces for any part that has no scanned surface in data/materials.json (and for ?surfaces=0).
const SURFACE = {
  floor: { color: '#4d4740', roughness: 0.38 },
  wall: { color: '#9e9585', roughness: 0.92 },
  trim: { color: '#b3ab9b', roughness: 0.8 },
  reveal: { color: '#8f8778', roughness: 0.85 },
  ceiling: { color: '#a8a092', roughness: 0.95 },
  well: { color: '#9a9488', roughness: 0.95 },
  iron: { color: '#1c1c1d', roughness: 0.55, metalness: 0.6 },
  dark: { color: '#070708', roughness: 0.3, metalness: 0 },      // lens barrels, cables, keyholes
  plaster: { color: '#9e9585', roughness: 0.92 },                 // a rough room's four surfaces
  wood: { color: '#6c543b', roughness: 0.8 },
  metal: { color: '#5a5f66', roughness: 0.6, metalness: 0.3 },
};
// which test switch hides a part (takes can hide 'ceilings' and 'sky'). A rough room's ceiling is one mesh with its
// walls (`plaster`) and no switch hides it; seen from above it is not drawn, as any face seen from behind.
const FLAG = { ceiling: 'ceilings', well: 'ceilings', iron: 'ceilings', glass: 'ceilings', sky: 'sky' };
// the parts that are no solid surface: they cast and take no shadow
const FLAT = new Set(['glass', 'sky', 'led', 'case', 'glow']);

function materialFor(part, sky) {
  if (part === 'sky') return new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(sky[0], sky[1], sky[2]) });
  if (part === 'led') return new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(5.0, 0.22, 0.08) });   // a small red lamp: brighter than white, so it glows
  if (part === 'glass') return new THREE.MeshStandardMaterial({ color: '#9fb4c4', transparent: true, opacity: 0.12, roughness: 0.15, metalness: 0, depthWrite: false });
  // a rough room's glass cases and lit panels, as the grey-box drew them
  if (part === 'case') return new THREE.MeshStandardMaterial({ color: '#9cc0d0', transparent: true, opacity: 0.22, roughness: 0.08, metalness: 0, depthWrite: false });
  if (part === 'glow') return new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe3ff').multiplyScalar(0.5) });
  const s = SURFACE[part] ?? { color: '#888888', roughness: 0.9 };
  return new THREE.MeshStandardMaterial({ color: s.color, roughness: s.roughness, metalness: s.metalness ?? 0 });
}

// Puts a room's baked light on one of its surfaces. The sheet holds irradiance / pi, so the level is pi times the
// look number. A baked surface takes its soft light from the bake alone: the flat fill light that stands in for
// bounce on unfinished rooms is switched off for it, or it would be counted twice.
// Where a face covers only part of a pixel, the smoothing of the Play settings still works the face's colour out
// once, at the pixel's middle, and that middle can lie off the face. The place in the light sheet worked out for it
// then lies off the face's own patch, 20 texels and more away, and can be the inside of a lamp's fitting, the
// brightest thing in the sheet: one pale pixel at the end of a moulding seen edge on, 10.8 m away (MEASURED by room
// builder B in Antiquities, rooms-b-36; request R312). `centroid` has the place worked out inside the part of the
// pixel that the face covers. Without smoothing (the Film setting) that is the pixel's middle, as before.
// The room's wear sheet is read at the same place (world/wear.js), so it follows.
const INSIDE = Object.fromEntries(['uv_pars_vertex', 'uv_pars_fragment'].map((chunk) => {
  const from = 'varying vec2 vLightMapUv;', text = THREE.ShaderChunk[chunk];
  if (!text.includes(from)) throw new Error(`the baked light found no "${from}" in ${chunk}`);
  return [chunk, text.replace(from, 'centroid ' + from)];
}));

function bakedLight(material, sheet, look) {
  if (material.lightMap === sheet) return;
  material.lightMap = sheet;
  material.lightMapIntensity = Math.PI * (look?.bake?.level ?? 1);
  // a material may already carry a change of its own (the room's wear): keep it, and keep its programs apart
  const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
  const ownKey = own && Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
  material.onBeforeCompile = (shader, renderer) => {
    if (own) own(shader, renderer);
    if (!shader.fragmentShader.includes('#include <lights_fragment_maps>')) throw new Error('the baked light found no place in the shader of ' + material.name);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_maps>',
      '#if defined( RE_IndirectDiffuse )\n\tirradiance = vec3( 0.0 );\n#endif\n#include <lights_fragment_maps>',
    );
    for (const [key, chunk] of [['vertexShader', 'uv_pars_vertex'], ['fragmentShader', 'uv_pars_fragment']]) {
      if (!shader[key].includes(`#include <${chunk}>`)) throw new Error(`the baked light found no ${chunk} in the shader of ${material.name}`);
      shader[key] = shader[key].replace(`#include <${chunk}>`, INSIDE[chunk]);
    }
  };
  material.customProgramCacheKey = () => (ownKey ? `baked-light-only+${ownKey}` : 'baked-light-only');
}

// The rooms that stand in place of their grey-box on a setting. A room of the rough pass does so only where the
// setting says so (`tiers.<setting>.draw.rough`, the Play settings). The Film setting does not: its pictures of the
// court were judged with the grey-box next door, and a rough room in sight of the court changes them (MEASURED
// Dec 11 with the Armour hall: all five pictures of the determinism check).
// index: the contents of data/rooms.json. draw: the drawing numbers of the setting the page starts on.
export function roomsOf(index, draw) {
  return Object.fromEntries(Object.entries(index).filter(([, r]) => !r.rough || !!draw?.rough));
}

// index: the contents of data/rooms.json. base: where the site's files are served from.
// res: texture size ('1k' or '2k'); aniso: texture sharpness at a slant; plain: skip the scanned surfaces.
// look: the look numbers (config/showcase.json). baked: false leaves the baked light out, to compare.
// A room's night sky is one sheet above its roof, wider than the room (the builder: wide enough for the flattest view
// up a well). Where a rough room stands taller than that sheet, the sheet would cut through it and hide its roof from
// below: the court's sheet, 9.4 m up, crosses the Great Hall, 12 m high, west of x 34. So the sheet is made again
// without the part inside such a room, and along the cut it turns down to the lower room's ceiling height: a skirt on
// the taller room's wall line, facing away from that room. A view up a well that reached the part now gone crossed
// that line under the sheet, so it meets the skirt, which is the sheet's own colour, where it met the sheet before
// (without the skirt the far panes of the court's east skylight showed the dark behind the sheet, MEASURED Dec 12).
// The skirt stands in the middle of the taller room's wall and faces outward, so that room never sees it.
// Only rough rooms count: the Film setting loads none, and stays as it was.
function cutSheet(geo, rects, low) {
  const p = geo.getAttribute('position');
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let k = 0; k < p.count; k++) { x0 = Math.min(x0, p.getX(k)); x1 = Math.max(x1, p.getX(k)); z0 = Math.min(z0, p.getZ(k)); z1 = Math.max(z1, p.getZ(k)); }
  const y = p.getY(0), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const xs = [...new Set([x0, x1, ...rects.flatMap((r) => [clamp(r[0], x0, x1), clamp(r[2], x0, x1)])])].sort((a, b) => a - b);
  const zs = [...new Set([z0, z1, ...rects.flatMap((r) => [clamp(r[1], z0, z1), clamp(r[3], z0, z1)])])].sort((a, b) => a - b);
  const gone = (i, j) => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= zs.length - 1) return null;      // off the sheet: neither
    const cx = (xs[i] + xs[i + 1]) / 2, cz = (zs[j] + zs[j + 1]) / 2;
    return rects.some((r) => cx > r[0] && cx < r[2] && cz > r[1] && cz < r[3]);
  };
  const pos = [], nor = [], uv = [], idx = [];
  // four corners in a row round the quad, and the way it has to face: the order is turned if it faces the other way
  const quad = (c, n) => {
    const [a, b, d] = [c[0], c[1], c[2]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const f = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2];
    const k = pos.length / 3;
    for (const [qx, qy, qz] of f < 0 ? [c[0], c[3], c[2], c[1]] : c) { pos.push(qx, qy, qz); nor.push(...n); uv.push((qx - x0) / (x1 - x0), (qz - z0) / (z1 - z0)); }
    idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
    if (gone(i, j)) continue;
    const [xa, xb, za, zb] = [xs[i], xs[i + 1], zs[j], zs[j + 1]];
    quad([[xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb]], [0, -1, 0]);           // the sheet faces down
    if (!(low < y)) continue;
    if (gone(i + 1, j)) quad([[xb, y, za], [xb, y, zb], [xb, low, zb], [xb, low, za]], [-1, 0, 0]);
    if (gone(i - 1, j)) quad([[xa, y, za], [xa, y, zb], [xa, low, zb], [xa, low, za]], [1, 0, 0]);
    if (gone(i, j + 1)) quad([[xa, y, zb], [xb, y, zb], [xb, low, zb], [xa, low, zb]], [0, 0, -1]);
    if (gone(i, j - 1)) quad([[xa, y, za], [xb, y, za], [xb, low, za], [xa, low, za]], [0, 0, 1]);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  out.setIndex(idx);
  return out;
}

// A room's pieces that the game shows and leaves out (request R272, ruled Dec 13: such a piece "stays out of the bake
// and stands as a body of its own beside the room"). The room's file holds each part of such a piece as a mesh of its
// own, <room>_<shape>__<part>, with no place on the light sheet; the room's record lists them (data/rooms.json,
// `shapes`: each piece with its parts), and a piece the record names must be in the file.
// Here such a mesh is a child of its room like any other part, so it is left out with its room when the room is behind
// walls and is hidden from a camera's picture with it. What is different about it:
//   - its material is its own (materials.js, shapeSurfaces): the room's rough surface, lit from the room's air
//     (world/air.js) and not from the baked sheet, with the same low floor of light and the same stand-in lights as
//     the room's baked parts; the moon and the flashlight light it live and it casts its shadow in both;
//   - it is never joined with the room's other parts (world/joined.js), so the room's joined meshes stay as they are
//     whether it is shown or not. Shown, each of its parts is one call in the picture and one in each shadow map it
//     casts into; left out, it is none;
//   - showShape(room, shape, on) shows it or leaves it out. Left out, it is drawn by nothing (no picture, no shadow
//     map, no camera's picture): it stands on a layer no camera looks at (as src/xr/index.js leaves a creature out).
//     It is not switched by `visible`: the page sets that on every part of every room in every frame (main.js,
//     setFlags). The loading step draws it once all the same (core/loading.js), so its program is built at the start.
// Every piece is shown until someone leaves it out.
const SHOWN = 1, OUT = 31;       // the layers mask of a thing that is drawn; the layer of one that is left out
const PIECES = new Map();        // '<room>/<shape>' -> its meshes, of the rooms this page has loaded
const HOLDS = new Set();         // the rooms this page has loaded
// Shows (on) or leaves out (on false) the piece `shape` of the room `roomId`, by the names of the room's record.
// Gives true when the piece is there and now stands as asked; false when this page has not loaded that room (the Film
// setting loads no rough room), so that a night's rules may call it on every setting. A name the room does not have
// stops with the names it has.
export function showShape(roomId, shape, on = true) {
  const meshes = PIECES.get(`${roomId}/${shape}`);
  if (!meshes) {
    if (!HOLDS.has(roomId)) return false;
    const has = [...PIECES.keys()].filter((k) => k.startsWith(roomId + '/')).map((k) => k.slice(roomId.length + 1));
    throw new Error(`the room ${roomId} has no piece "${shape}" to show or leave out (it has: ${has.join(', ') || 'none'})`);
  }
  for (const m of meshes) { m.userData.shown = !!on; if (on) m.layers.mask = SHOWN; else m.layers.set(OUT); }
  return true;
}
// every such piece of the loaded rooms, with whether it is shown: [{ room, shape, parts, shown }]
export function shapes() {
  return [...PIECES.entries()].map(([k, meshes]) => ({ room: k.split('/')[0], shape: k.split('/')[1], parts: meshes.map((m) => m.name), shown: meshes.every((m) => m.userData.shown) }));
}
// tests and tools (tools/still.mjs, tools/measure.mjs)
(globalThis.__play ??= {}).shapes = { show: showShape, list: shapes };

// The baked light of a room (set one: the moon's bounce and the night sky, as irradiance / pi) rides on the second
// UV set of its lit parts. The moon's direct light and the flashlight stay live.
export async function loadRooms(index, base = './', { res = '1k', aniso = 4, plain = false, look, baked = true } = {}) {
  const group = new THREE.Group();
  group.name = 'rooms';
  const loader = new GLTFLoader();
  const ids = Object.keys(index).sort();
  const sky = look?.sky?.radiance ?? [0.049, 0.074, 0.16];
  // The materials are made one room after another, in the order of the rooms' names: three.js draws solid things in
  // the order their materials were made (see materials.js), and made as each room's files arrived that order would be
  // the network's. The files themselves are all asked for at once.
  if (!plain) for (const id of ids) fetchSurfaces(id, { base, res, aniso, room: index[id] });
  const inTurn = async () => {
    const out = [];
    for (const id of ids) out.push(plain ? {} : await surfacesFor(id, { base, res, aniso, look, room: index[id] }));
    return out;
  };
  const [files, surfaces, lights, studies] = await Promise.all([
    Promise.all(ids.map((id) => loader.loadAsync(base + index[id].file))),
    inTurn(),
    Promise.all(ids.map((id) => (baked && index[id].light ? new EXRLoader().loadAsync(base + index[id].light.one) : null))),
    index.paintings && !plain ? loadTexture(base + 'rooms/studies.jpg').catch(() => null) : null,
  ]);
  // The rooms' pieces that the game shows and leaves out are known by their meshes' names in the room's file,
  // <room>_<shape>__<part> (so a new file of a room is drawn right before its new record is folded). Their materials
  // are made now, after every room's own, one room after another in the order of the rooms' names and one part after
  // another: none for a room with no such piece, so the order of every other material is the one it was.
  const partOf = (id, name) => (name.startsWith(id + '_') ? name.slice(id.length + 1) : name);
  const pieceSurfaces = [];
  for (const [i, id] of ids.entries()) {
    const wears = new Set();
    files[i].scene.traverse((o) => { const part = o.isMesh ? partOf(id, o.name) : ''; if (part.includes('__')) wears.add(part.slice(part.indexOf('__') + 2)); });
    pieceSurfaces.push(plain || !wears.size ? {} : await shapeSurfaces(id, [...wears].sort(), { base, res, aniso, room: index[id] }));
  }
  ids.forEach((id, i) => {
    const light = lights[i];
    if (light) { light.channel = 1; light.name = `${id} baked light, set one`; }
    const room = new THREE.Group();
    room.name = id;
    room.userData.rough = !!index[id].rough;
    HOLDS.add(id);
    const rects = MAP.rooms.find((r) => r.id === id).rects;
    const meshes = [];
    files[i].scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
    meshes.sort((a, b) => (a.name < b.name ? -1 : 1));
    for (const src of meshes) {
      const part = partOf(id, src.name);
      src.updateWorldMatrix(true, false);
      let geo = src.geometry.clone().applyMatrix4(src.matrixWorld);
      if (part === 'sky') {
        const top = geo.getAttribute('position').getY(0);
        const taller = MAP.rooms.filter((r) => r.id !== id && index[r.id]?.rough && r.ceil > top).flatMap((r) => r.rects);
        if (taller.length) geo = cutSheet(geo, taller, MAP.rooms.find((r) => r.id === id).ceil);
      }
      // the file format counts v downward; turn it back so v is metres upward, as the builder wrote it
      for (const name of ['uv', 'uv1']) {
        const uv = geo.getAttribute(name);
        if (uv) { for (let k = 0; k < uv.count; k++) uv.setY(k, 1 - uv.getY(k)); uv.needsUpdate = true; }
      }
      // a part of a piece that the game shows and leaves out: <shape>__<part>
      const [shape, surface] = part.includes('__') ? [part.slice(0, part.indexOf('__')), part.slice(part.indexOf('__') + 2)] : [null, part];
      if (shape) {
        const m = new THREE.Mesh(geo, pieceSurfaces[i][surface] ?? materialFor(surface, sky));
        if (m.material.isMeshStandardMaterial) {
          if (index[id].rough) { floorLit(m.material, { under: true }); ownStandIns(m.material, rects, { windows: !(index[id].outside_windows > 0) }); }
          airLit(m.material, id);
        }
        m.name = src.name;
        m.userData = { part, shape, surface, room: id, flag: part, shown: true };
        m.castShadow = true;
        m.receiveShadow = true;
        m.matrixAutoUpdate = false;
        room.add(m);
        const key = `${id}/${shape}`;
        if (!PIECES.has(key)) PIECES.set(key, []);
        PIECES.get(key).push(m);
        continue;
      }
      if (studies && src.name === 'paintings_plaster') {
        const canvases = takeCanvases(geo);
        if (canvases) {
          studies.colorSpace = THREE.SRGBColorSpace;
          studies.anisotropy = aniso;
          const oils = new THREE.MeshStandardMaterial({ map: studies, roughness: .71 });
          if (light) bakedLight(oils, light, look);
          floorLit(oils, { under: !!light });
          ownStandIns(oils, rects, { windows: !(index[id].outside_windows > 0) });
          const pictures = new THREE.Mesh(canvases, oils);
          pictures.name = 'paintings_oils';
          pictures.userData = { part: 'oils', flag: 'plaster' };
          pictures.castShadow = pictures.receiveShadow = true;
          pictures.matrixAutoUpdate = false;
          room.add(pictures);
        }
      }
      const m = new THREE.Mesh(geo, surfaces[i][part] ?? materialFor(part, sky));
      if (id === 'rest' && part === 'plaster' && !plain) restroomTile(m.material);
      if (light && geo.getAttribute('uv1') && m.material.isMeshStandardMaterial) {
        bakedLight(m.material, light, look);
        // A rough room keeps the Play settings' low floor of light (kit/04: never fully black) that it had as a
        // grey-box: where its bake is darker than that floor, the floor stands (core/play.js). The court's bake
        // is left alone, and the Film setting names no floor light, so there the bake stands alone everywhere.
        if (index[id].rough) floorLit(m.material, { under: true });
      }
      // and it takes the grey-box's stand-in lights only from inside its own walls (core/play.js)
      // (not the one under a window of its own, when its bake holds the sky through that window: `outside_windows`)
      if (index[id].rough && m.material.isMeshStandardMaterial) ownStandIns(m.material, MAP.rooms.find((r) => r.id === id).rects, { windows: !(index[id].outside_windows > 0) });
      m.name = src.name;
      m.userData.part = part;
      m.userData.flag = FLAG[part] ?? part;
      const flat = FLAT.has(part);
      m.castShadow = !flat && part !== 'floor';
      m.receiveShadow = !flat;
      m.renderOrder = part === 'glass' || part === 'case' ? 2 : 0;
      m.matrixAutoUpdate = false;
      room.add(m);
    }
    group.add(room);
  });
  for (const id of ids) for (const shape of Object.keys(index[id].shapes ?? {})) if (!PIECES.has(`${id}/${shape}`)) throw new Error(`the file of ${id} holds no part of its piece "${shape}" (data/rooms.json, \`shapes\`)`);
  return { group, ids, showShape, shapes };
}
