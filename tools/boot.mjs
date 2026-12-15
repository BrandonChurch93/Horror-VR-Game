// node tools/boot.mjs            R331 (mail 333 of Dec 14, 2026): the lamp of a fault, in the real 3D game in the real browser.
//                                A room that built a small lamp for a fault says so with the field `boot` of the fault's line of
//                                own_things: { body, mesh }. The night shows that body and sets the glow of that mesh: dark while
//                                the fault is on and nothing is done, blinking from the first of the work until it is done,
//                                steady when it is done and while the fault is not on (window.__game.things().boots).
//   --seed N                     the night (else the first one, found in Node, whose one fault is the fault tried, for a player
//                                who waits at the map's start; for a fault so near the start that the rules would not break it
//                                there, at the place of the fault farthest from it)
//   --tier quest | desktop       the setting (else the page's own)
//   --dist                       the built game in dist/ (else the dev server)
// Ends `BOOT PASS` or `BOOT FAIL`, exit 0 or 1. Record: out/boot.json. Pictures: out/work/boot/.
//
// The line tried: the room's own of J11 (the recorder of the Security office), read from data/rooms/<room>.json, when it has the
// field `boot` and the build holds its body (data/props.json). Else a made-up line on J1 with the lever of the breaker as the
// body and the lever's own mesh as the lamp, so that the states are tried all the same (the record says which).
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers before
// the night starts (one fault, early; the three wakes put off), and `own` puts a record of what the rooms draw themselves in place
// of the page's. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { ownThings, bootOf } from '../src/game/own.js';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), PROPS = read('data/props.json'), BT = rules.stage.boot;
const dir = path.join(ROOT, 'out/work/boot');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
const FIRST = 12;
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];

let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const placed = (name) => { const [id, code] = name.split('@'); return !!PROPS[id]?.place?.find((p) => p.code === code); };

// ---- the line: the room's own of J11, or a made-up one on J1
const ownLine = (code) => { const job = map.jobs.find((j) => j.code === code), f = path.join(ROOT, 'data/rooms', job.room + '.json'); return fs.existsSync(f) ? (read(path.join('data/rooms', job.room + '.json')).own_things ?? []).find((l) => l.code === code) ?? null : null; };
const roomsOwn = ownLine('J11'), real = !!roomsOwn?.boot && placed(`${roomsOwn.boot.body}@J11`);
const CODE = real ? 'J11' : 'J1', job = map.jobs.find((j) => j.code === CODE);
// where the player waits for the fault: the map's start, or, for a fault so near the start that the rules would not break it
// there (jobs.minWalk), the place of the fault that is farthest from it
const farthest = map.jobs.reduce((b, j) => (Math.hypot(j.x - job.x, j.y - job.y) > Math.hypot(b.x - job.x, b.y - job.y) ? j : b), job);
const atStart = Math.hypot(map.start.x - job.x, map.start.y - job.y) > rules.jobs.minWalk + 5, HERE = atStart ? [map.start.x, map.start.y] : [farthest.x, farthest.y];
const WAITS = atStart ? 'the map\'s start' : `the place of ${farthest.code}, the fault farthest from it`;
if (!real && !placed('breaker_lever@J1')) throw new Error('the build holds neither the room\'s own lamp nor the lever to try the states on');
const tell = [(job.wx ?? job.x) - 0.07, 1.4, (job.wy ?? job.y) - 0.28], face = [-1, 0];
const asked = real ? roomsOwn : { code: CODE, tell, face, boot: { body: 'breaker_lever', mesh: `breaker_lever__${PROPS.breaker_lever.parts[0]}` } };
const got = ownThings({ [job.room]: { own_things: [asked] } }, [job.room], map, rules.stage.switchAt), line = got.by.get(CODE);
say(real ? `the room's own line of ${CODE} (data/rooms/${job.room}.json) is one the night takes, with its lamp` : `no line of J11 with the field boot and a body the build holds: a made-up line is tried on ${CODE}, the lever of the breaker as the lamp`,
  got.refused.length === 0 && !!line?.boot, { line: asked, taken: line?.boot ?? null, refused: got.refused, roomsOwnLineOfJ11: roomsOwn });
