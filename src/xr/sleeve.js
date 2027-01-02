import * as THREE from 'three';
import { sleeveCloth } from '../world/hands.js';

// Cross sections from inside the cotton glove to the shoulder. The first
// column is metres behind the wrist for the fixed cuff (negative), then a
// fraction along wrist–elbow (0–1) or elbow–shoulder (1–2). Radii and fold
// depth in mm, followed by the amount of light left in the crease.
const rings = [
  [-.038, 18, 26, 0, .32], [-.036, 27, 37, 0, .52], [-.033, 30, 39, 0, 1],
  [-.029, 30, 39, 0, .85], [-.027, 29, 38, 0, .56], [-.024, 30, 39, 0, .84],
  [-.010, 31, 40, 0, .96], [-.008, 32, 41, 0, 1.1], [-.005, 32, 41, 0, 1.1],
  [0, 31, 40, 0, .43], [.043, 38, 45, 1, .83], [.085, 42, 47, 2, 1.08],
  [.14, 39, 45, 2, .66], [.22, 46, 49, 3, 1], [.29, 44, 47, 3, .69],
  [.41, 48, 53, 2, 1.05], [.57, 51, 55, 2, .91], [.72, 55, 57, 3, .94],
  [.81, 52, 54, 3, .62], [.9, 58, 60, 4, .92], [1, 59, 61, 3, .85],
  [1.13, 58, 62, 4, .68], [1.28, 64, 67, 3, .8], [1.65, 72, 74, 2, .64],
  [1.84, 72, 75, 1, .51], [1.95, 57, 59, 0, .38], [2, 26, 28, 0, .26],
];
const sides = 20, stride = sides + 1, count = rings.length * stride;
const wrist = new THREE.Vector3(0, -.002, .12), axis = new THREE.Vector3(0, 0, 1);
const curve = x => Math.sign(x) * Math.abs(x) ** (2 / 2.4);   // pipeline/blender/hands.py

