// R548: H4 ("Among the sheeted figures") by keyboard in a genuine night, flat, Node only.
// Run from the game directory (45adddf or later):   node tools/lib/storage-seam-keys.mjs [seed ...]      default: 666 open, 4 and 3 boarded
// No browser, no build, nothing outside the repo's own Node-only tools. It changes no rule and no file.
// What it drives: src/game/session.js + src/game/body.js + src/sim/night.js through tools/lib/shelter-route.mjs walker(),
// the same door every flat check of the repo uses. `use` is the E key (src/game/input.js, WORDS.keys.use = 'E').
// The road: the repo's own planned walk from the start to the Storage wheel (tools/lib/fault-route.mjs, visit J4), then the
// three legs of lead-1038 to the way in of H4 at a sneak with the flashlight off, then E.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync as read } from 'node:fs';
const lib = (f) => import(pathToFileURL(resolve('tools/lib/' + f)).href);
const { world } = await lib('tablet-watch-plan.mjs'), { survey } = await lib('patrol-map.mjs'), { run, visits } = await lib('fault-route.mjs');
const { walker } = await lib('shelter-route.mjs'), { digest, sha } = await lib('locker-night.mjs');
const fixture = { root: process.cwd(), load: p => import(pathToFileURL(resolve(p)).href), read: p => p.startsWith('dist/') ? read('public/' + p.slice(5)) : read(p) };
const data = await world(fixture), g = survey(fixture, data), { BODY_HZ: hz, BODY_PER_RULE: period } = await fixture.load('src/core/time.js');
function route(a, b) {
  const parent = new Int32Array(g.adj.length).fill(-1), queue = [a]; parent[a] = a;
  for (let i = 0; i < queue.length && parent[b] === -1; i++) { const k = queue[i]; for (let j = 0; j < g.along.length; j++) if (g.adj[k] & (1 << j)) { const q = k + g.along[j]; if (parent[q] < 0) { parent[q] = k; queue.push(q); } } }
  const cells = [b]; assert(parent[b] >= 0); while (cells.at(-1) !== a) cells.push(parent[cells.at(-1)]); cells.reverse();
  return cells.filter((k, i) => i && (i + 1 === cells.length || k - cells[i - 1] !== cells[i + 1] - k));
}
const { XR: xr } = await fixture.load('src/xr/numbers.js'), m = { data, g, hz, period, route, xr };
const baseline = run(m, visits.find(v => v.code === 'J4')), tape = baseline.commands, shots = baseline.row.shots, roadA = tape.slice(0, shots.before), roadB = tape.slice(shots.break + hz, shots.ready), toWheel = roadA.length + roadB.length;   // the two walks of that plan: start to its standing place, then to the wheel. Between them the player stands still for `wait` seconds (his own choice of time, as in the lead's plan)
const legs = [[26.75, .95], [26.75, 2.75], [28.35, 2.75]], NAME = 'Among the sheeted figures', H = 3;
const rules = data.rules, pl = rules.player, enterSteps = Math.ceil(pl.hideEnter / rules.dt);

