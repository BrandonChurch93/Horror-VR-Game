// npm run balance                      1,500 scripted nights for each of three players through the game's own rules, beside Round 15
// npm run balance -- --nights 300      fewer nights
// npm run balance -- --original 200    the same nights through the frozen Round 15 file and through the game's rules: every result must match
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createSim, SKILLS } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const ROUND15 = { careless: 4.7, average: 54.7, careful: 71.2 }, BAND = 5;
const data = path.join(ROOT, 'data'), t0 = Date.now();
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });

if (arg('original', false)) {
  const n = arg('original') === true ? 200 : +arg('original');
  if (!fs.existsSync(path.join(data, 'dist.u16'))) { console.log('no data/dist.u16 here: run `npm run nav -- --rebuild` first'); process.exit(2); }
  const frozen = createRequire(import.meta.url)('./frozen/sim.round15.cjs');
  const a = frozen.createSim(frozen.loadWorld(data));
  const b = createSim(loadWorld(data, { losTable: false, keep: 1500 })); // as in the browser: path search, small caches
  let same = 0, total = 0; const firstOff = [];
  for (const k of Object.keys(ROUND15)) for (let s = 0; s < n; s++) {
    const x = JSON.stringify(a.runNight(rules, frozen.SKILLS[k], s, {})), y = JSON.stringify(b.runNight(rules, SKILLS[k], s, {}));
    total++; if (x === y) same++; else if (firstOff.length < 3) firstOff.push({ player: k, seed: s });
  }
  const out = { nights: total, identical: same, firstDifferences: firstOff, seconds: Math.round((Date.now() - t0) / 1000), pass: same === total };
  fs.writeFileSync(path.join(ROOT, 'out/balance-original.json'), JSON.stringify(out, null, 1));
  console.log(out);
  console.log(out.pass ? `PASS: ${same} of ${total} nights identical to the frozen Round 15 simulator` : `FAIL: ${total - same} of ${total} nights differ`);
  process.exit(out.pass ? 0 : 1);
}

const n = +arg('nights', 1500), seed0 = +arg('seed', 0);
const sim = createSim(loadWorld(data, { table: !!arg('table', false) }));
let ok = true; const out = { nights: n, seed0, distances: arg('table', false) ? 'Round 15 table' : 'path search on demand', players: {} };
for (const k of Object.keys(ROUND15)) {
  let win = 0, unfixed = 0; const by = { statue: 0, lamp: 0, listener: 0 };
  for (let s = 0; s < n; s++) { const m = sim.runNight(rules, SKILLS[k], seed0 + s, {}); if (m.win) win++; else if (!m.alive) by[m.caughtBy]++; else unfixed++; }
  const pct = +(100 * win / n).toFixed(1), d = +(pct - ROUND15[k]).toFixed(1); if (Math.abs(d) > BAND) ok = false;
  out.players[k] = { winPct: pct, round15: ROUND15[k], diff: d, caughtBy: by, dawnWithFaultBroken: unfixed };
  console.log(`${k.padEnd(9)} win ${pct}%  (Round 15: ${ROUND15[k]}%, diff ${d >= 0 ? '+' : ''}${d})  caught by statue ${by.statue}, lamp ${by.lamp}, listener ${by.listener}; dawn with a fault broken ${unfixed}`);
}
out.seconds = Math.round((Date.now() - t0) / 1000); out.pass = ok;
fs.writeFileSync(path.join(ROOT, 'out/balance.json'), JSON.stringify(out, null, 1));
console.log(ok ? `PASS: all within ${BAND} points (${out.seconds} s, ${out.distances})` : `FAIL: outside ${BAND} points (${out.seconds} s)`);
process.exit(ok ? 0 : 1);
