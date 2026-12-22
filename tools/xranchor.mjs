// node tools/xranchor.mjs [--name NAME]      R413, the headset's half (the lead's mails 662, 678, 685, 689, 808, 810, 813, 887).
//
// In Node, no browser and no headset: the real rules, body and session (src/game, src/sim), and the headset's own input, source,
// hands, rig and way (src/xr) fed with made-up controller pictures, as tools/lib/action-reach-check.mjs feeds them. Both hands.
//
// What it asks, with the night's half of R413 on the tree (body.takeable(), makers[i].tall and .air, the intent's `held`):
//   the hand is offered (light, buzz, grip) the one thing the body would take, and none in the air, none with the body out of
//   reach or behind a wall; the thing hangs from the hand, its top at the hand and its foot where the source tells the body
//   it is, at the step of the grip, at every step it is carried and at the step it is let go; it is let go from there (a
//   still hand: no rise); a throw has the speed and the way it had; a low hand stands it on the floor; a hand that is lost
//   throws nothing and tells no place, comes back closed and keeps the thing, comes back open and lets it fall once, still;
//   a letting-go that was due when the headset went off is made once, still, at the fresh hand at the first step back (mail
//   887); nothing is owed across the hands being changed over; a grip at the edge of the body's reach, and
//   between two things that lie side by side, takes what it was offered or nothing.
// Lines: PASS or FAIL where there is a rule to hold; NOTE where a number is only measured. Ends `XR ANCHOR PAIR PASS` or
// `XR ANCHOR PAIR FAIL` (exit 0 or 1). On a tree without the night's half it ends `XR ANCHOR ALONE ...`: only that the hand
// tells no `held`, is offered and takes what it did, and lets go from the hand as before.
//   --xr COMMIT   the same script with the headset's modules (src/xr) as that commit has them: what it was before the change.
//   --legacy-carry   the lost-hand line as it was before R575 (the thing beside the body, 0.45 m under the eye, while the
//   hand is lost): to replay a game from before the carry. Without it: the thing at the foot under the last real grip, each step.
// Record: out/work/xranchor-NAME.json (never written over).
//
// What it does not show: the picture. The mesh 'held thing' is stood here as src/game/things.js stands it (READ there: at the
// body's place of the thing, half its height up), not by things.js itself; the shapes a page shows give `tall` on a page only
// (here it is set by the check: the night's box, 0.30 m, and the height of the kind in data/props.json). A headset: nothing.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3, Object3D } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { BODY_DT } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const { values: { name, xr, 'legacy-carry': legacyCarry } } = parseArgs({ options: { name: { type: 'string' }, xr: { type: 'string' }, 'legacy-carry': { type: 'boolean' } } });
if (xr !== undefined && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants a whole commit hash');
const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trimEnd();
const out = path.join(ROOT, 'out/work', `xranchor-${name ?? (xr ? xr.slice(0, 8) : 'run')}.json`);
if (fs.existsSync(out)) throw new Error(`${out} is there already: give another --name`);
const map = J('data/map.json'), rules = J('config/rules.json'), PROPS = J('data/props.json');
rules.wakes = rules.wakes.map(() => 1e6);                    // the check's own: no creature wakes in these short nights
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), body = makeBody({ map, rules, nav, sight, free });
const PAIRED = typeof body.takeable === 'function' && Number.isFinite(body.makers[0].tall);
const BOX = PAIRED ? body.makers[0].tall : 0.3, G = rules.hand.gravity, USE = rules.hand.use, EPS = 1e-9;
const kindTall = (code) => Object.values(PROPS).find((p) => p.copies && p.place.some((q) => q.code === code))?.box[1][1] ?? null;
const THINGS = body.makers.filter((m) => m.canThrow).map((m) => ({ i: m.i, code: m.code, kind: m.kind, name: m.name, x: m.x, z: m.z, take: m.take, node: m.node, kindTall: kindTall(m.code) }));
const r6 = (v) => (typeof v === 'number' ? +v.toFixed(6) : Array.isArray(v) ? v.map(r6) : v), cm = (m) => +(m * 100).toFixed(2), mm = (m) => +(m * 1000).toFixed(3);
const far2 = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]), same3 = (a, b, e = EPS) => !!a && !!b && Math.abs(a[0] - b[0]) <= e && Math.abs(a[1] - b[1]) <= e && Math.abs(a[2] - b[2]) <= e;
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix', 'hide'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const report = { head: git('rev-parse', 'HEAD'), xr: xr ?? 'the tree\'s own', dirty: git('status', '--porcelain', '--', 'src', 'data', 'config') !== '', paired: PAIRED, lines: [], cases: {} };
let failed = 0;
const line = (ok, text, value) => { if (ok === false) failed++; report.lines.push({ ok, text, value }); console.log(`${ok === null ? 'NOTE' : ok ? 'PASS' : 'FAIL'}  ${text}${value === undefined ? '' : ': ' + (typeof value === 'string' ? value : JSON.stringify(value))}`); };

