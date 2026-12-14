// The 23 hiding spots, by hand: E gets in within the config's time; from inside, the view is not black and shows the room; E
// gets out within the config's time; a spot that is shut tonight says so or does nothing, and never traps the player.
// What should happen is taken from kit/02-SUBJECT.md ("23 hiding spots in four kinds ... Getting in takes 1.2 s and makes a
// sound"), kit/09 line 6, data/map.json (which spots a seed shuts) and config/rules.json (player.hideEnter, player.hideExit).
//
// Two seeds between them open every spot (out/play.json, seeds.hidingSpots: found in Node by tools/play-seeds.mjs).
// Pass 1, the rules and the keys (lighter drawing, near real time), every spot in both nights:
//   open   the player is stood at the spot's way in with `put`; the prompt says what E does; E; the seconds from the first step
//          that shows the player getting in to the first that shows them hidden in that spot (wanted: hideEnter, to the step);
//          the step's list of sounds has `in hiding` with the spot and whether it is a noisy one (the map says which);
//          E; the seconds from getting out to out (wanted: hideExit, to the step); then S walks: not held
//   shut   stood at the way in; what the prompt says; E; the player is not hidden and not getting in; then S walks: not held
// Pass 2, the view (drawn as a player gets it), each spot once: a picture from inside with the room dark, and one with the
// room's light on (its switch pressed with E first).
// room's light on (its switch pressed with E first), each as the game leaves the view and turned half round with the mouse.
// The two room-dark pictures are taken with the night held at a step of the rules set beforehand (R290, see pass 2).
//   not black        a twentieth of the whole view or more is brighter than 16 of 255 with the room dark, in the better of
//                    the two directions (my measure; the kit gives none: the view from inside is a band across the frame,
//                    about a fifth of it, so the bar is low; the numbers of both directions are in the line)
//   shows the room   with the light on, in one direction: a twentieth of the whole view or more changes by more than 12 of
//                    255, and the band holds more than one flat surface (2 in 100 pairs of 8-pixel squares differ by > 8)
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, read, changed, band, say, roomShare, LEANS, framesCtx, framesOf } from './play-lib.mjs';

// The lead's ruling of Dec 12, 8:17 AM MT, (a): "The share brighter than 16 is counted without the hide's own two green bars and
// without the words, so that no line passes on them. Keep the old count beside it in the record", "from your first whole run of
// the hides on a tree with `play-14`". Until then both counts are in each line and the old one holds the line.
const WITHOUT_THE_BARS = true;    // since the first whole run on a tree with play-14 (746e538, Dec 12): the count without the bars and the words holds the line
// Since the lead's ruling of Dec 13, 9:57 PM MT the line counts the room, not the grain: on both settings alike the number the
// line is judged by is the share over 16 of 255 with the grain averaged away (play-lib.mjs roomShare: the mean of the 7 by 7),
// without the bars and the words; the bar stays 5 in 100 in the better of the two directions. The count of the picture as drawn
// stays in the row as a side number. A number within 0.1 in 100 of the bar on either side is ON THE BAR: not a pass.
const GRAIN_AWAY = true, BAR = 0.05, ON_THE_BAR = 0.001;

