// R535 (the lead's mail 1036 of Dec 21, 2026): who holds the amp cupboard's stand-in door (J9, "Open the amp cupboard and pull
// the plug") when the closed hand goes down or up from its handle. A hand takes the handle within `fix.grip` (120 mm) and
// held it until it was `fix.hold` (200 mm) from the way the handle has still to go; so a hand 199 mm under the handle held
// it still, and swung around the hinge down there it was paid for the door (the ghost grip). The candidate lets go when
// the hand is more than `fix.grip` over or under the handle's height.
// A check in node of the real src/xr/fix.js under the real rules: the night (src/sim/night.js), the body and the session
// (src/game/), seed 54 with the guard waiting at J1's place, where J9 breaks at 29 s. The hand is made up: where its grip is
// and whether it is closed, one body step at a time; `use` is what fix.step answers. No browser, no page, no headset, no
// picture: nothing here is drawn, and how a real hand finds the handle is UNKNOWN. STATED, not seen.
// R536 (the lead's mail of 11:40 AM, Dec 21): the same of the stand-in plug. A closed hand off the plug's straight line
// (150 mm under it, say) still held it and was paid for pulling out there. The candidate lets go when the hand is more
// than `fix.grip` off the line, across it (over, under, to either side; along it adds nothing).
//   node tools/xrgrip.mjs                     the candidate: exit 0 when every line passed
//   --parent          what is expected of the plug is the parent's behaviour (a69c841e: the door's fix, not the plug's)
//   --fix <file>      that file is read in the place of src/xr/fix.js (the build's own, for the comparison)
//   --original        what is expected is the build's own behaviour: the ghost grip is paid (the exploit is there)
//   --out <file>      the observations are written there;  --same <file>: the walks that must not change are compared with it
import { register } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1] ?? null; };
const ORIGINAL = process.argv.includes('--original'), PARENT = process.argv.includes('--parent'), PLUGOLD = ORIGINAL || PARENT, FIX = arg('--fix'), OUT = arg('--out'), SAME = arg('--same');
register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export async function load(url, context, next) {
  if (url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8') + ';' };
  if (url.endsWith('/src/world/props.js')) return { format: 'module', shortCircuit: true, source: 'export const propBody = () => null;' };
  if (url.endsWith('/src/xr/fix.js') && ${JSON.stringify(FIX)}) return { format: 'module', shortCircuit: true, source: readFileSync(${JSON.stringify(FIX)}, 'utf8') };
  return next(url, context);
}`), import.meta.url);

const root = fileURLToPath(new URL('..', import.meta.url)); process.chdir(root);
const THREE = await import('three');
const { XR } = await import('../src/xr/numbers.js');
const { makeFix } = await import('../src/xr/fix.js');
const { loadWorld } = await import('./lib/world-node.mjs');
const { createSim } = await import('../src/sim/night.js');
const { makeBody } = await import('../src/game/body.js');
const { openSession } = await import('../src/game/session.js');
const { byHandOf, wordsOf, atEdgeOf, blankIntent } = await import('../src/game/input.js');
const { BODY_HZ, BODY_PER_RULE } = await import('../src/core/time.js');
const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));
const MAP = read('data/map.json'), RULES = read('config/rules.json'), FREE = new Uint8Array(readFileSync(root + 'data/free.u8'));
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const JOB = MAP.jobs.find((j) => j.code === 'J9'), WAIT = MAP.jobs.find((j) => j.code === 'J1'), SEED = 54, F = XR.fix;
const found = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.code === 'string' && /^J\d+$/.test(o.code) && Number.isFinite(o.wx)) found.push(o); else Object.values(o).forEach(walk); } })(MAP);
const JOBPLUG = (XR.fix.jobs ?? XR.jobs)?.J9?.parts?.find((q) => q.name === 'plug') ?? null, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const jobs = found.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: j.wx, wz: j.wy, secs: j.secs }));

let passed = 0; const failed = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
const r3 = (v) => (v === null || v === undefined ? null : Math.round(v * 1000) / 1000), r6 = (v) => (v === null || v === undefined ? null : Math.round(v * 1e6) / 1e6);

// one night up to the fault, the guard at the cupboard. Gives what a walk needs: one(hand, grab, what) is one body step
// (the hand's answer, one step of the night, two pictures); door(), plug(): the two parts as the source's state tells them
function night() {
  const game = { body: { jobs, state: {} }, live: { dt: 1 / BODY_HZ }, things: { grips: () => [] }, session: null };
  const fix = makeFix({ scene: new THREE.Scene(), game });
  const body = makeBody({ nav, sight, rules: RULES, map: MAP, free: FREE }), b = body.state;
  let intent = blankIntent(), was = false;
  const source = { name: 'headset', read: () => intent, byHand: (code) => fix.byHand(code), handPart: (code, done) => fix.handPart(code, done) };
  body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
  const s = openSession({ sim, map: MAP, nav, rules: RULES, seed: SEED, body, source }), n = s.night; game.session = s;
  body.put(WAIT.x, WAIT.y, WAIT.wx, WAIT.wy);
  let j = null; for (let i = 0; i < 200 * BODY_HZ && !s.over && !(j = n.jobs.find((q) => q.code === 'J9' && q.fixedAt < 0)); i++) s.step();
  if (!j) return null;
  const brokeStep = b.steps; body.put(JOB.x, JOB.y, JOB.wx, JOB.wy, 1.25);
  const picture = () => fix.frame({ presenting: true, dt: 1 / (2 * BODY_HZ), at: [JOB.x, JOB.y] });
  const parts = () => fix.state().pieces.J9.parts, rows = [];
  const one = (hand, grab, what) => {
    const closed = grab && !was; was = grab;
    const use = fix.step(b, { left: hand ? { grip: hand, tip: hand } : null, right: null, head: [b.x, b.eye, b.z] }, { closed, grab, full: false, closedR: false, grabR: false });
    intent = { ...blankIntent(), use }; s.step(); picture(); picture();
    const [d, g] = parts();
    rows.push({ what, step: b.steps - brokeStep, use, prog: j.prog, fixed: j.fixedAt >= 0, over: !!s.over, focus: b.focus?.o?.code ?? null, dy: hand ? r6(hand[1] - d.handle[1]) : null,
      door: [d.held, d.takes, d.lets, r3(d.angle), r6(d.far), r6(d.off), r6(d.pull)], plug: [g.held, g.takes, g.lets, r6(g.far), r6(g.off), r6(g.pull)] });
    return rows[rows.length - 1];
  };
  picture(); for (let i = 0; i < 20; i++) one(null, false, 'arrive');
  const d0 = parts()[0], h = [d0.way[0][0], d0.way[0][1], d0.way[16][2]], arm = d0.way[16][0] - d0.way[0][0];
  // where a hand is at `a` degrees around the hinge from the shut door, `dy` m over the handle's height
  const at = (a, dy = 0) => { const k = (a * Math.PI) / 180, u = d0.way[0], v = d0.way[16]; return [h[0] + (u[0] - h[0]) * Math.cos(k) + (v[0] - h[0]) * Math.sin(k), h[1] + dy, h[2] + (u[2] - h[2]) * Math.cos(k) + (v[2] - h[2]) * Math.sin(k)]; };
  return { j, b, s, rows, one, at, arm, door: () => parts()[0], plug: () => parts()[1], brokeStep, brokeAt: j.brokeAt };
}
// steps of a walk: `n` body steps, the hand where f(k / n) says
const go = (N, n, f, grab, what) => { for (let k = 1; k <= n && !N.s.over; k++) N.one(f(k / n), grab, what); };
const until = (N, f, grab, what, done, most = 2 * BODY_HZ) => { for (let i = 0; i < most && !done() && !N.s.over; i++) N.one(f(), grab, what); };
// the plug, as a hand does it: the open hand goes to it, closes, pulls it out along its line at 0.2 m a second and holds
function plugOut(N, from, dy = 0) {
  const g = N.plug(), A = g.way[0], B = g.way[16], on = (k, y = 0) => [A[0] + (B[0] - A[0]) * k, A[1] + y, A[2] + (B[2] - A[2]) * k];
  go(N, 10, (k) => from.map((v, i) => v + (on(0)[i] - v) * k), false, 'to the plug');
  go(N, 3, () => on(0), true, 'plug taken');
  if (dy) go(N, 10, (k) => on(0, dy * k), true, 'plug: the hand goes down');
  go(N, 36, (k) => on(k, dy), true, 'plug pulled');
  until(N, () => on(1, dy), true, 'plug held', () => N.j.fixedAt >= 0);
  go(N, 10, () => on(1, dy), false, 'after');
}
// how often the door was let go before its second was paid in full (the hand lets it go by itself when the plug's turn comes)
const early = (N) => { const R = N.rows.filter((r) => r.prog < 1); return R.length ? R[R.length - 1].door[2] : 0; };
const sum = (N, more = {}) => { const R = N.rows, last = R[R.length - 1], work = R.find((r, i) => i > 0 && r.prog > R[i - 1].prog), fixed = R.find((r) => r.fixed);
  return { ...more, prog: last.prog, fixed: last.fixed, doorAngle: last.door[3], firstWork: work?.step ?? null, fixedStep: fixed?.step ?? null, door: last.door.slice(0, 3), plug: last.plug.slice(0, 3), steps: R.length, sha: createHash('sha256').update(JSON.stringify(R)).digest('hex').slice(0, 16) }; };

// N. the door and the plug as they are meant: at the handle's height (or `dy(k)` over it), `v` degrees a body step, `path`
// the angles gone through; then the plug (`low`: the hand that far under the plug's line while it pulls)
function normal({ v = 2, dy = () => 0, path = [0, 90], low = 0, still = false } = {}) {
  const N = night(); if (!N) return null;
  go(N, 3, () => N.at(0), true, 'door taken');
  if (still) { go(N, 90, () => N.at(0), true, 'door held, not moved'); return sum(N, { doorProg: N.j.prog }); }
  let k0 = 0; const all = path.slice(1).reduce((t, a, i) => t + Math.abs(a - path[i]), 0);
  for (let i = 1; i < path.length; i++) { const a0 = path[i - 1], a1 = path[i], n = Math.max(1, Math.round(Math.abs(a1 - a0) / v)), base = k0; go(N, n, (k) => N.at(a0 + (a1 - a0) * k, dy(base + (k * Math.abs(a1 - a0)) / all)), true, 'door swung'); k0 += Math.abs(a1 - a0) / all; }
  until(N, () => N.at(90, dy(1)), true, 'door held open', () => N.j.prog >= 1);
  const doorProg = N.j.prog, doorAt = N.rows[N.rows.length - 1].step; go(N, 3, () => N.at(90, dy(1)), false, 'door let go');
  plugOut(N, N.at(90, dy(1)), low);
  return sum(N, { doorProg, doorAt });
}
// G. the lead's exploit: the grip closed on the middle of the handle, down (or up) `deep` m, a quarter turn around the hinge
// down there, held, back to the handle's height still squeezed, let go, and taken again on purpose; then door and plug
function ghost(sign, deep = 0.199) {
  const N = night(); if (!N) return null;
  const mark = () => { const r = N.rows[N.rows.length - 1]; return { prog: r.prog, held: r.door[0], takes: r.door[1], lets: r.door[2], angle: r.door[3] }; };
  go(N, 3, () => N.at(0), true, 'door taken'); const taken = mark();
  go(N, 20, (k) => N.at(0, sign * deep * k), true, 'down'); const down = mark();
  const letAt = N.rows.find((r) => r.what === 'down' && !r.door[0]);
  go(N, 45, (k) => N.at(90 * k, sign * deep), true, 'swung down there'); go(N, 60, () => N.at(90, sign * deep), true, 'held down there'); const low = mark();
  const lowLets = early(N);
  const paidLow = N.rows.filter((r, i) => i > 0 && r.prog > N.rows[i - 1].prog && Math.abs(r.dy) > F.grip + 1e-9).length;
  go(N, 20, (k) => N.at(90, sign * deep * (1 - k)), true, 'back, still squeezed'); go(N, 20, () => N.at(90), true, 'at its height, still squeezed'); const back = mark();
  go(N, 5, () => N.at(90), false, 'let go'); const open = mark();
  const a0 = N.door().angle; go(N, 5, () => N.at(a0), false, 'the open hand at the handle'); go(N, 3, () => N.at(a0), true, 'taken again'); const again = mark();
  go(N, Math.max(1, Math.round((90 - a0) / 2)), (k) => N.at(a0 + (90 - a0) * k), true, 'door swung'); until(N, () => N.at(90), true, 'door held open', () => N.j.prog >= 1); const swung = mark();
  go(N, 3, () => N.at(90), false, 'door let go'); plugOut(N, N.at(90));
  return sum(N, { taken, down, letDy: letAt ? letAt.dy : null, low, lowLets, paidLow, back, open, again, swung });
}
// D. a dip: the grip closed on the handle, `dy` m away and back to the handle itself still squeezed (no swing), held
// there, swung a quarter turn still squeezed; then the grip opened, closed at the handle, and the door swung
function dip(dy) {
  const N = night(); if (!N) return null;
  const mark = () => { const r = N.rows[N.rows.length - 1]; return [r.door[0], r.door[1], r.door[2], r.prog]; };
  go(N, 3, () => N.at(0), true, 'door taken'); go(N, 12, (k) => N.at(0, dy * k), true, 'away'); const away = mark();
  go(N, 12, (k) => N.at(0, dy * (1 - k)), true, 'back at the handle, still squeezed'); go(N, 20, () => N.at(0), true, 'at the handle, still squeezed'); const back = mark();
  go(N, 45, (k) => N.at(90 * k), true, 'swung, still squeezed'); go(N, 60, () => N.at(90), true, 'held open, still squeezed'); const swung = mark(), lets = early(N);
  const a0 = N.door().angle; go(N, 5, () => N.at(a0), false, 'let go'); go(N, 3, () => N.at(a0), true, 'taken again'); const again = mark();
  go(N, Math.max(1, Math.round((90 - a0) / 2)), (k) => N.at(a0 + (90 - a0) * k), true, 'door swung'); until(N, () => N.at(90), true, 'door held open', () => N.j.prog >= 1); go(N, 20, () => N.at(90), false, 'after');
  return sum(N, { dy, away, back, swung, lets, again });
}
// ---- (R536) the plug. The door is done as it is meant; then the open hand goes to the plug.
// on(k, d, dir): where a hand is at `k` of the plug's line (more than 1: beyond its end), `d` m off it toward `dir`
// ([to the side, up]); wide(hand): m a hand is off the line, across it (worked out here, not by the source); share(): where the plug is drawn
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
function plugNight() {
  const N = night(); if (!N) return null;
  go(N, 3, () => N.at(0), true, 'door taken'); go(N, 45, (k) => N.at(90 * k), true, 'door swung'); until(N, () => N.at(90), true, 'door held open', () => N.j.prog >= 1); go(N, 3, () => N.at(90), false, 'door let go');
  const g = N.plug(), A = g.way[0], B = g.way[16], L = Math.hypot(...sub(B, A)), ax = sub(B, A).map((v) => v / L), side = [ax[2], 0, -ax[0]];
  N.level = Math.abs(ax[1]) < 1e-9; N.L = L;                                                   // the line is level: `side` is level and across it
  N.on = (k, d = 0, dir = [0, 0]) => A.map((v, i) => v + ax[i] * L * k + side[i] * d * dir[0] + (i === 1 ? d * dir[1] : 0));
  N.wide = (hand) => { const w = sub(hand, A), k = dot(w, ax); return Math.hypot(...w.map((v, i) => v - ax[i] * k)); };
  N.share = () => r3(dot(sub(N.plug().handle, A), ax) / L);
  const one = N.one; N.one = (hand, grab, what) => { const r = one(hand, grab, what); r.wide = hand ? r6(N.wide(hand)) : null; return r; };
  go(N, 10, (k) => mix(N.at(90), N.on(0), k), false, 'to the plug');
  return N;
}
const pm = (N) => { const r = N.rows[N.rows.length - 1]; return [r.plug[0], r.plug[1], r.plug[2], r.prog]; };
// how often the plug was let go before the fault was fixed; how many counts were paid to a hand more than `fix.grip` off the line
const plugEarly = (N) => { const R = N.rows.filter((r) => !r.fixed); return R.length ? R[R.length - 1].plug[2] : 0; };
const paidOff = (N) => N.rows.filter((r, i) => i > 0 && r.prog > N.rows[i - 1].prog && r.wide > F.grip + 1e-9).length;
// PE. the grip closed on the plug, the hand `d` m off its line toward `dir`, pulled all along out there (`jitter` m of
// trembling across), held; `past` m: pulled on that far beyond the line's end (along it)
function plugEdge(dir, d, { jitter = 0, past = 0 } = {}) {
  const N = plugNight(); if (!N) return null; const end = 1 + past / N.L;
  go(N, 3, () => N.on(0), true, 'plug taken'); if (d) go(N, 12, (k) => N.on(0, d * k, dir), true, 'across');
  go(N, Math.round(36 * end), (k) => N.on(end * k, d + jitter * Math.sin(k * 40), dir), true, 'plug pulled there'); until(N, () => N.on(end, d, dir), true, 'plug held there', () => N.j.fixedAt >= 0, 60);
  const there = pm(N), lets = plugEarly(N), off = paidOff(N); go(N, 10, () => N.on(end, d, dir), false, 'after');
  return sum(N, { d, there, lets, off, level: N.level });
}
// PG. the ghost grip at the plug: the grip closed on it, `d` m off its line, pulled all along out there, held, back to
// the plug itself still squeezed, pulled along the line still squeezed, let go, taken again on purpose and pulled
function plugGhost(dir, d = 0.199, half = false) {
  const N = plugNight(); if (!N) return null; let s0 = 0;
  go(N, 3, () => N.on(0), true, 'plug taken'); const taken = pm(N);
  if (half) { go(N, 18, (k) => N.on(0.5 * k), true, 'pulled half, on the line'); go(N, 40, () => N.on(0.5), true, 'held at half'); s0 = 0.5; } const before = pm(N);
  go(N, 20, (k) => N.on(s0, d * k, dir), true, 'across'); const away = pm(N), letAt = N.rows.find((r) => r.what === 'across' && !r.plug[0]);
  go(N, 36, (k) => N.on(s0 + (1 - s0) * k, d, dir), true, 'pulled out there'); go(N, 60, () => N.on(1, d, dir), true, 'held out there'); const out = pm(N), off = paidOff(N), outAt = N.share(), early = plugEarly(N);
  const s1 = N.share(); go(N, 20, (k) => mix(N.on(1, d, dir), N.on(s1), k), true, 'back to the plug, still squeezed'); go(N, 20, () => N.on(s1), true, 'at the plug, still squeezed'); const back = pm(N);
  go(N, 36, (k) => N.on(s1 + (1 - s1) * k), true, 'pulled on the line, still squeezed'); go(N, 30, () => N.on(1), true, 'held at the end, still squeezed'); const pulled = pm(N);
  go(N, 5, () => N.on(1), false, 'let go'); const s2 = N.share(); go(N, 5, () => N.on(s2), false, 'the open hand at the plug'); go(N, 3, () => N.on(s2), true, 'taken again'); const again = pm(N);
  go(N, 36, (k) => N.on(s2 + (1 - s2) * k), true, 'plug pulled'); until(N, () => N.on(1), true, 'plug held', () => N.j.fixedAt >= 0); go(N, 10, () => N.on(1), false, 'after');
  return sum(N, { taken, before, away, letWide: letAt ? letAt.wide : null, out, off, outAt, early, back, pulled, again });
}
// T. around the edge: the grip closed on the handle, the hand `dy` m over it, a quarter turn there, held
function edge(dy) {
  const N = night(); if (!N) return null;
  go(N, 3, () => N.at(0), true, 'door taken'); go(N, 12, (k) => N.at(0, dy * k), true, 'to its height');
  go(N, 45, (k) => N.at(90 * k, dy), true, 'swung there'); go(N, 60, () => N.at(90, dy), true, 'held there');
  const r = N.rows[N.rows.length - 1]; return sum(N, { dy, held: r.door[0], lets: early(N), angle: r.door[3] });
}

const Q = Math.SQRT1_2, DIRS = { under: [0, -1], over: [0, 1], 'to one side': [1, 0], 'to the other side': [-1, 0], 'under and to one side': [Q, -Q], 'over and to the other side': [-Q, Q] };
const t0 = Date.now(), obs = {};
ok('the numbers: the take 120 mm, the hold 200 mm, the fault 2 s, 15 body steps a count', [F.grip, F.hold, JOB.secs, BODY_PER_RULE], [0.12, 0.2, 2, 15]);
// the walks that must be the same in the build's own source and in the candidate
const SAMES = { 'normal': () => normal(), 'normal, fast (6 degrees a step)': () => normal({ v: 6 }), 'normal, slow (1.6 degrees a step)': () => normal({ v: 1.6 }),
  'normal, there and back (0, 50, 25, 90)': () => normal({ path: [0, 50, 25, 90] }), 'normal, the hand rising to 110 mm over': () => normal({ dy: (k) => 0.11 * k }),
  'normal, the hand sinking to 110 mm under': () => normal({ dy: (k) => -0.11 * k }), 'normal, the hand weaving 60 mm': () => normal({ dy: (k) => 0.06 * Math.sin(k * 12) }),
  'the door held and not moved': () => normal({ still: true }), 'the plug pulled 110 mm under its line': () => normal({ low: -0.11 }),
  // (R536) the plug, not as it is meant, and not to change: within the band every way across, trembling at the band's edge, beyond the line's end
  ...Object.fromEntries(Object.entries(DIRS).map(([w, dir]) => [`plug 119 mm ${w}`, () => plugEdge(dir, 0.119)])),
  'plug 60 mm under': () => plugEdge(DIRS.under, 0.06), 'plug 115 mm under, trembling 4 mm': () => plugEdge(DIRS.under, 0.115, { jitter: 0.004 }), 'plug 115 mm to one side, trembling 4 mm': () => plugEdge(DIRS['to one side'], 0.115, { jitter: 0.004 }),
  'plug pulled 150 mm beyond its end, on the line': () => plugEdge([0, 0], 0, { past: 0.15 }), 'plug pulled 150 mm beyond its end, 100 mm under': () => plugEdge(DIRS.under, 0.1, { past: 0.15 }),
  'edge +119.9 mm': () => edge(0.1199), 'edge -119.9 mm': () => edge(-0.1199), 'edge +60 mm': () => edge(0.06), 'edge -60 mm': () => edge(-0.06) };
for (const [name, f] of Object.entries(SAMES)) obs[name] = f();
const n0 = obs.normal;
ok('seed 54, the guard at J1\'s place: J9 breaks and is the fault in front of the guard', [!!n0, n0?.fixed], [true, true]);
ok('normal: one take and one let of the door, one of the plug; the door is paid 1 s, the fault is fixed', [n0.door, n0.plug, n0.doorProg, n0.prog, n0.fixed], [[false, 1, 1], [false, 1, 1], 1, 2, true]);
for (const name of Object.keys(SAMES).filter((k) => k.startsWith('normal,'))) ok(`${name}: the door paid 1 s in one grip, the fault fixed`, [obs[name].door, obs[name].doorProg, obs[name].fixed], [[false, 1, 1], 1, true]);
ok('the door held and not moved is paid nothing (R454)', [obs['the door held and not moved'].doorProg, obs['the door held and not moved'].door], [0, [true, 1, 0]]);
ok('the plug pulled 110 mm under its line (within the band) is held and paid', [obs['the plug pulled 110 mm under its line'].plug, obs['the plug pulled 110 mm under its line'].fixed], [[false, 1, 1], true]);
// ---- (R536) the plug
ok('the plug\'s line is level, 120 mm long', [obs['plug 60 mm under'].level, r3(far(JOBPLUG.a, JOBPLUG.b))], [true, 0.12]);
for (const name of Object.keys(SAMES).filter((k) => k.startsWith('plug '))) ok(`${name}: paid, the fault fixed in the one grip, never let go before that`, [obs[name].there[1], obs[name].there[3], obs[name].lets, obs[name].fixed, obs[name].plug], [1, 2, 0, true, [false, 1, 1]]);
{ const o = obs['the plug pulled 150 mm under its line'] = normal({ low: -0.15 });
  if (PLUGOLD) ok('PARENT: the plug pulled 150 mm under its line is held and paid (the lead\'s control of VR 322)', [o.plug, o.fixed, o.prog], [[false, 1, 1], true, 2]);
  else ok('the plug pulled 150 mm under its line: let go, nothing paid for it, the fault not fixed', [o.plug, o.fixed, o.prog], [[false, 1, 1], false, 1]); }
for (const [w, dir] of Object.entries(DIRS)) for (const d of w.includes(' and ') ? [0.121] : [0.121, 0.16, 0.19]) { const o = obs[`plug ${d * 1000} mm ${w}`] = plugEdge(dir, d);
  if (PLUGOLD) ok(`PARENT plug ${d * 1000} mm ${w}: held out there and paid for all of it, never let go before the fault was fixed`, [o.there[1], o.there[3], o.lets, o.off, o.fixed], [1, 2, 0, 4, true]);
  else ok(`plug ${d * 1000} mm ${w}: let go, nothing paid, the fault not fixed`, [o.there, o.off, o.fixed], [[false, 1, 1, 1], 0, false]); }
for (const [w, dir] of Object.entries(DIRS).slice(0, 4)) { const o = obs[`plug 200.1 mm ${w}`] = plugEdge(dir, 0.2001); ok(`plug 200.1 mm ${w}, beyond the hold: let go, nothing paid`, [o.there, o.off, o.fixed], [[false, 1, 1, 1], 0, false]); }
for (const [w, dir] of Object.entries(DIRS)) for (const half of w.includes(' and ') ? [false] : [false, true]) { const d = half ? 0.16 : 0.199, at = half ? 1.5 : 1, name = `plug ghost ${d * 1000} mm ${w}${half ? ', after half its pull on the line' : ''}`, g = obs[name] = plugGhost(dir, d, half);
  ok(`${name}: the grip on the plug takes it${half ? ', half its pull is paid' : ''}`, [g.taken, g.before], [[true, 1, 0, 1], [true, 1, 0, at]]);
  if (PLUGOLD) {
    ok(`PARENT ${name}: out there it is still held`, [g.away, g.letWide], [[true, 1, 0, at], null]);
    ok(`PARENT ${name}: pulled out there it is paid the rest in the one grip, the fault fixed, never let go before that`, [g.out[1], g.out[3], g.early, g.off], [1, 2, 0, half ? 2 : 4]);
  } else {
    ok(`${name}: let go at the first step more than 120 mm off the line; what was paid stays`, [g.away, g.letWide > 0.12 && g.letWide <= 0.12 + d / 20 + 1e-9], [[false, 1, 1, at], true]);
    ok(`${name}: pulled and held out there: nothing paid, the plug where it was`, [g.out, g.off, g.outAt], [[false, 1, 1, at], 0, half ? 0.5 : 0]);
    ok(`${name}: back at the plug, still squeezed: not taken; pulled along the line still squeezed: nothing paid`, [g.back, g.pulled], [[false, 1, 1, at], [false, 1, 1, at]]);
    ok(`${name}: let go and squeezed again at the plug: taken, pulled, the fault fixed`, [g.again, g.prog, g.fixed, g.plug], [[true, 2, 1, at], 2, true, [false, 2, 2]]);
  } }
for (const dy of [0.1199, -0.1199, 0.06, -0.06]) { const o = obs[`edge ${dy > 0 ? '+' : '-'}${Math.abs(dy) * 1000} mm`]; ok(`within the band (${dy * 1000} mm): never let go before the door is paid its 1 s`, [o.lets, o.prog, o.angle], [0, 1, 90]); }
// beyond the hold both let go and pay nothing (the candidate lets go sooner on the way there, so the steps are not the same)
for (const dy of [0.2001, -0.2001]) { const o = obs[`edge ${dy > 0 ? '+' : '-'}${Math.abs(dy) * 1000} mm`] = edge(dy); ok(`beyond the hold (${dy * 1000} mm): let go, nothing paid`, [o.held, o.lets, o.prog, o.angle], [false, 1, 0, 0]); }
// the walks that differ: between the take's band and the hold
for (const dy of [0.1201, -0.1201, 0.16, -0.16, 0.19, -0.19]) { const o = obs[`edge ${dy > 0 ? '+' : '-'}${Math.abs(dy) * 1000} mm`] = edge(dy);
  if (ORIGINAL) ok(`ORIGINAL, ${dy * 1000} mm: the hand is held to hold the door and is paid for all of it`, [o.lets, o.prog, o.angle], [0, 1, 90]);
  else ok(`${dy * 1000} mm: let go, nothing paid, the door shut`, [o.held, o.lets, o.prog, o.angle], [false, 1, 0, 0]); }
for (const sign of [-1, 1]) { const g = obs[`ghost ${sign < 0 ? 'under' : 'over'} 199 mm`] = ghost(sign), w = sign < 0 ? 'under' : 'over';
  ok(`ghost ${w}: the grip on the handle takes it`, [g.taken.held, g.taken.takes, g.taken.lets], [true, 1, 0]);
  if (ORIGINAL) {
    ok(`ORIGINAL ghost ${w}: 199 mm away it is still held`, [g.down.held, g.down.lets, g.letDy], [true, 0, null]);
    ok(`ORIGINAL ghost ${w}: swung down there it is paid the door's whole second, the door is drawn open`, [g.low.prog, g.lowLets, g.low.angle, g.paidLow], [1, 0, 90, 4]);
  } else {
    ok(`ghost ${w}: let go at the first step more than 120 mm from the handle's height`, [g.down.held, g.down.lets, Math.abs(g.letDy) > 0.12 && Math.abs(g.letDy) <= 0.12 + 0.199 / 20 + 1e-9], [false, 1, true]);
    ok(`ghost ${w}: swung and held down there it is paid nothing, the door stays shut`, [g.low.prog, g.low.held, g.low.takes, g.low.angle, g.paidLow], [0, false, 1, 0, 0]);
    ok(`ghost ${w}: back at the handle's height, still squeezed: not taken again`, [g.back.held, g.back.takes, g.back.prog], [false, 1, 0]);
    ok(`ghost ${w}: let go and squeezed again at the handle: taken`, [g.open.held, g.again.held, g.again.takes], [false, true, 2]);
    ok(`ghost ${w}: then the door is paid its second and the fault is fixed`, [g.swung.prog, g.doorAngle, g.prog, g.fixed, g.door, g.plug], [1, 90, 2, true, [false, 2, 2], [false, 1, 1]]);
  } }
