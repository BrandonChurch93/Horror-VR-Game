import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Finished rooms, built by pipeline/blender/room.py and listed in data/rooms.json.
// Each replaces its part of the grey-box: its own floor, ceiling, wall faces and half of every door reveal.
// The part of a mesh's name after the room id says what it is.

// Stand-in surfaces until the scanned materials and the baked light are in (Phase 1, next steps).
const SURFACE = {
  floor: { color: '#4d4740', roughness: 0.38 },
  wall: { color: '#9e9585', roughness: 0.92 },
  trim: { color: '#b3ab9b', roughness: 0.8 },
  reveal: { color: '#8f8778', roughness: 0.85 },
  ceiling: { color: '#a8a092', roughness: 0.95 },
  well: { color: '#9a9488', roughness: 0.95 },
  iron: { color: '#1c1c1d', roughness: 0.55, metalness: 0.6 },
};
// which test switch hides a part (takes can hide 'ceilings' and 'sky')
const FLAG = { ceiling: 'ceilings', well: 'ceilings', iron: 'ceilings', glass: 'ceilings', sky: 'sky' };

function materialFor(part) {
  if (part === 'sky') return new THREE.MeshBasicMaterial({ color: new THREE.Color(0.10, 0.12, 0.16).multiply(new THREE.Color('#b9ceff')) });
  if (part === 'glass') return new THREE.MeshStandardMaterial({ color: '#9fb4c4', transparent: true, opacity: 0.12, roughness: 0.15, metalness: 0, depthWrite: false });
  const s = SURFACE[part] ?? { color: '#888888', roughness: 0.9 };
  return new THREE.MeshStandardMaterial({ color: s.color, roughness: s.roughness, metalness: s.metalness ?? 0 });
}

// index: the contents of data/rooms.json. base: where the site's files are served from.
export async function loadRooms(index, base = './') {
  const group = new THREE.Group();
  group.name = 'rooms';
  const loader = new GLTFLoader();
  const ids = Object.keys(index).sort();
  const files = await Promise.all(ids.map((id) => loader.loadAsync(base + index[id].file)));
  ids.forEach((id, i) => {
    const room = new THREE.Group();
    room.name = id;
    const meshes = [];
    files[i].scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
    meshes.sort((a, b) => (a.name < b.name ? -1 : 1));
    for (const src of meshes) {
      const part = src.name.startsWith(id + '_') ? src.name.slice(id.length + 1) : src.name;
      src.updateWorldMatrix(true, false);
      const m = new THREE.Mesh(src.geometry.clone().applyMatrix4(src.matrixWorld), materialFor(part));
      m.name = src.name;
      m.userData.part = part;
      m.userData.flag = FLAG[part] ?? part;
      const flat = part === 'glass' || part === 'sky';
      m.castShadow = !flat && part !== 'floor';
      m.receiveShadow = !flat;
      m.renderOrder = part === 'glass' ? 2 : 0;
      m.matrixAutoUpdate = false;
      room.add(m);
    }
    group.add(room);
  });
  return { group, ids };
}
