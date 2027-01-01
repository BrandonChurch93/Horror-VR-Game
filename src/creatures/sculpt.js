import * as THREE from 'three';
import { PLAY } from '../core/play.js';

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
let dermis;
export function skinMap() {
  if (dermis) return dermis;
  const n = 256, data = new Uint8ClampedArray(n * n * 4);
  const grain = new Float32Array(n*n);
  let seed = 731;
  for (let i=0; i<grain.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    grain[i] = seed / 2147483648 - 1;
  }
  const smooth = t => t*t*(3-2*t);
  function noise(u, v, size) {
    const a = Math.floor(u*size), b = Math.floor(v*size);
    const tx = smooth(u*size-a), ty = smooth(v*size-b);
    const l = a & (size-1), r = (a+1) & (size-1);
    const top = (b & (size-1))*n, bot = ((b+1) & (size-1))*n;
    return (1-ty)*((1-tx)*grain[l+top]+tx*grain[r+top])
      + ty*((1-tx)*grain[l+bot]+tx*grain[r+bot]);
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x=i/n, y=j/n, k=j*n+i;
    const fold = noise(x,y,8), fine = noise(x,y,32), pore = noise(x,y,128);
    const w = noise(x+.045*fold+.006*fine, y+.02*fine,4);
    const branch = noise(x+.013*fine,y+.009*fold,16);
    const vein = Math.max(0,1-21*Math.abs(w+.135*branch+.009*pore));
    const vessels = Math.max(0,1-10*Math.abs(branch+.10*fine))*Math.max(0,1-3*Math.abs(w));
    const flush = Math.max(0,.28-w) * (.68+.32*fine);
    const dots = Math.max(0, 5*(pore+.32*grain[k]-.67));
    const base = 202 + 28*fold + 19*fine + 13*pore + 13*grain[k] - 41*dots;
    const lines = 1.15*vein+.62*vessels;
    data.set([base-37*lines-16*flush,base-84*lines-47*flush,base-68*lines-35*flush,255],4*k);
  }
  const map = new THREE.DataTexture(new Uint8Array(data.buffer), n, n, THREE.RGBAFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  dermis = map;
  return dermis;
}

export function complexion() {
  const map = skinMap();
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, map, bumpMap: map, bumpScale: .0026, roughness: 1,
  });
  material.customProgramCacheKey = () => 'creature-skin-v2';
  material.onBeforeCompile = shader => {
    shader.uniforms.skinSky = PLAY.floor;
    shader.vertexShader = 'attribute float finish; varying float vFinish;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFinish = finish;');
    // A cold grazing reflection of the existing room fill. Neither the
    // inside of the jaws nor the film tier's unlit surfaces self-illuminate.
    shader.fragmentShader = 'uniform vec3 skinSky; varying float vFinish;\n' + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vFinish;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        float grazing = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
        reflectedLight.indirectDiffuse += skinSky * diffuseColor.rgb * (0.16 + 1.2 * grazing * grazing);`);
  };
  return material;
}

// Keep the pore map in the creature's own space. The dry ridges, wet
// membranes and clear corneas are still batched together on each joint.
export function hide(veinContrast=1) {
  const mat=complexion(), base=mat.onBeforeCompile;
  mat.bumpScale=.53;
  mat.customProgramCacheKey=()=>'hunter-dermis';
  mat.onBeforeCompile=shader=>{
    base(shader);
    shader.uniforms.veinContrast={value:veinContrast};
    shader.fragmentShader='uniform float veinContrast;\n'+shader.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 pores = texture2D(map, vMapUv*vec2(3.,4.) + vec2(.17,.42)).rgb;
        float flesh = smoothstep(.16,.26,vFinish);
        float capillary = max(0.,pores.r-pores.g);
        float mottling = pores.g + 1.42 * (1. - veinContrast) * capillary;
        diffuseColor.rgb *= mix(vec3(1.), vec3(.82,.91,.99) *
          clamp(.99 + (mottling-.76)*1.56, .25, 1.28), flesh);
        diffuseColor.gb *= 1. - veinContrast*capillary*flesh;
      `)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - .65*(pores.r-.76)*flesh, .115, .97);
      `)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(mix(nonPerturbedNormal,normal,flesh));
      `);
  };
  return mat;
}

