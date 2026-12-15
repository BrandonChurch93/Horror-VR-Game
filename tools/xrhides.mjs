// node tools/xrhides.mjs
// The view from inside each of the 23 hiding spots in an emulated Meta Quest 3, in the test browser: the body gets into every
// spot by the left hand, and from inside, with the flashlight off, each creature's stand-in is stood in the spot's view and the
// two eyes' pictures are measured: can it be made out. The hand-play checker measures the page's view of the same thing
// (tools/play-hidestood.mjs); the headset has its own dark shell with its own opening (src/xr/hide.js), and the VR check
// (npm run xrtest) looks out of one spot only. This goes round all of them. It is a tool of its own and no part of the VR
// check: its lines are not the check's lines.
//
// Where the stand-in stands: the place the hand-play checker takes, by its own function (placesFor of
// tools/play-hidestood.mjs, read, not changed), from the map alone: 3 m from the hidden player on the middle of the view (the
// line to the spot's look point where data/map.json gives one, else to its way out), or the first place every 5 degrees to
// each side of it as far as 45 that is free floor with a clear line over the floor; where the view holds no such place at
// 3 m, the furthest from 1.5 to 2.9 m (the spot's one place). The posts of the page's green frame are not counted: the
// headset does not draw them from inside. It is stood by the game's own door for tests (window.__game.stand, R111), facing
// the hidden player, drawn as the night draws one that stands in one place.
// The measure is the hand-play checker's (tools/play-lib.mjs differ) and the bar is the lead's rule for the rough pass (Dec 12,
// 10:54 PM MT): the picture as drawn against the same instant with the stand-in left out of the drawing (the door leaveOut
// of src/xr/index.js; its lights stay), in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it
// differs by more than 12 of 255; made out = twelve squares or more, by 16 of 255 or more on average. Each eye apart; a spot
// counts as made out when it is so in both eyes. The same instant is also drawn twice with the stand-in in it: what differs
// between those two is what the drawing changes by itself.
// A pair is fair when: the night is on, the rules have the player hidden in this spot, the flashlight is off, the dark shell is
// up, the spot's room and the stand-in's room are dark, no fault is broken and no fault's dark, haze or strobe is on, the
// rules have not woken that creature, it is drawn within 0.05 m of where it was stood, some part of it was left out in the
// second picture, and the three pictures are of one step of the game.
// The squares are counted in the picture the emulator's window gives each eye (half its width), so the count goes with the
// window: 1,600 by 800 (each eye 800 by 800, the size of the pictures Brandon is sent) is the size the bar is held to here.
//
// The height of the head (the lead's rulings of Dec 13, 9:03 and 9:32 AM MT). The standing check is every spot with the emulated
// head 1.7 m over the floor (the emulator's own): that is what this tool does when it is given nothing. With
// --heads 1.62,1.7 each spot is got into and measured at 1.62 m (the page's eye, `hand.eye` in config/rules.json) and again at
// 1.7 m, both are printed, and a spot counts only when it does at both: so a bundle runs the spots it touches (with --only),
// and so the whole round is run once for the record when the game's band changes (two heights of all 23 are 46 nights: by
// the first of them some two and a half hours here, not yet run to the end, and too long for every bundle). The dark shell stands at the height the eyes had on getting in, so each
// height is a getting in of its own. A seated height is added once a headset has been used.
// (R250, xr-28) In a hiding spot the eye is now at the spot's own height, whatever the head's: the rig is raised or lowered under
// the black of getting in. So the height of the head no longer changes what is seen from a spot (every line says how high the eye
// was in there, and one MEASURE line says it for all), and a sweep of eye heights is run with --own or with --eye.
// The emulated right hand rests low and straight ahead (0.2, 1.3, -0.25 m, where a whole night of the headset check leaves
// it): as the emulator comes it is held up in front of the face and hid a stand-in from one eye. What a real player's own
// hand hides is UNKNOWN and is no fault of a hide.
// (xr-29) In a spot that lowered the rig a hand rests on the game's floor and does not go under it (hide.handFloor), so a hand
// held at rest can be in the picture there: the first line says in how many looks no square of the picture is a hand, and
// where one is (the picture against the same instant with the hands' shapes left out; a square counts from a difference of
// more than 1 of 255, since a hand in the dark of a spot is faint, and the count by more than 12 is given beside it).
// The night's time is held at 12 s at every measure, as the hand-play checker holds it (HELD in tools/play-hidestood.mjs), so
// that its runs and these can be set side by side: after getting in the night goes on a step at a time to the edge of a
// step of the rules, then in whole steps of the rules to 12 s (the next four seconds, if the night is already past it), and
// from there a step of the body a picture: the three stand-ins are measured within a quarter second of it.
//
// The nights: one for each spot at each height (a night's time only goes forward). One hiding spot of each pair is shut for
// a night, so which are shut is worked out beforehand from the rules (src/sim/night.js) and each night takes the first spot
// still to do that it has open; no fault breaks and nothing wakes (set for this page only, as the tuning panel sets numbers;
// config/rules.json is not touched); the night is held for the tool (the door `hold`), so nothing waits on seconds.
//
// One line a creature, PASS or FAIL, with its count and every spot that was not made out; then MEASURE lines (no bar); then
// XRHIDES PASS (exit 0) or XRHIDES FAIL (exit 1). The whole result, spot by spot, goes to out/work/xrhides.json, the pictures
// (both eyes, JPG at quality 88) to out/work/hides/ and one sheet of all 23 (the left eye, the Statue's stand-in in it) to
// out/work/hides/sheet.jpg: 1,600 wide.
// What this cannot know: how dark a real Quest 3's panels show these pictures, and whether a person makes the stand-in out
// in them. The head is the emulator's, level, where the game put it on getting in; a player can also lean and peer. Those are UNKNOWN until Brandon plays.
// The pictures are named by spot, stand-in and height (H17-listener-170.jpg: the head 1.7 m up); the sheet shows the last height.
//   --width 1600 --height 800   the emulator's window (each eye half of it)
//   --seed 1                    the first night's number
//   --per 10                    steps of the game with each picture asked for (1 to 60)
//   --only H7,H9                only those spots
//   --bright 1                  the sheet's pictures made this many times as bright (1: as drawn); the measure is not touched
//   --tell                      says on the way what was done (to stderr)
//   --dist                      draws from dist/ (after npm run build) and not from the dev server
//   --slot                      the opening as it was before xr-23 (0.1 m or 0.16 m tall, 1.0 m or 1.2 m wide), for a before-and-after
//                               picture: set for this page only (XR.hide.byBand, as the address sets numbers); the lines are then not the tool's
//   --heads 1.62,1.7            the heights of the emulated head over the play space's floor, m: every spot at each of them
//                               (given nothing: 1.7 alone, the standing check)
//   --head 1.62                 one height alone, the same as --heads 1.62
//   --held 12                   the night's time at every measure, s
//   --without                   keeps the second picture of each pair too, the same instant without the stand-in (H17-listener-170-without.jpg)
//   --band 14,20,78,84          a trial: the game's band (stage.hide.band, hundredths of the page's height from the top) set to these
//                               four in the page for this run only, to see what another opening would show; no file is changed
//   --own                       the eye in a spot is the player's own, as it was before xr-28 (R250 off: XR.hide.eye false for this
//                               page only), so that --heads again sets how high the eye is in the spot: for a sweep of eye heights
//   --eye H14=1.5,H2=0.3        a trial: those spots are given an eye height of their own for this page (the door `hideEye` of
//                               src/xr/index.js), as the game's hides will carry one (R251). The game's data is not touched
//   --far                       a look for a still: the stand-in stands at the furthest place the hand-play checker takes in the spot's view
//                               (6 m where the view holds one) and not at the nearest (3 m). The bar is held to 3 m: the lines are then not the tool's
//   --hands                     in each spot, after the stand-ins: the two hands held at the sides, reached down in front and in front of the
//                               face (and there once more with the flashlight on): the lowest point of each hand's shape and the
//                               flashlight's light over the game's floor, and how much of each eye's picture is the hands (the same
//                               instant with the hands left out, the bar of the stand-ins). One line more, and a picture of each hold
//                               (H2-hands-face-170.jpg). The lead's ruling of Dec 13, 2:37 PM MT: a hand rests on the floor of a
//                               spot that lowered the rig
//   --sides 45,90               a look, not judged: in each spot, after the stand-ins, the head is turned by so many degrees to the left and
//                               to the right of the middle of the view, as a player turns his head, and each stand-in is stood 3 m
//                               away on that line (where the game stands one there): a picture of each (H2-side-left-45-170.jpg,
//                               H2-statue-side-left-45-170.jpg), how much of each eye's picture is not black, and the squares as for
//                               the lines. The dark shell's opening stands still in the world, so a head turned far looks at the shell.
//                               With each turn, and once before them with the head as the game leaves it: where the prompt's board is
//                               in each eye's picture and whether the whole of it is in the picture (the page's door promptIn, worked
//                               out from where the board lies and the eye's lens: xr-32)
//                               --sides 90,90>40: 40 degrees by way of 90 on the same side, as a head turns back from a side wall
//   --prompt                    with --sides: the turns alone, for the prompt's board; no stand-in is stood on those lines. After them, with
//                               no picture: the head at 54, 55, 56, 57 and back at 56, 55, 54 degrees to each side (the shell's corner
//                               is at 55.7), and from 0 to 180 degrees to each side every 5 (--round 10: every 10): the wall the board
//                               lies on and whether the whole of it is in each eye's picture, at every step
//   --name before               the pictures go to out/work/hides-before/ and the result to out/work/xrhides-before.json
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 1600, height: 800, seed: 1, per: 10, bright: 1, heads: '1.7', held: 12 });
const PER = Math.min(60, Math.max(1, Math.round(+a.per) || 10)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
const BRIGHT = Math.max(1, +a.bright || 1), ONLY = a.only ? String(a.only).split(',') : null;
const EYES = typeof a.eye === 'string' ? Object.fromEntries(a.eye.split(',').map((q) => { const [c, v] = q.split('='); return [c.trim(), +v]; })) : {};
if (Object.values(EYES).some((v) => !(v > 0 && v < 2.5))) throw new Error('--eye wants metres, as --eye H14=1.5');
const FAR = !!a.far;
// (--sides) degrees to each side (as 90>40: turned that far by way of 90 on the same side), and how far the stand-in stands
const SIDES = a.sides === undefined || a.sides === true ? [] : String(a.sides).split(',').map((q) => { const [f, t] = String(q).split('>').map(Number); return t === undefined ? { deg: f, from: null } : { deg: t, from: f }; }).filter((q) => q.deg > 0 && q.deg <= 180 && (q.from === null || (q.from > 0 && q.from <= 180))), SIDE_M = 3;
const CORNER = [54, 55, 56, 57, 56, 55, 54], ROUND = Math.min(45, Math.max(1, +a.round || 5));   // (--prompt) the steps past a corner of the shell and back, and the step of the whole turn (--round 10), degrees
const BAND = a.band ? String(a.band).split(',').map(Number) : null;      // a trial of another band (see --band): the game's file is not touched
if (BAND && !(BAND.length === 4 && BAND.every(Number.isFinite))) throw new Error('--band wants four numbers, as stage.hide.band');
const high = (v) => Math.min(2.2, Math.max(0.8, +v || 1.7));
const HEADS = [...new Set((a.head && a.head !== true ? [a.head] : String(a.heads).split(',')).map(high))];   // the emulated head over the play space's floor, m
const HELD = Math.max(4, +a.held || 12);                                 // the night's time at every measure, s
const RIGHT_REST = [0.2, 1.3, -0.25];                                     // the emulated right hand at rest (RIGHT_REST of tools/xrtest.mjs), m
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const u8 = (name) => { const b = fs.readFileSync(path.join(ROOT, 'data', name)); return new Uint8Array(b.buffer, b.byteOffset, b.length); };
const { XR } = await import('../src/xr/numbers.js');
const { placesFor: viewOf } = await import('./play-hidestood.mjs');       // the hand-play checker's own places (read only)
const SQUARE = 4, BY = 12, SQUARES = 12, MEAN = 16;                       // the bar (the lead, Dec 12, 10:54 PM MT)
// Where the prompt's board lies against the opening of the dark shell (src/xr/words.js, hide.js), worked out from the numbers the
// page's state gives: nine points of the board (corners, middles of the edges, middle) in the shell's own space; how much black
// lies between the board and the opening with its soft edges, in the opening's plane; and how many straight lines from nine
// places of a head inside the shell (at rest; leaned `leanTo` to each side, forward and back; 0.3 m higher and lower; lower and
// leaned) through those points go on to the opening.
const boardAgainstOpening = (pr, hd, far, leanTo) => {
  if (!pr || !hd?.on || !hd.place || !hd.soft) return null;
  const L = (hd.look * Math.PI) / 180, R = [Math.cos(L), -Math.sin(L)], F = [-Math.sin(L), -Math.cos(L)], br = [Math.cos(pr.yaw), -Math.sin(pr.yaw)];
  const local = (p) => { const d = [p[0] - hd.place[0], p[1] - hd.place[1], p[2] - hd.place[2]]; return [d[0] * R[0] + d[2] * R[1], d[1], d[0] * F[0] + d[2] * F[1]]; };   // m to the right, up, out towards the opening
  const pts = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) pts.push(local([pr.x + (br[0] * i * pr.wide) / 2, pr.y + (j * pr.high) / 2, pr.z + (br[1] * i * pr.wide) / 2]));
  const box = { x: [-(hd.left + hd.soft.left), hd.right + hd.soft.right], y: [-(hd.under + hd.soft.under), hd.over + hd.soft.over] };
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), ds = pts.map((p) => p[2]);
  const gap = Math.max(box.x[0] - Math.max(...xs), Math.min(...xs) - box.x[1], box.y[0] - Math.max(...ys), Math.min(...ys) - box.y[1]);
  const heads = [[0, 0, 0], [leanTo, 0, 0], [-leanTo, 0, 0], [0, 0, leanTo], [0, 0, -leanTo], [0, 0.3, 0], [0, -0.3, 0], [leanTo * 0.7, -0.3, leanTo * 0.7], [-leanTo * 0.7, -0.3, leanTo * 0.7]];
  let through = 0;
  for (const h of heads) for (const p of pts) {
    const dz = p[2] - h[2]; if (dz <= 1e-9) continue;                     // a line that does not go towards the opening's wall
    const t = (far - h[2]) / dz, x = h[0] + (p[0] - h[0]) * t, y = h[1] + (p[1] - h[1]) * t;
    if (x > box.x[0] + 1e-6 && x < box.x[1] - 1e-6 && y > box.y[0] + 1e-6 && y < box.y[1] - 1e-6) through++;
  }
  return { wall: pr.wall, inPlane: ds.every((d) => Math.abs(d - far) < 1e-4), out: Math.min(...ds), gap, through, lines: heads.length * pts.length,
    top: Math.max(...ys), bottom: Math.min(...ys), left: Math.min(...xs), right: Math.max(...xs), wide: pr.wide, high: pr.high, at: [pr.x, pr.y, pr.z], box };
};
const THEM = [{ id: 'statue', name: 'the Statue' }, { id: 'lamp', name: 'the Lamplighter' }, { id: 'listener', name: 'the Listener' }];

