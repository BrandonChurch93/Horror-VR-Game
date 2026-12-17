// VR (the lead's mails 857, 858, 871 and 874/875, Dec 17; R432; the proposal of VR 228): THE LAST REAL EDGE.
// A grip or a trigger that closes and opens at pictures between two body steps, at the start of a session, across the end
// of one and the start of the next, across a night, and where only the hand's place is lost. What is asked:
//   a thing     empty hand, opened then closed: taken and KEPT (no letting-go that nobody made). Closed then opened: taken,
//               let go at the next step (kept as it was). Full hand, opened then closed: let go ONCE, nothing more taken
//               by that closing or by the level that stays. A thing carried into a session stays in the hand until the
//               grip has really closed and opened. A letting-go still due when a session ends: the SAME thing, still
//               carried, falls once and still when the hand is back open; never another thing, never after the keys took
//               it up anew, never in another night.
//   an edge     of a hiding spot: a closing made since the last step takes it at that step, also after a session that
//               ended closed (858, H16) and after a one-step letting-go (867). A level that was never seen to close takes
//               nothing: a trigger held at the title, at the start of a session, at the return. One pulse for one press.
//   the place   lost alone (the controller there): outside no trigger gets the body in; inside a fresh pull gets it out.
//   kept        a tap of one picture, a press that waits, a switch's or a lure's tap, a hold that was never ended.
//
// It plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a real
// night, with the harness of tools/xrheld.mjs. Added here: the game's own change of source (src/game/game.js setSource:
// stop, start with the night's seed), a scripted stand-in for the keys (the game's blank intent, with grab or throw at the
// steps a case names), the end and the start of a session as src/xr/index.js makes them on this commit, a second night on
// the same body, and pictures read at the title (no night yet). No browser, no picture, no sound, no headset.
//
//   node tools/xredge.mjs                      every hiding spot and every thing, both hand settings; H16 on seed 8
//   node tools/xredge.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xredge.mjs --name=<tag>         the report's name: out/work/xredge-<tag>.json (it never overwrites one)
//
// A "picture" is one read of the controllers. A picture of a whole body step has its step; a part of one falls between
// two steps. "gone": the controller of the hand that uses is not among the input sources. "no place": it is there, its
// buttons are told, it gives no pose. PASS and FAIL are asked; CONTROL is asked and is meant to hold with the modules
// before as well; NOTE is told and not asked. Every run keeps its last pictures in the report.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf, blankIntent } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const { values: { xr, name } } = parseArgs({ options: { xr: { type: 'string' }, name: { type: 'string' } } });
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xredge.mjs').trim();
const out = path.join(ROOT, 'out/work', `xredge-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xredge', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
const report = { base, xr: xr ?? base, dirty: dirty !== '', paired: typeof body.takeable === 'function', runs: [], lines: [] };
let failed = 0;
const note = (text, value) => { report.lines.push({ ok: null, text, value }); console.log(`NOTE  ${text}: ${value}`); };
const line = (ok, text, value) => { if (!ok) failed++; report.lines.push({ ok, text, value }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${text}${value === undefined ? '' : ': ' + value}`); };

