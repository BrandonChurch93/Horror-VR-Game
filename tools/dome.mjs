// node tools/dome.mjs            The dome of the roller door alarm in the Loading dock (request R292, ruled Dec 14, mails 225 and 230),
//                                in the real 3D game in the test browser: the night shows the dock's body `beacon_dome@J5`, it is as
//                                built while the fault J5 is not on, glows in step with the light of the fault while it lasts, and
//                                is as built again once the fault is fixed. No other thing that wears a material of the same name
//                                glows (the wet-floor sign of the Sculpture court).
//                                Pictures in out/work/dome/; the record is out/dome.json.
//   --seed N                     the night (else the first one, found in Node, whose only fault is J5 for a player at the start)
//   --tier quest|desktop         the setting (else the page's own)
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place and `set` changes rules numbers
// before the night starts (one fault, early; the three wakes put off). These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: '' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const dir = path.join(ROOT, 'out/work/dome');
fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now(), tag = a.tier ? a.tier + ' ' : '';
const FIRST = 6, HERE = [map.start.x, map.start.y];
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];

let pass = true; const checks = [], record = { tier: a.tier || 'the page\'s own', glow: rules.stage.dome.glow, parts: {} };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// the first night whose one fault is J5 for a player who stands at the start (found in Node: which fault breaks is the seed's)
async function alarmSeed() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs[0]?.code === 'J5') return s;
  }
  throw new Error('no night found whose first fault is J5');
}
const seed = a.seed !== undefined ? Number(a.seed) : await alarmSeed();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  const dome = () => G(() => window.__game.things().dome);
  const state = () => G(() => window.__game.night());
  const put = (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]);
  const shot = (name) => page.screenshot({ path: path.join(dir, tag + name + '.png') });
  const asBuilt = (d) => d.shown && d.glow === 0 && d.glows === d.built.glows && d.strength === d.built.strength;
  const others = (d) => JSON.stringify(d.sameNameOtherObject);

  // ---- 1. at the title, and in the night before the fault
  const there = await until(() => window.__game.things().dome.shown === true, null, 30), d0 = await dome();
  say('at the title the night shows the dome of the dock, as built', there && asBuilt(d0), { shown: d0.shown, at: d0.at, material: d0.material, glows: d0.glows, strength: d0.strength, built: d0.built });
  record.parts.title = d0;
  say('it is written down who else wears the dome\'s own material object, and who wears another object of the same name', there, { alsoWornBy: d0.alsoWornBy, sameNameOtherObject: d0.sameNameOtherObject });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const d1 = await dome(), s1 = await state();
  say('in the night, before the fault, it is as built and the light of the fault is out', there && asBuilt(d1) && d1.light === 0 && s1.faults.length === 0, { at: s1.clock, glow: d1.glow, light: d1.light });

  // ---- 2. the fault: it glows in step with its light
  const broke = await until(() => window.__game.night().faults.some((f) => f.code === 'J5' && f.fixedAt < 0), null, FIRST + 10), s2 = await state();
  say('the one fault of this night is the roller door alarm (J5)', broke && s2.faults.length === 1 && s2.faults[0].code === 'J5', { faults: s2.faults.map((f) => f.code).join(' '), at: s2.clock, seed });
  // the player in the dock, looking at the dome
  const j = map.jobs.find((q) => q.code === 'J5'); let eye = null;
  for (const [dx, dz] of [[4, 0], [3.5, 1.5], [3.5, -1.5], [3, 0], [2.5, 2.5], [2.5, -2.5], [2, 0], [5, 0], [6, 0]]) if (await put(j.x + dx, j.y + dz, j.x, j.y)) { eye = [j.x + dx, j.y + dz]; break; }
  const samples = [];
  for (let k = 0; k < 16; k++) { await P.pass(0.3); const d = await dome(); samples.push({ glow: d.glow, light: d.light, glows: d.glows, strength: d.strength, others: others(d) }); }
  const inStep = samples.every((q) => q.glow > 0 && Math.abs(q.light - 10 * q.glow) < 0.002 && Math.abs(q.strength - rules.stage.dome.glow * q.glow) < 0.002);
  const lo = Math.min(...samples.map((q) => q.glow)), hi = Math.max(...samples.map((q) => q.glow));
  say('while the fault lasts the dome glows, in step with the light of the fault in every picture asked', broke && inStep, { samples: samples.length, least: lo, most: hi, colour: samples[0].glows, strongest: Math.max(...samples.map((q) => q.strength)) });
  say('the glow rises and falls', hi - lo > 0.3, { least: lo, most: hi });
  say('nothing else that wears a material of the same name glows or changes', samples.every((q) => q.others === others(d0)), { others: d0.sameNameOtherObject });
  record.parts.samples = samples.map(({ others: _, ...q }) => q);
  // two pictures, the night held at a rules step for each (R199): the first step found at which the dome is bright, and the first at which it is dim
  if (eye) {
    const got = {};
    for (let k = 0; k < 60 && !(got.bright && got.dim); k++) {
      const n = (await G(() => window.__game.night().step)) + 1;
      await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: 60000 }); await page.evaluate((n) => new Promise((done) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : done()); f(); }), 3);
      const d = await dome();
      for (const [name, yes] of [['bright', d.glow > 0.9], ['dim', d.glow < 0.25]]) if (yes && !got[name]) { await shot('the fault on, ' + name); got[name] = { step: n, glow: d.glow, light: d.light, strength: d.strength }; }
    }
    await G(() => window.__game.holdAt());
    say('a picture of the dome bright and one of it dim were taken, the night held at a rules step', !!(got.bright && got.dim), { eye, ...got });
    record.parts.pictures = { eye, ...got };
  }

  // ---- 3. fixed: as built again
  const things = await G(() => window.__game.things()), f = things.faults.find((q) => q.code === 'J5');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let words = null;
  const places = [f.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([f.x + Math.cos(k * Math.PI / 6) * r, f.z + Math.sin(k * Math.PI / 6) * r]);
  for (const p of places) {
    if (!p || !(await put(p[0], p[1], f.x, f.z))) continue;
    if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(f.fix), 0.5)) { words = await G(() => window.__game.screen().prompt); break; }
  }
  const me = (await state()).faults.find((q) => q.code === 'J5');
  await P.down('KeyE');
  const fixed = await until(() => window.__game.night().faults.find((q) => q.code === 'J5').fixedAt >= 0, null, me.secs + 5);
  await P.up('KeyE');
  await P.pass(0.5);
  const d3 = await dome();
  say('once J5 is fixed the dome is as built again and its light is out', !!words && fixed && asBuilt(d3) && d3.light === 0, { words, fixed, glow: d3.glow, glows: d3.glows, strength: d3.strength, light: d3.light });
  if (eye && await put(eye[0], eye[1], j.x, j.y)) { await P.pass(0.4); await shot('the fault fixed'); }
  record.parts.fixed = d3;
  say('the page gave no error', errors.length === 0, { errors });
}
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, `out/dome${a.tier ? '-' + a.tier : ''}.json`), JSON.stringify(record, null, 1) + '\n');
const ok = checks.filter((c) => c.ok).length;
console.log(`DOME ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, seed ${seed}, ${a.tier || 'the page\'s own setting'}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/dome${a.tier ? '-' + a.tier : ''}.json. Pictures: out/work/dome/.`);
