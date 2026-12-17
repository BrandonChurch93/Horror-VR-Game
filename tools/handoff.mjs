// node tools/handoff.mjs --fault J7   R405 (lead mails 576 and 578 of Dec 16, 2026): a fault whose fix moves more than one part, one
//                                after the other. Each part goes its way inside its own share of the fault's count and no part
//                                moves before its own work begins: let go exactly where one part's share ends, the next part
//                                stands still at `from` (before R405 it stood up to 13.6 degrees on its way: R403).
//                                In the real 3D game in the test browser, on real keys, the room's own line of the fault.
//                                Pictures in out/work/handoff/; the record is out/handoff-<fault>.json.
//   --fault J7                   the fault tried (else J7). Its room's line must have two parts or more.
//   --made 11:1                  the same bodies with made-up shares, to try a last part whose share is one step of the rules
//                                (11:1 on a 3 s fix) or less (23:1): the record is out/handoff-<fault>-made-11-1.json
//   --seed N                     the night (else the first one, found in Node, whose one fault is the fault tried)
//   --tier quest | desktop       the setting (else the page's own)
//   --once                       the led night only, not the second page with the hold that is not led
//   --pace 2.3 | real            the hold that is not led: how many body steps of time the page is told from picture to picture
//                                (else 2.3: not a whole number, so the pictures fall all through the body steps and the steps of
//                                the rules, however slow the machine draws); real: the page's own time
//
// THE SUM, this check's own, apart from the game's. secs: the seconds of the fix; dt: one step of the rules; part i has the
// share lo to hi of the count (0 to 1). w: the work of the picture, in the rules' seconds.
//     a = lo x secs;   b = hi x secs, and for the LAST part of the line b = secs - dt (mail 491: at `to` in the last picture
//     before the step that has the fault fixed);   k = (w - a) / (b - a), held to 0 and 1;   k = 0 where b is not more than a
//   beforeR405: W = min(1, w / (secs - dt)) over the whole fix, then k = (W - lo) / (hi - lo), held to 0 and 1. Kept in the
//   record beside every expected value of this check, so that the poses of before stay on record (lead 578).
// A part that goes back by itself (a button, a key) is in only while a hand is at the work and w is under its b, and it goes in
// and comes out in stage.move.trip seconds: it is not held to the sum to the last place, but to its bounds (see the checks).
//
// THE PICTURE'S WORK, from the page's own clock and not from the game's sum (independent local times, lead 578): the rules
// count the work a quarter second at a time; a picture is drawn `u` of the way from the count before the last step of the
// rules to the count after it, where u = (the body steps since that step of the rules + how far the picture is into the
// next body step) / the body steps of a step of the rules. Both are read from window.__game.clock() (steps, alpha); the body
// step at which a step of the rules ran is fixed once, at a held step (holdAt: a held night is drawn at u = 0). So a picture
// of a held step has the count BEFORE that step, to the last place: the first picture of a step. A hold that is not led has
// pictures all through the step, up to its last body step.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers
// before the night starts (one fault, early; the three wakes put off), `holdAt` leads the rules step by step, with --made
// `own` puts a made-up line on, and the page of the hold that is not led is told a made-up time by its pictures (--pace).
// These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { ownThings } from '../src/game/own.js';
import { BODY_PER_RULE } from '../src/core/time.js';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), PROPS = read('data/props.json'), ROOMS = read('data/rooms.json');
const DT = rules.dt, TRIP = rules.stage.move.trip, FIRST = 12, EPS = 1e-9;
const CODE = a.fault ? String(a.fault) : 'J7', job = map.jobs.find((j) => j.code === CODE);
if (!job) throw new Error('the map has no fault ' + CODE);
const MADE = a.made ? String(a.made).split(':').map(Number) : null;
const PACE = a.pace === undefined ? 2.3 : String(a.pace) === 'real' ? null : Number(a.pace);
if (PACE !== null && !(PACE > 0 && PACE <= 15)) throw new Error('--pace wants a number over 0 and no more than 15, or real');
const dir = path.join(ROOT, 'out/work/handoff');
fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
const farthest = map.jobs.reduce((b, j) => (Math.hypot(j.x - job.x, j.y - job.y) > Math.hypot(b.x - job.x, b.y - job.y) ? j : b), job);
const atStart = Math.hypot(map.start.x - job.x, map.start.y - job.y) > rules.jobs.minWalk + 5, HERE = atStart ? [map.start.x, map.start.y] : [farthest.x, farthest.y];
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];

