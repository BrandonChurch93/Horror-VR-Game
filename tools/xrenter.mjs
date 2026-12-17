// VR (the lead's mail 839, Dec 17; R413; the design note of VR 215): a grip that is already closed, the hand empty, at the
// start of a session. A TRIAL on be5bfd53 alone. The rule: a grip takes nothing until it has been SEEN open in this
// session, from a controller that is there. In code it is one start value in src/xr/input.js: `armed` starts false, at
// the declaration and in reset(). A level told while the controller is not there is no open sample. An empty hand only:
// a thing really in the hand stays there, and is let go by the grip opening, as it was. The headset's menu, the hands
// changed over, the other hand (the wheel), the trigger, the keys and the curtain are not touched.
//
// This check plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a
// real night, as tools/xrgone.mjs and tools/xrback.mjs do. No browser, no picture, no sound, no headset, no title.
//
//   node tools/xrenter.mjs                      every thing, every hiding spot, J2, J4, J7; both hand settings
//   node tools/xrenter.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xrenter.mjs --name=<tag>         the report's name: out/work/xrenter-<tag>.json (it never overwrites one)
//   node tools/xrenter.mjs --compare=a.json,b.json   which runs tell the game, the edges and the pieces the same in every picture
//
// How a session begins here:
//   cold            nothing was read before. The body has stood at the place for 3 body steps with no picture (it has the
//                   game's focus), then input.reset() and hands.reset() as index.js calls them on 'enter'
//   again, open     a session before it (3 pictures, the grip open), left (fix.hide, way.hide, hands.reset) and entered
//                   again (input.reset, hands.reset). way.js's own memory of the grip is left LOW
//   again, closed   the same, and the session before ended with 3 pictures of the grip closed in the air, 1.5 m from the
//                   place and in reach of nothing: way.js's own memory of the grip is left HIGH
// No step of the flat game is made between the two sessions. A "picture" is one read of the controllers; a picture of a
// whole body step has its step, a part of one falls between two steps. "no controller": it is not among the input
// sources. PASS and FAIL are asked; CONTROL is asked and must hold with the modules before as well; NOTE is told.
// Told and not asked (NOTE): the old squeeze, an opening and a new close all at pictures before one body step; the
// headset's own menu up after a first picture closed; the hands changed over; the wheel's other hand. They are not this
// trial's: the notes say what happens, with the modules before and with these.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const { values: { xr, name, compare } } = parseArgs({ options: { xr: { type: 'string' }, name: { type: 'string' }, compare: { type: 'string' } } });
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });

