// The dark of a hiding spot against the numbers the config gives for it (`stage.hide` in config/rules.json: `dim` and `band`).
// What should happen is taken from the config and from the lead's decision of Dec 11, 7:44 PM in kit/PROGRESS.md
// ("`stage.hide.dim` is the share of black laid over what is seen from inside a hide (0 none, 1 all; 0.25 today, so three
// quarters of the light come through), on the page") and from the words on the band in kit/PROGRESS.md and the config's own
// order: `band` is four heights in hundredths of the view's height, from the top: black down to, clear from, clear to, black
// from. Not from the game's code, and not from its checks.
//
// How: the room's light is switched on with E at its switch, the player is stood at an open hiding spot with `put`, E gets in.
// Four pictures, nothing moved by the check between them:
//   before       stood at the spot, facing it, before E
//   as it is     inside, as the game leaves the view: what a player gets
//   dim off      the same, with the one number `stage.hide.dim` set to 0 by the tests' own `window.__game.set` (test-only; the
//                page is opened with the tuning panel made but hidden, which that needs)
//   back         the number put back: this picture must be the second one again, or the third one does not count
// Each picture is read row by row (the mean brightness of each row of pixels). In a row, as it is over another picture is the
// share of that picture's light that comes through. Two witnesses for it, each used only where it can be:
//   the set      as it is over dim off: only if the set was taken, changed the picture, and the picture came back
//   before E     as it is over before: only if getting in did not move the eye (place, height and direction the same)
//   dim          in the rows the config calls clear (band[1] to band[2] hundredths) the share is 1 - dim, to 0.02
//   band         as it is, the rows above band[0] and below band[3] are black (under 2 of 255 on average; the game's own words
//                for E, lower down, are left out), the light begins and ends inside band[0] to band[3], and in the soft edges
//                (band[0] to band[1], band[2] to band[3]) the share is no more than in the clear part
// Dec 14 (first run on the Quest setting, where the witness `the set` was had for the first time: on the desktop the room's
// light was out before its picture each time): the soft edges are judged only by a witness whose other picture has no band
// (the dark left out; before E). The picture with `dim` set to 0 still has the band's own edges, so as it is over that picture
// is about 1 - dim in every row with light (MEASURED 0.733 to 0.779 on H3, 0.736 to 0.771 on H4, the highest in the last row
// with light, 4.7 of 255 over 6.05): it says how much `dim` takes off in the edges, not what the edges let through. Those
// numbers stay in the record as `theSetInTheEdges`; they are no part of the line.
// The measures (to 0.02; under 2 of 255) are mine, not the kit's.
// Dec 16 (the lead's mail 501): `--slow <where>[:<spot>]`, a look only (with --to; never a line of the record), is the slow
// machine made on purpose, by the game's own record and not by a clock: at one place of the order the check waits until the
// record shows the room's light out, and goes on.
//   --slow read     after the picture "back" is taken and before the state is read (the case the rule of Dec 16 was made for)
//   --slow back     before the picture "back" is taken: that picture is of the dark room
//   --slow asitis   inside, before the picture "as it is": every picture is of the dark room
// With `:H4` only that spot is slowed. `insideAt` and `clearRowsMean` (each picture's mean brightness in the clear rows, of
// 255) are written for every run, so that a spot counted by the picture shows what the picture held.
// MEASURED with it on the desktop setting, game of build 507d42a, Dec 16, 11:11 to 11:24 AM MT (three looks, not in the record):
//   read            H4 and H3: the state read after "back" says the light is out (at 28 s), "back" is "as it is" to 0.2 and 0.26 of
//                   255, the clear rows 116.1 and 116.1 (H4), 87.5 and 87.5 (H3) as in the record's run; both counted at try 1,
//                   share 0.749; dim PASS, band PASS.
//   back:H4         "as it is" lit (116.1), "back" dark (10.8), they differ by 133.2: not counted in any of three tries; H3, not
//                   slowed, counted; dim FAIL, band FAIL.
//   asitis (H4)     every picture dark (10.8; 14.6 without the dark), "back" is "as it is" to 0.36, but the state read after
//                   "as it is" says the light is out: not counted in any of three tries; dim NOT TESTED, band NOT TESTED.
// So a spot is counted by the picture only when the state read after "as it is" still named the room lit and the player inside;
// a picture of the dark room gives FAIL beside a spot that counts and NOT TESTED where none counts, never PASS.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, stepsFor, say } from './play-lib.mjs';

