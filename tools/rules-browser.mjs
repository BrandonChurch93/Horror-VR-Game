// npm run rules:browser
// The same scripted nights through the rules in Node and in the test browser: every result must match.
import fs from 'node:fs';
import path from 'node:path';
import { createSim, SKILLS } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';
import { serve, launch, ROOT } from './lib/harness.mjs';

const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const cases = [];
for (const k of ['careless', 'average', 'careful']) for (let s = 0; s < 4; s++) cases.push([k, s]);
const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 }));
const want = cases.map(([k, s]) => JSON.stringify(sim.runNight(rules, SKILLS[k], s, {})));
const site = await serve();
const browser = await launch();
let pass = false, out = {};
try {
  const page = await browser.newPage();
  await page.goto(site.url + '?mode=capture');
  const got = await page.evaluate(async ({ cases, rules }) => {
    const { makeWorld, createSim, SKILLS } = await import('/src/sim/night.js');
    const { makePaths } = await import('/src/sim/paths.js');
    const nav = await (await fetch('/data/nav.json')).json();
    const sight = new Uint8Array(await (await fetch('/data/sight.u8')).arrayBuffer());
    const t0 = performance.now();
    const paths = makePaths(nav, { keep: 1500 });
    const sim = createSim(makeWorld({ nav, sight, paths }));
    const t1 = performance.now();
    const res = cases.map(([k, s]) => JSON.stringify(sim.runNight(rules, SKILLS[k], s, {})));
    return { res, setupMs: t1 - t0, nightsMs: performance.now() - t1, rowsKept: paths.kept };
  }, { cases, rules });
  const same = got.res.filter((r, i) => r === want[i]).length;
  pass = same === cases.length;
  out = { nights: cases.length, identical: same, browserSetupMs: Math.round(got.setupMs), browserMsPerNight: Math.round(got.nightsMs / cases.length), rowsKept: got.rowsKept, pass };
  fs.writeFileSync(path.join(ROOT, 'out/rules-browser.json'), JSON.stringify(out, null, 1));
  console.log(out);
} finally { await browser.close(); await site.close(); }
console.log(pass ? 'RULES IN THE BROWSER PASS' : 'RULES IN THE BROWSER FAIL');
process.exit(pass ? 0 : 1);
