// node tools/hidelight.mjs [--tier desktop] [--spots H5,H1] [--dist]
// R99: a flashlight put on again inside a hiding spot lights what stands outside it. Every hiding spot of the map is gone into
// with the real keys, the flashlight off, in nights in which it is open. Inside, three pictures are taken one after the other
// (the wakes are put off, so no creature moves; the dust does): the flashlight off; on, drawn where it is held (as it was before
// R99: `stage.hide.lightPast` set to -1 by the test); on, as the game ships. Counted: how many pixels of the picture differ
// from the picture with the flashlight off by more than 8 of 255 (Rec. 709 brightness).
// PASS: in every spot the view inside looks at the spot's look point within a degree (R116: the way in, or the map's own
// `look`), and in every spot that lies inside a piece of the map's furniture the flashlight as shipped changes 1 % of the
// picture or more. The record also says, for each spot, whether that is fewer pixels than where it is held (`fewerThanHeld`): where the
// furniture's own inside face fills the view (a sheet, the boards of a crate), a flashlight held inside lights that face and
// the one drawn outside does not, so fewer pixels change though more of what stands outside is lit. That is told, not failed.
// Pictures in out/work/hidelight/ (not committed), record out/hidelight.json.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: 'desktop' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const codes = map.hides.map((h) => h.code), want = typeof a.spots === 'string' ? a.spots.split(',') : codes;
const dir = path.join(ROOT, 'out/work/hidelight'); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const inPiece = (f, x, z) => f.shape === 'circle' ? Math.hypot(x - f.cx, z - f.cy) <= f.r : x >= f.x0 && x <= f.x1 && z >= f.y0 && z <= f.y1;
const pieceOf = (h) => map.furn.filter((f) => inPiece(f, h.x, h.y) && !inPiece(f, h.ex, h.ey)).map((f) => f.id);

// nights that between them have every wanted spot open (which spots are shut is the first thing a seed decides)
async function seedsFor() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  const left = new Set(want), plan = [];
  for (let s = 1; s < 5000 && left.size; s++) {
    const o = Array.from(sim.openNight(cfg, null, s, {}).hideOpen), got = [...left].filter((c) => o[codes.indexOf(c)]);
    if (got.length >= Math.min(left.size, 4) || (s > 200 && got.length)) { plan.push({ seed: s, spots: got }); for (const c of got) left.delete(c); }
  }
  if (left.size) throw new Error('no night found with ' + [...left].join(', ') + ' open');
  return plan;
}
// how many pixels of two pictures differ by more than 8 of 255 (read in the page from the pictures themselves)
const differ = (page, p, q) => page.evaluate(async ([p, q]) => {
  const px = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; };
  const A = await px(p), B = await px(q); let n = 0;
  for (let i = 0; i < A.length; i += 4) if (Math.abs(0.2126 * (A[i] - B[i]) + 0.7152 * (A[i + 1] - B[i + 1]) + 0.0722 * (A[i + 2] - B[i + 2])) > 8) n++;
  return n;
}, [p.toString('base64'), q.toString('base64')]);

const plan = await seedsFor();
const site = await serve({ dist: !!a.dist }), browser = await launch(), rows = [], pageErrors = [];
try {
  for (const { seed, spots } of plan) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, tier: a.tier }, size);
    const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['stage.hide.lightOff', false]]) await G(([p, v]) => window.__game.set(p, v), [p, v]);
    await P.click();
    if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
    const things = await G(() => window.__game.things());
    const light = async (on) => { if ((await G(() => window.__game.night().player.flashlight)) !== on) { await P.tap('KeyF'); await until((on) => window.__game.night().player.flashlight === on, on, 2); } };
    const shot = async (file) => { await P.pass(0.25); return page.screenshot({ path: path.join(dir, file), type: 'png', timeout: 180000 }); };
    for (const code of spots) {
      const h = things.hides.find((q) => q.code === code), m = map.hides.find((q) => q.code === code), row = { code, name: h.name, kind: m.kind, seed, insideOf: pieceOf(m), in: false };
      const places = [h.node, ...[0.7, 1.0, 0.45].flatMap((r) => Array.from({ length: 12 }, (_, k) => [h.x + Math.cos(k * Math.PI / 6) * r, h.z + Math.sin(k * Math.PI / 6) * r]))];
      let at = false;
      for (const p of places) {
        if (!(await G(([p, h]) => window.__game.put(p[0], p[1], h.x, h.z), [p, h]))) continue;
        if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E: hide in here \\(' + esc(h.name), 0.5)) { at = true; break; }
      }
      if (at) {
        await light(false); await P.tap('KeyE');
        row.in = await until((c) => window.__game.night().player.hidden === c, code, 15);
        await P.pass(0.5);
        // R116: inside, the view looks at the spot's look point (the way in, or the map's own `look`), within a degree
        const yaw = (await G(() => window.__game.look())).yaw, want = Math.atan2(-(h.look[0] - h.spot[0]), -(h.look[1] - h.spot[1])), turn = (r) => Math.abs(Math.atan2(Math.sin(r), Math.cos(r))) * 180 / Math.PI;
        row.looksAt = m.look ? 'its own look point in the map' : 'its way in'; row.degreesOffIt = +turn(yaw - want).toFixed(2);
        if (m.look) row.degreesOffTheWayIn = +turn(yaw - Math.atan2(-(m.ex - m.x), -(m.ey - m.y))).toFixed(1);
        const off = await shot(`${code}-${a.tier}-0-off.png`);
        await light(true);
        await G(() => window.__game.set('stage.hide.lightPast', -1)); const held = await shot(`${code}-${a.tier}-1-on-where-it-is-held.png`);
        await G((v) => window.__game.set('stage.hide.lightPast', v), rules.stage.hide.lightPast); const out = await shot(`${code}-${a.tier}-2-on-as-shipped.png`);
        row.pixels = size.width * size.height; row.changedWhereItIsHeld = await differ(page, off, held); row.changedAsShipped = await differ(page, off, out);
        row.share = +(100 * row.changedAsShipped / row.pixels).toFixed(2);
        row.fewerThanHeld = row.changedAsShipped < row.changedWhereItIsHeld;
        row.ok = (!row.insideOf.length || row.share >= 1) && row.degreesOffIt <= 1;
        await light(false); await P.tap('KeyE');
        await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15);
      } else { row.note = 'no words at the way in'; row.ok = false; }
      rows.push(row); console.log(JSON.stringify(row));
    }
    pageErrors.push(...errors);
    await page.close();
  }
} finally { await browser.close(); await site.close(); }
const bad = rows.filter((r) => !r.ok), pass = !bad.length && !pageErrors.length && rows.length === want.length;
console.log(JSON.stringify({ check: 'no page errors', ok: !pageErrors.length, errors: pageErrors }));
fs.writeFileSync(path.join(ROOT, 'out/hidelight.json'), JSON.stringify({ tier: a.tier, lightPast: rules.stage.hide.lightPast, plan, pass, rows }, null, 1) + '\n');
console.log(`HIDE LIGHT ${pass ? 'PASS' : 'FAIL'}: ${rows.filter((r) => r.ok).length} of ${rows.length} hiding spots${bad.length ? '; not: ' + bad.map((r) => r.code).join(', ') : ''}; fewer pixels than where it is held in ${rows.filter((r) => r.fewerThanHeld).map((r) => r.code).join(', ') || 'none'} (out/hidelight.json, pictures in out/work/hidelight/)`);
process.exit(pass ? 0 : 1);
