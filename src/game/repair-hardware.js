import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// One mesh per rigid assembly, not one draw call per screw, collar or slat.
export function hardware(parent) {
  const pieces = [];
  function add(g, color, x, y, z) {
    const ink = new THREE.Color(color);
    const rgb = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3);
    for (let i = 0; i < rgb.count; i++) rgb.setXYZ(i, ink.r, ink.g, ink.b);
    pieces.push(g.setAttribute('color', rgb).translate(x, y, z));
  }
  function box(ink, x, y, z, w, h, depth) {
    add(new THREE.BoxGeometry(w, h, depth), ink, x, y, z);
  }
  function barrel(ink, x, y, z, r, h, vertical = false) {
    const g = new THREE.CylinderGeometry(r, r, h, 24);
    if (!vertical) g.rotateX(Math.PI / 2);
    add(g, ink, x, y, z);
  }
  function finish(name, options = {}) {
    const material = options.isMaterial ? options : new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.56, metalness: 0.19, emissive: '#070503', ...options,
    });
    const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
    mesh.name = name;
    parent?.add(mesh);
    return mesh;
  }
  return { add, box, barrel, finish };
}

// A flexible lead driven by the same fraction as its moving end.
// Build the two poses just once. No rebuilding a tube per frame or eye.
export function lead(parent, name, start, end, radius, segments, middle = null) {
  const tube = path => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), segments, radius, 7, false);
  const g = tube(start), poses = [tube(end)];
  if (middle) poses.push(tube(middle));
  for (const k of ['position', 'normal']) g.morphAttributes[k] = poses.map(p => p.attributes[k]);
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#252221', roughness: 0.6 }));
  mesh.name = name;
  parent.add(mesh);
  return mesh;
}
