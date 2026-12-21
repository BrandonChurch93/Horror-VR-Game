// R549: seed 666, the first fault (J4, the Storage wheel): how does an ordinary player get there, at a run, a walk or a sneak?
// Node only, read-only: the real src/game/session.js, body.js and src/sim/night.js through tools/lib/shelter-route.mjs walker().
// Run at the repo root: node tools/lib/first-fault-pace.mjs [666] [--json] [--response]. Writes no file.
// This is a route probe, not a playability test. The "still" branch waits 12 s at most,
// then resumes the previous pace. The same departure changes do not promise the same fault on other seeds.
// Controls a player has: stand, W A S D at a run (Shift), walk or sneak (Z), mouse turn, E. Flashlight left on (the default).
// Test-only assists, all named in the report: (1) the road is the shortest way on the walking grid, corner to corner, steered
// on the map (a player steers by eye); (2) "at the sign" switches pace on the body step after the rules tell `aware` of the
// Listener (what the player is shown at that moment is UNKNOWN); (3) "hide" picks the open spot with the shortest road from
// where the body is at the sign. No position is set, no rule is changed, no creature is moved.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync as read } from 'node:fs';
const lib = (f) => import(pathToFileURL(resolve('tools/lib/' + f)).href);
const { world } = await lib('tablet-watch-plan.mjs'), { survey } = await lib('patrol-map.mjs'), { walker } = await lib('shelter-route.mjs'), { sha } = await lib('locker-night.mjs');
const fixture = { root: process.cwd(), load: p => import(pathToFileURL(resolve(p)).href), read: p => p.startsWith('dist/') ? read('public/' + p.slice(5)) : read(p) };
const data = await world(fixture), g = survey(fixture, data), { BODY_HZ: hz, BODY_PER_RULE: period } = await fixture.load('src/core/time.js');
function route(a, b) {
  const parent = new Int32Array(g.adj.length).fill(-1), queue = [a]; parent[a] = a;
  for (let i = 0; i < queue.length && parent[b] === -1; i++) { const k = queue[i]; for (let j = 0; j < g.along.length; j++) if (g.adj[k] & (1 << j)) { const q = k + g.along[j]; if (parent[q] < 0) { parent[q] = k; queue.push(q); } } }
  if (parent[b] < 0) return null; const cells = [b]; while (cells.at(-1) !== a) cells.push(parent[cells.at(-1)]); cells.reverse();
  return cells.filter((k, i) => i && (i + 1 === cells.length || k - cells[i - 1] !== cells[i + 1] - k));
}
const { XR: xr } = await fixture.load('src/xr/numbers.js'), m = { data, g, hz, period, route, xr }, pl = data.rules.player;
const args = process.argv.slice(2);
const positional = args.filter(x => x !== '--json' && x !== '--response');
const seed = Number(positional[0] ?? 666);
assert(positional.length <= 1 && Number.isSafeInteger(seed) && seed >= 0, 'Expected one non-negative seed');
if (args.includes('--response')) assert.equal(seed, 666, 'The warning controls are for seed 666 only');
const job = data.map.jobs.find(j => j.code === 'J4'), wheel = g.cell(job.x, job.y);
function night(name, { depart, pace, atSign = null, lag = null }) {       // atSign: null, a pace, 'still' or 'hide'
  const W = walker(m, seed), { s, n, b, step } = W, L = n.C.find(c => c.id === 'listener'), told = [], out = { name, depart, pace, atSign };
  let sign = null, near = 1e9, nearT = null;
  // Check the request given to the sound engine, not just the rule's awareness flag.
  // This does not generate or mix sound, or establish that the player heard it.
  let music = null, sting = null, aware = null;
  s.onStep((sounds) => {
    for (const e of n.told || []) {
      if (['wake', 'hunt', 'aware', 'giveup', 'caught', 'hide', 'break'].includes(e.type))
        told.push(n.t + ' ' + e.type + (e.who ? ':' + e.who : ''));
      if (e.type === 'aware' && e.who === 'listener' && !aware) {
        aware = { step: b.steps, t: n.t, seen: e.seen, sting: e.sting };
        if (lag === null) sign = b.steps;
      }
    }
    for (const a of sounds) {
      if (a.what === 'sting' && a.who === 'listener') sting ??= { step: b.steps, t: n.t };
      const q = a.what === 'music' && a.near.find(c => c.who === 'listener');
      if (q && !music) {
        music = { step: b.steps, t: n.t, far: q.far, within: q.within };
        if (lag !== null) sign = b.steps + lag;
      }
    }
    if (L.awake && n.P.hidden < 0 && L.dP < near) { near = L.dP; nearT = n.t; }
  });
  const still = (use = false) => step({ move: [0, 0], pace: 'walk', use });
  const toward = (x, z, p) => { const d = Math.hypot(x - b.x, z - b.z), v = pl[p] / hz, f = Math.min(1, d / v), ux = (x - b.x) / d * f, uz = (z - b.z) / d * f, c = Math.cos(b.yaw), sn = Math.sin(b.yaw); step({ move: [c * ux - sn * uz, -sn * ux - c * uz], pace: p }); };
  const follow = (cell, paceNow, stop) => { const from = g.cell(b.x, b.z), pts = [g.centre(from), ...route(from, cell).map(k => g.centre(k))]; for (const [x, z] of pts) for (let k = 0; Math.hypot(x - b.x, z - b.z) > 1e-7; k++) { if (s.over) return 'over'; if (stop()) return 'stop'; const p = paceNow(); if (p === 'still') { still(); continue; } assert(k < 200 * hz, 'no way on'); toward(x, z, p); } return s.over ? 'over' : 'there'; };
  out.breakAt = n.jobTimes[0];
  while (b.steps < depart && !s.over) still();
  out.metres0 = [+b.x.toFixed(2), +b.z.toFixed(2)];
  let stillFor = 0;
  const paceNow = () => (sign != null && b.steps > sign && atSign && atSign !== 'hide') ? (atSign === 'still' ? (++stillFor > 12 * hz ? pace : 'still') : atSign) : pace;
  let r = follow(wheel, paceNow, () => atSign === 'hide' && sign != null && b.steps > sign);
  if (r === 'stop') {                                           // to the nearest open hiding spot, then E
    const here = g.cell(b.x, b.z), len = (h) => { const k = g.cell(h.ex, h.ez), c = route(here, k); if (!c) return 1e9; let p = [b.x, b.z], d = 0; for (const q of c.map(q => g.centre(q))) { d += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return d + Math.hypot(h.ex - p[0], h.ez - p[1]); };
    const open = W.body.hides.filter(h => n.hideOpen[h.i] === 1).map(h => [len(h), h]).sort((a, c) => a[0] - c[0]), [d, h] = open[0];
    out.hide = { code: h.code, name: h.name, road: +d.toFixed(2), from: [+b.x.toFixed(2), +b.z.toFixed(2)], signStep: sign };
    r = follow(g.cell(h.ex, h.ez), () => 'run', () => false);
    for (let k = 0; r === 'there' && Math.hypot(h.ex - b.x, h.ez - b.z) > 1e-7 && k < 3 * hz && !s.over; k++) toward(h.ex, h.ez, 'run');
    if (!s.over) { step({ move: [0, 0], pace: 'walk', turn: [Math.atan2(-(h.x - b.x), -(h.z - b.z)) - b.yaw, -b.pitch] }); out.hide.prompt = b.prompt; out.hide.press = b.steps + 1; still(true); for (let i = 0; i < 20 * hz && !s.over; i++) { still(); if (n.P.hidden === h.i && out.hide.hiddenT == null) out.hide.hiddenT = n.t; } }
  } else if (r === 'there') { out.arrived = +(b.steps / hz).toFixed(2); for (let i = 0; i < 5 * hz && !s.over; i++) still(); }
  const M = n.result ?? {};
  out.first = n.jobs[0]?.code ?? null;
  Object.assign(out, { sign: sign == null ? null : +(sign / hz).toFixed(2), end: n.t, over: s.over, caught: s.over ? { by: M.caughtBy, t: M.tCatch, while: M.catchWhile, at: [+b.x.toFixed(2), +b.z.toFixed(2)] } : null, nearest: near < 1e9 ? [+near.toFixed(2), nearT] : null, told });
  out.cues = { music, aware, sting };
  return out;
}
const runs = [], alarm = Math.ceil(26.5 * hz);
const add = (name, o) => { let r; try { r = night(name, o); } catch (e) { r = { name, ...o, error: String(e.stack).split('\n').slice(0, 3).join(' / ').slice(0, 300) }; } runs.push(r);
  console.log(`${name.padEnd(22)} depart ${(o.depart / hz).toFixed(1)} s ${o.pace}${o.atSign ? ' then ' + o.atSign + ' at the sign' : ''} | ${r.error ? 'ERROR ' + r.error : (r.over ? `CAUGHT ${r.caught.t} s by ${r.caught.by} (${r.caught.while}) at ${r.caught.at}` : r.arrived ? `AT THE WHEEL ${r.arrived} s, alive at ${r.end} s` : r.hide?.hiddenT ? `HIDDEN in ${r.hide.code} at ${r.hide.hiddenT} s, alive at ${r.end} s` : `alive at ${r.end} s, not there`) + ` | sign ${r.sign} | nearest ${r.nearest} | ${r.hide ? `hide ${r.hide.code} road ${r.hide.road} m press ${r.hide.press ?? 'not reached'} | ` : ''}${r.told.join('; ')}`}`); };
for (const d of [26.5, 30, 35, 45, 60]) for (const p of ['run', 'walk', 'sneak']) add(`${p}-${d}`, { depart: Math.ceil(d * hz), pace: p });
for (const [p, a] of [['run', 'walk'], ['run', 'sneak'], ['run', 'still'], ['run', 'hide'], ['walk', 'sneak'], ['walk', 'still'], ['walk', 'hide']]) add(`${p}-then-${a}`, { depart: alarm, pace: p, atSign: a });
assert.equal(runs.length, 22);
for (const r of runs) assert(!r.error, r.name + ': ' + r.error);
const row = name => runs.find(r => r.name === name);
if (seed === 666) {
  // Validate the actual first job, not the pre-game list (which starts empty).
  for (const r of runs) {
    assert.equal(r.first, 'J4');
    assert.deepEqual(r.told.slice(0, 2), ['26 break', '30 wake:listener']);
    if (r.caught) assert.equal(r.caught.by, 'listener');
  }
  const alive = pace => runs.filter(r => !r.atSign && r.pace === pace && r.arrived && !r.over).map(r => r.depart / hz);
  assert.deepEqual([alive('run'), alive('walk'), alive('sneak')], [[], [45], [26.5, 30, 35]]);
  const h = row('walk-then-hide'), q = row('walk-then-sneak');
  assert.deepEqual([h.sign, h.hide.code, h.hide.press, h.hide.hiddenT, h.over], [38.5, 'H15', 2498, 43, false]);
  assert(h.told.includes('53.25 giveup:listener'));
  assert.deepEqual([q.sign, q.arrived, q.over, row('walk-then-still').caught.t], [38.5, 76.08, false, 62]);
  assert.deepEqual(runs.filter(r => r.pace === 'run' && r.atSign).map(r => r.caught.t), [36, 36.5, 46.75, 35.75]);
}
const report = {seed, wheel: g.centre(wheel), runs};
const body = JSON.stringify(report, null, 1);
console.log('FIRST FAULT PASS', runs.length, 'routes; JSON SHA-256', sha(body));
if (process.argv.includes('--json')) console.log(JSON.stringify(report));
if (process.argv.includes('--response')) {
  const checks = [];
  for (const atSign of ['hide', 'sneak']) {
    for (const lag of [0, 15, 30, 45, 60, 90, 120, 150, 180, 240]) {
      const r = night('music-' + atSign + '-' + lag, { depart: alarm, pace: 'walk', atSign, lag });
      assert(r.cues.music && r.cues.aware);
      const {music, aware, sting} = r.cues;
      assert.equal(r.first, 'J4');
      const v = { atSign, lag, seconds: lag / hz, music, aware, sting, press: r.hide?.press ?? null,
        code: r.hide?.code ?? null, hidden: r.hide?.hiddenT ?? null, arrived: r.arrived ?? null,
        caught: r.caught?.t ?? null, end: r.end, nearest: r.nearest };
      checks.push(v);
      console.log('RESPONSE', JSON.stringify(v));
    }
  }
  // A lag is a count of full body steps after the command, not measured
  // latency at the ear. The decision is taken at the next steering check.
  for (const r of checks) {
    assert.deepEqual([r.music.step, r.music.t, r.aware.step, r.aware.t], [2295, 38.25, 2310, 38.5]);
    assert.equal(r.aware.seen, false);
  }
  const flee = checks.filter(r => r.atSign === 'hide');
  const ease = checks.filter(r => r.atSign === 'sneak');
  assert.deepEqual(flee.map(r => r.code), [...Array(5).fill('H15'), ...Array(5).fill('H9')]);
  assert.deepEqual(flee.filter(r => !r.caught).map(r => [r.seconds, r.press, r.hidden]),
    [[0, 2476, 42.75], [0.25, 2498, 43]]);
  assert.deepEqual(flee.map(r => r.caught), [null, null, 43.25, 43.5, 43.75, 41.25, 41.5, 41.75, 42, 42.5]);
  assert.deepEqual(ease.filter(r => !r.caught).map(r => [r.seconds, r.arrived]),
    [[0, 76.33], [0.25, 76.08], [0.5, 75.83], [0.75, 75.58], [1, 75.33], [1.5, 74.83]]);
  assert.deepEqual(ease.map(r => r.caught), [...Array(6).fill(null), 43.25, 43.25, 42.75, 42.75]);
  console.log('MUSIC CUE PROBE', checks.length, sha(JSON.stringify(checks)));
}
