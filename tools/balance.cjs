// Scripted nights through the rules engine, beside the Round 15 numbers. Usage: node tools/balance.cjs [nights=1500] [seed0=0]
const path = require('path'), fs = require('fs');
const { loadWorld, createSim, SKILLS } = require('../src/sim/sim.round15.cjs');
const rules = JSON.parse(fs.readFileSync(path.join(__dirname, '../config/rules.json'), 'utf8')); delete rules._from;
const ROUND15 = { careless: 4.7, average: 54.7, careful: 71.2 }, BAND = 5;
const n = +(process.argv[2] || 1500), seed0 = +(process.argv[3] || 0);
const sim = createSim(loadWorld(path.join(__dirname, '../data')));
let ok = true; const out = { nights: n, seed0, players: {} }; const t0 = Date.now();
for (const k of Object.keys(ROUND15)) {
  let win = 0, by = { statue: 0, lamp: 0, listener: 0 }, unfixed = 0;
  for (let s = 0; s < n; s++) { const m = sim.runNight(rules, SKILLS[k], seed0 + s, {}); if (m.win) win++; else if (!m.alive) by[m.caughtBy]++; else unfixed++; }
  const pct = +(100 * win / n).toFixed(1), d = +(pct - ROUND15[k]).toFixed(1); if (Math.abs(d) > BAND) ok = false;
  out.players[k] = { winPct: pct, round15: ROUND15[k], diff: d, caughtBy: by, dawnWithFaultBroken: unfixed };
  console.log(`${k.padEnd(9)} win ${pct}%  (Round 15: ${ROUND15[k]}%, diff ${d >= 0 ? '+' : ''}${d})  caught by statue ${by.statue}, lamp ${by.lamp}, listener ${by.listener}; dawn with a fault broken ${unfixed}`);
}
out.seconds = Math.round((Date.now() - t0) / 1000); out.pass = ok;
fs.mkdirSync(path.join(__dirname, '../out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, '../out/balance.json'), JSON.stringify(out, null, 1));
console.log(ok ? `PASS: all within ${BAND} points (${out.seconds} s)` : `FAIL: outside ${BAND} points (${out.seconds} s)`); process.exit(ok ? 0 : 1);
