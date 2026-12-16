// The small parts a hand takes at a fault, by eye: with the fault on and the flashlight off, can a player find the button?
// Asked by the lead on Dec 14 (mail 326): "with the flashlight off, can a player find the hoist button of J5 (the Loading
// dock) and the two buttons of J10 (the fire panel of the Lobby)? ... Measure it your way on both settings and give the rows".
// The lever of the breaker of J1 (`breaker_lever`) is measured the same way (the lead, Dec 14: 1 m, the fault on, the
// flashlight off; J1 makes every room dark, so its red tell-tale is the light there is).
// What should happen is not in the kit as a number; kit/02-SUBJECT.md says each fix is done with one hand at the fault, and the
// parts and their places are data/props.json (`breaker_lever`, `hoist_button`, `fire_silence`, `fire_reset`, `reset_key_1`, `reset_key_5`,
// `reset_key_9`, `reset_key_enter`, `recorder_restart`, `case_door`, `case_key`, `tap_handle`, each with `night`: true and a place
// with the fault's code) and data/map.json (each fault's stand and wall point). Nothing is taken from the game's code.
//
// The night is the fault's own (out/play.json, seeds.firstFault; J5 has the night of the kind faults, seed 9): the fault is the
// first to break. From a little after the start the check hands the game its clock (framesCtx, as the kind faults), so every
// picture is taken at the same step of the night on any machine: PUT s after the break the clock stands still.
// The player is stood with `put` 1 m in front of the part (on the line from the fault's wall point to its stand), the eyes on
// the part itself, and again at the fault's own stand of the map, the eyes on the part. The room is as the night leaves it.
//
// The measure is mine. Two pictures of the same instant, 960 by 540 as a player gets it: one as drawn with the part, one with
// the part left out of the drawing (its layers, as the stand-ins of the other kinds). They are compared pixel by pixel by
// brightness (Rec. 709 weights). The part's own pixels are those that differ by more than 2 of 255 with the flashlight ON, from
// the same place. The line, flashlight OFF: the pixels that differ by more than 12 of 255 are half of its own pixels or more,
// and they differ by 16 or more in the mean (12 and 16 are the numbers of the stand-in lines; the count of 12 squares of those
// lines does not fit a part of 2.4 cm, so here it is a share of the part's own pixels). The same numbers with the flashlight on
// are a line of their own, and the same from the fault's own stand is given beside each line; that is not the line.
//
// Two lines a part: flashlight off (`-dark-1m`) and flashlight on (`-lit-1m`), each on its own pixels of the flashlight-on pair.
// Since Dec 15 (the lead's mail 423) each line is taken in both halves of the blink of the fault's mark: the same pairs twice,
// the second round a quarter of a second (and whole half seconds) of the check's clock after the first. The line is PASS only
// when the part is made out in both; the worse of the two is the row and names its half (read from the mark's red in its own
// picture), the other stands beside it. Colour does not count; it stands beside the brightness as a second number.
// A part the game itself leaves out of the drawing while its fault is on (the body's `visible` false) cannot be found by a
// player on that build: its lines are FAIL, or NOT TESTED where the game cannot reach it yet (ruling below, before the lines).
// The numbers are then those of a look: the check switches the body's `visible` on for the pictures and off again.
import fs from 'node:fs';
import path from 'node:path';
import { openPage, makeLines, tries, round, map, DT, stepsFor, differ, pool, say, SETTING, framesCtx, framesOf, isFree, roomAt, OUT, ROOT } from './play-lib.mjs';

export const kind = 'buttons';
export const PUT = 1;                                                        // seconds after the break at which the clock stands still (as the kind faults)
const WHOLE = [0, 0, 1, 1];
const props = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/props.json'), 'utf8'));
const PARTS = [
  { id: 'J1-lever', job: 'J1', prop: 'breaker_lever', name: 'the lever of the breaker' },
  { id: 'J5-hoist', job: 'J5', prop: 'hoist_button', name: 'the hoist button' },
  { id: 'J10-silence', job: 'J10', prop: 'fire_silence', name: 'the button "silence" of the fire panel' },
  { id: 'J10-reset', job: 'J10', prop: 'fire_reset', name: 'the button "reset" of the fire panel' },
  // added Dec 15 (rooms-b-39 on build e589302): the four keys of the reset panel of J6 and the restart button of the recorder of
  // J11. The small lens beside the restart button (`recorder_lamp`) is no part a hand takes, and kit/REQUESTS.md R331 has it dark
  // while the fault is on: it gets no line that asks for it to be made out.
  { id: 'J6-key1', job: 'J6', prop: 'reset_key_1', name: 'the key "1" of the reset panel' },
  { id: 'J6-key5', job: 'J6', prop: 'reset_key_5', name: 'the key "5" of the reset panel' },
  { id: 'J6-key9', job: 'J6', prop: 'reset_key_9', name: 'the key "9" of the reset panel' },
  { id: 'J6-enter', job: 'J6', prop: 'reset_key_enter', name: 'the key "enter" of the reset panel' },
  { id: 'J11-restart', job: 'J11', prop: 'recorder_restart', name: 'the restart button of the recorder' },
  // added Dec 15 (rooms-b-40 on build ec7db9e): the door of the open case and its key at J7, the handle of the tap at J12
  { id: 'J7-door', job: 'J7', prop: 'case_door', name: 'the door of the open case' },
  { id: 'J7-key', job: 'J7', prop: 'case_key', name: 'the key of the case door' },
  { id: 'J12-handle', job: 'J12', prop: 'tap_handle', name: 'the handle of the tap' },
  // added Dec 15 (rooms-c-34 and the fold play-70 on build 624d9f7; the lead's mails 454 and 458): the east leaf of the window
  // that bangs in the Paintings gallery and its latch at J8, in the form of J7 and J12
  { id: 'J8-leaf', job: 'J8', prop: 'window_leaf', name: 'the east leaf of the window' },
  { id: 'J8-latch', job: 'J8', prop: 'window_latch', name: 'the latch of the window' },
  // added Dec 16 (the lead's mails 501 and 507; play-74 and xr-45b on build cc2004d): the handset of the phone at J2 (the Staff
  // room) and the reset and the dial of the control box at J3 (the Workshop), in the same form: 1 m in front of the part, and
  // from the fault's own stand beside it (the weaker angle, kept in the row)
  // J2-handset, `aim: 'box'` (the lead's ruling R400, mail 530 of Dec 16): the place's origin of this part is a pivot of its
  // movement in empty air, 0.25 m in front of the wall; the handset's resting grip is the middle of its own box (0, 0.1, -0.25 in
  // its own measure; 42.226, 1.3, 2.2 in the world after the turn of 90 degrees). The 1 m and the eyes of this part's rows go by
  // that point, on the condition that the game is found to have the part there at rest (read in the page before each pair of
  // pictures, to 0.02 m); where it is not, the rows fall back to the origin and say so. The same 1 m on the floor, the same
  // height of the eyes, the same two halves of the blink, the same limits. No other part's rows are touched.
  { id: 'J2-handset', job: 'J2', prop: 'phone_handset', name: 'the handset of the phone', aim: 'box' },
  { id: 'J3-reset', job: 'J3', prop: 'climate_reset', name: 'the reset of the control box' },
  { id: 'J3-dial', job: 'J3', prop: 'climate_dial', name: 'the dial of the control box' },
];
// the middle of a part's own box of the game's data in the world: the box's middle turned about the upright by the place's rot
// (three.js, a turn about y: x' = x cos + z sin, z' = z cos - x sin) and moved to the place
const boxMiddle = (box, at) => { const c = [0, 1, 2].map((k) => (box[0][k] + box[1][k]) / 2), th = (at.rot ?? 0) * Math.PI / 180;
  return { ...at, x: round(at.x + c[0] * Math.cos(th) + c[2] * Math.sin(th), 3), y: round(at.y + c[1], 3), z: round(at.z + c[2] * Math.cos(th) - c[0] * Math.sin(th), 3) }; };