let pass = true; const checks = [], record = { fault: CODE, rulesStep: DT, bodyStepsToAStepOfTheRules: BODY_PER_RULE, trip: TRIP };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

const placeOf = (name) => { const [id, code] = name.split('@'), at = PROPS[id]?.place?.find((p) => p.code === code); return at ? { at: [at.x, at.y ?? 0, at.z], rot: at.rot ?? 0 } : null; };
const rad = Math.PI / 180;
const about = (ax, v, d) => { const c = Math.cos(d * rad), s = Math.sin(d * rad), [x, y, z] = v; return ax === 0 ? [x, y * c - z * s, y * s + z * c] : ax === 1 ? [x * c + z * s, y, -x * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
const gripAt = (p, value) => {
  const h = placeOf(p.name), ax = p.axis.indexOf(1), d = value - p.from;
  const g = p.kind === 'turn' ? about(ax, p.grip, d) : p.grip.map((v, i) => v + (i === ax ? d : 0)), w = about(1, g, h.rot);
  return [h.at[0] + w[0], h.at[1] + w[1], h.at[2] + w[2]];
};
const wayOf = (p) => { const u = gripAt(p, p.from), v = gripAt(p, p.to); return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]); };
const near = (u, v, by = 2e-3) => !!u && !!v && Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) <= by;
const r3 = (v) => v && v.map((x) => +x.toFixed(4)), r6 = (x) => +x.toFixed(6);

// ---- the line: the room's own, as the room tested has it (lead 583: not a fixed turn; whatever the file says)
const roomFile = path.join(ROOT, 'data/rooms', job.room + '.json');
const own = fs.existsSync(roomFile) ? (JSON.parse(fs.readFileSync(roomFile, 'utf8')).own_things ?? []).find((l) => l.code === CODE) : null;
if (!own?.move || own.move.length < 2) throw new Error(`the room's line of ${CODE} has fewer than two parts`);
if (!own.move.every((m) => placeOf(`${m.body}@${CODE}`))) throw new Error(`the build does not hold every body of ${CODE}`);
const src = MADE ? { ...own, move: own.move.map((m, i) => ({ ...m, share: MADE[i] })) } : own;
if (MADE && MADE.length !== own.move.length) throw new Error('--made wants one share for each part');
const got = ownThings({ [job.room]: { own_things: [src] } }, [job.room], map, rules.stage.switchAt);
const line = got.by.get(CODE);
say(`${MADE ? `a made-up line: the room's own parts of ${CODE} with the shares ${MADE.join(' and ')}` : `the room's own line of ${CODE} (data/rooms/${job.room}.json)`} is one the night takes, with ${own.move.length} parts`, got.refused.length === 0 && line?.move?.length === own.move.length, { line: src, refused: got.refused });
if (!line) throw new Error('the line was not taken');
const parts = line.move, N = parts.length, SECS = job.secs;
const foldedLine = ownThings(ROOMS, [job.room], map, rules.stage.switchAt).by.get(CODE);
const folded = !MADE && !!foldedLine && JSON.stringify(foldedLine) === JSON.stringify(line);
record.line = { roomsOwn: !MADE, pagesOwnRecord: folded, secondsOfTheFix: SECS, parts: parts.map((p) => ({ body: p.name, kind: p.kind, back: p.back, from: p.from, to: p.to, lo: p.lo, hi: p.hi })) };

