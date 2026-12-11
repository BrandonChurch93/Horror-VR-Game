// npm run determinism
// The same frames, drawn in order, in reverse, and in a second fresh page in a mixed order, must match byte for byte.
import fs from 'node:fs';
import path from 'node:path';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', tier: 'film', w: 960, h: 540, frames: '0,45,123,240,359', samples: 0 });
const frames = String(a.frames).split(',').map(Number);
const site = await serve({ dist: !!a.dist });
const browser = await launch();
const q = { mode: 'capture', tier: a.tier, take: a.take, w: a.w, h: a.h };
if (Number(a.samples) > 0) q.samples = a.samples; // fewer samples a frame for a quicker check; the default is the setting's own
const run = async (page, order) => {
  const got = {};
  for (const n of order) got[n] = await page.evaluate(async (n) => { window.__game.renderFrame(n); return (await window.__game.hash()).sha256; }, n);
  return got;
};
let pass = true;
const rows = [];
try {
  const A = await openGame(browser, site.url, q);
  const inOrder = await run(A.page, frames);
  const reversed = await run(A.page, [...frames].reverse());
  await A.page.close();
  const B = await openGame(browser, site.url, q);
  const mixed = await run(B.page, frames.map((_, i) => frames[(i * 3 + 2) % frames.length]));
  for (const n of frames) {
    const same = inOrder[n] === reversed[n] && inOrder[n] === mixed[n];
    if (!same) pass = false;
    rows.push({ frame: n, same, sha256: inOrder[n].slice(0, 16), reversed: reversed[n].slice(0, 16), freshPage: mixed[n].slice(0, 16) });
  }
  const distinct = new Set(frames.map((n) => inOrder[n])).size;
  if (distinct !== frames.length) { pass = false; rows.push({ note: 'two different frames gave the same picture: the take is not moving' }); }
  const result = { pass, take: a.take, tier: a.tier, size: `${a.w}x${a.h}`, card: A.info.gl.card, commit: A.info.commit, rows };
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'out/determinism.json'), JSON.stringify(result, null, 2));
  console.table(rows);
  console.log(pass ? 'DETERMINISM PASS' : 'DETERMINISM FAIL');
} finally { await browser.close(); await site.close(); }
process.exit(pass ? 0 : 1);
