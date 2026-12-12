import * as THREE from 'three';
import { XR } from './numbers.js';

// Two black things that ride on the head and are clear almost always:
//   dark   a small ball about the head. It goes black when the head goes where the body cannot follow (body.js).
//   edge   a ring that darkens the edge of the view while a stick moves or turns the player. An option, OFF unless
//          Brandon asks (XR.edge.on, or ?xredge=1 in the address). Its middle is left clear and its inner rim is soft.
// Neither moves the view. Neither is drawn outside a headset.
// (The dark of a hiding spot is not here: it stands in the world, not on the head. See hide.js.)

const EDGE_AT = 0.5;                                // m in front of the eyes

export function makeVeil(camera) {
  const dark = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  dark.renderOrder = 999; dark.frustumCulled = false; dark.visible = false; dark.name = 'xr dark';

  // the ring: three circles, clear at the inner one, black from the middle one out
  const N = 64, pos = [], col = [], idx = [];
  const ring = [[1, 0], [1.35, 1], [12, 1]];        // radius (in units of the clear middle's radius), blackness
  for (const [r, a] of ring) for (let i = 0; i < N; i++) { const t = (i / N) * Math.PI * 2; pos.push(Math.cos(t) * r, Math.sin(t) * r, 0); col.push(0, 0, 0, a); }
  for (let k = 0; k < ring.length - 1; k++) for (let i = 0; i < N; i++) { const a = k * N + i, b = k * N + (i + 1) % N, c = a + N, d = b + N; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx);
  const edge = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide }));
  edge.renderOrder = 998; edge.frustumCulled = false; edge.visible = false; edge.name = 'xr edge';
  edge.position.set(0, 0, -EDGE_AT);
  camera.add(dark, edge);

  const s = { dark: 0, edge: 0 };
  // once a frame. dark 0..1; moving: a stick is moving or turning the player now; tanHalf: the tangent of half the eye's view, up and down
  function frame({ dark: d, moving, tanHalf, dt }) {
    s.dark = d; dark.visible = d > 0.001; dark.material.opacity = d;
    const want = XR.edge.on && moving ? 1 : 0, rate = dt / XR.edge.time;
    s.edge += Math.max(-rate, Math.min(rate, want - s.edge));
    edge.visible = s.edge > 0.001; edge.material.opacity = s.edge;
    if (edge.visible) { const r = EDGE_AT * tanHalf * XR.edge.open; edge.scale.set(r, r, 1); }
  }
  function hide() { s.dark = s.edge = 0; dark.visible = edge.visible = false; }
  return { frame, hide, state: s };
}