// ---- the sum
const A = (i) => parts[i].lo * SECS, B = (i) => (i === N - 1 ? SECS - DT : parts[i].hi * SECS);
const cl = (v) => Math.max(0, Math.min(1, v));
const kNew = (i, w) => (B(i) > A(i) ? cl((w - A(i)) / (B(i) - A(i))) : 0);
const kOld = (i, w) => { const W = SECS > DT ? Math.min(1, w / (SECS - DT)) : w > 0 ? 1 : 0; return cl((W - parts[i].lo) / (parts[i].hi - parts[i].lo)); };
const valueOf = (i, k) => parts[i].from + (parts[i].to - parts[i].from) * k;
const unit = (i) => (parts[i].kind === 'turn' ? 'degrees' : 'metres');
record.sum = { a: parts.map((p, i) => A(i)), b: parts.map((p, i) => B(i)), widthOfTheLastPartsWay: +(B(N - 1) - A(N - 1)).toFixed(6) };

// where the hand lets go: for each part the middle of its share (a whole number of steps, where the share has two or more) and
// its end, which is the handoff to the next part; the end of the last is the fix itself
const stops = [];
parts.forEach((p, i) => {
  const lo = Math.round(A(i) / DT), hi = Math.round((p.hi * SECS) / DT);
  const mid = (lo + Math.round((hi - lo) / 2)) * DT;
  if (hi - lo >= 2 && mid > A(i) + EPS && mid < p.hi * SECS - EPS && mid < SECS - EPS) stops.push({ at: mid, what: `the middle of part ${i + 1}`, part: i, handoff: false });
  // a handoff is a stop where it falls on a step of the rules (the hand can let go there and nowhere between two steps)
  if (i < N - 1 && Math.abs(hi * DT - p.hi * SECS) < EPS && hi * DT < SECS - EPS) stops.push({ at: hi * DT, what: `the handoff from part ${i + 1} to part ${i + 2}`, part: i, handoff: true });
});
record.stops = stops;

async function seedOf() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) / DT; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs.length === 1 && n.jobs[0].code === CODE) return s;
  }
  throw new Error('no night found whose first fault is ' + CODE);
}
const seed = a.seed !== undefined ? Number(a.seed) : await seedOf();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();

