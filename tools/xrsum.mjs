// tools/xrsum.mjs: the two sums of tools/xrfix.mjs, line 2 (where a part of the night's stands once the hand has let go),
// held against places that were found another way. Node only: no page, no browser, no emulator. Lead mail 838 (R405 B).
//
//   node tools/xrsum.mjs            lines, MEASURE notes, the record out/xrsum.json; exit 1 if a line fails
//
// The sums are not written a second time here. This file reads the lines of tools/xrfix.mjs between its two marks
// ("line 2 sums: begin" and "end") as they stand and runs those: leftAt (the sum before R405, kept), leftAtR405 (the
// night's f7ce011f) and leftOf (which of the two a part is held to). What they are held against:
//   1. the NIGHT's own records in this tree (out/handoff-*.json, the night builder's tools/handoff.mjs, the flat page in the
//      test browser): where each part stood, MEASURED by him, with the hand off at the middle of a part and at a handoff.
//      Three faults of the rooms on R405, two made-up lines whose last part has no way or less than none, and J7 on a
//      build before R405 (out/handoff-J7-on-build-fe4589d8.json);
//   2. the sum before R405 as the night builder's tool worked it out (the same records, `beforeR405`): another hand's sum;
//   3. the emulated headset: what tools/xrturn.mjs read on build ac43bfc2 and on R405 B 2a7f302e with the hand let go
//      exactly at the handoff (VR 214, Dec 17; the reports' SHA-256 are in the record);
//   4. the same two sums done again in whole numbers (quarter seconds and whole shares, no decimal anywhere), on a grid of
//      every count of eight lines: middles, the ends of every share, the step before the fix, the fix;
//   5. three WRONG sums, on purpose. Each must be caught by the measured places, or this check proves nothing.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const STEP = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')).dt;
const lines = [], measures = [], out = { when: new Date().toISOString(), step: STEP, lines, measures, points: {} };
const say = (ok, name, measured) => { lines.push({ check: name, pass: !!ok, measured }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${measured}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const r = (v, n = 4) => (v === null || v === undefined || Number.isNaN(v) ? String(v) : String(Math.round(v * 10 ** n) / 10 ** n));

// ---- the tool's own lines ----
const toolFile = path.join(ROOT, 'tools/xrfix.mjs'), tool = fs.readFileSync(toolFile, 'utf8');
const marks = [...tool.matchAll(/^\/\/ ---- line 2 sums: (begin|end)\b.*$/gm)];
if (marks.length !== 2 || marks[0][1] !== 'begin' || marks[1][1] !== 'end') throw new Error('tools/xrfix.mjs: the two marks of the line 2 sums were not found once each, begin before end');
const block = tool.slice(marks[0].index + marks[0][0].length, marks[1].index);
const { leftAt, leftAtR405, leftOf } = new Function('STEP', `${block}\nreturn { leftAt, leftAtR405, leftOf };`)(STEP);
out.tool = { file: 'tools/xrfix.mjs', sha256: crypto.createHash('sha256').update(tool).digest('hex'), linesRead: block.trim().split('\n').length };

// the sums under test, each as (worked, S, lo, hi, last) => share of the part's way
const SUMS = {
  beforeR405: (w, S, lo, hi) => leftAt(w, S, true, lo, hi),
  B: (w, S, lo, hi, last) => leftAtR405(w, S, lo, hi, last),
};
// wrong on purpose (5)
const WRONG = {
  'every part ends one step early (not only the last)': (w, S, lo, hi) => { const a = lo * S, b = hi * S - STEP; return b > a ? Math.min(1, Math.max(0, (w - a) / (b - a))) : 0; },
  'no part ends one step early (the last neither)': (w, S, lo, hi) => { const a = lo * S, b = hi * S; return b > a ? Math.min(1, Math.max(0, (w - a) / (b - a))) : 0; },
  'the whole fix shortened by one step and then shared (the sum before R405)': SUMS.beforeR405,
};

// ---- 1 and 2: the night builder's records ----
const NIGHT = [
  { file: 'out/handoff-J7.json', build: 'B' }, { file: 'out/handoff-J3.json', build: 'B' }, { file: 'out/handoff-J8.json', build: 'B' },
  { file: 'out/handoff-J7-made-11-1.json', build: 'B' }, { file: 'out/handoff-J7-made-23-1.json', build: 'B' },
  { file: 'out/handoff-J7-on-build-fe4589d8.json', build: 'beforeR405' },
];
const TOL6 = 5.1e-7;      // his records are written to six places: half of the last place, and no more
const points = [], notRead = [];
for (const src of NIGHT) {
  const f = path.join(ROOT, src.file);
  if (!fs.existsSync(f)) { notRead.push(src.file); continue; }
  const raw = fs.readFileSync(f), j = JSON.parse(raw), S = j.line.secondsOfTheFix, parts = j.line.parts, n = parts.length;
  if (j.rulesStep !== STEP) throw new Error(`${src.file}: its step of the rules is ${j.rulesStep}, not ${STEP}`);
  (out.records ??= []).push({ file: src.file, sha256: crypto.createHash('sha256').update(raw).digest('hex'), bytes: raw.length, build: src.build, fault: j.fault, secs: S, parts: parts.map((p) => ({ body: p.body, lo: p.lo, hi: p.hi, back: !!p.back })) });
  for (const st of j.led.settled) parts.forEach((p, i) => {
    if (p.back) return;                    // a part that goes back by itself is at its start with the hand off: no sum is asked of it
    const quarters = st.theFourQuarters.map((q) => q[i]);
    points.push({ from: src.file, build: src.build, fault: j.fault, stop: st.stop, handoff: !!st.handoff, worked: st.worked, S, lo: p.lo, hi: p.hi, n, i, last: i === n - 1, got: st.got[i], steady: quarters.every((q) => q === st.got[i]), nightBefore: st.beforeR405[i], nightWant: st.want[i] });
  });
}
out.points.night = points;
say(notRead.length === 0 && points.length > 0, 'the night builder\'s records of the handoffs are read (flat page, his tool, MEASURED by him)',
  `${NIGHT.length - notRead.length} of ${NIGHT.length} files, ${points.length} places of parts that stay (${points.filter((p) => p.build === 'B').length} on R405 B, ${points.filter((p) => p.build === 'beforeR405').length} on a build before it; ${points.filter((p) => p.handoff).length} at a handoff, ${points.filter((p) => !p.handoff).length} at the middle of a part); each stood the same through four counted quarter seconds: ${points.filter((p) => p.steady).length} of ${points.length}${notRead.length ? `; NOT READ: ${notRead.join(', ')}` : ''}`);

const miss = (sum, list, tol) => list.filter((p) => !(Math.abs(sum(p.worked, p.S, p.lo, p.hi, p.last) - p.got) <= tol));
const tellMiss = (sum, m) => m.slice(0, 4).map((p) => `${p.fault} part ${p.i + 1} at ${p.worked} s: ${r(sum(p.worked, p.S, p.lo, p.hi, p.last), 6)} against ${p.got}`).join('; ');
for (const build of ['B', 'beforeR405']) {
  const list = points.filter((p) => p.build === build), m = miss(SUMS[build], list, TOL6);
  say(list.length > 0 && m.length === 0, `${build === 'B' ? 'the sum of R405 (leftAtR405)' : 'the sum before R405 (leftAt, kept)'} is where the night's parts stood on ${build === 'B' ? 'R405 B' : 'the build before R405'}, at every stop`,
    `${list.length - m.length} of ${list.length} places within half of the sixth place${m.length ? `; off: ${tellMiss(SUMS[build], m)}` : ''}; ${list.map((p) => `${p.fault}${/made/.test(p.from) ? ` (made up, ${r(p.hi, 4)})` : ''} part ${p.i + 1} at ${p.worked} s ${r(p.got * 100, 4)} %`).join(', ')}`);
}
// each sum on the OTHER build: it has to be caught, or the places cannot tell the two apart
for (const [build, other] of [['B', 'beforeR405'], ['beforeR405', 'B']]) {
  const list = points.filter((p) => p.build === build), m = miss(SUMS[other], list, TOL6);
  say(m.length > 0, `held to the other sum (${other === 'B' ? 'R405' : 'before R405'}), the places of ${build === 'B' ? 'R405 B' : 'the build before R405'} are NOT met (they can tell the two apart)`,
    `${m.length} of ${list.length} places off; ${tellMiss(SUMS[other], m)}`);
}
{
  const list = points.filter((p) => p.build === 'B'), m = list.filter((p) => !(Math.abs(SUMS.beforeR405(p.worked, p.S, p.lo, p.hi) - p.nightBefore) <= TOL6));
  say(list.length > 0 && m.length === 0, 'the sum before R405, kept here, is the one the night builder\'s tool kept (his `beforeR405`, worked out by his tool, not by mine)',
    `${list.length - m.length} of ${list.length} within half of the sixth place${m.length ? `; off: ${m.slice(0, 4).map((p) => `${p.fault} part ${p.i + 1} at ${p.worked} s: ${r(SUMS.beforeR405(p.worked, p.S, p.lo, p.hi), 6)} against ${p.nightBefore}`).join('; ')}` : ''}`);
}

// ---- 3: the emulated headset (tools/xrturn.mjs, VR 214): the second part 2 s after the hand let go exactly at the handoff ----
// degrees, as read; both hands read the same. start + share x turn is the part's way (data/rooms.json, own_things)
const HEADSET = [
  { fault: 'J3', body: 'climate_dial', S: 5, lo: 0.6, hi: 1, worked: 3, start: -90, turn: 90, beforeR405: -82.8947, B: -90 },
  { fault: 'J7', body: 'case_key', S: 3, lo: 0.5, hi: 1, worked: 1.5, start: 0, turn: 90, beforeR405: 8.1818, B: 0 },
  { fault: 'J8', body: 'window_latch', S: 3, lo: 2 / 3, hi: 1, worked: 2, start: -75, turn: 75, beforeR405: -61.3636, B: -75 },
];
out.points.headset = { from: 'tools/xrturn.mjs, VR 214 (Dec 17): build ac43bfc2 and R405 B 2a7f302e, either hand', reports: { 'xrturn-base-ac43bfc2-left.json': 'cf780eb839198e2019afaaa7118579b07be55790877acece71ffe7a654b4b926', 'xrturn-base-ac43bfc2-right.json': '5b5ff64d85aa89d2438a839d4fe6e1c256b40f75072ff1ebf085aec09c0cfa9c', 'xrturn-b-2a7f302e-left.json': '5a897a55d41cb81d04b58949c77b594bb662c9d5c3319c2d382bdc29d1010965', 'xrturn-b-2a7f302e-right.json': '67455eb18f0b67dfecd7d7e0c922818086a7d14e8abefcd45eb71894d95d26b6' }, places: HEADSET };
const TOL4 = 5.1e-5;      // those were read to four places of a degree
for (const build of ['B', 'beforeR405']) {
  const rows = HEADSET.map((h) => ({ h, sum: h.start + SUMS[build](h.worked, h.S, h.lo, h.hi, true) * h.turn, other: h.start + SUMS[build === 'B' ? 'beforeR405' : 'B'](h.worked, h.S, h.lo, h.hi, true) * h.turn }));
  const ok = rows.every((x) => Math.abs(x.sum - x.h[build]) <= TOL4), otherCaught = rows.every((x) => Math.abs(x.other - x.h[build]) > TOL4);
  say(ok && otherCaught, `${build === 'B' ? 'the sum of R405' : 'the sum before R405'} is where the emulated headset read the second part, let go exactly at the handoff, on ${build === 'B' ? 'R405 B 2a7f302e' : 'build ac43bfc2'}; the other sum is not`,
    rows.map((x) => `${x.h.fault} ${x.h.body} at ${x.h.worked} s: read ${x.h[build]} degrees, this sum ${r(x.sum)}, the other ${r(x.other)}`).join('; '));
}

// ---- 4: whole numbers ----
// A count is k quarter seconds (STEP is a quarter: checked). A line is S4 quarter seconds long; its shares are whole numbers
// (3 and 2, 1 and 1, 2 and 1, 11 and 1, 23 and 1, 2 and 1 and 1). Every place is then a fraction of two whole numbers,
// worked out with no decimal: the float sum has to come to the same fraction to the 12th place.
if (STEP !== 0.25) throw new Error(`the whole-number grid is written for a step of 0.25 s, not ${STEP}`);
const GRID = [
  { name: 'J7 (1 and 1, 3 s)', S4: 12, shares: [1, 1] }, { name: 'J8 (2 and 1, 3 s)', S4: 12, shares: [2, 1] }, { name: 'J3 (3 and 2, 5 s)', S4: 20, shares: [3, 2] },
  { name: 'made up (11 and 1, 3 s: the last part has no way)', S4: 12, shares: [11, 1] }, { name: 'made up (23 and 1, 3 s: less than none)', S4: 12, shares: [23, 1] },
  { name: 'made up (2 and 1 and 1, 4 s: three parts)', S4: 16, shares: [2, 1, 1] }, { name: 'made up (1 and 1, 0.5 s: the last part\'s share is one step, so it has no way)', S4: 2, shares: [1, 1] }, { name: 'made up (1 and 1, 1 s: the last part\'s share is two steps)', S4: 4, shares: [1, 1] },
];
// exact: [numerator, denominator] of the share of the way, clamped to 0..1, in whole numbers. T: the sum of the shares.
// counts are scaled by T so that lo x S and hi x S are whole: w -> k x T, a -> cumLo x S4, b -> cumHi x S4 (or (S4 - 1) x T)
const clampFrac = (num, den) => (den <= 0 ? null : num <= 0 ? [0, 1] : num >= den ? [1, 1] : [num, den]);
const exactB = (k, S4, cumLo, cumHi, T, last) => { const a = cumLo * S4, b = last ? (S4 - 1) * T : cumHi * S4; return b > a ? clampFrac(k * T - a, b - a) : [0, 1]; };
// before R405: min(1, k / (S4 - 1)) = m/(S4-1) with m = min(k, S4-1); then (m/(S4-1) - lo)/(hi - lo) = (m T - cumLo (S4-1)) / ((cumHi - cumLo)(S4-1))
const exactBefore = (k, S4, cumLo, cumHi, T) => { const m = Math.min(k, S4 - 1); return clampFrac(m * T - cumLo * (S4 - 1), (cumHi - cumLo) * (S4 - 1)); };
let gridN = 0; const gridOff = [], grid = [];
const edges = { startAtZero: 0, endAtOne: 0, lastAtOneBeforeTheFix: 0, noWay: 0, noWayOf: [], total: { starts: 0, ends: 0, lasts: 0 } };
let early = 0, earlyBefore = 0, back = 0, outside = 0, notFinite = 0;
for (const g of GRID) {
  const T = g.shares.reduce((s, x) => s + x, 0), S = g.S4 * STEP, n = g.shares.length; let cum = 0;
  g.shares.forEach((sh, i) => {
    const cumLo = cum, cumHi = (cum += sh), lo = cumLo / T, hi = cumHi / T, last = i === n - 1; let was = -1;
    for (let k = 0; k <= g.S4; k++) {
      const w = k * STEP, fB = SUMS.B(w, S, lo, hi, last), fO = SUMS.beforeR405(w, S, lo, hi), eB = exactB(k, g.S4, cumLo, cumHi, T, last), eO = exactBefore(k, g.S4, cumLo, cumHi, T);
      gridN += 2;
      if (!(Math.abs(fB - eB[0] / eB[1]) < 1e-12)) gridOff.push(`${g.name} part ${i + 1} at ${w} s, R405: ${fB} against ${eB[0]}/${eB[1]}`);
      if (!(Math.abs(fO - eO[0] / eO[1]) < 1e-12)) gridOff.push(`${g.name} part ${i + 1} at ${w} s, before: ${fO} against ${eO[0]}/${eO[1]}`);
      if (!Number.isFinite(fB)) notFinite++;
      if (fB < 0 || fB > 1) outside++;
      if (fB < was - 1e-15) back++; was = fB;
      if (k * T <= cumLo * g.S4 && fB !== 0) early++;                      // R405: nothing of a part before the count has reached its share
      if (k * T <= cumLo * g.S4 && fO !== 0 && k < g.S4) earlyBefore++;    // before R405: a part already on its way at or before its share (the fault R405 mends)
      grid.push({ line: g.name, part: i + 1, of: n, worked: w, B: fB, beforeR405: fO, exactB: `${eB[0]}/${eB[1]}`, exactBefore: `${eO[0]}/${eO[1]}` });
    }
    const width = last ? (g.S4 - 1) * T - cumLo * g.S4 : (cumHi - cumLo) * g.S4;
    edges.total.starts++; if (SUMS.B(lo * S, S, lo, hi, last) === 0) edges.startAtZero++;
    if (width > 0) {
      if (last) { edges.total.lasts++; if (Math.abs(SUMS.B(S - STEP, S, lo, hi, true) - 1) < 1e-12 && SUMS.B(S - 2 * STEP, S, lo, hi, true) < 1) edges.lastAtOneBeforeTheFix++; }
      else { edges.total.ends++; if (Math.abs(SUMS.B(hi * S, S, lo, hi, false) - 1) < 1e-12 && SUMS.B(hi * S - STEP, S, lo, hi, false) < 1) edges.endAtOne++; }
    } else { edges.noWayOf.push(`${g.name}: ${width / T * STEP} s`); if ([0, lo * S, S - STEP, S].every((w) => SUMS.B(w, S, lo, hi, last) === 0)) edges.noWay++; }
  });
}
out.points.grid = grid;
say(gridOff.length === 0, `both sums come to the same fraction as whole-number arithmetic at every count of ${GRID.length} lines (middles, ends of shares, the step before the fix, the fix)`,
  `${gridN - gridOff.length} of ${gridN} values within 0.000000000001${gridOff.length ? `; off: ${gridOff.slice(0, 4).join('; ')}` : ''}`);
say(edges.startAtZero === edges.total.starts && edges.endAtOne === edges.total.ends && edges.lastAtOneBeforeTheFix === edges.total.lasts && early === 0 && back === 0 && outside === 0 && notFinite === 0,
  'R405 at the edges: a part stands at its start until the count has reached its share, a part that is not the last is at its end exactly at the end of its share, the last part exactly one step before the fix, and nothing is outside 0 to 1, goes back, or is not a number',
  `at the start of its share at 0: ${edges.startAtZero} of ${edges.total.starts} parts; at its end at the end of its share and not a step sooner: ${edges.endAtOne} of ${edges.total.ends}; the last at its end one step before the fix and not a step sooner: ${edges.lastAtOneBeforeTheFix} of ${edges.total.lasts}; on its way before its share: ${early}; went back: ${back}; outside 0 to 1: ${outside}; not a number: ${notFinite}`);
say(edges.noWayOf.length === 3 && edges.noWay === 3, 'a last part with no way in the count, or less than none, stands at its start at every count (the guard of the empty stretch)',
  `${edges.noWay} of ${edges.noWayOf.length} such parts, all made up (the stretch of the count each has: ${edges.noWayOf.join('; ')}): 0 at the start, at the handoff, one step before the fix and at the fix`);
measure(`the sum before R405 has a part on its way at or before the count of its own share at ${earlyBefore} of the grid's counts (the creep R405 mends); R405 at ${early}`);

// ---- what leftOf holds a part to: settled by what the part is ----
{
  const one = leftOf(1, 3, true, 0, 1, 1, 0), mine = leftOf(1, 3, false, 0, 0.5, 2, 0), first = leftOf(1, 3, true, 0, 0.5, 2, 0), lastP = leftOf(2.25, 3, true, 0.5, 1, 2, 1);
  let same = 0, all = 0;
  for (const S of [1.5, 3, 5, 8]) for (let w = 0; w <= S + 1e-9; w += STEP) { all += 2; if (leftOf(w, S, true, 0, 1, 1, 0).at === leftAt(w, S, true)) same++; if (leftOf(w, S, false, 0, 0.5, 2, 0).at === leftAt(w, S, false, 0, 0.5)) same++; }
  // the whole road the tool's line goes: leftOf, with what the part is, against where the night's parts stood on R405 B
  const list = points.filter((p) => p.build === 'B'), held = list.map((p) => ({ p, L: leftOf(p.worked, p.S, true, p.lo, p.hi, p.n, p.i) })), off = held.filter((x) => !(x.L.sum === 'R405' && x.L.at === x.L.B && Math.abs(x.L.at - x.p.got) <= TOL6));
  say(list.length > 0 && off.length === 0, 'leftOf, as the lines of tools/xrfix.mjs call it, holds every part of the night\'s lines of several to where it stood on R405 B',
    `${list.length - off.length} of ${list.length} places held to R405 and met within half of the sixth place${off.length ? `; off: ${off.slice(0, 4).map((x) => `${x.p.fault} part ${x.p.i + 1} at ${x.p.worked} s: held to ${x.L.sum}, ${r(x.L.at, 6)} against ${x.p.got}`).join('; ')}` : ''}`);
  say(one.sum === 'beforeR405' && one.at === one.beforeR405 && mine.sum === 'beforeR405' && mine.at === mine.beforeR405 && first.sum === 'R405' && first.at === first.B && lastP.sum === 'R405' && lastP.last === true && same === all
    && first.at === leftAtR405(1, 3, 0, 0.5, false) && first.at !== first.beforeR405 && first.beforeR405 === leftAt(1, 3, true, 0, 0.5) && lastP.at === leftAtR405(2.25, 3, 0.5, 1, true) && lastP.at !== lastP.beforeR405 && lastP.beforeR405 === leftAt(2.25, 3, true, 0.5, 1)
    && [one, mine, first, lastP].every((x) => Number.isFinite(x.B) && Number.isFinite(x.beforeR405)),
  'leftOf: a part alone in its line and a plain shape of mine are held to the sum before R405, to the last place; a part of the night\'s in a line of several to R405; both values are kept each time',
  `one part of the night's: ${one.sum}, ${r(one.at * 100)} %; a shape of mine in a row of two: ${mine.sum}, ${r(mine.at * 100)} %; the first of two of the night's at 1 s of 3: ${first.sum}, ${r(first.at * 100, 2)} % (before R405 ${r(first.beforeR405 * 100, 2)} %); the last of two at 2.25 s: ${lastP.sum}, ${r(lastP.at * 100, 2)} % (before ${r(lastP.beforeR405 * 100, 2)} %); one part and shapes of mine the same as leftAt at ${same} of ${all} counts`);
}

// ---- 5: wrong on purpose ----
{
  const list = points.filter((p) => p.build === 'B'), rows = Object.entries(WRONG).map(([name, sum]) => ({ name, off: miss(sum, list, TOL6), sum }));
  const head = Object.entries(WRONG).map(([name, sum]) => ({ name, off: HEADSET.filter((h) => Math.abs(h.start + sum(h.worked, h.S, h.lo, h.hi, true) * h.turn - h.B) > TOL4).length }));
  say(rows.every((x) => x.off.length > 0), 'three wrong sums, written wrong on purpose, are each caught by the places measured on R405 B',
    rows.map((x, i) => `"${x.name}": off at ${x.off.length} of ${list.length} of the night's places (${tellMiss(x.sum, x.off.slice(0, 1))}) and at ${head[i].off} of 3 of the headset's`).join('; '));
  out.wrong = rows.map((x, i) => ({ sum: x.name, offNight: x.off.length, ofNight: list.length, offHeadset: head[i].off, ofHeadset: 3 }));
}

// ---- said ahead of the page: where line 2 of tools/xrfix.mjs lets go, and what each sum has there ----
{
  const stops = [
    { fault: 'J7', what: 'case_door, the first of two', S: 3, lo: 0, hi: 0.5, n: 2, i: 0, worked: Math.min(1, Math.round(0.5 * 3 * 3) / 4), unit: '%', of: (s) => s * 100 },
    { fault: 'J8', what: 'window_leaf, the first of two', S: 3, lo: 0, hi: 2 / 3, n: 2, i: 0, worked: Math.min(1, Math.round((2 / 3) * 3 * 3) / 4), unit: '%', of: (s) => s * 100 },
    { fault: 'J3', what: 'climate_dial, the last of two', S: 5, lo: 0.6, hi: 1, n: 2, i: 1, worked: 0.6 * 5 + 0.5, unit: 'degrees', of: (s) => -90 + s * 90 },
  ].map((s) => { const L = leftOf(s.worked, s.S, true, s.lo, s.hi, s.n, s.i); return { fault: s.fault, part: s.what, worked: s.worked, sum: L.sum, B: s.of(L.B), beforeR405: s.of(L.beforeR405), unit: s.unit }; });
  out.ahead = stops;
  measure(`worked out before any page is run, where line 2 of tools/xrfix.mjs lets go: ${stops.map((s) => `${s.fault} ${s.part}, at ${s.worked} s: R405 ${r(s.B)} ${s.unit}, before R405 ${r(s.beforeR405)} ${s.unit}`).join('; ')}`);
}

const failed = lines.filter((l) => !l.pass);
out.pass = failed.length === 0;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/xrsum.json'), JSON.stringify(out, null, 1));
console.log(`${failed.length ? 'XRSUM FAIL' : 'XRSUM PASS'}: ${lines.length - failed.length} of ${lines.length} lines. Record: out/xrsum.json.`);
process.exit(failed.length ? 1 : 0);
