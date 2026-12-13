// npm run feed                   What the tablet's nine camera pictures look like in a dark building (kit/REQUESTS.md R50), in the
//                                live game: how bright each picture is, and whether the Statue on its plinth can be told from the
//                                room in the picture of the camera that looks at it. The record is out/feed.json.
//   --seed 1  --tier desktop  --size 960x540  --levels 0,0.03,0.12 (try other gains, 0 is none; tests only; the checks are on the last)  --only wall (the last two checks alone)
//   --cloth 0,0.25,0.5 (try other greys for the Statue's suit in a camera's picture, stage.feed.cloth; tests only; the check is on the last)  --only statue (that check alone)
// It also checks that the tablet's words can be read from the page (R52), and that at the light switches where the body stands
// against a wall no wall cuts through the lifted tablet and no prompt shows under it (R51).
// The measures are the hand-play checker's: half a picture's dots brighter than 16 of 255, and twelve squares of 4 by 4 dots or
// more that change (by over 12 of 255 on average) when the creature is left out of the picture.
// The Statue (R72) is judged by the checker's own line (tools/play-cameras.mjs, C4-statue): of the whole view at 960 by 540, the
// part where the camera's picture sits (tools/play-lib.mjs TABLET.picture), in squares of 4 pixels, twelve or more that differ by
// more than 12 of 255 and by 16 or more on average. The figure is about 6 pixels wide there, so how many squares it changes
// depends on where the grid of squares starts: it is counted for all 16 starts and the least of them is judged.
// Every picture is taken with the night held at a rules step set beforehand (holdAt, R199): the first at step 40, then 8 steps on
// for each camera and 2 for each light switch, however fast the machine is. So a picture shows the same instant of the night in
// every run (a fault's lamp that blinks is caught at the same blink), and the record names each picture's step and a mark of
// its dots (`picture`): two runs on one machine give the same marks. The night goes on only between two pictures, and only as
// far as the next one's step; while it is held the camera's picture is drawn again by the test's own call (feedAgain).
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ seed: 1, tier: 'desktop', size: '960x540' });
const [W, H] = String(a.size).split('x').map(Number);
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const dir = path.join(ROOT, 'out/work/feed'); fs.mkdirSync(dir, { recursive: true });
const site = await serve({ dist: !!a.dist }), browser = await launch();
const checks = []; const say = (check, ok, more = {}) => { checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const out = { what: "the tablet's camera pictures in a dark building", seed: Number(a.seed), tier: a.tier, window: `${W}x${H}`, feed: rules.stage.feed, cameras: [] };
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tier: a.tier }, { width: W, height: H });
  const P = await playing(page), { G } = P;
  for (const k of [0, 1, 2]) await G((k) => window.__game.set('wakes.' + k, 1e6), k);
  const pictures = async (n) => { const p = (await P.now()).pictures; await page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: 120000 }); };
  // the night is held at rules step n (asked for before it gets there), and two pictures of the view have been drawn of it
  const FIRST = 40, ON = 8, SWITCH = 2, held = [];
  let at = 0;
  const hold = async (n, what) => {
    at = n; await G((n) => window.__game.holdAt(n), n);
    await page.waitForFunction((n) => window.__game.screen().phase === 'night' && window.__game.night().step >= n, n, { timeout: 300000 });
    await pictures(2); held.push({ what, planned: n, step: await G(() => window.__game.night().step) });
  };
  const on = (steps, what) => hold(at + steps, what);
  // in the held night: one picture of the view (so its shadows are those of what stands there now), then the camera's picture
  // drawn again, and one picture of the view more
  const again = async () => {
    await pictures(1); const d = await G(() => window.__game.screen().feed.drawn);
    if (!(await G(() => window.__game.feedAgain()))) throw new Error('the tablet is down: no camera picture to draw again');
    await page.waitForFunction((to) => window.__game.screen().feed.drawn >= to, d + 1, { timeout: 120000 }); await pictures(1);
  };
  const mark = (b64) => crypto.createHash('sha256').update(Buffer.from(b64, 'base64')).digest('hex').slice(0, 16);
  await G((n) => window.__game.holdAt(n), FIRST);
  await P.click();
  await hold(FIRST, 'the night begun');
  // where the camera's picture is in the window: the tablet's picture is 0.24 m wide, 0.26 m from the eyes, 0.011 m under the middle
  const fov = rules.hand.fov * Math.PI / 180, half = Math.tan(fov / 2) * 0.26, feed = rules.stage.feed, pw = 0.24, ph = pw * feed.height / feed.width;
  const clip = { x: Math.ceil(W / 2 - (pw / 2) / half * (H / 2)) + 2, y: Math.ceil(H / 2 + (0.011 - ph / 2) / half * (H / 2)) + 2 };
  clip.width = Math.floor(pw / half * (H / 2)) - 4; clip.height = Math.floor(ph / half * (H / 2)) - 4;
  const grab = async (name) => { const buf = await page.screenshot({ type: 'png', clip, timeout: 180000 }); if (name) fs.writeFileSync(path.join(dir, name + '.png'), buf); return buf.toString('base64'); };
  // the picture's brightness: mean, share of dots over 16, and its 4 by 4 squares' means
  const read = (b64) => G(async (b64) => {
    const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, n = c.width * c.height; let sum = 0, over = 0;
    const sw = Math.floor(c.width / 4), sh = Math.floor(c.height / 4), sq = new Array(sw * sh).fill(0);
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const i = (y * c.width + x) * 4, l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; sum += l; if (l > 16) over++;
      const qx = x >> 2, qy = y >> 2; if (qx < sw && qy < sh) sq[qy * sw + qx] += l / 16;
    }
    return { mean: +(sum / n).toFixed(1), over16: +(100 * over / n).toFixed(1), squares: sq };
  }, b64);
  // the Statue, by the checker's line: two pictures of the whole view, the part where the camera's picture sits, squares of 4 pixels
  const PART = [0.336, 0.365, 0.664, 0.690];
  const whole = async (name) => { const buf = await page.screenshot({ type: 'png', timeout: 180000 }); if (name) fs.writeFileSync(path.join(dir, name + '.png'), buf); return buf.toString('base64'); };
  const told = (a, b) => G(async ({ a, b, part }) => {
    const lum = async (b64) => {
      const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      const x0 = Math.round(part[0] * img.width), y0 = Math.round(part[1] * img.height), w = Math.round((part[2] - part[0]) * img.width), h = Math.round((part[3] - part[1]) * img.height);
      const d = g.getImageData(x0, y0, w, h).data, l = new Float64Array(w * h);
      for (let i = 0; i < w * h; i++) l[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2];
      return { w, h, l };
    };
    const A = await lum(a), B = await lum(b), starts = [];
    for (let oy = 0; oy < 4; oy++) for (let ox = 0; ox < 4; ox++) {
      const W = Math.floor((A.w - ox) / 4), H = Math.floor((A.h - oy) / 4), on = new Uint8Array(W * H); let n = 0, sum = 0;
      for (let qy = 0; qy < H; qy++) for (let qx = 0; qx < W; qx++) {
        let va = 0, vb = 0;
        for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const i = (oy + qy * 4 + y) * A.w + ox + qx * 4 + x; va += A.l[i]; vb += B.l[i]; }
        const dif = Math.abs(va - vb) / 16;
        if (dif > 12) { n++; sum += dif; on[qy * W + qx] = 1; }
      }
      // the figure is the largest group of changed squares that touch (side or corner): its shadow on a wall behind it also
      // changes a square or two, away from it, and is not part of how wide and tall the figure is (R95)
      let best = { squares: 0, wide: 0, tall: 0 };
      for (let k = 0; k < W * H; k++) if (on[k] === 1) {
        const todo = [k]; on[k] = 2; let m = 0, bx0 = W, by0 = H, bx1 = -1, by1 = -1;
        while (todo.length) { const q = todo.pop(), qx = q % W, qy = (q - qx) / W; m++; bx0 = Math.min(bx0, qx); bx1 = Math.max(bx1, qx); by0 = Math.min(by0, qy); by1 = Math.max(by1, qy);
          for (let y = Math.max(0, qy - 1); y <= Math.min(H - 1, qy + 1); y++) for (let x = Math.max(0, qx - 1); x <= Math.min(W - 1, qx + 1); x++) if (on[y * W + x] === 1) { on[y * W + x] = 2; todo.push(y * W + x); } }
        if (m > best.squares) best = { squares: m, wide: bx1 - bx0 + 1, tall: by1 - by0 + 1 };
      }
      starts.push({ changed: n, of: W * H, meanDifference: n ? +(sum / n).toFixed(1) : 0, wide: best.wide, tall: best.tall, inTheFigure: best.squares });
    }
    const least = starts.reduce((x, y) => (y.changed < x.changed ? y : x)), most = starts.reduce((x, y) => (y.changed > x.changed ? y : x));
    return { checkersGrid: starts[0], least, most, counts: starts.map((q) => q.changed) };
  }, { a, b, part: PART });
  await P.tap('Tab'); await on(ON, 'the tablet up');
  if ((await G(() => window.__game.night().player.tablet)) !== true) throw new Error('the tablet did not come up');
  const statue = map.creatures[0], cams = map.cams;
  // The gain is put on when the tablet's picture is shown, so one camera picture can be read at several gains: the last is the one checked.
  const words = [], levels = a.levels !== undefined ? String(a.levels).split(',').map(Number) : [rules.stage.feed.level], tried = levels.map((level) => ({ level, cameras: [] }));
  const shots = async (name) => { const r = []; for (const level of levels) { await G((v) => window.__game.set('stage.feed.level', v), level); await again(); const b64 = await grab(level === levels.at(-1) ? name : null); r.push({ ...(await read(b64)), picture: mark(b64) }); } return r; };
  const cloths = a.cloth !== undefined ? String(a.cloth).split(',').map(Number) : [rules.stage.feed.cloth ?? 0];
  for (let k = 1; k <= (a.only === 'wall' ? 0 : cams.length); k++) {
    if (a.only === 'statue' && cams[k - 1].room !== statue.wake.room) continue;
    await P.tap('Digit' + k); await on(ON, `camera ${k}`);
    if ((await G(() => window.__game.night().player.cam)) !== k - 1) throw new Error(`camera ${k} did not come up`);
    const withIt = await shots(`camera ${k}`);
    words.push((await G(() => window.__game.screen())).tabletWords);
    const rows = withIt.map((w) => ({ camera: k, name: cams[k - 1].name, step: at, picture: w.picture, mean: w.mean, over16: w.over16 }));
    if (cams[k - 1].room === statue.wake.room) {
      await G(() => window.__game.leaveOut(0, true));
      const without = await shots(`camera ${k} without the Statue`);
      await G(() => window.__game.leaveOut(0, false));
      // R72: the checker's line, at each grey tried for the suit (the last is the one in config/rules.json unless --cloth says otherwise)
      out.statue = [];
      for (const c of cloths) {
        await G((v) => window.__game.set('stage.feed.cloth', v), c); await G((v) => window.__game.set('stage.feed.level', v), levels.at(-1));
        await again(); const withS = await whole(`view, camera ${k}, cloth ${c}`);
        await G(() => window.__game.leaveOut(0, true)); await again(); const withoutS = await whole(c === cloths.at(-1) ? `view, camera ${k}, without the Statue` : null);
        await G(() => window.__game.leaveOut(0, false));
        const r = { camera: k, cloth: c, ...(await told(withS, withoutS)) }; out.statue.push(r); console.log(JSON.stringify(r));
      }
      rows.forEach((row, n) => { row.statueSquares = withIt[n].squares.filter((v, i) => Math.abs(v - without[n].squares[i]) > 12).length; row.squares = withIt[n].squares.length; });
    }
    rows.forEach((row, n) => tried[n].cameras.push(row)); console.log(JSON.stringify({ camera: k, name: cams[k - 1].name, levels, means: rows.map((r) => r.mean), over16: rows.map((r) => r.over16), ...(rows[0].statueSquares !== undefined ? { statueSquares: rows.map((r) => r.statueSquares), of: rows[0].squares } : {}) }));
  }
  out.cameras = tried.at(-1).cameras; out.level = levels.at(-1);
  if (levels.length > 1) out.levels = tried.map((t) => ({ level: t.level, means: t.cameras.map((c) => c.mean), over16: t.cameras.map((c) => c.over16), statueSquares: t.cameras.find((c) => c.statueSquares !== undefined)?.statueSquares }));
  if (out.statue) {
    const j = out.statue.at(-1), fig = j.least;
    say("R72, by the hand-play checker's line: in the view with the tablet up, the Statue on its plinth changes twelve squares or more of the camera's picture, by 16 of 255 or more on average, wherever the grid of squares starts",
      fig.changed >= 12 && fig.meanDifference >= 16 && j.checkersGrid.changed >= 12 && j.checkersGrid.meanDifference >= 16, { cloth: j.cloth, checkersGrid: j.checkersGrid, least: j.least, most: j.most, counts: j.counts });
    say('R72, R95: what changes is a standing figure (the largest group of changed squares that touch): eight squares or more tall and over twice as tall as it is wide, at the starts of the grid with the fewest and the most squares', fig.tall >= 8 && fig.tall > 2 * fig.wide && j.most.tall > 2 * j.most.wide, { least: { wide: fig.wide, tall: fig.tall }, most: { wide: j.most.wide, tall: j.most.tall } });
  }
  if (a.only !== 'wall' && a.only !== 'statue') {
  say('every camera has half its picture or more brighter than 16 of 255, the room dark', out.cameras.every((c) => c.over16 >= 50), { over16: out.cameras.map((c) => c.over16), means: out.cameras.map((c) => c.mean) });
  const st = out.cameras.filter((c) => c.statueSquares !== undefined);
  say('the Statue on its plinth changes twelve squares or more of the picture of the camera that looks at it', st.length > 0 && st.every((c) => c.statueSquares >= 12), { cameras: st.map((c) => ({ camera: c.camera, squares: c.statueSquares, of: c.squares })) });
  // R52: the tablet's words, from the page
  say("the tablet's words can be read from the page: the clock, each camera's name, the job sheet", words.length === cams.length && words.every((w, k) => w && /\d/.test(w.clock) && w.name === cams[k].name && w.camera === k + 1 && typeof w.sheet === 'string' && w.sheet.length > 0),
    { first: words[0] ? { clock: words[0].clock, camera: words[0].camera, name: words[0].name, sheet: words[0].sheet, lines: words[0].lines } : null });
  }
  // R51: at the switches that stand the body against a wall, the lifted tablet is whole and the hand's words are not under it
  if (a.only !== 'statue') {
    const sw = (await G(() => window.__game.things().switches)), rooms = new Set(sw.map((o) => o.room)), far = cams.findIndex((c) => !rooms.has(c.room));
    const cam = far >= 0 ? far : cams.length - 1;       // a camera that sees no switch, so that its picture is the same wherever the body stands
    await P.tap('Digit' + (cam + 1)); await on(ON, `camera ${cam + 1}, in the open`);
    if ((await G(() => window.__game.night().player.cam)) !== cam) throw new Error(`camera ${cam + 1} did not come up`);
    await again(); const base = await read(await grab(null)), rows = [];
    for (const o of sw) {
      await G((o) => window.__game.put(o.node[0], o.node[1], o.x, o.z), o); await on(SWITCH, `at switch ${o.i}`);
      await again(); const here = await read(await grab(null)), under = (await G(() => window.__game.screen())).prompt;
      rows.push({ i: o.i, room: o.room, step: at, differs: +(100 * here.squares.filter((v, k) => Math.abs(v - base.squares[k]) > 12).length / here.squares.length).toFixed(1), prompt: under });
    }
    const worst = rows.reduce((x, y) => (y.differs > x.differs ? y : x));
    say('at every light switch the lifted tablet is whole: under 2 % of its picture differs from the same picture in the open', rows.every((r) => r.differs < 2), { camera: cam + 1, worst, over1: rows.filter((r) => r.differs > 1).map((r) => `${r.i}: ${r.differs} %`) });
    say('no prompt shows under the lifted tablet', rows.every((r) => r.prompt === ''), { shown: rows.filter((r) => r.prompt !== '').map((r) => `${r.i}: ${r.prompt}`) });
    await P.tap('Tab'); await on(ON, 'the tablet down');
    const down = (await G(() => window.__game.screen())).prompt;
    say('with the tablet down the prompt is back', (await G(() => window.__game.night().player.tablet)) === false && down !== '', { prompt: down });
    out.wall = rows;
  }
  out.held = held;
  say('every picture was taken with the night held at the step set for it beforehand', held.length > 0 && held.every((h) => h.step === h.planned), { first: held[0], last: held.at(-1), holds: held.length, missed: held.filter((h) => h.step !== h.planned) });
  say('no page errors', errors.length === 0, { errors });
} catch (e) { say('the check ran to its end', false, { error: String(e.stack ?? e).slice(0, 600) }); }
await browser.close(); await site.close?.();
out.checks = checks; out.pass = checks.every((c) => c.ok);
// the whole check on desktop is the record out/feed.json; a part of it, or another Play setting, is kept beside it
fs.writeFileSync(path.join(ROOT, a.only || a.tier !== 'desktop' ? `out/feed-${a.tier}${a.only ? '-' + a.only : ''}.json` : 'out/feed.json'), JSON.stringify(out, null, 1));
console.log(out.pass ? 'FEED PASS' : 'FEED FAIL'); process.exit(out.pass ? 0 : 1);
