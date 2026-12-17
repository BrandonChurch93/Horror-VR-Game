// VR (the lead's mails 817 and 823, Dec 17): the taking up of a thing, and a controller that was wholly gone.
// A controller that is wholly gone (it is not among the session's input sources: no button is told, no place) says nothing
// of its grip. Its coming back with the grip closed is not a new squeeze: an empty hand takes up nothing until the grip has
// been seen open from a controller that is there and has closed after that. This is the taking up only: what the pieces of
// a fault are told, the edges of the hiding spots, the trigger, a thing already held and the keys are as they were.
//
// This check plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a
// real night (seed 1), as tools/xrnear.mjs does. No browser, no picture, no sound, no headset.
//
//   node tools/xrgone.mjs                      every thing that can be taken up, both hand settings
//   node tools/xrgone.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xrgone.mjs --name=<tag>         the report's name: out/work/xrgone-<tag>.json (it never overwrites one)
//   node tools/xrgone.mjs --compare=a.json,b.json   which runs tell the game the same in every picture
//
// A "picture" is one read of the controllers. A picture of a whole body step has its step; a picture of an eighth of one
// falls between two steps. "gone": the controller of the hand that uses is not among the input sources. "no pose": it is,
// with its buttons, and gives no place. PASS and FAIL are asked; NOTE is told and not asked (what is outside this change).
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const { values: { xr, name, compare } } = parseArgs({ options: { xr: { type: 'string' }, name: { type: 'string' }, compare: { type: 'string' } } });
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });

if (compare) {
  // what the game is told and what it then holds, picture by picture; and the closing edge that waits for the pieces of a
  // fault (`fresh.closed`), whether the hand holds the edge of a hiding spot, and that edge's pulses
  const [a, b] = compare.split(',').map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))), key = (r) => `${r.run}|${r.code}|${r.hand}`, told = (p) => JSON.stringify([p.steps, p.grab, p.thrown, p.use, p.holding, p.phase, p.fresh?.closed ?? null, p.edge?.held ?? null, p.pulses]);
  const other = new Map(b.runs.map((r) => [key(r), r])), groups = new Map(); let same = 0, differ = 0;
  for (const r of a.runs) { const q = other.get(key(r)), ok = !!q && q.pictures.length === r.pictures.length && r.pictures.every((p, i) => told(p) === told(q.pictures[i])); ok ? same++ : differ++;
    const g = groups.get(r.run) ?? { n: 0, bad: 0, first: null }; g.n++; if (!ok) { g.bad++; g.first ??= `${r.code} ${r.hand}: ${q ? 'picture ' + r.pictures.findIndex((p, i) => told(p) !== told(q.pictures[i] ?? {})) : 'no such run'}`; } groups.set(r.run, g); }
  for (const [run, g] of groups) console.log(`${g.bad ? 'DIFFER' : 'SAME  '}  ${run}: ${g.n - g.bad} of ${g.n} runs tell the game, the pieces and the edges the same in every picture${g.bad ? ` (first: ${g.first})` : ''}`);
  console.log(`${a.xr.slice(0, 8)} against ${b.xr.slice(0, 8)}: ${same} runs the same, ${differ} differ`);
  process.exit(0);
}
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xrgone.mjs').trim();
const out = path.join(ROOT, 'out/work', `xrgone-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xrgone', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
const report = { base, xr: xr ?? base, dirty: dirty !== '', runs: [], lines: [] };
let failed = 0;
const note = (text, value) => { report.lines.push({ ok: null, text, value }); console.log(`NOTE  ${text}: ${value}`); };
const line = (ok, text, value) => { if (!ok) failed++; report.lines.push({ ok, text, value }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${text}${value === undefined ? '' : ': ' + value}`); };

