// npm run nav -- --parity      compare path search on demand against the Round 15 table (data/dist.u16)
// npm run nav -- --rebuild     write data/dist.u16 again from data/nav.json (130 MB, never committed)
// The game ships no table: it searches from one place to everywhere when asked and keeps the answer.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makePaths } from '../src/sim/paths.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const N = nav.N, file = path.join(ROOT, 'data/dist.u16');
const flag = (k) => process.argv.includes('--' + k);
const t0 = Date.now();
const paths = makePaths(nav, { keep: 0 });
console.log(`nodes ${N}, links ${nav.indices.length / 2}, largest gap between a stored link length and its true length ${paths.weightGap.toExponential(2)} m`);

if (flag('rebuild')) {
  const fd = fs.openSync(file, 'w');
  for (let a = 0; a < N; a++) { const r = paths.search(a); fs.writeSync(fd, Buffer.from(r.buffer, r.byteOffset, r.byteLength)); }
  fs.closeSync(fd);
  console.log(`rebuilt ${path.relative(ROOT, file)}: ${(fs.statSync(file).size / 1e6).toFixed(1)} MB in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}

if (flag('parity') || !flag('rebuild')) {
  if (!fs.existsSync(file)) { console.log('no data/dist.u16 here: run with --rebuild first'); process.exit(2); }
  const fd = fs.openSync(file, 'r'), buf = Buffer.alloc(N * 2), row = new Uint16Array(buf.buffer, buf.byteOffset, N);
  let differ = 0, worst = 0, rowsOff = 0, ms = 0, slowest = 0;
  for (let a = 0; a < N; a++) {
    fs.readSync(fd, buf, 0, N * 2, a * N * 2);
    const t = performance.now(), r = paths.search(a), dt = performance.now() - t;
    ms += dt; if (dt > slowest) slowest = dt;
    let off = 0;
    for (let b = 0; b < N; b++) if (r[b] !== row[b]) { off++; const d = Math.abs(r[b] - row[b]); if (d > worst) worst = d; }
    if (off) { rowsOff++; differ += off; }
  }
  fs.closeSync(fd);
  const out = { nodes: N, entries: N * N, differ, rowsWithADifference: rowsOff, worstCm: worst, msPerSearch: +(ms / N).toFixed(3), slowestMs: +slowest.toFixed(2), weightGap: paths.weightGap, pass: differ === 0 };
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'out/nav-parity.json'), JSON.stringify(out, null, 2));
  console.log(out);
  console.log(out.pass ? 'NAV PARITY PASS' : 'NAV PARITY FAIL');
  process.exit(out.pass ? 0 : 1);
}
