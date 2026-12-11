// npm run tablet                 What a picture costs with the tablet up beside one without (kit/REQUESTS.md R15), in the live game,
//                                for the Play settings quest and desktop: counts (the same on every machine) and the time a picture
//                                took on this machine (which says nothing about another). The record is out/tablet.json.
//   --tier quest,desktop  --size 960x540  --pictures 12  --seed 1
// The player stands where the night starts, the three wakes put off (tests only), the flashlight on.
// The tablet's own drawing is the camera's picture: the scene once more from the camera, with no shadow pass, into a small
// picture (config/rules.json stage.feed). The view around the tablet is drawn as always.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';

const a = args({ tier: 'quest,desktop', size: '960x540', pictures: 12, seed: 1 });
const [W, H] = String(a.size).split('x').map(Number), N = Number(a.pictures);
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const site = await serve({ dist: !!a.dist }), browser = await launch();
const out = { what: 'a picture of the night with the tablet down and with it up, each camera in turn', window: `${W}x${H}`, feed: rules.stage.feed, cores: (await import('node:os')).cpus().length, tiers: {} };
const median = (l) => { const s = [...l].sort((x, y) => x - y); return s.length ? +s[Math.floor((s.length - 1) / 2)].toFixed(0) : null; };
try {
  for (const tier of String(a.tier).split(',')) {
    const { page, info, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tier }, { width: W, height: H });
    const P = await playing(page), { G } = P;
    for (const k of [0, 1, 2]) await G((k) => window.__game.set('wakes.' + k, 1e6), k);
    await G(() => { window.__at = []; const f = () => { window.__at.push([window.__game.clock().pictures, performance.now()]); requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await P.click();
    await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 10);
    // n pictures go by; answers the time each took (ms), the view's counts at the end, and how many camera pictures were drawn
    const watch = async (n) => {
      const a0 = await G(() => ({ p: window.__game.clock().pictures, i: window.__at.length, fed: window.__game.screen().feed.drawn }));
      await page.waitForFunction((p) => window.__game.clock().pictures >= p, a0.p + n + 1, { timeout: WALL });
      return G(([i, fed]) => {
        const t = window.__at.slice(i), ms = []; for (let k = 1; k < t.length; k++) ms.push(t[k][1] - t[k - 1][1]);
        const f = window.__game.info().gl.frame, s = window.__game.screen().feed;
        return { ms, pictures: t.length - 1, view: { triangles: f.triangles, calls: f.calls, shadowTriangles: f.shadow.triangles, passes: f.passes }, feed: { drawn: s.drawn - fed, calls: s.calls, triangles: s.triangles } };
      }, [a0.i, a0.fed]);
    };
    const row = (r) => ({ msAPicture: median(r.ms), pictures: r.pictures, viewTriangles: r.view.triangles, viewCalls: r.view.calls, ofThoseInTheShadowPass: r.view.shadowTriangles,
      cameraPicturesDrawn: r.feed.drawn, cameraTriangles: r.feed.drawn ? r.feed.triangles : 0, cameraCalls: r.feed.drawn ? r.feed.calls : 0 });
    const down = row(await watch(N)), cams = [];
    console.log(`${tier}  ${W}x${H}  ${info.gl.card}`);
    console.log(`  tablet down        ${String(down.msAPicture).padStart(6)} ms a picture   the view ${down.viewTriangles} triangles in ${down.viewCalls} calls (${down.ofThoseInTheShadowPass} in the flashlight's shadow pass)`);
    await P.tap('Tab'); await P.within(() => window.__game.night().player.tablet === true, null, 3);
    for (let k = 1; k <= 9; k++) {
      await P.tap('Digit' + k); await P.within((c) => window.__game.night().player.cam === c && window.__game.screen().feed.drawn > 0, k - 1, 3);
      const r = row(await watch(N)); cams.push({ camera: k, ...r });
      console.log(`  tablet up, camera ${k} ${String(r.msAPicture).padStart(6)} ms a picture   the view ${r.viewTriangles} in ${r.viewCalls} calls; the camera's picture ${r.cameraTriangles} triangles in ${r.cameraCalls} calls, drawn in ${r.cameraPicturesDrawn} of ${r.pictures} pictures`);
    }
    const worst = cams.reduce((x, y) => (y.cameraTriangles > x.cameraTriangles ? y : x)), slow = cams.reduce((x, y) => (y.msAPicture > x.msAPicture ? y : x));
    out.tiers[tier] = { card: info.gl.card, down, cams, heaviestCamera: worst.camera, cameraTrianglesBesideTheView: +(worst.cameraTriangles / down.viewTriangles).toFixed(2), slowestCamera: slow.camera, timeBesideTabletDown: +(slow.msAPicture / down.msAPicture).toFixed(2), errors };
    console.log(`  heaviest: camera ${worst.camera}, ${worst.cameraTriangles} triangles (${out.tiers[tier].cameraTrianglesBesideTheView} of the view's); slowest: camera ${slow.camera}, ${out.tiers[tier].timeBesideTabletDown} times the time of a picture with the tablet down`);
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
fs.writeFileSync(path.join(ROOT, 'out/tablet.json'), JSON.stringify(out, null, 1));
console.log('TABLET MEASURED (out/tablet.json)');
process.exit(0);
