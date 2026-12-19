import * as THREE from 'three';

// The cold floor mist of the climate alarm (fault J3, R452): "Cold mist creeps along the gallery floors" (data/map.json).
//
//   const mist = makeFloorMist({ scene, map, look });       // once; adds its one mesh to the scene, not shown
//   mist.frame({ on, t, since });                           // every picture of a night
//     on     the night's own F.haze: true while J3 is broken
//     t      the body's smooth time in seconds: what the mist drifts by
//     since  seconds since J3 broke: thin wisps at 0, building to full over `rise`
//
// What it is: a few thin level sheets close over the floors of the exhibition galleries (look.mist.rooms, their
// extents the map's own rects; no back room, no front room), all joined in one mesh, 'gallery floor mist': one draw
// call a view while it is shown, none while it is not. No texture, no light of its own, no shadow, no depth written.
// The pattern is worked out from the floor's own x and z in metres and from t, so it is fixed to the world (it does
// not follow the head, and both eyes see the same) and drifts by itself. No clock is read and nothing is random:
// the same t and since give the same picture.
// It never hides what matters: its top is look.mist.heights' last (under every body and under a crouched eye), a
// sheet takes `alpha` of what is behind it at the most, it thins to nothing `near` metres from the eye and `edge`
// metres from a room's walls, and it is drawn before every other see-through thing (hands, prompts, glass).
// Its light: a dim cold `glow` so that it is seen with the flashlight off (no brighter than a dark wall: it lights
// nothing), and inside the flashlight's beam what the beam gives it (`beam`), read from the scene's own flashlight.
// Nothing is kept from one picture to the next: what is drawn follows from on, t and since alone (and from where the
// flashlight and the eye are in that picture). With `on` false the mesh is off at once: no tail after a repair, at the
// title, a catch, dawn or another night.

const VERT = /* glsl */`
  attribute vec4 box; attribute float layer;
  varying vec3 vAt; varying vec4 vBox; varying float vLayer;
  void main() { vAt = position; vBox = box; vLayer = layer; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`;

const FRAG = /* glsl */`
  uniform float uT, uLevel, uScale, uCreep, uAlpha, uNear, uEdge, uGlow, uBeam, uTorchOn, uTorchCos, uTorchSoft, uTorchCd;
  uniform vec3 uColor, uTorchPos, uTorchDir;
  varying vec3 vAt; varying vec4 vBox; varying float vLayer;
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float cloud(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  void main() {
    // two soft layers of cloud sliding across each other; each sheet reads them a little apart, so the three do not lie in step
    vec2 p = vAt.xz / uScale + vLayer * 7.3, d = vec2(uT * uCreep / uScale);
    float n = 0.65 * cloud(p + d * vec2(1.0, 0.35)) + 0.35 * cloud(p * 2.3 - d * vec2(0.6, 1.4));
    float lo = mix(0.62, 0.3, uLevel), wisp = smoothstep(lo, lo + 0.32, n);              // thin wisps first, then most of the floor
    float wall = min(min(vAt.x - vBox.x, vBox.z - vAt.x), min(vAt.z - vBox.y, vBox.w - vAt.z));
    float a = uAlpha * (1.0 - 0.25 * vLayer) * wisp * mix(0.6, 1.0, uLevel)
      * smoothstep(0.15, 0.15 + uEdge, wall) * smoothstep(0.4 * uNear, uNear, distance(vAt, cameraPosition));
    if (a < 0.003) discard;
    vec3 t = vAt - uTorchPos; float far = length(t), c = dot(t / max(far, 1e-4), uTorchDir);
    float lit = uTorchOn * smoothstep(uTorchCos, mix(uTorchCos, 1.0, 0.35), c) * uTorchCd / (far * far + uTorchSoft * uTorchSoft);
    gl_FragColor = vec4(uColor * (uGlow + uBeam * lit), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function makeFloorMist({ scene, map, look }) {
  const M = look.mist, pos = [], box = [], layer = [], index = [];
  for (const id of M.rooms) {
    const room = map.rooms.find((r) => r.id === id);
    if (!room) throw new Error(`look.mist.rooms names ${id}, and data/map.json has no such room`);
    for (const [x0, z0, x1, z1] of room.rects) M.heights.forEach((y, k) => {
      const at = pos.length / 3;
      pos.push(x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1);
      for (let i = 0; i < 4; i++) { box.push(x0, z0, x1, z1); layer.push(k); }
      index.push(at, at + 2, at + 1, at, at + 3, at + 2);      // faces up
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('box', new THREE.Float32BufferAttribute(box, 4));
  g.setAttribute('layer', new THREE.Float32BufferAttribute(layer, 1));
  g.setIndex(index);
  g.computeBoundingBox(); g.computeBoundingSphere();
  const u = {
    uT: { value: 0 }, uLevel: { value: 0 }, uScale: { value: M.scale }, uCreep: { value: M.creep }, uAlpha: { value: M.alpha },
    uNear: { value: M.near }, uEdge: { value: M.edge }, uGlow: { value: M.glow }, uBeam: { value: M.beam }, uColor: { value: new THREE.Color(M.color) },
    uTorchOn: { value: 0 }, uTorchCos: { value: 0.9 }, uTorchSoft: { value: look.torch?.soft ?? 0 }, uTorchCd: { value: 0 },
    uTorchPos: { value: new THREE.Vector3() }, uTorchDir: { value: new THREE.Vector3(0, 0, -1) },
  };
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  mesh.name = 'gallery floor mist'; mesh.visible = false; mesh.renderOrder = -1; mesh.castShadow = false; mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;      // its points are the world's own
  scene.add(mesh);

  const ease = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
  return {
    frame({ on, t, since }) {
      mesh.visible = !!on;
      if (!mesh.visible) return;
      u.uT.value = t;
      u.uLevel.value = M.start + (1 - M.start) * ease((Number.isFinite(since) ? since : M.rise) / M.rise);      // thin wisps at once, full after `rise`
      const torch = scene.children.find((o) => o.isSpotLight && o.map);      // the flashlight as it is drawn (the one spot light with a lens)
      u.uTorchOn.value = torch?.visible ? 1 : 0;
      if (torch?.visible) {
        u.uTorchPos.value.copy(torch.position); u.uTorchDir.value.copy(torch.target.position).sub(torch.position).normalize();
        u.uTorchCos.value = Math.cos(torch.angle); u.uTorchCd.value = torch.intensity;
      }
    },
  };
}