export const kind = 'hides';
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const WHO = opt.who ? opt.who.split(',') : null;                       // --who H1,H18: only those spots (a part of the kind)
  const LIST = all.things.hides.things.filter((h) => !WHO || WHO.includes(h.code)), ENTER = rules.player.hideEnter, EXIT = rules.player.hideExit;
  const pair = all.seeds.hidingSpots.seeds ?? all.seeds.hidingSpots.fewest ?? [8, 16];
  const seeds = opt.seed !== undefined ? [opt.seed] : pair;
  const TAG = opt.shared ? '-shared' : '';
  const errors = [], nights = [], FIRSTWAKE = Math.min(...[].concat(rules.wakes ?? rules.night?.wakes ?? [30]).map(Number).filter((x) => x > 0));
  const res = Object.fromEntries(LIST.map((h) => [h.code, { open: null, shut: null, view: null }]));

  // ---- pass 1 ----
  async function mechanics(seed, m, codes) {
    let P = await openPage(ctx, seed, opt.look ?? 'quick'); await P.start();
    const T = await P.things(), n0 = await P.night(), shut = n0.hides.shut;
    const note = { seed, look: P.look, shut, wait: m, restarts: 0 };
    for (const h of LIST) {
      if (codes && !codes.includes(h.code)) continue;
      const g = T.hides.find((q) => q.code === h.code), isShut = shut.includes(h.code);
      // every spot is tried while all three creatures are still asleep (the first wakes at FIRSTWAKE s of the night): a
      // creature that walks in would make the line depend on how fast this machine draws. A new night when time runs short.
      { const e = await P.last(); if (e.over || e.t > FIRSTWAKE - 12 * m) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, opt.look ?? 'quick'); await P.start(); note.restarts++; } }
      const s0 = await P.stepNow();
      const put = await P.put(g.node[0], g.node[1], g.x, g.z);
      // the words on the screen are those of this spot only once a picture has been drawn after the `put`: wait for its name
      const named = await P.screenIs((name) => window.__game.screen().prompt.includes(name), h.name, 8 * m);
      const prompt = (await P.screen()).prompt, sE = await P.stepNow();
      await P.tap('KeyE');
      if (isShut) {
        await P.steps(stepsFor(ENTER) + 2 * m);
        const rec = await P.record(sE), said = [...new Set(rec.map((e) => e.said).filter(Boolean))];
        const hidden = rec.some((e) => e.player.hidden || e.player.gettingIn);
        const a = await P.last();
        await P.down('KeyS'); const walked = await P.until((e) => e.player.pace !== 'still', null, 8 * m); await P.up('KeyS');
        const b = await P.last();
        res[h.code].shut = { seed, put, prompt, promptNamesIt: named, said: said.filter((w) => w.includes(h.name)), saysSo: said.some((w) => w.includes(h.name)) || (named && !/^E:/.test(prompt)), hiddenOrGettingIn: hidden, walksAway: !!walked, moved: round(Math.hypot(b.x - a.x, b.z - a.z)), wait: m };
      } else {
        const inn = await P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, h.code, stepsFor(ENTER) + 8 * m, s0);
        const rec = await P.record(s0), g0 = rec.find((e) => e.player.gettingIn), snd = rec.find((e) => e.sounds['in hiding']);
        const r = { seed, put, prompt, promptNamesIt: named, wait: m, hidden: !!inn, enterSeconds: inn && g0 ? round((inn.step - g0.step) * DT) : null, enterWanted: ENTER, sound: snd ? [].concat(snd.sounds['in hiding'])[0] : null, soundAt: snd ? round(snd.t - (g0?.t ?? snd.t)) : null, eyeInside: inn?.eye ?? null, promptInside: null };
        if (inn) {
          await P.screenIs(() => window.__game.screen().prompt.length > 0, null, 8 * m);
          r.promptInside = (await P.screen()).prompt;
          const s1 = await P.stepNow();
          await P.tap('KeyE');
          const out = await P.until((e) => !e.player.hidden && !e.player.gettingOut && !e.player.gettingIn, null, stepsFor(EXIT) + 8 * m, s1 + 1);
          const rec2 = await P.record(s1), o0 = rec2.find((e) => e.player.gettingOut), so = rec2.find((e) => e.sounds['out of hiding']);
          r.out = !!out; r.exitSeconds = out && o0 ? round((out.step - o0.step) * DT) : null; r.exitWanted = EXIT; r.soundOut = !!so;
          if (out) {
            const a = await P.last();
            await P.down('KeyS'); const walked = await P.until((e) => e.player.pace !== 'still', null, 8 * m); await P.up('KeyS');
            const b = await P.last();
            r.walksAway = !!walked; r.moved = round(Math.hypot(b.x - a.x, b.z - a.z));
          }
        }
        const end = await P.last(); r.over = end.over; r.nightAt = end.t;
        if (end.over) r.nightEndedBy = end.result ?? null;                      // a creature ended the night while this spot was tried
        if (res[h.code].open) r.earlierTry = res[h.code].open;                  // what the try before this one gave (and the one before it)
        res[h.code].open = r;
        say(h.code, 'open: in', r.enterSeconds, 'out', r.exitSeconds, 'sound', JSON.stringify(r.sound));
      }
    }
    const end = await P.last(); note.endedAt = end.t; note.over = end.over;
    errors.push(...P.errors); await P.close(); nights.push(note);
    return note;
  }
  const openOk = (h) => { const r = res[h.code].open; return !!r && r.hidden && r.enterSeconds !== null && r.enterSeconds <= ENTER + DT && r.sound?.spot === h.code && !!r.sound?.noisy === (h.entry === 'noisy') && r.out && r.exitSeconds !== null && r.exitSeconds <= EXIT + DT && r.walksAway; };
  const shutOk = (h) => { const r = res[h.code].shut; return !r || (!r.hiddenOrGettingIn && r.walksAway); };
  const tries = {};
  for (const seed of seeds) {
    let codes = null;
    for (let k = 0; k < 3; k++) {
      const note = await mechanics(seed, 2 ** k, codes);
      const bad = LIST.filter((h) => (!codes || codes.includes(h.code)) && (note.shut.includes(h.code) ? !shutOk(h) : !openOk(h))).map((h) => h.code);
      for (const c of codes ?? LIST.map((h) => h.code)) tries[c] = Math.max(tries[c] ?? 0, k + 1);
      if (!bad.length) break;
      codes = bad;
    }
  }

  // a spot that can be shut but is open in both nights of the pair (one of the three optional spots): the smallest seed that
  // shuts it, found in Node (tools/play-seeds.mjs, no browser), and the shut part only is tried there
  if (opt.seed === undefined) {
    const { nightOf } = await import('./play-seeds.mjs');
    for (const h of LIST) {
      if (res[h.code].shut || h.openEveryNight) continue;
      let extra = null;
      for (let s = 0; s < 200 && extra === null; s++) if (nightOf(s, () => ({ x: 0, y: 0 }), 0).shut.includes(h.code)) extra = s;
      if (extra === null) continue;
      for (let k = 0; k < 3; k++) { await mechanics(extra, 2 ** k, [h.code]); tries[h.code] = Math.max(tries[h.code] ?? 0, k + 1); if (shutOk(h)) break; }
      say(h.code, 'shut in seed', extra, JSON.stringify(res[h.code].shut));
    }
  }

  // ---- pass 2: the view from inside, drawn as a player gets it ----
  // The game shows the view from a hiding spot as a band across the frame; the mouse still turns it (MEASURED). So each spot
  // gives four pictures: room dark and room lit, each as the game leaves the view on getting in (facing the way the player
  // walked in) and turned half round with the mouse (facing back out).
  if (!opt.noviews) {
    const todo = new Set(LIST.map((h) => h.code));
    for (const seed of seeds) {
      let P = await openPage(opt.clock === 'frames' ? framesCtx(ctx) : ctx, seed, 'full'); await P.start();
      const T = await P.things(), shut = (await P.night()).hides.shut, note = { seed, look: 'full', views: [], restarts: 0 };
      let mx = P.size.width / 2;
      // half a turn with the real mouse. The first time: a move, the yaw it gave, then the rest. After that the pixels for half
      // a turn are known and it is one move (a room's light holds 25 s of the night, and every picture drawn costs some of it).
      // R290 (room builder C, by the lead's mail of Dec 14, 5:27 AM MT): on the desktop setting the grain of a picture is drawn from a number
      // that goes on with the night, so the same files gave the room-dark numbers of a spot a little differently from run to
      // run (H15: 13.74 and 13.76, 13.62 and 13.75). The two room-dark pictures, the ones the line is judged by, are therefore
      // taken with the night held at a step of the rules set beforehand: `window.__game.holdAt(n)` (the game's own hold for
      // tests, R199; what tools/madeout.mjs and tools/feed.mjs take their pictures by). The view as left is held at step 40 (10 s
      // of the night; the player is inside by step 31 on my machine); if the player is inside later than step 38, at the next
      // step that divides by 4. The view turned half round is held at the next step that divides by 16 once it is turned (the
      // first turn of a run measures the mouse and takes about 12 s of the night, a later one about a second, so no step can be
      // set for it beforehand: MEASURED, H15 alone was turned at step 82 and at step 89 in two runs). The step held at is in the
      // line with each picture. The room-lit pictures are taken as before (the room's light holds 25 s, and they are not
      // judged by a share on a bar).
      //   --clock none     as before R290: no hold (to tell what the hold changes)
      //   --clock frames   no hold; the clock of the pictures stopped instead (tools/play-lib.mjs framesCtx), as the lead's
      //                    mail read it: kept to MEASURE whether that alone gives the same picture twice
      const CLOCK = opt.clock === 'none' || opt.clock === 'frames' ? opt.clock : 'hold';
      const open = () => openPage(CLOCK === 'frames' ? framesCtx(ctx) : ctx, seed, 'full');
      const three = () => P.G(() => new Promise((d) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(d)))));
      const heldPng = async (name, floor, by = 4) => {
        if (CLOCK === 'none') return { png: await P.png(name) };
        if (CLOCK === 'frames') {
          const F = framesOf(P); await F.pace(0); await F.wait(3);
          const png = await P.png(name), clock = await P.G(() => window.__game.clock());
          await F.pace(null); await F.wait(1);
          return { png, clock: { by: 'the clock of the pictures stopped (framesCtx)', nightStep: await P.stepNow(), bodySteps: clock.steps } };
        }
        const s = await P.G(() => window.__game.night().step), n = Math.max(floor, Math.ceil((s + 2) / by) * by);
        await P.G((n) => window.__game.holdAt(n), n);
        await P.page.waitForFunction((n) => { const g = window.__game.night(); return g.step >= n || g.over || g.phase !== 'night'; }, n, { timeout: 120000 });
        await three();
        const png = await P.png(name), at = await P.G(() => ({ step: window.__game.night().step, clock: window.__game.clock() }));
        await P.G(() => window.__game.holdAt());
        return { png, clock: { by: 'the night held at a step of the rules (window.__game.holdAt)', wantedStep: n, nightStep: at.step, bodySteps: at.clock.steps, insideAtStep: s } };
      };
      let half = null;
      const turnRound = async () => {
        const y0 = (await P.last()).yaw, cy = P.size.height / 2;
        if (half === null) {
          mx += 1000; await P.page.mouse.move(mx, cy, { steps: 8 }); await P.steps(2);
          const y1 = (await P.last()).yaw, per = Math.abs(y1 - y0) / 1000;
          if (per > 0) { const rest = Math.round((Math.PI - Math.abs(y1 - y0)) / per); mx += rest; await P.page.mouse.move(mx, cy, { steps: 8 }); await P.steps(2); half = 1000 + rest; }
        } else { mx += half; await P.page.mouse.move(mx, cy, { steps: 4 }); await P.steps(1); }
        return round(Math.abs((await P.last()).yaw - y0), 2);
      };
      for (const h of LIST) {
        if (!todo.has(h.code) || shut.includes(h.code)) continue;
        todo.delete(h.code);
        const g = T.hides.find((q) => q.code === h.code), sw = T.switches.find((s) => s.room === h.room), v = { seed };
        const getIn = async () => { const s0 = await P.stepNow(); await P.put(g.node[0], g.node[1], g.x, g.z); await P.steps(1); v.yawAtThePut = (await P.last()).yaw; await P.tap('KeyE'); return P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, h.code, stepsFor(ENTER) + 16, s0); };
        const getOut = async () => { await P.tap('KeyE'); return P.until((e) => !e.player.hidden && !e.player.gettingOut, null, stepsFor(EXIT) + 16); };
        // a picture counts only if, right after it was drawn, the night is still on and the player is still in this spot: a
        // creature that ends the night between two pictures would otherwise give a picture of the catch or of the title
        const inside = async (what) => {
          const e = await P.last();
          if (!e.over && e.player.hidden === h.code) return true;
          (v.brokenOff ??= []).push({ at: what, nightAt: e.t, over: e.over, endedBy: e.result ?? null, hidden: e.player.hidden ?? null });
          return false;
        };
        for (let k = 0; k < 3 && !v.lit; k++) {
          const n = await P.last();
          // a night of its own for each spot, so that the creatures are still asleep
          // `--shared` is the way the lines of check-04 were run (one night for all the spots of a seed, a new one only when the
          // night was over or this room's light was on or cooling): kept to tell a difference made by the way of running from
          // one made by the game (the lead, Dec 11, 11:58 PM MT). Its pictures carry `-shared` in their names.
          if (opt.shared ? (n.over || n.lit.includes(h.room) || n.resting.includes(h.room) || k > 0) : (n.over || n.t > 3 || n.lit.includes(h.room) || n.resting.includes(h.room) || k > 0)) { errors.push(...P.errors); await P.close(); P = await open(); await P.start(); note.restarts++; mx = P.size.width / 2; }
          const a = await getIn(); if (!a) continue;
          const sa = await P.last();
          // config/rules.json stage.hide.turn (since night-08): "whether the view is turned to the spot's own way out while the player
          // gets in (the way out is the line from the spot's x, y to its ex, ey in data/map.json)". The player was stood facing the
          // spot, so the view inside should have turned from that by the angle between the way in and the way out. Which way round
          // the game counts its angle is not taken from its code: the nearer of the two is given.
          {
            const m = map.hides.find((q) => q.code === h.code), wrap = (r) => Math.abs(Math.atan2(Math.sin(r), Math.cos(r))), deg = (r) => round(r * 180 / Math.PI, 1);
            const ix = g.x - g.node[0], iz = g.z - g.node[1], ox = (Array.isArray(m.look) ? m.look[0] : m.ex) - m.x, oz = (Array.isArray(m.look) ? m.look[1] : m.ey) - m.y, al = Math.atan2(ix * oz - iz * ox, ix * ox + iz * oz);
            v.onGettingIn = { configTurn: rules.stage?.hide?.turn ?? null, wayIn: [round(ix), round(iz)], wayOut: [round(ox), round(oz)], wayOutIsDegreesFromTheWayIn: deg(Math.abs(al)), turnedDegrees: deg(wrap(sa.yaw - v.yawAtThePut)),
              degreesOffTheWayOut: deg(Math.min(wrap(sa.yaw - v.yawAtThePut - al), wrap(sa.yaw - v.yawAtThePut + al))), viewTippedDegrees: deg(sa.pitch ?? 0) };
          }
          // `--wait N`: N seconds more inside before the first picture (a second and third try of a view that failed, the wait
          // lengthened, to tell a slow machine or a fade from a real difference)
          if (opt.wait) { await P.steps(stepsFor(opt.wait)); v.waitedBeforeTheDarkPicture = opt.wait; }
          const dark = { t: sa.t, flashlight: sa.player.flashlight, eye: sa.eye, roomsLit: sa.lit, creaturesAwake: sa.creatures.filter((c) => c.awake).map((c) => c.id), asLeft: await heldPng(`hide-${h.code}-dark${TAG}`, 40) };
          if (!(await inside('room dark, as left'))) continue;
          dark.turnedRound = { turned: await turnRound(), ...(await heldPng(`hide-${h.code}-dark-out${TAG}`, 0, 16)) };
          if (!(await inside('room dark, turned round'))) continue;
          v.dark = dark;
          if (!(await getOut())) continue;
          const s0 = await P.stepNow();
          await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.tap('KeyE');
          const on = await P.until((e, room) => e.lit.includes(room), h.room, 16, s0);
          const b = await getIn(); if (!b) continue;
          const sb = await P.last();
          const lit = { t: sb.t, asLeft: { png: await P.png(`hide-${h.code}-lit${TAG}`), roomLit: !!on && (await P.last()).lit.includes(h.room) } };
          if (!(await inside('room lit, as left'))) continue;
          lit.turnedRound = { turned: await turnRound(), png: await P.png(`hide-${h.code}-lit-out${TAG}`) };
          lit.turnedRound.roomLit = !!on && (await P.last()).lit.includes(h.room);
          if (!(await inside('room lit, turned round'))) continue;
          v.lit = lit;
          await getOut();
        }
        // the light went out before the picture turned round was taken (it holds 25 s): that picture again in a night of its
        // own, turned round at once
        if (v.lit && !v.lit.turnedRound.roomLit) {
          errors.push(...P.errors); await P.close(); P = await open(); await P.start(); note.restarts++; mx = P.size.width / 2;
          const s0 = await P.stepNow();
          await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.tap('KeyE');
          const on = await P.until((e, room) => e.lit.includes(room), h.room, 16, s0);
          if (await getIn()) {
            const before = v.lit.turnedRound;
            v.lit.turnedRound = { turned: await turnRound(), png: await P.png(`hide-${h.code}-lit-out${TAG}`), takenAgain: 'in a night of its own: the room\'s light had gone out before the first one was taken' };
            v.lit.turnedRound.roomLit = !!on && (await P.last()).lit.includes(h.room);
            if (!(await inside('room lit, turned round, taken again'))) v.lit.turnedRound = before;
            else await getOut();
          }
        }
        v.lit && (v.lit.roomLit = v.lit.asLeft.roomLit || v.lit.turnedRound.roomLit);
        res[h.code].view = v; note.views.push(h.code); say(h.code, 'view', !!v.dark, !!v.lit, 'turned', v.dark?.turnedRound?.turned, v.lit?.turnedRound?.turned);
      }
      errors.push(...P.errors); await P.close(); nights.push(note);
    }
    for (const h of LIST) {
      const v = res[h.code].view; if (!v) continue;
      if (!v.dark || !v.lit) { for (const o of [v.dark, v.lit]) for (const w of ['asLeft', 'turnedRound']) if (o?.[w]) delete o[w].png; continue; }
      const whole = { view: [0, 0, 1, 1] };
      // the band is found in the lit pictures (the brighter of the two), and the same rows are read in all four
      const found = [await band(ctx, v.lit.asLeft.png), await band(ctx, v.lit.turnedRound.png)].filter((f) => f.rows).sort((p, q) => (q.rows[1] - q.rows[0]) - (p.rows[1] - p.rows[0]))[0];
      v.band = found ? { rows: found.rows, shareOfTheFrame: found.shareOfTheFrame } : null;
      const thumbs = {};
      for (const [lightName, o] of [['dark', v.dark], ['lit', v.lit]]) for (const way of ['asLeft', 'turnedRound']) {
        const r = (await read(ctx, o[way].png, whole)).parts.view, inBand = found ? await band(ctx, o[way].png, found.rows) : null;
        const split = await roomShare(ctx, o[way].png);
        thumbs[lightName + way] = r.thumb;
        o[way] = { ...(o[way].turned !== undefined ? { turnedRadians: o[way].turned } : {}), ...(o[way].clock ? { pictureTakenWith: o[way].clock } : {}), ...(o[way].roomLit !== undefined ? { roomLit: o[way].roomLit } : {}), ...(o[way].takenAgain ? { takenAgain: o[way].takenAgain } : {}), wholeView: { mean: r.mean, shareBrighterThan16: r.notBlack, p95: r.p95, split }, inTheBand: inBand && { mean: inBand.mean, brighterThan16: inBand.brighterThan16, edges: inBand.edges } };
      }
      v.shareChangedByTheRoomLight = { asLeft: changed(thumbs.darkasLeft, thumbs.litasLeft), turnedRound: changed(thumbs.darkturnedRound, thumbs.litturnedRound) };
    }
  }

  // ---- the lines ----
  // the player can turn the view inside, so the view is judged in the better of its two directions; both are in the line
  const WAYS = ['asLeft', 'turnedRound'];
  const cutByACreature = (o) => { for (let q = o?.earlierTry; q; q = q.earlierTry) if (q.over) return true; return false; };
  const BEST = (v, fn) => !!v && !!v.dark?.asLeft?.wholeView && !!v.lit?.asLeft?.wholeView && WAYS.some(fn);
  // the number the line is judged by, in one direction, and whether the better of the two directions is on the bar
  const JUDGED = (v, w) => GRAIN_AWAY ? v.dark[w].wholeView.split.withTheGrainAveragedAway.withoutTheBarsAndTheWords : WITHOUT_THE_BARS ? v.dark[w].wholeView.split.withoutTheBarsAndTheWords : v.dark[w].wholeView.shareBrighterThan16;
  const onTheBar = (v) => GRAIN_AWAY && !!v?.dark?.asLeft?.wholeView && !!v?.dark?.turnedRound?.wholeView && Math.abs(Math.max(...WAYS.map((w) => JUDGED(v, w))) - BAR) <= ON_THE_BAR + 1e-9;
  for (const h of LIST) {
    const r = res[h.code], v = r.view;
    const ok = {
      getsIn: !!r.open && r.open.hidden && r.open.enterSeconds !== null && r.open.enterSeconds <= ENTER + DT,
      sound: !!r.open && r.open.sound?.spot === h.code && !!r.open.sound?.noisy === (h.entry === 'noisy'),
      getsOut: !!r.open && !!r.open.out && r.open.exitSeconds !== null && r.open.exitSeconds <= EXIT + DT && !!r.open.walksAway,
      ...(opt.noviews ? {} : { notBlack: BEST(v, (w) => JUDGED(v, w) >= BAR) && !onTheBar(v), showsTheRoom: BEST(v, (w) => v.lit[w].roomLit === true && v.shareChangedByTheRoomLight[w] >= 0.05 && (v.lit[w].inTheBand?.edges ?? 0) >= 0.02) }),
      ...(opt.noviews || rules.stage?.hide?.turn !== true || !v?.onGettingIn ? {} : { turnedToTheWayOut: v.onGettingIn.degreesOffTheWayOut <= 10 }),   // only where the config says the view is turned (stage.hide.turn)
      shutNeverTraps: shutOk(h),
    };
    // both counts, whichever holds the line (the lead, Dec 12, 8:17 AM MT: before and after stay like for like)
    const bothCounts = opt.noviews || !v?.dark?.asLeft?.wholeView ? null : GRAIN_AWAY ? { holdsTheLine: 'withTheGrainAveragedAway',
      withTheGrainAveragedAway: { asLeft: JUDGED(v, 'asLeft'), turnedRound: JUDGED(v, 'turnedRound'), bar: BAR, notBlack: BEST(v, (w) => JUDGED(v, w) >= BAR) && !onTheBar(v), onTheBar: onTheBar(v),
        how: 'the share of the whole view over 16 of 255 with the room dark, without the bars and the words, after each pixel is replaced by the mean of the 7 by 7 round it; on both settings alike; within 0.1 in 100 of the bar on either side is ON THE BAR and not a pass (the lead, Dec 13, 9:57 PM MT)' },
      sideNumbersOfThePictureAsDrawnWithItsGrainNotTheLine: {
        withTheBarsAndTheWords: { asLeft: v.dark.asLeft.wholeView.shareBrighterThan16, turnedRound: v.dark.turnedRound.wholeView.shareBrighterThan16 },
        withoutTheBarsAndTheWords: { asLeft: v.dark.asLeft.wholeView.split.withoutTheBarsAndTheWords, turnedRound: v.dark.turnedRound.wholeView.split.withoutTheBarsAndTheWords, whatTheLineWasJudgedByUntilDec13: true } } }
      : { holdsTheLine: WITHOUT_THE_BARS ? 'withoutTheBarsAndTheWords' : 'withTheBarsAndTheWords',
      withTheBarsAndTheWords: { asLeft: v.dark.asLeft.wholeView.shareBrighterThan16, turnedRound: v.dark.turnedRound.wholeView.shareBrighterThan16, notBlack: BEST(v, (w) => v.dark[w].wholeView.shareBrighterThan16 >= 0.05) },
      withoutTheBarsAndTheWords: { asLeft: v.dark.asLeft.wholeView.split.withoutTheBarsAndTheWords, turnedRound: v.dark.turnedRound.wholeView.split.withoutTheBarsAndTheWords, notBlack: BEST(v, (w) => v.dark[w].wholeView.split.withoutTheBarsAndTheWords >= 0.05) } };
    const pass = Object.values(ok).every(Boolean);
    line(h.code, `${h.code}, ${h.name} (${h.kindName}, ${h.room}): E gets in within ${ENTER} s, and the step's list has its noise (${h.entry === 'noisy' ? 'a noisy spot' : 'a quiet spot'}); the view from inside is not black and shows the room; E gets out within ${EXIT} s; shut, it says so or does nothing and never traps`, pass, {
      ok, ...(bothCounts?.withTheGrainAveragedAway?.onTheBar ? { onTheBar: 'ON THE BAR: the better of the two directions is within 0.1 in 100 of the bar of 5; not a pass' } : {}), ...(bothCounts ? { notBlackBothCounts: bothCounts } : {}), ...(LEANS[h.code] ? { leansOn: LEANS[h.code] } : {}), noise: { mapSays: h.entry === 'noisy' ? 'noisy' : 'quiet', listSays: r.open?.sound ?? null, heardAsFarAs: h.entry === 'noisy' ? `${rules.noise.hideEntry} m (config noise.hideEntry; STATED by the lead, the reach itself NOT TESTED here)` : `${rules.listener.hearSneak} m (config listener.hearSneak; STATED by the lead, the reach itself NOT TESTED here)` },
      open: r.open, view: v ?? (opt.noviews ? 'NOT TESTED in this run (--noviews)' : null),
      shut: r.shut ?? `not shut in seeds ${seeds.join(' and ')}${h.openEveryNight ? ': the map has it open every night' : ''}`,
      tries: tries[h.code], ...(tries[h.code] > 1 ? { whyMoreThanOne: cutByACreature(r.open) ? 'an earlier try was cut by a creature ending the night while the player was at this spot (earlierTry.nightEndedBy): neither a slow machine nor a fault of getting in and out' : pass ? 'passed only with a longer wait: a slow machine, not a fault' : 'failed three times with the wait doubled each time: not a slow machine' } : {}),
    });
  }
  line('errors', 'no page errors in the nights of the hiding spots', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { seeds, nights, roomDarkPicturesTakenWith: opt.noviews ? null : opt.clock === 'none' ? 'no hold, as before R290 (--clock none)' : opt.clock === 'frames' ? 'the clock of the pictures stopped, the night not held (--clock frames)' : 'the night held at a step of the rules (window.__game.holdAt; R290): step 40 for the view as left, the next step that divides by 16 for the view turned half round; the step is in the line with each picture', measure: {
    theBand: 'MEASURED: from inside, the game shows the view as a band across the frame (its share of the frame is in each line) and the mouse still turns it',
    notBlack: 'mine, not the kit\'s: with the room dark, a twentieth of the whole view or more (about a quarter of the band) is brighter than 16 of 255, in the view as the game leaves it or turned half round with the mouse' + (GRAIN_AWAY ? '; since the lead\'s ruling of Dec 13, 9:57 PM MT the line counts the room and not the grain, on both settings alike: each pixel is first replaced by the mean of the 7 by 7 round it (one picture, the same arithmetic on both settings; the mean of several frames was not taken), then counted without the bars and the words; a number within 0.1 in 100 of the bar is ON THE BAR and not a pass; the count of the picture as drawn is beside it as a side number (notBlackBothCounts.sideNumbersOfThePictureAsDrawnWithItsGrainNotTheLine)' : '') + (WITHOUT_THE_BARS ? '; since the lead\'s ruling of Dec 12, 8:17 AM MT the hiding spot\'s own two green bars and the words outside the band are not counted (the old count, with them, is beside it in notBlackBothCounts)' : ''),
    showsTheRoom: 'mine, not the kit\'s: with the room\'s light on, in the same direction, a twentieth of the whole view or more changes by more than 12 of 255 against the dark picture, and 2 in 100 or more of the pairs of 8-pixel squares side by side in the band differ by more than 8 of 255 (more than one flat wall)',
    turnedToTheWayOut: 'from config/rules.json stage.hide.turn (true since night-08): on getting in, the view is within 10 degrees of the spot\'s own way out (data/map.json: from x, y to ex, ey). The 10 degrees are mine',
    seenWithoutTurning: 'in each line: `asLeft` is what the player sees on getting in without touching the mouse',
  } } };
}