export const kind = 'hideview';
const SPOTS = [{ code: 'H4', seed: 16 }, { code: 'H3', seed: 8 }];

async function rows(ctx, png, sides = false) {   // sides: each row's mean over the left and right three tenths of the width only (the words for E stand in the middle)
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ([b64, sides]) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const W = img.width, H = img.height, d = g.getImageData(0, 0, W, H).data, out = [];
    for (let y = 0; y < H; y++) { let t = 0, n = 0; for (let x = 0; x < W; x++) { if (sides && x >= 0.3 * W && x < 0.7 * W) continue; const i = (y * W + x) * 4; t += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n++; } out.push(t / n); }
    return out;
  }, [png.toString('base64'), sides]);
}

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line, skip } = L, errors = [];
  const H = rules.stage?.hide, ENTER = rules.player.hideEnter;
  if (!H || !Number.isFinite(H.dim) || !Array.isArray(H.band) || H.band.length !== 4) {
    skip('dim', 'inside a hiding spot the clear part of the band lets through 1 - `stage.hide.dim` of the picture', 'config/rules.json has no `stage.hide` with `dim` and `band`');
    return { lines: L.lines, run: {} };
  }
  const LIST = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8')).things.hides.things;
  const want = 1 - H.dim, mean = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
  const got = [];
  for (const s of SPOTS) {
    if (opt.who && !opt.who.split(',').includes(s.code)) continue;
    // Dec 16: three tries for a spot whose pictures were not done before the room's light went out (it holds `rules.lights.hold` seconds and the
    // game's seconds pass while a picture is taken): the brief's three tries, to tell a slow machine from a real fault. Nothing the lines ask changes.
    const earlier = [];
    for (let k = 0; k < 3; k++) {
    const P = await openPage(ctx, opt.seed ?? s.seed, 'full', { tune: 'hidden' }), o = { spot: s.code, seed: opt.seed ?? s.seed };
    const [slowAt, slowWho] = String(opt.slow ?? '').split(':'), SLOW = slowAt && (!slowWho || slowWho === s.code) ? slowAt : null;
    try {
      await P.start();
      const T = await P.things(), shut = (await P.night()).hides.shut, g = T.hides.find((q) => q.code === s.code), room = LIST.find((q) => q.code === s.code).room, sw = T.switches.find((q) => q.room === room);
      o.room = room;
      if (shut.includes(s.code)) { o.note = 'shut tonight'; got.push(o); continue; }
      let s0 = await P.stepNow();
      await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.tap('KeyE');
      const lit = await P.until((e, room) => e.lit.includes(room), room, 16, s0); o.roomLit = !!lit;
      s0 = await P.stepNow();
      await P.put(g.node[0], g.node[1], g.x, g.z);
      // Dec 13: every picture costs seconds of the night on a slow machine and the room's light holds `lights.hold` seconds only
      // (on 2aef701 the light was out before the last pictures and both lines came out NOT TESTED). So the picture before E is
      // taken only where it can be a witness (the config does not turn the eye on getting in), and each witness is used only
      // if the room was lit at both of its pictures.
      await P.steps(2); const nz = await P.last();
      let z = null; if (!H.turn) { await P.settle((n) => !n.over, null, 3, 40); z = await P.png(`hideview-${s.code}-before`); }
      await P.tap('KeyE');
      o.hidden = !!(await P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, s.code, stepsFor(ENTER) + 16, s0));
      const still = (n, c) => n.player.hidden === c && !n.player.gettingIn;
      await P.settle(still, s.code, 3, 40);
      // the slow machine made on purpose (a look, `--slow`): the wait is until the record shows the room's light out, at most 240 steps of the rules
      const lightOut = async (where) => { const e = await P.until((e, room) => !e.lit.includes(room), room, 240); o.slowCase = { where, waitedUntil: 'the record showed the room\'s light out', lightOutAt: e?.t ?? null, had: !!e }; if (where !== 'read') await P.settle(still, s.code, 2, 40); };
      if (SLOW === 'asitis') await lightOut('asitis');
      const a = await P.png(`hideview-${s.code}-as-it-is`), na = await P.last();
      // third witness, the one that can be had: the dark itself left out of one picture, from the test, the way a creature is
      // left out of a frame of the catch. The game lays the dark over the view as one layer of the page (the first layer under
      // `#screens` whose ground is a gradient; found by that, nothing of the game's files is touched); it is made not to be drawn
      // for one picture and put back. What should come of it is the config's number, not the layer's own.
      o.darkLeftOut = await P.G(() => { const e = [...document.querySelectorAll('#screens > div')].find((d) => /gradient/.test(d.style.background + ' ' + d.style.backgroundImage)); if (!e) return 'no such layer found'; window.__theDark = e; e.style.visibility = 'hidden'; return true; });
      await P.settle(still, s.code, 2, 40);
      const d = await P.png(`hideview-${s.code}-dark-left-out`), nd = await P.last();
      await P.G(() => { if (window.__theDark) window.__theDark.style.visibility = ''; });
      await P.settle(still, s.code, 2, 40);
      if (SLOW === 'back') await lightOut('back');
      const c = await P.png(`hideview-${s.code}-back`); if (SLOW === 'read') await lightOut('read');
      const nc = await P.last();
      o.setTo0 = await P.G(() => { try { return window.__game.set('stage.hide.dim', 0); } catch (e) { return 'error: ' + e.message; } });
      await P.settle(still, s.code, 2, 40);
      const b = await P.png(`hideview-${s.code}-dim-off`), nb = await P.last();
      o.setBack = await P.G((v) => { try { return window.__game.set('stage.hide.dim', v); } catch (e) { return 'error: ' + e.message; } }, H.dim);
      const litAt = (n) => !n.over && n.player.hidden === s.code && n.lit.includes(room);
      o.t = { lit: lit?.t ?? null, lightHolds: rules.lights?.hold ?? null, before: nz.t, asItIs: na.t, darkLeftOut: nd.t, back: nc.t, dimOff: nb.t }; o.litAndInsideAt = { asItIs: litAt(na), darkLeftOut: litAt(nd), back: litAt(nc), dimOff: litAt(nb) };
      const inAt = (n) => !n.over && n.player.hidden === s.code; o.insideAt = { asItIs: inAt(na), darkLeftOut: inAt(nd), back: inAt(nc), dimOff: inAt(nb) };
      o.creaturesAwake = nc.creatures.filter((q) => q.awake).map((q) => q.id);
      o.theEye = { before: { x: round(nz.x, 3), z: round(nz.z, 3), height: nz.eye, yaw: round(nz.yaw, 4), pitch: round(nz.pitch, 4) }, inside: { x: round(na.x, 3), z: round(na.z, 3), height: na.eye, yaw: round(na.yaw, 4), pitch: round(na.pitch, 4) } };
      o.theEye.moved = ['x', 'z', 'height', 'yaw', 'pitch'].some((k) => Math.abs(o.theEye.before[k] - o.theEye.inside[k]) > 0.002);
      const [rz, ra, rb, rc, rd] = [z ? await rows(ctx, z) : null, await rows(ctx, a), await rows(ctx, b), await rows(ctx, c), await rows(ctx, d)], N = ra.length, at = (h) => Math.round(h / 100 * N);
      const [b0, b1, b2, b3] = H.band.map(at), sa = await rows(ctx, a, true);   // Dec 13: where the words for E stand is no longer taken as a share of the height (it was 0.76; the band has moved since and moves again): the black below the band is read at the sides of the picture, where the words are not
      o.rows = { of: N, blackDownTo: b0, clearFrom: b1, clearTo: b2, blackFrom: b3 };
      const most = (p, q) => round(Math.max(...p.map((v, i) => Math.abs(v - q[i]))), 2);              // the greatest difference of a row's mean, of 255
      o.backIsTheSecondAgain = most(ra, rc); o.theSetChangedThePicture = most(rc, rb); o.leavingTheDarkOutChangedThePicture = most(ra, rd);
      // Dec 16: whether the light was still on at the picture "back" is taken from the picture where the state read after it says it was out: the state is
      // read after the picture is taken, and on a slow machine the light's seconds can end between the two (then the line's answer hung on the clock).
      // "back" the same as "as it is" to 1 of 255 in every row's mean is what each witness asks of it anyway.
      // Dec 16 (mail 501): the picture stands for the light alone; that the player was still inside at "back" is taken from the state, as before.
      o.clearRowsMean = { asItIs: round(mean(ra.slice(b1 + 1, b2 - 1)), 1), darkLeftOut: round(mean(rd.slice(b1 + 1, b2 - 1)), 1), back: round(mean(rc.slice(b1 + 1, b2 - 1)), 1), dimOff: round(mean(rb.slice(b1 + 1, b2 - 1)), 1) };
      o.stillLitBy = o.litAndInsideAt.back ? 'the state read after the picture "back"' : o.insideAt.back && o.backIsTheSecondAgain <= 1 ? 'the picture "back" itself, the same as "as it is" to 1 of 255 (the state read after it says the light is out)' : null;
      o.stillLitAndInside = o.litAndInsideAt.asItIs && nz.lit.includes(room) && o.stillLitBy !== null;
      const witness = (other) => {
        const share = ra.map((v, i) => (other[i] > 4 ? v / other[i] : null)), clear = share.slice(b1 + 1, b2 - 1).filter((v) => v !== null);
        const soft = [...share.slice(b0 + 1, b1 - 1), ...share.slice(b2 + 1, b3 - 1)].filter((v) => v !== null);
        return { clear: { rows: clear.length, meanAsItIs: round(mean(ra.slice(b1 + 1, b2 - 1)), 1), meanOfTheOther: round(mean(other.slice(b1 + 1, b2 - 1)), 1), share: clear.length ? round(mean(clear), 3) : null, least: clear.length ? round(Math.min(...clear), 3) : null, most: clear.length ? round(Math.max(...clear), 3) : null },
          softEdges: { rowsWithLight: soft.length, least: soft.length ? round(Math.min(...soft), 3) : null, most: soft.length ? round(Math.max(...soft), 3) : null } };
      };
      o.byTheSet = !o.litAndInsideAt.dimOff ? 'not to be had: the room\'s light was out when the picture with the number set to 0 was taken' : o.setTo0 === true && o.setBack === true && o.theSetChangedThePicture > 1 && o.backIsTheSecondAgain <= 1 ? witness(rb) : `not to be had: set gave ${o.setTo0}, the picture changed by ${o.theSetChangedThePicture} of 255 at most, back differs by ${o.backIsTheSecondAgain}`;
      o.byLeavingTheDarkOut = !o.litAndInsideAt.darkLeftOut ? 'not to be had: the room\'s light was out when the picture without the dark was taken' : o.darkLeftOut === true && o.leavingTheDarkOutChangedThePicture > 1 && o.backIsTheSecondAgain <= 1 ? witness(rd) : `not to be had: the layer ${o.darkLeftOut === true ? 'was found' : o.darkLeftOut}, the picture changed by ${o.leavingTheDarkOutChangedThePicture} of 255 at most, back differs by ${o.backIsTheSecondAgain}`;
      o.byBeforeE = !rz ? 'not taken: the config turns the eye on getting in (`stage.hide.turn`), so the picture before E is not the same view' : !o.theEye.moved ? witness(rz) : 'not to be had: getting in moved the eye';
      o.black = { above: round(mean(ra.slice(0, b0 - 1)), 2), below: round(mean(sa.slice(b3 + 1)), 2), belowHow: 'the rows under the band to the bottom of the picture, each read over its left and right three tenths', belowWithTheWordsForE: round(mean(ra.slice(b3 + 1)), 2) };
      // where the light begins and ends as it is: from the middle row outwards, the rows brighter than 2 of 255
      { let y0 = Math.floor(N / 2), y1 = y0; while (y0 > 0 && ra[y0 - 1] > 2) y0--; while (y1 < N - 1 && ra[y1 + 1] > 2) y1++;
        o.theLight = ra[Math.floor(N / 2)] > 2 ? { firstRow: y0, lastRow: y1, asHundredths: [round(y0 / N * 100, 1), round((y1 + 1) / N * 100, 1)] } : null; }
      say(s.code, 'by leaving the dark out', JSON.stringify(o.byLeavingTheDarkOut?.clear ?? o.byLeavingTheDarkOut), 'by the set', JSON.stringify(o.byTheSet?.clear ?? o.byTheSet), 'by before E', JSON.stringify(o.byBeforeE?.clear ?? o.byBeforeE));
    } catch (e) { o.error = String(e.message ?? e).slice(0, 200); }
    errors.push(...P.errors); await P.close();
    if (!o.error && o.hidden && o.roomLit && !o.stillLitAndInside && k < 2) {
      earlier.push({ t: o.t, litAndInsideAt: o.litAndInsideAt, backIsTheSecondAgain: o.backIsTheSecondAgain ?? null });
      say(s.code, 'try', k + 1, 'the room\'s light was out before the pictures were done', JSON.stringify(o.t)); continue;
    }
    o.tries = k + 1;
    if (earlier.length) { o.earlierTries = earlier; if (o.stillLitAndInside) o.slow = 'counted only at a later try (in the earlier ones the room\'s light was out before the pictures were done): a slow machine, not a fault'; }
    got.push(o); break;
    }
  }
  const what1 = `from the config: inside a hiding spot the clear part of the band (${H.band[1]} to ${H.band[2]} hundredths of the height) lets through ${round(want, 2)} of the picture (1 - \`stage.hide.dim\` ${H.dim})`;
  const what2 = `from the config: the dark of a hiding spot is black down to ${H.band[0]} and from ${H.band[3]} hundredths of the height, and its soft edges let through no more than the clear part`;
  const how = { witnesses: 'three, each used only if it can be had: `byLeavingTheDarkOut` (the layer of the dark not drawn for one picture, from the test: the same instant with and without it); `byTheSet` (below); `byBeforeE` (the picture before E, only if getting in does not move the eye)', setting: 'test-only, for the one witness `byTheSet`: the page opened with ?tune=hidden, `window.__game.set(\'stage.hide.dim\', 0)` and back, inside the spot, nothing else touched', measure: 'mine, not the kit\'s: to 0.02; black is under 2 of 255 on a row\'s average' };
  const wit = (o) => [o.byLeavingTheDarkOut, o.byTheSet, o.byBeforeE].filter((w) => w && typeof w === 'object' && w.clear.share !== null);
  const noBand = (o) => [o.byLeavingTheDarkOut, o.byBeforeE].filter((w) => w && typeof w === 'object' && w.clear.share !== null);   // witnesses whose other picture has no band
  const good = got.filter((o) => o.hidden && o.roomLit && o.stillLitAndInside && o.rows);
  if (!good.length || good.some((o) => !wit(o).length)) {
    const why = 'no witness could be had (neither the dark left out, nor the test-only set, nor the picture before E): ' + JSON.stringify(got);
    skip('dim', what1, why);
  } else {
    line('dim', what1, good.length === got.length && good.every((o) => wit(o).every((w) => Math.abs(w.clear.share - want) <= 0.02 && w.clear.least >= want - 0.05 && w.clear.most <= want + 0.05)), { wanted: round(want, 2), spots: got, ...how });
  }
  if (!good.length) skip('band', what2, 'no picture from inside: ' + JSON.stringify(got));
  else line('band', what2, good.length === got.length && good.every((o) => o.black.above < 2 && o.black.below < 2 && !!o.theLight && o.theLight.asHundredths[0] >= H.band[0] - 1 && o.theLight.asHundredths[1] <= H.band[3] + 1 && noBand(o).length > 0 && noBand(o).every((w) => w.softEdges.most === null || w.softEdges.most <= w.clear.most + 0.02)),
    { spots: got.map((o) => ({ spot: o.spot, rows: o.rows, black: o.black, theLight: o.theLight, softEdges: noBand(o).map((w) => w.softEdges), softEdgesJudgedBy: [o.byLeavingTheDarkOut?.clear ? 'the dark left out' : null, o.byBeforeE?.clear ? 'before E' : null].filter(Boolean), theSetInTheEdges: o.byTheSet?.softEdges ?? null })), ...how, softEdgesHow: 'judged only against a picture without the band (the dark left out; before E). `theSetInTheEdges` is as it is over the picture with `dim` set to 0, which has the band\'s edges too: about 1 - dim in every row, no part of the line' });
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: got.length });
  return { lines: L.lines, run: { spots: SPOTS, config: H } };
}
