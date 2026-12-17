// VR (the lead's mails 866, 867 and 868, Dec 17; R433): a trigger that is held, and a controller that was wholly gone.
// The ruling: after its controller was gone a trigger that is already held starts no hiding handle and takes none again,
// asks no use, and gets the body neither into a hiding spot nor out of one. The hand lets the trigger go and presses anew.
// What is done on purpose stays: a press, a press at a picture between two body steps, the thing in the hand and its
// letting-go by the grip. Two ways it went wrong before (both asked here):
//   1  a press that waits (made at a picture with no body step) and the controller gone at the step: with no left hand the
//      edge has no say and the source fell back to the plain use of the trigger, at the place the press was made
//   2  a thing in the hand (the trigger takes the edge), the controller gone and back with the trigger down at the edge:
//      that was read as a fresh closing
// and one without any loss (mails 867, 869), a finding of its own that is TOLD here and not asked: the trigger let go for
// one body step and pressed anew, where a picture between two steps at which it was still down hides the letting-go from
// the edge (the source tells the edge `the trigger is down, or was at a picture since the last step`).
//
// It plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a real
// night, with the harness of tools/xrenter.mjs. No browser, no picture, no sound, no headset.
//
//   node tools/xrheld.mjs                      every hiding spot, the hand full (N3 carried there) and empty, both hand settings; the lead's own places at H16 (seed 8)
//   node tools/xrheld.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xrheld.mjs --name=<tag>         the report's name: out/work/xrheld-<tag>.json (it never overwrites one)
//
// A "picture" is one read of the controllers. A picture of a whole body step has its step; a part of one falls between
// two steps. "gone": the controller of the hand that uses is not among the input sources (no button told, no place).
// PASS and FAIL are asked; NOTE is told and not asked. CONTROL: a line that must hold with the modules before as well.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

const { values: { xr, name } } = parseArgs({ options: { xr: { type: 'string' }, name: { type: 'string' } } });
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xrheld.mjs').trim();
const out = path.join(ROOT, 'out/work', `xrheld-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xrheld', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
const report = { base, xr: xr ?? base, dirty: dirty !== '', runs: [], lines: [] };
let failed = 0;
const note = (text, value) => { report.lines.push({ ok: null, text, value }); console.log(`NOTE  ${text}: ${value}`); };
const line = (ok, text, value) => { if (!ok) failed++; report.lines.push({ ok, text, value }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${text}${value === undefined ? '' : ': ' + value}`); };

