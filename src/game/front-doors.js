import * as THREE from 'three';
import forged from '../../data/front-chain.json';
import { hardware } from './repair-hardware.js';
import { floorLit } from '../core/play.js';

const bronze = '#966435', gold = '#ebc181', iron = '#39332e';
const hinge = 1.47, pinX = hinge - 0.68;
const smooth = THREE.MathUtils.smoothstep;

// Local to the lobby's south wall. A single moving mesh, including all
// nine threaded links, the bow, the bevelled case and the keyhole.
function lock() {
  const g = new THREE.BufferGeometry(), ink = new THREE.Color();
  const rgb = new Float32Array(forged.colour.length * 3);
  forged.colour.forEach((hex, i) => ink.set(hex).toArray(rgb, i * 3));
  g.setAttribute('position', new THREE.Float32BufferAttribute(forged.xyz.map(v => v / forged.units), 3));
  g.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  g.setIndex(forged.triangles);
  g.computeVertexNormals();
  g.computeBoundingBox();
  const mesh = new THREE.Mesh(g, floorLit(new THREE.MeshStandardMaterial({
    vertexColors: true, metalness: 0.39, roughness: 0.32,
  })));
  mesh.name = 'front door chain';
  return mesh;
}

// Both leaves use the same geometry. Positive local X runs from the
// hinge to the seam. Leave the top lights open onto the view outside.
function makeLeaf(oak) {
  const leaf = new THREE.Group(), wood = hardware(leaf), trim = hardware(leaf);
  const dark = oak ? '#a68c76' : '#3c2014', rail = oak ? '#efe2d0' : '#683d26';
  const mid = hinge / 2;
  wood.box(dark, mid, 0.73, 0, hinge - 0.01, 1.12, 0.085);
  for (const x of [0.092, hinge - 0.092]) wood.box(rail, x, 1.72, -0.012, 0.172, 3.1, 0.124);
  for (const y of [0.25, 1.16, 3.18]) wood.box(rail, mid, y, -0.01, 1.13, 0.16, 0.13);
  wood.box(rail, mid, 0.70, -0.055, 0.94, 0.56, 0.048);
  for (const side of [-1, 1]) {
    wood.box(rail, mid + side * 0.51, 0.70, -0.06, 0.064, 0.68, 0.06);
    wood.box(rail, mid, 0.70 + side * 0.34, -0.06, 1.08, 0.064, 0.06);
    trim.box(bronze, mid + side * 0.466, 0.70, -0.082, 0.012, 0.575, 0.012);
    trim.box(gold, mid, 0.70 + side * 0.285, -0.083, 0.94, 0.012, 0.014);
    // A pair of narrow lights flank a broad pane. The pull is mounted
    // above the chain so the bow can tumble clear of it.
    wood.box(dark, mid + side * 0.345, 2.18, -0.008, 0.034, 1.86, 0.068);
    trim.box(bronze, mid + side * 0.548, 2.18, -0.056, 0.026, 1.87, 0.035);
    trim.box(gold, mid, 2.18 + side * 0.91, -0.056, 1.12, 0.025, 0.037);
    trim.barrel(bronze, 1.37, 1.62 + side * 0.25, -0.086, 0.059, 0.028);
    trim.barrel(gold, 1.37, 1.62 + side * 0.25, -0.136, 0.03, 0.09);
    trim.barrel(gold, 1.37, 1.62 + side * 0.268, -0.174, 0.041, 0.046, true);
  }
  wood.box(dark, mid, 2.74, -0.01, 1.14, 0.055, 0.074);
  trim.barrel(bronze, 1.37, 1.62, -0.174, 0.03, 0.50, true);
  trim.box(bronze, mid, 0.244, -0.082, 1.426, 0.128, 0.018);
  trim.box(gold, mid, 0.31, -0.088, 1.426, 0.012, 0.018);
  for (const y of [0.52, 1.72, 2.91]) trim.barrel(bronze, 0.01, y, -0.082, 0.041, 0.26, true);
  trim.barrel(bronze, pinX, 1.156, -0.092, 0.082, 0.042);
  trim.barrel(gold, pinX, 1.156, -0.115, 0.052, 0.012);
  trim.barrel(iron, pinX, 1.156, -0.122, 0.032, 0.008);
  const door = wood.finish('Panelled oak', { map: oak, roughness: 0.78, metalness: 0 });
  floorLit(door.material);
  const { uv, position } = door.geometry.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, position.getX(i) + Math.abs(position.getZ(i)), position.getY(i));
  floorLit(trim.finish('Brass glazing bars and pull', { roughness: 0.42, emissive: '#1e1308' }).material);
  const pin = hardware(leaf);
  pin.barrel('#c6b69c', 0, 0, -0.082, 0.018, 0.164);
  pin.finish('Release pin').position.set(pinX, 1.156, -0.125);
  return leaf;
}

