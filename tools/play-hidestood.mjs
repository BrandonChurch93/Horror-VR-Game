// Horror VR Game: hand-play check, helper of the kind `hidesee`: a creature STOOD in the view of a hiding spot.
//
// The lead's ruling of Dec 12, 8:17 AM MT: "For every hide, stand the Statue's stand-in in the hide's view at 3 m and at 6 m,
// facing the hide, flashlight off, and give your own line "it can be made out" with the bar you use in the Armour hall. Where
// the Statue cannot be made out, do the same with the Lamplighter and the Listener. That line is the one that rules."
// Brandon's words it is held to (kit/01-BRIEF.md): "I do not like the idea of your eyes, not being able to see an enemy."
//
// Since night-11 the game gives the tests `window.__game.stand(id, x, z, faceX, faceZ)` (R111: a creature the rules have not
// woken yet is stood at a place, facing a point, drawn as in the night; it does not hunt or catch; stand(id) lets it go). So:
//   1. A night in which this spot is open (the smallest such seed, or the next two). Flashlight off with F. The player is put at
//      the spot's way in with the tests' own `put`, E is tapped, and the clock runs until the player is inside.
//   2. The middle of the view is the line from the hidden player's place to the spot's look point where data/map.json gives
//      one, else to its way out. The place at 6 m, and the place at 3 m, is the first of these that is free floor with a clear
//      line over the floor from where the view leaves the spot (the way out; with a look point, the first free floor on the
//      line to it): on the middle line, then every 5 degrees to each side of it as far as 45, the nearest to the middle first. All of it from the map, in Node.
//      Where the view holds no such place at 6 m the line is held to 3 m alone; where it holds none at 3 m either, to the
//      furthest such place between 1.5 and 2.9 m, and the line says so.
//   3. The creature is stood there facing the hidden player. The picture as the player gets it, and the same instant with the
//      creature left out of the drawing (its lights stay). What differs between the two is the creature.
// The measure is mine, not the kit's, and is the one of the kinds standins, dock, armour and antiq: the two pictures are
// compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255;
// made out = twelve squares or more, by 16 of 255 or more on average. A distance counts only if the pair is fair: the night on,
// the player hidden in this spot, flashlight off, the spot's room and the creature's room dark, no fault's dark, haze or strobe
// on and none of J1, J3, J5, J6, J10 broken, the creature drawn where it was stood (within 0.05 m; the game's screen() says
// where it draws it), not woken by the rules, and within 45 degrees of the
// middle of the view, some part of it left out in the second picture, and the place not behind a post of the spot's own green
// frame (the posts are measured in a picture from inside; the creature is allowed 0.3 m to each side; a place clear of the
// posts is taken where the view holds one: at 6 m and at 3 m, else the furthest from 1.5 to 2.9 m; where it holds none the
// place is kept, said, and does not count: R168).
// Where not one square differs even by more than 2 of 255, nothing of the creature is in the picture (it is behind the spot's
// own edge or a thing in the room): the record says so (`nothingOfItInThePicture`), and the line fails as any other, since the
// creature stands in the view and the player cannot see it.
// The same instant is drawn twice with the creature in it, and what differs between those two pictures is given beside the
// measure (`theSameInstantDrawnTwiceDiffers`): it is what the drawing changes by itself (dust, grain), with the clock stopped.
// A line a place (two lines a creature, see whatOf): PASS, the pair is fair and the creature is made out there; FAIL, fair and
// not made out; otherwise NOT TESTED, and why.
import fs from 'node:fs';
import { openPage, makeLines, round, map, rules, differ, clearWalk, isFree, roomAt, framesCtx, framesOf, roomShare, say, SETTING, LEANS } from './play-lib.mjs';
import { nightOf } from './play-seeds.mjs';