if (compare) {
  const [a, b] = compare.split(',').map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))), key = (r) => `${r.run}|${r.code}|${r.hand}`;
  const told = (p) => JSON.stringify([p.steps, p.grab, p.thrown, p.use, p.holding, p.phase, p.fresh?.closed ?? null, p.edge?.held ?? null, p.edge ? p.edge.d.toFixed(9) : null, p.pulses, p.speed ?? null, p.piece ? [p.piece.held, p.piece.takes, p.piece.lets, p.piece.heldR, p.piece.takesR, p.piece.prog] : null]);
  const other = new Map(b.runs.map((r) => [key(r), r])), groups = new Map(); let same = 0, differ = 0;
  for (const r of a.runs) { const q = other.get(key(r)), ok = !!q && q.pictures.length === r.pictures.length && r.pictures.every((p, i) => told(p) === told(q.pictures[i])); ok ? same++ : differ++;
    const g = groups.get(r.run) ?? { n: 0, bad: 0, first: null }; g.n++; if (!ok) { g.bad++; g.first ??= `${r.code} ${r.hand}: ${q ? 'picture ' + r.pictures.findIndex((p, i) => told(p) !== told(q.pictures[i] ?? {})) : 'no such run'}`; } groups.set(r.run, g); }
  for (const [run, g] of groups) console.log(`${g.bad ? 'DIFFER' : 'SAME  '}  ${run}: ${g.n - g.bad} of ${g.n} runs tell the game, the pieces and the edges the same in every picture${g.bad ? ` (first: ${g.first})` : ''}`);
  console.log(`${a.xr.slice(0, 8)} against ${b.xr.slice(0, 8)}: ${same} runs the same, ${differ} differ (${a.runs.length} runs in the first, ${b.runs.length} in the second)`);
  process.exit(0);
}
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xrenter.mjs').trim();
const out = path.join(ROOT, 'out/work', `xrenter-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xrenter', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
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
    const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game }), way = makeWay({ scene, game, lookOut: () => { if (!leave) throw new Error('a hiding spot was left'); } });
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
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent, d: w.cur.d } : null, pulses: w.pulses, piece: pieceOf ? part(pieceOf()) : null, speed: n && source.last.throw ? source.last.throw.speed : null, armed: input.armed ?? null };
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
  const runs = {}, skipped = [];
  const keep = (run, code, h, extra) => { report.runs.push({ run, code, hand: h.hand, told: extra, pictures: h.pictures }); (runs[run] ??= []).push({ code, hand: h.hand, ...extra }); return extra; };
  const tally = (run, k = 'ok') => { const rs = runs[run] ?? [], n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, n, of: rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 8).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  const steps = (q) => q.map((p) => p.steps).join(), uniq = (list) => list.filter((s, i) => i === 0 || s !== list[i - 1]).join(' > ');
  const reachOfThing = (p) => body.makers.filter((m) => m.canThrow && Math.hypot(m.x - p[0], m.z - p[2]) <= handReach(m.take, rules.hand.use) + 0.05).length;
  // a place of the hand, 1.5 m from its own on the level, in reach of nothing that can be taken up
  const FAR = (h) => { for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, p = [h.AT[0] + Math.cos(a) * 1.5, h.AT[1], h.AT[2] + Math.sin(a) * 1.5]; if (!reachOfThing(p)) return p; } throw new Error('no place in reach of nothing'); };
  const ENTRIES = ['cold', 'again, open', 'again, closed'];
  const begin = (T, entry) => { const h = T.mk();
    if (entry === 'cold') for (let k = 0; k < 3; k++) h.only();
    else { h.few('before: open', 3); if (entry === 'again, closed') h.few('before: closed in the air', 3, { closed: true, at: FAR(h) }); h.quit(); }
    h.enter(); T.base(h); return h; };
  // T: one target the empty hand could take. mk(): the night, the body and the hand at it; base(h): what is counted from;
  // quiet(h, list): nothing done at any of these pictures; took(p, h): taken at this picture, which has its step;
  // story(list, h): what was held, picture by picture, in short
  function suite(T, code) {
    const K = (run, h, extra) => keep(`${T.name}: ${run}`, code, h, extra);
    for (const entry of ENTRIES) {
      const B = () => begin(T, entry), R = (s) => `${entry}: ${s}`;
      // A. the grip closed at the session's first picture, and on: an old squeeze. Then seen open. Then closed: a new one
      { const h = B(); const old = h.many('closed (old)', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K(R('closed at the first picture'), h, { ok: T.quiet(h, old), okOpen: T.quiet(h, opened), okAgain: T.took(again, h), first: T.took(old[0], h), ever: !T.quiet(h, old), armed0: old[0].armed }); }
      // B. no controller at first (its grip's level closed), then there, closed
      { const h = B(); const gone = h.few('no controller', 5, { gone: true, closed: true }), old = h.many('there, closed (old)', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K(R('no controller for 5 pictures, then there closed'), h, { ok: T.quiet(h, gone) && T.quiet(h, old), okOpen: T.quiet(h, opened), okAgain: T.took(again, h), first: T.took(old[0], h), ever: !T.quiet(h, old) }); }
      // C. no controller at first, its grip's level OPEN (a level from a controller that is not there is no open sample), then there, closed
      { const h = B(); const gone = h.few('no controller, its level open', 5, { gone: true }), old = h.many('there, closed (old)', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K(R('no controller for 5 pictures (its level open), then there closed'), h, { ok: T.quiet(h, gone) && T.quiet(h, old), okOpen: T.quiet(h, opened), okAgain: T.took(again, h), first: T.took(old[0], h), ever: !T.quiet(h, old) }); }
      // D. CONTROL a genuinely open sample: open at the first picture, closed at the second
      { const h = B(); const o = h.picture('open'), p = h.picture('closed', { closed: true }); K(R('open at the first picture, then closed'), h, { ok: T.quiet(h, [o]) && T.took(p, h) }); }
      // E. CONTROL no controller at first, then there open, then closed
      { const h = B(); const gone = h.few('no controller', 5, { gone: true }), o = h.picture('there, open'), p = h.picture('closed', { closed: true }); K(R('no controller for 5 pictures, then there open, then closed'), h, { ok: T.quiet(h, gone) && T.quiet(h, [o]) && T.took(p, h) }); }
      // F. closed for 3 pictures, ONE open picture, closed
      { const h = B(); const old = h.few('closed (old)', 3, { closed: true }), o = h.picture('open'), p = h.picture('closed', { closed: true }); K(R('closed, one open picture, closed'), h, { ok: T.quiet(h, old) && T.quiet(h, [o]), okAgain: T.took(p, h) }); }
      // G. before the session's first body step: the old squeeze and its opening at pictures with no step; the step finds it open
      { const h = B(); const q = [h.picture('closed (old), no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('open, step', { eighths: 4 })], on = h.few('open', 2);
        K(R('closed and opened before the first step'), h, { ok: steps(q) === '0,0,1' && T.quiet(h, q) && T.quiet(h, on) }); }
      // H. (told) before the first body step: the old squeeze, its opening, and a NEW close; the step finds it closed
      { const h = B(); const q = [h.picture('closed (old), no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('closed (new), no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })], on = h.many('closed', { closed: true });
        K(R('closed, opened, closed again before the first step'), h, { stepsOk: steps(q) === '0,0,0,1', quietBefore: T.quiet(h, q.slice(0, 3)), took: T.took(q[3], h), story: T.story([...q, ...on], h) }); }
      // I. (told) before the first body step: open, then a new close, no old squeeze; the step finds it closed
      { const h = B(); const q = [h.picture('open, no step', { eighths: 2 }), h.picture('closed (new), no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 4 })], on = h.many('closed', { closed: true });
        K(R('opened and closed before the first step'), h, { stepsOk: steps(q) === '0,0,1', quietBefore: T.quiet(h, q.slice(0, 2)), took: T.took(q[2], h), story: T.story([...q, ...on], h) }); }
    }
  }
  const ASKED = [['closed at the first picture', 'the grip closed at the session\'s first picture and for more than one rules step'], ['no controller for 5 pictures, then there closed', 'no controller for 5 pictures (its level closed), then there closed for more than one rules step'],
    ['no controller for 5 pictures (its level open), then there closed', 'no controller for 5 pictures (its level open: no open sample), then there closed for more than one rules step']];
  function say(T, what, N) {
    for (const entry of ENTRIES) {
      const R = (s) => `${T}: ${entry}: ${s}`;
      { const a = tally(R('open at the first picture, then closed')), b = tally(R('no controller for 5 pictures, then there open, then closed')); line(a.all && b.all, `CONTROL ${T}, ${entry} (${N}): the grip open at the first picture and closed at the second: ${what} taken at that step; no controller for 5 pictures, then there open, then closed: taken at that step`, `${a.say}; ${b.say}`); }
      for (const [run, words] of ASKED) { const a = tally(R(run)), b = tally(R(run), 'okOpen'), c = tally(R(run), 'okAgain');
        line(a.all && b.all && c.all, `${T}, ${entry}: ${words}: nothing taken, the game told nothing; then seen open for 2 pictures: nothing; then closed: ${what} taken at that step`, `old squeeze quiet ${a.say}; opening quiet ${b.say}; new close takes ${c.say}`);
        note(`${T}, ${entry}: ${run}: taken by the old squeeze`, `at its first picture in ${tally(R(run), 'first').n} of ${a.of}; at any picture in ${tally(R(run), 'ever').n} of ${a.of}`); }
      { const a = tally(R('closed, one open picture, closed')), b = tally(R('closed, one open picture, closed'), 'okAgain'); line(a.all && b.all, `${T}, ${entry}: closed for 3 pictures, ONE open picture, closed: nothing until the new close, which takes ${what}`, `quiet ${a.say}; new close takes ${b.say}`); }
      { const a = tally(R('closed and opened before the first step')); line(a.all, `${T}, ${entry}: the old squeeze and its opening at pictures before the session's first body step, the step finds the grip open: nothing taken, the game told nothing, at that step or the two after`, a.say); }
      for (const run of ['closed, opened, closed again before the first step', 'opened and closed before the first step']) { const rs = runs[R(run)] ?? [], kinds = [...new Set(rs.map((r) => r.story))];
        note(`${T}, ${entry}: ${run} (told, not asked)`, `nothing before the step in ${tally(R(run), 'quietBefore').say}; taken at the step in ${tally(R(run), 'took').say}; picture by picture: ${kinds.map((k) => `[${k}] ${rs.filter((r) => r.story === k).length}`).join('; ')}`); }
    }
  }

  // THINGS that can be taken up: every one, both hand settings (stood as tools/xrgone.mjs stands them)
  for (const o of things) for (const hand of ['left', 'right']) {
    const near = by(o), T = { name: 'thing', mk: () => open(hand, { place: near.place, at: near.at }), base: () => {},
      quiet: (h, list) => list.every((p) => !p.grab && !p.thrown && p.holding < 0), took: (p) => p.steps === 1 && p.grab && !p.thrown && p.holding === o.i,
      story: (list) => uniq(list.map((p) => `${p.holding === o.i ? 'held' : p.holding < 0 ? 'none' : 'other'}${p.thrown ? ' LET GO' : ''}${p.grab ? ' GRAB' : ''}`)) };
    suite(T, o.code);
    // A THING REALLY IN THE HAND across the two sessions (taken by an ordinary close in the first). swung: the hand moved
    // 60 mm a picture (3.6 m/s) for the first session's last 4 pictures; the second session's hand is where it was before that
    const K = (run, h, extra) => keep(`held: ${run}`, o.code, h, extra), held = (list) => list.every((p) => !p.grab && !p.thrown && p.holding === o.i), none = (list) => list.every((p) => !p.grab && !p.thrown && p.holding < 0);
    const let1 = (p) => p.steps === 1 && p.thrown && p.holding < 0;
    const carry = (swung) => { const h = open(hand, { place: near.place, at: near.at }); h.few('before: open', 2); const t = h.picture('before: closed', { closed: true }); h.carried = T.took(t);
      if (swung) for (let k = 1; k <= 4; k++) h.picture('before: closed, swinging', { closed: true, at: [h.AT[0], h.AT[1] + 0.06 * k, h.AT[2]] });
      h.quit(); h.enter(); return h; };
    { const h = carry(true); const on = h.many('closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2); K('the new pad closed, then opened', h, { ok: h.carried && held(on) && let1(rel) && none(after), speed: rel.speed, still: rel.speed === 0 }); }
    { const h = carry(true); const c = h.picture('closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2); K('the new pad closed for one picture, then opened', h, { ok: h.carried && held([c]) && let1(rel) && none(after), speed: rel.speed, still: rel.speed === 0 }); }
    { const h = carry(true); const on = h.many('open'), cl = h.few('closed', 2, { closed: true }), rel = h.picture('open'), after = h.few('open', 2); K('the new pad open, then closed, then opened', h, { ok: h.carried && held(on) && held(cl) && let1(rel) && none(after), speed: rel.speed, still: rel.speed === 0 }); }
    { const h = carry(true); const gone = h.few('no controller', 5, { gone: true, closed: true }), on = h.many('there, closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2); K('no controller, then there closed, then opened', h, { ok: h.carried && held(gone) && held(on) && let1(rel) && none(after), speed: rel.speed, still: rel.speed === 0 }); }
    { const h = carry(true); const gone = h.few('no controller', 5, { gone: true }), on = h.many('there, open'), cl = h.few('closed', 2, { closed: true }), rel = h.picture('open'), after = h.few('open', 2); K('no controller, then there open, then closed, then opened', h, { ok: h.carried && held(gone) && held(on) && held(cl) && let1(rel) && none(after), speed: rel.speed, still: rel.speed === 0 }); }
    { const h = carry(false); const on = h.few('closed', 2, { closed: true }), sw = [1, 2, 3, 4].map((k) => h.picture('closed, swinging', { closed: true, at: [h.AT[0], h.AT[1] + 0.06 * k, h.AT[2]] })), rel = h.picture('open, swinging', { at: [h.AT[0], h.AT[1] + 0.3, h.AT[2]] });
      K('swung in THIS session, then opened', h, { ok: h.carried && held(on) && held(sw) && let1(rel) && rel.speed > 0, speed: rel.speed }); }
    // (told, not asked: not this trial's) the headset's own menu and the hands changed over, after a session has begun
    const N = (run, h, extra) => keep(`told: ${run}`, o.code, h, extra), other = (h) => { const q = h.pads.find((x) => x.handedness !== hand); Object.assign(q.gamepad.buttons[1], { pressed: true, value: 1 }); };
    { const h = begin(T, 'again, open'); const old = h.few('closed (old)', 2, { closed: true }); h.few('menu', 5, { menu: true }); const back = h.many('read again, closed', { closed: true });
      N('closed at the first picture, the menu up for 5 pictures (not read), read again closed', h, { quiet: T.quiet(h, old) && T.quiet(h, back) }); }
    { const h = begin(T, 'again, open'); other(h); const a = h.few('open, the other pad closed', 2); h.swap(); const p = h.picture('changed over, closed', { closed: true }), on = h.few('closed', 2, { closed: true });
      N('open at the first picture, hands changed over to a pad that is closed', h, { quiet: T.quiet(h, a), took: T.took(p) || on.some((q) => q.grab) }); }
    { const h = begin(T, 'again, open'); other(h); const a = h.few('closed (old), the other pad closed', 2, { closed: true }); h.swap(); const p = h.picture('changed over, closed', { closed: true }), on = h.few('closed', 2, { closed: true });
      N('closed at the first picture, hands changed over to a pad that is closed', h, { quiet: T.quiet(h, a), took: T.took(p) || on.some((q) => q.grab) }); }
  }
  say('thing', 'the thing', `${things.length} things, both hand settings`);
  note('things, again, open (told, not asked: the menu and the change of hands are not this trial\'s)', `closed at the first picture, the menu up for 5 pictures (not read), read again closed: nothing taken in ${tally('told: closed at the first picture, the menu up for 5 pictures (not read), read again closed', 'quiet').say}; open at the first picture, then hands changed over to a pad that is closed: taken in ${tally('told: open at the first picture, hands changed over to a pad that is closed', 'took').say}; closed at the first picture, then hands changed over to a pad that is closed: taken in ${tally('told: closed at the first picture, hands changed over to a pad that is closed', 'took').say}`);
  { const names = ['the new pad closed, then opened', 'the new pad closed for one picture, then opened', 'the new pad open, then closed, then opened', 'no controller, then there closed, then opened', 'no controller, then there open, then closed, then opened'], ts = names.map((n) => tally(`held: ${n}`)), st = names.map((n) => tally(`held: ${n}`, 'still'));
    line(ts.every((t) => t.all), 'CONTROL a thing really in the hand across the two sessions (taken by an ordinary close in the first): still held, not let go, not taken a second time, with the new pad closed; closed for one picture; open, then closed; not there, then closed; not there, then open, then closed. Let go at the step the grip then OPENS, and not before', names.map((n, i) => `${n}: ${ts[i].say}`).join('; '));
    line(st.every((t) => t.all), 'CONTROL no stale swing: the hand swung at 3.6 m/s in the session before; in this one it is still: the thing let go falls (speed 0)', names.map((n, i) => `${n}: ${st[i].say}`).join('; '));
    const t = tally('held: swung in THIS session, then opened'); line(t.all, 'CONTROL a swing made in this session is used: the thing leaves with a speed', `${t.say}; speeds ${[...new Set((runs['held: swung in THIS session, then opened'] ?? []).map((r) => (r.speed ?? 0).toFixed(2)))].join(', ')} m/s`); }

  // THE EDGE OF A HIDING SPOT: every spot, both hand settings (stood and judged as tools/xrback.mjs does)
  const edgeRows = [];
  for (const hd of body.hides) for (const hand of ['left', 'right']) {
    const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
    const spot = { leave: true, place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => [...way.edgeOf(hd, 'in').rest] };
    let seed = 1;
    const start = () => { const h = open(hand, { ...spot, seed }); h.few('open', 3); h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code; h.cur = h.way.state().cur; return h; };
    let probe = start();
    for (let k = 2; k <= 40 && !(probe.front && probe.cur); k++) { seed = k; const q = start(); if (q.front && q.cur) probe = q; else if (k === 40) seed = 1; }
    const row = { code: hd.code, hand, seed, front: probe.front, claimed: !!probe.cur, kind: probe.cur?.kind ?? null, open: probe.cur ? !!probe.cur.open : null, thingsInReach: reachOfThing(probe.AT) };
    edgeRows.push(row);
    if (!row.front || !row.claimed) { skipped.push(`${hd.code} ${hand}`); continue; }
    const T = { name: 'edge', mk: () => open(hand, { ...spot, seed }), base: (h) => { h.p0 = h.way.state().pulses; },
      quiet: (h, list) => list.every((p) => !p.edge?.held && p.pulses === h.p0 && !p.use && !p.grab && !p.thrown && p.holding < 0 && p.phase === 'free'), took: (p) => p.steps === 1 && !!p.edge?.held && !p.grab && p.holding < 0,
      story: (list, h) => uniq(list.map((p) => `${p.edge?.held ? 'edge held' : 'no edge'}${p.pulses > h.p0 ? ', pulsed' : ''}${p.phase !== 'free' ? ', ' + p.phase : ''}${p.grab || p.holding >= 0 ? ', A THING' : ''}`)) };
    suite(T, hd.code);
    // CONTROL a thing carried into the second session with the grip closed on it: the trigger at the edge takes the edge
    { const o = things[0], near = by(o), h = open(hand, { leave: true, place: near.place, at: near.at, seed }); h.few('before: by the thing, open', 2); const tk = h.picture('before: by the thing, closed', { closed: true }), carried = tk.steps === 1 && tk.grab && h.b.holding === o.i;
      h.go(spot.place, spot.at); h.few('before: closed on the thing', 3, { closed: true }); h.quit(); h.enter();
      const on = h.few('closed on the thing', 3, { closed: true }), p0 = h.way.state().pulses, front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code, p = h.picture('the trigger down', { closed: true, trigger: true }), after = h.few('the trigger down', 2, { closed: true, trigger: true });
      keep('edge: again, a thing carried, the trigger', hd.code, h, { ok: carried && front && on.every((q) => !q.edge?.held && q.holding === o.i && q.pulses === p0 && !q.thrown) && p.steps === 1 && !!p.edge?.held && p.holding === o.i && !p.thrown && after.every((q) => q.holding === o.i && !q.thrown), carried, front }); }
  }
  report.edge = edgeRows; report.skipped = skipped;
  { const judged = edgeRows.filter((r) => r.front && r.claimed), spots = new Set(judged.map((r) => r.code)).size;
    note('the spots judged', `${spots} spots in front of the body of ${body.hides.length}, both hand settings: ${judged.length} runs; not judged: ${skipped.join(', ') || 'none'}. Nights other than seed 1: ${[...new Set(judged.filter((r) => r.seed !== 1).map((r) => `${r.code} seed ${r.seed}`))].join(', ') || 'none'}. A thing that can be taken up lies in reach of the hand's place at the edge in ${judged.filter((r) => r.thingsInReach > 0).length} of ${judged.length} runs`);
    say('edge', 'the edge', `${spots} spots, both hand settings`);
    const t = tally('edge: again, a thing carried, the trigger'); line(t.all, 'CONTROL a thing carried into the second session, the grip closed on it and never seen open: the thing stays in the hand, and the trigger at the edge takes the edge', t.say); }
  XR.hands.light = lightAtStart;

  // THE PIECE OF A FAULT: J2 the handset, J4 the wheel (the hand that uses at the top of the rim), J7 the case door, as
  // tools/xrback.mjs makes them break and stands the hand
  {
    const rules2 = structuredClone(rules); rules2.jobs.times = [0.05]; rules2.jobs.jitter = 0;
    const firstOf = (seed) => { let code = null; try { open('left', { seed, rules: rules2, warm: 40, leave: true, place: (bd, session) => { code = session.night.jobs[0]?.code ?? null; return true; }, at: [0, 1, 0] }); } catch { /* no night */ } return code; };
    const seeds = {}; for (let seed = 1; seed <= 60 && !(seeds.J2 && seeds.J4 && seeds.J7); seed++) { const c = firstOf(seed); if (c && !seeds[c]) seeds[c] = seed; }
    report.seeds = seeds;
    const pieceRows = [], wheel = [];
    for (const code of ['J2', 'J4', 'J7']) for (const hand of ['left', 'right']) {
      const seed = seeds[code]; if (!seed) { pieceRows.push({ code, hand, seed: null }); continue; }
      let rim = null;
      const gripOf = (fix) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)]; if (t?.centre && t.r) { rim = [t.centre[0], t.centre[1] - t.r, t.centre[2]]; return [t.centre[0], t.centre[1] + t.r, t.centre[2]]; } const g = t?.home ?? t?.handle; if (!g) throw new Error(`${code}: no grip to put the hand at`); return [...g]; };
      const heldNow = (fix) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)]; return !!(t?.held ?? t?.left?.held); };
      const mk = () => open(hand, { seed, rules: rules2, warm: 40, pieces: true, leave: true, pieceOf: () => code, follow: ({ fix }) => (heldNow(fix) ? null : gripOf(fix)),
        place: (bd, session) => { if (session.night.jobs[0]?.code !== code) return false; const j = bd.jobs.find((q) => q.code === code); return !!j && bd.put(j.x, j.z, j.wx, j.wz); }, at: ({ fix }) => gripOf(fix) });
      const T = { name: 'piece', mk, base: (h) => { h.t0 = h.part(code); },
        quiet: (h, list) => list.every((p) => p.piece && !p.piece.held && p.piece.takes === h.t0.takes && !p.use && !p.grab && !p.thrown && p.holding < 0 && p.piece.broken && p.piece.prog <= h.t0.prog + 1e-9),
        took: (p, h) => p.steps === 1 && !!p.piece?.held && p.piece.takes === h.t0.takes + 1 && !p.grab && p.holding < 0,
        story: (list, h) => uniq(list.map((p) => `${p.piece?.held ? 'piece held' : 'not held'}, takes +${(p.piece?.takes ?? 0) - h.t0.takes}${p.use ? ', use' : ''}`)) };
      const probe = mk(); probe.few('open', 3); const t0 = probe.part(code); probe.t0 = t0; const ctl = probe.picture('closed', { closed: true });
      pieceRows.push({ code, hand, seed, kind: t0?.kind ?? null, far: t0?.far ?? null, broken: t0?.broken ?? null, ordinary: !!t0 && T.took(ctl, probe) });
      keep('piece: one session, an ordinary close', code, probe, { ok: !!t0 && T.took(ctl, probe) });
      suite(T, code);
      // (told) the wheel's OTHER hand (the flashlight's), closed on the rim at the second session's first picture: not this trial's
      if (rim) for (const entry of ENTRIES) { const h = begin(T, entry), on = h.many('the other hand closed on the rim (old)', { other: { at: rim, closed: true } }); wheel.push({ hand, entry, heldR: on.some((p) => p.piece?.heldR), takesR: on.at(-1).piece.takesR - h.t0.takesR, held: on.some((p) => p.piece?.held) }); report.runs.push({ run: `wheel: ${entry}: the other hand closed on the rim`, code, hand, told: wheel.at(-1), pictures: h.pictures }); }
    }
    report.piece = pieceRows; report.wheel = wheel;
    note('the pieces judged', pieceRows.map((r) => `${r.code} ${r.hand}: ${r.seed === null ? 'no night of seeds 1 to 60 breaks it first' : `seed ${r.seed}, ${r.kind ?? 'no part'}, broken ${r.broken}, hand ${r.far === null || r.far === undefined ? '?' : (r.far * 1000).toFixed(0) + ' mm'} from the grip, an ordinary close in one session ${r.ordinary ? 'takes it' : 'does NOT take it'}`}`).join('; '));
    { const t = tally('piece: one session, an ordinary close'); line(t.all, 'CONTROL one session, the controller there all the time: the grip closing at the piece takes it at that step (J2, J4, J7; both hand settings)', t.say); }
    say('piece', 'the piece', 'J2, J4, J7; both hand settings');
    note('the wheel (J4), the OTHER hand (the flashlight\'s) closed on the rim at the session\'s first picture (told, not asked: not this trial\'s; its own closing edge)', wheel.map((r) => `${r.hand}, ${r.entry}: the rim taken by it ${r.heldR} (takes +${r.takesR})`).join('; ') || 'not judged');
  }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XRENTER ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes. ${report.runs.length} runs.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. Seed 1 (things, edges; another where the report says so), seeds ${JSON.stringify(report.seeds ?? {})} (the pieces). Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
