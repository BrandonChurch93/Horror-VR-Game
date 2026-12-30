import * as THREE from 'three';
import MATS from '../../data/materials.json';
import { loadWear, loadWearSheet, worn } from './wear.js';
import { loadTexture } from './texture.js';

// Scanned surfaces for finished rooms. data/materials.json says which texture each part of a room wears;
// the files come from `npm run textures` (public/tex/<id>/<map>_<1k|2k>.jpg).
// Room UVs are in metres, so one repeat of a texture covers its real size.

const cache = new Map();
const come = new Map();    // the same files, once they have come: for a material that is made at once (propSurfaceNow)

function load(base, id, map, res, aniso) {
  const key = `${id}/${map}_${res}`;
  if (!cache.has(key)) {
    cache.set(key, loadTexture(`${base}tex/${id}/${map}_${res}.jpg`).then((t) => {
      const size = MATS.textures[id].size;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1 / size, 1 / size);
      t.colorSpace = map === 'diff' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = aniso;
      t.name = key;
      come.set(key, t);
      return t;
    }));
  }
  return cache.get(key);
}

// res: '1k' or '2k'. Gives { part: material } for the parts of one room that wear a scanned surface.
// look: the look numbers; look.wear.level scales the room's wear (data/materials.json, "wear" and each part's "dirt").
// room: the room's entry in data/rooms.json: `shape` (where its mouldings sit, its floor from wall face to wall face)
// and `wear` (its wear sheet), both written by the room builder. A room with no `shape` gets no wear.
// A room of the rough pass (`rough` in its entry) wears the rough surfaces its entry names under `surfaces`
// (data/materials.json, "rough"): the court's scans on four parts, and no wear.
function specOf(roomId, room) {
  if (!room?.rough) return MATS.rooms[roomId] ?? {};
  return Object.fromEntries(Object.entries(room.surfaces ?? {}).map(([part, name]) => {
    if (!MATS.rough?.[name]) throw new Error(`data/materials.json has no rough surface "${name}" (room ${roomId}, part ${part})`);
    return [part, MATS.rough[name]];
  }));
}

// Starts the download of every texture file a room's surfaces need, without waiting for any. loadRooms() calls this
// for all rooms at once and then makes their materials one room after another, so the files still come side by side.
export function fetchSurfaces(roomId, { base = './', res = '1k', aniso = 4, room } = {}) {
  for (const s of Object.values(specOf(roomId, room))) for (const m of ['diff', 'nor', 'arm']) load(base, s.tex, m, res, aniso).catch(() => {});
}

export async function surfacesFor(roomId, { base = './', res = '1k', aniso = 4, look, room } = {}) {
  const spec = specOf(roomId, room);
  const out = {};
  const wearOf = room?.rough ? null : room?.shape;
  const wearLevel = look?.wear?.level ?? 1;
  const wearCrease = look?.wear?.crease ?? 1;
  const wearRead = { line: look?.wear?.line, band: look?.wear?.band, bandLevel: look?.wear?.bandLevel };
  const wearPics = wearOf && wearLevel > 0 ? await loadWear(base, aniso) : null;
  const wearSheet = wearPics && room.wear && wearCrease > 0 ? await loadWearSheet(base + room.wear.file) : null;
  // Every file first, then the materials one after another in a fixed order: the room's list in data/materials.json
  // (`made`), then any part it does not name, by name. three.js draws solid things in the order their materials were
  // made, and a few pixels of a picture differ with that order. Made as each part's files arrived, the order was the
  // network's, and the same page could give two pictures (MEASURED Dec 11: one set of files held back 1.5 s changed
  // 1 to 3 pixels of a Quest picture by up to 7 levels; another order changed four of the Film setting's five pictures).
  const first = (MATS.made?.[room?.rough ? 'rough' : roomId] ?? []).filter((part) => spec[part]);
  const parts = [...first, ...Object.keys(spec).filter((part) => !first.includes(part)).sort()];
  const maps = await Promise.all(parts.map((part) => Promise.all(['diff', 'nor', 'arm'].map((m) => load(base, spec[part].tex, m, res, aniso)))));
  parts.forEach((part, i) => {
    const s = spec[part], [diff, nor, arm] = maps[i];
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.tint ?? '#ffffff').multiplyScalar(s.gain ?? 1), map: s.plain ? null : diff,
      normalMap: nor, normalScale: new THREE.Vector2(s.normal ?? 1, s.normal ?? 1),
      roughnessMap: arm, roughness: s.rough ?? 1,
      metalnessMap: s.solid ? null : arm, metalness: s.metal ?? 0,   // solid: the metal number stands alone (a scan of paint or stone has no metal in it)
      aoMap: arm, aoMapIntensity: 1,
    });
    m.name = `${roomId}_${part}`;
    if (wearPics && s.dirt) worn(m, { ...s.dirt, crease: (s.dirt.crease ?? 0) * wearCrease }, wearOf, MATS.wear.dirt, wearLevel, wearPics, wearSheet, wearRead);
    out[part] = m;
  });
  return out;
}