const kind = 'hidesee', HALF = 0.3, HELD = 12, BODY = 1 / 60;   // HELD: the night's time of every measure, seconds; BODY: one step of the body
// The posts of the spot's own green frame, measured in a picture taken from inside (not taken from the game's code): the
// columns of the picture in which half or more of the points of the open band (config/rules.json stage.hide.band, its fully
// open rows) are green, as [from, to] in degrees from the middle of the picture, to the right counted up. The picture is
// 16 by 9 and the lens is config/rules.json fov (75 degrees up and down).
export async function postsOf(ctx, png) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  const b = rules.stage?.hide?.band ?? [38, 44, 56, 62];
  return ctx.eye.evaluate(async ({ b64, rows, fov }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const w = img.width, h = img.height, d = g.getImageData(0, 0, w, h).data, y0 = Math.ceil(rows[0] / 100 * h), y1 = Math.floor(rows[1] / 100 * h);
    const half = Math.tan(fov / 2 * Math.PI / 180) * w / h, deg = (x) => +(Math.atan((2 * x / w - 1) * half) * 180 / Math.PI).toFixed(1);
    const cols = [], out = [];
    for (let x = 0; x < w; x++) {
      let n = 0;
      for (let y = y0; y < y1; y++) { const i = (y * w + x) * 4, r = d[i], gr = d[i + 1], bl = d[i + 2]; if (0.2126 * r + 0.7152 * gr + 0.0722 * bl > 16 && gr > 1.25 * r && gr > 1.25 * bl && gr - r >= 8 && gr - bl >= 8) n++; }
      cols.push(n >= (y1 - y0) / 2);
    }
    for (let x = 0; x < w; x++) if (cols[x]) { let e = x; while (e + 1 < w && cols[e + 1]) e++; out.push({ columns: [x, e + 1], degrees: [deg(x), deg(e + 1)] }); x = e; }
    return out;
  }, { b64: png.toString('base64'), rows: [b[1], b[2]], fov: rules.fov ?? 75 });
}
const WHOLE = [0, 0, 1, 1], AT = [6, 3], DEGS = [0, 5, -5, 10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 35, -35, 40, -40, 45, -45];
const THEM = [
  { id: 'statue', name: 'the Statue', tag: '' },
  { id: 'lamp', name: 'the Lamplighter', tag: '-lamplighter' },
  { id: 'listener', name: 'the Listener', tag: '-listener' },
];

// A place at 6 m chosen by hand, for a spot whose place by the rule below stands behind the wall beside a doorway (the lead's
// mail 487 of Dec 15, 2026, 6:16 PM MT, piece 487-1: "a place 6 m from the eye on free floor that the doorway shows whole";
// the rule itself is kept for every other spot). H22, the Office locker: the rule's place, 40 degrees left of the middle at
// 17.34, 34.9 in the Sculpture court, shows a strip of the stand-in 2 squares wide at the left edge of doorway D20. Chosen by
// the picture, not by the map (the map's free floor is for walking and does not say what is seen): the Statue was stood 6 m off
// at 24 to 40 degrees left by twos (a look, `--at`, desktop setting, game of build 8e52e6b) and its box read, the squares that
// differ by more than 2 of 255 from the same instant without it. The opening lies from 0.212 to 0.313 of the picture across
// (the box stops there at 36 to 40 and at 26 to 30 degrees). Only at 32 and at 34 degrees left does the box touch neither edge
// and have its full width, 0.050 of the picture; of the two, 32 lies nearer the middle of the opening (its box 0.246 to 0.296,
// the opening's middle 0.2625). The floor there is free by the map (isFree). The straight walk from the spot's way out to it is
// not clear (the wall), which the rule asks of its own places and is not asked of this one. All three stand-ins are stood at
// such a place, whatever the Statue's answer there. `old`: the rule's place and the last numbers measured there, kept in the row.
const SIX = { H22: { degrees: -32,
  how: 'chosen by hand (the lead\'s mail 487 of Dec 15, 2026, piece 487-1): 6 m from the eye, 32 degrees left of the middle of the view, on free floor by the map; of the places looked at from 24 to 40 degrees left by twos (desktop setting, game of build 8e52e6b), the stand-in\'s box touches neither edge of the opening of doorway D20 (0.212 and 0.313 of the picture across) and has its full width (0.050) at 32 and 34 only, and 32 lies nearer the middle of the opening',
  old: { place: [17.34, 34.9], degreesFromTheMiddle: -40, why: 'the place by the tool\'s rule (the first of 0, 5, -5, 10 ... degrees with free floor and a clear straight walk from the spot\'s way out): the wall beside doorway D20 covers the stand-in but for a strip at the left edge of the opening (0.212 to 0.221 of the picture across)',
    desktop: { game: 'build 624d9f7', statue: 'FAIL: 1 square over 12, greatest difference 12', lamp: 'PASS: 13 squares by 79.7', listener: 'FAIL: 3 squares by 15.1, greatest difference 15.9' },
    quest: { game: 'build 8e52e6b', statue: 'FAIL: 9 squares by 12.8, greatest difference 13.1', lamp: 'PASS: 13 squares by 74.1', listener: 'FAIL: 3 squares by 19, greatest difference 21.4' } } } };

