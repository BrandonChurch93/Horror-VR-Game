// node tools/xrwant.mjs [--name NAME] [--xr COMMIT]      R413, a TRIAL for the lead's mail 852: the hand says with its grab
// which thing it was offered (`want`, the thing's number in the body's makers, from 0), and the night's body (Night 156,
// 20a73a5e: mails 816 and 846) takes its own choice after its feet only if that is the very number, else nothing.
//
// In Node, no browser and no headset: the real rules, body and session (src/game, src/sim) and the headset's own input,
// source, hands, rig and way (src/xr) fed with made-up controller pictures, as tools/xranchor.mjs feeds them (its harness,
// copied; that check itself is left as it was sent). Both hands. It needs the night's half on the tree (body.takeable()).
//
// What is recorded at every body step: what the ACTUAL source sent (grab; `want`, or "left out" where the intent has no such
// field), what the body holds after it, the offer, the light and the buzz. What it asks:
//   feet still: the grab says the number offered and the body takes that thing;
//   the grip closing in the step the feet cross between two things that lie side by side (the places of tools/xranchor.mjs,
//   both ways of crossing, walk and run, the hand at the offered thing only, in reach of both, at the other only): the thing
//   offered is taken or nothing is; after a refusal the grip kept closed takes nothing (no late retry: the lead's mail 817),
//   the hand opened throws nothing, and a fresh grip takes what it is offered then; no buzz but where the hand comes within
//   reach; a grip queued at a picture between two steps, a hand lost at the step, a grip that closed away from the things and
//   is carried to them closed, and the feet stepping back again with the grip kept closed.
// EVERY crossing is its own night: the thing is carried and let fall anew, and no foot is put back (the lead's mail 848).
//   --xr COMMIT   the same script with the headset's modules (src/xr) as that commit has them. With 745785e2 (the anchor
//                 line as sent: no `want`) it is the OMITTED path: the body takes its own choice, as before.
// Lines: PASS or FAIL, NOTE where a number is only told. Ends `XR WANT PASS` or `XR WANT FAIL` (exit 0 or 1).
// Record: out/work/xrwant-NAME.json (never written over). What it does not show: a picture, a page, a headset.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3, Object3D } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { BODY_DT } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const { values: { name, xr } } = parseArgs({ options: { name: { type: 'string' }, xr: { type: 'string' } } });
if (xr !== undefined && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants a whole commit hash');
const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trimEnd();
const out = path.join(ROOT, 'out/work', `xrwant-${name ?? (xr ? xr.slice(0, 8) : 'run')}.json`);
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
  plugins: [{ name: 'xrwant', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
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
        rows.push({ grab: !!i.grab, want: 'want' in i ? (i.want === undefined ? 'there, undefined' : i.want) : 'left out', throw: i.throw ? { dir: [...i.throw.dir], speed: i.throw.speed } : false, hand: i.hand ? [...i.hand] : null, held: i.held ? [...i.held] : i.held, bodyHeld: b.held ? [...b.held] : b.held, holding: b.holding, body: [b.x, b.z],
          things: [...watch].map((j) => { const m = body.makers[j]; return { i: j, x: m.x, y: m.y, z: m.z, air: m.air, broken: m.broken }; }) });
      }
      // the game's picture of the thing in the hand, as things.js stands it (READ: its place in the body, half its height up)
      if (b.holding >= 0) { const m = body.makers[b.holding]; mesh.position.set(m.x, m.y + (m.tall ?? BOX) / 2, m.z); mesh.visible = true; } else mesh.visible = false;
      hands.frame(wish, true, null);
      way.frame({ presenting: true, dt: steps ? steps * BODY_DT : BODY_DT / 2, head: [r.state.hx, r.state.hz], b });
      const hs = hands.state;
      return { before, rows, last: rows[rows.length - 1] ?? null,
        after: { holding: b.holding, body: [b.x, b.z], phase: b.phase, takeable: PAIRED ? body.takeable() : null, offer: hs.offer ?? null, canTake: !!hs.canTake, near: hs.near ? hs.near.kind : null, reach: !!(hs.near || hs.canTake), lit: lit(), pulses: buzz.length, hand: hs.hand ? [...hs.hand] : null,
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
  const range = (list) => (list.length ? `${Math.min(...list)} to ${Math.max(...list)}` : 'none');
  const codeOf = (i) => (i >= 0 ? body.makers[i].code : i === -1 ? 'nothing' : String(i));
  if (!PAIRED) { console.log('XR WANT: this tree has no body.takeable(): the check needs the night\'s half (R413) on the tree. Nothing run.'); await server.close(); process.exit(2); }
  // one picture, short: what the source sent at its step(s) and what stood after
  const snap = (tag, p) => ({ tag, steps: p.rows.length, grab: p.rows.filter((q) => q.grab).length, want: p.rows.map((q) => q.want), throws: p.rows.filter((q) => q.throw).length, held: p.rows.map((q) => (q.held ? r6(q.held) : q.held)),
    offeredBefore: p.before.offered, choiceBefore: p.before.takeable, holding: p.after.holding, choiceAfter: p.after.takeable, offer: p.after.offer, reach: p.after.reach, lit: p.after.lit, buzz: p.after.pulses - p.before.pulses, body: r6(p.after.body), gripClosed: p.after.grabHeld });
  // the rules every sequence is held to, whatever it is: `want` only with a grab and then the number offered; one buzz only where
  // the hand comes within reach
  const faults = (seq) => { const bad = []; let reachWas = false;
    for (const q of seq) {
      if (q.grab && !(q.want.length && q.want.every((w, k) => (k === q.want.findIndex((v) => v !== 'left out') ? Number.isInteger(w) && w >= 0 && w === q.offeredBefore : w === 'left out')))) bad.push(`${q.tag}: grab told with want ${JSON.stringify(q.want)}, offered ${q.offeredBefore}`);
      if (!q.grab && q.want.some((w) => w !== 'left out')) bad.push(`${q.tag}: a want (${JSON.stringify(q.want)}) with no grab`);
      if (q.buzz > 1 || (q.buzz === 1 && !(q.reach && !reachWas))) bad.push(`${q.tag}: a buzz (${q.buzz}) though the hand did not come within reach at this picture`);
      reachWas = q.reach;
    }
    return bad; };

  // ---- A. feet still at each of the things that can be thrown ----
  const CA = report.cases.still = [];
  line(body.makers.every((m, k) => m.i === k), 'the number a thing has (`i`, what `want` says and what the body\'s `holding` and `takeable()` say) is its place in the body\'s list of makers, from 0', `${body.makers.filter((m, k) => m.i === k).length} of ${body.makers.length} makers; those that can be thrown: ${THINGS.map((o) => `${o.code} ${o.i}`).join(', ')}`);
  for (const hand of HANDS) for (const o of THINGS) {
    await null;
    const g = open(hand); if (!atHome(g, o)) { CA.push({ hand, code: o.code, set: false }); continue; }
    const t = take(g, o), seq = [snap('away, open', t.p0), snap('at the thing, open', t.p1), snap('at the thing, open', t.p2), snap('closed', t.p3)];
    for (let k = 0; k < 4; k++) seq.push(snap('closed, carried', g.picture({ at: [t.P[0], 1.05 + 0.02 * k, t.P[2]], closed: true })));
    seq.push(snap('opened', g.picture({ at: [t.P[0], 1.11, t.P[2]], closed: false })));
    CA.push({ hand, code: o.code, i: o.i, set: true, seq, faults: faults(seq) });
  }
  { const set = CA.filter((q) => q.set), ok = set.filter((q) => q.faults.length === 0 && q.seq[3].grab === 1 && q.seq[3].want[0] === q.i && q.seq[3].offeredBefore === q.i && q.seq[3].holding === q.i && q.seq.filter((p) => p.grab).length === 1 && q.seq.every((p, k) => k === 3 || p.want.every((w) => w === 'left out')));
    line(set.length === HANDS.length * THINGS.length && ok.length === set.length, `feet still at each of the ${THINGS.length} things that can be thrown, both hands: the grab is told once, with the number the hand was offered, and the body takes that thing; no other step of the run has a \`want\` at all`, `${ok.length} of ${set.length}${set.length - ok.length ? '; e.g. ' + JSON.stringify(set.find((q) => !ok.includes(q)).seq[3]) : ''}; the numbers sent: ${set.filter((q) => q.hand === 'left').map((q) => `${q.code} ${q.seq[3].want[0]}`).join(', ')}`); }

  // ---- B. two things side by side (the places of tools/xranchor.mjs); EVERY crossing its own night, the drop led anew ----
  const PAIRS = report.cases.pairs = [], X = report.cases.crossings = [];
  const WHOLE = THINGS.filter((q) => q.kind !== 'shatter');
  const WHERE = ['at the offered thing only', 'in reach of both', 'at the other thing only'];
  for (const A of WHOLE) for (const B of THINGS) {
    if (A.i === B.i) continue;
    const setup = (hand) => {
      const g = open(hand); if (!atHome(g, A)) return null; const t = take(g, A); if (t.p3.after.holding !== A.i) return null;
      if (!atHome(g, B)) return null; g.watch.add(B.i);
      const n = [g.b.x, g.b.z], dx = n[0] - B.x, dz = n[1] - B.z, l = Math.hypot(dx, dz) || 1, D = [B.x + (dx / l) * Math.min(0.6, Math.max(l, 0.45)), 0.4, B.z + (dz / l) * Math.min(0.6, Math.max(l, 0.45))];
      for (let k = 0; k < 6; k++) g.picture({ at: D, closed: true });
      g.picture({ at: D, closed: false }); let k = 0; while (body.makers[A.i].air && k++ < 100) g.picture({ at: D, closed: false });
      const a = body.makers[A.i], b = body.makers[B.i]; if (a.broken || b.broken || a.air) return null;
      g.picture({ at: [g.b.x, 1.4, g.b.z], closed: false });
      return { g, a: [a.x, a.z], b: [b.x, b.z], nightSteps: g.b.steps };
    };
    const s0 = setup('left'); if (!s0) { PAIRS.push({ carried: A.code, to: B.code, set: false }); continue; }
    const a = s0.a, b = s0.b, pair = { carried: A.code, to: B.code, set: true, apartCm: cm(Math.hypot(a[0] - b[0], a[1] - b[1])), lie: { [A.code]: r6(a), [B.code]: r6(b) }, found: 0 }; PAIRS.push(pair);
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
    pair.found = cands.length;
    const pick = ['walk', 'run'].flatMap((pace) => cands.filter((q) => q.pace === pace).sort((p, q) => p.far - q.far).slice(0, 3));
    const KINDS = (feet, where) => (feet === 'step' && where !== 'at the other thing only' ? ['in the step', 'queued', 'lost', 'stale', 'back again'] : ['in the step']);
    for (const hand of HANDS) for (const cnd of pick) for (const feet of ['step', 'still']) for (const where of WHERE) for (const kind of KINDS(feet, where)) {
      await null;      // the buzz's answer is a promise (hands.js): let it be heard between two nights, or every night stays in memory to the end
      const s = setup(hand); if (!s) continue; const g = s.g, la = body.makers[A.i], lb = body.makers[B.i];
      const fresh = Math.abs(s.a[0] - a[0]) <= EPS && Math.abs(s.a[1] - a[1]) <= EPS && Math.abs(s.b[0] - b[0]) <= EPS && Math.abs(s.b[1] - b[1]) <= EPS && !la.broken && !lb.broken && g.b.holding === -1;
      const first = cnd.from === A.i ? la : lb, second = cnd.from === A.i ? lb : la, FO = cnd.from === A.i ? A : B, SO = cnd.from === A.i ? B : A;
      const fp = [first.x, first.z], sp = [second.x, second.z], rf = reachOf(FO), rs = reachOf(SO), ap = Math.hypot(fp[0] - sp[0], fp[1] - sp[1]), ux = (sp[0] - fp[0]) / (ap || 1), uz = (sp[1] - fp[1]) / (ap || 1);
      const k = where === 'at the offered thing only' ? Math.min(-0.01, ap - rs - 0.05) : where === 'in reach of both' ? ap / 2 : Math.max(ap + 0.01, rf + 0.05);
      const H = [fp[0] + ux * k, 0.6, fp[1] + uz * k], hf = Math.hypot(H[0] - fp[0], H[2] - fp[1]), hsd = Math.hypot(H[0] - sp[0], H[2] - sp[1]);
      if (where === 'in reach of both' && !(hf <= rf && hsd <= rs)) continue;
      if (!g.put(cnd.x, cnd.z, cnd.x + cnd.ux, cnd.z + cnd.uz)) continue;
      const mv = { move: feet === 'step' ? [0, 1] : [0, 0], run: feet === 'step' && cnd.pace === 'run' }, up = [g.b.x, 1.4, g.b.z];
      const off = [fp[0] - ux * (rf + 0.45), 0.6, fp[1] - uz * (rf + 0.45)];      // away from both things, on the far side of the offered one
      const seq = []; const P = (tag, o) => { const p = g.picture(o); seq.push(snap(tag, p)); return p; };
      let p1, p2;
      if (kind === 'stale') {
        P('hand up, open', { at: up }); p1 = P('away from both, the grip closes there', { at: off, closed: true }); P('away, closed', { at: off, closed: true });
        p2 = P('carried closed to the place as the feet step', { at: H, closed: true, ...mv }); for (let n = 0; n < 3; n++) P('closed, feet still', { at: H, closed: true });
      } else {
        P('hand up, open', { at: up }); p1 = P('at the place, open', { at: H });
        if (kind === 'queued' || kind === 'lost') P('the grip closes at a picture between two steps', { at: H, closed: true, steps: 0 });
        p2 = kind === 'lost' ? P('the hand has no place at the step, the feet step', { at: H, closed: true, seen: false, ...mv }) : P(feet === 'step' ? 'the grip closed, the feet step' : 'the grip closed, feet still', { at: H, closed: true, ...mv });
        if (kind === 'back again') { P('closed, the feet step back', { at: H, closed: true, move: [0, -1], run: mv.run }); for (let n = 0; n < 3; n++) P('closed, feet still', { at: H, closed: true }); }
        else if (kind === 'lost') { for (let n = 0; n < 3; n++) P('the hand seen again, still closed', { at: H, closed: true }); }
        else if (kind === 'queued') { for (let n = 0; n < 3; n++) P('closed, feet still', { at: H, closed: true }); }
        else { for (let n = 0; n < 5; n++) P('closed, feet still', { at: H, closed: true }); P('opened', { at: H }); P('open', { at: H }); P('a fresh grip, feet still', { at: H, closed: true }); P('closed', { at: H, closed: true }); }
      }
      const at2 = seq.findIndex((q) => q === seq.filter((v) => /feet step$|feet still$|as the feet step$/.test(v.tag) && !/^closed, feet still$/.test(v.tag))[0]), S2 = seq[at2];
      const farB = (p, body2) => Math.hypot(p[0] - body2[0], p[1] - body2[1]);
      X.push({ kind, hand, feet, pace: cnd.pace, where, pair: [A.code, B.code], from: FO.code, to: SO.code, fresh, nightSteps: s.nightSteps, lie: { [FO.code]: r6(fp), [SO.code]: r6(sp) }, 
        bodyFrom: r6(p2.before.body), bodyTo: r6(p2.after.body), wentCm: cm(farB(p2.before.body, p2.after.body)), hand3: r6(H), handFarCm: { [FO.code]: cm(hf), [SO.code]: cm(hsd) }, handReachCm: { [FO.code]: cm(rf), [SO.code]: cm(rs) },
        offered: S2.offeredBefore, sentGrab: S2.grab, sentWant: S2.want, took: S2.holding,
        // the body's choice after its feet: as FOUND at the search (the feet put there, the two lying in these very places), and as the body says it after the
        // step (not the same where the feet of that step knock a thing that shatters over: src/game/body.js, the bump, after the grab in its step)
        choiceFound: feet === 'step' ? cnd.to : cnd.from, choiceAfterStep: S2.choiceAfter, atStep: p2.last ? p2.last.things.map((t) => ({ i: t.i, at: r6([t.x, t.z]), air: t.air, broken: t.broken })) : null, at2, seq, faults: faults(seq) });
    }
  }
  const setPairs = PAIRS.filter((q) => q.set), main = X.filter((q) => q.kind === 'in the step'), played = main.filter((q) => q.feet === 'step' && q.wentCm > 0), stood = main.filter((q) => q.feet === 'still');
  const say = (q) => `${q.hand} hand, ${q.feet === 'still' ? 'feet still' : q.pace}, body ${q.bodyFrom.map((v) => v.toFixed(2)).join(' ')} to ${q.bodyTo.map((v) => v.toFixed(2)).join(' ')}, the hand ${q.where}: offered ${codeOf(q.offered)}, sent grab ${q.sentGrab} want ${JSON.stringify(q.sentWant)}, the body's choice after its feet ${codeOf(q.choiceFound)} (found at the search; after the step it says ${codeOf(q.choiceAfterStep)}), took ${codeOf(q.took)}`;
  line(X.length > 0 && X.every((q) => q.fresh), `every crossing is its own night (${X.length} nights, ${setPairs.length} pairs of ${PAIRS.length} set, ${range(setPairs.map((q) => q.apartCm))} cm apart): the one thing carried and let fall anew beside the other, both whole, nothing in the hand, and the two lie where they lay when the places were found; no foot is put back after a move`, `${X.filter((q) => q.fresh).length} of ${X.length}`);
  { const all = X.flatMap((q) => q.faults.map((f) => `${say(q)} [${q.kind}]: ${f}`)), grabs = X.flatMap((q) => q.seq.filter((p) => p.grab)), steps = X.reduce((n, q) => n + q.seq.reduce((m, p) => m + p.steps, 0), 0);
    const wantSteps = X.reduce((n, q) => n + q.seq.reduce((m, p) => m + p.want.filter((w) => w !== 'left out').length, 0), 0);
    line(all.length === 0 && grabs.length > 0, 'what the source sends, at every body step of every crossing: with a grab, `want` is the number the hand was offered before that step (a whole number from 0) and no other; with no grab the intent has no `want` at all; and the hand buzzes once only where it comes within reach', `${steps} steps, a grab told at ${grabs.length}, a \`want\` there at ${wantSteps}; buzzes ${X.reduce((n, q) => n + q.seq.reduce((m, p) => m + p.buzz, 0), 0)}, every one at a picture where the hand came within reach (${Object.entries(X.reduce((o, q) => { for (const p of q.seq) if (p.buzz) o[p.tag] = (o[p.tag] ?? 0) + p.buzz; return o; }, {})).map(([k, n]) => `${k}: ${n}`).join('; ') || 'none'}); faults ${all.length}${all.length ? ': ' + all.slice(0, 3).join(' | ') : ''}`); }
  line(stood.length > 0 && stood.every((q) => (q.took === -1 ? q.offered === -1 : q.took === q.offered)), `the feet still at these places (${stood.length}): the thing offered is taken, or nothing where nothing was offered`, `taken as offered ${stood.filter((q) => q.took >= 0 && q.took === q.offered).length}, nothing ${stood.filter((q) => q.took === -1).length}, another ${stood.filter((q) => q.took >= 0 && q.took !== q.offered).length}`);
  const wrong = played.filter((q) => q.took >= 0 && q.took !== q.offered), refused = played.filter((q) => q.sentGrab && q.took === -1), noGrab = played.filter((q) => !q.sentGrab);
  line(wrong.length === 0 && played.length > 0, `the grip closing in the step the feet cross between the two (${played.length} crossings, walk and run, both ways): the thing the body takes is the thing the hand was offered, or nothing`, `taken as offered ${played.filter((q) => q.took >= 0 && q.took === q.offered).length}; a grab told and nothing taken (refused) ${refused.length}; no grab told ${noGrab.length} (taken then: ${noGrab.filter((q) => q.took >= 0).length}); ANOTHER thing than the one offered ${wrong.length}${wrong.length ? '; e.g. ' + say(wrong[0]) : ''}`);
  { const by = (list, f) => Object.entries(list.reduce((o, q) => { const k = f(q); o[k] = (o[k] ?? 0) + 1; return o; }, {})).map(([k, n]) => `${k} ${n}`).join(', ');
    line(null, 'the crossings in which another thing was taken, and those refused, by hand, pace, where the hand was, and which way the body\'s choice went (the pair is named carried, to; "A to B": the body\'s choice was A before the step and B after)', `another taken ${wrong.length}: ${by(wrong, (q) => q.hand) || 'none'}; ${by(wrong, (q) => q.pace)}; ${by(wrong, (q) => q.where)}; the offered thing was the one carried there in ${wrong.filter((q) => q.from === q.pair[0]).length}, the one that lay there in ${wrong.filter((q) => q.from === q.pair[1]).length}. Refused ${refused.length}: ${by(refused, (q) => q.hand) || 'none'}; ${by(refused, (q) => q.pace)}; ${by(refused, (q) => q.where)}; the offered thing was the one carried there in ${refused.filter((q) => q.from === q.pair[0]).length}, the one that lay there in ${refused.filter((q) => q.from === q.pair[1]).length}`); }
  { const lay = (q) => q.atStep && [q.from, q.to].every((code) => { const m = body.makers.find((v) => v.code === code), t = q.atStep.find((v) => v.i === m.i); return t && !t.air && Math.abs(t.at[0] - q.lie[code][0]) <= 1e-6 && Math.abs(t.at[1] - q.lie[code][1]) <= 1e-6; });
    const ok = refused.filter((q) => q.sentWant[0] === q.offered && q.choiceFound >= 0 && q.choiceFound !== q.offered && lay(q)), same = refused.filter((q) => q.choiceAfterStep === q.choiceFound);
    const broke = (q) => q.atStep.filter((t) => t.broken).map((t) => body.makers[t.i].code), knocked = refused.filter((q) => broke(q).length);
    line(refused.length === ok.length, 'every refusal is the body\'s: the number sent is the thing offered, the body\'s own choice after its feet (found at the search with the feet put there) is the other thing, and at the end of the refused step both things lie where they lay', `${ok.length} of ${refused.length}; after the step the body says that same other thing in ${same.length}`);
    line(null, 'the refusals after which the body no longer says the other thing: in that same step the feet came within the knock of a thing that shatters and it broke (the night\'s own rule, READ in src/game/body.js: the bump comes after the grab in a step); nothing of the hand\'s', `${refused.length - same.length} of ${refused.length}; a thing broken at the refused step in ${knocked.length}: the other thing (the body's choice) in ${knocked.filter((q) => broke(q).includes(q.to)).length}, the offered thing in ${knocked.filter((q) => broke(q).includes(q.from)).length}; which: ${[...new Set(knocked.flatMap(broke))].join(', ') || 'none'}`); }
  // after a refusal: the grip kept closed (5 steps), opened (2), a fresh grip
  { const tail = (q) => q.seq.slice(q.at2 + 1), closed5 = (q) => tail(q).slice(0, 5), open2 = (q) => tail(q).slice(5, 7), freshP = (q) => tail(q)[7];
    const lateOk = refused.filter((q) => closed5(q).every((p) => p.grab === 0 && p.holding === -1 && p.want.every((w) => w === 'left out')));
    line(lateOk.length === refused.length, 'after a refusal the grip is kept closed for 5 steps, the feet still: no grab is told again, no `want`, nothing is taken at any of them (no late retry on a held grip: the lead\'s mail 817)', `${lateOk.length} of ${refused.length}; buzzes in those steps ${refused.reduce((n, q) => n + closed5(q).reduce((m, p) => m + p.buzz, 0), 0)}, at the refused step itself ${refused.reduce((n, q) => n + q.seq[q.at2].buzz, 0)}; the hand still lit (something offered) after the refused step in ${refused.filter((q) => q.seq[q.at2].lit).length}, not lit in ${refused.filter((q) => !q.seq[q.at2].lit).length}`);
    const openOk = refused.filter((q) => open2(q).every((p) => p.throws === 0 && p.grab === 0 && p.holding === -1));
    line(openOk.length === refused.length, 'then the hand is opened (2 steps): no throw is told, nothing is held', `${openOk.length} of ${refused.length}`);
    const fr = refused.map((q) => ({ q, p: freshP(q) })), frOk = fr.filter(({ p }) => (p.grab ? p.want[0] === p.offeredBefore && p.holding === p.offeredBefore : p.holding === -1 && p.offeredBefore === -1));
    line(frOk.length === fr.length, 'then a fresh grip at the same place, the feet still where they came to: it takes what the hand is offered THEN (the body\'s choice there, said with its number), or nothing where nothing is offered', `${frOk.length} of ${fr.length}; took the thing first offered ${fr.filter(({ q, p }) => p.holding === q.offered).length}, took the other (offered then, within the hand's reach) ${fr.filter(({ q, p }) => p.holding >= 0 && p.holding !== q.offered).length}, nothing (nothing offered: the body's choice is out of the hand's reach) ${fr.filter(({ p }) => p.holding === -1).length}`); }
  // the other ways a grip can come to the step
  { const of = (kind) => X.filter((q) => q.kind === kind && q.wentCm > 0);
    const Q = of('queued'), qWrong = Q.filter((q) => q.took >= 0 && q.took !== q.seq[2].offeredBefore), qSent = Q.filter((q) => q.sentGrab && q.sentWant[0] === q.seq[2].offeredBefore);
    line(Q.length > 0 && qWrong.length === 0 && Q.every((q) => q.seq.slice(q.at2 + 1).every((p) => p.grab === 0 && p.holding === q.took)), `a grip that closed at a picture BETWEEN two steps, the feet stepping in the next step (${Q.length}): the number sent is the thing offered where the grip closed; that thing or nothing is taken, and nothing later with the grip kept closed`, `a grab told with that number ${qSent.length}; taken as offered ${Q.filter((q) => q.took >= 0 && q.took === q.seq[2].offeredBefore).length}, refused ${Q.filter((q) => q.sentGrab && q.took === -1).length}, another ${qWrong.length}`);
    const Lo = of('lost');
    line(Lo.length > 0 && Lo.every((q) => q.seq.every((p) => p.grab === 0 && p.holding === -1 && p.want.every((w) => w === 'left out'))), `the same grip, and the hand has no place at the step the feet cross (${Lo.length}): no grab is told (R419, as it was), no \`want\`, nothing taken; and nothing when the hand is seen again still closed (3 steps)`, `${Lo.filter((q) => q.seq.every((p) => p.grab === 0 && p.holding === -1)).length} of ${Lo.length}`);
    const St = of('stale'), stSet = St.filter((q) => q.seq[1].offeredBefore === -1);
    line(stSet.length > 0 && stSet.every((q) => q.seq.every((p) => p.grab === 0 && p.holding === -1 && p.want.every((w) => w === 'left out'))), `a grip that closed away from both things (nothing offered there) and is carried closed to the place as the feet cross (${stSet.length}; ${St.length - stSet.length} left aside: something was offered at the far place): no grab, no \`want\`, nothing taken, then or in the 3 steps after`, `${stSet.filter((q) => q.seq.every((p) => p.grab === 0 && p.holding === -1)).length} of ${stSet.length}`);
    const Ba = of('back again'), baRef = Ba.filter((q) => q.sentGrab && q.took === -1);
    line(Ba.length > 0 && Ba.every((q) => q.took === -1 || q.took === q.offered) && baRef.every((q) => q.seq.slice(q.at2 + 1).every((p) => p.grab === 0 && p.holding === -1)), `the grip closed in the crossing step, then kept closed while the feet step back again and stand (${Ba.length}; refused in ${baRef.length}): after a refusal nothing is taken, though the body's choice is again the thing first offered`, `nothing taken after in ${baRef.filter((q) => q.seq.slice(q.at2 + 1).every((p) => p.holding === -1)).length} of ${baRef.length}; the body's choice at the end is again the thing first offered in ${baRef.filter((q) => q.seq[q.seq.length - 1].choiceAfter === q.offered).length}`); }
  { const dec = X.filter((q) => q.where === 'at the other thing only' && q.kind === 'in the step'), ok = dec.filter((q) => q.offered === -1 && !q.sentGrab && q.sentWant.every((w) => w === 'left out') && q.took === -1);
    line(dec.length > 0 && ok.length === dec.length, `the hand at the other thing only, out of reach of the one the body would take (${dec.length}, feet still and stepping): nothing is offered, no grab and no \`want\` are sent, nothing is taken`, `${ok.length} of ${dec.length}`); }
  // the witness of VR 203: N29 offered, N7 the body's choice after a step east from 25.70, 34.55
  { const W = X.filter((q) => q.kind === 'in the step' && q.pair.includes('N29') && q.pair.includes('N7') && q.from === 'N29' && q.where === 'at the offered thing only' && Math.abs(q.bodyFrom[0] - 25.7) < 1e-6 && Math.abs(q.bodyFrom[1] - 34.55) < 1e-6);
    report.cases.witness = W;
    const mv = W.filter((q) => q.feet === 'step'), st = W.filter((q) => q.feet === 'still');
    line(mv.length > 0 && st.length > 0 && mv.every((q) => q.offered === body.makers.find((m) => m.code === 'N29').i && q.took === -1 && q.sentWant[0] === q.offered) && st.every((q) => q.took === q.offered), 'the witness of VR 203 (the body at 25.70, 34.55, the hand at N29 only, N7 let fall beside it in this same run): feet still N29 is taken; stepping, N29 is offered and said, the body\'s choice is N7, and nothing is taken', W.length ? W.map(say).join(' | ') : 'the place was not among those played'); }
} finally { await server.close(); }
report.failed = failed;
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n', { flag: 'wx' });
console.log(`${report.lines.filter((l) => l.ok === true).length} PASS, ${failed} FAIL, ${report.lines.filter((l) => l.ok === null).length} NOTE; record ${path.relative(ROOT, out)}`);
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${report.head.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. In Node: no browser, no picture, no headset.`);
console.log(`XR WANT ${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