// Interpolate in linear light. sculpt() copies the colour into its vertex
// buffer immediately, so rows can reuse the same scratch colour.
export function palette(...stops) {
  const colors=stops.map(([,c])=>new THREE.Color(c)), out=new THREE.Color();
  return t=>{
    let i=1;
    while(i<stops.length-1 && t>stops[i][0])i++;
    return out.copy(colors[i-1]).lerp(colors[i],THREE.MathUtils.smoothstep(t,stops[i-1][0],stops[i][0]));
  };
}

// Cardinal spline through authored cross sections [x,y,z,radius,depth?].
// Use three channels for a curve drawn on a surface [row,offset,width].
// 'plane' fixes their normal for a torso/skull; otherwise transport the
// previous section's width axis along the bend without a twist at the tip.
export function profile(path, row, channels = 5) {
  const i = Math.min(Math.floor(row), path.length - 2), t = row - i;
  const a = path[Math.max(i - 1, 0)], b = path[i], c = path[i + 1], d = path[Math.min(i + 2, path.length - 1)];
  const p = [];
  for (let j = 0; j < channels; j++) {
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
  function sweep(path, color, { sides = 10, steps = 2, rough = .4, plane, axis, shape, tiles = 1, startCap = true, endCap = true, sampleSurface = false } = {}) {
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
      const start = positions.length / 3, sheen = typeof rough === 'function' ? rough(t) : rough;
      for (let j = 0; j <= sides; j++) {
        const f = j === sides ? 0 : tau * j / sides, x = Math.cos(f), y = Math.sin(f);
        point.copy(at).addScaledVector(u, a * x).addScaledVector(v, b * y);
        // The last two arguments are read-only section axes. A groove can
        // follow the local surface even where the sweep bends away from Z.
        const tone = shape?.(point, x, y, t, f, u, v) ?? 1;
        vertex(point, typeof color === 'function' ? color(t, x, y) : color, tone, sheen, tiles * j / sides, offset * 4);
        if (i && j) {
          const k = start + j, p = k - sides - 1;
          index.push(p - 1, p, k, p - 1, k, k - 1);
        }
      }
      seams.push([start, start + sides]);
    }
    const lastRow = first + count * (sides + 1);
    for (let j = 1; j < sides - 1; j++) {
      if (startCap) index.push(first, first + j + 1, first + j);
      if (endCap) index.push(lastRow, lastRow + j, lastRow + j + 1);
    }
    if (!sampleSurface) return;
    // Attachment points use the same diagonal as the indexed triangles.
    // Interpolate the sculpted positions, not the original spline or an
    // ideal sphere: both eyes should see a line in the metal, not a wire.
    return (section, angle) => {
      const row = THREE.MathUtils.clamp(section * steps, 0, count);
      const col = THREE.MathUtils.euclideanModulo(angle / tau, 1) * sides;
      const i = Math.min(Math.floor(row), count - 1), j = Math.min(Math.floor(col), sides - 1);
      const u = col - j, v = row - i;
      const a = first + i * (sides + 1) + j, d = a + sides + 2;
      const third = u > v ? a + 1 : d - 1;
      return [0, 1, 2].map(k => positions[3*a+k] * (1 - Math.max(u,v))
        + positions[3*third+k] * Math.abs(u-v) + positions[3*d+k] * Math.min(u,v));
    };
  }
  function oval(x, y, z, w, h, d, color = white, rough = .42, sides = 12) {
    sweep([[x,y-h,z,0,0],[x,y-h*.73,z,w*.68,d*.68],[x,y,z,w,d],
      [x,y+h*.73,z,w*.68,d*.68],[x,y+h,z,0,0]], color, { sides, rough, plane: [0,1,0] });
  }
  function geometry() {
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
    return geo;
  }
  function build() {
    const mesh = new THREE.Mesh(geometry(), material);
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  return { sweep, oval, build, geometry };
}
