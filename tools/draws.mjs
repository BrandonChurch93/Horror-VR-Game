// node tools/draws.mjs            What a picture of the night costs in draws (kit/REQUESTS.md R22), in the live game on a Play
//                                 setting, from the standing points of config/measure.json. The record is out/draws.json.
//   --tier quest  --points hall-arch,court-west,corridor  --size 960x540  --seed 1  --shots <folder>  --label <word>
// The three wakes are put off (tests only), the flashlight is on, the tablet down. Counts are the same on every machine.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: 'quest', points: 'hall-arch,court-west,corridor', size: '960x540', seed: 1, label: 'now' });
const [W, H] = String(a.size).split('x').map(Number);
const points = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/measure.json'), 'utf8')).points.filter((p) => String(a.points).split(',').includes(p.id));
const site = await serve({ dist: !!a.dist }), browser = await launch();
const out = { what: 'draws in a picture of the night, tablet down, flashlight on', label: a.label, window: `${W}x${H}`, tiers: {} };
try {
  for (const tier of String(a.tier).split(',')) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tier }, { width: W, height: H });
    const P = await playing(page), { G } = P;
    for (const k of [0, 1, 2]) await G((k) => window.__game.set('wakes.' + k, 1e6), k);
    await P.click();
    await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 10);
    await P.tap('KeyF'); await P.within(() => window.__game.night().player.flashlight === true, null, 3);
    out.tiers[tier] = [];
    for (const p of points) {
      const stood = await G((p) => window.__game.put(p.eye[0], p.eye[2], p.aim[0], p.aim[2]), p);
      await P.pass(0.5);
      const r = await G(() => { const f = window.__game.info().gl.frame, b = window.__game.night().player; return { calls: f.calls, triangles: f.triangles, passes: f.passes, x: +b.x.toFixed(2), z: +b.z.toFixed(2) }; });
      out.tiers[tier].push({ point: p.id, stood, ...r });
      console.log(`${tier}  ${p.id.padEnd(12)} ${String(r.calls).padStart(4)} draws, ${r.triangles} triangles   (standing at ${r.x}, ${r.z})`);
      if (a.shots) { fs.mkdirSync(a.shots, { recursive: true }); await page.screenshot({ path: path.join(a.shots, `${tier}-${p.id}-${a.label}.png`) }); }
    }
    if (errors.length) { console.log('errors on the page:', errors.slice(0, 3)); out.tiers[tier].push({ errors }); }
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
fs.writeFileSync(path.join(ROOT, 'out/draws.json'), JSON.stringify(out, null, 1));
console.log('DRAWS MEASURED (out/draws.json)');
process.exit(0);
