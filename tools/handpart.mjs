// node tools/handpart.mjs        R517 (lead 1029 of Dec 21, 2026): the headset's words at the Lobby fire panel (J10) when the
//                                source's hand says which of its two buttons is due. In Node, no browser: the night's own rules,
//                                body and session on seed 425, with a made-up source that says `use` as a hand would and
//                                answers handPart(code, done) as the test tells it.
//                                R519: the same for J2, the handset on its spring (seed 44). R523: the words at the hoist button
//                                of the Loading dock (J5, seed 3) for the key, the trigger and the hand, and the counts of
//                                `fixing` that src/game/SOUNDS.md gives (R520). R526: the words at the recorder of the
//                                Security office (J11, seed 132) for the key, the trigger and the hand, the countdown, a
//                                hold let go, and the other eleven faults' words. R530: the words at the climate alarm of
//                                the Workshop (J3, seed 30) when the hand says its second part, the dial, is due. R532: the same
//                                for the latch of the window in Paintings (J8, seed 18).
//                                R537: the words at the amp cupboard of the Sculpture court (J9, seed 33) once the door's
//                                second is paid: to take the plug and pull it straight out, by the work paid (the hand says no part).
//                                R612: the words at the wall panel of the Armour hall (J6, seed 9), four keys held in turn, a
//                                quarter of its four seconds each: which of the four ringed keys to hold, by the work paid.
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
// R526: the recorder of the Security office (J11). The map's words read as a press and a wait; the rules want the hold for all
// eight seconds. The screens say to hold until the seconds after the words run out. The map's own string stays.
const rec = map.jobs.find((j) => j.code === 'J11'), BOOT = rec.fix, TIMER = 'Hold the recorder button until the timer ends', SEED11 = 132;
// R530: the climate alarm of the Workshop (J3): a reset button, then a dial. The hand's second part says to turn the dial and
// until when; the first part, the key, the trigger and a hand that says no part keep the map's words.
const clim = map.jobs.find((j) => j.code === 'J3'), BACK = clim.fix, DIAL = 'Turn the dial until the light is green', SEED3 = 30;
// R532: the window of Paintings (J8): a leaf pulled shut, then a latch turned. The hand's second part says to turn the latch
// and until when; the first part, the key, the trigger and a hand that says no part keep the map's words.
const win = map.jobs.find((j) => j.code === 'J8'), SHUT = win.fix, LATCH = 'Turn the latch until the light is green', SEED8 = 18;
// R537: the amp cupboard of the Sculpture court (J9): a door swung open, then a plug pulled out, a second each. The headset's
// hand says no part there, so the second half of the work paid says to take the plug; the first half, the key and the trigger
// keep the map's words.
const amp = map.jobs.find((j) => j.code === 'J9'), OPEN = amp.fix, PLUG = 'Take the plug and pull it straight out', SEED9 = 33;
// R612: the wall panel of the Armour hall (J6): four keys held in turn, a quarter of the four seconds each. The map's words say
// neither to hold nor which key; the headset's hand says to hold the ringed key and which of the four it is, by the work
// paid (its hand says no part of four). The key and the trigger keep the map's words.
const pad = map.jobs.find((j) => j.code === 'J6'), KEYIN = pad.fix, SEED6 = 9;
const RING = ['Hold the ringed key: 1 of 4', 'Hold the ringed key: 2 of 4', 'Hold the ringed key: 3 of 4', 'Hold the ringed key: 4 of 4'];

