// R550: seed 666, the first fault (J4) on foot from the first step of the night with the desktop's keys and mouse only.
// The planner: it plays the real session (src/game/session.js, body.js, src/sim/night.js through the walker of
// tools/lib/shelter-route.mjs) one body step at a time with intents made by desktop-keys.mjs, and WRITES DOWN the keys.
// What it reads to choose them is named: the body's own place and heading (to aim the mouse in whole pixels and to count
// whole steps of a leg), the walking grid's shortest road, the sound request for the Listener's music (the cue), the
// prompt, and the fault's own `fixedAt`. No place, heading, rule, creature or clock is written.
// From the repo root use --check to replay the locked tapes. With no option,
// print the planning grid and compare it against the checked-in inputs. Read only.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync as read } from 'node:fs';
import { LOOK, intent, fold, play } from './desktop-keys.mjs';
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
const seed = 666, CAP = Number(process.env.CAP ?? 120), NEAR = 0.5, FAR = 14, depart = Math.ceil(26.5 * hz), TAP = 6, TABLET = [1470, 1575];      // CAP: pixels of mouse in one body step at most; TAP: body steps E is down for a press
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), r4 = (v) => +v.toFixed(4);
export function open() {
  const W = walker(m, seed), { s, n, b } = W, L = n.C.find(c => c.id === 'listener');
  const S = { W, s, n, b, L, rows: [], trace: [], told: [], music: null, aware: null, sting: null, near: [1e9, null], marks: [] };
  s.onStep((sounds) => {
    for (const e of n.told || []) { if (['wake', 'hunt', 'aware', 'giveup', 'caught', 'hide', 'unhide', 'break', 'fixed', 'fix'].includes(e.type)) S.told.push(n.t + ' ' + e.type + (e.who ? ':' + e.who : '')); if (e.type === 'aware' && e.who === 'listener') S.aware ??= { step: b.steps, t: n.t, seen: e.seen }; }
    for (const a of sounds) { if (a.what === 'sting' && a.who === 'listener') S.sting ??= { step: b.steps, t: n.t }; const q = a.what === 'music' && a.near.find(c => c.who === 'listener'); if (q) S.music ??= { step: b.steps, t: n.t, far: r4(q.far) }; }
    if (L.awake && n.P.hidden < 0 && L.dP < S.near[0]) S.near = [r4(L.dP), n.t];
  });
  S.give = (i) => { W.step({ move: i.move, turn: i.turn, pace: i.pace, use: i.use, screen: i.tablet }); S.trace.push([b.steps, b.x, b.z, b.yaw, b.phase, i.tablet]); };
  let tab = false, was = false;
  S.key = (keys, dx = 0) => { const t = keys.includes('Tab'); if (t && !was) tab = !tab; was = t; S.rows.push([keys.join('+'), dx, 0]); S.give(intent(keys, dx, 0, LOOK, tab)); };
  S.mark = (what) => S.marks.push({ what, step: b.steps, t: n.t, at: [r4(b.x), r4(b.z)], yaw: r4(b.yaw), prompt: b.prompt, phase: b.phase });
  return S;
}
export const report = (S) => { const M = S.n.result ?? {}, j = S.n.jobs.find(q => q.code === 'J4');
  return { steps: S.b.steps, t: S.n.t, over: S.s.over, caught: S.s.over ? { by: M.caughtBy, t: M.tCatch, while: M.catchWhile } : null, at: [r4(S.b.x), r4(S.b.z)], yaw: r4(S.b.yaw), phase: S.b.phase, hidden: S.n.P.hidden,
    J4: j ? { fixedAt: j.fixedAt, prog: r4(j.prog), secs: j.secs } : null, music: S.music, aware: S.aware, sting: S.sting, nearest: S.near, told: S.told, marks: S.marks,
    every300: S.trace.filter(q => q[0] % 300 === 0).map(q => [q[0], r4(q[1]), r4(q[2]), r4(q[3])]), trace: sha(JSON.stringify(S.trace)) }; };
