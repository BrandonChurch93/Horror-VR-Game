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
//
// A third join, across the rooms (tiers.<setting>.draw.joinAcross; request R288 b, ruled Dec 14): the rooms' small flat
// parts are a call each for a handful of triangles, and from the Lobby nine of them are in the picture. Two kinds:
//   - panes: the glass of the rooms' cases (`case`), 2 to 46 triangles a room. They differ in one thing only, the room
//     whose stand-in lights they take (core/play.js, ownStandIns), so the joined mesh carries that room at every corner;
//   - unlit: the patches that take no light at all (`sky`, `glow`, `led`). They differ in their colour only, so the
//     joined mesh carries the colour at every corner.
// Nothing is taken from what can be shown or left out: before each drawing of the scene the parts of a kind that are
// shown just then (their room not left out, the part itself not hidden by anyone, standing where it was built) are
// drawn as ONE mesh, in the order they were drawn in before (room after room by name), and the others not at all. The
// mesh is the same for every set of parts and so is its geometry, made once with room for the corners of every part:
// for a set, the corners of its parts are written at the front of that one list and the drawing stops after them (a
// few hundred numbers, sent again only when the set changes). Nothing is made on the graphics card after the loading
// step: no program (the loading step has drawn the mesh) and no geometry (request R296, Dec 14: each set had a geometry
// of its own, made at first sight, and a night ended with 20 more geometries than it began with).
// A part that does not fit (a material of another make, a part that casts a shadow) is left as it is and draws itself.
// The panes are drawn just before every other glass (a room's roof glass, a fire door's): that is where they were
// drawn while each was a mesh of its own, because every room with a case comes before the court by name.
// Made at load, in the page: no built file of a room changes.
import * as THREE from 'three';
import { ownStandIns } from '../core/play.js';

const GROUPS = ['rooms', 'props'];
const NAME = 'joined';
const state = { on: false, across: false, test: true, last: null, written: 0 };
// the setting says whether (pipeline.configure)
export function setJoined(draw) { state.on = !!draw?.join; state.across = !!draw?.join && !!draw?.joinAcross; }
// tests only: draw every part by itself again without changing the setting, to show the picture is the same (tools/measure.mjs --same)
// last(): how many joined meshes stood in, in the last drawing of a scene: in its picture, and in its shadow maps
// written(): how often a set of corners has been written into a mesh across the rooms since the page began (acrossSet)
export const joinedFacts = { test(on) { state.test = !!on; return state.test; }, last: () => state.last && { ...state.last }, written: () => state.written };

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

// ---- across the rooms ----
const ACROSS = { panes: ['case'], unlit: ['sky', 'glow', 'led'] };
const ACROSS_GROUP = 'rooms';
// what must be the same in two parts for one mesh to draw both
const paneKey = (m) => [m.color.getHex(), m.opacity, m.transparent, m.roughness, m.metalness, m.depthWrite, m.depthTest, m.side, m.blending, m.alphaTest,
  m.emissive.getHex(), m.emissiveIntensity, m.envMapIntensity, m.flatShading, m.fog, m.toneMapped, m.premultipliedAlpha, m.vertexColors, m.wireframe,
  ...['map', 'normalMap', 'lightMap', 'aoMap', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'envMap', 'bumpMap', 'displacementMap'].map((k) => !!m[k])].join();
const unlitKey = (m) => [m.opacity, m.transparent, m.depthWrite, m.depthTest, m.side, m.blending, m.alphaTest, m.fog, m.toneMapped, m.premultipliedAlpha, m.vertexColors, m.wireframe,
  ...['map', 'lightMap', 'aoMap', 'alphaMap', 'envMap', 'specularMap'].map((k) => !!m[k])].join();
