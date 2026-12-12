// A kind asked by the lead on Dec 12, 8:17 AM MT, as the line that rules for the view from inside a hiding spot:
//   "The bar is Brandon's rule itself, not a share of bright pixels: from inside a hide, with the flashlight off, a creature in
//    the view can be made out, and the room shows. ... For every hide, stand the Statue's stand-in in the hide's view at 3 m and
//    at 6 m, facing the hide, flashlight off, and give your own line "it can be made out" with the bar you use in the Armour
//    hall. Where the Statue cannot be made out, do the same with the Lamplighter and the Listener."
// Brandon's words this is held to (kit/01-BRIEF.md): "I do not like the idea of your eyes, not being able to see an enemy."
//
// The game gives the tests a `put` for the player and none for a creature, so the Statue is not stood anywhere by this check:
// it is brought there by its own rules, as a player would meet it (data/map.json says of every spot against the Statue: "Works,
// unless it saw you get in"; config/rules.json statue.seeDark: it sees the player in the dark at 8 m).
//   1. A night in which the Statue wakes first and this spot is open (the smallest such seed, or the next two, found in Node by
//      tools/play-seeds.mjs). Flashlight off with F. The player is stood far off with `put` until the Statue wakes.
//   2. The middle line of the spot's view is the line from the hidden player through the spot's way out (data/map.json). The
//      longest clear run over the floor along it, from the way out, is found (and along lines 15, 30 and 45 degrees to each side, if the middle one
//      is shorter than 8 m). A distance is tried only if the run is 1 m longer than it; where the run is too short for 6 m the
//      line is on 3 m alone and says so; where it is too short for 3 m the line is NOT TESTED.
//   3. The player is stood `AHEAD` metres ahead of the Statue, picture by picture, on a walk from the court to a place on that
//      line; it follows by sight. Once it is within 3 m of that place its two speeds are set to `MID` m/s with the game's
//      test-only `window.__game.set`, and the player is stood on the line 1.6 m from it, nearer the spot or farther, until the
//      Statue itself stands on the line (within `SIDE` m of it) between 0.5 and 0.9 m farther off than the first distance. Then
//      the player is stood at the spot's way in, the speeds are set to `IN` m/s (getting in takes 1.2 s), E is pressed, and
//      once the player is inside the speeds are set to `SLOW` m/s.
//      The clock goes on a step of the rules a picture until the player is hidden in the spot; then until the Statue is 6 m or
//      less from the player; then until it is 3 m or less. It walks to the spot by its own rules, down the line, facing the
//      spot. The view is left as the game leaves it on getting in.
//   4. At 6 m and at 3 m the clock is stopped and two pictures are taken of the same instant: as drawn, and with the Statue left
//      out of the drawing (its lights stay). What differs between the two is the Statue.
// The measure is mine, not the kit's, and is the one of the kinds standins, dock, armour and antiq: the two pictures are
// compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255;
// made out = twelve squares or more, by 16 of 255 or more on average. The squares that differ by more than 2 and 8 are given
// beside it, and the share of the picture brighter than 16 with the green bars and the words taken out (tools/play-lib.mjs
// roomShare). A distance counts only if the pair is fair: the player hidden in this spot, the night on, flashlight off, the
// room dark, no fault's dark, haze or strobe on and none of J1, J3, J5, J6, J10 broken, the creature awake and within 0.3 m of the distance, within 45 degrees of the middle of the view (the spot's way
// out, data/map.json) and with a clear line over the floor from the way out to it. Otherwise the line is NOT TESTED and says why.
// The Statue is walking, not standing, in the pictures (slowly, by the set); where its stand-in has a walk the pose is the walk's.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, stepsFor, differ, clearWalk, framesCtx, framesOf, roomShare, say, SETTING } from './play-lib.mjs';
import { walk } from './play-dock.mjs';
import { nightOf } from './play-seeds.mjs';

