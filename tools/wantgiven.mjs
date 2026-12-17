// node tools/wantgiven.mjs       Lead mail 846 of Dec 17, 2026 (R413): "left out" and "there, and undefined" are two things. A grab
//                                whose intent has NO `want` field is as it always was (the keys and mouse). A grab whose intent
//                                HAS a `want` field that holds undefined is a `want` that is no number: it takes nothing, as null
//                                does. In Node, no browser and no headset: the real rules, body and session with a made-up
//                                source, and beside it the body as it was before this change (read from git).
//   --before REF                 the commit the earlier body is read from (else a4428c60, the tip this is made on). If it cannot
//                                be read or is the same file as now the check FAILS: that is not counted as passed.
//   --control                    the same checks on the body as it was (the one read from git), which takes a thing with a
//                                `want` that is there and undefined: they must FAIL there (out/wantgiven-control.json).
// Ends `WANT GIVEN PASS` or `WANT GIVEN FAIL`, exit 0 or 1. Record: out/wantgiven.json.
//
// THE CONTRACT held to here (src/game/body.js, the one line that takes a thing up):
//   the intent has no `want`     as before: the body takes its own choice from where its feet end, or nothing
//   `want` is that very number   that thing is taken, and all stands as after the step with no `want`
//   anything else                nothing is taken, nothing is held, no foot is kept, and all stands as after the same step with
//                                no grab. "Anything else" now has in it a `want` that is there and holds undefined.
//   no grab                      nothing, whatever `want` is or is not
//
// EVERY ROW IS ITS OWN NIGHT of the same seed, led the same way to the same place, and "as after" is the whole state written
// out and compared letter by letter: the body's state and every thing (place, height, moved, broken, in the air).
// Each intent is looked at before it is given: does it have a `want` field of its own or not (Object.hasOwn), as the row says.
//
// What a test does that a player cannot: `put` stands the body at a place; the three wakes are put off (no creature walks).
// Piece 2 uses a MADE-UP order of the map's list of things so that a thing that can be thrown has the number 0. Piece 3 lays
// N7 by hand where the lead's mail 846 and tools/lib/grab-choice-check.mjs have it (the printed places of VR 203's crossing);
// it does not lead the drop before it. Both are marked made up where they are told.
// What this does not show: the headset and its source (src/xr, the XR builder's), and the picture.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { loadWorld } from './lib/world-node.mjs';
import { createSim } from '../src/sim/night.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { blankIntent } from '../src/game/input.js';
import { BODY_DT } from '../src/core/time.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
process.chdir(ROOT);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i >= 0 ? process.argv[i + 1] : d; };
const REF = arg('before', 'a4428c60'), CONTROL = process.argv.includes('--control'), T0 = Date.now(), SEED = 1;
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const map = json('data/map.json'), rules = json('config/rules.json');
rules.wakes = rules.wakes.map(() => 1e6);
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const free = new Uint8Array(fs.readFileSync('data/free.u8'));
let pass = true; const checks = [], record = { before: REF, seed: SEED, bodyTried: CONTROL ? `the body as it was (${REF}): the control` : 'the body now' };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more }).slice(0, 2000)); };
const r4 = (v) => +v.toFixed(4);

