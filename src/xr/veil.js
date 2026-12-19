import * as THREE from 'three';
import { XR } from './numbers.js';

// Two dark things that ride on the head and are clear almost always:
//   dark   a small ball about the head. It goes black when the head goes where the body cannot follow (body.js).
//   edge   a soft dimming of the edge of the view while a stick moves or turns the player. An option, OFF unless
//          Brandon asks (XR.edge.on, or ?xredge=1 in the address).
// Neither moves the view. Neither is drawn outside a headset.
// (The dark of a hiding spot is not here: it stands in the world, not on the head. See hide.js.)
//
// The edge (R442): it was a black ring half a metre in front of the head. That ring was black from 0.74 of the view out,
// so a thing at the side of the view was gone under it, and it stood in the middle of the HEAD, so it sat off to one side
// in each eye. Now it is drawn in each eye's own picture, the same in both: the picture's own corners are its corners
// (clip coordinates: no place in the world, no depth, nothing of what is in the scene is read, no second drawing of the
// scene). The middle is clear as before (XR.edge.open of the picture, from its middle), from there it darkens softly to
// the picture's sides, and it is never black: at its most it takes EDGE_MOST of the light of a point, so what is there
// to be seen at the side keeps the rest and stays to be seen.

const EDGE_MOST = 0.45;                             // the most the edge takes of a point's light, at the sides and corners, fully on
const EDGE_FULL = 1;                                // where it is at its most: 1 is the middle of a side of the eye's picture

export function makeVeil(camera) {
  const dark = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  dark.renderOrder = 999; dark.frustumCulled = false; dark.visible = false; dark.name = 'xr dark';

  // the edge: one sheet over the eye's whole picture, laid in the picture's own coordinates (-1..1 across and up), so every
  // eye that is drawn gets it in its own middle. Its alpha is the dimming; the colour under it is only made darker
  const edge = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { fade: { value: 0 }, open: { value: XR.edge.open }, full: { value: EDGE_FULL }, most: { value: EDGE_MOST } },
    vertexShader: 'varying vec2 at; void main() { at = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform float fade; uniform float open; uniform float full; uniform float most; varying vec2 at;\n'
      + 'void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, most * fade * smoothstep(open, full, length(at))); }',
    transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide }));
  edge.material.opacity = 0;
  edge.renderOrder = 998; edge.frustumCulled = false; edge.visible = false; edge.name = 'xr edge';
  camera.add(dark, edge);

  const s = { dark: 0, edge: 0 };
  // once a frame. dark 0..1; moving: a stick is moving or turning the player now (tanHalf is still handed in, and not needed any more)
  function frame({ dark: d, moving, dt }) {
    s.dark = d; dark.visible = d > 0.001; dark.material.opacity = d;
    const want = XR.edge.on && moving ? 1 : 0, rate = dt / XR.edge.time;
    s.edge += Math.max(-rate, Math.min(rate, want - s.edge));
    edge.visible = s.edge > 0.001; edge.material.opacity = edge.material.uniforms.fade.value = s.edge;   // 0..1: how far it has come on
    if (edge.visible) edge.material.uniforms.open.value = Math.min(XR.edge.open, EDGE_FULL - 0.05);
  }
  function hide() { s.dark = s.edge = 0; dark.visible = edge.visible = false; }
  return { frame, hide, state: s };
}