if (!line?.boot) { console.log('BOOT FAIL: the line is not taken'); process.exit(1); }
const folded = real && JSON.stringify(ownThings(read('data/rooms.json'), [job.room], map, rules.stage.switchAt).by.get(CODE)?.boot ?? null) === JSON.stringify(line.boot);
const record = { fault: CODE, boot: Object.fromEntries(Object.entries(BT).filter(([k]) => k !== '_note')), line: { roomsOwn: real, pagesOwnRecord: folded, line }, states: {} };

// ---- the form, in Node
{
  const bad = ['lamp', [], { mesh: 'm' }, { body: 'b' }, { body: '', mesh: 'm' }, { body: 'b', mesh: 7 }].map((b) => bootOf(CODE, b));
  const cam = map.cams.find((c) => c.room !== job.room), lines = ownThings({ [job.room]: { own_things: [{ code: CODE, tell, face, boot: { body: 'b' } }] }, [cam.room]: { own_things: [{ code: cam.code, tell: [cam.x, cam.h, cam.y], face: [1, 0], boot: { body: 'b', mesh: 'm' } }] } }, [job.room, cam.room], map, rules.stage.switchAt);
  const good = bootOf(CODE, { body: 'b', mesh: 'm' });
  say('the field boot: { body, mesh } is taken as the body at the fault\'s code and the mesh; each of six made-up mistakes is refused with its reason, a line with a mistaken boot is not taken (the box stays), and a camera cannot have one',
    good?.name === `b@${CODE}` && good.mesh === 'm' && bootOf(CODE, undefined) === null && bad.every((b) => typeof b === 'string') && lines.by.size === 0 && lines.refused.length === 2, { taken: good, why: bad, refused: lines.refused });
}