// where a creature can be stood in the view of the spot `m` (data/map.json), from the map alone
export function placesFor(m, posts = [], given = null) {
  const look = Array.isArray(m.look) ? m.look : [m.ex, m.ey];
  const ul = Math.hypot(look[0] - m.x, look[1] - m.y), u0 = [(look[0] - m.x) / ul, (look[1] - m.y) / ul];
  let org = [m.ex, m.ey];
  if (Array.isArray(m.look)) { org = null; for (let q = 0.1; q <= 4.001 && !org; q += 0.1) { const p = [m.x + u0[0] * q, m.y + u0[1] * q]; if (isFree(p[0], p[1])) org = p; } }
  const at = (deg, d) => { const r = deg * Math.PI / 180; return [m.x + (u0[0] * Math.cos(r) - u0[1] * Math.sin(r)) * d, m.y + (u0[0] * Math.sin(r) + u0[1] * Math.cos(r)) * d]; };
  const ok = (p) => !!org && isFree(p[0], p[1]) && clearWalk(org[0], org[1], p[0], p[1], 0.05);
  // behind a post of the spot's own green frame (the posts' degrees are measured in the picture from inside, see postsOf): the
  // creature is allowed 0.3 m to each side of its place
  const behind = (deg, d) => { const h = Math.atan2(HALF, d) * 180 / Math.PI; return posts.some(([a, b]) => deg + h >= a && deg - h <= b); };
  // a place clear of the posts at 6 m and at 3 m; where the view holds none at either, the furthest clear place from 1.5 to 2.9 m;
  // where it holds none at all, the places behind a post are kept and said (they do not count)
  const far = (clear) => { let best = null;
    for (const deg of DEGS) for (let d = 2.9; d >= 1.499 && (!best || d > best.metres); d -= 0.1) if (ok(at(deg, d)) && !(clear && behind(deg, d))) { best = { metres: round(d, 1), degrees: deg, place: at(deg, d).map((v) => round(v)), nearerThan3: true, ...(clear ? {} : { behindAPost: true }) }; break; }
    return best; };
  // `--at 3@20,3@-5` (metres@degrees from the middle): places given by hand for a look that is not a line of the rule; kept
  // where the floor is free, with whether the walk from where the view leaves the spot is clear
  if (given) return { middle: Array.isArray(m.look) ? 'the look point' : 'the way out', look: look.map((v) => round(v)), leaves: org ? org.map((v) => round(v)) : null,
    places: given.map(([d, deg]) => ({ metres: d, degrees: deg, place: at(deg, d).map((v) => round(v)), key: `${d}m@${deg}`, given: true, clearWalk: ok(at(deg, d)), ...(behind(deg, d) ? { behindAPost: true } : {}) })).filter((p) => isFree(p.place[0], p.place[1])) };
  const out = [];
  for (const d of AT) {
    const six = d === 6 ? SIX[m.code] : null;                                 // a place at 6 m chosen by hand: see SIX
    if (six && isFree(...at(six.degrees, 6))) { out.push({ metres: 6, degrees: six.degrees, place: at(six.degrees, 6).map((v) => round(v)), byHand: true, ...(behind(six.degrees, 6) ? { behindAPost: true } : {}) }); continue; }
    const deg = DEGS.find((g) => ok(at(g, d)) && !behind(g, d)); if (deg !== undefined) out.push({ metres: d, degrees: deg, place: at(deg, d).map((v) => round(v)) }); }
  if (!out.length) { const n = far(true); if (n) out.push(n); }
  if (!out.length) for (const d of AT) { const deg = DEGS.find((g) => ok(at(g, d))); if (deg !== undefined) out.push({ metres: d, degrees: deg, place: at(deg, d).map((v) => round(v)), behindAPost: true }); }
  if (!out.length) { const n = far(false); if (n) out.push(n); }
  return { middle: Array.isArray(m.look) ? 'the look point' : 'the way out', look: look.map((v) => round(v)), leaves: org ? org.map((v) => round(v)) : null, places: out };
}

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

