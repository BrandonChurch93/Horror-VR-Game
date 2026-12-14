// npm run still -- --take court-sweep --frame 180 --tier film --w 1600 --h 900 --out out/still.png
// One frame of a take, drawn alone in capture mode, saved as PNG (or JPG when --out ends in .jpg).
// A look at one spot under a work light: --take spot --eye x,y,z --aim x,y,z --fov 70 --lift 0.8 --torch 0 --frame 0
// --rooms 0 draws the plain grey-box everywhere.
// --props 0 leaves the loose props out.
// --mirror 0 leaves the rooms' reflection pictures out.
// --creatures 0 leaves every creature stand-in out. --stand statue@12,36.5[,degrees] stands the named stand-in at that map point and
// leaves the others out (several, split by ;  kinds statue, lamplighter, listener). Both are words of src/main.js (kit/REQUESTS.md R2).
// --shapes storage/crate=0 leaves a room's piece out that the game can show and leave out (request R272; src/world/rooms.js,
// showShape), =1 shows it; several, split by a comma. A piece is shown until it is left out.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', frame: 180, tier: 'film', w: 1600, h: 900, out: 'out/still.png', samples: 0 });
const T0 = Date.now();
const site = await serve({ dist: !!a.dist });
const tServe = Date.now() - T0;
const browser = await launch();
try {
  const q = { mode: 'capture', tier: a.tier, take: a.take, w: a.w, h: a.h };
  if (Number(a.samples) > 0) q.samples = a.samples;
  for (const k of Object.keys(a)) if (k.startsWith('look.') || ['air', 'eye', 'aim', 'fov', 'torch', 'lift', 'rooms', 'surfaces', 'baked', 'props', 'mirror', 'creatures', 'stand'].includes(k)) q[k] = a[k];
  const { page, info, errors } = await openGame(browser, site.url, q);
  const tOpen = Date.now() - T0;
  const t0 = Date.now();
  if (a.shapes) {
    const set = await page.evaluate((list) => list.map(([room, shape, on]) => [room, shape, on, window.__play.shapes.show(room, shape, on)]), String(a.shapes).split(',').map((s) => { const [k, v] = s.split('='), [room, shape] = k.split('/'); return [room, shape, v !== '0']; }));
    for (const [room, shape, on, there] of set) if (!there) throw new Error(`--shapes: the room ${room} is not loaded on this setting, so its piece ${shape} is neither shown nor left out`);
  }
  const drawn = await page.evaluate((n) => window.__game.renderFrame(n), Number(a.frame));
  const b64 = await page.evaluate(() => window.__game.png());
  const out = path.resolve(ROOT, a.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const png = out.replace(/\.jpe?g$/i, '.png');
  fs.writeFileSync(png, Buffer.from(b64, 'base64'));
  if (png !== out) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', out]); fs.unlinkSync(png); }
  console.log(JSON.stringify({ out: path.relative(ROOT, out), frame: drawn.frame, tier: info.tier, size: `${a.w}x${a.h}`, calls: drawn.calls, triangles: drawn.triangles, ms: Date.now() - t0, startMs: [tServe, tOpen], card: info.gl.card, mirror: info.mirror ?? null, errors }));
} finally { await browser.close(); await site.close(); }
process.exit(0);
