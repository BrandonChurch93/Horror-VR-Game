// npm run still -- --take court-sweep --frame 180 --tier film --w 1600 --h 900 --out out/still.png
// One frame of a take, drawn alone in capture mode, saved as PNG (or JPG when --out ends in .jpg).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', frame: 180, tier: 'film', w: 1600, h: 900, out: 'out/still.png' });
const site = await serve({ dist: !!a.dist });
const browser = await launch();
try {
  const { page, info, errors } = await openGame(browser, site.url, { mode: 'capture', tier: a.tier, take: a.take, w: a.w, h: a.h });
  const t0 = Date.now();
  const drawn = await page.evaluate((n) => window.__game.renderFrame(n), Number(a.frame));
  const b64 = await page.evaluate(() => window.__game.png());
  const out = path.resolve(ROOT, a.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const png = out.replace(/\.jpe?g$/i, '.png');
  fs.writeFileSync(png, Buffer.from(b64, 'base64'));
  if (png !== out) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', out]); fs.unlinkSync(png); }
  console.log(JSON.stringify({ out: path.relative(ROOT, out), frame: drawn.frame, tier: info.tier, size: `${a.w}x${a.h}`, calls: drawn.calls, triangles: drawn.triangles, ms: Date.now() - t0, card: info.gl.card, errors }));
} finally { await browser.close(); await site.close(); }