export const kind = 'hidesee';
const WHOLE = [0, 0, 1, 1], AT = [6, 3], AHEAD = 7.4, MID = 0.8, IN = 0.2, SLOW = 0.4, SIDE = 0.5;
// The Statue is led with the flashlight off (it sees the player in the dark at 8 m, and does not move while a light is on it).
// The Lamplighter is led with the flashlight on (config/rules.json lamp.seeFlash: it sees the flashlight at 30 m; without it,
// only within its lamp's 4.5 m); the game switches the flashlight off once the player is inside (stage.hide.lightOff), and a
// pair counts only if it is off. The Listener cannot be led by sight at all: its line is NOT TESTED until the game gives the
// tests a way to stand a creature (R111).
const THEM = [
  { id: 'statue', name: 'the Statue', tag: '', set: ['statue.chase', 'statue.patrol'], ledWithTheFlashlight: false },
  { id: 'lamp', name: 'the Lamplighter', tag: '-lamplighter', set: ['lamp.chase', 'lamp.patrol'], ledWithTheFlashlight: true },
];

// In the page, picture by picture, with the check's clock at `inc` seconds a picture: fn(the night, arg, the record, the game) is
// called once a picture; when it gives back something true the clock is stopped in that picture. Gives up after `most` pictures.
const drive = (P, fn, arg, inc, most) => P.G(({ src, arg, inc, most }) => new Promise((done) => {
  const f = (0, eval)('(' + src + ')'), F = window.__frames; let n = 0; F.inc = inc;
  const tick = () => {
    n++; let r = null;
    try { r = f(window.__game.night(), arg, window.__hand, window.__game); } catch (e) { F.inc = 0; return done({ ok: false, error: String(e.message ?? e), pictures: n }); }
    if (r) { F.inc = 0; return done({ ok: true, pictures: n, got: r }); }
    if (n >= most) { F.inc = 0; return done({ ok: false, pictures: n }); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { src: fn.toString(), arg, inc, most });

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line, skip } = L, errors = [], nights = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const WHO = opt.who ? opt.who.split(',') : null;                             // --who H11,H12: only those spots
  const LIST = all.things.hides.things.filter((h) => !WHO || WHO.includes(h.code));
  const FAR = [59.05, 2.75, 59.05, 1.75], SMALL = { width: 320, height: 180 }, FC = framesCtx(ctx);
  const TAG = SETTING === 'desktop' ? '' : '-' + SETTING;
  const seen = (d) => !!d && d.changed >= 12 && d.meanDifference >= 16;
  const LIGHT = ['J1', 'J3', 'J5', 'J6', 'J10'];

  // one spot with one creature; gives back PASS, FAIL or NOT TESTED
  const one = async (h, C) => {
    const ID = C.id, SET = C.set, c = map.creatures.find((q) => q.id === ID), code = h.code + C.tag;
    const m = map.hides.find((q) => q.code === h.code);
    // the three smallest seeds in which this creature wakes first and this spot is open. Every night's first fault breaks
    // before 55 s, so during these pictures, and which fault it is depends on where the player stands. Five faults change the
    // light or the way (J1 the breaker, J3 the mist, J5 the dock's beacon, J6 the Armour hall's strobe, J10 the fire doors): if
    // one of them is broken in a picture the pair is not fair, and the next of the three seeds is tried.
    const SEEDS = [];
    if (opt.seed !== undefined) SEEDS.push(opt.seed);
    else for (let s = 0; s < 400 && SEEDS.length < 3; s++) { const q = nightOf(s, () => ({ x: 0, y: 0 }), 0); if (q.order[0] === ID && !q.shut.includes(h.code)) SEEDS.push(s); }
    const what = `${h.code}, ${h.name} (${h.kindName}, ${h.room}): from inside, flashlight off, the room dark, ${C.name} in the view at 6 m and at 3 m (at 3 m alone where the view is clear for less than 7 m), coming to the spot down a line of that view: it can be made out`;
    if (!SEEDS.length) { skip(code, what, `no seed under 400 in which ${C.name} wakes first and this spot is open`); return 'NOT TESTED'; }
    // 2. the line of the view and how far it is clear over the floor
    const ul = Math.hypot(m.ex - m.x, m.ey - m.y), u0 = [(m.ex - m.x) / ul, (m.ey - m.y) / ul];
    const runs = [0, 15, -15, 30, -30, 45, -45].map((deg) => {
      const r = deg * Math.PI / 180, dir = [u0[0] * Math.cos(r) - u0[1] * Math.sin(r), u0[0] * Math.sin(r) + u0[1] * Math.cos(r)];
      let clear = 0; for (let q = 0.2; q <= 9.001; q += 0.1) { if (!clearWalk(m.ex, m.ey, m.ex + dir[0] * q, m.ey + dir[1] * q, 0.05)) break; clear = q; }
      return { degreesFromTheMiddle: deg, dir, clear: round(clear), far: round(Math.hypot(m.ex + dir[0] * clear - m.x, m.ey + dir[1] * clear - m.y)) };
    });
    const line0 = runs.find((r) => r.far >= 8) ?? runs.reduce((p, q) => (q.far > p.far ? q : p), runs[0]);
    const ATS = AT.filter((at) => line0.far >= at + 1), TOP = ATS[0];
    const base = { creature: ID, seed: SEEDS[0], spot: h.code, room: h.room, wayOut: [round(m.ex - m.x), round(m.ey - m.y)],
      theViewsLine: { from: 'the way out', degreesFromTheMiddle: line0.degreesFromTheMiddle, clearForMetres: line0.clear, itsEndFromTheHiddenPlayer: line0.far, allTried: runs.map((r) => [r.degreesFromTheMiddle, r.clear, r.far]) }, distancesTried: ATS, speeds: { onTheLine: MID, whileThePlayerGetsIn: IN, comingToTheSpot: SLOW }, at: {} };
    if (!ATS.length) { skip(code, what, `the longest clear line over the floor from this spot's way out ends ${line0.far} m from the hidden player (lines tried: the middle of the view, and 15, 30 and 45 degrees to each side), too short to bring a creature to 3 m down a line of the view; it needs 4 m`); L.lines[L.lines.length - 1].measured = base; return 'NOT TESTED'; }
    const onLine = (q) => [m.ex + line0.dir[0] * q, m.ey + line0.dir[1] * q], fromBody = (p) => Math.hypot(p[0] - m.x, p[1] - m.y);
    let o = null, why = null; const before = [];
    for (const seed of SEEDS) {
    o = { ...base, seed, seedsTriedBefore: before.length ? [...before] : undefined, at: {} }; why = null;
    const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P);   // `set` needs the tuning panel made (it stays hidden)
    try {
      await P.start();
      const g = (await P.things()).hides.find((q) => q.code === h.code);
      o.wayIn = [round(g.node[0]), round(g.node[1])];
      if (!C.ledWithTheFlashlight) { await P.tap('KeyF'); o.flashlightOff = !!(await P.until((e) => e.player.flashlight === false, null, 12)); }
      else o.ledWithTheFlashlightOn = (await P.now()).player.flashlight === true;
      await P.put(...FAR);
      await P.page.setViewportSize(SMALL);
      const woke = await P.until((e, id) => e.creatures.some((q) => q.id === id && q.awake), ID, stepsFor(rules.wakes[0] + rules.wakeWait + 6), 0);
      if (!woke) why = C.name + ' did not wake in the time given';
      let W = null, B = null;
      if (!why) {
        o.wokeAt = woke.t;
        await F.pace(0); await F.wait(2);
        // the place on the line the Statue is led to: 2.2 m beyond the first distance, or as far as the line is clear
        // the walk starts beside the creature's waking place (the place itself is a plinth or a crate)
        for (const back of [0, 0.2, 0.4]) for (const keep of [0.3, 0.2, 0.1, 0]) for (const [sx, sy] of [[0, 1.2], [1.2, 0], [0, -1.2], [-1.2, 0], [0, 0]]) {
          if (W) break;
          let q = line0.clear - back; while (q > 0.5 && fromBody(onLine(q)) > TOP + 2 - back) q -= 0.1; B = onLine(q);
          W = walk([c.wake.x + sx, c.wake.y + sy], B, keep); if (W) o.walk = { metres: W.metres, keptFromThings: keep, toThePlaceOnTheLine: [round(B[0]), round(B[1])], metresFromTheHiddenPlayer: round(fromBody(B)) };
        }
        if (!W) why = 'no walk found from the court to the place on the line of the view';
      }
      if (!why) {
        // 3. it is led to the line by sight, then stood on it
        const r = await drive(P, (n, a, hand, game) => {
          const s = n.creatures.find((q) => q.id === a.id);
          if (n.phase !== 'night') throw new Error('the night ended: ' + n.phase);
          const st = (window.__lead ??= { stage: 1, way: [] });
          const proj = (s.x - a.org[0]) * a.dir[0] + (s.z - a.org[1]) * a.dir[1], lat = Math.abs((s.x - a.org[0]) * a.dir[1] - (s.z - a.org[1]) * a.dir[0]), dist = Math.hypot(s.x - a.body[0], s.z - a.body[1]);
          const note = (p, w) => st.way.push([n.t, +s.x.toFixed(2), +s.z.toFixed(2), s.room, s.mode, +p[0].toFixed(2), +p[1].toFixed(2), +dist.toFixed(2), +lat.toFixed(2), w]);
          if (st.stage === 1) {
            let bi = 0, bd = 1e9; for (let i = 0; i < a.pts.length; i++) { const d = Math.hypot(a.pts[i][0] - s.x, a.pts[i][1] - s.z); if (d < bd) { bd = d; bi = i; } }
            let j = bi; while (j < a.pts.length - 1 && a.cum[j] - a.cum[bi] < a.ahead) j++;
            const last = a.pts.length - 1, dB = Math.hypot(s.x - a.pts[last][0], s.z - a.pts[last][1]);
            if (j === last && dB <= 3) { st.stage = 2; st.slowedAt = n.t; st.set = a.set.map((p) => [p, game.set(p, a.mid)]); }
            else { game.put(a.pts[j][0], a.pts[j][1], s.x, s.z); note(a.pts[j], 'led'); return null; }
          }
          if (lat <= a.side && proj > 0 && dist >= a.top + 0.5 && dist <= a.top + 0.9) {
            game.put(a.node[0], a.node[1], a.spot[0], a.spot[1]);
            return { at: [+s.x.toFixed(2), +s.z.toFixed(2)], room: s.room, mode: s.mode, t: n.t, metresFromTheHiddenPlayer: +dist.toFixed(2), offTheLine: +lat.toFixed(2), slowedAt: st.slowedAt, set: st.set.concat(a.set.map((p) => [p, game.set(p, a.slow)])) };
          }
          const at = (q) => [a.org[0] + a.dir[0] * q, a.org[1] + a.dir[1] * q], far = (p) => Math.hypot(p[0] - s.x, p[1] - s.z);
          let p = at(dist < a.top + 0.5 ? Math.min(a.clear, proj + 1.6) : Math.max(a.least, proj - 1.6)), w = dist < a.top + 0.5 ? 'farther' : 'nearer';
          if (far(p) < 1.3) { p = at(Math.max(a.least, proj - 1.6)); w = 'nearer'; }
          if (far(p) < 1.3) { p = at(Math.min(a.clear, proj + 1.6)); w = 'farther'; }
          if (far(p) < 1.3) throw new Error('no place on the line 1.3 m or more from it');
          game.put(p[0], p[1], s.x, s.z); note(p, w);
          return null;
        }, { id: ID, pts: W.pts, cum: W.cum, ahead: AHEAD, body: [m.x, m.y], org: [m.ex, m.ey], dir: line0.dir, clear: line0.clear, least: 0.3, top: TOP, side: SIDE, node: [g.node[0], g.node[1]], spot: [g.x, g.z], set: SET, mid: MID, slow: IN }, 0.25, 900);
        o.led = { ...r, itsWay: await P.G(() => (window.__lead?.way ?? []).filter((_, i, w) => i % 10 === 0 || i === w.length - 1)) };
        if (!r.ok) why = `${C.name} was not brought onto the line of the view ${TOP + 0.5} to ${TOP + 0.9} m from the hidden player's place in ${round(r.pictures * 0.25)} s` + (r.error ? ` (${r.error})` : '');
      }
      if (!why) {
        // 3. E, and the clock on until the player is inside
        await P.page.setViewportSize(P.size);
        await F.on(0.02);                                                        // the body takes the put
        o.promptAtTheWayIn = (await P.screen()).prompt;
        await P.tap('KeyE');
        const inn = await drive(P, (n, a, hand) => {
          const e = hand.steps[hand.steps.length - 1], s = n.creatures.find((q) => q.id === a.id), b = hand.body;
          if (n.phase !== 'night' || e.over) throw new Error('the night ended while the player got in: ' + n.phase + ' ' + JSON.stringify(e.result ?? null));
          return e.player.hidden === a.code && !e.player.gettingIn ? { t: e.t, metres: +Math.hypot(s.x - b.x, s.z - b.z).toFixed(2), its: [+s.x.toFixed(2), +s.z.toFixed(2)], mode: s.mode, player: [+b.x.toFixed(2), +b.z.toFixed(2)], flashlight: e.player.flashlight } : null;
        }, { id: ID, code: h.code }, 0.25, 40);
        o.gotIn = inn;
        o.speedSetOnceInside = await P.G(({ set, v }) => set.map((p) => [p, window.__game.set(p, v)]), { set: SET, v: SLOW });
        if (!inn.ok) why = 'the player did not get into the spot' + (inn.error ? ` (${inn.error})` : ` in ${inn.pictures} steps`);
      }
      // 4. the two distances
      for (const at of ATS) {
        if (why) break;
        const r = await drive(P, (n, a, hand) => {
          const e = hand.steps[hand.steps.length - 1], s = n.creatures.find((q) => q.id === a.id), b = hand.body;
          if (n.phase !== 'night' || e.over) throw new Error('the night ended: ' + n.phase + ' ' + JSON.stringify(e.result ?? null));
          if (e.player.hidden !== a.code) throw new Error('the player is no longer in the spot');
          const d = Math.hypot(s.x - b.x, s.z - b.z);
          (window.__near ??= []).push([e.t, +s.x.toFixed(2), +s.z.toFixed(2), s.mode, +d.toFixed(2)]);
          return d <= a.at ? { t: e.t, metres: +d.toFixed(2), mode: s.mode } : null;
        }, { id: ID, code: h.code, at }, 0.25, 260);
        const A = (o.at[at + 'm'] = { reached: r.ok, pictures: r.pictures, ...(r.error ? { stopped: r.error } : {}) });
        if (!r.ok) { A.itsWayWhileThePlayerHid = await P.G(() => (window.__near ?? []).filter((_, i, w) => i % 8 === 0 || i === w.length - 1)); why = r.error ?? `${C.name} did not come to ${at} m of the hidden player in ${round(r.pictures * 0.25)} s`; break; }
        await F.wait(4);
        const n = await P.now(), q = (await P.night()).creatures.find((x) => x.id === ID), b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch }; });
        const name = `hidesee-${code}-${at}m`, pA = await P.png(name);
        const left = await F.show('night creatures', ID, false); await F.wait(2);
        const pB = await P.png(name + '-without');
        await F.show('night creatures', ID, true); await F.wait(1);
        const d = await differ(ctx, pA, pB, WHOLE, 4, 12), by = {};
        for (const t of [2, 8]) { const x = await differ(ctx, pA, pB, WHOLE, 4, t); by[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference, itsBrightness: x.brightnessInFirst, behindIt: x.brightnessInSecond, box: x.box }; }
        const ux = m.ex - m.x, uz = m.ey - m.y, vx = q.x - b.x, vz = q.z - b.z;
        const off = Math.abs(Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz)) * 180 / Math.PI, metres = Math.hypot(vx, vz);
        Object.assign(A, { t: n.t, phase: n.screen.phase, over: n.over, hiddenIn: n.player.hidden ?? null, flashlight: n.player.flashlight, roomLit: n.lit.includes(h.room), effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe },
          faultsBroken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code), player: [round(b.x), round(b.z)], viewYaw: round(b.yaw, 3), itsPlace: [round(q.x), round(q.z)], itsRoom: q.room, itsMode: q.mode, awake: q.awake,
          metresFromThePlayer: round(metres), degreesOffTheMiddleOfTheView: round(off, 1), clearLineFromTheWayOut: clearWalk(m.ex, m.ey, q.x, q.z, 0.05), partsLeftOut: left, theGamesClock: n.clock,
          differs: d, itsBrightness: d.brightnessInFirst, behindIt: d.brightnessInSecond, fainter: by, pictureShare: await roomShare(ctx, pA), madeOut: seen(d),
          pictures: [name, name + '-without'].map((w) => `out/play/${w}${TAG}.png`) });
        A.fair = A.phase === 'night' && !A.over && A.hiddenIn === h.code && A.flashlight === false && A.roomLit === false && A.awake && !A.effects.dark && !A.effects.haze && !A.effects.strobe && !A.faultsBroken.some((f) => LIGHT.includes(f)) && Math.abs(A.metresFromThePlayer - at) <= 0.3 && A.degreesOffTheMiddleOfTheView <= 45 && A.clearLineFromTheWayOut && A.partsLeftOut > 0;
      }
    } catch (e) { why = 'the check stopped: ' + String(e.message ?? e).split('\n')[0]; }
    finally { errors.push(...P.errors); await P.close(); nights.push({ seed, spot: h.code, creature: ID }); }
    const light = [...new Set(Object.values(o.at).flatMap((A) => (A.faultsBroken ?? []).filter((f) => LIGHT.includes(f))))];
    if (!light.length) break;
    before.push({ seed, brokenInAPicture: light });
    }
    const got = ATS.map((at) => o.at[at + 'm']), unfair = got.filter((A) => A && A.differs && !A.fair);
    say(SETTING, code, why ?? '', `line ${line0.degreesFromTheMiddle} deg, clear ${line0.clear} m;`, ...ATS.map((at) => { const A = o.at[at + 'm']; return A?.differs ? `${at} m: ${A.differs.changed} squares by ${A.differs.meanDifference} (at ${A.metresFromThePlayer} m, ${A.degreesOffTheMiddleOfTheView} deg off, fair ${A.fair})` : `${at} m: no pair`; }));
    if (why || got.some((A) => !A?.differs) || unfair.length) {
      skip(code, what, why ?? `not a fair pair: ${JSON.stringify(unfair.map((A) => ({ metres: A.metresFromThePlayer, degreesOff: A.degreesOffTheMiddleOfTheView, clearLine: A.clearLineFromTheWayOut, hiddenIn: A.hiddenIn, flashlight: A.flashlight, roomLit: A.roomLit, effects: A.effects, faultsBroken: A.faultsBroken, over: A.over, partsLeftOut: A.partsLeftOut })))}`);
      L.lines[L.lines.length - 1].measured = o;
      return 'NOT TESTED';
    }
    const ok = got.every((A) => A.madeOut);
    line(code, what, ok, o);
    return ok ? 'PASS' : 'FAIL';
  };

  for (const h of LIST) {
    const first = await one(h, THEM[0]);
    if (first !== 'FAIL') continue;                                              // the others only where the Statue cannot be made out
    await one(h, THEM[1]);
    skip(h.code + '-listener', `${h.code}, ${h.name} (${h.kindName}, ${h.room}): from inside, flashlight off, the room dark, the Listener in the view at 6 m and at 3 m: it can be made out`, 'the Listener cannot be led by sight to a place in the view, and the game gives the tests no way to stand a creature (asked as R111)');
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights, measure: 'mine, not the kit\'s, the same as in the kinds standins, dock, armour and antiq: the picture as drawn and the same instant with the Statue left out are compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255; made out means twelve squares or more, by 16 of 255 or more on average. The Statue is not stood by the check (the game gives no way to): it is led by sight onto the middle line of the spot\'s view (or a line 15, 30 or 45 degrees from it where that is clear for longer), slowed with the test-only set (' + MID + ' m/s on the line, ' + IN + ' m/s while the player gets in, ' + SLOW + ' m/s after), and comes down the line by its own rules while the player hides; the pictures are taken with the clock stopped when it is 6 m and 3 m from the player. Where the Statue cannot be made out the same is done with the Lamplighter, led with the flashlight on (the game switches it off once the player is inside); the Listener cannot be led by sight and is NOT TESTED.' } };
}
