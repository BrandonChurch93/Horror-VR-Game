// node tools/ownthings.mjs            What the rooms draw of the night's things themselves (`own_things` in data/rooms.json, see
//                                     src/game/own.js), checked without a browser:
//                                       - data/lampspots.json is what the map and stage.lamp.span give;
//                                       - the switches of the walking data stand in the map's order, so a switch has one code;
//                                       - every line of `own_things` of every room is one the night takes, and its tell-tale
//                                         is near the thing's place on the map;
//                                       - a made-up record with one line of each kind and one of each mistake is read as it should be.
//   --write                           makes data/lampspots.json again from the map and the rules
//   --codes                           prints every code a room's record may name, with its room and place
//   --picture                         also in the test browser, in a held night on each setting: the made-up record is put on, and
//                                     the boxes are read back (which are left out, where the flat marks are); then it is taken off
//                                     again and the boxes must be as they were, number for number. Pictures in out/work/ownthings/.
import fs from 'node:fs';
import path from 'node:path';
import { args, ROOT } from './lib/harness.mjs';
import { lampSpots, codesOf, ownThings } from '../src/game/own.js';

const a = args({ write: false, codes: false, picture: false });
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const map = read('data/map.json'), rules = read('config/rules.json'), nav = read('data/nav.json'), rooms = read('data/rooms.json');
const st = rules.stage, table = path.join(ROOT, 'data/lampspots.json');
const PLAINKIND = new Set(['still noise maker', 'noise maker', 'hide']);   // the kinds that have no tell-tale to place
const NEAR = 0.6;       // metres on the floor between a tell-tale and the map's place of its thing; further off, the hand that works the thing does not see the light it works (a number of this check, not of the kit)
const made = () => ({ _from: 'tools/ownthings.mjs --write, from data/map.json (rooms: rects, ceil) and config/rules.json (stage.lamp.span). x east, z south (the map\'s y), lamp and fitting and ceil in metres above the floor. lamp: where the night\'s lamp hangs; fitting: the middle of the night\'s box for it (0.9 by 0.06 by 0.25 m, the long side from west to east); code: the name of the spot.', span: st.lamp.span, spots: lampSpots(map, st.lamp.span) });

let pass = true;
const say = (check, ok, more = {}) => { if (!ok) pass = false; console.log(JSON.stringify({ check, ok, ...more })); };

if (a.write) { fs.writeFileSync(table, JSON.stringify(made(), null, 1) + '\n'); console.log(`data/lampspots.json written: ${made().spots.length} lamp spots`); }
if (a.codes) for (const c of codesOf(map, st.switchAt)) console.log(`${c.code}\t${c.kind}\t${c.room ?? '-'}\t${c.at.map((v) => (v == null ? '-' : v)).join(', ')}\t${c.name}`);

// 1. the table
const kept = fs.existsSync(table) ? JSON.parse(fs.readFileSync(table, 'utf8')) : null;
say('data/lampspots.json is what the map and stage.lamp.span give', !!kept && JSON.stringify(kept) === JSON.stringify(made()), { spots: kept?.spots.length ?? 0, rooms: kept ? new Set(kept.spots.map((s) => s.room)).size : 0 });

// 2. one code a switch
const sameOrder = nav.switches.length === map.switches.length && nav.switches.every((s, i) => s.room === map.switches[i].room && s.x === map.switches[i].x && s.y === map.switches[i].y);
say('the switches of data/nav.json stand in the order of data/map.json', sameOrder, { switches: nav.switches.length });

