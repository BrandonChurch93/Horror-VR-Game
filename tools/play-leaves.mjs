// Horror VR Game: hand-play check, kind `leaves`: a creature BEHIND A SHUT GLAZED LEAF of a fire door.
//
// The lead's ruling of Dec 14 (mails 237 and 238): "a stand-in behind a shut glazed leaf is in view and must be made out; when the
// leaves are on build, take a shut glazed leaf into your made-out rows." Brandon's words it is held to (kit/01-BRIEF.md): "I do not
// like the idea of your eyes, not being able to see an enemy."
//
// What should happen, from the kit and the config, not from the game's code: data/map.json's fault J10 (the fire panel, Lobby):
// "the corridor fire doors swing shut"; config/rules.json stage.leaf names the eight doors (D1 to D5, D10 to D12) and says a leaf
// "stops no body, no sight and no sound". So a creature the other side of a shut pair is in the player's view.
//
// How, with nothing changed in the night (no rules number is set):
//   1. A night whose first fault is J10 for a player who waits at the Plant room's breaker (found in Node, tools/play-seeds.mjs):
//      of the seeds under 400 the one in which it breaks soonest, so that everything below is over before the first creature
//      wakes (config/rules.json wakes[0]). Flashlight off with F. The check's clock: a step of the rules a picture to the break,
//      then on to a set instant 0.75 s after it (on by 0.25 s more, at most 8 times, until every leaf is shut). Every door has
//      an instant of its own, the same whichever doors are asked for with --who: the held instant and a quarter second (one
//      step of the rules) for each door before it on the map's list, 0.05 s into that step; the small steps in which the game
//      takes the player's and the creature's places (0.02 s and a sixtieth a pair) stay inside the same step of the rules.
//   2. Two nights. `corridor`: the player is put in the Service corridor 1.5 m in front of the door's line, on the door's middle,
//      facing it; the creature is stood in the room behind, 3 m and 6 m from the player, facing the player. `room`: the player
//      is put in the room 1.5 m from the line and the creature in the corridor 3 m from the player (the corridor is 3 m wide: it
//      holds no place at 6 m). The creature is stood behind the glass of ONE leaf, not behind the door's middle, where the two
//      leaves meet and their two stiles stand in front of it (MEASURED in the first trial, D3, Dec 14: on the middle line the
//      Statue gave 0 squares): the line from the player to the creature crosses the door's line 0.3 m east of the door's
//      middle (in the east leaf's glass), else 0.3 m west of it, else 0.25 m and 0.35 m east and west; the first of these that
//      is free floor with a clear walk from the player is taken (the walking grid lets a body's middle pass up to 0.35 to
//      0.4 m from the door's middle). Where the view holds none the line says so.
//   3. The picture as the player gets it, and the same instant with the creature left out of the drawing (its lights stay).
// The measure is mine, not the kit's, the one of the kind hidesee: the two pictures are compared in squares of 4 pixels by
// brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255; made out = twelve squares or more, by
// 16 of 255 or more on average. Beside it the second answer (the lead's ruling of Dec 14, 1:38 AM MT).
// A pair is fair when: the night is on and its time is the door's own instant, the player is not hidden and stands where it was put (within 0.05 m), the flashlight is
// off, the player's room and the creature's room are dark, the only fault broken is J10 and the state says the fire doors are
// shut, no fault's dark, haze or strobe is on, both leaves of this door are shown and stand at 0 degrees and are not pushed, the
// line from the player to the creature crosses the plane of the leaves 0.1 m or more from the door's middle and from a jamb, the
// creature is drawn where it was stood (within 0.05 m), not woken by the rules, and some part of it is left out in the second
// picture. PASS: fair and made out. FAIL: fair and not made out. Otherwise NOT TESTED, and why.
// Where a creature is not made out the same pair is taken once more with the leaves left out of the drawing (a thing a test
// can do and a player cannot): it tells whether the leaf hides the creature or the dark does. It is beside the line, never its answer.
// By the rule of the rough pass (the lead, Dec 12, 10:54 PM MT) the line at 3 m is the one to cure; the line at 6 m is recorded.
import fs from 'node:fs';
import { openPage, makeLines, round, map, rules, differ, clearWalk, isFree, roomAt, framesCtx, framesOf, second, secondSaid, SECOND_WORDS, say, SETTING } from './play-lib.mjs';
import { nightOf } from './play-seeds.mjs';