// Soft pools on the plaster, with no extra dynamic lights in the night.
function surround(root) {
  const trim = hardware(root), glass = hardware(root);
  const pool = new THREE.PlaneGeometry(2.55, 3.5, 24, 32);
  const { position } = pool.attributes, colour = [];
  for (let i = 0; i < position.count; i++) {
    const r = Math.hypot(position.getX(i) / 1.275, position.getY(i) / 1.75);
    const f = Math.pow(Math.max(0, 1 - r), 3);
    colour.push(0.23 * f, 0.097 * f, 0.031 * f);
  }
  pool.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
  const light = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false });
  for (const sign of [-1, 1]) {
    const jamb = sign * 1.604, lamp = sign * 2.15;
    trim.box(iron, jamb, 1.65, -0.02, 0.242, 3.30, 0.24);
    for (let k = -1; k <= 1; k++) trim.box(k ? bronze : iron, jamb + 0.074 * k, 1.69, -0.154, 0.032, 3.12, 0.044);
    for (const y of [0.14, 3.23]) trim.box(bronze, jamb, y, -0.08, 0.316, 0.226, 0.248);
    trim.box(iron, lamp, 2.12, -0.075, 0.24, 0.78, 0.15);
    glass.barrel('#fff3bb', lamp, 2.12, -0.218, 0.095, 0.52, true);
    for (const k of [-1, 1]) {
      trim.barrel(bronze, lamp, 2.12 + k * 0.29, -0.218, 0.135, 0.076, true);
      trim.barrel(gold, lamp, 2.12 + k * 0.33, -0.218, 0.068, 0.025, true);
      trim.barrel(iron, lamp + k * 0.068, 2.12, -0.294, 0.012, 0.55, true);
    }
    const halo = new THREE.Mesh(pool, light);
    halo.name = 'Sconce light on plaster';
    halo.rotation.y = Math.PI;
    halo.position.set(lamp, 2.12, -0.015);
    root.add(halo);
  }
  trim.box(iron, 0, 3.45, -0.044, 3.48, 0.36, 0.244);
  trim.box(bronze, 0, 3.32, -0.15, 3.53, 0.05, 0.16);
  trim.box(bronze, 0, 3.64, -0.10, 3.78, 0.1, 0.32);
  trim.box(gold, 0, 3.57, -0.18, 3.66, 0.025, 0.08);
  for (let i = -9; i <= 9; i++)
    trim.add(new THREE.BoxGeometry(0.085, 0.085, 0.025).rotateZ(Math.PI / 4), bronze, i * 0.167, 3.455, -0.17);
  trim.box('#534b43', 0, 0.08, -0.063, 3.0, 0.16, 0.21);
  trim.box(bronze, 0, 0.157, -0.074, 3.0, 0.016, 0.217);
  floorLit(trim.finish('Museum threshold and cornice', { emissive: '#160e07' }).material);
  glass.finish('Sconce glass', { emissive: '#ffd898', emissiveIntensity: 1.7 });
}

// The paving meets the sill. The trees beyond it shift with the eye
// instead of sitting at the depth of the glazing in stereo.
function park(root, map) {
  const day = { value: 0 };
  if (map) map.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map, fog: false });
  mat.onBeforeCompile = sh => {
    sh.uniforms.day = day;
    sh.vertexShader = sh.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      #ifdef USE_MAP
        vec2 offset = (cameraPosition.xy - modelMatrix[3].xy) * vec2(0.22, -0.20);
        vMapUv = 0.5 + (vMapUv - 0.5) * 0.86 +
          clamp(offset, vec2(-0.068), vec2(0.068)) * smoothstep(0.0, 0.45, uv.y);
      #endif`);
    sh.fragmentShader = 'uniform float day;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      float l = dot(diffuseColor.rgb, vec3(0.27, 0.62, 0.11));
      vec3 cool = vec3(0.003, 0.007, 0.016) + l * vec3(0.053, 0.117, 0.24);
      diffuseColor.rgb = mix(cool, diffuseColor.rgb * vec3(1.05, 0.91, 0.76), day);`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.02, 3.30, 1, 8), mat);
  mesh.name = 'Park beyond the museum';
  mesh.rotation.y = Math.PI;
  mesh.position.set(0, 1.65, -0.041);
  root.add(mesh);
  return day;
}

export function buildFrontDoors(parent, doors, oak, firstLight) {
  const root = new THREE.Group();
  root.name = 'Lobby entrance';
  root.position.set(doors.x, 0, doors.z);
  parent.add(root);
  surround(root);
  const day = park(root, firstLight);
  const leaf = makeLeaf(oak);
  const pair = [leaf, leaf.clone()];
  pair.forEach((half, i) => {
    half.position.set(i ? hinge : -hinge, 0, -0.10);
    half.scale.x = i ? -1 : 1;
    root.add(half);
  });
  const pins = pair.map(o => o.getObjectByName('Release pin'));
  const chain = lock(), seat = chain.geometry.boundingBox.max.z;
  root.add(chain);
  let last = -1, spill = 0;
  // One clock drives pin withdrawal, gravity, sunrise and the swing.
  // Zero is also the loss, title, retry and ordinary play pose.
  function pose(t) {
    if (t === last) return spill;
    last = t;
    const release = smooth(t, 0.24, 0.30);
    const fall = THREE.MathUtils.clamp((t - 0.30) / 0.4, 0, 1) ** 2;
    chain.position.set(0, THREE.MathUtils.lerp(1.15, seat, fall), -0.32 - forged.travel * fall);
    chain.rotation.x = Math.PI / 2 * fall;
    pair.forEach((half, i) => {
      pins[i].scale.z = 1 - 0.99 * release;
      half.rotation.y = (i ? -1 : 1) * 1.68 * smooth(t, i ? 0.70 : 0.73, i ? 0.95 : 0.99);
    });
    day.value = smooth(t, 0.36, 0.86);
    spill = smooth(t, 0.72, 0.97);
    return spill;
  }
  pose(0);
  return pose;
}
