// VR (the lead's mail 827, Dec 17; R413): the edge of a hiding spot and the pieces of a fault, and a controller that was
// wholly gone. A grip that is closed when its controller comes back from being wholly gone (it was not among the session's
// input sources: no button told, no place) starts no hold: no edge of a hiding spot is taken, no piece of a fault, until
// that grip has been SEEN open and has closed again. It is the state that keeps such a grip from taking up a thing
// (tools/xrgone.mjs, mails 817 and 823), not a second one. A hold that was never ended (the controller gone and back between
// two body steps) goes on. The trigger, the start, the headset's menu, the hands changed over, a thing carried, the other
// hand (the wheel) and the keys are as they were.
//
// This check plays the controller's pictures into the real src/xr input, hands, fix, way and source, the real body and a
// real night, as tools/xrgone.mjs does. No browser, no picture, no sound, no headset.
//
//   node tools/xrback.mjs                      every hiding spot, the handset (J2), the wheel (J4), the case door (J7); both hand settings
//   node tools/xrback.mjs --xr=<40 hex>        the same lines with src/xr as it is at that commit (the modules before)
//   node tools/xrback.mjs --name=<tag>         the report's name: out/work/xrback-<tag>.json (it never overwrites one)
//   node tools/xrback.mjs --compare=a.json,b.json   which runs tell the game, the edges and the pieces the same in every picture
//
// A "picture" is one read of the controllers. A picture of a whole body step has its step; a picture of an eighth of one
// falls between two steps. "gone": the controller is not among the input sources. "no pose": it is, with its buttons, and
// gives no place. PASS and FAIL are asked; NOTE is told and not asked. CONTROL: a line that must hold with the modules
// before as well.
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
  const told = (p) => JSON.stringify([p.steps, p.grab, p.thrown, p.use, p.holding, p.phase, p.fresh?.closed ?? null, p.edge?.held ?? null, p.edge ? p.edge.d.toFixed(9) : null, p.pulses, p.piece ? [p.piece.held, p.piece.takes, p.piece.lets, p.piece.heldR, p.piece.takesR, p.piece.prog] : null]);
  const other = new Map(b.runs.map((r) => [key(r), r])), groups = new Map(); let same = 0, differ = 0;
  for (const r of a.runs) { const q = other.get(key(r)), ok = !!q && q.pictures.length === r.pictures.length && r.pictures.every((p, i) => told(p) === told(q.pictures[i])); ok ? same++ : differ++;
    const g = groups.get(r.run) ?? { n: 0, bad: 0, first: null }; g.n++; if (!ok) { g.bad++; g.first ??= `${r.code} ${r.hand}: ${q ? 'picture ' + r.pictures.findIndex((p, i) => told(p) !== told(q.pictures[i] ?? {})) : 'no such run'}`; } groups.set(r.run, g); }
  for (const [run, g] of groups) console.log(`${g.bad ? 'DIFFER' : 'SAME  '}  ${run}: ${g.n - g.bad} of ${g.n} runs tell the game, the pieces and the edges the same in every picture${g.bad ? ` (first: ${g.first})` : ''}`);
  console.log(`${a.xr.slice(0, 8)} against ${b.xr.slice(0, 8)}: ${same} runs the same, ${differ} differ (${a.runs.length} runs in the first, ${b.runs.length} in the second)`);
  process.exit(0);
}
if (xr && !/^[0-9a-f]{40}$/.test(xr)) throw new Error('--xr wants the whole 40 characters of a commit');
const base = git('rev-parse', 'HEAD').trim(), dirty = git('status', '--porcelain', '--', 'src', 'config', 'data', 'tools/xrback.mjs').trim();
const out = path.join(ROOT, 'out/work', `xrback-${name ?? (xr ? xr.slice(0, 8) : 'after')}.json`);
if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} is there already: give another --name`);

const map = J('data/map.json'), rules = J('config/rules.json'), world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world;
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8'))), sim = createSim(world), body = makeBody({ map, rules, nav, sight, free });
const things = body.makers.filter((m) => m.canThrow).map((m) => ({ ...m }));      // (copies: a thing taken up moves)
const MODULES = ['numbers', 'way', 'hands', 'input', 'body', 'fix'].map((n) => `src/xr/${n}.js`), replaced = new Set();
const server = await createServer({ configFile: false, publicDir: false, appType: 'custom', server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true },
  plugins: [{ name: 'xrback', enforce: 'pre', load(id) { const p = path.relative(ROOT, id); if (xr && MODULES.includes(p)) { replaced.add(p); return git('show', `${xr}:${p}`); } } }] });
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
        fresh, edge: w.cur ? { held: !!w.cur.held, spent: !!w.cur.spent, d: w.cur.d } : null, pulses: w.pulses, piece: pieceOf ? part(pieceOf()) : null };
      pictures.push(row); return row;
    }
    const many = (tag, o) => { const from = b.steps, got = []; while (b.steps <= from + BODY_PER_RULE + 1) got.push(picture(tag, o)); return got; };
    const few = (tag, k, o) => Array.from({ length: k }, () => picture(tag, o));
    return { picture, many, few, pictures, b, r, input, hands, way, fix, source, session, swap: () => { XR.hands.light = XR.hands.light === 'left' ? 'right' : 'left'; c = pads.find((x) => x !== c); }, pads, hand, get AT() { return AT; },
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
  const tally = (run, k = 'ok', only = null) => { const rs = (runs[run] ?? []).filter((r) => !only || only(r)), n = rs.filter((r) => r[k]).length; return { all: rs.length > 0 && n === rs.length, n, of: rs.length, say: `${n} of ${rs.length}${n === rs.length ? '' : ' (not: ' + rs.filter((r) => !r[k]).slice(0, 8).map((r) => `${r.code} ${r.hand}`).join(', ') + ')'}` }; };
  const steps = (q) => q.map((p) => p.steps).join();

  // THE EDGE OF A HIDING SPOT: every spot, both hand settings. The body stood before the spot as tools/xrgone.mjs stands it,
  // the hand at the edge's own place (way.edgeOf). A spot is judged where the game has it in front of the body and the edge
  // is claimed there (way.state().cur) after three open pictures.
  const reachOfThing = (p) => body.makers.filter((m) => m.canThrow && Math.hypot(m.x - p[0], m.z - p[2]) <= handReach(m.take, rules.hand.use)).length;
  const edgeRows = [];
  for (const hd of body.hides) for (const hand of ['left', 'right']) {
    const len = Math.hypot(hd.x - hd.ex, hd.z - hd.ez) || 1, ux = (hd.x - hd.ex) / len, uz = (hd.z - hd.ez) / len;
    const spot = { leave: true, place: (bd) => bd.put(hd.ex - ux * 0.4, hd.ez - uz * 0.4, hd.x, hd.z) || bd.put(hd.ex, hd.ez, hd.x, hd.z), at: ({ way }) => [...way.edgeOf(hd, 'in').rest] };
    let seed = 1;
    const start = (k = 3) => { const h = open(hand, { ...spot, seed }); h.opened = h.few('open', k); h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code; h.cur = h.way.state().cur; h.p0 = h.cur ? h.way.state().pulses : 0; return h; };
    // the edge taken at this picture: a picture with its step, the edge held after it
    const took = (p) => p.steps === 1 && !!p.edge?.held && !p.grab && p.holding < 0;
    // nothing done: the edge not held, no pulse, the game told no use and no grab, nothing taken up or thrown, the body free
    const quiet = (h, list) => list.every((p) => !p.edge?.held && p.pulses === h.p0 && !p.use && !p.grab && !p.thrown && p.holding < 0 && p.phase === 'free');
    // the night: seed 1, or the first of seeds 2 to 40 in which the game has this spot in front of the body with its edge
    // claimed (a spot whose thing is away in the night of seed 1: its cover gone, R396)
    let probe = start();
    for (let k = 2; k <= 40 && !(probe.front && probe.cur); k++) { seed = k; const q = start(); if (q.front && q.cur) probe = q; else if (k === 40) seed = 1; }
    const row = { code: hd.code, hand, seed, front: probe.front, claimed: !!probe.cur, kind: probe.cur?.kind ?? null, open: probe.cur ? !!probe.cur.open : null, stroke: probe.cur && probe.cur.open && probe.cur.way ? probe.cur.need : 0, thingsInReach: reachOfThing(probe.AT) };
    edgeRows.push(row);
    if (!row.front || !row.claimed) { skipped.push(`${hd.code} ${hand}`); continue; }
    const need = row.stroke, P = (x) => [probe.cur.rest[0] + probe.cur.way[0] * x, probe.cur.rest[1], probe.cur.rest[2] + probe.cur.way[2] * x];
    const E = (run, h, extra) => keep(run, hd.code, h, extra);

    // controls: the controller there all the time
    { const h = start(); const p = h.picture('closed', { closed: true }), after = h.many('closed', { closed: true });
      E('edge: plain close', h, { ok: quiet(h, h.opened) && took(p), pulsed: p.pulses === h.p0 + 1, used: p.use, entered: after.some((q) => q.phase !== 'free') }); }
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 4 }), h.picture('closed, step', { closed: true, eighths: 4 })];
      E('edge: close between steps', h, { ok: steps(q) === '0,1' && !q[0].edge?.held && took(q[1]) }); }
    // gone, back closed; then open; then closed
    { const h = start(); const gone = h.few('gone', 5, { gone: true, closed: true }), back = [...h.few('back closed', 4, { closed: true }), ...h.many('back closed', { closed: true }), ...h.many('back closed', { closed: true })];
      const opened = h.few('open', 2), again = h.picture('closed', { closed: true }), after = h.many('closed', { closed: true });
      E('edge: gone, back closed', h, { ok: quiet(h, gone) && quiet(h, back), okOpen: quiet(h, opened), okAgain: took(again), heldBack: back.some((p) => p.edge?.held), pulsedBack: back.at(-1).pulses > h.p0, usedBack: back.some((p) => p.use), leftFree: back.some((p) => p.phase !== 'free'),
        pulsedAgain: again.pulses === h.p0 + 1, usedAgain: again.use, entered: after.some((q) => q.phase !== 'free') }); }
    // gone, back closed; then opened and closed again between the same two body steps (the step never sees it open): told
    { const h = start(); h.few('gone', 5, { gone: true, closed: true }); const back = h.many('back closed', { closed: true });
      const q = [h.picture('open, no step', { eighths: 4 }), h.picture('closed, step', { closed: true, eighths: 4 })], on = h.few('closed', 2, { closed: true }), opened = h.few('open', 1), again = h.picture('closed', { closed: true });
      E('edge: gone, back closed, open and closed between steps', h, { quietBack: quiet(h, back), took: steps(q) === '0,1' && took(q[1]), tookLater: on.some((p) => p.edge?.held), tookAgain: took(again) }); }
    // the grip open, the controller gone and back closed between the same two body steps
    { const h = start(); const q = [h.picture('open, no step', { eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      const back = h.many('closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      E('edge: open, gone and back closed between steps', h, { ok: steps(q) === '0,0,0,1' && quiet(h, q) && quiet(h, back), okAgain: quiet(h, opened) && took(again) }); }
    // a close that waits, gone and back closed, all between the same two steps (no hold had begun)
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      const back = h.many('closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      E('edge: waiting close, gone and back closed between steps', h, { ok: steps(q) === '0,0,0,1' && quiet(h, q) && quiet(h, back), okAgain: quiet(h, opened) && took(again) }); }
    // a close that waits, gone, back OPEN, closed again, all between two steps: the real new press
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('gone, no step', { gone: true, eighths: 1 }), h.picture('back open, no step', { eighths: 1 }), h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('closed, step', { closed: true, eighths: 4 })];
      E('edge: waiting close, gone, back open, closed between steps', h, { ok: steps(q) === '0,0,0,0,1' && quiet(h, q.slice(0, 4)) && took(q[4]) }); }
    // a close that waits, gone between the same two steps and still gone at the step; then back closed
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('gone, step', { gone: true, closed: true, eighths: 4 })];
      const back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
      E('edge: waiting close, gone, step', h, { ok: steps(q) === '0,0,1' && quiet(h, q) && quiet(h, back), okAgain: quiet(h, opened) && took(again) }); }
    // the place alone lost (the controller there, its buttons told)
    { const h = start(); const lost = h.few('no pose, open', 5, { seen: false }), p = h.picture('pose back, closed', { closed: true }); E('edge: no pose with the grip open, back, closed', h, { ok: quiet(h, lost) && took(p) }); }
    { const h = start(); const lost = h.few('no pose, closed', 5, { seen: false, closed: true }), back = h.many('pose back, closed', { closed: true }), opened = h.few('open', 2), p = h.picture('closed', { closed: true });
      E('edge: no pose, closed meanwhile, back closed', h, { ok: quiet(h, lost) && quiet(h, back), okAgain: quiet(h, opened) && took(p) }); }
    { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('no pose, no step', { closed: true, seen: false, eighths: 2 }), h.picture('pose back, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
      E('edge: waiting close, no pose and back between steps', h, { ok: steps(q) === '0,0,0,1', took: took(q[3]) }); }
    // a hold (a spot whose edge is moved: open tonight, with a way)
    if (need > 0) {
      const half = P(need / 2), whole = P(need + 0.005), at = (p, x) => !!p.edge?.held && Math.abs(p.edge.d - x) < 1e-6;
      { const h = start(); const t = h.picture('closed', { closed: true }), pull = h.few('closed, half the stroke', 2, { closed: true, at: half }), end = h.few('closed, the whole stroke', 2, { closed: true, at: whole });
        E('edge: held, pulled the whole stroke', h, { ok: took(t) && at(pull.at(-1), need / 2) && end.some((p) => p.use) && end.at(-1).pulses === h.p0 + 1 }); }
      { const h = start(); const t = h.picture('closed', { closed: true }), pull = h.few('closed, half the stroke', 2, { closed: true, at: half });
        const q = [h.picture('gone, no step', { gone: true, closed: true, eighths: 2, at: half }), h.picture('back closed, no step', { closed: true, eighths: 2, at: half }), h.picture('closed, step', { closed: true, eighths: 4, at: half })];
        const end = h.few('closed, the whole stroke', 2, { closed: true, at: whole });
        E('edge: held, gone and back closed between steps, pulled on', h, { ok: took(t) && at(pull.at(-1), need / 2) && steps(q) === '0,0,1' && at(q[2], need / 2) && q.every((p) => p.pulses === h.p0 && !p.use) && end.some((p) => p.use) && end.at(-1).pulses === h.p0 + 1 }); }
      { const h = start(); const t = h.picture('closed', { closed: true }), pull = h.few('closed, half the stroke', 2, { closed: true, at: half });
        const gone = h.many('gone', { gone: true, closed: true, at: half }), back = [...h.few('back closed', 2, { closed: true, at: half }), ...h.few('closed, the whole stroke', 3, { closed: true, at: whole }), ...h.many('closed, the whole stroke', { closed: true, at: whole })];
        const opened = h.few('open', 2, { at: half }), handle = h.way.state().cur?.handle ?? null, again = handle ? h.picture('closed', { closed: true, at: handle }) : null;
        E('edge: held, gone for a step, back closed', h, { ok: took(t) && at(pull.at(-1), need / 2) && gone.every((p) => !p.edge?.held && p.pulses === h.p0 && !p.use) && quiet(h, back), okAgain: quiet(h, opened) && !!again && took(again),
          heldBack: back.some((p) => p.edge?.held), pulsedBack: back.at(-1).pulses > h.p0 }); }
    }
    // a thing carried: the edge is taken by the trigger (the grip is closed on the thing)
    {
      const o = things[0], near = by(o);
      // (each its own night, so that the control is compared by itself)
      const carry = () => { const h = open(hand, { leave: true, place: near.place, at: near.at, seed }); h.few('by the thing, open', 2); const tk = h.picture('by the thing, closed', { closed: true });
        h.carried = tk.steps === 1 && tk.grab && h.b.holding === o.i;
        h.go(spot.place, spot.at); h.held = h.few('closed on the thing', 3, { closed: true }); h.p0 = h.way.state().pulses; h.cur = h.way.state().cur; h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code;
        h.p = h.picture('the trigger down', { closed: true, trigger: true }); return h; };
      { const h = carry(), p = h.p, after = h.few('the trigger down', 2, { closed: true, trigger: true });
        E('edge: a thing carried, the trigger', h, { ok: h.carried && h.front && !!h.cur && h.held.every((q) => !q.edge?.held && q.holding === o.i && q.pulses === h.p0) && p.steps === 1 && !!p.edge?.held && p.holding === o.i && !p.thrown && after.every((q) => q.holding === o.i && !q.thrown), carried: h.carried, front: h.front }); }
      const h = carry();
      const gone = h.many('gone', { gone: true, closed: true, trigger: true }), back = h.many('back, the grip closed and the trigger down', { closed: true, trigger: true });
      const s = (list) => [...new Set(list.map((q) => `${q.holding === o.i ? 'thing held' : q.holding < 0 ? 'no thing' : 'other'}${q.thrown ? ', THROW' : ''}${q.grab ? ', GRAB' : ''}${q.edge?.held ? ', edge held' : ''}`))].join(' > ');
      E('edge: a thing carried, gone, back with the grip closed and the trigger down', h, { gone: s(gone), back: s(back) });
    }
    // a thing lying in reach of the hand at the edge (carried there and let go): a closing that takes no edge must not fall
    // through to the thing. Judged where the thing does come to lie in reach of the hand's place at the edge.
    {
      const lay = () => { const o = things.find((m) => m.kind !== 'shatter') ?? things[0], near = by(o), h = open(hand, { leave: true, place: near.place, at: near.at, seed }); h.few('by the thing, open', 2); h.picture('by the thing, closed', { closed: true });
        h.go(spot.place, spot.at); h.few('closed on the thing', 2, { closed: true }); h.many('open: the thing let go'); h.many('open');
        h.lies = h.b.holding < 0 && reachOfThing(h.AT) > 0 && h.hands.state.canTake === true; h.front = h.b.focus?.kind === 'hide' && h.b.focus.o?.code === hd.code; h.cur = h.way.state().cur; h.p0 = h.way.state().pulses; { const m = body.makers[o.i]; h.lay = { broken: !!m.broken, far: Math.hypot(m.x - h.AT[0], m.z - h.AT[2]), reach: handReach(m.take, rules.hand.use), canTake: h.hands.state.canTake, kind: m.kind ?? null }; } return h; };
      const what = (list) => (list.some((q) => q.edge?.held) ? 'the edge' : list.some((q) => q.grab || q.holding >= 0) ? 'the thing' : 'nothing');
      const c = lay(), plain = what([c.picture('closed', { closed: true }), ...c.few('closed', 2, { closed: true })]);
      const h = lay(), gone = h.few('gone', 5, { gone: true, closed: true }), back = [...h.few('back closed', 4, { closed: true }), ...h.many('back closed', { closed: true })];
      const opened = h.few('open', 2), again = what([h.picture('closed', { closed: true }), ...h.few('closed', 2, { closed: true })]);
      E('edge: a thing lying in reach, gone, back closed', h, { lies: c.lies && h.lies && c.front && h.front && !!c.cur && !!h.cur, ok: quiet(h, gone) && quiet(h, back), okAgain: quiet(h, opened) && again === plain && plain !== 'nothing', plain, again, lay: h.lay });
    }
    // the start, the menu and the hands changed over: told, not asked (not this change's)
    { const h = open(hand, { ...spot, seed }); const p = h.picture('closed', { closed: true }); E('edge: cold, the first picture of all, closed', h, { took: took(p) }); }
    { const h = start(); h.input.reset(); h.hands.reset?.(); const gone = h.few('gone', 5, { gone: true, closed: true }), p = h.picture('there, closed', { closed: true }); E('edge: session start (input.reset), no controller for 5 pictures, then closed', h, { took: took(p) }); }
    { const h = start(); h.few('menu', 5, { closed: true, menu: true }); const p = h.picture('read again, closed', { closed: true }); E('edge: menu up (not read), closed meanwhile', h, { took: took(p) }); }
    { const h = start(); const other = h.pads.find((p) => p.handedness !== hand); Object.assign(other.gamepad.buttons[1], { pressed: true, value: 1 }); h.few('open, the other closed', 2); h.swap(); const p = h.picture('changed over, closed', { closed: true }), on = h.few('closed', 2, { closed: true });
      E('edge: hands changed over, the new hand closed', h, { took: took(p) || on.some((q) => q.edge?.held) }); }
  }
  report.edge = edgeRows; report.skipped = skipped;
  XR.hands.light = lightAtStart;

  const judged = edgeRows.filter((r) => r.front && r.claimed), spots = new Set(judged.map((r) => r.code)).size, both = `${spots} spots in front of the body of ${body.hides.length}, both hand settings: ${judged.length} runs`;
  note('the spots judged', `${both}; not judged (the game has no such spot in front of the body where it is stood, or no edge is claimed there tonight): ${skipped.join(', ') || 'none'}. Nights other than seed 1: ${[...new Set(judged.filter((r) => r.seed !== 1).map((r) => `${r.code} seed ${r.seed}`))].join(', ') || 'none'}. Edges that are only taken (no stroke): ${[...new Set(judged.filter((r) => !r.stroke).map((r) => r.code))].join(', ') || 'none'}. A thing that can be taken up lies in reach of the hand's place at the edge in ${judged.filter((r) => r.thingsInReach > 0).length} of ${judged.length} runs`);
  { const a = tally('edge: plain close'), b = tally('edge: close between steps'); line(a.all && b.all, 'CONTROL the controller there all the time: the grip closing at the edge takes it at that step; closing at a picture between two body steps takes it at the next step', `${a.say}; ${b.say}`); }
  { const t = tally('edge: gone, back closed'); line(t.all, 'the controller of the hand that uses wholly gone for 5 pictures (grip closed meanwhile), back closed at the edge for more than two rules steps: the edge not taken, no pulse, the game told no use and no grab, nothing taken up, the body stays free', t.say); }
  { const a = tally('edge: gone, back closed', 'okOpen'), b = tally('edge: gone, back closed', 'okAgain'); line(a.all && b.all, 'then the grip is seen open: nothing; and closes again: the edge taken at that step', `open ${a.say}; closed ${b.say}`); }
  { const only = (r) => ['H2', 'H9', 'H16'].includes(r.code), a = tally('edge: gone, back closed', 'ok', only), rs = (runs['edge: gone, back closed'] ?? []).filter(only), c = (runs['edge: plain close'] ?? []).filter(only);
    line(a.all && rs.every((r) => !r.leftFree && !r.usedBack && r.usedAgain && r.entered) && c.every((r) => r.ok && r.used && r.entered), 'H2, H9, H16 (the edge is only taken: the take is the use): the closed return does not start the hiding; the grip opened and closed again does, as a plain close does',
      `closed return quiet ${a.say}; left free while closed ${rs.filter((r) => r.leftFree).length}; open and closed again: use told ${rs.filter((r) => r.usedAgain).length}, the body starts to hide ${rs.filter((r) => r.entered).length} of ${rs.length}; plain close: ${c.filter((r) => r.used && r.entered).length} of ${c.length}`); }
  { const run = 'edge: gone, back closed, open and closed between steps';
    note('after a closed return, the grip opened and closed again at pictures between the same two body steps (no step sees it open; told, not asked)', `the edge taken at that step in ${tally(run, 'took').say}, in the two steps after in ${tally(run, 'tookLater').say}; then open for one whole step and closed: taken in ${tally(run, 'tookAgain').say}`); }
  { const a = tally('edge: open, gone and back closed between steps'), b = tally('edge: open, gone and back closed between steps', 'okAgain'); line(a.all && b.all, 'the grip open, the controller gone and back closed between the same two body steps: the step takes no edge, nor the steps after with the grip still closed; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const a = tally('edge: waiting close, gone and back closed between steps'), b = tally('edge: waiting close, gone and back closed between steps', 'okAgain'); line(a.all && b.all, 'a close at the edge that waits, the controller gone and back closed, all between the same two body steps (no hold had begun): no edge taken; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const t = tally('edge: waiting close, gone, back open, closed between steps'); line(t.all, 'a close that waits, gone, back OPEN, closed again, all between two steps: the edge taken at the step (the grip was seen open after it came back)', t.say); }
  { const a = tally('edge: waiting close, gone, step'), b = tally('edge: waiting close, gone, step', 'okAgain'); line(a.all && b.all, 'a close that waits, the controller gone between the same two steps and still gone at the step: nothing; back closed: nothing; open, closed: taken', `${a.say}; then ${b.say}`); }
  { const a = tally('edge: no pose with the grip open, back, closed'), b = tally('edge: no pose, closed meanwhile, back closed'), c = tally('edge: no pose, closed meanwhile, back closed', 'okAgain');
    line(a.all && b.all && c.all, 'the place alone lost (the controller there, its buttons told), as it was: lost with the grip open and closed when the place is back: taken; closed while it is lost and back still closed: nothing, then open, closed: taken', `${a.say}; ${b.say}; then ${c.say}`); }
  note('a close that waits, the place alone lost and back between the same two steps', `the edge taken at the step in ${tally('edge: waiting close, no pose and back between steps', 'took').say}`);
  { const a = tally('edge: held, pulled the whole stroke'), b = tally('edge: held, gone and back closed between steps, pulled on'); line(a.all && b.all, 'a hold (the spots whose edge is moved): held and pulled the whole stroke: one pulse; the same with the controller gone and back closed between two body steps half way (the hold never ended): still held at the same place, pulled on, one pulse', `${a.say}; ${b.say}`); }
  { const a = tally('edge: held, gone for a step, back closed'), b = tally('edge: held, gone for a step, back closed', 'okAgain'); line(a.all && b.all, 'a hold, the controller gone for more than one rules step (the hold ended), back closed where it was and carried the whole stroke closed: not taken again, no pulse; open, closed at the edge: taken', `${a.say}; then ${b.say}`); }
  { const lies = (r) => r.lies, a = tally('edge: a thing lying in reach, gone, back closed', 'ok', lies), b = tally('edge: a thing lying in reach, gone, back closed', 'okAgain', lies), rs = (runs['edge: a thing lying in reach, gone, back closed'] ?? []).filter(lies);
    line(a.all && b.all, 'a thing that can be taken up lying in reach of the hand at the edge (carried there and let go), the controller gone, back closed: neither the edge nor the thing is taken, the game told no use and no grab; open, closed: what a plain close takes there', `${a.say}; then ${b.say}; a plain close takes ${[...new Set(rs.map((r) => r.plain))].join(' | ') || 'none judged'}; judged ${rs.length} of ${(runs['edge: a thing lying in reach, gone, back closed'] ?? []).length} runs (the thing came to lie in reach)`); }
  { const t = tally('edge: a thing carried, the trigger'); line(t.all, 'CONTROL a thing in the hand: the trigger at the edge takes it, the thing stays in the hand', t.say); }
  { const rs = runs['edge: a thing carried, gone, back with the grip closed and the trigger down'] ?? [], kinds = (k) => [...new Set(rs.map((r) => r[k]))].join(' | ');
    note('a thing carried, the edge held by the trigger, the controller wholly gone for more than one rules step, back with the grip closed and the trigger down (told, not asked)', `while gone: ${kinds('gone')}; back: ${kinds('back')}`); }
  for (const run of ['edge: cold, the first picture of all, closed', 'edge: session start (input.reset), no controller for 5 pictures, then closed', 'edge: menu up (not read), closed meanwhile', 'edge: hands changed over, the new hand closed'])
    note(`${run} (told, not asked: not this change's)`, `the edge taken in ${tally(run, 'took').say}`);

  // THE PIECE OF A FAULT: a fault made to break at the night's start (the rules' own `jobs.times`, for this check's night
  // alone), the body at it, the hand at the piece's grip. J2 the handset, J4 the wheel (the left hand at the top of the rim,
  // the right at the bottom), J7 the case door: each judged only where a plain close is first seen to take it.
  {
    const rules2 = structuredClone(rules); rules2.jobs.times = [0.05]; rules2.jobs.jitter = 0;
    const firstOf = (seed) => { let code = null; try { open('left', { seed, rules: rules2, warm: 40, leave: true, place: (bd, session) => { code = session.night.jobs[0]?.code ?? null; return true; }, at: [0, 1, 0] }); } catch { /* no night */ } return code; };
    const seeds = {}; for (let seed = 1; seed <= 60 && !(seeds.J2 && seeds.J4 && seeds.J7); seed++) { const c = firstOf(seed); if (c && !seeds[c]) seeds[c] = seed; }
    report.seeds = seeds;
    const pieceRows = [];
    for (const code of ['J2', 'J4', 'J7']) for (const hand of ['left', 'right']) {
      const seed = seeds[code]; if (!seed) { pieceRows.push({ code, hand, seed: null }); continue; }
      let rim = null;
      const gripOf = (fix) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)]; if (t?.centre && t.r) { rim = [t.centre[0], t.centre[1] - t.r, t.centre[2]]; return [t.centre[0], t.centre[1] + t.r, t.centre[2]]; } const g = t?.home ?? t?.handle; if (!g) throw new Error(`${code}: no grip to put the hand at`); return [...g]; };
      // the hand is at the piece's own grip at every picture it does not hold it (the case door's handle moves by itself as the
      // fault breaks); a piece held stays where the hand took it
      const heldNow = (fix) => { const p = fix.state().pieces[code], t = p?.parts[Math.max(0, p.turn)]; return !!(t?.held ?? t?.left?.held); };
      const start = () => { const h = open(hand, { seed, rules: rules2, warm: 40, pieces: true, leave: true, pieceOf: () => code, follow: ({ fix }) => (heldNow(fix) ? null : gripOf(fix)),
        place: (bd, session) => { if (session.night.jobs[0]?.code !== code) return false; const j = bd.jobs.find((q) => q.code === code); return !!j && bd.put(j.x, j.z, j.wx, j.wz); }, at: ({ fix }) => gripOf(fix) });
        h.opened = h.few('open', 3); h.claimed = !!h.fix.claims(h.b); h.t0 = h.opened.at(-1).piece; return h; };
      const K = (run, h, extra) => keep(run, code, h, extra);
      // taken at this picture by the hand that uses: one more take than before, held
      const took = (p, before) => p.steps === 1 && !!p.piece?.held && p.piece.takes === before.takes + 1 && !p.grab && p.holding < 0;
      // nothing done: not held, no take more, the game told no use and no grab, nothing taken up, the fault's count not gone on
      const quiet = (h, list) => list.every((p) => p.piece && !p.piece.held && p.piece.takes === h.t0.takes && !p.use && !p.grab && !p.thrown && p.holding < 0 && p.piece.broken && p.piece.prog <= h.t0.prog + 1e-9);
      const probe = start(), ctl = probe.picture('closed', { closed: true });
      const row = { code, hand, seed, claimed: probe.claimed, kind: probe.t0?.kind ?? null, far: probe.t0?.far ?? null, broken: probe.t0?.broken ?? null, ordinary: !!probe.t0 && took(ctl, probe.t0) };
      pieceRows.push(row); K('piece: plain close', probe, { ok: row.ordinary });
      if (!row.ordinary) continue;
      { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 4 }), h.picture('closed, step', { closed: true, eighths: 4 })]; K('piece: close between steps', h, { ok: steps(q) === '0,1' && took(q[1], h.t0) }); }
      { const h = start(); const gone = h.few('gone', 5, { gone: true, closed: true }), back = [...h.few('back closed', 4, { closed: true }), ...h.many('back closed', { closed: true })], opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K('piece: gone, back closed', h, { ok: quiet(h, gone) && quiet(h, back), okAgain: quiet(h, opened) && took(again, h.t0), takesBack: back.at(-1).piece?.takes ?? null, toldClosed: back[0].fresh.closed }); }
      { const h = start(); const q = [h.picture('open, no step', { eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
        const back = h.many('closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K('piece: open, gone and back closed between steps', h, { ok: steps(q) === '0,0,0,1' && quiet(h, q) && quiet(h, back), okAgain: quiet(h, opened) && took(again, h.t0) }); }
      { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 2 }), h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 2 })];
        const back = h.many('closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        K('piece: waiting close, gone and back closed between steps', h, { ok: steps(q) === '0,0,0,1' && quiet(h, q) && quiet(h, back), okAgain: quiet(h, opened) && took(again, h.t0) }); }
      { const h = start(); const q = [h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('gone, no step', { gone: true, eighths: 1 }), h.picture('back open, no step', { eighths: 1 }), h.picture('closed, no step', { closed: true, eighths: 1 }), h.picture('closed, step', { closed: true, eighths: 4 })];
        K('piece: waiting close, gone, back open, closed between steps', h, { ok: steps(q) === '0,0,0,0,1' && quiet(h, q.slice(0, 4)) && took(q[4], h.t0) }); }
      { const h = start(); const t = h.picture('closed', { closed: true }), on = h.few('closed', 2, { closed: true });
        const q = [h.picture('gone, no step', { gone: true, closed: true, eighths: 2 }), h.picture('back closed, no step', { closed: true, eighths: 2 }), h.picture('closed, step', { closed: true, eighths: 4 })], after = h.few('closed', 3, { closed: true });
        const still = (p) => !!p.piece?.held && p.piece.takes === h.t0.takes + 1 && p.piece.lets === h.t0.lets;
        K('piece: held, gone and back closed between steps', h, { ok: took(t, h.t0) && on.every(still) && steps(q) === '0,0,1' && q.every(still) && after.every(still) }); }
      { const h = start(); const t = h.picture('closed', { closed: true }), gone = h.many('gone', { gone: true, closed: true }), back = h.many('back closed', { closed: true }), opened = h.few('open', 2), again = h.picture('closed', { closed: true });
        const off = (p) => p.piece && !p.piece.held && p.piece.takes === h.t0.takes + 1 && !p.grab && p.holding < 0;
        K('piece: held, gone for a step, back closed', h, { ok: took(t, h.t0) && off(gone.at(-1)) && back.every(off), okAgain: opened.every(off) && again.steps === 1 && !!again.piece?.held && again.piece.takes === h.t0.takes + 2, takesBack: back.at(-1).piece?.takes ?? null }); }
      { const h = start(); const lost = h.few('no pose, closed', 5, { seen: false, closed: true }), back = h.many('pose back, closed', { closed: true }), opened = h.few('open', 2), p = h.picture('closed', { closed: true });
        K('piece: no pose, closed meanwhile, back closed', h, { ok: quiet(h, lost) && quiet(h, back), okAgain: quiet(h, opened) && took(p, h.t0) }); }
      { const h = start(); const t = h.picture('closed', { closed: true }), opened = h.picture('open', {}); K('piece: held, opened', h, { ok: took(t, h.t0) && !opened.piece?.held && opened.piece?.lets === h.t0.lets + 1 }); }
      if (rim) {      // the wheel: the hand that holds the flashlight takes the rim by its own grip (not this change's)
        const R = (o = {}) => ({ at: rim, ...o });
        { const h = start(); const a = h.picture('the other hand closed on the rim', { other: R({ closed: true }) }), b = h.picture('both closed', { closed: true, other: R({ closed: true }) }), on = h.few('both closed', 2, { closed: true, other: R({ closed: true }) });
          K('wheel: both hands take the rim', h, { ok: a.steps === 1 && !!a.piece?.heldR && a.piece.takesR === h.t0.takesR + 1 && took(b, h.t0) && on.every((p) => p.piece?.held && p.piece?.heldR && p.piece.takes === h.t0.takes + 1 && p.piece.takesR === h.t0.takesR + 1) }); }
        { const h = start(); const a = h.picture('the other hand closed on the rim', { other: R({ closed: true }) }), gone = h.many('the other gone', { other: R({ closed: true, gone: true }) }), back = h.many('the other back closed', { other: R({ closed: true }) });
          K('wheel: the other hand gone, back closed', h, { taken: !!a.piece?.heldR, heldGone: gone.at(-1).piece?.heldR ?? null, heldBack: back.at(-1).piece?.heldR ?? null, takesBack: back.at(-1).piece?.takesR ?? null }); }
        { const h = start(); const t = h.picture('both closed', { closed: true, other: R({ closed: true }) }), gone = h.many('gone, the other closed', { gone: true, closed: true, other: R({ closed: true }) }), back = h.many('back closed, the other closed', { closed: true, other: R({ closed: true }) });
          const opened = h.few('open, the other closed', 2, { other: R({ closed: true }) }), again = h.picture('closed, the other closed', { closed: true, other: R({ closed: true }) });
          K('wheel: both held, the hand that uses gone for a step, back closed', h, { ok: took(t, h.t0) && !!t.piece?.heldR && back.every((p) => !p.piece?.held && p.piece?.takes === h.t0.takes + 1 && p.piece?.heldR && p.piece?.takesR === h.t0.takesR + 1), okAgain: !!again.piece?.held && again.piece.takes === h.t0.takes + 2 && !!again.piece.heldR && again.piece.takesR === h.t0.takesR + 1 }); }
      }
    }
    report.piece = pieceRows;
    const ord = pieceRows.filter((r) => r.ordinary), codes = [...new Set(ord.map((r) => r.code))], only = (r) => codes.includes(r.code), say = `${codes.join(', ') || 'none'}, both hand settings`;
    note('the pieces judged', pieceRows.map((r) => `${r.code} ${r.hand}: ${r.seed === null ? 'no night of seeds 1 to 60 breaks it first' : `seed ${r.seed}, ${r.kind ?? 'no part'}, claimed ${r.claimed}, broken ${r.broken}, hand ${r.far === null || r.far === undefined ? '?' : (r.far * 1000).toFixed(0) + ' mm'} from the grip, a plain close ${r.ordinary ? 'takes it: judged' : 'does NOT take it: not judged, nothing is said of it'}`}`).join('; '));
    { const a = tally('piece: plain close', 'ok', only), b = tally('piece: close between steps'), c = tally('piece: held, opened'); line(pieceRows.some((r) => r.code === 'J2' && r.ordinary) && a.all && b.all && c.all, `CONTROL the controller there all the time (${say}): the grip closing at the piece takes it at that step; closing between two steps takes it at the next; opened: let go`, `${a.say}; ${b.say}; ${c.say}`); }
    { const a = tally('piece: gone, back closed'), b = tally('piece: gone, back closed', 'okAgain'); line(a.all && b.all, 'the controller wholly gone for 5 pictures (grip closed meanwhile), back closed at the piece for more than one rules step: the piece not taken, the game told no use, the fault\'s count not gone on, nothing taken up; open, closed: taken', `${a.say}; then ${b.say}`); }
    { const a = tally('piece: open, gone and back closed between steps'), b = tally('piece: open, gone and back closed between steps', 'okAgain'), c = tally('piece: waiting close, gone and back closed between steps'), d = tally('piece: waiting close, gone and back closed between steps', 'okAgain');
      line(a.all && b.all && c.all && d.all, 'gone and back closed between the same two body steps, with the grip open before or with a close that waits (no hold had begun): the piece not taken; open, closed: taken', `open before ${a.say}, then ${b.say}; a close waiting ${c.say}, then ${d.say}`); }
    { const t = tally('piece: waiting close, gone, back open, closed between steps'); line(t.all, 'a close that waits, gone, back OPEN, closed again, all between two steps: the piece taken at the step', t.say); }
    { const t = tally('piece: held, gone and back closed between steps'); line(t.all, 'a piece held, the controller gone and back closed between two body steps (the hold never ended): still held, no let go, no second take', t.say); }
    { const a = tally('piece: held, gone for a step, back closed'), b = tally('piece: held, gone for a step, back closed', 'okAgain'); line(a.all && b.all, 'a piece held, the controller gone for more than one rules step (the hold ended), back closed: not taken again; open, closed: taken', `${a.say}; then ${b.say}`); }
    { const a = tally('piece: no pose, closed meanwhile, back closed'), b = tally('piece: no pose, closed meanwhile, back closed', 'okAgain'); line(a.all && b.all, 'the place alone lost, closed meanwhile, back still closed, as it was: not taken; open, closed: taken', `${a.say}; then ${b.say}`); }
    if (runs['wheel: both hands take the rim']) {
      { const t = tally('wheel: both hands take the rim'); line(t.all, 'CONTROL the wheel (J4): each hand takes the rim by its own grip closing', t.say); }
      { const a = tally('wheel: both held, the hand that uses gone for a step, back closed'), b = tally('wheel: both held, the hand that uses gone for a step, back closed', 'okAgain'); line(a.all && b.all, 'the wheel held by both, the controller of the hand that uses gone for more than one rules step, back closed: that hand does not take the rim again, the other hand\'s hold is as it was; open, closed: taken', `${a.say}; then ${b.say}`); }
      { const rs = runs['wheel: the other hand gone, back closed'] ?? []; note('the wheel, the OTHER hand (the flashlight\'s; told, not asked: not this change\'s): on the rim, its controller wholly gone for more than one rules step, back closed', rs.map((r) => `${r.hand}: taken ${r.taken}, held while gone ${r.heldGone}, held after the closed return ${r.heldBack} (takes ${r.takesBack})`).join('; ')); }
    } else note('the wheel (J4)', 'not judged: no rim to put the hands at');
  }
} finally { await server.close(); }
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(report) + '\n');
{ const asked = report.lines.filter((l) => l.ok !== null).length; console.log(`XRBACK ${failed ? 'FAIL' : 'PASS'}  ${asked - failed} of ${asked} lines, ${report.lines.length - asked} notes.`); }
console.log(`Modules: ${xr ? xr.slice(0, 8) + ' (src/xr only) on ' : ''}${base.slice(0, 8)}${report.dirty ? ' with uncommitted changes' : ''}. Seed 1 (the edges; another where the report says so), seeds ${JSON.stringify(report.seeds ?? {})} (the pieces). Scripted controllers in Node: no browser, no picture, no sound, no headset.`);
console.log(`Report: ${path.relative(ROOT, out)}`);
process.exit(failed ? 1 : 0);