// in the page, picture by picture, with the check's clock at `inc` seconds a picture, until fn gives back something true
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
// the body of the scene called `name` under the group `props`: is it drawn (itself and everything over it visible)?
const body = (P, name) => P.G((name) => { for (const sc of window.__frames.scenes) { const o = sc.children.find((c) => c.name === 'props')?.children.find((c) => c.name === name); if (!o) continue; let up = true; for (let q = o.parent; q; q = q.parent) up = up && q.visible; const p = o.getWorldPosition(o.position.clone()); return { inTheScene: true, visible: o.visible, allOverItVisible: up, at: [p.x, p.y, p.z].map((v) => +v.toFixed(3)) }; } return { inTheScene: false }; }, name);
// where the game has a body just now: the box in the world around its meshes (each mesh's own box, its eight corners moved by the
// mesh's place in the world), and the middle of that box; null where the body is not in the scene
const restBox = (P, name) => P.G((name) => { for (const sc of window.__frames.scenes) { const o = sc.children.find((c) => c.name === 'props')?.children.find((c) => c.name === name); if (!o) continue;
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; let meshes = 0; o.updateWorldMatrix(true, true);
  o.traverse((c) => { if (!c.isMesh || !c.geometry) return; if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); const b = c.geometry.boundingBox, e = c.matrixWorld.elements; meshes++;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const w = [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], w[k]); hi[k] = Math.max(hi[k], w[k]); } } });
  if (!meshes) return null; const r = (v) => +v.toFixed(3); return { meshes, box: [lo.map(r), hi.map(r)], middle: lo.map((v, k) => r((v + hi[k]) / 2)) }; } return null; }, name);
const setVisible = (P, name, on) => P.G(([name, on]) => { let n = 0; for (const sc of window.__frames.scenes) { const o = sc.children.find((c) => c.name === 'props')?.children.find((c) => c.name === name); if (o) { o.visible = on; n++; } } return n; }, [name, on]);
// what the night itself draws at the fault (its own box, lamp or mark): what stands under `night things` within 0.7 m of the
// fault's wall point, by name, with whether it is drawn
const nightThings = (P, at) => P.G(([wx, wz]) => {
  // the night draws its boxes as copies of one box in one mesh (the scene says so: a mesh under `night things` with a count of
  // copies), so a copy's place is read from its own matrix; a thing that is no such mesh is read by its own place
  const out = [], r2 = (v) => +v.toFixed(2);
  for (const sc of window.__frames.scenes) for (const g of sc.children) {
    if (g.name !== 'night things') continue;
    g.updateWorldMatrix(true, true);
    for (const q of g.children) {
      if (q.isInstancedMesh) {
        const m = q.matrixWorld.clone();
        for (let i = 0; i < q.count; i++) {
          q.getMatrixAt(i, m); m.premultiply(q.matrixWorld); const e = m.elements;
          const size = [Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10])];
          if (size[0] * size[1] * size[2] === 0 || Math.hypot(e[12] - wx, e[14] - wz) > 0.7) continue;
          out.push({ mesh: q.name, copy: i, drawn: q.visible, at: [e[12], e[13], e[14]].map(r2), size: size.map(r2), matrix: Array.from(e) });
        }
      } else { const p = q.getWorldPosition(q.position.clone()); if (Math.hypot(p.x - wx, p.z - wz) <= 0.7) out.push({ name: q.name || q.type, drawn: q.visible, at: [p.x, p.y, p.z].map(r2) }); }
    }
  }
  return out.slice(0, 16);
}, at);
// does the straight line from the eyes to the part pass through this copy of the night's box? (the box is 1 by 1 by 1 in its
// own frame; its matrix puts it into the room)
const between = (thing, eye, part) => {
  if (!thing.matrix) return null;
  const e = thing.matrix, o = [e[12], e[13], e[14]], ax = [[e[0], e[1], e[2]], [e[4], e[5], e[6]], [e[8], e[9], e[10]]];
  const local = (p) => ax.map((a) => { const d = [p[0] - o[0], p[1] - o[1], p[2] - o[2]], l2 = a[0] * a[0] + a[1] * a[1] + a[2] * a[2]; return (d[0] * a[0] + d[1] * a[1] + d[2] * a[2]) / l2; });   // right for a box that is turned and sized, not sheared
  const A = local(eye), B = local(part); let t0 = 0, t1 = 1;
  for (let k = 0; k < 3; k++) { const d = B[k] - A[k]; if (Math.abs(d) < 1e-9) { if (Math.abs(A[k]) > 0.5) return false; continue; } let a = (-0.5 - A[k]) / d, b = (0.5 - A[k]) / d; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return false; }
  return true;
};

// The game's aiming dot (the lead's mail 420, Dec 15: "give each row of a small part a second count in its words: its own
// pixels beside the dot alone, against the same limit"; the answer of the row stays as it is until ruled). MEASURED in the
// check's own pictures of 960 by 540 on both settings: the dot is the pale block of 4 by 4 pixels in the middle of the picture,
// 478 to 481 across and 268 to 271 down. The eyes are on the part, so the dot lies on it. This counts the pixels of two
// pictures that differ by more than 2 and by more than 12 of 255 (brightness, Rec. 709 weights, as `differ`), under the dot
// and beside it, and gives the mean difference of those over 12 beside it.
const DOT = [478, 268, 482, 272];
async function besideTheDot(ctx, pngA, pngB) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ a, b, dot }) => {
    const lum = async (b64) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, img.width, img.height).data, v = new Float64Array(img.width * img.height);
      for (let k = 0; k < v.length; k++) v[k] = 0.2126 * d[4 * k] + 0.7152 * d[4 * k + 1] + 0.0722 * d[4 * k + 2];
      return { W: img.width, H: img.height, v, d };
    };
    const A = await lum(a), B = await lum(b), r = (v) => +v.toFixed(1);
    if (A.W !== 960 || A.H !== 540) return { error: `the picture is ${A.W} by ${A.H}, not 960 by 540: the dot's place is not known` };
    const o = { under: { over2: 0, over12: 0, sum12: 0, col12: 0, colSum: 0 }, beside: { over2: 0, over12: 0, sum12: 0, col12: 0, colSum: 0 } };
    let dotA = 0, dotB = 0, ringA = 0, ringB = 0, ring = 0;
    for (let y = 0; y < A.H; y++) for (let x = 0; x < A.W; x++) {
      const k = y * A.W + x, dif = Math.abs(A.v[k] - B.v[k]), inDot = x >= dot[0] && x < dot[2] && y >= dot[1] && y < dot[3], q = inDot ? o.under : o.beside;
      if (dif > 2) q.over2++;
      if (dif > 12) { q.over12++; q.sum12 += dif; }
      const col = Math.max(Math.abs(A.d[4 * k] - B.d[4 * k]), Math.abs(A.d[4 * k + 1] - B.d[4 * k + 1]), Math.abs(A.d[4 * k + 2] - B.d[4 * k + 2]));
      if (col > 12) { q.col12++; q.colSum += col; }
      if (inDot) { dotA += A.v[k] / 16; dotB += B.v[k] / 16; } else if (x >= dot[0] - 3 && x < dot[2] + 3 && y >= dot[1] - 3 && y < dot[3] + 3) { ringA += A.v[k]; ringB += B.v[k]; ring++; }
    }
    return { theDot: 'the 4 by 4 pixels in the middle of the picture, 478 to 481 across and 268 to 271 down',
      theDotsBrightness: r(dotA), theDotsBrightnessWithoutThePart: r(dotB), around: r(ringA / ring), aroundWithoutThePart: r(ringB / ring),
      pixelsOver2UnderTheDot: o.under.over2, pixelsOver12UnderTheDot: o.under.over12, meanDifferenceOfThoseUnderTheDot: o.under.over12 ? r(o.under.sum12 / o.under.over12) : 0,
      pixelsOver2BesideTheDot: o.beside.over2, pixelsOver12BesideTheDot: o.beside.over12, meanDifferenceOfThoseBesideTheDot: o.beside.over12 ? r(o.beside.sum12 / o.beside.over12) : 0,
      // colour beside brightness (the lead's mail 423: it does not count; a second number beside the answer): the pixels of the
      // whole picture, the dot's included, of which red, green or blue differs by more than 12 of 255, and the mean of the greatest
      pixelsOver12InRedGreenOrBlue: o.under.col12 + o.beside.col12, meanGreatestDifferenceOfThoseInAColour: o.under.col12 + o.beside.col12 ? r((o.under.colSum + o.beside.colSum) / (o.under.col12 + o.beside.col12)) : 0 };
  }, { a: pngA.toString('base64'), b: pngB.toString('base64'), dot: DOT });
}

