// node tools/grabwant.mjs        Lead mail 816 of Dec 17, 2026 (R413): a source may say with its grab which thing its hand was
//                                offered: `want`, the thing's number in body.makers, from 0. The body, its feet moved, makes its
//                                own choice as it always did, and `want` can only refuse it. In Node, no browser and no headset:
//                                the real rules, body and session with a made-up source, and beside it the body as it was before
//                                the change (read from git).
//   --before REF                 the commit the earlier body is read from (else d5bd4c10, which this is made on). If it cannot
//                                be read or is the same file as now the check FAILS: that is not counted as passed.
//   --control                    the same checks on the body as it was (the one read from git), which knows no `want`: they
//                                must FAIL there, and the record is out/grabwant-control.json. A check that passes on both
//                                shows nothing of the change.
// Ends `GRAB WANT PASS` or `GRAB WANT FAIL`, exit 0 or 1. Record: out/grabwant.json.
//
// THE CONTRACT held to here (src/game/body.js, the line that takes a thing up):
//   no `want` in the intent      as before: the body takes its own choice (the nearest thing in reach with a clear line, from
//                                where the feet END at this step), or nothing where it has none
//   `want` is that very number   the same as with no `want`: that thing is taken, and the whole body and every thing stand as
//                                they do after the step with no `want`
//   anything else                nothing is taken at this step, and the whole body and every thing stand as they do after the
//                                same step with no grab at all: another thing's number, a thing the body has no choice of, a
//                                number out of the list, and whatever is not that number (null, a text, a part of a number)
//   the body's choice is never changed by `want`: there is one choice, made once, and `want` is held against it.
//
// EVERY TRIAL IS THREE OR MORE NIGHTS FROM THE SAME START, each a new night of the same seed led the same way to the same place:
// one with no grab (N), one with the grab and no `want` (L, as the keys give it), one for each `want` tried (X). So "as after
// the step with no grab" and "as after the step with no want" are whole states, written out and compared letter by letter:
// the body's state and every thing (place, height, moved, broken, in the air).
//
// What a test does that a player cannot: `put` stands the body at a place; the three wakes are put off (no creature walks).
// One piece (4) uses a MADE-UP order of the map's list of things, so that a thing that can be thrown has the number 0: the map
// as it is has a thing that cannot be thrown there (said in the record). It is marked made up wherever it is told.
//
// What this does not show: the headset and its source (src/xr, the XR builder's), and the picture.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { loadWorld } from './lib/world-node.mjs';
import { createSim } from '../src/sim/night.js';
import { makeBody, BOX_TALL } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { blankIntent } from '../src/game/input.js';
import { BODY_DT } from '../src/core/time.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
process.chdir(ROOT);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i >= 0 ? process.argv[i + 1] : d; };
const REF = arg('before', 'd5bd4c10'), CONTROL = process.argv.includes('--control'), T0 = Date.now(), SEED = 1;
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const map = json('data/map.json'), rules0 = json('config/rules.json'), PROPS = json('data/props.json');
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const free = new Uint8Array(fs.readFileSync('data/free.u8'));
let pass = true; const checks = [], record = { before: REF, seed: SEED, bodyTried: CONTROL ? `the body as it was (${REF}): the control` : 'the body now' };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more }).slice(0, 2400)); };
const r2 = (v) => +v.toFixed(2), r4 = (v) => +v.toFixed(4);

