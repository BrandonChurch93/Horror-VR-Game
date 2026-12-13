// node tools/hidesheet.mjs [--tier desktop|quest] [--hides all|H3,H14] [--set stage.hide.band.2=82,stage.hide.band.3=88] [--tag t]
// One sheet of what the eyes get inside every hiding spot (R234: a look at each spot's own piece below the eyes, with the band
// as config/rules.json has it, or as --set puts it for the test only).
// Each named spot is gone into with the real keys in a night in which it is open (the nights are found in Node: which spots are
// shut is the first thing a seed decides). Two pictures a spot, both as the game draws them, nothing brightened:
//   left   as the game gives it: the flashlight off (the game switches it off once the player is in)
//   right  after F: the flashlight on, so that what lies below the eyes can be seen
// On the left edge of every picture two small marks show where the black began before R234 (76 and 82 hundredths), where
// the band in use differs from that; the line under the pair says the spot, its kind, its posture, the eye's place and height,
// and where the hand's words stand.
// --again lays the sheet out once more from the last run's record and pictures; nothing is played.
// It is a look, not a pass or fail. Sheet: out/work/hidesheet/sheet-<tag-><tier>.jpg (not committed). Record: out/hidesheet-<tag-><tier>.json.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: 'desktop', hides: 'all', set: '', tag: '', before: '76,82', again: false });
const sets = typeof a.set === 'string' && a.set ? a.set.split(',').map((q) => q.split('=')).map(([p, v]) => [p, Number(v)]) : [];
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const dir = path.join(ROOT, 'out/work/hidesheet'); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), tag = a.tag ? a.tag + '-' : '';
const codes = map.hides.map((h) => h.code), want = a.hides === 'all' || a.hides === true ? codes : String(a.hides).split(',');
const before = String(a.before).split(',').map(Number);

// the nights: as few as open every wanted spot
const { createSim } = await import('../src/sim/night.js'), { loadWorld } = await import('./lib/world-node.mjs');
const cfg = structuredClone(rules); delete cfg._from;
const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 })), left = new Set(want), plan = [];
for (let s = 1; s < 5000 && left.size; s++) {
  const o = Array.from(sim.openNight(cfg, null, s, {}).hideOpen), got = [...left].filter((c) => o[codes.indexOf(c)]);
  if (got.length >= Math.min(left.size, 4) || (s > 200 && got.length)) { plan.push({ seed: s, spots: got }); for (const c of got) left.delete(c); }
}

