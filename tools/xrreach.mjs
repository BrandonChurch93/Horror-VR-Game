// How far the left hand has to be held out, in a headset, to use each thing in the museum.
// node tools/xrreach.mjs            no browser, no headset; reads the map and the rules; writes out/work/xrreach.json (not kept in git)
//
// In a headset a thing is used when two things hold at once (src/xr/hands.js, src/game/body.js):
//   1. the game's body has it as the thing in front: near enough (rules `hand.use`), faced, a clear line to its standing point
//      on the walking grid, and no other thing in front that scores better; for a thing to throw: near enough to take it
//      (its `take`), a clear line, and no other thing to throw nearer;
//   2. the left hand is within `XR.hand.reach` (src/xr/numbers.js) of it, measured on the map. For a hiding spot the hand may be
//      at the way in, at the spot, or anywhere on the line between them. For a thing to throw that stands in the middle of a
//      piece of furniture the hand's reach is longer by the lean the rules give the body (`handReach` in src/xr/numbers.js).
// So for every place a body can stand (the 10 cm grid's own rule, looked at every 5 cm) at which 1 holds while facing the thing,
// the hand has to be held out from the middle of the body by the distance to the thing less the hand's reach. This prints, for
// every thing a hand uses, the least of that over all such places, and the same from the thing's own standing point.
//
// What it does not know: heights (the reach is measured on the map alone, so a hand at any height counts), how long a player's
// arm is, and how any of it feels. Those are UNKNOWN until Brandon plays. One line a kind says PASS or FAIL on one fact only:
// that every thing of the kind has a place to stand from which the game takes it. The metres are measures, with no bar.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const u8 = (name) => { const b = fs.readFileSync(path.join(ROOT, 'data', name)); return new Uint8Array(b.buffer, b.byteOffset, b.length); };
const { makeBody } = await import('../src/game/body.js');
const { XR, handReach } = await import('../src/xr/numbers.js');
const body = makeBody({ nav, map, free: u8('free.u8'), sight: u8('sight.u8'), rules });
const hand = rules.hand, REACH = XR.hand.reach, STEP = 0.05, r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n;
const roomName = Object.fromEntries((map.rooms ?? []).map((q) => [q.id ?? q.code, q.name ?? q.id]));

// the point of a thing the game looks at, as findFocus (src/game/body.js) has it
const lures = body.makers.filter((m) => m.kind === 'lure');
const focusPoint = (kind, o) => (kind === 'job' ? [o.wx, o.wz] : kind === 'hide' ? [o.ex, o.ez] : [o.x, o.z]);
// the score the game gives a thing from a place while the view points along (fx, fz); null: not a thing in front from there
const score = (kind, o, px, pz, fx, fz) => {
  const [x, z] = focusPoint(kind, o), dx = x - px, dz = z - pz, d = Math.hypot(dx, dz); if (d > hand.use) return null;
  const facing = d < 0.35 ? 1 : (dx * fx + dz * fz) / d; if (facing < 0.2) return null;
  if (Math.hypot(nav.x[o.node] - px, nav.y[o.node] - pz) > hand.reach || !body.clearLine(px, pz, nav.x[o.node], nav.y[o.node])) return null;
  return d + (1 - facing) * 1.5;
};
// from (px, pz), facing the thing, is it the thing the game has in front? (a fault counts only while it is broken: alone here)
const inFront = (kind, o, px, pz) => {
  const [x, z] = focusPoint(kind, o), d = Math.hypot(x - px, z - pz) || 1, fx = (x - px) / d, fz = (z - pz) / d;
  const mine = score(kind, o, px, pz, fx, fz); if (mine === null) return false;
  const others = [...body.switches.map((q) => ['switch', q]), ...body.hides.map((q) => ['hide', q]), ...lures.map((q) => ['lure', q])];
  for (const [k, q] of others) { if (k === kind && q.i === o.i) continue; const s = score(k, q, px, pz, fx, fz); if (s !== null && s < mine) return false; }
  return true;
};
// from (px, pz), is this the thing a grip takes? (nearestThrowable in src/game/body.js: the nearest that can be taken)
const taken = (m, px, pz) => {
  const can = (q) => { const d = Math.hypot(q.x - px, q.z - pz); return d <= q.take && (d < 0.4 || body.clearLine(px, pz, q.x, q.z)) ? d : null; };
  const mine = can(m); if (mine === null) return false;
  for (const q of body.makers) { if (!q.canThrow || q.i === m.i) continue; const d = can(q); if (d !== null && d < mine) return false; }
  return true;
};
// how far the hand is from a thing when it is at the middle of a body standing at (px, pz)
const farLine = (px, pz, x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / l2)) : 0; return Math.hypot(px - x0 - dx * t, pz - z0 - dz * t); };
const handFar = (kind, o, px, pz) => (kind === 'job' ? Math.hypot(o.wx - px, o.wz - pz) : kind === 'hide' ? farLine(px, pz, o.ex, o.ez, o.x, o.z) : Math.hypot(o.x - px, o.z - pz));