// ---- before a page is opened: where to stand for each spot, where the stand-in stands, which spots each night shuts ----
try { execFileSync(process.execPath, [path.join(ROOT, 'tools/xrreach.mjs')], { cwd: ROOT, stdio: 'ignore' }); } catch { /* it says FAIL when a thing has no place; its table is written all the same */ }
const REACH_ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'out/work/xrreach.json'), 'utf8')).rows;
const rowOf = (kind, code) => REACH_ROWS.find((q) => q.kind === kind && q.code === code) ?? null;
const free = u8('free.u8'), NX = 600, NY = 400, RES = 0.1, HALF = RULES.hand.body;
const isFree = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1; };
const ok = (x, z) => isFree(x - HALF, z - HALF) && isFree(x + HALF, z - HALF) && isFree(x - HALF, z + HALF) && isFree(x + HALF, z + HALF);
const roomAt = (x, z) => map.rooms.find((q) => q.rects.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && z >= y0 && z <= y1))?.id ?? null;
const { makeWorld, createSim } = await import('../src/sim/night.js');
const { makePaths } = await import('../src/sim/paths.js');
const sim = createSim(makeWorld({ nav, sight: u8('sight.u8'), paths: makePaths(nav, { keep: 1500 }) }));
const ALL_HIDES = nav.hides.map((h) => h.code).filter((c) => !ONLY || ONLY.includes(c)), MOST_NIGHTS = 240;
const shutIn = (nightNo) => { const cfg = structuredClone(RULES); delete cfg._from; const n = sim.openNight(cfg, null, (SEED + nightNo - 1) >>> 0, { tell: true, wish: false }); return nav.hides.map((h) => h.code).filter((_, i) => !n.hideOpen[i]); };
// one night for each spot at each height: a night takes the first spot still to do that it has open. With --only (a few spots)
// it takes, of those it has open, the one shut in most of the next eight nights, so that fewer nights pass with nothing to do
const JOBS = ALL_HIDES.flatMap((code) => HEADS.map((head) => ({ code, head })));
const AHEAD = ONLY ? 8 : 0;
const PLAN = []; { const left = [...JOBS]; for (let k = 1; k <= MOST_NIGHTS && left.length; k++) { const shut = shutIn(k), rare = (j) => { let n = 0; for (let d = 1; d <= AHEAD; d++) if (shutIn(k + d).includes(j.code)) n++; return n; }; let at = -1, most = -1; left.forEach((j, i) => { if (shut.includes(j.code)) return; const n = rare(j); if (n > most) { most = n; at = i; } }); const job = at >= 0 ? left.splice(at, 1)[0] : null; PLAN.push({ night: k, shut, todo: job ? [job.code] : [], head: job?.head ?? HEADS[0] }); } }
const NIGHTS = PLAN.length;
// the stand-in's place for each spot: the nearest the hand-play checker takes (3 m, or the spot's one place); with --far the furthest (6 m where the view holds one)
const VIEW = Object.fromEntries(map.hides.map((m) => { const V = viewOf(m), near = V.places.length ? V.places.reduce((x, y) => ((FAR ? y.metres > x.metres : y.metres < x.metres) ? y : x)) : null; return [m.code, { m, middle: V.middle, towards: V.look, place: near }]; }));

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, plan: PLAN, bar: { squarePixels: SQUARE, differsByMoreThan: BY, squares: SQUARES, meanDifference: MEAN }, heads: HEADS, theNightsTimeHeldAt: HELD, theRightHandAtRest: RIGHT_REST, bandTried: BAND, lines, measures };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;
const NAME = a.name ? '-' + String(a.name).replace(/[^a-z0-9-]/gi, '') : '', DIR_REL = `out/work/hides${NAME}`, JSON_REL = `out/work/xrhides${NAME}.json`;
const DIR = path.join(ROOT, DIR_REL);
fs.mkdirSync(DIR, { recursive: true });