// The red of the fault's mark in a picture, to tell which half of its blink the picture fell in (the lead's mail 423, Dec 15:
// both halves count). MEASURED in the check's own pictures: the mark is the red in the view while the fault is on; a pixel is
// taken as red where red is over 60 of 255 and over three times its green and three times its blue. Dull red (about 90 to 125)
// is the dim half, bright red-orange (about 245 to 255) the bright half. Beside it a wider count: red over 60 and over one and
// a half times its green and its blue. MEASURED Dec 15 on the Quest setting at J6: in a flash of the room's strobe the bright
// mark is washed to pale orange and not one pixel is red by the first rule, so the picture was named the dim half, wrongly
// (the answer was not touched: the worse picture decides, whatever its name). Where one picture of a row has no pixel red by
// the first rule and the other has, both are read by the wider count.
async function redOf(ctx, png) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, img.width, img.height).data; let n = 0, R = 0, G = 0, B = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, wn = 0, wR = 0;
    for (let k = 0; k < img.width * img.height; k++) { const r = d[4 * k], gg = d[4 * k + 1], b = d[4 * k + 2]; if (r > 60 && r > 1.5 * gg && r > 1.5 * b) { wn++; wR += r; } if (r > 60 && r > 3 * gg && r > 3 * b) { n++; R += r; G += gg; B += b; const x = k % img.width, y = (k - x) / img.width; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    const r1 = (v) => +v.toFixed(1);
    const wider = wn ? { redPixels: wn, red: r1(wR / wn) } : { redPixels: 0 };
    return n ? { redPixels: n, red: r1(R / n), green: r1(G / n), blue: r1(B / n), box: [x0, y0, x1, y1], wider } : { redPixels: 0, wider };
  }, png.toString('base64'));
}

// The mean brightness of a whole picture (Rec. 709 weights, 0 to 255). It tells a picture taken in a flash of a room's strobe
// from one taken between two flashes. MEASURED Dec 15 in the check's own pictures of J6 (the Armour hall), without the part:
// 125 to 155 in a flash and 11 to 29 between two flashes, flashlight off and on, on both settings.
async function meanOf(ctx, png) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, img.width, img.height).data; let sum = 0;
    for (let k = 0; k < img.width * img.height; k++) sum += 0.2126 * d[4 * k] + 0.7152 * d[4 * k + 1] + 0.0722 * d[4 * k + 2];
    return +(sum / (img.width * img.height)).toFixed(1);
  }, png.toString('base64'));
}
// RULED by the lead, Dec 15, 1:34 PM MT (mail 441, point 1): each row of J6 gets a third and a fourth instant, so that each half
// of the blink of the mark is taken once in a flash of the strobe and once between two flashes. The row passes when the part is
// made out at all four; the record names the weakest of the four. No new line. For J6 only (the strobe is that fault's own
// effect), on both settings. STATED by the lead (read by the lead in the game's code): the strobe is on for 0.6 s of every
// 1.2 s. The check does not lean on that for its answer: 3 s later (and whole 6 s) the blink of the mark (a quarter of a second
// each half) is in the same half and a strobe of 0.6 s on and 0.6 s off is in the other state, so the third round is the first
// 3 s later and the fourth the second 3 s later; whether a picture fell in a flash is then read from the picture itself (its
// mean brightness without the part), and a row whose four pictures did not fall as ruled is a FAIL that says so.
const STROBE = ['J6'];

