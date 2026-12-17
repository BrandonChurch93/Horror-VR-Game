// R418: check the actual exported discs, not the number of triangles in each prop.
// node tools/lib/control-end-check.mjs [path/to/props] [--with-wheel]
// The wheel is required only for a tree that supplies it. This is not a visibility test.
import {readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// Expected dimensions in the local space of the loose prop, in metres. Keep these
// independent of the exporter. See pipeline/blender/rooms/{workshop,plant,paintings,storage}.py.
const angle = 50 * Math.PI / 180;
const bar = [0.36 * Math.sin(angle), 0.36 * Math.cos(angle)];
const ends = [
  ['climate_reset', 'button', [0, 0, .03], 2, 1, .03, 12],
  ['climate_dial', 'dial', [0, 0, .03], 2, 1, .035, 14],
  ['window_latch', 'pin', [0, 0, .018], 2, 1, .011, 10],
  ['window_latch', 'knob', [-.055, 0, .028], 2, 1, .006, 8],
];
for (const sign of [-1, 1]) {
  ends.push(['breaker_lever', 'pivot', [sign * .04, 0, 0], 0, sign, .03, 12]);
  ends.push(['breaker_lever', 'handle', [sign * .07, ...bar], 0, sign, .018, 10]);
  ends.push(['valve_wheel', 'hub', [0, 0, sign < 0 ? -.02 : .014], 2, sign, .026, 10]);
}

// Coincident positions at UV or normal seams belong to the same edge. The shell
// rim must be shared by the disc. Every internal edge must cancel exactly once.
function disc(mesh, [prop, part, centre, axis, sign, r, sides]) {
  const eps = 1e-6, c = new Vector3(...centre);
  const {index, attributes: {position, normal}} = mesh.geometry;
  assert(index && normal && position && index.count % 3 === 0);
  const vertices = [], rim = new Set(), edges = new Map(), wall = new Set();
  const ids = [], ns = [], u = (axis + 1) % 3, v = (axis + 2) % 3;
  for (let i = 0; i < position.count; i++) {
    const p = new Vector3().fromBufferAttribute(position, i).sub(c);
    if (Math.abs(p.getComponent(axis)) > eps || p.length() > r + eps) { ids.push(-1); continue; }
    let j = vertices.findIndex(q => p.distanceTo(q) < eps);
    if (j < 0) j = vertices.push(p) - 1;
    ids.push(j);
    if (Math.abs(p.length() - r) < eps) rim.add(j);
    ns[i] = normal.getComponent(i, axis) * sign;
  }
  const key = (a, b) => a < b ? a + ':' + b : b + ':' + a;
  let area = 0, count = 0, reversed = 0, wrongNormals = 0;
  for (let k = 0; k < index.count; k += 3) {
    const idx = [0, 1, 2].map(i => index.getX(k + i));
    const tri = idx.map(i => ids[i]), plane = !tri.includes(-1);
    for (let j = 0; j < 3; j++) {
      const a = tri[j], b = tri[(j + 1) % 3], edge = key(a, b);
      if (plane) {
        if (!edges.has(edge)) edges.set(edge, []);
        edges.get(edge).push(a < b ? 1 : -1);
      } else if (rim.has(a) && rim.has(b)) wall.add(edge);
    }
    if (!plane) continue;
    const [a, b, d] = tri.map(i => vertices[i]);
    const piece = b.clone().sub(a).cross(d.clone().sub(a)).getComponent(axis) * sign / 2;
    if (!(piece > eps * eps)) reversed++;
    if (idx.some(i => !(ns[i] > .999))) wrongNormals++;
    area += piece; count++;
  }
  const theta = i => Math.atan2(vertices[i].getComponent(v), vertices[i].getComponent(u));
  const ring = [...rim].sort((a, b) => theta(a) - theta(b));
  const boundary = new Set(ring.map((a, i) => key(a, ring[(i + 1) % ring.length])));
  const outline = ring.length === sides && ring.every((a, i) =>
    Math.abs(vertices[a].distanceTo(vertices[ring[(i + 1) % sides]]) - 2 * r * Math.sin(Math.PI / sides)) < eps);
  const joined = [...boundary].filter(e => wall.has(e) && edges.get(e)?.length === 1).length;
  const badInterior = [...edges].filter(([e, dirs]) => !boundary.has(e) &&
    (dirs.length !== 2 || dirs[0] + dirs[1] !== 0)).length;
  const target = sides * r * r * Math.sin(2 * Math.PI / sides) / 2;
  const ok = outline && joined === sides && !badInterior && !reversed && !wrongNormals &&
    Math.abs(area / target - 1) < 1e-5;
  return {prop, part, centre, axis: 'xyz'[axis], sign, radius: r, sides, rim: ring.length, outline,
    joined, badInterior, triangles: count, reversed, wrongNormals, area, target, ok};
}

export async function checkEnds(read, withWheel = false) {
  const rows = [], files = {};
  for (const prop of new Set(ends.map(e => e[0]))) {
    if (!withWheel && prop === 'valve_wheel') continue;
    const bytes = read(prop + '.glb');
    const manifest = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
    assert.equal(manifest.buffers.length, 1);
    assert(!manifest.buffers[0].uri && !manifest.images && !manifest.extensionsUsed);
    const {scene} = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '');
    scene.updateMatrixWorld();
    const [mesh] = scene.children;
    assert(scene.children.length === 1 && mesh.isMesh && !mesh.children.length && mesh.matrixWorld.clone().identity().equals(mesh.matrixWorld), prop);
    files[prop] = {sha256: createHash('sha256').update(bytes).digest('hex'), triangles: mesh.geometry.index.count / 3};
    for (const end of ends.filter(e => e[0] === prop)) rows.push(disc(mesh, end));
  }
  return {files, rows, pass: rows.every(r => r.ok)};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), paths = args.filter(a => a !== '--with-wheel');
  assert(paths.length <= 1);
  const result = await checkEnds(f => readFileSync(join(paths[0] ?? 'public/props', f)), args.includes('--with-wheel'));
  console.log(JSON.stringify(result, null, 2));
  if (!result.pass) process.exitCode = 1;
}