try {
  const [{ XR, handReach }, { makeWay }, { makeHands }, { makeInput, makeSource }, { makeBody: makeRig }, { makeFix }] = await Promise.all(MODULES.map((n) => server.ssrLoadModule('/' + n)));
  report.replaced = [...replaced].sort();
  const lightAtStart = XR.hands.light;

  // one night, one hand that uses, the body stood by `place(body)`; the hand at `at` unless a picture says another place
  // title: pictures read before the night is opened (index.js reads the controllers at the title; no body step asks the source)
  function open(hand, { place, at: where, leave: mayHide = false, seed = 1, title = null }) {
    XR.hands.light = hand === 'left' ? 'right' : 'left'; if (XR.way) XR.way.on = true;
    const rig = new Group(), scene = new Scene(), game = { body, live: rules, tablet: { group: new Group() }, things: { group: new Group() } }; scene.add(rig, game.tablet.group);
    const r = makeRig({ free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye });
    const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game }), way = makeWay({ scene, game,
      lookOut: (h) => { if (!mayHide) throw new Error('a hiding spot was left'); return Math.atan2(-(h.ex - h.x), -(h.ez - h.z)); } });
    if (typeof hands.noThingAt === 'function' && typeof way.absent === 'function') hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const vr = makeSource({ body: r, input, hands, fix, way });
    const pads = ['left', 'right'].map((handedness) => { const pose = { transform: { position: new Vector3(), orientation: { x: 0, y: 0, z: 0, w: 1 } } }; return { handedness, targetRaySpace: pose, gripSpace: pose, gamepad: { axes: [0, 0, 0, 0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })) } }; });
    const c = pads.find((x) => x.handedness === hand);
    const press = (closed, trigger) => { Object.assign(c.gamepad.buttons[1], { pressed: closed, value: Number(closed) }); Object.assign(c.gamepad.buttons[0], { pressed: trigger, value: Number(trigger) }); };
    const read = (gone, seen, dt) => input.read({ inputSources: pads.filter((p) => !(gone && p === c)) }, { getPose: (p) => (!seen && (p === c.targetRaySpace || p === c.gripSpace) ? null : p) }, {}, dt);
    // the title: the controllers are read, there is no night and no body step
    const titled = []; if (title) for (const o of title) { press(!!o.closed, !!o.trigger); const w = read(!!o.gone, o.seen !== false, BODY_DT); titled.push({ tag: 'title', trigger: !!o.trigger, start: !!w.trigger, trig: !!w.use }); }
    // the game's own change of source (src/game/game.js, setSource): in a night the one before is stopped and the next started with the night's seed
    let filler = vr, seedNow = seed, keysNext = {};
    const keys = { name: 'keys (scripted)', read: () => ({ ...blankIntent(), ...keysNext }) };
    const wrap = { get name() { return filler.name; }, start(sd) { seedNow = sd; filler.start?.(sd); }, stop() { filler.stop?.(); }, read: (b, ses) => filler.read(b, ses) };
    const words = () => body.words(wordsOf(filler), byHandOf(filler), atEdgeOf(filler));
    const setSource = (next) => { if (next !== filler) { filler.stop?.(); next.start?.(seedNow); } filler = next; words(); };
    words();
    let session = game.session = openSession({ sim, nav, map, rules, seed, body, source: wrap }); const b = body.state;
    if (!place(body, session)) throw new Error('no place to stand');
    r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
    const stand = () => { rig.position.set(r.state.rx, r.state.ry, r.state.rz); rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true); }; stand();
    const clock = new Clock(), pictures = []; let AT = typeof where === 'function' ? where({ way, b, fix, session }) : where;
    // one picture. closed: the grip; trigger; seen: the controller gives a place; gone: it is not there at all;
    // eighths: how much of a body step the picture is (8: a whole one, with its step; 0: none); at: where the hand is;
    // menu: the picture is the headset's own menu's (the controllers are not read: index.js, input.away(); the night holds)
    function picture(tag, o = {}) {
      const { closed = false, seen = true, gone = false, at = AT, trigger = false, menu = false } = o, eighths = menu ? 0 : o.eighths ?? 8;
      const dt = (eighths / 8) * BODY_DT;
      c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...at))); press(closed, trigger);
      let wish = input.wish; if (menu) input.away(); else wish = read(gone, seen, dt);
      const F = wish.fresh, fresh = { closed: F.closed, take: F.take ?? null, opened: F.opened, last: F.last ?? null, use: F.use, pull: F.pull ?? null, let: F.let ?? null };      // what waits for the next step (null: the modules have no such field)
      hands.rest(wish, null);
      const n = clock.feed(dt, () => { session.step(); r.after(b, false); stand(); });
      hands.frame(wish, true, null); way.frame({ presenting: true, dt, head: [r.state.hx, r.state.hz], b });
      const w = way.state(), L = n ? vr.last : null, row = { tag, steps: n, at: b.steps, grab: !!L?.grab, want: L && 'want' in L ? L.want : null, thrown: !!L?.throw, speed: L?.throw ? L.throw.speed : null, use: !!L?.use, holding: b.holding, phase: b.phase,
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent, d: w.cur.d } : null, pulses: w.pulses, armed: input.armed ?? null, armedU: input.armedUse ?? null,
        hand: L ? L.hand !== null : null, trig: !!wish.use, focus: b.focus?.kind ?? null };
      pictures.push(row); return row;
    }
    const many = (tag, o) => { const from = b.steps, got = []; while (b.steps <= from + BODY_PER_RULE + 1) got.push(picture(tag, o)); return got; };
    const few = (tag, k, o) => Array.from({ length: k }, () => picture(tag, o));
    // the end of a session and the start of the next, as src/xr/index.js makes them on this commit: on 'leave' fix.hide(),
    // way.hide(), hands.reset(), source.reset(), then the game's source is the keys again; on 'enter' input.reset(),
    // hands.reset(), source.reset(), and at the first picture with a pose the game is given the VR source (which the game
    // starts, in a night, with the night's seed) before the controllers are read
    const leave = () => { fix.hide(); way.hide(); hands.reset?.(); vr.reset?.(); setSource(keys); pictures.push({ tag: '(the session ends; the keys are the source)', steps: 0, at: b.steps, holding: b.holding, phase: b.phase }); };
    const enter = () => { input.reset(); hands.reset?.(); vr.reset?.(); setSource(vr); r.place(b.x, b.z, b.yaw); stand(); clock.reset(); pictures.push({ tag: '(a session starts; VR is the source)', steps: 0, at: b.steps, holding: b.holding, phase: b.phase }); };
    // k body steps of the flat game: the scripted keys fill the intent (no hand told; `intent`: grab or throw, for those steps)
    const flat = (tag, k, intent = {}) => { keysNext = intent; const got = []; for (let i = 0; i < k; i++) { session.step(); const row = { tag, steps: 1, at: b.steps, keys: true, grab: !!intent.grab, thrown: !!intent.throw, holding: b.holding, phase: b.phase }; pictures.push(row); got.push(row); } keysNext = {}; return got; };
    // another night on the same body with the source that fills the intent now (src/game/game.js, startNight)
    const night = (sd) => { session = game.session = openSession({ sim, nav, map, rules, seed: sd, body, source: wrap }); pictures.push({ tag: `(a new night, seed ${sd})`, steps: 0, at: b.steps, holding: b.holding, phase: b.phase }); };
    const go = (pl, wh) => { if (!pl(body, session)) throw new Error('no place to stand'); if (filler === vr) { r.place(b.x, b.z, b.yaw); stand(); } AT = typeof wh === 'function' ? wh({ way, b, fix, session }) : wh; };
    return { leave, enter, flat, night, go, picture, many, few, pictures, titled, b, r, input, hands, way, fix, source: vr, get session() { return session; }, hand, seed, get AT() { return AT; } };
  }
  // the body beside thing o, the hand 1 mm inside the reach of it (as tools/xrnear.mjs stands them)
  const by = (o) => {
    let at = null; const place = (bd) => { const b = bd.state; if (!bd.put(nav.x[o.node], nav.y[o.node], o.x, o.z)) return false;
      const dx = b.x - o.x, dz = b.z - o.z, far = Math.hypot(dx, dz) || 1, radius = handReach(o.take, rules.hand.use); at = [o.x + (dx / far) * (radius - 0.001), 1.05, o.z + (dz / far) * (radius - 0.001)];
      for (const m of bd.makers) if (m.canThrow && m.i !== o.i && Math.hypot(m.x - at[0], m.z - at[2]) <= handReach(m.take, rules.hand.use)) throw new Error(`${o.code}: ${m.code} is in reach of the same place`); return true; };
    return { place, at: () => at };
  };

  const runs = {}, KEPT = 30;      // a run's last 30 pictures are kept in the report (`cut`: how many before them are not)
  const uniq = (list) => list.filter((s, i) => i === 0 || s !== list[i - 1]).join(' > ');
  const story = (list) => uniq(list.map((p) => `${p.tag}: ${p.keys ? 'KEYS ' : ''}${p.grab ? 'GRAB ' : ''}${p.use ? 'USE ' : ''}${p.thrown ? `LET GO${p.speed != null ? ' at ' + p.speed.toFixed(2) + ' m/s' : ''} ` : ''}${p.edge?.held ? 'edge held, ' : ''}${p.pulses != null ? 'pulses ' + p.pulses + ', ' : ''}${p.phase}${p.holding >= 0 ? ', holds ' + p.holding : ''}${p.hand === false ? ', no hand told' : ''}`));
  const keep = (run, code, h, extra) => { report.runs.push({ run, code, hand: h.hand, seed: h.seed, told: extra, story: story(h.pictures.slice(-KEPT)), cut: Math.max(0, h.pictures.length - KEPT), pictures: h.pictures.slice(-KEPT) }); (runs[run] ??= []).push({ code, hand: h.hand, ...extra }); return extra; };
  const tally = (run, k = 'ok') => { const rs = runs[run] ?? [], n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, n, of: rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 10).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  const kinds = (run, k) => { const m = new Map(); for (const r of runs[run] ?? []) m.set(String(r[k]), (m.get(String(r[k])) ?? 0) + 1); return [...m].map(([s, n]) => `${s}: ${n}`).join('; ') || 'no run'; };
  const ask = (run, text, more = '') => { const t = tally(run); line(t.all, text, t.say + more); };
  const steps = (q) => q.map((p) => p.steps).join();
  const lets = (list) => list.filter((p) => p.thrown).length, grabs = (list) => list.filter((p) => p.grab).length;
  // how often `use` begins in a run of pictures (the body's own press is the step `use` is told after a step without it: src/game/body.js)
  const presses = (list) => { let was = false, n = 0; for (const p of list) if (p.steps) { if (p.use && !was) n++; was = p.use; } return n; };
  const HANDS = ['left', 'right'];

  // === A THING ========================================================================================================
  // G: the grip closed, a whole picture; O: open. Parts of a step: the letters of `seq` are pictures of 2 eighths each, the
  // last of them filled up to the step (so all of them fall before ONE body step, the last at the step itself)
  const between = (h, tag, seq, o = {}) => { const k = seq.length, e = Math.floor(8 / k); return [...seq].map((ch, i) => h.picture(`${tag}: ${ch === 'G' ? 'closed' : 'open'}${i === k - 1 ? ', the step' : ', no step'}`, { ...o, closed: ch === 'G', eighths: i === k - 1 ? 8 - e * (k - 1) : e })); };
  const thingRows = [];
  for (const o of things) for (const hand of HANDS) {
    let near; try { near = by(o); const p = open(hand, { place: near.place, at: near.at }); p.few('open', 2); if (p.hands.offered ? p.hands.offered(p.AT) !== o.i : !p.hands.nearThrowable(p.AT)) throw new Error(`${o.code}: the hand is not offered it there`); } catch (e) { thingRows.push({ code: o.code, hand, skipped: String(e.message) }); continue; }
    thingRows.push({ code: o.code, hand });
    const M = (pre = 'open') => { const h = open(hand, { place: near.place, at: near.at }); h.enter(); if (pre) h.few('the session starts, ' + pre, 3, { closed: pre !== 'open' }); return h; };
    const K = (run, h, extra) => keep(`thing: ${run}`, o.code, h, extra);
    const taken = (q) => q.steps === 1 && q.grab && q.holding === o.i, keptAll = (list) => list.every((p) => p.holding === o.i && !p.thrown && !p.grab);
    // CONTROL plain: closed at a whole picture: taken; closed for 20 steps: kept; opened: let go once
    { const h = M(), t = h.picture('closed', { closed: true }), on = h.few('closed', 20, { closed: true }), rel = h.picture('opened'), after = h.few('open', 3);
      K('CONTROL plain take, hold, let go', h, { ok: taken(t) && keptAll(on) && rel.thrown && rel.holding === -1 && lets(after) === 0 && after.every((p) => p.holding === -1) }); }
    // CONTROL a true close-then-open between two steps: taken at the step, let go at the next, once
    { const h = M(), q = between(h, 'between', 'GO'), nx = h.picture('open'), after = h.few('open', 5);
      K('CONTROL closed then opened between two steps', h, { ok: steps(q) === '0,1' && taken(q[1]) && nx.thrown && nx.holding === -1 && lets(after) === 0 && grabs(after) === 0, taken: taken(q[1]), letAtNext: nx.thrown, speed: nx.speed }); }
    // CONTROL the same with the hand moving (12 mm a picture, sideways): the thing leaves with that swing
    { const h = M(), a = h.AT, mv = (k) => [a[0], a[1] + 0.012 * k, a[2]]; for (let k = 1; k <= 6; k++) h.picture('open, the hand rising', { at: mv(k) });
      const q = [h.picture('rising: closed, no step', { closed: true, eighths: 4, at: mv(7) }), h.picture('rising: open, the step', { eighths: 4, at: mv(8) })], nx = h.picture('open', { at: mv(9) });
      K('CONTROL closed then opened between two steps, the hand moving', h, { ok: taken(q[1]) && nx.thrown && nx.speed > 0.1 && nx.holding === -1, speed: nx.speed }); }
    // (858) the session's first pictures, before its first body step: closed, open, closed. Taken at step 1 and KEPT
    { const h = M(null), q = between(h, 'before step 1', 'GOGG'), on = h.few('closed', 20, { closed: true }), rel = h.picture('opened'), after = h.few('open', 3);
      K('858: closed, open, closed before the first step', h, { ok: steps(q) === '0,0,0,1' && taken(q[3]) && keptAll(on) && rel.thrown && lets(after) === 0, taken: taken(q[3]), letWhileClosed: lets(on), firstLet: on.findIndex((p) => p.thrown) + 2, speed: on.find((p) => p.thrown)?.speed ?? null }); }
    // (858) the same, and between steps 1 and 2 the session ends, the keys are the source, a session starts (no step between), the grip closed all the while
    { const h = M(null), q = between(h, 'before step 1', 'GOGG'); h.leave(); h.enter(); const on = h.few('back, closed', 20, { closed: true }), rel = h.picture('opened'), after = h.few('open', 3);
      K('858: the same, a session change between steps 1 and 2', h, { ok: taken(q[3]) && keptAll(on) && rel.thrown && rel.holding === -1 && lets(after) === 0, taken: taken(q[3]), letWhileClosed: lets(on), letAtOpening: rel.thrown }); }
    // an old level (closed since the session began: takes nothing), then opened and closed between two steps: taken and kept
    { const h = M('closed'), idle = h.few('closed', 3, { closed: true }), q = between(h, 'between', 'OG'), on = h.few('closed', 20, { closed: true });
      K('opened then closed between two steps', h, { ok: idle.every((p) => !p.grab && p.holding === -1) && steps(q) === '0,1' && taken(q[1]) && keptAll(on), taken: taken(q[1]), letWhileClosed: lets(on) }); }
    // closed, opened, closed between two steps: taken and kept
    { const h = M(), q = between(h, 'between', 'GOG'), on = h.few('closed', 20, { closed: true });
      K('closed, opened, closed between two steps', h, { ok: taken(q[2]) && keptAll(on), taken: taken(q[2]), letWhileClosed: lets(on) }); }
    // CONTROL opened, closed, opened between two steps (from a level that was closed): taken, let go at the next step
    { const h = M('closed'), q = between(h, 'between', 'OGO'), nx = h.picture('open'), after = h.few('open', 5);
      K('CONTROL opened, closed, opened between two steps', h, { ok: taken(q[2]) && nx.thrown && nx.holding === -1 && lets(after) === 0 && grabs(after) === 0 }); }
    // THE HAND FULL (taken by a plain close, held 5 steps)
    const F = () => { const h = M(), t = h.picture('closed', { closed: true }); h.few('closed', 5, { closed: true }); h.ready = taken(t); return h; };
    // CONTROL full, held closed 30 steps: kept
    { const h = F(), on = h.few('closed', 30, { closed: true }); K('CONTROL full, held closed', h, { ok: h.ready && keptAll(on) }); }
    // full: opened then closed again between two steps: let go ONCE; nothing more taken by that closing or by the level held after (the thing lies in reach)
    { const h = F(), q = between(h, 'between', 'OG'), on = h.few('closed', 20, { closed: true });
      K('full: opened then closed between two steps', h, { ok: h.ready && lets([...q, ...on]) === 1 && q[1].thrown && grabs([...q, ...on]) === 0 && on.every((p) => p.holding === -1), lets: lets([...q, ...on]), grabs: grabs([...q, ...on]), letAt: [...q, ...on].findIndex((p) => p.thrown), holdsAfter: on.at(-1).holding }); }
    // full: opened, closed, opened between two steps: let go once
    { const h = F(), q = between(h, 'between', 'OGO'), on = h.few('open', 10);
      K('full: opened, closed, opened between two steps', h, { ok: h.ready && lets([...q, ...on]) === 1 && grabs([...q, ...on]) === 0 && on.every((p) => p.holding === -1), lets: lets([...q, ...on]) }); }
    // CONTROL (817) the controller wholly gone 5 steps with the thing, back closed: kept; then opened: let go once
    { const h = F(), gone = h.few('gone', 5, { closed: true, gone: true }), back = h.few('back, closed', 10, { closed: true }), rel = h.picture('opened');
      K('CONTROL full: the controller gone, back closed', h, { ok: h.ready && keptAll([...gone, ...back]) && rel.thrown && rel.holding === -1 }); }
    // CONTROL the headset's own menu (the night holds, no picture is read) with the thing: kept; back closed: kept; opened: let go once
    { const h = F(), menu = h.few('the menu', 5, { menu: true }), back = h.few('back, closed', 10, { closed: true }), rel = h.picture('opened');
      K('CONTROL full: the menu up, back closed', h, { ok: h.ready && keptAll([...menu, ...back]) && rel.thrown && rel.holding === -1 }); }
    // SESSIONS
    // CONTROL (817) a carry across a session, the grip closed: kept; opened: let go once
    { const h = F(); h.leave(); const fl = h.flat('the keys, nothing pressed', 5); h.enter(); const back = h.few('back, closed', 10, { closed: true }), rel = h.picture('opened');
      K('CONTROL a carry across a session, closed', h, { ok: h.ready && fl.every((p) => p.holding === o.i) && keptAll(back) && rel.thrown && rel.holding === -1 }); }
    // (817) taken up with the keys, a session starts with the grip OPEN: kept until the grip has really closed and opened
    { const h = M(null); h.leave(); const tk = h.flat('the keys: grab', 1, { grab: true }), fl = h.flat('the keys, nothing pressed', 5); h.enter();
      const op = h.few('VR, open', 20), cl = h.few('VR, closed', 5, { closed: true }), rel = h.picture('VR, opened'), after = h.few('open', 3);
      K('a thing taken with the keys, a session starts open', h, { ok: fl.every((p) => p.holding === o.i) && keptAll(op) && keptAll(cl) && rel.thrown && rel.holding === -1 && lets(after) === 0, keysTook: tk[0].holding === o.i, letWhileOpen: lets(op), letAtOpening: rel.thrown }); }
    // A LETTING-GO STILL DUE when the session ends. `due`: how it came to be due:
    //   owed   empty hand, closed then opened between two steps: taken at the step; the session ends before the next
    //   waits  full hand, opened at a picture with no step; the session ends before the step
    const due = (how) => { const h = how === 'owed' ? M() : F(), a = h.AT, mv = (k) => [a[0], a[1] + 0.012 * k, a[2]], G = how !== 'owed';
      for (let k = 1; k <= 6; k++) h.picture('the hand rising', { at: mv(k), closed: G });
      if (how === 'owed') { const q = [h.picture('rising: closed, no step', { closed: true, eighths: 4, at: mv(7) }), h.picture('rising: open, the step', { eighths: 4, at: mv(8) })]; h.ready = taken(q[1]); }
      else h.picture('rising: opened, no step', { eighths: 4, at: mv(7) });
      h.isDue = h.b.holding === o.i; return h; };
    for (const how of ['owed', 'waits']) {
      // no step of the flat game between; the hand back OPEN: that thing falls once, still
      { const h = due(how); h.leave(); h.enter(); const back = h.few('back, open', 10);
        K(`due (${how}): session change, no flat step, back open`, h, { ok: h.ready && h.isDue && lets(back) === 1 && back.find((p) => p.thrown).speed === 0 && back.at(-1).holding === -1 && grabs(back) === 0, lets: lets(back), at: back.findIndex((p) => p.thrown) + 1, speed: back.find((p) => p.thrown)?.speed ?? null, holdsAfter: back.at(-1).holding }); }
      // the hand back CLOSED: kept; then opened: let go once (a plain opening)
      { const h = due(how); h.leave(); h.enter(); const back = h.few('back, closed', 10, { closed: true }), rel = h.picture('opened'), after = h.few('open', 3);
        K(`due (${how}): session change, back closed`, h, { ok: h.ready && h.isDue && keptAll(back) && rel.thrown && rel.holding === -1 && lets(after) === 0, letWhileClosed: lets(back) }); }
      // (told) 5 steps of the flat game between, nothing pressed: what the hand back open does
      { const h = due(how); h.leave(); const fl = h.flat('the keys, nothing pressed', 5); h.enter(); const back = h.few('back, open', 10);
        K(`(told) due (${how}): 5 flat steps between, back open`, h, { lets: lets(back), speed: back.find((p) => p.thrown)?.speed ?? null, holdsAfter: back.at(-1).holding, keysKept: fl.every((p) => p.holding === o.i), noSwing: back.every((p) => !p.thrown || p.speed === 0) }); }
      // the keys threw it and took it up anew between (the same thing, another taking): the hand back open lets nothing fall
      { const h = due(how); h.leave(); const th = h.flat('the keys: throw', 1, { throw: { dir: [0, -1, 0], speed: 0 } }); let n = 0, tk; do tk = h.flat('the keys: grab', 1, { grab: true }); while (h.b.holding < 0 && n++ < 240);
        const again = h.b.holding === o.i; h.flat('the keys, nothing pressed', 3); h.enter(); const back = h.few('back, open', 10);
        K(`due (${how}): the keys threw it and took it anew, back open`, h, { ok: h.ready && h.isDue && th[0].holding === -1 && (!again || (lets(back) === 0 && back.every((p) => p.holding === o.i))), again, lets: lets(back) }); }
      // a new night between (the keys take the same thing up in it): the hand back open lets nothing fall
      { const h = due(how); h.leave(); h.night(h.seed + 1); h.go(near.place, near.at); const tk = h.flat('the keys: grab', 1, { grab: true }), again = tk[0].holding === o.i; h.flat('the keys, nothing pressed', 3); h.enter(); const back = h.few('back, open', 10);
        K(`due (${how}): a new night, the keys took it, back open`, h, { ok: h.ready && h.isDue && (!again || (lets(back) === 0 && back.every((p) => p.holding === o.i))), again, lets: lets(back) }); }
    }
  }
  // the keys threw it and took ANOTHER thing (N3, then the nearest other): the hand back open lets nothing fall
  { const A = things.find((t) => t.code === 'N3') ?? things[0], B = things.find((t) => t.i !== A.i && !thingRows.some((r) => r.code === t.code && r.skipped)) ?? null;
    if (B) for (const hand of HANDS) { const nearA = by(A), nearB = by(B), h = open(hand, { place: nearA.place, at: nearA.at }); h.enter(); h.few('open', 3);
      const q = [h.picture('closed, no step', { closed: true, eighths: 4 }), h.picture('open, the step', { eighths: 4 })], was = q[1].grab && q[1].holding === A.i; h.leave();
      const th = h.flat('the keys: throw', 1, { throw: { dir: [0, -1, 0], speed: 0 } }); h.flat('the keys, nothing pressed', 40); h.go(nearB.place, nearB.at); const tk = h.flat('the keys: grab', 1, { grab: true }), other = tk[0].holding === B.i; h.enter(); const back = h.few('back, open', 10);
      keep('thing: due (owed): the keys threw it and took another thing, back open', `${A.code} then ${B.code}`, h, { ok: was && th[0].holding === -1 && other && lets(back) === 0 && back.every((p) => p.holding === B.i), other, lets: lets(back) }); } }

  // === AN EDGE OF A HIDING SPOT ======================================================================================
  const N3 = things.find((o) => o.code === 'N3') ?? things[0], nearN3 = by(N3);
  const mark = (h) => ({ pulses: h.way.state().pulses, phase: h.b.phase });
  const still = (h, list, m) => list.every((p) => !p.use && !p.edge?.held && p.pulses === m.pulses && p.phase === m.phase && !p.thrown && !p.grab && p.holding === h.hold0);
  const still2 = (h, list, m) => list.every((p) => !p.use && !p.edge?.held && p.pulses === m.pulses && p.phase === m.phase && !p.thrown && p.holding === h.hold0);      // as `still`; a closing of the grip may be told (it takes nothing: asked by `holding`)
  const sig = (h, list, m) => JSON.stringify({ use: list.some((p) => p.use), first: list.findIndex((p) => p.use), pulses: list.at(-1).pulses - m.pulses, held: list.some((p) => p.edge?.held), phase: list.at(-1).phase, thing: list.every((p) => p.holding === h.hold0 && !p.thrown) });
  // the hand full (N3 taken by an ordinary close and carried to the place, the grip kept closed on it) or empty.
  // key: what the spot asks of that hand: the trigger (full) or the grip (empty). h.G: what every picture of the run has
  const mk = (kind, hand, sp, seed) => {
    const h = kind === 'full' ? open(hand, { leave: true, place: nearN3.place, at: nearN3.at, seed }) : open(hand, { leave: true, ...sp, seed });
    h.enter(); h.G = kind === 'full' ? { closed: true } : {}; h.key = kind === 'full' ? 'trigger' : 'closed';
    if (kind === 'full') { h.few('by the thing, open', 2); const tk = h.picture('by the thing, closed', { closed: true }); h.carried = tk.steps === 1 && tk.grab && h.b.holding === N3.i; h.go(sp.place, sp.at); } else h.carried = true;
    h.few('there', 3, h.G); h.hold0 = kind === 'full' ? N3.i : -1; h.ready = h.carried && h.b.holding === h.hold0; h.m = mark(h);
    const c = h.way.state().cur; h.takeOnly = c ? !c.open || !c.way : null; return h; };
  const done = (h) => { const c = h.way.state().cur; return c?.way ? [c.rest[0] + c.way[0] * c.need, c.rest[1], c.rest[2] + c.way[2] * c.need] : h.G.at ?? h.AT; };
  // what the spot asks, done plainly: the key down at the grip, the hand taken along the stroke, held there
  const act = (h, tag = 'pressed') => { const T = { ...h.G, [h.key]: true }, p = h.picture(tag, T), to = done(h); return [p, h.picture(tag + ', the stroke', { ...T, at: to }), ...h.many(tag + ', held', { ...T, at: to })]; };
  const up = (h) => [...'ab'].map(() => h.picture('let go', h.G));
  const air = (h) => [h.AT[0], h.AT[1] + 0.6, h.AT[2]];

  function suite(tag, code, hand, kind, sp, seed) {
    const K = (run, h, extra) => keep(`${tag}${kind}: ${run}`, code, h, { ready: h.ready, takeOnly: h.takeOnly, ...extra });
    const M = () => mk(kind, hand, sp, seed), key = kind === 'full' ? 'trigger' : 'closed', D = (h, o = {}) => ({ ...h.G, [key]: true, ...o }), U = (h, o = {}) => ({ ...h.G, ...o });
    // CONTROL a plain press
    const c0 = M(), plain = sig(c0, act(c0), c0.m); K('CONTROL a plain press', c0, { ok: c0.ready, sig: plain });
    // CONTROL a press that waits (a picture with no step, still down at the step)
    { const h = M(), q = [h.picture('down, no step', D(h, { eighths: 4 })), h.picture('down, the step', D(h, { eighths: 4 }))], to = done(h), on = [h.picture('the stroke', D(h, { at: to })), ...h.many('held', D(h, { at: to }))];
      K('CONTROL a press that waits', h, { ok: h.ready && steps(q) === '0,1' && sig(h, [q[1], ...on], h.m) === plain }); }
    // CONTROL it came to the grip already down (pressed 60 cm above, out of reach, and brought there): nothing
    { const h = M(), pre = h.few('down, 60 cm above the grip', 2, D(h, { at: air(h) })), on = h.many('down, at the grip', D(h));
      K('CONTROL came to the grip already down', h, { ok: h.ready && still2(h, [...pre, ...on], h.m) }); }
    // (867) came down; down at a picture with no step, UP at the picture of the step; pressed anew at the next step: a plain press
    { const h = M(), pre = h.few('down, 60 cm above the grip', 2, D(h, { at: air(h) })), come = h.few('down, at the grip', 3, D(h)), okCome = still2(h, [...pre, ...come], h.m);
      const q = [h.picture('down, no step', D(h, { eighths: 4 })), h.picture('UP, the step', U(h, { eighths: 4 }))], a = act(h, 'pressed anew');
      K('867: up for one step behind a press that waited, pressed anew', h, { ok: h.ready && okCome && steps(q) === '0,1' && sig(h, a, h.m) === plain, okCome, sig: sig(h, a, h.m) }); }
    // came down; UP and DOWN again between two steps (down at both steps): the hold is ended and taken anew: a plain press
    { const h = M(), pre = h.few('down, 60 cm above the grip', 2, D(h, { at: air(h) })), come = h.few('down, at the grip', 3, D(h)), okCome = still2(h, [...pre, ...come], h.m);
      const q = [h.picture('UP, no step', U(h, { eighths: 4 })), h.picture('down again, the step', D(h, { eighths: 4 }))], to = done(h), on = [h.picture('the stroke', D(h, { at: to })), ...h.many('held', D(h, { at: to }))];
      K('up and down again between two steps', h, { ok: h.ready && okCome && steps(q) === '0,1' && sig(h, [q[1], ...on], h.m) === plain, okCome, sig: sig(h, [q[1], ...on], h.m) }); }
    // a tap between two steps (down with no step, up at the step) and a tap of one whole picture: told, and asked to be
    // the same with the modules before by the count of pulses (a spot only taken: one pulse by the trigger of a full hand)
    { const h = M(), q = [h.picture('down, no step', D(h, { eighths: 4 })), h.picture('up, the step', U(h, { eighths: 4 }))], on = h.many('up', U(h));
      K('(told) a tap between two steps', h, { pulses: on.at(-1).pulses - h.m.pulses, use: [...q, ...on].filter((p) => p.use).length, phase: on.at(-1).phase }); }
    { const h = M(), q = [h.picture('down', D(h)), h.picture('up', U(h))], on = h.many('up', U(h));
      K('(told) a tap of one whole picture', h, { pulses: on.at(-1).pulses - h.m.pulses, use: [...q, ...on].filter((p) => p.use).length, phase: on.at(-1).phase }); }
    // one press, one pulse: held at the grip for more than two rules steps, the hand not moved
    { const h = M(), on = [...h.many('down, held', D(h)), ...h.many('down, held', D(h))];
      K('one press held, the hand not moved', h, { ok: h.ready && on.at(-1).pulses - h.m.pulses <= 1 && presses(on) <= 1, pulses: on.at(-1).pulses - h.m.pulses, presses: presses(on) }); }
    // down, up, down between two steps, then held: no more than one pulse
    { const h = M(), q = [h.picture('down, no step', D(h, { eighths: 2 })), h.picture('up, no step', U(h, { eighths: 2 })), h.picture('down, the step', D(h, { eighths: 4 }))], on = h.many('down, held', D(h));
      K('down, up, down between two steps, then held', h, { ok: h.ready && on.at(-1).pulses - h.m.pulses <= 1 && presses([...q, ...on]) <= 1, pulses: on.at(-1).pulses - h.m.pulses, presses: presses([...q, ...on]) }); }
    // (told) pressed 60 cm above the grip at a picture with no step, the hand AT the grip, still down, at the picture of the step
    { const h = M(), q = [h.picture('down 60 cm above the grip, no step', D(h, { eighths: 4, at: air(h) })), h.picture('down at the grip, the step', D(h, { eighths: 4 }))], on = h.many('down, held', D(h));
      K('(told) pressed out of reach between two steps, at the grip by the step', h, { ok: h.ready && ![...q, ...on].some((p) => p.edge?.held || p.use) && on.at(-1).pulses - h.m.pulses === 0, held: [...q, ...on].some((p) => p.edge?.held), pulses: on.at(-1).pulses - h.m.pulses, presses: presses([...q, ...on]) }); }
    // a hold that was never ended (827, 871): pressed at the grip; the controller wholly gone for ONE picture between two
    // steps, back still down at the step; then the stroke. Empty hand (its grip): the hold goes on, a plain press. Full
    // hand (its trigger): told (871 accepts that a whole loss of one picture ends the trigger's hold)
    { const h = M(), p = h.picture('pressed', D(h)), q = [h.picture('gone, no step', D(h, { gone: true, eighths: 4 })), h.picture('back, down, the step', D(h, { eighths: 4 }))], to = done(h), on = [h.picture('the stroke', D(h, { at: to })), ...h.many('held', D(h, { at: to }))];
      const all = [p, ...q, ...on], bare = (t) => { const o = JSON.parse(t); delete o.first; return JSON.stringify(o); }, same = bare(sig(h, all, h.m)) === bare(plain) && presses(all) === 1;   // the same but for WHEN (two more pictures here)
      K('a hold, the controller gone for one picture between two steps', h, { ok: h.ready && (kind === 'full' || same), heldBefore: !!p.edge?.held || p.use, heldAfter: !!q[1].edge?.held, same, pulses: on.at(-1).pulses - h.m.pulses, presses: presses(all) }); }
    // THE PLACE ALONE LOST, OUTSIDE (the trigger; the controller there)
    // a tap of the trigger between two steps, the place lost at the step and after: no use, no pulse, the body outside; nothing later
    { const h = M(), q = [h.picture('the trigger down, no step', U(h, { trigger: true, eighths: 4 })), h.picture('no place, the trigger up, the step', U(h, { seen: false, eighths: 4 }))], on = h.many('no place', U(h, { seen: false })), back = h.few('the place back', 3, U(h));
      const all = [...q, ...on, ...back], shutNow = h.way.state().cur?.open === false || h.b.focus?.open === false;
      // a spot SHUT for the night cannot be got into: there the trigger's use is left as it was (the game says its own line); asked there: no pulse, the body outside
      K('outside: a tap between two steps, the place lost at the step', h, { ok: h.ready && (shutNow ? all.at(-1).pulses - h.m.pulses === 0 && all.every((p) => p.phase === 'free') : still(h, all, h.m)), use: all.some((p) => p.use), shut: shutNow, phase: back.at(-1).phase }); }
    // a press that waits, the place lost at the step, still down for more than one rules step, the place back still down, let go, pressed anew
    { const h = M(), q = [h.picture('the trigger down, no step', U(h, { trigger: true, eighths: 4 })), h.picture('no place, the trigger down, the step', U(h, { seen: false, trigger: true, eighths: 4 }))], on = h.many('no place, the trigger down', U(h, { seen: false, trigger: true })), back = h.many('the place back, the trigger down', U(h, { trigger: true })), u = up(h), a = act(h, 'pressed anew');
      K('outside: a press that waits, the place lost at the step, held', h, { ok: h.ready && still(h, [...q, ...on, ...back, ...u], h.m), okLost: still(h, [...q, ...on], h.m), okBack: still(h, back, h.m), use: [...q, ...on, ...back].some((p) => p.use), phase: back.at(-1).phase, anew: sig(h, a, h.m) === plain }); }
    // THE TRIGGER HELD AT THE RETURN: the session ends, a session starts with the key already down at the grip
    { const h = M(); h.leave(); h.enter(); const back = h.many('back, down at the grip', D(h)), u = [h.picture('up, one picture', U(h))], a = act(h, 'pressed anew');
      K('a session starts with the key down at the grip', h, { ok: h.ready && still2(h, [...back, ...u], h.m), use: back.some((p) => p.use), pulses: back.at(-1).pulses - h.m.pulses, phase: back.at(-1).phase, anew: sig(h, a, h.m) === plain }); }
    // the same with the TRIGGER down and no place told (where the trigger alone would get the body in)
    { const h = M(); h.leave(); h.enter(); const back = h.many('back, the trigger down, no place', U(h, { seen: false, trigger: true })), u = [h.picture('up, one picture', U(h))], a = act(h, 'pressed anew');
      K('a session starts with the trigger down and no place', h, { ok: h.ready && still(h, [...back, ...u], h.m), use: back.some((p) => p.use), phase: back.at(-1).phase, anew: sig(h, a, h.m) === plain }); }
    // (858, H16's shape) a session ends with the key down in the air (60 cm above the grip, in reach of nothing); a session
    // starts: up at the grip (no step), down (no step), down at the step: the edge is held at that step; then the stroke: a plain press
    { const h = M(), end = h.few('down, 60 cm above the grip', 3, D(h, { at: air(h) })), okEnd = still2(h, end, h.m); h.leave(); h.enter();
      const q = [h.picture('back: up at the grip, no step', U(h, { eighths: 3 })), h.picture('back: down, no step', D(h, { eighths: 3 })), h.picture('back: down, the step', D(h, { eighths: 2 }))], to = done(h), on = [h.picture('the stroke', D(h, { at: to })), ...h.many('held', D(h, { at: to }))];
      K('858: ended down in the air; back: up, down before the first step', h, { ok: h.ready && okEnd && steps(q) === '0,0,1' && sig(h, [q[2], ...on], h.m) === plain, okEnd, heldAtFirstStep: !!q[2].edge?.held || q[2].use, sig: sig(h, [q[2], ...on], h.m), pulses: on.at(-1).pulses - h.m.pulses }); }
    // IN THE SPOT: got in by what the spot asks, waited until hidden, the hand at the grip inside. Only where a plain press gets the body in
    const inside = () => { const h = M(); act(h, 'in'); const to = done(h); let n = 0; while (h.b.phase !== 'hidden' && n++ < 1500) h.picture('in, waiting', U(h, { at: to }));
      h.few('hidden', 3, U(h, { at: to })); const c = h.way.state().cur; h.in = h.b.phase === 'hidden' && c?.mode === 'out';
      if (h.in) { h.G = { ...h.G, at: [...c.rest] }; h.few('hidden, the hand at the grip inside', 3, h.G); h.in = h.b.phase === 'hidden'; }
      h.m = mark(h); return h; };
    const p0 = inside();
    if (!p0.in) { K('(told) in the spot: not got in by a plain press', p0, { in: false, phase: p0.b.phase }); return; }
    { const out = sig(p0, act(p0, 'out'), p0.m); K('in the spot: CONTROL out by what the spot asks', p0, { ok: p0.ready && p0.b.phase !== 'hidden', sig: out }); }
    // CONTROL the place alone lost, the trigger pulled anew: the trigger alone gets out
    { const h = inside(), q = h.many('no place, the trigger pulled', U(h, { seen: false, trigger: true }));
      K('in the spot: CONTROL no place, a fresh pull gets out', h, { ok: h.ready && h.in && q.some((x) => x.use) && h.b.phase !== 'hidden' }); }
    // CONTROL a tap between two steps with no place: out
    { const h = inside(), q = [h.picture('no place, the trigger down, no step', U(h, { seen: false, trigger: true, eighths: 4 })), h.picture('no place, the trigger up, the step', U(h, { seen: false, eighths: 4 }))], on = h.many('no place', U(h, { seen: false }));
      K('in the spot: CONTROL no place, a tap between two steps gets out', h, { ok: h.ready && h.in && [...q, ...on].some((x) => x.use) && h.b.phase !== 'hidden' }); }
    // the trigger down with the hand 60 cm above the grip inside (it does nothing there); then the place lost, the trigger
    // still down for more than one rules step: still hidden (a level left down is no pull); let go and pulled, no place: out
    { const h = inside(), a = air({ AT: h.G.at }), pre = h.many('the trigger down, 60 cm above the grip', U(h, { trigger: true, at: a })), okPre = still(h, pre, h.m);
      const lost = h.many('no place, the trigger still down', U(h, { seen: false, trigger: true, at: a })), u = h.few('no place, the trigger up', 2, U(h, { seen: false, at: a })), on = h.many('no place, the trigger pulled anew', U(h, { seen: false, trigger: true, at: a }));
      K('in the spot: the trigger held, then the place lost', h, { ok: h.ready && h.in && okPre && still(h, [...lost, ...u], h.m) && on.some((x) => x.use) && h.b.phase !== 'hidden', okPre, okLost: still(h, lost, h.m), useLost: lost.some((p) => p.use), phaseLost: lost.at(-1).phase, anew: on.some((x) => x.use) && h.b.phase !== 'hidden' }); }
  }

  // every hiding spot, both hand settings, the hand full and empty (stood and judged as tools/xrheld.mjs does)
  const edgeRows = [], skipped = [];
  for (const hd of body.hides) for (const hand of HANDS) {
    const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
    const spot = { place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => [...way.edgeOf(hd, 'in').rest] };
    let seed = 1;
    const start = () => { const h = open(hand, { leave: true, ...spot, seed }); h.few('open', 3); h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code; h.cur = h.way.state().cur; return h; };
    let probe = start();
    for (let k = 2; k <= 40 && !(probe.front && probe.cur); k++) { seed = k; const q = start(); if (q.front && q.cur) probe = q; else if (k === 40) seed = 1; }
    const row = { code: hd.code, hand, seed, front: probe.front, claimed: !!probe.cur, kind: probe.cur?.kind ?? null, open: probe.cur ? !!probe.cur.open : null };
    edgeRows.push(row);
    if (!row.front || !row.claimed) { skipped.push(`${hd.code} ${hand}`); continue; }
    for (const kind of ['full', 'empty']) suite('spot, ', hd.code, hand, kind, spot, seed);
  }
  // A SPOT THAT IS SHUT FOR THE NIGHT (the first found on seeds 1 to 40): the grip closed at its grip says the game's own line once, and no body gets in
  let shut = null;
  for (let sd = 1; sd <= 40 && !shut; sd++) for (const hd of body.hides) {
    const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
    const spot = { place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => [...way.edgeOf(hd, 'in').rest] };
    let h; try { h = open('left', { leave: true, ...spot, seed: sd }); } catch { continue; } h.few('open', 3); const c = h.way.state().cur;
    if (h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code && c && !c.open) { shut = { hd, spot, seed: sd }; break; }
  }
  if (shut) for (const hand of HANDS) for (const kind of ['full', 'empty']) {
    const M = () => mk(kind, hand, shut.spot, shut.seed), key = kind === 'full' ? 'trigger' : 'closed';
    { const h = M(), said0 = h.b.said, on = [h.picture('pressed', { ...h.G, [key]: true }), ...h.many('held', { ...h.G, [key]: true })];
      keep(`shut, ${kind}: CONTROL a plain press says the line once`, shut.hd.code, h, { ok: h.ready && on.at(-1).pulses - h.m.pulses === 1 && on.filter((p) => p.use).length === 1 && on.at(-1).phase === 'free' && h.b.said !== said0 && /\S/.test(h.b.said), said: h.b.said }); }
    { const h = M(); h.leave(); h.enter(); const back = h.many('back, down at the grip', { ...h.G, [key]: true });
      keep(`shut, ${kind}: a session starts with the key down at the grip`, shut.hd.code, h, { ok: h.ready && still2(h, back, h.m), use: back.some((p) => p.use) }); }
    { const h = M(), q = [h.picture('the trigger down, no step', { ...h.G, trigger: true, eighths: 4 }), h.picture('no place, the trigger up, the step', { ...h.G, seen: false, eighths: 4 })], on = h.few('no place', 3, { ...h.G, seen: false });
      keep(`shut, ${kind}: (told) a tap between two steps, the place lost at the step`, shut.hd.code, h, { use: [...q, ...on].some((p) => p.use), phase: on.at(-1).phase }); }
  }

  // THE LEAD'S PLACE (mail 858): H16, seed 8, the body at [41.2, 14], the hand that uses EMPTY, at the grip. The session
  // before ends at body step 22 with the grip closed in the air; the next starts open at the grip, closes before step 23
  // and is in reach at step 23. Asked: the edge is held at step 23 and the stroke after it gets the body in
  const H16 = body.hides.find((x) => x.code === 'H16');
  if (H16) for (const hand of HANDS) {
    const h = open(hand, { leave: true, seed: 8, place: (bd) => bd.put(41.2, 14, H16.x, H16.z), at: [41.05, 1.22, 13.45] }); h.enter();
    const g = (h.few('open', 2), h.way.state().cur?.rest ?? null), front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === 'H16', m = { pulses: h.way.state().pulses, phase: h.b.phase }; h.hold0 = -1;
    while (h.b.steps < 19) h.picture('open, in the air', {}); while (h.b.steps < 22) h.picture('closed, in the air', { closed: true }); const s22 = h.b.steps; h.leave(); h.enter();
    const q = g ? [h.picture('back: open at the grip, no step', { at: g, eighths: 3 }), h.picture('back: closed at the grip, no step', { closed: true, at: g, eighths: 3 }), h.picture('back: closed, the step', { closed: true, at: g, eighths: 2 })] : [], s23 = h.b.steps;
    const c = h.way.state().cur, to = c?.way ? [c.rest[0] + c.way[0] * c.need, c.rest[1], c.rest[2] + c.way[2] * c.need] : g, on = g ? [h.picture('the stroke', { closed: true, at: to }), ...h.many('held', { closed: true, at: to }), ...h.few('held', 6, { closed: true, at: to })] : [];
    keep('lead 858: H16, ended closed at step 22, back open at the grip, closed before 23', 'H16', h, { ok: front && !!g && s22 === 22 && s23 === 23 && steps(q) === '0,0,1' && !!q[2].edge?.held && on.at(-1).pulses - m.pulses === 1 && [...q, ...on].some((p) => p.use) && on.at(-1).phase !== 'free',
      front, grip: g, endedAt: s22, firstStep: s23, heldAt23: !!q[2]?.edge?.held, pulsesBy43: on.length ? on.at(-1).pulses - m.pulses : null, lastStep: h.b.steps, phase: on.at(-1)?.phase ?? null }); }

  // A SWITCH AND A LURE (what the plain trigger does where no hiding spot is in front). The first of each the body can be
  // stood at with the hand in reach. Asked: a tap between two steps tells one use, with the place and with the place lost
  // at the step; a trigger held from the TITLE through the night's first steps tells none; held at the return, none
  const plainAt = (kind) => { const list = kind === 'switch' ? body.switches : body.makers.filter((m) => m.kind === 'lure');
    for (let sd = 1; sd <= 6; sd++) for (const o of list) { const sp = { place: (bd) => bd.put(nav.x[o.node], nav.y[o.node], o.x, o.z), at: [o.x, 1.2, o.z] };
      let h; try { h = open('left', { ...sp, seed: sd }); } catch { continue; } h.few('open', 3); if (h.b.focus?.kind === kind && h.b.focus.o?.i === o.i && h.hands.nearFocus(h.b, h.AT)) return { o, sp, seed: sd }; }
    return null; };
  const plainRows = [];
  for (const kind of ['switch', 'lure']) { const P = plainAt(kind); plainRows.push({ kind, found: !!P, seed: P?.seed ?? null, i: P?.o.i ?? null }); if (!P) continue;
    for (const hand of HANDS) {
      const M = (title = null) => { const h = open(hand, { ...P.sp, seed: P.seed, title }); if (!title) { h.enter(); h.few('there', 3); } h.hold0 = -1; h.m = { pulses: h.way.state().pulses, phase: h.b.phase }; return h; };
      const uses = (list) => presses(list), K = (run, h, extra) => keep(`${kind}: ${run}`, kind, h, { focus: h.b.focus?.kind ?? null, ...extra });
      { const h = M(), q = [h.picture('the trigger down', { trigger: true }), h.picture('up')], on = h.few('up', 5); K('CONTROL a tap of one whole picture', h, { ok: uses([...q, ...on]) === 1 && q[0].use }); }
      { const h = M(), q = [h.picture('the trigger down, no step', { trigger: true, eighths: 4 }), h.picture('up, the step', { eighths: 4 })], on = h.few('up', 5); K('CONTROL a tap between two steps', h, { ok: uses([...q, ...on]) === 1 && q[1].use }); }
      { const h = M(), q = [h.picture('the trigger down, no step', { trigger: true, eighths: 4 }), h.picture('no place, up, the step', { seen: false, eighths: 4 })], on = h.few('no place', 5, { seen: false }); K('CONTROL a tap between two steps, the place lost at the step', h, { ok: uses([...q, ...on]) === 1 && q[1].use }); }
      // the title: the trigger up for 3 pictures, then pulled (that pull starts the night); the night's first pictures have it still down
      { const h = M([{}, {}, {}, { trigger: true }]), first = h.many('the night begins, the trigger still down', { trigger: true }), u = [h.picture('up, one picture')], q = [h.picture('pulled anew', { trigger: true }), h.picture('up')];
        K('the trigger that started the night at the title, still down', h, { ok: h.titled.at(-1).start && uses([...first, ...u]) === 0 && uses(q) === 1 && q[0].use, startAtTitle: h.titled.at(-1).start, useHeld: uses(first), firstUse: first.findIndex((p) => p.use) + 1, anew: uses(q) === 1 }); }
      // the return: a session starts with the trigger down
      { const h = M(); h.leave(); h.enter(); const back = h.many('back, the trigger down', { trigger: true }), u = [h.picture('up, one picture')], q = [h.picture('pulled anew', { trigger: true }), h.picture('up')];
        K('a session starts with the trigger down', h, { ok: uses([...back, ...u]) === 0 && uses(q) === 1 && q[0].use, useHeld: uses(back), anew: uses(q) === 1 }); }
      // (told, not asked: the headset's own menu is not this trial's) the trigger pulled while the menu is up, still down when it is gone
      { const h = M(), menu = h.few('the menu', 5, { menu: true }), back = h.many('the menu gone, the trigger down', { trigger: true }); K('(told) the trigger pulled under the menu, still down after', h, { useHeld: uses([...menu, ...back]) }); }
      // CONTROL a session starts with the trigger up: a pull at its very first picture is a press
      { const h = M(); h.leave(); h.enter(); const u = [h.picture('back, up, one picture')], q = [h.picture('pulled', { trigger: true }), h.picture('up')]; K('CONTROL a session starts with the trigger up, pulled at the next picture', h, { ok: uses(u) === 0 && uses(q) === 1 && q[0].use }); }
    } }
  report.things = thingRows; report.edge = edgeRows; report.skipped = skipped; report.plain = plainRows; report.shut = shut ? { code: shut.hd.code, seed: shut.seed } : null;
  XR.hands.light = lightAtStart;

  // --- what is said ----------------------------------------------------------------------------------------------------
  { const got = thingRows.filter((r) => !r.skipped), not = thingRows.filter((r) => r.skipped);
    note('the things judged', `${new Set(got.map((r) => r.code)).size} of ${things.length} things, both hand settings: ${got.length} places; not judged: ${[...new Set(not.map((r) => `${r.code} (${r.skipped})`))].join('; ') || 'none'}. The body here ${report.paired ? 'tells which thing it would take (the night\'s half is in this tree)' : 'tells no offer (my line alone)'}`); }
  const T = (s) => `thing: ${s}`;
  ask(T('CONTROL plain take, hold, let go'), 'CONTROL a thing: closed at a whole picture: taken; closed 20 steps: kept; opened: let go once');
  ask(T('CONTROL closed then opened between two steps'), 'CONTROL a thing: closed then opened between two steps: taken at the step, let go at the next, once', `; speed of that letting-go: ${kinds(T('CONTROL closed then opened between two steps'), 'speed')}`);
  ask(T('CONTROL closed then opened between two steps, the hand moving'), 'CONTROL a thing: the same with the hand moving: it leaves with the swing (faster than 0.1 m/s)');
  ask(T('858: closed, open, closed before the first step'), '(858) a thing: the session\'s first pictures closed, open, closed, all before its first body step: taken at step 1, KEPT for 20 steps closed; opened: let go once', `; taken ${tally(T('858: closed, open, closed before the first step'), 'taken').say}; let go while still closed: ${kinds(T('858: closed, open, closed before the first step'), 'letWhileClosed')}; at step: ${kinds(T('858: closed, open, closed before the first step'), 'firstLet')}; its speed: ${kinds(T('858: closed, open, closed before the first step'), 'speed')}`);
  ask(T('858: the same, a session change between steps 1 and 2'), '(858) a thing: the same, and the session ends and another starts between steps 1 and 2 (no flat step), closed all the while: kept; opened: let go once', `; let go while still closed: ${kinds(T('858: the same, a session change between steps 1 and 2'), 'letWhileClosed')}`);
  ask(T('opened then closed between two steps'), 'a thing: a level closed since the session began takes nothing; opened then closed between two steps: taken and KEPT', `; taken ${tally(T('opened then closed between two steps'), 'taken').say}; let go while still closed: ${kinds(T('opened then closed between two steps'), 'letWhileClosed')}`);
  ask(T('closed, opened, closed between two steps'), 'a thing: closed, opened, closed between two steps: taken and KEPT', `; let go while still closed: ${kinds(T('closed, opened, closed between two steps'), 'letWhileClosed')}`);
  ask(T('CONTROL opened, closed, opened between two steps'), 'CONTROL a thing: opened, closed, opened between two steps: taken, let go at the next step, once');
  ask(T('CONTROL full, held closed'), 'CONTROL the hand full: held closed 30 steps: kept');
  ask(T('full: opened then closed between two steps'), 'the hand full: opened then closed again between two steps: let go ONCE at that step; nothing taken by that closing or by the level held 20 steps after', `; lettings-go: ${kinds(T('full: opened then closed between two steps'), 'lets')}; takings: ${kinds(T('full: opened then closed between two steps'), 'grabs')}`);
  ask(T('full: opened, closed, opened between two steps'), 'the hand full: opened, closed, opened between two steps: let go once, nothing taken');
  ask(T('CONTROL full: the controller gone, back closed'), 'CONTROL (817) the hand full: the controller wholly gone 5 steps, back closed: kept; opened: let go once');
  ask(T('CONTROL full: the menu up, back closed'), 'CONTROL the hand full: the headset\'s menu up (the night holds), back closed: kept; opened: let go once');
  ask(T('CONTROL a carry across a session, closed'), 'CONTROL (817) a carry across a session (5 flat steps between), the grip closed: kept; opened: let go once');
  ask(T('a thing taken with the keys, a session starts open'), '(817) a thing taken up with the keys; a session starts with the grip OPEN: kept 20 steps; closed: kept; opened: let go once', `; let go while only open: ${kinds(T('a thing taken with the keys, a session starts open'), 'letWhileOpen')}`);
  for (const how of ['owed', 'waits']) { const W = how === 'owed' ? 'empty hand, closed then opened between two steps, taken; the session ends before the next step' : 'full hand, opened at a picture with no step; the session ends before that step';
    ask(T(`due (${how}): session change, no flat step, back open`), `a letting-go still due (${W}); a session starts, no flat step between, the hand OPEN: that thing falls once, at 0 m/s`, `; lettings-go: ${kinds(T(`due (${how}): session change, no flat step, back open`), 'lets')}; at step: ${kinds(T(`due (${how}): session change, no flat step, back open`), 'at')}; speed: ${kinds(T(`due (${how}): session change, no flat step, back open`), 'speed')}; holds after: ${kinds(T(`due (${how}): session change, no flat step, back open`), 'holdsAfter')}`);
    ask(T(`due (${how}): session change, back closed`), `the same (${how}), the hand back CLOSED: kept; opened: let go once`, `; let go while closed: ${kinds(T(`due (${how}): session change, back closed`), 'letWhileClosed')}`);
    note(`(told, not asked) the same (${how}), 5 steps of the flat game between with nothing pressed, the hand back open`, `lettings-go: ${kinds(T(`(told) due (${how}): 5 flat steps between, back open`), 'lets')}; speed: ${kinds(T(`(told) due (${how}): 5 flat steps between, back open`), 'speed')}; holds after: ${kinds(T(`(told) due (${how}): 5 flat steps between, back open`), 'holdsAfter')}; never with a swing: ${tally(T(`(told) due (${how}): 5 flat steps between, back open`), 'noSwing').say}`);
    ask(T(`due (${how}): the keys threw it and took it anew, back open`), `the same (${how}), the keys threw it and took the SAME thing up anew between; the hand back open: nothing falls, it is kept (asked where the keys did take it anew)`, `; taken anew ${tally(T(`due (${how}): the keys threw it and took it anew, back open`), 'again').say}; lettings-go: ${kinds(T(`due (${how}): the keys threw it and took it anew, back open`), 'lets')}`);
    ask(T(`due (${how}): a new night, the keys took it, back open`), `the same (${how}), a NEW NIGHT between in which the keys take the same thing up; the hand back open: nothing falls (asked where the keys did take it)`, `; taken ${tally(T(`due (${how}): a new night, the keys took it, back open`), 'again').say}; lettings-go: ${kinds(T(`due (${how}): a new night, the keys took it, back open`), 'lets')}`); }
  ask(T('due (owed): the keys threw it and took another thing, back open'), 'a letting-go still due; the keys threw that thing and took ANOTHER; the hand back open: nothing falls', `; ${(runs[T('due (owed): the keys threw it and took another thing, back open')] ?? []).map((r) => r.code).join(', ')}`);

  { const judged = edgeRows.filter((r) => r.front && r.claimed);
    note('the spots judged', `${new Set(judged.map((r) => r.code)).size} spots in front of the body of ${body.hides.length}, both hand settings: ${judged.length} places, each with the hand full (N3 carried there; its trigger takes the edge) and empty (its grip does); not judged: ${skipped.join(', ') || 'none'}. Nights other than seed 1: ${[...new Set(judged.filter((r) => r.seed !== 1).map((r) => `${r.code} seed ${r.seed}`))].join(', ') || 'none'}`);
    const notReady = report.runs.filter((r) => r.told.ready === false).length; line(notReady === 0, 'CONTROL every run at a spot begins as meant: the thing taken by an ordinary close and carried (the hand full), or nothing in the hand', `not so in ${notReady}`); }
  for (const kind of ['full', 'empty']) {
    const R = (s) => `spot, ${kind}: ${s}`, key = kind === 'full' ? 'trigger' : 'grip', say = (run, text, more = '') => ask(R(run), `the hand ${kind} (its ${key}): ${text}`, more);
    note(`the hand ${kind}: what a plain press of the ${key} at the grip and the stroke after it does (counted over the places)`, kinds(R('CONTROL a plain press'), 'sig'));
    say('CONTROL a press that waits', 'CONTROL a press at a picture between two steps, still down at the step: what a plain press does');
    say('CONTROL came to the grip already down', 'CONTROL pressed 60 cm above the grip and brought to it: nothing (it came closed; an out-of-reach press does nothing later)');
    say('867: up for one step behind a press that waited, pressed anew', '(867) came to the grip down (nothing); down at a picture with no step, UP at the picture of the step; pressed anew at the next step: what a plain press does', `; what it did: ${kinds(R('867: up for one step behind a press that waited, pressed anew'), 'sig')}`);
    say('up and down again between two steps', 'came to the grip down (nothing); UP and DOWN again between two steps (down at both steps): taken anew: what a plain press does', `; what it did: ${kinds(R('up and down again between two steps'), 'sig')}`);
    note(`the hand ${kind}: (told) a tap between two steps (down with no step, up at the step) at the grip`, `pulses: ${kinds(R('(told) a tap between two steps'), 'pulses')}; steps with use: ${kinds(R('(told) a tap between two steps'), 'use')}; the phase after: ${kinds(R('(told) a tap between two steps'), 'phase')}`);
    note(`the hand ${kind}: (told) a tap of one whole picture at the grip`, `pulses: ${kinds(R('(told) a tap of one whole picture'), 'pulses')}; steps with use: ${kinds(R('(told) a tap of one whole picture'), 'use')}; the phase after: ${kinds(R('(told) a tap of one whole picture'), 'phase')}`);
    say('one press held, the hand not moved', 'one press held at the grip for more than two rules steps, the hand not moved: no more than one pulse, and use begins no more than once', `; pulses: ${kinds(R('one press held, the hand not moved'), 'pulses')}; use begins: ${kinds(R('one press held, the hand not moved'), 'presses')}`);
    say('down, up, down between two steps, then held', 'down, up, down between two steps, then held: no more than one pulse, and use begins no more than once', `; pulses: ${kinds(R('down, up, down between two steps, then held'), 'pulses')}; use begins: ${kinds(R('down, up, down between two steps, then held'), 'presses')}`);
    say('(told) pressed out of reach between two steps, at the grip by the step', 'pressed 60 cm above the grip at a picture with no step, the hand at the grip and still down at the picture of the step, then held: no edge, no use, no pulse (a press out of reach does nothing later)', `; the edge held: ${kinds(R('(told) pressed out of reach between two steps, at the grip by the step'), 'held')}; pulses: ${kinds(R('(told) pressed out of reach between two steps, at the grip by the step'), 'pulses')}`);
    if (kind === 'empty') say('a hold, the controller gone for one picture between two steps', 'CONTROL (827) a hold that was never ended: pressed at the grip, the controller wholly gone for ONE picture between two steps, back still closed at the step, then the stroke: what a plain press does (one use, one pulse, the same phase; not judged: at which picture)');
    else note(`the hand full: (told; 871) pressed at the grip, the controller wholly gone for ONE picture between two steps, back with the trigger still down, then the stroke`, `the edge held after: ${kinds(R('a hold, the controller gone for one picture between two steps'), 'heldAfter')}; does what a plain press does: ${kinds(R('a hold, the controller gone for one picture between two steps'), 'same')}; pulses: ${kinds(R('a hold, the controller gone for one picture between two steps'), 'pulses')}`);
    say('outside: a tap between two steps, the place lost at the step', 'OUTSIDE, the place alone lost: a tap of the trigger between two steps, no place at the step or after, then the place back: no use told, no pulse, the body outside (at a spot shut for the night, which nobody gets into: no pulse, the body outside; its use is left as it was)', `; use told: ${kinds(R('outside: a tap between two steps, the place lost at the step'), 'use')}; of them at a shut spot: ${(runs[R('outside: a tap between two steps, the place lost at the step')] ?? []).filter((r) => r.use && r.shut).length}; at an open spot: ${(runs[R('outside: a tap between two steps, the place lost at the step')] ?? []).filter((r) => r.use && !r.shut).length}; the phase after: ${kinds(R('outside: a tap between two steps, the place lost at the step'), 'phase')}`);
    say('outside: a press that waits, the place lost at the step, held', 'OUTSIDE, the place alone lost: a trigger press that waits, no place at the step, held for more than one rules step, the place back still down, let go: no use told, no pulse, the body outside', `; while lost ${tally(R('outside: a press that waits, the place lost at the step, held'), 'okLost').say}; back ${tally(R('outside: a press that waits, the place lost at the step, held'), 'okBack').say}; the phase: ${kinds(R('outside: a press that waits, the place lost at the step, held'), 'phase')}`);
    { const t = tally(R('outside: a press that waits, the place lost at the step, held'), 'anew'); line(t.all, `the hand ${kind}: then pressed anew with the place: what a plain press does`, t.say); }
    say('a session starts with the key down at the grip', `a session starts with the ${key} already down at the grip, for more than one rules step; up for one picture: no use told, no edge, no pulse, the body outside`, `; use told: ${kinds(R('a session starts with the key down at the grip'), 'use')}; pulses: ${kinds(R('a session starts with the key down at the grip'), 'pulses')}; the phase: ${kinds(R('a session starts with the key down at the grip'), 'phase')}`);
    { const t = tally(R('a session starts with the key down at the grip'), 'anew'); line(t.all, `the hand ${kind}: then, after that one picture up, pressed anew: what a plain press does`, t.say); }
    say('a session starts with the trigger down and no place', 'a session starts with the TRIGGER down and no place told, for more than one rules step; up for one picture: no use told, the body outside', `; use told: ${kinds(R('a session starts with the trigger down and no place'), 'use')}; the phase: ${kinds(R('a session starts with the trigger down and no place'), 'phase')}`);
    { const t = tally(R('a session starts with the trigger down and no place'), 'anew'); line(t.all, `the hand ${kind}: then pressed anew with the place: what a plain press does`, t.say); }
    say('858: ended down in the air; back: up, down before the first step', `(858, H16's shape) a session ends with the ${key} down in the air; the next starts up at the grip, down before its first step: the edge is taken at that step, and the stroke does what a plain press does`, `; ended with nothing done ${tally(R('858: ended down in the air; back: up, down before the first step'), 'okEnd').say}; taken at the first step ${tally(R('858: ended down in the air; back: up, down before the first step'), 'heldAtFirstStep').say}; pulses: ${kinds(R('858: ended down in the air; back: up, down before the first step'), 'pulses')}`);
    { const got = (runs[R('in the spot: CONTROL out by what the spot asks')] ?? []).length, not = runs[R('(told) in the spot: not got in by a plain press')] ?? [];
      note(`the hand ${kind}: IN THE SPOT (got in by the ${key} at the edge, waited until hidden, the hand at the grip inside)`, `${got} places; not got in by a plain press, so not asked: ${not.length}${not.length ? ' (' + [...new Set(not.map((r) => r.code))].join(', ') + ')' : ''}`); }
    say('in the spot: CONTROL out by what the spot asks', `CONTROL in the spot: the ${key} at the grip inside and the stroke: out`);
    say('in the spot: CONTROL no place, a fresh pull gets out', 'CONTROL in the spot, no place told: the trigger pulled anew: out');
    say('in the spot: CONTROL no place, a tap between two steps gets out', 'CONTROL in the spot, no place told: a tap of the trigger between two steps: out');
    say('in the spot: the trigger held, then the place lost', 'in the spot: the trigger held 60 cm above the grip inside (nothing), then the place lost with it still down for more than one rules step: still hidden; let go and pulled anew, no place: out', `; nothing before the loss ${tally(R('in the spot: the trigger held, then the place lost'), 'okPre').say}; still hidden while lost ${tally(R('in the spot: the trigger held, then the place lost'), 'okLost').say}; the phase while lost: ${kinds(R('in the spot: the trigger held, then the place lost'), 'phaseLost')}; out anew ${tally(R('in the spot: the trigger held, then the place lost'), 'anew').say}`);
  }
  note('a spot shut for the night', shut ? `${shut.hd.code}, seed ${shut.seed}` : 'none found on seeds 1 to 40: not asked');
  if (shut) for (const kind of ['full', 'empty']) { const R = (s) => `shut, ${kind}: ${s}`;
    ask(R('CONTROL a plain press says the line once'), `CONTROL the shut spot, the hand ${kind}: a plain press at its grip, held: one pulse, one use, the game says its own line, the body outside`, `; said: ${kinds(R('CONTROL a plain press says the line once'), 'said')}`);
    ask(R('a session starts with the key down at the grip'), `the shut spot, the hand ${kind}: a session starts with the key down at the grip: no use told, no pulse`, `; use told: ${kinds(R('a session starts with the key down at the grip'), 'use')}`);
    note(`the shut spot, the hand ${kind}: (told) a tap of the trigger between two steps, the place lost at the step`, `use told: ${kinds(R('(told) a tap between two steps, the place lost at the step'), 'use')}; the phase: ${kinds(R('(told) a tap between two steps, the place lost at the step'), 'phase')}`); }
  { const L = 'lead 858: H16, ended closed at step 22, back open at the grip, closed before 23', rs = runs[L] ?? [];
    ask(L, '(858, the lead\'s place) H16, seed 8, the body at [41.2, 14], the hand empty: the session ends at body step 22 with the grip closed in the air; the next starts open at the grip, closes before step 23, is in reach at 23: the edge is held at 23, one pulse and the body on its way in by step 43', `; ${rs.map((r) => `${r.hand}: ended at ${r.endedAt}, first step ${r.firstStep}, held at 23 ${r.heldAt23}, pulses by step ${r.lastStep} ${r.pulsesBy43}, ${r.phase}`).join('; ') || 'H16 not found'}`); }
  note('a switch and a lure (the plain trigger, no hiding spot in front)', plainRows.map((r) => `${r.kind}: ${r.found ? `number ${r.i}, seed ${r.seed}` : 'none the body could be stood at with the hand in reach: not asked'}`).join('; '));
  for (const kind of ['switch', 'lure']) { if (!plainRows.find((r) => r.kind === kind)?.found) continue; const R = (s) => `${kind}: ${s}`;
    ask(R('CONTROL a tap of one whole picture'), `CONTROL a ${kind}: a tap of the trigger of one whole picture: one use, at its step`);
    ask(R('CONTROL a tap between two steps'), `CONTROL a ${kind}: a tap between two steps: one use, at the step`);
    ask(R('CONTROL a tap between two steps, the place lost at the step'), `CONTROL a ${kind}: a tap between two steps, the place alone lost at the step: one use, at the step (judged where the tap was made: it is not taken away)`);
    ask(R('the trigger that started the night at the title, still down'), `a ${kind}: the trigger pulled at the title (the night's start) and still down through the night's first steps: no use; up for one picture; pulled anew: one use`, `; use begun while still held: ${kinds(R('the trigger that started the night at the title, still down'), 'useHeld')}; first at step: ${kinds(R('the trigger that started the night at the title, still down'), 'firstUse')}`);
    ask(R('a session starts with the trigger down'), `a ${kind}: a session starts with the trigger down, for more than one rules step: no use; up for one picture; pulled anew: one use`, `; use begun while still held: ${kinds(R('a session starts with the trigger down'), 'useHeld')}`);
    note(`(told, not asked: the headset's own menu is not this trial's) a ${kind}: the trigger pulled while the menu is up and still down when it is gone`, `use begun: ${kinds(R('(told) the trigger pulled under the menu, still down after'), 'useHeld')}`);
    ask(R('CONTROL a session starts with the trigger up, pulled at the next picture'), `CONTROL a ${kind}: a session starts with the trigger up; pulled at the very next picture: one use, no delay`); }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XREDGE ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes. ${report.runs.length} runs.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}${report.paired ? ', the night\'s half in the tree' : ''}. Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
