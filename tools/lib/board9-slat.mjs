// R600 (the lead's mail of 4:28 PM, Dec 22). A local comparison only, in memory: the Sculpture court's room file with board
// 10 of the crate's north wall not drawn (./board10-skip.mjs) AND board 9 with the crossrail nailed over it made a thin
// slat higher up: the board 1.742 to 1.790 m (it was 1.6015 to 1.7465), the rail 1.749 to 1.783 m (it was 1.639 to 1.729).
// Only the height (y) of the corners of those two planks is changed, in a COPY of the bytes. Nothing is written, built or
// baked; no z or x, UV, normal, material, index, accessor, transform, JSON or other mesh is altered.
//   node tools/lib/board9-slat.mjs public/rooms/sculpture.glb       prints the receipt; exits 1 on anything unexpected
//   import {slat} from './board9-slat.mjs'; const {bytes} = slat(fileBytes);      // hand `bytes` to the loader
// STATED by the lead and used as the two lines: rays from a standing head first met board 10 from 1.801 m up, rays from a
// leaning head met board 9 up to 1.703 m (heights at the wall). The slat must lie between them through its whole depth
// (z 38.200 to 38.242): it refuses if it does not.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {skipBoard10} from './board10-skip.mjs';

const PIN = {
  node: 'sculpture_boards',
  lines: {lean: 1.703, stand: 1.801},
  // [the plank's box now (2 mm to spare), how many triangles and corners it is, its y now, its y in the copy]
  board: {box: [[15.42, 1.5995, 38.22], [16.98, 1.7485, 38.244]], triangles: 16, corners: 32, from: [1.601526, 1.746474], to: [1.742, 1.790]},
  rail: {box: [[15.488, 1.637, 38.198], [16.912, 1.731, 38.224]], triangles: 10, corners: 20, from: [1.639, 1.729], to: [1.749, 1.783]},
  steepest: 1.0,            // a rising ray under the slat may climb this much per metre north and must still pass (the head is never so steep)
  after: '55bcfe6bc341b2dbabb6f3859715bc76a1fdc6a7d9e68d68c88029f9129bb56c',     // sha256 of the copy, MEASURED Dec 22
};
const sha = (b) => createHash('sha256').update(b).digest('hex');
const need = (ok, what) => { if (!ok) throw new Error('board9-slat: ' + what); };

