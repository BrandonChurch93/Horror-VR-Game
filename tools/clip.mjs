// npm run clip -- --take court-sweep --from 0 --to 359 --step 1 --tier film --w 1600 --h 900 --samples 16 --out out/clip/court-sweep [--dist] [--mp4 out/clip/court-sweep.mp4]
// Frames of a take, drawn one after another in one page in capture mode, saved as <out>/fNNNNN.png (N is the take's frame number).
// A frame that is already there is not drawn again, so a stopped run carries on; meta.json holds the settings and refuses a mix.
// --step 4 draws every fourth frame and the film plays at fps / 4. --dist draws from the built copy in dist/ (npm run build first),
// so the sources can be edited while a long clip is drawn.
// --creatures 0 and --stand <kind>@x,z[,degrees] are passed on to the page (see tools/still.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', from: 0, to: 359, step: 1, tier: 'film', w: 1600, h: 900, samples: 0, out: 'out/clip/court-sweep', fps: 60 });
const dir = path.resolve(ROOT, a.out);
fs.mkdirSync(dir, { recursive: true });
const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
const meta = { take: a.take, tier: a.tier, size: `${a.w}x${a.h}`, samples: Number(a.samples), step: Number(a.step), fps: Number(a.fps), dist: !!a.dist, commit };
for (const k of Object.keys(a)) if (k.startsWith('look.') || ['air', 'rooms', 'surfaces', 'baked', 'props', 'copies', 'mirror', 'creatures', 'stand'].includes(k)) meta[k] = a[k];
const metaFile = path.join(dir, 'meta.json');
if (fs.existsSync(metaFile)) {
  const old = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  if (JSON.stringify(old.settings) !== JSON.stringify(meta)) { console.error('this folder holds frames drawn with other settings: ' + JSON.stringify(old.settings)); process.exit(1); }
} else fs.writeFileSync(metaFile, JSON.stringify({ settings: meta, frames: {} }, null, 2) + '\n');
const record = JSON.parse(fs.readFileSync(metaFile, 'utf8'));

const site = await serve({ dist: !!a.dist });
const browser = await launch();
let drawnNow = 0;
try {
  const q = { mode: 'capture', tier: a.tier, take: a.take, w: a.w, h: a.h };
  if (Number(a.samples) > 0) q.samples = a.samples;
  for (const k of Object.keys(meta)) if (k.startsWith('look.') || ['air', 'rooms', 'surfaces', 'baked', 'props', 'copies', 'mirror', 'creatures', 'stand'].includes(k)) q[k] = meta[k];
  const { page, errors } = await openGame(browser, site.url, q);
  for (let n = Number(a.from); n <= Number(a.to); n += Number(a.step)) {
    const file = path.join(dir, 'f' + String(n).padStart(5, '0') + '.png');
    if (fs.existsSync(file)) continue;
    const t0 = Date.now();
    const drawn = await page.evaluate((f) => window.__game.renderFrame(f), n);
    const b64 = await page.evaluate(() => window.__game.png());
    fs.writeFileSync(file, Buffer.from(b64, 'base64'));
    record.frames[n] = { ms: Date.now() - t0, calls: drawn.calls, triangles: drawn.triangles };
    fs.writeFileSync(metaFile, JSON.stringify(record, null, 2) + '\n');
    drawnNow++;
    console.log(JSON.stringify({ frame: n, ms: record.frames[n].ms, triangles: drawn.triangles, errors: errors.length }));
  }
} finally { await browser.close(); await site.close(); }
if (a.mp4) {
  const mp4 = path.resolve(ROOT, a.mp4);
  fs.mkdirSync(path.dirname(mp4), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(Number(a.fps) / Number(a.step)), '-pattern_type', 'glob', '-i', path.join(dir, 'f*.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-movflags', '+faststart', mp4]);
  console.log(JSON.stringify({ mp4: path.relative(ROOT, mp4), frames: fs.readdirSync(dir).filter((f) => /^f\d+\.png$/.test(f)).length, playFps: Number(a.fps) / Number(a.step), drawnNow }));
}
process.exit(0);
