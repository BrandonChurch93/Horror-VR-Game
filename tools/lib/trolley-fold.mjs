// Job 461 (the lead's mail of 6:43 PM, Dec 22 2026). ONE trial, in memory only: a handhold fold of the dust sheet on the
// south face of the Corridor's trolley (H9), with its ridge through the hand's place [32.3, 0.8, 10.95].
//   import { fold } from './trolley-fold.mjs';  const out = fold(bytesOfCorridorGlb);   // a new Uint8Array; the source is left
//   node trolley-fold.mjs <path to public/rooms/corridor.glb>                          // reads, checks, prints; writes nothing
// It refuses (throws) on any file but sha256 dea3a729…f8e5, and when the block is not where it was measured.
// To undo: do not call it. Nothing is written by this file.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const SOURCE = 'dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5';
export const NODE = 'corridor_trolley__plaster';
export const GRIP = [32.3, 0.8, 10.95];
// the fold: a pleat pinched out of the south face (z 10.9). half its width at the face, how far its ridge stands out, its foot and top (m)
export const FOLD = { half: 0.07, out: 0.05, y0: 0.62, y1: 0.98 };
const BLOCK = { min: [31.6, 0, 10.2], max: [33.0, 1.4, 10.9], verts: 20, tris: 10 };
const sha = (b) => createHash('sha256').update(b).digest('hex');
const near = (a, b, e = 1e-5) => Math.abs(a - b) <= e;

function open(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (dv.getUint32(0, true) !== 0x46546c67 || dv.getUint32(4, true) !== 2 || dv.getUint32(8, true) !== bytes.length) throw new Error('not one whole GLB 2 file');
  const jl = dv.getUint32(12, true);
  if (dv.getUint32(16, true) !== 0x4e4f534a) throw new Error('first chunk is not JSON');
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + jl)));
  const bl = dv.getUint32(20 + jl, true);
  if (dv.getUint32(24 + jl, true) !== 0x004e4942 || 28 + jl + bl !== bytes.length) throw new Error('second chunk is not the one BIN chunk');
  return { json, bin: bytes.subarray(28 + jl, 28 + jl + bl) };
}
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3 };
function data(g, bin, i) {                       // an accessor's own bytes
  const a = g.accessors[i], v = g.bufferViews[a.bufferView];
  if (v.byteStride !== undefined || a.sparse) throw new Error('an accessor that is not plain');
  const w = a.componentType === 5126 ? 4 : a.componentType === 5123 ? 2 : a.componentType === 5125 ? 4 : 0;
  if (!w) throw new Error('an accessor of a kind not expected');
  const at = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
  return bin.subarray(at, at + a.count * SIZE[a.type] * w);
}
const floats = (b) => new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const shorts = (b) => new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
function meshes(g, bin) {                        // node name -> sha256 of its positions, normals, uvs, indices, in that order
  const out = {};
  for (const n of g.nodes) {
    const h = createHash('sha256');
    for (const p of g.meshes[n.mesh].primitives) for (const i of [p.attributes.POSITION, p.attributes.NORMAL, p.attributes.TEXCOORD_0, p.attributes.TEXCOORD_1, p.indices]) if (i !== undefined) h.update(data(g, bin, i));
    out[n.name] = h.digest('hex');
  }
  return out;
}