function plan(name, { lag, then, road, flight = null }) {
  const S = open(), { b, s, n, W } = S; let mode = 'walk', decided = null;
  const KEYS = { walk: ['KeyW'], sneak: ['KeyW', 'KeyZ'], run: ['KeyW', 'ShiftLeft'] };
  const due = () => decided == null && S.music && b.steps >= S.music.step + lag;
  const aim = (x, z) => Math.round(wrap(b.yaw - Math.atan2(-(x - b.x), -(z - b.z))) / LOOK);
  const face = (x, z) => { let px = aim(x, z); while (px !== 0 && !s.over) { const d = Math.max(-CAP, Math.min(CAP, px)); S.key([], d); px -= d; } };
  // one leg: the mouse turns the body to the mark at CAP pixels a step at most, the feet going on meanwhile (standing for it
  // only within NEAR m of the mark); then whole steps until the mark is within half a step, or passed
  const leg = (x, z, stop) => { let last = Infinity, faced = false; for (let k = 0; k < 90 * hz; k++) { if (s.over) return 'over'; if (stop?.()) return 'stop'; const d = Math.hypot(x - b.x, z - b.z); if (d <= pl[mode] / hz / 2) return 'there';
    let px = aim(x, z); if (faced && (Math.abs(px) < 4 || d < 0.15)) px = 0; const t = Math.max(-CAP, Math.min(CAP, px));
    if (px !== t && d < NEAR) { S.key([], t); continue; }
    if (px === t) { if (faced && t === 0 && d > last + 1e-9) return 'there'; faced = true; }
    last = px === t ? d : Infinity; S.key(KEYS[mode], t); } return 'stuck'; };
  // the road: the grid's shortest way, then straightened: from where the body stands it aims at the farthest cell of that way
  // (looking up to FAR m ahead) that a straight walk reaches with the body's own room test true all along, 5 cm either side too
  const cells = (a, c) => { const parent = new Int32Array(g.adj.length).fill(-1), queue = [a]; parent[a] = a; for (let i = 0; i < queue.length && parent[c] === -1; i++) { const k = queue[i]; for (let j = 0; j < g.along.length; j++) if (g.adj[k] & (1 << j)) { const q = k + g.along[j]; if (parent[q] < 0) { parent[q] = k; queue.push(q); } } } const out = [c]; while (out.at(-1) !== a) out.push(parent[out.at(-1)]); return out.reverse(); };
  const clear = (x, z) => { const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz), k = Math.max(1, Math.ceil(d / 0.04)), nx = -dz / (d || 1) * 0.05, nz = dx / (d || 1) * 0.05; for (let i = 0; i <= k; i++) { const u = b.x + dx * i / k, v = b.z + dz * i / k; if (!W.body.ok(u, v) || !W.body.ok(u + nx, v + nz) || !W.body.ok(u - nx, v - nz)) return false; } return true; };
  const follow = (cell, stop, how = road) => { if (how === 'grid') { const from = g.cell(b.x, b.z), pts = [g.centre(from), ...(from === cell ? [] : route(from, cell).map(k => g.centre(k)))]; for (const [x, z] of pts) { const r = leg(x, z, stop); if (r !== 'there') return r; } return 'there'; } for (let tries = 0; tries < 400; tries++) { const way = cells(g.cell(b.x, b.z), cell); let at = Math.min(1, way.length - 1); for (let i = at; i < way.length; i = (i + 3 < way.length || i === way.length - 1) ? i + 3 : way.length - 1) { const [x, z] = g.centre(way[i]); if (Math.hypot(x - b.x, z - b.z) > FAR) break; if (clear(x, z)) at = i; else if (at > 1) break; } const [x, z] = g.centre(way[at]), r = leg(x, z, stop); if (r === 'over' || r === 'stop') return r; if (way.length === 1 || (at === way.length - 1 && r === 'there')) return 'there'; } return 'lost'; };
  while (b.steps < depart && !s.over) S.key(TABLET.includes(b.steps) ? ['Tab'] : []);         // the lead's own: the tablet up after step 1470, down after 1575
  S.mark('leaves');
  const job = W.body.jobs.find(q => q.code === 'J4'), H = W.body.hides.find(q => q.code === 'H15'), jn = () => n.jobs.find(q => q.code === 'J4');
  let r = follow(g.cell(data.map.jobs.find(j => j.code === 'J4').x, data.map.jobs.find(j => j.code === 'J4').y), () => { if (!due()) return false; decided = b.steps; S.mark('answers the music: ' + then); if (then === 'sneak') { mode = 'sneak'; return false; } return true; });
  if (r === 'stop') {
    // runs for the way in of H15 and presses E at the first step the screen offers the spot, the feet still going
    const offered = () => b.prompt.includes('hide in here (' + H.name + ')');
    mode = 'run'; r = follow(g.cell(H.ex, H.ez), offered, flight ?? road); S.mark((r === 'stop' ? 'H15 offered' : 'at the way in of H15: ' + r));
    if (!s.over) { for (let i = 0; i < TAP && !s.over; i++) { S.key(r === 'stop' ? [...KEYS.run, 'KeyE'] : ['KeyE']); if (i === 0) S.mark('E down'); } S.mark('E let go'); let seen = false; for (let i = 0; i < 20 * hz && !s.over; i++) { S.key([]); if (!seen && n.P.hidden === H.i && n.P.entering <= 0) { seen = true; S.mark('hidden'); } } }
  } else if (r === 'there') {
    S.mark('at the wheel');
    if (Math.hypot(job.wx - b.x, job.wz - b.z) > 0.05) { face(job.wx, job.wz); S.mark('faces the wheel'); }
    let done = false; for (let i = 0; i < 90 * hz && !s.over && !done; i++) { S.key(['KeyE']); if (i === 0) S.mark('E down'); if (jn().fixedAt >= 0) { done = true; S.mark('fixed'); } }
    for (let i = 0; i < 15 && !s.over; i++) S.key(['KeyE']); if (!s.over) S.mark('E let go');
    for (let i = 0; i < 20 * hz && !s.over; i++) S.key([]);
  } else S.mark('road ended: ' + r);
  if (!s.over) S.mark('end, alive');
  const tape = fold(S.rows), expect = report(S);
  // the same tape played blind into a new night: it must give the same night
  const T = open(); play(tape, (i) => T.give(i), () => T.s.over); const again = report(T);
  assert.deepEqual({ ...again, marks: 0 }, { ...expect, marks: 0 }, name + ': the tape played blind gives another night');
  return { name, lag, then, decided, tape, expect };
}
if (process.argv.includes('--check')) {       // plays the written tapes blind and holds each to what is written beside it
  const { tapes } = await import('./first-fault-keys.mjs');
  for (const [k, p] of Object.entries(tapes)) { if (!p) { console.log(k, 'none'); continue; } const T = open(); play(p.tape, (i) => T.give(i), () => T.s.over); const e = report(T);
    assert.deepEqual({ ...e, marks: 0 }, { ...p.expect, marks: 0 }, k); console.log(`${k} (${p.name}) ${e.steps} steps, ${e.over ? 'caught ' + e.caught.t + ' s (' + e.caught.while + ')' : 'alive ' + e.t + ' s'}, J4 fixed ${e.J4.fixedAt}, trace ${e.trace}`); }
  console.log('FIRST FAULT KEYS PASS'); process.exit(0);
}
const rows = [];
for (const road of (process.env.ROADS ?? 'grid').split(',')) for (const [then, lags, flight] of [['sneak', [0, 15, 30, 60, 90, 120, 180]], ['hide', [0, 15, 30, 45, 60]], ...(road === 'grid' ? [['hide', [0, 15, 30, 45, 60], 'straight']] : [])]) for (const lag of lags) {
  let p; try { p = plan(`${road}-${then}${flight ? '(' + flight + ')' : ''}-${lag}`, { lag, then, road, flight }); p.road = road; p.flight = flight ?? road; } catch (e) { console.log(`${road}-${then}${flight ? '(' + flight + ')' : ''}-${lag} ERROR ${String(e.stack).split('\n').slice(0, 3).join(' / ').slice(0, 400)}`); continue; }
  rows.push(p); const e = p.expect, mk = (w) => e.marks.find(q => q.what.startsWith(w));
  console.log(`${p.name.padEnd(26)} lag ${(lag / hz).toFixed(2)} s | music ${e.music?.step} (${e.music?.t} s, ${e.music?.far} m) aware ${e.aware?.t} sting ${e.sting?.t ?? '-'} | answers at step ${p.decided} | ${then === 'sneak' ? `wheel ${mk('at the wheel')?.step ?? '-'} E down ${mk('E down')?.step ?? '-'} fixed ${e.J4?.fixedAt}` : `offered ${mk('H15 offered')?.step ?? mk('at the way in')?.step ?? '-'} E down ${mk('E down')?.step ?? '-'} hidden ${mk('hidden')?.t ?? '-'}`} | J4 ${e.J4?.prog}/${e.J4?.secs} | ${e.over ? `CAUGHT ${e.caught.t} s (${e.caught.while})` : `alive ${e.t} s`} | nearest ${e.nearest} | tape ${p.tape.length} rows ${e.steps} steps | ${e.told.join('; ')}`);
}
const pick = (then, f) => rows.filter(p => p.then === then).filter(f).sort((a, c) => (a.road === 'grid' ? 0 : 1) - (c.road === 'grid' ? 0 : 1));
const ease = pick('sneak', p => !p.expect.over && p.expect.J4?.fixedAt >= 0 && p.lag >= 30)[0] ?? pick('sneak', p => !p.expect.over && p.expect.J4?.fixedAt >= 0)[0] ?? pick('sneak', p => p.expect.marks.some(q => q.what === 'E down'))[0] ?? pick('sneak', () => true)[0];
const flee = pick('hide', p => !p.expect.over && p.road === 'grid').at(-1) ?? pick('hide', p => !p.expect.over).at(-1) ?? null, late = pick('hide', p => p.expect.over && (!flee || (p.road === flee.road && p.flight === flee.flight && p.lag > flee.lag)))[0] ?? null;
const tapes = { ease, flee, late };
const text = `// R550, made by first-fault-keys-plan.mjs at ${JSON.stringify(process.env.BUILD ?? 'ba81eebcecf2191085ad932b710e2889ce535b81')}: seed 666, the first fault (J4, the Storage wheel) on foot with desktop keys.\n// Each: tape (rows [n, keys, dx, dy], see desktop-keys.mjs) and expect (what the Node walker measured playing that tape blind).\n// ease: walks at 26.5 s, sneaks from the music, faces the wheel, holds E. flee: runs to H15 from the music and hides. late: the same, later, and is caught (null where none was found).\nexport * from './desktop-keys.mjs';\nexport const seed = ${seed}, hz = ${hz}, departStep = ${depart};\nexport const tapes = ${JSON.stringify(tapes)};\n`;
console.log(`PLANNED ${rows.length}; tapes ease ${ease?.name} flee ${flee?.name} late ${late?.name}; helper sha256 ${sha(text)}`);
if (CAP === 120 && (!process.env.ROADS || process.env.ROADS === 'grid')) {
  const { tapes: frozen } = await import('./first-fault-keys.mjs');
  assert.deepEqual(tapes, frozen, 'changed planning grid');
  console.log('First fault key choices match the locked inputs.');
}
