// The catch, by hand: stand in a creature's way with `put`; the catch comes; in the frames of the catch the creature fills the
// view (the share of the frame it covers is given frame by frame); then black; then the title, with one line on how the night
// went. Before a catch that comes from out of view, the steps' lists carried the warning music.
// What should happen is taken from kit/02-SUBJECT.md ("At 1.0 m the creature is in your face: it lunges to your head, the light
// catches it, it screams, and the picture cuts to black. Then the title screen."; "Both end at the title screen with a short line
// on how the night went"; "Warning music starts when a hunter is within 16 m"), kit/07 ("A catch that is not in the face" is a
// fail; "The warning music always plays before a catch that comes from out of view") and config/rules.json (catchR, music, wakes).
//
// Nobody here can watch video: the motion is judged from frames in a row. Each creature is caught twice, each in a night in
// which it wakes first: once with the player facing it (`seen`), once with the player's back to it (`unseen`: out of view).
//   the wake      the player is stood far off (the Plant room) until the creature has woken, and three seconds more
//   the put       the player is stood 2.5 m ahead of it on the line it is walking (or, if it stands, 2.5 m off where the floor is
//                 free), facing it. If no catch has come in 8 s the player is stood nearer (1.5 m, then 0.8 m).
//                 Out of view (`unseen`) the player is stood 10 m ahead of it, facing away, and given 16 s; then 6 m, then as
//                 above. Ten metres is inside the 16 m the kit gives the warning music, and far enough that a catch is not in
//                 the very step of the put: stood 2.5 m off, a catch came with no step between the put and the catch, and a
//                 line about the music before it had nothing to count (MEASURED Dec 11 with the Statue faced, seed 0, on 090938c).
//   what each     the kit's table (kit/02, the three creatures) says what each hunts by, so the player gives it that:
//   is given      the Statue hunts by sight and moves only while no light is on it: seen, the flashlight is put out first with F;
//                 the Lamplighter hunts by light: the flashlight stays on; the Listener is blind and "takes you only within
//                 2.5 s of your last sound": the player walks (W held) from the put on.
//   listener-     an extra line from the same table ("You beat it by: standing still"): before the walk, the player stands
//   still         still and silent 1.5 m ahead of the patrolling Listener for 6 s. Wanted: no catch.
//   the frames    the check hands the game the time of each picture (tools/play-lib.mjs, framesCtx): 0.05 s a picture up to the
//                 catch, stopped by itself in the picture in which the catch begins, then on by 0.15 s a frame (0.5 s in the black).
//                 Each frame is taken twice at the same instant, as drawn and with the creature left out of the drawing; the share
//                 of the frame's squares (4 pixels a side) that differ by more than 8 of 255 is what the creature covers.
//   my measures, not the kit's:  fills the view = at its most, the creature covers half the frame or more;
//                 black = in every frame the game calls black, under a hundredth of the picture is brighter than 16 of 255;
//                 warned = every step of the rules from the put to the catch carried `music` naming this creature, one at least.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, read, differ, isFree, clearWalk, framesCtx, framesOf, pool, say, words, holds, SETTING } from './play-lib.mjs';

