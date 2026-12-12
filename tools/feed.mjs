// npm run feed                   What the tablet's nine camera pictures look like in a dark building (kit/REQUESTS.md R50), in the
//                                live game: how bright each picture is, and whether the Statue on its plinth can be told from the
//                                room in the picture of the camera that looks at it. The record is out/feed.json.
//   --seed 1  --tier desktop  --size 960x540  --levels 0,0.03,0.12 (try other gains, 0 is none; tests only; the checks are on the last)  --only wall (the last two checks alone)
// It also checks that the tablet's words can be read from the page (R52), and that at the light switches where the body stands
// against a wall no wall cuts through the lifted tablet and no prompt shows under it (R51).
// The measures are the hand-play checker's: half a picture's dots brighter than 16 of 255, and twelve squares of 4 by 4 dots or
// more that change (by over 12 of 255 on average) when the creature is left out of the picture.
import fs from 'node:fs';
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
  await P.click();
  await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20);
  // waits until the camera's picture has been drawn again n times, and one picture of the view more
  const drawn = async (n = 1) => { const d = (await G(() => window.__game.screen().feed.drawn)); await page.waitForFunction((to) => window.__game.screen().feed.drawn >= to, d + n, { timeout: 120000 }); await pictures(1); };
  const pictures = async (n) => { const p = (await P.now()).pictures; await page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: 120000 }); };
  // where the camera's picture is in the window: the tablet's picture is 0.24 m wide, 0.26 m from the eyes, 0.011 m under the middle
  const fov = rules.hand.fov * Math.PI / 180, half = Math.tan(fov / 2) * 0.26, feed = rules.stage.feed, pw = 0.24, ph = pw * feed.height / feed.width;
  const clip = { x: Math.ceil(W / 2 - (pw / 2) / half * (H / 2)) + 2, y: Math.ceil(H / 2 + (0.011 - ph / 2) / half * (H / 2)) + 2 };
  clip.width = Math.floor(pw / half * (H / 2)) - 4; clip.height = Math.floor(ph / half * (H / 2)) - 4;
  const grab = async (name) => { const buf = await page.screenshot({ type: 'png', clip }); if (name) fs.writeFileSync(path.join(dir, name + '.png'), buf); return buf.toString('base64'); };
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
  await P.tap('Tab'); await P.within(() => window.__game.night().player.tablet === true, null, 5);
  const statue = map.creatures[0], cams = map.cams;
  // The gain is put on when the tablet's picture is shown, so one camera picture can be read at several gains: the last is the one checked.
  const words = [], levels = a.levels !== undefined ? String(a.levels).split(',').map(Number) : [rules.stage.feed.level], tried = levels.map((level) => ({ level, cameras: [] }));
  const shots = async (name) => { const r = []; for (const level of levels) { await G((v) => window.__game.set('stage.feed.level', v), level); await pictures(2); r.push(await read(await grab(level === levels.at(-1) ? name : null))); } return r; };
  for (let k = 1; k <= (a.only === 'wall' ? 0 : cams.length); k++) {
    await P.tap('Digit' + k); await P.within((c) => window.__game.night().player.cam === c, k - 1, 3);
    await drawn(2);
    const withIt = await shots(`camera ${k}`);
    words.push((await G(() => window.__game.screen())).tabletWords);
    const rows = withIt.map((w) => ({ camera: k, name: cams[k - 1].name, mean: w.mean, over16: w.over16 }));
    if (cams[k - 1].room === statue.wake.room) {
      await G(() => window.__game.leaveOut(0, true)); await drawn(2);
      const without = await shots(`camera ${k} without the Statue`);
      await G(() => window.__game.leaveOut(0, false));
      rows.forEach((row, n) => { row.statueSquares = withIt[n].squares.filter((v, i) => Math.abs(v - without[n].squares[i]) > 12).length; row.squares = withIt[n].squares.length; });
    }
    rows.forEach((row, n) => tried[n].cameras.push(row)); console.log(JSON.stringify({ camera: k, name: cams[k - 1].name, levels, means: rows.map((r) => r.mean), over16: rows.map((r) => r.over16), ...(rows[0].statueSquares !== undefined ? { statueSquares: rows.map((r) => r.statueSquares), of: rows[0].squares } : {}) }));
  }
  out.cameras = tried.at(-1).cameras; out.level = levels.at(-1);
  if (levels.length > 1) out.levels = tried.map((t) => ({ level: t.level, means: t.cameras.map((c) => c.mean), over16: t.cameras.map((c) => c.over16), statueSquares: t.cameras.find((c) => c.statueSquares !== undefined)?.statueSquares }));
  if (a.only !== 'wall') {
  say('every camera has half its picture or more brighter than 16 of 255, the room dark', out.cameras.every((c) => c.over16 >= 50), { over16: out.cameras.map((c) => c.over16), means: out.cameras.map((c) => c.mean) });
  const st = out.cameras.filter((c) => c.statueSquares !== undefined);
  say('the Statue on its plinth changes twelve squares or more of the picture of the camera that looks at it', st.length > 0 && st.every((c) => c.statueSquares >= 12), { cameras: st.map((c) => ({ camera: c.camera, squares: c.statueSquares, of: c.squares })) });
  // R52: the tablet's words, from the page
  say("the tablet's words can be read from the page: the clock, each camera's name, the job sheet", words.length === cams.length && words.every((w, k) => w && /\d/.test(w.clock) && w.name === cams[k].name && w.camera === k + 1 && typeof w.sheet === 'string' && w.sheet.length > 0),
    { first: words[0] ? { clock: words[0].clock, camera: words[0].camera, name: words[0].name, sheet: words[0].sheet, lines: words[0].lines } : null });
  }
  // R51: at the switches that stand the body against a wall, the lifted tablet is whole and the hand's words are not under it
  {
    const sw = (await G(() => window.__game.things().switches)), rooms = new Set(sw.map((o) => o.room)), far = cams.findIndex((c) => !rooms.has(c.room));
    const cam = far >= 0 ? far : cams.length - 1;       // a camera that sees no switch, so that its picture is the same wherever the body stands
    await P.tap('Digit' + (cam + 1)); await P.within((c) => window.__game.night().player.cam === c, cam, 3); await pictures(feed.pictures * 3 + 2);
    const base = await read(await grab(null)), rows = [];
    for (const o of sw) {
      await G((o) => window.__game.put(o.node[0], o.node[1], o.x, o.z), o); await pictures(3);
      const at = await read(await grab(null)), under = (await G(() => window.__game.screen())).prompt;
      rows.push({ i: o.i, room: o.room, differs: +(100 * at.squares.filter((v, k) => Math.abs(v - base.squares[k]) > 12).length / at.squares.length).toFixed(1), prompt: under });
    }
    const worst = rows.reduce((x, y) => (y.differs > x.differs ? y : x));
    say('at every light switch the lifted tablet is whole: under 2 % of its picture differs from the same picture in the open', rows.every((r) => r.differs < 2), { camera: cam + 1, worst, over1: rows.filter((r) => r.differs > 1).map((r) => `${r.i}: ${r.differs} %`) });
    say('no prompt shows under the lifted tablet', rows.every((r) => r.prompt === ''), { shown: rows.filter((r) => r.prompt !== '').map((r) => `${r.i}: ${r.prompt}`) });
    await P.tap('Tab'); await P.within(() => window.__game.night().player.tablet === false, null, 5); await pictures(4);
    const down = (await G(() => window.__game.screen())).prompt;
    say('with the tablet down the prompt is back', down !== '', { prompt: down });
    out.wall = rows;
  }
  say('no page errors', errors.length === 0, { errors });
} catch (e) { say('the check ran to its end', false, { error: String(e.stack ?? e).slice(0, 600) }); }
await browser.close(); await site.close?.();
out.checks = checks; out.pass = checks.every((c) => c.ok);
fs.writeFileSync(path.join(ROOT, 'out/feed.json'), JSON.stringify(out, null, 1));
console.log(out.pass ? 'FEED PASS' : 'FEED FAIL'); process.exit(out.pass ? 0 : 1);
