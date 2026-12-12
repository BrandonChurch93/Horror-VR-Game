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
//   not black        a twentieth of the view or more is brighter than 16 of 255 with the room dark, as a player hiding gets it
//                    (my measure; the kit gives none: a spot seen out of through a gap shows little, so the bar is low; the
//                    share is given for the dark room and for the lit one)
//   shows the room   a twentieth of the view or more changes by more than 12 of 255 when the room's light comes on
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, read, changed, say } from './play-lib.mjs';

export const kind = 'hides';
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const LIST = all.things.hides.things, ENTER = rules.player.hideEnter, EXIT = rules.player.hideExit;
  const pair = all.seeds.hidingSpots.seeds ?? all.seeds.hidingSpots.fewest ?? [8, 16];
  const seeds = opt.seed !== undefined ? [opt.seed] : pair;
  const errors = [], nights = [];
  const res = Object.fromEntries(LIST.map((h) => [h.code, { open: null, shut: null, view: null }]));

  // ---- pass 1 ----
  async function mechanics(seed, m, codes) {
    let P = await openPage(ctx, seed, opt.look ?? 'quick'); await P.start();
    const T = await P.things(), n0 = await P.night(), shut = n0.hides.shut;
    const note = { seed, look: P.look, shut, wait: m, restarts: 0 };
    for (const h of LIST) {
      if (codes && !codes.includes(h.code)) continue;
      const g = T.hides.find((q) => q.code === h.code), isShut = shut.includes(h.code);
      if ((await P.last()).over) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, opt.look ?? 'quick'); await P.start(); note.restarts++; }
      const s0 = await P.stepNow();
      const put = await P.put(g.node[0], g.node[1], g.x, g.z);
      await P.screenIs(() => window.__game.screen().prompt.length > 0, null, 8 * m);
      const prompt = (await P.screen()).prompt;
      await P.tap('KeyE');
      if (isShut) {
        await P.steps(stepsFor(ENTER) + 2 * m);
        const rec = await P.record(s0), said = [...new Set(rec.map((e) => e.said).filter(Boolean))];
        const hidden = rec.some((e) => e.player.hidden || e.player.gettingIn);
        const a = await P.last();
        await P.down('KeyS'); const walked = await P.until((e) => e.player.pace !== 'still', null, 8 * m); await P.up('KeyS');
        const b = await P.last();
        res[h.code].shut = { seed, put, prompt, said, hiddenOrGettingIn: hidden, walksAway: !!walked, moved: round(Math.hypot(b.x - a.x, b.z - a.z)), wait: m };
      } else {
        const inn = await P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, h.code, stepsFor(ENTER) + 8 * m, s0);
        const rec = await P.record(s0), g0 = rec.find((e) => e.player.gettingIn), snd = rec.find((e) => e.sounds['in hiding']);
        const r = { seed, put, prompt, wait: m, hidden: !!inn, enterSeconds: inn && g0 ? round((inn.step - g0.step) * DT) : null, enterWanted: ENTER, sound: snd ? [].concat(snd.sounds['in hiding'])[0] : null, soundAt: snd ? round(snd.t - (g0?.t ?? snd.t)) : null, eyeInside: inn?.eye ?? null, promptInside: null };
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
        r.over = (await P.last()).over;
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

  // ---- pass 2: the view from inside, drawn as a player gets it ----
  if (!opt.noviews) {
    const todo = new Set(LIST.map((h) => h.code));
    for (const seed of seeds) {
      let P = await openPage(ctx, seed, 'full'); await P.start();
      const T = await P.things(), shut = (await P.night()).hides.shut, note = { seed, look: 'full', views: [], restarts: 0 };
      for (const h of LIST) {
        if (!todo.has(h.code) || shut.includes(h.code)) continue;
        todo.delete(h.code);
        const g = T.hides.find((q) => q.code === h.code), sw = T.switches.find((s) => s.room === h.room), v = { seed };
        const getIn = async () => { const s0 = await P.stepNow(); await P.put(g.node[0], g.node[1], g.x, g.z); await P.tap('KeyE'); return P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, h.code, stepsFor(ENTER) + 16, s0); };
        const getOut = async () => { await P.tap('KeyE'); return P.until((e) => !e.player.hidden && !e.player.gettingOut, null, stepsFor(EXIT) + 16); };
        for (let k = 0; k < 2 && !v.lit; k++) {
          const n = await P.last();
          if (n.over || n.lit.includes(h.room) || n.resting.includes(h.room) || k > 0) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, 'full'); await P.start(); note.restarts++; }
          const a = await getIn(); if (!a) continue;
          const pngDark = await P.png(`hide-${h.code}-dark`), sa = await P.last();
          v.dark = { png: pngDark, t: sa.t, flashlight: sa.player.flashlight, eye: sa.eye };
          if (!(await getOut())) continue;
          const s0 = await P.stepNow();
          await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.tap('KeyE');
          const on = await P.until((e, room) => e.lit.includes(room), h.room, 16, s0);
          const b = await getIn(); if (!b) continue;
          const pngLit = await P.png(`hide-${h.code}-lit`), sb = await P.last();
          v.lit = { png: pngLit, t: sb.t, roomLit: !!on && sb.lit.includes(h.room) };
          await getOut();
        }
        res[h.code].view = v; note.views.push(h.code); say(h.code, 'view', !!v.dark, !!v.lit);
      }
      errors.push(...P.errors); await P.close(); nights.push(note);
    }
    for (const h of LIST) {
      const v = res[h.code].view; if (!v) continue;
      const whole = { view: [0, 0, 1, 1] };
      if (v.dark) { const r = (await read(ctx, v.dark.png, whole)).parts.view; v.dark = { ...v.dark, png: undefined, mean: r.mean, shareBrighterThan16: r.notBlack, p95: r.p95, thumb: r.thumb }; }
      if (v.lit) { const r = (await read(ctx, v.lit.png, whole)).parts.view; v.lit = { ...v.lit, png: undefined, mean: r.mean, shareBrighterThan16: r.notBlack, p95: r.p95, thumb: r.thumb }; }
      v.shareChangedByTheRoomLight = v.dark && v.lit ? changed(v.dark.thumb, v.lit.thumb) : null;
      if (v.dark) delete v.dark.thumb; if (v.lit) delete v.lit.thumb;
    }
  }

  // ---- the lines ----
  for (const h of LIST) {
    const r = res[h.code], v = r.view;
    const ok = {
      getsIn: !!r.open && r.open.hidden && r.open.enterSeconds !== null && r.open.enterSeconds <= ENTER + DT,
      sound: !!r.open && r.open.sound?.spot === h.code && !!r.open.sound?.noisy === (h.entry === 'noisy'),
      getsOut: !!r.open && !!r.open.out && r.open.exitSeconds !== null && r.open.exitSeconds <= EXIT + DT && !!r.open.walksAway,
      ...(opt.noviews ? {} : { notBlack: !!v && (v.dark?.shareBrighterThan16 ?? 0) >= 0.05, showsTheRoom: !!v && v.lit?.roomLit === true && v.shareChangedByTheRoomLight >= 0.05 }),
      shutNeverTraps: shutOk(h),
    };
    const pass = Object.values(ok).every(Boolean);
    line(h.code, `${h.code}, ${h.name} (${h.kindName}, ${h.room}): E gets in within ${ENTER} s, and the step's list has its noise (${h.entry === 'noisy' ? 'a noisy spot' : 'a quiet spot'}); the view from inside is not black and shows the room; E gets out within ${EXIT} s; shut, it says so or does nothing and never traps`, pass, {
      ok, noise: { mapSays: h.entry === 'noisy' ? 'noisy' : 'quiet', listSays: r.open?.sound ?? null, heardAsFarAs: h.entry === 'noisy' ? `${rules.noise.hideEntry} m (config noise.hideEntry; STATED by the lead, the reach itself NOT TESTED here)` : `${rules.listener.hearSneak} m (config listener.hearSneak; STATED by the lead, the reach itself NOT TESTED here)` },
      open: r.open, view: v ?? (opt.noviews ? 'NOT TESTED in this run (--noviews)' : null),
      shut: r.shut ?? `not shut in seeds ${seeds.join(' and ')}${h.openEveryNight ? ': the map has it open every night' : ''}`,
      tries: tries[h.code], ...(tries[h.code] > 1 ? { slow: pass ? 'passed only with a longer wait: a slow machine, not a fault' : 'failed three times with the wait doubled each time: not a slow machine' } : {}),
    });
  }
  line('errors', 'no page errors in the nights of the hiding spots', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { seeds, nights, measure: { notBlack: 'mine, not the kit\'s: a twentieth of the view or more brighter than 16 of 255 with the room dark', showsTheRoom: 'mine, not the kit\'s: a twentieth of the view or more changes by more than 12 of 255 when the room light comes on' } } };
}