export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(path.join(ROOT, 'out/play.json'), 'utf8'));
  const FIRST = { ...all.seeds.firstFault, J5: { ...all.seeds.firstFault.J5, seed: 9, breaksAt: 26.5, stand: 'the start desk' } };
  const TAG = SETTING === 'desktop' ? '' : '-' + SETTING;
  const want = opt.who ? opt.who.split(',') : ['J1', 'J5', 'J10', 'J6', 'J11', 'J7', 'J12', 'J8', 'J2', 'J3'];
  const jobs = [...new Set(PARTS.filter((p) => want.includes(p.job) || want.includes(p.id)).map((p) => p.job))];
  const FC = framesCtx(ctx), errors = [];
  // `--wait 2` or `--wait 4`: the pictures waited before each picture are that many times more (the clock stands still while
  // they pass). The brief's three tries of a failing line with the wait lengthened in steps, to tell a slow machine from a fault.
  const WAIT = opt.wait > 1 ? Math.round(opt.wait) : 1;
  // `--put N` with `--to file`: a look with the clock stopped N s after the break in place of PUT (never a line of the record):
  // a tell-tale that blinks is then seen at another instant of its blink.
  const AFTER = Number.isFinite(opt.put) && opt.put > 0 ? opt.put : PUT;
  const results = await pool(jobs, opt.jobs ?? 3, async (code) => {
    const J = map.jobs.find((j) => j.code === code), F = FIRST[code], parts = PARTS.filter((p) => p.job === code && (want.includes(p.job) || want.includes(p.id)));
    const r = await tries(async (m) => {
      const P = await openPage(FC, F.seed, 'full'), C = framesOf(P);
      const o = { seed: F.seed, stoodFor: F.stand, wait: m, parts: {} };
      try {
        await P.start();
        if (F.stand !== 'the start desk') o.putAtTheStand = await P.put(F.x, F.z, F.x, F.z - 1);
        await C.pace(0); await C.wait(2); o.theChecksClockFrom = (await C.align()).t;
        await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e && (e.over || e.faults.some((f) => f.brokeAt >= 0)) ? { t: e.t } : null; }, null, DT, stepsFor(F.breaksAt) + 20 * m);
        const broke = (await P.record(0)).find((e) => e.faults.some((f) => f.brokeAt >= 0)) ?? null;
        if (!broke) return { ok: false, ...o, error: 'no fault broke' };
        const first = broke.faults.find((f) => f.brokeAt >= 0);
        o.starts = { fault: first.code, at: broke.t, searchSaid: F.breaksAt };
        if (first.code !== code) return { ok: false, ...o, error: `the first fault to break was ${first.code}, not ${code}` };
        await C.toTime(round(broke.t + AFTER));
        // the check's own clock, in thousandths of a second, counted from the picture in which the check stopped it after the
        // break. (Until the check takes the clock in hand the page's clock runs with the machine's, so a reading counted from
        // the page's start is not the same from run to run: 47.703 s and 47.521 s in two runs whose pictures were the same bytes.)
        const pageClock = () => P.G(() => Math.round(window.__frames.v)), CLOCK0 = await pageClock();
        const clock = async () => (await pageClock()) - CLOCK0;
        const V0 = await clock(), litAtFirst = (await P.night()).player.flashlight;
        o.nightThings = await nightThings(P, [J.wx, J.wy]);
        // the two places: 1 m in front of the part, and the fault's own stand of the map
        const ux = J.x - J.wx, uz = J.y - J.wy, ul = Math.hypot(ux, uz);
        const light = async (on) => { let n = await P.night(), taps = 0; while (n.player.flashlight !== on && taps < 3) { await P.tap('KeyF'); await C.on(0.25); await C.on(0.25); taps++; n = await P.night(); } return n.player.flashlight === on; };
        const pair = async (p, at, lit, name) => {
          const B0 = props[p.prop].place.find((q) => q.code === code), bodyName = `${p.prop}@${code}`;
          // where the 1 m and the eyes go: the place's origin (every part but one); the middle of the part's own box of the game's
          // data (data/props.json: `box`, turned about the upright by the place's `rot` as src/world/props.js turns the body) for
          // a part marked `aim: 'box'` (J2-handset, the lead's R400) where the game has the part there at rest. `--aim box` and
          // `--aim origin` with `--to file` are looks, never lines of the record: they force the one or the other for any part.
          const wantBox = opt.aim === 'box' || (p.aim === 'box' && opt.aim !== 'origin');
          let B = B0, aimed = null;
          if (wantBox) {
            const M = boxMiddle(props[p.prop].box, B0), rest = await restBox(P, bodyName);
            const there = !!rest && [M.x, M.y, M.z].every((v, k) => Math.abs(rest.middle[k] - v) <= 0.02);
            if (there || opt.aim === 'box') B = M;
            aimed = { ruled: p.aim === 'box' ? "the lead's R400 (mail 530): the middle of this part's own box, not its place's origin, which is a pivot in empty air; on the condition that the game has the part there at rest" : 'a look (--aim box)',
              theMiddleOfItsBoxByTheData: [M.x, M.y, M.z], thePlacesOrigin: [B0.x, B0.y, B0.z], theGameHasThePartAtRest: rest, foundThereTo: 0.02, foundThere: there,
              theEyesAndThe1mGoBy: B === M ? 'the middle of its own box' : "the place's origin (the part was not found at the middle of its box)" };
          } else if (p.aim === 'box') aimed = { ruled: 'a look (--aim origin)', thePlacesOrigin: [B0.x, B0.y, B0.z], theEyesAndThe1mGoBy: "the place's origin" };
          const stand = at === '1m' ? [round(B.x + ux / ul, 3), round(B.z + uz / ul, 3)] : [J.x, J.y];
          const A = { stand, free: isFree(stand[0], stand[1]), room: roomAt(stand[0], stand[1]) };
          if (aimed) A.aimed = aimed;
          A.put = await P.G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [stand[0], stand[1], B.x, B.z, B.y]); await C.on(0.02);
          const was = await body(P, bodyName);
          A.inTheScene = !!was.inTheScene;
          A.drawnByTheGame = !!(was.inTheScene && was.visible && was.allOverItVisible);
          if (was.inTheScene && !was.visible) A.switchedOnByTheCheck = await setVisible(P, bodyName, true);
          await C.wait(3 * WAIT);
          const pA = await P.png(opt.shots ? name : null), pA2 = await P.png(null);
          A.partsLeftOut = await C.show('props', bodyName, false); await C.wait(2 * WAIT);
          A.picturesWaited = [3 * WAIT, 2 * WAIT];
          const pB = await P.png(opt.shots ? name + '-without' : null);
          await C.show('props', bodyName, true);
          if (was.inTheScene && !was.visible) await setVisible(P, bodyName, false);
          await C.wait(1);
          const n = await P.now(), b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch, eye: b.eye }; });
          const d2 = await differ(ctx, pA, pB, WHOLE, 1, 2), d12 = await differ(ctx, pA, pB, WHOLE, 1, 12), same = await differ(ctx, pA, pA2, WHOLE, 1, 2);
          Object.assign(A, { t: n.t, phase: n.screen.phase, over: n.over, flashlight: n.player.flashlight, roomLit: n.lit.includes(J.room), effects: n.effects,
            faultsBroken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code), player: [round(b.x), round(b.z)], eye: round(b.eye), pitch: round(b.pitch, 3),
            metresFromTheEyesToThePart: round(Math.hypot(b.x - B.x, b.z - B.z, b.eye - B.y)),
            eyesAt: [round(b.x, 3), round(b.eye, 3), round(b.z, 3)], partAt: [B.x, B.y, B.z],
            creaturesAwake: n.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, room: c.room, metres: round(Math.hypot(c.x - b.x, c.z - b.z), 1) })),
            twoPicturesOfTheSameInstantDifferIn: same.changed,
            pixelsOver2: d2.changed, box: d2.box, pixelsOver12: d12.changed, meanDifferenceOfThose: d12.meanDifference, greatestDifference: d12.greatestDifference, pixels16OrMore: d12.sixteenOrMore,
            itsBrightness: d2.brightnessInFirst, behindIt: d2.brightnessInSecond, aimingDot: await besideTheDot(ctx, pA, pB),
            theChecksClock: (await clock()) / 1000, theMarksRed: await redOf(ctx, pA),
            ...(STROBE.includes(code) ? { theWholePictureWithoutItIsBrightBy: await meanOf(ctx, pB) } : {}),
            pictures: opt.shots ? [name, name + '-without'].map((w) => `out/play/${w}${TAG}.png`) : undefined });
          A.fair = A.phase === 'night' && !A.over && A.flashlight === lit && A.faultsBroken.includes(code) && A.free && A.room === J.room && (A.partsLeftOut > 0 || !A.inTheScene) && A.twoPicturesOfTheSameInstantDifferIn === 0;
          return A;
        };
        o.flashlightOff = await light(false);
        for (const p of parts) { const Q = (o.parts[p.id] = { off: {}, on: {} }); for (const at of ['1m', 'stand']) Q.off[at] = await pair(p, at, false, `buttons-${p.id}-${at}-off`); }
        o.flashlightOn = await light(true);
        for (const p of parts) for (const at of ['1m', 'stand']) o.parts[p.id].on[at] = await pair(p, at, true, `buttons-${p.id}-${at}-on`);
        // The other half of the blink (the lead's ruling of Dec 15, mail 423: both halves count, the worse half decides). The same
        // pairs once more, each a quarter of a second plus whole half seconds of the check's clock after its first: the flashlight
        // is set as it was when the first round began, the clock is brought to the first round's beginning plus 0.25 s plus whole
        // half seconds, and the round is gone through again in the same order, so every pair falls 0.25 s (and whole half
        // seconds) after its first. Which half a picture fell in is not taken from that: it is read from the red of the mark in
        // the picture itself. `--one` with `--to file` leaves the second round out (a look in the old form).
        if (!opt.one) {
          const S2 = (o.second = { parts: {} });
          S2.flashlightAsAtFirst = await light(litAtFirst);
          const nowMs = await clock(), k = Math.max(0, Math.ceil((nowMs - V0 - 250) / 500)), need = V0 + 250 + 500 * k - nowMs, n = Math.floor(need / 250), rem = need - 250 * n;
          if (n > 0) await C.go(n, 0.25);
          if (rem > 0) await C.on(rem / 1000);
          await C.wait(2);
          S2.from = (await clock()) / 1000; S2.wantedFrom = (V0 + 250 + 500 * k) / 1000; S2.firstFrom = V0 / 1000;
          S2.flashlightOff = await light(false);
          for (const p of parts) { const Q = (S2.parts[p.id] = { off: {}, on: {} }); for (const at of ['1m', 'stand']) Q.off[at] = await pair(p, at, false, `buttons-${p.id}-${at}-off-b`); }
          S2.flashlightOn = await light(true);
          for (const p of parts) for (const at of ['1m', 'stand']) S2.parts[p.id].on[at] = await pair(p, at, true, `buttons-${p.id}-${at}-on-b`);
          // the third and the fourth round of a fault with a strobe (the lead's mail 441, point 1): the first and the second
          // round once more, each 3 s plus whole 6 s of the check's clock after its own beginning, gone through in the same order
          if (STROBE.includes(code)) for (const [key, base, tag] of [['third', V0, 'c'], ['fourth', V0 + 250 + 500 * k, 'd']]) {
            const S3 = (o[key] = { parts: {} });
            S3.flashlightAsAtFirst = await light(litAtFirst);
            const now3 = await clock(), j3 = Math.max(0, Math.ceil((now3 - base - 3000) / 6000)), want3 = base + 3000 + 6000 * j3, need3 = want3 - now3, n3 = Math.floor(need3 / 250), rem3 = need3 - 250 * n3;
            if (n3 > 0) await C.go(n3, 0.25);
            if (rem3 > 0) await C.on(rem3 / 1000);
            await C.wait(2);
            S3.from = (await clock()) / 1000; S3.wantedFrom = want3 / 1000; S3.theRoundItFollowsBeganAt = base / 1000;
            S3.flashlightOff = await light(false);
            for (const p of parts) { const Q = (S3.parts[p.id] = { off: {}, on: {} }); for (const at of ['1m', 'stand']) Q.off[at] = await pair(p, at, false, `buttons-${p.id}-${at}-off-${tag}`); }
            S3.flashlightOn = await light(true);
            for (const p of parts) for (const at of ['1m', 'stand']) S3.parts[p.id].on[at] = await pair(p, at, true, `buttons-${p.id}-${at}-on-${tag}`);
          }
        }
        // `--at H21` with `--to file`, a look (never a line of the record): the view from inside that hiding spot while the fault
        // is on. The player is put at the spot's way in, E, the clock on a quarter of a second a picture until the player is
        // inside; then two instants a quarter of a second apart (a tell-tale that blinks is seen in both halves), and at each the
        // picture as it is and the same picture with each part left out.
        if (typeof opt.at === 'string') {
          const V = (o.fromInside = { hide: opt.at }), g = (await P.things()).hides.find((q) => q.code === opt.at);
          if (!g) V.error = 'no such hiding spot in the game';
          else {
            V.flashlightOffBeforeE = await light(false);
            V.put = await P.put(g.node[0], g.node[1], g.x, g.z); await C.on(0.02);
            V.promptAtTheWayIn = (await P.screen()).prompt;
            await P.tap('KeyE');
            let n = null, steps = 0;
            for (; steps < 60; steps++) { await C.on(0.25); n = await P.night(); if (n.player.hidden === opt.at && !n.player.gettingIn) break; }
            V.quarterSecondsToGetIn = steps + 1; V.hiddenIn = n?.player.hidden ?? null;
            if (V.hiddenIn === opt.at) for (const half of ['a', 'b']) {
              if (half === 'b') await C.on(0.25);
              await C.wait(3 * WAIT);
              const name = `buttons-${code}-from-${opt.at}-${half}`;
              const pA = await P.png(opt.shots ? name : null), pA2 = await P.png(null);
              const H = (V[half] = { twoPicturesOfTheSameInstantDifferIn: (await differ(ctx, pA, pA2, WHOLE, 1, 2)).changed, parts: {} });
              for (const p of parts) {
                const bodyName = `${p.prop}@${code}`, was = await body(P, bodyName);
                const Q = (H.parts[p.id] = { inTheScene: !!was.inTheScene, drawnByTheGame: !!(was.inTheScene && was.visible && was.allOverItVisible) });
                Q.partsLeftOut = await C.show('props', bodyName, false); await C.wait(2 * WAIT);
                const pB = await P.png(opt.shots ? `${name}-without-${p.id}` : null);
                await C.show('props', bodyName, true); await C.wait(1);
                const d2 = await differ(ctx, pA, pB, WHOLE, 1, 2), d12 = await differ(ctx, pA, pB, WHOLE, 1, 12);
                Object.assign(Q, { pixelsOver2: d2.changed, box: d2.box, pixelsOver12: d12.changed, meanDifferenceOfThose: d12.meanDifference, itsBrightness: d2.brightnessInFirst, behindIt: d2.brightnessInSecond , aimingDot: await besideTheDot(ctx, pA, pB) });
              }
              const m = await P.now(), b = await P.G(() => { const b = window.__hand.body; return { x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch, eye: b.eye }; });
              Object.assign(H, { t: m.t, phase: m.screen.phase, over: m.over, hiddenIn: m.player.hidden ?? null, flashlight: m.player.flashlight, roomLit: m.lit.includes(J.room),
                faultsBroken: m.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code), player: [round(b.x), round(b.z)], eye: round(b.eye), yaw: round(b.yaw, 3), pitch: round(b.pitch, 3),
                creaturesAwake: m.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, room: c.room, metres: round(Math.hypot(c.x - b.x, c.z - b.z), 1) })) });
            }
          }
        }
        o.ok = o.flashlightOff && o.flashlightOn && parts.every((p) => ['off', 'on'].every((k) => ['1m', 'stand'].every((at) => o.parts[p.id][k][at].fair)));
        for (const key of ['second', 'third', 'fourth']) if (o[key]) o.ok = o.ok && o[key].flashlightOff && o[key].flashlightOn && parts.every((p) => ['off', 'on'].every((k) => ['1m', 'stand'].every((at) => o[key].parts[p.id][k][at].fair)));
        return o;
      } finally { errors.push(...P.errors.map((e) => `${code}: ${e}`)); await P.close(); }
    });
    return { code, J, parts, r };
  });
  // RULED by the lead, Dec 14, 11:20 PM MT (mail 338): the bar stands as set, for the rough pass. Each row names the bar, the
  // distance, the setting and whether the flashlight is on. A row answers for the part as the game draws it by itself while its
  // fault is on: a part that only the check switches on is a FAIL with that reason (or NOT TESTED where the game cannot reach it
  // yet), never a PASS; its numbers with the part switched on go into the row as information.
  // "Cannot reach it yet" is read from the list of rooms the game loads (data/rooms.json): the room's own_things have no `move`
  // with this body for this fault, so the night has nothing to show.
  const rooms = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/rooms.json'), 'utf8'));
  const BAR = 'half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean';
  // RULED by the lead, Dec 15, 7:28 AM MT (mail 423): both halves of the blink count. A row is PASS only when the part is made
  // out in the bright half and in the dim half; the worse half decides: the row carries the numbers of the worse half and names
  // it, and the numbers of the other half stand beside it; a part made out in one half only is FAIL and its line says so.
  // Colour does not count: brightness alone decides; the colour difference stands beside it as a second number. The view from
  // the fault's own stand stays information beside the line.
  // My reading, said in my mail: every part of this kind is the part of a fault that has its mark, so every row of the kind is
  // taken in two pictures a quarter of a second apart; which half each fell in is read from the mark's red in the picture.
  const BOTH = ', in the bright half and in the dim half of the blink of the fault\'s mark: the worse half decides';
  const FOUR = ', in the bright half and in the dim half of the blink of the fault\'s mark, each half once in a flash of the room\'s strobe and once between two flashes: made out at all four, the weakest of the four decides';
  // RULED by the lead, Dec 15, 1:34 PM MT (mail 441, point 4; lead mail 444 to room builder B, its way B): the row
  // J7-door-dark-1m, the leaf of the case door with the flashlight off, does not count as a FAIL of the list. The row keeps
  // being measured and keeps its numbers; where it is measured fairly and the leaf is not made out, it takes the word
  // NOT COUNTED in place of FAIL, with the words of the ruling. Nothing measured as a fail is called a pass: made out is PASS
  // as for every row, and a row that could not be measured fairly (an error, the two pictures not in the two halves) is FAIL.
  const NOT_COUNTED = { 'J7-door-dark-1m': 'lead mail 444 (ruled Dec 15, the lead\'s mail 441, point 4): this row does not count as a FAIL of the list. The player is led to the place by the mark and the key, whose rows pass; the leaf is found with the flashlight, whose row passes; the bar of half of the leaf\'s own pixels cannot be met by a dark door unless the whole of it is lit. The row keeps being measured and keeps its numbers: measured as NOT made out' };
  for (const { code, J, parts, r } of results) for (const p of parts) {
    const Q = r.parts?.[p.id], inTheList = [].concat(rooms[J.room]?.own_things ?? []).some((t) => t.code === code && [].concat(t.move ?? []).some((v) => v.body === p.prop));
    for (const [tag, k, words] of [['dark', 'off', 'flashlight off'], ['lit', 'on', 'flashlight on']]) {
      const id = `${p.id}-${tag}-1m`; let A = Q?.[k]?.['1m'], S = Q?.[k]?.stand, on = Q?.on?.['1m'];
      const Q2 = r.second?.parts?.[p.id], two = !!(Q2?.[k]?.['1m'] && Q2?.[k]?.stand && Q2?.on?.['1m'] && Q2?.on?.stand);
      const full = (X) => !!(X?.[k]?.['1m'] && X?.[k]?.stand && X?.on?.['1m'] && X?.on?.stand);
      const Q3 = r.third?.parts?.[p.id], Q4 = r.fourth?.parts?.[p.id], wantFour = two && STROBE.includes(code), gotFour = wantFour && full(Q3) && full(Q4);
      const what = `${code}, ${J.place}, ${SETTING} setting: the fault on (${J.what}), ${words}, the room as the night leaves it, the player 1 m in front of ${p.name}, the eyes on it: the game draws it and it can be made out (${BAR})${wantFour ? FOUR : two ? BOTH : ''}`;
      if (!A || !on || !S) { line(id, what, false, { stopped: r.error ?? 'the night did not come to the pictures', tries: r.tries, slow: r.slow, starts: r.starts }); continue; }
      const made = (X, n) => n > 0 && X.pixelsOver12 >= n / 2 && X.meanDifferenceOfThose >= 16;
      // the two pictures of the row, a quarter of a second apart: the worse one decides and is the row; the other stands beside it
      const pick = (Q, Q2, two) => {
      let A = Q[k]['1m'], S = Q[k].stand, on = Q.on['1m'], names = null;
      let own = on.pixelsOver2, ownS = Q.on.stand.pixelsOver2, madeOut = made(A, own), other = null, blink = null;
      const each = [{ A, own, madeOut }];
      if (two) {
        const A2 = Q2[k]['1m'], S2 = Q2[k].stand, on2 = Q2.on['1m'], own2 = on2.pixelsOver2, ownS2 = Q2.on.stand.pixelsOver2, madeOut2 = made(A2, own2);
        const share = (X, n) => (n > 0 ? X.pixelsOver12 / n : 0);
        const secondIsWorse = madeOut !== madeOut2 ? madeOut : share(A2, own2) !== share(A, own) ? share(A2, own2) < share(A, own) : A2.meanDifferenceOfThose < A.meanDifferenceOfThose;
        const washed = ((A.theMarksRed?.redPixels ?? 0) > 0) !== ((A2.theMarksRed?.redPixels ?? 0) > 0) && (A.theMarksRed?.wider?.redPixels ?? 0) > 0 && (A2.theMarksRed?.wider?.redPixels ?? 0) > 0;
        const wide = (X) => ({ redPixels: X.wider.redPixels, red: X.wider.red, readBy: 'the wider count (red over 60 and over one and a half times its green and blue): one picture of this row has no pixel red by the first rule', byTheFirstRule: { redPixels: X.redPixels, ...(X.redPixels ? { red: X.red } : {}) } });
        if (washed) { A.theMarksRed = wide(A.theMarksRed); A2.theMarksRed = wide(A2.theMarksRed); }
        const red1 = A.theMarksRed, red2 = A2.theMarksRed, seen = (red1?.redPixels ?? 0) > 0 || (red2?.redPixels ?? 0) > 0;
        // which half: by the mean red of the red pixels where it differs by more than 30 of 255 (a mark alone in the view); else by
        // the red of all the red pixels together (pixels times mean) where one picture has more than 1.25 times the other's: a red
        // light at the mark (the breaker lever, J1, since night-44) reddens much of the view, and the mean alone no longer tells
        const sum1 = (red1?.redPixels ?? 0) * (red1?.red ?? 0), sum2 = (red2?.redPixels ?? 0) * (red2?.red ?? 0);
        const byMean = Math.abs((red1?.red ?? 0) - (red2?.red ?? 0)) > 30, byAll = Math.max(sum1, sum2) > 1.25 * Math.min(sum1, sum2);
        const blinks = seen && (byMean || byAll), firstIsDim = byMean ? (red1?.red ?? 0) < (red2?.red ?? 0) : sum1 < sum2;
        const nameOf = (first) => (blinks ? (first === firstIsDim ? 'the dim half' : 'the bright half') : first ? 'the first picture' : 'the second picture, a quarter of a second later');
        const apart = round(A2.theChecksClock - A.theChecksClock, 3), quarter = Math.abs(((apart - 0.25) % 0.5 + 0.5) % 0.5) < 0.002 || Math.abs(((apart - 0.25) % 0.5 + 0.5) % 0.5 - 0.5) < 0.002;
        const O = secondIsWorse ? { A, S, on, own, ownS, madeOut, onS: Q.on.stand } : { A: A2, S: S2, on: on2, own: own2, ownS: ownS2, madeOut: madeOut2, onS: Q2.on.stand };
        blink = { ruled: 'both halves of the blink count; the worse half decides; made out in one half only is FAIL (the lead, Dec 15, mail 423)',
          thisRowIsOf: nameOf(!secondIsWorse), theOtherIs: nameOf(secondIsWorse), theMarkBlinksBetweenTheTwoPictures: blinks,
          theHalfIsReadBy: !blinks ? 'not told apart' : byMean ? (washed ? 'the mean red of the pixels of the wider count (red over 60 and over one and a half times its green and blue; the two differ by more than 30 of 255): in one picture the mark is washed pale and no pixel is red by the first rule' : 'the mean red of the red pixels (the two differ by more than 30 of 255)') : 'the red of all the red pixels together (one picture has more than 1.25 times the other\'s)',
          theMarksRedInThisRowsPicture: secondIsWorse ? red2 : red1, theMarksRedInTheOtherPicture: secondIsWorse ? red1 : red2,
          secondsOfTheChecksClockBetweenTheTwo: apart, aQuarterOfASecondAndWholeHalfSeconds: quarter,
          madeOutInThisHalf: secondIsWorse ? madeOut2 : madeOut, madeOutInTheOtherHalf: O.madeOut, madeOutInBoth: madeOut && madeOut2 };
        other = O; names = [nameOf(true), nameOf(false)]; each.push({ A: A2, own: own2, madeOut: madeOut2 });
        if (secondIsWorse) { A = A2; S = S2; on = on2; own = own2; ownS = ownS2; madeOut = madeOut2; }
      }
      const onS = other && A === Q2[k]['1m'] ? Q2.on.stand : Q.on.stand;
      return { A, S, on, own, ownS, madeOut, other, blink, onS, names, each };
      };
      let X = pick(Q, Q2, two), four = null;
      if (gotFour) {
        // the four instants of a row of a fault with a strobe: the first and the third are 3 s (and whole 6 s) apart, the second
        // and the fourth too; of each such two the one in a flash is read from the pictures (the whole picture without the part
        // more than twice as bright in the mean as the other's)
        const Y = pick(Q3, Q4, true), share = (e) => (e.own > 0 ? e.A.pixelsOver12 / e.own : 0);
        const flash = (a, b) => { const wa = a.A.theWholePictureWithoutItIsBrightBy, wb = b.A.theWholePictureWithoutItIsBrightBy; if (typeof wa !== 'number' || typeof wb !== 'number') return [null, null]; return wa > 2 * wb ? [true, false] : wb > 2 * wa ? [false, true] : [null, null]; };
        const [f1, f3] = flash(X.each[0], Y.each[0]), [f2, f4] = flash(X.each[1], Y.each[1]);
        const three = (a, b) => { const d = b.A.theChecksClock - a.A.theChecksClock, m = ((d - 3) % 6 + 6) % 6; return { seconds: round(d, 3), threeSecondsAndWholeSixSeconds: m < 0.002 || 6 - m < 0.002 }; };
        const t13 = three(X.each[0], Y.each[0]), t24 = three(X.each[1], Y.each[1]);
        const sameHalves = !!(X.blink?.theMarkBlinksBetweenTheTwoPictures && Y.blink?.theMarkBlinksBetweenTheTwoPictures && X.names[0] === Y.names[0] && X.names[1] === Y.names[1]);
        const all = [['the first', X.each[0], X.names[0], f1], ['the second', X.each[1], X.names[1], f2], ['the third', Y.each[0], Y.names[0], f3], ['the fourth', Y.each[1], Y.names[1], f4]].map(([instant, e, half, f]) => ({ instant, half,
          inAFlashOfTheStrobe: f, called: `${half}, ${f === null ? 'flash or not is not told' : f ? 'in a flash of the strobe' : 'between two flashes'}`, theWholePictureWithoutItIsBrightBy: e.A.theWholePictureWithoutItIsBrightBy ?? null, theMarksRed: e.A.theMarksRed?.red ?? null,
          picturesAtSecondsAfterTheBreak: round(e.A.t - r.starts.at), theChecksClock: e.A.theChecksClock, itsOwnPixels: e.own, wanted: `${Math.ceil(e.own / 2)} pixels or more over 12 of 255, differing by 16 or more in the mean`,
          got: `${e.A.pixelsOver12} pixels over 12 of 255, differing by ${e.A.meanDifferenceOfThose} in the mean`, madeOut: e.madeOut, pictures: e.A.pictures, share: share(e), mean: e.A.meanDifferenceOfThose }));
        const worst = all.reduce((a, b) => (a.madeOut !== b.madeOut ? (a.madeOut ? b : a) : b.share !== a.share ? (b.share < a.share ? b : a) : b.mean < a.mean ? b : a));
        const asRuled = sameHalves && f1 !== null && f2 !== null && t13.threeSecondsAndWholeSixSeconds && t24.threeSecondsAndWholeSixSeconds && !!X.blink?.aQuarterOfASecondAndWholeHalfSeconds && !!Y.blink?.aQuarterOfASecondAndWholeHalfSeconds;
        const not = all.filter((e) => !e.madeOut).map((e) => e.called);
        four = { ruled: 'each half of the blink of the mark is taken once in a flash of the strobe and once between two flashes; the row passes when the part is made out at all four; the weakest of the four is the row; for J6 only, whose own effect the strobe is (the lead, Dec 15, mail 441, point 1)',
          howTheFlashIsRead: 'from the pictures themselves: of the two pictures of one half of the blink, 3 s (and whole 6 s) of the check\'s clock apart, the one in a flash is the one whose whole picture without the part is more than twice as bright in the mean as the other\'s',
          theWeakestIs: worst.called, thisRowIsOfTheInstant: worst.instant, eachHalfOnceInAFlashAndOnceBetweenTwoFlashes: asRuled, theTwoPicturesOfAHalfAreTheSameHalfByTheMarksRed: sameHalves,
          secondsOfTheChecksClockFromTheFirstToTheThird: t13, fromTheSecondToTheFourth: t24, madeOutAtAllFour: not.length === 0, madeOutAt: 4 - not.length, notMadeOutAt: not,
          all: all.map(({ share: _s, mean: _m, ...e }) => e), asRuled };
        // the row is the weakest of the four: it lies in the two of the third and fourth round where one of them is the weakest
        if (worst.instant === 'the third' || worst.instant === 'the fourth') X = Y;
      }
      A = X.A; S = X.S; on = X.on;
      const { own, ownS, madeOut, other, blink, onS } = X;
      // the second count (the lead's mail 420): the part's own pixels beside the aiming dot alone, against the same limit; it does not change the line
      const beside = (X, O) => { const n = O?.aimingDot?.pixelsOver2BesideTheDot, d = X?.aimingDot; if (!(n >= 0) || !d || d.error) return { error: d?.error ?? O?.aimingDot?.error ?? 'not counted' };
        return { theDot: d.theDot, itsOwnPixelsUnderTheDot: O.aimingDot.pixelsOver2UnderTheDot, itsOwnPixelsBesideTheDot: n, wanted: `${Math.ceil(n / 2)} pixels or more over 12 of 255, differing by 16 or more in the mean`,
          got: `${d.pixelsOver12BesideTheDot} pixels over 12 of 255, differing by ${d.meanDifferenceOfThoseBesideTheDot} in the mean`, underTheDot: `${d.pixelsOver12UnderTheDot} pixels over 12 of 255, differing by ${d.meanDifferenceOfThoseUnderTheDot} in the mean`,
          madeOut: n > 0 && d.pixelsOver12BesideTheDot >= n / 2 && d.meanDifferenceOfThoseBesideTheDot >= 16 }; };
      const second = beside(A, on), secondS = beside(S, onS);
      const colour = (X) => (X?.aimingDot && !X.aimingDot.error ? `${X.aimingDot.pixelsOver12InRedGreenOrBlue} pixels over 12 of 255 in red, green or blue, differing by ${X.aimingDot.meanGreatestDifferenceOfThoseInAColour} in the mean of the greatest` : 'not counted');
      // what the night draws within 0.7 m of the fault's wall point, and whether each stands between the eyes and the part
      const things = (r.nightThings ?? []).map(({ matrix, ...t }) => ({ ...t, betweenTheEyesAndThePart: between({ matrix }, A.eyesAt, A.partAt) }));
      const before = things.filter((t) => t.betweenTheEyesAndThePart);
      const measured = { seed: r.seed, stoodFor: r.stoodFor, starts: r.starts, picturesAtSecondsAfterTheBreak: round(A.t - r.starts.at), flashlight: k, metres: 1, bar: BAR, picturesWaitedTimes: WAIT,
        ...(A.aimed ? { aimed: A.aimed } : {}),
        drawnByTheGame: A.drawnByTheGame, bodyInTheScene: A.inTheScene, inTheListOfRoomsTheGameLoads: inTheList, whatTheNightDrawsAtTheFault: things,
        itsOwnPixels: own, wanted: `${Math.ceil(own / 2)} pixels or more over 12 of 255, differing by 16 or more in the mean`,
        got: `${A.pixelsOver12} pixels over 12 of 255, differing by ${A.meanDifferenceOfThose} in the mean`, madeOut,
        besideTheAimingDot: { said: 'a second count beside the line, not changing it (the lead, Dec 15, mail 420): the part\'s own pixels beside the game\'s aiming dot alone, against the same limit', ...second },
        colourBesideBrightness: { said: 'colour does not count, brightness alone decides (the lead, Dec 15, mail 423); a second number beside the answer', got: colour(A), fromTheFaultsOwnStand: colour(S) },
        ...(blink ? { theBlink: blink, theOtherHalf: { half: blink.theOtherIs, picturesAtSecondsAfterTheBreak: round(other.A.t - r.starts.at), itsOwnPixels: other.own, wanted: `${Math.ceil(other.own / 2)} pixels or more over 12 of 255, differing by 16 or more in the mean`,
          got: `${other.A.pixelsOver12} pixels over 12 of 255, differing by ${other.A.meanDifferenceOfThose} in the mean`, madeOut: other.madeOut, besideTheAimingDot: beside(other.A, other.on), colourBesideBrightness: colour(other.A),
          at1m: other.A, fromTheFaultsOwnStand: { ...other.S, itsOwnPixels: other.ownS, madeOut: made(other.S, other.ownS), besideTheAimingDot: beside(other.S, other.onS) } },
          ...(madeOut !== other.madeOut ? { why: `made out in one half only: in ${blink.theOtherIs} and not in ${blink.thisRowIsOf}` } : {}) } : {}),
        ...(four ? { theFourInstants: (({ asRuled: _a, ...f }) => f)(four), ...(!four.asRuled ? { why: 'the four pictures of this row did not fall as ruled (each half of the blink once in a flash of the strobe and once between two flashes), so the row is not measured as ruled' } : four.notMadeOutAt.length ? { why: `made out at ${four.madeOutAt} of the four only: not in ${four.notMadeOutAt.join(' and not in ')}` } : {}) }
          : wantFour ? { why: 'the third and the fourth instant of this row (the lead\'s mail 441: each half of the blink once in a flash of the strobe and once between two flashes) were not taken' } : {}),
        ...(A.drawnByTheGame ? {} : { theNumbersAre: 'a look: the game left the part out and the check switched it on for the pictures' }),
        at1m: A, fromTheFaultsOwnStand: { ...S, itsOwnPixels: ownS, madeOut: made(S, ownS), besideTheAimingDot: secondS },
        fair: r.ok === true, tries: r.tries, slow: r.slow };
      say(SETTING, id, `drawn by the game ${A.drawnByTheGame};`, `own ${own} px;`, `${A.pixelsOver12} px over 12 by ${A.meanDifferenceOfThose} (it ${A.itsBrightness}, behind ${A.behindIt}): ${madeOut ? 'made out' : 'NOT made out'};`, `from the stand ${S.pixelsOver12} of ${ownS} by ${S.meanDifferenceOfThose};`, `beside the aiming dot ${second.error ?? `${second.got.split(' pixels')[0]} of ${second.itsOwnPixelsBesideTheDot} by ${A.aimingDot.meanDifferenceOfThoseBesideTheDot}: ${second.madeOut ? 'made out' : 'NOT made out'}`}`);
      if (blink) say(SETTING, id, `this row is of ${blink.thisRowIsOf} (the mark's red ${blink.theMarksRedInThisRowsPicture?.red ?? 'none'}); ${blink.theOtherIs} (the mark's red ${blink.theMarksRedInTheOtherPicture?.red ?? 'none'}): ${other.A.pixelsOver12} of ${other.own} by ${other.A.meanDifferenceOfThose}: ${other.madeOut ? 'made out' : 'NOT made out'}; ${blink.secondsOfTheChecksClockBetweenTheTwo} s apart`);
      if (four) say(SETTING, id, `the four: ${four.all.map((e) => `${e.instant} (${e.called}) ${e.got.split(' pixels')[0]} of ${e.itsOwnPixels} by ${e.got.split('differing by ')[1].split(' ')[0]}: ${e.madeOut ? 'made out' : 'NOT made out'}`).join('; ')}; the weakest: ${four.theWeakestIs}; fell as ruled: ${four.asRuled}`);
      if (A.drawnByTheGame) {
        const fairly = r.ok === true && (!blink || blink.aQuarterOfASecondAndWholeHalfSeconds) && (!wantFour || (!!four && four.asRuled));
        if (fairly && !madeOut && NOT_COUNTED[id]) {
          L.lines.push({ kind, id, setting: SETTING, what, result: 'NOT COUNTED', measured, why: NOT_COUNTED[id] });
          console.log(`NOT COUNTED  ${kind}/${id}  ${what}  ${NOT_COUNTED[id]}  ${JSON.stringify(measured)}`);
          continue;
        }
        line(id, what, fairly && madeOut, measured); continue;
      }
      const look = own === 0 ? (before.length ? `With the body switched on by the check no pixel of the picture changes: ${before.map((t) => `a box of the night (${t.mesh}, copy ${t.copy}) of ${t.size.join(' by ')} m at ${t.at.join(', ')}`).join(' and ')} ${before.length > 1 ? 'stand' : 'stands'} between the eyes and the part.` : 'With the body switched on by the check no pixel of the picture changes; the check found no box of the night between the eyes and the part.') : `With the body switched on by the check: ${madeOut ? 'made out' : 'NOT made out'} (${measured.got}; wanted ${measured.wanted}).`;
      if (!A.inTheScene) {
        // the game has no such body in the scene at all: nothing to switch on, no numbers of a look
        const why = `the game has no body ${p.prop}@${code} in its scene while the fault is on${inTheList ? ', though the list of rooms the game loads (data/rooms.json) has its move' : ': the list of rooms the game loads (data/rooms.json) has no move with the body ' + p.prop + ' for ' + code + ', so the game cannot reach it yet'}. A player cannot find it on this build.`;
        if (inTheList) { line(id, what, false, { ...measured, why }); continue; }
        L.lines.push({ kind, id, setting: SETTING, what, result: 'NOT TESTED', measured, why });
        console.log(`NOT TESTED  ${kind}/${id}  ${what}  ${why}  ${JSON.stringify(measured)}`);
        continue;
      }
      if (inTheList) { line(id, what, false, { ...measured, why: `the game leaves ${p.name} out of the drawing while the fault is on (the body ${p.prop}@${code} is in the scene with visible false), though the list of rooms the game loads has its move: only the check switched it on. ${look}` }); continue; }
      const why = `the game cannot reach ${p.name} yet: the list of rooms the game loads (data/rooms.json) has no move with the body ${p.prop} for ${code}, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. ${look}`;
      L.lines.push({ kind, id, setting: SETTING, what, result: 'NOT TESTED', measured, why });
      console.log(`NOT TESTED  ${kind}/${id}  ${what}  ${why}  ${JSON.stringify(measured)}`);
    }
  }
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights: Object.fromEntries(jobs.map((c) => [c, FIRST[c].seed])), putSecondsAfterTheBreak: AFTER, picturesOfEachRow: opt.one ? 'one' : 'two, a quarter of a second (and whole half seconds) of the check\'s clock apart: the two halves of the blink' + (jobs.some((c) => STROBE.includes(c)) ? `; four for the rows of ${jobs.filter((c) => STROBE.includes(c)).join(', ')}: the two once more 3 s (and whole 6 s) later, so that each half is taken once in a flash of the strobe and once between two flashes (the lead, Dec 15, mail 441)` : ''), theSecondRound: opt.one ? undefined : Object.fromEntries(results.map((x) => [x.code, x.r.second ? { theFirstRoundBeganAt: x.r.second.firstFrom, wantedFrom: x.r.second.wantedFrom, from: x.r.second.from } : null])),
    theThirdAndFourthRound: opt.one || !results.some((x) => x.r.third) ? undefined : Object.fromEntries(results.filter((x) => x.r.third).map((x) => [x.code, { third: { theFirstRoundBeganAt: x.r.third.theRoundItFollowsBeganAt, wantedFrom: x.r.third.wantedFrom, from: x.r.third.from }, fourth: x.r.fourth ? { theSecondRoundWasWantedFrom: x.r.fourth.theRoundItFollowsBeganAt, wantedFrom: x.r.fourth.wantedFrom, from: x.r.fourth.from } : null }])), fromInside: typeof opt.at === 'string' ? Object.fromEntries(results.map((x) => [x.code, x.r.fromInside ?? { error: x.r.error ?? 'not reached' }])) : undefined, errors: [...new Set(errors)].slice(0, 8),
    measure: 'mine, not the kit\'s: the picture as drawn and the same instant with the part left out are compared pixel by pixel by brightness (Rec. 709 weights); the part\'s own pixels are those that differ by more than 2 of 255 with the flashlight on; made out with the flashlight off: half of its own pixels or more differ by more than 12 of 255, and those differ by 16 or more in the mean' } };
}
