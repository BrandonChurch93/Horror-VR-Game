// node tools/handpart.mjs        R517 (lead 1029 of Dec 21, 2026): the headset's words at the Lobby fire panel (J10) when the
//                                source's hand says which of its two buttons is due. In Node, no browser: the night's own rules,
//                                body and session on seed 425, with a made-up source that says `use` as a hand would and
//                                answers handPart(code, done) as the test tells it.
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
import { WORDS, FIX_BY_HAND, byHandWords, byPartWords, byHandOf, wordsOf, atEdgeOf, blankIntent } from '../src/game/input.js';
import { BODY_HZ as hz } from '../src/core/time.js';

const T0 = Date.now(), checks = []; let pass = true;
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const map = read('data/map.json'), rules = read('config/rules.json'), free = new Uint8Array(fs.readFileSync('data/free.u8'));
const job = map.jobs.find((j) => j.code === 'J10'), MAP = job.fix, RESET = 'Hold Reset until the light is green', SEED = 425;
const R = WORDS.headset, L = WORDS['headset, flashlight left'];

// ---- the tables and the two small functions
say('the map says of J10 what it said', MAP === 'Hold silence, then reset' && job.secs === 5, { fix: MAP, secs: job.secs });
say('both headset tables: J10, the second part, the exact words', [R, L].every((W) => JSON.stringify(W.byPart) === JSON.stringify({ J10: [null, RESET] })));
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
function night(name, src, plan) {
  const body = makeBody({ nav, sight, rules, map, free }), b = body.state, calls = [];
  let intent = blankIntent();
  const source = { name, read: () => intent, ...src };
  if (src.handPart) source.handPart = (code, done) => { const part = src.handPart(code, done, calls.length); calls.push({ code, done, part }); return part; };
  const W = wordsOf(source);
  body.words(W, byHandOf(source), atEdgeOf(source));
  const s = openSession({ sim, map, nav, rules, seed: SEED, body, source }), n = s.night;
  body.put(30, 14.8, 30, 13);
  while (!n.jobs.length && !s.over) s.step();
  const j = n.jobs[0], rows = [];
  if (!j || j.code !== 'J10' || s.over) return { name, W, broke: j?.code ?? null, rows, calls, after: [] };
  body.put(26.8, 39, job.wx, job.wy, 1.25);
  const one = (use, what) => {
    const before = calls.length;
    intent = { ...blankIntent(), use }; s.step();
    rows.push({ step: b.steps, what, use, prog: j.prog, left: Math.max(0, j.secs - j.prog), fixed: j.fixedAt >= 0, focus: b.focus?.kind ?? null, words: b.prompt, asked: calls.slice(before) });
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
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/handpart.json', JSON.stringify({ pass, seed: SEED, checks, nights: out }, null, 1));
console.log(JSON.stringify({ checks: checks.length, failed: checks.filter((c) => !c.ok).length, seconds: +((Date.now() - T0) / 1000).toFixed(1) }));
console.log(pass ? 'HANDPART PASS' : 'HANDPART FAIL');
process.exit(pass ? 0 : 1);
