// The 16 light switches, by hand: E lights the room; it goes dark again after the time in the config; it cannot be lit again
// until it has cooled. What should happen is taken from kit/02-SUBJECT.md ("Room lights hold 25 s on a tired breaker, then need
// 45 s"), kit/09 line 10 and config/rules.json (lights.hold, lights.cool), not from the game's code.
//
// One night holds one switch of every room, all burning and cooling side by side (a switch's whole round is 70 s of the night
// and the times are read from the record of the rules' steps, so nothing has to be watched as it happens). The Service corridor
// has three switches for one light: the second and the third each get a night of their own.
//   1. the player is stood at the switch with `put`; the prompt says what E does; E; the state has the room lit and the step's
//      list of sounds has `light on` for the room
//   2. the room goes dark by itself: the seconds from lit to dark are read from the record (wanted: lights.hold) and the step's
//      list has `breaker pops`
//   3. while it rests: stood at the switch again, E; the room stays dark and the list has `dead switch`, why `resting`
//   4. when it has cooled: the seconds from dark to no longer resting are read from the record (wanted: lights.cool); E lights it again
// The seed is one whose first fault comes late and is not the breaker (J1, which puts every light out), and the player is
// stood at the start desk when the fault's time comes, so the fault is the same every time. A round cut short by a creature or
// by a fault that puts the lights out is run again in a new night, and the line says so.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, say, read, changed } from './play-lib.mjs';

