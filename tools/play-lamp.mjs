// Horror VR Game: hand-play check, a look and not a line of the record. Asked by the lead on Dec 13, 10:30 PM MT: "One look at
// the lamp from the court, with the flashlight off, from 5 m and from the far side of the room: what shows of it." The lamp is
// the caged hand lamp hung inside the sheeted scaffold of the Sculpture court (the hiding spot H13; R276, play-38).
//
// node tools/play-lamp.mjs [--tier quest] [--aside] [--dev]      (the built game in dist/ is used as it is; nothing is built here)
//
// How: a night in which H13 is open (the smallest such seed), flashlight off with F, the clock of the pictures stopped and
// the night brought to 12 s (as in the kind hidesee, so the pictures are the same every time). The player is stood with the
// tests' own `put`, facing the spot's own place on the map (data/map.json: x, y of H13), and a picture is taken:
//   5 m in the view   5 m from the spot along the middle of its view (towards its look point on the map: the side of the tear)
//   5 m at the way in 5 m from the spot along the line through its way out (ex, ey on the map)
//   far side          the free floor of the court furthest from the spot (looked for every half metre)
//   far, clear        the same, of the places with a clear line over the floor to the spot's way out (so nothing stands between)
// At 5 m the first free floor is taken on the line, then every 5 degrees to each side of it as far as 45.
// Under each picture's name the file out/work/lamp-<setting>.json gives what was measured in it: the brightest point (and the
// brightest with the game's own dot in the middle of the picture left out), how many
// points are brighter than 200 and than 128 of 255 and the box they lie in, and the share brighter than 16. No bar: a look.
import fs from 'node:fs';
import path from 'node:path';
import { args } from './lib/harness.mjs';
import { openSite, openPage, setSetting, framesCtx, framesOf, map, isFree, clearWalk, roomAt, round, ROOT } from './play-lib.mjs';
import { nightOf } from './play-seeds.mjs';