// 3. the records of the rooms
const known = new Map(codesOf(map, st.switchAt).map((c) => [c.code, c])), all = Object.keys(rooms);
const got = ownThings(rooms, all, map, st.switchAt);
const listed = all.filter((id) => (rooms[id].own_things ?? []).length);
say('every line of own_things is one the night takes', got.refused.length === 0, { roomsThatListThings: listed, things: [...got.by.keys()], fittings: got.fittings, refused: got.refused });
const far = [];
for (const [code, l] of got.by) if (l.tell) { const k = known.get(code), d = Math.hypot(l.tell[0] - k.at[0], l.tell[2] - k.at[2]); if (d > NEAR) far.push({ code, metres: +d.toFixed(2) }); }
say(`every tell-tale is within ${NEAR} m of its thing's place on the map`, far.length === 0, { far });
// named so that none is left without a tell-tale by mistake: a fault, a camera or a switch by its code alone
say('the faults, cameras and switches the rooms name by the code alone: the room shows their state itself, the night draws no tell-tale', true, { codes: [...got.by.values()].filter((l) => !PLAINKIND.has(l.kind) && !l.tell).map((l) => l.code) });
const low = Object.entries(got.fittings).filter(([id, under]) => { const r = map.rooms.find((q) => q.id === id); return !r || kept?.spots.some((s) => s.room === id && r.ceil - under < s.lamp); }).map(([id]) => id);
say('no fitting hangs lower than the lamp it is the fitting of', low.length === 0, { low });