const record = path.join(ROOT, `out/hidesheet-${tag}${a.tier}.json`), old = a.again ? JSON.parse(fs.readFileSync(record, 'utf8')) : null;
const site = await serve({ dist: !!a.dist }), browser = await launch(), rows = old ? old.rows : [];
let band = old ? old.band : rules.stage.hide.band.slice();
try {
  // --again: the sheet is laid out once more from the record and the pictures of the last run; nothing is played
  for (const { seed, spots } of old ? [] : plan) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, tier: a.tier }, size);
    const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
    await P.click();
    if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ...sets]) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
    for (const [p, v] of sets) { const m = /^stage\.hide\.band\.(\d)$/.exec(p); if (m) band[Number(m[1])] = v; }
    const things = await G(() => window.__game.things());
    const flash = (on) => until((w) => window.__game.night().player.flashlight === w, on, 2);
    for (const code of spots) {
      const h = things.hides.find((q) => q.code === code), m = map.hides.find((q) => q.code === code), row = { hide: code, name: h.name, kind: m.kind, posture: m.posture, room: m.room, night: seed };
      const around = [h.node, ...[0.7, 1.0, 0.45].flatMap((r) => Array.from({ length: 12 }, (_, k) => [h.x + Math.cos(k * Math.PI / 6) * r, h.z + Math.sin(k * Math.PI / 6) * r]))];
      let at = false;
      for (const p of around) {
        if (!(await G(([p, h]) => window.__game.put(p[0], p[1], h.x, h.z), [p, h]))) continue;
        if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E: hide in here \\(' + esc(h.name), 0.5)) { at = true; break; }
      }
      if (at) { await P.tap('KeyE'); at = await until((c) => window.__game.night().player.hidden === c, code, 15); }
      if (!at) { row.error = 'could not get in'; rows.push(row); console.log(JSON.stringify(row)); continue; }
      await flash(false); await P.pass(0.6);
      const st = await G(() => ({ p: window.__game.night().player, s: window.__game.screen(), l: window.__game.look() }));
      row.eye = [st.p.x, st.p.z]; row.eyeHeight = m.posture === 'crouch' ? rules.hand.crouch : rules.hand.eye; row.flashlightOffOnceIn = st.p.flashlight === false;
      row.words = st.s.prompt; row.wordsAt = st.s.promptAt ?? null; row.pitch = +(st.l.pitch * 180 / Math.PI).toFixed(1);
      row.off = `${tag}${a.tier}-${code}-off.png`; await page.screenshot({ path: path.join(dir, row.off), type: 'png', timeout: 180000 });
      await P.tap('KeyF'); row.flashlightOnAfterF = await flash(true); await P.pass(0.4);
      row.on = `${tag}${a.tier}-${code}-on.png`; await page.screenshot({ path: path.join(dir, row.on), type: 'png', timeout: 180000 });
      await P.tap('KeyE');
      await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15);
      rows.push(row); console.log(JSON.stringify(row));
    }
    if (errors.length) console.log(JSON.stringify({ pageErrors: errors.slice(0, 5) }));
    await page.close();
  }
  // the sheet: a plain page of the pictures, two pairs a row, in the order of the spots' numbers
  rows.sort((x, y) => Number(x.hide.slice(1)) - Number(y.hide.slice(1)));
  const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
  const marks = band[2] !== before[0] || band[3] !== before[1] ? before.map((v) => `<i style="top:${v}%"></i>`).join('') : '';
  const pic = (f, what) => `<div class="p"><img src="${b64(f)}">${marks}<b>${what}</b></div>`;
  const cell = (r) => r.error ? `<div class="c"><div class="t">${r.hide} ${r.name}: ${r.error}</div></div>`
    : `<div class="c"><div class="two">${pic(r.off, 'flashlight off, as the game gives it')}${pic(r.on, 'after F: flashlight on')}</div><div class="t">${r.hide} ${r.name} (${r.kind}, ${r.posture}, ${r.room}): eye at ${r.eye[0]}, ${r.eye[1]}, ${r.eyeHeight} m up; the words "${r.words}" at ${r.wordsAt ? r.wordsAt.join(' to ') : 'UNKNOWN'} hundredths</div></div>`;
  const html = `<html><body style="margin:0;background:#111;color:#ddd;font:13px/1.35 system-ui,sans-serif;width:1964px">
<style>.h{padding:10px 12px;font-size:16px}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:0 12px 12px}.two{display:flex;gap:2px}.p{position:relative;width:480px;height:270px}.p img{width:480px;height:270px;display:block}
.p i{position:absolute;left:0;width:10px;height:1px;background:#ff5a5a}.p b{position:absolute;left:14px;top:3px;font:11px system-ui,sans-serif;color:#9aa}.t{padding:3px 2px 6px;max-width:962px}</style>
<div class="h">Horror VR Game: the view inside each of the ${rows.length} hiding spots, setting ${a.tier}, the band ${band.join(', ')} (hundredths of the view's height: black down to, clear from, clear to, black from)${marks ? `; the red marks on the left of each picture are ${before.join(' and ')}, where the dark and the black began before` : ''}. Pictures as the game draws them, 960 by 540, shown at half.</div>
<div class="g">${rows.map(cell).join('')}</div></body></html>`;
  const sheet = await browser.newPage({ viewport: { width: 1964, height: 800 }, deviceScaleFactor: 1 });
  await sheet.setContent(html, { waitUntil: 'load' });
  const file = path.join(dir, `sheet-${tag}${a.tier}.jpg`);
  await sheet.screenshot({ path: file, type: 'jpeg', quality: 90, fullPage: true });
  await sheet.close();
  fs.writeFileSync(record, JSON.stringify({ tier: a.tier, sets, band, plan, sheet: path.relative(ROOT, file), rows }, null, 1) + '\n');
  const got = rows.filter((r) => !r.error), under = got.filter((r) => r.wordsAt && r.wordsAt[0] >= band[3]);
  console.log(`HIDE SHEET ${a.tier}: ${got.length} of ${want.length} spots looked at, the band ${band.join(', ')}; the hand's words stand under the opening in ${under.length} of ${got.length}${left.size ? `; no night found with ${[...left].join(', ')} open` : ''}; ${path.relative(ROOT, file)}`);
} finally { await browser.close(); await site.close(); }