const KINDS = {
  // a pane: a standard material whose only change is the room whose stand-in lights it takes
  panes: {
    // (a room with no reflection picture of its own, as every rough room: its material is made ready for one by
    // world/mirror.js and reads none. A pane with a reflection picture draws itself: two rooms' pictures are two materials)
    fits: (m) => m.isMeshStandardMaterial && !!m.userData.playOwn && !m.envMap
      && ['playOwnStandIns', 'playOwnStandInsNoWindows', 'room-mirror+playOwnStandIns', 'room-mirror+playOwnStandInsNoWindows'].includes(m.customProgramCacheKey()),
    key: paneKey,
    material(first) {
      const m = new THREE.MeshStandardMaterial({ color: first.color, opacity: first.opacity, transparent: first.transparent, roughness: first.roughness, metalness: first.metalness,
        depthWrite: first.depthWrite, depthTest: first.depthTest, side: first.side, emissive: first.emissive, emissiveIntensity: first.emissiveIntensity, envMapIntensity: first.envMapIntensity,
        fog: first.fog, toneMapped: first.toneMapped });
      return ownStandIns(m, [], { each: true });
    },
    // at each corner: the room's two rectangles and whether it takes the stand-in light under a window
    each: { playOwn0: [4, (m) => m.userData.playOwn.rects[0]], playOwn1: [4, (m) => m.userData.playOwn.rects[1]], playOwnWindows: [1, (m) => [m.userData.playOwn.windows ? 1 : 0]] },
    keep: ['position', 'normal'],
    before: true,
  },
  // an unlit patch: a basic material with nothing on it but its colour
  unlit: {
    fits: (m) => m.isMeshBasicMaterial && !m.envMap && !Object.hasOwn(m, 'onBeforeCompile'),
    key: unlitKey,
    material(first) {
      const m = new THREE.MeshBasicMaterial({ vertexColors: true, opacity: first.opacity, transparent: first.transparent, depthWrite: first.depthWrite, depthTest: first.depthTest, side: first.side,
        fog: first.fog, toneMapped: first.toneMapped });
      // The colour is the same at all three corners of a triangle, so it is handed on whole (flat) and not worked out
      // again between them: worked out between them it came back a last bit off the number that went in, and with the
      // dither of the Quest setting one pixel in some thousands of a bright patch then fell a step of 255 to the other
      // side (MEASURED Dec 15 at four places, 1 to 3 pixels each). Flat, the patch is the same byte for byte as the
      // parts drawn each by itself.
      m.onBeforeCompile = (shader) => {
        for (const [k, pars] of [['vertexShader', '#include <color_pars_vertex>'], ['fragmentShader', '#include <color_pars_fragment>']]) {
          if (!shader[k].includes(pars)) throw new Error(`world/joined.js: three.js's basic material no longer reads ${pars}`);
          shader[k] = shader[k].replace(pars, 'flat varying vec4 vColor;');
        }
      };
      m.customProgramCacheKey = () => 'playUnlitFlat';
      return m;
    },
    each: { color: [3, (m) => [m.color.r, m.color.g, m.color.b]] },
    keep: ['position'],
    before: false,
  },
};