// 4. a made-up record: one line of each kind the night takes, and one of each mistake
const sw = map.switches[0], job = map.jobs[0], cam = map.cams[0], still = map.noise.find((q) => q.kind === 'auto' || q.kind === 'lure'), isLoose = (q) => q.kind === 'clang' || q.kind === 'clatter' || q.kind === 'shatter', loose = map.noise.find((q) => isLoose(q) && typeof q.throw !== 'string'), taken = map.noise.find((q) => isLoose(q) && typeof q.throw === 'string'), hid = map.hides.find((h) => h.room);
const madeUp = () => {
  const rec = {}, add = (room, line) => (rec[room] ??= { own_things: [] }).own_things.push(line);
  add(sw.room, { code: `${sw.room} switch 1`, tell: [sw.x, st.switchAt + 0.05, sw.y + 0.1], face: [0, -2] });
  add(job.room, { code: job.code, tell: [(job.wx ?? job.x) + 0.1, 1.4, job.wy ?? job.y], face: [1, 0] });
  add(cam.room, { code: cam.code, tell: [cam.x, cam.h - 0.03, cam.y], face: [Math.SQRT1_2, Math.SQRT1_2] });
  add(still.room, { code: still.code });
  add(loose.room, { code: loose.code });          // one the hand cannot take: no box of the night's at home
  add(taken.room, { code: taken.code });          // one the hand takes from: the box stays as the thing to take
  add(hid.room, { code: hid.code });              // a hiding spot: nothing changes
  add(sw.room, { code: 'fittings', under: 0.12 });
  return rec;
};
{
  const good = madeUp(), rooms0 = Object.keys(good), g = ownThings(good, rooms0, map, st.switchAt);
  say('the made-up record: every line is taken', g.refused.length === 0 && g.by.size === 7 && g.fittings[sw.room] === 0.12 && Math.abs(Math.hypot(...g.by.get(`${sw.room} switch 1`).face) - 1) < 1e-12, { things: [...g.by.keys()], fittings: g.fittings, refused: g.refused });
  const w = ownThings(good, [], map, st.switchAt);
  say('the made-up record on a page that has loaded none of its rooms: nothing is taken, nothing is refused', w.by.size === 0 && Object.keys(w.fittings).length === 0 && w.refused.length === 0 && w.waiting.length === 8, { waiting: w.waiting.length });
  const other = map.rooms.find((r) => r.id !== job.room).id, hide = map.hides.find((h) => h.room && h.room !== job.room), door = map.doors[0], away = map.noise.find((q) => isLoose(q) && q.room !== job.room);
  const bad = { [job.room]: { own_things: [{ code: 'J99' }, { code: job.code, face: [1, 0] }, { code: job.code, tell: [1, 1, 1] }, { code: job.code, tell: [1, 1, 1], face: [0, 0] }, { tell: [1, 1, 1] }, { code: 'fittings' }, { code: hide.code }, { code: door.code }, { code: away.code }] }, [other]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0] }] } };
  const b = ownThings(bad, Object.keys(bad), map, st.switchAt);
  say('the made-up mistakes: each of the ten lines is refused and the box stays', b.refused.length === 10 && b.by.size === 0 && Object.keys(b.fittings).length === 0, { refused: b.refused.map((r) => `${r.code}: ${r.why}`) });
  const twice = ownThings({ [job.room]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0] }, { code: job.code, tell: [2, 1, 1], face: [1, 0] }] } }, [job.room], map, st.switchAt);
  const alone = ownThings({ [job.room]: { own_things: [{ code: job.code }] } }, [job.room], map, st.switchAt), al = alone.by.get(job.code);
  say('a fault named by its code alone is taken, with no tell-tale of the night\'s', alone.refused.length === 0 && !!al && al.tell === null && al.face === null, { code: job.code });
  // R300: the field `move` of a fault's line (the parts the fix moves) passes, and a mistaken one is refused with the whole line
  const mv = { body: 'breaker_lever', kind: 'turn', axis: 'x', from: 100, to: 0, grip: [0, -0.2758, 0.2314] };
  const moves = ownThings({ [job.room]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0], move: [mv] }] } }, [job.room], map, st.switchAt), ml = moves.by.get(job.code);
  const wrong = ownThings({ [job.room]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0], move: [{ ...mv, kind: 'spin' }] }] } }, [job.room], map, st.switchAt);
  say('a fault\'s line with the field move (R300) is taken with its parts; one with a mistaken move is refused and the box stays',
    moves.refused.length === 0 && ml?.move?.length === 1 && ml.move[0].name === `breaker_lever@${job.code}` && ml.move[0].lo === 0 && ml.move[0].hi === 1 && wrong.by.size === 0 && wrong.refused.length === 1, { part: ml?.move?.[0], refused: wrong.refused });
  // R359: the place for the hand at a hiding spot (`grip`) is kept as written; one that is not three numbers is refused with its line
  const hg = ownThings({ [hid.room]: { own_things: [{ code: hid.code, grip: [1.5, 0.9, 2.25] }] } }, [hid.room], map, st.switchAt), hl = hg.by.get(hid.code);
  const hn = ownThings({ [hid.room]: { own_things: [{ code: hid.code }] } }, [hid.room], map, st.switchAt), hb = [[1, 2], [1, 2, 'x'], [1, 2, null], 'here', [1, 2, 3, 4], [1, NaN, 3]].map((g) => ownThings({ [hid.room]: { own_things: [{ code: hid.code, grip: g }] } }, [hid.room], map, st.switchAt));
  const ng = ownThings({ [still.room]: { own_things: [{ code: still.code, grip: [1, 2, 3] }] } }, [still.room], map, st.switchAt);
  say('a hiding spot\'s line with the field grip (R359) is taken with it as written; without it none is told; a grip that is not three numbers is refused with its line; on a noise maker\'s line it is not read',
    hg.refused.length === 0 && hl?.kind === 'hide' && JSON.stringify(hl.grip) === '[1.5,0.9,2.25]' && hn.refused.length === 0 && hn.by.get(hid.code)?.grip === undefined && hb.every((r) => r.by.size === 0 && r.refused.length === 1 && /grip/.test(r.refused[0].why))
    && ng.refused.length === 0 && ng.by.get(still.code)?.grip === undefined, { code: hid.code, grip: hl?.grip, refused: hb.map((r) => r.refused[0]?.why) });
  // R356: the place of a fault's small light (`light`) is kept as written; one that is not three numbers, or on a line that is not a fault's, is refused with its line
  const lg = ownThings({ [job.room]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0], light: [1.5, 1.3, 2.25] }] } }, [job.room], map, st.switchAt), ll = lg.by.get(job.code);
  const lb = [[1, 2], [1, 2, 'x'], 'here', [1, NaN, 3], null].map((g) => ownThings({ [job.room]: { own_things: [{ code: job.code, tell: [1, 1, 1], face: [1, 0], light: g }] } }, [job.room], map, st.switchAt));
  const lh = ownThings({ [hid.room]: { own_things: [{ code: hid.code, light: [1, 2, 3] }] } }, [hid.room], map, st.switchAt), ls = ownThings({ [still.room]: { own_things: [{ code: still.code, light: [1, 2, 3] }] } }, [still.room], map, st.switchAt);
  say('a fault\'s line with the field light (R356) is taken with it as written; without it none is told; a light that is not three numbers is refused with its line; on a hiding spot\'s line it is not read',
    lg.refused.length === 0 && JSON.stringify(ll?.light) === '[1.5,1.3,2.25]' && moves.by.get(job.code).light === undefined && lb.every((r) => r.by.size === 0 && r.refused.length === 1) && lh.refused.length === 0 && lh.by.get(hid.code)?.light === undefined,
    { code: job.code, light: ll?.light, refused: lb.map((r) => r.refused[0]?.why), onAnotherLine: ls.refused[0]?.why ?? (ls.by.get(still.code)?.light === undefined ? 'not read' : 'kept') });
  say('a thing listed twice is taken once', twice.by.size === 1 && twice.refused.length === 1 && twice.by.get(job.code).tell[0] === 1);
}