// ---- the tables and the two small functions
say('the map says of J10 what it said', MAP === 'Hold silence, then reset' && job.secs === 5, { fix: MAP, secs: job.secs });
say('both headset tables: J10, the second part, J2, its one part, J3, the second part (R530), and J8, the second part (R532), the exact words and no other line', [R, L].every((W) => JSON.stringify(W.byPart) === JSON.stringify({ J10: [null, RESET], J2: [TILT], J3: [null, DIAL], J8: [null, LATCH] })));
say('the keyboard\'s two tables have no such line', WORDS.keys.byPart === undefined && WORDS['keys, drag'].byPart === undefined && WORDS.keys.byHand === undefined);
say('J1 and J7 as they were, both hands', R.byHand.J1 === 'Lift the lever with your left hand' && L.byHand.J1 === 'Lift the lever with your right hand'
  && [R, L].every((W) => JSON.stringify(W.byHand.J7) === JSON.stringify([null, 'Turn the key until the light is green']) && Object.keys(W.byHand).join() === 'J1,J7,J9,J6'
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
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, others = map.jobs.filter((j) => j.code !== 'J4' && j.code !== 'J5' && j.code !== 'J11');
  say('the map says of J5 what it said, and it is loud', DOOR === 'Hold the hoist button until the door is down' && hoist.secs === 6 && hoist.loud === true
    && hoist.what === 'The roller door alarm goes off', { fix: DOOR, secs: hoist.secs });
  say('the screens\' own words: J4 as it was, J5 the alarm, J11 the timer (R526), and no fourth', JSON.stringify(FIX_WORDS) === JSON.stringify({ J4: 'Turn the wheel valve shut', J5: ALARM, J11: TIMER })
    && fixWords('J5', DOOR) === ALARM && fixWords('J5', undefined) === ALARM && fixWords('J4', 'x') === 'Turn the wheel valve shut' && !/[.]$/.test(ALARM) && ALARM.length <= DOOR.length, { letters: [ALARM.length, DOOR.length] });
  say('the other nine faults: the map\'s own words, in the function and in the body\'s table; J5 there the alarm, with the map\'s seconds', others.length === 9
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
// ---- R526: J11, the recorder in the Security office, seed 132 (the guard waits at the wheel valve in Storage until the rules
// break it, 25.5 s, as a guard who walked there by the game's own way-finder found it in the check of R525)
{
  const S = rec.secs, valve = map.jobs.find((j) => j.code === 'J4');
  const at = { seed: SEED11, job: rec, wait: [valve.x, valve.y, valve.wx, valve.wy], stand: [rec.x, rec.y] }, HOLD = [['hold', S]], OFF = [['hold', S / 2], ['off', hz], ['hold', S]], WAIT = [['hold', 1], ['off', 12 * hz]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, mine = jobs.find((j) => j.code === 'J11');
  say('the map says of J11 what it said: eight seconds, quiet', BOOT === 'Restart the recorder and wait for it to boot' && S === 8 && rec.loud === false && rec.what === 'The cameras drop out'
    && rec.until === 'The tablet shows no cameras.', { fix: BOOT, secs: S });
  say('J11: the screens say the timer, in the function and in the body\'s table, with the map\'s seconds; no full stop', fixWords('J11', BOOT) === TIMER && fixWords('J11', undefined) === TIMER
    && mine.fix === TIMER && mine.secs === 8 && !/[.]$/.test(TIMER), { letters: [TIMER.length, BOOT.length] });
  // the other eleven prompts: what the screens said of each before R526, word for word, written out here and not read from the map
  const WAS = { J1: 'Open the panel and throw the big lever back up', J2: 'Lift the handset, listen, hang up', J3: 'Hold the reset, then turn the dial back', J4: 'Turn the wheel valve shut', J5: ALARM,
    J6: 'Key in the reset on the wall panel', J7: 'Swing the case door shut and turn the key', J8: 'Reach up, pull it shut, drop the latch', J9: 'Open the amp cupboard and pull the plug', J10: 'Hold silence, then reset',
    J12: 'Turn the tap off' };
  say('the other eleven faults: every one says what it said, in the function and in the body\'s table, with the map\'s seconds; none says timer or recorder', map.jobs.length === 12 && Object.keys(WAS).length === 11
    && map.jobs.filter((m) => m.code !== 'J11').every((m) => { const j = jobs.find((q) => q.code === m.code); return WAS[m.code] === fixWords(m.code, m.fix) && j.fix === WAS[m.code] && j.secs === m.secs && !/timer|recorder/i.test(j.fix); }),
    { said: map.jobs.filter((m) => m.code !== 'J11').map((m) => `${m.code}: ${jobs.find((q) => q.code === m.code).fix}`) });
  say('the headset\'s own lines: J1 and J7 by hand, J10, J2, (R530) J3 and (R532) J8 by part; none for J11, whose hand has the same words as the key', [R, L].every((W) => Object.keys(W.byHand).join() === 'J1,J7,J9,J6'
    && Object.keys(W.byPart).join() === 'J10,J2,J3,J8' && [0, 1, 2, null, undefined].every((p) => byPartWords(W, 'J11', p) === null) && [0, 0.5, 1].every((d) => byHandWords(W, 'J11', TIMER, d) === TIMER)));
  const fixed = [], all = (v, f) => broken(v).length > 0 && broken(v).every((r) => r.words === f(r)), clean = (v) => v.rows.every((r) => !/wait|boot|Restart/.test(r.words));
  const gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  // the countdown: under a hold the seconds after the words go from 8.0 down by a quarter each step of the rules, 32 lines, each
  // shown for the 15 body steps of its step of the rules, and they are the seconds still to pay
  const down = (v) => { const held = broken(v).filter((r) => r.use), lefts = [...new Set(held.map((r) => line(r)?.left))];
    return lefts.length === 4 * S && lefts[0] === S.toFixed(1) && lefts.at(-1) === '0.3' && lefts.every((l, i) => Number(l) === +(S - i / 4).toFixed(1))
      && held.every((r) => Number(line(r).left) === +r.left.toFixed(1)); };
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words };
    say(`${name}: J11 broke at 25.5 s; the timer words and the countdown from 8.0 s to 0.3 s, 32 lines, never the map's wait; gone at completion`, v.broke === 'J11' && v.brokeAt === 25.5 && v.fixedAt > 0
      && all(v, want) && clean(v) && rows[0].words === want({ left: S }) && down(v) && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${TIMER} (${r.left.toFixed(1)} s)`, byHand = (r) => FIX_BY_HAND(TIMER, r.left), hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J11', ...more });
  const k = run('J11, keyboard', {}, key(WORDS.keys));
  say('J11, keyboard: the line begins "E, held: Hold the recorder button until the timer ends (8.0 s)" and ends "(0.3 s)"', broken(k)[0].words === 'E, held: Hold the recorder button until the timer ends (8.0 s)'
    && broken(k).at(-1).words === 'E, held: Hold the recorder button until the timer ends (0.3 s)');
  run('J11, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']));
  const kept = run('J11, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${TIMER} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J11, keyboard, the hold kept: the kept line was shown', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + TIMER)));
  const bad = [null, undefined, NaN, 0, 1, 2, -1, '0', true, false, 0.5, Infinity, [0], {}, 'J11'], lines = {};
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R;
    const t = run(`J11, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    run(`J11, flashlight ${light}, trigger only, byHand says no and a handPart that says 0`, { words: 'headset', light, byHand: () => false, handPart: () => 0 }, key(T));
    const h = run(`J11, flashlight ${light}, by hand, no handPart`, hand(light), byHand);
    lines[light] = [broken(t)[0].words, broken(h)[0].words];
    run(`J11, flashlight ${light}, by hand, handPart says nothing (null)`, hand(light, { handPart: () => null }), byHand);
    const f = run(`J11, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 1, 2, -1, "0", true, false, 0.5 and others)`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), byHand);
    say(`J11, flashlight ${light}: every made-up answer was given`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J11'), { asked: f.calls.length });
    run(`J11, flashlight ${light}, by hand, a handPart that throws`, hand(light, { handPart: () => { throw new Error('no part'); } }), byHand);
    const q = run(`J11, flashlight ${light}, by hand, hand off for a second halfway and back`, hand(light), byHand, OFF), off = q.rows.filter((r) => r.what === 'off');
    say(`J11, flashlight ${light}: with the hand off the count and the words hold (4.0 s), and it is fixed one second later than an unbroken hold`, off.length === hz
      && off.every((r) => r.prog === S / 2 && r.words === `${TIMER} (4.0 s)`) && q.fixedAt === h.fixedAt + 1, { fixedAt: [h.fixedAt, q.fixedAt] });
  }
  say('J11, the trigger names the hand that does not hold the flashlight; by hand the words stand alone', lines.right[0] === 'Left trigger, held: Hold the recorder button until the timer ends (8.0 s)'
    && lines.left[0] === 'Right trigger, held: Hold the recorder button until the timer ends (8.0 s)' && lines.right[1] === 'Hold the recorder button until the timer ends (8.0 s)' && lines.left[1] === lines.right[1], lines);
  run('J11, keyboard table, a hand that fixes it', { byHand: () => true, handPart: () => 1 }, byHand);
  say('J11: an unbroken hold is fixed at the same second whatever the source and the words', new Set(fixed).size === 1 && fixed.length === 16 && fixed[0] > 25.5 + S - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  const ko = run('J11, keyboard, key up for a second halfway and back', {}, key(WORDS.keys), OFF), koff = ko.rows.filter((r) => r.what === 'off');
  say('J11, keyboard: with the key up the count and the words hold (4.0 s), and it is fixed one second later', koff.length === hz && koff.every((r) => r.prog === S / 2 && r.words === `E, held: ${TIMER} (4.0 s)`)
    && ko.fixedAt === k.fixedAt + 1, { fixedAt: [k.fixedAt, ko.fixedAt] });
  // why the words changed: a press of one second and a wait of twelve, as the map's words read, is never done; the timer stands
  for (const [name, src, want] of [['J11, keyboard, a second held and twelve waited', {}, key(WORDS.keys)], ['J11, by hand, a second held and twelve waited', hand('right'), byHand]]) {
    const v = night(name, src, WAIT, at), off = v.rows.filter((r) => r.what === 'off' || r.what === 'after');
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, last: v.rows.at(-1)?.words };
    say(`${name}: not fixed; one second of eight paid; the timer stands at 7.0 s for all 13 seconds`, v.broke === 'J11' && v.fixedAt < 0 && off.length === 13 * hz
      && off.every((r) => r.prog === 1 && !r.fixed && r.words === want({ left: S - 1 })), { fixedAt: v.fixedAt, last: v.rows.at(-1)?.words });
  }
  // the rules and the sound are as they were: the same counts of `fixing` that SOUNDS.md gives for a quiet fault of 8 s
  const h = k.rows.filter((r) => r.cues), e = h.findIndex((r) => r.cues.includes('fault fixed')), n = h.reduce((a, r) => a + r.cues.filter((c) => c.startsWith('fixing')).length, 0);
  say('J11, 8 s, quiet: 31 `fixing`, none loud, `fault fixed` alone in the step it is fixed in, `fault` every step it is broken', n === 31 && e > 0 && JSON.stringify(h[e].cues) === '["fault fixed"]'
    && h.every((r) => !r.cues.includes('fixing, loud')) && h.slice(0, e).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && h.slice(e).every((r) => !r.cues.includes('fault')), { fixing: n, stepsBroken: e });
}
// ---- R530: J3, the climate alarm in the Workshop, seed 30 (the guard waits in the Lobby until the rules break it, 34.5 s)
{
  const S = clim.secs, at = { seed: SEED3, job: clim, wait: [26.8, 39, 26.8, 37], stand: [clim.x, clim.y] }, HOLD = [['hold', S]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, mine = jobs.find((j) => j.code === 'J3');
  say('the map says of J3 what it said: five seconds, quiet, haze; the screens\' fix words of J3 are the map\'s', BACK === 'Hold the reset, then turn the dial back' && S === 5 && clim.loud === false && clim.makes === 'haze'
    && FIX_WORDS.J3 === undefined && fixWords('J3', BACK) === BACK && mine.fix === BACK && mine.secs === 5, { fix: BACK, secs: S });
  say('J3 in both headset tables: words for the second part only, no by-hand line, no full stop; nothing for any other answer; nothing in the keyboard\'s tables', [R, L].every((W) => byPartWords(W, 'J3', 1) === DIAL
    && byPartWords(W, 'J3', 0) === null && [null, undefined, NaN, 2, -1, '1', true, false, 1.5, 0.6, Infinity, [1], {}, 'J3'].every((p) => byPartWords(W, 'J3', p) === null) && W.byHand.J3 === undefined
    && [0, 0.59, 0.6, 0.99, 1].every((d) => byHandWords(W, 'J3', BACK, d) === BACK)) && byPartWords(WORDS.keys, 'J3', 1) === null && byPartWords(WORDS['keys, drag'], 'J3', 1) === null && !/[.]$/.test(DIAL));
  // the eleven other faults: what the screens said of each before R530, word for word, written out here and not read from the map
  const WAS = { J1: 'Open the panel and throw the big lever back up', J2: 'Lift the handset, listen, hang up', J4: 'Turn the wheel valve shut', J5: ALARM, J6: 'Key in the reset on the wall panel',
    J7: 'Swing the case door shut and turn the key', J8: 'Reach up, pull it shut, drop the latch', J9: 'Open the amp cupboard and pull the plug', J10: 'Hold silence, then reset', J11: TIMER, J12: 'Turn the tap off' };
  say('the other eleven faults: every one says what it said, with the map\'s seconds; the lines of J10, J2, J1 and J7 are as they were; J3\'s line answers for no other fault', Object.keys(WAS).length === 11
    && map.jobs.filter((m) => m.code !== 'J3').every((m) => { const j = jobs.find((q) => q.code === m.code); return WAS[m.code] === fixWords(m.code, m.fix) && j.fix === WAS[m.code] && j.secs === m.secs && !/dial/i.test(j.fix); })
    && [R, L].every((W) => byPartWords(W, 'J10', 1) === RESET && byPartWords(W, 'J10', 0) === null && byPartWords(W, 'J2', 0) === TILT && byPartWords(W, 'J2', 1) === null
      && JSON.stringify(W.byHand.J7) === JSON.stringify([null, 'Turn the key until the light is green']) && /^Lift the lever with your (left|right) hand$/.test(W.byHand.J1)
      && map.jobs.filter((m) => !['J3', 'J10', 'J8'].includes(m.code)).every((m) => byPartWords(W, m.code, 1) === null)));
  const fixed = [], gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  const asked = (v) => broken(v).every((r) => r.asked.length === 1 && r.asked[0].code === 'J3' && Math.abs(r.asked[0].done - (1 - r.left / S)) < 1e-12);
  // the countdown under a hold: from 5.0 s down by a quarter each step of the rules, 20 lines, the seconds still to pay
  const down = (v) => { const held = broken(v).filter((r) => r.use), lefts = [...new Set(held.map((r) => line(r)?.left))];
    return lefts.length === 4 * S && lefts[0] === S.toFixed(1) && lefts.at(-1) === '0.3' && held.every((r) => Number(line(r).left) === +r.left.toFixed(1)); };
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words,
      change: (() => { const r = rows.find((q) => line(q)?.text === DIAL); return r ? { step: r.step, paid: r.prog, words: r.words } : null; })() };
    say(`${name}: J3 broke at 34.5 s; every line is the one wanted, from 5.0 s to 0.3 s; gone at completion`, v.broke === 'J3' && v.brokeAt === 34.5 && v.fixedAt > 0 && rows.length > 0
      && rows.every((r) => r.words === want(r)) && rows[0].words === want({ left: S, prog: 0, asked: rows[0].asked }) && down(v) && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${BACK} (${r.left.toFixed(1)} s)`, map5 = (r) => FIX_BY_HAND(BACK, r.left), dial = (r) => FIX_BY_HAND(DIAL, r.left);
  const from = (share) => (r) => FIX_BY_HAND(1 - r.left / S >= share ? DIAL : BACK, r.left);          // the hand says the dial from this share of the work
  const sel = (share) => (c, d) => (c === 'J3' ? (d >= share ? 1 : 0) : null), hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J3', ...more });
  const k = run('J3, keyboard', {}, key(WORDS.keys));
  say('J3, keyboard: the line begins "E, held: Hold the reset, then turn the dial back (5.0 s)" and ends "(0.3 s)"; never the dial\'s words', broken(k)[0].words === 'E, held: Hold the reset, then turn the dial back (5.0 s)'
    && broken(k).at(-1).words === 'E, held: Hold the reset, then turn the dial back (0.3 s)' && k.rows.every((r) => !r.words.includes(DIAL)));
  run('J3, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']));
  const kept = run('J3, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${BACK} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J3, keyboard, the hold kept: the kept line was shown', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + BACK)));
  run('J3, keyboard table, a hand that fixes it and says the second part: the map\'s words (no line in that table)', { byHand: () => true, handPart: () => 1 }, map5);
  const bad = [null, undefined, NaN, 0, 2, -1, '1', true, false, 0.5, 1.5, Infinity, [1], {}, 'J3'], lines = {};
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R;
    const t = run(`J3, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    run(`J3, flashlight ${light}, trigger only, byHand says no and a handPart that says 1`, { words: 'headset', light, byHand: () => false, handPart: () => 1 }, key(T));
    // negative controls: no part said
    const h = run(`J3, flashlight ${light}, by hand, no handPart: the map's words`, hand(light), map5);
    run(`J3, flashlight ${light}, by hand, handPart says nothing (null): the map's words`, hand(light, { handPart: () => null }), map5);
    run(`J3, flashlight ${light}, by hand, handPart says the first part all the way (0, a part that did not change): the map's words`, hand(light, { handPart: () => 0 }), map5);
    run(`J3, flashlight ${light}, by hand, a handPart that throws: the map's words`, hand(light, { handPart: () => { throw new Error('no part'); } }), map5);
    run(`J3, flashlight ${light}, by hand, a handPart that says 1 of J10 and nothing of J3: the map's words`, hand(light, { handPart: (c) => (c === 'J10' ? 1 : null) }), map5);
    const f = run(`J3, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 2, -1, "1", true, false, 0.5, 1.5 and others): the map's words`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), map5);
    say(`J3, flashlight ${light}: every made-up answer was given`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J3'), { asked: f.calls.length });
    // the part said: the first part keeps the map's words, the second says the dial
    for (const share of [0.6, 0.5, 0.8]) {
      const v = run(`J3, flashlight ${light}, by hand, the dial due from ${share * S} s paid`, hand(light, { handPart: sel(share) }), from(share)), rows = broken(v), first = rows.find((r) => line(r).text === DIAL);
      say(`J3, flashlight ${light}, ${share * S} s: asked once in each body step with the share paid; the map's words down to ${(S - share * S + 0.25).toFixed(1)} s, then "${DIAL} (${(S - share * S).toFixed(1)} s)" down to 0.3 s`, asked(v)
        && first && first.prog === share * S && first.words === `${DIAL} (${(S - share * S).toFixed(1)} s)` && rows.filter((r) => r.prog < share * S).every((r) => line(r).text === BACK)
        && rows.filter((r) => r.prog >= share * S).every((r) => line(r).text === DIAL) && rows.at(-1).words === `${DIAL} (0.3 s)`, { change: first && { step: first.step, paid: first.prog, words: first.words } });
    }
    run(`J3, flashlight ${light}, by hand, handPart says the second part all the way`, hand(light, { handPart: () => 1 }), dial);
    lines[light] = [broken(t)[0].words, broken(h)[0].words];
    // let go and back: in the first part and in the second; the count, the words and the part hold
    const OFF1 = [['hold', 1], ['off', hz], ['hold', S]], OFF2 = [['hold', 3.5], ['off', hz], ['hold', S]];
    const q1 = run(`J3, flashlight ${light}, by hand, hand off for a second at 1 s paid and back`, hand(light, { handPart: sel(0.6) }), from(0.6), OFF1), o1 = q1.rows.filter((r) => r.what === 'off');
    const q2 = run(`J3, flashlight ${light}, by hand, hand off for a second at 3.5 s paid and back`, hand(light, { handPart: sel(0.6) }), from(0.6), OFF2), o2 = q2.rows.filter((r) => r.what === 'off');
    say(`J3, flashlight ${light}: hand off in the first part: "${BACK} (4.0 s)" stands; in the second: "${DIAL} (1.5 s)" stands; each fixed one second later than an unbroken hold`, o1.length === hz && o2.length === hz
      && o1.every((r) => r.prog === 1 && r.words === `${BACK} (4.0 s)`) && o2.every((r) => r.prog === 3.5 && r.words === `${DIAL} (1.5 s)`) && q1.fixedAt === h.fixedAt + 1 && q2.fixedAt === h.fixedAt + 1, { fixedAt: [h.fixedAt, q1.fixedAt, q2.fixedAt] });
    // stale: a hand that goes back to the first part after the second (asked anew each step, nothing kept), and one that still says 1 once fixed
    const back = run(`J3, flashlight ${light}, by hand, the hand says the dial from 3 s to 4 s paid and the reset again after`, hand(light, { handPart: (c, d) => (c === 'J3' && d >= 0.6 && d < 0.8 ? 1 : 0) }),
      (r) => FIX_BY_HAND(r.prog >= 3 && r.prog < 4 ? DIAL : BACK, r.left));
    say(`J3, flashlight ${light}: nothing of an earlier answer is kept, and nothing is asked or said once it is fixed`, broken(back).some((r) => line(r).text === DIAL) && broken(back).at(-1).words === `${BACK} (0.3 s)` && gone(back));
  }
  say('J3, the trigger names the hand that does not hold the flashlight; by hand the words stand alone', lines.right[0] === 'Left trigger, held: Hold the reset, then turn the dial back (5.0 s)'
    && lines.left[0] === 'Right trigger, held: Hold the reset, then turn the dial back (5.0 s)' && lines.right[1] === 'Hold the reset, then turn the dial back (5.0 s)' && lines.left[1] === lines.right[1], lines);
  say('J3: an unbroken hold is fixed at the same second whatever the source, the part said and the words', new Set(fixed).size === 1 && fixed.length === 30 && fixed[0] > 34.5 + S - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  // the rules and the sound are as they were: the counts of `fixing` that SOUNDS.md gives for a quiet fault of 5 s
  const h = k.rows.filter((r) => r.cues), e = h.findIndex((r) => r.cues.includes('fault fixed')), n = h.reduce((a, r) => a + r.cues.filter((c) => c.startsWith('fixing')).length, 0);
  say('J3, 5 s, quiet: 19 `fixing`, none loud, `fault fixed` alone in the step it is fixed in, `fault` every step it is broken', n === 4 * S - 1 && e > 0 && JSON.stringify(h[e].cues) === '["fault fixed"]'
    && h.every((r) => !r.cues.includes('fixing, loud')) && h.slice(0, e).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && h.slice(e).every((r) => !r.cues.includes('fault')), { fixing: n, stepsBroken: e });
}
// ---- R532: J8, the window in Paintings, seed 18 (the guard waits in the Lobby until the rules break it, 39.5 s)
{
  const S = win.secs, at = { seed: SEED8, job: win, wait: [26.8, 39, 26.8, 37], stand: [win.x, win.y] }, HOLD = [['hold', S]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, mine = jobs.find((j) => j.code === 'J8');
  say('the map says of J8 what it said: three seconds, quiet, sound; the screens\' fix words of J8 are the map\'s', SHUT === 'Reach up, pull it shut, drop the latch' && S === 3 && win.loud === false && win.makes === 'sound'
    && FIX_WORDS.J8 === undefined && fixWords('J8', SHUT) === SHUT && mine.fix === SHUT && mine.secs === 3, { fix: SHUT, secs: S });
  say('J8 in both headset tables: words for the second part only, the exact words, no by-hand line, no full stop; nothing for any other answer; nothing in the keyboard\'s tables', LATCH === 'Turn the latch until the light is green'
    && [R, L].every((W) => byPartWords(W, 'J8', 1) === LATCH && JSON.stringify(W.byPart.J8) === JSON.stringify([null, LATCH])
    && byPartWords(W, 'J8', 0) === null && [null, undefined, NaN, 2, -1, '1', true, false, 1.5, 0.6, Infinity, [1], {}, 'J8'].every((p) => byPartWords(W, 'J8', p) === null) && W.byHand.J8 === undefined
    && [0, 0.66, 0.67, 0.99, 1].every((d) => byHandWords(W, 'J8', SHUT, d) === SHUT)) && byPartWords(WORDS.keys, 'J8', 1) === null && byPartWords(WORDS['keys, drag'], 'J8', 1) === null && !/[.]$/.test(LATCH));
  // the eleven other faults: what the screens said of each before R532, word for word, written out here and not read from the map
  const WAS = { J1: 'Open the panel and throw the big lever back up', J2: 'Lift the handset, listen, hang up', J3: 'Hold the reset, then turn the dial back', J4: 'Turn the wheel valve shut', J5: ALARM,
    J6: 'Key in the reset on the wall panel', J7: 'Swing the case door shut and turn the key', J9: 'Open the amp cupboard and pull the plug', J10: 'Hold silence, then reset', J11: TIMER, J12: 'Turn the tap off' };
  say('the other eleven faults: every one says what it said, with the map\'s seconds; the lines of J10, J2, J3, J1 and J7 are as they were; J8\'s line answers for no other fault', Object.keys(WAS).length === 11
    && map.jobs.filter((m) => m.code !== 'J8').every((m) => { const j = jobs.find((q) => q.code === m.code); return WAS[m.code] === fixWords(m.code, m.fix) && j.fix === WAS[m.code] && j.secs === m.secs && !/latch until/i.test(j.fix); })
    && [R, L].every((W) => byPartWords(W, 'J10', 1) === RESET && byPartWords(W, 'J10', 0) === null && byPartWords(W, 'J2', 0) === TILT && byPartWords(W, 'J2', 1) === null
      && byPartWords(W, 'J3', 1) === DIAL && byPartWords(W, 'J3', 0) === null
      && JSON.stringify(W.byHand.J7) === JSON.stringify([null, 'Turn the key until the light is green']) && /^Lift the lever with your (left|right) hand$/.test(W.byHand.J1)
      && map.jobs.filter((m) => !['J3', 'J10', 'J8'].includes(m.code)).every((m) => byPartWords(W, m.code, 1) === null)));
  const fixed = [], gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  const asked = (v) => broken(v).every((r) => r.asked.length === 1 && r.asked[0].code === 'J8' && Math.abs(r.asked[0].done - (1 - r.left / S)) < 1e-12);
  // the countdown under a hold: from 3.0 s down by a quarter each step of the rules, 12 lines, the seconds still to pay
  const down = (v) => { const held = broken(v).filter((r) => r.use), lefts = [...new Set(held.map((r) => line(r)?.left))];
    return lefts.length === 4 * S && lefts[0] === S.toFixed(1) && lefts.at(-1) === '0.3' && held.every((r) => Number(line(r).left) === +r.left.toFixed(1)); };
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words,
      change: (() => { const r = rows.find((q) => line(q)?.text === LATCH); return r ? { step: r.step, paid: r.prog, words: r.words } : null; })() };
    say(`${name}: J8 broke at 39.5 s; every line is the one wanted, from 3.0 s to 0.3 s; gone at completion`, v.broke === 'J8' && v.brokeAt === 39.5 && v.fixedAt > 0 && rows.length > 0
      && rows.every((r) => r.words === want(r)) && rows[0].words === want({ left: S, prog: 0, asked: rows[0].asked }) && down(v) && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${SHUT} (${r.left.toFixed(1)} s)`, map3 = (r) => FIX_BY_HAND(SHUT, r.left), latch = (r) => FIX_BY_HAND(LATCH, r.left);
  const from = (paid) => (r) => FIX_BY_HAND(r.prog >= paid ? LATCH : SHUT, r.left);          // the hand says the latch from this many seconds paid
  const sel = (paid) => (c, d) => (c === 'J8' ? (d * S >= paid - 1e-9 ? 1 : 0) : null), hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J8', ...more });
  const k = run('J8, keyboard', {}, key(WORDS.keys));
  say('J8, keyboard: the line begins "E, held: Reach up, pull it shut, drop the latch (3.0 s)" and ends "(0.3 s)"; never the latch\'s own words', broken(k)[0].words === 'E, held: Reach up, pull it shut, drop the latch (3.0 s)'
    && broken(k).at(-1).words === 'E, held: Reach up, pull it shut, drop the latch (0.3 s)' && k.rows.every((r) => !r.words.includes(LATCH)));
  run('J8, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']));
  const kept = run('J8, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${SHUT} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J8, keyboard, the hold kept: the kept line was shown', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + SHUT)));
  run('J8, keyboard table, a hand that fixes it and says the second part: the map\'s words (no line in that table)', { byHand: () => true, handPart: () => 1 }, map3);
  const bad = [null, undefined, NaN, 0, 2, -1, '1', true, false, 0.5, 1.5, Infinity, [1], {}, 'J8'], lines = {};
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R;
    const t = run(`J8, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    run(`J8, flashlight ${light}, trigger only, byHand says no and a handPart that says 1`, { words: 'headset', light, byHand: () => false, handPart: () => 1 }, key(T));
    // negative controls: no part said (the plain rail and latch that stand in say null, as the VR owner states)
    const h = run(`J8, flashlight ${light}, by hand, no handPart: the map's words`, hand(light), map3);
    run(`J8, flashlight ${light}, by hand, handPart says nothing (null, the two slides that stand in): the map's words`, hand(light, { handPart: () => null }), map3);
    run(`J8, flashlight ${light}, by hand, handPart says the first part all the way (0, a part that did not change): the map's words`, hand(light, { handPart: () => 0 }), map3);
    run(`J8, flashlight ${light}, by hand, a handPart that throws: the map's words`, hand(light, { handPart: () => { throw new Error('no part'); } }), map3);
    run(`J8, flashlight ${light}, by hand, a handPart that says 1 of J3 and of J10 and nothing of J8: the map's words`, hand(light, { handPart: (c) => (c === 'J10' || c === 'J3' ? 1 : null) }), map3);
    const f = run(`J8, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 2, -1, "1", true, false, 0.5, 1.5 and others): the map's words`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), map3);
    say(`J8, flashlight ${light}: every made-up answer was given`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J8'), { asked: f.calls.length });
    // the part said: the first part keeps the map's words, the second says the latch (2 s is the room's own share; 1.5 and 2.5 are other shares)
    for (const paid of [2, 1.5, 2.5]) {
      const v = run(`J8, flashlight ${light}, by hand, the latch due from ${paid} s paid`, hand(light, { handPart: sel(paid) }), from(paid)), rows = broken(v), first = rows.find((r) => line(r).text === LATCH);
      say(`J8, flashlight ${light}, ${paid} s: asked once in each body step with the share paid; the map's words down to ${(S - paid + 0.25).toFixed(1)} s, then "${LATCH} (${(S - paid).toFixed(1)} s)" down to 0.3 s`, asked(v)
        && first && first.prog === paid && first.words === `${LATCH} (${(S - paid).toFixed(1)} s)` && rows.filter((r) => r.prog < paid).every((r) => line(r).text === SHUT)
        && rows.filter((r) => r.prog >= paid).every((r) => line(r).text === LATCH) && rows.at(-1).words === `${LATCH} (0.3 s)`, { change: first && { step: first.step, paid: first.prog, words: first.words } });
    }
    run(`J8, flashlight ${light}, by hand, handPart says the second part all the way`, hand(light, { handPart: () => 1 }), latch);
    lines[light] = [broken(t)[0].words, broken(h)[0].words];
    // let go and back: in the first part and in the second; the count, the words and the part hold
    const OFF1 = [['hold', 1], ['off', hz], ['hold', S]], OFF2 = [['hold', 2.5], ['off', hz], ['hold', S]];
    const q1 = run(`J8, flashlight ${light}, by hand, hand off for a second at 1 s paid and back`, hand(light, { handPart: sel(2) }), from(2), OFF1), o1 = q1.rows.filter((r) => r.what === 'off');
    const q2 = run(`J8, flashlight ${light}, by hand, hand off for a second at 2.5 s paid and back`, hand(light, { handPart: sel(2) }), from(2), OFF2), o2 = q2.rows.filter((r) => r.what === 'off');
    say(`J8, flashlight ${light}: hand off in the first part: "${SHUT} (2.0 s)" stands; in the second: "${LATCH} (0.5 s)" stands; each fixed one second later than an unbroken hold`, o1.length === hz && o2.length === hz
      && o1.every((r) => r.prog === 1 && r.words === `${SHUT} (2.0 s)`) && o2.every((r) => r.prog === 2.5 && r.words === `${LATCH} (0.5 s)`) && q1.fixedAt === h.fixedAt + 1 && q2.fixedAt === h.fixedAt + 1, { fixedAt: [h.fixedAt, q1.fixedAt, q2.fixedAt] });
    // stale: a hand that goes back to the first part after the second (asked anew each step, nothing kept), and one that still says 1 once fixed
    const back = run(`J8, flashlight ${light}, by hand, the hand says the latch from 2 s to 2.5 s paid and the leaf again after`, hand(light, { handPart: (c, d) => (c === 'J8' && d * S >= 2 - 1e-9 && d * S < 2.5 - 1e-9 ? 1 : 0) }),
      (r) => FIX_BY_HAND(r.prog >= 2 && r.prog < 2.5 ? LATCH : SHUT, r.left));
    say(`J8, flashlight ${light}: nothing of an earlier answer is kept, and nothing is asked or said once it is fixed`, broken(back).some((r) => line(r).text === LATCH) && broken(back).at(-1).words === `${SHUT} (0.3 s)` && gone(back));
  }
  say('J8, the trigger names the hand that does not hold the flashlight; by hand the words stand alone', lines.right[0] === 'Left trigger, held: Reach up, pull it shut, drop the latch (3.0 s)'
    && lines.left[0] === 'Right trigger, held: Reach up, pull it shut, drop the latch (3.0 s)' && lines.right[1] === 'Reach up, pull it shut, drop the latch (3.0 s)' && lines.left[1] === lines.right[1], lines);
  say('J8: an unbroken hold is fixed at the same second whatever the source, the part said and the words', new Set(fixed).size === 1 && fixed.length === 30 && fixed[0] > 39.5 + S - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  // the rules and the sound are as they were: the counts of `fixing` that SOUNDS.md gives for a quiet fault of 3 s
  const h = k.rows.filter((r) => r.cues), e = h.findIndex((r) => r.cues.includes('fault fixed')), n = h.reduce((a, r) => a + r.cues.filter((c) => c.startsWith('fixing')).length, 0);
  say('J8, 3 s, quiet: 11 `fixing`, none loud, `fault fixed` alone in the step it is fixed in, `fault` every step it is broken', n === 4 * S - 1 && e > 0 && JSON.stringify(h[e].cues) === '["fault fixed"]'
    && h.every((r) => !r.cues.includes('fixing, loud')) && h.slice(0, e).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && h.slice(e).every((r) => !r.cues.includes('fault')), { fixing: n, stepsBroken: e });
}
// ---- R537: J9, the amp cupboard in the Sculpture court, seed 33 (the guard waits in the Lobby until the rules break it, 33 s)
{
  const S = amp.secs, HALF = S / 2, at = { seed: SEED9, job: amp, wait: [26.8, 39, 26.8, 37], stand: [amp.x, amp.y] }, HOLD = [['hold', S]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, mine = jobs.find((j) => j.code === 'J9');
  say('the map says of J9 what it said: two seconds; the screens\' fix words of J9 are the map\'s', OPEN === 'Open the amp cupboard and pull the plug' && S === 2
    && FIX_WORDS.J9 === undefined && fixWords('J9', OPEN) === OPEN && mine.fix === OPEN && mine.secs === 2, { fix: OPEN, secs: S, loud: amp.loud });
  say('J9 in both headset tables: words for the second half only, the exact words, no full stop, no by-part line; the first half and no share given keep the map\'s; nothing in the keyboard\'s tables or in none',
    PLUG === 'Take the plug and pull it straight out' && !/[.]$/.test(PLUG)
    && [R, L].every((W) => JSON.stringify(W.byHand.J9) === JSON.stringify([null, PLUG]) && W.byPart.J9 === undefined && [0, 1, 2, null, undefined].every((p) => byPartWords(W, 'J9', p) === null)
      && [0, 0.125, 0.25, 0.375, 0.49, 0.4999].every((d) => byHandWords(W, 'J9', OPEN, d) === OPEN) && byHandWords(W, 'J9', OPEN) === OPEN
      && [0.5, 0.625, 0.75, 0.875, 0.99, 1].every((d) => byHandWords(W, 'J9', OPEN, d) === PLUG))
    && [WORDS.keys, WORDS['keys, drag'], null, {}, { byHand: {} }].every((W) => [0, 0.5, 1].every((d) => byHandWords(W, 'J9', OPEN, d) === OPEN)));
  const WAS = { J1: 'Open the panel and throw the big lever back up', J2: 'Lift the handset, listen, hang up', J3: 'Hold the reset, then turn the dial back', J4: 'Turn the wheel valve shut', J5: ALARM, J6: 'Key in the reset on the wall panel',
    J7: 'Swing the case door shut and turn the key', J8: 'Reach up, pull it shut, drop the latch', J10: 'Hold silence, then reset', J11: TIMER, J12: 'Turn the tap off' };
  const KEY7 = 'Turn the key until the light is green';
  say('the other eleven faults: every one says what it said, with the map\'s seconds; by hand each says at every share what it said (J1 the lever, J7 the key from the half, (R612) J6 the ringed key of its quarter, the rest the fix words); the by-part lines are as they were', Object.keys(WAS).length === 11
    && map.jobs.filter((m) => m.code !== 'J9').every((m) => { const j = jobs.find((q) => q.code === m.code); return WAS[m.code] === fixWords(m.code, m.fix) && j.fix === WAS[m.code] && j.secs === m.secs && !/plug/i.test(j.fix); })
    && [[R, 'left'], [L, 'right']].every(([W, h]) => map.jobs.filter((m) => m.code !== 'J9').every((m) => [0, 0.25, 0.49, 0.5, 0.75, 1].every((d) => byHandWords(W, m.code, WAS[m.code], d)
      === (m.code === 'J1' ? `Lift the lever with your ${h} hand` : m.code === 'J7' && d >= 0.5 ? KEY7 : m.code === 'J6' ? RING[Math.min(3, Math.floor(d * 4))] : WAS[m.code])))
      && JSON.stringify(W.byPart) === JSON.stringify({ J10: [null, RESET], J2: [TILT], J3: [null, DIAL], J8: [null, LATCH] })));
  const fixed = [], gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  // the countdown under a hold: from 2.0 s down by a quarter each step of the rules, 8 lines, the seconds still to pay
  const down = (v) => { const held = broken(v).filter((r) => r.use), lefts = [...new Set(held.map((r) => line(r)?.left))];
    return lefts.length === 4 * S && lefts[0] === S.toFixed(1) && lefts.at(-1) === '0.3' && held.every((r) => Number(line(r).left) === +r.left.toFixed(1)); };
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words,
      change: (() => { const r = rows.find((q) => line(q)?.text === PLUG); return r ? { step: r.step, paid: r.prog, words: r.words } : null; })() };
    say(`${name}: J9 broke at 33 s; every line is the one wanted, from 2.0 s to 0.3 s; gone at completion`, v.broke === 'J9' && v.brokeAt === 33 && v.fixedAt > 0 && rows.length > 0
      && rows.every((r) => r.words === want(r)) && rows[0].words === want({ left: S, prog: 0, asked: rows[0].asked }) && down(v) && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt, change: out[name].change });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${OPEN} (${r.left.toFixed(1)} s)`, map2 = (r) => FIX_BY_HAND(OPEN, r.left);
  const half = (r) => FIX_BY_HAND(r.prog >= HALF ? PLUG : OPEN, r.left);          // the plug's words from the half of the work paid
  const hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J9', ...more });
  const never = (v) => broken(v).length > 0 && broken(v).every((r) => !/Take the plug/.test(r.words));
  const k = run('J9, keyboard', {}, key(WORDS.keys));
  say('J9, keyboard: the line begins "E, held: Open the amp cupboard and pull the plug (2.0 s)" and ends "(0.3 s)"; never the plug\'s own words', broken(k)[0].words === 'E, held: Open the amp cupboard and pull the plug (2.0 s)'
    && broken(k).at(-1).words === 'E, held: Open the amp cupboard and pull the plug (0.3 s)' && never(k));
  say('J9, keyboard, mouse drag: never the plug\'s own words', never(run('J9, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']))));
  const kept = run('J9, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${OPEN} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J9, keyboard, the hold kept: the kept line was shown, never the plug\'s own words', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + OPEN)) && never(kept));
  // the negative: the same hand and no line for J9 in the table (the keyboard's; the headset's as it was before R537): the map's words to the end
  say('J9, a table without the line (the keyboard\'s) and a hand that fixes it: the map\'s words to the end', never(run('J9, keyboard table, a hand that fixes it', { byHand: () => true }, map2)));
  const bad = [null, undefined, NaN, 0, 1, 2, -1, '1', true, false, 0.5, 1.5, Infinity, [1], {}, 'J9'], lines = {};
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R, before = { ...T, byHand: { J1: T.byHand.J1, J7: T.byHand.J7 } };
    const t = run(`J9, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    const u = run(`J9, flashlight ${light}, trigger only, byHand says no and a handPart that says 1`, { words: 'headset', light, byHand: () => false, handPart: () => 1 }, key(T));
    say(`J9, flashlight ${light}, the trigger: never the plug's own words, the hand never asked for a part`, never(t) && never(u) && t.calls.length === 0 && u.calls.length === 0);
    say(`J9, flashlight ${light}, by hand, the table as it was before R537 (J1 and J7 alone): the map's words to the end`, never(run(`J9, flashlight ${light}, by hand, the table before R537`, hand(light, { words: before }), map2)));
    // the positive: the door's second in the map's words, the plug's second in its own
    const h = run(`J9, flashlight ${light}, by hand, no handPart`, hand(light), half), rows = broken(h), first = rows.find((r) => line(r).text === PLUG);
    say(`J9, flashlight ${light}, by hand: the map's words from 2.0 s down to 1.3 s, then "${PLUG} (1.0 s)" at 1 s paid, down to 0.3 s; four counts of each`, !!first && first.prog === HALF && first.words === `${PLUG} (1.0 s)`
      && rows.filter((r) => r.prog < HALF).every((r) => line(r).text === OPEN) && rows.filter((r) => r.prog >= HALF).every((r) => line(r).text === PLUG) && rows[0].words === `${OPEN} (2.0 s)` && rows.at(-1).words === `${PLUG} (0.3 s)`
      && new Set(rows.filter((r) => r.prog < HALF).map((r) => r.prog)).size === 4 && new Set(rows.filter((r) => r.prog >= HALF).map((r) => r.prog)).size === 4
      && rows.filter((r) => r.prog < HALF).at(-1).words === `${OPEN} (1.3 s)`, { change: first && { step: first.step, paid: first.prog, at: +(first.step / hz).toFixed(4), words: first.words }, fixedAt: h.fixedAt });
    // what the headset's hand says of J9 is nothing (src/xr/fix.js, handPart; tools/xrpart.mjs): the same lines; and whatever a hand may say, J9 has no by-part line
    run(`J9, flashlight ${light}, by hand, handPart says nothing (null, as the headset's does)`, hand(light, { handPart: () => null }), half);
    run(`J9, flashlight ${light}, by hand, a handPart that throws`, hand(light, { handPart: () => { throw new Error('no part'); } }), half);
    run(`J9, flashlight ${light}, by hand, handPart says the first part all the way (0)`, hand(light, { handPart: () => 0 }), half);
    run(`J9, flashlight ${light}, by hand, handPart says the second part all the way (1)`, hand(light, { handPart: () => 1 }), half);
    const f = run(`J9, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 1, 2, -1, "1", true, false, 0.5, 1.5 and others)`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), half);
    say(`J9, flashlight ${light}: every made-up answer was given, each with the share paid`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J9')
      && broken(f).every((r) => r.asked.length === 1 && Math.abs(r.asked[0].done - (1 - r.left / S)) < 1e-12), { asked: f.calls.length });
    lines[light] = [broken(t)[0].words, rows[0].words, first?.words];
    // let go and back: in the door's second and in the plug's; the count and the words hold
    const OFF1 = [['hold', 0.5], ['off', hz], ['hold', S]], OFF2 = [['hold', 1.5], ['off', hz], ['hold', S]], OFF3 = [['hold', 1], ['off', hz], ['hold', S]];
    const q1 = run(`J9, flashlight ${light}, by hand, hand off for a second at 0.5 s paid and back`, hand(light), half, OFF1), o1 = q1.rows.filter((r) => r.what === 'off');
    const q2 = run(`J9, flashlight ${light}, by hand, hand off for a second at 1.5 s paid and back`, hand(light), half, OFF2), o2 = q2.rows.filter((r) => r.what === 'off');
    const q3 = run(`J9, flashlight ${light}, by hand, hand off for a second at 1 s paid (the door open, the plug not yet taken) and back`, hand(light), half, OFF3), o3 = q3.rows.filter((r) => r.what === 'off');
    say(`J9, flashlight ${light}: hand off in the door's second: "${OPEN} (1.5 s)" stands; with the door open: "${PLUG} (1.0 s)" stands; in the plug's: "${PLUG} (0.5 s)" stands; each fixed one second later than an unbroken hold`,
      o1.length === hz && o2.length === hz && o3.length === hz && o1.every((r) => r.prog === 0.5 && r.words === `${OPEN} (1.5 s)`) && o3.every((r) => r.prog === 1 && r.words === `${PLUG} (1.0 s)`)
      && o2.every((r) => r.prog === 1.5 && r.words === `${PLUG} (0.5 s)`) && [q1, q2, q3].every((q) => q.fixedAt === h.fixedAt + 1), { fixedAt: [h.fixedAt, q1.fixedAt, q2.fixedAt, q3.fixedAt] });
  }
  say('J9, the trigger names the hand that does not hold the flashlight; by hand the words stand alone and are the same for both hands', lines.right[0] === 'Left trigger, held: Open the amp cupboard and pull the plug (2.0 s)'
    && lines.left[0] === 'Right trigger, held: Open the amp cupboard and pull the plug (2.0 s)' && lines.right[1] === 'Open the amp cupboard and pull the plug (2.0 s)' && lines.left[1] === lines.right[1]
    && lines.right[2] === 'Take the plug and pull it straight out (1.0 s)' && lines.left[2] === lines.right[2], lines);
  say('J9: an unbroken hold is fixed at the same second whatever the source, the part said and the words', new Set(fixed).size === 1 && fixed.length === 22 && fixed[0] > 33 + S - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  // the rules and the sound are as they were: the counts of `fixing` that SOUNDS.md gives for a fault of 2 s
  const hh = k.rows.filter((r) => r.cues), e = hh.findIndex((r) => r.cues.includes('fault fixed')), n = hh.reduce((a, r) => a + r.cues.filter((c) => c.startsWith('fixing')).length, 0);
  say('J9, 2 s: 7 `fixing`, loud or quiet as the map has it, `fault fixed` alone in the step it is fixed in, `fault` every step it is broken', n === 4 * S - 1 && e > 0 && JSON.stringify(hh[e].cues) === '["fault fixed"]'
    && hh.every((r) => !r.cues.includes(amp.loud ? 'fixing, quiet' : 'fixing, loud')) && hh.slice(0, e).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && hh.slice(e).every((r) => !r.cues.includes('fault')), { fixing: n, stepsBroken: e, loud: amp.loud });
}
// ---- R612: J6, the wall panel in the Armour hall, seed 9 (the guard waits in the Lobby until the rules break it, 26.5 s)
{
  const S = pad.secs, Q = S / 4, at = { seed: SEED6, job: pad, wait: [26.8, 39, 26.8, 37], stand: [pad.x, pad.y] }, HOLD = [['hold', S]];
  const jobs = makeBody({ nav, sight, rules, map, free }).jobs, mine = jobs.find((j) => j.code === 'J6');
  say('the map says of J6 what it said: four seconds, quiet; the screens\' fix words of J6 are the map\'s', KEYIN === 'Key in the reset on the wall panel' && S === 4 && pad.loud === false
    && FIX_WORDS.J6 === undefined && fixWords('J6', KEYIN) === KEYIN && mine.fix === KEYIN && mine.secs === 4, { fix: KEYIN, secs: S, loud: pad.loud });
  say('J6 in both headset tables: four lines, one for each quarter of the work paid, the exact words, no full stop, no key\'s name to type, no by-part line; no share given says the first; a share that is no number or under 0 keeps the map\'s; nothing in the keyboard\'s tables or in none',
    RING.length === 4 && RING.every((w, i) => w === `Hold the ringed key: ${i + 1} of 4` && !/[.]$/.test(w) && !/type|press|enter|digit|\b[59]\b/i.test(w))
    && [R, L].every((W) => JSON.stringify(W.byHand.J6) === JSON.stringify(RING) && W.byPart.J6 === undefined && [0, 1, 2, 3, 4, null, undefined].every((p) => byPartWords(W, 'J6', p) === null)
      && Array.from({ length: 17 }, (_, k) => k).every((k) => byHandWords(W, 'J6', KEYIN, k / 16) === RING[Math.min(3, k >> 2)])
      && [[0.01, 0], [0.2499, 0], [0.25, 1], [0.2501, 1], [0.4999, 1], [0.5, 2], [0.5001, 2], [0.7499, 2], [0.75, 3], [0.7501, 3], [0.9999, 3], [1, 3]].every(([d, i]) => byHandWords(W, 'J6', KEYIN, d) === RING[i])
      && byHandWords(W, 'J6', KEYIN) === RING[0] && byHandWords(W, 'J6', KEYIN, undefined) === RING[0] && [NaN, -0.01, -1].every((d) => byHandWords(W, 'J6', KEYIN, d) === KEYIN))
    && [WORDS.keys, WORDS['keys, drag'], null, {}, { byHand: {} }].every((W) => [0, 0.25, 0.5, 0.75, 1].every((d) => byHandWords(W, 'J6', KEYIN, d) === KEYIN)));
  const WAS = { J1: 'Open the panel and throw the big lever back up', J2: 'Lift the handset, listen, hang up', J3: 'Hold the reset, then turn the dial back', J4: 'Turn the wheel valve shut', J5: ALARM,
    J7: 'Swing the case door shut and turn the key', J8: 'Reach up, pull it shut, drop the latch', J9: 'Open the amp cupboard and pull the plug', J10: 'Hold silence, then reset', J11: TIMER, J12: 'Turn the tap off' };
  const KEY7 = 'Turn the key until the light is green';
  say('the other eleven faults: every one says what it said, with the map\'s seconds, none of a ringed key; by hand each says at every share what it said (J1 the lever, J7 the key and J9 the plug from the half, the rest the fix words); the by-part lines are as they were', Object.keys(WAS).length === 11
    && map.jobs.filter((m) => m.code !== 'J6').every((m) => { const j = jobs.find((q) => q.code === m.code); return WAS[m.code] === fixWords(m.code, m.fix) && j.fix === WAS[m.code] && j.secs === m.secs && !/ringed/i.test(j.fix); })
    && [[R, 'left'], [L, 'right']].every(([W, h]) => map.jobs.filter((m) => m.code !== 'J6').every((m) => [0, 0.25, 0.49, 0.5, 0.75, 1].every((d) => byHandWords(W, m.code, WAS[m.code], d)
      === (m.code === 'J1' ? `Lift the lever with your ${h} hand` : m.code === 'J7' && d >= 0.5 ? KEY7 : m.code === 'J9' && d >= 0.5 ? PLUG : WAS[m.code])))
      && Object.keys(W.byHand).join() === 'J1,J7,J9,J6' && JSON.stringify(W.byPart) === JSON.stringify({ J10: [null, RESET], J2: [TILT], J3: [null, DIAL], J8: [null, LATCH] })));
  const fixed = [], gone = (v) => v.after.length === hz && v.after.every((r) => r.fixed && r.words === '' && r.asked.length === 0) && v.rows.every((r) => !r.fixed || r.words === '');
  // the countdown under a hold: from 4.0 s down by a quarter each step of the rules, 16 lines, the seconds still to pay
  const LEFT = ['4.0', '3.8', '3.5', '3.3', '3.0', '2.8', '2.5', '2.3', '2.0', '1.8', '1.5', '1.3', '1.0', '0.8', '0.5', '0.3'];
  const down = (v) => { const held = broken(v).filter((r) => r.use), lefts = [...new Set(held.map((r) => line(r)?.left))];
    return JSON.stringify(lefts) === JSON.stringify(LEFT) && held.every((r) => Number(line(r).left) === +r.left.toFixed(1)); };
  const run = (name, src, want, plan = HOLD, more = {}) => {
    const v = night(name, src, plan, { ...at, ...more }), rows = broken(v);
    out[name] = { broke: v.broke, brokeAt: v.brokeAt, fixedAt: v.fixedAt, steps: v.rows.length, asked: v.calls.length, first: rows[0]?.words, last: rows.at(-1)?.words,
      change: RING.slice(1).map((w) => { const r = rows.find((q) => line(q)?.text === w); return r ? { step: r.step, paid: r.prog, words: r.words } : null; }) };
    say(`${name}: J6 broke at 26.5 s; every line is the one wanted, the sixteen counts from 4.0 s to 0.3 s; gone at completion`, v.broke === 'J6' && v.brokeAt === 26.5 && v.fixedAt > 0 && rows.length > 0
      && rows.every((r) => r.words === want(r)) && rows[0].words === want({ left: S, prog: 0, asked: rows[0].asked }) && down(v) && gone(v), { first: rows[0]?.words, last: rows.at(-1)?.words, fixedAt: v.fixedAt });
    if (plan === HOLD) fixed.push(v.fixedAt);
    return v;
  };
  const key = (W) => (r) => `${W.hold}: ${KEYIN} (${r.left.toFixed(1)} s)`, map2 = (r) => FIX_BY_HAND(KEYIN, r.left);
  const ring = (r) => FIX_BY_HAND(RING[Math.min(3, Math.floor(r.prog / Q))], r.left);    // the key of the quarter the work paid is in
  const hand = (light, more = {}) => ({ words: 'headset', light, byHand: (c) => c === 'J6', ...more });
  const never = (v) => broken(v).length > 0 && broken(v).every((r) => !/ringed| of 4/.test(r.words) && r.words.includes(KEYIN));
  const k = run('J6, keyboard', {}, key(WORDS.keys));
  say('J6, keyboard: the line begins "E, held: Key in the reset on the wall panel (4.0 s)" and ends "(0.3 s)"; never the ringed key\'s words', broken(k)[0].words === 'E, held: Key in the reset on the wall panel (4.0 s)'
    && broken(k).at(-1).words === 'E, held: Key in the reset on the wall panel (0.3 s)' && never(k));
  say('J6, keyboard, mouse drag: never the ringed key\'s words', never(run('J6, keyboard, mouse drag', { words: 'keys, drag' }, key(WORDS['keys, drag']))));
  const kept = run('J6, keyboard, the hold kept', {}, (r) => (r.use ? `${WORDS.keys.keep}: ${KEYIN} (${r.left.toFixed(1)} s)` : key(WORDS.keys)(r)), HOLD, { keep: true });
  say('J6, keyboard, the hold kept: the kept line was shown, never the ringed key\'s words', broken(kept).some((r) => r.words.startsWith(WORDS.keys.keep + ': ' + KEYIN)) && never(kept));
  // the negative: the same hand and no line for J6 in the table (the keyboard's; the headset's as it was before R612): the map's words to the end
  say('J6, a table without the line (the keyboard\'s) and a hand that fixes it: the map\'s words to the end', never(run('J6, keyboard table, a hand that fixes it', { byHand: () => true }, map2)));
  const bad = [null, undefined, NaN, 0, 1, 2, 3, 4, -1, '1', true, false, 0.5, 1.5, Infinity, [1], {}, 'J6'], lines = {};
  for (const light of ['right', 'left']) {
    const T = light === 'left' ? L : R, before = { ...T, byHand: { J1: T.byHand.J1, J7: T.byHand.J7, J9: T.byHand.J9 } };
    const t = run(`J6, flashlight ${light}, trigger only`, { words: 'headset', light }, key(T));
    const u = run(`J6, flashlight ${light}, trigger only, byHand says no and a handPart that says 1`, { words: 'headset', light, byHand: () => false, handPart: () => 1 }, key(T));
    say(`J6, flashlight ${light}, the trigger: never the ringed key's words, the hand never asked for a part`, never(t) && never(u) && t.calls.length === 0 && u.calls.length === 0);
    say(`J6, flashlight ${light}, by hand, the table as it was before R612 (J1, J7 and J9 alone): the map's words to the end`, never(run(`J6, flashlight ${light}, by hand, the table before R612`, hand(light, { words: before }), map2)));
    // the positive: each second of the four in the words of its key, at every one of the sixteen counts the rules pay
    const h = run(`J6, flashlight ${light}, by hand, no handPart`, hand(light), ring), rows = broken(h), paid = [...new Set(rows.map((r) => r.prog))];
    const firsts = RING.map((w) => rows.find((r) => line(r).text === w));
    say(`J6, flashlight ${light}, by hand: sixteen counts paid, 0 to 3.75 s, four of each key in turn; each key's words first shown at its quarter ("${RING[1]} (3.0 s)" at 1 s paid, "${RING[2]} (2.0 s)" at 2 s, "${RING[3]} (1.0 s)" at 3 s); never the map's words`,
      JSON.stringify(paid) === JSON.stringify(Array.from({ length: 16 }, (_, i) => i / 4)) && paid.every((p, i) => rows.filter((r) => r.prog === p).every((r) => r.words === `${RING[i >> 2]} (${LEFT[i]} s)`))
      && firsts.every((r, i) => !!r && r.prog === i * Q && r.words === `${RING[i]} (${(S - i * Q).toFixed(1)} s)`) && RING.every((w, i) => new Set(rows.filter((r) => line(r).text === w).map((r) => r.prog)).size === 4)
      && rows[0].words === 'Hold the ringed key: 1 of 4 (4.0 s)' && rows.at(-1).words === 'Hold the ringed key: 4 of 4 (0.3 s)' && rows.every((r) => !r.words.includes(KEYIN)),
      { change: firsts.map((r) => r && { step: r.step, paid: r.prog, at: +(r.step / hz).toFixed(4), words: r.words }), fixedAt: h.fixedAt });
    // what the headset's hand says of J6 is nothing (src/xr/fix.js, handPart: two buttons, not four): the same lines; and whatever a hand may say, J6 has no by-part line
    run(`J6, flashlight ${light}, by hand, handPart says nothing (null, as the headset's does)`, hand(light, { handPart: () => null }), ring);
    run(`J6, flashlight ${light}, by hand, a handPart that throws`, hand(light, { handPart: () => { throw new Error('no part'); } }), ring);
    run(`J6, flashlight ${light}, by hand, handPart says the first part all the way (0)`, hand(light, { handPart: () => 0 }), ring);
    run(`J6, flashlight ${light}, by hand, handPart says the last part all the way (3)`, hand(light, { handPart: () => 3 }), ring);
    const f = run(`J6, flashlight ${light}, by hand, made-up answers (null, nothing, not a number, 0, 1, 2, 3, 4, -1, "1", true, false, 0.5, 1.5 and others)`, hand(light, { handPart: (c, d, n) => bad[n % bad.length] }), ring);
    say(`J6, flashlight ${light}: every made-up answer was given, each with the share paid`, f.calls.length >= bad.length && f.calls.every((q) => q.code === 'J6')
      && broken(f).every((r) => r.asked.length === 1 && Math.abs(r.asked[0].done - (1 - r.left / S)) < 1e-12), { asked: f.calls.length });
    lines[light] = [broken(t)[0].words, ...firsts.map((r) => r?.words)];
    // let go and back: inside a key's second, at a boundary (the next key due and not yet held), and in the last count; the count and the words hold
    const offs = [[0.5, 0], [1, 1], [2.75, 2], [3, 3], [3.75, 3]].map(([p, i]) => {
      const q = run(`J6, flashlight ${light}, by hand, hand off for a second at ${p} s paid and back`, hand(light), ring, [['hold', p], ['off', hz], ['hold', S]]), o = q.rows.filter((r) => r.what === 'off');
      return { p, fixedAt: q.fixedAt, ok: o.length === hz && o.every((r) => r.prog === p && !r.fixed && r.words === `${RING[i]} (${(S - p).toFixed(1)} s)`) && q.fixedAt === h.fixedAt + 1, stands: o[0]?.words };
    });
    say(`J6, flashlight ${light}: hand off for a second at 0.5, 1, 2.75, 3 and 3.75 s paid: the count stands and the line stands ("${RING[0]} (3.5 s)", "${RING[1]} (3.0 s)", "${RING[2]} (1.3 s)", "${RING[3]} (1.0 s)", "${RING[3]} (0.3 s)"); each fixed one second later than an unbroken hold`,
      offs.every((q) => q.ok) && JSON.stringify(offs.map((q) => q.stands)) === JSON.stringify([`${RING[0]} (3.5 s)`, `${RING[1]} (3.0 s)`, `${RING[2]} (1.3 s)`, `${RING[3]} (1.0 s)`, `${RING[3]} (0.3 s)`]), { fixedAt: [h.fixedAt, ...offs.map((q) => q.fixedAt)] });
  }
  say('J6, the trigger names the hand that does not hold the flashlight and keeps the map\'s words; by hand the words stand alone and are the same for both hands', lines.right[0] === 'Left trigger, held: Key in the reset on the wall panel (4.0 s)'
    && lines.left[0] === 'Right trigger, held: Key in the reset on the wall panel (4.0 s)' && JSON.stringify(lines.right.slice(1)) === JSON.stringify(['Hold the ringed key: 1 of 4 (4.0 s)', 'Hold the ringed key: 2 of 4 (3.0 s)',
      'Hold the ringed key: 3 of 4 (2.0 s)', 'Hold the ringed key: 4 of 4 (1.0 s)']) && JSON.stringify(lines.left.slice(1)) === JSON.stringify(lines.right.slice(1)), lines);
  say('J6: an unbroken hold is fixed at the same second whatever the source, the part said and the words', new Set(fixed).size === 1 && fixed.length === 22 && fixed[0] > 26.5 + S - 0.25, { fixedAt: fixed[0], nights: fixed.length });
  // the rules and the sound are as they were: the counts of `fixing` that SOUNDS.md gives for a fault of 4 s
  const hh = k.rows.filter((r) => r.cues), e = hh.findIndex((r) => r.cues.includes('fault fixed')), n = hh.reduce((a, r) => a + r.cues.filter((c) => c.startsWith('fixing')).length, 0);
  say('J6, 4 s: 15 `fixing`, loud or quiet as the map has it, `fault fixed` alone in the step it is fixed in, `fault` every step it is broken', n === 4 * S - 1 && e > 0 && JSON.stringify(hh[e].cues) === '["fault fixed"]'
    && hh.every((r) => !r.cues.includes(pad.loud ? 'fixing, quiet' : 'fixing, loud')) && hh.slice(0, e).every((r) => r.cues.filter((c) => c === 'fault').length === 1) && hh.slice(e).every((r) => !r.cues.includes('fault')), { fixing: n, stepsBroken: e, loud: pad.loud });
}
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/handpart.json', JSON.stringify({ pass, seed: SEED, checks, nights: out }, null, 1));
console.log(JSON.stringify({ checks: checks.length, failed: checks.filter((c) => !c.ok).length, seconds: +((Date.now() - T0) / 1000).toFixed(1) }));
console.log(pass ? 'HANDPART PASS' : 'HANDPART FAIL');
process.exit(pass ? 0 : 1);
