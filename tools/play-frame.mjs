// node tools/play-frame.mjs [--seed 1] [--frames 40] [--dist] [--tier quest] [--w 640 --h 360] [--q "air=0&mirror=0"]
// Set-up measurement only, not a check: how long one picture of the night takes on this machine (the time between two pictures
// in the test browser, software drawing), at the flow's window size and at 1280 by 720.
import { serve, launch, openGame, args } from './lib/harness.mjs';
const a = args({ seed: 1, frames: 40 });
const extra = Object.fromEntries(new URLSearchParams(typeof a.q === 'string' ? a.q : ''));
if (typeof a.tier === 'string') extra.tier = a.tier;
const sizes = a.w ? [{ width: +a.w, height: +a.h || Math.round(+a.w * 9 / 16) }] : [{ width: 960, height: 540 }, { width: 1280, height: 720 }];
const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  for (const size of sizes) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 0, ...extra }, size);
    await page.mouse.click(size.width / 2, size.height / 2);
    await page.waitForFunction(() => window.__game.screen().phase === 'night', null, { timeout: 60000 });
    await page.waitForFunction(() => window.__game.night().step > 2, null, { timeout: 60000 });
    const r = await page.evaluate((n) => new Promise((res) => {
      const t = []; const s0 = window.__game.night().step;
      const f = (ms) => { t.push(ms); if (t.length > n) { const d = t.slice(1).map((v, i) => v - t[i]).sort((x, y) => x - y); res({ pictures: d.length, medianMs: d[d.length >> 1], worstMs: d[d.length - 1], bestMs: d[0], rulesSteps: window.__game.night().step - s0 }); } else requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }), Number(a.frames));
    console.log(JSON.stringify({ size, extra, ...r, tier: (await page.evaluate(() => window.__game.info().tier)), errors }));
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
process.exit(0);
