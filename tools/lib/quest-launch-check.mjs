// Run against the local private package. Give the game its own response
// sandbox as well as the preview iframe: the blank tab is then cross-origin.
import assert from 'node:assert/strict';
import { preview } from 'vite';
import { launch, ROOT } from './harness.mjs';

const sandbox = 'allow-scripts allow-popups allow-popups-to-escape-sandbox';
const site = await preview({
  configFile: false, root: ROOT, logLevel: 'error', build: { outDir: 'out/work/play-preview' },
  preview: { host: '127.0.0.1', port: 4197, cors: true, headers: {
    'Access-Control-Allow-Origin': '*', 'Content-Security-Policy': 'sandbox ' + sandbox,
  } },
});
let browser;
try {
  browser = await launch();
  const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (Quest 3) OculusBrowser/36.0', viewport: { width: 960, height: 540 } });
  ctx.setDefaultTimeout(90000);
  const errors = [], visits = [];
  ctx.on('weberror', e => errors.push(e.error().name));
  ctx.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  ctx.on('request', r => { if (r.isNavigationRequest()) visits.push([r.url(), r.headers().referer]); });
  const url = site.resolvedUrls.local[0] + '?seed=19&xrlight=left';
  const outer = await ctx.newPage();
  await outer.setContent('<!doctype html><style>*{margin:0;border:0}iframe{display:block;width:100vw;height:100vh}</style><iframe sandbox="' + sandbox + '"></iframe>');
  await outer.locator('iframe').evaluate((el, src) => { el.src = src; }, url);
  const frame = outer.frames()[1];
  const ready = () => window.__game?.screen()?.starts?.click && !document.querySelector('#opening')
    && !['checking', 'unknown'].includes(__game.screen().vrEntry?.state);
  const idle = () => __game.screen().phase === 'title' && __game.night().night === 0 && __game.night().step == null
    && !__game.screen().starts.key
    && !document.querySelector('#night-title').outerHTML.includes(location.href);
  await frame.waitForFunction(ready);
  assert(await frame.evaluate(idle));
  assert(await frame.evaluate(() => origin === 'null' && __game.screen().vrEntry.state === 'tab'));
  assert.equal(await frame.locator('#settings-line').textContent(), 'Desktop settings');
  // Opening the last line of controller help must not scroll the title
  // header out of the frame or push a launch button onto another row.
  for (const [width, height] of [[1280,720], [1600,800]]) {
    await outer.setViewportSize({ width, height });
    await frame.waitForFunction(w => innerWidth === w, width);
    for (const id of ['controls', 'settings']) {
      const button = frame.locator('#' + id + '-line');
      await button.click();
      const panel = frame.locator('#' + id + '-list');
      assert(await panel.isVisible());
      if (id === 'controls') assert.match(await panel.innerText(), /X: pause or resume\. Y while paused: smooth or snap turn\./);
      const fits = await panel.evaluate(list => {
        const title = document.querySelector('#night-title');
        const box = s => title.querySelector(s).getBoundingClientRect();
        return {
          header: box('.shift-header').top >= 0,
          buttons: box('#open-vr-tab').top === box('#play-desktop').top,
          lastLine: list.getBoundingClientRect().bottom <= innerHeight,
          fits: title.scrollHeight === title.clientHeight && title.scrollWidth === title.clientWidth,
        };
      });
      assert.deepEqual(fits, { header:true, buttons:true, lastLine:true, fits:true }, id + ' at ' + width + '×' + height);
      assert(await frame.evaluate(idle));
    }
    await outer.keyboard.press('Escape');
    assert(await frame.locator('#settings-line').evaluate(el => document.activeElement === el && el.getAttribute('aria-expanded') === 'false'));
  }
  await outer.setViewportSize({ width: 920, height: 510 });
  const [tab] = await Promise.all([ctx.waitForEvent('page'), frame.locator('#open-vr-tab').click()]);
  await tab.waitForURL(u => u.href === url);
  await tab.waitForFunction(ready);
  assert.equal(ctx.pages().length, 2);
  assert.deepEqual(visits, [[url, undefined], [url, undefined]]);
  assert(await frame.evaluate(idle) && await tab.evaluate(idle));
  assert(await tab.evaluate(() => !window.opener && !document.referrer && !__game.screen().vrEntry.tab
    && __game.info().tier === 'quest' && __game.info().seed === 19));
  // Set volume in the actual game tab, not the preview we came from.
  assert.equal(await tab.locator('#settings-line').textContent(), 'Sound & mouse');
  await tab.locator('#settings-line').click();
  const quieter = tab.getByRole('button', {name: 'Loudness: quieter', exact:true});
  for (let i = 0; i < 10; i++) await quieter.click();
  assert.match(await tab.locator('#settings-list').innerText(), /Loudness: 0 of 10/);
  await tab.locator('#settings-line').click();
  assert(await tab.evaluate(() => !__game.screen().settings.open && __sound.facts().level === 0));
  assert(await tab.evaluate(idle) && await frame.evaluate(idle));
  assert(await frame.evaluate(() => __sound.facts().level === 1));
  assert.deepEqual(errors, []);
  console.log('QUEST LAUNCH PASS: one standalone tab, volume off only there, no opener or referrer, both clocks stopped.');
} finally {
  await browser?.close();
  await site.close();
}
