// npm run smoke
// Builds nothing: opens each mode in the test browser, checks it starts without an error, and walks the player a little in live mode.
import { serve, launch, openGame, args } from './lib/harness.mjs';
const a = args({});
const site = await serve({ dist: !!a.dist });
const browser = await launch();
let pass = true;
try {
  for (const mode of ['live', 'autopilot', 'capture']) {
    const { page, info, errors } = await openGame(browser, site.url, { mode, take: 'court-sweep' }, { width: 960, height: 540 });
    let extra = {};
    if (mode === 'live') {
      await page.keyboard.down('KeyW');
      await page.waitForTimeout(4000);
      await page.keyboard.up('KeyW');
      extra = await page.evaluate(() => ({ step: window.__game.info().step }));
      if (!(extra.step > 0)) pass = false;
    } else if (mode === 'autopilot') await page.waitForTimeout(2500);
    else extra = await page.evaluate(() => window.__game.renderFrame(10));
    if (errors.length) pass = false;
    console.log(JSON.stringify({ mode, tier: info.tier, commit: info.commit, errors, ...extra }));
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
console.log(pass ? 'SMOKE PASS' : 'SMOKE FAIL');
process.exit(pass ? 0 : 1);