function night(seed, mode, wait) {          // mode 'hold': E goes down and stays down; 'tap': E is down for one body step
  const W = walker(m, seed), { s, n, b, step } = W, P = n.P, out = { seed, mode, wait, checks: [] }, told = [];
  const ok = (name, got, want) => { const pass = JSON.stringify(got) === JSON.stringify(want); out.checks.push(pass ? `ok ${name}` : `FAIL ${name}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`); return pass; };
  s.onStep(() => { for (const e of n.told || []) told.push([n.t, e.type, e.who ?? e.hide ?? '']); });
  const still = (use) => step({ move: [0, 0], pace: 'walk', use, flashlight: false });
  const go = (x, z) => { for (let k = 0; ; k++) { const d = Math.hypot(x - b.x, z - b.z); if (d < 1e-7 || s.over) return; assert(k < 30 * hz, 'the leg is not walked'); const v = pl.sneak / hz, f = Math.min(1, d / v), ux = (x - b.x) / d * f, uz = (z - b.z) / d * f, c = Math.cos(b.yaw), sn = Math.sin(b.yaw); step({ move: [c * ux - sn * uz, -sn * ux - c * uz], pace: 'sneak', flashlight: false }); } };
  out.open = n.hideOpen[H] === 1; out.shutTonight = [...n.hideOpen].map((o, i) => o ? null : 'H' + (i + 1)).filter(Boolean); out.wakes = n.C.map(c => [c.id, c.wakeAt]);
  for (const c of roadA) { if (s.over) break; step({ ...c, screen: c.tablet }); }
  for (let i = 0; i < wait * hz && !s.over; i++) step({ ...roadA.at(-1), move: [0, 0], turn: [0, 0], screen: false });
  for (const c of roadB) { if (s.over) break; step({ ...c, screen: c.tablet }); }
  if (s.over) { out.end = { step: b.steps, t: n.t, over: true, result: JSON.stringify(n.result ?? n.M ?? null).slice(0, 300), told: told.slice(-4), at: [+b.x.toFixed(2), +b.z.toFixed(2)] }; out.checks.push('FAIL the night ended before the wheel: ' + JSON.stringify(out.end)); out.pass = false; return out; }
  ok('at the wheel', [+b.x.toFixed(3), +b.z.toFixed(3), s.over], [16.35, 0.95, false]);
  step({ move: [0, 0], pace: 'walk', flashlight: false, turn: [-Math.PI / 2 - b.yaw, -b.pitch] });          // the mouse: face east
  for (const [x, z] of legs) go(x, z);
  if (s.over) { out.end = { step: b.steps, t: n.t, over: true, result: JSON.stringify(n.result ?? n.M ?? null).slice(0, 300), told: told.slice(-4), at: [+b.x.toFixed(2), +b.z.toFixed(2)] }; out.checks.push('FAIL the night ended on the road: ' + JSON.stringify(out.end)); out.pass = false; return out; }
  out.arrived = { step: b.steps, t: +(b.steps / hz).toFixed(3), at: [+b.x.toFixed(3), +b.z.toFixed(3)], eye: +b.eye.toFixed(3) };
  still(false);
  const f = b.focus; out.focus = f ? { kind: f.kind, code: f.o.code, open: !!f.open } : null; out.prompt = b.prompt;
  ok('alive and free at the way in', [s.over, b.phase, out.arrived.at], [false, 'free', [28.35, 2.75]]);
  ok('H4 in focus', [f?.kind, f?.o.code, !!f?.open], ['hide', 'H4', out.open]);
  if (out.open) {
    ok('prompt', b.prompt, `E: hide in here (${NAME})`);
    const press = b.steps + 1; still(true); let enter = null, hid = null;                     // E down
    while (b.steps < press + 3 * hz && !s.over) { still(mode === 'hold'); if (enter == null && P.entering > 0) enter = b.steps; if (hid == null && P.hidden === H && !(P.entering > 0)) { hid = b.steps; break; } }
    const due = Math.ceil(press / period) * period + 1;                                          // the body step after the first rules step at or after the press (session.js: the rules step runs before body step 15n + 1)
    out.entry = { press, queuedSteps: enter - press, entering: enter, rulesStepAfterPress: due, hidden: hid, hiddenT: +(hid / hz).toFixed(2), at: [+b.x.toFixed(3), +b.z.toFixed(3)] };
    ok('entry begins at the first rules step after the press (seen one body step on)', enter, due);
    ok('hidden one hideEnter later, on the spot', [hid - enter, +b.x.toFixed(3), +b.z.toFixed(3), b.phase], [enterSteps * period, 28.4, 1.5, 'hidden']);
    still(mode === 'hold'); ok('prompt inside', b.prompt, 'E: get out');
    const t0 = b.steps; let left = false; for (let i = 0; i < 12 * hz && !s.over; i++) { still(mode === 'hold'); if (P.exiting > 0 || P.hidden !== H) left = true; }
    out.hold = { from: t0, steps: b.steps - t0, eDown: mode === 'hold', eye: +b.eye.toFixed(3), listener: n.C[2].awake ? +n.C[2].dP.toFixed(2) : null };
    ok(mode === 'hold' ? '12 s with E still down: stays in' : '12 s with E up: stays in', [left, b.phase, s.over], [false, 'hidden', false]);
    still(false); still(false); const again = b.steps + 1; still(true); let exiting = null, free = null;
    while (b.steps < again + 3 * hz && !s.over) { still(mode === 'hold'); if (exiting == null && P.exiting > 0) exiting = b.steps; if (exiting != null && b.phase === 'free') { free = b.steps; break; } }
    out.exit = { press: again, exiting, free, freeT: +(free / hz).toFixed(2), at: [+b.x.toFixed(3), +b.z.toFixed(3)], eye: +b.eye.toFixed(3) };
    ok('a fresh press gets out at the first rules step after it (seen one body step on)', exiting, Math.ceil(again / period) * period + 1);
    ok('out on the way-in place, alive', [+b.x.toFixed(3), +b.z.toFixed(3), b.phase, s.over], [28.4, 2.75, 'free', false]);
    ok('the night told one hide', told.filter(e => e[1] === 'hide').length, 1);
  } else {
    ok('prompt', b.prompt, `${NAME}: boarded off`);
    const press = b.steps + 1; let moved = false; still(true); out.saidAtPress = b.said;
    for (let i = 0; i < 2 * hz && !s.over; i++) { still(mode === 'hold'); if (P.entering > 0 || P.hidden >= 0 || b.phase !== 'free' || Math.hypot(b.x - 28.35, b.z - 2.75) > 1e-9) moved = true; }
    out.refusal = { press, said: out.saidAtPress, watchedSteps: 2 * hz };
    ok('the game says its line', out.saidAtPress, `${NAME}: boarded off.`);
    ok('no entry, no move, still free, alive', [moved, b.phase, P.hidden, s.over], [false, 'free', -1, false]);
    ok('the night told no hide', told.filter(e => e[1] === 'hide').length, 0);
    ok('the prompt is unchanged', b.prompt, `${NAME}: boarded off`);
  }
  out.end = { step: b.steps, t: n.t, over: s.over, awake: n.C.filter(c => c.awake).map(c => c.id) };
  out.pass = out.checks.every(c => c.startsWith('ok'));
  return out;
}
const T0 = Date.now(), WAITS = [66, 0, 15, 30, 45, 60, 75, 90, 105, 120, 150, 180];
const asked = process.argv.slice(2).map(a => a.split(':').map(Number)).filter(a => Number.isFinite(a[0]));          // seed or seed:wait
let jobs = asked;
if (process.argv[2] === 'scan') { const shut = []; for (let sd = 1; sd <= 60; sd++) if (walker(m, sd).n.hideOpen[H] === 0) shut.push(sd); jobs = shut.slice(0, 6).map(sd => [sd]); console.log('seeds 1 to 60 with H4 boarded:', shut.join(' ')); }
else if (!jobs.length) jobs = [[666, 66], [4, 66], [3, 30]];          // the pilot (H4 open), and two nights with H4 boarded: MEASURED Dec 21, 2026 at 45adddf
const all = []; let bad = 0;
const safe = (seed, mode, wait) => { try { return night(seed, mode, wait); } catch (e) { return { seed, mode, wait, pass: false, checks: ['FAIL threw: ' + String(e.stack).split('\n').slice(0, 5).join(' / ').slice(0, 600)] }; } };
for (const [seed, given] of jobs) {
  let wait = given, tried = [];
  if (wait === undefined) { for (const w of WAITS) { const r = safe(seed, 'hold', w); tried.push(`${w}:${r.pass ? 'pass' : r.end?.over ? 'caught ' + r.end.t : 'fail'}`); if (r.pass) { wait = w; break; } } console.log(`seed ${seed}: waits tried, s: ${tried.join('  ')}`); }
  if (wait === undefined) { bad++; console.log(`FAIL seed ${seed}: no wait of the list reaches H4 alive`); continue; }
  for (const mode of ['hold', 'tap']) {
    const r = safe(seed, mode, wait); all.push(r); if (!r.pass) bad++;
    console.log(`${r.pass ? 'PASS' : 'FAIL'} seed ${seed} wait ${wait} s, E ${mode}, H4 ${r.open ? 'open' : 'boarded'} | arrived ${r.arrived?.step} (${r.arrived?.t} s) | prompt "${r.prompt}" | ${r.open ? `press ${r.entry?.press} entering ${r.entry?.entering} hidden ${r.entry?.hidden} (${r.entry?.hiddenT} s) | held ${r.hold?.steps} steps | exit press ${r.exit?.press} exiting ${r.exit?.exiting} free ${r.exit?.free} (${r.exit?.freeT} s)` : `press ${r.refusal?.press} said "${r.refusal?.said}"`} | end ${r.end?.t} s over ${r.end?.over}`);
    for (const c of r.checks) if (!c.startsWith('ok')) console.log('   ' + c.slice(0, 500));
  }
}
const body = JSON.stringify({ tape: digest(tape), toWheel, runs: all }, null, 1);
if (process.env.H4_REPORT === 'yes') console.log(JSON.stringify(JSON.parse(body)));
if (process.argv.length===2) assert.equal(sha(body),'0fd809e4be594ddf1eb2531f74401b515cbcb76d903e875489116eeda70e7731');
console.log(`${all.length - bad} of ${all.length} passed; report sha256 ${sha(body)}; ${((Date.now() - T0) / 1000).toFixed(1)} s`);
process.exit(bad ? 1 : 0);