// the first night whose one fault is the fault tried, for a player who waits at the map's start
async function seedOf() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs[0]?.code === CODE) return s;
  }
  throw new Error('no night found whose first fault is ' + CODE);
}
const seed = a.seed !== undefined ? Number(a.seed) : await seedOf();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  const page0 = await G(() => window.__game.own());
  const lines = (l) => G((l) => window.__game.own({ by: l.map((q) => [q.code, q]), fittings: {} }), l);
  const lamp = () => G(() => window.__game.things().boots[0] ?? null);
  const state = () => G(() => window.__game.night());
  const shot = (name) => page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 88 });
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const put = (x, z, fx, fz, fy) => G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [x, z, fx, fz, fy]);
  // watches the lamp from now on, every picture, in the page: the seconds of the night and whether it is lit
  const watch = () => G(() => {
    const w = window.__watch = { rows: [], on: true };
    const tick = () => { if (!w.on) return; const b = window.__game.things().boots[0], n = window.__game.night(); if (b && n && w.rows.length < 4000) w.rows.push([n.t, b.lit, b.strength]); requestAnimationFrame(tick); };
    tick(); return true;
  });
  const watched = () => G(() => { const w = window.__watch; w.on = false; return w.rows; });
  const litAt = (t, blink = BT.blink) => (Math.floor(t * blink * 2) % 2 === 0 ? 1 : 0);      // this check's own sum
  const steady = (b) => !!b && b.found && b.shown && b.lit === 1 && b.strength === BT.glow;

  // ---- 1. at the title, and in the night before the fault: steady
  if (folded) say(`the page's own record (data/rooms.json) lists ${CODE} with the lamp of the room's line: the page tells of it before this check has put any record on`, page0.things.includes(CODE) && !!(await lamp()), { leftToTheRooms: page0.things });
  else await lines([line]);
  await pictures(3);
  const b0 = await lamp();
  say('at the title the lamp is shown and steady: the mesh the line names gives off its own colour at the strength config/rules.json gives (stage.boot.glow)', steady(b0) && b0.body === line.boot.name && b0.mesh === line.boot.mesh, { lamp: b0 });
  if (real) say('no other mesh wears the material object of the lamp, so nothing else glows with it', b0?.alsoWornBy?.length === 0, { alsoWornBy: b0?.alsoWornBy });
  else say('made-up line: who else wears the material object of the mesh tried is told, not judged', true, { alsoWornBy: b0?.alsoWornBy });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const fault = (await G(() => window.__game.things())).faults.find((q) => q.code === CODE);
  const eye = [fault.x - 1.3, fault.z + 0.65], look = [fault.x - 0.1, fault.z];
  const stoodAt = (await put(eye[0], eye[1], look[0], look[1], 1.25)) ? eye : (await put(fault.node[0], fault.node[1], fault.x, fault.z, 1.25)) ? fault.node : null;
  const see = async (name) => { if (stoodAt) { await put(stoodAt[0], stoodAt[1], look[0], look[1], 1.25); await pictures(3); } await shot(name); };
  if (!(await G(() => window.__game.night().player.flashlight))) await P.tap('KeyF');
  await pictures(3);
  const b1 = await lamp();
  say('in the night, before the fault, it is steady', steady(b1), { stoodAt, lamp: b1 });
  await see(`1 ${CODE} before the fault, the lamp steady`);
  const back = await put(HERE[0], HERE[1], HERE[0], HERE[1] - 3), t1 = (await state()).t;
  say(`the player waits at ${WAITS} before the fault breaks`, back && t1 < FIRST - 1, { at: HERE, secondsOfTheNight: t1, theFaultBreaksAt: FIRST });
  record.states.before = { title: b0, night: b1 };

  // ---- 2. the fault starts: dark, and stays dark while nothing is done
  const broke = await until((c) => window.__game.night().faults.some((q) => q.code === c && q.fixedAt < 0), CODE, FIRST + 6);
  await pictures(2); await watch(); await P.pass(1.2);
  const w2 = await watched(), b2 = await lamp(), s2 = await state();
  say(`the one fault of this night is ${CODE}; while it is on and nothing is done the lamp is dark, in every picture watched`, broke && s2.faults.length === 1 && b2.lit === 0 && b2.strength === 0 && w2.length >= 2 && w2.every((r) => r[1] === 0 && r[2] === 0),
    { faults: s2.faults.map((f) => f.code), lamp: b2, picturesWatched: w2.length });
  await see(`2 ${CODE} broken, the lamp dark`);
  record.states.broken = b2;

  // ---- 3. the work begun and let go: blinking by the night's own clock
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let words = null;
  const places = [fault.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([fault.x + Math.cos(k * Math.PI / 6) * r, fault.z + Math.sin(k * Math.PI / 6) * r]);
  const reach = async () => { for (const p of places) { if (!(await put(p[0], p[1], fault.x, fault.z))) continue; if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5)) { words = await G(() => window.__game.screen().prompt); return true; } } return false; };
  const reached = await reach(), secs = s2.faults[0].secs;
  await P.down('KeyE');
  const begun = await until((c) => window.__game.night().faults.find((q) => q.code === c).worked > 0, CODE, 3);
  await P.up('KeyE');
  await watch(); await P.pass(5);
  let w3 = await watched(), slowed = null;
  const s3 = await state(), worked3 = s3.faults[0].worked / secs;
  const flipsOf = (w) => w.filter((r, i) => i && r[1] !== w[i - 1][1]).length, spanOf = (w) => (w.length ? w[w.length - 1][0] - w[0][0] : 0);
  // A machine that draws a picture a second or slower lets a whole second of the night go by between two pictures (the clock
  // takes no more than that for one picture), and a lamp that blinks a whole number of times a second then shows the same in
  // every picture. Where that is so (no picture wrong, fewer than three changes, the pictures on the average no nearer than half a blink), the number is
  // set slower for the test (as --set does elsewhere: a test's number, set back after) and the lamp is watched again by the
  // same sum; the line says so.
  if (w3.length >= 2 && flipsOf(w3) < 3 && w3.every((r) => r[1] === litAt(r[0])) && spanOf(w3) / (w3.length - 1) >= 0.5 / BT.blink) {
    const gap = spanOf(w3) / (w3.length - 1), blink = +(1 / (5 * gap)).toFixed(3);
    if (await G((v) => window.__game.set('stage.boot.blink', v), blink)) {
      await pictures(2); await watch(); await P.pass(Math.ceil(16 * gap));      // two pictures first: the lamp is set by the picture that follows the change
      const again = await watched();
      slowed = { why: `the machine drew a picture every ${+gap.toFixed(2)} s of the night, so ${BT.blink} blinks a second cannot show`, blinkForTheTest: blink, firstWatch: { pictures: w3.length, seconds: +spanOf(w3).toFixed(2), flips: flipsOf(w3) } };
      w3 = again; await G((v) => window.__game.set('stage.boot.blink', v), BT.blink);
    }
  }
  const blink3 = slowed ? slowed.blinkForTheTest : BT.blink;
  const wrong = w3.filter((r) => r[1] !== litAt(r[0], blink3) || r[2] !== BT.glow * r[1]), flips = flipsOf(w3), span = spanOf(w3);
  say('once the work has begun the lamp blinks, also with the key let go: in every picture watched it is lit or dark as this check\'s own sum has it for that second of the night (stage.boot.blink times a second), and both were seen',
    reached && begun && worked3 > 0 && worked3 < 1 && s3.faults[0].fixedAt < 0 && w3.length >= 6 && wrong.length === 0 && flips >= 3 && w3.some((r) => r[1] === 1) && w3.some((r) => r[1] === 0),
    { words, workedOfTheFix: +worked3.toFixed(3), picturesWatched: w3.length, secondsWatched: +span.toFixed(2), flips, wrong: wrong.slice(0, 5), ...(slowed ? { slowed } : {}) });
  if (stoodAt) { await put(stoodAt[0], stoodAt[1], look[0], look[1], 1.25); await until(() => window.__game.things().boots[0].lit === 1, null, 2); await shot(`3 ${CODE} the work begun, the lamp blinking (lit)`); }
  record.states.begun = { worked: worked3, watched: w3.length, flips, ...(slowed ? { slowed } : {}) };

  // ---- 4. fixed: steady again
  await reach();
  await P.down('KeyE');
  const fixed = await until((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE, secs + 5);
  await P.up('KeyE');
  await pictures(2); await watch(); await P.pass(1.2);
  const w4 = await watched(), b4 = await lamp();
  say('once the fault is fixed the lamp is steady, in every picture watched', fixed && steady(b4) && w4.length >= 2 && w4.every((r) => r[1] === 1), { fixed, lamp: b4, picturesWatched: w4.length });
  await see(`4 ${CODE} fixed, the lamp steady`);
  record.states.fixed = b4;

  // ---- 5. the record taken off: no lamp is told of and the body is left out; put on again, the mesh is found as it was built
  const off = await G(() => window.__game.own(null)); await pictures(2);
  const none = await G(() => window.__game.things().boots.length), goneNow = await G((n) => window.__play.props.list().find((b) => b.name === n)?.shown ?? null, line.boot.name);
  await lines([line]); await pictures(3);
  const b5 = await lamp();
  say('with the record taken off no lamp is told of, its body is left out and the night\'s box stands again; put on again, the mesh is found as it was built the first time',
    none === 0 && goneNow === false && !off.things.includes(CODE) && !!b5 && JSON.stringify(b5.built) === JSON.stringify(b0.built), { lamps: none, bodyShown: goneNow, leftToTheRooms: off.things, builtFirst: b0.built, builtAgain: b5?.built });
  record.page = { leftToTheRoomsAsThePageWasMade: page0.things };
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, 'out/boot.json'), JSON.stringify(record, null, 1));
console.log(`BOOT ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, fault ${CODE}, ${folded ? 'the page\'s own record' : real ? 'the room\'s own line, put on by the check' : 'a made-up line'}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/boot.json. Pictures: out/work/boot/.`);
process.exit(pass ? 0 : 1);
