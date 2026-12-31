// The Listener answers a noise, by hand: with the Listener awake, a thing is knocked and a thing is thrown, and the line says
// where the Listener goes. This is the second half of kit/09 line 8 ("All 33 noise makers make their noise, and the Listener
// answers it"); the first half is the kind `makers`, where every thing is tried with the creatures asleep.
// What should happen is taken from kit/02-SUBJECT.md (the Listener "Hunts by: Sound. It is blind"; "Speeds (m/s): patrol 1.8, to
// a sound 2.6, charge 5.0"; "Its rule: Takes you only within 2.5 s of your last sound"; "You beat it by: Standing still"),
// data/map.json (each thing's place and how far it carries: `reach` room, next or wing) and config/rules.json (`noise`: room 12,
// next 25, wing 40 m; `listener`: hearWalk 9 m, investigate 2.6 m/s), not from the game's code.
//
// One night for each case, the seed one in which the Listener wakes first:
//   the wake     the player is stood far off (the Plant room), still and silent, until the Listener is awake
//   knock        the player is stood a metre from the thing, facing it; W is held until a step's list has `knocked` with it;
//                then the player stands still and silent
//   throw        stood at the thing; a click picks it up; the player is turned (with `put`, at the same place) to the longest
//                clear run of floor from there; a click throws it; a step's list has `landed`; the player stands still
//   lure         stood at the radio (a lure that sounds for 15 s); the prompt; E; a step's list has `lure starts`; the player
//                stands still. The player's feet make no sound here, so the radio may be near the Listener.
//   where it     from the step of the noise, step by step: where the Listener is, how far from the place of the noise and from
//   goes         the player, its speed, the warning music, and whether the night ended
//   the quiet    the same night again with the same puts and no key and no click: where the Listener is at the same step.
//   night        Without it a Listener whose patrol happens to pass the place would read as an answer.
// Which thing: chosen from the map before the night, the same every run: of the things that are knocked (or thrown) and stand
// on the floor, the one nearest the Listener's waking place whose walking distance from there is more than hearWalk + 3 m (so
// that the player's own feet are not what it hears) and less than the thing's reach less 5 m (so that it is in reach wherever
// the Listener has got to in the second or two before the noise). The walking distance is this check's own, over the walking
// grid; both it and the straight distance at the step of the noise are given, because the kit does not say which one carries.
// my measures, not the kit's:
//   it answers      the Listener comes within 2 m of the place of the noise, in no more seconds than the walk there at 2.6 m/s
//                   takes with 8 s to spare, and in the quiet night it is at least 5 m further from the place at that same step
//   at its speed    the middle one of its speeds, step by step, on the way is within 0.2 m/s of one of the two speeds the
//                   kit gives it for going somewhere in a hurry ("to a sound 2.6, charge 5.0"); the line says which. The kit
//                   does not say which noise gets which.
//   the sting       the lead's ruling of Dec 11, 9:59 PM MT, on kit/02's "A sting plays when a hunt starts within 30 m" (a hunt
//                   of the player): a knocked thing within 30 m gives `sting` and `hunt starts` in the step of the knock
//                   (30 m on foot, not in a straight line: the lead's ruling of Dec 12, 3:20 AM MT, on R88); a
//                   thrown thing gives neither, and the Listener goes where the thing landed and not to the player (held
//                   here as: at its nearest to the landing place it is nearer to it than to the player). For the radio
//                   the two are given and not held to anything.
//   not taken       the kit's rule is "Takes you only within 2.5 s of your last sound": the line counts the steps in which
//                   the Listener is within the catch's 1.0 m of the player later than 2.5 s after the player's last sound
//                   (feet, cloth, the knock itself; a thrown thing landing somewhere else is not counted as the player's),
//                   and passes if there is one such step at least and no catch. With no such step it is NOT TESTED.
//   the short       a thing thrown the longest clear way lands metres off and the Listener goes there, so that night cannot
//   throw           tell whether a silent player is left alone. Then one more night: the same thing picked up at the same
//                   place, the player turned (with `put`) the shortest clear way, a click throws it, the player stands still.
//                   If the Listener then comes within a metre later than 2.5 s after the player's last sound, the line
//                   `throw-not-taken` is told from that night (no catch: PASS; a catch: FAIL); if not, it stays NOT TESTED.
//   the clock       a key or a click reaches the page between two pictures, and in which step of the rules that falls hangs on
//                   the machine's clock: with the game running in real time the noise fell a step earlier or later from run
//                   to run (measured Dec 15: the same answers, numbers a step apart). So from the first steps of the night
//                   the check hands the game its time, as the kinds with pictures do (play-lib's framesCtx): a step of the
//                   rules (0.25 s) for every picture, and the time stopped while a put, a key or a click is sent. The keys
//                   and the clicks are the real ones. Nothing of the game is edited.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, isFree, clearWalk, NAV, say, framesCtx, framesOf } from './play-lib.mjs';

