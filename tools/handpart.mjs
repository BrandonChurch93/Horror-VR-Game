// node tools/handpart.mjs        R517 (lead 1029 of Dec 21, 2026): the headset's words at the Lobby fire panel (J10) when the
//                                source's hand says which of its two buttons is due. In Node, no browser: the night's own rules,
//                                body and session on seed 425, with a made-up source that says `use` as a hand would and
//                                answers handPart(code, done) as the test tells it.
//                                R519: the same for J2, the handset on its spring (seed 44). R523: the words at the hoist button
//                                of the Loading dock (J5, seed 3) for the key, the trigger and the hand, and the counts of
//                                `fixing` that src/game/SOUNDS.md gives (R520).
// Ends `HANDPART PASS` or `HANDPART FAIL`, exit 0 or 1. Record: out/handpart.json.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place (far from the panel at the
// break, so that the rules break J10, then at the panel), and `source` gives the intent to a made-up source. These are not
// balanced nights.
import fs from 'node:fs';
import { loadWorld } from './lib/world-node.mjs';
import { createSim } from '../src/sim/night.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { WORDS, FIX_BY_HAND, FIX_WORDS, fixWords, byHandWords, byPartWords, byHandOf, wordsOf, atEdgeOf, blankIntent } from '../src/game/input.js';
import { BODY_HZ as hz } from '../src/core/time.js';

const T0 = Date.now(), checks = []; let pass = true;
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const map = read('data/map.json'), rules = read('config/rules.json'), free = new Uint8Array(fs.readFileSync('data/free.u8'));
const job = map.jobs.find((j) => j.code === 'J10'), MAP = job.fix, RESET = 'Hold Reset until the light is green', SEED = 425;
const R = WORDS.headset, L = WORDS['headset, flashlight left'];
// R519: the room's own handset of J2 on its spring (the hand says part 0 there, nothing at the plain stand-in)
const phone = map.jobs.find((j) => j.code === 'J2'), LIFT = phone.fix, TILT = 'Tilt the handset up until green', SEED2 = 44;
// R523: the hoist button of the Loading dock (J5). No door comes down there, so the screens say when the hold ends by what does
// end: the alarm. For every source; the map's own string stays. Also the counts of `fixing` that src/game/SOUNDS.md gives (R520).
const hoist = map.jobs.find((j) => j.code === 'J5'), DOOR = hoist.fix, ALARM = 'Hold the hoist button until the alarm stops', SEED5 = 3;

// ---- the tables and the two small functions
say('the map says of J10 what it said', MAP === 'Hold silence, then reset' && job.secs === 5, { fix: MAP, secs: job.secs });
say('both headset tables: J10, the second part, and J2, its one part, the exact words and no other line', [R, L].every((W) => JSON.stringify(W.byPart) === JSON.stringify({ J10: [null, RESET], J2: [TILT] })));
say('the keyboard\'s two tables have no such line', WORDS.keys.byPart === undefined && WORDS['keys, drag'].byPart === undefined && WORDS.keys.byHand === undefined);
say('J1 and J7 as they were, both hands', R.byHand.J1 === 'Lift the lever with your left hand' && L.byHand.J1 === 'Lift the lever with your right hand'
  && [R, L].every((W) => JSON.stringify(W.byHand.J7) === JSON.stringify([null, 'Turn the key until the light is green']) && Object.keys(W.byHand).join() === 'J1,J7'
    && byHandWords(W, 'J7', 'fix', 0.49) === 'fix' && byHandWords(W, 'J7', 'fix', 0.5) === 'Turn the key until the light is green' && byHandWords(W, 'J10', MAP, 0.9) === MAP));
