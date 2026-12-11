import * as THREE from 'three';
import MATS from '../../data/materials.json';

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
export async function surfacesFor(roomId, { base = './', res = '1k', aniso = 4 } = {}) {
  const spec = MATS.rooms[roomId] ?? {};
  const out = {};
  await Promise.all(Object.keys(spec).sort().map(async (part) => {
    const s = spec[part];
    const [diff, nor, arm] = await Promise.all(['diff', 'nor', 'arm'].map((m) => load(base, s.tex, m, res, aniso)));
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.tint ?? '#ffffff').multiplyScalar(s.gain ?? 1), map: s.plain ? null : diff,
      normalMap: nor, normalScale: new THREE.Vector2(s.normal ?? 1, s.normal ?? 1),
      roughnessMap: arm, roughness: s.rough ?? 1,
      metalnessMap: arm, metalness: s.metal ?? 0,
      aoMap: arm, aoMapIntensity: 1,
    });
    m.name = `${roomId}_${part}`;
    out[part] = m;
  }));
  return out;
}