const site = await serve({ dist: !!a.dist });
const browser = await launch();
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
    return page;
  },
};
let errors = [], stoppedAt = null;
const spots = [], nights = [];
out.spots = spots; out.nights = nights;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  // what the page is drawn from, said as it is: the commit, and whether files under src/, data/, config/ or public/ differ from it
  { let dirty = ''; try { dirty = execFileSync('git', ['status', '--porcelain', '--', 'src', 'data', 'config', 'public'], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { dirty = '?'; }
    out.drawnFrom = a.dist ? `dist/, built at commit ${out.commit ?? '?'}` : `commit ${out.commit ?? '?'}${dirty ? ' and changes not committed yet' : ''}`; }
  const xr = (f, arg) => page.evaluate(f, arg);
  if (a.slot) { await xr(() => { window.__gameXR.numbers.hide.byBand = false; }); out.slot = true; }
  if (a.own) { await xr(() => { window.__gameXR.numbers.hide.eye = false; }); out.theEyeInASpotIsThePlayersOwn = true; }
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const night = () => xr(() => window.__game.night());
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [hand, id, v]);
  const press = (hand, id) => xr(([h, i]) => window.__t.press(h, i), [hand, id]);
  const handAt = (x, z, y = 1.0) => xr(([x, z, y]) => window.__t.hand(x, z, y), [x, z, y]);
  const standAt = (x, z, lookDeg) => xr(([x, z, l]) => window.__t.stand(x, z, l), [x, z, lookDeg]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));
  // what a hand does in several steps, and one stand-in's three pictures, are done on the page in one go: each question to the
  // page waits for the picture being drawn
  await xr(([SQUARE, SQUARES, MEAN]) => {
    const X = window.__gameXR, H = window.__headset;
    // one picture of both eyes, as the headset is given it: each eye's brightness in squares, and the picture itself
    const grid = async () => {
      const p = await X.picture('image/png'); const im = new Image(); im.src = p.url; await im.decode();
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
      const w = Math.floor(im.width / 2), h = im.height, W = Math.floor(w / SQUARE), Hh = Math.floor(h / SQUARE);
      return { state: p.state, canvas: c, eyes: [0, 1].map((e) => {
        const d = g.getImageData(e * w, 0, w, h).data, v = new Float64Array(W * Hh);
        for (let y = 0; y < Hh * SQUARE; y++) for (let x = 0; x < W * SQUARE; x++) { const k = (y * w + x) * 4; v[Math.floor(y / SQUARE) * W + Math.floor(x / SQUARE)] += (0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]) / (SQUARE * SQUARE); }
        return { v, W, H: Hh, w, h };
      }) };
    };
    // the hand-play checker's measure (tools/play-lib.mjs differ), an eye at a time
    const differ = (P, Q, by, keep = false) => P.eyes.map((A, e) => {
      const B = Q.eyes[e]; let n = 0, sum = 0, most = 0, la = 0, lb = 0, x0 = A.W, y0 = A.H, x1 = -1, y1 = -1; const cells = [];
      for (let k = 0; k < A.v.length; k++) { const d = Math.abs(A.v[k] - B.v[k]); if (d > by) { n++; if (keep) cells.push(k); sum += d; most = Math.max(most, d); la += A.v[k]; lb += B.v[k]; const x = k % A.W, y = Math.floor(k / A.W); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
      const f = (v) => +v.toFixed(1);
      return { squares: A.v.length, changed: n, meanDifference: n ? f(sum / n) : 0, greatestDifference: f(most), itsBrightness: n ? f(la / n) : null, behindIt: n ? f(lb / n) : null, box: n ? [x0 / A.W, y0 / A.H, (x1 + 1) / A.W, (y1 + 1) / A.H].map((v) => +v.toFixed(3)) : null, ...(keep ? { across: A.W, cells } : {}) };
    });
    window.__t = {
      headY: 1.7,
      // the head at this height from now on, level; the right hand low at rest, straight ahead
      set: (y, rest) => { window.__t.headY = y; H.position.set(0, y, 0); H.quaternion.set(0, 0, 0, 1); const c = H.controllers.right; c.position.set(...rest); c.quaternion.set(0, 0, 0, 1); },
      // the night's time brought to `held` seconds (the next four seconds if the night is already past it), as the hand-play
      // checker holds it: a step at a time to the edge of a step of the rules, then whole steps of the rules, and from there
      // a step of the body a picture (the hold is left at 1)
      toTime: async (held) => {
        const t = () => window.__game.night().t, t0 = t(); let singles = 0, more = 0;
        X.hold(true, 1); while (t() === t0 && singles < 20) { await X.after(1); singles++; }
        const edge = t(), want = Math.max(held, Math.ceil((edge + 0.25) / 4) * 4); let left = Math.round((want - edge) * 60);
        if (left >= 60) { X.hold(true, 60); await X.after(Math.floor(left / 60) * 60); left %= 60; }
        if (left > 0) { X.hold(true, 15); await X.after(left); }
        X.hold(true, 1); while (t() < want && more < 20) { await X.after(1); more++; }
        const st = X.state();
        return { wanted: want, t: t(), insideAt: t0, stepsToTheEdge: singles, stepsMore: more, phase: st.phase, game: st.game.phase, nightSteps: st.counts.nightSteps };
      },
      press: async (hand, id) => { const c = H.controllers[hand]; c.setButtonValueImmediate(id, 1); await X.after(1); c.setButtonValueImmediate(id, 0); return X.after(1); },
      // what of the picture is the hands, as the tool leaves them: the picture against the same instant with the hands' shapes left out;
      // squares that differ by more than 1 of 255 (a hand in the dark of a spot is faint), and by more than 12 as a stand-in is counted
      handsIn: async () => {
        const A = await grid(), parts = X.handsOut ? X.handsOut(true) : 0, B = await grid(); if (X.handsOut) X.handsOut(false);
        return { partsLeftOut: parts, steps: [A.state.step, B.state.step], eyes: differ(A, B, 1), asAStandInIsCounted: differ(A, B, 12), drawnOverTheController: A.state.hands.rest ?? null, lowest: A.state.hands.lowest ?? null };
      },
      // (--hands) the two hands held somewhere, in the play space: the picture, and the same instant with the hands' shapes left out
      // holds: [name, left [x, y, z], right [x, y, z], with the flashlight on]
      hands: async (holds) => {
        const L = H.controllers.left, R = H.controllers.right, keep = [L.position.clone(), R.position.clone()], res = [];
        for (const [name, l, rt, lit] of holds) {
          L.position.set(...l); R.position.set(...rt);
          if (lit) await window.__t.press('right', 'trigger');
          await X.after(3);
          const A = await grid(), parts = X.handsOut(true), B = await grid(); X.handsOut(false);
          const d = differ(A, B, 12), st = A.state;
          res.push({ name, left: l, right: rt, steps: [A.state.step, B.state.step], partsLeftOut: parts, eyes: d, fainter: differ(A, B, 2), seen: d.map((e) => e.changed >= SQUARES && e.meanDifference >= MEAN),
            lowest: st.hands.lowest, drawnOverTheController: st.hands.rest, grip: st.hands.left?.[1] ?? null, rightAt: st.hands.rightAt?.[1] ?? null, light: st.torch?.pos?.[1] ?? null, lightDrawn: st.torch?.on ?? null, flashlight: st.game.torch,
            rig: st.rig.y, eye: st.body.eye, black: st.veil.dark, lightUnder: st.counts.lightUnder, beamUnder: st.counts.beamUnder, jpg: A.canvas.toDataURL('image/jpeg', 0.88) });
          if (lit) await window.__t.press('right', 'trigger');
        }
        L.position.copy(keep[0]); R.position.copy(keep[1]); await X.after(2);
        return res;
      },
      // (--sides) the picture as it is now, and how much of each eye's picture is not black (a square brighter than 2 of 255)
      shot: async () => { const A = await grid(); return { step: A.state.step, head: A.state.head, hide: A.state.hide, prompt: { wall: A.state.words?.at?.prompt?.wall ?? null, eyes: X.promptIn?.() ?? null }, notBlack: A.eyes.map((E) => { let n = 0; for (const v of E.v) if (v > 2) n++; return +(n / E.v.length).toFixed(3); }), jpg: A.canvas.toDataURL('image/jpeg', 0.88) }; },
      // the head turned by so many degrees where it is (0: level and straight, as the game leaves it)
      turn: async (deg) => { const t = (deg * Math.PI) / 360; H.quaternion.set(0, Math.sin(t), 0, Math.cos(t)); return X.after(2); },
      // (--prompt) the head turned by so many degrees where it is: the wall the prompt's board lies on and where it is in each eye's picture
      promptAt: async (deg) => { const st = await window.__t.turn(deg); return { yaw: st.head.yaw, look: st.hide.look, wall: st.words?.at?.prompt?.wall ?? null, eyes: X.promptIn?.() ?? null }; },
      stand: async (x, z, look) => { H.position.set(0, window.__t.headY, 0); H.quaternion.set(0, 0, 0, 1); if (!X.place(x, z, look)) return null; return X.after(2); },
      // the left hand at a point of the map (the game's hand is at the controller's grip: it is read and the controller put right once)
      hand: async (x, z, y) => {
        const put = (wx, wz) => { const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), dx = wx - st.rig.x, dz = wz - st.rig.z; H.controllers.left.position.set(c * dx - s * dz, y, s * dx + c * dz); };
        put(x, z); let q = await X.after(1);
        if (q.hands.left) { const ex = q.hands.left[0] - x, ez = q.hands.left[2] - z; if (Math.hypot(ex, ez) > 1e-3) { put(x - ex, z - ez); q = await X.after(1); } }
        return q;
      },
      untilGame: async (phase, most, per, back) => { X.hold(true, per); let st = X.state(); const end = st.step + most; while (st.game.phase !== phase && st.phase === 'night' && st.step < end) st = await X.after(per); X.hold(true, back); return st; },
      // one creature's stand-in stood at a place facing the hidden player: the picture, the same instant again, and the same
      // instant with it left out; then it is let go
      look: async (i, place, spot) => {
        const stood = window.__game.stand(i, place[0], place[1], spot[0], spot[1]);
        if (stood !== true) return { stood };
        await X.after(2);
        const dr = window.__game.screen().creatures[i], n = window.__game.night();
        const A = await grid(), A2 = await grid(), parts = X.leaveOut(i, true), B = await grid(); X.leaveOut(i, false);
        const letGo = window.__game.stand(i); await X.after(1);
        const d = differ(A, B, 12, true);     // with the squares that count: `cells`, numbered along the rows of `across` squares
        return { stood, letGo, parts, drawnAt: [dr.at[0], dr.at[2]], drawn: dr.shown, steps: [A.state.step, A2.state.step, B.state.step], st: A.state,
          rules: { t: n.t, phase: n.phase, over: n.over, hidden: n.player.hidden, flashlight: n.player.flashlight, lit: n.lit, awake: n.creatures[i].awake, at: [n.creatures[i].x, n.creatures[i].z], effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe }, broken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code) },
          eyes: d, fainter: differ(A, B, 2), twice: differ(A, A2, 12), twiceFainter: differ(A, A2, 2), madeOut: d.map((e) => e.changed >= SQUARES && e.meanDifference >= MEAN),
          jpg: A.canvas.toDataURL('image/jpeg', 0.88), without: B.canvas.toDataURL('image/jpeg', 0.88) };
      },
    };
  }, [SQUARE, SQUARES, MEAN]);
  const untilGame = (phase, most = 900) => xr(([p, m, b]) => window.__t.untilGame(p, m, 60, b), [phase, most, PER]);

  // ---- into the headset ----
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  // hiding by hand (src/xr/way.js, from xr-38 on): the left hand takes the edge in play and does what the spot asks, getting in or
  // out, and is put back where it was held; with ?xrway=0 the left trigger as before
  await installHand(page, HEADS[0]);
  const byEdge = async () => (N.way?.on ? xr(async () => { const g = await window.__fx.hide(); return { did: g.did, kind: g.kind ?? null, far: g.far ?? null, why: g.why ?? null }; }) : (await press('left', 'trigger'), { did: true, byTrigger: true }));
  await holdAt(PER);
  const setUp = (head) => xr(([y, rest]) => window.__t.set(y, rest), [head, RIGHT_REST]);
  await setUp(HEADS[0]);
  const startNight = async (length, head) => {
    await xr(([length, times, band]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = length; if (band) R.stage.hide.band = band; }, [length, nav.jobs.map(() => 100000), BAND]);
    await setUp(head);
    await holdAt(60); await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 60); await holdAt(PER);
    await button('right', 'trigger', 1); const st = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
    await after(2);
    return st.phase === 'night';
  };
  const placesFor = (code, x, z, node, rings = [0.6, 0.9, 1.2]) => {
    const row = rowOf('hide', code);
    return [...(row?.from ? [row.from] : []), ...(row?.itsPoint ? [row.itsPoint] : []), ...(node ? [node] : []), ...rings.flatMap((d) => [...Array(8)].map((_, k) => [x + Math.cos((k * Math.PI) / 4) * d, z + Math.sin((k * Math.PI) / 4) * d]))];
  };
  const standFor = async (tries, x, z, good) => {
    for (const [px, pz] of tries) {
      if (!ok(px, pz)) continue;
      const s = await standAt(px, pz, lookAt(px, pz, x, z));
      if (!s) continue;
      if (s.phase !== 'night') return null;
      if (good(s)) return s;
    }
    return null;
  };
  const handFor = async (s, x, z, reach, fits) => {
    const d = Math.hypot(x - s.game.x, z - s.game.z) || 1e-9, u = [(x - s.game.x) / d, (z - s.game.z) / d];
    for (const within of [reach - 0.03, reach * 0.5, 0.05]) { const o = Math.max(0, d - within), q = await handAt(s.game.x + u[0] * o, s.game.z + u[1] * o); if (fits(q)) return q; }
    return null;
  };
  const onLine = (px, pz, x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / l2)) : 0; return [x0 + dx * t, z0 + dz * t]; };
  const turnApart = (p, q) => Math.abs(((p - q + 540) % 360) - 180);

  // ---- the nights ----
  let T = null;
  for (let nightNo = 1; nightNo <= NIGHTS; nightNo++) {
    const todo = PLAN[nightNo - 1].todo, last = nightNo === NIGHTS;
    if (!todo.length && !last) { /* a night with nothing to do is still played through: the next night's number follows it */ }
    const length = HELD + 8, head = PLAN[nightNo - 1].head;   // room for a measure at the next four seconds and for getting out
    const began = await startNight(length, head);
    if (!began) { nights.push({ night: nightNo, began: false }); stoppedAt = `night ${nightNo} did not start on the trigger`; break; }
    T ??= await xr(() => window.__game.things());
    // a trial's eye heights (--eye), given to the game's hides of this page once
    if (nightNo === 1 && Object.keys(EYES).length) out.eyesOfTheTrial = await xr(([E, hides]) => hides.filter((h) => h.code in E).map((h) => window.__gameXR.hideEye(h.i, E[h.code])), [EYES, T.hides.map((h) => ({ i: h.i, code: h.code }))]);
    const open = (await night()).hides.open, info = { night: nightNo, began: true, seconds: length, head, spot: todo[0] ?? null, asPlanned: T.hides.every((h) => open.includes(h.code) === !PLAN[nightNo - 1].shut.includes(h.code)) };
    nights.push(info); tell(`night ${nightNo} of ${NIGHTS} began (${length} s long): ${todo[0] ?? 'no spot'}, the head ${head} m up`);
    for (const h of T.hides) {
      if (!todo.includes(h.code)) continue;
      const V = VIEW[h.code], rec = { code: h.code, headOverTheFloor: head, name: h.name, kind: V.m.kind, posture: V.m.posture, room: V.m.room, night: nightNo, hiddenPlayer: [V.m.x, V.m.y], middleOfTheView: V.middle, towards: V.towards, place: V.place, creatures: {} };
      spots.push(rec);
      if (!open.includes(h.code)) { rec.why = 'the page has this spot shut in the night the rules were worked out to have it open'; continue; }
      const s = await standFor(placesFor(h.code, h.x, h.z, h.node), h.x, h.z, (q) => q.game.focus?.kind === 'hide' && q.game.focus.i === h.i);
      if (!s) { if ((await state()).phase !== 'night') { rec.why = 'the night ended before this spot'; break; } rec.why = 'no place found from which the game takes it as the thing in front'; continue; }
      const [tx, tz] = onLine(s.game.x, s.game.z, h.x, h.z, h.spot[0], h.spot[1]);
      const hand = await handFor(s, tx, tz, XR.hand.reach, (q) => q.hands.near?.kind === 'hide' && q.hands.near.i === h.i);
      if (!hand) { rec.why = 'the hand was not taken as at it'; continue; }
      rec.wentIn = await byEdge();
      const inside = await untilGame('hidden');
      // the left hand back at the side, and half a second for the flashlight to go off and the black of getting in to lift
      await xr(() => window.__headset.controllers.left.position.set(-0.2, 1.0, -0.1));
      const in2 = await after(30), n2 = await night();
      rec.in = { phase: inside.game.phase, rules: n2.player.hidden, flashlight: in2.game.torch, lightDrawn: in2.torch?.on ?? null, shell: in2.hide.on, opening: in2.hide.on ? { wide: in2.hide.wide, tall: r(in2.hide.tall, 3), over: r(in2.hide.over ?? in2.hide.tall / 2, 3), under: r(in2.hide.under ?? in2.hide.tall / 2, 3), byTheGamesBand: !!in2.hide.byBand, black: in2.hide.dim, towardsItsLookPoint: in2.hide.aimed, at: in2.hide.at?.map((v) => r(v)) } : null,
        head: { x: r(in2.head.x), y: r(in2.head.y), z: r(in2.head.z), yaw: r(in2.head.yaw, 1) }, gamesEye: r(in2.game.eye), eye: r(in2.body.eye, 4), theSpotsEye: in2.body.hideEye ?? null, theRig: r(in2.rig.y, 4), handsOverTheGamesFloor: { left: in2.hands.left ? r(in2.hands.left[1]) : null, right: in2.hands.rightAt ? r(in2.hands.rightAt[1]) : null }, headOffTheOpening: in2.hide.on ? r(turnApart(in2.head.yaw, in2.hide.look), 1) : null, black: in2.veil.dark, lit: n2.lit };
      // the prompt's board against the opening, as the game leaves the head
      { const b = boardAgainstOpening(in2.words?.at?.prompt, in2.hide, XR.hide.far, XR.hide.leanTo);
        rec.in.prompt = b ? { words: in2.words.promptLines.at(-1) ?? '', wall: b.wall, inTheOpeningsPlane: b.inPlane, blackBetween: r(b.gap, 3), linesThroughItToTheOpening: b.through, lines: b.lines, wide: r(b.wide, 3), high: r(b.high, 3), topUnderTheEyes: r(-b.top, 3), bottomUnderTheEyes: r(-b.bottom, 3) } : null;
        rec.in.sides = in2.hide.on && Number.isFinite(in2.hide.left) ? { left: r(in2.hide.left, 3), right: r(in2.hide.right, 3), degrees: [r(degOf(Math.atan(in2.hide.left / XR.hide.far)), 1), r(degOf(Math.atan(in2.hide.right / XR.hide.far)), 1)] } : null; }
      rec.gotIn = rec.in.phase === 'hidden' && rec.in.rules === h.code;
      rec.lookedOut = rec.gotIn && rec.in.flashlight === false && rec.in.lightDrawn === false && rec.in.shell === true && rec.in.headOffTheOpening <= 1 && rec.in.black < 0.01;
      // the night's time to HELD seconds; from here a step of the body a picture, so the three stand-ins are measured within a quarter second
      if (rec.gotIn) { rec.theNightsTimeIsHeldAt = await xr((held) => window.__t.toTime(held), HELD); rec.theRightHand = await xr(() => { const p = window.__headset.controllers.right.position; return [p.x, p.y, p.z]; }); }
      const HT = rec.theNightsTimeIsHeldAt, TAG = String(Math.round(head * 100));
      if (rec.gotIn && V.place) {
        for (let i = 0; i < THEM.length; i++) {
          const g = await xr(([i, place, spot]) => window.__t.look(i, place, spot), [i, V.place.place, [V.m.x, V.m.y]]);
          if (g.stood !== true) { rec.creatures[THEM[i].id] = { why: `the game did not stand ${THEM[i].name} (stand gave ${JSON.stringify(g.stood)})` }; continue; }
          const file = path.join(DIR, `${h.code}-${THEM[i].id}-${TAG}.jpg`); fs.writeFileSync(file, Buffer.from(g.jpg.split(',')[1], 'base64'));
          if (a.without) fs.writeFileSync(path.join(DIR, `${h.code}-${THEM[i].id}-${TAG}-without.jpg`), Buffer.from(g.without.split(',')[1], 'base64'));
          const fromStood = Math.hypot(g.drawnAt[0] - V.place.place[0], g.drawnAt[1] - V.place.place[1]), itsRoom = roomAt(g.drawnAt[0], g.drawnAt[1]);
          const fair = g.rules.phase === 'night' && !g.rules.over && g.rules.hidden === h.code && g.rules.flashlight === false && g.st.game.torch === false && g.st.torch?.on === false && g.st.hide.on === true
            && !g.rules.lit.includes(V.m.room) && !g.rules.lit.includes(itsRoom) && !g.rules.effects.dark && !g.rules.effects.haze && !g.rules.effects.strobe && g.rules.broken.length === 0
            && HT.t === HT.wanted && g.rules.t >= HT.wanted && g.rules.t <= HT.wanted + 0.25 && g.rules.awake === false && g.drawn === true && fromStood <= 0.05 && g.parts > 0 && g.steps.every((v) => v === g.steps[0]);
          rec.creatures[THEM[i].id] = { metres: V.place.metres, degreesFromTheMiddle: V.place.degrees, place: V.place.place, itsRoom, drawnAt: g.drawnAt.map((v) => r(v)), metresFromWhereItWasStood: r(fromStood), partsLeftOut: g.parts, steps: g.steps, rules: g.rules,
            flashlight: g.st.game.torch, lightDrawn: g.st.torch?.on ?? null, shell: g.st.hide.on, fair, eyes: g.eyes, fainter: g.fainter, theSameInstantDrawnTwice: g.twice, theSameInstantDrawnTwiceFainter: g.twiceFainter, madeOut: g.madeOut, madeOutInBothEyes: g.madeOut.every(Boolean),
            nothingOfItInThePicture: g.fainter.every((e) => e.changed === 0), picture: path.relative(ROOT, file) };
        }
      }
      // not judged, a measure: where the stand-in stands 30 degrees or more off the middle of the view, the same again with the
      // head turned to it, as a player turns his head (the bar is held to the head as the game leaves it)
      if (rec.gotIn && V.place && Math.abs(V.place.degrees ?? 0) >= 30) {
        const to = lookAt(V.m.x, V.m.y, V.place.place[0], V.place.place[1]), by = ((to - in2.head.yaw + 540) % 360) - 180;
        let tq = await xr((d) => window.__t.turn(d), by);
        if (turnApart(tq.head.yaw, to) > 2) tq = await xr((d) => window.__t.turn(d), -by);
        rec.turned = { headOffTheStandIn: r(turnApart(tq.head.yaw, to), 1), headOffTheOpening: r(turnApart(tq.head.yaw, tq.hide.look), 1), promptOn: tq.words?.at?.prompt?.wall ?? null, creatures: {} };
        if (rec.turned.headOffTheStandIn <= 2) for (let i = 0; i < THEM.length; i++) {
          const g = await xr(([i, place, spot]) => window.__t.look(i, place, spot), [i, V.place.place, [V.m.x, V.m.y]]);
          if (g.stood !== true) continue;
          const file = path.join(DIR, `${h.code}-${THEM[i].id}-${TAG}-head-turned.jpg`); fs.writeFileSync(file, Buffer.from(g.jpg.split(',')[1], 'base64'));
          rec.turned.creatures[THEM[i].id] = { eyes: g.eyes, madeOut: g.madeOut, madeOutInBothEyes: g.madeOut.every(Boolean), theSameInstantDrawnTwice: g.twice, steps: g.steps, picture: path.relative(ROOT, file) };
        }
        await xr(() => window.__t.turn(0));
      }
      // (--sides) not judged, a look: the head turned to each side of the middle of the view, each stand-in 3 m away on that line
      if (SIDES.length && rec.gotIn) {
        const m = V.m, L = V.towards, ul = Math.hypot(L[0] - m.x, L[1] - m.y), u0 = [(L[0] - m.x) / ul, (L[1] - m.y) / ul]; rec.sides = [];
        const whole = (P) => (P?.eyes ? P.eyes.map((e) => (e.whole ? 'whole' : e.ahead ? `NOT whole (${e.across.join(' to ')} across)` : 'behind the eye')).join(' | ') : 'not read');
        { const s0 = await xr(() => window.__t.shot()), file = path.join(DIR, `${h.code}-side-none-0-${TAG}.jpg`); fs.writeFileSync(file, Buffer.from(s0.jpg.split(',')[1], 'base64'));
          rec.rest = { headOffTheOpening: r(turnApart(s0.head.yaw, s0.hide.look), 1), prompt: s0.prompt, notBlack: s0.notBlack, picture: path.relative(ROOT, file) };
          tell(`night ${nightNo}: ${h.code} the head as the game leaves it (${rec.rest.headOffTheOpening} off the opening): the prompt on the ${s0.prompt.wall ?? 'no'} wall, ${whole(s0.prompt)}`); }
        for (const { deg, from } of SIDES) for (const sg of [1, -1]) {
          const q = (sg * deg * Math.PI) / 180, place = [m.x + (u0[0] * Math.cos(q) - u0[1] * Math.sin(q)) * SIDE_M, m.y + (u0[0] * Math.sin(q) + u0[1] * Math.cos(q)) * SIDE_M].map((v) => r(v));
          const to = lookAt(m.x, m.y, place[0], place[1]), by0 = ((to - in2.head.yaw + 540) % 360) - 180;
          let by = by0, tq = await xr((d) => window.__t.turn(d), by);
          if (turnApart(tq.head.yaw, to) > 2) { by = -by0; tq = await xr((d) => window.__t.turn(d), by); }
          if (from) { await xr((d) => window.__t.turn(d), (by * from) / deg); tq = await xr((d) => window.__t.turn(d), by); }   // by way of `from` degrees on the same side
          const side = by > 0 ? 'left' : 'right', tag = `side-${side}-${deg}${from ? `-from-${from}` : ''}-${TAG}`;   // the headset turned about its own up: more than 0 is to the left
          const sh = await xr(() => window.__t.shot()); fs.writeFileSync(path.join(DIR, `${h.code}-${tag}.jpg`), Buffer.from(sh.jpg.split(',')[1], 'base64'));
          const S = { degrees: deg, byWayOf: from, side, headTurnedBy: r(by, 1), place, metres: SIDE_M, freeFloor: isFree(place[0], place[1]), room: roomAt(place[0], place[1]), headOffThePlace: r(turnApart(tq.head.yaw, to), 1), headOffTheOpening: r(turnApart(tq.head.yaw, tq.hide.look), 1),
            prompt: sh.prompt, notBlack: sh.notBlack, picture: path.relative(ROOT, path.join(DIR, `${h.code}-${tag}.jpg`)), creatures: {} };
          for (let i = 0; i < THEM.length && !a.prompt; i++) {
            const g = await xr(([i, place, spot]) => window.__t.look(i, place, spot), [i, place, [m.x, m.y]]);
            if (g.stood !== true) { S.creatures[THEM[i].id] = { why: `the game did not stand ${THEM[i].name} there (stand gave ${JSON.stringify(g.stood)})` }; continue; }
            const file = path.join(DIR, `${h.code}-${THEM[i].id}-${tag}.jpg`); fs.writeFileSync(file, Buffer.from(g.jpg.split(',')[1], 'base64'));
            if (a.without) fs.writeFileSync(path.join(DIR, `${h.code}-${THEM[i].id}-${tag}-without.jpg`), Buffer.from(g.without.split(',')[1], 'base64'));
            S.creatures[THEM[i].id] = { drawnAt: g.drawnAt.map((v) => r(v)), drawn: g.drawn, partsLeftOut: g.parts, eyes: g.eyes, fainter: g.fainter, madeOut: g.madeOut, madeOutInBothEyes: g.madeOut.every(Boolean), theSameInstantDrawnTwice: g.twice, steps: g.steps, theNightsTime: g.rules.t, hidden: g.rules.hidden, flashlight: g.rules.flashlight, awake: g.rules.awake, picture: path.relative(ROOT, file) };
          }
          rec.sides.push(S); tell(`night ${nightNo}: ${h.code} turned ${deg} degrees to the ${side}${from ? ` by way of ${from}` : ''} (the head ${S.headOffTheOpening} off the opening; not black ${S.notBlack.join(' | ')}; the prompt on the ${S.prompt.wall ?? 'no'} wall, ${whole(S.prompt)})${a.prompt ? '' : `: ${THEM.map((c) => { const e = S.creatures[c.id]; return `${c.id} ${e.eyes ? e.eyes.map((x) => `${x.changed} by ${x.meanDifference}`).join(' | ') : 'not stood'}`; }).join('; ')}`}`);
        }
        // (--prompt) no picture, the door alone: the head turned step by step past a corner of the shell and back, and round from 0 to 180
        // degrees, to each side
        if (a.prompt) {
          const at = async (d) => { const g = await xr((d) => window.__t.promptAt(d), d); return { degrees: Math.abs(d), headOffTheOpening: r(turnApart(g.yaw, g.look), 1), wall: g.wall, eyes: g.eyes, whole: !!g.eyes && g.eyes.every((e) => e.whole) }; };
          rec.corner = {}; rec.round = {};
          for (const [side, sg] of [['left', 1], ['right', -1]]) {
            await xr(() => window.__t.turn(0)); rec.corner[side] = []; for (const d of CORNER) rec.corner[side].push(await at(sg * d));
            await xr(() => window.__t.turn(0)); rec.round[side] = []; for (let d = 0; d <= 180; d += ROUND) rec.round[side].push(await at(sg * d));
            tell(`night ${nightNo}: ${h.code} to the ${side}, past the corner and back: ${rec.corner[side].map((q) => `${q.degrees} ${q.wall ?? 'no'}${q.whole ? '' : ' NOT whole'}`).join(', ')}; round to 180 every ${ROUND}: whole in both eyes at ${rec.round[side].filter((q) => q.whole).length} of ${rec.round[side].length} steps`);
          }
        }
        await xr(() => window.__t.turn(0));
      }
      // what of the look's picture is the tool's own hands (a hand that rests on the floor of a spot that lowered the rig can be in it)
      if (rec.gotIn) rec.theHandsInThePicture = await xr(() => window.__t.handsIn());
      // (--hands) the hands in there: at the sides, reached down in front, in front of the face, and there with the flashlight on
      if (a.hands && rec.gotIn) {
        const holds = [['sides', [-0.25, head - 0.75, -0.05], [0.25, head - 0.75, -0.05], false], ['down', [-0.15, head - 0.9, -0.35], [0.15, head - 0.9, -0.35], false],
          ['face', [-0.12, head - 0.1, -0.35], [0.12, head - 0.1, -0.35], false], ['face-lit', [-0.12, head - 0.1, -0.35], [0.12, head - 0.1, -0.35], true]];
        const got = await xr((holds) => window.__t.hands(holds), holds);
        rec.hands = got.map(({ jpg, ...g }) => { const file = path.join(DIR, `${h.code}-hands-${g.name}-${TAG}.jpg`); fs.writeFileSync(file, Buffer.from(jpg.split(',')[1], 'base64')); return { ...g, picture: path.relative(ROOT, file) }; });
        tell(`night ${nightNo}: ${h.code}, head ${head} m, the hands: ${rec.hands.map((g) => `${g.name}: lowest ${r(g.lowest.left ?? NaN, 3)} and ${r(g.lowest.right ?? NaN, 3)} m, the light ${r(g.light ?? NaN, 3)} m, ${g.eyes.map((e) => e.changed).join(' | ')} squares`).join('; ')}`);
      }
      await holdAt(PER);
      rec.wentOut = await byEdge();
      const outSt = await untilGame('free');
      rec.out = outSt.game.phase;
      if (a.hands) { const o2 = outSt.phase === 'night' ? await after(30) : outSt; rec.handsOut = { drawnOverTheController: o2.hands.rest ?? null, floor: o2.hands.floor ?? null, lowest: o2.hands.lowest ?? null, lightUnder: o2.counts.lightUnder ?? null, beamUnder: o2.counts.beamUnder ?? null }; }
      tell(`night ${nightNo}: ${h.code}, head ${head} m, eye ${rec.in?.eye ?? '?'} m, ${rec.gotIn ? `in, the night at ${HT?.t} s` : 'NOT in'}; ${THEM.map((c) => { const q = rec.creatures[c.id]; return q?.eyes ? `${c.id} ${q.eyes.map((e) => `${e.changed} by ${e.meanDifference}`).join(' | ')}${q.fair ? '' : ' (not fair)'}` : `${c.id} -`; }).join('; ')}`);
      if (outSt.phase !== 'night') break;
    }
    if (!last) {
      await holdAt(60);
      await until((s) => s.phase !== 'night', (length + 30) * 60, 60);
      const title = await until((s) => s.phase === 'title' && s.words.screen === 'title', 3600, 60);
      await holdAt(PER);
      info.title = title.phase === 'title'; tell(`night ${nightNo} ran out; the title is back: ${info.title}`);
      if (!info.title) { stoppedAt = `night ${nightNo} did not come to 6 AM and back to the title (the game is at: ${title.phase})`; break; }
    }
  }
  out.endedAt = (await state()).phase;

  // ---- the sheet: all the spots on one picture, the left eye, the Statue's stand-in in it ----
  const tiles = spots.filter((q) => q.creatures.statue?.picture && q.headOverTheFloor === HEADS.at(-1)).map((q) => {
    const c = (id) => { const es = spots.filter((p) => p.code === q.code).map((p) => p.creatures[id]).filter((e) => e?.eyes); if (!es.length) return null; const least = es.flatMap((e) => e.eyes).reduce((x, y) => (y.changed < x.changed ? y : x)); return { changed: least.changed, by: least.meanDifference, made: es.length === HEADS.length && es.every((e) => e.madeOutInBothEyes), fair: es.every((e) => e.fair) }; };
    return { code: q.code, name: q.name, room: q.room, metres: q.creatures.statue.metres, degrees: q.creatures.statue.degreesFromTheMiddle, url: 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, q.creatures.statue.picture)).toString('base64'), them: THEM.map((t) => ({ name: t.name.replace('the ', ''), ...c(t.id) })) };
  }).sort((p, q) => Number(p.code.slice(1)) - Number(q.code.slice(1)));   // H1 to H23, whatever night each was got into
  if (tiles.length) {
    const sheet = await browser.newPage(); await sheet.goto('about:blank');
    const url = await sheet.evaluate(async ({ tiles, head, bright }) => {
      const COLS = 5, TW = 320, CAP = 66, TOP = 30 + 17 * (head.length - 1), rows = Math.ceil(tiles.length / COLS), c = document.createElement('canvas'); c.width = COLS * TW; c.height = TOP + rows * (TW + CAP);
      const g = c.getContext('2d'); g.fillStyle = '#101010'; g.fillRect(0, 0, c.width, c.height); g.textBaseline = 'top';
      const fit = (text, w) => { let t = text; while (t.length > 4 && g.measureText(t).width > w) t = t.slice(0, -2); return t === text ? t : t + '…'; };
      g.fillStyle = '#e8e8e8'; g.font = 'bold 17px sans-serif'; g.fillText(fit(head[0], c.width - 16), 8, 6);
      g.font = '13px sans-serif'; g.fillStyle = '#b8b8b8'; head.slice(1).forEach((t, i) => g.fillText(fit(t, c.width - 16), 8, 28 + 17 * i));   // each line of small print on a line of its own, so that none is cut
      for (let k = 0; k < tiles.length; k++) {
        const t = tiles[k], x = (k % COLS) * TW, y = TOP + Math.floor(k / COLS) * (TW + CAP), im = new Image(); im.src = t.url; await im.decode();
        if (bright > 1) g.filter = `brightness(${bright})`;
        g.drawImage(im, 0, 0, im.width / 2, im.height, x + 1, y, TW - 2, TW - 2); g.filter = 'none';
        const bad = t.them.filter((q) => q.made === false), word = (q) => (q.changed === undefined ? `${q.name} not stood` : `${q.name} ${q.changed} by ${q.by}${q.fair ? '' : ' (not fair)'}`);
        g.font = 'bold 13px sans-serif'; g.fillStyle = '#e8e8e8'; g.fillText(fit(`${t.code} ${t.name} (${t.room}), ${t.metres} m${t.degrees ? `, ${t.degrees}° off` : ''}`, TW - 8), x + 4, y + TW);
        g.font = '12px sans-serif'; g.fillStyle = '#b8b8b8'; g.fillText(fit(t.them.slice(0, 2).map(word).join(' · '), TW - 8), x + 4, y + TW + 16); g.fillText(fit(t.them.slice(2).map(word).join(' · '), TW - 8), x + 4, y + TW + 31);
        g.fillStyle = bad.length ? '#ff8a80' : '#9be29b'; g.fillText(fit(bad.length ? `NOT made out: ${bad.map((q) => q.name).join(', ')}` : 'made out: all three, in both eyes, at each height', TW - 8), x + 4, y + TW + 46);
      }
      return c.toDataURL('image/jpeg', 0.88);
    }, { tiles, bright: BRIGHT, head: [
      `Horror VR Game: the view from inside each hiding spot in the emulated headset, flashlight off (${tiles.length} of ${nav.hides.length} spots; left eye${BRIGHT > 1 ? `; shown ${BRIGHT} times as bright as drawn` : ', as drawn'})`,
      'In each picture the Statue\'s stand-in stands in the spot\'s view, facing the spot, at the metres said (the degrees are off the middle of the view). Under it, for each stand-in: squares that differ from the same',
      `instant without it, by their mean difference of 255, in the eye and at the height of the head (${HEADS.join(', ')} m) that has fewer; the picture: the head ${HEADS.at(-1)} m up.`,
      `Made out = ${SQUARES} squares of ${SQUARE} pixels or more, by ${MEAN} or more, in both eyes at ${HEADS.length > 1 ? 'every height' : 'that height'}. Window ${size.width} by ${size.height}; ${out.drawnFrom}; ${out.when.slice(0, 10)}.`] });
    fs.writeFileSync(path.join(DIR, 'sheet.jpg'), Buffer.from(url.split(',')[1], 'base64')); out.sheet = `${DIR_REL}/sheet.jpg`;
    await sheet.close();
  }
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

