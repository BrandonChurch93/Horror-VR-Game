import * as THREE from 'three';

// What a frame costs, in counts: the only measure of the Play settings that means the same on every machine
// (a frame time from a software renderer says nothing about a headset). The drawing path (pipeline.js) counts its
// passes as it draws; read() adds what three.js counted and what the scene holds on the graphics card.
// Counting draws nothing and changes no pixel.

const CHANNELS = new Map([
  [THREE.RGBAFormat, 4], [THREE.RGBFormat, 3], [THREE.RGFormat, 2], [THREE.RedFormat, 1],
  [THREE.RGBAIntegerFormat, 4], [THREE.RGIntegerFormat, 2], [THREE.RedIntegerFormat, 1],
  [THREE.DepthFormat, 1], [THREE.DepthStencilFormat, 1], [THREE.AlphaFormat, 1],
]);
const WIDTH = new Map([
  [THREE.UnsignedByteType, 1], [THREE.ByteType, 1], [THREE.HalfFloatType, 2], [THREE.UnsignedShortType, 2], [THREE.ShortType, 2],
  [THREE.FloatType, 4], [THREE.UnsignedIntType, 4], [THREE.IntType, 4], [THREE.UnsignedInt248Type, 4],
]);
const MIPPED = new Set([THREE.NearestMipmapNearestFilter, THREE.NearestMipmapLinearFilter, THREE.LinearMipmapNearestFilter, THREE.LinearMipmapLinearFilter]);

// Bytes one texture takes on the card, worked out from its size and format as the card stores it unpacked
// (a JPG is held as four bytes a pixel), with a third more where it carries smaller copies of itself.
// WebGL gives no way to ask the card itself, so this is a computed figure, not a reading.
export function textureBytes(t) {
  if (t.isCompressedTexture) return (t.mipmaps ?? []).reduce((n, m) => n + (m.data?.byteLength ?? 0), 0) * (t.isCubeTexture ? 6 : 1);
  let img = t.image, faces = 1;
  if (t.isCubeTexture) { faces = 6; if (Array.isArray(img)) img = img[0]; }
  if (!img) return 0;
  const w = img.videoWidth ?? img.width ?? 0, h = img.videoHeight ?? img.height ?? 0, d = img.depth ?? 1;
  const per = (CHANNELS.get(t.format) ?? 4) * (WIDTH.get(t.type) ?? 1);
  const mips = (t.generateMipmaps && MIPPED.has(t.minFilter)) || (t.mipmaps?.length ?? 0) > 1 ? 4 / 3 : 1;
  return Math.round(w * h * d * faces * per * mips);
}

// ?counts=detail adds the list of pictures and their sizes to what read() gives (npm run measure -- --detail)
const DETAIL = new URLSearchParams(globalThis.location?.search ?? '').get('counts') === 'detail';

