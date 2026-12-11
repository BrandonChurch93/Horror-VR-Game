// The nine cameras, by hand: Tab lifts the tablet, the digit shows that camera; its picture is not black, is not the same
// picture as another camera's, and shows its room. With the fault that takes the cameras out (J11), the tablet says so.
// What should happen is taken from kit/02-SUBJECT.md ("Tablet: nine cameras with a 100 degree lens, the clock, and the job
// sheet", "cameras out"), data/map.json (the nine cameras and their rooms) and config/rules.json (lights, wakes), not from the game's code.
//
// How each thing is measured:
//   the digit shows that camera   the night's state names that camera after the key; the words under the picture are read
//                                 from the picture (with `tesseract` if the machine has it; else the words are UNKNOWN)
//   not black                     at least half of the picture is brighter than 16 of 255 (my measure: the kit gives no number)
//   not another camera's picture  the nearest other camera's picture differs by 4 of 255 or more, on a 32 by 18 picture of brightness
//   shows its room                the room's own light switch is pressed with E (the player stood at it with `put`), and that
//                                 camera's picture changes: a twentieth of it or more by more than 12 of 255
// Every picture is taken before the first creature wakes and before any fault, so the night is the same every time.
// The pictures are drawn as a player gets them (look `full`); only the wait for J11 uses the lighter drawing.
import { openPage, makeLines, round, rules, map, read, apart, changed, words, holds, TABLET, stepsFor } from './play-lib.mjs';