export const kind = 'catch';
const NAMES = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };
const WHOLE = [0, 0, 1, 1];

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L, errors = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const firstOf = (id) => all.seeds.tenNights.nights.find((n) => n.order[0] === id)?.seed;
  const FAR = [59.05, 2.75, 59.05, 1.75], SMALL = { width: 320, height: 180 };
  const FC = framesCtx(ctx), list = (v) => [].concat(v ?? []);
  const jobs = [];
  for (const c of map.creatures) for (const way of ['seen', 'unseen']) if (!opt.who || opt.who.split(',').some((w) => w === c.id || w === `${c.id}-${way}`)) jobs.push({ c, way });

  // one page at a time unless --jobs says more: with three at once on four cores a picture or a page ran into the browser's
  // own 30 s limit and the line did not run (my machine, Dec 12; the night builder's, Dec 13)
  // (one page at a time: 32 minutes for the six nights on desktop on four cores, measured Dec 12 with --jobs 1 and Dec 13 by default)
  const results = await pool(jobs, opt.jobs ?? 1, async ({ c, way }) => {
    const seed = opt.seed ?? firstOf(c.id), o = { seed, way, wakesFirst: c.id };
    // a page that does not open is a line that did not run, said as such, not the end of the whole run
    let P; try { P = await openPage(FC, seed, 'full'); } catch (e) { const error = 'the page did not open: ' + String(e.message ?? e).split('\n')[0]; say(SETTING, c.id, way, error); return { o: { ...o, error }, ok: { ran: false } }; }
    const F = framesOf(P);
    try {
      await P.start();
      const me = (n) => n.creatures.find((q) => q.id === c.id);
      if (c.id === 'statue' && way === 'seen') { await P.tap('KeyF'); o.flashlightOff = !!(await P.until((e) => e.player.flashlight === false, null, 12)); }
      await P.put(...FAR);
      await P.page.setViewportSize(SMALL);
      const woke = await P.until((e, id) => e.creatures.some((q) => q.id === id && q.awake), c.id, stepsFor(rules.wakes[0] + rules.wakeWait + 6), 0);
      if (!woke) return { o: { ...o, note: 'it did not wake in the time given' }, ok: {} };
      o.wokeAt = woke.t;
      // from here the check hands the game its clock, so that every put falls in the same step of the rules every time: the
      // clock is stopped, brought to the edge of a step, and stepped to three seconds after the wake
      await F.pace(0);
      o.clock = { aligned: await F.align(), steppedTo: await F.toTime(woke.t + 3) };
      o.musicWhileFarOff = (await P.heard('music', woke.step)).filter((m) => list(m.near).some((q) => q.who === c.id)).length;
      // the put: ahead of it on its line, nearer each time if no catch comes
      let end = null, putStep = null;
      const ahead = async (D) => {
        const rec = await P.record((await P.stepNow()) - 2), a = me(rec[0]), b = me(rec[rec.length - 1]);
        const dx = b.x - a.x, dz = b.z - a.z, moving = Math.hypot(dx, dz) > 0.05;
        for (let k = 0; k < 24; k++) {
          const base = moving ? Math.atan2(dz, dx) : 0, ang = base + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * Math.PI / 12;
          const x = b.x + Math.cos(ang) * D, z = b.z + Math.sin(ang) * D;
          if (isFree(x, z) && clearWalk(b.x, b.z, x, z, 0.05)) return { x: round(x), z: round(z), offItsLine: round(Math.abs(ang - base) * 180 / Math.PI, 0), b, moving, t: rec[rec.length - 1].t };
        }
        return null;
      };
      if (c.id === 'listener' && way === 'seen') {
        const at = await ahead(1.5);
        if (at) {
          const s0 = await P.stepNow();
          await P.put(at.x, at.z, at.b.x, at.b.z);
          await F.go(26, 0.25);
          const rec = await P.record(s0 + 1), nearest = Math.min(...rec.map((e) => Math.hypot(me(e).x - e.x, me(e).z - e.z)));
          o.still = { stoodAt: [at.x, at.z], itWasAt: [at.b.x, at.b.z], itWasWalking: at.moving, seconds: round((rec[rec.length - 1].step - s0) * DT), nearestItCame: round(nearest), stepsWithin1m: rec.filter((e) => Math.hypot(me(e).x - e.x, me(e).z - e.z) <= rules.catchR).length,
            playerSounds: [...new Set(rec.flatMap((e) => e.list.map((q) => q.what)).filter((w) => ['steps', 'cloth', 'knocked'].includes(w)))], caught: rec.some((e) => e.over), modes: [...new Set(rec.map((e) => me(e).mode))] };
          if (o.still.caught) return { o: { ...o, note: 'the Listener took a player standing still and silent' }, ok: { catchComes: false }, still: o.still };
        }
      }
      await F.holdAt('caught');
      for (const D of way === 'unseen' ? [10, 6, 2.5, 1.5, 0.8] : [2.5, 1.5, 0.8]) {
        const at = await ahead(D), b = at?.b;
        if (!at) continue;
        const face = way === 'seen' ? [b.x, b.z] : [2 * at.x - b.x, 2 * at.z - b.z];
        putStep = await P.stepNow();
        await P.put(at.x, at.z, face[0], face[1]);
        (o.puts ??= []).push({ metresAhead: D, at: [at.x, at.z], itWasAt: [b.x, b.z], itWasWalking: at.moving, mode: b.mode, degreesOffItsLine: at.offItsLine, facing: way === 'seen' ? 'it' : 'away from it', t: at.t });
        if (c.id === 'listener') await P.down('KeyW');
        // on, 0.05 s a picture, the pictures counted in the page, until the clock is stopped at the catch (8 s of game time, 16 s
        // for a far put); if no catch comes the clock is stopped again for the next put
        if ((await F.go(D > 3 ? 320 : 160, 0.05)).held) end = await P.last();
        if (c.id === 'listener') await P.up('KeyW');
        if (end) break;
      }
      await P.page.setViewportSize(P.size); await F.wait(3);
      if (!end) return { o: { ...o, note: 'no catch came, even stood 0.8 m ahead of it' }, ok: { catchComes: false } };
      const rec = await P.record(putStep + 1), last = rec[rec.length - 1];
      o.given = c.id === 'statue' ? (way === 'seen' ? 'flashlight off: no light on it' : 'the player\'s back and light turned from it') : c.id === 'lamp' ? 'the flashlight on' : 'the player walking (W held)';
      o.catch = { t: last.t, flashlight: last.player.flashlight, pace: last.player.pace, secondsAfterTheWake: round(last.t - o.wokeAt), secondsAfterThePut: round((last.step - putStep) * DT), over: last.over, reason: last.result?.reason ?? null, by: last.result?.caughtBy ?? null,
        scream: list(last.sounds.scream).map((s) => s.who), catchHit: list(last.sounds['catch hit']).map((s) => ({ who: s.who, after: s.after })) };
      const before = rec.filter((e) => e.step < last.step), named = before.filter((e) => list(e.sounds.music).some((m) => list(m.near).some((q) => q.who === c.id)));
      const firstNear = named.length ? list(named[0].sounds.music).flatMap((m) => list(m.near)).find((q) => q.who === c.id) : null;
      o.music = { stepsFromThePutToTheCatch: before.length, stepsThatCarriedIt: named.length, firstAt: named[0]?.t ?? null, secondsBeforeTheCatch: named.length ? round(last.t - named[0].t) : 0, far: firstNear?.far ?? null, within: firstNear?.within ?? null,
        sting: rec.some((e) => e.sounds.sting), huntStarts: rec.some((e) => e.sounds['hunt starts']) };
      // the frames
      o.frames = [];
      for (let i = 0; i < 24; i++) {
        const n = await P.night(); if (n.phase !== 'caught' || !n.caught) break;
        const cg = n.caught, scr = await P.screen();
        const A = await P.png(`catch-${c.id}-${way}-${String(i).padStart(2, '0')}`), r = (await read(ctx, A, { v: WHOLE })).parts.v;
        const f = { since: cg.since, lunge: cg.k, beam: cg.beam, black: cg.black, blackOnTheScreen: round(scr.black), brightness: r.mean, shareBrighterThan16: r.notBlack, covers: null };
        if (i === 0) { o.caught = { who: cg.who, name: cg.name, from: cg.from, metresOff: cg.far }; const A2 = await P.png(null); o.sameInstantTwice = (await differ(ctx, A, A2, WHOLE, 4, 8)).changed; }
        if (!cg.black) {
          f.partsLeftOut = await F.show('night creatures', c.id, false); await F.wait(2);
          const B = await P.png(opt.shots ? `catch-${c.id}-${way}-${String(i).padStart(2, '0')}-without` : null);
          await F.show('night creatures', c.id, true); await F.wait(1);
          const d = await differ(ctx, A, B, WHOLE, 4, 8); f.covers = d.share; f.box = d.box; f.boxShare = d.box ? round((d.box[2] - d.box[0]) * (d.box[3] - d.box[1]), 3) : 0; f.itsBrightness = d.brightnessInFirst;   // how bright the creature's own squares are, of 255 (the kit: "the light catches it"); given, not held to a number
        }
        o.frames.push(f);
        await F.on(cg.black ? 0.5 : 0.15);
      }
      // the title
      await F.pace(null);
      o.titleCame = await P.G(() => new Promise((done) => { let n = 0; const tick = () => { const s = window.__game.screen(); if (s.phase === 'title' && s.title) return done(true); if (++n > 400) return done(false); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
      await F.wait(3);
      const scr = await P.screen(), T = await P.png(`catch-${c.id}-${way}-title`), tr = await read(ctx, T, { v: WHOLE }, { v: [2, 1] }), seenWords = words(tr.parts.v.png);
      o.title = { up: scr.title, phase: scr.phase, lineOnTheNight: scr.last, blackOnTheScreen: round(scr.black), readFromThePicture: seenWords ? holds(seenWords, scr.last, 4) : 'UNKNOWN: no tesseract on this machine', brightness: tr.parts.v.mean };
      const lit = o.frames.filter((f) => !f.black), dark = o.frames.filter((f) => f.black), most = Math.max(0, ...lit.map((f) => f.covers ?? 0));
      o.mostCovered = most; { const top = lit.find((f) => (f.covers ?? 0) === most); o.atItsMost = top ? { since: top.since, covers: top.covers, box: top.box, boxShare: top.boxShare, itsBrightness: top.itsBrightness } : null; }
      const ok = {
        catchComes: o.catch.reason === 'caught' && o.catch.by === c.id && o.catch.scream.includes(c.id) && o.catch.catchHit.some((s) => s.who === c.id),
        fillsTheView: most >= 0.5,
        thenBlack: dark.length > 0 && dark.every((f) => f.shareBrighterThan16 < 0.01),
        thenTheTitle: o.titleCame && scr.title === true && String(scr.last).trim().length > 0 && o.title.readFromThePicture !== false,
        ...(way === 'unseen' ? { warnedByTheMusic: named.length > 0 && named.length === before.length } : {}),
      };
      return { o, ok };
    } catch (e) { return { o: { ...o, error: String(e.message ?? e).split('\n')[0] }, ok: { ran: false } }; }
    finally { errors.push(...P.errors); await P.close(); say(SETTING, c.id, way, 'most covered', o.mostCovered, 'frames', o.frames?.length, 'music steps', o.music?.stepsThatCarriedIt, 'of', o.music?.stepsFromThePutToTheCatch, o.error ? 'ERROR: ' + o.error : '', o.note ? 'NOTE: ' + o.note : ''); }
  });
  results.forEach(({ o, ok }, i) => {
    const { c, way } = jobs[i];
    line(`${c.id}-${way}`, `${NAMES[c.id]}, ${way === 'seen' ? 'the player facing it' : 'from out of view, the player\'s back to it'}: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night${way === 'unseen' ? '; the steps before the catch carried the warning music' : ''}`,
      Object.keys(ok).length > 0 && Object.values(ok).every(Boolean), { ok, ...o });
  });
  const st = results.find((r, i) => jobs[i].c.id === 'listener' && jobs[i].way === 'seen')?.o.still;
  if (st) line('listener-still', 'extra, from the kit\'s table (the Listener: "You beat it by: standing still"): the player standing still and silent 1.5 m ahead of the patrolling Listener is not taken', !st.caught && st.playerSounds.length === 0, st);
  line('errors', 'no page errors in the nights of the catches', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { nights: jobs.length, measure: { fillsTheView: 'mine, not the kit\'s: at its most the creature covers half the frame or more (squares of 4 pixels that differ by more than 8 of 255 between the frame as drawn and the same instant with the creature left out)', black: 'mine: under a hundredth of the picture brighter than 16 of 255', warned: 'mine: every step of the rules from the put to the catch carried `music` naming the creature' } } };
}
