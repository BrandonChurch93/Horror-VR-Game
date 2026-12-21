// R522 (the lead's mails of Dec 21, 2026, VR 305): a fingertip held STILL in a button of the night's that goes back by
// itself keeps its press while the button goes in under the count. src/xr/fix.js asks the press of such a button, while the
// count is in it, from its face AT REST (`fromRest`), not from the cap as the night has it in now (`depth`, which stays what
// it was). A check in node: no browser, no page, no headset.
//   node tools/xrrest.mjs          exit 0: every line passed
// What is real here: src/xr/fix.js and src/xr/numbers.js as they are; the record's lines of J5, J10, J6, J11 and J3
// (data/rooms.json), where data/props.json places their bodies, the bodies' own boxes, the faults' seconds (data/map.json),
// the rules' step and the time a part takes for its whole way (config/rules.json).
// What is a MODEL, written here from reading src/game/things.js (the part "settle", R405) and src/sim/night.js: the night.
// 60 body steps a second; the hand is asked at every body step; every 15th the rules count a quarter second if the hand
// was at the work at that step; a part that goes back by itself is in only while the fault is being fixed and the work is
// in its share, is where the work of the picture is, and moves at most its whole way in stage.move.trip. One picture a body
// step. STATED, not seen: nothing here is drawn, and no real night is run. The real night in a browser: tools/xrstill.mjs.
// The hand: fix.js is given the tip of the hand that uses, whichever controller that is (src/xr/input.js changes the hands
// over before it asks). Here the tip comes from a left grip and from a right grip (the glove's finger end, mirrored).
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export async function load(url, context, next) {
  if (url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8') + ';' };
  if (url.endsWith('/src/world/props.js')) return { format: 'module', shortCircuit: true, source: 'export const propBody = (name) => globalThis.__xrBodies?.get(name) ?? null;' };
  return next(url, context);
}`), import.meta.url);

const root = fileURLToPath(new URL('..', import.meta.url));
const T0 = Date.now();
const THREE = await import('three');
const { XR } = await import('../src/xr/numbers.js');
const { makeFix } = await import('../src/xr/fix.js');
const MAP = JSON.parse(readFileSync(root + 'data/map.json', 'utf8'));
const ROOMS = JSON.parse(readFileSync(root + 'data/rooms.json', 'utf8'));
const PROPS = JSON.parse(readFileSync(root + 'data/props.json', 'utf8'));
const RULES = JSON.parse(readFileSync(root + 'config/rules.json', 'utf8'));
const DT = RULES.dt, TRIP = RULES.stage.move.trip, PER = Math.round(DT * 60);

const found = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.code === 'string' && /^J\d+$/.test(o.code) && Number.isFinite(o.wx)) found.push(o); else Object.values(o).forEach(walk); } })(MAP);
const jobs = found.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: j.wx, wz: j.wy, secs: j.secs }));
const LINES = {}; for (const rec of Object.values(ROOMS)) for (const l of rec?.own_things ?? []) if (typeof l?.code === 'string' && Array.isArray(l.move)) LINES[l.code] ??= l.move;
const AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
const mm = (v) => Math.round(v * 1e7) / 1e4;      // mm, to 0.1 of a thousandth
const u6 = (v) => Math.round(v * 1e6) / 1e6 + 0;  // a share of 1, to a millionth (no -0)
const near = (a, b, by = 1e-9) => a != null && b != null && Math.abs(a - b) <= by;

// A room of the model. over: { back: the record's parts go back by themselves or not (left out: a slide does, as
// src/game/own.js has it), prog: seconds already counted, fixing: the fault is being fixed at the first picture,
// page: the page holds the room's bodies (false: my own shapes), rot: degrees added to where the bodies stand }
const room = (code, over = {}) => {
  const job = jobs.find((j) => j.code === code), mv = LINES[code], secs = job.secs, page = over.page ?? true;
  const w = mv.map((m) => (Number.isFinite(m.share) && m.share > 0 ? m.share : 1)), sum = w.reduce((v, x) => v + x, 0); let acc = 0;
  const bodies = new Map();
  const parts = mv.map((m, i) => {
    const P = PROPS[m.body], pl = P.place.find((q) => q.code === code), name = `${m.body}@${code}`;
    const b = new THREE.Object3D(); b.rotation.y = THREE.MathUtils.degToRad(pl.rot + (over.rot ?? 0));
    const [lo3, hi3] = P.box, g = new THREE.BoxGeometry(hi3[0] - lo3[0], hi3[1] - lo3[1], hi3[2] - lo3[2]); g.translate((lo3[0] + hi3[0]) / 2, (lo3[1] + hi3[1]) / 2, (lo3[2] + hi3[2]) / 2);
    b.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial()));
    bodies.set(name, b);
    const lo = acc / sum, hi = (acc += w[i]) / sum, back = over.back ?? m.back ?? m.kind === 'slide';
    const axis = new THREE.Vector3(...AX[m.axis]).applyQuaternion(new THREE.Quaternion().setFromEuler(b.rotation));
    return { m, i, b, name, base: new THREE.Vector3(pl.x, pl.y, pl.z), axis, lo, hi, back, last: i === mv.length - 1, only: mv.length === 1, k: null,
      out: { code, body: name, kind: m.kind, back, at: [0, 0, 0], value: m.from, progress: 0, lo, hi, inTurn: false } };
  });
  const list = parts.map((q) => q.out);
  const nj = jobs.map((j, idx) => ({ idx, code: j.code, secs: j.secs, prog: j.code === code ? over.prog ?? 0 : 0, fixedAt: -1 })), J = nj.find((j) => j.code === code);
  const N = { step: 0, was: J.prog, fixing: !!over.fixing };
  const game = { body: { jobs, state: {} }, live: { dt: 1 / 60 }, things: { grips: () => (page ? list : []) }, session: { night: { jobs: nj } } };
  globalThis.__xrBodies = page ? bodies : new Map();
  const scene = new THREE.Scene(), fix = makeFix({ scene, game });
  const B = { phase: 'free', focus: { kind: 'job', o: { code } }, steps: 0 };
  // the night poses its parts for a picture (src/game/things.js, settle): alpha, how far the picture is between two steps of the rules
  const pose = (alpha, first) => {
    const live = J.fixedAt < 0, work = N.was + (J.prog - N.was) * alpha, way = secs - DT, count = Math.min(1, J.prog / secs);
    for (const q of parts) {
      q.out.inTurn = live && count >= q.lo && count < q.hi;
      let in_, want;
      if (q.only || !live) { const share = !live ? 1 : Math.min(1, work / way); in_ = !q.back || (live && N.fixing && share < q.hi); want = in_ ? Math.max(0, Math.min(1, (share - q.lo) / (q.hi - q.lo))) : 0; }
      else { const a = q.lo * secs, b = q.last ? way : q.hi * secs; in_ = !q.back || (N.fixing && work < b); want = in_ && b > a ? Math.max(0, Math.min(1, (work - a) / (b - a))) : 0; }
      const most = 1 / 60 / TRIP;
      q.k = q.k === null || first || (!q.back && want >= q.k) ? want : q.k + Math.max(-most, Math.min(most, want - q.k));
      const v = q.m.from + (q.m.to - q.m.from) * q.k;
      if (q.m.kind === 'slide') q.b.position.copy(q.base).addScaledVector(q.axis, v); else { q.b.position.copy(q.base); q.b.quaternion.setFromAxisAngle(new THREE.Vector3(...AX[q.m.axis]), THREE.MathUtils.degToRad(v)); }
      q.b.updateMatrixWorld(true);
      const at = q.b.localToWorld(new THREE.Vector3(...q.m.grip));
      Object.assign(q.out, { at: [at.x, at.y, at.z], value: v, progress: q.k });
    }
  };
  const picture = (first = false) => { globalThis.__xrBodies = page ? bodies : new Map(); pose((N.step % PER) / PER, first); fix.frame({ presenting: true, dt: 1 / 60, at: [job.x, job.z] }); };
  const TIP = XR.fix.tipGlove, hands = (tip, hand) => ({ left: tip ? { grip: [tip[0] - (hand === 'right' ? -TIP[0] : TIP[0]), tip[1] - TIP[1], tip[2] - TIP[2]], tip: [...tip], rot: [0, 0, 0, 1] } : null, right: null, head: [job.x, 1.6, job.z] });
  const FLAGS = { closed: false, grab: false, full: false, closedR: false, grabR: false };
  // the hand asked once, nothing else moved (the night does not go on)
  const ask = (tip, hand = 'left') => { globalThis.__xrBodies = page ? bodies : new Map(); const use = !!fix.step(B, hands(tip, hand), FLAGS); const p = fix.state().pieces[code]; return { use, pressed: p.pressed, p }; };
  // one body step and its picture
  const tick = (tip, hand = 'left') => {
    N.step++; B.steps = N.step;
    const use = !!fix.step(B, hands(tip, hand), FLAGS);
    if (N.step % PER === 0) {
      if (use && J.fixedAt < 0) { N.fixing = true; N.was = J.prog; J.prog += DT; if (J.prog >= secs - 1e-9) { J.fixedAt = N.step / 60; N.fixing = false; N.was = J.prog; } }
      else { N.fixing = false; N.was = J.prog; }
    }
    picture();
    return use;
  };
  picture(true);
  // where the data files have a button's face at rest and the way it looks out (not asked of fix.js)
  const rest = (i) => { const q = parts[i], lift = Math.max(0, PROPS[q.m.body].box[1][2] - q.m.grip[2]), sg = q.m.from > q.m.to ? 1 : -1, n = q.axis.clone().multiplyScalar(sg);
    const save = q.b.position.clone(); q.b.position.copy(q.base); q.b.updateMatrixWorld(true); const g = q.b.localToWorld(new THREE.Vector3(...q.m.grip)); q.b.position.copy(save); q.b.updateMatrixWorld(true);
    return { face: [g.x + n.x * lift, g.y + n.y * lift, g.z + n.z * lift], n: [n.x, n.y, n.z], lift, travel: Math.abs(q.m.to - q.m.from) }; };
  // a point `d` m past the rest face of button i, `up` m over its line
  const past = (i, d, up = 0) => { const { face, n } = rest(i); return [face[0] - n[0] * d, face[1] - n[1] * d + up, face[2] - n[2] * d]; };
  return { code, job, secs, parts, J, N, fix, scene, tick, ask, rest, past, piece: () => fix.state().pieces[code], ring: () => scene.getObjectByName(`ring ${code}`) ?? null };
};

// the tip held at one point until the fault is fixed, the count leaves button i, `stop` says so, or `most` steps have gone
const hold = (W, i, tip, { most = 1500, stop = null, hand = 'left', ends = true } = {}) => {
  const rows = [], prog0 = W.J.prog;
  for (let s = 0; s < most; s++) {
    // asked: how far in the cap was when the hand was asked at this step (as the picture before had it); push: after this step's picture
    const asked = W.piece().parts[i].push, use = W.tick(tip, hand), p = W.piece(), t = p.parts[i];
    rows.push({ step: W.N.step, use, pressed: p.pressed, turn: p.turn, prog: W.J.prog, asked, push: t.push, depth: t.depth, fromRest: t.fromRest, side: t.side, face: t.face });
    if (W.J.fixedAt >= 0 || (ends && p.turn !== i) || stop?.(rows)) break;
  }
  const rises = []; let w = prog0, drops = 0, falls = 0, useWas = false, pushWas = null;
  for (const q of rows) { if (q.prog > w + 1e-9) { rises.push(q.step); w = q.prog; } if (!q.use && useWas) drops++; useWas = q.use; if (pushWas != null && q.turn === i && q.push < pushWas - 1e-9) falls++; pushWas = q.push; }      // (falls: while the count is in this button; it comes out when its share is over)
  const quarters = Math.round((w - prog0) / DT), rulesSteps = rises.length ? Math.round((rises[rises.length - 1] - rises[0]) / PER) + 1 : 0;
  return { rows, quarters, rulesSteps, missed: rulesSteps - quarters, drops, falls, pushMost: Math.max(0, ...rows.map((q) => q.push)), pushEnd: rows[rows.length - 1].push, useSteps: rows.filter((q) => q.use).length, pressedSteps: rows.filter((q) => q.pressed >= 0).length };
};

let passed = 0; const failed = [], notes = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };

// ---- the numbers this check is written against (not changed by R522) ----
ok('numbers: fix.in, fix.press, fix.through, m', [XR.fix.in, XR.fix.press, XR.fix.through], [0.006, 0.05, 0.12]);
ok('rules: a step of the rules s, a part\'s whole way s', [DT, TRIP, PER], [0.25, 0.25, 15]);

// the buttons: the fault, how many quarter seconds each button's share is, mm of travel (written here, checked against the files)
const BUTTONS = { J5: { q: [24], travel: [5] }, J10: { q: [10, 10], travel: [3, 3] }, J6: { q: [4, 4, 4, 4], travel: [2, 2, 2, 2] }, J11: { q: [32], travel: [2] }, J3: { q: [12], travel: [10] } };
const J5_REST = [0.268, 1.25, 7.70], J5_STILL = [0.260, 1.25, 7.70];
const startOf = (W, i) => W.parts[i].lo * W.secs;

for (const [code, B] of Object.entries(BUTTONS)) {
  const W0 = room(code), p0 = W0.piece();
  ok(`${code}: the hand takes the night's own parts`, [p0.real, p0.broken, p0.turn], [true, true, 0]);
  ok(`${code}: mm of travel of its buttons (data/rooms.json)`, B.q.map((_, i) => mm(W0.rest(i).travel)), B.travel);
  if (code === 'J5') ok('J5: the rest face of the data files is (0.268, 1.25, 7.70), looking out along +x, and the still point is 8 mm past it', [W0.rest(0).face.map(mm), W0.rest(0).n.map(u6), mm(J5_REST[0] - J5_STILL[0])], [J5_REST.map((v) => v * 1000), [1, 0, 0], 8]);
  for (let i = 0; i < B.q.length; i++) {
    const R = W0.rest(i), t0 = p0.parts[i], tag = `${code} button ${i + 1}`, mid = XR.fix.in + R.travel / 2;
    ok(`${tag}: a button of the night's that goes back by itself`, [t0.kind, t0.back], ['button', true]);
    ok(`${tag}: the page has its face at rest where the data files do, looking out the same way`, [t0.face.map(mm), t0.looks.map(u6), mm(t0.push)], [R.face.map(mm), R.n.map(u6), 0]);

    // (a) a tip put once and held still, at five depths past the rest face, from the first second of the button's share
    for (const [what, d] of [['6.001 mm, just in', 0.006001], ['6.5 mm, shallow', 0.0065], ['midway in the old band', mid], ['just under the old band\'s end', XR.fix.in + R.travel - 0.0001], ['8 mm', 0.008], ['25 mm, deep', 0.025]]) {
      const W = room(code, { prog: startOf(W0, i) }), h = hold(W, i, code === 'J5' && d === 0.008 ? J5_STILL : W.past(i, d));
      ok(`${tag}, still, ${what}: quarter seconds counted, missed, use dropped, the cap fell back`, [h.quarters, h.missed, h.drops, h.falls], [B.q[i], 0, 0, 0]);
      // the diagnostics: `fromRest` is the tip's way past the rest face and never changes; `depth` is the way past the cap as posed and goes down as the cap goes in
      const live = h.rows.filter((q) => q.turn === i);
      ok(`${tag}, still, ${what}: fromRest is the depth the tip was put at, in every picture; depth is fromRest less how far the cap is in`, [live.every((q) => near(q.fromRest, d, 1e-7)), live.every((q) => near(q.depth, q.fromRest - q.asked, 1e-9))], [true, true]);
      if (d === mid) {
        ok(`${tag}, still, midway: the cap goes in under the count (mm at most, over 0.5) and its face goes with it`, [h.pushMost > 0.0005, live.every((q) => near(Math.hypot(q.face[0] - R.face[0], q.face[1] - R.face[1], q.face[2] - R.face[2]), q.push, 1e-8))], [true, true]);      // (to 10 millionths of a mm: the body's points are 32-bit numbers)
        ok(`${tag}, still, midway: the tip is under 6 mm past the moving cap at some picture (the old measure would have let go)`, live.some((q) => q.depth < XR.fix.in), true);
      }
      if (code === 'J5' && d === 0.008) notes.push(`J5, the tip still at (0.260, 1.25, 7.70), 8 mm past the rest face: ${h.quarters} quarter seconds counted in ${h.rulesSteps} steps of the rules (missed ${h.missed}), use dropped ${h.drops} times, the cap fell back ${h.falls} times, in ${mm(h.pushMost)} mm at most; past the moving cap ${mm(Math.min(...live.map((q) => q.depth)))} to ${mm(Math.max(...live.map((q) => q.depth)))} mm`);
    }
    // (b) the other hand, and a tip 10 mm to each side of the button's line
    for (const [what, hand, up] of [['the right grip', 'right', 0], ['the left grip, 10 mm over the line', 'left', 0.01], ['the right grip, 10 mm under the line', 'right', -0.01]]) {
      const W = room(code, { prog: startOf(W0, i) }), h = hold(W, i, W.past(i, mid, up), { hand });
      ok(`${tag}, still, midway, ${what}: quarter seconds counted, missed, use dropped, the cap fell back`, [h.quarters, h.missed, h.drops, h.falls], [B.q[i], 0, 0, 0]);
    }
    // (c) a half press: nothing counted, no button pressed, the cap stays out
    for (const d of [0, 0.003, 0.0055, 0.005999]) {
      const W = room(code, { prog: startOf(W0, i) }), h = hold(W, i, W.past(i, d), { most: 60 });
      ok(`${tag}, half press ${mm(d)} mm: quarter seconds counted, steps pressed, steps of use, mm the cap went in`, [h.quarters, h.pressedSteps, h.useSteps, mm(h.pushMost)], [0, 0, 0, 0]);
    }
    // (d) taken away after the press had begun (two quarter seconds counted, the cap in)
    const far = code === 'J6' ? (i < 2 ? 1 : -1) : 1;      // the side with no other button (J6: two rows of keys)
    for (const [what, at] of [['20 mm in front of the rest face', (W) => W.past(i, -0.02)], ['back to 5.5 mm past the rest face', (W) => W.past(i, 0.0055)], ['50.1 mm off its line', (W) => W.past(i, mid, far * 0.0501)], ['120.1 mm past the rest face', (W) => W.past(i, 0.1201)], ['no hand', () => null]]) {
      const W = room(code, { prog: startOf(W0, i) }), on = hold(W, i, W.past(i, mid), { stop: (rows) => rows[rows.length - 1].prog >= startOf(W0, i) + 2 * DT - 1e-9 });
      const was = W.J.prog, capIn = on.rows[on.rows.length - 1].push, off = hold(W, i, at(W), { most: 45, ends: false });
      ok(`${tag}, taken away (${what}) after 2 quarter seconds: the cap was in; then steps of use, more quarter seconds, mm the cap is in at the end, the count kept`, [capIn > 0, off.useSteps, off.quarters, mm(off.pushEnd), W.J.prog === was], [true, 0, 0, 0, true]);
      // and pressed again at the same still point: the count goes on with none missed
      const again = hold(W, i, W.past(i, mid));
      ok(`${tag}, pressed again after (${what}): missed, use dropped, the cap fell back, the share counted to its end`, [again.missed, again.drops, again.falls, W.J.fixedAt >= 0 || W.piece().turn !== i], [0, 0, 0, true]);
    }
    // (e) the limits, asked from the REST face, the same with the cap out and with the cap in (the hand asked once, the night not going on)
    const LIMITS = [['5.999 mm past', 0.005999, 0, false], ['6.001 mm past', 0.006001, 0, true], ['10 mm past, 49.9 mm off the line', 0.01, far * 0.0499, true], ['10 mm past, 50.1 mm off the line', 0.01, far * 0.0501, false], ['119.9 mm past', 0.1199, 0, true], ['120.1 mm past', 0.1201, 0, false], ['0.1 mm in front', -0.0001, 0, false]];
    {
      const W = room(code, { prog: startOf(W0, i) });
      ok(`${tag}, the limits with the cap out: pressed?`, LIMITS.map(([, d, up]) => W.ask(W.past(i, d, up)).pressed === i), LIMITS.map((l) => l[3]));
      const on = hold(W, i, W.past(i, 0.025), { stop: (rows) => rows[rows.length - 1].push >= Math.min(0.001, R.travel * 0.4) });
      const capIn = on.rows[on.rows.length - 1].push;
      ok(`${tag}, the limits with the cap in (over 0.1 mm): pressed?`, [capIn > 0.0001, ...LIMITS.map(([, d, up]) => W.ask(W.past(i, d, up)).pressed === i)], [true, ...LIMITS.map((l) => l[3])]);
      const a = W.ask(W.past(i, 0.0065)), t = a.p.parts[i];
      ok(`${tag}, the cap in, a tip 6.5 mm past the rest face: pressed, use, fromRest mm; and depth is less by the cap's way in`, [a.pressed === i, a.use, mm(t.fromRest), near(t.depth, t.fromRest - t.push, 1e-9), t.depth < t.fromRest], [true, true, 6.5, true, true]);
    }
    // (f) the ring goes with the cap, and nothing of the body is written by fix.js
    {
      const W = room(code, { prog: startOf(W0, i) }), ring = W.ring(), seenAt = [];
      const h = hold(W, i, W.past(i, mid), { stop: () => { const t = W.piece().parts[i], q = W.parts[i].b.position; seenAt.push(!ring || (ring.visible && near(ring.position.distanceTo(new THREE.Vector3(...t.face)), 0, 1e-9))); return false; } });
      ok(`${tag}: my ring is drawn at the cap's face in every picture of the hold (a fault with a ring), and the cap did go in`, [seenAt.every(Boolean), h.pushMost > 0.0005, !!ring], [true, true, code !== 'J3']);
    }
  }
}

