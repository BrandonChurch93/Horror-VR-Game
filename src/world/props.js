import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { propSurface } from './materials.js';
import LIGHT from '../../data/light.json';

// Loose props: the things that can be knocked over, carried or broken (the noise makers, the throwables).
// Each is a model file of its own, built by `pipeline/blender/room.py --props 1` about its own foot point and
// listed in data/props.json with the places it stands. A prop has no place on a room's baked sheet: it takes its
// soft light from the air lattice of the room it stands in, and casts live shadows in the flashlight and the moon.
// A mesh is named <prop>__<piece>__<surface>: a piece is what will move as one body once things can fall.
// The scanned sculptures (data/statues.json, built by pipeline/blender/statue.py) come the same way: a statue on
// its pedestal and the plaster bust are models of their own, with the wear of an old cast in their vertex colours.

// surfaces that are too thin or too flat to cast a shadow of their own
const NO_SHADOW = new Set(['print', 'water']);

// index: the contents of data/props.json. air: the room air from loadAir().
// draw: the setting's drawing numbers (config/showcase.json, tiers.<setting>.draw). A setting that names lightCopies takes
// the light copy of each model that has one (data/light.json, made by pipeline/blender/lightcopy.py): the same model,
// place and material with fewer triangles.
export async function loadProps(index, base = './', { res = '1k', aniso = 4, air = null, draw = null } = {}) {
  const group = new THREE.Group();
  group.name = 'props';
  const loader = new GLTFLoader();
  const ids = Object.keys(index).sort();
  const fileOf = (id) => (draw?.lightCopies && LIGHT[id] ? LIGHT[id].file : index[id].file);
  const files = await Promise.all(ids.map((id) => loader.loadAsync(base + fileOf(id))));
  const surfaces = new Map();   // one material for each surface in each room: a material is pointed at one room's air
  const standIns = [];
  for (const [i, id] of ids.entries()) {
    const meshes = [];
    files[i].scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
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
    for (const place of index[id].place) {
      const body = new THREE.Group();
      body.name = `${id}@${place.code}`;
      body.position.set(place.x, place.y ?? 0, place.z);   // y: what it stands on (a statue on its pedestal), 0 for the floor
      body.rotation.y = THREE.MathUtils.degToRad(place.rot ?? 0);
      body.userData = { prop: id, code: place.code, room: place.room };
      for (const p of parts) {
        const key = `${p.surface}@${place.room}`;
        if (!surfaces.has(key)) {
          const m = await propSurface(p.surface, { base, res, aniso });
          if (air) air.lit(m, place.room);
          surfaces.set(key, m);
        }
        const mesh = new THREE.Mesh(p.geo, surfaces.get(key));
        mesh.name = `${id}__${p.piece}__${p.surface}`;
        mesh.userData = { prop: id, piece: p.piece, part: p.surface, room: place.room };
        mesh.castShadow = !NO_SHADOW.has(p.surface);
        mesh.receiveShadow = true;
        body.add(mesh);
        if ((index[id].stand_ins ?? []).includes(p.piece)) standIns.push(mesh.name);
      }
      body.updateMatrixWorld(true);
      group.add(body);
    }
  }
  return { group, ids, standIns };
}