// The surfaces of a rough room's pieces that the game shows and leaves out (data/rooms.json, `shapes`; request R272).
// Such a piece wears the room's own rough surfaces, but it has no place on the room's baked sheet, so it cannot share
// the room's materials: each surface its pieces wear gets a material of its own here, of the same scan and numbers,
// which world/rooms.js then points at the room's air. parts: the surfaces the pieces wear (plaster, floor, wood, metal).
// Gives { part: material }, made in the order given; a part the room's record names no surface for is left out (a new
// file of a room before its record is folded: world/rooms.js then draws that part in a plain colour).
export async function shapeSurfaces(roomId, parts, { base = './', res = '1k', aniso = 4, room } = {}) {
  const spec = specOf(roomId, room);
  parts = parts.filter((part) => spec[part]);
  if (!parts.length) return {};
  const maps = await Promise.all(parts.map((part) => Promise.all(['diff', 'nor', 'arm'].map((m) => load(base, spec[part].tex, m, res, aniso)))));
  const out = {};
  parts.forEach((part, i) => {
    const s = spec[part], [diff, nor, arm] = maps[i];
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.tint ?? '#ffffff').multiplyScalar(s.gain ?? 1), map: s.plain ? null : diff,
      normalMap: nor, normalScale: new THREE.Vector2(s.normal ?? 1, s.normal ?? 1),
      roughnessMap: arm, roughness: s.rough ?? 1,
      metalnessMap: s.solid ? null : arm, metalness: s.metal ?? 0,
      aoMap: arm, aoMapIntensity: 1,
    });
    m.name = `${roomId}_pieces_${part}`;
    out[part] = m;
  });
  return out;
}

// One surface of a loose prop (data/materials.json, "props"). A surface with no `tex` is a plain colour.
// solid: the metal number stands alone (the scan's own metal channel is left out: it is zero for stone and wood).
// Each call gives a new material, because a prop's material is pointed at the air of the room it stands in.
// A plain thing of the rough pass (request R286) may wear one of the rough rooms' surfaces instead ("rough": wood,
// metal, plaster, boards): a name that "props" does not have is looked for there.
const propSpec = (name) => {
  const s = MATS.props?.[name] ?? MATS.rough?.[name];
  if (!s) throw new Error(`data/materials.json has no surface for the prop part "${name}"`);
  return s;
};
export async function propSurface(name, { base = './', res = '1k', aniso = 4 } = {}) {
  const s = propSpec(name);
  return propMaterial(name, s, s.tex ? await Promise.all(['diff', 'nor', 'arm'].map((k) => load(base, s.tex, k, res, aniso))) : null);
}
// The same surface made at once, from files that have already come: for a prop that changes room in a night
// (world/props.js, propRoom), whose surface in the new room may not have been made yet. A file that has not come stops it.
export function propSurfaceNow(name, { res = '1k' } = {}) {
  const s = propSpec(name);
  const maps = s.tex ? ['diff', 'nor', 'arm'].map((k) => come.get(`${s.tex}/${k}_${res}`)) : null;
  if (maps && maps.some((t) => !t)) throw new Error(`the files of the prop surface "${name}" (${s.tex}, ${res}) have not come yet`);
  return propMaterial(name, s, maps);
}
function propMaterial(name, s, maps) {
  const m = new THREE.MeshStandardMaterial({
    color: new THREE.Color(s.tint ?? '#ffffff').multiplyScalar(s.gain ?? 1), roughness: s.rough ?? 1, metalness: s.metal ?? 0,
  });
  if (s.tex) {
    const [diff, nor, arm] = maps;
    if (!s.plain) m.map = diff;
    m.normalMap = nor;
    m.normalScale.set(s.normal ?? 1, s.normal ?? 1);
    m.roughnessMap = arm;
    if (!s.solid) m.metalnessMap = arm;
    m.aoMap = arm;
  }
  if (s.tex && !s.plain && s.wear !== undefined) {
    // wear: how much of the scan shows through the paint. 0 is the plain tint, 1 the scan at full strength
    const u = { propWear: { value: s.wear }, propPlain: { value: 1 / (s.gain ?? 1) } };
    m.userData.wear = u;
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, u);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float propWear;\nuniform float propPlain;')
        .replace('#include <map_fragment>', [
          '#ifdef USE_MAP',
          '\tdiffuseColor.rgb *= mix( vec3( propPlain ), texture2D( map, vMapUv ).rgb, propWear );',
          '#endif',
        ].join('\n'));
    };
    m.customProgramCacheKey = () => 'prop-wear';
  }
  // clear: a sheet of glass, of which this much shows (0 to 1); it writes no depth, so what stands behind it is drawn
  if (s.clear !== undefined) { m.transparent = true; m.opacity = s.clear; m.depthWrite = false; }
  // vcol: the model carries its own wear in its vertex colours (the scanned sculptures: grime, dust and stains)
  if (s.vcol) m.vertexColors = true;
  m.name = `prop_${name}`;
  return m;
}