// ---- the next button (J10, J6): the count goes over, the tip is put once on the next button ----
for (const code of ['J10', 'J6']) {
  const W = room(code), n = BUTTONS[code].q.length; let total = 0, missed = 0, drops = 0, falls = 0; const others = [];
  for (let i = 0; i < n; i++) {
    const h = hold(W, i, W.past(i, i % 2 ? 0.0065 : XR.fix.in + W.rest(i).travel / 2));
    total += h.quarters; missed += h.missed; drops += h.drops; falls += h.falls;
    // a button the count is not in: fromRest is depth (as before), also while it springs back out after its share
    if (i + 1 < n) { const after = hold(W, i + 1, W.past(i, 0.025), { most: 20, ends: false }); others.push(after.rows.every((q) => { const t = W.piece().parts[i]; return q.pressed !== i + 1 && !q.use; }), after.quarters === 0); const t = W.piece().parts[i]; others.push(near(t.fromRest, t.depth, 0)); }
  }
  ok(`${code}, each button in its turn, the tip put once on each: quarter seconds counted, missed, use dropped, the cap fell back, fixed`, [total, missed, drops, falls, W.J.fixedAt >= 0], [W.secs * 4, 0, 0, 0, true]);
  ok(`${code}: a tip left on the button whose share is over counts nothing and is asked from the cap as before`, others.every(Boolean), true);
}
// a button the count is not in, while it springs back: fromRest === depth at every picture (J10's first, the tip deep in it)
{
  const W = room('J10'), h = hold(W, 0, W.past(0, 0.025)), rows = [];
  for (let s = 0; s < 20; s++) { W.tick(W.past(0, 0.025)); const t = W.piece().parts[0]; rows.push([t.push > 0, t.fromRest === t.depth, W.piece().turn]); }
  ok('J10: the first button after its share: seen still in at some picture; fromRest is depth at every picture; the count is in the second', [h.quarters, rows.some((q) => q[0]), rows.every((q) => q[1]), rows.every((q) => q[2] === 1)], [10, true, true, true]);
}