export function slat(input) {
  const pin = PIN;
  const {bytes: base, report: r10} = skipBoard10(input);                 // refuses anything but the pinned room file
  need(sha(base) === '2720399c61b3ae97fe6c96ce6fdab2464ff9d14b3ee6ab8d52fc2988162167aa', 'the copy without board 10 is not the pinned one');
  const dv = new DataView(base.buffer, base.byteOffset, base.byteLength), jl = dv.getUint32(12, true), b0 = 20 + jl + 8;
  const J = JSON.parse(new TextDecoder().decode(base.subarray(20, 20 + jl)));
  const nd = J.nodes.filter((n) => n.name === pin.node); need(nd.length === 1, 'not one ' + pin.node);
  const pr = J.meshes[nd[0].mesh].primitives[0], aP = J.accessors[pr.attributes.POSITION], aI = J.accessors[pr.indices];
  const at = (a) => b0 + (J.bufferViews[a.bufferView].byteOffset ?? 0) + (a.byteOffset ?? 0);
  need(aP.componentType === 5126 && aI.componentType === 5123 && !J.bufferViews[aP.bufferView].byteStride, 'accessors not as board10-skip found them');
  const P = at(aP), I = at(aI), nT = aI.count / 3;
  const idx = (k) => dv.getUint16(I + 2 * k, true), pos = (i) => [0, 4, 8].map((o) => dv.getFloat32(P + 12 * i + o, true));
  const flat = (t) => idx(3 * t) === idx(3 * t + 1) && idx(3 * t) === idx(3 * t + 2);       // board 10's, already without area
  const part = (q, label) => {
    const inside = (p) => p.every((v, k) => v > q.box[0][k] && v < q.box[1][k]), tris = [];
    for (let t = 0; t < nT; t++) if (!flat(t) && [0, 1, 2].every((c) => inside(pos(idx(3 * t + c))))) tris.push(t);
    const set = new Set(tris), mine = new Set(tris.flatMap((t) => [0, 1, 2].map((c) => idx(3 * t + c))));
    for (let t = 0; t < nT; t++) if (!set.has(t)) need(![0, 1, 2].some((c) => mine.has(idx(3 * t + c))), label + ': triangle ' + t + ' shares a corner with it');
    const ys = [...new Set([...mine].map((i) => +pos(i)[1].toFixed(6)))].sort((a, b) => a - b), zs = [...mine].map((i) => pos(i)[2]), xs = [...mine].map((i) => pos(i)[0]);
    need((q.triangles === null || tris.length === q.triangles) && (q.corners === null || mine.size === q.corners) && tris.length > 0, label + ': ' + tris.length + ' triangles, ' + mine.size + ' corners');
    need(Math.abs(ys[0] - q.from[0]) < 1e-4 && Math.abs(ys.at(-1) - q.from[1]) < 1e-4, label + ': its height is ' + ys[0] + ' to ' + ys.at(-1));
    return {tris, mine, ys, x: [Math.min(...xs), Math.max(...xs)], z: [Math.min(...zs), Math.max(...zs)]};
  };
  const B = part(pin.board, 'board 9'), R = part(pin.rail, 'the crossrail');
  need(![...B.mine].some((i) => R.mine.has(i)) && !B.tris.some((t) => R.tris.includes(t)), 'the board and the rail share something');
  // will it work, through the whole depth? Rays rise to the north (z falls). Over the slat: a ray that is over the board's top
  // at its inner face is over everything further out if the rail's top is no higher. Under it: the ray must still be under
  // the board at the board's outer face and under the rail at the rail's outer face.
  const b = pin.board.to, r = pin.rail.to, L = pin.lines, zin = B.z[1], zmid = B.z[0], zout = R.z[0];
  need(Math.abs(R.z[1] - zmid) < 1e-4 && zout < zmid && zmid < zin, 'the rail does not lie snug on the board\'s outer face');
  need(b[0] <= r[0] && r[1] <= b[1] && b[0] < b[1] && r[0] < r[1], 'the rail does not lie within the board\'s height');
  need(L.lean < b[0] && b[1] < L.stand, 'the slat does not lie between the two lines at the inner face');
  const steepest = Math.min((b[0] - L.lean) / (zin - zmid), (r[0] - L.lean) / (zin - zout));
  need(steepest >= pin.steepest, 'a ray rising ' + pin.steepest + ' per metre from the lean line would meet the slat (' + steepest.toFixed(3) + ')');
  // nothing else of the room may lie where the slat goes (board 10 is not drawn; board 11 starts above)
  const room = [[[B.x[0], b[0], zmid], [B.x[1], b[1], zin]], [[R.x[0], r[0], zout], [R.x[1], r[1], zmid]]];      // the board's new place, the rail's
  for (const n of J.nodes) for (const p of J.meshes[n.mesh]?.primitives ?? []) {
    const a = J.accessors[p.attributes.POSITION], i = J.accessors[p.indices], w = i.componentType === 5123 ? 2 : 4, pa = at(a), ia = at(i);
    for (let t = 0; t < i.count / 3; t++) {
      const k = [0, 1, 2].map((c) => w === 2 ? dv.getUint16(ia + 2 * (3 * t + c), true) : dv.getUint32(ia + 4 * (3 * t + c), true));
      if (k[0] === k[1] && k[0] === k[2] || n.name === pin.node && (B.tris.includes(t) || R.tris.includes(t))) continue;
      const c = k.map((v) => [0, 4, 8].map((o) => dv.getFloat32(pa + 12 * v + o, true)));
      for (const [lo, hi] of room) need(![0, 1, 2].every((q) => Math.max(...c.map((v) => v[q])) > lo[q] + 1e-4 && Math.min(...c.map((v) => v[q])) < hi[q] - 1e-4), n.name + ' triangle ' + t + ' lies where the slat goes');
    }
  }
  // the change: a corner of the lower half goes with the lower face, of the upper half with the upper face (its bevel keeps its size)
  const out = base.slice(), ov = new DataView(out.buffer), moved = new Map();
  for (const [S, q] of [[B, pin.board], [R, pin.rail]]) {
    const mid = (S.ys[0] + S.ys.at(-1)) / 2;
    for (const i of S.mine) { const y = pos(i)[1], ny = y < mid ? y + (q.to[0] - S.ys[0]) : y + (q.to[1] - S.ys.at(-1)); ov.setFloat32(P + 12 * i + 4, ny, true); moved.set(P + 12 * i + 4, 1); }
  }
  let changed = 0;
  for (let i = 0; i < base.length; i++) if (base[i] !== out[i]) { need(moved.has(i - ((i - P) % 4)) && i >= P, 'a byte that is not a moved corner\'s height differs, at ' + i); changed++; }
  const after = (S) => { const ys = [...S.mine].map((i) => ov.getFloat32(P + 12 * i + 4, true)); return [Math.min(...ys), Math.max(...ys)]; };
  need(out.length === base.length && sha(out.subarray(0, b0)) === sha(base.subarray(0, b0)), 'the JSON or the header differs');
  const report = {input: r10.input, withoutBoard10: sha(base), node: pin.node,
    board9: {triangles: B.tris, corners: B.mine.size, x: B.x, z: B.z, heights: B.ys, after: after(B)},
    crossrail: {triangles: R.tris, corners: R.mine.size, x: R.x, z: R.z, heights: R.ys, after: after(R)},
    lines: L, clearOver: +(L.stand - b[1]).toFixed(4), clearUnder: +(b[0] - L.lean).toFixed(4), steepestUnder: +steepest.toFixed(4),
    cornersMoved: moved.size, bytesChangedByThisStep: changed, output: {bytes: out.length, sha256: sha(out)}};
  need(report.output.sha256 === pin.after, 'the copy is not the pinned copy');
  return {bytes: out, report};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { console.log('Board 9 and its rail as a slat, in memory', JSON.stringify(slat(readFileSync(process.argv[2])).report)); }
  catch (e) { console.error(String(e.message)); process.exit(1); }
}
