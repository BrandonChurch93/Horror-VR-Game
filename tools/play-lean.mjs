// The head leant forward inside a shut hiding spot: from how near its front does a piece of the hide itself hang in the view?
// Asked by the lead on Dec 13 (R261, the Restrooms' middle stall H23, with `rooms-b-24`): "lean the head forward if your tool
// can: say from how near the front a face of the stalls hangs in the view". STATED by the room's builder (through the lead):
// no face shows from behind to an eye 0.40 m or more behind the front, and the game's eye is 0.70 m behind it.
//
// The flat game (keys and mouse) never leans: the eye of a hidden player stays at the spot's own place. So the check moves
// that place itself in the running page, a step at a time, towards the spot's way out (the body's own list of hiding spots,
// had through the game's hook for tests `window.__game.onSounds`, which hands over the session and with it the body: the
// game reads the hidden eye's place from that list at every step of the body). No file is touched and the place is put
// back at the end. What a head-set does with a leaning head (its own darkening) is NOT TESTED here: this is the flat page.
//
// How: the room's light is switched on with E at its switch (a lit picture shows a face of the hide best), the player is put
// at the spot, E gets in, and the night's time is stopped (so the light stays on, and the grain is the same in every picture).
// Then for every lean (0 to FAR m in steps of STEP m): the place moved, two steps of the body (1/60 s each), one picture.
// (Dec 13, first run: with one step the picture at 0.1 m was the picture at 0.05 m again; the game draws the eye between
// the body's last two places.)
// Read from each picture, in the band the config leaves clear (`stage.hide.band`):
//   changedAgainstTheLast   the share of squares of 4 px that differ by more than 12 of 255 from the picture one step back
//   dark                    the share of the band darker than 16 of 255 (a face seen from behind, or the inside of a wall,
//                           comes as a dark or a flat piece)
// The line: over the leans up to the one the builder states as free (the eye 0.40 m or more behind the front, so a lean of
// `free` m, given with --free, 0.3 by default), no picture jumps: the share changed against the last picture is no more than
// JUMP times the mean of the steps before it (and more than 5 in 100 of the band). The bar is mine, not the kit's; the
// pictures are on a sheet and are the better witness.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, stepsFor, differ, framesCtx, framesOf, roomShare, say } from './play-lib.mjs';
import { nightOf } from './play-seeds.mjs';

