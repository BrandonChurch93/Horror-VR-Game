// node tools/hidekinds.mjs [--tier desktop] [--spots H6,H2,H16,H15]
// What the eyes get inside a hiding spot, one spot of each kind (R63 b): shut in, crouch under, among the exhibits, soft cover.
// Each spot is gone into twice with the real keys, once as the game ships (`stage.hide.byKind` as config/rules.json has it) and
// once with the views by kind on, with the flashlight on inside both times, and a picture is kept of each in
// out/work/hidekinds/ (not committed). It measures the picture too: how much of it is brighter than 16 of 255.
// A look for the lead, not a check: it says nothing is right or wrong.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: 'desktop', spots: 'H6,H2,H16,H15' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const want = String(a.spots).split(','), kindOf = Object.fromEntries(map.hides.map((h) => [h.code, h.kind]));
const dir = path.join(ROOT, 'out/work/hidekinds'); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// a night in which every wanted spot is open (which spots are shut is the first thing a seed decides)
async function seedFor() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  const codes = map.hides.map((h) => h.code);
  for (let s = 1; s < 5000; s++) { const o = Array.from(sim.openNight(cfg, null, s, {}).hideOpen); if (want.every((c) => o[codes.indexOf(c)])) return s; }
  throw new Error('no night found with all of ' + want.join(', ') + ' open');
}

const seed = a.seed !== undefined ? Number(a.seed) : await seedFor();
const site = await serve({ dist: !!a.dist }), browser = await launch(), out = { seed, tier: a.tier, shipped: { byKind: !!rules.stage.hide.byKind }, spots: [] };
try {
  for (const byKind of [false, true]) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, tier: a.tier }, size);
    const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['stage.hide.byKind', byKind], ['stage.hide.lightOff', false]]) await G(([p, v]) => window.__game.set(p, v), [p, v]);
    await P.click();
    if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
    const things = await G(() => window.__game.things());
    for (const code of want) {
      const h = things.hides.find((q) => q.code === code), row = { code, name: h.name, kind: kindOf[code], byKind, in: false };
      const places = [h.node, ...[0.7, 1.0, 0.45].flatMap((r) => Array.from({ length: 12 }, (_, k) => [h.x + Math.cos(k * Math.PI / 6) * r, h.z + Math.sin(k * Math.PI / 6) * r]))];
      let at = false;
      for (const p of places) {
        if (!(await G(([p, h]) => window.__game.put(p[0], p[1], h.x, h.z), [p, h]))) continue;
        if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E: hide in here \\(' + esc(h.name), 0.5)) { at = true; break; }
      }
      if (at) {
        if (!(await G(() => window.__game.night().player.flashlight))) { await P.tap('KeyF'); await until(() => window.__game.night().player.flashlight === true, null, 2); }
        await P.tap('KeyE');
        row.in = await until((c) => window.__game.night().player.hidden === c, code, 15);
        await P.pass(0.5);
        row.flashlight = await G(() => window.__game.night().player.flashlight);
        const file = `${code}-${row.kind}-${byKind ? 'by-kind' : 'one-slot'}-${a.tier}.png`;
        const png = await page.screenshot({ path: path.join(dir, file), type: 'png', timeout: 180000 });
        row.file = 'out/work/hidekinds/' + file;
        // how much of the picture is brighter than 16 of 255, and its mean (read in the page from the picture itself)
        Object.assign(row, await page.evaluate(async (b64) => {
          const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
          const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, c.width, c.height).data; let over = 0, sum = 0;
          for (let i = 0; i < d.length; i += 4) { const v = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; sum += v; if (v > 16) over++; }
          return { brighterThan16: +(over / (d.length / 4)).toFixed(3), mean: +(sum / (d.length / 4)).toFixed(1) };
        }, png.toString('base64')));
        await P.tap('KeyE');
        await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15);
      } else row.note = 'no words at the way in';
      out.spots.push(row); console.log(JSON.stringify(row));
    }
    if (errors.length) console.log(JSON.stringify({ errors }));
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
fs.writeFileSync(path.join(dir, `hidekinds-${a.tier}.json`), JSON.stringify(out, null, 1));
console.log(`HIDE KINDS: ${out.spots.filter((s) => s.in).length} of ${out.spots.length} pictures, seed ${seed}, in out/work/hidekinds/`);
