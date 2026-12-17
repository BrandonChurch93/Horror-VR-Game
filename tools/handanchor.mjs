// node tools/handanchor.mjs       R413, Night's half (lead mail 677 of Dec 16, 2026): a source may say where the foot of the thing in
//                                its hand is (`held`), the body tells how tall each thing is (`tall`) and whether it is in the air
//                                (`air`). In Node, no browser and no headset: the real rules, body and session, with a made-up
//                                source that gives a hand, and beside it the body as it was before the change (read from git).
//   --page                       also in the real game in the test browser, with a made-up headset's source that gives a hand
//                                and `held`: what the page says of each thing (window.__game.things().makers: as, tall, air,
//                                y) and where 'held thing' is drawn (things().hand) while it is carried. The body's state is
//                                read at every body step in the source itself (the body hands it over there), the drawn
//                                thing at every picture; no hook of the page is used but things() and source()
//   --before REF                 the commit the earlier body is read from (else beca7f33, the build this was made on). If it
//                                cannot be read or is the same file as now the check FAILS: that is not counted as passed.
// Every thing that can be thrown (9), with the night's box's height and with the height of its built kind (data/props.json),
// as things.js writes it on a page that shows the copy. Ends `HAND ANCHOR PASS` or `HAND ANCHOR FAIL`, exit 0 or 1.
// Record: out/handanchor.json.
//
// What this does not show: the picture (things.js stands 'held thing' on the body's place of the thing: read, not run here) and
// the headset (src/xr, the XR builder's half). The made-up source hangs the thing from its hand: held = the hand less `tall`,
// not under 0, which is where a headset draws it today.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { loadWorld } from './lib/world-node.mjs';
import { createSim } from '../src/sim/night.js';
import { makeBody, BOX_TALL } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { blankIntent } from '../src/game/input.js';
import { BODY_DT, BODY_HZ } from '../src/core/time.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
process.chdir(ROOT);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i >= 0 ? process.argv[i + 1] : d; };
const REF = arg('before', 'beca7f33'), T0 = Date.now(), SEED = 1;
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const map = json('data/map.json'), rules0 = json('config/rules.json'), PROPS = json('data/props.json');
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const free = new Uint8Array(fs.readFileSync('data/free.u8'));
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const EPS = 1e-9, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- the body as it was
let makeBefore = null, note = '';
try {
  const now = fs.readFileSync('src/game/body.js', 'utf8'), was = execFileSync('git', ['show', `${REF}:src/game/body.js`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (was === now) note = `the body at ${REF} is the same file as now`;
  else {
    const dir = path.join(ROOT, 'out/work/handanchor'); fs.mkdirSync(dir, { recursive: true });
    const at = (rel) => pathToFileURL(path.join(ROOT, 'src', rel)).href;
    const text = was.replaceAll("'../core/time.js'", `'${at('core/time.js')}'`).replaceAll("'./input.js'", `'${at('game/input.js')}'`);
    if (/from '\.\.?\//.test(text)) note = 'the earlier body reads a file this check does not know';
    else { const f = path.join(dir, 'body-before.mjs'); fs.writeFileSync(f, text); makeBefore = (await import(pathToFileURL(f).href + '?' + T0)).makeBody; }
  }
} catch (e) { note = `the body at ${REF} could not be read: ${String(e.message ?? e).split('\n')[0]}`; }
say(`the body as it was before the change is read from git (${REF}) and is another file than the one now`, !!makeBefore, makeBefore ? {} : { why: note });

const rules = structuredClone(rules0); rules.wakes = rules.wakes.map(() => 1e6);
const now = makeBody({ nav, map, rules, sight, free }), before = makeBefore ? makeBefore({ nav, map, rules, sight, free }) : null;
const G = rules.hand.gravity;

// ---- one played piece: the body, a list of what the hand does at each step, and what is read after each step
// script(k, state): { hand, held, grab, throw } for step k. `hang`: the made-up source's own rule for `held`.
function play(body, i, tall, script, steps) {
  let intent = blankIntent();
  const session = openSession({ sim, nav, map, rules, seed: SEED, body, source: { read: () => intent } });
  const s = body.state, m = body.makers[i], n = session.night, rows = [];
  if ('tall' in m) m.tall = tall;
  const at = [nav.x[m.node], nav.y[m.node]];
  if (!body.put(at[0], at[1], m.x, m.z)) return { failed: 'could not stand at the thing\'s node' };
  for (let k = 0; k < steps; k++) {
    const a = script(k, s, m, body) ?? {};
    intent = { ...blankIntent(), move: [0, 0], pace: 'still', flashlight: false, hand: a.hand ?? null, grab: !!a.grab, throw: a.throw ?? false };
    if ('held' in a) intent.held = a.held;
    session.step();
    rows.push({ k, sentHand: a.hand ?? null, sentHeld: Array.isArray(a.held) && a.held.length === 3 ? [a.held[0], Math.max(0, a.held[1]), a.held[2]] : null, holding: s.holding, hand: s.hand ? [...s.hand] : null, held: s.held === undefined ? undefined : s.held ? [...s.held] : null, x: m.x, y: m.y, z: m.z, moved: m.moved, broken: m.broken, air: m.air,
      others: body.makers.filter((q) => q.i !== i).every((q) => q.y === 0 && !q.moved && !q.broken), over: session.over, t: n.t, awake: n.C.some((c) => c.awake) });
  }
  const throws = session.inputs.flatMap((q) => q.throws ?? []);
  return { rows, throws, body, m };
}
const sameRows = (X, Y) => same(X.rows.map(({ sentHeld, ...r }) => r), Y.rows.map(({ sentHeld, ...r }) => r));      // all but what the made-up source sent
const strip = (R) => R.rows.map(({ held, air, sentHeld, ...r }) => r);          // what both bodies have

// the hand: in front of the body at the given height, moving a little as a hand does
const handAt = (s, k, y) => [s.x - Math.sin(s.yaw) * 0.35 + 0.03 * Math.sin(k * 0.4), y + 0.02 * Math.cos(k * 0.3), s.z - Math.cos(s.yaw) * 0.35 + 0.03 * Math.cos(k * 0.5)];
const hang = (h, tall) => [h[0], Math.max(h[1] - tall, 0), h[2]];
// a throw as a hand's swing: level, toward `yaw` in the world, with a little rise
const swing = (yaw, speed) => ({ dir: [-Math.sin(yaw), 0.25, -Math.cos(yaw)], speed });

const things = now.makers.filter((m) => m.canThrow);
const kindTall = (code) => { const k = Object.values(PROPS).find((p) => p.copies && p.place.some((q) => q.code === code)); return k ? k.box[1][1] : null; };
const T_GRAB = 2, T_LET = 24, HAND_Y = 1.1, SPEED = 5;
// the way with the longest clear flight for each thing, found with the body as it is without `held` (the same for both)
const wayOf = (i) => {
  let best = null;
  for (let q = 0; q < 16; q++) {
    const yaw = q * Math.PI / 8, R = play(now, i, BOX_TALL, (k, s) => ({ hand: handAt(s, k, HAND_Y), grab: k === T_GRAB, throw: k === T_LET ? swing(yaw, SPEED) : false }), 120);
    if (R.failed || !R.throws.length) continue;
    const r0 = R.rows[T_LET - 1], d = Math.hypot(R.throws[0].x - r0.x, R.throws[0].y - r0.z);
    if (!best || d > best.d) best = { yaw, d };
  }
  return best;
};

const record = { before: REF, boxTall: BOX_TALL, things: [] };
for (const m0 of things) {
  const i = m0.i, way = wayOf(i), heights = [...new Set([BOX_TALL, ...(kindTall(m0.code) ? [kindTall(m0.code)] : [])])];
  const row = { code: m0.code, kind: m0.kind, way, cases: [] }; record.things.push(row);
  if (!way) { row.failed = 'no way found to throw it'; continue; }
  for (const tall of heights) {
    const c = { tall }; row.cases.push(c);
    // (before a second pick-up the test stands the player at the thing where it lies, or a little back from it: its own placing)
    const walkTo = (s, m, body) => { for (const f of [0, 0.15, 0.3, 0.45]) { const d = Math.hypot(s.x - m.x, s.z - m.z) || 1; if (body.put(m.x + (s.x - m.x) / d * f, m.z + (s.z - m.z) / d * f, m.x + (m.x - s.x), m.z + (m.z - s.z))) return; } };
    const base = (o = {}) => (k, s, m, body) => { if (o.regrabAt && k === o.regrabAt - 2) walkTo(s, m, body); return base1(o)(k, s); };
    const base1 = (o = {}) => (k, s) => ({ hand: o.noHand ? null : handAt(s, k, o.y ?? HAND_Y), grab: k === T_GRAB || k === (o.regrabAt ?? -1), throw: k === T_LET ? swing(way.yaw, o.speed ?? SPEED) : k === (o.dropAt ?? -1) ? swing(way.yaw, 0) : false });
    const withHeld = (o = {}) => (k, s, m, body) => { const a = base(o)(k, s, m, body); if (a.hand && (o.from ?? 0) <= k && k <= (o.to ?? 1e9)) a.held = (o.bad ?? ((h, t) => hang(h, t)))(a.hand, m.tall ?? tall, k); return a; };
    const N1 = 230;
    // -- no `held`: with a hand and with none, the whole piece against the body as it was
    const A = play(now, i, tall, base({ regrabAt: 130, dropAt: 160 }), N1), A0 = before ? play(before, i, tall, base({ regrabAt: 130, dropAt: 160 }), N1) : null;
    const K = play(now, i, tall, base({ noHand: true, regrabAt: 130, dropAt: 160 }), N1), K0 = before ? play(before, i, tall, base({ noHand: true, regrabAt: 130, dropAt: 160 }), N1) : null;
    c.noHeld = { sameWithAHand: A0 ? same(strip(A), strip(A0)) && same(A.throws, A0.throws) : null, sameWithNoHand: K0 ? same(strip(K), strip(K0)) && same(K.throws, K0.throws) : null,
      heldNeverSet: A.rows.every((r) => r.held === null) && K.rows.every((r) => r.held === null), throws: A.throws.length, quiet: A.rows.every((r) => !r.awake && !r.over && r.others) };
    // -- `held` from the pick-up step on: taken up, carried, let fly, landed, taken again (if whole), dropped with the hand still
    const B = play(now, i, tall, withHeld({ regrabAt: 130, dropAt: 160 }), N1), R = B.rows;
    const carried = R.filter((r) => r.k >= T_GRAB && r.k < T_LET);
    c.pickup = { atStep: R[T_GRAB].holding === i, atTheAnchor: !!R[T_GRAB].sentHeld && same([R[T_GRAB].x, R[T_GRAB].y, R[T_GRAB].z], R[T_GRAB].sentHeld) };
    c.carried = { steps: carried.length, atTheAnchor: carried.every((r) => !!r.sentHeld && same([r.x, r.y, r.z], r.sentHeld) && same(r.held, r.sentHeld) && Math.abs(r.sentHand[1] - tall - r.sentHeld[1]) < EPS), handIsTheHand: carried.every((r) => !!r.hand && same(r.hand, r.sentHand)), notInTheAir: carried.every((r) => !r.air) };
    // the let-go: against the same throw without `held` (A): the same step by step but for the height it starts at
    const land = (X) => X.rows.findIndex((r, k) => k > T_LET && r.y === 0 && X.rows[k - 1].y > 0), lB = land(B), lA = land(A);
    const v = swing(way.yaw, SPEED), vl = Math.hypot(...v.dir), vel = v.dir.map((d) => d * SPEED / vl);
    const last = R[T_LET - 1], first = R[T_LET], anchor = first.sentHeld;
    c.letGo = { step: T_LET, heldAtTheStep: same(first.held, anchor), inTheAirFromTheStep: first.air === true && first.holding === -1,
      // from the anchor of the step it is let go at, one step of the arc
      firstStepFromTheAnchor: Math.abs(first.x - (anchor[0] + vel[0] * BODY_DT)) < EPS && Math.abs(first.z - (anchor[2] + vel[2] * BODY_DT)) < EPS && Math.abs(first.y - (anchor[1] + (vel[1] - G * BODY_DT) * BODY_DT)) < EPS,
      movedFromTheAnchorCm: [first.x - anchor[0], first.y - anchor[1], first.z - anchor[2]].map((q) => +(q * 100).toFixed(4)), movedFromTheLastCarriedPlaceCm: +(Math.hypot(first.x - last.x, first.y - last.y, first.z - last.z) * 100).toFixed(4),
      // the speed: step by step the same moves as without `held`, while both are in the air
      sameSpeed: (() => { for (let k = T_LET + 1; k < Math.min(lA, lB); k++) for (const q of ['x', 'y', 'z']) if (Math.abs((R[k][q] - R[k - 1][q]) - (A.rows[k][q] - A.rows[k - 1][q])) > EPS) return false; return true; })(),
      lowerByCm: +((A.rows[T_LET].y - first.y) * 100).toFixed(4) };
    const flown = (X, l) => Math.hypot(X.rows[l].x - X.rows[T_LET - 1].x, X.rows[l].z - X.rows[T_LET - 1].z);
    c.flight = { stepsWithHeld: lB - T_LET + 1, stepsWithout: lA - T_LET + 1, flownWithHeldM: +flown(B, lB).toFixed(4), flownWithoutM: +flown(A, lA).toFixed(4), nearerCm: +((flown(A, lA) - flown(B, lB)) * 100).toFixed(2), soonerMs: +(((lA - lB) * BODY_DT) * 1000).toFixed(1),
      airWhileFlying: R.slice(T_LET, lB).every((r) => r.air) && !R[lB].air, floor: R.every((r) => r.y >= 0) && R[lB].y === 0 };
    c.landed = { throws: B.throws.length, oneAThrow: B.throws.length === (R.some((r) => r.k >= 130 && r.holding === i) ? 2 : 1), broken: R[lB].broken, brokenAsItsKind: R[lB].broken === (m0.kind === 'shatter') };
    // taken again and dropped with the hand still (a swing of no speed)
    const again = R[130].holding === i;
    c.again = { taken: again, asItsKind: again === (m0.kind !== 'shatter') };
    if (again) { const l2 = R.findIndex((r, k) => k > 160 && r.y === 0); const a2 = R[160].sentHeld;
      c.drop = { straightDown: R.slice(160, l2 + 1).every((r) => Math.abs(r.x - a2[0]) < EPS && Math.abs(r.z - a2[2]) < EPS), riseCm: +((R[160].y - a2[1]) * 100).toFixed(4), steps: l2 - 160 + 1, landed: l2 > 0 }; }
    // -- a grab while it is in the air takes nothing (with and without `held`)
    const mid = play(now, i, tall, withHeld({ regrabAt: T_LET + 6 }), 120);
    c.midAir = { refused: mid.rows[T_LET + 6].air === true && mid.rows.slice(T_LET, T_LET + 12).every((r) => r.holding === -1) };
    // -- low hand: the hand under the thing's height over the floor; and a source that sends a foot under the floor
    const low = play(now, i, tall, withHeld({ y: tall * 0.5 }), 60), under = play(now, i, tall, withHeld({ y: tall * 0.5, bad: (h, t) => [h[0], h[1] - t, h[2]] }), 60);
    c.lowHand = { onTheFloor: low.rows.slice(T_GRAB, T_LET).every((r) => r.y === 0 && r.held && r.held[1] === 0), underTheFloorIsKeptAtIt: under.rows.slice(T_GRAB, T_LET).every((r) => r.y === 0 && r.held && r.held[1] === 0), sameAsLow: sameRows(low, under) };
    // -- anchors that are not taken: each must leave the whole piece as it is with no `held` at all (A)
    const bads = { 'not a number': (h) => [h[0], NaN, h[2]], 'no end': (h) => [Infinity, h[1], h[2]], 'two numbers': (h) => [h[0], h[1]], 'four numbers': (h) => [h[0], h[1], h[2], 0], 'words': () => 'here', 'a thing with x y z': (h) => ({ x: h[0], y: h[1], z: h[2] }),
      'nothing': () => null, 'numbers as words': (h) => h.map(String), 'farther from the hand than it is tall (1 mm)': (h, t) => [h[0], h[1] - t - 0.001, h[2]], 'a place left behind (0.5 m off)': (h, t) => [h[0] + 0.5, h[1] - t, h[2]] };
    c.refused = Object.fromEntries(Object.entries(bads).map(([name, bad]) => { const X = play(now, i, tall, withHeld({ bad, regrabAt: 130, dropAt: 160 }), N1); return [name, sameRows(X, A) && same(X.throws, A.throws)]; }));
    // -- the hand gone (no hand given) while `held` is still sent: as with no hand and no `held` (K)
    const gone = play(now, i, tall, (k, s, m, body) => { const a = base({ noHand: true, regrabAt: 130, dropAt: 160 })(k, s, m, body); a.held = hang(handAt(s, k, HAND_Y), m.tall); return a; }, N1);
    c.handGone = { asWithNoHand: sameRows(gone, K) && same(gone.throws, K.throws) };
    // the hand gone for some steps in the middle of the carry: at those steps beside the body as before, then at the anchor again
    const gap = play(now, i, tall, (k, s, m, body) => { const a = withHeld({})(k, s, m, body); if (k >= 10 && k < 14) a.hand = null; return a; }, 60);
    c.handGoneAWhile = { besideTheBody: gap.rows.slice(10, 14).every((r, q) => r.held === null && same([r.x, r.y, r.z], [K.rows[10 + q].x, K.rows[10 + q].y, K.rows[10 + q].z])), backAtTheAnchor: !!gap.rows[14].sentHeld && same([gap.rows[14].x, gap.rows[14].y, gap.rows[14].z], gap.rows[14].sentHeld) };
    // -- stale: `held` sent with nothing in the hand (before the pick-up, and after the let-go): no thing moves by it
    const stale = play(now, i, tall, (k, s, m, body) => { const a = base({})(k, s, m, body); a.held = hang(a.hand, m.tall); return a; }, 120), plain = play(now, i, tall, withHeld({}), 120);
    c.stale = { neverSetWithEmptyHand: stale.rows.every((r) => r.holding >= 0 || r.k === T_LET || r.held === null), sameAsSentOnlyWhileHeld: sameRows(stale, plain) && same(stale.throws, plain.throws) };
    // -- a new night: the body started again holds nothing, no anchor, nothing in the air, each thing at home; its height is kept
    const t0 = B.body.makers[i].tall; B.body.start(); const s2 = B.body.state, m2 = B.body.makers[i];
    c.newNight = { clean: s2.holding === -1 && s2.held === null && m2.air === false && m2.y === 0 && m2.moved === false && m2.broken === false && m2.x === nav.noise[i].x && m2.z === nav.noise[i].y, tallKept: m2.tall === t0 };
    m2.tall = BOX_TALL;
  }
}

const C = record.things.flatMap((t) => t.cases.map((c) => ({ code: t.code, kind: t.kind, ...c }))), all = (f) => C.length > 0 && C.every(f), few = (f) => C.filter((c) => !f(c)).map((c) => ({ code: c.code, tall: c.tall })).slice(0, 6);
say(`every thing that can be thrown was played: ${things.length} things, ${C.length} pieces (each with the night's box's height ${BOX_TALL} m, and with its built kind's where that is another)`, things.length === 9 && record.things.every((t) => !t.failed && t.cases.length >= 1), { heights: [...new Set(C.map((c) => c.tall))] });
say('each thing of the body says how tall it is (the night\'s box until the page writes another) and whether it is in the air, and the nights played were quiet ones', now.makers.every((m) => m.tall === BOX_TALL && m.air === false) && all((c) => c.noHeld.quiet));
say('with no `held` sent the game is the earlier game, step for step: taken up, carried, thrown, landed, taken again, dropped; with a hand given and with none (the keys); every place, what is held, what is broken, and what the rules were told of the throws',
  all((c) => c.noHeld.sameWithAHand === true && c.noHeld.sameWithNoHand === true && c.noHeld.heldNeverSet), { wrong: few((c) => c.noHeld.sameWithAHand === true && c.noHeld.sameWithNoHand === true && c.noHeld.heldNeverSet) });
say('with `held` sent: from the step it is taken up the thing is at the anchor at every step of the carry, the hand the body tells of is the real hand, and it is not in the air', all((c) => c.pickup.atStep && c.pickup.atTheAnchor && c.carried.atTheAnchor && c.carried.handIsTheHand && c.carried.notInTheAir), { wrong: few((c) => c.pickup.atStep && c.pickup.atTheAnchor && c.carried.atTheAnchor && c.carried.handIsTheHand && c.carried.notInTheAir) });
say('let go: the arc starts at the anchor of that step (its first step is one step of the arc from it), which is the height of the thing under where the arc starts without `held`, and every step of the flight is the same move as without `held` (the speed is not touched)',
  all((c) => c.letGo.heldAtTheStep && c.letGo.inTheAirFromTheStep && c.letGo.firstStepFromTheAnchor && c.letGo.sameSpeed && Math.abs(c.letGo.lowerByCm - c.tall * 100) < 1e-6),
  { firstStep: C.map((c) => ({ code: c.code, tall: c.tall, movedFromTheAnchorCm: c.letGo.movedFromTheAnchorCm, movedFromTheLastCarriedPlaceCm: c.letGo.movedFromTheLastCarriedPlaceCm, lowerThanWithoutHeldCm: c.letGo.lowerByCm })).filter((r, k, L) => L.findIndex((q) => q.tall === r.tall) === k) });
say('in the air from the step it is let go to the step before it lands, then not; never under the floor; it lands once and the rules are told of one throw a throw; a thing that breaks is broken, the others are whole',
  all((c) => c.flight.airWhileFlying && c.flight.floor && c.landed.oneAThrow && c.landed.brokenAsItsKind), { wrong: few((c) => c.flight.airWhileFlying && c.flight.floor && c.landed.oneAThrow && c.landed.brokenAsItsKind) });
say('a grab while it is in the air takes nothing; a whole thing is taken again where it lies and, let go with the hand still, falls straight down from the anchor without a rise; a broken one is not taken again',
  all((c) => c.midAir.refused && c.again.asItsKind && (!c.again.taken || (c.drop.landed && c.drop.straightDown && c.drop.riseCm <= 0))), { wrong: few((c) => c.midAir.refused && c.again.asItsKind && (!c.again.taken || (c.drop.landed && c.drop.straightDown && c.drop.riseCm <= 0))) });
say('a low hand: the thing stands on the floor (0) and no lower; a source that sends a foot under the floor gets the same', all((c) => c.lowHand.onTheFloor && c.lowHand.underTheFloorIsKeptAtIt && c.lowHand.sameAsLow));
say('an anchor that is not three numbers, or is farther from the real hand than the thing is tall, is not used: the whole piece is then the piece with no `held`', all((c) => Object.values(c.refused).every(Boolean)), { tried: Object.keys(C[0]?.refused ?? {}), wrong: C.flatMap((c) => Object.entries(c.refused).filter(([, ok]) => !ok).map(([n]) => ({ code: c.code, tall: c.tall, n }))).slice(0, 6) });
say('the hand gone: with no hand given an anchor is not used (the piece is the keys\' piece); gone for four steps of a carry the thing is beside the body for those and at the anchor again after', all((c) => c.handGone.asWithNoHand && c.handGoneAWhile.besideTheBody && c.handGoneAWhile.backAtTheAnchor));
say('an anchor sent with nothing in the hand (before the pick-up, after the let-go) moves nothing and is not kept', all((c) => c.stale.neverSetWithEmptyHand && c.stale.sameAsSentOnlyWhileHeld));
say('a new night: nothing held, no anchor, nothing in the air, each thing at home; the height the page wrote is kept', all((c) => c.newNight.clean && c.newNight.tallKept));
// measured, not held to a line: what a headset's throw changes by starting lower, at the same speed
const flights = [...new Set(C.map((c) => c.tall))].map((tall) => { const L = C.filter((c) => c.tall === tall); const rng = (f) => [Math.min(...L.map(f)), Math.max(...L.map(f))];
  return { tall, things: L.length, speed: SPEED, handHeight: HAND_Y, nearerCm: rng((c) => c.flight.nearerCm), soonerMs: rng((c) => c.flight.soonerMs), flownWithoutM: rng((c) => c.flight.flownWithoutM), flownWithHeldM: rng((c) => c.flight.flownWithHeldM), stepsWithout: rng((c) => c.flight.stepsWithout), stepsWithHeld: rng((c) => c.flight.stepsWithHeld) }; });
console.log(JSON.stringify({ measured: 'the same swing with and without `held` (the speed not made up for): how much nearer and sooner it lands', flights }));
record.flights = flights;

// ---- body.takeable() (lead mail 686): the thing a grab would take up from where the body stands, or -1; read only
{
  const body = now, s = body.state, cur = { intent: blankIntent() }, rec = record.takeable = {};
  const open = () => { cur.intent = blankIntent(); cur.n = 0; return openSession({ sim, nav, map, rules, seed: SEED, body, source: { read: () => cur.intent } }); };
  const stepWith = (ses, a = {}) => { cur.intent = { ...blankIntent(), move: a.move ?? [0, 0], pace: a.pace ?? 'still', flashlight: false, hand: a.hand ?? handAt(s, s.steps, HAND_Y), grab: !!a.grab, throw: a.throw ?? false, use: !!a.use }; ses.step(); cur.n++; };
  const snap = () => JSON.stringify([s, body.makers.map((m) => ({ ...m, air: m.air }))]);
  const WAYS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]], PACES = ['sneak', 'walk', 'run'];
  // the places to stand: a net of points round a thing, wherever the body can stand
  const net = (x, z, far, by) => { const out = []; for (let a = -far; a <= far + 1e-9; a += by) for (let b = -far; b <= far + 1e-9; b += by) if (body.ok(x + a, z + b)) out.push([x + a, z + b]); return out; };
  // one grab from a place, with or without a step of the feet in the same step; `setup` puts the night as the piece wants it.
  // Gives what takeable() said before the step, what the body took (state.holding), and what takeable() says after the SAME step
  // taken without the grab (the place the feet end at).
  let ses = null;
  const trial = (setup, p, face, a) => {
    const fresh = () => { ses = open(); setup?.(ses); };
    if (!ses || cur.n > 400) fresh();
    if (!body.put(p[0], p[1], face[0], face[1])) return null;
    stepWith(ses, { move: a.move, pace: a.pace });                       // the twin step, no grab
    const after = body.takeable(), went = Math.hypot(s.x - p[0], s.z - p[1]);
    if (!body.put(p[0], p[1], face[0], face[1])) return null;
    const before = body.takeable(), was = snap(); body.takeable(); body.takeable();
    const whole = body.makers.filter((m) => m.canThrow && !m.broken && !m.air).map((m) => m.i);     // (a thing the feet have knocked over is broken or in the air)
    const pure = snap() === was;
    stepWith(ses, { move: a.move, pace: a.pace, grab: true });
    const took = s.holding, same2 = Math.abs(Math.hypot(s.x - p[0], s.z - p[1]) - went) < 1e-12;
    if (took >= 0) ses = null;                                           // a thing was taken: the next trial starts a new night
    return { before, took, after, went, pure, same2, whole };
  };

  // 1. alone: each thing where the map has it
  const alone = { places: 0, standing: 0, moving: 0, standingDiffer: 0, movingDiffer: [], twinDiffer: 0, notPure: 0, blocked: 0, blockedGiven: 0, inReach: 0, byPace: {} }; rec.alone = alone;
  for (const m of things) {
    for (const p of net(m.x, m.z, m.take + 0.4, 0.2)) {
      alone.places++;
      const d = Math.hypot(m.x - p[0], m.z - p[1]), blocked = d <= m.take && d >= 0.4 && !body.clearLine(p[0], p[1], m.x, m.z);
      const t = trial(null, p, [m.x, m.z], { move: [0, 0], pace: 'still' });
      if (!t) continue;
      alone.standing++; if (t.before !== t.took) alone.standingDiffer++; if (!t.pure) alone.notPure++; if (t.before === m.i) alone.inReach++;
      if (blocked) { alone.blocked++; if (t.before !== -1 || t.took !== -1) alone.blockedGiven++; }
      for (const pace of PACES) for (const w of WAYS) {
        const q = trial(null, p, [m.x, m.z], { move: w, pace });
        if (!q) continue;
        alone.moving++; (alone.byPace[pace] ??= { trials: 0, differ: 0 }).trials++;
        if (q.took !== q.after || !q.same2) alone.twinDiffer++;
        if (!q.pure) alone.notPure++;
        if (q.before !== q.took) { alone.byPace[pace].differ++; alone.movingDiffer.push({ code: m.code, at: p.map((v) => +v.toFixed(2)), pace, way: w, before: q.before, took: q.took, wentCm: +(q.went * 100).toFixed(2), distCm: +(d * 100).toFixed(1) }); }
      }
    }
  }
  const stepCm = (pace) => +(rules.player[pace] * BODY_DT * 100).toFixed(2);
  say(`takeable(): reading it changes nothing (the body's whole state and every thing, written out before and after three reads, at each of ${alone.standing + alone.moving} trials)`, alone.notPure === 0 && alone.standing > 0);
  say(`takeable(): with the feet still, what it says before a grab is what the body takes at that step, at every one of ${alone.standing} places round the nine things (a net of 0.2 m as far as 0.4 m past each thing's reach); it named the thing at ${alone.inReach} of them and -1 at the others`,
    alone.standing > 0 && alone.standingDiffer === 0 && alone.inReach > 0, { places: alone.places, standing: alone.standing, inReach: alone.inReach, differ: alone.standingDiffer });
  say(`takeable(): a place within a thing's reach with no clear line to it (${alone.blocked} of those places): it says -1 and the body takes nothing`, alone.blocked > 0 ? alone.blockedGiven === 0 : true,
    alone.blocked > 0 ? { blocked: alone.blocked } : { notTaken: 'no such place round the nine things as the map has them: see the piece below with a thing put down beside a wall' });
  say(`takeable(): with a step of the feet in the grab's own step (8 ways, sneak, walk and run, ${alone.moving} trials) the body takes what takeable() says at the place the feet END at, in every trial (the same step taken without the grab, then read)`,
    alone.moving > 0 && alone.twinDiffer === 0, { twinDiffer: alone.twinDiffer });
  // THE BOUNDARY (to be logged, mail 686): read before such a step, it is not always what the body takes in it
  const md = alone.movingDiffer, maxWent = Math.max(0, ...md.map((r) => r.wentCm));
  rec.boundary = { movingTrials: alone.moving, differ: md.length, byPace: alone.byPace, oneStepCm: Object.fromEntries(PACES.map((q) => [q, stepCm(q)])), intoReach: md.filter((r) => r.before === -1 && r.took >= 0).length, outOfReach: md.filter((r) => r.before >= 0 && r.took === -1).length, otherThing: md.filter((r) => r.before >= 0 && r.took >= 0).length, mostWentCm: maxWent, examples: md.slice(0, 6) };
  say(`takeable(), THE BOUNDARY, counted and not held to a line: read BEFORE a step in which the feet move, it differs from what the body takes in that step in ${md.length} of ${alone.moving} trials (${PACES.map((q) => `${q} ${alone.byPace[q]?.differ ?? 0} of ${alone.byPace[q]?.trials ?? 0}`).join(', ')}); in each of them the feet moved, by no more than one step of the pace`,
    md.every((r) => r.wentCm > 0 && r.wentCm <= stepCm(r.pace) * Math.SQRT2 + 1e-6), { boundary: { ...rec.boundary, examples: md.slice(0, 3) } });

  // 2. two things in reach at once: a thing carried to another and put down beside it (a drop with the hand still), as a player can
  const two = { pairs: [], trials: 0, both: 0, differStanding: 0, twinDiffer: 0, gaveEach: {} }; rec.two = two;
  const carry = (A, B) => (S) => {
    body.put(nav.x[A.node], nav.y[A.node], A.x, A.z); stepWith(S, { grab: true });
    if (s.holding !== A.i) return;
    body.put(nav.x[B.node], nav.y[B.node], B.x, B.z); for (let k = 0; k < 3; k++) stepWith(S);
    stepWith(S, { throw: swing(s.yaw, 0) });
    for (let k = 0; k < 120 && A.air; k++) stepWith(S);
  };
  for (let n = 0; n < things.length; n++) {
    const B = things[n], A = things[(n + 1) % things.length], setup = carry(A, B);
    ses = open(); setup(ses);
    const pr = { carried: A.code, to: B.code, lies: [+A.x.toFixed(2), +A.z.toFixed(2)], apartCm: +(Math.hypot(A.x - B.x, A.z - B.z) * 100).toFixed(1), broke: A.broken, inTheAir: A.air, places: 0, both: 0, gave: {} }; two.pairs.push(pr);
    if (A.broken || A.air) { ses = null; continue; }
    const ax = A.x, az = A.z, bx = B.x, bz = B.z, inReach = (m, mx, mz, p) => { const d = Math.hypot(mx - p[0], mz - p[1]); return d <= m.take && (d < 0.4 || body.clearLine(p[0], p[1], mx, mz)); };
    for (const p of net((ax + bx) / 2, (az + bz) / 2, 1.2, 0.3)) {
      const both = inReach(A, ax, az, p) && inReach(B, bx, bz, p);
      ses = null;
      const t = trial(setup, p, [bx, bz], { move: [0, 0], pace: 'still' });
      if (!t) continue;
      pr.places++; two.trials++;
      if (both && !(t.whole.includes(A.i) && t.whole.includes(B.i))) { pr.knocked = (pr.knocked ?? 0) + 1; two.knocked = (two.knocked ?? 0) + 1; }   // stood on one of them, the feet knocked it over
      const bothWhole = both && t.whole.includes(A.i) && t.whole.includes(B.i);
      if (bothWhole) { pr.both++; two.both++; pr.gave[t.before] = (pr.gave[t.before] ?? 0) + 1; }
      if (t.before !== t.took) two.differStanding++;
      // the nearer of the two is the one named, where both are in reach
      if (bothWhole) { const dA = Math.hypot(ax - p[0], az - p[1]), dB = Math.hypot(bx - p[0], bz - p[1]); if (t.before !== (dA < dB ? A.i : dB < dA ? B.i : t.before)) { two.notNearer = (two.notNearer ?? 0) + 1; (two.notNearerAt ??= []).push({ pair: [A.code, B.code], at: p, dA, dB, named: t.before }); } }
      for (const w of WAYS) { ses = null; const q = trial(setup, p, [bx, bz], { move: w, pace: 'run' }); if (!q) continue; two.trials++; if (q.took !== q.after || !q.same2) two.twinDiffer++; if (q.before !== q.took && q.before >= 0 && q.took >= 0) two.otherThing = (two.otherThing ?? 0) + 1; }
    }
    ses = null;
  }
  const whole = two.pairs.filter((q) => !q.broke && !q.inTheAir);
  say(`takeable() with two things in reach at once (one carried to the other and put down beside it, ${whole.length} pairs of ${two.pairs.length}; the others broke on the floor): at ${two.both} places both are in reach and whole (at ${two.knocked ?? 0} more the feet, stood on one of them, knocked it over); it names the nearer, and the body takes the one it names with the feet still and the one it names at the place the feet end at with a step at a run (${two.trials} trials)`,
    whole.length > 0 && two.both > 0 && two.differStanding === 0 && two.twinDiffer === 0 && !two.notNearer, { pairs: two.pairs, differStanding: two.differStanding, twinDiffer: two.twinDiffer, notNearer: two.notNearer ?? 0, notNearerAt: two.notNearerAt, aStepChangedWhichOfTheTwo: two.otherThing ?? 0 });
  say('takeable(): a thing that broke on the floor is never named again, from where it lies', two.pairs.filter((q) => q.broke).every((q) => q.brokenNamed !== true), { broke: two.pairs.filter((q) => q.broke).map((q) => q.carried) });

  // 3. in the air: thrown, the thing is not named at any step of its flight, also from beside where it is; landed whole, it is
  const fl = { things: [] }; rec.flight = fl;
  for (const m of things) {
    const way = record.things.find((r) => r.code === m.code)?.way; if (!way) continue;
    const S = open(); body.put(nav.x[m.node], nav.y[m.node], m.x, m.z); stepWith(S, { grab: true });
    const r = { code: m.code, taken: s.holding === m.i, heldNames: null, airSteps: 0, namedInTheAir: 0, stoodBeside: 0, grabInTheAir: 0 }; fl.things.push(r);
    r.heldNames = body.takeable();                                         // with the thing in the hand (logged: see the boundary)
    stepWith(S, { throw: swing(way.yaw, SPEED) });
    const home = [s.x, s.z];
    for (let k = 0; k < 200 && m.air; k++) {
      r.airSteps++;
      // stood as near under it as the body can stand, if it can
      const near = [[m.x, m.z], [m.x + 0.2, m.z], [m.x - 0.2, m.z], [m.x, m.z + 0.2], [m.x, m.z - 0.2]].find((q) => body.ok(q[0], q[1]));
      if (near && body.put(near[0], near[1], m.x, m.z)) r.stoodBeside++; else body.put(home[0], home[1], m.x, m.z);
      if (body.takeable() === m.i) r.namedInTheAir++;
      stepWith(S, { grab: true }); if (s.holding === m.i) r.grabInTheAir++;
    }
    const near = [[m.x, m.z], [m.x + 0.2, m.z], [m.x - 0.2, m.z], [m.x, m.z + 0.2], [m.x, m.z - 0.2], [m.x + 0.4, m.z], [m.x - 0.4, m.z], [m.x, m.z + 0.4], [m.x, m.z - 0.4]].find((q) => body.ok(q[0], q[1]) && (Math.hypot(q[0] - m.x, q[1] - m.z) < 0.4 || body.clearLine(q[0], q[1], m.x, m.z)));
    r.landed = { air: m.air, broken: m.broken, stood: !!near && body.put(near[0], near[1], m.x, m.z) };
    r.landed.names = r.landed.stood ? body.takeable() : null;
    if (r.landed.stood) { stepWith(S, { grab: true }); r.landed.took = s.holding; }
  }
  const F = fl.things;
  say(`takeable() and a thing in the air: thrown, none of the nine is named at any step of its flight (${F.reduce((n, r) => n + r.airSteps, 0)} steps, the body stood beside or under it at ${F.reduce((n, r) => n + r.stoodBeside, 0)} of them) and a grab there takes nothing; landed, a whole one is named from beside it and taken, a broken one is not named`,
    F.length === things.length && F.every((r) => r.taken && r.airSteps > 0 && r.namedInTheAir === 0 && r.grabInTheAir === 0 && r.landed.air === false && r.landed.stood && (r.landed.broken ? r.landed.names !== things.find((m) => m.code === r.code).i && r.landed.took !== things.find((m) => m.code === r.code).i : r.landed.names === things.find((m) => m.code === r.code).i && r.landed.took === r.landed.names)), { things: F });
  // logged, not a fault of it: with a hand that is full it still says what is in reach (here the thing in the hand itself)
  rec.whileHolding = F.map((r) => ({ code: r.code, i: things.find((m) => m.code === r.code).i, names: r.heldNames }));
  say('takeable(), logged with the boundary: with a thing in the hand it still names what is in reach of the body (the thing in the hand itself, at the step after the pick-up), while a grab takes nothing more: a source that asks must look at state.holding too',
    F.every((r) => r.heldNames !== null), { whileHolding: rec.whileHolding });

  // logged with the boundary, by the map and the code and not by a played night: inside a hiding spot the step ends before the
  // line that takes a thing up (src/game/body.js, the hide phases return first), while takeable() still asks from where the body is
  rec.inAHide = body.hides.flatMap((h) => things.filter((m) => { const d = Math.hypot(m.x - h.x, m.z - h.z); return d <= m.take && (d < 0.4 || body.clearLine(h.x, h.z, m.x, m.z)); }).map((m) => `${h.code} ${m.code}`));
  say(`takeable(), logged with the boundary (worked out from the map, not played): from inside a hiding spot a thing where the map has it is in reach at ${rec.inAHide.length} spots; there it would be named while the body, in a hiding spot, takes nothing up: a source that asks must look at state.phase too`, true, { spotAndThing: rec.inAHide });

  // 4. a thing put down beside a wall: places within its reach with the wall between
  const wall = { cases: [] }; rec.wall = wall;
  for (const A of things) {
    // carried to each place of a net round its own node and dropped; kept where it then lies within reach of a place with no clear line
    let found = null;
    for (const p of net(nav.x[A.node], nav.y[A.node], 2.4, 0.6)) {
      const S = open(); body.put(nav.x[A.node], nav.y[A.node], A.x, A.z); stepWith(S, { grab: true }); if (s.holding !== A.i) break;
      if (!body.put(p[0], p[1], p[0] * 2 - nav.x[A.node], p[1] * 2 - nav.y[A.node])) continue;
      for (let k = 0; k < 3; k++) stepWith(S); stepWith(S, { throw: swing(s.yaw, 0) }); for (let k = 0; k < 120 && A.air; k++) stepWith(S);
      if (A.broken || A.air) continue;
      const hid = net(A.x, A.z, A.take, 0.2).filter((q) => { const d = Math.hypot(q[0] - A.x, q[1] - A.z); return d <= A.take && d >= 0.4 && !body.clearLine(q[0], q[1], A.x, A.z); });
      if (!hid.length) continue;
      let wrong = 0; for (const q of hid) { body.put(q[0], q[1], A.x, A.z); const t = body.takeable(); stepWith(S, { grab: true }); if (t !== -1 || s.holding !== -1) wrong++; if (s.holding >= 0) break; }
      found = { code: A.code, lies: [+A.x.toFixed(2), +A.z.toFixed(2)], placesWithNoClearLine: hid.length, wrong }; break;
    }
    wall.cases.push(found ?? { code: A.code, notTaken: A.kind === 'lure' ? 'it is not carried' : 'it broke where it was put down, or no place within its reach had the wall between' });
  }
  const W = wall.cases.filter((c) => c.placesWithNoClearLine);
  say(`takeable() and a blocked line: a thing carried and put down near a wall (${W.length} of the nine things; the others are kept in the record as not taken, with the reason), then asked from each place within its reach that has no clear line to it (${W.reduce((n, c) => n + c.placesWithNoClearLine, 0)} places): -1, and a grab takes nothing`,
    W.length > 0 && W.every((c) => c.wrong === 0), { cases: wall.cases });
}

// ---- on the page (--page)
if (process.argv.includes('--page')) {
  const { serve, launch, openGame } = await import('./lib/harness.mjs'), { playing } = await import('./lib/play.mjs');
  const site = await serve({}), browser = await launch(), pageRec = { things: [] }; record.page = pageRec;
  try {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: SEED }, { width: 320, height: 180 });
    const P = await playing(page), { G: E } = P;
    // the page's time, for this check: every picture is told that one body step of time (and a thousandth of a millisecond) has
    // gone by since the picture before, however long the machine took to draw it, so that the game takes one body step to a
    // picture and what is drawn can be read at every step of the carry. Nothing of the game is changed.
    await E(() => {
      const raf = window.requestAnimationFrame.bind(window); let t = performance.now(), real = -1;
      window.requestAnimationFrame = (cb) => raf((now) => { if (now !== real) { real = now; t += 1000 / 60 + 1e-3; } cb(t); });
    });
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.first', 1e5]]) await E(([p, v]) => window.__game.set(p, v), [p, v]);
    // the made-up source: a hand in front of the body at window.__w.y, the thing hung from it (held = hand less its height, not
    // under 0). The body gives a source its own state at every body step, so the source is where this check reads it, step by
    // step, and says what the hand does: a grab at step 0 of a piece, a carry of seven steps, a throw at step 8, then the
    // flight to its end and three steps more. At every picture the page draws: where 'held thing' is drawn.
    await E(() => {
      const w = window.__w = { y: 1.1, s: null, go: null, run: null, sent: null };
      const thing = (i) => { const m = window.__game.things().makers[i]; return { at: [m.x, m.y, m.z], tall: m.tall, air: m.air, drawn: m.drawn, as: m.as }; };
      const tick = () => { const r = w.run; if (r && !r.done && w.s) r.pics.push({ steps: w.s.steps, holding: w.s.holding, sent: w.sent, drawn: window.__game.things().hand }); requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      return window.__game.source({ name: 'a made-up headset', words: 'headset', light: 'right', read: (s) => {
        w.s = s;
        const hand = [s.x - Math.sin(s.yaw) * 0.35, w.y, s.z - Math.cos(s.yaw) * 0.35];
        const i = { move: [0, 0], turn: [0, 0], pace: 'still', flashlight: false, cam: -1, use: false, tablet: false, hand, grab: false, throw: false };
        if (w.go && !w.run) { w.run = { ...w.go, U: s.steps + 1, steps: [], pics: [], done: false, landedAt: -1 }; w.go = null; }
        const r = w.run;
        if (!r || r.done) { w.sent = { hand, held: null }; return i; }
        const k = s.steps + 1 - r.U;                    // the step about to be taken, counted from the step of the grab
        // the body and the thing as the step before left them, with what was sent at that step
        if (k >= 1) { r.steps.push({ k: k - 1, holding: s.holding, held: s.held ? [...s.held] : s.held, hand: s.hand ? [...s.hand] : s.hand, sent: w.sent, thing: thing(r.i) }); const t = r.steps[r.steps.length - 1].thing; if (k - 1 > 8 && !t.air && r.landedAt < 0) r.landedAt = k - 1; }
        if ((r.landedAt >= 0 && k - 1 >= r.landedAt + 3) || k > 400) { r.done = true; w.sent = { hand, held: null }; return i; }
        i.grab = k === 0;
        if (k === 8) i.throw = { dir: [-Math.sin(s.yaw), 0.6, -Math.cos(s.yaw)], speed: 3 };
        // `held` while a thing is in the hand, and at the grab's own step (the height is the one the page says for the thing)
        const held = k <= 8 ? [hand[0], Math.max(hand[1] - r.tall, 0), hand[2]] : null;
        if (held) i.held = held;
        w.sent = { hand, held };
        return i;
      } });
    });
    await E(() => window.__game.start());
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    const near = (a, b) => !!a && !!b && a.every((v, k) => Math.abs(v - b[k]) < 1e-6);
    for (const m0 of things) {
      const i = m0.i, at = [nav.x[m0.node], nav.y[m0.node]], want = kindTall(m0.code), r = { code: m0.code }; pageRec.things.push(r);
      r.put = await E(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [at[0], at[1], nav.noise[i].x, nav.noise[i].y]);
      await P.pass(0.1);
      const me = await E((i) => { const m = window.__game.things().makers[i]; return { as: m.as, tall: m.tall, air: m.air }; }, i);
      Object.assign(r, { as: me.as, tall: me.tall, tallWanted: me.as === 'copy' ? want : BOX_TALL, airAtRest: me.air });
      await E((go) => { window.__w.go = go; }, { i, tall: me.tall });
      r.wait = await P.within(() => window.__w.run?.done === true, null, 9);
      const run = await E(() => { const r = window.__w.run; window.__w.run = null; return r && { steps: r.steps, pics: r.pics, U: r.U, landedAt: r.landedAt }; });
      if (!run) continue;
      const S = run.steps, s0 = S[0], carry = S.filter((q) => q.k >= 0 && q.k <= 7), pics = run.pics.map((q) => ({ ...q, k: q.steps - run.U })).filter((q) => q.k >= 0 && q.k <= 7);          // the state a source is given is the body's own, so at a picture it says the steps done
      const foot = (q) => q.drawn ? [q.drawn.at[0], q.drawn.at[1] - me.tall / 2, q.drawn.at[2]] : null;
      r.pickup = { taken: s0?.holding === i, anchorTaken: near(s0?.held, s0?.sent.held), bodyAtTheAnchor: near(s0?.thing.at, s0?.sent.held) };
      r.carry = { steps: carry.length, everyStep: carry.length === 8 && carry.every((q, n) => q.k === n), bodyAtTheAnchor: carry.every((q) => q.holding === i && near(q.held, q.sent.held) && near(q.thing.at, q.sent.held) && near(q.hand, q.sent.hand) && q.thing.air === false),
        pictures: pics.length, pictureSteps: run.pics.map((q) => q.steps - run.U).filter((k) => k <= 12), aPictureAtEveryStep: [0, 1, 2, 3, 4, 5, 6, 7].every((k) => pics.some((q) => q.k === k)), drawnFootAtTheAnchor: pics.length > 0 && pics.every((q) => near(foot(q), q.sent.held)), drawnTopAtTheHand: pics.length > 0 && pics.every((q) => !!q.drawn && Math.abs(q.drawn.at[1] + me.tall / 2 - q.sent.hand[1]) < 1e-6),
        carries: pics[pics.length - 1]?.drawn?.carries ?? null, said: carry[carry.length - 1]?.thing.drawn };
      const lastFoot = carry[carry.length - 1]?.sent.held, s8 = S.find((q) => q.k === 8), after = run.pics.map((q) => ({ ...q, k: q.steps - run.U })).filter((q) => q.k >= 8);
      r.letGo = s8 && lastFoot ? { inTheAir: s8.thing.air === true && s8.holding === -1, movedCm: +(Math.hypot(...s8.thing.at.map((v, k) => v - lastFoot[k])) * 100).toFixed(3), oneStepOfTheArcCm: +((3 * BODY_DT + G * BODY_DT * BODY_DT) * 100).toFixed(3), noHeldThingDrawn: after.length > 0 && after.every((q) => q.drawn === null), drawnStillAtSteps: after.filter((q) => q.drawn !== null).map((q) => q.k).slice(0, 6) } : null;
      const end = S[S.length - 1];
      r.landed = { atStep: run.landedAt, air: end.thing.air, y: end.thing.at[1], said: end.thing.drawn };
    }
    pageRec.errors = errors;
    await page.close();
  } catch (e) { pageRec.error = String(e.stack ?? e); }
  finally { await browser.close(); await site.close(); }
  const L = pageRec.things;
  say('on the page: the nine things were stood at, and each says how tall it is: its built kind\'s height where the page shows the copy, the night\'s box\'s where it shows the box or the room\'s own shape; none is in the air at rest',
    !pageRec.error && L.length === 9 && L.every((r) => r.put && r.tall === r.tallWanted && r.airAtRest === false), { error: pageRec.error, things: L.map((r) => ({ code: r.code, as: r.as, tall: r.tall, wanted: r.tallWanted })) });
  say('on the page: taken up with `held` sent, the body has the thing at the anchor from the pick-up step, and \'held thing\' is drawn with its foot at the anchor and its top at the hand at every step of the carry (a picture at each of the eight steps; the page\'s time is made up so that one step goes to a picture)',
    L.length === 9 && L.every((r) => r.pickup?.taken && r.pickup.anchorTaken && r.pickup.bodyAtTheAnchor && r.carry.everyStep && r.carry.bodyAtTheAnchor && r.carry.aPictureAtEveryStep && r.carry.drawnFootAtTheAnchor && r.carry.drawnTopAtTheHand), { pictures: L.map((r) => [r.code, r.carry?.pictures ?? 0]), wrong: L.filter((r) => !(r.pickup?.taken && r.pickup.anchorTaken && r.pickup.bodyAtTheAnchor && r.carry?.aPictureAtEveryStep && r.carry?.drawnFootAtTheAnchor && r.carry?.drawnTopAtTheHand)).slice(0, 4) });
  say('on the page: let go, the thing is in the air, and its first place is one step of the arc from where its foot was drawn in the hand (no more than the swing\'s speed for one step, and the fall); nothing is drawn in the hand at any picture from that step on; it lands and is in the air no longer',
    L.length === 9 && L.every((r) => r.letGo?.inTheAir && r.letGo.noHeldThingDrawn && r.letGo.movedCm <= r.letGo.oneStepOfTheArcCm + 0.001 && r.landed && r.landed.air === false && r.landed.y === 0), { letGo: L.map((r) => ({ code: r.code, ...r.letGo, landedAtStep: r.landed?.atStep })) });
  say('on the page: no error', !pageRec.error && (pageRec.errors ?? []).length === 0, { errors: (pageRec.errors ?? []).slice(0, 4) });
}
record.checks = checks; record.pass = pass;
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/handanchor.json', JSON.stringify(record, null, 1));
console.log(`HAND ANCHOR ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, ${things.length} things, ${C.length} pieces, ${((Date.now() - T0) / 1000).toFixed(1)} s. Record: out/handanchor.json.`);
process.exit(pass ? 0 : 1);