export function installCounts(renderer) {
  const info = renderer.info;
  const now = { scene: 0, screen: 0, shadowMaps: 0, shadowCalls: 0, shadowTriangles: 0, outsideCalls: 0, outsideTriangles: 0 };
  const mark = { calls: 0, triangles: 0 };   // three.js's own counts when the drawing path last finished a frame

  // three.js draws the shadow maps inside each drawing of the scene: note how many it draws and what they cost
  const maps = renderer.shadowMap, inner = maps.render;
  maps.render = function (lights, scene, camera) {
    const c = info.render.calls, t = info.render.triangles;
    if (maps.enabled && (maps.autoUpdate || maps.needsUpdate)) {
      for (const l of lights) if (l.shadow && (l.shadow.autoUpdate || l.shadow.needsUpdate)) now.shadowMaps += l.shadow.getViewportCount?.() ?? 1;
    }
    inner.call(maps, lights, scene, camera);
    now.shadowCalls += info.render.calls - c;
    now.shadowTriangles += info.render.triangles - t;
  };

  const held = (t) => renderer.properties.has(t) && renderer.properties.get(t).__webglTexture !== undefined;

  return {
    // begin(): at the start of a frame, before three.js's counts are set back to nothing. What they hold beyond the last
    // frame's own was drawn since by something that is not the drawing path (the tablet's camera picture, which the game
    // draws before it asks for the view): kept as `outside`, so a frame's cost is not short of it.
    begin() {
      now.outsideCalls = info.render.calls - mark.calls; now.outsideTriangles = info.render.triangles - mark.triangles;
      now.scene = now.screen = now.shadowMaps = now.shadowCalls = now.shadowTriangles = 0;
    },
    end() { mark.calls = info.render.calls; mark.triangles = info.render.triangles; },
    scenePass() { now.scene++; },
    screenPass() { now.screen++; },

    // scene: what was drawn. targets: the drawing path's own pictures. lights: the lights whose shadow maps count.
    read(scene, { targets = [], lights = [] } = {}) {
      const seen = new Map();   // the card's texture -> bytes
      const all = new Map();    // every picture the scene names, on the card yet or not -> bytes
      let targetBytes = 0;
      const list = [];
      const texture = (t, where = '') => {
        if (!t?.isTexture) return;
        const src = t.source ?? t;
        if (!all.has(src)) {
          all.set(src, textureBytes(t));
          if (DETAIL) list.push({ what: t.name || src.data?.currentSrc?.split('/').slice(-2).join('/') || where || t.constructor.name, size: [t.image?.width ?? 0, t.image?.height ?? 0], bytes: textureBytes(t), held: held(t) });
        }
        if (held(t)) { const k = renderer.properties.get(t).__webglTexture; if (!seen.has(k)) seen.set(k, textureBytes(t)); }
      };
      const uniforms = (u) => { if (u && typeof u === 'object') for (const v of Object.values(u)) if (v && typeof v === 'object') texture(v.value); };
      const material = (m) => {
        for (const [k, v] of Object.entries(m)) texture(v, k);
        uniforms(m.uniforms);
        for (const v of Object.values(m.userData ?? {})) uniforms(v);   // uniforms a material added to its shader (wear, air, mirror)
      };
      const target = (rt) => {
        if (!rt) return;
        const before = seen.size;
        for (const t of rt.textures ?? [rt.texture]) texture(t, 'a picture drawn into');
        texture(rt.depthTexture, 'a depth picture drawn into');
        // what a target holds beside its textures: the many-sample copy and a depth buffer of its own
        const px = rt.width * rt.height, s = rt.samples > 0 ? rt.samples : 0;
        if (seen.size > before || s) {
          if (s) targetBytes += (rt.textures ?? [rt.texture]).reduce((n, t) => n + px * s * (CHANNELS.get(t.format) ?? 4) * (WIDTH.get(t.type) ?? 1), 0);
          if (rt.depthBuffer && (!rt.depthTexture || s)) targetBytes += px * 4 * Math.max(1, s);
        }
      };
      const geometries = new Set();
      let meshes = 0, vertexBytes = 0, casters = 0, trianglesWhole = 0;
      if (scene) {
        texture(scene.background); texture(scene.environment);
        scene.traverse((o) => {
          if (o.isLight) { texture(o.map); if (o.castShadow && o.visible) { casters++; target(o.shadow?.map); } }
          if (!o.isMesh && !o.isPoints && !o.isLine) return;
          meshes++;
          if (o.isMesh && o.geometry) trianglesWhole += Math.floor((o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position?.count ?? 0) / 3) * (o.isInstancedMesh ? o.count : 1);
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m) material(m);
          if (o.geometry && !geometries.has(o.geometry)) {
            geometries.add(o.geometry);
            const buffers = new Set();
            for (const a of Object.values(o.geometry.attributes)) buffers.add(a.isInterleavedBufferAttribute ? a.data.array : a.array);
            if (o.geometry.index) buffers.add(o.geometry.index.array);
            for (const b of buffers) vertexBytes += b?.byteLength ?? 0;
          }
        });
      }
      for (const l of lights) if (l?.shadow?.map) target(l.shadow.map);
      for (const rt of targets) target(rt);
      const r = info.render, size = renderer.getDrawingBufferSize(new THREE.Vector2());
      let bytes = targetBytes, whole = targetBytes;
      for (const b of seen.values()) bytes += b;
      for (const b of all.values()) whole += b;
      return {
        triangles: r.triangles, calls: r.calls, points: r.points,
        trianglesWhole,   // every triangle the scene holds: a frame can draw them at most once for each scene pass and shadow map
        shadow: { maps: now.shadowMaps, calls: now.shadowCalls, triangles: now.shadowTriangles },
        outside: { calls: now.outsideCalls, triangles: now.outsideTriangles },   // drawn before this frame by something else (the tablet's camera picture)
        passes: { shadowMaps: now.shadowMaps, scene: now.scene, screen: now.screen },
        programs: info.programs?.length ?? 0,
        // textures: three.js's own count of what it holds; texturesCounted: those this walk found and sized;
        // textureBytes: their computed size with the drawing path's own pictures; textureBytesWhole: the same once
        // every picture the scene names has been drawn at least once (a walk through the whole building)
        textures: info.memory.textures, texturesCounted: seen.size, textureBytes: bytes, texturesWhole: all.size, textureBytesWhole: whole,
        geometries: info.memory.geometries, vertexBytes, objects: meshes, shadowLights: casters,
        drew: [size.x, size.y],
        ...(DETAIL ? { list: list.sort((a, b) => b.bytes - a.bytes), targetBytes } : {}),
      };
    },
  };
}