export const kind = 'switches';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'quick';
  const L = makeLines(kind), { line } = L;
  const HOLD = rules.lights.hold, COOL = rules.lights.cool, roomName = (id) => map.rooms.find((r) => r.id === id)?.name ?? id;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  // the seed: the first fault for a player at the desk is not J1 and comes latest (the lighting is done before it)
  const pick = Object.entries(all.seeds.firstFault).filter(([j, f]) => j !== 'J1' && f.stand === 'the start desk').sort((a, b) => b[1].breaksAt - a[1].breaksAt)[0];
  const seed = opt.seed ?? pick[1].seed, faultAt = pick[1].breaksAt;
  const errors = [], nightsRun = [];

  // one night for a list of switches (map indexes). m: the waits' multiplier (1, 2, 4). Fills res[i].
  async function night(list, m, res) {
    const P = await openPage(ctx, seed, look);
    await P.start();
    const T = await P.things(), sw = (i) => T.switches.find((s) => s.i === i) ?? T.switches[i];
    const note = { seed, look, switches: list.map((i) => i + 1) };
    const stand = async (i) => { const s = sw(i); return P.put(s.node[0], s.node[1], s.x, s.z); };
    const promptNow = async () => (await P.screen()).prompt;
    // 1. light each
    for (const i of list) {
      const r = (res[i] = { n: i + 1, room: sw(i).room, switchAt: [sw(i).x, sw(i).z], stoodAt: sw(i).node, seed, wait: m });
      const s0 = await P.stepNow();
      r.put = await stand(i);
      r.sawPrompt = await P.screenIs(() => /light on/.test(window.__game.screen().prompt), null, 8 * m);
      r.prompt = await promptNow();
      await P.tap('KeyE');
      const on = await P.until((e, room) => e.lit.includes(room), r.room, 12 * m, s0);
      r.on = on ? { step: on.step, t: on.t, sound: (await P.heard('light on', s0, on.step + 1)).find((q) => q.room === r.room) ?? null } : null;
    }
    say('switches', list.map((i) => i + 1).join(','), 'lit; night at', (await P.last()).t, 's');
    // the first fault's time comes with the player at the desk
    await P.put(map.start.x, map.start.y, map.start.x + 1, map.start.y);
    const now0 = await P.last();
    note.lightingDoneAt = now0.t; note.atDeskBeforeTheFault = now0.t < faultAt;
    const broke = await P.until((e) => e.faults.some((f) => f.brokeAt >= 0), null, stepsFor(Math.max(0, faultAt - now0.t)) + 20, 0);
    note.fault = broke ? { code: broke.faults.find((f) => f.brokeAt >= 0).code, t: broke.t } : null;
    say('fault', JSON.stringify(note.fault));
    // 2 and 3. each goes dark by itself; then E while it rests
    for (const i of list) {
      const r = res[i]; if (!r.on) continue;
      const off = await P.until((e, room) => !e.lit.includes(room), r.room, stepsFor(HOLD) + 20 * m, r.on.step + 1);
      if (!off) { r.off = null; continue; }
      r.off = { step: off.step, t: off.t, heldSeconds: round(off.t - r.on.t), sound: (await P.heard('breaker pops', off.step - 1, off.step + 1)).find((q) => q.room === r.room) ?? null, resting: off.resting.includes(r.room), dark: off.effects.dark, over: off.over };
      const n = await P.last();
      r.restLeftWhenPressed = round(off.t + COOL - n.t);
      if (r.restLeftWhenPressed < 2) { r.dead = { tooLate: true }; continue; }       // it has all but cooled already: the press would prove nothing
      await stand(i);
      await P.settle(() => true, null, 2);                   // two pictures drawn after the `put`: the words on the screen are this switch's
      const prompt = await promptNow(), s1 = await P.stepNow();
      await P.tap('KeyE');
      const dead = await P.until((e, room) => [].concat(e.sounds['dead switch'] ?? []).some((q) => q.room === room) || e.lit.includes(room), r.room, 12 * m, s1);
      await P.steps(2);
      r.dead = { prompt, t: dead?.t ?? null, sound: (await P.heard('dead switch', s1)).find((q) => q.room === r.room) ?? null, lit: (await P.last()).lit.includes(r.room) };
    }
    say('dead presses done; night at', (await P.last()).t, 's');
    // 4. each cools; then E lights it again
    for (const i of list) {
      const r = res[i]; if (!r.off) continue;
      const cool = await P.until((e, room) => !e.resting.includes(room), r.room, stepsFor(COOL) + 20 * m, r.off.step + 1);
      if (!cool) { r.cool = null; continue; }
      // no light between dark and cooled, whatever was pressed
      const between = await P.G(([a, b, room]) => window.__hand.steps.filter((e) => e.step > a && e.step < b && e.lit.includes(room)).length, [r.off.step, cool.step, r.room]);
      r.cool = { step: cool.step, t: cool.t, cooledSeconds: round(cool.t - r.off.t), stepsLitWhileResting: between };
      await stand(i);
      await P.screenIs(() => /light on/.test(window.__game.screen().prompt), null, 8 * m);
      const prompt = await promptNow(), s2 = await P.stepNow();
      await P.tap('KeyE');
      const again = await P.until((e, room) => e.lit.includes(room), r.room, 12 * m, s2);
      r.again = { prompt, lit: !!again, t: again?.t ?? null, sound: again ? (await P.heard('light on', s2, again.step + 1)).find((q) => q.room === r.room) ?? null : null };
    }
    const end = await P.last();
    note.endedAt = end.t; note.over = end.over; note.result = end.result;
    note.creaturesAwake = end.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, mode: c.mode, room: c.room, far: c.far }));
    // what cut a round short, if anything did: the night ending, or the lights put out by something other than the hold
    const rec = await P.G(() => window.__hand.steps.filter((e) => e.over || e.effects.dark || e.sounds['light put out']).map((e) => ({ t: e.t, over: e.over, dark: e.effects.dark, putOut: e.sounds['light put out'] ?? null })).slice(0, 3));
    note.cut = rec;
    errors.push(...P.errors); await P.close();
    nightsRun.push(note); say('night done', JSON.stringify(note).slice(0, 400));
    return note;
  }

  const good = (r) => {
    const ok = {
      lights: !!r.on && r.on.sound?.room === r.room,
      goesDark: !!r.off && Math.abs(r.off.heldSeconds - HOLD) <= DT && r.off.sound?.room === r.room,
      staysDark: !!r.dead && !r.dead.tooLate && r.dead.lit === false && r.dead.sound?.room === r.room && r.dead.sound?.why === 'resting' && !!r.cool && r.cool.stepsLitWhileResting === 0,
      lightsAgain: !!r.cool && Math.abs(r.cool.cooledSeconds - COOL) <= DT && !!r.again?.lit,
    };
    return ok;
  };
  const cutShort = (r, note) => note.cut.length > 0 && !Object.values(good(r)).every(Boolean);

  // the nights: one switch of every room; then the corridor's second switch; then its third
  const rooms = new Map(), batches = [[]];
  map.switches.forEach((s, i) => { const k = rooms.get(s.room) ?? 0; rooms.set(s.room, k + 1); (batches[k] ??= []).push(i); });
  const res = [], tries = [], why = [];
  for (const batch of batches) {
    let list = batch.filter((i) => !opt.who || opt.who.split(',').includes(`S${i + 1}`));
    for (let k = 0; k < 3 && list.length; k++) {
      const note = await night(list, 2 ** k, res);
      for (const i of list) { tries[i] = k + 1; if (cutShort(res[i], note)) why[i] = note.cut[0]; }
      list = list.filter((i) => !Object.values(good(res[i])).every(Boolean));
    }
  }
  // ---- the picture: does the player see the room light up? ----
  // Drawn as a player gets it (the full look), stood at each switch: one picture before E and one after the state says lit.
  // The measure is mine, not the kit's: the whole view's mean brightness rises by 10 of 255 or more and a quarter of the view
  // or more changes by more than 12 of 255.
  const pic = [];
  if (!opt.noviews) {
    let P = await openPage(ctx, seed, 'full'); await P.start();
    let T = await P.things();
    for (let i = 0; i < map.switches.length; i++) {
      if (opt.who && !opt.who.split(',').includes(`S${i + 1}`)) continue;
      const s = T.switches.find((q) => q.i === i) ?? T.switches[i];
      for (let k = 0; k < 3 && !pic[i]?.after; k++) {
        const n = await P.last();
        // a new night unless no room's light is on: the picture before E is then the dark the player stands in
        if (n.over || n.effects.dark || n.lit.length > 0 || n.resting.includes(s.room) || n.t > 20 || k > 0) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, 'full'); await P.start(); T = await P.things(); }
        const s0 = await P.stepNow();
        await P.put(s.node[0], s.node[1], s.x, s.z);
        await P.screenIs(() => /light on/.test(window.__game.screen().prompt), null, 8);
        const v = (pic[i] = { nightAt: (await P.last()).t, goes: k + 1, before: { png: await P.png(`switch-${i + 1}-dark`), prompt: (await P.screen()).prompt } });
        await P.tap('KeyE');
        const on = await P.until((e, room) => e.lit.includes(room), s.room, 16, s0);
        if (!on) continue;
        await P.settle(() => true, null, 2);
        const png = await P.png(`switch-${i + 1}-lit`), e = await P.last();
        if (e.over || !e.lit.includes(s.room)) { v.brokenOff = { nightAt: e.t, over: e.over, lit: e.lit.includes(s.room) }; continue; }
        v.after = { png, prompt: (await P.screen()).prompt };
      }
      const v = pic[i];
      if (v?.after) {
        const whole = { view: [0, 0, 1, 1] };
        const a = (await read(ctx, v.before.png, whole)).parts.view, b = (await read(ctx, v.after.png, whole)).parts.view;
        v.before = { prompt: v.before.prompt, mean: a.mean, shareBrighterThan16: a.notBlack };
        v.after = { prompt: v.after.prompt, mean: b.mean, shareBrighterThan16: b.notBlack };
        v.shareChanged = changed(a.thumb, b.thumb);
        v.seen = b.mean - a.mean >= 10 && v.shareChanged >= 0.25;
      } else if (v) { delete v.before.png; v.seen = false; }
      say(`S${i + 1}`, 'picture', JSON.stringify(v).slice(0, 300));
    }
    errors.push(...P.errors); await P.close();
  }

  map.switches.forEach((s, i) => {
    if (opt.who && !opt.who.split(',').includes(`S${i + 1}`)) return;
    const r = res[i], ok = { ...good(r), ...(opt.noviews ? {} : { seenInThePicture: !!pic[i]?.seen }) }, pass = Object.values(ok).every(Boolean);
    line(`S${i + 1}`, `switch ${i + 1}, ${roomName(s.room)}: E lights the room, in the state, in the step's list of sounds and in the picture; it goes dark after ${HOLD} s; it cannot be lit again until it has cooled ${COOL} s`, pass, {
      ok, switchAt: r.switchAt, prompt: r.prompt, litAt: r.on?.t ?? null, soundOn: r.on?.sound ?? null,
      heldSeconds: r.off?.heldSeconds ?? null, wantedHold: HOLD, soundDark: r.off?.sound ?? null,
      pressedWhileResting: r.dead ? { secondsOfRestLeft: r.restLeftWhenPressed, prompt: r.dead.prompt, sound: r.dead.sound, lit: r.dead.lit, tooLate: r.dead.tooLate } : null,
      cooledSeconds: r.cool?.cooledSeconds ?? null, wantedCool: COOL, stepsLitWhileResting: r.cool?.stepsLitWhileResting ?? null,
      litAgain: r.again ? { prompt: r.again.prompt, lit: r.again.lit, t: r.again.t } : null,
      picture: opt.noviews ? 'NOT TESTED in this run (--noviews)' : (pic[i] ?? null),
      seed, tries: tries[i], ...(tries[i] > 1 ? { slow: pass ? 'passed in a later night with longer waits: a slow machine or a cut round, not a fault' : 'failed three nights with the waits doubled each time: not a slow machine' } : {}), ...(why[i] ? { roundCutShortBy: why[i] } : {}),
    });
  });
  line('errors', 'no page errors in the nights of the switches', errors.length === 0, { errors: errors.slice(0, 5), nights: nightsRun.length });
  return { lines: L.lines, run: { seed, look, measure: { seenInThePicture: 'mine, not the kit\'s: stood at the switch, the whole view\'s mean brightness rises by 10 of 255 or more from the picture before E to the picture after, and a quarter of the view or more changes by more than 12 of 255' }, firstFaultSaid: { code: pick[0], at: faultAt }, nights: nightsRun } };
}
