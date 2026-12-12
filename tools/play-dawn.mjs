// Dawn, by the night builder's scripted player: a night that reaches six o'clock ends in the win, and goes back to the title.
// What should happen is taken from kit/02-SUBJECT.md ("Win: 6 AM with all three fixed. The chain drops from the front doors.
// ... Both end at the title screen with a short line on how the night went"), kit/09 line 1 and config/rules.json (night: 720 s,
// so an hour is 120 s), and from src/game/SOUNDS.md for the names of the sounds (`hour` at 1 to 5 AM, `dawn` with `chain`).
//
// A person's keys would take twelve minutes of game time a night and a night a person can lose, so the walking is the night
// builder's scripted player: ?mode=bot&bot=careful&speed=240 (240 steps of the body to a picture: the same night, sooner).
// Seeds are tried in order from 1 until a night is won; every night tried is in the line, lost ones too.
// When the game goes to dawn the check stops the clock in that picture (tools/play-lib.mjs, framesCtx), puts the scripted
// player's speed back to 1, and then steps the dawn 0.5 s a frame: a picture of each, the closing words on the screen, and
// where the chain on the front doors is in the scene. Then the title: its picture and its one line.
//   reaches six     the night's last step is at 720 s less one step, the result is a win by `dawn`, three faults fixed
//   the hours       the steps' lists carried `hour` 1, 2, 3, 4, 5 at 120, 240, 360, 480, 600 s (to the step) and `dawn` with chain true
//   the chain       in the frames of the dawn the chain on the front doors ends lower than it began, or is no longer drawn
//   the words       closing words are on the screen in a frame of the dawn
//   the title       the title comes back, with one line on how the night went
import fs from 'node:fs';
import { openPage, makeLines, round, rules, DT, read, framesCtx, framesOf, say, words, holds, SETTING } from './play-lib.mjs';