export const kind = 'lean';
const STEP = 0.05, FAR = 0.9, JUMP = 3, BODY = 1 / 60, TSTEP = 0.1, TFAR = 0.7;   // FAR: past the 0.7 m the builder gives from the eye to the front of H23, to see what comes after it

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line, skip } = L, errors = [];
  const codes = (opt.who ?? 'H23').split(','), FREE = Number.isFinite(opt.free) ? opt.free : 0.3, ENTER = rules.player.hideEnter;
  // --turn 60 or --turn 30,60,90: the turned leans (below); --tfrom, --tstep, --tfar: their first lean, step and last lean in metres;
  // --tonly: the straight leans stop at 0.05 m (a look at the turned ones alone: give --to with it, it is no line of the record)
  const TURNS = String(opt.turn ?? '').split(',').map(Number).filter((v) => v > 0), TFROM = Number.isFinite(opt.tfrom) ? opt.tfrom : 0, TSTEPS = Number.isFinite(opt.tstep) ? opt.tstep : TSTEP, TEND = Number.isFinite(opt.tfar) ? opt.tfar : TFAR, END = opt.tonly ? STEP : FAR;
  // --dark: the room's light is left off (the night as the player mostly has it); the pictures' names end in -dark. A look: give --to.
  const DARK = opt.dark ? '-dark' : '';
  const band = rules.stage?.hide?.band, PART = band ? [0, band[1] / 100, 1, band[2] / 100] : [0, 0.2, 1, 0.8];
  const FC = framesCtx(ctx);
  for (const code of codes) {
    const m = map.hides.find((q) => q.code === code);
    const what = `${code}, ${m?.name ?? '?'} (${m?.room ?? '?'}): from inside, the room's light on, the eye moved from the spot's place towards its way out by 0 to ${FREE} m in steps of ${STEP} m (the lean the room's builder states as free of the hide's own faces): no picture jumps against the one before it`;
    if (!m) { skip(code, what, 'the map has no such hiding spot'); continue; }
    let seed = opt.seed;
    if (seed === undefined) for (let s = 0; s < 400; s++) { const q = nightOf(s, () => ({ x: 0, y: 0 }), 0); if (!q.shut.includes(code)) { seed = s; break; } }
    if (seed === undefined) { skip(code, what, 'no seed under 400 in which this spot is open'); continue; }
    const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P), o = { spot: code, room: m.room, seed, by: 'the spot\'s place moved in the running page (the body\'s list of hiding spots, had through window.__game.onSounds), no file touched; the flat game itself never leans', stepMetres: STEP, statedFreeToMetres: FREE, band: band ?? null, leans: [] };
    let why = null;
    try {
      await P.G(() => { window.__game.onSounds((sounds, told, session) => { window.__leanBody = session.body; }); });   // the body, by the game's own hook for tests
      await P.start();
      const T = await P.things(), g = T.hides.find((q) => q.code === code), sw = T.switches.find((q) => q.room === m.room);
      let s0 = await P.stepNow();
      if (sw && !opt.dark) { await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.tap('KeyE'); const lit = await P.until((e, room) => e.lit.includes(room), m.room, 16, s0); o.roomLit = !!lit; o.litAt = lit?.t ?? null; }
      else o.roomLit = false;
      s0 = await P.stepNow();
      await P.put(g.node[0], g.node[1], g.x, g.z); await P.steps(2);
      await P.tap('KeyE');
      o.hidden = !!(await P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, code, stepsFor(ENTER) + 16, s0));
      if (!o.hidden) why = 'the player did not get into the spot';
      else {
        await P.settle((n, c) => n.player.hidden === c && !n.player.gettingIn, code, 3, 40);
        await F.pace(0); await F.wait(2);
        const at0 = await P.G((code) => { const pl = window.__game.things().hides.find((q) => q.code === code), h = window.__leanBody?.hides?.find((q) => q.i === pl.i); if (!h) return null; window.__leanHome = { i: pl.i, x: h.x, z: h.z }; return { x: h.x, z: h.z, ex: h.ex, ez: h.ez }; }, code);
        if (!at0) throw new Error('the body\'s list of hiding spots was not had from the game\'s hook for tests (onSounds gives the session, the session its body)');
        const dx = at0.ex - at0.x, dz = at0.ez - at0.z, len = Math.hypot(dx, dz) || 1;
        o.spotAt = [round(at0.x), round(at0.z)]; o.wayOutAt = [round(at0.ex), round(at0.ez)]; o.metresFromTheSpotToTheWayOut = round(len);
        let last = null;
        for (let k = 0; k * STEP <= END + 1e-9; k++) {
          const d = round(k * STEP), x = at0.x + dx / len * d, z = at0.z + dz / len * d;
          await P.G(([x, z]) => { const h = window.__leanBody.hides.find((q) => q.i === window.__leanHome.i); h.x = x; h.z = z; }, [x, z]);
          await F.on(BODY); await F.on(BODY); await F.wait(2);                // two steps of the body: the game draws between the last two places of the body, so after two steps at one place the picture is from that place whatever the instant
          const b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch }; }), n = await P.now();
          const name = `lean-${code}-${String(Math.round(d * 100)).padStart(2, '0')}cm${DARK}`, png = await P.png(name);
          const A = { lean: d, eyeAt: [round(b.x, 3), round(b.z, 3)], eyeMoved: round(Math.hypot(b.x - at0.x, b.z - at0.z), 3), t: n.t ?? null, roomLit: !!n.lit?.includes(m.room), hidden: n.player?.hidden === code, picture: `out/play/${name}` };
          const sh = await roomShare(ctx, png); A.brighterThan16OfTheView = sh?.withoutTheBarsAndTheWords ?? sh?.brighterThan16 ?? null;
          if (last) { const x12 = await differ(ctx, png, last, PART, 4, 12); A.changedAgainstTheLast = x12.share; A.meanDifference = x12.meanDifference; A.box = x12.box; }
          o.leans.push(A); last = png;
        }
        // --turn 60: the same leans once more (0 to TFAR m in steps of TSTEP m) with the head turned by that many degrees to the
        // right and to the left, with the real mouse (the flat game turns a hidden player's view with it; a head-set does it with
        // the head). Pictures only, with the share changed against the lean before; they are not part of the line.
        if (TURNS.length) {
          const yawNow = () => P.G(() => window.__hand.body.yaw), cy = P.size.height / 2; let mx = P.size.width / 2;
          const y0 = await yawNow(); mx += 300; await P.page.mouse.move(mx, cy, { steps: 6 }); await F.on(BODY); await F.on(BODY); await F.wait(2);
          const per = Math.abs((await yawNow()) - y0) / 300;                 // radians a pixel of the mouse, MEASURED here
          o.turned = { degreesWanted: TURNS, fromMetres: TFROM, stepMetres: TSTEPS, toMetres: TEND, radiansAPixel: round(per, 6), sides: [] };
          if (per > 0) {
            for (const [TURN, side, to] of TURNS.flatMap((T) => { const px = Math.round(T * Math.PI / 180 / per); return [[T, 'right', px], [T, 'left', -px]]; })) {
              const go = Math.round(mx - P.size.width / 2); mx += to - go; await P.page.mouse.move(mx, cy, { steps: 8 }); await F.on(BODY); await F.on(BODY); await F.wait(2);
              const S = { side: `the mouse moved to the ${side}`, degrees: TURN, yawMovedDegrees: round(((await yawNow()) - y0) * 180 / Math.PI, 1), leans: [] }; let lastT = null;
              for (let k = 0; TFROM + k * TSTEPS <= TEND + 1e-9; k++) {
                const d = round(TFROM + k * TSTEPS, 3), x = at0.x + dx / len * d, z = at0.z + dz / len * d;
                await P.G(([x, z]) => { const h = window.__leanBody.hides.find((q) => q.i === window.__leanHome.i); h.x = x; h.z = z; }, [x, z]);
                await F.on(BODY); await F.on(BODY); await F.wait(2);
                const b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z }; }), n = await P.now();
                const name = `lean-${code}-${String(Math.round(d * 100)).padStart(2, '0')}cm-${side}${TURN}${DARK}`, png = await P.png(name);
                const A = { lean: d, eyeAt: [round(b.x, 3), round(b.z, 3)], t: n.t ?? null, roomLit: !!n.lit?.includes(m.room), hidden: n.player?.hidden === code, picture: `out/play/${name}` };
                const sh = await roomShare(ctx, png); A.brighterThan16OfTheView = sh?.withoutTheBarsAndTheWords ?? sh?.brighterThan16 ?? null;
                if (lastT) { const x12 = await differ(ctx, png, lastT, PART, 4, 12); A.changedAgainstTheLast = x12.share; A.meanDifference = x12.meanDifference; A.box = x12.box; }
                S.leans.push(A); lastT = png;
              }
              o.turned.sides.push(S);
            }
            const go = Math.round(mx - P.size.width / 2); mx -= go; await P.page.mouse.move(mx, cy, { steps: 8 }); await F.on(BODY); await F.on(BODY); await F.wait(2);
            o.turned.yawPutBackDegreesOff = round(((await yawNow()) - y0) * 180 / Math.PI, 1);
          }
        }
        await P.G(() => { const H = window.__leanHome, h = window.__leanBody.hides.find((q) => q.i === H.i); h.x = H.x; h.z = H.z; });
        await F.on(BODY); await F.wait(2);
        const b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z }; });
        o.putBack = Math.hypot(b.x - at0.x, b.z - at0.z) < 0.002;
      }
    } catch (e) { why = String(e.message ?? e).slice(0, 300); }
    errors.push(...P.errors); await P.close();
    if (why || !o.leans.length) { skip(code, what, (why ?? 'no picture') + ' ' + JSON.stringify(o).slice(0, 600)); continue; }
    const moved = o.leans.every((A) => Math.abs(A.eyeMoved - A.lean) < 0.005), inAll = o.leans.every((A) => A.hidden);
    // the jumps: a step whose share changed is more than JUMP times the mean of the steps before it and more than 5 in 100
    const jumps = [];
    for (let k = 2; k < o.leans.length; k++) {
      const before = o.leans.slice(1, k).map((A) => A.changedAgainstTheLast), mean = before.reduce((s, v) => s + v, 0) / before.length, A = o.leans[k];
      if (A.changedAgainstTheLast > 0.05 && A.changedAgainstTheLast > JUMP * mean) jumps.push({ lean: A.lean, changedAgainstTheLast: A.changedAgainstTheLast, meanOfTheStepsBefore: round(mean, 4) });
    }
    o.jumps = jumps; o.firstJumpAtLean = jumps.length ? jumps[0].lean : null; o.theEyeMovedAsWanted = moved; o.hiddenInEveryPicture = inAll;
    o.bar = `mine, not the kit's: a jump is a step whose share of changed squares (4 px, more than 12 of 255, in the clear band) is over 0.05 and over ${JUMP} times the mean of the steps before it`;
    if (!moved || !inAll) { skip(code, what, 'the eye did not move as wanted, or the player was not inside in every picture: ' + JSON.stringify(o).slice(0, 900)); continue; }
    say(code, 'leans', o.leans.map((A) => `${A.lean}:${A.changedAgainstTheLast ?? '-'}`).join(' '), 'jumps', JSON.stringify(jumps));
    line(code, what, !jumps.some((j) => j.lean <= FREE + 1e-9), o);
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { step: STEP, far: FAR, jump: JUMP } };
}
