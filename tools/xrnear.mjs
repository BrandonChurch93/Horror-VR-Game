// VR, R419 (the lead's mail 723, Dec 16): a thing is taken up only by a grip that closed with the left hand in reach AND into
// a hand that is in the picture at the body step that takes the press. This check plays the controller's pictures into the
// real src/xr input, hands and source, the real body and a real night (seed 1). No browser, no picture, no sound, no headset.
//
//   node tools/xrnear.mjs            every thing that can be taken up, both hand settings; writes out/work/xrnear.json
//
// For each thing and each setting, in one night, in this order (a "picture" is one read of the controllers; a picture with a
// step is the usual one, a picture with no step is one that falls between two body steps):
//   1  the grip closes in reach at a picture with no step; at the next picture, which has the step, the hand is gone
//      (the controller still says its buttons, it gives no pose): nothing is taken, nothing is thrown
//   2  the hand comes back in reach, the grip still closed, for more than one rules step: nothing is taken (no delayed grab)
//   3  the grip opens: nothing is thrown or let fall (nothing is held)
//   4  the grip closes again in reach at a picture with a step: the thing is taken, at that step (a fresh press works)
//   5  the hand goes (no pose), the grip still closed, for more than one rules step: the thing is still held, no throw
//   6  the hand comes back, still closed: still held, no second grab
// The lines of the report: one for each of the six, counted over all things and settings.
import fs from 'node:fs'; import path from 'node:path'; import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true } });
const rows = [];
try {
  const [{ XR, handReach }, { makeWay }, { makeHands }, { makeInput, makeSource }, { makeBody: makeRig }, { makeFix }] = await Promise.all(['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => server.ssrLoadModule('/src/xr/' + n + '.js')));
  for (const o of things) for (const hand of ['left', 'right']) {
    XR.hands.light = hand === 'left' ? 'right' : 'left';
    const rig = new Group(), scene = new Scene(), game = { body, live: rules, tablet: { group: new Group() }, things: { group: new Group() } }; scene.add(rig, game.tablet.group);
    const r = makeRig({ free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye });
    const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game }), way = makeWay({ scene, game, lookOut: () => { throw new Error('a hiding spot was left'); } });
    const source = makeSource({ body: r, input, hands, fix, way });
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const session = game.session = openSession({ sim, nav, map, rules, seed: 1, body, source }), b = body.state;
    if (!body.put(nav.x[o.node], nav.y[o.node], o.x, o.z)) throw new Error(`${o.code}: no place to stand`);
    const dx = b.x - o.x, dz = b.z - o.z, far = Math.hypot(dx, dz) || 1, radius = handReach(o.take, rules.hand.use), at = [o.x + (dx / far) * (radius - 0.001), 1.05, o.z + (dz / far) * (radius - 0.001)];
    for (const m of body.makers) if (m.canThrow && m.i !== o.i && Math.hypot(m.x - at[0], m.z - at[2]) <= handReach(m.take, rules.hand.use)) throw new Error(`${o.code}: ${m.code} is in reach of the same place`);
    r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
    const stand = () => { rig.position.set(r.state.rx, r.state.ry, r.state.rz); rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true); }; stand();
    const pads = ['left', 'right'].map((handedness) => { const pose = { transform: { position: new Vector3(), orientation: { x: 0, y: 0, z: 0, w: 1 } } }; return { handedness, targetRaySpace: pose, gripSpace: pose, gamepad: { axes: [0, 0, 0, 0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })) } }; });
    const c = pads.find((x) => x.handedness === hand), clock = new Clock();
    // one picture: the grip closed or not, the hand in the picture or not, with a body step or (half) with none
    const picture = (closed, seen, half = false) => {
      const dt = half ? BODY_DT / 2 : BODY_DT;
      c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...at)));
      Object.assign(c.gamepad.buttons[1], { pressed: closed, value: Number(closed) });
      const wish = input.read({ inputSources: pads }, { getPose: (p) => (!seen && (p === c.targetRaySpace || p === c.gripSpace) ? null : p) }, {}, dt);
      hands.rest(wish, null);
      const n = clock.feed(dt, () => { session.step(); r.after(b, false); stand(); });
      hands.frame(wish, true, null); way.frame({ presenting: true, dt, head: [r.state.hx, r.state.hz], b });
      if (b.phase !== 'free' || session.over) throw new Error(`${o.code}: the body is ${b.phase}, the night over: ${session.over}`);
      return { steps: n, grab: n ? !!source.last.grab : false, thrown: n ? !!source.last.throw : false, holding: b.holding };
    };
    const many = (closed, seen) => { const from = b.steps, got = []; while (b.steps <= from + BODY_PER_RULE + 1) got.push(picture(closed, seen)); return got; };
    const row = { code: o.code, name: o.name, hand, reach: radius };
    picture(false, true); picture(false, true);
    const none = (list) => list.every((p) => !p.grab && !p.thrown && p.holding < 0), held = (list) => list.every((p) => !p.grab && !p.thrown && p.holding === o.i);
    const edge = picture(true, true, true), taken = picture(true, false);
    row.one = edge.steps === 0 && taken.steps === 1 && none([edge, taken]);
    row.two = none(many(true, true));
    row.three = none([picture(false, true), picture(false, true)]);
    const again = picture(true, true);
    row.four = again.steps === 1 && again.grab && !again.thrown && again.holding === o.i;
    row.five = held(many(true, false));
    row.six = held(many(true, true));
    row.throwsToldTheRules = session.inputs.reduce((k, q) => k + (q.throws?.length ?? 0), 0);
    rows.push(row);
  }
} finally { await server.close(); }
const LINES = [['one', 'the grip closed in reach at a picture between two steps, the hand gone at the step that takes it: nothing taken, nothing thrown'],
  ['two', 'the hand back in reach with the grip still closed, for more than one rules step: nothing taken (no delayed grab)'],
  ['three', 'the grip opened then: nothing thrown or let fall'],
  ['four', 'the grip closed again in reach: the thing taken at that step (a fresh press works)'],
  ['five', 'the hand gone with the thing held, for more than one rules step: still held, no throw'],
  ['six', 'the hand back, still closed: still held, no second grab']];
let fails = 0;
for (const [k, words] of LINES) { const ok = rows.filter((q) => q[k]).length, pass = ok === rows.length && rows.length > 0; if (!pass) fails++; console.log(`${pass ? 'PASS' : 'FAIL'}  ${words}: ${ok} of ${rows.length}${pass ? '' : ' (not: ' + rows.filter((q) => !q[k]).map((q) => `${q.code} ${q.hand}`).join(', ') + ')'}`); }
{ const t = rows.reduce((k, q) => k + q.throwsToldTheRules, 0), pass = t === 0; if (!pass) fails++; console.log(`${pass ? 'PASS' : 'FAIL'}  no throw was told to the rules in any of it: ${t} throws over ${rows.length} runs`); }
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'out/work/xrnear.json'), JSON.stringify({ things: things.length, rows }, null, 1) + '\n');
console.log(`XRNEAR ${fails ? 'FAIL' : 'PASS'}  ${LINES.length + 1 - fails} of ${LINES.length + 1} lines; ${things.length} things, both hand settings (${rows.length} runs), seed 1; in Node: no browser, no picture, no sound, no headset; out/work/xrnear.json`);
process.exit(fails ? 1 : 0);
