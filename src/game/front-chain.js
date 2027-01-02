import * as THREE from 'three';
import rules from '../../config/rules.json' with { type: 'json' };
import forged from '../../data/front-chain.json' with { type: 'json' };
import { floorLit } from '../core/play.js';
import { N } from '../audio/numbers.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const unit = t => clamp(t, 0, 1);
const flat = Math.PI / 2, heel = 1.02;
// Share the heavy hit's scheduled instant even when the game is muted.
const duration = rules.stage.dawn.doors, hit = (N.dawn.chainAt + N.dawn.chainRun) / duration;
const released = .30, settled = hit + .51 / duration;
function skip(t) {
  const u = unit(t);
  return 4 * u * (1 - u);
}

// Soft contact on the tile, in one draw, only while the chain is down.
// Give each piece its own footprint so there's no dark stripe in mid-air.
function contacts(root, pieces) {
  const count = 16, points = pieces.length * (count + 1);
  const pos = new THREE.BufferAttribute(new Float32Array(3 * points), 3);
  const ink = new THREE.BufferAttribute(new Float32Array(4 * points), 4);
  const faces = [], circle = [];
  for (let k = 0; k < count; k++) {
    const a = k * 2 * Math.PI / count;
    circle.push([Math.cos(a), Math.sin(a)]);
  }
  for (let i = 0; i < points; i += count + 1)
    for (let k = 0; k < count; k++) faces.push(i, i + 1 + (k + 1) % count, i + 1 + k);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', pos).setAttribute('color', ink).setIndex(faces);
  const shade = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    transparent: true, depthWrite: false, vertexColors: true, fog: false,
  }));
  shade.name = 'Chain contact on tile';
  shade.frustumCulled = false;
  root.add(shade);
  const p = new THREE.Vector3(), axis = new THREE.Vector3();
  return chain => {
    shade.visible = chain.position.y < .5;
    if (!shade.visible) return;
    chain.updateMatrix();
    let i = 0;
    for (const part of pieces) {
      const lock = part === pieces.at(-1);
      p.copy(part.centre).applyMatrix4(part.pose).applyMatrix4(chain.matrix);
      axis.set(1, 0, 0).transformDirection(part.pose).transformDirection(chain.matrix);
      const strength = 1 - smoothstep(p.y, .055, .24);
      const z = p.z - .026, w = lock ? .186 : .162, d = lock ? .168 : .09;
      pos.setXYZ(i, p.x, .002, z);
      ink.setXYZW(i++, .012, .006, .004, strength * (lock ? .93 : .69));
      for (const [u, v] of circle) {
        pos.setXYZ(i++, p.x + axis.x*w*u - axis.z*d*v, .002, z + axis.z*w*u + axis.x*d*v);
      }
    }
    pos.needsUpdate = ink.needsUpdate = true;
  };
}

// Keep all the ironwork in one indexed mesh. Only the eight outer links
// move relative to the lock. Rotate each about the point shared with its
// neighbour, working out from the middle, never stretching the metal.
export function buildFrontChain(root) {
  const g = new THREE.BufferGeometry(), ink = new THREE.Color();
  const rgb = new Float32Array(forged.colour.length * 3);
  forged.colour.forEach((hex, i) => ink.set(hex).toArray(rgb, i * 3));
  g.setAttribute('position', new THREE.Float32BufferAttribute(forged.xyz.map(v => v / forged.units), 3));
  g.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  g.setIndex(forged.triangles);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, floorLit(new THREE.MeshStandardMaterial({
    vertexColors: true, metalness: .39, roughness: .32,
  })));
  mesh.name = 'front door chain';
  root.add(mesh);
  const { position, normal } = g.attributes;
  const rest = position.clone(), normals = normal.clone();
  const pieces = forged.pieces.map(({ first, x, y }, i) => ({
    first, end: forged.pieces[i + 1]?.first ?? position.count,
    centre: new THREE.Vector3(x / forged.units, y / forged.units, 0),
    pose: new THREE.Matrix4(),
  }));
  const lock = pieces.at(-1), middle = (pieces.length - 2) / 2;
  const shade = contacts(root, pieces);
  const pin = new THREE.Vector3(), p = new THREE.Vector3(), bend = new THREE.Matrix4();

  // Roll on the actual bevel, not the centre of the case or a fixed
  // bounding box. The heel stays planted while the flat back slaps down.
  function support(angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    let height = 0;
    for (let i = lock.first; i < lock.end; i++)
      height = Math.max(height, rest.getZ(i) * s - rest.getY(i) * c);
    return height;
  }
  const seat = support(heel);
  function swing(side, j, fall, age) {
    const link = pieces[middle + side * j], prev = pieces[middle + side * (j - 1)];
    const land = .106 + .052 * j + (side > 0 ? .028 : 0);
    const lift = (.18 + .057 * j) * fall * (1 - unit(age / land) ** 2)
      + (.07 + .029 * j) * skip((age - land) / (.10 + .016 * j));
    const curl = (.27 * j - .06) * (side > 0 ? .67 : 1) * smoothstep(age, -.06, land + .09);
    pin.lerpVectors(prev.centre, link.centre, .5);
    const m = link.pose.makeRotationZ(-side * curl).multiply(bend.makeRotationY(side * lift));
    // Attach the two transformed copies of the pivot.
    p.copy(pin).applyMatrix4(m);
    m.setPosition(pin.applyMatrix4(prev.pose).sub(p));
    for (let i = link.first; i < link.end; i++) {
      p.fromBufferAttribute(rest, i).applyMatrix4(m).toArray(position.array, 3 * i);
      p.fromBufferAttribute(normals, i).transformDirection(m).toArray(normal.array, 3 * i);
    }
  }
  // While the pins withdraw or the last door swings out, leave the
  // vertex buffers alone. A seek back to zero restores the hanging pose.
  let last;
  return progress => {
    const t = clamp(progress, released, settled);
    if (t === last) return;
    last = t;
    const fall = unit((t - released) / (hit - released)) ** 2, age = (t - hit) * duration;
    const rock = unit(age / .12);
    const roll = age < 0 ? heel * fall : lerp(heel, flat, rock * (.65 + .35 * rock))
      - .074 * skip((age - .12) / .112) - .018 * skip((age - .232) / .066);
    const slide = 1 - (1 - unit(age / .38)) ** 2;
    mesh.rotation.set(roll, .093 * slide, 0, 'YXZ');
    mesh.position.set(-.046 * slide, age < 0 ? lerp(1.15, seat, fall) : support(roll),
      -.32 - forged.travel * fall - .135 * slide);
    for (let j = 1; j <= middle; j++) {
      swing(-1, j, fall, age);
      swing(1, j, fall, age);
    }
    position.needsUpdate = normal.needsUpdate = true;
    g.computeBoundingSphere();
    shade(mesh);
  };
}