// how near the hand has to be: `XR.hand.reach`, and for a thing to throw in the middle of a piece of furniture the rules' own lean more (numbers.js)
const reachOf = (kind, o) => (kind === 'throw' ? handReach(o.take, hand.use) : REACH);
function measure(kind, o, name, room) {
  const [x, z] = focusPoint(kind, o), far = kind === 'throw' ? o.take : hand.use, n = Math.ceil((far + 0.1) / STEP);
  let places = 0, best = null;
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const px = r(x + i * STEP, 3), pz = r(z + j * STEP, 3); if (!body.ok(px, pz)) continue;
    if (!(kind === 'throw' ? taken(o, px, pz) : inFront(kind, o, px, pz))) continue;
    places++;
    const out = Math.max(0, handFar(kind, o, px, pz) - reachOf(kind, o));
    if (!best || out < best.out) best = { out, at: [px, pz], bodyFar: Math.hypot(x - px, z - pz) };
  }
  // from the thing's own standing point on the walking grid (where the rules count the body as being at it)
  const nx = nav.x[o.node], nz = nav.y[o.node], atNode = body.ok(nx, nz) && (kind === 'throw' ? taken(o, nx, nz) : inFront(kind, o, nx, nz));
  return { kind, code: o.code ?? `${kind} ${o.i}`, name, room, at: [r(x), r(z)], places, squareMetres: r(places * STEP * STEP, 2),
    least: best ? r(best.out) : null, from: best ? best.at : null, bodyThen: best ? r(best.bodyFar) : null,
    fromItsPoint: atNode ? r(Math.max(0, handFar(kind, o, nx, nz) - reachOf(kind, o))) : null, itsPoint: [r(nx), r(nz)], handReach: r(reachOf(kind, o)) };
}

const rows = [
  ...body.jobs.map((o) => measure('job', o, o.what, o.room)),
  ...body.hides.map((o) => measure('hide', o, o.name, nav.hides[o.i].room)),
  ...body.switches.map((o) => measure('switch', o, `Light switch ${o.i + 1}`, o.room)),
  ...lures.map((o) => measure('lure', o, o.name, nav.noise[o.i].room)),
  ...body.makers.filter((m) => m.canThrow).map((o) => measure('throw', o, o.takes || o.name, nav.noise[o.i].room)),
];
const longer = rows.filter((q) => q.handReach > REACH);
const KINDS = [['job', 'faults'], ['hide', 'hiding spots'], ['switch', 'light switches'], ['lure', 'lures'], ['throw', 'things to throw']];
const pad = (s, n) => String(s).padEnd(n), num = (v) => (v === null ? '   none' : v.toFixed(2).padStart(7));
console.log(`The left hand in a headset: how far it is held out from the middle of the body to use each thing (${rows.length} things).`);
console.log(`The hand counts within ${REACH} m of the thing on the map (XR.hand.reach)${longer.length ? `, and within ${longer.map((q) => `${q.handReach} m of ${q.code}`).join(', ')} (the rules' lean for a thing in the middle of a piece of furniture)` : ''}; the body within ${hand.use} m (rules hand.use), or a thing's own distance to take it.`);
console.log('');
console.log(`${pad('thing', 10)}${pad('room', 12)}${'least'.padStart(7)}${'body'.padStart(7)}${'point'.padStart(7)}${'room to'.padStart(9)}   what`);
console.log(`${pad('', 10)}${pad('', 12)}${'m out'.padStart(7)}${'m off'.padStart(7)}${'m out'.padStart(7)}${'stand m2'.padStart(9)}`);
let failed = 0;
const lines = [];
for (const [kind, word] of KINDS) {
  const mine = rows.filter((q) => q.kind === kind);
  for (const q of mine) console.log(`${pad(q.code, 10)}${pad(roomName[q.room] ?? q.room, 12).slice(0, 12)}${num(q.least)}${num(q.bodyThen)}${num(q.fromItsPoint)}${String(q.squareMetres.toFixed(2)).padStart(9)}   ${q.name}`);
  const none = mine.filter((q) => q.places === 0), most = mine.filter((q) => q.least !== null).sort((a, b) => b.least - a.least)[0];
  const ok = none.length === 0; if (!ok) failed++;
  lines.push(`${ok ? 'PASS' : 'FAIL'}  every one of the ${mine.length} ${word} has a place to stand from which the game takes it: ${mine.length - none.length} of ${mine.length}`
    + (none.length ? ` (none for ${none.map((q) => q.code).join(', ')})` : '')
    + (most ? `; held out the furthest at its best place: ${most.code} (${most.name}), ${most.least.toFixed(2)} m from the middle of the body` : ''));
}
console.log('');
console.log('least m out: the least the hand is held out from the middle of the body, over every place the game takes the thing from; body m off: how far the body stands from the thing there;');
console.log("point m out: the same from the thing's own standing point on the walking grid (none: the game does not take it from there); room to stand: how much floor the game takes it from.");
console.log('Measured on the map alone: no height, no arm. How it is by hand is UNKNOWN until Brandon plays.');
console.log('');
for (const l of lines) console.log(l);
const sorted = rows.filter((q) => q.least !== null).sort((a, b) => b.least - a.least);
console.log('');
console.log(`MEASURE  held out the furthest of all at their best places: ${sorted.slice(0, 5).map((q) => `${q.code} ${q.least.toFixed(2)} m`).join(', ')}`);
console.log(`MEASURE  things used with the hand at the body's middle (0 m out): ${rows.filter((q) => q.least === 0).length} of ${rows.length}`);
console.log(`MEASURE  the least floor to stand on: ${rows.slice().sort((a, b) => a.places - b.places).slice(0, 5).map((q) => `${q.code} ${q.squareMetres.toFixed(2)} m2`).join(', ')}`);
console.log('');
console.log(`${lines.length - failed} of ${lines.length} checks passed, ${failed} failed`);
console.log(failed ? 'XRREACH FAIL' : 'XRREACH PASS');
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrreach.json'), JSON.stringify({ when: new Date().toISOString(), handReach: REACH, use: hand.use, step: STEP, rows, lines }, null, 1));
process.exit(failed ? 1 : 0);