export const kind = 'cameras';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'full', seed = opt.seed ?? 1;
  const L = makeLines(kind), { line, skip } = L;
  const CAMS = map.cams;
  // the seconds of the night in which nothing is awake and nothing can be broken (config: first wake, first fault at its earliest)
  const QUIET = Math.min(rules.wakes[0], rules.jobs.first - rules.jobs.jitter);
  const errors = [], nights = [];
  let P = null;
  const fresh = async () => { if (P) { errors.push(...P.errors); await P.close(); } P = await openPage(ctx, seed, look); await P.start(); nights.push(seed); return P; };
  const quiet = async () => { const n = await P.last(); return n.t < QUIET && n.faults.every((f) => !(f.brokeAt >= 0)) && n.creatures.every((c) => !c.awake) ? n : null; };
  const tabletUp = async (want) => { const n = await P.last(); if (n.player.tablet !== want) { await P.tap('Tab'); await P.settle((s, w) => s.player.tablet === w, want, 1, 24); } };
  // the digit, then the picture: { state, read, t }
  async function show(i, name) {
    await P.tap('Digit' + (i + 1));
    const got = await P.settle((s, c) => s.player.tablet === true && s.player.cam === c, i, 3, 24);
    const png = await P.png(opt.shots || name.startsWith('camera-') ? name : null);
    const n = await P.last(), r = await read(ctx, png, { picture: TABLET.picture, words: TABLET.words }, { words: [4, 4] });
    return { got: got.ok, cam: n.player.cam, t: n.t, step: n.step, pic: r.parts.picture, text: words(r.parts.words.png), quiet: !!(await quiet()) };
  }

  // ---- the nine pictures, rooms dark ----
  const dark = [];
  await fresh();
  for (let i = 0; i < CAMS.length; i++) {
    for (let k = 0; k < 3 && !dark[i]; k++) {
      const n = await P.last();
      if (n.t > QUIET - 6 || k > 0) await fresh();                 // not enough of the quiet night left for a picture: a new night
      await tabletUp(true);
      const s = await show(i, `camera-${i + 1}-dark`);
      if (s.quiet) dark[i] = { ...s, tries: k + 1 }; else if (k === 2) dark[i] = { ...s, tries: 3, late: true };
    }
  }
  // ---- the nine pictures, each with its own room's light on ----
  const things = await P.things(), lit = [];
  for (let i = 0; i < CAMS.length; i++) {
    const sw = things.switches.find((s) => s.room === CAMS[i].room);
    for (let k = 0; k < 3 && !(lit[i]?.quiet); k++) {
      const n = await P.last();
      if (n.t > QUIET - 12 || k > 0 || n.lit.length) await fresh();  // a new night when little of the quiet is left, or a light still burns
      await tabletUp(false);
      await P.put(sw.node[0], sw.node[1], sw.x, sw.z);
      const at = await P.settle((s) => s.player.pace === 'still', null, 1, 12);
      const prompt = (await P.screen()).prompt;
      await P.tap('KeyE');
      const on = await P.until((e, room) => e.lit.includes(room), CAMS[i].room, 12 * 2 ** k);
      await tabletUp(true);
      const s = await show(i, `camera-${i + 1}-lit`);
      lit[i] = { ...s, prompt, lightOn: !!on, lightStep: on?.step ?? null, sound: on ? on.sounds?.['light on'] ?? null : null, switchAt: [sw.x, sw.z], tries: k + 1 };
    }
  }

  // ---- the lines ----
  const canRead = dark.some((d) => d?.text != null);
  for (let i = 0; i < CAMS.length; i++) {
    const c = CAMS[i], d = dark[i], l = lit[i];
    const others = dark.map((o, j) => (j === i || !o ? null : { cam: j + 1, apart: apart(d.pic.thumb, o.pic.thumb) })).filter(Boolean).sort((a, b) => a.apart - b.apart);
    const named = canRead ? holds(d.text, c.name) : null, numbered = canRead ? holds(d.text, `Camera ${i + 1} of ${CAMS.length}`, 1) : null;
    const change = l ? changed(d.pic.thumb, l.pic.thumb) : null;
    const ok = { digit: d.got && d.cam === i && named !== false, notBlack: d.pic.notBlack >= 0.5, itsOwn: others[0].apart >= 4, itsRoom: !!l && l.lightOn && l.cam === i && change >= 0.05 };
    line(c.code, `digit ${i + 1} shows camera ${i + 1}, ${c.name}: not black, not another camera's picture, shows its room`, d.quiet && Object.values(ok).every(Boolean), {
      ok, camInState: d.cam, wordsRead: canRead ? d.text : 'UNKNOWN: no tesseract on this machine', nameRead: named, numberRead: numbered,
      picture: { mean: d.pic.mean, shareBrighterThan16: d.pic.notBlack, p95: d.pic.p95 }, nearestOther: others[0],
      roomLit: l ? { switchAt: l.switchAt, prompt: l.prompt, lightOn: l.lightOn, shareOfPictureChanged: change, mean: l.pic.mean, shareBrighterThan16: l.pic.notBlack, t: l.t, beforeAnyWakeOrFault: l.quiet } : null,
      t: d.t, beforeAnyWakeOrFault: d.quiet, tries: Math.max(d.tries, l?.tries ?? 1),
    });
  }
  errors.push(...P.errors); await P.close(); P = null;

  // ---- the fault that takes the cameras out (J11): the tablet says so ----
  {
    const all = JSON.parse((await import('node:fs')).readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
    const F = all.seeds.firstFault.J11;
    if (!F) skip('J11', 'with the cameras out, the tablet says so', 'no seed found whose first fault is J11');
    else {
      const Q = await openPage(ctx, F.seed, 'quick');
      await Q.start();
      const stood = await Q.put(F.x, F.z, F.x, F.z - 1);
      const hit = await Q.until((e) => e.effects.camerasOut === true, null, stepsFor(F.breaksAt) + 40, 0);
      let m = { seed: F.seed, stoodAt: [round(F.x), round(F.z)], stand: F.stand, put: stood, saysBreaksAt: F.breaksAt, brokeAt: hit ? hit.t : null, effect: hit ? hit.effects.camerasOut : null };
      let ok = false;
      if (hit) {
        await Q.tap('Tab');
        await Q.settle((s) => s.player.tablet === true, null, 2, 24);
        await Q.page.setViewportSize({ width: 1280, height: 720 });      // a larger window for the one picture, so its words can be read
        await Q.settle((s) => s.player.tablet === true, null, 3, 24);
        const png = await Q.png('camera-J11-out');
        const r = await read(ctx, png, { picture: TABLET.picture, words: TABLET.words }, { picture: [3, 3], words: [3, 4] });
        const said = words(r.parts.picture.png), sheet = words(r.parts.words.png);
        const fault = (await Q.things()).faults.find((f) => f.code === 'J11');
        const out = said == null ? null : holds(said, 'No picture', 2) || holds(said, 'camera', 1);
        // without a reader of words: a card of words is mostly black with a few bright points, where a camera's picture is not
        const card = r.parts.picture.notBlack < 0.25 && r.parts.picture.p95 < 60;
        ok = out === true || (out === null && card);
        m = { ...m, wordsOnThePicture: said ?? 'UNKNOWN: no tesseract on this machine', wordsUnder: sheet ?? 'UNKNOWN', saysNoPicture: out, jobSheetNamesIt: sheet == null ? null : holds(sheet, fault.what, 3), picture: { mean: r.parts.picture.mean, shareBrighterThan16: r.parts.picture.notBlack, p95: r.parts.picture.p95 }, t: (await Q.last()).t };
      }
      line('J11', 'with the fault that takes the cameras out (J11), the tablet says so', ok, m);
      errors.push(...Q.errors); await Q.close();
    }
  }
  line('errors', 'no page errors in the nights of the cameras', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length + 1 });
  return { lines: L.lines, run: { seed, look, nights: nights.length + 1, measure: { notBlack: 'half of the picture or more brighter than 16 of 255', itsOwn: 'nearest other camera 4 of 255 or more apart', itsRoom: 'a twentieth of the picture or more changes by more than 12 of 255 when the room light is on' } } };
}