export const kind = 'leaves';
const WHOLE = [0, 0, 1, 1], BODY = 1 / 60, FRONT = 1.5, AFTER = 0.75, SLOT = 0.25, INTO = 0.05;
// where the line from the player to the creature crosses the door's line, as parts of a leaf's width from the door's middle (a leaf is half the opening): the middle of the east leaf first
const THROUGH = [0.43, -0.43, 0.36, -0.36, 0.5, -0.5];
const THEM = [
  { id: 'statue', name: 'the Statue', tag: '' },
  { id: 'lamp', name: 'the Lamplighter', tag: '-lamplighter' },
  { id: 'listener', name: 'the Listener', tag: '-listener' },
];
const LF = rules.stage?.leaf ?? null;
// RULED by the lead, Dec 15, 1:34 PM MT (mail 441, point 2; my way b): the rows of the far place behind D3 and D4 ask at 5.25 m,
// the farthest the place gives, and their words carry that true distance; the record says once why 6 m is not there. The rows
// keep their names (they end in 6m: the far place of the door); they stop being NOT TESTED when they are measured.
const FAR_OF = { D3: 5.25, D4: 5.25 };
const WHY_NOT_6 = 'Behind D3 and D4 the far place is asked at 5.25 m, not at 6 m (the lead, Dec 15, mail 441, point 2): by the map there is no place 6 m from the player behind the leaves of these two doors that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door\'s middle, tried); 5.25 m is the distance ruled, the farthest quarter of a metre the place gives (by the map a place at 5.35 m behind them is free floor too, one at 5.5 m is not). The rows of that far place keep their names, which end in 6m, and their words carry the true distance.';
const roomName = (id) => map.rooms.find((r) => r.id === id)?.name ?? id;

