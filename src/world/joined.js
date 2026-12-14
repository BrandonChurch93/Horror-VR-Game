// Fewer draw calls for the same picture (the Play settings; tiers.<setting>.draw.join).
// A finished room comes as one mesh for each surface, a prop as one for each piece and surface, and each of them is one
// call in the picture and one more in every shadow map it casts into. Two joins, both made here once the models stand:
//   - shadows: a shadow map knows nothing of surfaces, so the parts of one body (a room, a placed prop) that cast a
//     shadow are joined into one mesh of positions only. In a shadow pass it casts in their place: one call for the body.
//   - picture: parts of one body that wear the very same material are joined into one mesh that is drawn in their place.
// Nothing else in the program ever finds a thing changed: the parts are switched off only for the length of one drawing
// of the scene and switched on again straight after (as world/visible.js does), and a joined mesh is shown only then.
// The parts draw themselves, as if this file were not here:
//   - on a setting that does not name `join` (the Film setting names nothing of the Play settings);
//   - for a body of which any part is hidden by anyone or has been moved since the join (a prop that falls in pieces);
//   - for a body that is left out whole (what is behind walls), which then draws nothing at all.
// A body with a light copy beside it (world/props.js) keeps its picture parts apart; its shadow parts are joined.
// A room's piece that the game shows and leaves out (world/rooms.js, `userData.shape`) is never joined: it draws itself
// while it is shown, and the room's joined meshes are the same with it and without it.
import * as THREE from 'three';

const GROUPS = ['rooms', 'props'];
const NAME = 'joined';
const state = { on: false, test: true, last: null };
// the setting says whether (pipeline.configure)
export function setJoined(draw) { state.on = !!draw?.join; }
// tests only: draw every part by itself again without changing the setting, to show the picture is the same (tools/measure.mjs --same)
// last(): how many joined meshes stood in, in the last drawing of a scene: in its picture, and in its shadow maps
export const joinedFacts = { test(on) { state.test = !!on; return state.test; }, last: () => state.last && { ...state.last } };

const ONE = new THREE.Matrix4();
const same = (a, b) => { const x = a.elements, y = b.elements; for (let i = 0; i < 16; i++) if (x[i] !== y[i]) return false; return true; };
const plain = (o) => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.isBatchedMesh && !o.geometry.morphAttributes?.position && !Array.isArray(o.material);
// what the shadow map reads of a part's material (three.js, WebGLShadowMap.getDepthMaterial): parts that differ in it stay apart
const special = (m) => m.alphaTest > 0 || m.alphaToCoverage || (m.displacementMap && m.displacementScale !== 0) || m.wireframe || (Array.isArray(m.clippingPlanes) && m.clippingPlanes.length > 0);
const sideOf = (m) => (m.shadowSide !== null ? `s${m.shadowSide}` : `f${m.side}`);

