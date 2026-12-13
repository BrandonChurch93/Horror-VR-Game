// node tools/alive.mjs [--nights 6] [--seed 1] [--skill average]
// Phase 2 step 5: "The three creature stand-ins at true size (3.0 m and thin, 1.7 m, 1.0 m on all fours), moving smoothly between
// rule steps and never still (the Statue still while lit)". In Node, no browser: the stand-ins are built as the game builds them
// (src/creatures/standins.js) and moved as the game moves them (one `step` and one `place` for every body step, 60 a second),
// in nights of the 3D game's rules played by the scripted body, as tools/follow.mjs plays them.
//   size    each figure over ten seconds as it stands awake (a figure is never in one pose): how high its highest corner
//           stands over the floor, from its least to its most, and how wide and deep it is, beside the height data/map.json
//           gives it (creatures[].tall: the kit's 3.0, 1.7 and 1.0 m). PASS: the map's height lies between the least and
//           the most, give or take 0.05 m, and the lowest corner is within 0.05 m of the floor (my measure; the kit gives
//           the heights and no margin). Width and depth, and the same at its fastest, are said, not judged.
//   still   for every body step of every night, for each creature that is awake: did any part of it move since the step
//           before? A part is every joint and every shape of the figure; "moved" is its place in the building, to a
//           hundredth of a millimetre, of the part's own middle or of a point 0.1 m out from it (so a part that only turns
//           counts). PASS: no awake creature is the same in two body steps running, the Statue excepted while a light is on it;
//           and while a light is on the Statue (in both steps) nothing of it moves at all.
//   said beside it, not judged: the least any creature moved in a whole second (the part that moved most in that second,
//           measured inside the figure, so walking does not count): how small its smallest life is.
// Where a figure stands is tools/follow.mjs's check, not this one's. The record is out/alive.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const { createSim, SKILLS } = await import('../src/sim/night.js');
const { loadWorld } = await import('./lib/world-node.mjs');
const { makeBody } = await import('../src/game/body.js');
const { makeBot } = await import('../src/game/bot.js');
const { openSession, topSpeeds } = await import('../src/game/session.js');
const { buildCreatures } = await import('../src/creatures/standins.js');
const { BODY_HZ } = await import('../src/core/time.js');
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8')));
const nights = Number(arg('nights', 6)), first = Number(arg('seed', 1)), skill = arg('skill', 'average');
const names = ['statue', 'lamplighter', 'listener'], f3 = (v) => +(+v).toFixed(3);
const out = { nights, firstSeed: first, skill, sizes: [], rows: [] }; let pass = true;

/* ---------- size ---------- */
// a figure is never in one pose: it is measured over ten seconds as it stands awake, and (said, not judged) at its fastest
function sized(speeds, mode) {
  const c = buildCreatures(map, rules), lo = [Infinity, Infinity, Infinity], hi = [0, 0, 0], low = [Infinity, Infinity, Infinity], wide = [0, 0, 0], deep = [0, 0, 0], box = new THREE.Box3();
  const at = speeds.map((v) => ({ awake: true, mode, lit: false, x: 0, z: 0, vx: 0, vz: -v, up: 0 }));
  for (let n = 0; n < 10 * BODY_HZ; n++) {
    c.step(at, null); c.place(at.map((a) => ({ ...a, vx: 0, vz: 0 })));
    c.rigs.forEach((r, i) => { r.root.rotation.set(0, 0, 0); r.root.updateWorldMatrix(true, true); box.setFromObject(r.root, true);
      lo[i] = Math.min(lo[i], box.max.y); hi[i] = Math.max(hi[i], box.max.y); low[i] = Math.min(low[i], box.min.y); wide[i] = Math.max(wide[i], box.max.x - box.min.x); deep[i] = Math.max(deep[i], box.max.z - box.min.z); });
  }
  return { tall: c.heights, lo, hi, low, wide, deep };
}
const stands = sized([0, 0, 0], 'patrol'), runs = sized(topSpeeds(rules), 'chase');
names.forEach((name, i) => {
  const tall = stands.tall[i];
  const row = { name, mapTall: tall, standing: { topFrom: f3(stands.lo[i]), topTo: f3(stands.hi[i]), lowest: f3(stands.low[i]), wide: f3(stands.wide[i]), deep: f3(stands.deep[i]) },
    atItsFastest: { speed: topSpeeds(rules)[i], topFrom: f3(runs.lo[i]), topTo: f3(runs.hi[i]), wide: f3(runs.wide[i]), deep: f3(runs.deep[i]) } };
  row.ok = tall >= row.standing.topFrom - 0.05 && tall <= row.standing.topTo + 0.05 && Math.abs(row.standing.lowest) <= 0.05; if (!row.ok) pass = false;
  out.sizes.push(row);
  console.log(`${row.ok ? 'ok  ' : 'FAIL'} size  ${name.padEnd(11)} as it stands its highest corner is ${row.standing.topFrom} to ${row.standing.topTo} m over the floor (the map: ${tall} m), its lowest ${row.standing.lowest} m; ${row.standing.wide} m wide, ${row.standing.deep} m deep; `
    + `at its fastest (${row.atItsFastest.speed} m/s) ${row.atItsFastest.topFrom} to ${row.atItsFastest.topTo} m high, ${row.atItsFastest.wide} m wide, ${row.atItsFastest.deep} m deep`);
});
const creatures = buildCreatures(map, rules);