export function fold(bytes) {
  if (sha(bytes) !== SOURCE) throw new Error('REFUSED: not the installed Corridor file (sha256 ' + sha(bytes) + ')');
  const { json: g, bin } = open(bytes);
  if (g.buffers.length !== 1 || g.extensionsUsed) throw new Error('REFUSED: more than one buffer, or an extension');
  const nodes = g.nodes.filter((n) => n.name === NODE);
  if (nodes.length !== 1 || nodes[0].translation || nodes[0].rotation || nodes[0].scale || nodes[0].matrix) throw new Error('REFUSED: the piece is not one node without a transform');
  const prims = g.meshes[nodes[0].mesh].primitives;
  if (prims.length !== 1 || Object.keys(prims[0].attributes).sort().join() !== 'NORMAL,POSITION,TEXCOORD_0') throw new Error('REFUSED: the piece is not one primitive of position, normal and one uv set (no light sheet)');
  const p = prims[0], A = g.accessors;
  if (A[p.indices].componentType !== 5123) throw new Error('REFUSED: indices are not 16 bit');
  const P = floats(data(g, bin, p.attributes.POSITION)), N = floats(data(g, bin, p.attributes.NORMAL)), U = floats(data(g, bin, p.attributes.TEXCOORD_0)), I = shorts(data(g, bin, p.indices));
  const pa = A[p.attributes.POSITION];
  if (pa.count !== BLOCK.verts || I.length !== BLOCK.tris * 3 || !pa.min.every((v, k) => near(v, BLOCK.min[k])) || !pa.max.every((v, k) => near(v, BLOCK.max[k]))) throw new Error('REFUSED: the block is not 20 corners, 10 triangles, x 31.6 to 33.0, y 0 to 1.4, z 10.2 to 10.9');
  // the south face: its four corners, and how it lays its texture (metres: u with x, v against y)
  const south = [...Array(pa.count).keys()].filter((k) => near(N[3 * k + 2], 1) && near(P[3 * k + 2], BLOCK.max[2]));
  if (south.length !== 4) throw new Error('REFUSED: the south face is not four corners at z 10.9 facing +z');
  const s0 = south.find((k) => near(P[3 * k], BLOCK.min[0]) && near(P[3 * k + 1], 0)), s1 = south.find((k) => near(P[3 * k], BLOCK.max[0]) && near(P[3 * k + 1], BLOCK.max[1]));
  const du = (U[2 * s1] - U[2 * s0]) / (BLOCK.max[0] - BLOCK.min[0]), dv = (U[2 * s1 + 1] - U[2 * s0 + 1]) / BLOCK.max[1];
  if (!near(Math.abs(du), 1, 1e-3) || !near(Math.abs(dv), 1, 1e-3)) throw new Error('REFUSED: the south face does not lay its texture one to one in metres');
  const uv = (x, y) => [U[2 * s0] + du * (x - BLOCK.min[0]), U[2 * s0 + 1] + dv * y];
  const [gx, gy, gz] = GRIP, { half, out, y0, y1 } = FOLD, z = BLOCK.max[2];
  if (!near(gz - z, out) || !(y0 < gy && gy < y1) || !(gx - half > BLOCK.min[0] && gx + half < BLOCK.max[0]) || !(y0 > 0 && y1 < BLOCK.max[1])) throw new Error('REFUSED: the fold does not carry the hand\'s place, or leaves the south face');
  const flank = Math.hypot(half, out), nx = out / flank, nz = half / flank;      // a flank's true width; its normal
  const V = [], add = (pt, n, t) => V.push({ pt, n, t }) - 1 + pa.count, T = [];
  const quad = (a, b, c, d) => T.push(a, b, c, a, c, d);
  // west flank, then east flank: the texture unrolled at its true scale from the ridge, which keeps the face's own place
  for (const s of [-1, 1]) {
    const n = [s * nx, 0, nz], foot = gx + s * half, uf = (y) => { const r = uv(gx, y); return [r[0] + du * s * flank, r[1]]; };
    const a = add([foot, y0, z], n, uf(y0)), b = add([gx, y0, gz], n, uv(gx, y0)), c = add([gx, y1, gz], n, uv(gx, y1)), d = add([foot, y1, z], n, uf(y1));
    if (s < 0) quad(a, b, c, d); else quad(b, a, d, c);
  }
  for (const [y, up] of [[y1, 1], [y0, -1]]) {   // the two ends, closed
    const n = [0, up, 0], a = add([gx - half, y, z], n, uv(gx - half, y)), b = add([gx + half, y, z], n, uv(gx + half, y)), c = add([gx, y, gz], n, uv(gx, y));
    if (up > 0) T.push(a, c, b); else T.push(a, b, c);
  }
  for (let t = 0; t < T.length; t += 3) {        // every new triangle faces the way its normal says
    const [a, b, c] = [0, 1, 2].map((k) => V[T[t + k] - pa.count]);
    const e = [0, 1, 2].map((k) => b.pt[k] - a.pt[k]), f = [0, 1, 2].map((k) => c.pt[k] - a.pt[k]);
    const cr = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    if (cr[0] * a.n[0] + cr[1] * a.n[1] + cr[2] * a.n[2] <= 0) throw new Error('a triangle of the fold is wound the wrong way');
  }
  const nP = new Float32Array(P.length + V.length * 3), nN = new Float32Array(nP.length), nU = new Float32Array(U.length + V.length * 2), nI = new Uint16Array(I.length + T.length);
  nP.set(P); nN.set(N); nU.set(U); nI.set(I); nI.set(T, I.length);
  V.forEach((v, k) => { nP.set(v.pt, P.length + 3 * k); nN.set(v.n, N.length + 3 * k); nU.set(v.t, U.length + 2 * k); });
  // the new arrays go after the old data; the old arrays of the piece stay where they were, used by nothing
  const pad = (n) => (n + 3) & ~3, parts = [nP, nN, nU, nI].map((a) => new Uint8Array(a.buffer));
  const j = JSON.parse(JSON.stringify(g));
  let at = pad(bin.length);
  const total = parts.reduce((n, b) => pad(n + b.length), at), nbin = new Uint8Array(total);
  nbin.set(bin);
  const views = parts.map((b, k) => { nbin.set(b, at); const v = { buffer: 0, byteLength: b.length, byteOffset: at, target: k === 3 ? 34963 : 34962 }; at = pad(at + b.length); return j.bufferViews.push(v) - 1; });
  const min = [0, 1, 2].map((k) => Math.min(...V.map((v) => Math.fround(v.pt[k])), pa.min[k])), max = [0, 1, 2].map((k) => Math.max(...V.map((v) => Math.fround(v.pt[k])), pa.max[k]));
  const n = pa.count + V.length;
  const q = j.meshes[nodes[0].mesh].primitives[0];
  q.attributes.POSITION = j.accessors.push({ bufferView: views[0], componentType: 5126, count: n, max, min, type: 'VEC3' }) - 1;
  q.attributes.NORMAL = j.accessors.push({ bufferView: views[1], componentType: 5126, count: n, type: 'VEC3' }) - 1;
  q.attributes.TEXCOORD_0 = j.accessors.push({ bufferView: views[2], componentType: 5126, count: n, type: 'VEC2' }) - 1;
  q.indices = j.accessors.push({ bufferView: views[3], componentType: 5123, count: nI.length, type: 'SCALAR' }) - 1;
  j.buffers[0].byteLength = total;
  let text = new TextEncoder().encode(JSON.stringify(j));
  const jt = new Uint8Array(pad(text.length)).fill(0x20); jt.set(text);
  const outb = new Uint8Array(28 + jt.length + total), o = new DataView(outb.buffer);
  o.setUint32(0, 0x46546c67, true); o.setUint32(4, 2, true); o.setUint32(8, outb.length, true);
  o.setUint32(12, jt.length, true); o.setUint32(16, 0x4e4f534a, true); outb.set(jt, 20);
  o.setUint32(20 + jt.length, total, true); o.setUint32(24 + jt.length, 0x004e4942, true); outb.set(nbin, 28 + jt.length);
  check(bytes, outb);
  return outb;
}