function cut() {
  const geometry = new THREE.BufferGeometry(), faces = [], cloth = [], colours = [], uv = [];
  for (let j = 0; j < rings.length; j++) {
    const [u, rx, ry, depth, light] = rings[j];
    for (let i = 0; i <= sides; i++) {
      const a = (i % sides) * Math.PI * 2 / sides;
      // A split UV seam, a narrow sewn welt, then diagonal, uneven folds.
      const welt = i === 0 || i === sides;
      const fold = depth * (.62 * Math.sin(3 * a + 5 * u) + .38 * Math.sin(5 * a - 7 * u));
      const r = fold + (welt && u > 0 ? 1.4 : 0);
      cloth.push(curve(Math.cos(a)) * (rx + r) / 1000, curve(Math.sin(a)) * (ry + r) / 1000,
        depth * .002 * Math.sin(a + u * 4));
      const v = light * (welt ? .65 : 1) * (1 + fold * .05);
      if (u === -.008 || u === -.005) colours.push(.52 * v, .36 * v, .17 * v);
      else colours.push(.105 * v, .16 * v, .225 * v);
      uv.push(i * 6 / sides, (u < 0 ? u : u * .29) / .05);
      const k = j * stride + i;
      if (i < sides && j) faces.push(k - stride, k - stride + 1, k, k, k - stride + 1, k + 1);
    }
  }
  const end = count - stride;
  for (let i = 1; i < sides - 1; i++) faces.push(end, end + i, end + i + 1);
  geometry.setIndex(faces);
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  for (const name of ['position', 'normal']) geometry.setAttribute(name,
    new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
  return { geometry, cloth };
}

// One visual mesh per sleeve. Work in the fitted glove's frame so a pinch,
// a rail grip or the lamp offset cannot pull the wrist away from the cloth.
export function makeSleeve(controller, glove, side) {
  const { geometry, cloth } = cut(), { position, normal } = geometry.attributes;
  const mesh = new THREE.Mesh(geometry, sleeveCloth(glove));
  mesh.name = 'uniform sleeve';
  mesh.frustumCulled = mesh.matrixAutoUpdate = mesh.visible = false;
  mesh.receiveShadow = true;
  mesh.onBeforeRender = glove.mesh.onBeforeRender;
  controller.add(mesh);
  const toRig = new THREE.Matrix4(), inverse = new THREE.Matrix4();
  const across = new THREE.Vector3(), elbow = new THREE.Vector3(), shoulder = new THREE.Vector3();
  const centre = new THREE.Vector3(), fore = new THREE.Vector3(), upper = new THREE.Vector3();
  const radial = new THREE.Vector3();
  const point = new THREE.Vector3(), along = new THREE.Vector3(), turn = new THREE.Quaternion();
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  return function fit(head, floor) {
    mesh.visible = !!head && controller.visible;
    if (!mesh.visible) return;
    controller.updateMatrix();
    glove.group.updateMatrix();
    mesh.matrix.copy(glove.group.matrix);
    mesh.matrixWorldNeedsUpdate = true;
    toRig.multiplyMatrices(controller.matrix, mesh.matrix);
    inverse.copy(toRig).invert();

    // Only the head and hands are tracked. Let the elbow drop and swing
    // out as the arm folds. Swapping hands mirrors the shoulder as well.
    across.set(1, 0, 0).applyQuaternion(head.q);
    across.y = 0;
    across.normalize();
    const s = side * controller.scale.x;
    shoulder.set(head.x + .19 * s * across.x - .10 * across.z, head.y - .22,
      head.z + .19 * s * across.z + .10 * across.x);
    elbow.copy(wrist).applyMatrix4(toRig);
    const bend = Math.sqrt(Math.max(0, .30 ** 2 - elbow.distanceToSquared(shoulder) / 4));
    elbow.lerp(shoulder, .47).addScaledVector(across, s * (.055 + .32 * bend));
    elbow.y -= .10 + .8 * bend;
    if (floor !== null) {
      elbow.y = Math.max(elbow.y, floor + .066);
      shoulder.y = Math.max(shoulder.y, floor + .082);
    }
    elbow.applyMatrix4(inverse);
    shoulder.applyMatrix4(inverse);
    // The glove can point across the forearm when turning a key. Bending
    // just the rings on a straight centreline folds their inner edges back
    // through the cuff. Run a round bend out of the cuff along +Z, then
    // the tangent from that circle to the elbow, all in glove space.
    fore.subVectors(elbow, wrist);
    radial.set(fore.x, fore.y, 0);
    const width = radial.length(), reach = fore.length();
    // Leave room for the straight section even on a tucked arm. Behind
    // the wrist, keep the circle's diameter inside the lateral reach.
    const radius = Math.min(.075, .4 * (fore.z < 0 ? width : reach));
    const run = Math.sqrt(reach * reach - 2 * radius * width);
    const sweep = width ? 2 * Math.atan2(width, fore.z + run) : 0;
    const arc = radius * sweep, length = arc + run;
    if (width) {
      radial.divideScalar(width);
      fore.copy(radial).multiplyScalar(Math.sin(sweep));
      fore.z = Math.cos(sweep);
    } else fore.normalize();
    upper.subVectors(shoulder, elbow).normalize();
    const e = toRig.elements;
    for (let j = 0; j < rings.length; j++) {
      const u = rings[j][0];
      if (u <= 0) {
        centre.copy(wrist).addScaledVector(axis, u);
        turn.identity();
      } else if (u * length < arc) {
        const angle = u * length / radius, sin = Math.sin(angle), cos = Math.cos(angle);
        centre.copy(wrist).addScaledVector(radial, radius * (1 - cos));
        centre.z += radius * sin;
        along.copy(radial).multiplyScalar(sin);
        along.z = cos;
        turn.setFromUnitVectors(axis, along);
      } else {
        if (u <= 1) centre.copy(elbow).addScaledVector(fore, (u - 1) * length);
        else centre.lerpVectors(elbow, shoulder, u - 1);
        along.lerpVectors(fore, upper, THREE.MathUtils.smoothstep(u, .78, 1.28)).normalize();
        turn.setFromUnitVectors(axis, along);
      }
      for (let i = j * stride; i < (j + 1) * stride; i++) {
        point.fromArray(cloth, i * 3).applyQuaternion(turn).add(centre);
        // Compress the underside against the floor in low hiding places.
        // Never move the controller or feed the cloth back into rest().
        if (floor !== null) {
          const lift = floor - (point.x * e[1] + point.y * e[5] + point.z * e[9] + e[13]);
          if (lift > 0) { point.x += lift * e[1]; point.y += lift * e[5]; point.z += lift * e[9]; }
        }
        position.setXYZ(i, point.x, point.y, point.z);
      }
    }
    // Centred differences wrap the UV seam; reuse scratch vectors per frame.
    for (let j = 0; j < rings.length; j++) for (let i = 0; i <= sides; i++) {
      const k = j * stride + i;
      a.fromBufferAttribute(position, k + (i === sides ? 1 - sides : 1))
        .sub(b.fromBufferAttribute(position, k + (i === 0 ? sides - 1 : -1)));
      point.fromBufferAttribute(position, j < rings.length - 1 ? k + stride : k)
        .sub(b.fromBufferAttribute(position, j ? k - stride : k));
      a.cross(point).normalize();
      if (!a.lengthSq()) a.set(-e[1], -e[5], -e[9]);
      normal.setXYZ(k, a.x, a.y, a.z);
    }
    position.needsUpdate = normal.needsUpdate = true;
  };
}
