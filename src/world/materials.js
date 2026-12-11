import * as THREE from 'three';
import MATS from '../../data/materials.json';
import { loadWear, loadWearSheet, worn } from './wear.js';

// Scanned surfaces for finished rooms. data/materials.json says which texture each part of a room wears;
// the files come from `npm run textures` (public/tex/<id>/<map>_<1k|2k>.jpg).
// Room UVs are in metres, so one repeat of a texture covers its real size.

const cache = new Map();

function load(base, id, map, res, aniso) {
  const key = `${id}/${map}_${res}`;
  if (!cache.has(key)) {
    cache.set(key, new THREE.TextureLoader().loadAsync(`${base}tex/${id}/${map}_${res}.jpg`).then((t) => {
      const size = MATS.textures[id].size;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1 / size, 1 / size);
      t.colorSpace = map === 'diff' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = aniso;
      t.name = key;
      return t;
    }));
  }
  return cache.get(key);
}

// res: '1k' or '2k'. Gives { part: material } for the parts of one room that wear a scanned surface.
// look: the look numbers; look.wear.level scales the room's wear (data/materials.json, "wear" and each part's "dirt").
// room: the room's entry in data/rooms.json: `shape` (where its mouldings sit, its floor from wall face to wall face)
// and `wear` (its wear sheet), both written by the room builder. A room with no `shape` gets no wear.
export async function surfacesFor(roomId, { base = './', res = '1k', aniso = 4, look, room } = {}) {
  const spec = MATS.rooms[roomId] ?? {};
  const out = {};
  const wearOf = room?.shape;
  const wearLevel = look?.wear?.level ?? 1;
  const wearCrease = look?.wear?.crease ?? 1;
  const wearRead = { line: look?.wear?.line, band: look?.wear?.band, bandLevel: look?.wear?.bandLevel };
  const wearPics = wearOf && wearLevel > 0 ? await loadWear(base, aniso) : null;
  const wearSheet = wearPics && room.wear && wearCrease > 0 ? await loadWearSheet(base + room.wear.file) : null;
  await Promise.all(Object.keys(spec).sort().map(async (part) => {
    const s = spec[part];
    const [diff, nor, arm] = await Promise.all(['diff', 'nor', 'arm'].map((m) => load(base, s.tex, m, res, aniso)));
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
  }));
  return out;
}

// One surface of a loose prop (data/materials.json, "props"). A surface with no `tex` is a plain colour.
// solid: the metal number stands alone (the scan's own metal channel is left out: it is zero for stone and wood).
// Each call gives a new material, because a prop's material is pointed at the air of the room it stands in.
export async function propSurface(name, { base = './', res = '1k', aniso = 4 } = {}) {
  const s = MATS.props?.[name];
  if (!s) throw new Error(`data/materials.json has no surface for the prop part "${name}"`);
  const m = new THREE.MeshStandardMaterial({
    color: new THREE.Color(s.tint ?? '#ffffff').multiplyScalar(s.gain ?? 1), roughness: s.rough ?? 1, metalness: s.metal ?? 0,
  });
  if (s.tex) {
    const [diff, nor, arm] = await Promise.all(['diff', 'nor', 'arm'].map((k) => load(base, s.tex, k, res, aniso)));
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
  // vcol: the model carries its own wear in its vertex colours (the scanned sculptures: grime, dust and stains)
  if (s.vcol) m.vertexColors = true;
  m.name = `prop_${name}`;
  return m;
}
