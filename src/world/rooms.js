import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { surfacesFor, fetchSurfaces } from './materials.js';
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
  const [files, surfaces, lights] = await Promise.all([
    Promise.all(ids.map((id) => loader.loadAsync(base + index[id].file))),
    inTurn(),
    Promise.all(ids.map((id) => (baked && index[id].light ? new EXRLoader().loadAsync(base + index[id].light.one) : null))),
  ]);
  ids.forEach((id, i) => {
    const light = lights[i];
    if (light) { light.channel = 1; light.name = `${id} baked light, set one`; }
    const room = new THREE.Group();
    room.name = id;
    room.userData.rough = !!index[id].rough;
    const meshes = [];
    files[i].scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
    meshes.sort((a, b) => (a.name < b.name ? -1 : 1));
    for (const src of meshes) {
      const part = src.name.startsWith(id + '_') ? src.name.slice(id.length + 1) : src.name;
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
      const m = new THREE.Mesh(geo, surfaces[i][part] ?? materialFor(part, sky));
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
  return { group, ids };
}