// the positions of some parts as one geometry, each moved by its own place in the body
function positions(parts) {
  let nv = 0, ni = 0;
  for (const p of parts) { nv += p.geometry.getAttribute('position').count; ni += p.geometry.index ? p.geometry.index.count : p.geometry.getAttribute('position').count; }
  const pos = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), v = new THREE.Vector3();
  let v0 = 0, i0 = 0;
  for (const p of parts) {
    const a = p.geometry.getAttribute('position'), ix = p.geometry.index;
    for (let k = 0; k < a.count; k++) { v.fromBufferAttribute(a, k).applyMatrix4(p.matrix); pos[(v0 + k) * 3] = v.x; pos[(v0 + k) * 3 + 1] = v.y; pos[(v0 + k) * 3 + 2] = v.z; }
    const n = ix ? ix.count : a.count;
    for (let k = 0; k < n; k++) idx[i0 + k] = v0 + (ix ? ix.getX(k) : k);
    v0 += a.count; i0 += n;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

// some parts as one geometry with everything a material reads (the parts have the same lists of numbers: see the key)
function whole(parts) {
  const names = Object.keys(parts[0].geometry.attributes), g = new THREE.BufferGeometry();
  let nv = 0, ni = 0;
  for (const p of parts) { nv += p.geometry.getAttribute('position').count; ni += p.geometry.index.count; }
  for (const name of names) {
    const first = parts[0].geometry.getAttribute(name), out = new first.array.constructor(nv * first.itemSize);
    let v0 = 0;
    for (const p of parts) {
      const a = p.geometry.getAttribute(name);
      if (a.isInterleavedBufferAttribute || a.itemSize !== first.itemSize || a.normalized !== first.normalized || a.array.constructor !== first.array.constructor) return null;
      out.set(a.array.subarray(0, a.count * a.itemSize), v0 * a.itemSize);
      v0 += a.count;
    }
    g.setAttribute(name, new THREE.BufferAttribute(out, first.itemSize, first.normalized));
  }
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v0 = 0, i0 = 0;
  for (const p of parts) {
    const ix = p.geometry.index;
    for (let k = 0; k < ix.count; k++) idx[i0 + k] = v0 + ix.getX(k);
    v0 += p.geometry.getAttribute('position').count; i0 += ix.count;
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

function stand(mesh, body, name) {
  mesh.name = name; mesh.visible = false; mesh.matrixAutoUpdate = false; mesh.matrixWorldAutoUpdate = false;
  mesh.userData.joined = true; mesh.userData.body = body.name;
  return mesh;
}

// One body: its parts, where each stood when it was joined, and the joined meshes.
function joinBody(body, holder) {
  const parts = body.children.filter((o) => plain(o) && !o.userData.joined && !o.userData.shape);
  if (parts.length < 2) return null;
  const j = { body, parts, at: parts.map((p) => p.matrix.clone()), picture: [], shadow: [], use: false };
  // picture: parts with one material, drawn the same way. A body with a light copy keeps its parts apart (its parts are
  // switched by world/props.js inside a shadow pass).
  if (!body.userData.light) {
    const by = new Map();
    for (const p of parts) {
      // parts that stand where the body stands, with a list of corners (a part turned or moved in its body stays apart)
      if (!p.geometry.index || !same(p.matrix, ONE) || p.geometry.groups.length) continue;
      const key = `${p.material.uuid}|${p.renderOrder}|${p.receiveShadow}|${p.layers.mask}|${p.frustumCulled}|${Object.keys(p.geometry.attributes).sort().join()}`;
      if (!by.has(key)) by.set(key, []);
      by.get(key).push(p);
    }
    for (const list of by.values()) {
      if (list.length < 2) continue;
      const g = whole(list);
      if (!g) continue;
      const m = stand(new THREE.Mesh(g, list[0].material), body, `${body.name} picture: ${list.map((p) => p.name).join(' + ')}`);
      m.renderOrder = list[0].renderOrder; m.receiveShadow = list[0].receiveShadow; m.castShadow = false; m.layers.mask = list[0].layers.mask;
      m.userData.part = list[0].userData.part; m.userData.room = list[0].userData.room;
      holder.add(m);
      j.picture.push({ list, mesh: m });
    }
  }
  // shadow: every part that casts, by the side its shadow is drawn from. A set of parts that all stand or are all
  // switched off together (a model, its light copy) is joined by itself.
  const sets = body.userData.light ? [body.userData.full ?? [], body.userData.light] : [parts];
  for (const [n, set] of sets.entries()) {
    const by = new Map();
    for (const p of set) {
      if (!parts.includes(p) || !p.castShadow || p.customDepthMaterial || p.customDistanceMaterial || special(p.material) || !p.material.visible) continue;
      const key = `${sideOf(p.material)}|${p.layers.mask}`;
      if (!by.has(key)) by.set(key, []);
      by.get(key).push(p);
    }
    for (const list of by.values()) {
      if (list.length < 2) continue;
      // it wears the first part's material, which the shadow map reads only for the side to draw (and so no program
      // is ever made for it that was not made before)
      const m = stand(new THREE.Mesh(positions(list), list[0].material), body, `${body.name} shadow${sets.length > 1 ? ' ' + n : ''}: ${list.length} parts`);
      m.castShadow = true; m.receiveShadow = false; m.layers.mask = list[0].layers.mask;
      holder.add(m);
      j.shadow.push({ list, mesh: m });
    }
  }
  return j.picture.length || j.shadow.length ? j : null;
}

// The joins of one scene, made again whenever a body has come, gone, or gained or lost a part.
function joinsOf(scene) {
  let sum = 0;
  const bodies = [];
  for (const g of scene.children) if (GROUPS.includes(g.name)) for (const b of g.children) { if (b.isLight || !b.children.length) continue; bodies.push(b); sum += 1000 + b.children.length; }
  const had = scene.userData.playJoined;
  if (had && had.sum === sum) return had;
  if (had) { for (const m of [...had.holder.children]) m.geometry.dispose(); had.holder.clear(); }
  const holder = had?.holder ?? new THREE.Group();
  if (!had) { holder.name = NAME; holder.matrixAutoUpdate = false; holder.matrixWorldAutoUpdate = false; scene.add(holder); }
  const list = bodies.map((b) => joinBody(b, holder)).filter(Boolean);
  return (scene.userData.playJoined = { sum, holder, list });
}

// One body's joins made again, the others left as they stand: for a body whose parts have been given other materials
// (a prop that changes room in a night, world/props.js). Does nothing before the first join of its scene.
export function rejoin(body) {
  let scene = body;
  while (scene && !scene.isScene) scene = scene.parent;
  const had = scene?.userData.playJoined;
  if (!had) return;
  const at = had.list.findIndex((j) => j.body === body);
  if (at >= 0) {
    for (const set of [...had.list[at].picture, ...had.list[at].shadow]) { had.holder.remove(set.mesh); set.mesh.geometry.dispose(); }
    had.list.splice(at, 1);
  }
  const j = joinBody(body, had.holder);
  if (j) had.list.push(j);
}

const shown = (o, scene) => { for (let p = o; p && p !== scene; p = p.parent) if (!p.visible) return false; return true; };
const stack = [];

// Called by the pipeline with each scene it draws, after watchUnseen: the scene is given its two handlers once, so that
// this file sees what is left out before it joins what is left.
export function watchJoined(scene) {
  if (scene.userData.playJoinedOn) return;
  scene.userData.playJoinedOn = true;
  const before = scene.onBeforeRender, after = scene.onAfterRender;
  scene.onBeforeRender = function (renderer, s, camera, target) {
    before.call(this, renderer, s, camera, target);
    const frame = { off: [], on: [], cast: [], shadow: [] };
    stack.push(frame);
    if (!state.on || !state.test) return;
    state.last = { picture: 0, shadow: 0 };
    for (const j of joinsOf(s).list) {
      j.use = shown(j.body, s) && j.parts.every((p, i) => same(p.matrix, j.at[i]));
      if (!j.use) continue;
      // the shadow sets are judged by the shadow pass itself (joinedShadows): a light copy stands only inside it
      for (const set of j.shadow) frame.shadow.push(set);
      for (const set of j.picture) {
        if (!set.list.every((p) => p.visible)) continue;
        set.mesh.matrixWorld.copy(j.body.matrixWorld);
        for (const p of set.list) { p.visible = false; frame.off.push(p); }
        set.mesh.visible = true; frame.on.push(set.mesh);
      }
    }
    state.last.picture = frame.on.length;
  };
  scene.onAfterRender = function (renderer, s, camera) {
    const frame = stack.pop();
    if (frame) { for (const m of frame.on) m.visible = false; for (const p of frame.off) p.visible = true; }
    after.call(this, renderer, s, camera);
  };
}

// Round the drawing of the shadow maps (pipeline.js): the joined shadow meshes stand in for their parts. A set whose
// parts are not all to be drawn in this pass (a model whose light copy casts for it) is left as it is.
export function joinedShadows(on) {
  const frame = stack[stack.length - 1];
  if (!frame) return;
  if (on) {
    for (const set of frame.shadow) {
      if (!set.list.every((p) => p.visible || frame.off.includes(p))) continue;
      set.mesh.matrixWorld.copy(set.list[0].parent.matrixWorld);
      set.mesh.visible = true;
      for (const p of set.list) if (p.castShadow) { p.castShadow = false; frame.cast.push(p); }
      frame.cast.push(set.mesh);
      if (state.last) state.last.shadow++;
    }
  } else {
    for (const o of frame.cast) { if (o.userData.joined) o.visible = false; else o.castShadow = true; }
    frame.cast.length = 0;
  }
}

// tests only (tools/measure.mjs --same)
(globalThis.__play ??= {}).joined = joinedFacts;
