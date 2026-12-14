// An extra kind, asked by the lead on Dec 11 (after `night-05` turned down the light the stand-ins give off themselves):
// can each of the three creatures still be seen with the flashlight off, in a dark room and in a lit one?
// Brandon's words this is held to: "I do not like the idea of your eyes, not being able to see an enemy."
// Each creature is looked at where the map has it at the start of its night, from six metres
// (a player's own view, flashlight off with F), in a seed in which it is the first to wake:
//   the Statue          stands on its plinth in the Sculpture court until it wakes. One picture with it there; one from the
//                       same place after it has walked out of the court (the player is stood far off with `put` meanwhile).
//   the Lamplighter,    wait in their crates, not drawn, until they wake. One picture before the wake (the room without the
//   the Listener        creature); one from the same place just after it has come out (for the wake itself the player is
//                       stood far off with `put`: the config's `wakeClear` keeps a creature in its crate while the player is near).
//                       For these two the creature's speeds are set to a centimetre a second with the game's test-only
//                       `window.__game.set`, so that it stands where it woke while the picture is taken. The Statue's night sets nothing.
// Each pair is taken with the room dark and again with the room's light switched on with E at its switch.
// What differs between the two pictures of a pair is the creature (and, for the Lamplighter, what its lamp lights). They are
// compared in squares of 4 pixels; a square that differs by more than 12 of 255 counts.
// My measure, not the kit's: seen = twelve squares or more differ (about 190 pixels of a 960 by 540 frame: less is a dot, not a
// figure), by 16 of 255 or more on average. The numbers are given whatever the answer; the pictures are kept in out/play/.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, differ, isFree, clearWalk, roomAt, stepsFor, say, SETTING, second, secondSaid, SECOND_WORDS } from './play-lib.mjs';

export const kind = 'standins';
const NAMES = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };

// a place to look from: in the creature's room, `far` metres from where the map has it, a clear straight line between
function viewPlace(c, far = 6) {
  let best = null;
  for (let k = 0; k < 72; k++) {
    for (const d of [far, far - 0.5, far + 0.5, far - 1, far - 1.5, far - 2]) {
      const a = k * Math.PI / 36, x = c.wake.x + Math.cos(a) * d, z = c.wake.y + Math.sin(a) * d;
      if (!isFree(x, z) || roomAt(x, z) !== c.wake.room) continue;
      // the line may end in the creature's own crate or plinth: clear up to a metre and a half short of it
      const ex = c.wake.x + Math.cos(a) * 1.5, ez = c.wake.y + Math.sin(a) * 1.5;
      if (!clearWalk(x, z, ex, ez, 0.05)) continue;
      if (!best || Math.abs(d - far) < Math.abs(best.d - far)) best = { x: round(x), z: round(z), d };
      break;
    }
  }
  return best;
}

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L, errors = [], nights = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  // a seed in which each wakes first (out/play.json, seeds.tenNights: the wake orders of seeds 0 to 9, found in Node)
  const firstOf = (id) => all.seeds.tenNights.nights.find((n) => n.order[0] === id)?.seed;
  const FAR = [59.05, 2.75, 59.05, 1.75];                                     // the Plant room: far from all three
  const SMALL = { width: 320, height: 180 };
  const seen = (d) => !!d && d.changed >= 12 && d.meanDifference >= 16;

  for (const c of map.creatures) {
    if (opt.who && opt.who !== c.id) continue;                                 // npm run play -- --only standins --who statue
    const seed = opt.seed ?? firstOf(c.id), place = viewPlace(c), res = {};
    for (const lit of [false, true]) {
      if (c.id === 'statue' && lit) continue;                                  // the Statue's four pictures come from one night
      const key = lit ? 'lit' : 'dark', o = (res[key] = { seed, stoodAt: place ? [place.x, place.z] : null, metresOff: place?.d ?? null });
      if (place == null || seed == null) { o.note = 'no place to look from, or no seed'; continue; }
      const P = await openPage(ctx, seed, 'full', c.id === 'statue' ? {} : { tune: 'hidden' });   // `set` needs the tuning panel made (it stays hidden); the Statue's night has none
      try {
        await P.start();
        const T = await P.things(), sw = T.switches.find((s) => s.room === c.wake.room);
        const name = (w) => `standin-${c.id}-${key}-${w}`, stand = () => P.put(place.x, place.z, c.wake.x, c.wake.y);
        const me = (n) => n.creatures.find((q) => q.id === c.id);
        const press = async () => { const s0 = await P.stepNow(); await P.put(sw.node[0], sw.node[1], sw.x, sw.z); await P.screenIs(() => /light on/.test(window.__game.screen().prompt), null, 8); await P.tap('KeyE'); return P.until((e, room) => e.lit.includes(room), c.wake.room, 16, s0); };
        const shot = async (w) => { await P.settle((s) => s.player.pace === 'still', null, 3, 40); const png = await P.png(name(w)), n = await P.now(); return { png, n }; };
        await P.tap('KeyF');
        o.flashlightOff = !!(await P.until((e) => e.player.flashlight === false, null, 12));
        if (c.id === 'statue') {
          // dark and lit with it there; then far off until it has left and the court's light has cooled; dark and lit without it
          await stand(); const a = await shot('there'); o.there = { t: a.n.t, at: [me(a.n).x, me(a.n).z], room: me(a.n).room, awake: me(a.n).awake, roomLit: a.n.lit.includes(c.wake.room), metresFromThePlayer: round(Math.hypot(me(a.n).x - place.x, me(a.n).z - place.z)) };
          const on = await press(); await stand(); const al = await shot('there-lit');
          const ol = (res.lit = { seed, stoodAt: [place.x, place.z], metresOff: place.d, flashlightOff: o.flashlightOff, there: { t: al.n.t, room: me(al.n).room, awake: me(al.n).awake, roomLit: !!on && al.n.lit.includes(c.wake.room) } });
          await P.put(...FAR);
          await P.page.setViewportSize(SMALL);
          const gone = await P.until((e, a) => e.creatures.some((q) => q.id === a.id && q.awake && q.room !== a.room) && !e.lit.includes(a.room) && !e.resting.includes(a.room), { id: c.id, room: c.wake.room }, stepsFor(rules.wakes[0] + rules.lights.hold + rules.lights.cool + 60), 0);
          await P.page.setViewportSize(P.size);
          if (gone && !(await P.last()).over) {
            await stand(); const b = await shot('gone'); o.gone = { t: b.n.t, room: me(b.n).room, awake: me(b.n).awake, roomLit: b.n.lit.includes(c.wake.room), over: b.n.over };
            o.differs = await differ(ctx, a.png, b.png, [0, 0, 1, 1]);
            const on2 = await press(); await stand(); const bl = await shot('gone-lit');
            ol.gone = { t: bl.n.t, room: me(bl.n).room, awake: me(bl.n).awake, roomLit: !!on2 && bl.n.lit.includes(c.wake.room), over: bl.n.over };
            ol.differs = await differ(ctx, al.png, bl.png, [0, 0, 1, 1]);
          } else o.note = ol.note = 'the Statue did not leave the court in the time given, or the night ended';
        } else {
          // the room without it (it is in its crate, not drawn); then, feet still, just after it has come out
          if (lit) { const n = await P.last(), at = rules.wakes[0] - 12; if (n.t < at) { await P.page.setViewportSize(SMALL); await P.steps(stepsFor(at - n.t)); await P.page.setViewportSize(P.size); } o.lightOn = !!(await press()); }
          await stand();
          const n0 = await P.last(), at = rules.wakes[0] - 5; if (n0.t < at) { await P.page.setViewportSize(SMALL); await P.steps(stepsFor(at - n0.t)); await P.page.setViewportSize(P.size); }
          const b = await shot('before'); const fx = (n) => ({ dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe }); o.before = { t: b.n.t, effects: fx(b.n), shownOnTheScreen: b.n.screen.creatures.find((q) => q.name === c.id)?.shown ?? null, awake: me(b.n).awake, roomLit: b.n.lit.includes(c.wake.room) };
          // config/rules.json: a creature does not wake while the player is within `wakeClear` metres of it (it waits up to
          // `wakeWait` seconds), so the player is stood far off for the wake itself and put back as soon as it has come out.
          // A woken creature is gone from the room, or on the player, before a picture can be taken on this machine (tried:
          // the Lamplighter caught the player two seconds after it woke, the Listener was in the corridor five seconds
          // after). So its speeds are set to a centimetre a second for this night with the game's test-only
          // `window.__game.set` (the lead allowed it for this): it stands where it woke. Nothing of how it is drawn is set.
          o.set = await P.G((paths) => paths.map((p) => { try { return [p, window.__game.set(p, 0.01)]; } catch (e) { return [p, 'error: ' + e.message]; } }),
            Object.keys(rules[c.id]).filter((k) => ['patrol', 'chase', 'investigate', 'charge', 'searchSpeed'].includes(k)).map((k) => `${c.id}.${k}`));
          await P.put(...FAR);
          await P.page.setViewportSize(SMALL);
          const woke = await P.until((e, id) => e.creatures.some((q) => q.id === id && q.awake), c.id, stepsFor(rules.wakes[0] - b.n.t + rules.wakeWait + 6), 0);
          await P.page.setViewportSize(P.size);
          if (woke) {
            o.wokeAt = woke.t;
            await stand();
            await P.steps(stepsFor(rules.stage.wakeStep) + 1);
            const a = await shot('there'); o.there = { t: a.n.t, at: [me(a.n).x, me(a.n).z], room: me(a.n).room, awake: me(a.n).awake, mode: me(a.n).mode, shownOnTheScreen: a.n.screen.creatures.find((q) => q.name === c.id)?.shown ?? null, drawnAt: a.n.screen.creatures.find((q) => q.name === c.id)?.at ?? null, roomLit: a.n.lit.includes(c.wake.room), metresFromThePlayer: round(Math.hypot(me(a.n).x - place.x, me(a.n).z - place.z)), over: a.n.over, phase: a.n.screen.phase, faultsBroken: a.n.faults.filter((f) => f.brokeAt >= 0).map((f) => f.code), effects: fx(a.n) };
            o.differs = await differ(ctx, b.png, a.png, [0, 0, 1, 1]);
          } else o.note = 'it did not wake in the time given';
        }
        say(SETTING, c.id, key, 'squares that differ', res[key].differs?.changed, 'mean', res[key].differs?.meanDifference, c.id === 'statue' ? `; lit ${res.lit?.differs?.changed} mean ${res.lit?.differs?.meanDifference}` : '');
      } finally { errors.push(...P.errors); await P.close(); nights.push({ seed, creature: c.id, room: key }); }
    }
    for (const key of ['dark', 'lit']) {
      const o = res[key], want = key === 'lit';
      const fair = !!o.differs && o.flashlightOff && (c.id === 'statue' ? o.there?.room === c.wake.room && o.gone?.room !== c.wake.room && o.there?.roomLit === want && o.gone?.roomLit === want && !o.gone?.over
        : o.before?.awake === false && o.there?.awake === true && o.there?.room === c.wake.room && o.set?.every((q) => q[1] === true) && o.before?.roomLit === want && o.there?.roomLit === want && !o.there?.over && JSON.stringify(o.before.effects) === JSON.stringify(o.there.effects));
      const best = o.differs;
      say(SETTING, c.id, key, secondSaid(best, fair));
      line(`${c.id}-${key}`, `extra, asked by the lead: ${NAMES[c.id]}, from ${o.metresOff ?? '?'} m, flashlight off, the room ${key}: it can be told from the room`, fair && seen(best), { ...o, fairPair: fair, ...(best ? { second: second(best, fair) } : {}),
        pictures: (c.id === 'statue' ? [`there${key === 'lit' ? '-lit' : ''}`, `gone${key === 'lit' ? '-lit' : ''}`].map((w) => `standin-statue-dark-${w}`) : ['before', 'there'].map((w) => `standin-${c.id}-${key}-${w}`)).map((f) => `out/play/${f}${SETTING === 'desktop' ? '' : '-' + SETTING}.png`) });
    }
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights, measure: 'mine, not the kit\'s: the two pictures of a pair are compared in squares of 4 pixels; a square counts when it differs by more than 12 of 255; seen means twelve squares or more, by 16 of 255 or more on average. ' + SECOND_WORDS } };
}