// In the page, picture by picture, with the check's clock at `inc` seconds a picture, until fn gives back something true.
const drive = (P, fn, arg, inc, most) => P.G(({ src, arg, inc, most }) => new Promise((done) => {
  const f = (0, eval)('(' + src + ')'), F = window.__frames; let n = 0; F.inc = inc;
  const tick = () => {
    n++; let r = null;
    try { r = f(window.__game.night(), arg, window.__hand, window.__game); } catch (e) { F.inc = 0; return done({ ok: false, error: String(e.message ?? e), pictures: n }); }
    if (r) { F.inc = 0; return done({ ok: true, pictures: n, got: r }); }
    if (n >= most) { F.inc = 0; return done({ ok: false, pictures: n }); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { src: fn.toString(), arg, inc, most });

// the places of one door, from the map alone. side 'corridor': the player in the corridor, the creature in the room; 'room': the other way
export function placesFor(d, side, far = 6) {
  const other = d.a === 'corridor' ? d.b : d.a;                                 // the room this door leads to
  const toRoom = map.rooms.find((r) => r.id === other).rects.some(([, y0, , y1]) => y1 <= d.y + 0.001 && y0 < d.y) ? -1 : 1;   // the room lies to the north (-1) or to the south (+1) of the wall's line
  const s = side === 'corridor' ? -toRoom : toRoom;                             // the player's side of the line
  const at = (x, off) => [x, d.y + off];
  // the player: on the door's middle 1.5 m from the line; in a room where that is not free floor, the nearest free place 0.2 or 0.4 m to a side
  const eye = [0, 0.2, -0.2, 0.4, -0.4].map((dx) => at(d.x + dx, s * FRONT)).find((p) => isFree(p[0], p[1])) ?? null;
  const out = [];
  if (eye) for (const metres of side === 'corridor' ? [3, far] : [3]) {
    for (const part of THROUGH) {
      const off = part * d.w / 2, r = Math.atan2(d.x + off - eye[0], FRONT), p = [eye[0] + Math.sin(r) * metres, eye[1] - s * Math.cos(r) * metres];
      if (isFree(p[0], p[1]) && clearWalk(eye[0], eye[1], p[0], p[1], 0.05)) { out.push({ metres, degrees: round(r * 180 / Math.PI, 1), through: `${part > 0 ? 'the east' : 'the west'} leaf, ${round(Math.abs(off))} m from the door's middle`, crossesTheLineAt: round(d.x + off), place: p.map((v) => round(v)), room: roomAt(p[0], p[1]) }); break; }
    }
  }
  return { door: d.code, side, playerIn: side === 'corridor' ? 'corridor' : other, creatureIn: side === 'corridor' ? other : 'corridor', leadsTo: other, eye: eye ? eye.map((v) => round(v)) : null, faces: [d.x, d.y], places: out };
}

// the night: of the seeds under 400 whose first fault is J10 for a player at the stand of out/play.json (seeds.firstFault.J10),
// the one in which it breaks soonest (the smallest seed of those)
function fireNight(all) {
  const st = all.seeds?.firstFault?.J10; if (!st) return null;
  let best = null;
  for (let s = 0; s < 400; s++) { const q = nightOf(s, () => ({ x: st.x, y: st.z }), 1); if (q.faults[0] === 'J10' && (!best || q.brokeAt[0] < best.breaksAt)) best = { seed: s, breaksAt: q.brokeAt[0], wakesFirst: q.order[0] }; }
  return best ? { ...best, stand: st.stand, x: st.x, z: st.z, firstWakeAt: rules.wakes?.[0] ?? null } : null;
}

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line, skip } = L, errors = [], nights = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const WHO = opt.who ? opt.who.split(',') : null;
  // --metres N (a look: with --to): the far place of the corridor's night is N m from the player in place of 6 m, for a door
  // behind which the map holds no free place at 6 m (D3 and D4: the farthest is 5.35 m)
  const LOOK_FAR = Number.isFinite(opt.metres) && opt.metres > 3 ? opt.metres : null;
  const farOf = (d) => LOOK_FAR ?? FAR_OF[d.code] ?? 6;
  const SIDES = opt.side ? [opt.side] : ['corridor', 'room'];                    // --side corridor|room: one of the two nights only (a look: with --to)
  const ALL = map.doors.filter((d) => LF?.stands?.[d.code]), DOORS = ALL.filter((d) => !WHO || WHO.includes(d.code));
  const FC = framesCtx(ctx), TAG = SETTING === 'desktop' ? '' : '-' + SETTING;
  const seen = (d) => !!d && d.changed >= 12 && d.meanDifference >= 16;
  const whatOf = (d, V, C, metres) => `${d.code}, the fire door between the Service corridor and the ${roomName(V.leadsTo)}, shut by the fire panel fault (J10): the player in the ${roomName(V.playerIn)} ${FRONT} m in front of the shut glazed leaves, flashlight off, both rooms dark, ${C.name} stood ${metres} m from the player behind the leaves${!LOOK_FAR && metres > 3 && metres !== 6 ? ', the farthest place behind this door (the map holds no free place at 6 m; the lead, Dec 15, mail 441)' : ''}, facing the player: it can be made out${metres > 3 ? ' (recorded, not cured in the rough pass)' : ''}`;
  const idOf = (d, side, C, metres) => `${d.code}-${side}${C.tag}-${LOOK_FAR || metres <= 3 ? metres : 6}m`;   // the row of the far place keeps its name where it is asked nearer than 6 m
  const N = fireNight(all);
  const none = (why) => { for (const side of SIDES) for (const d of DOORS) { const V = placesFor(d, side, farOf(d)); for (const C of THEM) for (const m of side === 'corridor' ? [3, farOf(d)] : [3]) skip(idOf(d, side, C, m), whatOf(d, V, C, m), why); } };
  if (!LF) { none('config/rules.json holds no stage.leaf: this game has no leaves'); return { lines: L.lines, run: {} }; }
  if (!N) { none('no seed under 400 whose first fault is J10 for a player at the stand of out/play.json'); return { lines: L.lines, run: {} }; }
  const want = Math.ceil((N.breaksAt + AFTER) * 4) / 4;

  for (const side of SIDES) {
    let stop = null; const got = {}, held = {};
    const P = await openPage(FC, N.seed, 'full'), F = framesOf(P);
    try {
      await P.start();
      await P.put(N.x, N.z, N.x, N.z - 1);
      await P.tap('KeyF');
      const off = !!(await P.until((e) => e.player.flashlight === false, null, 12));
      await F.pace(0); await F.wait(2); held.theChecksClockFrom = (await F.align()).t;
      if (!off) stop = 'the flashlight did not go off';
      const to = stop ? null : await F.toTime(want);
      let n = await P.now(), more = 0;
      const leaves = () => P.G(() => window.__game.things().leaves ?? null);
      // the leaves left out of the drawing, or put back (every copy of the prop `leaf`, all eight doors): for the look beside a line that fails
      const leavesDrawn = (on) => P.G((on) => { let n = 0; for (const sc of window.__frames.scenes) sc.traverse((o) => { if (o.userData?.prop === 'leaf' || String(o.name).startsWith('copies: leaf ')) { o.layers.set(on ? 0 : 31); n++; } }); return n; }, on);
      const shutAll = (l) => Array.isArray(l) && l.length > 0 && l.every((q) => q.shown && q.degrees[0] === 0 && q.degrees[1] === 0 && q.push === 0);
      let lv = await leaves();
      while (!stop && !shutAll(lv) && more < 8) { more++; await F.toTime(want + 0.25 * more); n = await P.now(); lv = await leaves(); }
      Object.assign(held, { wanted: want, t: n.t, pictures: to?.pictures ?? null, quarterSecondsMore: more, faultsBroken: (n.faults ?? []).filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => `${f.code} at ${f.brokeAt}`), fireDoors: n.effects?.fireDoors ?? null,
        leaves: Array.isArray(lv) ? lv.map((q) => `${q.code} ${q.shown ? '' : 'not shown '}${q.degrees.join('/')}${q.push ? ' pushed ' + q.push : ''}`) : null });
      if (!stop && !Array.isArray(lv)) stop = 'the game names no leaves (window.__game.things().leaves)';
      else if (!stop && !(n.faults ?? []).some((f) => f.code === 'J10' && f.brokeAt >= 0)) stop = `J10 had not broken at ${n.t} s (broken: ${held.faultsBroken.join(', ') || 'none'})`;
      else if (!stop && !shutAll(lv)) stop = `not every leaf was shut ${round(n.t - N.breaksAt)} s after J10 broke: ${held.leaves.join(', ')}`;
      // every door has an instant of its own, the same whichever doors are asked for: the held instant and a quarter second (one step
      // of the rules) for each door before it on the map's list, 0.05 s inside that step; the small steps of a door's own pairs stay inside it
      const v0 = await P.G(() => window.__frames.v), t0 = n.t;
      if (!stop && N.firstWakeAt !== null && t0 + SLOT * (ALL.length - 1) + SLOT >= N.firstWakeAt) stop = `the last door's instant (${t0 + SLOT * (ALL.length - 1)} s) is not a step before the first creature wakes (${N.firstWakeAt} s)`;
      for (const d of DOORS) {
        if (stop) break;
        const V = placesFor(d, side, farOf(d)); got[d.code] = { V, at: {} };
        if (!V.eye || !V.places.length) continue;
        const K = ALL.findIndex((q) => q.code === d.code), on = await P.G(([v0, to]) => (v0 + to * 1000 - window.__frames.v) / 1000, [v0, SLOT * K + INTO]);
        got[d.code].instant = { doorOnTheList: K + 1, theNightsTime: t0 + SLOT * K, secondsIntoThatStep: INTO, clockBroughtOnBy: round(on, 3) };
        if (!(on > 0)) { got[d.code].why = `the check's clock stood ${round(-on, 3)} s past this door's instant`; continue; }
        for (let left = on; left > 1e-6;) { const by = Math.min(0.25, left); await F.on(by); left -= by; }   // in pictures of a step of the rules at most, as the night was brought here
        await P.put(V.eye[0], V.eye[1], V.faces[0], V.faces[1]);
        await F.on(0.02);                                                        // the body takes the put
        for (const C of THEM) {
          const IX = THEM.findIndex((t) => t.id === C.id);
          for (const pl of V.places) {
            const A = (got[d.code].at[`${C.id}-${pl.metres}`] = { creature: C.id, wanted: pl.metres, degreesFromTheMiddle: pl.degrees, through: pl.through, place: pl.place });
            A.stood = await P.G(([id, x, z, fx, fz]) => window.__game.stand(id, x, z, fx, fz), [C.id, pl.place[0], pl.place[1], V.eye[0], V.eye[1]]);
            if (A.stood !== true) { A.why = `the game did not stand ${C.name} (stand gave ${JSON.stringify(A.stood)})`; continue; }
            await F.on(BODY); await F.wait(2);
            const n = await P.now(), rl = (await P.night()).creatures[IX], dr = await P.G((i) => window.__game.screen().creatures[i], IX);
            const q = { x: dr?.at?.[0] ?? NaN, z: dr?.at?.[2] ?? NaN, shown: dr?.shown ?? null, awake: rl?.awake ?? null }, b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch }; });
            const lf = (await leaves()).find((x) => x.code === d.code);
            const name = `leaves-${d.code}-${side}${C.tag}-${pl.metres}m`, pA = await P.png(name);
            await F.wait(2); const pA2 = await P.png();                          // the same instant drawn again: what the drawing changes by itself
            let left = await F.show('night creatures', C.id, false), by = 'the drawing (layers)';
            if (!left) { left = (await P.G((i) => window.__game.leaveOut(i, true), IX)) ? 1 : 0; by = 'the game\'s leaveOut'; }
            await F.wait(2);
            const pB = await P.png(name + '-without');
            if (by === 'the drawing (layers)') await F.show('night creatures', C.id, true); else await P.G((i) => window.__game.leaveOut(i, false), IX);
            await F.wait(1);
            const df = await differ(ctx, pA, pB, WHOLE, 4, 12), self = {}, fainter = {};
            for (const t of [2, 12]) { const x = await differ(ctx, pA, pA2, WHOLE, 4, t); self[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference }; }
            for (const t of [2, 8]) { const x = await differ(ctx, pA, pB, WHOLE, 4, t); fainter[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference, itsBrightness: x.brightnessInFirst, behindIt: x.brightnessInSecond, box: x.box }; }
            Object.assign(A, { t: n.t, phase: n.screen.phase, over: n.over, hiddenIn: n.player.hidden ?? null, flashlight: n.player.flashlight, playersRoomLit: n.lit.includes(V.playerIn), itsRoomLit: n.lit.includes(V.creatureIn),
              effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe, fireDoors: n.effects.fireDoors }, faultsBroken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code),
              player: [round(b.x), round(b.z)], metresFromWhereThePlayerWasPut: round(Math.hypot(b.x - V.eye[0], b.z - V.eye[1])), viewYaw: round(b.yaw, 3), drawnAt: [round(q.x), round(q.z)], drawn: q.shown, theRulesHaveItAwake: q.awake,
              anyCreatureAwake: (await P.night()).creatures.some((c) => c.awake), metresFromThePlayer: round(Math.hypot(q.x - b.x, q.z - b.z)), metresFromWhereItWasStood: round(Math.hypot(q.x - pl.place[0], q.z - pl.place[1])),
              theLeaves: lf ? { shown: lf.shown, degrees: lf.degrees, push: lf.push, planeAt: round(lf.z), metresFromThePlayerToTheirPlane: round(Math.abs(b.z - lf.z)), metresFromTheirPlaneToIt: round(Math.abs(q.z - lf.z)) } : null,
              partsLeftOut: left, leftOutBy: by, theGamesClock: n.clock, differs: df, itsBrightness: df.brightnessInFirst, behindIt: df.brightnessInSecond, fainter, theSameInstantDrawnTwiceDiffers: self,
              nothingOfItInThePicture: fainter.moreThan2.squares === 0, madeOut: seen(df), pictures: [name, name + '-without'].map((w) => `out/play/${w}${TAG}.png`) });
            A.fair = A.phase === 'night' && !A.over && A.hiddenIn === null && A.flashlight === false && A.playersRoomLit === false && A.itsRoomLit === false && !A.effects.dark && !A.effects.haze && !A.effects.strobe && A.effects.fireDoors === true
              && A.faultsBroken.length === 1 && A.faultsBroken[0] === 'J10' && !!lf && lf.shown === true && lf.degrees[0] === 0 && lf.degrees[1] === 0 && lf.push === 0
              && A.metresFromWhereThePlayerWasPut <= 0.05 && A.drawn === true && A.theRulesHaveItAwake === false && A.metresFromWhereItWasStood <= 0.05 && A.partsLeftOut > 0 && A.t === got[d.code].instant.theNightsTime;
            // where the line from the player to the creature as drawn crosses the plane of the shut leaves as the game has it, in metres from the door's middle
            if (lf) { const k = (lf.z - b.z) / ((q.z - b.z) || 1e-9); A.theLeaves.theLineToItCrossesTheirPlane = round(b.x + (q.x - b.x) * k - d.x); A.theLeaves.halfTheOpening = d.w / 2; }
            A.fair = A.fair && !!lf && Math.abs(A.theLeaves.theLineToItCrossesTheirPlane) >= 0.1 && Math.abs(A.theLeaves.theLineToItCrossesTheirPlane) <= d.w / 2 - 0.1;
            A.second = second(df, A.fair);
            // not made out: the same pair once more with the leaves left out of the drawing, to tell the leaf from the dark (a look beside the line, never its answer)
            if (!A.madeOut) {
              const hid = await leavesDrawn(false); await F.wait(2);
              const pC = await P.png(name + '-noleaves');
              await F.show('night creatures', C.id, false); if (by !== 'the drawing (layers)') await P.G((i) => window.__game.leaveOut(i, true), IX);
              await F.wait(2); const pD = await P.png(name + '-noleaves-without');
              if (by === 'the drawing (layers)') await F.show('night creatures', C.id, true); else await P.G((i) => window.__game.leaveOut(i, false), IX);
              await leavesDrawn(true); await F.wait(1);
              const dn = await differ(ctx, pC, pD, WHOLE, 4, 12);
              A.withTheLeavesLeftOutOfTheDrawing = { partsOfTheLeavesLeftOut: hid, squares: dn.changed, meanDifference: dn.meanDifference, strongest12: dn.strongest12, madeOut: hid > 0 ? seen(dn) : null, pictures: [name + '-noleaves', name + '-noleaves-without'].map((w) => `out/play/${w}${TAG}.png`) };
            }
            say(SETTING, `${d.code} ${side} ${C.id} ${pl.metres} m (${pl.degrees} deg, crosses ${A.theLeaves?.theLineToItCrossesTheirPlane}): ${df.changed} squares by ${df.meanDifference}, ${secondSaid(df, A.fair)}, t ${n.t}${A.fair ? '' : ' NOT FAIR'}${A.withTheLeavesLeftOutOfTheDrawing ? `; leaves left out (${A.withTheLeavesLeftOutOfTheDrawing.partsOfTheLeavesLeftOut} parts): ${A.withTheLeavesLeftOutOfTheDrawing.squares} by ${A.withTheLeavesLeftOutOfTheDrawing.meanDifference}` : ''}`);
          }
          await P.G((id) => window.__game.stand(id), C.id);                      // let go; the next stand's step of the body takes it
        }
      }
    } catch (e) { stop = 'the check stopped: ' + String(e.message ?? e).split('\n')[0]; }
    finally { errors.push(...P.errors); await P.close(); nights.push({ seed: N.seed, side }); }
    for (const d of DOORS) {
      const V = got[d.code]?.V ?? placesFor(d, side, farOf(d)), base = { door: d.code, between: ['Service corridor', roomName(V.leadsTo)], side, playerIn: V.playerIn, creatureIn: V.creatureIn, playerPutAt: V.eye, facing: V.faces,
        seed: N.seed, theNight: { firstFault: 'J10', breaksAt: N.breaksAt, forAPlayerAt: N.stand, theFirstCreatureWakesAt: N.firstWakeAt, itIs: N.wakesFirst }, theNightsTimeIsHeldAt: held, thisDoorsInstant: got[d.code]?.instant ?? null, stoodBy: 'window.__game.stand' };
      for (const C of THEM) for (const m of side === 'corridor' ? [3, farOf(d)] : [3]) {
        const id = idOf(d, side, C, m), what = whatOf(d, V, C, m), A = got[d.code]?.at[`${C.id}-${m}`];
        if (!A || !A.differs) {
          skip(id, what, stop ?? got[d.code]?.why ?? A?.why ?? (!V.eye ? `by the map there is no free floor for the player ${FRONT} m from the door's line (its middle and 0.2, 0.4 m to each side tried)` : `by the map there is no place ${m} m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)`));
          L.lines[L.lines.length - 1].measured = base; continue;
        }
        const o = { ...base, at: { [m + 'm']: A }, second: A.second, ...(!LOOK_FAR && m > 3 && m !== 6 ? { theFarPlaceIsAskedAtMetres: m, not6m: 'see the run of this kind: whyNot6mBehindD3AndD4' } : {}) };
        if (A.fair) { line(id, what, A.madeOut === true, o); continue; }
        skip(id, what, `not a fair pair: ${JSON.stringify({ t: A.t, theDoorsInstant: got[d.code]?.instant?.theNightsTime, over: A.over, hiddenIn: A.hiddenIn, flashlight: A.flashlight, playersRoomLit: A.playersRoomLit, itsRoomLit: A.itsRoomLit, effects: A.effects, faultsBroken: A.faultsBroken, theLeaves: A.theLeaves, playerOff: A.metresFromWhereThePlayerWasPut, drawn: A.drawn, awake: A.theRulesHaveItAwake, fromWhereItWasStood: A.metresFromWhereItWasStood, partsLeftOut: A.partsLeftOut })}`);
        L.lines[L.lines.length - 1].measured = o;
      }
    }
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights, seed: N.seed, theNight: N,
    measure: 'mine, not the kit\'s, the same as in the kind hidesee: the picture as drawn and the same instant with the creature left out are compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255; made out means twelve squares or more, by 16 of 255 or more on average. ' + SECOND_WORDS,
    rule: 'the lead, Dec 14 (mails 237, 238): a stand-in behind a shut glazed leaf is in view and must be made out. The line at 3 m from the player is the one to cure in the rough pass; the line at 6 m is recorded.', whyNot6mBehindD3AndD4: WHY_NOT_6 } };
}
