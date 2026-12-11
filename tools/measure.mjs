// npm run measure
// Frame time for each setting on the test take, and the largest picture this machine will draw. Writes out/measure.json.
import fs from 'node:fs';
import path from 'node:path';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', n: 5 });
const site = await serve({ dist: !!a.dist });
const browser = await launch();
const cases = [['quest', 1280, 720], ['desktop', 1280, 720], ['desktop', 1920, 1080], ['film', 1920, 1080], ['film', 3840, 2160]];
const out = { when: new Date().toISOString(), gpu: !!process.env.GAME_GPU, rows: [] };
try {
  for (const [tier, w, h] of cases) {
    const { page, info } = await openGame(browser, site.url, { mode: 'capture', tier, take: a.take, w, h });
    out.card = info.gl.card; out.gl = info.gl; out.commit = info.commit;
    const r = await page.evaluate(async ({ n }) => {
      const g = window.__game, times = [];
      g.renderFrame(0); g.finish(); // first frame compiles programs: not counted
      for (let i = 1; i <= n; i++) { const t = performance.now(); g.renderFrame(i * 40); g.finish(); times.push(performance.now() - t); }
      const d = g.renderFrame(180); const gl = document.getElementById('view').getContext('webgl2');
      return { times, calls: d.calls, triangles: d.triangles, buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight] };
    }, { n: Number(a.n) });
    const s = [...r.times].sort((x, y) => x - y);
    out.rows.push({ tier, size: `${w}x${h}`, drew: r.buffer.join('x'), medianMs: +s[Math.floor(s.length / 2)].toFixed(1), worstMs: +s[s.length - 1].toFixed(1), calls: r.calls, triangles: r.triangles });
    await page.close();
  }
  // largest picture: ask for 8K and see what the drawing buffer really is
  const { page } = await openGame(browser, site.url, { mode: 'capture', tier: 'film', take: a.take, w: 7680, h: 4320 });
  out.largest = await page.evaluate(() => { const gl = document.getElementById('view').getContext('webgl2'); window.__game.renderFrame(0); return { asked: '7680x4320', drew: gl.drawingBufferWidth + 'x' + gl.drawingBufferHeight, error: gl.getError() }; });
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'out/measure.json'), JSON.stringify(out, null, 2));
  console.table(out.rows);
  console.log('largest', out.largest, '\ncard', out.card);
} finally { await browser.close(); await site.close(); }

process.exit(0);