// a page with the night begun, the fault up, the player at it, the recorder on and the clock fixed at a held step
async function open(label) {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  if (MADE || !folded) await G((l) => window.__game.own({ by: [[l.code, l]], fittings: {} }), line);
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const put = (x, z, fx, fz, fy) => G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [x, z, fx, fz, fy]);
  const state = () => G(() => window.__game.night());
  const shot = (name) => page.screenshot({ path: path.join(dir, `${CODE}${MADE ? ' made ' + MADE.join('-') : ''} ${label} ${name}.jpg`), type: 'jpeg', quality: 88 });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const fault = (await G(() => window.__game.things())).faults.find((q) => q.code === CODE);
  if (!(await put(HERE[0], HERE[1], HERE[0], HERE[1] - 3))) throw new Error('could not stand at the waiting place');
  if (!(await until((c) => window.__game.night().faults.some((q) => q.code === c && q.fixedAt < 0), CODE, FIRST + 6))) throw new Error('the fault did not come up');
  await G((c) => { window.__mine = () => window.__game.things().grips.filter((g) => g.code === c); return true; }, CODE);
  if (!(await until(() => window.__mine().every((g) => g.progress === 0), null, TRIP + 3))) throw new Error('the parts did not come to `from`');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const places = [fault.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([fault.x + Math.cos(k * Math.PI / 6) * r, fault.z + Math.sin(k * Math.PI / 6) * r]);
  let words = null;
  for (const p of places) { if (!(await put(p[0], p[1], fault.x, fault.z))) continue; if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5)) { words = await G(() => window.__game.screen().prompt); break; } }
  if (!words) throw new Error('no place at the fault gave the words of the fix');
  if (!(await G(() => window.__game.night().player.flashlight))) await P.tap('KeyF');
  // The night is held, then led on two whole steps of the rules with no key held, and the clock is fixed at the second (the
  // body step at which that step of the rules ran). The first hold may catch the night some body steps into a step of the
  // rules (the page goes on between the asking of the step and the hold); a step led on from a held night is caught at its
  // first body step, and the two led steps must lie one step of the rules apart in body steps, else the check stops.
  const heldAt = async (n) => { await G((n) => window.__game.holdAt(n), n); if (!(await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: WALL }).then(() => true, () => false))) throw new Error('the night did not come to the held step'); await pictures(2); return G(() => window.__game.clock().steps); };
  await heldAt((await state()).step + 1);
  const s1 = await heldAt((await state()).step + 1), n0 = (await state()).step + 1, s2 = await heldAt(n0);
  if (s2 - s1 !== BODY_PER_RULE) throw new Error(`the clock could not be fixed: two led steps of the rules lie ${s2 - s1} body steps apart`);
  const fixedClock = await G(([c]) => {
    const k = window.__game.clock(), n = window.__game.night();
    const w = window.__rec = { rows: [], keys: [], tag: 'idle', on: true };
    for (const type of ['keydown', 'keyup']) addEventListener(type, (e) => { if (!e.repeat && e.code === 'KeyE') { const m = window.__game.night(); w.keys.push({ type, step: m.step, t: m.t, worked: m.faults.find((q) => q.code === c).worked }); } }, true);
    const tick = () => {
      if (!w.on) return;
      const g = window.__mine(), m = window.__game.night(), q = window.__game.clock(), f = m.faults.find((x) => x.code === c);
      if (w.rows.length < 40000) w.rows.push({ tag: w.tag, S: q.steps, alpha: q.alpha ?? null, step: m.step, t: m.t, worked: f.worked, fixedAt: f.fixedAt, hand: m.player.fixing === c, k: g.map((x) => x.progress), v: g.map((x) => x.value), at: g.map((x) => x.at.slice()), turn: g.map((x) => x.inTurn) });
      requestAnimationFrame(tick);
    };
    tick();
    return { S: k.steps, alpha: k.alpha ?? null, step: n.step, t: n.t };
  }, [CODE]);
  if (fixedClock.step !== n0) throw new Error('the held step is not the step asked for');
  const tag = (t) => G((t) => { window.__rec.tag = t; return true; }, t);
  const stepOn = async () => { const to = (await state()).step + 1; await G((n) => window.__game.holdAt(n), to); const ok = await page.waitForFunction((n) => window.__game.night().step >= n, to, { timeout: WALL }).then(() => true, () => false); await pictures(2); return ok; };
  const worked = () => G((c) => window.__game.night().faults.find((q) => q.code === c).worked, CODE);
  const isFixed = () => G((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE);
  const rows = () => G(() => { const w = window.__rec; return { rows: w.rows, keys: w.keys }; });
  return { page, errors, P, G, pictures, put, state, shot, fault, words, fixedClock, tag, stepOn, worked, isFixed, rows };
}