// What must hold between the source and the trial; throws where it does not. Returns the facts as lines.
export function check(src, dst) {
  const a = open(src), b = open(dst), L = [];
  const ma = meshes(a.json, a.bin), mb = meshes(b.json, b.bin);
  const names = Object.keys(ma);
  if (names.join() !== Object.keys(mb).join()) throw new Error('the nodes changed');
  const other = names.filter((n) => n !== NODE);
  for (const n of other) if (ma[n] !== mb[n]) throw new Error('another mesh changed: ' + n);
  for (const k of ['materials', 'nodes', 'scenes', 'scene', 'asset']) if (JSON.stringify(a.json[k]) !== JSON.stringify(b.json[k])) throw new Error(k + ' changed');
  if (a.json.meshes.length !== b.json.meshes.length || a.json.meshes.some((m, i) => m.name !== b.json.meshes[i].name || m.primitives.length !== b.json.meshes[i].primitives.length || m.primitives[0].material !== b.json.meshes[i].primitives[0].material)) throw new Error('a mesh changed its name, its primitives or its material');
  if (Buffer.compare(Buffer.from(a.bin), Buffer.from(b.bin.subarray(0, a.bin.length))) !== 0) throw new Error('the old data moved');
  L.push(`other meshes: ${other.length} of ${other.length} byte-equal (positions, normals, uvs, light uvs, indices); materials, nodes, scene equal; the old ${a.bin.length} data bytes unmoved`);
  const pa = a.json.meshes[a.json.nodes.find((n) => n.name === NODE).mesh].primitives[0], pb = b.json.meshes[b.json.nodes.find((n) => n.name === NODE).mesh].primitives[0];
  if (Object.keys(pb.attributes).sort().join() !== 'NORMAL,POSITION,TEXCOORD_0') throw new Error('the piece took another attribute');
  const get = (m, p) => ({ P: floats(data(m.json, m.bin, p.attributes.POSITION)), N: floats(data(m.json, m.bin, p.attributes.NORMAL)), U: floats(data(m.json, m.bin, p.attributes.TEXCOORD_0)), I: shorts(data(m.json, m.bin, p.indices)) });
  const x = get(a, pa), y = get(b, pb);
  for (const k of 'PNUI') if (!x[k].every((v, i) => v === y[k][i])) throw new Error('the block itself changed');
  const nv = y.P.length / 3 - x.P.length / 3, nt = (y.I.length - x.I.length) / 3;
  L.push(`the block: its ${x.P.length / 3} corners and ${x.I.length / 3} triangles equal; the fold adds ${nv} corners and ${nt} triangles (${y.P.length / 3} and ${y.I.length / 3} in all)`);
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  let ridge = 0;
  for (let i = x.P.length / 3; i < y.P.length / 3; i++) {
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], y.P[3 * i + k]); hi[k] = Math.max(hi[k], y.P[3 * i + k]); }
    if (near(y.P[3 * i], GRIP[0]) && near(y.P[3 * i + 2], GRIP[2])) ridge++;
    if (y.N[3 * i + 2] < -1e-6) throw new Error('a face of the fold looks north, into the trolley');
  }
  const f = Math.fround;
  if (lo[2] < f(BLOCK.max[2]) || hi[2] > f(GRIP[2]) || lo[0] <= BLOCK.min[0] || hi[0] >= BLOCK.max[0] || lo[1] <= 0 || hi[1] >= f(BLOCK.max[1])) throw new Error('the fold leaves its bounds');
  if (!(lo[1] < GRIP[1] && GRIP[1] < hi[1]) || ridge < 4) throw new Error('the ridge does not pass the hand\'s place');
  L.push(`the fold: x ${lo[0].toFixed(3)} to ${hi[0].toFixed(3)}, y ${lo[1].toFixed(3)} to ${hi[1].toFixed(3)}, z ${lo[2].toFixed(3)} to ${hi[2].toFixed(3)}; its ridge x ${GRIP[0]}, z ${GRIP[2]} carries the hand's place at y ${GRIP[1]}; nothing north of z 10.9, west of x ${lo[0].toFixed(2)} or inside the block; no face looks north`);
  // every triangle of the fold: wound as its normals say, and its texture at the scale of the face (1 m of scan a metre)
  let worst = 0;
  for (let t = x.I.length; t < y.I.length; t += 3) {
    const [i, j, k] = [y.I[t], y.I[t + 1], y.I[t + 2]], pt = (q) => [y.P[3 * q], y.P[3 * q + 1], y.P[3 * q + 2]], tx = (q) => [y.U[2 * q], y.U[2 * q + 1]];
    const d = (p, q) => Math.hypot(...p.map((v, n) => v - q[n]));
    for (const [p, q] of [[i, j], [j, k], [k, i]]) { const m = d(pt(p), pt(q)), u = d(tx(p), tx(q)); if (y.N[3 * p + 1] === 0) worst = Math.max(worst, Math.abs(u / m - 1)); }
  }
  if (worst > 1e-3) throw new Error('the texture on a flank is not at the scale of the face');
  L.push(`texture on the two flanks: at the face's own scale, worst edge off by ${(worst * 100).toFixed(3)} in 100 (unrolled from the ridge; the two small ends take the face's texture as seen from the south)`);
  L.push(`source ${src.length} bytes sha256 ${sha(src)}`);
  L.push(`trial  ${dst.length} bytes sha256 ${sha(dst)} (in memory; not written)`);
  return L;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const src = new Uint8Array(readFileSync(process.argv[2]));
  const before = sha(src), out = fold(src);
  for (const l of check(src, out)) console.log(l);
  if (sha(src) !== before || sha(fold(src)) !== sha(out)) throw new Error('the source changed, or the trial is not the same twice');
  console.log('the source bytes are as they were; a second call gives the same bytes; nothing was written');
}
