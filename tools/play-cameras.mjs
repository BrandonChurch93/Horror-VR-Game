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
import { openPage, makeLines, round, rules, map, read, apart, changed, words, holds, TABLET, stepsFor, differ, say } from './play-lib.mjs';

export const kind = 'cameras';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'full', seed = opt.seed ?? 1;
  const L = makeLines(kind), { line, skip } = L;
  const CAMS = map.cams;
  // the seconds of the night in which nothing is awake and nothing can be broken (config: first wake, first fault at its earliest)
  const QUIET = Math.min(rules.wakes[0], rules.jobs.first - rules.jobs.jitter);
  const errors = [], nights = [], HOME = [map.start.x, map.start.y, map.start.x + 1, map.start.y];   // the desk, facing east: where every picture is taken from
  let P = null, state = null, up = false;
  const fresh = async () => {
    if (P) { errors.push(...P.errors); await P.close(); }
    P = await openPage(ctx, seed, look); await P.start(); nights.push(seed); up = false;
    await P.put(...HOME); state = await P.now();
    return P;
  };
  const isQuiet = (n) => n.t < QUIET && n.faults.every((f) => !(f.brokeAt >= 0)) && n.creatures.every((c) => !c.awake);
  const tablet = async (want) => { if (up !== want) { await P.tap('Tab'); await P.settle((s, w) => s.player.tablet === w, want, 1, 24); up = want; } };
  // the digit, then the picture: what the state says, the picture, when
  const pngs = [];
  async function show(i, name) {
    await P.tap('Digit' + (i + 1));
    const got = await P.settle((s, c) => s.player.tablet === true && s.player.cam === c, i, 2, 24);
    const png = await P.png(name);
    state = await P.now();
    return { got: got.ok, cam: state.player.cam, t: state.t, step: state.step, png, quiet: isQuiet(state), said: state.screen?.tabletWords ?? null };
  }

  // ---- the nine pictures, rooms dark. As many to a night as the quiet part of it holds; then a new night ----
  const dark = [];
  let cost = 8;                                                    // seconds of the night one picture took, measured as it goes
  await fresh();
  for (let i = 0; i < CAMS.length; i++) {
    for (let k = 0; k < 3 && !dark[i]?.quiet; k++) {
      if (state.t + cost + 1 > QUIET || k > 0) await fresh();
      await tablet(true);
      const t0 = state.t, s = await show(i, `camera-${i + 1}-dark`);
      cost = Math.max(cost, s.t - t0);
      dark[i] = { ...s, nights: k + 1 };
    }
  }
  // ---- the nine pictures, each with its own room's light on: a new night for each (a light burns 25 s) ----
  const lit = [];
  for (let i = 0; i < CAMS.length; i++) {
    for (let k = 0; k < 3 && !lit[i]?.quiet; k++) {
      await fresh();
      const sw = (await P.things()).switches.find((s) => s.room === CAMS[i].room);
      await P.put(sw.node[0], sw.node[1], sw.x, sw.z);
      const sees = await P.screenIs((want) => window.__game.screen().prompt === want, 'E: room light on', 8 * 2 ** k);
      const prompt = (await P.screen()).prompt;
      await P.tap('KeyE');
      const on = await P.until((e, room) => e.lit.includes(room), CAMS[i].room, 12 * 2 ** k, state.step);
      await P.put(...HOME);                                        // back to the desk: the tablet is looked at from the same place every time
      await tablet(true);
      const s = await show(i, `camera-${i + 1}-lit`);
      lit[i] = { ...s, prompt, sawPrompt: sees, lightOn: !!on && s.t - on.t < rules.lights.hold, lightAt: on?.t ?? null, sound: on ? (await P.heard('light on', 0, on.step + 1)).find((q) => q.room === CAMS[i].room) ?? null : null, switchAt: [sw.x, sw.z], nights: k + 1 };
    }
  }
  // the pictures are read after the nights, so that reading costs the nights no time
  for (const d of [...dark, ...lit]) {
    const r = await read(ctx, d.png, { picture: TABLET.picture, words: TABLET.words }, { words: [4, 4] });
    d.pic = r.parts.picture; d.text = words(r.parts.words.png); delete d.png;
  }

  // ---- the lines ----
  const canRead = dark.some((d) => d?.text != null);
  for (let i = 0; i < CAMS.length; i++) {
    const c = CAMS[i], d = dark[i], l = lit[i];
    const others = dark.map((o, j) => (j === i || !o ? null : { cam: j + 1, apart: apart(d.pic.thumb, o.pic.thumb) })).filter(Boolean).sort((a, b) => a.apart - b.apart);
    const named = canRead ? holds(d.text, c.name) : null, numbered = canRead ? holds(d.text, `Camera ${i + 1} of ${CAMS.length}`, 1) : null;
    const change = l ? changed(d.pic.thumb, l.pic.thumb) : null;
    // the tablet's words as the game gives them to a test (`screen().tabletWords`, request R52, on `build` with `night-07`): the
    // camera's number and name must be this camera's; the reader of words stays as a second witness of what is on the picture
    const said = d.said ? { camera: d.said.camera, cameras: d.said.cameras, name: d.said.name, clock: d.said.clock, lines: d.said.lines } : null;
    const ok = { digit: d.got && d.cam === i && named !== false && (!said || (said.camera === i + 1 && said.name === c.name)), notBlack: d.pic.notBlack >= 0.5, itsOwn: others[0].apart >= 4, itsRoom: !!l && l.lightOn && l.cam === i && l.quiet && change >= 0.05 };
    line(c.code, `digit ${i + 1} shows camera ${i + 1}, ${c.name}: not black, not another camera's picture, shows its room`, d.quiet && Object.values(ok).every(Boolean), {
      ok, camInState: d.cam, tabletSays: said ?? 'UNKNOWN: this build gives no tabletWords', wordsRead: canRead ? d.text : 'UNKNOWN: no tesseract on this machine', nameRead: named, numberRead: numbered,
      picture: { mean: d.pic.mean, shareBrighterThan16: d.pic.notBlack, p95: d.pic.p95 }, nearestOther: others[0],
      roomLit: l ? { switchAt: l.switchAt, prompt: l.prompt, lightOn: l.lightOn, soundInTheStep: l.sound, shareOfPictureChanged: change, mean: l.pic.mean, shareBrighterThan16: l.pic.notBlack, t: l.t, beforeAnyWakeOrFault: l.quiet } : null,
      t: d.t, beforeAnyWakeOrFault: d.quiet, nightsNeeded: Math.max(d.nights, l?.nights ?? 1),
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
        const fault = (await Q.things()).faults.find((f) => f.code === 'J11'), tw = (await Q.screen()).tabletWords ?? null;
        const out = said == null ? null : holds(said, 'No picture', 2) || holds(said, 'camera', 1);
        // without a reader of words: a card of words is mostly black with a few bright points, where a camera's picture is not
        const card = r.parts.picture.notBlack < 0.25 && r.parts.picture.p95 < 60;
        ok = (out === true || (out === null && card)) && (!tw || !!tw.noPicture);
        m = { ...m, tabletSays: tw ? { noPicture: tw.noPicture, sheet: tw.sheet, name: tw.name } : 'UNKNOWN: this build gives no tabletWords', wordsOnThePicture: said ?? 'UNKNOWN: no tesseract on this machine', wordsUnder: sheet ?? 'UNKNOWN', saysNoPicture: out, jobSheetNamesIt: sheet == null ? null : holds(sheet, fault.what, 3), picture: { mean: r.parts.picture.mean, shareBrighterThan16: r.parts.picture.notBlack, p95: r.parts.picture.p95 }, t: (await Q.last()).t };
      }
      line('J11', 'with the fault that takes the cameras out (J11), the tablet says so', ok, m);
      errors.push(...Q.errors); await Q.close();
    }
  }
  // ---- an extra line, asked by the lead: can a creature in camera 4's view be told from the room? ----
  // The map has the Statue waiting on its plinth in the Sculpture court, in camera 4's view, until it wakes. One picture of
  // camera 4 is taken with it there and one after it has walked out of the court (the night's state says which room it is in);
  // nothing else in that room moves, so what differs between the two pictures is the Statue. No test-only setting is used.
  // The player stands at the start desk all the while, the tablet up.
  {
    const all = JSON.parse((await import('node:fs')).readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
    const st = map.creatures.find((c) => c.id === 'statue'), cam = CAMS.findIndex((c) => c.room === st.wake.room);
    const first = Object.entries(all.seeds.wakeOrder ?? {}).find(([, o]) => o[0] === 'statue')?.[0], sd = first !== undefined ? Number(first) : 5;
    const far = { x: HOME[0], z: HOME[1] };                              // the start desk: on this seed the first fault for a player there is one that leaves the cameras alone
    const Q = await openPage(ctx, sd, look);
    await Q.start();
    await Q.put(...HOME);
    await Q.tap('Tab'); await Q.settle((s) => s.player.tablet === true, null, 1, 24);
    await Q.tap('Digit' + (cam + 1));
    await Q.settle((s, c) => s.player.tablet === true && s.player.cam === c, cam, 3, 24);
    const pngA = await Q.png('camera-4-statue-there'), a = await Q.now(), ca = a.creatures.find((c) => c.id === 'statue');
    // wait, with small pictures (they draw faster), until the Statue is awake and out of the court and no other creature is in it
    await Q.page.setViewportSize({ width: 320, height: 180 });
    say('camera 4: the Statue there at', a.t, 's; waiting for it to leave the court');
    const gone = await Q.until((e, room) => e.creatures.every((c) => c.room !== room) && e.creatures.some((c) => c.id === 'statue' && c.awake), st.wake.room, stepsFor(rules.wakes[0] + 90), 0);
    await Q.page.setViewportSize(Q.size);
    await Q.settle((s, c) => s.player.tablet === true && s.player.cam === c, cam, 4, 40);
    const pngB = await Q.png('camera-4-statue-gone'), b = await Q.now(), cb = b.creatures.find((c) => c.id === 'statue');
    const d = await differ(ctx, pngA, pngB, TABLET.picture, 4, 12);
    const same = b.lit.length === a.lit.length && !b.effects.dark && !b.effects.haze && !b.effects.camerasOut && !b.effects.strobe && !b.over;
    // my measure (the kit gives none): told from the room = where the Statue stood, twelve squares or more differ from the empty room, by 16 of 255 or more on average.
    // (First run, Dec 11: with no least size the line passed on 3 squares, the bronze head alone; a rule that three squares pass says nothing, so a least size was added.)
    line('C4-statue', `extra, asked by the lead: in camera ${cam + 1}'s picture, room dark, the Statue on its plinth can be told from the room`, !!gone && same && cb.room !== st.wake.room && d.changed >= 12 && d.meanDifference >= 16, {
      seed: sd, look, statueThere: { t: a.t, room: ca.room, at: [round(ca.x), round(ca.z)], awake: ca.awake }, statueGone: gone ? { t: b.t, room: cb.room, at: [round(cb.x), round(cb.z)], awake: cb.awake } : null,
      nothingElseChanged: same, faultsBroken: b.faults.filter((f) => f.brokeAt >= 0).map((f) => f.code), over: b.over, playerStoodAt: [round(far.x), round(far.z)],
      whatDiffers: d, measure: 'mine, not the kit\'s: the two pictures are compared in squares of 4 pixels; a square that differs by more than 12 of 255 is the Statue; told from the room means twelve squares or more (about 190 pixels of a 960 by 540 frame: less is a dot, not a figure) that differ by 16 of 255 or more on average',
    });
    errors.push(...Q.errors); await Q.close();
  }
  // ---- an extra line, from a finding: is the tablet whole wherever a player stands to use a thing? ----
  // Stood with `put` at each light switch and at each fault's place, facing it, the tablet up on camera 1: the tablet in the
  // picture is compared with the tablet as it is at the start desk in the same night (same camera, nothing awake, nothing
  // broken, so the tablet itself shows the same). Where a wall stands in front of a part of the tablet, that part differs.
  // The walls stand where the map has them in either drawing, so this is read in the lighter drawing; the one picture kept
  // for the lead is drawn in full.
  {
    const T0 = { name: 'the start desk', node: [HOME[0], HOME[1]], x: HOME[2], z: HOME[3] };
    let Q = null, ref = null, places = null, cost = 3, nightsHere = 0;
    const open = async () => {
      if (Q) { errors.push(...Q.errors); await Q.close(); }
      Q = await openPage(ctx, seed, 'quick'); await Q.start(); nightsHere++;
      if (!places) { const T = await Q.things(); places = [...T.switches.map((s, i) => ({ name: `switch ${i + 1} (${s.room})`, node: s.node, x: s.x, z: s.z })), ...T.faults.map((f) => ({ name: `${f.code} (${f.room})`, node: f.node, x: f.x, z: f.z }))]; }
      await Q.put(...HOME);
      await Q.tap('Tab'); await Q.settle((s) => s.player.tablet === true && s.player.pace === 'still', null, 4, 40);
      ref = await Q.png();
    };
    await open();
    const seen = [];
    for (const p of places) {
      let got = null;
      for (let k = 0; k < 3 && !got?.quiet; k++) {
        const n = await Q.last();
        if (n.t + cost + 1 > QUIET || k > 0) await open();
        const t0 = (await Q.last()).t;
        await Q.put(p.node[0], p.node[1], p.x, p.z);
        await Q.settle((s) => s.player.tablet === true && s.player.pace === 'still', null, 4, 40);
        const png = await Q.png(opt.shots ? `tablet-at-${p.name.replace(/[^A-Za-z0-9]+/g, '-')}` : null), e = await Q.now();
        cost = Math.max(cost, e.t - t0);
        const d = await differ(ctx, ref, png, TABLET.whole, 4, 12);
        got = { at: p.name, stoodAt: p.node.map((v) => round(v)), shareOfTheTabletThatDiffers: d.share, where: d.box, quiet: isQuiet(e) && e.player.tablet === true, t: e.t };
      }
      seen.push(got);
    }
    errors.push(...Q.errors); await Q.close();
    const cut = seen.filter((p) => p.shareOfTheTabletThatDiffers > 0.05), unsure = seen.filter((p) => !p.quiet);
    // one picture of the worst place, drawn as a player gets it
    let kept = null;
    if (cut.length) {
      const worst = [...cut].sort((a, b) => b.shareOfTheTabletThatDiffers - a.shareOfTheTabletThatDiffers)[0], p = places.find((q) => q.name === worst.at);
      const F = await openPage(ctx, seed, look); await F.start();
      await F.put(p.node[0], p.node[1], p.x, p.z);
      await F.tap('Tab'); await F.settle((s) => s.player.tablet === true && s.player.pace === 'still', null, 3, 40);
      await F.png('tablet-cut'); kept = { file: 'out/play/tablet-cut.png', at: worst.at, t: (await F.last()).t };
      errors.push(...F.errors); await F.close();
    }
    line('tablet-whole', 'extra, from a finding: the tablet is whole (no wall in front of a part of it) when held up at each light switch and each fault', seen.length === places.length && cut.length === 0 && unsure.length === 0,
      { places: seen.length, whole: seen.length - cut.length, cut: cut.map(({ at, stoodAt, shareOfTheTabletThatDiffers, where }) => ({ at, stoodAt, shareOfTheTabletThatDiffers, where })), theRest: { greatestShareThatDiffers: Math.max(0, ...seen.filter((p) => !cut.includes(p)).map((p) => p.shareOfTheTabletThatDiffers)) },
        notBeforeAWakeOrFault: unsure.map((p) => p.at), nights: nightsHere, picture: kept,
        measure: 'mine, not the kit\'s: the tablet in the picture against the tablet at the start desk in the same night, in squares of 4 pixels; a square counts when it differs by more than 12 of 255; cut means more than a twentieth of the tablet differs', drawing: 'the lighter drawing, 640 by 360 (walls as the map has them); the picture kept is the full drawing' });
  }
  line('errors', 'no page errors in the nights of the cameras', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length + 1 });
  return { lines: L.lines, run: { seed, look, nights: nights.length + 1, measure: { notBlack: 'half of the picture or more brighter than 16 of 255', itsOwn: 'nearest other camera 4 of 255 or more apart', itsRoom: 'a twentieth of the picture or more changes by more than 12 of 255 when the room light is on' } } };
}
