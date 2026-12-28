import * as THREE from 'three';

// Geometry in a joint's own space. All the sections on a joint share an
// indexed mesh; a row of teeth, for example, doesn't cost a draw per tooth.
const tau = Math.PI * 2;
const V = THREE.Vector3;
const white = new THREE.Color(0xffffff);
const tones = new Map();
function tint(hex) {
  if (!tones.has(hex)) tones.set(hex, new THREE.Color(hex));
  return tones.get(hex);
}
export function pivot(parent, name, x = 0, y = 0, z = 0) {
  const p = new THREE.Group();
  p.name = name;
  p.position.set(x, y, z);
  parent.add(p);
  return p;
}

// Tileable marbling and pore relief in the skin. Sample in rest UVs so
// that the markings travel with each moving part, not with the camera.
function skinMap() {
  const n = 128, data = new Uint8Array(n * n * 4);
  const wave = (x, y) => .5 * Math.sin(x * 3 - y * 2 + Math.sin(6 * y))
    + .3 * Math.cos(7 * y + Math.sin(4 * x + y)) + .2 * Math.sin(11 * x + 6 * y);
  let seed = 731;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * tau / n, y = j * tau / n;
    const w = wave(x, y), detail = wave(x * 4 + w, 3 * y);
    const line = Math.pow(Math.max(0, 1 - 5 * Math.abs(w + detail * .16)), 3);
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = 222 + 14 * w + 8 * detail + 20 * (seed / 4294967296 - .5);
    data.set([v - line * 22, v - line * 56 - 9 * Math.abs(detail), v - line * 39, 255], 4 * (i + j * n));
  }
  const map = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

export function complexion() {
  const map = skinMap();
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, map, bumpMap: map, bumpScale: .0017, roughness: 1,
  });
  material.customProgramCacheKey = () => 'creature-skin-v1';
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float finish; varying float vFinish;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFinish = finish;');
    shader.fragmentShader = 'varying float vFinish;\n' + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vFinish;');
  };
  return material;
}

// Cardinal spline through authored cross sections [x,y,z,radius,depth?].
// 'plane' fixes their normal for a torso/skull; otherwise transport the
// previous section's width axis along the bend without a twist at the tip.
function profile(path, row) {
  const i = Math.min(Math.floor(row), path.length - 2), t = row - i;
  const a = path[Math.max(i - 1, 0)], b = path[i], c = path[i + 1], d = path[Math.min(i + 2, path.length - 1)];
  const p = [];
  for (let j = 0; j < 5; j++) {
    const lo = b[j] ?? b[3], hi = c[j] ?? c[3];
    const m = (hi - (a[j] ?? a[3])) / 2, n = ((d[j] ?? d[3]) - lo) / 2;
    p.push(lo + t * (m + t * (3 * (hi - lo) - 2 * m - n + t * (2 * (lo - hi) + m + n))));
  }
  return p;
}

export function sculpt(parent, material, name) {
  const positions = [], colors = [], finish = [], uv = [], index = [], seams = [];
  function vertex(point, color, tone, rough, u, v) {
    const c = typeof color === 'object' ? color : tint(color);
    positions.push(point.x, point.y, point.z);
    colors.push(c.r * tone, c.g * tone, c.b * tone);
    finish.push(rough);
    uv.push(u, v);
  }
  function sweep(path, color, { sides = 10, steps = 2, rough = .4, plane, axis, shape, tiles = 1 } = {}) {
    const count = (path.length - 1) * steps;
    const u = new V(...(axis ?? [1, 0, 0])), v = new V(), point = new V();
    const n = new V(), at = new V(), last = new V();
    let offset = 0;
    const first = positions.length / 3;
    for (let i = 0; i <= count; i++) {
      const row = i / steps, t = i / count, section = profile(path, row);
      const a = Math.max(.00008, section[3]), b = Math.max(.00008, section[4]);
      at.fromArray(section);
      if (i) offset += last.distanceTo(at);
      last.copy(at);
      if (plane) n.fromArray(plane);
      else n.fromArray(profile(path, Math.min(count / steps, row + .002)))
        .sub(point.fromArray(profile(path, Math.max(0, row - .002)))).normalize();
      u.addScaledVector(n, -u.dot(n));
      if (u.lengthSq() < 1e-6) u.set(0, 0, 1).cross(n);
      u.normalize();
      v.crossVectors(n, u);
      const start = positions.length / 3;
      for (let j = 0; j <= sides; j++) {
        const f = j === sides ? 0 : tau * j / sides, x = Math.cos(f), y = Math.sin(f);
        point.copy(at).addScaledVector(u, a * x).addScaledVector(v, b * y);
        const tone = shape?.(point, x, y, t, f) ?? 1;
        vertex(point, typeof color === 'function' ? color(t, x, y) : color, tone, rough, tiles * j / sides, offset * 4);
        if (i && j) {
          const k = start + j, p = k - sides - 1;
          index.push(p - 1, p, k, p - 1, k, k - 1);
        }
      }
      seams.push([start, start + sides]);
    }
    const lastRow = first + count * (sides + 1);
    for (let j = 1; j < sides - 1; j++) {
      index.push(first, first + j + 1, first + j, lastRow, lastRow + j, lastRow + j + 1);
    }
  }
  function oval(x, y, z, w, h, d, color = white, rough = .42, sides = 12) {
    sweep([[x,y-h,z,0,0],[x,y-h*.73,z,w*.68,d*.68],[x,y,z,w,d],
      [x,y+h*.73,z,w*.68,d*.68],[x,y+h,z,0,0]], color, { sides, rough, plane: [0,1,0] });
  }
  function build() {
    const geo = new THREE.BufferGeometry();
    for (const [key, values, size] of [['position',positions,3],['color',colors,3],['finish',finish,1],['uv',uv,2]])
      geo.setAttribute(key, new THREE.Float32BufferAttribute(values, size));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const normals = geo.attributes.normal, a = new V(), b = new V();
    for (const [i, j] of seams) {
      a.fromBufferAttribute(normals, i).add(b.fromBufferAttribute(normals, j)).normalize();
      normals.setXYZ(i, a.x, a.y, a.z);
      normals.setXYZ(j, a.x, a.y, a.z);
    }
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  return { sweep, oval, build };
}