export const kind = 'dawn';
export async function run(ctx, opt = {}) {
  const THINGS = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8')).things.faults.things;
  const L = makeLines(kind), { line } = L, errors = [], tried = [];
  const FC = framesCtx(ctx), list = (v) => [].concat(v ?? []), SMALL = { width: 320, height: 180 }, WHOLE = [0, 0, 1, 1];
  const seeds = opt.seed !== undefined ? [opt.seed] : [1, 2, 3, 4, 5, 6], skill = 'careful', speed = 240;
  let won = null;
  for (const seed of seeds) {
    const P = await openPage(FC, seed, 'full', { mode: 'bot', bot: skill, speed, nights: 1 }), F = framesOf(P), o = { seed, player: `the scripted player, ${skill}`, speed };
    try {
      await P.page.setViewportSize(SMALL);
      await F.holdAt('dawn');
      // the night: wait for dawn (the clock stops itself there) or for the title after a catch
      let phase = null, pictures = 0;
      for (let k = 0; k < 900; k++) {
        const s = await P.G(() => ({ phase: window.__game.screen().phase, nights: window.__game.screen().nights, held: window.__frames.held, started: window.__hand.steps.length }));
        phase = s.phase; pictures = await F.wait(10);
        if (s.held) break;
        if (s.started > 0 && s.phase === 'title') break;
        if (k === 20 && s.started === 0) await P.click();                 // the title did not start by itself
      }
      const rec = await P.record(0), last = rec[rec.length - 1];
      o.night = { firstStepOnRecord: rec[0]?.t ?? null, lastStep: last?.t ?? null, over: last?.over ?? null, result: last?.result ?? null, picturesDrawn: pictures };
      const hours = rec.flatMap((e) => list(e.sounds.hour).map((h) => ({ hour: h.hour, t: e.t })));
      o.hours = hours; o.dawnSound = list(last?.sounds.dawn).map((d) => ({ chain: d.chain }));
      o.faults = last ? last.faults.filter((f) => f.brokeAt >= 0).map((f) => ({ code: f.code, brokeAt: f.brokeAt, fixedAt: f.fixedAt })) : [];
      // where the scripted player looks while it fixes (the lead, Dec 11, 9:14 PM MT: with night-07 it looks at the fault it fixes):
      // for every step whose list has `fixing`, the degrees between the way the body faces and the way to the fault's place
      // The step's `fixing` is placed at the hands (src/game/SOUNDS.md), so the fault's own place is taken from the list of
      // things (out/play.json, from data/map.json: where the thing to be fixed is on the wall).
      { const by = {}; for (const e of rec) for (const f of list(e.sounds.fixing)) { const th = THINGS.find((q) => q.code === f.job)?.thing; if (!th) continue; const dx = th[0] - e.x, dz = th[1] - e.z, r = Math.hypot(dx, dz); if (r < 0.05) continue; const cos = (-Math.sin(e.yaw) * dx - Math.cos(e.yaw) * dz) / r; (by[f.job] ??= []).push({ off: Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI, pitch: e.pitch * 180 / Math.PI, far: r }); }
        const mid = (a) => [...a].sort((p, q) => p - q)[Math.floor(a.length / 2)];
        o.looksAtTheFault = Object.entries(by).map(([job, a]) => ({ job, stepsFixing: a.length, metresFromTheThing: round(mid(a.map((q) => q.far))), degreesOffAtMost: round(Math.max(...a.map((q) => q.off)), 0), degreesOffInTheMiddle: round(mid(a.map((q) => q.off)), 0), degreesOffAtTheFirstStep: round(a[0].off, 0), viewTippedDegreesInTheMiddle: round(mid(a.map((q) => q.pitch)), 0) })); }
      if (!(await F.held())) { o.end = `no dawn: the game is at ${phase}`; o.line = (await P.screen()).last; tried.push(o); say(SETTING, 'seed', seed, o.end, o.line); continue; }
      // the dawn, frame by frame
      await P.page.setViewportSize(P.size); await F.wait(3);
      o.frames = [];
      for (let i = 0; i < 20; i++) {
        const scr = await P.screen(); if (scr.phase !== 'dawn') break;
        const png = await P.png(`dawn-${String(i).padStart(2, '0')}`), r = (await read(ctx, png, { v: WHOLE })).parts.v;
        o.frames.push({ seconds: round(i * 0.5), brightness: r.mean, shareBrighterThan16: r.notBlack, closingWords: scr.closing ? scr.words : '', blackOnTheScreen: round(scr.black), chain: await F.where('night things', 'front door chain') });
        await F.on(0.5);
      }
      await F.pace(null);
      o.titleCame = await P.G(() => new Promise((done) => { let n = 0; const tick = () => { const s = window.__game.screen(); if (s.phase === 'title' && s.title) return done(true); if (++n > 600) return done(false); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
      await F.wait(3);
      const scr = await P.screen(), T = await P.png('dawn-title'), tr = await read(ctx, T, { v: WHOLE }, { v: [2, 1] }), seen = words(tr.parts.v.png);
      o.title = { up: scr.title, phase: scr.phase, lineOnTheNight: scr.last, readFromThePicture: seen ? holds(seen, scr.last, 6) : 'UNKNOWN: no tesseract on this machine', brightness: tr.parts.v.mean, nights: scr.nights };
      const c0 = o.frames[0]?.chain, c1 = o.frames[o.frames.length - 1]?.chain;
      const lowest = (c) => (c ? Math.min(c.y, ...c.parts.map((q) => c.y + q.y)) : null);
      o.chain = c0 && c1 ? { atTheFirstFrame: { drawn: c0.visible, y: c0.y }, atTheLastFrame: { drawn: c1.visible, y: c1.y }, partsMoved: c1.parts.filter((q, k) => Math.abs(q.y - c0.parts[k]?.y) > 0.01 || Math.abs(q.rx - c0.parts[k]?.rx) > 0.01 || Math.abs(q.rz - c0.parts[k]?.rz) > 0.01 || q.visible !== c0.parts[k]?.visible).length } : 'not found in the scene';
      o.ok = {
        reachesSix: !!last && last.over && last.result?.win === true && last.result?.reason === 'dawn' && Math.abs(last.t - (rules.night - DT)) <= DT,
        theHours: [1, 2, 3, 4, 5].every((h) => hours.some((q) => q.hour === h && Math.abs(q.t - h * rules.night / 6) <= DT)) && o.dawnSound.some((d) => d.chain === true),
        theChain: !!c0 && !!c1 && (c1.visible === false || lowest(c1) < lowest(c0) - 0.05 || o.chain.partsMoved > 0),
        theWords: o.frames.some((f) => f.closingWords.length > 0),
        theTitle: o.titleCame && scr.title === true && String(scr.last).trim().length > 0 && o.title.readFromThePicture !== false,
      };
      o.end = 'dawn'; tried.push(o); say(SETTING, 'seed', seed, 'dawn', JSON.stringify(o.ok), scr.last);
      if (o.ok.reachesSix) { won = o; break; }
    } catch (e) { o.error = String(e.message ?? e).split('\n')[0]; tried.push(o); }
    finally { errors.push(...P.errors); await P.close(); }
  }
  const lost = tried.filter((o) => o !== won).map((o) => ({ seed: o.seed, end: o.end ?? o.error, result: o.night?.result ?? null, line: o.line ?? o.title?.lineOnTheNight ?? null, faults: o.faults }));
  line('win', 'a night that reaches six o\'clock ends in the win (three faults fixed, the chain drops), and goes back to the title with one line on the night; the walking by the scripted player (?mode=bot, careful, speed 240)',
    !!won && Object.values(won.ok).every(Boolean), won ? { ...won, nightsTriedBefore: lost } : { note: `no night won in seeds ${seeds.join(', ')}`, nights: lost });
  const sad = tried.find((o) => o.end === 'dawn' && o.night?.result?.win === false);
  if (sad) line('six-with-a-fault', 'extra, from kit/02 ("Lose: ... 6 AM with a fault still broken"): a night that reaches six with a fault broken ends as a loss, and goes back to the title', sad.dawnSound.some((d) => d.chain === false) && sad.titleCame && String(sad.title?.lineOnTheNight ?? '').trim().length > 0, sad);
  line('errors', 'no page errors in the nights of the dawn', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { seedsTried: tried.map((o) => o.seed), player: skill, speed } };
}