// ---- what is NOT changed ----
// a button of the night's that does not go back by itself (a made-up line: J5's, with back false): asked from the cap as before
{
  const W = room('J5', { back: false }), h = hold(W, 0, W.past(0, 0.025), { most: 120 });
  ok('a night\'s button that stays in (made up from J5\'s line): the cap went in; fromRest is depth at every picture', [h.pushMost > 0.0005, h.rows.every((q) => q.fromRest === q.depth)], [true, true]);
}
// my own cap, where the page holds no button of the room's: it goes in under the finger, and fromRest is depth
{
  const W = room('J5', { page: false }), spec = XR.fix.jobs.J5, job = W.job, l = Math.hypot(job.x - job.wx, job.z - job.wz), n = [(job.x - job.wx) / l, (job.z - job.wz) / l];
  const p0 = W.piece(), f = p0.parts[0].face, tip = [f[0] - n[0] * 0.01, f[1], f[2] - n[1] * 0.01], h = hold(W, 0, tip, { most: 60 });
  ok('J5 with no body on the page: not the night\'s; the cap goes in 10 mm under a tip 10 mm in; fromRest is depth; 4 quarter seconds in 60 steps', [p0.real, mm(h.rows[h.rows.length - 1].push), h.rows.every((q) => q.fromRest === q.depth), h.quarters, spec.kind], [false, 10, true, 4, 'buttons']);
}
// a button first seen while it is in (never yet seen at rest): asked from the cap, as before, until it has been seen out
{
  const W = room('J5', { prog: 3, fixing: true }), a = W.ask(W.past(0, 0.008)), t = a.p.parts[0];
  ok('J5 first seen already in: fromRest is depth (its rest place is not known yet)', [t.fromRest === t.depth, t.depth != null], [true, true]);
}
// the same button turned to look the other way (made up: the body turned half round where it stands)
{
  const W = room('J5', { rot: 180 }), R = W.rest(0), h = hold(W, 0, W.past(0, 0.008));
  ok('J5 turned half round (made up): looks out along -x; still 8 mm: quarter seconds, missed, use dropped, the cap fell back', [R.n.map(u6), h.quarters, h.missed, h.drops, h.falls], [[-1, 0, 0], 24, 0, 0, 0]);
}
// no hand at all: every field of the finger is null
{
  const W = room('J5'), a = W.ask(null), t = a.p.parts[0];
  ok('J5, no hand: side, depth, fromRest, pressed, use', [t.side, t.depth, t.fromRest, a.pressed, a.use], [null, null, null, -1, false]);
}

for (const n of notes) console.log(`MEASURE  ${n} (the model of the night)`);
for (const f of failed) console.log(`FAIL  ${f}`);
console.log(`xrrest: ${passed} passed, ${failed.length} failed, ${Date.now() - T0} ms (node ${process.version}; no browser; the night is a model)`);
process.exit(failed.length ? 1 : 0);