/* ---------- still ---------- */
// the parts of a figure: every joint and shape under its root, each with its middle and a point 0.1 m out
const parts = creatures.rigs.map((r) => { const l = []; r.root.traverse((o) => { if (o !== r.root && !o.isLight) l.push(o); }); return l; });
const OUT = new THREE.Vector3(0.1, 0.1, -0.1), v = new THREE.Vector3(), inv = new THREE.Matrix4();
// the places of a figure's parts: in the building (world) and inside the figure (its root's own frame)
function read(i) {
  const r = creatures.rigs[i], p = parts[i], world = new Float64Array(p.length * 6), own = new Float64Array(p.length * 6);
  r.root.updateWorldMatrix(true, true); inv.copy(r.root.matrixWorld).invert();
  p.forEach((o, k) => {
    v.setFromMatrixPosition(o.matrixWorld); world.set([v.x, v.y, v.z], k * 6); v.applyMatrix4(inv); own.set([v.x, v.y, v.z], k * 6);
    v.copy(OUT).applyMatrix4(o.matrixWorld); world.set([v.x, v.y, v.z], k * 6 + 3); v.applyMatrix4(inv); own.set([v.x, v.y, v.z], k * 6 + 3);
  });
  return { world, own };
}
const EPS = 1e-5;                                    // a hundredth of a millimetre
const most = (a, b) => { let m = 0; for (let k = 0; k < a.length; k++) { const d = Math.abs(a[k] - b[k]); if (d > m) m = d; } return m; };
const rows = names.map((name, i) => ({ name, parts: parts[i].length, awakeSteps: 0, stillSteps: 0, longestStillSeconds: 0, litSteps: 0, movedLit: 0, movedLitMost: 0, seconds: 0, leastInASecond: Infinity, leastAt: null }));
const body = makeBody({ nav, map, free, sight: W.sight, rules }), source = makeBot({ sim, nav, body, skill: SKILLS[skill], rules });
const t0 = Date.now();
for (let seed = first; seed < first + nights; seed++) {
  const s = openSession({ sim, nav, map, rules, seed, body, source, brain: skill });
  creatures.reset();
  let last = null, lastAt = null, n = 0; const run = [0, 0, 0], sec = [null, null, null];
  while (!s.over) {
    s.step(); n++;
    const at = [0, 1, 2].map((i) => s.creature(i, 1));
    creatures.step(at, at[2].heard >= 0 ? [nav.x[at[2].heard], nav.y[at[2].heard]] : null);
    creatures.place(at);
    const now = [0, 1, 2].map(read);
    if (last) at.forEach((c, i) => {
      const o = rows[i]; if (!c.awake || !lastAt[i].awake) { run[i] = 0; sec[i] = null; return; }
      const moved = most(now[i].world, last[i].world);
      if (i === 0 && c.lit && lastAt[i].lit) { o.litSteps++; if (moved > 0) { o.movedLit++; o.movedLitMost = Math.max(o.movedLitMost, moved); } run[i] = 0; sec[i] = null; return; }
      if (i === 0 && (c.lit || lastAt[i].lit)) { run[i] = 0; sec[i] = null; return; }       // the step a light comes on or goes: neither rule's
      o.awakeSteps++;
      if (moved <= EPS) { o.stillSteps++; run[i]++; o.longestStillSeconds = Math.max(o.longestStillSeconds, run[i] / BODY_HZ); } else run[i] = 0;
      // inside the figure: how far each point went in this second, the furthest of them
      if (!sec[i]) sec[i] = { n: 0, far: new Float64Array(parts[i].length * 2) };
      const a = now[i].own, b = last[i].own, far = sec[i].far;
      for (let k = 0; k < far.length; k++) far[k] += Math.hypot(a[k * 3] - b[k * 3], a[k * 3 + 1] - b[k * 3 + 1], a[k * 3 + 2] - b[k * 3 + 2]);
      if (++sec[i].n === BODY_HZ) { let m = 0; for (const d of far) if (d > m) m = d; o.seconds++; if (m < o.leastInASecond) { o.leastInASecond = m; o.leastAt = { seed, t: f3(n / BODY_HZ), mode: c.mode }; } sec[i] = null; }
    });
    last = now; lastAt = at;
  }
}
for (const o of rows) {
  o.leastInASecond = Number.isFinite(o.leastInASecond) ? f3(o.leastInASecond) : null; o.longestStillSeconds = f3(o.longestStillSeconds); o.movedLitMost = +o.movedLitMost.toExponential(2);
  const ok = o.stillSteps === 0 && o.movedLit === 0; if (!ok) pass = false; o.ok = ok;
  console.log(`${ok ? 'ok  ' : 'FAIL'} still ${o.name.padEnd(11)} ${o.parts} parts; awake${o.name === 'statue' ? ' and unlit' : ''} for ${o.awakeSteps} body steps: the same as the step before in ${o.stillSteps} (longest ${o.longestStillSeconds} s)`
    + (o.name === 'statue' ? `; under a light for ${o.litSteps} steps: moved in ${o.movedLit}` : '')
    + `; the least it moved inside itself in a whole second: ${o.leastInASecond === null ? 'no whole second' : o.leastInASecond + ' m'}${o.leastAt ? ` (seed ${o.leastAt.seed}, ${o.leastAt.t} s, ${o.leastAt.mode})` : ''}, of ${o.seconds} seconds`);
}
out.rows = rows; out.pass = pass; out.seconds = Math.round((Date.now() - t0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/alive.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`ALIVE ${pass ? 'PASS' : 'FAIL'}: ${nights} nights of the ${skill} player, ${out.seconds} s (out/alive.json)`);
process.exit(pass ? 0 : 1);
