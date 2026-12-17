// VR (the lead's mail 861, Dec 17; R413): the two lines together. One is the anchor line with `want` (mails 685, 852): a
// thing held hangs from the hand, a hand that is lost does not open, and with its grab the hand says which thing it was
// offered. The other is build's empty-hand rule (mails 817, 823, 827, 839): a grip takes nothing until it has been SEEN
// open, in this session, from a controller that is there. This check asks both of the same runs: at the start of a session
// and at the return of a controller that was wholly gone; the hand empty and the hand full; a close and an opening that
// wait between two body steps (a letting-go that is owed); each hand as the hand that uses.
//
// It plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a real
// night (seed 1), with the harness of tools/xrenter.mjs. No browser, no picture, no sound, no headset. It needs the
// night's half (a body that reads `want`): alone it stops and says so.
//
//   node tools/xrjoin.mjs                      the 9 things that can be taken up, both hand settings
//   node tools/xrjoin.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xrjoin.mjs --name=<tag>         the report's name: out/work/xrjoin-<tag>.json (it never overwrites one)
//
// A "picture" is one read of the controllers. A picture of a whole body step has its step; a part of one falls between
// two steps. "gone": the controller of the hand that uses is not among the input sources. PASS and FAIL are asked; NOTE is
// told and not asked.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { parseArgs } from 'node:util';
import { createServer } from 'vite'; import { Group, Scene, Vector3 } from 'three';
import { makeBody } from '../src/game/body.js'; import { byHandOf, atEdgeOf, wordsOf } from '../src/game/input.js';
import { openSession } from '../src/game/session.js'; import { createSim } from '../src/sim/night.js';
import { Clock, BODY_DT, BODY_PER_RULE } from '../src/core/time.js'; import { loadWorld } from './lib/world-node.mjs';

const ROOT = process.cwd(), J = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

