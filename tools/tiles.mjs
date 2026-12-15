// node tools/tiles.mjs           R306 (mail 250 of Dec 14, 2026, the reading ruled in mail 303): the row of nine numbered camera
//                                tiles on the tablet, above the picture, in the real 3D game in the test browser, on real keys:
//                                where each tile lies on the face of the tablet (game.tablet.tiles(), game.tablet.tileAt(x, y),
//                                game.tablet.face()), so that a finger can pick a camera.
//                                The pictures are out/work/tiles/; the record is out/tiles.json.
//   --tier quest | desktop       the setting (else the page's own)
//   --seed N                     the night (else 1)
// What a test may do that a player cannot: `set` puts the three wakes off before the night starts. Not a balanced night.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({}), seed = Number(a.seed) || 1, T0 = Date.now();
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), TL = rules.stage.feed.tiles;
const dir = path.join(ROOT, 'out/work/tiles');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 };
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const r4 = (v) => +v.toFixed(4);

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), G = P.G;
  for (const [k, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6]]) await G(([k, v]) => window.__game.set(k, v), [k, v]);
  const down0 = await G(() => window.__game.screen());
  say('with the tablet down no tile is told of', down0.tabletTiles === null, { tabletTiles: down0.tabletTiles });
  await G(() => window.__game.start());
  await P.click(size.width / 2, size.height / 2); await P.pass(0.5);
  await P.tap('Tab');
  const up = await P.within(() => window.__game.screen().tabletWords !== null && window.__game.screen().tabletTiles?.some((t) => t.shown), null, 3);
  await P.pass(1);
  const s = await G(() => window.__game.screen()), T = s.tabletTiles ?? [], F = s.tabletFace;
  await page.screenshot({ path: path.join(dir, '1 the tablet up, the first camera.png') });
  say('with the tablet up there are nine tiles, numbered 1 to 9 in the order of the cameras and named as the map names them', up.ok && T.length === map.cams.length && T.every((t, i) => t.cam === i && t.number === i + 1 && t.name === map.cams[i].name),
    { tiles: T.map((t) => `${t.number} ${t.name}`) });
  const edge = (p) => ({ l: p.at[0] - p.size[0] / 2, r: p.at[0] + p.size[0] / 2, b: p.at[1] - p.size[1] / 2, t: p.at[1] + p.size[1] / 2 });
  const sl = edge(F.slab), pic = edge(F.picture), E = T.map(edge), eps = 1e-9;
  say('the tiles stand in one row above the picture, side by side, none over another or over the picture, each of the size config/rules.json gives',
    E.every((e, i) => e.b >= pic.t + TL.gap - eps && Math.abs(T[i].size[1] - TL.tall) < eps && Math.abs(T[i].size[0] - F.picture.size[0] / T.length) < eps && (i === 0 || Math.abs(e.l - E[i - 1].r) < eps)) && Math.abs(E[0].l - pic.l) < eps && Math.abs(E.at(-1).r - pic.r) < eps,
    { tile: { wide: r4(T[0].size[0]), tall: r4(T[0].size[1]) }, rowFrom: r4(E[0].b), rowTo: r4(E[0].t), pictureTop: r4(pic.t), firstLeft: r4(E[0].l), lastRight: r4(E.at(-1).r) });
  say('the slab holds the whole row, with the gap of config/rules.json above it, and the picture and the words as before', E.every((e) => e.t <= sl.t - TL.gap + eps && e.l >= sl.l && e.r <= sl.r) && edge(F.strip).b >= sl.b - eps,
    { slab: { at: F.slab.at.map(r4), size: F.slab.size.map(r4) }, slabTop: r4(sl.t), rowTop: r4(E[0].t), slabBottom: r4(sl.b), wordsBottom: r4(edge(F.strip).b) });
  // tileAt: the middle and the four corners (a tenth of a millimetre inside) of every tile give its camera; just outside the row gives none
  const inAndOut = await G(([T, d]) => {
    const bad = [];
    for (const t of T) {
      const [x, y] = t.at, w = t.size[0] / 2 - d, h = t.size[1] / 2 - d;
      for (const [px, py] of [[x, y], [x - w, y - h], [x + w, y - h], [x - w, y + h], [x + w, y + h]]) if (window.__game.tileAt(px, py) !== t.cam) bad.push(`${t.number}: (${px}, ${py}) gives ${window.__game.tileAt(px, py)}`);
      for (const [px, py] of [[x, y + t.size[1] / 2 + d], [x, y - t.size[1] / 2 - d]]) if (window.__game.tileAt(px, py) !== -1) bad.push(`${t.number}: (${px}, ${py}), outside the row, gives ${window.__game.tileAt(px, py)}`);
    }
    const first = T[0], last = T.at(-1);
    if (window.__game.tileAt(first.at[0] - first.size[0] / 2 - d, first.at[1]) !== -1) bad.push('left of the first tile gives a camera');
    if (window.__game.tileAt(last.at[0] + last.size[0] / 2 + d, last.at[1]) !== -1) bad.push('right of the last tile gives a camera');
    return bad;
  }, [T, 1e-4]);
  say('a point of a tile gives that tile\'s camera (its middle and its four corners), a point outside the row gives none', T.length > 0 && inAndOut.length === 0, { points: T.length * 7 + 2, wrong: inAndOut });
  say('the tile of the camera that is shown is the marked one, and only that one', T.filter((t) => t.shown).length === 1 && T.find((t) => t.shown).number === s.tabletWords.camera, { shown: T.filter((t) => t.shown).map((t) => t.number), words: s.tabletWords.lines?.[0] });
  // another camera by its key: the mark moves with it
  await P.tap('Digit6');
  const six = await P.within(() => window.__game.screen().tabletWords?.camera === 6 && window.__game.screen().tabletTiles.find((t) => t.shown)?.number === 6, null, 3);
  await P.pass(1);
  const s6 = await G(() => window.__game.screen());
  await page.screenshot({ path: path.join(dir, '2 the tablet up, camera 6.png') });
  say('camera 6 picked: its tile is the marked one', six.ok && s6.tabletTiles.filter((t) => t.shown).length === 1, { shown: s6.tabletTiles.filter((t) => t.shown).map((t) => t.number), words: s6.tabletWords.lines?.[0] });
  await P.tap('Tab');
  const down = await P.within(() => window.__game.screen().tabletTiles === null, null, 3);
  say('with the tablet down again no tile is told of', down.ok);
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
  await page.close();
} catch (e) { say('the check ran to its end', false, { error: String(e?.stack ?? e).slice(0, 600) }); }

const minutes = +((Date.now() - T0) / 60000).toFixed(1);
fs.writeFileSync(path.join(ROOT, 'out/tiles.json'), JSON.stringify({ pass, seed, tier: a.tier ?? 'the page\'s own', tiles: TL, minutes, checks }, null, 1));
console.log(`TILES ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, ${minutes} min.`);
await browser.close(); await site.close();
process.exit(pass ? 0 : 1);