// every row of a page against the sum. Gives what was found; `rows` come back with u, the picture's work and the two sums.
function judge(all, clock) {
  const byStep = new Map(); for (const r of all) byStep.set(r.step, r.worked);
  const steps = [...byStep.keys()].sort((x, y) => x - y);
  const before = (r) => {                                   // the count before the step of this row
    if (byStep.has(r.step - 1)) return byStep.get(r.step - 1);
    const m = steps.filter((s) => s < r.step).pop(); if (m === undefined) return r.worked < EPS ? 0 : null;   // the first step seen: nothing is counted yet, so nothing was before (a count never goes down)
    const d = r.worked - byStep.get(m);
    return Math.abs(d) < EPS ? r.worked : Math.abs(d - (r.step - m) * DT) < EPS ? r.worked - DT : null;   // nothing counted since, or every step counted
  };
  const o = { pictures: all.length, held: 0, notPlaced: 0, clockOff: 0, noAlpha: 0, stayOff: 0, worstStay: 0, nonFinite: 0, gripOff: 0, turnOff: 0, backEarly: 0, backOver: 0, backLate: 0, wentBack: 0, firstBodyStep: 0, lastBodyStep: 0, least: 1, most: 0, offRows: [] };
  let was = null;
  for (const r of all) {
    const i = r.S - clock.S - (r.step - clock.step) * BODY_PER_RULE;
    if (!(i >= 0 && i < BODY_PER_RULE)) { o.clockOff++; continue; }
    if (r.alpha === null) o.noAlpha++;
    const u = Math.min(1, (i + (r.alpha ?? 0)) / BODY_PER_RULE), w0 = before(r);
    if (w0 === null) { o.notPlaced++; continue; }
    const w = w0 + (r.worked - w0) * u, done = r.fixedAt >= 0;
    r.u = u; r.w = w; o.held++; o.least = Math.min(o.least, u); o.most = Math.max(o.most, u); if (i === 0) o.firstBodyStep++; if (i === BODY_PER_RULE - 1) o.lastBodyStep++;
    r.want = parts.map((p, j) => (done ? (p.back ? 0 : 1) : kNew(j, w))); r.beforeR405 = parts.map((p, j) => (done ? (p.back ? 0 : 1) : kOld(j, w)));
    r.k.forEach((k, j) => {
      const p = parts[j];
      if (!Number.isFinite(k) || !r.at[j].every(Number.isFinite)) { o.nonFinite++; return; }
      if (!near(r.at[j], gripAt(p, valueOf(j, k)), Math.max(1e-3, Math.min(2e-3, wayOf(p) / 10))) || Math.abs(r.v[j] - valueOf(j, k)) > 1e-9) o.gripOff++;
      const turn = !done && r.worked / SECS >= p.lo && r.worked / SECS < p.hi; if (r.turn[j] !== turn) o.turnOff++;
      if (!p.back) {
        const d = Math.abs(k - r.want[j]); o.worstStay = Math.max(o.worstStay, d);
        if (d > 1e-9) { o.stayOff++; if (o.offRows.length < 6) o.offRows.push({ tag: r.tag, step: r.step, worked: r.worked, u: r6(u), part: j + 1, got: r6(k), want: r6(r.want[j]), beforeR405: r6(r.beforeR405[j]) }); }
        if (was && k < was.k[j] - 1e-9) o.wentBack++;
      } else {
        // a part that goes back by itself: never in before its own work has begun; never further in than the sum; out again
        // within the trip once the work is past its share or the hand has let go (held to a step of the rules more than the trip)
        if (!done && w <= A(j) + EPS && k > EPS) o.backEarly++;
        if (!done && r.hand && w > A(j) && w < B(j) && k > kNew(j, w) + 1e-9) o.backOver++;
        if (!done && w >= B(j) + TRIP + DT && k > EPS) o.backLate++;
      }
    });
    was = r;
  }
  return o;
}