const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  // --xr COMMIT: the headset's modules as that commit has them (the same script against the modules before the change)
  plugins: [{ name: 'xranchor', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
try {
  const [{ XR, handReach }, { makeWay }, { makeHands }, { makeInput, makeSource }, { makeBody: makeRig }, { makeFix }, { makeHide }] = await Promise.all(MODULES.map((n) => server.ssrLoadModule('/' + n)));
  report.replaced = [...replaced].sort();
  if (xr) console.log(`the headset's modules of ${xr.slice(0, 8)}: ${report.replaced.length} of ${MODULES.length} read from git`);
  const reachOf = (o) => handReach(o.take, USE);
  report.numbers = { box: BOX, gravity: G, step: BODY_DT, reach: XR.hand.reach, handFloor: XR.hide.handFloor, swing: { ...XR.swing }, walk: rules.player.walk, run: rules.player.run, things: THINGS.map((o) => ({ code: o.code, kind: o.kind, take: r6(o.take), handReach: r6(reachOf(o)), kindTall: o.kindTall })) };

  // one night, one hand that uses. strip: the same source with `held` taken out of what it tells (the rules as they are without it)
  function open(hand, { strip = false, seed = 1 } = {}) {
    XR.hands.light = hand === 'right' ? 'left' : 'right'; XR.buzz.on = true;
    const scene = new Scene(), rig = new Group(), game = { body, live: rules, tablet: { group: new Group() }, things: { group: new Group() } }; scene.add(rig, game.tablet.group);
    const mesh = new Object3D(); mesh.name = 'held thing'; mesh.visible = false; game.things.group.add(mesh);
    const r = makeRig({ free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye });
    const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game }), { lookOut } = makeHide({ scene }), way = makeWay({ scene, game, lookOut });
    if (typeof hands.noThingAt === 'function' && typeof way.absent === 'function') hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const source = makeSource({ body: r, input, hands, fix, way });
    const told = Object.create(source); told.read = (b) => { const i = source.read(b); if (strip && i) i.held = null; return i; };
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const session = game.session = openSession({ sim, nav, map, rules, seed, body, source: told }), b = body.state;
    if (PAIRED) for (const m of body.makers) if (m.canThrow) m.tall = BOX;
    const stand = () => { rig.position.set(r.state.rx, r.state.ry, r.state.rz); rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true); };
    const put = (x, z, tx, tz) => { const ok = body.put(x, z, tx, tz); r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw); stand(); return ok; };
    const buzz = [], pads = ['left', 'right'].map((handedness) => { const pose = { transform: { position: new Vector3(), orientation: { x: 0, y: 0, z: 0, w: 1 } } };
      return { handedness, targetRaySpace: pose, gripSpace: pose, gamepad: { axes: [0, 0, 0, 0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })), hapticActuators: [{ pulse: () => { buzz.push(handedness); return Promise.resolve(true); } }] } }; });
    const stick = pads[0];                                  // the left controller's stick moves the body, whichever hand uses
    let c = pads.find((p) => p.handedness === hand);
    const lit = () => { let n = 0; rig.traverse((o) => { if (o.material?.emissiveIntensity === 0.35) n++; }); return n > 0; };
    const watch = new Set();
    // One picture. at: the using hand in the world; closed: its grip; seen: the controller gives its place; pad: the controller
    // is there at all; steps: body steps in this picture (0: a picture between two steps); move: the stick [right, ahead];
    // run: the stick's click; floor: the floor of a spot that lowered the rig, as index.js gives it to hands.rest (else null);
    // also: the other controller { at, closed }
    function picture({ at = null, closed = false, seen = true, pad = true, steps = 1, move = [0, 0], run = false, floor = null, also = null } = {}) {
      if (at) c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...at)));
      Object.assign(c.gamepad.buttons[1], { pressed: closed, value: Number(closed) });
      const other = pads.find((p) => p !== c);
      if (also) { if (also.at) other.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...also.at))); Object.assign(other.gamepad.buttons[1], { pressed: !!also.closed, value: Number(!!also.closed) }); }
      stick.gamepad.axes[2] = move[0]; stick.gamepad.axes[3] = -move[1]; Object.assign(stick.gamepad.buttons[3], { pressed: run, value: Number(run) });
      const wish = input.read({ inputSources: pad ? pads : pads.filter((p) => p !== c) }, { getPose: (q) => (!seen && (q === c.targetRaySpace || q === c.gripSpace) ? null : q) }, {}, steps ? steps * BODY_DT : BODY_DT / 2);
      hands.rest(wish, floor);
      const there = at && seen && pad;
      const before = { takeable: PAIRED ? body.takeable() : null, offered: there ? (hands.offered ? hands.offered(at) : hands.nearThrowable(at) ? 0 : -1) : -1, holding: b.holding, body: [b.x, b.z], pulses: buzz.length };
      const rows = [];
      for (let k = 0; k < steps; k++) {
        hands.rest(wish, floor); session.step(); r.after(b, false); stand();
        const i = source.last;
        rows.push({ grab: !!i.grab, throw: i.throw ? { dir: [...i.throw.dir], speed: i.throw.speed } : false, hand: i.hand ? [...i.hand] : null, held: i.held ? [...i.held] : i.held, bodyHeld: b.held ? [...b.held] : b.held, holding: b.holding, body: [b.x, b.z],
          things: [...watch].map((j) => { const m = body.makers[j]; return { i: j, x: m.x, y: m.y, z: m.z, air: m.air, broken: m.broken }; }) });
      }
      // the game's picture of the thing in the hand, as things.js stands it (READ: its place in the body, half its height up)
      if (b.holding >= 0) { const m = body.makers[b.holding]; mesh.position.set(m.x, m.y + (m.tall ?? BOX) / 2, m.z); mesh.visible = true; } else mesh.visible = false;
      hands.frame(wish, true, null);
      way.frame({ presenting: true, dt: steps ? steps * BODY_DT : BODY_DT / 2, head: [r.state.hx, r.state.hz], b });
      const hs = hands.state;
      return { before, rows, last: rows[rows.length - 1] ?? null,
        after: { holding: b.holding, body: [b.x, b.z], phase: b.phase, takeable: PAIRED ? body.takeable() : null, offer: hs.offer ?? null, canTake: !!hs.canTake, near: hs.near ? hs.near.kind : null, lit: lit(), pulses: buzz.length, hand: hs.hand ? [...hs.hand] : null,
          top: hs.heldAt ? [...hs.heldAt] : null, foot: hs.heldFootAt ? [...hs.heldFootAt] : null, drawn: mesh.visible ? b.holding : -1, mesh: mesh.visible ? mesh.position.toArray() : null, grabHeld: wish.grab, swing: wish.swing.speed } };
    }
    return { picture, put, b, r, rig, hands, input, source, session, buzz, watch, pads, swap: () => { XR.hands.light = XR.hands.light === 'right' ? 'left' : 'right'; c = pads.find((p) => p !== c); }, leave: () => { hands.reset(); source.reset?.(); }, enter: () => { input.reset(); hands.reset(); source.reset?.(); } };
  }
  // where the hand is put for thing o with the body at b: toward the body from the thing, inside the hand's reach of it
  const handAt = (o, b, y = 1.05, d = null) => { const dx = b.x - o.x, dz = b.z - o.z, l = Math.hypot(dx, dz) || 1, k = d ?? Math.min(reachOf(o) - 0.02, l); return [o.x + (dx / l) * k, y, o.z + (dz / l) * k]; };
  const footOf = (h, tall, floor = 0) => [h[0], Math.max(h[1] - tall, floor), h[2]];
  const atHome = (g, o) => g.put(nav.x[o.node], nav.y[o.node], o.x, o.z);
  // the hand comes to the thing and the grip closes on it: the pictures of it
  function take(g, o, y = 1.05) {
    g.watch.add(o.i);
    const P = handAt(o, g.b, y), away = handAt(o, g.b, y, reachOf(o) + 0.3);
    const p0 = g.picture({ at: away }), p1 = g.picture({ at: P }), p2 = g.picture({ at: P }), p3 = g.picture({ at: P, closed: true });
    return { P, p0, p1, p2, p3 };
  }
  const HANDS = ['left', 'right'];

  if (!PAIRED) {
    // ---- the headset's half alone, on a body that has no reader and tells no height: all as it was
    const bad = [];
    for (const hand of HANDS) for (const o of THINGS) {
      const g = open(hand); if (!atHome(g, o)) { bad.push(`${o.code} ${hand}: could not stand there`); continue; }
      const t = take(g, o), ps = [t.p0, t.p1, t.p2, t.p3];
      for (let k = 0; k < 8; k++) ps.push(g.picture({ at: [t.P[0], 1.05 + 0.02 * k, t.P[2]], closed: true }));
      const let1 = g.picture({ at: [t.P[0], 1.21, t.P[2]], closed: false }); ps.push(let1);
      const heldTold = ps.flatMap((p) => p.rows).filter((q) => q.held !== null && q.held !== undefined).length;
      if (heldTold || t.p3.after.holding !== o.i || !t.p1.after.canTake || t.p1.after.pulses - t.p0.after.pulses !== 1 || !let1.last.throw || let1.after.holding !== -1) bad.push(`${o.code} ${hand}: held told ${heldTold}, holding ${t.p3.after.holding}, offered ${t.p1.after.canTake}, let go ${!!let1.last.throw}`);
      const m = let1.last.things[0]; if (!(m.y > 1.2)) bad.push(`${o.code} ${hand}: let go at ${m.y}, not from the hand`);
    }
    line(bad.length === 0, `without the night's half (no body.takeable(), no tall): each of the ${THINGS.length} things, both hands, is offered at the hand, taken by the grip, told no \`held\` at any step, and let go from the hand itself as before`, bad.length ? bad.slice(0, 4) : `${THINGS.length * 2} of ${THINGS.length * 2}`);
  } else {
    // ---- 1. offered, taken, carried, let fall from a still hand, not taken in the air, taken again ----
    const C1 = report.cases.carry = [];
    for (const hand of HANDS) for (const o of THINGS) for (const tall of [...new Set([BOX, o.kindTall ?? BOX])]) {
      const row = { hand, code: o.code, kind: o.kind, tall, bad: [] }; C1.push(row);
      const say = (ok, what) => { if (!ok) row.bad.push(what); };
      const g = open(hand); if (!atHome(g, o)) { say(false, 'could not stand at its place'); continue; }
      body.makers[o.i].tall = tall;
      const t = take(g, o), P = t.P;
      row.offer = { before: t.p0.after.offer, at: t.p1.after.offer, takeable: t.p1.after.takeable, lit: t.p1.after.lit, buzz: t.p1.after.pulses - t.p0.after.pulses, buzzStay: t.p2.after.pulses - t.p1.after.pulses };
      say(t.p0.after.offer === -1 && !t.p0.after.canTake, 'offered out of the hand\'s reach');
      say(t.p1.after.offer === o.i && t.p1.after.takeable === o.i && t.p1.after.lit && row.offer.buzz === 1 && row.offer.buzzStay === 0, 'not offered, lit and buzzed once at the hand');
      const s3 = t.p3.last, want3 = footOf(P, tall);
      row.grip = { offered: t.p3.before.offered, grab: s3.grab, took: s3.holding, held: r6(s3.held), bodyHeld: r6(s3.bodyHeld), thing: r6([s3.things[0].x, s3.things[0].y, s3.things[0].z]), drawnFoot: r6(t.p3.after.foot), topOverHandMm: t.p3.after.top ? mm(t.p3.after.top[1] - P[1]) : null };
      say(t.p3.before.offered === o.i && s3.grab && s3.holding === o.i, 'the grip did not take what it was offered');
      say(same3(s3.held, want3) && same3(s3.bodyHeld, want3) && same3([s3.things[0].x, s3.things[0].y, s3.things[0].z], want3), 'at the step of the grip the foot is not under the hand by its height');
      say(same3(t.p3.after.foot, want3) && t.p3.after.top && Math.abs(t.p3.after.top[1] - P[1]) < EPS && t.p3.after.drawn === o.i, 'drawn elsewhere at the picture of the grip');
      // carried: the hand goes round and up and down; the body stands
      let worst = 0, worstTop = 0, n = 0, pulses = t.p3.after.pulses;
      for (let k = 1; k <= 24; k++) {
        const a = k / 24 * Math.PI * 2, at = [P[0] + 0.15 * Math.sin(a), 1.0 + 0.4 * Math.sin(2 * a), P[2] + 0.1 * (1 - Math.cos(a))], p = g.picture({ at, closed: true }), s = p.last, want = footOf(at, tall), th = s.things[0];
        for (const q of [s.held, s.bodyHeld, [th.x, th.y, th.z], p.after.foot]) worst = Math.max(worst, q ? Math.hypot(q[0] - want[0], q[1] - want[1], q[2] - want[2]) : 1e9);
        worstTop = Math.max(worstTop, p.after.top ? Math.abs(p.after.top[1] - at[1]) : 1e9); n++;
        say(s.holding === o.i && !s.throw && !s.grab && same3(s.hand, at) && p.after.offer === -1 && !p.after.canTake, `carried, picture ${k}: not held as it should be`);
      }
      row.carry = { pictures: n, footOffMm: mm(worst), topOffHandMm: mm(worstTop), buzz: g.buzz.length - pulses };
      say(worst < EPS && worstTop < EPS && row.carry.buzz === 0, 'carried: the foot told, kept, and drawn is not one place under the hand, or it buzzed');
      // the height changes while it is carried (the page shows another shape): the next step tells the new one
      if (hand === 'left' && o.code === 'N12') {
        const other = tall === BOX ? (o.kindTall ?? 0.34) : BOX; body.makers[o.i].tall = other;
        const p = g.picture({ at: P, closed: true }); row.tallChanged = { to: other, held: r6(p.last.held), drawnFoot: r6(p.after.foot) };
        say(same3(p.last.held, footOf(P, other)) && same3(p.last.bodyHeld, footOf(P, other)) && same3(p.after.foot, footOf(P, other)), 'a height that changed was not told at the next step');
        body.makers[o.i].tall = tall;
      }
      // let fall from a still hand
      const Q = [P[0], 1.05, P[2]], foot = footOf(Q, tall);
      for (let k = 0; k < 6; k++) g.picture({ at: Q, closed: true });
      const let1 = g.picture({ at: Q, closed: false }), s1 = let1.last, th1 = s1.things[0];
      let top = th1.y, air = th1.air ? 1 : 0, side = Math.hypot(th1.x - foot[0], th1.z - foot[2]), midAir = null, k = 0, landed = !th1.air;
      while (!landed && k < 200) {
        const closing = k === 2, p = g.picture({ at: Q, closed: closing }), th = p.last.things[0];
        if (closing) midAir = { air: th.air, offered: p.before.offered, offer: p.after.offer, canTake: p.after.canTake, grab: p.last.grab, holding: p.last.holding, buzz: p.after.pulses - let1.after.pulses, takeable: p.before.takeable };
        if (th.air) { top = Math.max(top, th.y); side = Math.max(side, Math.hypot(th.x - foot[0], th.z - foot[2])); air++; } else landed = true;
        if (p.after.offer !== -1 && th.air) say(false, 'offered while in the air');
        k++;
      }
      row.drop = { foot: r6(foot), throw: s1.throw, firstStepFallMm: mm(foot[1] - th1.y), wantFallMm: mm(G * BODY_DT * BODY_DT), riseMm: mm(top - foot[1]), sideMm: mm(side), stepsInAir: air, midAir, landed, broke: body.makers[o.i].broken };
      say(s1.throw && s1.throw.speed === 0 && s1.holding === -1 && same3(s1.held, foot) && Math.abs(foot[1] - th1.y - G * BODY_DT * BODY_DT) < 1e-9 && top - foot[1] <= 0 && side < EPS && landed, 'let fall from a still hand: it did not start at the foot and fall straight');
      say(midAir && midAir.air && midAir.offered === -1 && midAir.offer === -1 && !midAir.canTake && !midAir.grab && midAir.holding === -1 && midAir.buzz === 0, 'in the air: offered, buzzed or gripped');
      // down again: a whole thing is offered and taken again; a broken one never
      // (the hand is still over it when it lands: the offer of a whole thing comes back at that picture, with its one buzz)
      const m = body.makers[o.i], H2 = [m.x, 0.5, m.z], q1 = g.picture({ at: H2 }), q2 = g.picture({ at: H2, closed: true }), s2 = q2.last;
      row.again = { broke: m.broken, offer: q1.after.offer, takeable: q1.after.takeable, buzz: q2.after.pulses - let1.after.pulses, took: s2.holding, held: r6(s2.held), topOverHandMm: q2.after.top ? mm(q2.after.top[1] - H2[1]) : null };
      if (m.broken) say(q1.after.offer === -1 && !q1.after.lit && row.again.buzz === 0 && !s2.grab && s2.holding === -1, 'a broken thing was offered or taken');
      else say(q1.after.offer === o.i && row.again.buzz === 1 && s2.grab && s2.holding === o.i && same3(s2.bodyHeld, footOf(H2, tall)), 'a whole thing on the floor was not offered and taken again');
    }
    const ok1 = (f) => C1.filter(f).length, all = C1.length, clean = C1.filter((q) => !q.bad.length);
    const range = (list) => (list.length ? `${Math.min(...list)} to ${Math.max(...list)}` : 'none');
    line(clean.length === all, `each thing that can be thrown (${THINGS.length}), with the night's box's height and with its kind's, both hands (${all} runs): offered only at the hand and as the body's own choice (takeable()), lit, one buzz; the grip takes that thing; at the step of the grip and at every carried step the foot told, the foot the body keeps, the body's place of the thing and the foot drawn are one place under the hand by the thing's height (worst ${Math.max(...C1.map((q) => q.carry?.footOffMm ?? 1e9))} mm; top at the hand, worst ${Math.max(...C1.map((q) => q.carry?.topOffHandMm ?? 1e9))} mm); no buzz while carried`, clean.length === all ? `${all} of ${all}` : C1.filter((q) => q.bad.length).slice(0, 4).map((q) => `${q.code} ${q.hand} ${q.tall}: ${q.bad[0]}`));
    line(ok1((q) => q.drop && q.drop.riseMm <= 0 && q.drop.sideMm < 1e-6) === all, `let fall from a still hand: it starts at the foot it hung at and never rises (rise ${range(C1.map((q) => q.drop?.riseMm ?? 1e9))} mm, first step down ${range(C1.map((q) => q.drop?.firstStepFallMm ?? 1e9))} mm, worked out ${mm(G * BODY_DT * BODY_DT)} mm; sideways ${Math.max(...C1.map((q) => q.drop?.sideMm ?? 1e9))} mm)`, `${ok1((q) => q.drop && q.drop.riseMm <= 0)} of ${all}; steps in the air ${range(C1.map((q) => q.drop?.stepsInAir ?? -1))}`);
    line(ok1((q) => q.drop?.midAir && q.drop.midAir.air && q.drop.midAir.offer === -1 && !q.drop.midAir.grab && q.drop.midAir.buzz === 0 && q.drop.midAir.holding === -1) === all, 'in the air, the hand still over it and the grip closing: not offered, no light, no buzz, no grip told, nothing taken', `${ok1((q) => q.drop?.midAir && q.drop.midAir.offer === -1 && !q.drop.midAir.grab && q.drop.midAir.buzz === 0)} of ${all}`);
    const broke = [...new Set(C1.filter((q) => q.again?.broke).map((q) => q.code))], whole = [...new Set(C1.filter((q) => q.again && !q.again.broke).map((q) => q.code))];
    line(ok1((q) => q.again && (q.again.broke ? q.again.offer === -1 && q.again.took === -1 && q.again.buzz === 0 : q.again.offer !== -1 && q.again.took !== -1 && q.again.buzz === 1)) === all, `down again: the whole ones (${whole.join(', ')}) are offered with one buzz and taken again from the floor; the broken ones (${broke.join(', ')}) are never offered, buzzed or taken`, `${ok1((q) => q.again && (q.again.broke ? q.again.took === -1 : q.again.took !== -1))} of ${all}`);

    // ---- 2. the same drop and the same throw, with `held` and with it taken out: what changes, and that the swing does not ----
    const C2 = report.cases.throws = [];
    function swingRun(hand, o, { strip, move = [0, 0], drop = false }) {
      const g = open(hand, { strip }); if (!atHome(g, o)) return null;
      const t = take(g, o), s = g.b, dx = s.x - o.x, dz = s.z - o.z, l = Math.hypot(dx, dz) || 1, u = [dx / l, dz / l], V = drop ? 0 : 5;
      const start = [s.x - u[0] * 0.2, 1.3, s.z - u[1] * 0.2];
      for (let k = 0; k < 4; k++) g.picture({ at: start, closed: true });
      let p = null, at = start; const N = 10;
      for (let k = 1; k <= N; k++) { at = [start[0] + u[0] * V * BODY_DT * k, 1.3, start[2] + u[1] * V * BODY_DT * k]; p = g.picture({ at, closed: k < N, move }); }
      const rel = p.last, th = rel.things[0], inputs0 = g.session.inputs.length;
      let air = th.air ? 1 : 0, k = 0, top = th.y, first = [th.x, th.y, th.z];
      while (body.makers[o.i].air && k < 400) { const q = g.picture({ at, closed: false }); if (q.last.things[0].air) { air++; top = Math.max(top, q.last.things[0].y); } k++; }
      const m = body.makers[o.i];
      return { throw: rel.throw, hand: rel.hand, held: rel.held, bodyHeld: rel.bodyHeld, from: rel.bodyHeld ?? rel.hand, first, stepsInAir: air, landed: [m.x, m.z], range: Math.hypot(m.x - rel.hand[0], m.z - rel.hand[2]), top, broke: m.broken, bodyAt: rel.body, drawnBefore: null };
    }
    for (const hand of HANDS) for (const o of THINGS) for (const kind of ['drop', 'throw', 'walking throw']) {
      if (kind === 'walking throw' && o.code !== 'N16' && o.code !== 'N7') continue;
      const opt = { drop: kind === 'drop', move: kind === 'walking throw' ? [0, -1] : [0, 0] }, a = swingRun(hand, o, { ...opt, strip: false }), b0 = swingRun(hand, o, { ...opt, strip: true });
      if (!a || !b0) { C2.push({ hand, code: o.code, kind, failed: true }); continue; }
      C2.push({ hand, code: o.code, kind, tall: BOX, sameThrow: JSON.stringify(a.throw) === JSON.stringify(b0.throw) && same3(a.hand, b0.hand), speed: a.throw ? a.throw.speed : null, dir: a.throw ? r6(a.throw.dir) : null,
        startUnderHandCm: cm(a.hand[1] - a.from[1]), startUnderHandWithoutCm: cm(b0.hand[1] - b0.from[1]), jumpMm: mm(Math.hypot(a.first[0] - (a.from[0] + (a.throw.speed ? a.throw.dir[0] / Math.hypot(...a.throw.dir) * a.throw.speed * BODY_DT : 0)), a.first[2] - (a.from[2] + (a.throw.speed ? a.throw.dir[2] / Math.hypot(...a.throw.dir) * a.throw.speed * BODY_DT : 0)))),
        riseCm: cm(a.top - a.from[1]), riseWithoutCm: cm(b0.top - (b0.hand[1] - BOX)), rangeCm: cm(a.range), rangeWithoutCm: cm(b0.range), nearerCm: cm(b0.range - a.range), steps: a.stepsInAir, stepsWithout: b0.stepsInAir, soonerMs: +((b0.stepsInAir - a.stepsInAir) * BODY_DT * 1000).toFixed(1), sameBroke: a.broke === b0.broke, broke: a.broke });
    }
    const of = (kind) => C2.filter((q) => q.kind === kind && !q.failed), rg = (list, k) => range(list.map((q) => q[k]));
    line(C2.every((q) => !q.failed && q.sameThrow), 'the swing told is the same with `held` and without it (the way, the speed, the hand): the place alone changes', `${C2.filter((q) => q.sameThrow).length} of ${C2.length}; speeds ${[...new Set(C2.map((q) => q.speed === null ? 'none' : +q.speed.toFixed(3)))].join(', ')} m/s`);
    line(of('drop').every((q) => q.riseCm <= 0) , `a still drop from 1.30 m (the night's box, ${cm(BOX)} cm): with \`held\` it starts ${rg(of('drop'), 'startUnderHandCm')} cm under the hand and rises ${rg(of('drop'), 'riseCm')} cm; without it it starts ${rg(of('drop'), 'startUnderHandWithoutCm')} cm under the hand, which is ${rg(of('drop'), 'riseWithoutCm')} cm over where it was drawn; on the floor ${rg(of('drop'), 'soonerMs')} ms sooner`, `${of('drop').filter((q) => q.riseCm <= 0).length} of ${of('drop').length}`);
    line(null, `a level swing of 5 m/s from a hand at 1.30 m, the body standing: it lands ${rg(of('throw'), 'nearerCm')} cm nearer and ${rg(of('throw'), 'soonerMs')} ms sooner with \`held\` than without (range ${rg(of('throw'), 'rangeCm')} cm against ${rg(of('throw'), 'rangeWithoutCm')} cm; a wall or a cabinet in the way stops both the same)`, of('throw').map((q) => `${q.code} ${q.hand[0]}: ${q.nearerCm} cm, ${q.soonerMs} ms`).join('; '));
    line(null, `the same swing with the body walking back at a walk (N16, N7): ${rg(of('walking throw'), 'nearerCm')} cm nearer, ${rg(of('walking throw'), 'soonerMs')} ms sooner; the flight starts at the foot told at that step (off by ${rg(of('walking throw'), 'jumpMm')} mm after the first step's own flight)`, of('walking throw').map((q) => `${q.code} ${q.hand[0]}: range ${q.rangeCm} against ${q.rangeWithoutCm} cm`).join('; '));
    line(C2.every((q) => q.failed || q.sameBroke), 'what breaks on the floor is the same with `held` and without it', `broke: ${[...new Set(C2.filter((q) => q.broke).map((q) => q.code))].join(', ')}; whole: ${[...new Set(C2.filter((q) => !q.broke).map((q) => q.code))].join(', ')}`);

    // ---- 3. a low hand, the floor, several steps a picture ----
    const C3 = report.cases.low = [];
    for (const hand of HANDS) {
      const o = THINGS.find((q) => q.code === 'N16'), g = open(hand); atHome(g, o); const t = take(g, o), P = t.P, row = { hand, heights: [], bad: [] }; C3.push(row);
      for (const y of [BOX + 0.2, BOX, BOX - 0.1, 0.05, 0, -0.05, -(BOX + 0.1)]) {
        const p = g.picture({ at: [P[0], y, P[2]], closed: true }), s = p.last, th = s.things[0];
        row.heights.push({ hand: r6(y), told: s.held ? r6(s.held[1]) : null, kept: s.bodyHeld ? r6(s.bodyHeld[1]) : null, thing: r6(th.y), drawnFoot: p.after.foot ? r6(p.after.foot[1]) : null, topOverHandCm: p.after.top ? cm(p.after.top[1] - y) : null, holding: s.holding });
        if (!(s.held && s.held[1] >= 0 && th.y >= 0 && p.after.foot && p.after.foot[1] >= 0 && Math.abs(th.y - Math.max(0, y - BOX)) < EPS && Math.abs(p.after.foot[1] - th.y) < EPS && s.holding === o.i)) row.bad.push(`hand at ${y}`);
      }
      // the floor of a spot that lowered the rig, given as index.js gives it (the body is free here: the rule of the picture only)
      const fl = XR.hide.handFloor - g.r.state.ry, p5 = g.picture({ at: [P[0], 0.02, P[2]], closed: true, floor: fl }), s5 = p5.last;
      row.spot = { floorGiven: r6(fl), hand: r6(s5.hand?.[1]), told: s5.held ? r6(s5.held[1]) : null, kept: s5.bodyHeld ? r6(s5.bodyHeld[1]) : null, drawnFoot: p5.after.foot ? r6(p5.after.foot[1]) : null };
      if (!(s5.held && Math.abs(s5.held[1] - XR.hide.handFloor) < EPS && s5.bodyHeld && Math.abs(p5.after.foot[1] - XR.hide.handFloor) < EPS)) row.bad.push('the floor of a lowered spot');
      // let go with the foot on the floor: down at once, no rise
      for (let k = 0; k < 6; k++) g.picture({ at: [P[0], 0.1, P[2]], closed: true });
      const d = g.picture({ at: [P[0], 0.1, P[2]], closed: false }), th = d.last.things[0];
      row.dropAtFloor = { throw: d.last.throw, y: r6(th.y), air: th.air, holding: d.last.holding };
      if (!(d.last.throw && d.last.throw.speed === 0 && th.y === 0 && !th.air && d.last.holding === -1)) row.bad.push('let go on the floor');
      // three steps in one picture: each step is told the same place; let go in the first of three it has fallen three steps, never up
      const g3 = open(hand); atHome(g3, o); const t3 = take(g3, o), A3 = [t3.P[0], 1.2, t3.P[2]];
      for (let k = 0; k < 4; k++) g3.picture({ at: A3, closed: true, steps: 3 });
      const c3 = g3.picture({ at: A3, closed: true, steps: 3 }), l3 = g3.picture({ at: A3, closed: false, steps: 3 }), f3 = footOf(A3, BOX);
      row.threeSteps = { toldSame: c3.rows.every((q) => same3(q.held, f3) && same3(q.bodyHeld, f3)), throws: l3.rows.filter((q) => q.throw).length, ys: l3.rows.map((q) => r6(q.things[0].y - f3[1])), wantLastMm: mm(-G * BODY_DT * BODY_DT * 6) };
      if (!(row.threeSteps.toldSame && row.threeSteps.throws === 1 && l3.rows[0].throw && row.threeSteps.ys.every((v) => v < 0) && Math.abs(row.threeSteps.ys[2] + G * BODY_DT * BODY_DT * 6) < 1e-9)) row.bad.push('three steps a picture');
    }
    line(C3.every((q) => !q.bad.length), `a low hand (N16, the box of ${cm(BOX)} cm; the hand at ${C3[0].heights.map((q) => q.hand).join(', ')} m): the foot told, kept and drawn is max(0, hand - height), never under the floor (told ${C3[0].heights.map((q) => q.told).join(', ')}; the body keeps ${C3[0].heights.map((q) => q.kept === null ? 'none' : q.kept).join(', ')}; the thing ${C3[0].heights.map((q) => q.thing).join(', ')}); with the floor of a lowered spot given (${C3[0].spot.floorGiven} m) the foot is at ${C3[0].spot.told} m; let go on the floor it is down in that step; three steps a picture are told one place, and a thing let go in the first of them is ${mm(-C3[0].threeSteps.ys[2])} mm down at the picture (worked out ${-C3[0].threeSteps.wantLastMm} mm)`, C3.every((q) => !q.bad.length) ? 'both hands' : C3.flatMap((q) => q.bad.map((x) => `${q.hand}: ${x}`)));

    // ---- 4. a hand that is lost, the headset off and on, the hands changed over ----
    const C4 = report.cases.loss = [];
    const O = THINGS.find((q) => q.code === 'N16');
    function lossRun(hand, kind) {
      const g = open(hand); atHome(g, O); const t = take(g, O), P = t.P, row = { hand, kind, bad: [] }; C4.push(row);
      const say = (ok, what) => { if (!ok) row.bad.push(what); };
      const A = [P[0], 1.2, P[2]], seenNo = kind.includes('no place') ? { seen: false } : { pad: false };
      const swingTo = (n, v = 3, closed = true, steps = 1) => { let p = null; for (let k = 1; k <= n; k++) p = g.picture({ at: [A[0], 1.2 - v * BODY_DT * (n - k), A[2]], closed: closed || k < n, steps: k === n ? steps : 1 }); return p; };
      for (let k = 0; k < 4; k++) g.picture({ at: A, closed: true });
      const pulses = g.buzz.length;
      const lostRows = [], gone = (n, o) => { for (let k = 0; k < n; k++) lostRows.push(g.picture({ at: A, ...o })); };
      if (kind.startsWith('swinging, opened between two steps')) {
        // the hand opens with a swing at a picture between two steps; at the step that would throw the hand is not there
        const open1 = swingTo(8, 3, false, 0); say(open1.after.holding === O.i && open1.rows.length === 0, 'the opening picture had a step');
        gone(3, { ...seenNo, closed: false });
      } else if (kind.startsWith('swinging')) { swingTo(8, 3, true); gone(3, { ...seenNo, closed: !kind.includes('opened while lost') }); }
      else gone(5, { ...seenNo, closed: !kind.includes('opened while lost') });
      const L = lostRows.flatMap((p) => p.rows), th = L[L.length - 1].things[0];
      row.lost = { steps: L.length, throws: L.filter((q) => q.throw).length, heldTold: L.filter((q) => q.held).length, handTold: L.filter((q) => q.hand).length, kept: L.filter((q) => q.bodyHeld).length, holding: L[L.length - 1].holding, thingAt: r6([th.x, th.y, th.z]), besideBody: r6(Math.hypot(th.x - g.b.x, th.z - g.b.z)), swing: lostRows[lostRows.length - 1].after.swing, drawnFoot: lostRows[lostRows.length - 1].after.foot, buzz: g.buzz.length - pulses };
      // (R575) at every step of the missing pictures the thing is at the foot under the last real grip (A); --legacy-carry: beside the body
      const footA = footOf(A, BOX), offA = Math.max(...L.map((q) => { const t = q.things[0]; return Math.hypot(t.x - footA[0], t.y - footA[1], t.z - footA[2]); }));
      if (!legacyCarry) { row.lost.footA = r6(footA); row.lost.offFootAMm = mm(offA); }
      say(row.lost.throws === 0 && row.lost.heldTold === 0 && row.lost.handTold === 0 && row.lost.kept === 0 && row.lost.holding === O.i && row.lost.swing === 0 && row.lost.buzz === 0 && (legacyCarry ? Math.abs(th.y - (g.b.eye - 0.45)) < 1e-6 : offA < EPS), legacyCarry ? 'while lost: a throw, a place told, or the thing not beside the body' : 'while lost: a throw, a place told, or the thing not at the foot under the last real grip at every step');
      // back, at another place than it was lost at
      const B = [P[0], 0.9, P[2]], closedBack = kind.endsWith('back closed'), back = [];
      for (let k = 0; k < 3; k++) back.push(g.picture({ at: B, closed: closedBack }));
      const R = back.flatMap((p) => p.rows), thrown = R.filter((q) => q.throw), f = footOf(B, BOX);
      row.back = { closed: closedBack, throws: thrown.length, speed: thrown[0]?.throw.speed ?? null, from: thrown[0] ? r6(thrown[0].bodyHeld) : null, holding: R[R.length - 1].holding, firstHeld: r6(R[0].held), buzz: g.buzz.length - pulses };
      if (closedBack) say(thrown.length === 0 && R.every((q) => q.holding === O.i && same3(q.held, f) && same3(q.bodyHeld, f) && !q.grab) && row.back.buzz === 0, 'back closed: not kept at the fresh place');
      else {
        say(thrown.length === 1 && R[0].throw && R[0].throw.speed === 0 && same3(R[0].held, f) && same3(R[0].bodyHeld, f) && R[0].holding === -1 && row.back.buzz === 0, 'back open: not one still drop from the fresh foot');
        let k = 0, side = 0, top = -1e9; while (body.makers[O.i].air && k < 200) { const q = g.picture({ at: B, closed: false }).last.things[0]; if (q.air) { side = Math.max(side, Math.hypot(q.x - f[0], q.z - f[2])); top = Math.max(top, q.y); } k++; }
        row.back.sideMm = mm(side); row.back.riseMm = mm(Math.max(top, R[0].things[0].y) - f[1]); row.back.landed = r6([body.makers[O.i].x, body.makers[O.i].z]);
        say(side < EPS && row.back.riseMm <= 0 && same3([body.makers[O.i].x, 0, body.makers[O.i].z], [f[0], 0, f[2]]), 'back open: it did not fall straight down from the fresh foot');
      }
    }
    const KINDS = [];
    for (const how of ['no place of the hand', 'no controller']) for (const what of ['closed', 'opened while lost', 'swinging', 'swinging, opened while lost', 'swinging, opened between two steps and lost before the step']) for (const end of ['back closed', 'back open'])
      if (!(what.includes('opened') && how === 'no controller' && false)) KINDS.push(`${how}: ${what}; ${end}`);
    for (const hand of HANDS) for (const kind of KINDS) lossRun(hand, kind);
    const bad4 = C4.filter((q) => q.bad.length);
    line(bad4.length === 0, `a hand that is lost with a thing in it (no place of the hand, or no controller; the grip closed, opened meanwhile, in the middle of a swing of 3 m/s, or opened with that swing at a picture before the step that would throw; ${C4.length} runs, both hands): while it is lost no throw, no place told, no hand told, the swing 0, no buzz, ${legacyCarry ? 'the thing beside the body as the rules hold it' : 'the thing at the foot under the last real grip at every step'}; back closed it is kept at the fresh foot; back open it is let fall once, at speed 0, straight down from the fresh foot`, bad4.length ? bad4.slice(0, 5).map((q) => `${q.hand} ${q.kind}: ${q.bad.join(', ')}`) : `${C4.length} of ${C4.length}; throws while lost ${C4.reduce((n, q) => n + q.lost.throws, 0)}; drops on the way back ${C4.filter((q) => !q.back.closed).length}, speeds ${[...new Set(C4.filter((q) => !q.back.closed).map((q) => q.back.speed))].join(', ')}`);
    // nothing in the hand: a grip that closes while the hand is lost takes nothing, then or when the hand is back; a fresh one does (R419 kept)
    const C4b = report.cases.lostGrip = [];
    for (const hand of HANDS) for (const how of [{ seen: false }, { pad: false }]) {
      const g = open(hand); atHome(g, O); g.watch.add(O.i); const P = handAt(O, g.b), ps = [g.picture({ at: P }), g.picture({ at: P, closed: true, ...how }), g.picture({ at: P, closed: true, ...how }), g.picture({ at: P, closed: true }), g.picture({ at: P, closed: true })];
      const took = ps.map((p) => p.after.holding), grabs = ps.flatMap((p) => p.rows).filter((q) => q.grab).length;
      const p5 = g.picture({ at: P, closed: false }), p6 = g.picture({ at: P, closed: true });
      C4b.push({ hand, how: how.pad === false ? 'no controller' : 'no place', took, grabs, fresh: p6.after.holding, wasOffered: p6.before.offered, bad: how.pad === false ? null : took.some((v) => v !== -1) || grabs !== 0 || p6.after.holding !== O.i });
    }
    line(C4b.filter((q) => q.bad !== null).every((q) => !q.bad), 'nothing in the hand, the grip closes while the controller gives no place: nothing is taken then or when the hand is back still closed; a fresh grip in reach takes it (R419, as it was)', C4b.filter((q) => q.bad !== null).map((q) => `${q.hand}: ${q.took.join(' ')} then ${q.fresh}`).join('; '));
    line(null, 'nothing in the hand, the grip closes while the controller itself is gone (it tells no button): when it is back, closed and in reach, the grip is read as closing at that picture', C4b.filter((q) => q.bad === null).map((q) => `${q.hand}: holding ${q.took.join(' ')}, grips told ${q.grabs}`).join('; '));

    // the headset goes off and on with a letting-go owed; the hands are changed over with a thing held
    // (The lead's mail 887, the ruling under mail 885.) The same pictures as before, their answers kept. What is asked of them:
    // with no body step between and the thing still the body's, the letting-go that was due is made once, still, at the fresh
    // hand, and nothing else comes of it. Asked the same of any modules (--xr); a sample that is not there is a FAIL.
    const C5 = report.cases.exit = [], STARTS5 = ['opened with a swing at a picture between two steps, then off and on', 'taken and let go between two steps (owed), then off and on'];
    for (const hand of HANDS) for (const kind of STARTS5) {
      const g = open(hand); atHome(g, O); const A = [O.x, 1.2, O.z], row = { hand, kind, bad: [] }; C5.push(row); g.watch.add(O.i);
      const say = (ok, what) => { if (!ok) row.bad.push(what); };
      const P = handAt(O, g.b), pre = [], swung = kind.startsWith('opened');
      if (swung) { take(g, O); for (let k = 1; k <= 8; k++) pre.push(g.picture({ at: [P[0], 1.2 - 3 * BODY_DT * (8 - k), P[2]], closed: k < 8, steps: k === 8 ? 0 : 1 })); }
      else { pre.push(g.picture({ at: P })); pre.push(g.picture({ at: P })); pre.push(g.picture({ at: P, closed: true, steps: 0 })); pre.push(g.picture({ at: [P[0], P[1] + 0.05, P[2]], closed: false, steps: 0 })); const p = g.picture({ at: [P[0], P[1] + 0.05, P[2]], closed: false }); pre.push(p); row.tookAtStep = p.after.holding; }
      // before: what the body had, what the grip did, and that the opening had no step of its own
      const last = pre[pre.length - 1], shut = pre[pre.length - (swung ? 2 : 3)], opening = swung ? last : pre[pre.length - 2];
      row.before = { holding: g.b.holding, gripWasClosed: shut.after.grabHeld, gripOpen: last.after.grabHeld === false, closingSteps: shut.rows.length, openingSteps: opening.rows.length, swing: r6(opening.after.swing),
        grabsToldAtTheStep: swung ? null : last.rows.filter((q) => q.grab).length, stepsOfTheLastPicture: last.rows.length, throws: pre.flatMap((p) => p.rows).filter((q) => q.throw).length, bodySteps: g.b.steps ?? null };
      say(row.before.holding === O.i, 'before: the thing was not in the body\'s hand');
      say(row.before.gripWasClosed === true && row.before.gripOpen, 'before: the grip was not closed and then open');
      say(row.before.openingSteps === 0, 'before: the opening picture had a step');
      if (swung) say(row.before.swing > 0, 'before: the hand opened with no swing');
      else say(row.before.closingSteps === 0 && row.before.stepsOfTheLastPicture === 1 && row.before.grabsToldAtTheStep === 1 && row.tookAtStep === O.i, 'before: not taken at the one step after the grip closed and opened between two steps');
      const pulses = g.buzz.length; g.leave(); g.enter();
      row.across = { bodySteps: g.b.steps ?? null, holding: g.b.holding };
      say(Number.isInteger(row.before.bodySteps) && row.across.bodySteps === row.before.bodySteps, 'off and on: a body step between (or the body counts none)');
      say(row.across.holding === O.i, 'off and on: the thing is no longer the body\'s');
      const after = []; for (let k = 0; k < 12; k++) after.push(g.picture({ at: [P[0], 1.1, P[2]], closed: false }));
      const R = after.flatMap((p) => p.rows), f = footOf([P[0], 1.1, P[2]], BOX), T = R.map((q) => q.things.find((t) => t.i === O.i) ?? null);
      // the numbers the line before mail 887 was read from, kept as they were
      Object.assign(row, { throws: R.filter((q) => q.throw).length, holding: R[R.length - 1]?.holding ?? null, gripClosed: after[after.length - 1]?.after.grabHeld ?? null, drawn: after[after.length - 1]?.after.drawn ?? null, buzz: g.buzz.length - pulses, heldTold: R.filter((q) => q.held).length });
      row.samples = { want: 12, pictures: after.length, steps: R.length, ofTheThing: T.filter(Boolean).length, bodySteps: g.b.steps ?? null };
      const whole = after.length === 12 && after.every((p) => p.rows.length === 1) && T.every(Boolean);
      say(whole, 'a sample is missing');
      if (!whole) continue;
      say(row.samples.bodySteps === row.before.bodySteps + 12, 'the 12 pictures are not 12 steps by the body\'s own count');
      const first = R[0], fall = (k) => f[1] - G * BODY_DT * BODY_DT * k * (k + 1) / 2;     // READ in src/game/body.js: from rest, vy -= g dt, y += vy dt
      row.release = { throw: first.throw ? { dir: r6(first.throw.dir), speed: first.throw.speed } : false, told: r6(first.held), kept: r6(first.bodyHeld), freshFoot: r6(f), holding: first.holding };
      say(!!first.throw && first.throw.speed === 0 && same3(first.held, f) && same3(first.bodyHeld, f) && first.holding === -1, 'first step back: not a letting-go at speed 0 from the foot under the fresh hand');
      row.swings = after.map((p) => r6(p.after.swing));
      say(row.swings.every((v) => v === 0), 'a swing from before');
      row.fall = { y: T.map((t) => r6(t.y)), want: T.map((_, k) => r6(fall(k + 1))), sideMm: mm(Math.max(...T.map((t) => Math.hypot(t.x - f[0], t.z - f[2])))), riseMm: mm(Math.max(...T.map((t) => t.y)) - f[1]), inTheAir: T.filter((t) => t.air).length, broken: T.filter((t) => t.broken).length };
      say(T.every((t, k) => t.air && !t.broken && Math.abs(t.x - f[0]) < EPS && Math.abs(t.z - f[2]) < EPS && Math.abs(t.y - fall(k + 1)) < EPS), 'the thing did not fall straight down from rest at every sample');
      say(row.throws === 1, 'not one throw in the 12');
      row.again = { grabsTold: R.filter((q) => q.grab).length, stepsHolding: R.filter((q) => q.holding !== -1).length, picturesHolding: after.filter((p) => p.after.holding !== -1).length };
      say(row.again.grabsTold === 0 && row.again.stepsHolding === 0 && row.again.picturesHolding === 0, 'a grip told or the thing held again');
      say(row.buzz === 0, 'a buzz');
      row.hanging = { drawn: after.filter((p) => p.after.drawn !== -1).length, top: after.filter((p) => p.after.top).length, foot: after.filter((p) => p.after.foot).length, heldToldAfterTheFirst: R.slice(1).filter((q) => q.held).length, keptAfterTheFirst: R.slice(1).filter((q) => q.bodyHeld).length };
      say(row.hanging.drawn === 0 && row.hanging.top === 0 && row.hanging.foot === 0 && row.hanging.heldToldAfterTheFirst === 0, 'something left hanging from the hand');
    }
    const all5 = C5.length === HANDS.length * STARTS5.length && HANDS.every((h) => STARTS5.every((k) => C5.filter((q) => q.hand === h && q.kind === k).length === 1)), short5 = (q) => `${q.hand}, ${q.kind.startsWith('opened') ? 'opened with a swing' : 'taken and let go'}`;
    line(all5 && C5.every((q) => !q.bad.length), 'the headset goes off and on with a letting-go owed (the hand opened with a swing at a picture before the step; or a thing taken and let go between two steps), both hands (mail 887): before, the thing is in the body\'s hand and the grip, closed, is open, the opening with no step of its own; no body step across off and on; at the first step back the thing is let go once, at speed 0, from the foot under the fresh hand; no swing from before; in the 12 pictures after no other throw, no grip told, nothing held again, no buzz, nothing left hanging from the hand, the thing falling straight down from rest; every sample there',
      `${C5.length} of ${HANDS.length * STARTS5.length} starts; ` + C5.map((q) => `${short5(q)}: ${q.bad.length ? q.bad.join(', ') : 'holds'}`).join('; '));
    line(null, 'measured in those runs (before: holding, swing at the opening, the body\'s count of steps; across off and on: the count; the first step back: the throw and where from; the thing after 1 and 12 steps; in the 12: throws, buzz, steps a held place is told; at the end: holding, drawn)',
      C5.map((q) => `${short5(q)}: before ${q.before.holding}, ${q.before.swing} m/s, ${q.before.bodySteps}; across ${q.across.bodySteps}; first ${q.release ? `${q.release.throw ? 'speed ' + q.release.throw.speed : 'no throw'} told ${JSON.stringify(q.release.told)} kept ${JSON.stringify(q.release.kept)} fresh foot ${JSON.stringify(q.release.freshFoot)}` : 'not read'}; thing y ${q.fall ? `${q.fall.y[0]}, ${q.fall.y[11]} (from rest ${q.fall.want[0]}, ${q.fall.want[11]})` : 'not read'}; throws ${q.throws}, buzz ${q.buzz}, held told ${q.heldTold}; holding ${q.holding}, drawn ${q.drawn}`).join('; '));
    const C6 = report.cases.handChange = [];
    for (const hand of HANDS) for (const closedNew of [false, true]) {
      const g = open(hand); atHome(g, O); const t = take(g, O), P = t.P, N = [P[0] + 0.2, 1.0, P[2] + 0.1];
      for (let k = 1; k <= 8; k++) g.picture({ at: [P[0], 1.2 - 3 * BODY_DT * (8 - k), P[2]], closed: true, also: { at: N, closed: closedNew } });
      const pulses = g.buzz.length; g.swap();
      const ps = []; for (let k = 0; k < 3; k++) ps.push(g.picture({ at: N, closed: closedNew, also: { at: [P[0], 1.2, P[2]], closed: true } }));
      const R = ps.flatMap((p) => p.rows), th = R.filter((q) => q.throw), f = footOf(N, BOX);
      C6.push({ hand, newHandClosed: closedNew, throws: th.length, speed: th[0]?.throw.speed ?? null, from: th[0] ? r6(th[0].bodyHeld) : null, atNewFoot: th[0] ? same3(th[0].bodyHeld, f) : R.every((q) => same3(q.bodyHeld, f)), holding: R[R.length - 1].holding, buzz: g.buzz.length - pulses });
    }
    line(C6.every((q) => q.buzz === 0 && (q.newHandClosed ? q.throws === 0 && q.holding === O.i && q.atNewFoot : q.throws === 1 && q.speed === 0 && q.atNewFoot && q.holding === -1)), 'the hands are changed over in the middle of a swing of 3 m/s with a thing held: the hand that now uses, open, lets it fall once, at speed 0, from its own fresh foot; closed, it holds it at its own foot; no swing carried over, no buzz', C6.map((q) => `${q.hand}, new hand ${q.newHandClosed ? 'closed' : 'open'}: throws ${q.throws}${q.speed === null ? '' : ' at ' + q.speed}, holding ${q.holding}`).join('; '));

    // ---- 5. the hand at the thing, the body out of its reach or behind a wall ----
    const C7 = report.cases.outOfBodyReach = [];
    for (const hand of HANDS) for (const o of THINGS) {
      const g = open(hand), n = [nav.x[o.node], nav.y[o.node]]; let stood = null;
      for (let d = o.take + 0.1; d <= o.take + 0.9 && !stood; d += 0.1) for (let a = 0; a < 16 && !stood; a++) { const x = o.x + Math.cos(a * Math.PI / 8) * d, z = o.z + Math.sin(a * Math.PI / 8) * d; if (body.ok(x, z) && g.put(x, z, o.x, o.z)) stood = [x, z, d]; }
      if (!stood) { C7.push({ hand, code: o.code, stood: null }); continue; }
      g.watch.add(o.i); const P = [o.x, 1.05, o.z], p0 = g.picture({ at: [g.b.x, 1.05, g.b.z] }), p1 = g.picture({ at: P }), p2 = g.picture({ at: P, closed: true });
      C7.push({ hand, code: o.code, bodyFar: r6(stood[2]), take: r6(o.take), handFar: 0, takeable: p1.after.takeable, offer: p1.after.offer, lit: p1.after.lit, near: p1.after.near, buzz: p2.after.pulses - p0.after.pulses, grab: p2.last.grab, holding: p2.after.holding });
    }
    const st7 = C7.filter((q) => q.bodyFar);
    line(st7.length > 0 && st7.every((q) => q.takeable === -1 && q.offer === -1 && !q.grab && q.holding === -1 && (q.near ? true : !q.lit && q.buzz === 0)), `the hand at the thing itself, the body ${range(st7.map((q) => +(q.bodyFar - q.take).toFixed(2)))} m outside its own reach of it: the body would take nothing (takeable() -1), so nothing is offered, lit or buzzed for it, no grip is told, nothing is taken (before: the hand alone decided the offer, the body refused the grip)`, `${st7.filter((q) => q.offer === -1 && !q.grab && q.holding === -1).length} of ${st7.length} (${C7.length - st7.length} with no place to stand); lit or buzzed there by another thing in front of the body: ${st7.filter((q) => q.near).length}`);
    const walls = []; let looked = 0;
    for (const o of THINGS) for (let x = o.x - o.take; x <= o.x + o.take + 1e-9; x += 0.1) for (let z = o.z - o.take; z <= o.z + o.take + 1e-9; z += 0.1) { const d = Math.hypot(x - o.x, z - o.z); if (d > o.take || d < 0.4 || !body.ok(x, z)) continue; looked++; if (!body.clearLine(x, z, o.x, o.z)) walls.push({ code: o.code, x: +x.toFixed(2), z: +z.toFixed(2), d: +d.toFixed(2) }); }
    const C8 = report.cases.behindAWall = { looked, places: walls.length, things: [...new Set(walls.map((w) => w.code))], rows: [] };
    for (const hand of HANDS) for (const code of C8.things) {
      const o = THINGS.find((q) => q.code === code), w = walls.filter((q) => q.code === code).sort((a, b) => a.d - b.d)[0], g = open(hand);
      if (!g.put(w.x, w.z, o.x, o.z)) continue;
      g.watch.add(o.i); const P = [o.x, 1.05, o.z], p0 = g.picture({ at: [g.b.x, 1.05, g.b.z] }), p1 = g.picture({ at: P }), p2 = g.picture({ at: P, closed: true });
      C8.rows.push({ hand, code, at: [w.x, w.z], bodyFar: w.d, take: r6(o.take), takeable: p1.after.takeable, offer: p1.after.offer, near: p1.after.near, lit: p1.after.lit, buzz: p2.after.pulses - p0.after.pulses, grab: p2.last.grab, holding: p2.after.holding });
    }
    if (C8.rows.length) line(C8.rows.every((q) => q.takeable === -1 && q.offer === -1 && !q.grab && q.holding === -1), `the body within its reach of the thing but with no clear line to it (${walls.length} of ${looked} standing places on a 10 cm grid, at ${C8.things.join(', ')}), the hand at the thing: nothing offered, no grip told, nothing taken`, `${C8.rows.filter((q) => q.offer === -1 && !q.grab && q.holding === -1).length} of ${C8.rows.length}`);
    else line(null, `the body within its reach of a thing but with no clear line to it: no such standing place on this map for a thing where the map has it (${looked} places on a 10 cm grid looked at)`, 'not played');

    // ---- 6. the grip at the step the feet cross the edge of the body's reach ----
    const C9 = report.cases.edge = [];
    for (const hand of HANDS) for (const o of THINGS) for (const pace of ['walk', 'run']) for (const dir of ['into reach', 'out of reach']) {
      const stepM = rules.player[pace] * BODY_DT; let found = null;
      // a place just outside (or inside) the body's reach from which one step straight at (or away from) the thing crosses it
      for (let a = 0; a < 32 && !found; a++) {
        const ux = Math.cos(a * Math.PI / 16), uz = Math.sin(a * Math.PI / 16), d0 = dir === 'into reach' ? o.take + stepM / 2 : o.take - stepM / 2, x = o.x + ux * d0, z = o.z + uz * d0, d1 = dir === 'into reach' ? d0 - stepM : d0 + stepM, x1 = o.x + ux * d1, z1 = o.z + uz * d1;
        if (body.ok(x, z) && body.ok(x1, z1) && body.clearLine(x, z, o.x, o.z) && body.clearLine(x1, z1, o.x, o.z)) found = { x, z, ux, uz };
      }
      if (!found) { C9.push({ hand, code: o.code, pace, dir, found: false }); continue; }
      const g = open(hand); g.watch.add(o.i);
      // facing the thing: the stick ahead goes at it, the stick back goes from it
      if (!g.put(found.x, found.z, o.x, o.z)) { C9.push({ hand, code: o.code, pace, dir, found: false }); continue; }
      const P = [o.x, 1.05, o.z], mv = dir === 'into reach' ? [0, 1] : [0, -1];
      const p0 = g.picture({ at: [found.x, 1.05, found.z] }), p1 = g.picture({ at: P }), p2 = g.picture({ at: P, closed: true, move: mv, run: pace === 'run' }), p3 = g.picture({ at: P, closed: true });
      const went = Math.hypot(p2.after.body[0] - p2.before.body[0], p2.after.body[1] - p2.before.body[1]);
      C9.push({ hand, code: o.code, pace, dir, found: true, wentCm: cm(went), farBeforeCm: cm(Math.hypot(found.x - o.x, found.z - o.z) - o.take), farAfterCm: cm(Math.hypot(p2.after.body[0] - o.x, p2.after.body[1] - o.z) - o.take),
        offeredBefore: p2.before.offered, takeableBefore: p2.before.takeable, litBefore: p1.after.lit, buzzBefore: p1.after.pulses - p0.after.pulses, grab: p2.last.grab, took: p2.after.holding, takeableAfter: p2.after.takeable, offerAfter: p2.after.offer, buzzAfter: p2.after.pulses - p1.after.pulses, tookLater: p3.after.holding });
    }
    const e9 = C9.filter((q) => q.found && q.wentCm > 0), into = e9.filter((q) => q.dir === 'into reach'), outOf = e9.filter((q) => q.dir === 'out of reach');
    line(e9.every((q) => q.took === -1 || q.took === q.offeredBefore), `the grip closes in the very step the feet cross the edge of the body's reach, the hand at the thing (${e9.length} crossings played, ${C9.length - e9.length} with no place for it; a step is ${cm(rules.player.walk * BODY_DT)} cm at a walk, ${cm(rules.player.run * BODY_DT)} cm at a run): never another thing than the one offered`, `${e9.filter((q) => q.took === -1 || q.took === q.offeredBefore).length} of ${e9.length}`);
    line(null, `into reach: before the step the body would take nothing, so nothing is offered and no grip is told; after it the body is in reach and holds nothing. The grip that closed one step early takes nothing, and (still closed) takes nothing at the next step either; the offer and one buzz come at that picture`, `${into.filter((q) => q.offeredBefore === -1 && !q.grab && q.took === -1 && q.takeableAfter >= 0).length} of ${into.length} such; taken at the next step still closed: ${into.filter((q) => q.tookLater !== -1).length}; buzz after: ${range(into.map((q) => q.buzzAfter))}`);
    line(null, `out of reach: before the step the thing is offered (lit, buzzed), the grip is told; the feet of that step leave the body's reach and the body takes nothing. Light and buzz said yes, the grip took nothing`, `${outOf.filter((q) => q.offeredBefore >= 0 && q.grab && q.took === -1).length} of ${outOf.length} such; taken all the same: ${outOf.filter((q) => q.took !== -1).length}`);

    // ---- 7. two things side by side: one carried to the other and let fall beside it; the grip while the feet cross between them ----
    const C10 = report.cases.two = { pairs: [], crossings: [] };
    const WHOLE = THINGS.filter((q) => q.kind !== 'shatter');                 // the ones that do not break when let fall
    for (const A of WHOLE) for (const B of THINGS) {
      if (A.i === B.i) continue;
      // set up (once, to find the places): A taken, the body stood at B (the check's own placing), A let fall from a still hand beside B
      const setup = (hand) => {
        const g = open(hand); if (!atHome(g, A)) return null; const t = take(g, A); if (t.p3.after.holding !== A.i) return null;
        if (!atHome(g, B)) return null; g.watch.add(B.i);
        const n = [g.b.x, g.b.z], dx = n[0] - B.x, dz = n[1] - B.z, l = Math.hypot(dx, dz) || 1, D = [B.x + (dx / l) * Math.min(0.6, Math.max(l, 0.45)), 0.4, B.z + (dz / l) * Math.min(0.6, Math.max(l, 0.45))];
        for (let k = 0; k < 6; k++) g.picture({ at: D, closed: true });
        g.picture({ at: D, closed: false }); let k = 0; while (body.makers[A.i].air && k++ < 100) g.picture({ at: D, closed: false });
        const a = body.makers[A.i], b = body.makers[B.i]; if (a.broken || b.broken || a.air) return null;
        g.picture({ at: [g.b.x, 1.4, g.b.z], closed: false });
        return { g, a: [a.x, a.z], b: [b.x, b.z] };
      };
      const s0 = setup('left'); if (!s0) { C10.pairs.push({ carried: A.code, to: B.code, set: false }); continue; }
      const a = s0.a, b = s0.b, apart = Math.hypot(a[0] - b[0], a[1] - b[1]), pair = { carried: A.code, to: B.code, set: true, apartCm: cm(apart), handReachCm: [cm(reachOf(A)), cm(reachOf(B))], found: 0 }; C10.pairs.push(pair);
      // places from which one step at a walk or at a run changes which of the two the body would take (read with takeable(),
      // the body put there by the check); of each pace the three places nearest the two things are played
      const cands = [];
      for (const pace of ['walk', 'run']) for (let x = Math.min(a[0], b[0]) - 1.2; x <= Math.max(a[0], b[0]) + 1.2; x += 0.05) for (let z = Math.min(a[1], b[1]) - 1.2; z <= Math.max(a[1], b[1]) + 1.2; z += 0.05) {
        if (!body.ok(x, z)) continue;
        for (let w = 0; w < 8; w++) {
          const ux = Math.cos(w * Math.PI / 4), uz = Math.sin(w * Math.PI / 4), sm = rules.player[pace] * BODY_DT, x1 = x + ux * sm, z1 = z + uz * sm; if (!body.ok(x1, z1)) continue;
          if (!body.put(x, z, x + ux, z + uz)) continue; const t0 = body.takeable(); if (t0 !== A.i && t0 !== B.i) continue;
          body.put(x1, z1, x1 + ux, z1 + uz); const t1 = body.takeable(); if (t1 === t0 || (t1 !== A.i && t1 !== B.i)) continue;
          cands.push({ x, z, ux, uz, from: t0, to: t1, pace, far: Math.max(Math.hypot(x - a[0], z - a[1]), Math.hypot(x - b[0], z - b[1])) });
        }
      }
      pair.found = cands.length; pair.nearestCm = cands.length ? cm(Math.min(...cands.map((q) => q.far))) : null;
      // played: every hand, the feet still or stepping, and the hand at three places: at the offered thing only, at both, at the other thing only
      const pick = ['walk', 'run'].flatMap((pace) => cands.filter((q) => q.pace === pace).sort((p, q) => p.far - q.far).slice(0, 3));
      for (const hand of HANDS) for (const cnd of pick) for (const feet of ['step', 'still']) for (const where of ['at the offered thing only', 'in reach of both', 'at the other thing only']) {
        const s = setup(hand); if (!s) continue; const g = s.g, la = body.makers[A.i], lb = body.makers[B.i];
        const first = cnd.from === A.i ? la : lb, second = cnd.from === A.i ? lb : la, FO = cnd.from === A.i ? A : B, SO = cnd.from === A.i ? B : A;
        const fp = [first.x, first.z], sp = [second.x, second.z], rf = reachOf(FO), rs = reachOf(SO), ap = Math.hypot(fp[0] - sp[0], fp[1] - sp[1]), ux = (sp[0] - fp[0]) / (ap || 1), uz = (sp[1] - fp[1]) / (ap || 1);
        // along the line from the offered thing to the other: before it (out of the other's reach), between, or past the other
        let k = where === 'at the offered thing only' ? Math.min(-0.01, ap - rs - 0.05) : where === 'in reach of both' ? ap / 2 : Math.max(ap + 0.01, rf + 0.05);
        const H = [fp[0] + ux * k, 0.6, fp[1] + uz * k], hf = Math.hypot(H[0] - fp[0], H[2] - fp[1]), hsd = Math.hypot(H[0] - sp[0], H[2] - sp[1]);
        if (where === 'in reach of both' && !(hf <= rf && hsd <= rs)) continue;
        if (!g.put(cnd.x, cnd.z, cnd.x + cnd.ux, cnd.z + cnd.uz)) continue;
        const p0 = g.picture({ at: [g.b.x, 1.4, g.b.z] }), p1 = g.picture({ at: H }), p2 = g.picture({ at: H, closed: true, move: feet === 'step' ? [0, 1] : [0, 0], run: feet === 'step' && cnd.pace === 'run' }), p3 = g.picture({ at: H, closed: true });
        const far = (p, body2) => Math.hypot(p[0] - body2[0], p[1] - body2[1]);
        C10.crossings.push({ hand, feet, pace: cnd.pace, handFromBodyCm: cm(Math.hypot(H[0] - p2.before.body[0], H[2] - p2.before.body[1])), pair: [A.code, B.code], lie: { [FO.code]: r6(fp), [SO.code]: r6(sp) }, apartCm: cm(ap), where, bodyFrom: r6(p2.before.body), bodyTo: r6(p2.after.body), wentCm: cm(far(p2.before.body, p2.after.body)),
          before: { takeable: p2.before.takeable, offered: p2.before.offered, offer: p1.after.offer, lit: p1.after.lit, buzz: p1.after.pulses - p0.after.pulses, gripClosed: false, drawn: p1.after.drawn, bodyFarCm: { [FO.code]: cm(far(fp, p2.before.body)), [SO.code]: cm(far(sp, p2.before.body)) } },
          hand3: r6(H), handFarCm: { [FO.code]: cm(hf), [SO.code]: cm(hsd) }, handReachCm: { [FO.code]: cm(rf), [SO.code]: cm(rs) },
          step: { grab: p2.last.grab, held: r6(p2.last.held), bodyHeld: r6(p2.last.bodyHeld) },
          after: { accepted: p2.after.holding, takeable: p2.after.takeable, offer: p2.after.offer, lit: p2.after.lit, buzz: p2.after.pulses - p1.after.pulses, gripClosed: p2.after.grabHeld, drawn: p2.after.drawn, drawnFoot: r6(p2.after.foot), bodyFarCm: { [FO.code]: cm(far(fp, p2.after.body)), [SO.code]: cm(far(sp, p2.after.body)) }, next: p3.after.holding },
          offeredCode: p2.before.offered >= 0 ? body.makers[p2.before.offered].code : null, acceptedCode: p2.after.holding >= 0 ? body.makers[p2.after.holding].code : null,
          movedCm: p2.after.holding >= 0 ? cm(Math.hypot(H[0] - (p2.after.holding === first.i ? fp[0] : sp[0]), H[2] - (p2.after.holding === first.i ? fp[1] : sp[1]))) : null,
          acceptedOutsideHand: p2.after.holding >= 0 ? (p2.after.holding === first.i ? hf > rf : hsd > rs) : null, offeredOutsideHand: p2.before.offered >= 0 ? (p2.before.offered === first.i ? hf > rf : hsd > rs) : null });
      }
    }
    const X = C10.crossings, setPairs = C10.pairs.filter((q) => q.set), played = X.filter((q) => q.feet === 'step' && q.wentCm > 0), stood = X.filter((q) => q.feet === 'still');
    const ARM = 0.7;                                          // the check's own, for counting only: a hand no farther from the body's middle than this (m)
    const wrong = played.filter((q) => q.after.accepted >= 0 && q.after.accepted !== q.before.offered), offeredTaken = played.filter((q) => q.before.offered >= 0 && q.after.accepted === q.before.offered), none = played.filter((q) => q.after.accepted === -1);
    const short = (q) => `${q.hand} hand, ${q.pace}, body ${q.bodyFrom.map((v) => v.toFixed(2)).join(' ')} to ${q.bodyTo.map((v) => v.toFixed(2)).join(' ')} (${q.wentCm} cm): offered ${q.offeredCode} (hand ${q.handFarCm[q.offeredCode]} cm from it, reach ${q.handReachCm[q.offeredCode]} cm; lit ${q.before.lit}), took ${q.acceptedCode} (hand ${q.handFarCm[q.acceptedCode]} cm from it, reach ${q.handReachCm[q.acceptedCode]} cm), which then hangs from the hand; buzz after ${q.after.buzz}; hand ${q.handFromBodyCm} cm from the body`;
    line(stood.length > 0 && stood.every((q) => q.after.accepted === -1 ? q.before.offered === -1 : q.after.accepted === q.before.offered), `two things side by side (a whole one carried to another and let fall beside it: ${setPairs.length} pairs of ${C10.pairs.length} set, ${range(setPairs.map((q) => q.apartCm))} cm apart), the feet still: the grip takes the thing the hand was offered, the body's own choice, or nothing where the hand is at the other thing only`, `${stood.filter((q) => q.after.accepted === -1 ? q.before.offered === -1 : q.after.accepted === q.before.offered).length} of ${stood.length}; taken ${stood.filter((q) => q.after.accepted >= 0).length}, nothing ${stood.filter((q) => q.after.accepted === -1).length}`);
    line(null, `the same places, the grip closing in the step the feet cross between the two (in ${setPairs.filter((q) => q.found).length} of ${setPairs.length} pairs there are places where one step at a walk or a run changes which of the two the body would take; nearest of them ${range(setPairs.filter((q) => q.found).map((q) => q.nearestCm))} cm from the farther thing): ${played.length} crossings played, the hand at the offered thing only, in reach of both, or at the other only`, `taken as offered ${offeredTaken.length}; nothing taken ${none.length}; ANOTHER thing than the one offered taken ${wrong.length}`);
    line(wrong.length === 0, 'in such a crossing the thing the body takes is the thing the hand was offered (before the step: offer, light, buzz, grip told for it), or nothing', wrong.length ? `${wrong.length} of ${played.length} take the other thing (walk ${wrong.filter((q) => q.pace === 'walk').length}, run ${wrong.filter((q) => q.pace === 'run').length}; left ${wrong.filter((q) => q.hand === 'left').length}, right ${wrong.filter((q) => q.hand === 'right').length}). The thing offered is within the hand's reach in ${wrong.filter((q) => !q.offeredOutsideHand).length} of them. The thing taken is OUTSIDE the hand's reach in ${wrong.filter((q) => q.acceptedOutsideHand).length} (${range(wrong.filter((q) => q.acceptedOutsideHand).map((q) => q.movedCm))} cm from the hand, reach ${range(wrong.map((q) => q.handReachCm[q.acceptedCode]))} cm), within it in ${wrong.filter((q) => !q.acceptedOutsideHand).length}. With the hand no farther than ${cm(ARM)} cm from the body: ${wrong.filter((q) => q.handFromBodyCm <= ARM * 100).length}, of them the taken thing outside the hand's reach ${wrong.filter((q) => q.handFromBodyCm <= ARM * 100 && q.acceptedOutsideHand).length}. One: ${short(wrong.filter((q) => q.acceptedOutsideHand).sort((p, q) => p.handFromBodyCm - q.handFromBodyCm)[0] ?? wrong[0])}` : `${played.length} of ${played.length}`);
    // counted the same for any modules (--xr): of the things taken, how many were outside the reach of the hand that took them
    const outside = (list) => `${list.filter((q) => q.after.accepted >= 0 && q.acceptedOutsideHand).length} of ${list.filter((q) => q.after.accepted >= 0).length} taken`;
    line(null, 'of the things taken at these places, how many were outside the reach of the hand that took them (up to ' + Math.max(0, ...X.filter((q) => q.acceptedOutsideHand).map((q) => q.movedCm)) + ' cm from it)', `feet still: ${outside(stood)}; feet stepping: ${outside(played)}`);
    const offOnly = played.filter((q) => q.where === 'at the other thing only');
    line(null, 'the hand at the other thing only (out of reach of the one the body would take): nothing is offered and no grip is told before the step, whatever the feet then do; the hand at that thing takes neither', `${offOnly.filter((q) => q.before.offered === -1 && !q.step.grab && q.after.accepted === -1).length} of ${offOnly.length}; taken all the same: ${offOnly.filter((q) => q.after.accepted !== -1).length}`);
    // standing still between the two: the offer is the body's choice, and the hand at the other one is offered nothing
    report.cases.two.summary = { stood: stood.length, played: played.length, offeredTaken: offeredTaken.length, none: none.length, wrong: wrong.length, wrongOutsideHand: wrong.filter((q) => q.acceptedOutsideHand).length, wrongByWhere: Object.fromEntries(['at the offered thing only', 'in reach of both', 'at the other thing only'].map((w) => [w, wrong.filter((q) => q.where === w).length])), movedCm: range(wrong.map((q) => q.movedCm)) };
  }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n', { flag: 'wx' });
console.log(`${report.lines.filter((l) => l.ok === true).length} PASS, ${failed} FAIL, ${report.lines.filter((l) => l.ok === null).length} NOTE; record ${path.relative(ROOT, out)}`);
console.log(`XR ANCHOR ${PAIRED ? 'PAIR' : 'ALONE'} ${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
