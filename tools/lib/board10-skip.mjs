// R600 (the lead's mail of 4:22 PM, Dec 22). A local comparison only, in memory: the Sculpture court's room file with ONE
// plank of the crate's north wall (board 10 of 19, 1.7695 to 1.9144 m up, in front of the eye of H14) not drawn.
// Nothing is written, built, baked or packaged; no vertex, material, UV, accessor, transform or other mesh is altered.
//   node tools/lib/board10-skip.mjs public/rooms/sculpture.glb          prints the receipt; exits 1 on anything unexpected
//   import {skipBoard10} from './board10-skip.mjs'; const {bytes} = skipBoard10(fileBytes);   // hand `bytes` to the loader
// How: the plank's 16 triangles are found by where they are (all three corners inside the plank's box of the recipe,
// pipeline/blender/room.py crate()). In a COPY of the file's bytes the second and third corner of each of them is set to
// its first: a triangle with no area, which draws nothing and which a ray cannot meet. The file's length, its JSON and
// every other byte stay as they are. It fails closed: wrong bytes, wrong hash, or any count off, and it throws.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const PIN = {
  bytes: 1950924, sha256: 'c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837',   // data/rooms.json at 5f2dfc41
  node: 'sculpture_boards',
  box: [[15.42, 1.7675, 38.22], [16.98, 1.9164, 38.244]],     // the plank: x 15.422 to 16.978, y 1.7695 to 1.9144, z 38.222 to 38.242, 2 mm to spare
  triangles: 16,
  after: '2720399c61b3ae97fe6c96ce6fdab2464ff9d14b3ee6ab8d52fc2988162167aa',   // sha256 of the copy, MEASURED Dec 22 (32 bytes differ)
};
const sha = (b) => createHash('sha256').update(b).digest('hex');
const need = (ok, what) => { if (!ok) throw new Error('board10-skip: ' + what); };

export function skipBoard10(input) {
  const pin = PIN;
  const src = new Uint8Array(input.buffer ?? input, input.byteOffset ?? 0, input.byteLength);
  need(src.length === pin.bytes && sha(src) === pin.sha256, 'not the pinned room file');
  const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
  need(dv.getUint32(0, true) === 0x46546c67 && dv.getUint32(4, true) === 2 && dv.getUint32(8, true) === src.length, 'not a glb, version 2');
  const jl = dv.getUint32(12, true); need(dv.getUint32(16, true) === 0x4e4f534a, 'no JSON first');
  const J = JSON.parse(new TextDecoder().decode(src.subarray(20, 20 + jl)));
  const b0 = 20 + jl + 8; need(dv.getUint32(20 + jl + 4, true) === 0x004e4942 && b0 + dv.getUint32(20 + jl, true) === src.length, 'no single BIN after it');
  need(!J.extensionsRequired && J.buffers.length === 1, 'an extension is required, or more than one buffer');
  const view = (i, type, comps) => {
    const a = J.accessors[i], v = J.bufferViews[a.bufferView];
    need(a.type === type && comps.includes(a.componentType) && !a.sparse && !v.byteStride && v.buffer === 0, 'accessor ' + i + ' is not as expected');
    return {at: b0 + (v.byteOffset ?? 0) + (a.byteOffset ?? 0), n: a.count, c: a.componentType};
  };
  const inside = (p) => p.every((q, k) => q > pin.box[0][k] && q < pin.box[1][k]);
  let picked = null, other = 0; const all = {};
  for (const nd of J.nodes) {
    if (nd.mesh === undefined) continue;
    need(!nd.translation && !nd.rotation && !nd.scale && !nd.matrix, 'a node is moved');
    for (const pr of J.meshes[nd.mesh].primitives) {
      need((pr.mode ?? 4) === 4 && pr.indices !== undefined, 'not indexed triangles');
      const P = view(pr.attributes.POSITION, 'VEC3', [5126]), I = view(pr.indices, 'SCALAR', [5123, 5125]), w = I.c === 5123 ? 2 : 4;
      const idx = (k) => w === 2 ? dv.getUint16(I.at + 2 * k, true) : dv.getUint32(I.at + 4 * k, true);
      const pos = (i) => [0, 4, 8].map((o) => dv.getFloat32(P.at + 12 * i + o, true));
      const tris = [];
      for (let t = 0; t < I.n / 3; t++) if ([0, 1, 2].every((c) => inside(pos(idx(3 * t + c))))) tris.push(t);
      all[nd.name] = I.n / 3;
      if (nd.name === pin.node) { need(!picked && J.meshes[nd.mesh].primitives.length === 1, 'the boards are not one primitive'); picked = {P, I, w, idx, pos, tris}; }
      else other += tris.length;
    }
  }
  need(picked && picked.tris.length === pin.triangles && other === 0, 'the plank is not ' + pin.triangles + ' triangles of ' + pin.node + ' alone');
  const {I, w, idx, pos, tris} = picked, set = new Set(tris), mine = new Set(tris.flatMap((t) => [0, 1, 2].map((c) => idx(3 * t + c))));
  // isolation: no triangle that stays uses a corner of the plank, so the plank is an island of its own
  for (let t = 0; t < I.n / 3; t++) if (!set.has(t)) need(![0, 1, 2].some((c) => mine.has(idx(3 * t + c))), 'triangle ' + t + ' shares a corner with the plank');
  const pts = [...mine].map(pos), span = [0, 1, 2].map((k) => [Math.min(...pts.map((p) => p[k])), Math.max(...pts.map((p) => p[k]))]);
  const out = src.slice(), ov = new DataView(out.buffer);
  for (const t of tris) for (const c of [1, 2]) w === 2 ? ov.setUint16(I.at + w * (3 * t + c), idx(3 * t), true) : ov.setUint32(I.at + w * (3 * t + c), idx(3 * t), true);
  // proof of isolation in the bytes: same length, and every byte that differs lies in the second or third corner of a picked triangle
  let changed = 0;
  for (let i = 0; i < src.length; i++) if (src[i] !== out[i]) {
    const k = Math.floor((i - I.at) / w), t = Math.floor(k / 3);
    need(i >= I.at && i < I.at + w * I.n && set.has(t) && k % 3 !== 0, 'a byte outside the plank\'s triangles differs, at ' + i);
    changed++;
  }
  need(out.length === src.length && sha(out.subarray(0, b0)) === sha(src.subarray(0, b0)) && sha(src) === pin.sha256, 'the JSON or the header differs, or the input was touched');
  const report = {input: {bytes: src.length, sha256: pin.sha256}, node: pin.node, indexBytes: w, trianglesBefore: I.n / 3, drawnAfter: I.n / 3 - tris.length,
    skipped: tris, corners: mine.size, plank: {x: span[0], y: span[1], z: span[2]}, bytesChanged: changed, otherMeshes: all, output: {bytes: out.length, sha256: sha(out)}};
  need(report.output.sha256 === pin.after, 'the copy is not the pinned copy');
  return {bytes: out, report};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const {report} = skipBoard10(readFileSync(process.argv[2]));
    console.log('Board 10 skipped in memory', JSON.stringify(report));
  } catch (e) { console.error(String(e.message)); process.exit(1); }
}