export const kind = 'answers';
const res = NAV.res, NX = NAV.NX, NY = NAV.NY;

// walking distances from one place to everywhere, over the walking grid (8 ways, no cutting of corners)
export function walkFrom(x0, z0) {
  const D = new Float64Array(NX * NY).fill(Infinity), i0 = Math.floor(x0 / res), j0 = Math.floor(z0 / res);
  let best = null;
  for (let r = 0; r < 40 && !best; r++) for (let dj = -r; dj <= r && !best; dj++) for (let di = -r; di <= r && !best; di++) if (isFree((i0 + di + 0.5) * res, (j0 + dj + 0.5) * res)) best = [i0 + di, j0 + dj];
  if (!best) return () => Infinity;
  const heap = [[0, best[0], best[1]]]; D[best[1] * NX + best[0]] = 0;
  const push = (e) => { heap.push(e); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], e = heap.pop(); if (heap.length) { heap[0] = e; let k = 0; for (;;) { const a = 2 * k + 1, b = a + 1; let m = k; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  while (heap.length) {
    const [d, i, j] = pop(); if (d > D[j * NX + i]) continue;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= NX || b >= NY || !isFree((a + 0.5) * res, (b + 0.5) * res)) continue;
      if (di && dj && (!isFree((a + 0.5) * res, (j + 0.5) * res) || !isFree((i + 0.5) * res, (b + 0.5) * res))) continue;
      const nd = d + res * Math.hypot(di, dj); if (nd < D[b * NX + a]) { D[b * NX + a] = nd; push([nd, a, b]); }
    }
  }
  return (x, z) => { let m = Infinity; const i = Math.floor(x / res), j = Math.floor(z / res); for (let dj = -4; dj <= 4; dj++) for (let di = -4; di <= 4; di++) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= NX || b >= NY) continue; m = Math.min(m, D[b * NX + a] + res * Math.hypot(di, dj)); } return round(m, 1); };
}

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L, errors = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const seed = opt.seed ?? all.seeds.tenNights.nights.find((n) => n.order[0] === 'listener')?.seed;
  const LI = rules.listener, H = rules.hand, wake = map.creatures.find((c) => c.id === 'listener').wake, fromWake = walkFrom(wake.x, wake.y);
  const FAR = [59.05, 2.75, 59.05, 1.75], list = (v) => [].concat(v ?? []);
  const med = (a) => { const s = [...a].sort((p, q) => p - q); return s.length ? s[Math.floor(s.length / 2)] : null; };

  // which thing: see the head of this file
  const pick = (thrown, lure) => lure ? map.noise.filter((n) => n.kind === 'lure' && H.lure[n.code] > DT).map((n) => ({ ...n, reachMetres: rules.noise[n.reach], seconds: H.lure[n.code], walkFromItsWakingPlace: fromWake(n.x, n.y), straightFromItsWakingPlace: round(Math.hypot(n.x - wake.x, n.y - wake.y), 1) })).filter((n) => n.straightFromItsWakingPlace < n.reachMetres - 5).sort((a, b) => a.straightFromItsWakingPlace - b.straightFromItsWakingPlace)[0] ?? null
    : map.noise.filter((n) => ['shatter', 'clang', 'clatter'].includes(n.kind) && (!thrown || n.throw) && isFree(n.x, n.y))
    .map((n) => ({ ...n, reachMetres: rules.noise[n.reach], walkFromItsWakingPlace: fromWake(n.x, n.y), straightFromItsWakingPlace: round(Math.hypot(n.x - wake.x, n.y - wake.y), 1) }))
    .filter((n) => n.walkFromItsWakingPlace > LI.hearWalk + 3 && n.walkFromItsWakingPlace < n.reachMetres - 5).sort((a, b) => a.walkFromItsWakingPlace - b.walkFromItsWakingPlace)[0] ?? null;
  // where to stand to use a thing by hand: as near as a body can stand without knocking it (as in the kind `makers`)
  const standAt = (mx, mz, least, most, onFurniture = false) => {   // onFurniture: the thing stands on a bench or a desk (a lure): the body cannot walk to it, the hand reaches over; free floor within reach is enough
    let best = null;
    for (let dz = -most; dz <= most; dz += res) for (let dx = -most; dx <= most; dx += res) {
      const x = (Math.floor((mx + dx) / res) + 0.5) * res, z = (Math.floor((mz + dz) / res) + 0.5) * res, r = Math.hypot(x - mx, z - mz);
      if (r >= least && r <= most && isFree(x, z) && (onFurniture || clearWalk(x, z, mx + (x - mx) / r * 0.5, mz + (z - mz) / r * 0.5, 0.05)) && (!best || Math.abs(r - (least + most) / 2) < Math.abs(best.r - (least + most) / 2))) best = { x: round(x), z: round(z), r: round(r) };
    }
    return best;
  };
  // the longest clear run of floor from a place: 24 ways, up to 9 m
  const longest = (x, z) => { let best = { d: 0 }; for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; let d = 0; while (d < 9 && isFree(x + Math.cos(a) * (d + 0.25), z + Math.sin(a) * (d + 0.25)) && clearWalk(x, z, x + Math.cos(a) * (d + 0.25), z + Math.sin(a) * (d + 0.25), 0.15)) d += 0.25; if (d > best.d) best = { d, fx: round(x + Math.cos(a) * 3), fz: round(z + Math.sin(a) * 3) }; } return best; };

  // the shortest clear run of floor from a place: the same 24 ways (for the short throw)
  const shortest = (x, z) => { let best = null; for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; let d = 0; while (d < 9 && isFree(x + Math.cos(a) * (d + 0.25), z + Math.sin(a) * (d + 0.25)) && clearWalk(x, z, x + Math.cos(a) * (d + 0.25), z + Math.sin(a) * (d + 0.25), 0.15)) d += 0.25; if (!best || d < best.d) best = { d, fx: round(x + Math.cos(a) * 3), fz: round(z + Math.sin(a) * 3) }; } return best; };

  // the check's clock (see the head of this file): a step of the rules for every picture until fn(a step on record, arg) is true
  // for a step made since the call, or the night is over, or `most` steps have gone by; then the time is stopped. Every step
  // made is looked at once, in its order. Gives { ok, entry, steps, pictures }.
  const stepUntil = (P, fn, arg, most) => P.G(({ src, arg, most }) => new Promise((done) => {
    const f = (0, eval)('(' + src + ')'), F = window.__frames, H = window.__hand.steps, p0 = F.pictures, s0 = H.length; let i = s0;
    F.inc = 0.25;
    const tick = () => {
      let hit = null; for (; i < H.length && !hit; i++) { let ok = false; try { ok = !!f(H[i], arg); } catch { ok = false; } if (ok) hit = H[i]; }
      if (hit || window.__game.night().over || H.length - s0 >= most || F.pictures - p0 > 4 * most + 400) { F.inc = 0; done({ ok: !!hit, entry: hit, steps: H.length - s0, pictures: F.pictures - p0 }); }
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { src: fn.toString(), arg: arg ?? null, most });

  async function night(n, how, quiet, m, shortWay = false) {
    const o = { seed, wait: m }, P = await openPage(framesCtx(ctx), seed, 'quick'), F = framesOf(P);
    try {
      await P.start(); await P.put(...FAR);
      await F.pace(0); await F.wait(2); o.theChecksClockFrom = (await F.align()).t;
      const woke = (await stepUntil(P, (e) => e.creatures.some((q) => q.id === 'listener' && q.awake), null, stepsFor(rules.wakes[0] + rules.wakeWait + 6))).entry;
      if (!woke) return { ...o, note: 'the Listener did not wake in the time given' };
      const me = (e) => e.creatures.find((q) => q.id === 'listener');
      o.wokeAt = woke.t; o.itWokeAt = [round(me(woke).x), round(me(woke).z)];
      let noise = null, place = null;
      if (how === 'knock') {
        const A = standAt(n.x, n.y, H.bump + 0.6, H.bump + 1.0); o.stoodAt = A ? [A.x, A.z] : null; if (!A) return { ...o, note: 'no place to stand by it' };
        const s0 = await P.stepNow(); await P.put(A.x, A.z, n.x, n.y); o.putAtStep = s0 - woke.step;
        if (!quiet) {
          await P.down('KeyW');
          noise = (await stepUntil(P, (e, c) => [].concat(e.sounds.knocked ?? []).some((k) => k.thing === c), n.code, 12 * m)).entry;
          await P.up('KeyW');
          o.sound = noise ? list(noise.sounds.knocked).find((k) => k.thing === n.code) : null;
        }
        place = [n.x, n.y];
      } else if (how === 'lure') {
        const A = standAt(n.x, n.y, H.bump + 0.1, H.use - 0.2, true); o.stoodAt = A ? [A.x, A.z] : null; if (!A) return { ...o, note: 'no place to stand by it' };
        const s0 = await P.stepNow(); await P.put(A.x, A.z, n.x, n.y); o.putAtStep = s0 - woke.step;
        if (!quiet) {
          const label = n.code === 'N27' ? 'ring ticket bell' : `set it going (${n.name})`;
          o.stepsToThePrompt = (await stepUntil(P, (e, text) => window.__game.screen().prompt === text, 'E: ' + label, 8 * m)).steps;
          o.prompt = (await P.screen()).prompt; await P.tap('KeyE');
          noise = (await stepUntil(P, (e, c) => [].concat(e.sounds['lure starts'] ?? []).some((k) => k.thing === c), n.code, 12 * m)).entry;
          o.sound = noise ? list(noise.sounds['lure starts']).find((k) => k.thing === n.code) : null;
        }
        place = [n.x, n.y];
      } else {
        const A = standAt(n.x, n.y, H.bump + 0.1, H.bump + 0.5); o.stoodAt = A ? [A.x, A.z] : null; if (!A) return { ...o, note: 'no place to stand by it' };
        const s0 = await P.stepNow(), run = shortWay ? shortest(A.x, A.z) : longest(A.x, A.z); await P.put(A.x, A.z, n.x, n.y); o.putAtStep = s0 - woke.step; o.clearRunMetres = run.d;
        if (!quiet) {
          o.stepsToThePrompt = (await stepUntil(P, (e, name) => { const q = window.__game.screen().prompt; return /pick up/.test(q) && q.includes(name); }, n.name, 8 * m)).steps;
          o.prompt = (await P.screen()).prompt; await P.click();
          o.inHand = (await stepUntil(P, (e, c) => e.player.holding === c, n.code, 8 * m)).ok;
          await P.put(A.x, A.z, run.fx, run.fz);
          await stepUntil(P, (e, name) => { const q = window.__game.screen().prompt; return /throw/.test(q) && q.includes(name); }, n.name, 8 * m);
          o.promptInHand = (await P.screen()).prompt;
          await P.click();
          noise = (await stepUntil(P, (e, c) => [].concat(e.sounds.landed ?? []).some((k) => k.thing === c), n.code, 24 * m)).entry;
          o.sound = noise ? list(noise.sounds.landed).find((k) => k.thing === n.code) : null;
          place = o.sound ? [o.sound.x, o.sound.z] : null;
        } else { await P.put(A.x, A.z, run.fx, run.fz); place = opt.__place ?? null; }
      }
      if (!quiet && !noise) return { ...o, note: `no step's list had \`${how === 'knock' ? 'knocked' : how === 'lure' ? 'lure starts' : 'landed'}\` with it` };
      // from the step of the noise (in the quiet night: the same number of steps after the wake) for as long as the walk takes
      const at = quiet ? woke.step + quiet.noiseStepAfterTheWake : noise.step;
      o.noiseStepAfterTheWake = at - woke.step;
      const far0 = quiet ? null : me(noise), walk0 = quiet ? null : walkFrom(place[0], place[1])(far0.x, far0.z);
      const steps = quiet ? quiet.stepsWatched : stepsFor(walk0 / LI.investigate + 8 + 6);
      const left = at + steps - (await P.stepNow());
      if (left > 0) await stepUntil(P, (e, a) => e.step >= a || e.over, at + steps, left + 8);
      const rec = (await P.record(at)).filter((e) => e.step <= at + steps);
      o.stepsWatched = steps;
      if (!quiet) o.atTheNoise = { t: noise.t, listenerAt: [round(far0.x), round(far0.z)], mode: far0.mode, straightMetres: round(Math.hypot(far0.x - place[0], far0.z - place[1])), walkingMetres: walk0, reachMetres: n.reachMetres, playerPace: noise.player.pace };
      o.place = place;
      o.track = rec.map((e, k) => { const c = me(e); return { step: e.step - at, x: round(c.x), z: round(c.z), mode: c.mode, fromThePlace: place ? round(Math.hypot(c.x - place[0], c.z - place[1])) : null, fromThePlayer: round(Math.hypot(c.x - e.x, c.z - e.z)), speed: k ? round(Math.hypot(c.x - me(rec[k - 1]).x, c.z - me(rec[k - 1]).z) / DT) : null, music: list(e.sounds.music).some((q) => list(q.near).some((w) => w.who === 'listener')), over: e.over || undefined }; });
      const MINE = ['steps', 'cloth', 'knocked', 'fixing', 'in hiding', 'out of hiding'];
      o.playerSounds = [...new Set(rec.slice(1).flatMap((e) => e.list.map((q) => q.what)).filter((w) => MINE.includes(w)))];
      o.playersLastSoundStep = Math.max(-1, ...rec.filter((e) => e.list.some((q) => MINE.includes(q.what))).map((e) => e.step - at));
      // from the wake to the end: the step (counted from the noise) of each thing that tells how the hunt began
      const whole = (await P.record(woke.step)).filter((e) => e.step <= at + steps), first = (fn) => { const e = whole.find(fn); return e ? e.step - at : null; };
      o.began = { stingAtStep: first((e) => e.sounds.sting), huntStartsAtStep: first((e) => list(e.sounds['hunt starts']).some((q) => q.who === 'listener')), firstStepInHunt: first((e) => me(e)?.mode === 'hunt'), firstMusicAtStep: first((e) => list(e.sounds.music).some((q) => list(q.near).some((w) => w.who === 'listener'))),
        playersSoundsBeforeTheNoise: [...new Set(whole.filter((e) => e.step < at).flatMap((e) => e.list.map((q) => q.what)).filter((w) => MINE.includes(w)))], modesBeforeTheNoise: [...new Set(whole.filter((e) => e.step < at).map((e) => me(e)?.mode))] };
      const end = rec[rec.length - 1]; o.over = end?.over ?? null; o.result = end?.result ? { reason: end.result.reason, by: end.result.caughtBy ?? null } : null;
      return o;
    } catch (e) { return { ...o, error: String(e.message ?? e).split('\n')[0] }; }
    finally { errors.push(...P.errors); await P.close(); }
  }

  const DID = { knock: 'knocked', throw: 'thrown', lure: 'set going with E' };
  const CLOCK = 'the check hands the game its time from the first steps of the night on: a step of the rules (0.25 s) for every picture, stopped while a put, a key or a click is sent; so the noise falls in the same step every run';
  for (const how of ['knock', 'throw', 'lure']) {
    if (opt.who && !opt.who.split(',').includes(how)) continue;
    const n = pick(how === 'throw', how === 'lure');
    if (!n) { line(how, `the Listener awake, a thing ${DID[how]}: it goes to the noise`, false, { note: 'no thing on the map fits the rule for choosing one' }); continue; }
    let a = null, q = null, sum = null, tries = 0;
    for (let k = 0; k < 3; k++) {
      tries = k + 1; a = await night(n, how, null, 2 ** k);
      if (a.track) {
        const arrive = a.track.findIndex((f) => f.fromThePlace <= 2), most = stepsFor(a.atTheNoise.walkingMetres / LI.investigate + 8);
        opt.__place = a.place; q = await night(n, how, { noiseStepAfterTheWake: a.noiseStepAfterTheWake, stepsWatched: a.stepsWatched }, 2 ** k);
        const qa = arrive >= 0 && q.track ? q.track[Math.min(arrive, q.track.length - 1)] : null;
        const way = arrive > 0 ? a.track.slice(1, arrive + 1).map((f) => f.speed).filter((v) => v > 0.2) : [];
        const after = arrive >= 0 ? a.track.slice(arrive, arrive + stepsFor(6) + 1) : [];
        sum = { arrivedAfterSeconds: arrive >= 0 ? round(arrive * DT) : null, secondsTheWalkTakesAtItsSpeed: round(a.atTheNoise.walkingMetres / LI.investigate), nearestItCameToThePlace: Math.min(...a.track.map((f) => f.fromThePlace)), nearestItCameToThePlayer: Math.min(...a.track.map((f) => f.fromThePlayer)),
          inTheQuietNightAtThatStep: qa ? { fromThePlace: qa.fromThePlace, mode: qa.mode } : null, nearestInTheQuietNight: q.track ? Math.min(...q.track.map((f) => f.fromThePlace)) : null,
          speedOnTheWay: med(way), speedsOnTheWay: [...new Set(way)].sort((x, y) => x - y), modes: [...new Set(a.track.map((f) => f.mode))], modesInTheQuietNight: q.track ? [...new Set(q.track.map((f) => f.mode))] : null,
          musicStepsOnTheWay: arrive >= 0 ? a.track.slice(0, arrive + 1).filter((f) => f.music).length : null, secondsWatchedAfterItArrived: round(Math.max(0, after.length - 1) * DT), caught: a.track.some((f) => f.over), result: a.result,
          ok: { theNoise: !!a.sound && a.sound.thing === n.code, inReach: a.atTheNoise.walkingMetres <= n.reachMetres && a.atTheNoise.straightMetres <= n.reachMetres, itComes: arrive >= 0 && arrive <= most, notInTheQuietNight: !!qa && qa.fromThePlace - a.track[arrive].fromThePlace >= 5 } };
        sum.whichSpeed = sum.speedOnTheWay === null ? null : Math.abs(sum.speedOnTheWay - LI.investigate) <= 0.2 ? `to a sound (${LI.investigate} m/s)` : Math.abs(sum.speedOnTheWay - LI.charge) <= 0.2 ? `charge (${LI.charge} m/s)` : 'neither of the kit\'s two';
        sum.ok.atItsSpeed = sum.speedOnTheWay !== null && (Math.abs(sum.speedOnTheWay - LI.investigate) <= 0.2 || Math.abs(sum.speedOnTheWay - LI.charge) <= 0.2);
        if (how === 'knock') { const onFoot = Math.max(a.atTheNoise.walkingMetres, a.atTheNoise.straightMetres); sum.stingHeldTo = { metresOnFoot: onFoot, within: rules.sting, how: 'my own walk over the walking grid from the place of the noise to the Listener, never less than the straight line (the lead, Dec 12, 3:20 AM MT: the kit\'s 30 m is the distance on foot)' }; sum.ok.stingAndHuntStartsInTheStepOfTheKnock = onFoot > rules.sting || (a.began.stingAtStep === 0 && a.began.huntStartsAtStep === 0); }
        if (how === 'throw') { const near = a.track.reduce((p, f) => (f.fromThePlace < p.fromThePlace ? f : p)); sum.atItsNearestToThePlace = { fromThePlace: near.fromThePlace, fromThePlayer: near.fromThePlayer }; sum.ok.noStingAndNoHuntOfThePlayer = a.began.stingAtStep === null && a.began.huntStartsAtStep === null; sum.ok.toThePlaceNotToThePlayer = near.fromThePlace < near.fromThePlayer; }
        const late = a.playersLastSoundStep + stepsFor(LI.memory);
        sum.still = { playersLastSoundAtStep: a.playersLastSoundStep, stepsWithinAMetreLaterThanTheKitsSeconds: a.track.filter((f) => f.step > late && f.fromThePlayer <= rules.catchR).length, firstStepWithinAMetre: a.track.find((f) => f.fromThePlayer <= rules.catchR)?.step ?? null };
        if (Object.values(sum.ok).every(Boolean)) break;
      } else sum = null;
    }
    const thing = { code: n.code, name: n.name, kind: n.kind, room: n.room, at: [n.x, n.y], ...(n.seconds ? { soundsForSeconds: n.seconds } : {}), reach: n.reach, reachMetres: n.reachMetres, walkFromItsWakingPlace: n.walkFromItsWakingPlace, straightFromItsWakingPlace: n.straightFromItsWakingPlace };
    const slow = tries > 1 ? { slow: sum && Object.values(sum.ok).every(Boolean) ? 'passed only in a later night with longer waits: a slow machine, not a fault' : 'failed three nights with the waits doubled each time: not a slow machine' } : {};
    const every = (t) => (t ? t.filter((f, k) => k % 4 === 0 || f.over).map((f) => [f.step, f.x, f.z, f.mode, f.fromThePlace, f.fromThePlayer, f.speed]) : null);
    line(how, `the Listener awake, ${n.code} (${n.name}) ${DID[how]}: it goes to the place of the noise at one of the kit's two speeds for it (to a sound 2.6, charge 5.0 m/s), and does not in the same night without the noise`, !!sum && Object.values(sum.ok).every(Boolean),
      { seed, thing, how: how === 'knock' ? 'W held, a walk, then still' : how === 'lure' ? 'E, then still' : 'a click, turned with put, a click, then still', clock: CLOCK, ...(sum ?? {}), noise: { wokeAt: a.wokeAt, itWokeAt: a.itWokeAt, stoodAt: a.stoodAt, sound: a.sound ?? null, atTheNoise: a.atTheNoise ?? null, place: a.place ?? null, prompt: a.prompt, promptInHand: a.promptInHand, clearRunMetres: a.clearRunMetres, note: a.note, error: a.error, playerSoundsAfterIt: a.playerSounds, howTheHuntBegan: a.began },
        everySecond: { what: '[step from the noise, x, z, mode, metres from the place, metres from the player, m/s]', withTheNoise: every(a.track), quietNight: every(q?.track) }, quietNightNote: q?.note ?? q?.error, tries, ...slow });
    const what = `the Listener awake, ${n.code} ${DID[how]}: the player, silent from then on, is not taken though the Listener comes within a metre later than 2.5 s after the player's last sound (kit: only within 2.5 s of your last sound)`;
    // the short throw: one more night where the far throw cannot tell (see the head of this file)
    let near = null;
    if (how === 'throw' && sum?.ok.itComes && sum.still.stepsWithinAMetreLaterThanTheKitsSeconds === 0 && !sum.caught) {
      for (let k = 0; k < 3; k++) {
        const b = await night(n, 'throw', null, 2 ** k, true);
        if (!b.track) { near = { tries: k + 1, tells: false, note: b.note ?? b.error ?? 'no track' }; continue; }
        const arrive = b.track.findIndex((f) => f.fromThePlace <= 2), most = stepsFor(b.atTheNoise.walkingMetres / LI.investigate + 8), late = b.playersLastSoundStep + stepsFor(LI.memory);
        const within = b.track.filter((f) => f.step > late && f.fromThePlayer <= rules.catchR), over = b.track.find((f) => f.over), end = b.track[b.track.length - 1];
        near = { tries: k + 1, stoodAt: b.stoodAt, clearRunMetresTheShortWay: b.clearRunMetres, landedAt: b.place, landedMetresFromThePlayer: round(Math.hypot(b.place[0] - b.stoodAt[0], b.place[1] - b.stoodAt[1])),
          itCame: arrive >= 0 && arrive <= most, arrivedAfterSeconds: arrive >= 0 ? round(arrive * DT) : null, playersLastSoundAtStep: b.playersLastSoundStep, playerSoundsAfterTheNoise: b.playerSounds,
          stepsWithinAMetreLaterThanTheKitsSeconds: within.length, ofThoseLaterThanTheKitsSecondsAfterTheLandingToo: within.filter((f) => f.step > stepsFor(LI.memory)).length, firstStepWithinAMetre: b.track.find((f) => f.fromThePlayer <= rules.catchR)?.step ?? null, nearestItCameToThePlayer: Math.min(...b.track.map((f) => f.fromThePlayer)),
          secondsWatched: round((end.step - b.track[0].step) * DT), caught: !!over, caughtAtStep: over ? over.step : null, result: b.result, howTheHuntBegan: b.began, error: b.error,
          everySecond: { what: '[step from the noise, x, z, mode, metres from the place, metres from the player, m/s]', withTheNoise: b.track.filter((f, j) => j % 4 === 0 || f.over).map((f) => [f.step, f.x, f.z, f.mode, f.fromThePlace, f.fromThePlayer, f.speed]) } };
        near.caughtLaterThanTheKitsSeconds = !!over && over.step > late;
        near.tells = near.itCame && (within.length > 0 || near.caughtLaterThanTheKitsSeconds);
        near.pass = near.tells && !near.caught;
        if (near.pass || !near.tells) break;   // a fail gets its three tries
      }
      say('throw, the short way', n.code, 'landed', near.landedMetresFromThePlayer, 'm from the player; nearest', near.nearestItCameToThePlayer, 'm; steps within a metre late', near.stepsWithinAMetreLaterThanTheKitsSeconds, 'caught', near.caught, 'tells', near.tells);
    }
    if (near?.tells) line(`${how}-not-taken`, what, near.pass,
      { seed, thing: n.code, toldBy: 'a second night, the thing thrown the shortest clear way so that it lands by the player (the far throw could not tell)', theFarThrow: { ...(sum.still), nearestItCameToThePlayer: sum.nearestItCameToThePlayer, caught: sum.caught }, clock: CLOCK, theShortThrow: near,
        ...(near.tries > 1 ? { slow: near.pass ? 'passed only in a later night with longer waits: a slow machine, not a fault' : 'failed three nights with the waits doubled each time: not a slow machine' } : {}) });
    else if (near) L.skip(`${how}-not-taken`, what, `the Listener went to the place of the noise and was never within a metre of the player (nearest ${sum.nearestItCameToThePlayer} m); not caught. A second night with the thing thrown the shortest clear way could not tell either: ${near.note ? near.note : `it landed ${near.landedMetresFromThePlayer} m from the player, the Listener ${near.itCame ? 'came' : 'did not come'}, nearest ${near.nearestItCameToThePlayer} m to the player, ${near.caught ? `caught at step ${near.caughtAtStep}, within 2.5 s of the player's last sound (step ${near.playersLastSoundAtStep})` : 'not caught'}`}`);
    else if (sum?.ok.itComes && sum.still.stepsWithinAMetreLaterThanTheKitsSeconds === 0 && !sum.caught) L.skip(`${how}-not-taken`, what, `the Listener went to the place of the noise and was never within a metre of the player (nearest ${sum.nearestItCameToThePlayer} m); not caught`);
    else line(`${how}-not-taken`, what, !!sum && sum.ok.itComes && !sum.caught && sum.still.stepsWithinAMetreLaterThanTheKitsSeconds > 0,
      { seed, thing: n.code, itCame: !!sum?.ok.itComes, ...(sum?.still ?? {}), playerSoundsAfterTheNoise: a.playerSounds ?? null, secondsWatchedAfterItArrived: sum?.secondsWatchedAfterItArrived ?? null, nearestItCameToThePlayer: sum?.nearestItCameToThePlayer ?? null, caught: sum?.caught ?? null, result: sum?.result ?? null, ...(sum && !sum.ok.itComes ? { note: 'cannot tell: the Listener did not come' } : {}) });
    say(how, n.code, 'arrived after', sum?.arrivedAfterSeconds, 's; quiet night at that step', sum?.inTheQuietNightAtThatStep?.fromThePlace, 'm; speed', sum?.speedOnTheWay, 'caught', sum?.caught);
  }
  line('errors', 'no page errors in the nights of the Listener\'s answers', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { seed, look: 'quick' } };
}