try {
  // ================= the led night: step by step of the rules, the hand let go at every stop
  const L = await open('led');
  const { P, G } = L;
  await L.shot('0 broken, before any work');
  const settled = [];
  let fixed = false, at = 0;
  for (const s of [...stops, { at: SECS, what: 'the end', end: true }]) {
    await L.tag(`hold to ${s.what}`); await P.down('KeyE');
    for (let k = 0; k < (SECS + 3) / DT && !fixed && (await L.worked()) < s.at - EPS; k++) { if (!(await L.stepOn())) break; fixed = await L.isFixed(); }
    at = await L.worked();
    if (s.end) { for (let k = 0; k < 8 && !fixed; k++) { await L.stepOn(); fixed = await L.isFixed(); } }
    await P.up('KeyE');
    if (s.end) break;
    // the picture of the held step itself, the hand just let go: the count before this step
    const first = await G(() => window.__mine().map((g) => ({ k: g.progress, v: g.value })));
    await L.tag(`let go at ${s.what}`);
    const idle = []; for (let k = 0; k < 4; k++) { await L.stepOn(); idle.push(await G(() => window.__mine().map((g) => g.progress))); }
    const g = await G(() => window.__mine()), w = await L.worked();
    const want = parts.map((p, i) => (p.back ? 0 : kNew(i, w))), old = parts.map((p, i) => (p.back ? 0 : kOld(i, w)));
    settled.push({ stop: s.what, handoff: s.handoff, part: s.part, worked: w, asked: s.at, stood: Math.abs(w - s.at) < EPS, atTheHeldStepItself: first.map((x) => r6(x.k)), theFourQuarters: idle.map((q) => q.map(r6)),
      got: g.map((x) => r6(x.progress)), want: want.map(r6), beforeR405: old.map(r6), value: g.map((x, i) => `${+x.value.toFixed(4)} ${unit(i)}`), valueBeforeR405: old.map((k, i) => `${+valueOf(i, k).toFixed(4)} ${unit(i)}`),
      differsFromBeforeR405: old.some((k, i) => Math.abs(k - want[i]) > 1e-9),
      ok: Math.abs(w - s.at) < EPS && g.every((x, i) => Math.abs(x.progress - want[i]) < 1e-9 && near(x.at, gripAt(parts[i], valueOf(i, want[i])), Math.max(1e-3, Math.min(2e-3, wayOf(parts[i]) / 10)))) && idle.slice(1).every((q) => q.every((k, i) => Math.abs(k - want[i]) < 1e-9)),
      // R405 itself: at a handoff no later part has moved, at the held step, at any of the four quarters, or after them
      laterPartsStill: !s.handoff || [first.map((x) => x.k), ...idle, g.map((x) => x.progress)].every((q) => q.slice(s.part + 1).every((k) => k === 0)) });
    if (s.handoff) await L.shot(`${settled.length} let go at ${s.what}, ${w} s`);
  }
  await G(() => window.__game.holdAt()); await L.tag('fixed'); await P.pass(1.0);
  await L.shot('9 fixed');
  const led = await L.rows(), sEnd = await L.state(), fEnd = sEnd.faults.find((q) => q.code === CODE), JL = judge(led.rows, L.fixedClock);
  const mids = settled.filter((s) => !s.handoff), offs = settled.filter((s) => s.handoff);
  say(`the led night, let go at ${stops.length ? stops.map((s) => s.at + ' s').join(', ') : 'no stop'}: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out`,
    settled.length === stops.length && settled.every((s) => s.ok), { stops: settled });
  if (offs.length) say(`R405: let go exactly at ${offs.length === 1 ? 'the handoff' : `each of the ${offs.length} handoffs`}, no later part moves: at \`from\` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end`,
    offs.every((s) => s.laterPartsStill && s.stood && s.got.every((k, i) => i > s.part || parts[i].back || k === 1)), { handoffs: offs.map((s) => ({ at: s.worked, got: s.got, value: s.value, beforeR405: s.beforeR405, valueBeforeR405: s.valueBeforeR405, laterPartsStill: s.laterPartsStill })) });
  if (mids.length) say('let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back', mids.every((s) => s.ok) && JL.wentBack === 0, { middles: mids.map((s) => ({ at: s.worked, got: s.got })), wentBackAtAnyPicture: JL.wentBack });
  say(`every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): ${JL.held} pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it`,
    JL.held >= stops.length * 4 + 4 && JL.stayOff === 0 && JL.nonFinite === 0 && JL.gripOff === 0 && JL.clockOff === 0 && JL.notPlaced === 0 && JL.noAlpha === 0, { ...JL, worstStay: +JL.worstStay.toExponential(2) });
  if (parts.some((p) => p.back)) say('the parts that go back by themselves, led: none is in before its own work has begun, none further in than the sum, each out again once the work is past its share', JL.backEarly === 0 && JL.backOver === 0 && JL.backLate === 0, { early: JL.backEarly, over: JL.backOver, late: JL.backLate });
  say('whose turn it is (inTurn) is the count\'s own at every picture, as before: the part whose share the count is in, none once it is fixed', JL.turnOff === 0, { picturesOff: JL.turnOff });
  // the clock of the fix
  const counted = []; { let was = 0; for (const r of led.rows) if (r.worked > was + EPS) { counted.push({ step: r.step, t: r.t, worked: r.worked }); was = r.worked; } }
  const even = counted.length === SECS / DT && counted.every((c, i) => Math.abs(c.worked - (i + 1) * DT) < EPS), downs = led.keys.filter((k) => k.type === 'keydown'), ups = led.keys.filter((k) => k.type === 'keyup');
  say(`the clock of the fix is the rules' own: ${SECS / DT} counted quarter seconds with ${stops.length} pauses, ${SECS} s of work, fixed in the step that counts the last; the key went down ${stops.length + 1} times`,
    fixed && even && Math.abs(fEnd.worked - SECS) < EPS && fEnd.fixedAt === counted[counted.length - 1].t && downs.length === stops.length + 1 && ups.length === stops.length + 1 && downs.every((k, i) => Math.abs(k.worked - (i ? stops[i - 1].at : 0)) < EPS),
    { fixedAt: fEnd.fixedAt, countedQuarters: counted.length, theLastCountedAt: counted[counted.length - 1]?.t ?? null, keys: led.keys });
  const fx = led.rows.filter((r) => r.fixedAt >= 0), firstFixed = fx[0], lastBefore = led.rows.filter((r) => r.fixedAt < 0).pop();
  say('the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step' + (B(N - 1) > A(N - 1) ? '' : ' (its way has no width: it stands at `from` until the fault is fixed)'),
    !!firstFixed && firstFixed.k.every((k, i) => parts[i].back || k === 1) && !!lastBefore && lastBefore.w !== undefined && Math.abs(lastBefore.k[N - 1] - (parts[N - 1].back ? lastBefore.k[N - 1] : kNew(N - 1, lastBefore.w))) < 1e-9,
    { theFirstPictureFixed: firstFixed && firstFixed.k.map(r6), theLastBefore: lastBefore && (lastBefore.w === undefined ? { worked: lastBefore.worked, notPlaced: true } : { worked: lastBefore.worked, pictureWork: r6(lastBefore.w), k: lastBefore.k.map(r6), want: lastBefore.want.map(r6) }) });
  record.led = { settled, judged: JL, counted, fixedAt: fEnd.fixedAt, keys: led.keys, words: L.words, clock: L.fixedClock };
  say('the page of the led night gave no error', L.errors.length === 0, { errors: L.errors.slice(0, 5) });
  await L.page.close();

  // ================= the hold that is not led: the key down from the first quarter second to the fix, pictures all through each step
  if (!a.once && !MADE) {
    const C = await open('not led');
    // the page's time from here on: PACE body steps from picture to picture, whatever the machine took (the game and the
    // recorder both ask requestAnimationFrame by its name at every picture)
    if (PACE !== null) await C.G((n) => {
      const raf = window.requestAnimationFrame.bind(window); let t = performance.now(), real = -1;
      window.requestAnimationFrame = (cb) => raf((now) => { if (now !== real) { real = now; t += n * 1000 / 60; } cb(t); });
      return true;
    }, PACE);
    await C.pictures(3);
    await C.tag('held'); await C.P.down('KeyE'); await C.G(() => window.__game.holdAt());
    const done = await C.page.waitForFunction((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE, { timeout: WALL }).then(() => true, () => false);
    await C.P.pass(0.5); await C.P.up('KeyE'); await C.tag('fixed');
    const run = await C.rows(), f2 = (await C.state()).faults.find((q) => q.code === CODE), JC = judge(run.rows, C.fixedClock);
    const work = run.rows.filter((r) => r.u !== undefined && r.fixedAt < 0 && r.worked > 0);
    // per handoff: the pictures whose work lies in the quarter second before it and in the one after it
    const round = parts.slice(0, -1).map((p, i) => { const e = p.hi * SECS, b4 = work.filter((r) => r.w > e - DT && r.w <= e), af = work.filter((r) => r.w > e && r.w <= e + DT);
      return { handoffAt: e, picturesInTheQuarterBefore: b4.length, picturesInTheQuarterAfter: af.length, theNextPartBeforeIt: [...new Set(b4.map((r) => r6(r.k[i + 1])))].slice(0, 4), mostOfTheNextPartBefore: Math.max(0, ...b4.map((r) => r.k[i + 1])) }; });
    say(`the hold that is not led${PACE === null ? '' : ` (the page told ${PACE} body steps of time to a picture)`}, the key down to the end: every picture against the sum at the picture's own work, each part that stays to the last place (${JC.held} pictures, from ${JC.least.toFixed(3)} to ${JC.most.toFixed(3)} of the way through a step, ${JC.firstBodyStep} in the first body step of a step of the rules and ${JC.lastBodyStep} in the last)`,
      done && JC.held >= 10 && JC.stayOff === 0 && JC.nonFinite === 0 && JC.gripOff === 0 && JC.clockOff === 0 && JC.noAlpha === 0 && JC.wentBack === 0 && work.length >= 6, { ...JC, worstStay: +JC.worstStay.toExponential(2), picturesWithWorkGoingOn: work.length, picturesNotPlacedForAMissingStep: JC.notPlaced });
    say('the hold that is not led: no later part is on its way in any picture whose work has not passed the handoff to it', round.every((q) => q.mostOfTheNextPartBefore === 0), { handoffs: round });
    if (parts.some((p) => p.back)) {
      const inShare = parts.map((p, i) => (p.back ? work.filter((r) => r.hand && r.w > A(i) + TRIP && r.w < B(i)) : []));
      say('the parts that go back by themselves, not led: none is in before its own work has begun, none further in than the sum, each is in at every picture more than the trip into its share and out again once the work is past it',
        JC.backEarly === 0 && JC.backOver === 0 && JC.backLate === 0 && parts.every((p, i) => !p.back || inShare[i].every((r) => r.k[i] > 0)), { early: JC.backEarly, over: JC.backOver, late: JC.backLate, picturesInItsShare: inShare.map((q) => q.length), ofThemIn: inShare.map((q, i) => q.filter((r) => r.k[i] > 0).length) });
    }
    const c2 = []; { let was = 0; for (const r of run.rows) if (r.worked > was + EPS) { c2.push({ step: r.step, t: r.t, worked: r.worked }); was = r.worked; } }
    const down = run.keys.find((k) => k.type === 'keydown');
    say(`the hold that is not led: fixed ${SECS} s of the rules after the step before the first counted quarter second, the work whole`, done && Math.abs(f2.worked - SECS) < EPS && c2.length > 0 && Math.abs(f2.fixedAt - (c2[0].t - (c2[0].worked - DT) + SECS - DT)) < EPS, { fixedAt: f2.fixedAt, theFirstCountSeen: c2[0] ?? null, keyDownAt: down ?? null, countedStepsSeenInPictures: c2.length });
    record.notLed = { bodyStepsOfTimeToAPicture: PACE ?? 'the page\'s own time', judged: JC, handoffs: round, fixedAt: f2.fixedAt, clock: C.fixedClock };
    say('the page of the hold that is not led gave no error', C.errors.length === 0, { errors: C.errors.slice(0, 5) });
    await C.page.close();
  }
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
const outFile = `out/handoff-${CODE}${MADE ? '-made-' + MADE.join('-') : ''}.json`;
fs.writeFileSync(path.join(ROOT, outFile), JSON.stringify(record, null, 1));
console.log(`HANDOFF ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, fault ${CODE}${MADE ? ', made-up shares ' + MADE.join(':') : ''}, ${folded ? 'the page\'s own record' : 'the line put on by the check'}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: ${outFile}. Pictures: out/work/handoff/.`);
process.exit(pass ? 0 : 1);
