// npm run smoke
// Builds nothing: opens each mode in the test browser, checks it starts without an error, and walks the player a little in live mode.
import { serve, launch, openGame, args } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
const a = args({});
const site = await serve({ dist: !!a.dist });
const browser = await launch();
let pass = true;
try {
  for (const mode of ['live', 'autopilot', 'capture']) {
    const { page, info, errors } = await openGame(browser, site.url, { mode, take: 'court-sweep' }, { width: 960, height: 540 });
    let extra = {};
    if (mode === 'live') {
      // the title, a click to start the night, then a walk. Every wait is on the game's own steps (tools/lib/play.mjs): W is held
      // until the page has seen it and the player has gone 0.5 m, for at most 5 seconds of game time
      const P = await playing(page);
      const title = await page.evaluate(() => window.__game.screen().title);
      await P.click();
      const began = await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step >= 1, null, 10);
      const from = await page.evaluate(() => window.__game.night().player);
      await P.down('KeyW');
      const went = await P.within(([x, z]) => { const p = window.__game.night().player; return Math.hypot(p.x - x, p.z - z) > 0.5; }, [from.x, from.z], 5);
      await P.up('KeyW');
      extra = await page.evaluate(() => ({ step: window.__game.clock().steps, rulesStep: window.__game.night().step, player: window.__game.night().player }));
      extra = { title, began: began.ok, step: extra.step, rulesStep: extra.rulesStep, walked: +Math.hypot(extra.player.x - from.x, extra.player.z - from.z).toFixed(2), walkTook: { pictures: went.pictures, steps: went.steps } };
      if (!(title && began.ok && went.ok && extra.step > 0 && extra.rulesStep > 0)) pass = false;
    } else if (mode === 'autopilot') await page.waitForTimeout(2500);
    else extra = await page.evaluate(() => window.__game.renderFrame(10));
    if (errors.length) pass = false;
    console.log(JSON.stringify({ mode, tier: info.tier, commit: info.commit, errors, ...extra }));
    await page.close();
  }
  // the judged pictures' words (kit/REQUESTS.md R2): creatures=0 leaves the creature stand-ins out, stand=<kind>@x,z stands one at a map point
  const seen = {};
  for (const [label, q, want] of [
    ['as it was', {}, 'statue@9.6,35.4 lamplighter@3.5,3.1 listener@24.8,2.6'],
    ['creatures=0', { creatures: '0' }, ''],
    ['stand', { stand: 'statue@12,36.5' }, 'statue@12,36.5'],
    ['creatures=0 and two stand', { creatures: '0', stand: 'listener@12,36.5,90;listener@11,34' }, 'listener@12,36.5 listener@11,34'],
  ]) {
    const { page, info, errors } = await openGame(browser, site.url, { mode: 'capture', take: 'court-sweep', samples: 1, ...q }, { width: 480, height: 270 });
    const got = info.standIns.map((o) => `${o.kind}@${o.x},${o.z}`).join(' ');
    seen[label] = await page.evaluate(async () => { window.__game.renderFrame(10); return (await window.__game.hash()).sha256.slice(0, 16); });
    const ok = got === want && !errors.length; if (!ok) pass = false;
    console.log(JSON.stringify({ check: label, ok, standIns: got, picture: seen[label], errors }));
    await page.close();
  }
  const differ = new Set(Object.values(seen)).size === 4; if (!differ) pass = false;
  console.log(JSON.stringify({ check: 'the four pictures differ', ok: differ }));
} finally { await browser.close(); await site.close(); }
console.log(pass ? 'SMOKE PASS' : 'SMOKE FAIL');
process.exit(pass ? 0 : 1);