const a = args({});
if (typeof a.tier === 'string') setSetting(a.tier);
const setting = typeof a.tier === 'string' ? a.tier : 'desktop', HELD = 12, BODY = 1 / 60;
const h = map.hides.find((q) => q.code === 'H13'), room = map.rooms.find((r) => r.id === h.room);
const at5 = (tx, tz) => {
  const base = Math.atan2(tz - h.y, tx - h.x);
  for (const deg of [0, 5, -5, 10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 35, -35, 40, -40, 45, -45]) {
    const r = base + deg * Math.PI / 180, p = [h.x + 5 * Math.cos(r), h.y + 5 * Math.sin(r)];
    if (isFree(p[0], p[1]) && roomAt(p[0], p[1]) === h.room) return { place: p.map((v) => round(v)), degreesOffTheLine: deg };
  }
  return null;
};
let far = null;
for (const [x0, y0, x1, y1] of room.rects) for (let x = x0 + 0.5; x < x1; x += 0.5) for (let z = y0 + 0.5; z < y1; z += 0.5) {
  const d = Math.hypot(x - h.x, z - h.y); if (isFree(x, z) && (!far || d > far.metres)) far = { place: [x, z], metres: round(d) };
}
let farClear = null;
for (const [x0, y0, x1, y1] of room.rects) for (let x = x0 + 0.5; x < x1; x += 0.5) for (let z = y0 + 0.5; z < y1; z += 0.5) {
  const d = Math.hypot(x - h.x, z - h.y); if (isFree(x, z) && clearWalk(h.ex, h.ey, x, z, 0.05) && (!farClear || d > farClear.metres)) farClear = { place: [x, z], metres: round(d) };
}
const PLACES = [
  { name: '5m-view', said: '5 m from the spot along the middle of its view (the side of the tear)', ...(at5(h.look[0], h.look[1]) ?? {}) },
  { name: '5m-wayin', said: '5 m from the spot on the line through its way out', ...(at5(h.ex, h.ey) ?? {}) },
  { name: 'far', said: 'the free floor of the court furthest from the spot', ...(far ?? {}) },
  { name: 'far-clear', said: 'the free floor of the court furthest from the spot that has a clear line over the floor to its way out', ...(farClear ?? {}) },
];
let seed = 0; while (seed < 400 && nightOf(seed, () => ({ x: 0, y: 0 }), 0).shut.includes('H13')) seed++;
const ctx = await openSite({ dist: !a.dev }), FC = framesCtx(ctx);
const out = { what: 'a look, not a line: the lamp inside the sheeted scaffold (H13) from the court, flashlight off', setting, seed, spot: { code: 'H13', place: [h.x, h.y], wayOut: [h.ex, h.ey], look: h.look, room: h.room }, pictures: [] };
try {
  const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P);
  await P.start();
  await P.tap('KeyF');
  out.flashlightOff = !!(await P.until((e) => e.player.flashlight === false, null, 12));
  await F.pace(0); await F.wait(2);
  const edge = await F.align(), want = Math.max(HELD, Math.ceil((edge.t + 0.25) / 4) * 4), to = await F.toTime(want);
  out.theNightsTimeIsHeldAt = { wanted: want, t: to.t };
  const eye = await ctx.browser.newPage(); await eye.goto('about:blank');
  for (const p of PLACES) {
    if (!p.place) { out.pictures.push({ name: p.name, said: p.said, none: 'no free floor of the court there by the map' }); continue; }
    // --aside: the same places, facing a point one metre to the side of the spot (at right angles to the line to it), so that
    // the game's own dot in the middle of the picture does not lie over the spot
    const dl = Math.hypot(h.x - p.place[0], h.y - p.place[1]), aim = a.aside ? [h.x - (h.y - p.place[1]) / dl, h.y + (h.x - p.place[0]) / dl] : [h.x, h.y];
    if (a.aside) p.name += '-aside';
    await P.put(p.place[0], p.place[1], aim[0], aim[1]);
    await F.on(BODY); await F.wait(3);
    const n = await P.now(), body = await P.G(() => ({ x: window.__hand.body.x, z: window.__hand.body.z, yaw: window.__hand.body.yaw })), png = await P.png(`lamp-${p.name}`);
    const m = await eye.evaluate(async (b64) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const w = img.width, hh = img.height, d = g.getImageData(0, 0, w, hh).data;
      let max = 0, at = null, o16 = 0, total = 0, max2 = 0, at2 = null; const hist = new Uint32Array(256); const box = (lim) => ({ lim, n: 0, x0: w, y0: hh, x1: -1, y1: -1 }), B = [box(200), box(128), box(64)];
      for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        total += l; if (l > 16) o16++; if (l > max) { max = l; at = [x, y]; }
        if (Math.abs(x - (w - 1) / 2) > 8 || Math.abs(y - (hh - 1) / 2) > 8) { if (l > max2) { max2 = l; at2 = [x, y]; } hist[Math.min(255, Math.round(l))]++; }
        for (const b of B) if (l > b.lim) { b.n++; if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y; }
      }
      const f = (b) => ({ points: b.n, box: b.n ? [b.x0, b.y0, b.x1, b.y1] : null });
      return { size: [w, hh], meanBrightness: +(total / (w * hh)).toFixed(2), brightest: +max.toFixed(1), brightestAt: at, withoutTheGamesOwnDotInTheMiddle: { leftOut: 'the 17 by 17 points in the middle of the picture, where the game draws its dot', brightest: +max2.toFixed(1), brightestAt: at2, pointsBrighterThan: { 100: hist.slice(101).reduce((p, q) => p + q, 0), 80: hist.slice(81).reduce((p, q) => p + q, 0) } }, shareBrighterThan16: +(o16 / (w * hh)).toFixed(4), brighterThan200: f(B[0]), brighterThan128: f(B[1]), brighterThan64: f(B[2]) };
    }, png.toString('base64'));
    out.pictures.push({ name: p.name, file: `out/play/lamp-${p.name}${setting === 'desktop' ? '' : '-' + setting}.png`, said: p.said, stoodAt: p.place, ...(p.degreesOffTheLine !== undefined ? { degreesOffTheLine: p.degreesOffTheLine } : {}),
      metresFromTheSpot: round(Math.hypot(p.place[0] - h.x, p.place[1] - h.y)), facing: a.aside ? 'a point 1 m to the side of the spot, so that the game\'s own dot does not lie over it' : 'the spot', theBodyIsAt: [round(body.x), round(body.z)], within5cmOfThePlace: Math.hypot(body.x - p.place[0], body.z - p.place[1]) <= 0.05, t: n.t, phase: n.screen.phase, over: n.over, flashlight: n.player.flashlight, roomLit: n.lit.includes(h.room),
      effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe }, faultsBroken: (n.faults ?? []).filter((q) => q.broken).map((q) => q.code ?? q.id), creaturesAwake: (n.creatures ?? []).filter((q) => q.awake).map((q) => q.id), measured: m });
    console.log(JSON.stringify(out.pictures[out.pictures.length - 1]));
  }
  out.errors = P.errors.slice(0, 5);
  await P.close();
} finally { await ctx.close(); }
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, `out/work/lamp-${setting}${a.aside ? '-aside' : ''}.json`), JSON.stringify(out, null, 1) + '\n');
console.log(`LAMP LOOK ${setting}: ${out.pictures.filter((p) => p.file).length} pictures, seed ${seed}, flashlight off ${out.flashlightOff}`);