try {
  const [{ XR, handReach }, { makeWay }, { makeHands }, { makeInput, makeSource }, { makeBody: makeRig }, { makeFix }] = await Promise.all(MODULES.map((n) => server.ssrLoadModule('/' + n)));
  report.replaced = [...replaced].sort();
  const lightAtStart = XR.hands.light;

  // one night, one hand that uses, the body stood by `stand(body)`; the hand at `at` unless a picture says another place
  function open(hand, { place, at: where, leave = false, seed = 1, rules: rl = rules, warm = 0, pieces = false, pieceOf = null, follow = null }) {
    XR.hands.light = hand === 'left' ? 'right' : 'left'; if (XR.way) XR.way.on = true;
    const rig = new Group(), scene = new Scene(), game = { body, live: rl, tablet: { group: new Group() }, things: { group: new Group() } }; scene.add(rig, game.tablet.group);
    const r = makeRig({ free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye });
    const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game }), way = makeWay({ scene, game,
      // (this check's) in a spot the eyes look out toward the way in. The page asks src/xr/hide.js, which may aim elsewhere;
      // the hand is put at the edge inside wherever way.js stands it, so the place itself is not what is asked here
      lookOut: (h) => { if (!leave) throw new Error('a hiding spot was left'); return Math.atan2(-(h.ex - h.x), -(h.ez - h.z)); } });
    if (typeof hands.noThingAt === 'function' && typeof way.absent === 'function') hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const source = makeSource({ body: r, input, hands, fix, way });
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const session = game.session = openSession({ sim, nav, map, rules: rl, seed, body, source }), b = body.state;
    for (let i = 0; i < warm; i++) session.step();
    if (!place(body, session)) throw new Error('no place to stand');
    r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
    const stand = () => { rig.position.set(r.state.rx, r.state.ry, r.state.rz); rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true); }; stand();
    const pads = ['left', 'right'].map((handedness) => { const pose = { transform: { position: new Vector3(), orientation: { x: 0, y: 0, z: 0, w: 1 } } }; return { handedness, targetRaySpace: pose, gripSpace: pose, gamepad: { axes: [0, 0, 0, 0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })) } }; });
    if (pieces) { fix.frame({ presenting: true, dt: BODY_DT, at: [b.x, b.z] }); session.step(); r.after(b, false); stand(); fix.frame({ presenting: true, dt: BODY_DT, at: [b.x, b.z] }); }
    const clock = new Clock(), pictures = []; let AT = typeof where === 'function' ? where({ way, b, fix, session }) : where;
    let c = pads.find((x) => x.handedness === hand);
    // one picture. closed: the grip; seen: the controller gives a place; gone: the controller is not there at all;
    // eighths: how much of a body step the picture is (8: a whole one, with its step); at: where the hand is
    // menu: the picture is the headset's own menu's (the controllers are not read, index.js: input.away())
    // the part of the fault's piece that is in turn: is it held (the wheel: by the hand that uses; heldR: by the other), how
    // often taken and let go, how far the hand is from its grip, and the night's own count of the fault
    const part = (code) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)], j = session.night.jobs.find((q) => q.code === code); if (!t) return null;
      return { kind: t.kind, held: !!(t.held ?? t.left?.held), takes: t.takes ?? t.left?.takes ?? null, lets: t.lets ?? t.left?.lets ?? null, heldR: t.right ? !!t.right.held : null, takesR: t.right?.takes ?? null,
        far: t.far ?? t.toHome ?? t.left?.far ?? null, broken: p.broken, prog: j ? j.prog : null }; };
    // follow: where the hand goes at a picture that names no place of its own (the grip of a piece that moves by itself:
    // a case door's handle), null: where it was
    function picture(tag, o = {}) {
      if (follow && o.at === undefined) { const f = follow({ way, b, fix, session }); if (f) AT = f; }
      const { closed = false, seen = true, gone = false, eighths = 8, at = AT, trigger = false, menu = false, other = null } = o;
      const dt = (eighths / 8) * BODY_DT;
      c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...at)));
      Object.assign(c.gamepad.buttons[1], { pressed: closed, value: Number(closed) }); Object.assign(c.gamepad.buttons[0], { pressed: trigger, value: Number(trigger) });
      // other: the controller of the other hand (the flashlight's): its place, its grip, or wholly gone
      if (other) { const o2 = pads.find((x) => x !== c); if (other.at) o2.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...other.at))); Object.assign(o2.gamepad.buttons[1], { pressed: !!other.closed, value: Number(!!other.closed) }); }
      let wish = input.wish;
      if (menu) input.away(); else wish = input.read({ inputSources: pads.filter((p) => !(gone && p === c) && !(other?.gone && p !== c)) }, { getPose: (p) => (!seen && (p === c.targetRaySpace || p === c.gripSpace) ? null : p) }, {}, dt);
      const fresh = { closed: wish.fresh.closed, take: wish.fresh.take ?? null };      // what waits for the next step (take: null where the modules have no such field)
      hands.rest(wish, null);
      const n = clock.feed(dt, () => { session.step(); r.after(b, false); stand(); });
      hands.frame(wish, true, null); way.frame({ presenting: true, dt, head: [r.state.hx, r.state.hz], b }); if (pieces) fix.frame({ presenting: true, dt, at: [b.x, b.z] });
      const w = way.state(), row = { tag, steps: n, grab: n ? !!source.last.grab : false, thrown: n ? !!source.last.throw : false, use: n ? !!source.last.use : false, holding: b.holding, phase: b.phase,
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent, d: w.cur.d } : null, pulses: w.pulses, piece: pieceOf ? part(pieceOf()) : null, speed: n && source.last.throw ? source.last.throw.speed : null, armed: input.armed ?? null,
        // (this check's) was a hand told to the game at this step; the trigger as the source has it; what waits
        hand: n ? source.last.hand !== null : null, trig: !!wish.use, waits: !!wish.fresh.use };
      pictures.push(row); return row;
    }
    const many = (tag, o) => { const from = b.steps, got = []; while (b.steps <= from + BODY_PER_RULE + 1) got.push(picture(tag, o)); return got; };
    const few = (tag, k, o) => Array.from({ length: k }, () => picture(tag, o));
    // the end of a session and the start of the next, as src/xr/index.js does them with these modules: on 'leave' fix.hide(),
    // way.hide(), hands.reset(); on 'enter' input.reset(), hands.reset(). only: a body step with no picture read (the body
    // has stood there before the session's first picture)
    const quit = () => { fix.hide(); way.hide(); hands.reset?.(); }, enter = () => { input.reset(); hands.reset?.(); }, only = () => { session.step(); r.after(b, false); stand(); };
    return { quit, enter, only, part, picture, many, few, pictures, b, r, input, hands, way, fix, source, session, swap: () => { XR.hands.light = XR.hands.light === 'left' ? 'right' : 'left'; c = pads.find((x) => x !== c); }, pads, hand, get AT() { return AT; },
      // the body stood at another place (with what the hand holds), the hand's own place from there on
      go: (pl, wh) => { if (!pl(body, session)) throw new Error('no place to stand'); r.place(b.x, b.z, b.yaw); stand(); AT = typeof wh === 'function' ? wh({ way, b, fix, session }) : wh; } };
  }
  // the body beside thing o, the hand 1 mm inside the reach of it (as tools/xrnear.mjs stands them)
  const by = (o) => {
    let at = null; const place = (bd) => { const b = bd.state; if (!bd.put(nav.x[o.node], nav.y[o.node], o.x, o.z)) return false;
      const dx = b.x - o.x, dz = b.z - o.z, far = Math.hypot(dx, dz) || 1, radius = handReach(o.take, rules.hand.use); at = [o.x + (dx / far) * (radius - 0.001), 1.05, o.z + (dz / far) * (radius - 0.001)];
      for (const m of bd.makers) if (m.canThrow && m.i !== o.i && Math.hypot(m.x - at[0], m.z - at[2]) <= handReach(m.take, rules.hand.use)) throw new Error(`${o.code}: ${m.code} is in reach of the same place`); return true; };
    return { place, at: () => at };
  };


  // --- the runs -------------------------------------------------------------------------------------------------------

  const runs = {}, skipped = [], KEPT = 70;      // a run's last 70 pictures are kept in the report (`cut`: how many before them are not)
  const keep = (run, code, h, extra) => { report.runs.push({ run, code, hand: h.hand, seed: h.seed, told: extra, cut: Math.max(0, h.pictures.length - KEPT), pictures: h.pictures.slice(-KEPT) }); (runs[run] ??= []).push({ code, hand: h.hand, ...extra }); return extra; };
  const tally = (run, k = 'ok') => { const rs = runs[run] ?? [], n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, n, of: rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 8).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  const steps = (q) => q.map((p) => p.steps).join(), uniq = (list) => list.filter((s, i) => i === 0 || s !== list[i - 1]).join(' > ');
  const N3 = things.find((o) => o.code === 'N3') ?? things[0], nearN3 = by(N3);
  // what is asked of pictures. h.hold0: what the hand holds (N3, or nothing); base: the pulses and the phase counted from
  //   still     nothing done: no use told, the edge not held, no pulse, the phase as it was, the hand holds what it held
  //   sig       what a run of pictures did, in short: was use told and at which of them first, how many pulses, was the edge held,
  //             the phase at its end, the thing kept
  const mark = (h) => ({ pulses: h.way.state().pulses, phase: h.b.phase });
  const still = (h, list, m) => list.every((p) => !p.use && !p.edge?.held && p.pulses === m.pulses && p.phase === m.phase && !p.thrown && !p.grab && p.holding === h.hold0);
  const still2 = (h, list, m) => list.every((p) => !p.use && !p.edge?.held && p.pulses === m.pulses && p.phase === m.phase && !p.thrown && p.holding === h.hold0);      // as `still`; a closing of the grip may be told (it takes nothing: asked by `holding`)
  const sig = (h, list, m) => JSON.stringify({ use: list.some((p) => p.use), first: list.findIndex((p) => p.use), pulses: list.at(-1).pulses - m.pulses, held: list.some((p) => p.edge?.held), phase: list.at(-1).phase, thing: list.every((p) => p.holding === h.hold0 && !p.thrown) });
  const story = (list) => uniq(list.map((p) => `${p.tag}: ${p.use ? 'USE ' : ''}${p.edge?.held ? 'edge held' : 'no edge'}, pulses ${p.pulses}, ${p.phase}${p.holding >= 0 ? ', thing' : ''}${p.thrown ? ' LET GO' : ''}${p.hand === false ? ', no hand told' : ''}`));
  // the hand full (N3 taken by an ordinary close and carried to the place, the grip kept closed on it) or empty
  const mk = (kind, hand, sp, seed) => {
    const h = kind === 'full' ? open(hand, { leave: true, place: nearN3.place, at: nearN3.at, seed }) : open(hand, { leave: true, ...sp, seed });
    h.seed = seed; h.G = kind === 'full' ? { closed: true } : {};
    if (kind === 'full') { h.few('by the thing, open', 2); const tk = h.picture('by the thing, closed', { closed: true }); h.carried = tk.steps === 1 && tk.grab && h.b.holding === N3.i; h.go(sp.place, sp.at); } else h.carried = true;
    h.few('there', 3, h.G); h.hold0 = kind === 'full' ? N3.i : -1; h.ready = h.carried && h.b.holding === h.hold0; return h; };
  // where the hand is when it has done what the edge asks (the end of its stroke; an edge only taken: the grip itself)
  const done = (h) => { const c = h.way.state().cur; return c?.way ? [c.rest[0] + c.way[0] * c.need, c.rest[1], c.rest[2] + c.way[2] * c.need] : h.G.at ?? h.AT; };
  // a plain press and what the spot asks after it: the trigger down at the grip, the hand taken along the stroke, held there
  // (key 'closed': the same with the grip, as an empty hand takes an edge)
  const act = (h, tag = 'the trigger down', key = 'trigger') => { const T = { ...h.G, [key]: true }, p = h.picture(tag, T), to = done(h); return [p, h.picture(tag + ', the stroke', { ...T, at: to }), ...h.many(tag + ', held', { ...T, at: to })]; };

  // one place (a spot, where the body stands, where the hand is), one hand setting, the hand full or empty
  function suite(tag, code, hand, kind, sp, seed, lead) {
    const K = (run, h, extra) => keep(`${tag}${kind}: ${run}`, code, h, { ready: h.ready, ...extra, story: story(h.pictures.slice(-60)) });
    const M = () => { const h = mk(kind, hand, sp, seed); h.m = mark(h); return h; };
    // CONTROL a plain press, no loss
    const c0 = M(), plain = sig(c0, act(c0), c0.m); K('CONTROL a plain press', c0, { ok: c0.ready, sig: plain });
    // CONTROL a press at a picture between two body steps, still down at the step, no loss
    { const h = M(), q = [h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), h.picture('the trigger down, step', { ...h.G, trigger: true, eighths: 4 })], to = done(h), on = [h.picture('the stroke', { ...h.G, trigger: true, at: to }), ...h.many('held', { ...h.G, trigger: true, at: to })];
      K('CONTROL a press that waits, no loss', h, { ok: h.ready && steps(q) === '0,1' && sig(h, [q[1], ...on], h.m) === plain, sig: sig(h, [q[1], ...on], h.m) }); }
    // CONTROL the controller gone for 5 steps with no trigger before; back with the trigger up; then a first press
    { const h = M(), gone = h.few('gone', 5, { ...h.G, gone: true }), back = h.few('back, the trigger up', 2, h.G), a = act(h);
      K('CONTROL gone, back with the trigger up, a first press', h, { ok: h.ready && still(h, [...gone, ...back], h.m) && sig(h, a, h.m) === plain, sig: sig(h, a, h.m) }); }
    // 1. a press that waits, the controller gone at the step and for 5 steps, the trigger still down; back, still down
    { const h = M(), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), g1 = h.picture('gone, step', { ...h.G, gone: true, trigger: true, eighths: 4 }), gone = h.few('gone', 4, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true }), up = h.few('the trigger up', 2, h.G), a = act(h, 'the trigger down anew');
      K('a press that waits, gone at the step', h, { ok: h.ready && steps([w, g1]) === '0,1' && still(h, [w, g1, ...gone, ...back, ...up], h.m), okGone: still(h, [w, g1, ...gone], h.m), okBack: still(h, back, h.m), anew: sig(h, a, h.m) === plain, useAtFirstGone: g1.use, handAtFirstGone: g1.hand, phaseBeforeBack: gone.at(-1).phase, sig: sig(h, a, h.m) }); }
    // 2. no trigger before; the controller gone for 5 steps; back with the trigger down, for more than one rules step
    { const h = M(), gone = h.few('gone', 5, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true }), up = h.few('the trigger up', 2, h.G), a = act(h, 'the trigger down anew');
      K('gone, back with the trigger down', h, { ok: h.ready && still(h, [...gone, ...back, ...up], h.m), anew: sig(h, a, h.m) === plain, sig: sig(h, a, h.m), pulsesBack: back.at(-1).pulses - h.m.pulses, useBack: back.some((p) => p.use), phaseBack: back.at(-1).phase }); }
    // 3. the trigger down at the step (a plain press), the controller gone at the next for 5 steps, back still down
    { const h = M(), p = h.picture('the trigger down', { ...h.G, trigger: true }), m1 = mark(h), gone = h.few('gone', 5, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true });
      const quiet = (list) => list.every((q) => !q.use && !q.edge?.held && q.pulses === m1.pulses && !q.thrown && !q.grab && q.holding === h.hold0);
      K('a plain press, then gone, back still down', h, { ok: h.ready && quiet(gone) && quiet(back), okGone: quiet(gone), okBack: quiet(back) }); }
    // 4. the thing and its letting-go: gone, back with the trigger down, the trigger up, then the grip opened
    if (kind === 'full') { const h = M(), gone = h.few('gone', 5, { closed: true, gone: true, trigger: true }), back = h.many('back, the trigger down', { closed: true, trigger: true }), up = h.few('the trigger up', 2, { closed: true }), rel = h.picture('the grip opened'), after = h.few('open', 2);
      K('the thing kept, then let go by the grip', h, { ok: h.ready && [...gone, ...back, ...up].every((p) => p.holding === N3.i && !p.thrown && !p.grab) && rel.steps === 1 && rel.thrown && rel.holding === -1 && after.every((p) => !p.thrown && !p.grab && p.holding === -1) }); }
    // 5. (mail 867) no loss: the trigger let go and pressed anew, the letting-go hidden by a press that waited: down at a
    //    picture with no step, UP at the picture of the step, down again at the next step
    { const h = M(), pre = h.few('the trigger down, away from the grip', 2, { ...h.G, trigger: true, at: lead?.away ?? [h.AT[0], h.AT[1] + 0.6, h.AT[2]] }), come = h.few('the trigger down, at the grip', 3, { ...h.G, trigger: true }), okCome = still(h, [...pre, ...come], h.m);
      const q = [h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), h.picture('the trigger UP, step', { ...h.G, eighths: 4 })], a = act(h, 'the trigger down anew');
      K('no loss: come to the grip with the trigger down, let go for one step behind a press that waited, pressed anew', h, { ok: h.ready && okCome && steps(q) === '0,1' && sig(h, a, h.m) === plain, okCome, sig: sig(h, a, h.m) }); }
    // CONTROL the same with the letting-go at a whole picture (seen at its step)
    { const h = M(), pre = h.few('the trigger down, away from the grip', 2, { ...h.G, trigger: true, at: lead?.away ?? [h.AT[0], h.AT[1] + 0.6, h.AT[2]] }), come = h.few('the trigger down, at the grip', 3, { ...h.G, trigger: true }), okCome = still(h, [...pre, ...come], h.m), up = h.picture('the trigger up', h.G), a = act(h, 'the trigger down anew');
      K('CONTROL no loss: come to the grip with the trigger down, let go for one whole step, pressed anew', h, { ok: h.ready && okCome && still(h, [up], h.m) && sig(h, a, h.m) === plain, okCome, sig: sig(h, a, h.m) }); }
    // IN THE SPOT. Got in by what the spot asks (the hand full: its trigger; empty: its grip), waited until hidden, the hand
    // at the grip inside. Only where a plain press gets the body in.
    const inside = () => { const h = M(), key = kind === 'full' ? 'trigger' : 'closed'; act(h, 'in', key);
      const to = done(h); let n = 0; while (h.b.phase !== 'hidden' && n++ < 1500) h.picture('in, waiting', { ...h.G, at: to });
      h.few('hidden', 3, { ...h.G, at: to }); const c = h.way.state().cur; h.in = h.b.phase === 'hidden' && c?.mode === 'out';
      if (h.in) { h.G = { ...h.G, at: [...c.rest] }; h.few('hidden, the hand at the grip inside', 3, h.G); h.in = h.b.phase === 'hidden'; }
      h.m = mark(h); return h; };
    const p0 = inside();
    if (!p0.in) K('(told) in the spot: not got in by a plain press', p0, { in: false, phase: p0.b.phase });
    else {
      const key = kind === 'full' ? 'trigger' : 'closed', out = sig(p0, act(p0, 'out', key), p0.m);
      K('in the spot: CONTROL got out by what the spot asks', p0, { ok: p0.ready && p0.b.phase !== 'hidden', sig: out });
      // CONTROL the place alone lost (the controller there): the trigger alone gets out
      { const h = inside(), q = h.many('no place, the trigger down', { ...h.G, seen: false, trigger: true });
        K('in the spot: CONTROL the place alone lost, the trigger alone gets out', h, { ok: h.ready && h.in && q.some((x) => x.use) && h.b.phase !== 'hidden' }); }
      // a press that waits, the controller gone at the step and for 5 steps; back with the trigger down; let go; out anew
      { const h = inside(), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), g1 = h.picture('gone, step', { ...h.G, gone: true, trigger: true, eighths: 4 }), gone = h.few('gone', 4, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true }), up = h.few('the trigger up', 2, h.G), a = act(h, 'out anew', key);
        K('in the spot: a press that waits, gone at the step', h, { ok: h.ready && h.in && steps([w, g1]) === '0,1' && still(h, [w, g1, ...gone, ...back, ...up], h.m), okGone: still(h, [w, g1, ...gone], h.m), okBack: still(h, back, h.m), useAtFirstGone: g1.use, anew: sig(h, a, h.m) === out }); }
      // no trigger before, the controller gone for 5 steps; back with the trigger down at the grip inside; let go; out anew
      { const h = inside(), gone = h.few('gone', 5, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true }), up = h.few('the trigger up', 2, h.G), a = act(h, 'out anew', key);
        K('in the spot: gone, back with the trigger down', h, { ok: h.ready && h.in && still(h, [...gone, ...back, ...up], h.m), okBack: still(h, back, h.m), anew: sig(h, a, h.m) === out, phaseBack: back.at(-1).phase }); }
      // the same, the hand's place not told when it is back (the trigger alone would get out): nothing while it stays down; let go and pressed: out
      { const h = inside(), gone = h.few('gone', 5, { ...h.G, gone: true, trigger: true }), back = h.many('back with no place, the trigger down', { ...h.G, seen: false, trigger: true }), up = h.few('no place, the trigger up', 2, { ...h.G, seen: false }), a = h.many('no place, the trigger down anew', { ...h.G, seen: false, trigger: true });
        K('in the spot: gone, back with no place and the trigger down', h, { ok: h.ready && h.in && still(h, [...gone, ...back, ...up], h.m), okBack: still(h, back, h.m), anew: a.some((x) => x.use) && h.b.phase !== 'hidden', phaseBack: back.at(-1).phase }); }
    }
    // (told) the controller gone for ONE picture between two body steps while the trigger holds the edge
    { const h = M(), p = h.picture('the trigger down', { ...h.G, trigger: true }), q = [h.picture('gone, no step', { ...h.G, gone: true, trigger: true, eighths: 4 }), h.picture('back, the trigger down, step', { ...h.G, trigger: true, eighths: 4 })], on = h.few('the trigger down', 2, { ...h.G, trigger: true });
      K('(told) a plain press, gone for one picture between two steps, back still down', h, { was: !!p.edge?.held, after: [q[1], ...on].some((x) => x.edge?.held), use: [q[1], ...on].some((x) => x.use) }); }
    // (told) the PLACE alone lost (the controller there, its trigger told) at the step after a press that waits
    { const h = M(), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), g1 = h.picture('no place, step', { ...h.G, seen: false, trigger: true, eighths: 4 }), on = h.few('no place', 4, { ...h.G, seen: false, trigger: true });
      K('(told) a press that waits, the place alone lost at the step', h, { use: [g1, ...on].some((x) => x.use), phase: on.at(-1).phase, same: sig(h, [g1, ...on], h.m) }); }
    // (told) the same with the trigger let go at the step (a tap between two steps), the place alone lost at the step
    { const h = M(), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), g1 = h.picture('no place, the trigger up, step', { ...h.G, seen: false, eighths: 4 }), on = h.many('no place', { ...h.G, seen: false });
      K('(told) a tap between two steps, the place alone lost at the step', h, { use: [g1, ...on].some((x) => x.use), phase: on.at(-1).phase }); }
  }

  // THE LEAD'S OWN PLACES (mails 866, 867, 868): H16, seed 8, the body at [41.2, 14]; the hand 30 cm and 55 cm off the line
  const H16 = body.hides.find((x) => x.code === 'H16');
  const leadRows = [];
  if (H16) for (const hand of ['left', 'right']) for (const kind of ['full', 'empty']) {
    const stand = (bd) => bd.put(41.2, 14, H16.x, H16.z), A = [41.05, 1.22, 13.7], B = [41.05, 1.22, 13.45];
    const M = (at) => { const h = mk(kind, hand, { place: stand, at }, 8); h.m = mark(h); h.grip = h.way.state().cur?.rest ?? null; h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === 'H16'; return h; };
    const K = (run, h, extra) => keep(`lead, ${kind}: ${run}`, 'H16', h, { ready: h.ready, front: h.front, ...extra, story: story(h.pictures.slice(-60)) });
    // mail 866: the hand 30 cm off the line and not at the grip; a press that waits; gone at the step for 5 steps; back, still down
    { const h = M(() => A), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), g1 = h.picture('gone, step', { ...h.G, gone: true, trigger: true, eighths: 4 }), gone = h.few('gone', 4, { ...h.G, gone: true, trigger: true }), back = h.many('back, the trigger down', { ...h.G, trigger: true });
      leadRows.push({ hand, kind, grip: h.grip, front: h.front, offGrip: h.grip ? Math.hypot(A[0] - h.grip[0], A[1] - h.grip[1], A[2] - h.grip[2]) : null });
      K('866: 30 cm off the line, a press that waits, gone at the step', h, { ok: h.ready && h.front && steps([w, g1]) === '0,1' && still(h, [w, g1, ...gone, ...back], h.m), useAtFirstGone: g1.use, handAtFirstGone: g1.hand, pulsesGone: gone.at(-1).pulses - h.m.pulses, phaseBeforeBack: gone.at(-1).phase }); }
    // CONTROL the same place and press with no loss: the hand is not at the grip
    { const h = M(() => A), w = h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), on = h.many('the trigger down', { ...h.G, trigger: true });
      K('CONTROL 866: 30 cm off the line, the same press, no loss', h, { ok: h.ready && h.front && still(h, [w, ...on], h.m) }); }
    // mail 868: the hand 55 cm off the line, the trigger held; gone for 5 steps; back with the trigger down at the grip itself
    { const h = M(() => B), g = h.grip, w = [h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), h.picture('the trigger down, step', { ...h.G, trigger: true, eighths: 4 })], gone = h.few('gone', 5, { ...h.G, gone: true, trigger: true }), back = g ? h.many('back at the grip, closed, the trigger down', { ...h.G, closed: true, trigger: true, at: g }) : [];
      K('868: 55 cm off the line, the trigger held, gone, back down at the grip', h, { ok: h.ready && h.front && !!g && still2(h, [...w, ...gone, ...back], h.m), earlyUse: [...w, ...gone].some((p) => p.use), pulsesBack: back.length ? back.at(-1).pulses - h.m.pulses : null, useBack: back.some((p) => p.use), phaseBack: back.at(-1)?.phase ?? null }); }
    // mail 866: 55 cm off the line, NO trigger before; gone for 5 steps; back closed (grip and trigger) at the grip itself
    { const h = M(() => B), g = h.grip, gone = h.few('gone', 5, { ...h.G, gone: true, closed: true, trigger: true }), back = g ? h.many('back at the grip, closed, the trigger down', { ...h.G, closed: true, trigger: true, at: g }) : [];
      K('866: 55 cm off the line, no trigger before, gone, back closed at the grip', h, { ok: h.ready && h.front && !!g && still2(h, [...gone, ...back], h.m), pulsesBack: back.length ? back.at(-1).pulses - h.m.pulses : null, useBack: back.some((p) => p.use), phaseBack: back.at(-1)?.phase ?? null }); }
    // CONTROL mail 866: no loss. 55 cm off the line with the trigger down, brought to the grip still down (it came closed)
    { const h = M(() => B), g = h.grip, pre = h.few('the trigger down, 55 cm off the line', 2, { ...h.G, trigger: true }), on = g ? h.many('at the grip, the trigger down', { ...h.G, trigger: true, at: g }) : [];
      K('CONTROL 866: no loss, 55 cm off the line, brought to the grip with the trigger down', h, { ok: h.ready && h.front && !!g && still(h, [...pre, ...on], h.m) }); }
    // CONTROL mail 867's other: gone for 5 steps with no trigger before; a first press at the grip
    { const h = M(() => B), g = h.grip, gone = h.few('gone', 5, { ...h.G, gone: true }), back = g ? h.few('back at the grip, the trigger up', 2, { ...h.G, at: g }) : [], on = g ? h.many('the trigger down', { ...h.G, trigger: true, at: g }) : [];
      K('CONTROL 867: gone with no trigger before, a first press at the grip', h, { ok: h.ready && h.front && !!g && still(h, [...gone, ...back], h.m) && (kind === 'empty' ? still(h, on, h.m) : on.at(-1).pulses - h.m.pulses === 1 && on.some((p) => p.use)), pulses: on.length ? on.at(-1).pulses - h.m.pulses : null, phase: on.at(-1)?.phase ?? null }); }
    // mail 867: no loss. The trigger down from 30 cm off the line comes to the grip; up for one step behind a press that waited; pressed anew
    { const h = M(() => A), g = h.grip, pre = h.few('the trigger down, 30 cm off the line', 2, { ...h.G, trigger: true }), come = g ? h.few('the trigger down, at the grip', 3, { ...h.G, trigger: true, at: g }) : [], okCome = still(h, [...pre, ...come], h.m);
      const q = g ? [h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4, at: g }), h.picture('the trigger UP, step', { ...h.G, eighths: 4, at: g })] : [], on = g ? h.many('the trigger down anew', { ...h.G, trigger: true, at: g }) : [];
      K('867: no loss, come to the grip with the trigger down, up for one step behind a press that waited, pressed anew', h, { ok: h.ready && h.front && !!g && okCome && steps(q) === '0,1' && (kind === 'empty' ? still(h, on, h.m) : on.at(-1).pulses - h.m.pulses === 1 && on.some((p) => p.use)), okCome, upSeen: q.length ? !q[1].trig : null, pulses: on.length ? on.at(-1).pulses - h.m.pulses : null, phase: on.at(-1)?.phase ?? null }); }
  }
  report.lead = leadRows;

  // EVERY HIDING SPOT, both hand settings, the hand full and empty (stood and judged as tools/xrback.mjs does)
  const edgeRows = [];
  for (const hd of body.hides) for (const hand of ['left', 'right']) {
    const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
    const spot = { place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => [...way.edgeOf(hd, 'in').rest] };
    let seed = 1;
    const start = () => { const h = open(hand, { leave: true, ...spot, seed }); h.few('open', 3); h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code; h.cur = h.way.state().cur; return h; };
    let probe = start();
    for (let k = 2; k <= 40 && !(probe.front && probe.cur); k++) { seed = k; const q = start(); if (q.front && q.cur) probe = q; else if (k === 40) seed = 1; }
    const row = { code: hd.code, hand, seed, front: probe.front, claimed: !!probe.cur, kind: probe.cur?.kind ?? null, open: probe.cur ? !!probe.cur.open : null };
    edgeRows.push(row);
    if (!row.front || !row.claimed) { skipped.push(`${hd.code} ${hand}`); continue; }
    for (const kind of ['full', 'empty']) suite('spot, ', hd.code, hand, kind, spot, seed, null);
  }
  report.edge = edgeRows; report.skipped = skipped;
  XR.hands.light = lightAtStart;

  // --- what is said ----------------------------------------------------------------------------------------------------
  { const judged = edgeRows.filter((r) => r.front && r.claimed);
    note('the spots judged', `${new Set(judged.map((r) => r.code)).size} spots in front of the body of ${body.hides.length}, both hand settings: ${judged.length} places, each with the hand full (N3 carried there) and empty; not judged: ${skipped.join(', ') || 'none'}. Nights other than seed 1: ${[...new Set(judged.filter((r) => r.seed !== 1).map((r) => `${r.code} seed ${r.seed}`))].join(', ') || 'none'}. ${report.runs.length} runs`);
    const notReady = report.runs.filter((r) => r.told.ready === false).length; line(notReady === 0, 'CONTROL every run begins as meant: the thing taken by an ordinary close and carried (the hand full), or nothing in the hand', `not so in ${notReady} of ${report.runs.length}`); }
  const kinds = (run, k) => { const m = new Map(); for (const r of runs[run] ?? []) m.set(String(r[k]), (m.get(String(r[k])) ?? 0) + 1); return [...m].map(([s, n]) => `${s}: ${n}`).join('; '); };
  for (const kind of ['full', 'empty']) {
    const R = (s) => `spot, ${kind}: ${s}`, say = (run, text, more = '') => { const t = tally(R(run)); line(t.all, `the hand ${kind}: ${text}`, t.say + more); };
    note(`the hand ${kind}: what a plain press of the trigger at the grip does, and the stroke after it (counted over the spots; what the lines below are measured against)`, kinds(R('CONTROL a plain press'), 'sig'));
    say('CONTROL a press that waits, no loss', 'CONTROL a press at a picture between two body steps, still down at the step, no loss: what a plain press does');
    say('CONTROL gone, back with the trigger up, a first press', 'CONTROL the controller gone for 5 steps with no trigger before, back with the trigger up: nothing; a first press then: what a plain press does');
    say('a press that waits, gone at the step', '(1) a press that waits, the controller gone at the step and for 5 steps, the trigger still down; back still down for more than one rules step; let go: no use told, no edge, no pulse, the body where it was, the hand holds what it held', `; while gone ${tally(R('a press that waits, gone at the step'), 'okGone').say}; use told at the first step without the controller in ${(runs[R('a press that waits, gone at the step')] ?? []).filter((r) => r.useAtFirstGone).length}; back ${tally(R('a press that waits, gone at the step'), 'okBack').say}`);
    { const t = tally(R('a press that waits, gone at the step'), 'anew'); line(t.all, `the hand ${kind}: then pressed anew: what a plain press does`, t.say); }
    say('gone, back with the trigger down', '(2) no trigger before, the controller gone for 5 steps, back with the trigger down at the grip for more than one rules step; let go: no use told, no edge, no pulse, the body where it was', `; pulses while back: ${kinds(R('gone, back with the trigger down'), 'pulsesBack')}; phase: ${kinds(R('gone, back with the trigger down'), 'phaseBack')}`);
    { const t = tally(R('gone, back with the trigger down'), 'anew'); line(t.all, `the hand ${kind}: then pressed anew: what a plain press does`, t.say); }
    say('a plain press, then gone, back still down', 'a plain press at its step, the controller gone at the next for 5 steps, back still down: after the press no use told, the edge not held again, no further pulse, the thing kept', `; while gone ${tally(R('a plain press, then gone, back still down'), 'okGone').say}; back ${tally(R('a plain press, then gone, back still down'), 'okBack').say}`);
    if (kind === 'full') say('the thing kept, then let go by the grip', 'the thing is kept through the loss and the return, and through the trigger let go; the grip opened: let go once at that step');
    // (the lead's mail 869) a finding of its own, told and not asked here: no loss is in it, and this trial does not change it
    note(`the hand ${kind}: (mails 867, 869: a finding of its own, NOT asked, not changed by this trial) no loss: the hand comes to the grip with the trigger down (nothing: it came closed); the trigger is UP at the picture of one step, with a picture between two steps before it at which it was still down; pressed anew at the next step. Does what a plain press does in`, `${tally(R('no loss: come to the grip with the trigger down, let go for one step behind a press that waited, pressed anew')).say}; came closed and nothing ${tally(R('no loss: come to the grip with the trigger down, let go for one step behind a press that waited, pressed anew'), 'okCome').say}; what it did: ${kinds(R('no loss: come to the grip with the trigger down, let go for one step behind a press that waited, pressed anew'), 'sig')}`);
    say('CONTROL no loss: come to the grip with the trigger down, let go for one whole step, pressed anew', 'CONTROL the same with the trigger up for one whole picture (seen at its step): what a plain press does');
    { const got = (runs[R('in the spot: CONTROL got out by what the spot asks')] ?? []).length, not = (runs[R('(told) in the spot: not got in by a plain press')] ?? []);
      note(`the hand ${kind}: IN THE SPOT (got in by ${kind === 'full' ? 'the trigger' : 'the grip'} at the edge, waited until hidden, the hand at the grip inside)`, `${got} places; not got in by a plain press, so not asked: ${not.length}${not.length ? ' (' + [...new Set(not.map((r) => r.code))].join(', ') + ')' : ''}`); }
    say('in the spot: CONTROL got out by what the spot asks', `CONTROL in the spot: ${kind === 'full' ? 'the trigger' : 'the grip'} at the grip inside and the stroke: out`, `; what it did: ${kinds(R('in the spot: CONTROL got out by what the spot asks'), 'sig')}`);
    say('in the spot: CONTROL the place alone lost, the trigger alone gets out', 'CONTROL in the spot: the place of the hand alone lost (the controller there), the trigger pressed: the trigger alone gets out, as before');
    say('in the spot: a press that waits, gone at the step', 'in the spot: a press that waits, the controller gone at the step and for 5 steps, still down; back still down; let go: no use told, still hidden', `; while gone ${tally(R('in the spot: a press that waits, gone at the step'), 'okGone').say}; use told at the first step without the controller in ${(runs[R('in the spot: a press that waits, gone at the step')] ?? []).filter((r) => r.useAtFirstGone).length}; back ${tally(R('in the spot: a press that waits, gone at the step'), 'okBack').say}`);
    { const t = tally(R('in the spot: a press that waits, gone at the step'), 'anew'); line(t.all, `the hand ${kind}: in the spot: then out anew by what the spot asks: as the control`, t.say); }
    say('in the spot: gone, back with the trigger down', 'in the spot: no trigger before, the controller gone for 5 steps, back with the trigger down at the grip inside; let go: no use told, still hidden', `; back ${tally(R('in the spot: gone, back with the trigger down'), 'okBack').say}; phase: ${kinds(R('in the spot: gone, back with the trigger down'), 'phaseBack')}`);
    { const t = tally(R('in the spot: gone, back with the trigger down'), 'anew'); line(t.all, `the hand ${kind}: in the spot: then out anew by what the spot asks: as the control`, t.say); }
    say('in the spot: gone, back with no place and the trigger down', 'in the spot: the controller gone for 5 steps, back with the trigger down and its place not told (where the trigger alone gets out): nothing while it stays down, still hidden', `; phase: ${kinds(R('in the spot: gone, back with no place and the trigger down'), 'phaseBack')}`);
    { const t = tally(R('in the spot: gone, back with no place and the trigger down'), 'anew'); line(t.all, `the hand ${kind}: in the spot: then let go and pressed, the place still not told: the trigger alone gets out`, t.say); }
    note(`the hand ${kind}: a plain press, the controller gone for ONE picture between two body steps, back still down (told, not asked)`, `the edge held before: ${kinds(R('(told) a plain press, gone for one picture between two steps, back still down'), 'was')}; held after: ${kinds(R('(told) a plain press, gone for one picture between two steps, back still down'), 'after')}; use told after: ${kinds(R('(told) a plain press, gone for one picture between two steps, back still down'), 'use')}`);
    note(`the hand ${kind}: a TAP between two steps (down at a picture with no step, up at the step), the PLACE alone lost at the step, the controller there (told, not asked: not this ruling's)`, `use told: ${kinds(R('(told) a tap between two steps, the place alone lost at the step'), 'use')}; the phase after: ${kinds(R('(told) a tap between two steps, the place alone lost at the step'), 'phase')}`);
    note(`the hand ${kind}: a press that waits, the PLACE alone lost at the step, the controller there (told, not asked: not this ruling's)`, `use told: ${kinds(R('(told) a press that waits, the place alone lost at the step'), 'use')}; the phase 4 steps on: ${kinds(R('(told) a press that waits, the place alone lost at the step'), 'phase')}`);
  }
  note('the lead\'s places at H16, seed 8, the body at [41.2, 14]', leadRows.map((r) => `${r.hand} ${r.kind}: H16 in front ${r.front}, the grip ${r.grip ? '[' + r.grip.map((v) => v.toFixed(3)).join(', ') + ']' : 'none'}, the hand at [41.05, 1.22, 13.7] is ${r.offGrip === null ? '?' : (r.offGrip * 100).toFixed(1)} cm from it`).join('; '));
  for (const kind of ['full', 'empty']) {
    const R = (s) => `lead, ${kind}: ${s}`, rs = (s) => runs[R(s)] ?? [], say = (run, text, more = '') => { const t = tally(R(run)); line(t.all, `the lead's place, the hand ${kind}: ${text}`, t.say + more); };
    say('866: 30 cm off the line, a press that waits, gone at the step', '(mail 866) the hand 30 cm off the line, not at the grip; the trigger down at one picture with no step; the controller gone at the step and for 5 steps, still down; back still down: no use told, no pulse, the body outside', `; at the first step without the controller: use told ${rs('866: 30 cm off the line, a press that waits, gone at the step').map((r) => r.useAtFirstGone).join(', ')}, a hand told ${rs('866: 30 cm off the line, a press that waits, gone at the step').map((r) => r.handAtFirstGone).join(', ')}, pulses ${rs('866: 30 cm off the line, a press that waits, gone at the step').map((r) => r.pulsesGone).join(', ')}; the phase before the return: ${rs('866: 30 cm off the line, a press that waits, gone at the step').map((r) => r.phaseBeforeBack).join(', ')}`);
    say('CONTROL 866: 30 cm off the line, the same press, no loss', 'CONTROL the same place and press with the controller there: nothing (the hand is not at the grip)');
    say('868: 55 cm off the line, the trigger held, gone, back down at the grip', '(mail 868) the hand 55 cm off the line, the trigger held; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside', `; use before the return ${rs('868: 55 cm off the line, the trigger held, gone, back down at the grip').map((r) => r.earlyUse).join(', ')}; back: pulses ${rs('868: 55 cm off the line, the trigger held, gone, back down at the grip').map((r) => r.pulsesBack).join(', ')}, use told ${rs('868: 55 cm off the line, the trigger held, gone, back down at the grip').map((r) => r.useBack).join(', ')}, phase ${rs('868: 55 cm off the line, the trigger held, gone, back down at the grip').map((r) => r.phaseBack).join(', ')}`);
    say('866: 55 cm off the line, no trigger before, gone, back closed at the grip', '(mail 866) the hand 55 cm off the line, no trigger before; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside', `; back: pulses ${rs('866: 55 cm off the line, no trigger before, gone, back closed at the grip').map((r) => r.pulsesBack).join(', ')}, use told ${rs('866: 55 cm off the line, no trigger before, gone, back closed at the grip').map((r) => r.useBack).join(', ')}, phase ${rs('866: 55 cm off the line, no trigger before, gone, back closed at the grip').map((r) => r.phaseBack).join(', ')}`);
    say('CONTROL 866: no loss, 55 cm off the line, brought to the grip with the trigger down', 'CONTROL (mail 866) no loss: the trigger down 55 cm off the line, brought to the grip still down: nothing (it came closed)');
    say('CONTROL 867: gone with no trigger before, a first press at the grip', `CONTROL (mail 867) the controller gone for 5 steps with no trigger before; a first press at the grip: ${kind === 'full' ? 'one pulse, use told' : 'nothing (an empty hand takes the edge with its grip)'}`, `; pulses ${rs('CONTROL 867: gone with no trigger before, a first press at the grip').map((r) => r.pulses).join(', ')}, phase ${rs('CONTROL 867: gone with no trigger before, a first press at the grip').map((r) => r.phase).join(', ')}`);
    note(`the lead's place, the hand ${kind}: (mails 867, 869: a finding of its own, NOT asked) no loss: the trigger down comes to the grip (nothing); up at the picture of one step, a picture between two steps before it with it still down; pressed anew: ${kind === 'full' ? 'one pulse, use told' : 'nothing (an empty hand takes the edge with its grip)'} in`, `${tally(R('867: no loss, come to the grip with the trigger down, up for one step behind a press that waited, pressed anew')).say}; the source had the trigger up at that step ${rs('867: no loss, come to the grip with the trigger down, up for one step behind a press that waited, pressed anew').map((r) => r.upSeen).join(', ')}; pulses ${rs('867: no loss, come to the grip with the trigger down, up for one step behind a press that waited, pressed anew').map((r) => r.pulses).join(', ')}, phase ${rs('867: no loss, come to the grip with the trigger down, up for one step behind a press that waited, pressed anew').map((r) => r.phase).join(', ')}`);
  }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XRHELD ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes. ${report.runs.length} runs.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. Seed 1 (another where the report says so; the lead's places: seed 8). Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