// 5. in the test browser
if (a.picture) {
  const { serve, launch, openGame } = await import('./lib/harness.mjs');
  const { playing } = await import('./lib/play.mjs');
  const dir = path.join(ROOT, 'out/work/ownthings'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const site = await serve({}), browser = await launch();
  try {
    for (const tier of ['desktop', 'quest']) {
      const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, tier, sound: 0 }, { width: 960, height: 540 });
      const P = await playing(page), { G } = P;
      for (const p of ['wakes.0', 'wakes.1', 'wakes.2']) await G((p) => window.__game.set(p, 1e6), p);
      await P.click();
      if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
      await G(() => window.__game.holdAt(40));
      if (!(await P.within(() => window.__game.night().step >= 40, null, 30)).ok) throw new Error('the night did not come to step 40');
      // every number of the boxes: where each copy is, its colour, its glow
      const boxes = () => G(() => JSON.stringify(window.__game.boxes()));
      // The page's own record (data/rooms.json: the dock lists J5 since its fold) is taken off first, so that the made-up record
      // is tried against a night that leaves nothing to the rooms, and `taken off again` is that same night.
      await G(() => window.__game.own(null));
      await G(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const before = await boxes();
      const shot = async (name) => { await G(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); await page.screenshot({ path: path.join(dir, `${tier}-${name}.png`) }); };
      await G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [sw.x, sw.y - 1.2, sw.x, sw.y]); await shot('switch-box');
      const rec = madeUp(), lines = ownThings(rec, Object.keys(rec), map, st.switchAt);
      // what stands for each noise maker on this page (src/game/things.js): its word, and whether a copy or a body of the night's is shown for it
      const stands = () => G(() => { const cp = window.__play?.copies?.list?.() ?? [], pr = window.__play?.props?.list?.() ?? []; return window.__game.things().makers.map((m) => ({ code: m.code, as: m.as, copy: cp.some((q) => q.code === m.code && q.shown), body: pr.some((q) => q.code === m.code && q.night && q.shown) })); });
      const stoodBefore = await stands();
      const now = await G((lines) => window.__game.own(lines), { by: [...lines.by], fittings: lines.fittings });
      say(`${tier}: the game leaves the made-up things to the rooms`, now.things.length === 7 && now.fittings[sw.room] === 0.12, now);
      await shot('switch-mark');
      const after = await boxes(), A = JSON.parse(before)[0][0], B = JSON.parse(after)[0][0];
      // a copy that is left out has no size (things.js: a matrix that scales by nought); one that moved has another place
      const none = (m) => m.length === 16 && m[0] === 0 && m[5] === 0 && m[10] === 0;
      const copies = A.length / 16, gone = [], moved = [];
      for (let k = 0; k < copies; k++) { const o = A.slice(k * 16, k * 16 + 16), n = B.slice(k * 16, k * 16 + 16); if (o.join() === n.join()) continue; if (none(n)) gone.push(k); else moved.push({ k, at: [n[12], n[13], n[14]].map((v) => +v.toFixed(3)) }); }
      // left out: the plate, the fault's box and the camera's box (3). Moved: the three tell-tales and the fittings of the room.
      // At an instant when the camera's light is in its dark part it is left out before and after: 2 tell-tales moved then.
      const fits = kept.spots.filter((s) => s.room === sw.room).length;
      say(`${tier}: the boxes of the switch, the fault and the camera are left out and their tell-tales and the fittings of ${sw.room} are flat marks`, gone.length === 3 && (moved.length === 3 + fits || moved.length === 2 + fits), { leftOut: gone.length, cameraLight: moved.length === 3 + fits ? 'on' : 'in its dark part', moved });
      const mk = JSON.parse(before)[1][0], mk2 = JSON.parse(after)[1][0]; let goneMakers = 0;
      for (let k = 0; k < mk.length / 16; k++) if (mk.slice(k * 16, k * 16 + 16).join() !== mk2.slice(k * 16, k * 16 + 16).join()) goneMakers++;
      {
        // With the record on: the two the hand cannot take have nothing of the night's at home (no box, no copy, no body); the one
        // the hand takes is the night's box, the thing to take, and not a copy. No other noise maker changes.
        const stood = await stands(), named = [still.code, loose.code, taken.code], of = (list, c) => list.find((q) => q.code === c);
        const things = await G(() => window.__game.things().makers.map((m) => ({ code: m.code, i: m.i })));
        const box = (c) => !none(mk2.slice(of(things, c).i * 16, of(things, c).i * 16 + 16));
        const others = stood.filter((q) => !named.includes(q.code) && JSON.stringify(q) !== JSON.stringify(of(stoodBefore, q.code))).map((q) => q.code);
        const nothing = (c) => { const q = of(stood, c); return q.as === 'box' && !q.copy && !q.body && !box(c); };
        const t = of(stood, taken.code);
        say(`${tier}: with the record on, ${still.code} and ${loose.code} have no box, no copy and no body of the night's; ${taken.code} (the hand takes it) is the night's box and not a copy; no other noise maker changes`,
          nothing(still.code) && nothing(loose.code) && t.as === 'box' && !t.copy && !t.body && box(taken.code) && others.length === 0,
          { before: named.map((c) => of(stoodBefore, c)), withTheRecord: named.map((c) => ({ ...of(stood, c), box: box(c) })), othersChanged: others, boxesChanged: goneMakers });
      }
      await G(() => window.__game.own(null));
      await G(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      say(`${tier}: taken off again, every box is as it was, number for number, and every noise maker stands as it stood`, (await boxes()) === before && JSON.stringify(await stands()) === JSON.stringify(stoodBefore));
      const crypto = await import('node:crypto');
      say(`${tier}: the boxes of the night as no room lists a thing (SHA-256 of every place, colour and glow, the night held at step 40 of seed 1)`, true, { sha256: crypto.createHash('sha256').update(before).digest('hex') });
      // a knocked thing the room shapes: the night lays no box of its own beside the room's standing piece; with the record taken
      // off again the same thing lies fallen (or broken), which also shows that it was knocked
      {
        const mk = (await G(() => window.__game.things().makers)).find((q) => q.code === loose.code);
        await G((l) => window.__game.own(l), { by: [...lines.by], fittings: lines.fittings });
        await G(() => window.__game.holdAt());
        let d1 = null, m1 = [], d2 = null;
        if (mk?.from) {
          await G(([m]) => window.__game.put(m.from[0], m.from[1], m.x, m.z), [mk]);
          await P.down('KeyW'); await P.pass(3); await P.up('KeyW'); await P.pass(0.3);
          d1 = await G((c) => window.__game.things().makers.find((q) => q.code === c).drawn, loose.code);
          m1 = JSON.parse(await boxes())[1][0].slice(mk.i * 16, mk.i * 16 + 16);
          await shot('knocked-no-box');
          await G(() => window.__game.own(null));
          await G(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
          d2 = await G((c) => window.__game.things().makers.find((q) => q.code === c).drawn, loose.code);
          await shot('knocked-box-back');
        }
        say(`${tier}: ${loose.code}, shaped by the room and knocked at a walk, has no box of the night's; with the record taken off it is drawn ${loose.kind === 'shatter' ? 'broken' : 'fallen'}`,
          d1 === 'standing' && none(m1) && d2 === (loose.kind === 'shatter' ? 'broken' : 'fallen'), { whileTheRoomShapesIt: d1, boxLeftOut: none(m1), takenOff: d2, from: mk?.from ?? null });
      }
      // the camera's light at an instant when it is on (it is off for the last 0.4 s of every 2 s, and it may be off at the held step):
      // with the record on, the room's body has one flat mark and no box of the night's; taken off, the box and the one light under it are back
      {
        // the camera's box is the last of the three left out (things.js makes the cameras after the switches and the faults); its light is the next copy
        const cb = Math.max(...gone), led = async () => { const m = JSON.parse(await boxes())[0][0]; return [0, 1].map((d) => m.slice((cb + d) * 16, (cb + d) * 16 + 16)); };
        await G((l) => window.__game.own(l), { by: [...lines.by], fittings: lines.fittings });
        let q = await led(), tries = 0;
        while (none(q[1]) && tries++ < 8) { await P.pass(0.3); q = await led(); }
        const marked = none(q[0]) && !none(q[1]), mark = [q[1][12], q[1][13], q[1][14]].map((v) => +v.toFixed(3));
        const told = (await G((c) => window.__game.things().cameras.find((k) => k.code === c), cam.code));
        await shot('camera-mark');
        await G(() => window.__game.own(null));
        let r = await led(), again = 0;
        while (none(r[1]) && again++ < 8) { await P.pass(0.3); r = await led(); }
        await shot('camera-box');
        const under = [r[1][12], r[1][13], r[1][14]].map((v) => +v.toFixed(3)), box = [r[0][12], r[0][13], r[0][14]].map((v) => +v.toFixed(3));
        say(`${tier}: ${cam.code} with its light on: one flat mark and no box of the night's; with the record taken off the box and its ONE light, under the middle of it, are back`,
          marked && !none(r[0]) && !none(r[1]) && under[0] === box[0] && under[2] === box[2] && under[1] < box[1] && told?.as === 'a flat mark on the room\'s own camera', { mark, toldAs: told?.as ?? null, box, lightUnderIt: under, waited: tries, waitedAgain: again });
      }
      // a fault by its code alone: neither its box nor its tell-tale is drawn; taken off, both are back
      {
        const one = ownThings({ [job.room]: { own_things: [{ code: job.code }] } }, [job.room], map, st.switchAt);
        const fb = gone.find((k) => moved.some((m) => m.k === k + 1) && k !== Math.min(...gone)), two = async () => { const m = JSON.parse(await boxes())[0][0]; return [0, 1].map((d) => m.slice((fb + d) * 16, (fb + d) * 16 + 16)); };
        await G((l) => window.__game.own(l), { by: [...one.by], fittings: one.fittings });
        const q = await two();
        await G(() => window.__game.own(null));
        const r = await two();
        say(`${tier}: ${job.code} by its code alone: no box and no tell-tale of the night's; with the record taken off both are back`, fb !== undefined && none(q[0]) && none(q[1]) && !none(r[0]) && !none(r[1]), { copy: fb ?? null });
      }
      say(`${tier}: no error on the page`, errors.length === 0, { errors: errors.slice(0, 3) });
      await page.close();
    }
  } finally { await browser.close(); await site.close(); }
}
console.log(pass ? 'OWN THINGS PASS' : 'OWN THINGS FAIL');
process.exit(pass ? 0 : 1);