say('byPartWords: only J10, only part 1', [R, L].every((W) => byPartWords(W, 'J10', 1) === RESET && byPartWords(W, 'J10', 0) === null
  && [null, undefined, NaN, 2, -1, '1', true, 1.5, Infinity, [1], {}].every((p) => byPartWords(W, 'J10', p) === null)
  && ['J1', 'J7', 'J5', 'J11', 'J6'].every((c) => byPartWords(W, c, 1) === null && byPartWords(W, c, 0) === null))
  && byPartWords(WORDS.keys, 'J10', 1) === null && byPartWords(null, 'J10', 1) === null && byPartWords({}, 'J10', 1) === null);
{
  const seen = [], plain = byHandOf({ byHand: (c) => (c === 'J10' ? 1 : 0) }), both = byHandOf({ byHand: () => 'yes', handPart: (c, d) => { seen.push([c, d]); return 1; } });
  say('byHandOf: the old answer, true or false, and nothing more without handPart', plain('J10') === true && plain('J7') === false && plain.part === undefined
    && byHandOf({ handPart: () => 1 }) === null && byHandOf({}) === null && byHandOf(null) === null && byHandOf({ byHand: true, handPart: () => 1 }) === null);
  say('byHandOf: handPart rides on it as `part` and is given the code and the share', both('J1') === true && both.part('J10', 0.25) === 1 && JSON.stringify(seen) === '[["J10",0.25]]'
    && byHandOf({ byHand: () => true, handPart: 1 }).part === undefined);
}