export async function runStood(ctx, opt = {}) {
  const L = makeLines(kind), { line, skip } = L, errors = [], nights = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const GIVEN = opt.at ? opt.at.split(',').map((s) => s.split('@').map(Number)) : null;   // --at: see placesFor
  const WHO = opt.who ? opt.who.split(',') : null;                             // --who H11,H12: only those spots
  const LIST = all.things.hides.things.filter((h) => !WHO || WHO.includes(h.code));
  const FC = framesCtx(ctx), TAG = SETTING === 'desktop' ? '' : '-' + SETTING;
  const seen = (d) => !!d && d.changed >= 12 && d.meanDifference >= 16;
  // the second answer beside the line (the lead's ruling of Dec 14, 1:38 AM MT): twelve squares or more over 12, as the line, and
  // the 12 squares that differ most differ by 16 or more in the mean. It cannot fail where the line passes, and it does not
  // fall when more of the figure shows with weaker squares. The line's own answer is not changed by it.
  const seen2 = (d) => !!d && d.changed >= 12 && d.strongest12 >= 16;
  const second = (A) => ({ strongest12: A.differs.strongest12, twelfth: A.differs.twelfth, sixteenOrMore: A.differs.sixteenOrMore, answer: seen2(A.differs) ? 'PASS' : 'FAIL', differsFromTheLine: seen2(A.differs) !== seen(A.differs) });
  const LIGHT = ['J1', 'J3', 'J5', 'J6', 'J10'];
  // Two lines a creature since Dec 12, 10:54 PM MT (the lead's rule for the rough pass: a stand-in 3 m outside a spot, or at the
  // spot's one place, must be made out and is cured now; the line at 6 m is recorded and not cured now): `-3m` is the nearest
  // place tried (3 m, or the spot's one place), `-6m` the place at 6 m where the view holds one.
  const whatOf = (h, C, metres = 3, far = false, one = false) => `${h.code}, ${h.name} (${h.kindName}, ${h.room}): from inside, flashlight off, the room dark, ${C.name} stood in the view at ${metres} m${one ? ', the one place the view of this spot holds' : ''}, facing the spot: it can be made out${far ? ' (recorded, not cured in the rough pass)' : ''}`;

  for (const h of LIST) {
    const m = map.hides.find((q) => q.code === h.code); let V = placesFor(m, [], GIVEN);
    const placesOf = (V) => V.places.map((p) => ({ metres: p.metres, degreesFromTheMiddle: p.degrees, place: p.place, room: roomAt(p.place[0], p.place[1]), ...(p.nearerThan3 ? { nearerThan3: true } : {}), ...(p.behindAPost ? { behindAPost: true } : {}), ...(p.byHand ? { chosenByHand: true } : {}), ...(p.given ? { givenByHand: true, clearWalkFromWhereTheViewLeavesTheSpot: p.clearWalk } : {}) }));
    const base = { stoodBy: 'window.__game.stand', spot: h.code, room: h.room, hiddenPlayer: [round(m.x), round(m.y)], middleOfTheView: V.middle, towards: V.look, theViewLeavesTheSpotAt: V.leaves,
      places: placesOf(V), ...(LEANS[h.code] ? { leansOn: LEANS[h.code] } : {}) };
    if (!V.places.length) {
      for (const C of THEM) { skip(h.code + C.tag + '-3m', whatOf(h, C), `by the map the view of this spot holds no place from 1.5 to 6 m off that is free floor with a clear line over the floor from where the view leaves the spot (the middle of the view and every 5 degrees to each side as far as 45 tried)`); L.lines[L.lines.length - 1].measured = base; }
      say(SETTING, h.code, 'no place in the view by the map');
      continue;
    }
    const SEEDS = [];
    if (opt.seed !== undefined) SEEDS.push(opt.seed);
    else for (let s = 0; s < 400 && SEEDS.length < 3; s++) { const q = nightOf(s, () => ({ x: 0, y: 0 }), 0); if (!q.shut.includes(h.code)) SEEDS.push(s); }
    if (!SEEDS.length) { for (const C of THEM) skip(h.code + C.tag + '-3m', whatOf(h, C), 'no seed under 400 in which this spot is open'); continue; }
    // one night a spot: the Statue first, then the other two (see PL below for their places)
    const res = {};                                                              // creature id -> { o, why }
    for (const seed of SEEDS) {
      let stop = null; const light = [];
      for (const k of Object.keys(res)) delete res[k];                           // a second or third seed: all three again
      const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P);
      try {
        await P.start();
        const g = (await P.things()).hides.find((q) => q.code === h.code);
        await P.tap('KeyF');
        const off = !!(await P.until((e) => e.player.flashlight === false, null, 12));
        await F.pace(0); await F.wait(2);
        await P.put(g.node[0], g.node[1], g.x, g.z);
        await F.on(0.02);                                                        // the body takes the put
        const prompt = (await P.screen()).prompt;
        await P.tap('KeyE');
        const inn = await drive(P, (n, a, hand) => {
          const e = hand.steps[hand.steps.length - 1];
          if (n.phase !== 'night' || e.over) throw new Error('the night ended while the player got in: ' + n.phase + ' ' + JSON.stringify(e.result ?? null));
          return e.player.hidden === a.code && !e.player.gettingIn ? { t: e.t, flashlight: e.player.flashlight } : null;
        }, { code: h.code }, 0.25, 40);
        if (!inn.ok) stop = 'the player did not get into the spot' + (inn.error ? ` (${inn.error})` : ` in ${inn.pictures} pictures`);
        else {
          // The night's time is brought to the same instant in every run. The first seconds of a night go by in real time in
          // this check (the start, the F key), so the player is inside a second or two sooner or later from run to run, and the
          // grain and the Lamplighter's lamp go by the night's time: the same line gave other numbers (never another answer).
          // So: on to the edge of a step of the rules (5 ms a picture), then a step a picture to HELD seconds of the night (the
          // next four seconds, if the night is already past it), and from there one step of the body (1/60 s) where the clock
          // has to move for a stand to take.
          const edge = await F.align(), want = Math.max(HELD, Math.ceil((edge.t + 0.25) / 4) * 4), to = await F.toTime(want);
          base.theNightsTimeIsHeldAt = { wanted: want, t: to.t, pictures: to.pictures, insideAt: inn.got?.t ?? null, clock: await P.G(() => window.__game.clock()) };
          if (to.t !== want) stop = `the night's time was not brought to ${want} s (it is ${to.t})`;
          // the posts of the spot's green frame as the hidden player has them, and the places again, clear of them where the view allows
          await F.on(BODY); await F.wait(2);
          const posts = await postsOf(ctx, await P.png(`hidesee-${h.code}-inside`));
          base.thePostsOfItsFrame = posts; base.placesByTheMapAlone ??= base.places;
          V = placesFor(m, posts.map((p) => p.degrees), GIVEN); base.places = placesOf(V);
        }
        for (const C of THEM) {
          if (GIVEN && C.id !== 'statue' && !opt.three) continue;              // a look at given places: the Statue only, all three with --three
          if (stop) break;
          // The Lamplighter and the Listener: at the nearest place in every spot (the lead, Dec 12, 10:59 PM MT: the Listener's
          // stand-in can fail where the Statue's passes); at the place at 6 m only where the Statue cannot be made out at one
          // of its places (the ruling of Dec 12, 8:17 AM MT, kept for that place).
          const near = V.places.reduce((x, y) => (y.metres < x.metres ? y : x));
          const PL = C.id === 'statue' || res.statue?.result === 'FAIL' || V.places.some((p) => p.byHand) ? V.places : [near];   // (a place by hand: all three, see SIX)
          const ID = C.id, code = h.code + C.tag;
          const o = { ...base, creature: ID, seed, wayIn: [round(g.node[0]), round(g.node[1])], flashlightOff: off, promptAtTheWayIn: prompt, gotIn: inn, at: {} };
          let why = null;
          for (const pl of PL) {
            const key = pl.key ?? pl.metres + 'm', A = (o.at[key] = { wanted: pl.metres, degreesFromTheMiddle: pl.degrees, place: pl.place, behindAPost: !!pl.behindAPost,
              ...(pl.byHand ? { thePlace: SIX[h.code].how, theOldPlace: { place: SIX[h.code].old.place, degreesFromTheMiddle: SIX[h.code].old.degreesFromTheMiddle, why: SIX[h.code].old.why, lastMeasuredThere: SIX[h.code].old[SETTING]?.[ID] ?? null, onTheGameOf: SIX[h.code].old[SETTING]?.game ?? null } } : {}) });
            A.stood = await P.G(([id, x, z, fx, fz]) => window.__game.stand(id, x, z, fx, fz), [ID, pl.place[0], pl.place[1], m.x, m.y]);
            if (A.stood !== true) { why = `the game did not stand ${C.name} (stand gave ${JSON.stringify(A.stood)})`; break; }
            await F.on(BODY); await F.wait(2);
            const IX = THEM.findIndex((t) => t.id === ID), n = await P.now(), rl = (await P.night()).creatures[IX], dr = await P.G((i) => window.__game.screen().creatures[i], IX);
            // where the game draws it (screen().creatures[i].at is x, height, z); the rules keep their own creature asleep where it waits
            const q = { x: dr?.at?.[0] ?? NaN, z: dr?.at?.[2] ?? NaN, room: roomAt(dr?.at?.[0] ?? -1, dr?.at?.[2] ?? -1), shown: dr?.shown ?? null, mode: rl?.mode ?? null, awake: rl?.awake ?? null }, b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch }; });
            const name = `hidesee-${code}-${key}`, pA = await P.png(name);
            await F.wait(2); const pA2 = await P.png();                          // the same instant drawn again: what the drawing changes by itself
            let left = await F.show('night creatures', ID, false), by = 'the drawing (layers)';
            if (!left) { left = (await P.G((i) => window.__game.leaveOut(i, true), THEM.findIndex((t) => t.id === ID))) ? 1 : 0; by = 'the game\'s leaveOut'; }
            await F.wait(2);
            const pB = await P.png(name + '-without');
            if (by === 'the drawing (layers)') await F.show('night creatures', ID, true); else await P.G((i) => window.__game.leaveOut(i, false), THEM.findIndex((t) => t.id === ID));
            await F.wait(1);
            const d = await differ(ctx, pA, pB, WHOLE, 4, 12), fainter = {}, self = {};
            for (const t of [2, 12]) { const x = await differ(ctx, pA, pA2, WHOLE, 4, t); self[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference }; }
            for (const t of [2, 8]) { const x = await differ(ctx, pA, pB, WHOLE, 4, t); fainter[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference, itsBrightness: x.brightnessInFirst, behindIt: x.brightnessInSecond, box: x.box }; }
            const ux = V.look[0] - m.x, uz = V.look[1] - m.y, vx = q.x - b.x, vz = q.z - b.z;
            const offDeg = Math.abs(Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz)) * 180 / Math.PI;
            Object.assign(A, { t: n.t, phase: n.screen.phase, over: n.over, hiddenIn: n.player.hidden ?? null, flashlight: n.player.flashlight, roomLit: n.lit.includes(h.room), itsRoomLit: n.lit.includes(q.room), effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe },
              faultsBroken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code), player: [round(b.x), round(b.z)], viewYaw: round(b.yaw, 3), drawnAt: [round(q.x), round(q.z)], drawn: q.shown, itsRoom: q.room, theRulesHaveItAwake: q.awake, theRulesHaveItAt: rl ? [round(rl.x), round(rl.z)] : null,
              metresFromThePlayer: round(Math.hypot(vx, vz)), metresFromWhereItWasStood: round(Math.hypot(q.x - pl.place[0], q.z - pl.place[1])), degreesOffTheMiddleOfTheView: round(offDeg, 1), partsLeftOut: left, leftOutBy: by, theGamesClock: n.clock,
              differs: d, itsBrightness: d.brightnessInFirst, behindIt: d.brightnessInSecond, fainter, theSameInstantDrawnTwiceDiffers: self, nothingOfItInThePicture: fainter.moreThan2.squares === 0, pictureShare: await roomShare(ctx, pA), madeOut: seen(d), madeOutBySecond: seen2(d),
              pictures: [name, name + '-without'].map((w) => `out/play/${w}${TAG}.png`) });
            A.fair = A.phase === 'night' && !A.over && A.hiddenIn === h.code && A.flashlight === false && A.roomLit === false && A.itsRoomLit === false && !A.effects.dark && !A.effects.haze && !A.effects.strobe && !A.faultsBroken.some((f) => LIGHT.includes(f))
              && A.drawn === true && A.theRulesHaveItAwake === false && A.metresFromWhereItWasStood <= 0.05 && A.degreesOffTheMiddleOfTheView <= 45.5 && A.partsLeftOut > 0 && !A.behindAPost;
            light.push(...A.faultsBroken.filter((f) => LIGHT.includes(f)));
          }
          o.letGo = await P.G((id) => window.__game.stand(id), ID);
          await F.on(BODY); await F.wait(1);
          const got = Object.values(o.at).filter((A) => A.differs);
          const result = why || !got.length ? 'NOT TESTED' : got.some((A) => A.fair && !A.madeOut) ? 'FAIL' : got.every((A) => A.fair && A.madeOut) && got.length === PL.length ? 'PASS' : 'NOT TESTED';
          res[ID] = { o, why, result, code, C };
        }
      } catch (e) { stop = 'the check stopped: ' + String(e.message ?? e).split('\n')[0]; }
      finally { errors.push(...P.errors); await P.close(); nights.push({ seed, spot: h.code }); }
      if (stop && !res.statue) res.statue = { o: { ...base, seed, at: {} }, why: stop, result: 'NOT TESTED', code: h.code, C: THEM[0] };
      if (!light.length) break;                                                 // a light fault was broken in a picture: the next seed
    }
    for (const C of THEM) {
      const r = res[C.id]; if (!r) continue;
      const got = Object.values(r.o.at).filter((A) => A.differs);
      say(SETTING, r.code, r.why ?? '', got.map((A) => `${A.wanted} m (${A.degreesFromTheMiddle} deg): ${A.differs.changed} squares by ${A.differs.meanDifference}, strongest 12 ${A.differs.strongest12} (twelfth ${A.differs.twelfth}), 16 or more ${A.differs.sixteenOrMore}, second ${seen2(A.differs) ? 'PASS' : 'FAIL'}${seen2(A.differs) !== seen(A.differs) ? ' OTHER THAN THE LINE' : ''} (at ${A.metresFromThePlayer} m, ${A.degreesOffTheMiddleOfTheView} deg off, fair ${A.fair}${A.behindAPost ? ', behind a post of the frame' : ''}${A.nothingOfItInThePicture ? ', nothing of it in the picture' : ''})`).join('; '));
      // a line a place: the nearest place first (`-3m`: 3 m, or the spot's one place), then the place at 6 m (`-6m`)
      const keys = Object.keys(r.o.at).sort((x, y) => r.o.at[x].wanted - r.o.at[y].wanted);
      if (!keys.length) { skip(r.code + '-3m', whatOf(h, C), r.why ?? 'no place was tried'); L.lines[L.lines.length - 1].measured = r.o; continue; }
      keys.forEach((key, i) => {
        const A = r.o.at[key], id = r.code + (GIVEN ? '-at-' + key : i === 0 ? '-3m' : '-' + key), what = GIVEN ? whatOf(h, C, A.wanted) + ` (a look, not a line of the rule: a place given by hand, ${A.degreesFromTheMiddle} degrees from the middle of the view)` : whatOf(h, C, A.wanted, i > 0, V.places.length === 1) + (A.thePlace ? ' (at a place chosen by hand that the doorway shows whole; the place by the rule stands behind the wall beside the doorway)' : ''), o = { ...r.o, at: { [key]: A }, placesTriedInThisNight: keys, ...(A.differs ? { second: second(A) } : {}) };
        if (A.differs && A.fair) return line(id, what, A.madeOut === true, o);
        skip(id, what, !A.differs ? (r.why ?? 'no picture was taken at this place') : `not a fair pair: ${JSON.stringify({ metres: A.metresFromThePlayer, degreesOff: A.degreesOffTheMiddleOfTheView, fromWhereItWasStood: A.metresFromWhereItWasStood, hiddenIn: A.hiddenIn, flashlight: A.flashlight, roomLit: A.roomLit, itsRoomLit: A.itsRoomLit, effects: A.effects, faultsBroken: A.faultsBroken, over: A.over, partsLeftOut: A.partsLeftOut, drawn: A.drawn, theRulesHaveItAwake: A.theRulesHaveItAwake, behindAPostOfTheSpotsOwnFrame: A.behindAPost })}`);
        L.lines[L.lines.length - 1].measured = o;
      });
    }
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights, measure: 'mine, not the kit\'s, the same as in the kinds standins, dock, armour and antiq: the picture as drawn and the same instant with the creature left out are compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255; made out means twelve squares or more, by 16 of 255 or more on average. Beside each line, not changing it, a second answer (`second`, the lead\'s ruling of Dec 14, 1:38 AM MT): twelve squares or more over 12, and the 12 squares that differ most (`strongest12`, with the `twelfth`) differ by 16 or more in the mean; `sixteenOrMore` is how many squares differ by 16 or more. The creature is stood with the game\'s test-only stand (R111, night-11) at 6 m and at 3 m from the hidden player in the spot\'s view (the middle of the view, or the nearest line to it, in steps of 5 degrees as far as 45, that holds free floor with a clear line), facing the player; the player is hidden in the spot with the flashlight off and the clock is stopped at the same time of the night in every run (' + HELD + ' s; one step of the body, 1/60 s, goes by at each stand). The Lamplighter and the Listener are stood at the nearest place in every spot (since Dec 12, 10:59 PM MT), and at the place at 6 m where the Statue cannot be made out at one of its places. Two lines a creature: `-3m` is the nearest place tried (3 m, or the one place the view holds), `-6m` the place at 6 m; by the lead\'s rule for the rough pass (Dec 12) the first is cured now and the second is recorded.' } };
}