// ---- the lines ----
const why = stoppedAt ? `; ${stoppedAt}` : '', WANT = ALL_HIDES.length;
const HS = HEADS.map((h) => `${h} m`).join(' and at ');
const every = (code, f) => HEADS.every((hd) => spots.some((q) => q.code === code && q.headOverTheFloor === hd && f(q)));   // so at each height
const missing = JOBS.filter((j) => !spots.some((q) => q.code === j.code && q.headOverTheFloor === j.head)).map((j) => `${j.code} with the head at ${j.head} m`);
{ const inn = spots.filter((q) => q.gotIn), looked = spots.filter((q) => q.lookedOut), whole = ALL_HIDES.filter((c) => every(c, (q) => q.lookedOut));
  const not = spots.filter((q) => !q.lookedOut).map((q) => `${q.code} with the head at ${q.headOverTheFloor} m (${q.why ?? (q.gotIn ? `inside: flashlight ${q.in.flashlight ? 'on' : 'off'}, shell ${q.in.shell ? 'up' : 'not up'}, the head ${q.in.headOffTheOpening} degrees off the opening, black ${r(q.in.black)}` : 'not got into')})`);
  const kinds = [...new Set(looked.map((q) => `${r(q.in.opening.wide, 2)} m wide and ${r(q.in.opening.tall, 2)} m tall (${r(q.in.opening.over, 2)} m over the eyes and ${r(q.in.opening.under, 2)} m under them${q.in.opening.byTheGamesBand ? ', the band the page shows' : ''})`))], aimed = [...new Set(looked.filter((q) => q.in.opening.towardsItsLookPoint).map((q) => q.code))];
  const eyes = [...new Set(looked.map((q) => `${q.in.head.y} m`))], low = [...new Set(looked.filter((q) => q.posture !== 'stand').map((q) => `${q.code} (the map's word for it: ${q.posture}; the game's eye there: ${q.in.gamesEye} m)`))];
  const hand = [...new Set(inn.filter((q) => q.theRightHand).map((q) => q.theRightHand.map((v) => r(v)).join(', ')))];
  // the tool's own hands in the look: in how many looks no square of the picture is a hand, and where one is
  const hin = inn.filter((q) => q.theHandsInThePicture?.partsLeftOut > 0), hno = hin.filter((q) => q.theHandsInThePicture.eyes.every((e) => e.changed === 0)), hyes = hin.filter((q) => !hno.includes(q));
  const handsSeen = !hin.length ? 'whether a hand is in the picture was not measured' : `no square of the picture is a hand in ${hno.length} of ${hin.length} looks${hyes.length ? `; a hand is in the picture in ${hyes.length} (${hyes.map((q) => { const g = q.theHandsInThePicture, d = g.drawnOverTheController, bx = g.eyes.filter((e) => e.box); return `${q.code} at ${q.headOverTheFloor} m: ${g.eyes.map((e) => e.changed).join(' | ')} squares differ by more than 1 of 255, by ${g.eyes.map((e) => e.greatestDifference).join(' | ')} at the most; by more than 12, as a stand-in is counted, ${g.asAStandInIsCounted.map((e) => e.changed).join(' | ')}${bx.length ? `; they lie from ${bx.map((e) => `${Math.round(e.box[0] * 100)} to ${Math.round(e.box[2] * 100)} % across and ${Math.round(e.box[1] * 100)} to ${Math.round(e.box[3] * 100)} % down`).join(' | ')} of the eye's picture` : ''}${d && (d.left > 0 || d.right > 0) ? `, where the hands rest on the floor of the spot (drawn ${r(d.left, 3)} and ${r(d.right, 3)} m over the controllers)` : ''}`; }).join('; ')}; it is in the picture with a stand-in and in the one without it alike)` : ''}`;
  say(whole.length === WANT && !stoppedAt, 'every hiding spot is got into by the left hand and looked out of in the headset', `${whole.length} of ${WANT}, each with the head at ${HS} over the floor (${inn.length} of ${JOBS.length} times got into)${not.length ? `; not: ${not.join(', ')}` : ''}${missing.length ? `; not reached: ${missing.join(', ')}` : ''}${why}${looked.length ? `; inside each: the flashlight off by itself, the dark shell up, the head level and looking out of the middle of the opening; the openings: ${kinds.join('; ')}, 0.5 m from the eyes; towards the spot's own look point in ${aimed.length} (${aimed.join(' ') || 'none'}), towards the way out in the others; the eyes ${eyes.join(', ')} up${low.length ? `; ${low.join(', ')}` : ''}` : ''}`,
    `one night for each spot at each height (${NIGHTS} nights), the measures taken with the night's time held at ${HELD} s as the hand-play checker holds it; the head is the emulator's, level, at ${HS} over the play space's floor: how high the eyes are in a spot is read from the page; the emulated right hand rests low at ${hand.join('; ') || RIGHT_REST.join(', ')} m: ${handsSeen} (the picture against the same instant with the hands' shapes left out, in squares of ${SQUARE} pixels); what a real player's own hand hides is UNKNOWN and is no fault of a hide`); }
for (const c of THEM) {
  const L = spots.map((q) => ({ q, e: q.creatures[c.id] })), got = L.filter((x) => x.e?.eyes), fair = got.filter((x) => x.e.fair);
  const made = ALL_HIDES.filter((code) => every(code, (q) => q.creatures[c.id]?.eyes && q.creatures[c.id].fair && q.creatures[c.id].madeOutInBothEyes));
  const alone = HEADS.map((hd) => `${hd} m: ${fair.filter((x) => x.q.headOverTheFloor === hd && x.e.madeOutInBothEyes).length} of ${WANT}`).join(', ');
  const eye = (e) => `${e.changed} squares${e.changed ? ` by ${e.meanDifference}` : ''}`;
  const one = (code) => { const xs = fair.filter((x) => x.q.code === code), x = xs[0]; return `${code} (${x.q.name}, ${x.q.room}; at ${x.e.metres} m${x.e.degreesFromTheMiddle ? `, ${x.e.degreesFromTheMiddle} degrees off the middle` : ''}: ${xs.map((y) => `head ${y.q.headOverTheFloor} m: left eye ${eye(y.e.eyes[0])}, right eye ${eye(y.e.eyes[1])}, ${y.e.madeOutInBothEyes ? 'made out' : 'NOT made out'}${y.e.nothingOfItInThePicture ? ' (nothing of it is in the picture)' : ''}`).join('; ')})`; };
  const notMade = ALL_HIDES.filter((code) => fair.some((x) => x.q.code === code && !x.e.madeOutInBothEyes)), notFair = got.filter((x) => !x.e.fair), none = L.filter((x) => !x.e?.eyes);
  say(made.length === WANT && !stoppedAt, `from inside every hiding spot, flashlight off, ${c.name}'s stand-in in the spot's view at ${FAR ? 'the furthest place the hand-play checker takes (6 m where the view holds one; --far: not the tool\'s own line)' : '3 m'} (or at the spot's one place) is made out in both eyes`,
    `${made.length} of ${WANT} with the head at ${HS} over the floor (at ${alone})${notMade.length ? `; NOT made out in ${notMade.length}: ${notMade.map(one).join('; ')}` : ''}${notFair.length ? `; not a fair pair in ${notFair.length}: ${notFair.map((x) => `${x.q.code} with the head at ${x.q.headOverTheFloor} m (${JSON.stringify({ hidden: x.e.rules.hidden, flashlight: x.e.flashlight, shell: x.e.shell, lit: x.e.rules.lit, itsRoom: x.e.itsRoom, awake: x.e.rules.awake, t: x.e.rules.t, heldAt: x.q.theNightsTimeIsHeldAt?.wanted, fromWhereStood: x.e.metresFromWhereItWasStood, parts: x.e.partsLeftOut, steps: x.e.steps })})`).join('; ')}` : ''}${none.length ? `; no picture in ${none.length}: ${none.map((x) => `${x.q.code} with the head at ${x.q.headOverTheFloor} m${x.e?.why ? ` (${x.e.why})` : x.q.why ? ` (${x.q.why})` : !x.q.place ? ' (the view holds no place by the map)' : ''}`).join(', ')}` : ''}${missing.length ? `; not reached: ${missing.join(', ')}` : ''}${why}`,
    `made out: ${SQUARES} squares of ${SQUARE} pixels or more that differ by more than ${BY} of 255 from the same instant without it, by ${MEAN} or more on average, in both eyes, at each height of the head; each eye is ${size.width / 2} by ${size.height} here`);
}
// (--hands) the lead's ruling of Dec 13, 2:37 PM MT: in a spot that lowered the rig a hand rests on the game's floor
if (a.hands) {
  const F = XR.hide.handFloor, L = spots.filter((q) => q.hands), low = L.filter((q) => q.in.theRig < 0), sq = (g) => g.eyes.map((e) => `${e.changed}${e.changed ? ` by ${e.meanDifference}` : ''}`).join(' | ');
  const over = (g) => Math.min(g.lowest.left ?? 1e9, g.lowest.right ?? 1e9) >= F - 0.001 && (g.light === null || g.light >= 0);
  const good = (q) => q.hands.every(over) && q.hands.filter((g) => g.name.startsWith('face')).every((g) => g.seen.every(Boolean)) && q.hands.every((g) => g.steps[0] === g.steps[1] && g.partsLeftOut > 0) && (q.handsOut?.lightUnder ?? 0) === 0 && (q.handsOut?.beamUnder ?? 0) === 0;
  const notGood = low.filter((q) => !good(q));
  say(Number.isFinite(F) && low.length > 0 && !notGood.length && !stoppedAt, 'in a hiding spot that lowered the rig both hands are at or over the hands\' floor, and seen in the picture when held in front of the face',
    `${low.length - notGood.length} of ${low.length} (the hands' floor: ${F} m over the game's floor); ` + L.map((q) => `${q.code} with the head at ${q.headOverTheFloor} m (the eye ${q.in.eye} m, the rig at ${q.in.theRig} m): ${q.hands.map((g) => `${g.name}: the lowest point of the left hand ${r(g.lowest.left ?? NaN, 3)} m and of the right ${r(g.lowest.right ?? NaN, 3)} m, drawn ${r(g.drawnOverTheController.left, 3)} and ${r(g.drawnOverTheController.right, 3)} m over the controllers, the flashlight's light at ${r(g.light ?? NaN, 3)} m${g.flashlight ? ' (on)' : ''}, squares that are the hands ${sq(g)}${g.seen.every(Boolean) ? '' : ' (NOT seen in both eyes)'}`).join('; ')}; out again drawn ${q.handsOut?.drawnOverTheController?.left ?? '?'} and ${q.handsOut?.drawnOverTheController?.right ?? '?'} m over the controllers, pictures in a spot with the light under the floor so far ${q.handsOut?.lightUnder}, steps with a beam from under it ${q.handsOut?.beamUnder}`).join('. ')
      + `${notGood.length ? `. NOT: ${notGood.map((q) => `${q.code} at ${q.headOverTheFloor} m`).join(', ')}` : ''}`,
    `the hands in the play space, the head level at h: at the sides (0.25 m out, 0.75 m under h), reached down in front (0.9 m under h, 0.35 m ahead), in front of the face (0.1 m under h, 0.35 m ahead, 0.12 m to each side), and there with the flashlight put on by the right trigger; seen: ${SQUARES} squares of ${SQUARE} pixels or more that differ by more than ${BY} of 255 from the same instant with the hands' shapes left out, by ${MEAN} or more on average, in both eyes; the lowest point is of the shape as drawn`);
}
{ const all = spots.flatMap((q) => Object.values(q.creatures).filter((e) => e.eyes).flatMap((e) => e.theSameInstantDrawnTwice.map((t, k) => ({ code: `${q.code} at ${q.headOverTheFloor} m`, n: t.changed, faint: e.theSameInstantDrawnTwiceFainter[k].changed })))), worst = all.reduce((x, y) => (y.n > x.n ? y : x), { n: -1 }), faint = all.reduce((x, y) => (y.faint > x.faint ? y : x), { faint: -1 });
  say(all.length > 0 && worst.n < SQUARES, 'the same instant drawn twice with the stand-in in it is the same picture, within the measure', all.length ? `${all.length} pairs (each eye of each stand-in in each spot at each height): at the most ${worst.n} squares differ by more than ${BY} of 255 (${worst.code}), and ${faint.faint} by more than 2 (${faint.code})` : `no pair${why}`,
    `passes when what the drawing changes by itself would nowhere count as a stand-in made out (fewer than ${SQUARES} squares)`); }
{ const inn = spots.filter((q) => q.gotIn), good = inn.filter((q) => q.in.prompt && q.in.prompt.wall === 'front' && q.in.prompt.inTheOpeningsPlane && q.in.prompt.topUnderTheEyes > 0 && q.in.prompt.blackBetween >= XR.words.inSpot.gap - 1e-6 && q.in.prompt.linesThroughItToTheOpening === 0), whole = ALL_HIDES.filter((c) => every(c, (q) => good.includes(q)));
  const not = inn.filter((q) => !good.includes(q)).map((q) => `${q.code} with the head at ${q.headOverTheFloor} m (${q.in.prompt ? `on the ${q.in.prompt.wall} wall, ${q.in.prompt.topUnderTheEyes > 0 ? 'under' : 'OVER'} the opening, ${q.in.prompt.blackBetween} m of black between, ${q.in.prompt.linesThroughItToTheOpening} lines through it to the opening` : 'no prompt up'})`);
  const kinds = [...new Set(good.map((q) => `${q.in.prompt.wide} m wide and ${q.in.prompt.high} m high, ${q.in.prompt.topUnderTheEyes < 0 ? `over the opening, from ${-q.in.prompt.bottomUnderTheEyes} to ${-q.in.prompt.topUnderTheEyes} m over the level of the eyes (${r(degOf(Math.atan(-q.in.prompt.bottomUnderTheEyes / XR.hide.far)), 1)} to ${r(degOf(Math.atan(-q.in.prompt.topUnderTheEyes / XR.hide.far)), 1)} degrees over it from the resting head)` : `under the opening, from ${q.in.prompt.topUnderTheEyes} to ${q.in.prompt.bottomUnderTheEyes} m under the level of the eyes (${r(degOf(Math.atan(q.in.prompt.topUnderTheEyes / XR.hide.far)), 1)} to ${r(degOf(Math.atan(q.in.prompt.bottomUnderTheEyes / XR.hide.far)), 1)} degrees under it from the resting head)`}, ${q.in.prompt.blackBetween} m of black between it and the opening's soft edge`))];
  say(whole.length === WANT && !stoppedAt, 'inside every hiding spot the prompt lies on the dark shell, in the black next to the opening, and no part of it in the opening', `${whole.length} of ${WANT}, each with the head at ${HS} over the floor${not.length ? `; not: ${not.join(', ')}` : ''}${why}${good.length ? `; the board "${good[0].in.prompt.words}" lies in the opening's own plane (${XR.hide.far} m out): ${kinds.join('; ')}; straight lines from 9 places of a head in the shell through 9 points of the board that go on to the opening: ${Math.max(...good.map((q) => q.in.prompt.linesThroughItToTheOpening))} of ${good[0].in.prompt.lines} at the most` : ''}`,
    'worked out from the places the page gives for the board and the opening, not from the picture; the sheet shows it to the eye. Whether words 0.5 m from the eyes and that far from the middle of the view read well in a headset is UNKNOWN'); }
{ const short = nights.filter((n) => n.began && n.night < NIGHTS);
  say(nights.length === NIGHTS && nights.every((n) => n.began && n.asPlanned) && short.every((n) => n.title), 'each night starts on the trigger at the title with the hiding spots shut that the rules were worked out to shut', `${nights.filter((n) => n.began).length} of ${NIGHTS} nights started, ${nights.filter((n) => n.asPlanned).length} as worked out; ${short.filter((n) => n.title).length} of ${NIGHTS - 1} ran out and came back to the title${why}`); }
say(errors.length === 0 && !stoppedAt, 'no page error', `${errors.length} errors${errors.length ? `: ${errors.slice(0, 3).join(' | ').slice(0, 300)}` : ''}${why}`);

// ---- measures (no bar) ----
for (const c of THEM) {
  const got = spots.map((q) => ({ q, e: q.creatures[c.id] })).filter((x) => x.e?.eyes && x.e.fair); if (!got.length) continue;
  const least = (x) => x.e.eyes.reduce((p, q) => (q.changed < p.changed ? q : p)), by = got.map((x) => ({ code: `${x.q.code} at ${x.q.headOverTheFloor} m`, ...least(x) })).sort((p, q) => p.changed - q.changed);
  measure(`${c.name}: squares that differ in the eye that has fewer, the least three: ${by.slice(0, 3).map((q) => `${q.code} ${q.changed}${q.changed ? ` by ${q.meanDifference}` : ''}`).join(', ')}; the most: ${by.at(-1).code} ${by.at(-1).changed} by ${by.at(-1).meanDifference}; over ${got.length} looks (each spot at each height of the head)`);
}
{ // to the side: what the opening shows from the resting head against what the page shows (the ruling of Dec 13, 7:13 AM MT)
  const t = Math.tan((RULES.hand.fov * Math.PI) / 360), page = (w, h) => r(degOf(Math.atan((t * w) / h)), 1);
  const sides = [...new Set(spots.filter((q) => q.in?.sides).map((q) => `${r(q.in.sides.left + q.in.sides.right, 2)} m wide, ${q.in.sides.degrees[0]} degrees to the left and ${q.in.sides.degrees[1]} to the right (${spots.filter((p) => p.in?.sides && p.in.sides.left === q.in.sides.left && p.in.sides.right === q.in.sides.right).length} of ${spots.length} times got into)`))];
  measure(`to the side, from the resting head: the opening is ${sides.join('; ') || 'not read'}. The page: its lens sees ${RULES.hand.fov} degrees up and down (\`hand.fov\`, config/rules.json) and its band lies across the whole width, so in a view 16 wide by 9 high it shows ${page(16, 9)} degrees to each side (worked out from the lens, not measured in a picture; the page's camera takes its window's shape, src/main.js: 4 by 3 gives ${page(4, 3)}, 21 by 9 gives ${page(21, 9)})`); }
{ const inn = spots.filter((q) => q.in && Number.isFinite(q.in.eye)), es = [...new Set(inn.map((q) => q.in.eye))].sort((x, y) => y - x);
  measure(`the eye in the spots (R250): ${es.map((e) => { const G = inn.filter((q) => q.in.eye === e); return `${e} m over the game's floor in ${G.length} (${[...new Set(G.map((q) => q.code))].join(' ')}; the head ${[...new Set(G.map((q) => q.headOverTheFloor))].join(', ')} m over the play space's floor, the rig at ${[...new Set(G.map((q) => q.in.theRig))].join(', ')} m)`; }).join('; ') || 'not read'}`
    + `${a.own ? '. With --own: the eye is the head\'s own, as before xr-28' : '. The eye is the spot\'s own height whatever the head\'s: the rules\' standing eye in a spot to stand in, their crouching eye in one to crouch in, the spot\'s own where the data or --eye gives one'}`); }
{ const T = spots.filter((q) => q.sides?.length);
  if (T.length && !a.prompt) measure(`(--sides) with the head turned to each side of the middle of the view, as a player turns his head, and a stand-in ${SIDE_M} m away on that line (not judged: the bar is held to the head as the game leaves it): ${T.map((q) => `${q.code}, the head ${q.headOverTheFloor} m up, the eye ${q.in.eye} m: ${q.sides.map((S) => `${S.degrees} degrees to the ${S.side}${S.byWayOf ? ` by way of ${S.byWayOf}` : ''} (the stand-in at ${S.place.join(', ')}, ${S.freeFloor ? 'free floor' : 'not free floor'}${S.room ? `, ${S.room}` : ''}): the head ${S.headOffTheOpening} degrees off the middle of the opening, ${S.notBlack.map((v) => Math.round(v * 100)).join(' | ')} in 100 of the eye's picture not black; ${THEM.map((c) => { const e = S.creatures[c.id]; return `${c.name} ${e?.eyes ? `${e.eyes.map((x) => `${x.changed}${x.changed ? ` by ${x.meanDifference}` : ''}`).join(' | ')}, ${e.madeOutInBothEyes ? 'made out' : 'NOT made out'}` : 'not stood by the game'}`; }).join('; ')}`).join('. ')}`).join('. ')}`); }
{ const T = spots.filter((q) => q.sides?.length && q.rest), say = (P) => (P?.eyes ? `${P.eyes.every((e) => e.whole) ? 'whole in both eyes' : `NOT whole (${P.eyes.map((e) => (e.ahead ? `${e.across.join(' to ')}` : 'behind the eye')).join(' | ')} across the eye's picture, 0 its left edge and 1 its right)`}` : 'not read (this build has no door for it)');
  if (T.length) measure(`(--sides) the prompt's board with the head turned, worked out from where the board lies and from each eye's lens (the emulator's eye; what a real Quest 3 shows is UNKNOWN): ${T.map((q) => `${q.code}, the eye ${q.in.eye} m: as the game leaves the head on the ${q.rest.prompt.wall ?? 'no'} wall, ${say(q.rest.prompt)}; ${q.sides.map((S) => `${S.degrees} to the ${S.side}${S.byWayOf ? ` by way of ${S.byWayOf}` : ''}: on the ${S.prompt.wall ?? 'no'} wall, ${say(S.prompt)}`).join('; ')}`).join('. ')}`); }
{ const T = spots.filter((q) => q.corner && q.round), changes = (L) => L.slice(1).filter((q, i) => q.wall !== L[i].wall).length, eyesOf = (q) => (q.eyes ? q.eyes.map((e) => (e.whole ? 'whole' : 'NOT whole')).join(' | ') : 'not read');
  if (T.length) measure(`(--prompt) the prompt's board past a corner of the shell and back, the head turned step by step (the wall it lies on; the left | right eye): ${T.map((q) => `${q.code}: ${['left', 'right'].map((sd) => { const C = q.corner[sd], out = C.slice(0, 4), back = C.slice(3); return `to the ${sd} ${C.map((x, i) => `${i === 4 ? 'and back ' : ''}${x.degrees} ${x.wall ?? 'no'} wall ${eyesOf(x)}`).join(', ')} (the wall changed ${changes(out)} time(s) on the way out and ${changes(back)} on the way back)`; }).join('; ')}`).join('. ')}`);
  if (T.length) measure(`(--prompt) the prompt's board with the head turned from 0 to 180 degrees to each side, every ${ROUND} degrees (worked out from where the board lies and from each eye's lens; the emulator's eye; what a real Quest 3 shows is UNKNOWN): ${T.map((q) => `${q.code}: ${['left', 'right'].map((sd) => { const R = q.round[sd], bad = R.filter((x) => !x.whole); return `to the ${sd} whole in both eyes at ${R.length - bad.length} of ${R.length} steps${bad.length ? `, NOT whole at ${bad.map((x) => `${x.degrees} (${x.wall ?? 'no'} wall, ${eyesOf(x)})`).join(', ')}` : ''}; walls: ${R.filter((x, i) => i === 0 || x.wall !== R[i - 1].wall).map((x) => `${x.wall ?? 'no'} from ${x.degrees}`).join(', ')}`; }).join('; ')}`).join('. ')}`); }
{ const T = spots.filter((q) => q.turned);
  if (T.length) measure(`with the head turned to a stand-in that stands 30 degrees or more off the middle of the view, as a player turns his head (not judged: the bar is held to the head as the game leaves it): ${T.map((q) => `${q.code}, the head ${q.headOverTheFloor} m up (${q.place.degrees} degrees off; the head then ${q.turned.headOffTheOpening} degrees off the middle of the opening, the prompt on the ${q.turned.promptOn ?? 'no'} wall): ${THEM.map((c) => { const e = q.turned.creatures[c.id]; return e ? `${c.name} ${e.eyes.map((x) => `${x.changed} by ${x.meanDifference}`).join(' | ')}${e.madeOutInBothEyes ? ', made out' : ', NOT made out'}` : `${c.name} not drawn`; }).join('; ')}`).join('. ')}`); }
{ const inn = spots.filter((q) => q.theNightsTimeIsHeldAt), at = inn.filter((q) => q.theNightsTimeIsHeldAt.t === HELD), other = inn.filter((q) => !at.includes(q));
  const ts = inn.flatMap((q) => Object.values(q.creatures).filter((e) => e.rules).map((e) => e.rules.t));
  measure(`the night's time at the measures: brought to ${HELD} s in ${at.length} of ${inn.length} times got into${other.length ? `; other: ${other.map((q) => `${q.code} with the head at ${q.headOverTheFloor} m (inside at ${q.theNightsTimeIsHeldAt.insideAt} s, wanted ${q.theNightsTimeIsHeldAt.wanted} s, is ${q.theNightsTimeIsHeldAt.t} s)`).join(', ')}` : ''}; the stand-ins were measured from ${ts.length ? Math.min(...ts) : '-'} to ${ts.length ? Math.max(...ts) : '-'} s of a night (the rules' clock, in steps of a quarter second); inside at ${inn.length ? Math.min(...inn.map((q) => q.theNightsTimeIsHeldAt.insideAt)) : '-'} to ${inn.length ? Math.max(...inn.map((q) => q.theNightsTimeIsHeldAt.insideAt)) : '-'} s`); }
out.seconds = Math.round((Date.now() - T0) / 1000);
measure(`${out.seconds} s on this machine at ${size.width}x${size.height}, ${NIGHTS} nights; the pictures: ${DIR_REL}/, the sheet: ${out.sheet ?? 'none'}`);
out.passed = lines.filter((l) => l.pass).length; out.failed = lines.length - out.passed; out.verdict = out.failed ? 'FAIL' : 'PASS';
fs.writeFileSync(path.join(ROOT, JSON_REL), JSON.stringify(out, null, 2) + '\n');
console.log(`${out.passed} of ${lines.length} checks passed, ${out.failed} failed`);
console.log(`XRHIDES ${out.verdict}`);
process.exit(out.failed ? 1 : 0);