// One kind: every part of it in the rooms, as the lists of numbers of one mesh, and where each part's corners lie in them.
function acrossKind(name, group, holder, kept) {
  const kind = KINDS[name], parts = [];
  for (const body of group.children) for (const o of body.children) {
    if (!plain(o) || o.userData.joined || o.userData.shape || !ACROSS[name].includes(o.userData.part)) continue;
    if (!o.geometry.index || o.geometry.groups.length || o.castShadow || !kind.fits(o.material)) continue;
    if (kind.keep.some((k) => { const a = o.geometry.getAttribute(k); return !a || a.isInterleavedBufferAttribute || !(a.array instanceof Float32Array); })) continue;
    parts.push(o);
  }
  if (!parts.length) return null;
  // the parts that are drawn the way the first one is; any other draws itself
  const way = (o) => `${kind.key(o.material)}|${o.renderOrder}|${o.receiveShadow}|${o.layers.mask}`;
  const list = parts.filter((o) => way(o) === way(parts[0]));
  let nv = 0;
  for (const p of list) nv += p.geometry.getAttribute('position').count;
  const lists = {};
  for (const k of kind.keep) {
    const size = list[0].geometry.getAttribute(k).itemSize, out = new Float32Array(nv * size);
    let v0 = 0;
    for (const p of list) { const a = p.geometry.getAttribute(k); out.set(a.array.subarray(0, a.count * size), v0 * size); v0 += a.count; }
    lists[k] = new THREE.BufferAttribute(out, size);
  }
  for (const [k, [size, of]] of Object.entries(kind.each)) {
    const out = new Float32Array(nv * size);
    let v0 = 0;
    for (const p of list) { const v = of(p.material), n = p.geometry.getAttribute('position').count; for (let i = 0; i < n; i++) out.set(v, (v0 + i) * size); v0 += n; }
    lists[k] = new THREE.BufferAttribute(out, size);
  }
  const corners = [];
  let v0 = 0;
  for (const p of list) {
    const ix = p.geometry.index, c = new (nv > 65535 ? Uint32Array : Uint16Array)(ix.count);
    for (let i = 0; i < ix.count; i++) c[i] = v0 + ix.getX(i);
    corners.push(c); v0 += p.geometry.getAttribute('position').count;
    if (!p.geometry.boundingBox) p.geometry.computeBoundingBox();
  }
  // the material is made once for a scene and kept when the joins are made again: its programs were built under the loading screen
  const material = kept?.[name] ?? kind.material(list[0].material);
  // the one geometry: every part's points, and a list of corners long enough for all of them (acrossSet fills it)
  const geometry = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(lists)) geometry.setAttribute(k, a);
  let ni = 0;
  for (const c of corners) ni += c.length;
  geometry.setIndex(new THREE.BufferAttribute(new (nv > 65535 ? Uint32Array : Uint16Array)(ni), 1).setUsage(THREE.DynamicDrawUsage));
  geometry.setDrawRange(0, 0);
  const mesh = stand(new THREE.Mesh(geometry, material), group, `${group.name} ${name}: one mesh`);
  mesh.renderOrder = list[0].renderOrder - (kind.before ? 0.001 : 0); mesh.receiveShadow = list[0].receiveShadow; mesh.castShadow = false;
  mesh.layers.mask = list[0].layers.mask;
  mesh.userData.part = name;
  holder.add(mesh);
  return { name, list, corners, material, mesh, sets: new Map(), bits: 0 };
}
// The kind's mesh made to show one set of its parts (a bit for each part): the corners of those parts, in the order of
// the parts, at the front of the one list, and the drawing stopped after them. What is behind them in the list is not
// drawn. The box round a set (for leaving the mesh out when it is out of view) is worked out the first time and kept.
function acrossSet(k, bits) {
  if (k.bits === bits) return;
  const g = k.mesh.geometry, idx = g.index;
  let at = 0;
  k.list.forEach((p, i) => { if (bits & (1 << i)) { idx.array.set(k.corners[i], at); at += k.corners[i].length; } });
  idx.clearUpdateRanges(); idx.addUpdateRange(0, at); idx.needsUpdate = true;
  g.setDrawRange(0, at);
  let round = k.sets.get(bits);
  if (!round) {
    const box = new THREE.Box3();
    k.list.forEach((p, i) => { if (bits & (1 << i)) box.union(p.geometry.boundingBox); });
    k.sets.set(bits, round = { box, sphere: box.getBoundingSphere(new THREE.Sphere()) });
  }
  g.boundingBox = round.box; g.boundingSphere = round.sphere;
  k.bits = bits; state.written++;
}
function acrossOf(scene, holder, had) {
  const group = scene.children.find((g) => g.name === ACROSS_GROUP);
  const kept = had?.acrossKept ?? {}, out = [];
  if (group) for (const name of Object.keys(ACROSS)) {
    const k = acrossKind(name, group, holder, kept);
    if (k && k.list.length <= 31) { out.push(k); kept[name] = k.material; } else if (k) holder.remove(k.mesh);
  }
  return { list: out, kept };
}

// The joins of one scene, made again whenever a body has come, gone, or gained or lost a part.
function joinsOf(scene) {
  let sum = 0;
  const bodies = [];
  for (const g of scene.children) if (GROUPS.includes(g.name)) for (const b of g.children) { if (b.isLight || !b.children.length) continue; bodies.push(b); sum += 1000 + b.children.length; }
  const had = scene.userData.playJoined;
  if (had && had.sum === sum) return had;
  if (had) {
    for (const m of [...had.holder.children]) m.geometry.dispose();
    had.holder.clear();
  }
  const holder = had?.holder ?? new THREE.Group();
  if (!had) { holder.name = NAME; holder.matrixAutoUpdate = false; holder.matrixWorldAutoUpdate = false; scene.add(holder); }
  const list = bodies.map((b) => joinBody(b, holder)).filter(Boolean);
  const across = state.across ? acrossOf(scene, holder, had) : { list: [], kept: had?.acrossKept ?? {} };
  return (scene.userData.playJoined = { sum, holder, list, across: across.list, acrossKept: across.kept });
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
    state.last = { picture: 0, shadow: 0, across: 0 };
    const joins = joinsOf(s);
    for (const j of joins.list) {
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
    // across the rooms: the parts of a kind that are shown just now, as one mesh
    for (const k of joins.across) {
      let bits = 0;
      k.list.forEach((p, i) => { if (p.visible && shown(p.parent, s) && same(p.matrixWorld, ONE) && !p.material.envMap) bits |= 1 << i; });
      if (!bits) continue;
      // it is left out for being out of view only if every part of it would be (the loading step draws all, in view or not)
      let culled = true;
      k.list.forEach((p, i) => { if (bits & (1 << i)) { p.visible = false; frame.off.push(p); culled &&= p.frustumCulled; } });
      acrossSet(k, bits);
      k.mesh.frustumCulled = culled;
      k.mesh.visible = true; frame.on.push(k.mesh);
      state.last.across++;
    }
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