// ---- the night: seed 425, the guard far from the panel at the first break, then at the panel
// plan: [['hold', paid seconds to reach] | ['off', body steps]] in turn; returns every body step's words at the panel
function night(name, src, plan, o = {}) {
  const job = o.job ?? map.jobs.find((j) => j.code === 'J10'), code = job.code, stand = o.stand ?? [26.8, 39];
  const body = makeBody({ nav, sight, rules, map, free }), b = body.state, calls = [];
  let intent = blankIntent(), heard = null;
  const source = { name, read: () => intent, ...src };
  if (src.handPart) source.handPart = (code, done) => { const part = src.handPart(code, done, calls.length); calls.push({ code, done, part }); return part; };
  const W = wordsOf(source);
  body.words(W, byHandOf(source), atEdgeOf(source));
  const s = openSession({ sim, map, nav, rules, seed: o.seed ?? SEED, body, source }), n = s.night;
  body.put(...(o.wait ?? [30, 14.8, 30, 13]));
  while (!n.jobs.length && !s.over) s.step();
  const j = n.jobs[0], rows = [];
  if (!j || j.code !== code || s.over) return { name, W, broke: j?.code ?? null, rows, calls, after: [] };
  body.put(stand[0], stand[1], job.wx, job.wy, 1.25);
  const one = (use, what) => {
    const before = calls.length;
    intent = { ...blankIntent(), use, keep: !!o.keep && use }; s.step();
    // cues: what the session asks of the sound for this fault, in the body step a step of the rules was made (else null)
    const cues = s.sounds !== heard ? (heard = s.sounds).filter((q) => q.job === code && ['fixing', 'fault', 'fault fixed'].includes(q.what)).map((q) => (q.what === 'fixing' ? (q.loud ? 'fixing, loud' : 'fixing, quiet') : q.what)) : null;
    rows.push({ step: b.steps, what, use, prog: j.prog, left: Math.max(0, j.secs - j.prog), fixed: j.fixedAt >= 0, focus: b.focus?.kind ?? null, words: b.prompt, asked: calls.slice(before), cues });
  };
  for (let i = 0; i < 20; i++) one(false, 'arrive');
  for (const [what, v] of plan) {
    if (what === 'off') for (let i = 0; i < v; i++) one(false, 'off');
    else for (let i = 0; j.prog < v && j.fixedAt < 0 && i < 20 * hz && !s.over; i++) one(true, 'hold');
  }
  const mark = rows.length;
  for (let i = 0; i < hz && !s.over; i++) one(false, 'after');
  return { name, W, broke: j.code, brokeAt: j.brokeAt, fixedAt: j.fixedAt, secs: j.secs, rows, calls, after: rows.slice(mark) };
}
// every body step at the panel while the fault is broken: the words are `text (left s)`, text by the part the hand said at that step
const line = (r) => { const m = /^(.*) \((\d+\.\d) s\)$/.exec(r.words); return m ? { text: m[1], left: m[2] } : null; };
const broken = (v) => v.rows.filter((r) => !r.fixed && r.focus === 'job');
const firstReset = (v) => broken(v).find((r) => line(r)?.text === RESET);
const FULL = [['hold', 5]], BREAKS = [['hold', 1], ['off', hz], ['hold', 3.5], ['off', hz], ['hold', 5]];
const equal = (code, done) => (code === 'J10' ? (done >= 0.5 ? 1 : 0) : null), fourOne = (code, done) => (code === 'J10' ? (done >= 0.8 ? 1 : 0) : null);
const headset = (light, handPart) => ({ words: 'headset', light, byHand: (c) => c === 'J10', ...(handPart ? { handPart } : {}) });
const out = {};
function hand(name, light, select, at, plan) {
  const v = night(name, headset(light, select), plan), rows = broken(v), first = firstReset(v), want = (4 * at) | 0;
  out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, first: first && { step: first.step, prog: first.prog, words: first.words }, steps: v.rows.length, asked: v.calls.length,
    lines: [...new Set(rows.map((r) => r.words))] };
  say(`${name}: J10 broke at 26.25 s and was fixed`, v.broke === 'J10' && v.brokeAt === 26.25 && v.fixedAt > 0, { fixedAt: v.fixedAt });
  say(`${name}: before the part is due, the map's words; from it, the Reset words; the same countdown`, rows.length > 0 && rows.every((r) => {
    const l = line(r), part = r.asked.at(-1); return l && part && r.asked.length === 1 && part.code === 'J10' && Math.abs(part.done - (1 - r.left / v.secs)) < 1e-12
      && l.text === (part.part === 1 ? RESET : MAP) && r.words === FIX_BY_HAND(l.text, r.left) && (r.prog >= at) === (l.text === RESET);
  }), { rows: rows.length });
  say(`${name}: Reset first shown with ${(v.secs - at).toFixed(1)} s left, at ${at} s paid`, !!first && first.prog === at && first.words === `${RESET} (${(v.secs - at).toFixed(1)} s)`
    && new Set(rows.filter((r) => r.prog < at).map((r) => r.prog)).size === want && new Set(rows.filter((r) => r.prog >= at).map((r) => r.prog)).size === 20 - want, { first: first?.words });
  say(`${name}: the words go at completion`, v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || !r.words.includes('Reset')));
  return v;
}
for (const [light, tag] of [['right', 'flashlight right'], ['left', 'flashlight left']]) {
  hand(`${tag}, shares 2.5 + 2.5`, light, equal, 2.5, FULL);
  hand(`${tag}, shares 4 + 1`, light, fourOne, 4, FULL);
  const v = hand(`${tag}, 2.5 + 2.5, hand off twice and back`, light, equal, 2.5, BREAKS), off = v.rows.filter((r) => r.what === 'off');
  say(`${tag}: with the hand off the count and the words hold (4.0 s of the map's, then 1.5 s of Reset)`, off.length === 2 * hz
    && off.slice(0, hz).every((r) => r.prog === 1 && r.words === `${MAP} (4.0 s)`) && off.slice(hz).every((r) => r.prog === 3.5 && r.words === `${RESET} (1.5 s)`));
}
// ---- what must not change
const never = (v) => broken(v).length > 0 && broken(v).every((r) => !r.words.includes('Reset'));
{
  const v = night('no selector', headset('right', null), FULL), rows = broken(v);
  say('a hand without handPart: the map\'s words to the end', v.fixedAt > 0 && never(v) && rows.every((r) => r.words === FIX_BY_HAND(MAP, r.left)) && v.calls.length === 0);
  const bad = [null, undefined, NaN, 2, -1, '1', true, 1.5, 0, Infinity, [1], {}];
  const w = night('answers that are no part', headset('left', (c, d, k) => bad[k % bad.length]), FULL);
  say('an answer that is no part 1 (null, nothing, not a number, 2, -1, "1", true, 1.5, 0 and others): the map\'s words', w.fixedAt > 0 && never(w)
    && broken(w).every((r) => r.words === FIX_BY_HAND(MAP, r.left)) && w.calls.length >= bad.length, { asked: w.calls.length });
  const x = night('a handPart that throws', headset('right', () => { throw new Error('no part'); }), FULL);
  say('a handPart that throws: the map\'s words, and the night goes on', x.fixedAt > 0 && never(x) && broken(x).every((r) => r.words === FIX_BY_HAND(MAP, r.left)), { fixedAt: x.fixedAt });
  const t = night('trigger only, no byHand', { words: 'headset', light: 'right', handPart: () => 1 }, FULL);
  say('trigger only (no byHand, a handPart that says 1): the trigger\'s line, never asked', t.fixedAt > 0 && never(t) && t.calls.length === 0
    && broken(t).every((r) => r.words === `${R.hold}: ${MAP} (${r.left.toFixed(1)} s)`), { line: broken(t)[0]?.words });
  const u = night('trigger only, byHand says no', { words: 'headset', light: 'left', byHand: () => false, handPart: () => 1 }, FULL);
  say('trigger only (byHand says no, flashlight left): the trigger\'s line, never asked', u.fixedAt > 0 && never(u) && u.calls.length === 0
    && broken(u).every((r) => r.words === `${L.hold}: ${MAP} (${r.left.toFixed(1)} s)`), { line: broken(u)[0]?.words });
  const k = night('keyboard', {}, FULL);
  say('the keyboard: its own line', k.fixedAt > 0 && never(k) && broken(k).every((r) => r.words === `${WORDS.keys.hold}: ${MAP} (${r.left.toFixed(1)} s)`), { line: broken(k)[0]?.words });
  const h = night('keyboard table, a hand that says 1', { byHand: () => true, handPart: () => 1 }, FULL);
  say('a table without byPart (the keyboard\'s) and a hand that says 1: the map\'s words', h.fixedAt > 0 && never(h) && broken(h).every((r) => r.words === FIX_BY_HAND(MAP, r.left)));
  const own = night('a source\'s own table', { words: { ...R, byPart: undefined }, byHand: () => true, handPart: () => 1 }, FULL);
  say('a source\'s own table without the line: the map\'s words', own.fixedAt > 0 && never(own) && broken(own).every((r) => r.words === FIX_BY_HAND(MAP, r.left)));
  const same = [t, u, k, h, own, v, w, x].map((q) => q.fixedAt);
  say('the same night every time: fixed at the same second whatever the words', new Set(same).size === 1 && same[0] === out['flashlight right, shares 2.5 + 2.5'].fixedAt, { fixedAt: same[0] });
}
// ---- R519: J2, the phone in the Staff room, seed 44 (the guard waits in the Lobby until the rules break it, 26.25 s)
{
  const at = { seed: SEED2, job: phone, wait: [26.8, 39, 26.8, 37], stand: [phone.x, phone.y] }, HOLD = [['hold', phone.secs]], OFF = [['hold', 1], ['off', hz], ['hold', phone.secs]];
  const src = (light, handPart, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J2', ...(handPart ? { handPart } : {}), ...more });
  const all = (v, text) => broken(v).length > 0 && broken(v).every((r) => r.words === FIX_BY_HAND(text, r.left));
  const gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || !r.words.includes('Tilt'));
  say('the map says of J2 what it said; the table has no by-hand line of J2', LIFT === 'Lift the handset, listen, hang up' && phone.secs === 4 && [R, L].every((W) => W.byHand.J2 === undefined
    && byPartWords(W, 'J2', 0) === TILT && [1, 2, -1, null, undefined, NaN, '0', false, 0.5, [0], {}].every((p) => byPartWords(W, 'J2', p) === null))
    && byPartWords(WORDS.keys, 'J2', 0) === null && byPartWords(WORDS['keys, drag'], 'J2', 0) === null && !/[.]$/.test(TILT));
  const fixed = [];
  for (const light of ['right', 'left']) {
    const v = night(`J2, flashlight ${light}, the room's handset (part 0)`, src(light, (c) => (c === 'J2' ? 0 : null)), HOLD, at), rows = broken(v);
    out[v.name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, lines: [...new Set(rows.map((r) => r.words))] };
    say(`${v.name}: J2 broke at 26.25 s and was fixed`, v.broke === 'J2' && v.brokeAt === 26.25 && v.fixedAt > 0, { fixedAt: v.fixedAt });
    say(`${v.name}: "${TILT}" and the same countdown from the first step to the last, asked once each step for the share paid then`, all(v, TILT) && rows[0].words === `${TILT} (4.0 s)`
      && new Set(rows.map((r) => r.words)).size === 16 && rows.every((r) => r.asked.length === 1 && r.asked[0].code === 'J2' && Math.abs(r.asked[0].done - (1 - r.left / v.secs)) < 1e-12), { first: rows[0]?.words, last: rows.at(-1)?.words });
    say(`${v.name}: the words go at completion`, gone(v));
    const w = night(`J2, flashlight ${light}, the stand-in (no answer)`, src(light, () => null), HOLD, at);
    say(`${w.name}: the map's words to the end`, w.fixedAt > 0 && all(w, LIFT) && broken(w)[0].words === `${LIFT} (4.0 s)` && gone(w), { first: broken(w)[0]?.words });
    const q = night(`J2, flashlight ${light}, hand off for a second and back`, src(light, () => 0), OFF, at), off = q.rows.filter((r) => r.what === 'off');
    say(`${q.name}: the count and the words hold (3.0 s)`, q.fixedAt > 0 && all(q, TILT) && off.length === hz && off.every((r) => r.prog === 1 && r.words === `${TILT} (3.0 s)`) && gone(q));
    const t = night(`J2, flashlight ${light}, trigger only`, { words: 'headset', light, byHand: () => false, handPart: () => 0 }, HOLD, at), T = light === 'left' ? L : R;
    say(`${t.name}: the trigger's line, never asked`, t.fixedAt > 0 && t.calls.length === 0 && broken(t).every((r) => r.words === `${T.hold}: ${LIFT} (${r.left.toFixed(1)} s)`), { line: broken(t)[0]?.words });
    fixed.push(v.fixedAt, w.fixedAt, t.fixedAt);
  }
  const bad = [null, undefined, NaN, 1, 2, -1, '0', false, 0.5, -0.5, Infinity, [0], {}];
  const b = night('J2, answers that are no part 0', src('right', (c, d, k) => bad[k % bad.length]), HOLD, at);
  say('J2: an answer that is no part 0 (null, nothing, not a number, 1, 2, -1, "0", false, 0.5 and others): the map\'s words', b.fixedAt > 0 && all(b, LIFT) && b.calls.length >= bad.length, { asked: b.calls.length });
  const x = night('J2, a handPart that throws', src('left', () => { throw new Error('no part'); }), HOLD, at);
  say('J2: a handPart that throws: the map\'s words', x.fixedAt > 0 && all(x, LIFT));
  const n = night('J2, no selector', src('right', null), HOLD, at);
  say('J2: a hand without handPart: the map\'s words', n.fixedAt > 0 && all(n, LIFT) && n.calls.length === 0);
  const k = night('J2, keyboard', {}, HOLD, at);
  say('J2: the keyboard: its own line', k.fixedAt > 0 && broken(k).every((r) => r.words === `${WORDS.keys.hold}: ${LIFT} (${r.left.toFixed(1)} s)`), { line: broken(k)[0]?.words });
  const h = night('J2, keyboard table, a hand that says 0', { byHand: () => true, handPart: () => 0 }, HOLD, at);
  say('J2: a table without byPart (the keyboard\'s) and a hand that says 0: the map\'s words', h.fixedAt > 0 && all(h, LIFT));
  const ten = night('J10, a hand that says 0 throughout', headset('right', () => 0), FULL);
  say('J10 with part 0 throughout (as J2\'s hand says): the map\'s words, as before', ten.fixedAt > 0 && never(ten) && broken(ten).every((r) => r.words === FIX_BY_HAND(MAP, r.left) && !r.words.includes('Tilt')));
  fixed.push(b.fixedAt, x.fixedAt, n.fixedAt, k.fixedAt, h.fixedAt);
  say('J2: fixed at the same second whatever the words', new Set(fixed).size === 1, { fixedAt: fixed[0] });
}
// ---- R523: J5, the hoist button in the Loading dock, seed 3 (the guard waits in the Lobby until the rules break it, 47.5 s)
{
  const at = { seed: SEED5, job: hoist, wait: [26.8, 39, 26.8, 37], stand: [hoist.x, hoist.y] }, HOLD = [['hold', hoist.secs]], OFF = [['hold', 1], ['off', hz], ['hold', hoist.secs]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, others = map.jobs.filter((j) => j.code !== 'J4' && j.code !== 'J5');
  say('the map says of J5 what it said, and it is loud', DOOR === 'Hold the hoist button until the door is down' && hoist.secs === 6 && hoist.loud === true
    && hoist.what === 'The roller door alarm goes off', { fix: DOOR, secs: hoist.secs });
  say('the screens\' own words: J4 as it was, J5 the alarm, and no third', JSON.stringify(FIX_WORDS) === JSON.stringify({ J4: 'Turn the wheel valve shut', J5: ALARM })
    && fixWords('J5', DOOR) === ALARM && fixWords('J5', undefined) === ALARM && fixWords('J4', 'x') === 'Turn the wheel valve shut' && !/[.]$/.test(ALARM) && ALARM.length <= DOOR.length, { letters: [ALARM.length, DOOR.length] });
  say('the other ten faults: the map\'s own words, in the function and in the body\'s table; J5 there the alarm, with the map\'s seconds', others.length === 10
    && others.every((m) => fixWords(m.code, m.fix) === m.fix && jobs.find((j) => j.code === m.code).fix === m.fix && !/alarm stops/.test(m.fix))
    && jobs.find((j) => j.code === 'J5').fix === ALARM && jobs.find((j) => j.code === 'J5').secs === 6 && jobs.find((j) => j.code === 'J4').fix === 'Turn the wheel valve shut' && fixWords('J13', undefined) === 'Fix it');
  say('no line of J5 in a headset table: the hand at J5 has the same words as the key', [R, L].every((W) => W.byHand.J5 === undefined && W.byPart.J5 === undefined
    && [0, 1, 2, null, undefined].every((p) => byPartWords(W, 'J5', p) === null) && [0, 0.5, 1].every((d) => byHandWords(W, 'J5', ALARM, d) === ALARM)));
  const fixed = [], all = (v, f) => broken(v).length > 0 && broken(v).every((r) => r.words === f(r)), clean = (v) => v.rows.every((r) => !/door|down/.test(r.words));
  const gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words };
    say(`${name}: J5 broke at 47.5 s; the alarm words and the countdown from 6.0 s to the last step, 24 lines, never the door; gone at completion`, v.broke === 'J5' && v.brokeAt === 47.5 && v.fixedAt > 0
      && all(v, want) && clean(v) && rows[0].words === want({ left: 6 }) && new Set(rows.filter((r) => r.use).map((r) => r.words)).size === 24 && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${ALARM} (${r.left.toFixed(1)} s)`, byHand = (r) => FIX_BY_HAND(ALARM, r.left), hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J5', ...more });
  const k = run('J5, keyboard', {}, key(WORDS.keys));
  say('J5, keyboard: the line begins "E, held: Hold the hoist button until the alarm stops (6.0 s)"', broken(k)[0].words === 'E, held: Hold the hoist button until the alarm stops (6.0 s)');
  run('J5, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']));
  const kept = run('J5, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${ALARM} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J5, keyboard, the hold kept: the kept line was shown', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + ALARM)));
  const bad = [null, undefined, NaN, 0, 1, 2, -1, '0', true, false, 0.5, Infinity, [0], {}, 'J5'];
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R;
    run(`J5, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    run(`J5, flashlight ${light}, trigger only, byHand says no and a handPart that says 0`, { words: 'headset', light, byHand: () => false, handPart: () => 0 }, key(T));
    run(`J5, flashlight ${light}, by hand, no handPart`, hand(light), byHand);
    run(`J5, flashlight ${light}, by hand, handPart says nothing (null)`, hand(light, { handPart: () => null }), byHand);
    const f = run(`J5, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 1, 2, -1, "0", true, false, 0.5 and others)`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), byHand);
    say(`J5, flashlight ${light}: every made-up answer was given`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J5'), { asked: f.calls.length });
    run(`J5, flashlight ${light}, by hand, a handPart that throws`, hand(light, { handPart: () => { throw new Error('no part'); } }), byHand);
    const q = run(`J5, flashlight ${light}, by hand, hand off for a second and back`, hand(light), byHand, OFF), off = q.rows.filter((r) => r.what === 'off');
    say(`J5, flashlight ${light}: with the hand off the count and the words hold (5.0 s)`, off.length === hz && off.every((r) => r.prog === 1 && r.words === `${ALARM} (5.0 s)`));
  }
  run('J5, keyboard table, a hand that fixes it', { byHand: () => true, handPart: () => 1 }, byHand);
  say('J5: an unbroken hold is fixed at the same second whatever the source and the words', new Set(fixed).size === 1 && fixed.length === 16 && fixed[0] > 47.5 + hoist.secs - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  // the alarm does stop there: the session's last request for the siren is in the step before the one J5 is fixed in
  const heard = k.rows.filter((r) => r.cues), end = heard.findIndex((r) => r.cues.includes('fault fixed'));
  say('J5: the alarm\'s request (`fault`, J5) is made every step it is broken and not in the step it is fixed nor after', end > 0
    && heard.slice(0, end).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && heard.slice(end).every((r) => !r.cues.includes('fault')) && heard.length > end + 2, { stepsBroken: end, stepsAfter: heard.length - end });
  // ---- R520: what src/game/SOUNDS.md says of `fixing`, counted on a player's own hold
  const count = (v) => { const h = v.rows.filter((r) => r.cues), e = h.findIndex((r) => r.cues.includes('fault fixed'));
    return { fixing: h.reduce((n, r) => n + r.cues.filter((c) => c.startsWith('fixing')).length, 0), loud: h.reduce((n, r) => n + r.cues.filter((c) => c === 'fixing, loud').length, 0),
      inLast: e < 0 ? null : h[e].cues.filter((c) => c.startsWith('fixing')).length, last: e < 0 ? null : h[e].cues, after: e < 0 ? null : h.slice(e + 1).reduce((n, r) => n + r.cues.filter((c) => c.startsWith('fixing')).length, 0),
      idle: h.filter((r) => !r.use && r.cues.some((c) => c.startsWith('fixing'))).length }; };
  const c5 = count(k);
  say('SOUNDS.md, a loud fault: J5, 6 s, gives 24 `fixing`, all loud, the last in the step it is fixed in', c5.fixing === 24 && c5.loud === 24 && c5.inLast === 1 && c5.after === 0 && c5.idle === 0, c5);
  const c2 = count(night('J2, keyboard, counted', {}, [['hold', phone.secs]], { seed: SEED2, job: phone, wait: [26.8, 39, 26.8, 37], stand: [phone.x, phone.y] }));
  say('SOUNDS.md, a quiet fault: J2, 4 s, gives 15 `fixing`, none loud, and `fault fixed` alone in the step it is fixed in', c2.fixing === 15 && c2.loud === 0 && c2.inLast === 0 && JSON.stringify(c2.last) === '["fault fixed"]' && c2.after === 0, c2);
  const c10 = count(night('J10, keyboard, counted', {}, FULL));
  say('SOUNDS.md, a quiet fault: J10, 5 s, gives 19 `fixing`, none loud, and `fault fixed` alone in the step it is fixed in', c10.fixing === 19 && c10.loud === 0 && c10.inLast === 0 && JSON.stringify(c10.last) === '["fault fixed"]' && c10.after === 0, c10);
  const o5 = night('J5, by hand, off for a second, counted', hand('right'), OFF, at), offRows = o5.rows.filter((r) => r.what === 'off' && r.cues), c5o = count(o5);
  say('SOUNDS.md: no `fixing` in a step the hand is off the fault, the siren goes on, and the whole is still 24', offRows.length >= 3 && offRows.slice(1).every((r) => !r.cues.some((c) => c.startsWith('fixing')) && r.cues.includes('fault'))
    && c5o.fixing === 24 && c5o.after === 0, { offSteps: offRows.length, fixing: c5o.fixing });
}
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/handpart.json', JSON.stringify({ pass, seed: SEED, checks, nights: out }, null, 1));
console.log(JSON.stringify({ checks: checks.length, failed: checks.filter((c) => !c.ok).length, seconds: +((Date.now() - T0) / 1000).toFixed(1) }));
console.log(pass ? 'HANDPART PASS' : 'HANDPART FAIL');
process.exit(pass ? 0 : 1);