// ---- the body as it was
let makeBefore = null, note = '';
try {
  const now = fs.readFileSync('src/game/body.js', 'utf8'), was = execFileSync('git', ['show', `${REF}:src/game/body.js`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (was === now) note = `the body at ${REF} is the same file as now`;
  else {
    const dir = path.join(ROOT, 'out/work/grabwant'); fs.mkdirSync(dir, { recursive: true });
    const at = (rel) => pathToFileURL(path.join(ROOT, 'src', rel)).href;
    const text = was.replaceAll("'../core/time.js'", `'${at('core/time.js')}'`).replaceAll("'./input.js'", `'${at('game/input.js')}'`);
    if (/from '\.\.?\//.test(text)) note = 'the earlier body reads a file this check does not know';
    else { const f = path.join(dir, 'body-before.mjs'); fs.writeFileSync(f, text); makeBefore = (await import(pathToFileURL(f).href + '?' + T0)).makeBody; }
  }
} catch (e) { note = `the body at ${REF} could not be read: ${String(e.message ?? e).split('\n')[0]}`; }
say(`the body as it was before the change is read from git (${REF}) and is another file than the one now`, !!makeBefore, makeBefore ? {} : { why: note });

const rules = structuredClone(rules0); rules.wakes = rules.wakes.map(() => 1e6);
const kindTall = (code) => { const k = Object.values(PROPS).find((p) => p.copies && p.place.some((q) => q.code === code)); return k ? k.box[1][1] : null; };

// ---- a body with what leads it: a made-up source whose intent the check writes before each step
function rig(make, navOf = nav) {
  const body = make({ nav: navOf, map, rules, sight, free }), s = body.state, cur = { intent: blankIntent() };
  const open = (tall = 'box') => {
    cur.intent = blankIntent();
    const ses = openSession({ sim, nav: navOf, map, rules, seed: SEED, body, source: { read: () => cur.intent } });
    for (const m of body.makers) if ('tall' in m) m.tall = tall === 'kind' ? kindTall(m.code) ?? BOX_TALL : BOX_TALL;
    return ses;
  };
  // a: { move, pace, hand, grab, throw, and `want`, `held` only where the piece gives them }
  const step = (ses, a = {}) => {
    const it = { ...blankIntent(), move: a.move ?? [0, 0], pace: a.pace ?? 'walk', flashlight: false, hand: a.hand ?? null, grab: !!a.grab, throw: a.throw ?? false };
    if ('want' in a) it.want = a.want;
    if ('held' in a) it.held = a.held;
    cur.intent = it; ses.step();
  };
  const snap = () => JSON.stringify([s, body.makers.map((m) => ({ ...m, air: m.air }))]);
  return { body, s, open, step, snap };
}
const TRIED = CONTROL ? makeBefore : makeBody;
if (!TRIED) { console.log('GRAB WANT FAIL: the control has no earlier body to run on'); process.exit(1); }
const NOW = rig(TRIED), WAS = makeBefore ? rig(makeBefore) : null;
const things = NOW.body.makers.filter((m) => m.canThrow), LIST = NOW.body.makers.length;
const HOME = (m) => [nav.noise[m.i].x, nav.noise[m.i].y];          // where the map has the thing (a thing of NOW may lie elsewhere after a piece)
const codeOf = (i) => (i >= 0 ? NOW.body.makers[i]?.code ?? `(${i})` : 'nothing');
record.things = things.map((m) => ({ number: m.i, code: m.code, kind: m.kind, reach: r4(m.take), kindTall: kindTall(m.code) }));
record.thingsInTheList = LIST;
record.number0 = { code: NOW.body.makers[0].code, kind: NOW.body.makers[0].kind, canBeThrown: NOW.body.makers[0].canThrow };

// one night led to a place and one step taken there. setup(R, ses): leads the night first (false: it could not).
// Gives what takeable() said before the step, what the body holds after it, the whole state after it, and takeable() after it.
function one(R, o, a) {
  const ses = R.open(o.tall);
  if (o.setup && !o.setup(R, ses)) return null;
  if (!R.body.put(o.p[0], o.p[1], o.face[0], o.face[1])) return null;
  const pre = R.body.takeable(), from = [R.s.x, R.s.z];
  const act = typeof a === 'function' ? a(R, pre) : a;
  R.step(ses, act);
  return { R, ses, pre, took: R.s.holding, held: R.s.held ?? null, snap: R.snap(), after: R.body.takeable(), from, to: [R.s.x, R.s.z] };
}
// the three nights of a trial, and X for each `want` (wants: a list of [name, value]; value OMIT: no `want` in the intent)
const OMIT = Symbol('no want');
function trial(R, o, base, wants) {
  const N = one(R, o, { ...base, grab: false }); if (!N) return null;
  const L = one(R, o, { ...base, grab: true });
  // the body's own choice from where the feet end, asked apart from the step: one more night led the same way, the body stood
  // at the place the feet of N ended at, and takeable() read there with no step taken. (Not read after N's step: the feet
  // of that step can knock the thing over after the line that takes it up, and it is then in the air or broken.)
  const ses = R.open(o.tall);
  if (o.setup && !o.setup(R, ses)) return null;
  if (!R.body.put(N.to[0], N.to[1], o.face[0], o.face[1])) return null;
  const own = R.body.takeable(), pre = N.pre;
  const rows = wants.map(([name, w]) => {
    const want = typeof w === 'function' ? w({ pre, own }) : w;
    const X = one(R, o, want === OMIT ? { ...base, grab: true } : { ...base, grab: true, want });
    const takes = want === OMIT || (own >= 0 && want === own);
    const ok = takes ? X.took === own && X.snap === L.snap : X.took === -1 && X.held === null && X.snap === N.snap;
    return { name, want: want === OMIT ? 'left out' : want, took: X.took, takes, ok };
  });
  return { N, L, own, knockedAfter: N.after !== own, legacyOk: L.took === own && (own >= 0 || L.snap === N.snap), rows };
}
const WAYS = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]], PACES = ['sneak', 'walk', 'run'];
const stepCm = (pace) => r2(rules.player[pace] * BODY_DT * 100);
const net = (x, z, far, by) => { const out = []; for (let a = -far; a <= far + 1e-9; a += by) for (let b = -far; b <= far + 1e-9; b += by) if (NOW.body.ok(x + a, z + b)) out.push([x + a, z + b]); return out; };
const handAt = (s, k, y) => [s.x - Math.sin(s.yaw) * 0.35 + 0.03 * Math.sin(k * 0.4), y + 0.02 * Math.cos(k * 0.3), s.z - Math.cos(s.yaw) * 0.35 + 0.03 * Math.cos(k * 0.5)];
const HAND_Y = 1.1;

// ---- 1. feet still at each of the nine things: the number, another, what is no number, and no grab
{
  const rec = record.still = { things: [] }; let bad = [];
  const other = (m) => things[(things.indexOf(m) + 1) % things.length].i, cannot = NOW.body.makers.find((q) => !q.canThrow).i;
  for (const m of things) {
    const o = { p: [nav.x[m.node], nav.y[m.node]], face: HOME(m) };
    const WANTS = [
      ['its own number', m.i], ['left out', OMIT],
      ['another thing that can be thrown', other(m)], ['a thing that cannot be thrown', cannot], ['the number 0 (' + record.number0.code + ', which cannot be thrown)', 0],
      ['null', null], ['not a number (NaN)', NaN], ['-1', -1], ['the number and a half', m.i + 0.5], ['the number as a text', String(m.i)], ['true', true], ['false', false],
      ['the number in a list', [m.i]], ['the number in a record', { i: m.i }], ['endless', Infinity], ['the length of the list', LIST], ['past the list', LIST + 5], ['under the list', -LIST], ['a hair over the number', m.i + 1e-9], ['an empty text', ''],
    ];
    const t = trial(NOW, o, {}, WANTS);
    const row = { code: m.code, number: m.i, ownChoice: t ? codeOf(t.own) : null, legacyTook: t ? codeOf(t.L.took) : null, rows: t ? t.rows.map((r) => ({ want: r.name, took: codeOf(r.took), ok: r.ok })) : null };
    // no grab at all, with the number given: nothing, and all as with neither
    if (t) { const X = one(NOW, o, { grab: false, want: m.i }); row.noGrab = { took: codeOf(X.took), sameAsWithNeither: X.snap === t.N.snap }; if (X.took !== -1 || X.snap !== t.N.snap) bad.push({ code: m.code, what: 'no grab' }); }
    rec.things.push(row);
    if (!t || t.own !== m.i || !t.legacyOk) bad.push({ code: m.code, what: 'the body does not choose it from its node' });
    else for (const r of t.rows) if (!r.ok) bad.push({ code: m.code, want: r.name, took: codeOf(r.took) });
  }
  const n = rec.things.length, per = rec.things[0]?.rows?.length ?? 0;
  say(`feet still at each of the ${n} things that can be thrown, the grab given with its own number: the thing is taken, and the body and every thing stand as after the grab with no want`, n === 9 && rec.things.every((t) => t.rows?.[0].ok && t.rows[0].took === t.code), {});
  say(`the same places, the grab with a want that is not that number (${per - 2} kinds at each thing: another thing that can be thrown, a thing that cannot, the number 0, null, NaN, -1, a half, a text, true, false, a list, a record, endless, the length of the list, past it, under it, a hair over, an empty text): nothing is taken, nothing is held, and the body and every thing stand as after the same step with no grab`,
    n === 9 && bad.length === 0, bad.length ? { bad: bad.slice(0, 8) } : { trials: n * (per - 2) });
  say('the same places, the number given and NO grab: nothing is taken, all as with neither', rec.things.every((t) => t.noGrab && t.noGrab.took === 'nothing' && t.noGrab.sameAsWithNeither), {});
}

// ---- 2. the body has no choice: out of reach, in the air, broken
{
  const rec = record.noChoice = { outOfReach: [], inTheAir: [], broken: [] };
  for (const m of things) {
    // out of reach: the nearest place on the net past the thing's reach
    const [hx, hz] = HOME(m);
    const far = net(hx, hz, m.take + 0.6, 0.2).map((p) => ({ p, d: Math.hypot(p[0] - hx, p[1] - hz) })).filter((q) => q.d > m.take + 0.05).sort((a, b) => a.d - b.d)[0];
    if (far) {
      const t = trial(NOW, { p: far.p, face: [hx, hz] }, {}, [['its number', m.i], ['left out', OMIT]]);
      if (t) rec.outOfReach.push({ code: m.code, distCm: r2(far.d * 100), reachCm: r2(m.take * 100), own: codeOf(t.own), ok: t.own !== m.i && t.rows.every((r) => r.ok) && (t.own >= 0 || t.rows.every((r) => r.took === -1)) });
    }
    // in the air: taken, thrown up, and the grab given with its number at every step of the flight, the body beside where it was
    const R = NOW, ses = R.open(), at = [nav.x[m.node], nav.y[m.node]];
    R.body.put(at[0], at[1], ...HOME(m)); R.step(ses, { grab: true, want: m.i, hand: handAt(R.s, 0, HAND_Y) });
    if (R.s.holding !== m.i) { rec.inTheAir.push({ code: m.code, failed: 'not taken' }); continue; }
    for (let k = 0; k < 3; k++) R.step(ses, { hand: handAt(R.s, k, HAND_Y) });
    R.step(ses, { hand: handAt(R.s, 3, HAND_Y), throw: { dir: [0, 1, 0], speed: 3 } });
    let air = 0, takenInAir = 0;
    for (let k = 0; k < 240 && m.air; k++) { air++; R.step(ses, { grab: true, want: m.i }); if (R.s.holding >= 0) { takenInAir++; break; } }
    rec.inTheAir.push({ code: m.code, stepsInTheAir: air, takenInTheAir: takenInAir, landed: m.broken ? 'broken' : 'whole' });
    // down again: a broken thing is never taken, with its number or with none; a whole one is, with its number, from beside it
    if (!m.air && R.s.holding < 0) {
      // the nearest place the body can stand at within the thing's reach of where it lies now
      const ok0 = net(m.x, m.z, 0.9, 0.15).map((p) => ({ p, d: Math.hypot(p[0] - m.x, p[1] - m.z) })).filter((q) => q.d > 0.2 && q.d < m.take - 0.05).sort((a, b) => a.d - b.d).some((q) => R.body.clearLine(q.p[0], q.p[1], m.x, m.z) && R.body.put(q.p[0], q.p[1], m.x, m.z));
      const own = R.body.takeable();
      R.step(ses, { grab: true, want: m.i });
      const tookWithNumber = R.s.holding;
      if (m.broken) { if (tookWithNumber < 0) R.step(ses, { grab: true }); rec.broken.push({ code: m.code, stood: ok0, ownChoice: codeOf(own), tookWithItsNumber: codeOf(tookWithNumber), tookWithNoWant: codeOf(R.s.holding) }); }
      else rec.inTheAir[rec.inTheAir.length - 1].downAgain = { stood: ok0, ownChoice: codeOf(own), tookWithItsNumber: codeOf(tookWithNumber) };
    }
  }
  say(`a thing out of the body's reach (${rec.outOfReach.length} of 9 things, stood just past the reach), the grab with its number: it is not taken; what the body does take is its own choice or nothing, as with no grab`, rec.outOfReach.length > 0 && rec.outOfReach.every((r) => r.ok), { outOfReach: rec.outOfReach });
  say(`a thing in the air, the grab with its number at every step of its flight (${rec.inTheAir.reduce((n, r) => n + (r.stepsInTheAir ?? 0), 0)} steps, 9 things): never taken`, rec.inTheAir.length === 9 && rec.inTheAir.every((r) => r.stepsInTheAir > 0 && r.takenInTheAir === 0), { inTheAir: rec.inTheAir });
  say(`a thing that broke on the floor (${rec.broken.length} things), the grab from beside it with its number and then with none: never taken`, rec.broken.length > 0 && rec.broken.every((r) => r.stood && r.tookWithItsNumber === 'nothing' && r.tookWithNoWant !== r.code), { broken: rec.broken });
  const whole = rec.inTheAir.filter((r) => r.downAgain);
  say(`a thing that landed whole (${whole.length} things), the grab from beside it with its number: taken again`, whole.length > 0 && whole.every((r) => r.downAgain.stood && r.downAgain.tookWithItsNumber === r.code), {});
}

// ---- 3. the feet move in the grab's own step, round each thing where the map has it: the number read BEFORE the step is given
// (what a source that asks takeable() and then closes its hand does), and the number of the body's choice after the feet
{
  const rec = record.moving = { trials: 0, theStepItselfKnockedTheThingOverAfterTheTake: 0, byPace: {}, kinds: { same: 0, intoReach: 0, outOfReach: 0, otherThing: 0, nothingBoth: 0 }, bad: [], badAfter: [], legacyBad: 0, examples: {} };
  for (const m of things) for (const p of net(...HOME(m), m.take + 0.4, 0.2)) for (const pace of PACES) for (const w of WAYS) {
    const t = trial(NOW, { p, face: HOME(m) }, { move: w, pace }, [['the number read before the step', (q) => q.pre], ['the number of the choice after the feet', (q) => q.own]]);
    if (!t) continue;
    rec.trials++; const b = (rec.byPace[pace] ??= { trials: 0, same: 0, intoReach: 0, outOfReach: 0, otherThing: 0, nothingBoth: 0 });
    b.trials++;
    const pre = t.N.pre, own = t.own, kind = pre === own ? (own >= 0 ? 'same' : 'nothingBoth') : pre < 0 ? 'intoReach' : own < 0 ? 'outOfReach' : 'otherThing';
    rec.kinds[kind]++; b[kind]++;
    if (!t.legacyOk) rec.legacyBad++;
    if (t.knockedAfter) rec.theStepItselfKnockedTheThingOverAfterTheTake++;
    // read before: taken only where the feet did not change the choice; the choice after: taken wherever there is one
    const [x1, x2] = t.rows, want1 = kind === 'same' ? own : -1;
    // each of the two has its own list, so that the line of the one is not failed by the other (the control must fail the first and not the second)
    if (!x1.ok || x1.took !== want1) rec.bad.push({ code: m.code, at: p.map(r2), pace, way: w, pre, own, took: x1.took });
    if (!x2.ok || x2.took !== own) rec.badAfter.push({ code: m.code, at: p.map(r2), pace, way: w, pre, own, took: x2.took });
    if (kind !== 'same' && kind !== 'nothingBoth' && !rec.examples[kind]) rec.examples[kind] = { thing: m.code, from: t.N.from.map(r4), to: t.N.to.map(r4), pace, way: w, wentCm: r2(Math.hypot(t.N.to[0] - t.N.from[0], t.N.to[1] - t.N.from[1]) * 100), choiceBeforeTheStep: codeOf(pre), choiceAfterTheFeet: codeOf(own), withNoWantTook: codeOf(t.L.took), withTheNumberReadBeforeTook: codeOf(x1.took) };
  }
  const k = rec.kinds;
  say(`the feet moving in the grab's own step (8 ways; sneak ${stepCm('sneak')} cm, walk ${stepCm('walk')} cm, run ${stepCm('run')} cm a step), round the nine things where the map has them, ${rec.trials} trials: with no want the body takes its choice from where the feet end (asked apart, in a night stood at that place), as before (${rec.legacyBad} otherwise); in ${rec.theStepItselfKnockedTheThingOverAfterTheTake} of them the feet of that same step knocked the thing over after the line that takes it up`, rec.trials > 0 && rec.legacyBad === 0, {});
  say(`the same ${rec.trials} trials with the number read BEFORE the step: taken where the feet did not change the choice (${k.same}); nothing taken where the feet left the reach (${k.outOfReach}), where they came into it (${k.intoReach}: the number read was -1) and where the choice became another thing (${k.otherThing}); each of those as the same step with no grab`,
    rec.bad.length === 0 && k.same > 0 && k.outOfReach > 0 && k.intoReach > 0, { kinds: k, byPace: rec.byPace, bad: rec.bad.slice(0, 6), examples: rec.examples });
  say(`the same trials with the number of the body's choice after the feet: taken wherever the body has a choice (${k.same + k.intoReach + k.otherThing}), as with no want`, rec.badAfter.length === 0 && k.same + k.intoReach + k.otherThing > 0, { bad: rec.badAfter.slice(0, 6) });
}

// ---- 4. the number 0 (MADE UP: the map's list of things put in another order, so that a thing that can be thrown is first)
{
  const rec = record.zero = { madeUp: true, why: `in the map as it is, number 0 is ${record.number0.code} (${record.number0.kind}), which cannot be thrown` };
  const first = nav.noise.findIndex((m) => m.throw), nav2 = Object.create(nav);
  Object.defineProperty(nav2, 'noise', { value: [nav.noise[first], ...nav.noise.filter((_, i) => i !== first)], enumerable: true });
  let Z = null; try { Z = rig(TRIED, nav2); } catch (e) { rec.failed = String(e.message ?? e).split('\n')[0]; }
  const m = Z?.body.makers[0];
  if (Z && m?.canThrow) {
    rec.thing = m.code;
    const o = { p: [nav.x[m.node], nav.y[m.node]], face: [m.x, m.z] };
    const t = trial(Z, o, {}, [['0', 0], ['left out', OMIT], ['-0 (the same number as 0 in the language)', -0], ['false', false], ['an empty text', ''], ['the text 0', '0'], ['null', null], ['an empty list', []], ['1', 1], ['-1', -1]]);
    rec.ownChoice = t?.own; rec.rows = t?.rows.map((r) => ({ want: r.name, took: r.took, ok: r.ok }));
    say(`MADE-UP ORDER, ${m.code} has the number 0: the grab with want 0 takes it (holding is 0), as with no want; so does -0, which is the number 0; false, an empty text, the text 0, null, an empty list, 1 and -1 take nothing`,
      !!t && t.own === 0 && t.legacyOk && t.rows.every((r) => r.ok) && t.rows[0].took === 0 && t.rows[2].took === 0 && t.rows.slice(3).every((r) => r.took === -1), { rows: rec.rows });
  } else say('MADE-UP ORDER: a thing that can be thrown has the number 0', false, { why: rec.failed ?? 'the body did not take the made-up order' });
  // the map as it is: 0 is in the list and is not the body's choice anywhere (it cannot be thrown): shown in piece 1 as "the number 0"
  rec.asTheMapIs = record.still.things.map((t) => ({ at: t.code, took: t.rows.find((r) => r.want.startsWith('the number 0'))?.took }));
  say(`the map as it is: 0 is ${record.number0.code}, which cannot be thrown, so it is never the body's choice: the grab with want 0 at each of the nine things takes nothing (not counted as 0 being taken)`, rec.asTheMapIs.length === 9 && rec.asTheMapIs.every((r) => r.took === 'nothing'), {});
}

// ---- 5. two things in reach at once, and the feet cross from the one to the other in the grab's own step
// A whole thing is carried to another and let fall beside it (as a player can). The places are found by asking the body
// (see THE PLACES below); in piece 6 they are worked out: on the line between the two, half a step short of the middle.
{
  const rec = record.crossing = { pairs: [], trials: 0, crossed: 0, bad: [], legacyBad: 0, byPace: {}, byHeights: {}, examples: [] };
  const swing0 = (yaw) => ({ dir: [-Math.sin(yaw), 0.25, -Math.cos(yaw)], speed: 0 });
  const carry = (A, B) => (R, ses) => {
    const s = R.s, a = R.body.makers[A.i], b = R.body.makers[B.i];
    if (!R.body.put(nav.x[a.node], nav.y[a.node], a.x, a.z)) return false;
    R.step(ses, { grab: true, hand: handAt(s, s.steps, HAND_Y) });
    if (s.holding !== a.i) return false;
    if (!R.body.put(nav.x[b.node], nav.y[b.node], b.x, b.z)) return false;
    for (let k = 0; k < 3; k++) R.step(ses, { hand: handAt(s, s.steps, HAND_Y) });
    R.step(ses, { hand: handAt(s, s.steps, HAND_Y), throw: swing0(s.yaw) });
    for (let k = 0; k < 120 && a.air; k++) R.step(ses, { hand: handAt(s, s.steps, HAND_Y) });
    return !a.broken && !a.air;
  };
  for (const A of things) for (const B of things) {
    if (A === B) continue;
    const setup = carry(A, B), ses = NOW.open();
    const whole = setup(NOW, ses), a = NOW.body.makers[A.i], b = NOW.body.makers[B.i];
    const pr = { carried: A.code, to: B.code, whole, sameHeightAsBuilt: (kindTall(A.code) ?? BOX_TALL) === (kindTall(B.code) ?? BOX_TALL), trials: 0, crossed: 0 };
    if (!whole) { pr.why = a.broken ? 'it broke on the floor' : NOW.s.holding === A.i ? 'still in the hand' : 'it was not taken or is in the air'; rec.pairs.push(pr); continue; }
    const ax = a.x, az = a.z, bx = b.x, bz = b.z, L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    pr.lies = [r4(ax), r4(az)]; pr.apartCm = r2(L * 100); pr.bothReachCm = [r2(a.take * 100), r2(b.take * 100)]; rec.pairs.push(pr);
    // THE PLACES, found and not given by hand: in this one night, with the two lying as they do, the body is stood at each point
    // of a net of 5 cm as far as 0.8 m round the middle between them and takeable() is asked there and one step of the pace
    // farther each of 8 ways (no step is taken: asking changes nothing). A place is kept where the one names A or B and the
    // other names the other of the two. Up to 12 of them for each pace, spread evenly over those found.
    const found = { walk: [], run: [] };
    for (const pace of ['walk', 'run']) {
      const st = rules.player[pace] * BODY_DT;
      for (const p of net((ax + bx) / 2, (az + bz) / 2, 0.8, 0.05)) {
        if (!NOW.body.put(p[0], p[1], bx, bz)) continue;
        const pre = NOW.body.takeable(); if (pre !== A.i && pre !== B.i) continue;
        for (const [wx, wz] of WAYS) {
          const n = Math.hypot(wx, wz), q = [p[0] + wx / n * st, p[1] + wz / n * st];
          if (!NOW.body.ok(q[0], q[1]) || !NOW.body.put(q[0], q[1], bx, bz)) continue;
          const post = NOW.body.takeable();
          if ((post === A.i || post === B.i) && post !== pre) found[pace].push({ p, dir: [wx / n, wz / n], pre });
        }
      }
    }
    pr.placesFound = { walk: found.walk.length, run: found.run.length };
    const pick = (list, n) => (list.length <= n ? list : Array.from({ length: n }, (_, k) => list[Math.floor(k * list.length / n)]));
    for (const tall of ['box', 'kind']) for (const pace of ['walk', 'run']) for (const c of pick(found[pace], 12)) {
      // the body looks the way it walks and steps forward; the hand is at the thing the body names before the step, at its top,
      // and tells that thing's foot (`held`), as a headset's source does for the thing it was offered
      const P = c.pre === A.i ? [ax, az] : [bx, bz], top = tall === 'kind' ? kindTall(codeOf(c.pre)) ?? BOX_TALL : BOX_TALL;
      const o = { setup, tall, p: c.p, face: [c.p[0] + c.dir[0], c.p[1] + c.dir[1]] };
      const hand = () => [P[0], top, P[1]], foot = () => [P[0], 0, P[1]];
      const base = { move: [0, 1], pace, hand: hand(), held: foot() };
      const t = trial(NOW, o, base, [['the number read before the step', (q) => q.pre], ['the number of the choice after the feet', (q) => q.own]]);
      if (!t) continue;
      rec.trials++; pr.trials++;
      const pre = t.N.pre, own = t.own, crossed = pre >= 0 && own >= 0 && pre !== own;
      if (!t.legacyOk) rec.legacyBad++;
      const [x1, x2] = t.rows;
      if (!x1.ok || !x2.ok || (crossed && (x1.took !== -1 || x2.took !== own))) rec.bad.push({ pair: [A.code, B.code], tall, pace, at: c.p.map(r4), way: c.dir.map(r4), pre, own, took: [x1.took, x2.took] });
      if (!crossed) continue;
      rec.crossed++; pr.crossed++;
      const bp = (rec.byPace[pace] ??= { crossed: 0, withNoWantTookTheOther: 0, withTheNumberReadBeforeTookNothing: 0 });
      bp.crossed++; if (t.L.took === own) bp.withNoWantTookTheOther++; if (x1.took === -1) bp.withTheNumberReadBeforeTookNothing++;
      // the heights: with no want the foot told for the offered thing is kept for the other thing too where the body lets it
      const same = tall === 'box' || pr.sameHeightAsBuilt, bh = (rec.byHeights[same ? 'the two equally tall' : 'the two not equally tall'] ??= { crossed: 0, withNoWant_theOtherTaken: 0, withNoWant_theOtherStoodOnTheFootToldForTheOffered: 0, withTheNumberReadBefore_taken: 0, withTheNumberReadBefore_aFootKept: 0, withTheNumberReadBefore_aThingMoved: 0 });
      bh.crossed++; if (t.L.took === own) bh.withNoWant_theOtherTaken++; if (t.L.held) bh.withNoWant_theOtherStoodOnTheFootToldForTheOffered++;
      const X = one(NOW, o, { ...base, grab: true, want: pre });
      if (X.took >= 0) bh.withTheNumberReadBefore_taken++; if (X.held) bh.withTheNumberReadBefore_aFootKept++;
      const moved = X.R.body.makers.some((q) => (q.i === A.i ? Math.hypot(q.x - ax, q.z - az) > 1e-12 || q.y !== a.y : q.i === B.i ? Math.hypot(q.x - bx, q.z - bz) > 1e-12 || q.y !== 0 : false));
      if (moved) bh.withTheNumberReadBefore_aThingMoved++;
      if (rec.examples.length < 8 && !rec.examples.some((e) => e.pace === pace && e.heights === tall && e.equallyTallAsBuilt === pr.sameHeightAsBuilt)) rec.examples.push({ carried: A.code, to: B.code, heights: tall, equallyTallAsBuilt: pr.sameHeightAsBuilt, pace, from: t.N.from.map(r4), to2: t.N.to.map(r4), wentCm: r2(Math.hypot(t.N.to[0] - t.N.from[0], t.N.to[1] - t.N.from[1]) * 100), choiceBeforeTheStep: codeOf(pre), choiceAfterTheFeet: codeOf(own), handFromTheOfferedThingCm: 0, handFromTheOtherThingCm: r2(L * 100), bodyFromTheOfferedThingCm: r2(Math.hypot(P[0] - t.N.to[0], P[1] - t.N.to[1]) * 100), bodyFromTheOtherThingCm: r2(Math.hypot((c.pre === A.i ? bx : ax) - t.N.to[0], (c.pre === A.i ? bz : az) - t.N.to[1]) * 100), withNoWantTook: codeOf(t.L.took), withNoWantFootKept: !!t.L.held, withTheNumberReadBeforeTook: codeOf(x1.took), withTheChoiceAfterTook: codeOf(x2.took) });
    }
  }
  const wholePairs = rec.pairs.filter((p) => p.whole), withCross = wholePairs.filter((p) => p.crossed > 0);
  rec.wholePairs = wholePairs.length; rec.pairsWithACrossing = withCross.length;
  say(`two things in reach, the feet crossing from the one to the other in the grab's own step: ${wholePairs.length} pairs of ${rec.pairs.length} lie whole side by side (the others broke on the floor), ${rec.trials} trials at walk and run, at places found by asking the body (up to 12 for each pair and pace), with the night's box and with the built heights; in ${rec.crossed} the body's choice was one thing before the step and the other after (seen in ${withCross.length} of the ${wholePairs.length} pairs; in the other ${wholePairs.length - withCross.length} the body named no such place on the net: not tried there, and not counted)`,
    wholePairs.length > 0 && rec.crossed > 0 && withCross.length > 0 && wholePairs.every((p) => p.crossed > 0 || (p.placesFound.walk === 0 && p.placesFound.run === 0)), { pairs: rec.pairs.map((p) => ({ pair: `${p.carried} to ${p.to}`, whole: p.whole, apartCm: p.apartCm, placesFound: p.placesFound, trials: p.trials, crossed: p.crossed, why: p.why })) });
  say(`in each of those ${rec.crossed} crossings: with no want the body takes the other thing, as before; with the number read before the step it takes NOTHING, holds nothing, keeps no foot, and neither thing has moved; with the number of the choice after the feet it takes that thing, as with no want`,
    rec.crossed > 0 && rec.bad.length === 0 && rec.legacyBad === 0 && Object.values(rec.byPace).every((b) => b.withNoWantTookTheOther === b.crossed && b.withTheNumberReadBeforeTookNothing === b.crossed)
      && Object.values(rec.byHeights).every((b) => b.withTheNumberReadBefore_taken === 0 && b.withTheNumberReadBefore_aFootKept === 0 && b.withTheNumberReadBefore_aThingMoved === 0), { byPace: rec.byPace, byHeights: rec.byHeights, bad: rec.bad.slice(0, 6), examples: rec.examples });
  say('crossings were seen at a walk and at a run, and with the two things equally tall', (rec.byPace.walk?.crossed ?? 0) > 0 && (rec.byPace.run?.crossed ?? 0) > 0 && (rec.byHeights['the two equally tall']?.crossed ?? 0) > 0, { notEquallyTall: rec.byHeights['the two not equally tall']?.crossed ?? 0 });

  // ---- 6. after a grab that was refused: the hand stays closed (no grab is given again), then opens and closes anew
  const rec6 = record.after = { runs: 0, bad: [], kinds: { stayedClosedTookNothing: 0, freshCloseWithTheNumberReadThenTook: 0, freshCloseWithTheOldNumberTookNothing: 0, freshCloseWithNoWantTook: 0 } };
  for (const pr of withCross.slice(0, 8)) {
    const A = things.find((m) => m.code === pr.carried), B = things.find((m) => m.code === pr.to), setup = carry(A, B);
    for (const pace of ['walk', 'run']) for (const end of ['closed', 'fresh, the number read then', 'fresh, the old number', 'fresh, no want']) {
      const R = NOW, ses = R.open(); if (!setup(R, ses)) continue;
      const a = R.body.makers[A.i], b = R.body.makers[B.i], L = Math.hypot(b.x - a.x, b.z - a.z), ux = (b.x - a.x) / L, uz = (b.z - a.z) / L, st = rules.player[pace] * BODY_DT;
      const p = [(a.x + b.x) / 2 - ux * st * 0.5, (a.z + b.z) / 2 - uz * st * 0.5];
      if (!R.body.put(p[0], p[1], p[0] + ux, p[1] + uz)) continue;
      const pre = R.body.takeable();
      R.step(ses, { move: [0, 1], pace, grab: true, want: pre });
      const own = R.body.takeable();
      if (!(pre >= 0 && own >= 0 && pre !== own) || R.s.holding !== -1) continue;       // not a crossing here: not counted
      rec6.runs++;
      if (end === 'closed') {
        // the hand stays closed: a source gives `grab` only in the step the hand closes, so none comes; with the old number kept in the intent or not
        let took = false; for (let k = 0; k < 30; k++) { R.step(ses, k % 2 ? { want: pre } : {}); if (R.s.holding >= 0) took = true; }
        if (took) rec6.bad.push({ pair: [A.code, B.code], pace, end }); else rec6.kinds.stayedClosedTookNothing++;
      } else if (end === 'fresh, the number read then') {
        R.step(ses, {}); const now2 = R.body.takeable(); R.step(ses, { grab: true, want: now2 });
        if (R.s.holding !== now2 || now2 < 0) rec6.bad.push({ pair: [A.code, B.code], pace, end, now2, took: R.s.holding }); else rec6.kinds.freshCloseWithTheNumberReadThenTook++;
      } else if (end === 'fresh, the old number') {
        R.step(ses, {}); R.step(ses, { grab: true, want: pre });
        if (R.s.holding !== -1) rec6.bad.push({ pair: [A.code, B.code], pace, end, took: R.s.holding }); else rec6.kinds.freshCloseWithTheOldNumberTookNothing++;
      } else {
        R.step(ses, {}); R.step(ses, { grab: true });
        if (R.s.holding !== own) rec6.bad.push({ pair: [A.code, B.code], pace, end, took: R.s.holding }); else rec6.kinds.freshCloseWithNoWantTook++;
      }
    }
  }
  const q = rec6.kinds;
  say(`after a refused grab at a crossing (${rec6.runs} runs, walk and run): the hand kept closed takes nothing in the 30 steps after (${q.stayedClosedTookNothing} runs: no grab is given, with the old number left in the intent at every second step); a fresh close with the number read at that step takes that thing (${q.freshCloseWithTheNumberReadThenTook}); a fresh close with the old number takes nothing while the choice is the other thing (${q.freshCloseWithTheOldNumberTookNothing}); a fresh close with no want takes the body's choice (${q.freshCloseWithNoWantTook})`,
    rec6.bad.length === 0 && q.stayedClosedTookNothing > 0 && q.freshCloseWithTheNumberReadThenTook > 0 && q.freshCloseWithTheOldNumberTookNothing > 0 && q.freshCloseWithNoWantTook > 0, { bad: rec6.bad.slice(0, 6) });
}

// ---- 7. no want: the body now against the body as it was (the keys, the players of the balance and the film give none)
{
  const rec = record.legacy = { trials: 0, differ: 0, pieces: 0, piecesDiffer: 0 };
  if (WAS) {
    // every trial of piece 3 again with no want, on both bodies: what is taken and the whole state after the step
    for (const m of things) for (const p of net(...HOME(m), m.take + 0.4, 0.2)) for (const pace of ['still', ...PACES]) for (const w of pace === 'still' ? [[0, 0]] : WAYS) {
      const o = { p, face: HOME(m) }, a = { move: w, pace: pace === 'still' ? 'walk' : pace, grab: true };
      const X = one(NOW, o, a), Y = one(WAS, o, a);
      if (!X || !Y) { if (!!X !== !!Y) rec.differ++; continue; }
      rec.trials++; if (X.took !== Y.took || X.snap !== Y.snap) rec.differ++;
    }
    // a whole piece: taken, carried, thrown, landed, taken again where it is whole; every step's state on both bodies
    for (const m of things) {
      const run = (R) => {
        const ses = R.open(), s = R.s, rows = [];
        R.body.put(nav.x[m.node], nav.y[m.node], ...HOME(m));
        for (let k = 0; k < 150; k++) {
          R.step(ses, { grab: k === 2 || k === 120, hand: k % 40 < 20 ? handAt(s, k, HAND_Y) : null, throw: k === 24 ? { dir: [-Math.sin(s.yaw), 0.25, -Math.cos(s.yaw)], speed: 3 } : k === 140 && s.holding >= 0, move: k > 60 && k < 100 ? [0, -1] : k >= 100 && k < 118 ? [0, 1] : [0, 0], pace: 'walk' });
          rows.push(R.snap());
        }
        return { rows, throws: JSON.stringify(ses.inputs.flatMap((q) => q.throws ?? [])) };
      };
      const X = run(NOW), Y = run(WAS);
      rec.pieces++; if (X.rows.some((r, k) => r !== Y.rows[k]) || X.throws !== Y.throws) rec.piecesDiffer++;
    }
  }
  say(`no want, the body now against the body as it was (${REF}): the same thing taken and the same whole state after the step in every one of ${rec.trials} grabs (feet still, and 8 ways at sneak, walk and run, round the nine things)`, !!WAS && rec.trials > 0 && rec.differ === 0, { differ: rec.differ });
  say(`no want, a whole piece with each of the nine things (taken, carried with and without a hand told, thrown, walked away and back, taken again, thrown): the same state at every one of 150 steps and the same throws told to the rules, on both bodies (${rec.pieces} pieces)`, !!WAS && rec.pieces === 9 && rec.piecesDiffer === 0, { differ: rec.piecesDiffer });
  // READ by the check: nothing of the night's own sources writes a `want` into an intent
  const files = ['src/game/input.js', 'src/game/bot.js', 'src/game/game.js', 'src/game/session.js', 'src/film', 'src/sim', 'src/capture', 'src/main.js'].flatMap((f) => { const p = path.join(ROOT, f); if (!fs.existsSync(p)) return []; return fs.statSync(p).isDirectory() ? fs.readdirSync(p).filter((n) => n.endsWith('.js')).map((n) => path.join(f, n)) : [f]; });
  const hits = []; for (const f of files) fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').forEach((line, k) => { const code = line.replace(/\/\/.*$/, ''); if (/\bwant\s*:|\.want\s*=[^=]|\bwant\s*,\s*\w+\s*:|\{\s*want\b/.test(code)) hits.push(`${f}:${k + 1}`); });
  record.legacy.readFiles = files.length; record.legacy.linesThatWriteAWant = hits;
  say(`READ by the check: the empty intent has no want, and no line of the night's own sources (${files.length} files: the keys and mouse, the scripted player, the game, the session, the film, the rules, the capture, main.js) writes one into an intent`, !('want' in blankIntent()) && hits.length === 0, { hits });
}

record.checks = checks; record.pass = pass; record.took = `${((Date.now() - T0) / 1000).toFixed(1)} s`;
fs.mkdirSync('out', { recursive: true }); const OUT = CONTROL ? 'out/grabwant-control.json' : 'out/grabwant.json';
fs.writeFileSync(OUT, JSON.stringify(record, null, 1) + '\n');
const ok = checks.filter((c) => c.ok).length;
console.log(`GRAB WANT ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, the real rules, body and session in Node (no browser, no headset)${CONTROL ? `, CONTROL: the body as it was at ${REF}` : ''}, ${record.took}. Record: ${OUT}.`);
process.exit(pass ? 0 : 1);
