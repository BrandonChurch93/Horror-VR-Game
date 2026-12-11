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
// The setting in use (pipeline.configure): one that names lightCopies shows the copies for as long as it is the setting.
let always = false;
export function setCopies(draw) { const want = !!draw?.lightCopies; if (want !== always) { always = want; lightCopies(want); } }

// index: the contents of data/props.json. air: the room air from loadAir().
// draw: the setting's drawing numbers (config/showcase.json, tiers.<setting>.draw), of the setting the page starts on.
// A model may have a light copy (data/light.json, made by pipeline/blender/lightcopy.py): the same model, place and
// material with fewer triangles.
//   lightCopies   the light copy is loaded in place of the model (the Quest setting);
//   shadowCopies  the model is loaded and its light copy with it, standing in the same place and not shown. The copy is
//                 what the shadow maps are drawn from, and what lightCopies(true) below puts in the model's place.
export async function loadProps(index, base = './', { res = '1k', aniso = 4, air = null, draw = null } = {}) {
  const group = new THREE.Group();
  group.name = 'props';
  const loader = new GLTFLoader();
  const ids = Object.keys(index).sort();
  const fileOf = (id) => (draw?.lightCopies && LIGHT[id] ? LIGHT[id].file : index[id].file);
  const both = (id) => !draw?.lightCopies && draw?.shadowCopies && LIGHT[id];
  const [files, copies] = await Promise.all([
    Promise.all(ids.map((id) => loader.loadAsync(base + fileOf(id)))),
    Promise.all(ids.map((id) => (both(id) ? loader.loadAsync(base + LIGHT[id].file) : null))),
  ]);
  // the parts of one model file, each moved to the model's own foot point
  const partsOf = (file, id) => {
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
  const standIns = [];
  for (const [i, id] of ids.entries()) {
    const parts = partsOf(files[i], id), light = copies[i] ? partsOf(copies[i], id) : null;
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
      if (light) {
        const full = [...body.children], copy = [];
        for (const p of light) {
          const mesh = new THREE.Mesh(p.geo, surfaces.get(`${p.surface}@${place.room}`) ?? full[0].material);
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
      body.updateMatrixWorld(true);
      group.add(body);
    }
  }
  return { group, ids, standIns, lightCopies };
}