try {
  const [{ XR, handReach }, { makeWay }, { makeHands }, { makeInput, makeSource }, { makeBody: makeRig }, { makeFix }] = await Promise.all(MODULES.map((n) => server.ssrLoadModule('/' + n)));
  report.replaced = [...replaced].sort();
  const lightAtStart = XR.hands.light;

  // one night, one hand that uses, the body stood by `stand(body)`; the hand at `at` unless a picture says another place
  function open(hand, { place, at: where, leave = false, seed = 1, rules: rl = rules, warm = 0, pieces = false }) {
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
    const clock = new Clock(), pictures = [], AT = typeof where === 'function' ? where({ way, b, fix, session }) : where;
    let c = pads.find((x) => x.handedness === hand);
    // one picture. closed: the grip; seen: the controller gives a place; gone: the controller is not there at all;
    // eighths: how much of a body step the picture is (8: a whole one, with its step); at: where the hand is
    // menu: the picture is the headset's own menu's (the controllers are not read, index.js: input.away())
    function picture(tag, { closed = false, seen = true, gone = false, eighths = 8, at = AT, trigger = false, menu = false } = {}) {
      const dt = (eighths / 8) * BODY_DT;
      c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...at)));
      Object.assign(c.gamepad.buttons[1], { pressed: closed, value: Number(closed) }); Object.assign(c.gamepad.buttons[0], { pressed: trigger, value: Number(trigger) });
      let wish = input.wish;
      if (menu) input.away(); else wish = input.read({ inputSources: pads.filter((p) => !(gone && p === c)) }, { getPose: (p) => (!seen && (p === c.targetRaySpace || p === c.gripSpace) ? null : p) }, {}, dt);
      const fresh = { closed: wish.fresh.closed, take: wish.fresh.take ?? null };      // what waits for the next step (take: null where the modules have no such field)
      hands.rest(wish, null);
      const n = clock.feed(dt, () => { session.step(); r.after(b, false); stand(); });
      hands.frame(wish, true, null); way.frame({ presenting: true, dt, head: [r.state.hx, r.state.hz], b }); if (pieces) fix.frame({ presenting: true, dt, at: [b.x, b.z] });
      const w = way.state(), row = { tag, steps: n, grab: n ? !!source.last.grab : false, thrown: n ? !!source.last.throw : false, use: n ? !!source.last.use : false, holding: b.holding, phase: b.phase,
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent } : null, pulses: w.pulses };
      pictures.push(row); return row;
    }
    const many = (tag, o) => { const from = b.steps, got = []; while (b.steps <= from + BODY_PER_RULE + 1) got.push(picture(tag, o)); return got; };
    const few = (tag, k, o) => Array.from({ length: k }, () => picture(tag, o));
    return { picture, many, few, pictures, b, r, input, hands, way, fix, source, session, swap: () => { XR.hands.light = XR.hands.light === 'left' ? 'right' : 'left'; c = pads.find((x) => x !== c); }, pads, hand, AT };
  }
  // the body beside thing o, the hand 1 mm inside the reach of it (as tools/xrnear.mjs stands them)
  const by = (o) => {
    let at = null; const place = (bd) => { const b = bd.state; if (!bd.put(nav.x[o.node], nav.y[o.node], o.x, o.z)) return false;
      const dx = b.x - o.x, dz = b.z - o.z, far = Math.hypot(dx, dz) || 1, radius = handReach(o.take, rules.hand.use); at = [o.x + (dx / far) * (radius - 0.001), 1.05, o.z + (dz / far) * (radius - 0.001)];
      for (const m of bd.makers) if (m.canThrow && m.i !== o.i && Math.hypot(m.x - at[0], m.z - at[2]) <= handReach(m.take, rules.hand.use)) throw new Error(`${o.code}: ${m.code} is in reach of the same place`); return true; };
    return { place, at: () => at };
  };
  const none = (list) => list.every((p) => !p.grab && !p.thrown && p.holding < 0);
  const took = (p, o) => p.steps === 1 && p.grab && !p.thrown && p.holding === o.i;
  const runs = {};      // run -> [{ code, hand, ok, ... }]
  const keep = (run, o, h, extra) => { report.runs.push({ run, code: o.code, hand: h.hand, pictures: h.pictures }); (runs[run] ??= []).push({ code: o.code, hand: h.hand, ...extra }); return extra; };
  const tally = (run, k = 'ok') => { const rs = runs[run] ?? [], n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 6).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  // a place of the hand, 1.5 m from its own on the level, that is in reach of nothing that can be taken up (the reach is on the level)
  const FAR = (h) => { for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, p = [h.AT[0] + Math.cos(a) * 1.5, h.AT[1], h.AT[2] + Math.sin(a) * 1.5];
    if (!body.makers.some((m) => m.canThrow && Math.hypot(m.x - p[0], m.z - p[2]) <= handReach(m.take, rules.hand.use) + 0.05)) return p; } throw new Error('no place in reach of nothing'); };

  for (const o of things) for (const hand of ['left', 'right']) {
    const start = () => { const h = open(hand, by(o)); h.few('open', 2); return h; };
    // 1. gone, back closed
    { const h = start(); const gone = h.few('gone', 5, { gone: true, closed: true }), back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      keep('gone, back closed', o, h, { ok: none(gone) && none(back), okOpen: none(opened), okAgain: took(again, o), firstBack: back[0].grab || back[0].holding >= 0 }); }
    // 2. gone, back open, then closed
    { const h = start(); const gone = h.few('gone', 5, { gone: true }), back = h.few('back open', 2), again = h.picture('closed', { closed: true });
      keep('gone, back open, closed', o, h, { ok: none(gone) && none(back) && took(again, o) }); }
    // 3. closed where nothing is, gone, back closed in reach
    { const h = start(); const far = h.few('closed, far', 2, { closed: true, at: FAR(h) }), gone = h.few('gone', 5, { gone: true, closed: true }), back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      keep('closed far, gone, back closed', o, h, { ok: none(far) && none(gone) && none(back), okAgain: none(opened) && took(again, o) }); }
    // 4. a close that waits (between two steps), then gone between two steps; the step finds no controller; then back closed
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('gone, step', { gone: true, closed: true, eighths: 4 })];
      const back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      keep('waiting close, gone, step', o, h, { ok: q.map((p) => p.steps).join() === '0,0,1' && none(q) && none(back), okAgain: none(opened) && took(again, o) }); }
    // 5. a close that waits, gone and back closed, all between two steps; then the step
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      const back = h.many('closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      keep('waiting close, gone and back between steps', o, h, { ok: q.map((p) => p.steps).join() === '0,0,0,1' && none(q) && none(back), okAgain: none(opened) && took(again, o), took: q[3].grab }); }
    // 6. gone and back closed between two steps, no close waiting before
    { const h = start(); const q = [h.picture('open, no step', { eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      const back = h.many('closed', { closed: true });
      keep('gone and back closed between steps', o, h, { ok: q.map((p) => p.steps).join() === '0,0,0,1' && none(q) && none(back) }); }
    // 7. a close that waits, gone, back OPEN, closed again, all between two steps; then the step: the real new press
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('gone, no step', { gone: true, eighths: 1 }), h.picture('back open, no step', { eighths: 1 }), h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('closed, step', { closed: true, eighths: 4 })];
      keep('waiting close, gone, back open, closed between steps', o, h, { ok: q.map((p) => p.steps).join() === '0,0,0,0,1' && none(q.slice(0, 4)) && took(q[4], o) }); }
    // 8. controls with the controller there all the time
    { const h = start(); const p = h.picture('closed', { closed: true }); keep('plain press', o, h, { ok: took(p, o) }); }
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 4 }), h.picture('closed, step', { closed: true, eighths: 4 })]; keep('press between steps', o, h, { ok: q[0].steps === 0 && none([q[0]]) && took(q[1], o) }); }
    { const h = start(); const lost = h.few('no pose, open', 5, { seen: false }), p = h.picture('pose back, closed', { closed: true }); keep('no pose with the grip open, back, closed', o, h, { ok: none(lost) && took(p, o) }); }
    { const h = start(); const lost = h.few('no pose, closed', 5, { seen: false, closed: true }), back = h.many('pose back, closed', { closed: true }), opened = h.few('open', 2), p = h.picture('closed', { closed: true }); keep('no pose, closed meanwhile, back closed', o, h, { ok: none(lost) && none(back) && none(opened) && took(p, o) }); }
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('no pose, no step', { closed: true, seen: false, eighths: 2 }), h.picture('pose back, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      keep('waiting close, no pose and back between steps', o, h, { ok: q.map((p) => p.steps).join() === '0,0,0,1' && none(q.slice(0, 3)) && took(q[3], o) }); }
    // 9. a thing held
    const held = (list) => list.every((p) => !p.grab && !p.thrown && p.holding === o.i);
    { const h = start(); const t = h.picture('closed', { closed: true }), lost = h.many('no pose', { closed: true, seen: false }), back = h.many('pose back', { closed: true }); keep('held, no pose, back', o, h, { ok: took(t, o) && held(lost) && held(back) }); }
    { const h = start(); const t = h.picture('closed', { closed: true }), gone = h.many('gone', { gone: true, closed: true }), back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      const s = (list) => [...new Set(list.map((p) => `${p.holding === o.i ? 'held' : p.holding < 0 ? 'none' : 'other'}${p.thrown ? ' THROW' : ''}${p.grab ? ' GRAB' : ''}`))].join(' > ');
      keep('held, gone, back closed', o, h, { ok: took(t, o), gone: s(gone), back: s(back), opened: s(opened), again: s([again]), keptAll: held(gone) && held(back), fell: gone.some((p) => p.thrown), retaken: back.some((p) => p.grab), againTook: took(again, o) }); }
    { const h = start(); const t = h.picture('closed', { closed: true }), opened = h.picture('open', {}), after = h.few('open', 2); keep('held, opened', o, h, { ok: took(t, o) && opened.thrown && none(after) }); }
    // 10. the start: a controller not yet seen
    { const h = open(hand, by(o)); const p = h.picture('closed', { closed: true }); keep('cold: the first picture of all, closed', o, h, { took: took(p, o) }); }
    { const h = open(hand, by(o)); const gone = h.few('gone', 5, { gone: true, closed: true }), p = h.picture('there, closed', { closed: true }); keep('cold: no controller for 5 pictures, then there closed', o, h, { took: none(gone) && took(p, o) }); }
    { const h = start(); h.input.reset(); h.hands.reset?.(); const p = h.picture('closed', { closed: true }); keep('session start (input.reset), first picture closed', o, h, { took: took(p, o) }); }
    { const h = start(); h.input.reset(); h.hands.reset?.(); const gone = h.few('gone', 5, { gone: true, closed: true }), p = h.picture('there, closed', { closed: true }); keep('session start (input.reset), no controller for 5 pictures, then closed', o, h, { took: none(gone) && took(p, o) }); }
    // 11. the headset's own menu: the controllers are not read for 5 pictures, the grip closes meanwhile
    { const h = start(); h.few('menu', 5, { closed: true, menu: true }); const p = h.picture('read again, closed', { closed: true }); keep('menu up (not read), closed meanwhile', o, h, { took: took(p, o) }); }
    // 12. the hands changed over (the settings board) with the other controller's grip closed in reach
    { const h = start(); const other = h.pads.find((p) => p.handedness !== hand); Object.assign(other.gamepad.buttons[1], { pressed: true, value: 1 }); h.few('open, the other closed', 2); h.swap(); const p = h.picture('changed over, closed', { closed: true }), on = h.few('closed', 2, { closed: true });
      keep('hands changed over, the new hand closed', o, h, { took: took(p, o) || on.some((q) => q.grab) }); }
  }
  XR.hands.light = lightAtStart;

  const N = things.length * 2, both = `${things.length} things, both hand settings`;
  { const t = tally('gone, back closed'); line(t.all, `the controller of the hand that uses gone for 5 pictures (grip closed meanwhile), back closed and in reach for more than one rules step: nothing taken, nothing thrown (${both})`, t.say); }
  { const a = tally('gone, back closed', 'okOpen'), b = tally('gone, back closed', 'okAgain'); line(a.all && b.all, 'then the grip opens: nothing thrown or let fall; and closes again: the thing taken at that step', `open ${a.say}; closed ${b.say}`); }
  { const t = tally('gone, back open, closed'); line(t.all, 'gone for 5 pictures, back OPEN for 2 pictures, then closed: the thing taken at the step of that close', t.say); }
  { const a = tally('closed far, gone, back closed'), b = tally('closed far, gone, back closed', 'okAgain'); line(a.all && b.all, 'the grip closed where nothing is in reach, the controller gone, back closed in reach: nothing taken; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const a = tally('waiting close, gone, step'), b = tally('waiting close, gone, step', 'okAgain'); line(a.all && b.all, 'a close in reach that waits (a picture between two steps), the controller gone in the next picture (between the same two steps), still gone at the step: nothing taken; back closed for more than one rules step: nothing; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const a = tally('waiting close, gone and back between steps'), b = tally('waiting close, gone and back between steps', 'okAgain'); line(a.all && b.all, 'a close in reach that waits, the controller gone and back closed, all three pictures between the same two body steps: the step takes nothing, nor do the steps after with the grip closed; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const t = tally('gone and back closed between steps'); line(t.all, 'the grip open, the controller gone and back closed between the same two body steps: nothing taken at the step or after', t.say); }
  { const t = tally('waiting close, gone, back open, closed between steps'); line(t.all, 'a close that waits, gone, back OPEN, closed again, all between two steps: the thing taken at the step (the grip was seen open after it came back)', t.say); }
  { const a = tally('plain press'), b = tally('press between steps'); line(a.all && b.all, 'the controller there all the time: a close in reach takes the thing at its step; a close at a picture between two steps takes it at the next step', `${a.say}; ${b.say}`); }
  { const a = tally('no pose with the grip open, back, closed'), b = tally('no pose, closed meanwhile, back closed'), c = tally('waiting close, no pose and back between steps');
    line(a.all && b.all && c.all, 'the place alone lost (the controller there, its buttons told), as it was: lost with the grip open and closed when the place is back: taken; closed while it is lost and back still closed: nothing, then open, closed: taken; a close that waits, the place lost and back between the same two steps: taken at the step', `${a.say}; ${b.say}; ${c.say}`); }
  { const a = tally('held, no pose, back'), b = tally('held, opened'); line(a.all && b.all, 'a thing held: the place lost for more than one rules step and back: still held, no throw, no second grab; the grip opened: let go at that step', `${a.say}; ${b.say}`); }
  { const rs = runs['held, gone, back closed'] ?? [], kinds = (k) => [...new Set(rs.map((r) => r[k]))].join(' | ');
    line(rs.length === N && rs.every((r) => r.ok), 'a thing held and the controller wholly gone (told, the same pictures with the modules before in the compare): taken first', tally('held, gone, back closed').say);
    note('a thing held, the controller wholly gone for more than one rules step, back closed, open, closed', `while gone: ${kinds('gone')}; back closed: ${kinds('back')}; open: ${kinds('opened')}; closed again: ${kinds('again')}. Let go while gone in ${rs.filter((r) => r.fell).length} of ${rs.length}; taken again by the closed return in ${rs.filter((r) => r.retaken).length}; taken by the new close in ${rs.filter((r) => r.againTook).length}`); }
  for (const run of ['cold: the first picture of all, closed', 'cold: no controller for 5 pictures, then there closed', 'session start (input.reset), first picture closed', 'session start (input.reset), no controller for 5 pictures, then closed', 'menu up (not read), closed meanwhile', 'hands changed over, the new hand closed'])
    note(`${run}, in reach`, `taken in ${tally(run, 'took').say}`);

  // THE EDGE OF A HIDING SPOT (told only): the hand at the edge, the controller gone for 5 pictures, back closed
  {
    const rows = [];
    for (const hd of body.hides) for (const hand of ['left', 'right']) {
      let e = null; const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
      const h = open(hand, { leave: true, place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => { e = way.edgeOf(hd, 'in'); return [...e.rest]; } });
      const opened = h.few('open', 3), focus = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code, cur = h.way.state().cur;      // cur: the edge as the hand finds it, before the controller goes
      const gone = h.few('gone', 5, { gone: true, closed: true }), back = [...h.few('back closed', 4, { closed: true }), ...h.many('back closed', { closed: true }), ...h.many('back closed', { closed: true })];
      report.runs.push({ run: 'edge', code: hd.code, hand, pictures: h.pictures });
      rows.push({ code: hd.code, hand, focus, open: cur ? !!cur.open : null, hasWay: cur ? !!cur.way : null, near: opened.at(-1).edge !== null, heldBack: back.some((p) => p.edge?.held), pulse: back.at(-1).pulses > gone.at(-1).pulses, use: back.some((p) => p.use), phase: h.b.phase, goneHeld: gone.some((p) => p.edge?.held) });
    }
    const f = rows.filter((r) => r.focus), k = (fn) => f.filter(fn).length;
    note('the hand at the edge of a hiding spot, the controller wholly gone for 5 pictures, back closed (every spot, both hand settings; the edge is not this change\'s)', `${f.length} runs with the spot in front; the edge taken by the closed return in ${k((r) => r.heldBack)}, its pulse given in ${k((r) => r.pulse)}, the game told \`use\` in ${k((r) => r.use)}, the body not free after more than two rules steps in ${k((r) => r.phase !== 'free')}. Where use was told: ${[...new Set(f.filter((r) => r.use).map((r) => `${r.code} (${r.open ? 'open' : 'shut'} this night${r.hasWay ? '' : ', no way to draw'}${r.phase !== 'free' ? ', body ' + r.phase : ''})`))].join(', ') || 'none'}`);
    report.edge = rows;
  }

  // THE PIECE OF A FAULT (told only): a fault made to break at the night's start (the rules' own `jobs.times`, for this
  // check's night alone), the body at it, the hand at the piece's grip, the controller gone for 5 pictures, back closed
  {
    const rules2 = structuredClone(rules); rules2.jobs.times = [0.05]; rules2.jobs.jitter = 0;
    const rows = [], part = (h, code) => { const p = h.fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)]; return t ? { kind: t.kind, held: !!(t.held ?? t.left?.held), takes: t.takes ?? t.left?.takes ?? null, far: t.far ?? t.toHome ?? t.left?.far ?? null, grip: t.home ?? t.handle ?? null, broken: p.broken } : null; };
    for (const seed of [5, 4]) for (const hand of ['left', 'right']) {
      let code = null;
      const h = open(hand, { seed, rules: rules2, warm: 40, pieces: true, leave: true,
        place: (bd, session) => { code = session.night.jobs[0]?.code ?? null; const j = bd.jobs.find((q) => q.code === code); return !!j && bd.put(j.x, j.z, j.wx, j.wz); },
        at: ({ fix }) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)], g = t?.home ?? t?.handle; if (!g) throw new Error(`${code}: no grip to put the hand at`); return [...g]; } });
      h.few('open', 3); const before = part(h, code), claimed = !!h.fix.claims(h.b);
      const gone = h.few('gone', 5, { gone: true, closed: true }), mid = part(h, code), back = h.few('back closed', 4, { closed: true }), after = part(h, code);
      h.few('open', 2); const again = (h.picture('closed', { closed: true }), part(h, code));
      report.runs.push({ run: 'piece', code, hand, pictures: h.pictures });
      rows.push({ seed, code, hand, claimed, kind: before?.kind, far: before?.far, broken: before?.broken, takesBefore: before?.takes, takesGone: mid?.takes, takesBack: after?.takes, heldBack: after?.held, toldClosed: back[0].fresh.closed, takesAgain: again?.takes, things: back.some((p) => p.grab) });
    }
    report.piece = rows;
    note('the hand at the piece of a broken fault (seed 5: the handset of J2; seed 4: the case door of J7; both hand settings), the controller wholly gone for 5 pictures, back closed (the pieces are not this change\'s)',
      rows.map((r) => `${r.code} ${r.kind} ${r.hand}: claimed ${r.claimed}, broken ${r.broken}, hand ${r.far === null || r.far === undefined ? '?' : (r.far * 1000).toFixed(0) + ' mm'} from the grip; takes before ${r.takesBefore}, while gone ${r.takesGone}, after the closed return ${r.takesBack} (held ${r.heldBack}; the step was told closed: ${r.toldClosed}); after open and a new close ${r.takesAgain}`).join('; '));
  }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XRGONE ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. Seed 1. Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