const { values: { xr, name } } = parseArgs({ options: { xr: { type: 'string' }, name: { type: 'string' } } });
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xrjoin.mjs').trim();
const out = path.join(ROOT, 'out/work', `xrjoin-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xrjoin', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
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
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent, d: w.cur.d } : null, pulses: w.pulses, piece: pieceOf ? part(pieceOf()) : null, speed: n && source.last.throw ? source.last.throw.speed : null, armed: input.armed ?? null,
        // (this check's) what the game was told with its grab: `want` (hasWant: the intent has the field at all), and the foot told
        hasWant: !!(n && 'want' in source.last), want: n && 'want' in source.last ? source.last.want : null, foot: n ? source.last.held ?? null : null };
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

  const keep = (run, code, h, extra) => { report.runs.push({ run, code, hand: h.hand, told: extra, pictures: h.pictures }); (runs[run] ??= []).push({ code, hand: h.hand, ...extra }); return extra; };
  const runs = {};
  const tally = (run, k = 'ok') => { const rs = runs[run] ?? [], n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, n, of: rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 8).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  const steps = (q) => q.map((p) => p.steps).join(), uniq = (list) => list.filter((s, i) => i === 0 || s !== list[i - 1]).join(' > ');
  const reachOfThing = (p) => body.makers.filter((m) => m.canThrow && Math.hypot(m.x - p[0], m.z - p[2]) <= handReach(m.take, rules.hand.use) + 0.05).length;
  const FAR = (h) => { for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, p = [h.AT[0] + Math.cos(a) * 1.5, h.AT[1], h.AT[2] + Math.sin(a) * 1.5]; if (!reachOfThing(p)) return p; } throw new Error('no place in reach of nothing'); };
  if (typeof body.takeable !== 'function') { console.log('XRJOIN NOT RUN: this body has no takeable(): the night\'s half is not here'); process.exit(2); }

  // what is asked of pictures, for the thing o:
  //   quiet     nothing told, nothing in the hand: no grab, no `want` at all, no throw
  //   took      at this picture's step: the grab told, with the number of this very thing, and the body holds it
  //   carried   the thing in the hand: no grab, no `want`, no throw; at each step with a hand in the picture its foot is told
  //   let       at this picture's step: let go (a throw told), the hand then empty, no grab, no `want`
  const quiet = (list) => list.every((p) => !p.grab && !p.hasWant && !p.thrown && p.holding === -1);
  const took = (p, o) => p.steps === 1 && p.grab && p.hasWant && p.want === o.i && p.holding === o.i && !p.thrown;
  const carried = (list, o, hand = true) => list.every((p) => !p.grab && !p.hasWant && !p.thrown && p.holding === o.i && (!p.steps || (hand ? Array.isArray(p.foot) : p.foot === null)));
  const let_ = (p) => p.steps === 1 && p.thrown && !p.grab && !p.hasWant && p.holding === -1;
  const story = (list) => uniq(list.map((p) => `${p.holding >= 0 ? 'held' : 'none'}${p.grab ? ' GRAB' : ''}${p.hasWant ? ' want ' + p.want : ''}${p.thrown ? ' LET GO' + (p.speed !== null ? ' at ' + p.speed.toFixed(2) : '') : ''}`));
  const wants = (h) => h.pictures.filter((p) => p.hasWant).length, grabs = (h) => h.pictures.filter((p) => p.grab).length, throws = (h) => h.pictures.filter((p) => p.thrown).length;
  const ENTRIES = ['cold', 'again, open', 'again, closed'];

  for (const o of things) for (const hand of ['left', 'right']) {
    const P = by(o), mk = () => open(hand, { place: P.place, at: () => P.at() }), K = (run, h, extra) => keep(run, o.code, h, { ...extra, grabs: grabs(h), wants: wants(h), throws: throws(h), story: story(h.pictures) });
    const begin = (entry) => { const h = mk();
      if (entry === 'cold') for (let k = 0; k < 3; k++) h.only();
      else { h.few('before: open', 3); if (entry === 'again, closed') h.few('before: closed in the air', 3, { closed: true, at: FAR(h) }); h.quit(); }
      h.enter(); return h; };
    for (const entry of ENTRIES) {
      // 1. the start, the hand empty: an old squeeze, seen open, a new close, kept, opened
      { const h = begin(entry), old = h.many('closed (old)', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true }), on = h.many('closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2);
        K(`start, ${entry}: empty`, h, { ok: quiet(old) && quiet(opened) && took(again, o) && Array.isArray(again.foot) && carried(on, o) && let_(rel) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1 }); }
      // 2. the start, the hand empty, all before the session's first body step: the old squeeze, its opening, a NEW close and
      //    ITS opening. The step is told the new close (with its number) and takes the thing; the next step lets it go
      { const h = begin(entry), q = [h.picture('closed (old), no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('closed (new), no step', { closed: true, eighths: 2 }), h.picture('open, step', { eighths: 2 })], next = h.picture('open'), after = h.few('open', 2);
        K(`start, ${entry}: empty, a close and its opening that wait`, h, { ok: steps(q) === '0,0,0,1' && quiet(q.slice(0, 3)) && took(q[3], o) && let_(next) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: next.speed }); }
      // 3. the start, the hand empty: the old squeeze and its opening alone before the first step: nothing, and no `want`
      { const h = begin(entry), q = [h.picture('closed (old), no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('open, step', { eighths: 4 })], after = h.few('open', 2);
        K(`start, ${entry}: empty, the old squeeze and its opening wait`, h, { ok: steps(q) === '0,0,1' && quiet(q) && quiet(after) && grabs(h) + wants(h) + throws(h) === 0 }); }
    }
    // 4. a thing really in the hand across two sessions (taken by an ordinary close in the first, the number told then)
    const full = () => { const h = mk(); h.few('before: open', 2); const t = h.picture('before: closed', { closed: true }), c = h.few('before: closed', 3, { closed: true }); const okBefore = took(t, o) && carried(c, o); h.quit(); h.enter(); return { h, okBefore }; };
    { const { h, okBefore } = full(), on = h.many('closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2);
      K('start, a thing in the hand: the new pad closed, then opened', h, { ok: okBefore && carried(on, o) && let_(rel) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: rel.speed }); }
    { const { h, okBefore } = full(), gone = h.few('no controller', 5, { gone: true, closed: true }), on = h.many('there, closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2);
      K('start, a thing in the hand: no controller for 5 pictures, then there closed, then opened', h, { ok: okBefore && carried(gone, o, false) && carried(on, o) && let_(rel) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: rel.speed }); }
    { const { h, okBefore } = full(), on = h.many('open', {}), cl = h.picture('closed', { closed: true }), rel = h.picture('open');
      K('start, a thing in the hand: the new pad OPEN from its first picture (told)', h, { okBefore, keptOpen: on.every((p) => p.holding === o.i && !p.thrown), quietOpen: on.every((p) => !p.grab && !p.hasWant), closeQuiet: !cl.grab && !cl.hasWant && cl.holding === o.i, let: let_(rel) }); }
    // 5. the return of a controller that was wholly gone for more than one rules step, the hand empty
    { const h = mk(); h.few('open', 2); const gone = h.many('gone (its level closed)', { gone: true, closed: true }), back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true }), on = h.many('closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2);
      K('return: empty', h, { ok: quiet(gone) && quiet(back) && quiet(opened) && took(again, o) && carried(on, o) && let_(rel) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1 }); }
    // 6. the return, a thing in the hand: gone with the grip closed, back closed, then opened
    { const h = mk(); h.few('open', 2); const t = h.picture('closed', { closed: true }), gone = h.many('gone (its level closed)', { gone: true, closed: true }), back = h.many('back closed', { closed: true }), rel = h.picture('open'), after = h.few('open', 2);
      K('return: a thing in the hand, back closed, then opened', h, { ok: took(t, o) && carried(gone, o, false) && carried(back, o) && let_(rel) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: rel.speed }); }
    // 7. the return, a thing in the hand, the grip let go while the controller was gone: back OPEN
    { const h = mk(); h.few('open', 2); const t = h.picture('closed', { closed: true }), gone = h.many('gone (its level open)', { gone: true }), back = h.picture('back open'), after = h.few('open', 2);
      K('return: a thing in the hand, back open', h, { ok: took(t, o) && carried(gone, o, false) && let_(back) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: back.speed }); }
    // 8. the return, the hand empty, all between two body steps: back OPEN, a close and its opening that wait
    { const h = mk(); h.few('open', 2); const gone = h.many('gone (its level closed)', { gone: true, closed: true }), q = [h.picture('back open, no step', { eighths: 2 }), h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('open, step', { eighths: 2 })], next = h.picture('open'), after = h.few('open', 2);
      K('return: empty, back open, a close and its opening that wait', h, { ok: steps(q) === '0,0,0,1' && quiet(gone) && quiet(q.slice(0, 3)) && took(q[3], o) && let_(next) && quiet(after) && grabs(h) === 1 && wants(h) === 1 && throws(h) === 1, speed: next.speed }); }
    // 9. the return, the hand empty: back CLOSED and opened between two body steps (the old squeeze and its opening): nothing
    { const h = mk(); h.few('open', 2); const gone = h.many('gone (its level closed)', { gone: true, closed: true }), q = [h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('open, step', { eighths: 4 })], after = h.few('open', 2);
      K('return: empty, back closed and opened between two steps', h, { ok: steps(q) === '0,0,1' && quiet(gone) && quiet(q) && quiet(after) && grabs(h) + wants(h) + throws(h) === 0 }); }
    // 10. (told) the return, a thing in the hand: back closed, opened and closed again between two body steps
    { const h = mk(); h.few('open', 2); const t = h.picture('closed', { closed: true }), gone = h.many('gone (its level closed)', { gone: true, closed: true }), q = [h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('open, no step', { eighths: 2 }), h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })], on = h.many('closed', { closed: true });
      K('return: a thing in the hand, back closed, opened and closed again between two steps (told)', h, { took: took(t, o), kept: carried(gone, o, false), short: story([...q, ...on]) }); }
  }

  const N = things.length * 2;
  { const all = Object.values(runs).flat(), orphan = report.runs.reduce((n, r) => n + r.pictures.filter((p) => p.hasWant !== p.grab).length, 0), wrong = report.runs.reduce((n, r) => n + r.pictures.filter((p) => p.grab && p.holding !== p.want).length, 0);
    note('the runs', `${report.runs.length} runs of ${N} (thing, hand) each, ${report.runs.reduce((n, r) => n + r.pictures.length, 0)} pictures; grabs told ${all.reduce((n, r) => n + r.grabs, 0)}, wants told ${all.reduce((n, r) => n + r.wants, 0)}, throws told ${all.reduce((n, r) => n + r.throws, 0)}`);
    line(orphan === 0, 'in every picture of every run: a `want` is told with a grab and only with a grab', `pictures with one and not the other: ${orphan}`);
    line(wrong === 0, 'in every picture of every run with a grab: the thing the body holds after that step is the number told', `not so: ${wrong}`); }
  for (const entry of ENTRIES) {
    { const t = tally(`start, ${entry}: empty`); line(t.all, `start, ${entry}, the hand empty: the grip closed from the session's first picture for more than one rules step: no grab, no \`want\`, nothing taken; seen open: nothing; a new close: one grab with that thing's number, taken, its foot told from that step; kept closed: carried; opened: let go once`, t.say); }
    { const t = tally(`start, ${entry}: empty, a close and its opening that wait`), sp = (runs[`start, ${entry}: empty, a close and its opening that wait`] ?? []).map((r) => r.speed); line(t.all, `start, ${entry}, the hand empty, all before the session's first body step: the old squeeze, its opening, a new close and its opening: the step is told the new close with its number and takes the thing, the next step lets it go, once`, `${t.say}; speeds ${Math.min(...sp.map(Number)).toFixed(2)} to ${Math.max(...sp.map(Number)).toFixed(2)} m/s`); }
    { const t = tally(`start, ${entry}: empty, the old squeeze and its opening wait`); line(t.all, `start, ${entry}, the hand empty: the old squeeze and its opening alone before the first step: no grab, no \`want\`, no throw, then or after`, t.say); }
  }
  const sayRun = (run, text, withSpeed) => { const t = tally(run), sp = (runs[run] ?? []).map((r) => Number(r.speed)); line(t.all, text, t.say + (withSpeed ? `; speeds ${Math.min(...sp).toFixed(2)} to ${Math.max(...sp).toFixed(2)} m/s` : '')); };
  sayRun('start, a thing in the hand: the new pad closed, then opened', 'a thing in the hand across two sessions (taken in the first, its number told then), the new pad closed: carried, no grab, no `want`, no throw, its foot told at each step; opened: let go once', true);
  sayRun('start, a thing in the hand: no controller for 5 pictures, then there closed, then opened', 'the same, the controller not there for the new session\'s first 5 pictures (no foot told then), then there closed: carried; opened: let go once', true);
  { const rs = runs['start, a thing in the hand: the new pad OPEN from its first picture (told)'] ?? [], c = (k) => rs.filter((r) => r[k]).length;
    note('a thing in the hand across two sessions, the new pad OPEN from its first picture (told, not asked: the lead\'s ruling of the anchor line; no opening is read of a grip not seen closed in this session)', `still the body\'s and not thrown while open in ${c('keptOpen')} of ${rs.length}; no grab and no \`want\` while open in ${c('quietOpen')}; the grip then closing tells no grab and no \`want\` in ${c('closeQuiet')}; opened after that: let go in ${c('let')}`); }
  sayRun('return: empty', 'the controller wholly gone for more than one rules step (its level closed), the hand empty, back closed in reach for more than one rules step: no grab, no `want`, nothing taken; seen open: nothing; a new close: one grab with that thing\'s number, taken; kept; opened: let go once');
  sayRun('return: a thing in the hand, back closed, then opened', 'a thing in the hand, the controller wholly gone for more than one rules step: carried (no foot told), no throw; back closed: carried, the foot told again, no second grab, no `want`; opened: let go once', true);
  sayRun('return: a thing in the hand, back open', 'a thing in the hand, the controller wholly gone, the grip let go meanwhile: carried while gone; back open: let go once at that step, no grab, no `want`', true);
  sayRun('return: empty, back open, a close and its opening that wait', 'the hand empty, gone, then all between two body steps: back OPEN, a close, its opening: the step is told the close with its number and takes the thing, the next step lets it go, once', true);
  sayRun('return: empty, back closed and opened between two steps', 'the hand empty, gone, back CLOSED and opened between two body steps (the old squeeze and its opening): no grab, no `want`, no throw, then or after');
  { const rs = runs['return: a thing in the hand, back closed, opened and closed again between two steps (told)'] ?? [], kinds = new Map(); for (const r of rs) kinds.set(r.short, (kinds.get(r.short) ?? 0) + 1);
    note('a thing in the hand, gone, back closed, opened and closed again between the same two body steps (told, not asked)', [...kinds].map(([s, n]) => `[${s}] ${n}`).join('; ')); }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XRJOIN ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes. ${report.runs.length} runs.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. Seed 1. Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