// ---- the body as it was
let makeBefore = null, note = '';
try {
  const now = fs.readFileSync('src/game/body.js', 'utf8'), was = execFileSync('git', ['show', `${REF}:src/game/body.js`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (was === now) note = `the body at ${REF} is the same file as now`;
  else {
    const dir = path.join(ROOT, 'out/work/wantgiven'); fs.mkdirSync(dir, { recursive: true });
    const at = (rel) => pathToFileURL(path.join(ROOT, 'src', rel)).href;
    const text = was.replaceAll("'../core/time.js'", `'${at('core/time.js')}'`).replaceAll("'./input.js'", `'${at('game/input.js')}'`);
    if (/from '\.\.?\//.test(text)) note = 'the earlier body reads a file this check does not know';
    else { const f = path.join(dir, 'body-before.mjs'); fs.writeFileSync(f, text); makeBefore = (await import(pathToFileURL(f).href + '?' + T0)).makeBody; }
    // the two files differ in the line that takes a thing up and in words after `//`, and in nothing else
    const code = (t) => t.split('\n').map((l) => l.replace(/\/\/.*$/, '').trimEnd()).filter((l) => l.trim());
    const a = code(was), b = code(now), diff = a.length === b.length ? a.map((l, k) => (l === b[k] ? null : [l.trim(), b[k].trim()])).filter(Boolean) : null;
    record.linesOfCodeThatDiffer = diff;
  }
} catch (e) { note = `the body at ${REF} could not be read: ${String(e.message ?? e).split('\n')[0]}`; }
say(`the body as it was before the change is read from git (${REF}) and is another file than the one now`, !!makeBefore, makeBefore ? {} : { why: note });
say('the two bodies differ in ONE line of code (words after // left aside): the line that takes a thing up', record.linesOfCodeThatDiffer?.length === 1 && /nearestThrowable\(\)/.test(record.linesOfCodeThatDiffer[0][0]), { lines: record.linesOfCodeThatDiffer });

// ---- a body with what leads it: a made-up source whose intent the check writes before each step
function rig(make, navOf = nav) {
  const body = make({ nav: navOf, map, rules, sight, free }), s = body.state, cur = { intent: blankIntent() };
  const open = () => { cur.intent = blankIntent(); return openSession({ sim, nav: navOf, map, rules, seed: SEED, body, source: { read: () => cur.intent } }); };
  const step = (ses, it) => { cur.intent = it; ses.step(); };
  const snap = () => JSON.stringify([s, body.makers.map((m) => ({ ...m, air: m.air }))]);
  return { body, s, open, step, snap };
}
const TRIED = CONTROL ? makeBefore : makeBody;
if (!TRIED) { console.log('WANT GIVEN FAIL: the control has no earlier body to run on'); process.exit(1); }
const NOW = rig(TRIED), WAS = makeBefore ? rig(makeBefore) : null;
const things = NOW.body.makers.filter((m) => m.canThrow), LIST = NOW.body.makers.length;
const HOME = (m) => [nav.noise[m.i].x, nav.noise[m.i].y];
const codeOf = (R, i) => (i >= 0 ? R.body.makers[i]?.code ?? `(${i})` : 'nothing');
record.things = things.map((m) => ({ number: m.i, code: m.code }));

// The ways a `want` is or is not in the intent. make(base, v): the intent given. has: is there a `want` field of the intent's own.
// v is the number the row is about (the body's own choice, or another), where the way uses one.
const WAYS_OF = {
  'left out': { has: false, make: (b) => ({ ...b }) },
  'written and taken out again (delete)': { has: false, make: (b) => { const i = { ...b, want: undefined }; delete i.want; return i; } },
  'undefined, written with the intent': { has: true, make: (b) => ({ ...b, want: undefined }) },
  'undefined, written after (i.want = undefined)': { has: true, make: (b) => { const i = { ...b }; i.want = undefined; return i; } },
  'undefined, as a field that is not listed (defineProperty)': { has: true, make: (b) => { const i = { ...b }; Object.defineProperty(i, 'want', { value: undefined, enumerable: false, writable: true, configurable: true }); return i; } },
  'undefined, from a number that was not there (list[99])': { has: true, make: (b) => ({ ...b, want: [0, 1][99] }) },
  'the number': { has: true, make: (b, v) => ({ ...b, want: v }) },
  'null': { has: true, make: (b) => ({ ...b, want: null }) },
};
const UNDEF = Object.keys(WAYS_OF).filter((k) => k.startsWith('undefined'));
// one night led to a place and one step taken there
function one(R, o, base, way, v) {
  const ses = R.open();
  if (o.setup && !o.setup(R, ses)) return null;
  if (!R.body.put(o.p[0], o.p[1], o.face[0], o.face[1])) return null;
  const pre = R.body.takeable(), W = WAYS_OF[way];
  const it = W.make({ ...blankIntent(), flashlight: false, move: [0, 0], ...base }, v);
  if (Object.hasOwn(it, 'want') !== W.has) throw new Error(`the intent of "${way}" is not as the row says`);
  R.step(ses, it);
  return { pre, took: R.s.holding, held: R.s.held ?? null, snap: R.snap(), to: [R.s.x, R.s.z], lie: R.body.makers.map((m) => [m.x, m.z]) };
}
// what the body would choose from where the feet of this step end: one more night led the same way, stood at that place
function ownAt(R, o, to) {
  const ses = R.open(); if (o.setup && !o.setup(R, ses)) return null;
  if (!R.body.put(to[0], to[1], o.face[0], o.face[1])) return null;
  return R.body.takeable();
}
// the rows of one place and one way of going. wrong: a number that is not the body's choice there.
function rowsAt(R, o, base, wrong) {
  const N = one(R, o, { ...base, grab: false }, 'left out'); if (!N) return null;
  const own = ownAt(R, o, N.to); if (own === null) return null;
  const L = one(R, o, { ...base, grab: true }, 'left out');
  const rows = [];
  const row = (name, grab, way, v, takes) => {
    const X = one(R, o, { ...base, grab }, way, v), want = takes ? own : -1;
    const ok = X.took === want && (takes ? X.snap === L.snap : X.held === null && X.snap === N.snap);
    rows.push({ row: name, grab, way, ...(way === 'the number' ? { want: v } : {}), took: codeOf(R, X.took), shouldTake: codeOf(R, want), ok });
  };
  row('grab, want left out', true, 'left out', undefined, own >= 0);
  row('grab, want written and taken out again', true, 'written and taken out again (delete)', undefined, own >= 0);
  for (const u of UNDEF) row('grab, want ' + u, true, u, undefined, false);
  if (own >= 0) row('grab, want equal to the body\'s choice', true, 'the number', own, true);
  row('grab, want wrong (another thing)', true, 'the number', wrong, false);
  row('grab, want null', true, 'null', undefined, false);
  row('no grab, want left out', false, 'left out', undefined, false);
  row('no grab, want undefined', false, UNDEF[0], undefined, false);
  if (own >= 0) row('no grab, want equal to the body\'s choice', false, 'the number', own, false);
  return { N, L, own, pre: N.pre, rows, legacyOk: L.took === own && (own >= 0 || L.snap === N.snap) };
}
const badOf = (t, at) => (t ? t.rows.filter((r) => !r.ok).map((r) => ({ at, row: r.row, took: r.took, shouldTake: r.shouldTake })) : [{ at, what: 'the body could not be stood there' }]);
const undefRows = (t) => t.rows.filter((r) => r.grab && r.way.startsWith('undefined'));

// ---- 1. feet still at each of the nine things
{
  const rec = record.still = []; const bad = [], badU = [];
  for (const m of things) {
    const o = { p: [nav.x[m.node], nav.y[m.node]], face: HOME(m) }, wrong = things[(things.indexOf(m) + 1) % things.length].i;
    const t = rowsAt(NOW, o, {}, wrong);
    rec.push({ code: m.code, number: m.i, ownChoice: t ? codeOf(NOW, t.own) : null, rows: t?.rows ?? null });
    if (!t || t.own !== m.i || !t.legacyOk) { bad.push({ at: m.code, what: 'the body does not choose it from its node' }); continue; }
    for (const b of badOf(t, m.code)) (/want undefined/.test(b.row) && !/^no grab/.test(b.row) ? badU : bad).push(b);
  }
  const n = rec.length, per = rec[0]?.rows?.length ?? 0;
  say(`feet still at each of the ${n} things that can be thrown: with NO want in the intent the thing is taken as before (left out; and written, then taken out again with delete)`, n === 9 && rec.every((t) => t.rows?.slice(0, 2).every((r) => r.ok && r.took === t.code)), {});
  say(`the same places, the grab with a want that IS THERE and holds undefined (${UNDEF.length} ways of writing it: with the intent, after it, as a field that is not listed, from a number that was not there): nothing is taken, nothing is held, no foot is kept, and the body and every thing stand as after the same step with no grab (${n * UNDEF.length} rows)`, n === 9 && badU.length === 0 && rec.every((t) => t.rows && undefRows({ rows: t.rows }).length === UNDEF.length), badU.length ? { bad: badU.slice(0, 8) } : {});
  say(`the same places: want equal to the body's choice takes it, all as with no want; a wrong number and null take nothing; with no grab nothing is taken whether want is left out, undefined or the number (${per} rows at each thing)`, n === 9 && bad.length === 0, bad.length ? { bad: bad.slice(0, 8) } : {});
}

// ---- 2. the number 0 (MADE UP: the map's list of things put in another order, so that a thing that can be thrown is first)
{
  const rec = record.zero = { madeUp: true, why: `in the map as it is, number 0 is ${NOW.body.makers[0].code}, which cannot be thrown` };
  const first = nav.noise.findIndex((m) => m.throw), nav2 = Object.create(nav);
  Object.defineProperty(nav2, 'noise', { value: [nav.noise[first], ...nav.noise.filter((_, i) => i !== first)], enumerable: true });
  let Z = null; try { Z = rig(TRIED, nav2); } catch (e) { rec.failed = String(e.message ?? e).split('\n')[0]; }
  const m = Z?.body.makers[0];
  if (Z && m?.canThrow) {
    rec.thing = m.code;
    const o = { p: [nav.x[m.node], nav.y[m.node]], face: [m.x, m.z] }, t = rowsAt(Z, o, {}, 1);
    const neg = t ? one(Z, o, { grab: true }, 'the number', -0) : null;
    rec.ownChoice = t?.own; rec.rows = t?.rows; rec.minusZeroTook = neg?.took;
    const eq = t?.rows.find((r) => r.row.startsWith('grab, want equal'));
    say(`MADE-UP ORDER, ${m.code} has the number 0: want 0 takes it (holding is 0), as with no want; a want that is there and undefined takes nothing, though 0 is the body's choice; 1 and null take nothing; no grab takes nothing with want left out, undefined or 0`,
      !!t && t.own === 0 && t.legacyOk && t.rows.every((r) => r.ok) && eq?.want === 0 && eq.took === m.code && neg?.took === 0, { bad: badOf(t, m.code) });
  } else say('MADE-UP ORDER: a thing that can be thrown has the number 0', false, { why: rec.failed ?? 'the body did not take the made-up order' });
}

// ---- 3. the small case of the lead's mail 846 (MADE UP in that N7 is laid by hand where VR 203's crossing had it; the printed places)
{
  const rec = record.n29n7 = { madeUp: 'N7 is laid by hand at the printed place; the drop before it is not led', rows: [] };
  const start = [25.7, 34.55], lie = { N29: [25.5, 34.5], N7: [25.941261, 34.588252] }, hand = [25.490194, 0.6, 34.498039], held = [25.490194, 0.3, 34.498039];
  const box = nav.noise.findIndex((m) => m.code === 'N29'), tins = nav.noise.findIndex((m) => m.code === 'N7');
  const setup = (R) => { const a = R.body.makers[tins], b = R.body.makers[box]; if (!a.canThrow || !b.canThrow || a.air || b.air || b.x !== lie.N29[0] || b.z !== lie.N29[1]) return false; a.x = lie.N7[0]; a.z = lie.N7[1]; a.moved = true; return true; };
  const o = { p: start, face: [start[0] + 1, start[1]], setup }; const bad = []; let seen = 0;
  const EXPECT = { still: box, walk: tins, run: tins };
  for (const pace of ['still', 'walk', 'run']) {
    const base = { pace: pace === 'still' ? 'walk' : pace, move: [0, pace === 'still' ? 0 : 1], hand: [...hand], held: [...held] };
    const t = rowsAt(NOW, o, base, pace === 'still' ? tins : box);
    if (!t) { bad.push({ pace, what: 'could not be set' }); continue; }
    // the things lie where they lay after every refusal (the state compared has their places; said here once more in plain numbers)
    const U = one(NOW, o, { ...base, grab: true }, UNDEF[0]);
    const lay = U.took === -1 && U.held === null && U.lie[tins][0] === lie.N7[0] && U.lie[tins][1] === lie.N7[1] && U.lie[box][0] === lie.N29[0] && U.lie[box][1] === lie.N29[1];
    const wentCm = r4(Math.hypot(t.N.to[0] - start[0], t.N.to[1] - start[1]) * 100), wantCm = pace === 'still' ? 0 : r4(rules.player[pace] * BODY_DT * 100);
    rec.rows.push({ pace, feetFrom: start, feetEndAt: t.N.to.map(r4), wentCm, namedBeforeTheStep: codeOf(NOW, t.pre), ownChoiceAfterTheFeet: codeOf(NOW, t.own), afterUndefined: { took: codeOf(NOW, U.took), held: U.held, n7At: U.lie[tins], n29At: U.lie[box] }, rows: t.rows });
    if (t.pre !== box || t.own !== EXPECT[pace] || wentCm !== wantCm || !t.legacyOk) bad.push({ pace, what: 'the place is not the crossing of the mail', pre: codeOf(NOW, t.pre), own: codeOf(NOW, t.own), wentCm });
    if (!lay) bad.push({ pace, what: 'after the refusal a thing is held, a foot is kept or a thing has moved', took: codeOf(NOW, U.took), held: U.held });
    bad.push(...badOf(t, pace)); seen++;
  }
  say(`MADE-UP PLACE, N29 and N7 as in VR 203's crossing (body at 25.7, 34.55, N29 named before the step): feet still the body's choice is N29, at a walk and at a run it is N7 after the feet. In all three: no want takes that choice; want undefined (there) takes NOTHING and N7 and N29 lie where they lay; the number of the choice takes it; the other number (28 while moving) takes nothing; no grab takes nothing`, seen === 3 && bad.length === 0, bad.length ? { bad: bad.slice(0, 8) } : { rows: rec.rows.map((r) => ({ pace: r.pace, wentCm: r.wentCm, own: r.ownChoiceAfterTheFeet })) });
}

// ---- 4. the feet moving in the grab's own step, round the nine things: every row again, and the two bodies side by side
{
  const rec = record.moving = { trials: 0, ownChoiceSomething: 0, ownChoiceNothing: 0, rows: 0, undefinedRows: 0, undefinedRowsWhereTheBodyHadAChoice: 0, theTwoBodies: { compared: 0, differ: 0, undefinedCompared: 0, undefinedDiffer: 0 } };
  const bad = [], badU = [], WAYS = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]], GO = [['still', [0, 0]], ...['walk', 'run'].flatMap((p) => WAYS.map((w) => [p, w]))];
  const net = (x, z, far, by) => { const out = []; for (let a = -far; a <= far + 1e-9; a += by) for (let b = -far; b <= far + 1e-9; b += by) if (NOW.body.ok(x + a, z + b)) out.push([x + a, z + b]); return out; };
  for (const m of things) {
    const [hx, hz] = HOME(m), wrong = things[(things.indexOf(m) + 1) % things.length].i;
    for (const p of net(hx, hz, m.take + 0.1, 0.45)) for (const [pace, move] of GO) {
      const o = { p, face: [hx, hz] }, base = { pace: pace === 'still' ? 'walk' : pace, move };
      const t = rowsAt(NOW, o, base, wrong); if (!t) continue;
      rec.trials++; rec.rows += t.rows.length; t.own >= 0 ? rec.ownChoiceSomething++ : rec.ownChoiceNothing++;
      const at = `${m.code} from ${p.map(r4)} ${pace} ${move}`;
      for (const b of badOf(t, at)) (/want undefined/.test(b.row) && !/^no grab/.test(b.row) ? badU : bad).push(b);
      if (!t.legacyOk) bad.push({ at, what: 'no want: not the body\'s choice' });
      const u = undefRows(t); rec.undefinedRows += u.length; if (t.own >= 0) rec.undefinedRowsWhereTheBodyHadAChoice += u.length;
      // the body as it was, the same intents: the same whole state after the step in every row but the undefined ones
      if (WAS) {
        const cmp = (way, grab, v) => { const A = one(NOW, o, { ...base, grab }, way, v), B = one(WAS, o, { ...base, grab }, way, v); return A.snap === B.snap; };
        const T = rec.theTwoBodies;
        for (const [way, grab, v] of [['left out', true], ['written and taken out again (delete)', true], ['the number', true, t.pre], ['the number', true, wrong], ['null', true], ['left out', false], ['the number', false, t.pre]]) { T.compared++; if (!cmp(way, grab, v)) { T.differ++; if (bad.length < 20) bad.push({ at, what: 'the two bodies differ', way, grab }); } }
        T.undefinedCompared++; if (!cmp(UNDEF[0], true)) T.undefinedDiffer++;
      }
    }
  }
  const T = rec.theTwoBodies;
  say(`the feet moving in the grab's own step (still, and 8 ways at a walk and at a run) from places round the nine things, ${rec.trials} trials, the body with a choice after its feet in ${rec.ownChoiceSomething}: a want that is there and undefined takes nothing in every one of ${rec.undefinedRows} rows (${rec.undefinedRowsWhereTheBodyHadAChoice} of them where the body had a choice), each as the same step with no grab`, rec.trials > 0 && rec.ownChoiceSomething > 0 && rec.undefinedRowsWhereTheBodyHadAChoice > 0 && badU.length === 0, badU.length ? { bad: badU.slice(0, 8) } : {});
  say(`the same ${rec.trials} trials, every other row (${rec.rows - rec.undefinedRows}): no want takes the body's choice; the number of that choice takes it; a wrong number and null take nothing; no grab takes nothing`, rec.trials > 0 && bad.length === 0, bad.length ? { bad: bad.slice(0, 8) } : {});
  say(`nothing else is changed: the body now and the body as it was (${REF}) given the same intents end in the same whole state in every one of ${T.compared} steps (no want; written and taken out; the number read before the step; a wrong number; null; no grab)`, !!WAS && T.compared > 0 && T.differ === 0, { differ: T.differ });
  say(`the one thing that is changed: with a want that is there and undefined the two bodies differ in exactly the trials where the body had a choice (${T.undefinedDiffer} of ${T.undefinedCompared}; the body had a choice in ${rec.ownChoiceSomething})`, !!WAS && (CONTROL ? T.undefinedDiffer === 0 : T.undefinedDiffer === rec.ownChoiceSomething) && rec.ownChoiceSomething > 0, CONTROL ? { note: 'the control: both are the earlier body' } : {});
}

// ---- 5. after a refusal by undefined: nothing is kept
{
  const rec = record.after = []; const bad = [];
  for (const m of things) {
    const p = [nav.x[m.node], nav.y[m.node]], f = HOME(m), base = { ...blankIntent(), flashlight: false, move: [0, 0] }, row = { code: m.code };
    const lead = (R) => { const ses = R.open(); if (!R.body.put(p[0], p[1], f[0], f[1])) return null; R.step(ses, { ...base, grab: true, want: undefined }); return ses; };
    // (a) the grab kept given with want undefined at every one of 30 steps: nothing at any of them
    let ses = lead(NOW), n = 0; if (ses) { for (let k = 0; k < 30; k++) { NOW.step(ses, { ...base, grab: true, want: undefined }); if (NOW.s.holding >= 0) n++; } row.keptGivenWithUndefined = { steps: 30, taken: n }; if (NOW.s.holding >= 0 || n) bad.push({ code: m.code, what: 'taken while undefined was kept given' }); }
    // (b) the hand kept closed with no grab given for 30 steps: nothing; then a fresh grab with no want takes it
    ses = lead(NOW); if (ses) { const first = NOW.s.holding; for (let k = 0; k < 30; k++) NOW.step(ses, { ...base }); const mid = NOW.s.holding; NOW.step(ses, { ...base, grab: true }); row.thenAFreshGrabWithNoWant = { afterTheRefusal: codeOf(NOW, first), after30StepsWithNoGrab: codeOf(NOW, mid), took: codeOf(NOW, NOW.s.holding) }; if (first !== -1 || mid !== -1 || NOW.s.holding !== m.i) bad.push({ code: m.code, what: 'a fresh grab with no want' }); }
    // (c) a fresh grab with the number read then takes it
    ses = lead(NOW); if (ses) { NOW.step(ses, { ...base }); const w = NOW.body.takeable(); NOW.step(ses, { ...base, grab: true, want: w }); row.thenAFreshGrabWithTheNumberReadThen = { number: w, took: codeOf(NOW, NOW.s.holding) }; if (w !== m.i || NOW.s.holding !== m.i) bad.push({ code: m.code, what: 'a fresh grab with the number' }); }
    if (!ses) bad.push({ code: m.code, what: 'could not be stood there' });
    rec.push(row);
  }
  say('after a grab refused for a want that is there and undefined, at each of the nine things: the grab kept given with undefined takes nothing at any of 30 steps; with no grab given nothing is taken in 30 steps; a fresh grab with no want then takes the thing, and so does a fresh grab with the number read then', rec.length === 9 && bad.length === 0, bad.length ? { bad: bad.slice(0, 8) } : {});
}

// ---- 6. READ: nothing of the night's own sources writes a `want` into an intent, so every one of them is "left out"
{
  const files = ['src/game/input.js', 'src/game/bot.js', 'src/game/game.js', 'src/game/session.js', 'src/film', 'src/sim', 'src/capture', 'src/main.js'].flatMap((f) => { const p = path.join(ROOT, f); if (!fs.existsSync(p)) return []; return fs.statSync(p).isDirectory() ? fs.readdirSync(p).filter((n) => n.endsWith('.js')).map((n) => path.join(f, n)) : [f]; });
  const hits = []; for (const f of files) fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').forEach((line, k) => { const code = line.replace(/\/\/.*$/, ''); if (/\bwant\s*:|\.want\s*=[^=]|\bwant\s*,\s*\w+\s*:|\{\s*want\b/.test(code)) hits.push(`${f}:${k + 1}`); });
  record.read = { files: files.length, linesThatWriteAWant: hits, theEmptyIntentHasAWant: Object.hasOwn(blankIntent(), 'want') || 'want' in blankIntent() };
  say(`READ by the check: the empty intent has no want field, and no line of the night's own sources (${files.length} files: the keys and mouse, the scripted player, the game, the session, the film, the rules, the capture, main.js) writes one into an intent: the keys and mouse, the players of the balance and the film are "left out"`, !record.read.theEmptyIntentHasAWant && hits.length === 0, { hits });
}

record.checks = checks; record.pass = pass; record.took = `${((Date.now() - T0) / 1000).toFixed(1)} s`;
fs.mkdirSync('out', { recursive: true }); const OUT = CONTROL ? 'out/wantgiven-control.json' : 'out/wantgiven.json';
fs.writeFileSync(OUT, JSON.stringify(record, null, 1) + '\n');
const ok = checks.filter((c) => c.ok).length;
console.log(`WANT GIVEN ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, the real rules, body and session in Node (no browser, no headset)${CONTROL ? `, CONTROL: the body as it was at ${REF}` : ''}, ${record.took}. Record: ${OUT}.`);
process.exit(pass ? 0 : 1);