for (const dy of [0.16, -0.16]) { const o = obs[`dip ${dy > 0 ? '+' : '-'}${Math.abs(dy) * 1000} mm`] = dip(dy);
  if (ORIGINAL) ok(`ORIGINAL dip ${dy * 1000} mm: held throughout, and the swing after it is paid in the same grip`, [o.away, o.back, o.swung[3], o.lets], [[true, 1, 0, 0], [true, 1, 0, 0], 1, 0]);
  else {
    ok(`dip ${dy * 1000} mm: let go away from the handle; back at the handle itself and still squeezed it is not taken`, [o.away, o.back], [[false, 1, 1, 0], [false, 1, 1, 0]]);
    ok(`dip ${dy * 1000} mm: swung still squeezed: nothing paid`, o.swung, [false, 1, 1, 0]);
    ok(`dip ${dy * 1000} mm: the grip opened and closed at the handle takes it, and the door is paid`, [o.again, o.prog, o.doorAngle], [[true, 2, 1, 0], 1, 90]);
  } }
for (const dy of [0.06, -0.06]) { const o = obs[`dip ${dy > 0 ? '+' : '-'}${Math.abs(dy) * 1000} mm`] = dip(dy); ok(`dip ${dy * 1000} mm, within the band: held throughout, the swing is paid in the one grip`, [o.away, o.back, o.swung[3], o.lets], [[true, 1, 0, 0], [true, 1, 0, 0], 1, 0]); }
if (SAME) { const before = JSON.parse(readFileSync(SAME, 'utf8')); for (const name of Object.keys(SAMES)) ok(`as the build's own source, step for step: ${name}`, [obs[name].sha, obs[name].steps], [before[name]?.sha, before[name]?.steps]); }
if (OUT) writeFileSync(OUT, JSON.stringify(obs, null, 1));
for (const f of failed) console.log('FAIL  ' + f);
console.log(`${failed.length ? 'XRGRIP FAIL' : 'XRGRIP PASS'}  ${passed} passed, ${failed.length} failed${ORIGINAL ? ' (the build\'s own behaviour expected)' : PARENT ? ' (the parent\'s plug expected)' : ''}${FIX ? ' (fix.js read from ' + FIX + ')' : ''}  ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(failed.length ? 1 : 0);
