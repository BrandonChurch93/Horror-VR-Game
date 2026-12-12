// Does a hiding spot hide the player? A player who gets into a spot before the first creature wakes, and stays in.
// Why this kind: in the lines of the hiding spots (tools/play-hides.mjs) the Statue three times ended the night while the
// player was inside a spot (seed 16: H12 at 37 s, H21 at 73.75 s and 74.25 s of the night). kit/09 line 6 says the spots "hide
// the player by the rules" and does not say what that is for each creature; kit/07 says "Hiding all night never wins".
// Brandon's words: "music starts to play when one of them is close and you know you have to hide somewhere".
// So what is wanted here is MINE, not the kit's, and the line says so: in the STAY seconds after the first creature wakes,
// a player who was inside before it woke and has not moved is not caught. What the creature did, the warning music and the
// second of the catch are in the line whatever the answer.
//   node tools/play.mjs --only hidden --nobuild [--who H12-light-off] [--tier quest]
import fs from 'node:fs';
import { openPage, makeLines, round, rules, DT, stepsFor, say } from './play-lib.mjs';

export const kind = 'hidden';
const STAY = 60;
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const WAKE = Math.min(...rules.wakes);
  const CASES = [
    { id: 'H12-light-on', seed: 16, spot: 'H12', light: true },
    { id: 'H12-light-off', seed: 16, spot: 'H12', light: false },
    { id: 'H21-light-off', seed: 16, spot: 'H21', light: false },
    { id: 'H23-light-off', seed: 8, spot: 'H23', light: false },
  ].filter((c) => !opt.who || opt.who.split(',').includes(c.id));
  const errors = [];
  for (const c of CASES) {
    const h = all.things.hides.things.find((q) => q.code === c.spot);
    const P = await openPage(ctx, opt.seed ?? c.seed, opt.look ?? 'quick'); await P.start();
    const T = await P.things(), g = T.hides.find((q) => q.code === c.spot);
    const s0 = await P.stepNow();
    await P.put(g.node[0], g.node[1], g.x, g.z);
    if (!c.light) { await P.tap('KeyF'); await P.until((e) => !e.player.flashlight, null, 8, s0); }
    await P.tap('KeyE');
    const inn = await P.until((e, code) => e.player.hidden === code && !e.player.gettingIn, c.spot, stepsFor(rules.player.hideEnter) + 16, s0);
    const end = inn ? await P.until((e, t) => e.over || e.t >= t, WAKE + STAY, stepsFor(WAKE + STAY) + 40, inn.step) : null;
    // the whole stay, read from the record of the steps: one entry every five seconds, and the steps things changed at
    const rec = inn ? await P.G(([a, code]) => window.__hand.steps.filter((e) => e.step >= a).map((e) => {
      const who = e.creatures.filter((q) => q.awake)[0] ?? null, cr = [].concat(e.sounds.creature ?? [])[0] ?? null, near = [].concat(e.sounds.music ?? [])[0]?.near ?? [];
      return { t: e.t, hidden: e.player.hidden === code, flashlight: e.player.flashlight, pace: e.player.pace, over: e.over, who: who?.id ?? cr?.who ?? null, mode: who?.mode ?? cr?.mode ?? null, room: who?.room ?? null, far: cr?.far ?? who?.far ?? null, music: near.length > 0, sting: !!e.sounds.sting, huntStarts: !!e.sounds['hunt starts'] };
    }), [inn.step, c.spot]) : [];
    const last = await P.last();
    const firstOf = (fn) => rec.find(fn)?.t ?? null;
    const everyFive = rec.filter((e, i) => i === rec.length - 1 || (e.t * 4) % 20 === 0).map((e) => ({ t: e.t, mode: e.mode, room: e.room, far: e.far === null ? null : round(e.far, 1), music: e.music }));
    const m = {
      mine: 'what is wanted is mine, not the kit\'s: the kit says the spots "hide the player by the rules" and does not give the rule',
      seed: opt.seed ?? c.seed, spot: `${h.code} ${h.name} (${h.kindName}, ${h.room})`, flashlight: c.light ? 'on' : 'off',
      inAt: inn?.t ?? null, firstWake: WAKE, stayedUntil: last.t, alwaysHidden: rec.length > 0 && rec.every((e) => e.hidden || e.over), neverMoved: rec.every((e) => e.pace === 'still' || e.over),
      caught: last.over ? last.result : null, caughtAt: last.over ? last.t : null, secondsAfterTheWake: last.over ? round(last.t - WAKE) : null,
      musicFirstAt: firstOf((e) => e.music), stingAt: firstOf((e) => e.sting), huntStartsAt: firstOf((e) => e.huntStarts),
      secondsOfMusicBeforeTheCatch: last.over && firstOf((e) => e.music) !== null ? round(last.t - firstOf((e) => e.music)) : null,
      theCreature: everyFive,
    };
    say(c.id, JSON.stringify({ inAt: m.inAt, caught: m.caught?.caughtBy ?? null, at: m.caughtAt, music: m.musicFirstAt, hunt: m.huntStartsAt }));
    line(c.id, `${h.code} ${h.name}, seed ${m.seed}, flashlight ${m.flashlight}: a player inside since before the first creature woke, who does not move, is not caught in the ${STAY} s after it wakes (what is wanted is mine, not the kit's)`, !!inn && !last.over, m);
    errors.push(...P.errors); await P.close();
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { stay: STAY, firstWake: WAKE } };
}
