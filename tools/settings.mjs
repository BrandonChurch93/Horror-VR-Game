// node tools/settings.mjs        R308 (mail 250 of Dec 14, 2026): the settings of a player at a keyboard and mouse, reached from the
//                                title, in the real 3D game in the test browser, on a real mouse and real clicks: mouse speed, look
//                                up and down swapped, the loudness of the whole game. The first values are the game as it was; the
//                                three are kept in the browser under one key; capture mode, the Film setting and a scripted player
//                                never read it; no row changes a rule of the night.
//                                The picture of the open list is out/work/settings/; the record is out/settings.json.
//   --tier quest | desktop       the setting (else the page's own)
//   --seed N                     the night (else 1)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { SETTINGS_KEY } from '../src/game/settings.js';

const a = args({}), seed = Number(a.seed) || 1, T0 = Date.now();
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), S = rules.stage.settings;
const dir = path.join(ROOT, 'out/work/settings');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, PIXELS = 240;
let pass = true; const checks = [], notTaken = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const r4 = (v) => +v.toFixed(4);

const site = await serve({ dist: !!a.dist }), browser = await launch(), ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
// every read and write of the browser's store is counted before the page's own code runs
const COUNT = (key) => {
  const t = window.__kept = { reads: 0, writes: 0 }, g = Storage.prototype.getItem, s = Storage.prototype.setItem;
  Storage.prototype.getItem = function (k) { if (k === key) t.reads++; return g.call(this, k); };
  Storage.prototype.setItem = function (k, v) { if (k === key) t.writes++; return s.call(this, k, v); };
};
await ctx.addInitScript(COUNT, SETTINGS_KEY);
const q = (more = {}) => ({ mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}), ...more });
const open = (query) => openGame(ctx, site.url, query, size);
const kept = (page) => page.evaluate((k) => ({ ...window.__kept, keys: Object.keys(localStorage), value: localStorage.getItem(k) }), SETTINGS_KEY);

// one night on a page: the mouse is moved PIXELS to the right and then PIXELS down; what the view turned by, radians a pixel
async function turns(page, size = { width: 960, height: 540 }) {
  const P = await playing(page), look = () => P.G(() => window.__game.look());
  await page.mouse.move(size.width / 2, size.height / 2);
  await P.G(() => window.__game.start());
  await P.click(size.width / 2, size.height / 2);                    // the click that takes the mouse, if the start did not
  const locked = await P.within(() => !!document.pointerLockElement, null, 3);
  await P.pass(0.3);
  const l0 = await look();
  await page.mouse.move(size.width / 2 + PIXELS, size.height / 2, { steps: 8 }); await P.pass(0.3);
  const l1 = await look();
  await page.mouse.move(size.width / 2 + PIXELS, size.height / 2 + PIXELS / 2, { steps: 8 }); await P.pass(0.3);
  const l2 = await look();
  return { locked: locked.ok, yaw: r4((l1.yaw - l0.yaw) / PIXELS), pitch: r4((l2.pitch - l1.pitch) / (PIXELS / 2)), rules: await P.G(() => { const t = window.__game.tuning(); return t ? JSON.stringify([t.settingsAtStart, t.changes, t.preset]) : null; }).catch(() => null) };
}

// the words of a row with steps, by this check's own sum: which step it stands at and how many there are
const stepOf = (name, v) => `${Math.round(v / S[name].step)} of ${Math.round((name === 'mouse' ? S.mouse.most : 1) / S[name].step)}`;
// where the lines of the title, the list and the line at the foot stand in the view: [left, top, right, bottom] in pixels
const layout = (page) => page.evaluate(() => { const L = document.getElementById('settings-list'), F = document.getElementById('settings-line'), r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map((x) => +x.toFixed(1)); };
  return { lines: [...L.parentElement.children].filter((e) => e !== L && e !== F && e.textContent).map((e) => ({ words: e.textContent.slice(0, 28), at: r(e) })), list: r(L), foot: r(F), view: [innerWidth, innerHeight] }; });
const over = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

try {
  // ---- 1. a player who never opens the list
  let { page, errors } = await open(q());
  let t = await page.evaluate(() => window.__game.screen());
  say('the title has one line for the settings, shut, with the three rows at their first values', t.title && t.settings?.line === 'Settings' && t.settings.open === false
    && t.settings.rows.map((r) => r.words).join(' | ') === `Mouse speed: ${stepOf('mouse', S.mouse.first)} | Look up and down: as usual | Loudness: ${stepOf('loud', S.loud.first)}`, { settings: t.settings });
  const sound0 = await page.evaluate(() => window.__sound?.facts?.() ?? null);
  const base = await turns(page);
  let k = await kept(page);
  say('a player who never opens the list: the store is read once and never written, and holds no key of ours', k.reads === 1 && k.writes === 0 && k.value === null, k);
  const bare = ({ rules: _, ...rest }) => rest;
  say('the mouse is the game\'s own while nothing is set', base.locked && base.yaw < 0 && base.pitch < 0, { radiansAPixel: bare(base), note: 'to the right turns the view right (yaw falls), down looks down (pitch falls)' });
  await page.close();

  // ---- 2. the list, opened from the title by a click
  ({ page, errors } = await open(q()));
  const shut = await layout(page);
  await page.click('#settings-line');
  t = await page.evaluate(() => window.__game.screen());
  say('a click on the line opens the list and does not start the night', t.title && t.phase === 'title' && t.settings.open === true && t.settings.line === 'Settings (click to close)', { phase: t.phase, line: t.settings.line });
  for (let i = 0; i < 4; i++) await page.click('#settings-list [data-row="mouse"][data-dir="1"]');
  await page.click('#settings-list [data-row="swap"]');
  for (let i = 0; i < 5; i++) await page.click('#settings-list [data-row="loud"][data-dir="-1"]');
  t = await page.evaluate(() => window.__game.screen());
  await page.screenshot({ path: path.join(dir, 'title-list.png') });
  const lay = await layout(page);
  say('the open list covers no line of the title, stands clear of the line at the foot, and all of it and of the lines is in the view',
    lay.lines.length === shut.lines.length && lay.lines.length >= 3 && lay.lines.every((l) => !over(l.at, lay.list) && l.at[1] >= 0) && !over(lay.list, lay.foot) && lay.list[3] <= lay.foot[1] && lay.foot[3] <= lay.view[1], lay);
  await page.click('#settings-line');
  const shutAgain = await layout(page);
  say('shut again, every line of the title stands where it stood before the list was opened', JSON.stringify(shutAgain.lines) === JSON.stringify(shut.lines), { before: shut.lines.map((l) => l.at), after: shutAgain.lines.map((l) => l.at) });
  await page.click('#settings-line');
  const want = { mouse: S.mouse.first + 4 * S.mouse.step, swap: true, loud: +(S.loud.first - 5 * S.loud.step).toFixed(3) };
  say('ten clicks in the list: the three rows say what was set, and the night has not started', t.phase === 'title'
    && t.settings.rows.map((r) => r.words).join(' | ') === `Mouse speed: ${stepOf('mouse', want.mouse)} | Look up and down: swapped | Loudness: ${stepOf('loud', want.loud)}`, { rows: t.settings.rows.map((r) => r.words), phase: t.phase });
  k = await kept(page);
  say('the three are kept in the browser under one key', k.keys.filter((x) => x === SETTINGS_KEY).length === 1 && JSON.stringify(JSON.parse(k.value)) === JSON.stringify(want), { key: SETTINGS_KEY, value: k.value, keysInTheStore: k.keys });
  const sound1 = await page.evaluate(() => window.__sound?.facts?.() ?? null);
  say('the loudness of the whole game follows its row', sound0?.on && sound1?.on ? sound0.level === 1 && Math.abs(sound1.level - want.loud) < 1e-9 : false, { before: sound0 && { on: sound0.on, level: sound0.level, why: sound0.why }, after: sound1 && { on: sound1.on, level: sound1.level, why: sound1.why } });
  await page.click('#settings-line');
  t = await page.evaluate(() => window.__game.screen());
  say('a second click on the line shuts the list', t.settings.open === false && t.phase === 'title', { open: t.settings.open });
  const set = await turns(page);
  say(`the mouse turns the view ${want.mouse} times as fast, and up and down are swapped`, set.locked && Math.abs(set.yaw / base.yaw - want.mouse) < 0.02 && Math.abs(set.pitch / base.pitch + want.mouse) < 0.02,
    { radiansAPixel: { asItWas: bare(base), set: bare(set) }, timesYaw: r4(set.yaw / base.yaw), timesPitch: r4(set.pitch / base.pitch) });
  say('no rule of the night is changed by a row', set.rules !== null && set.rules === base.rules, { rulesTheSame: set.rules === base.rules, note: 'the rules numbers the night started with and every change to them, as window.__game.tuning() gives them' });
  await page.close();

  // ---- 3. a new page reads what was kept
  ({ page, errors } = await open(q()));
  t = await page.evaluate(() => window.__game.screen());
  const sound2 = await page.evaluate(() => window.__sound?.facts?.() ?? null);
  say('a new page reads what was kept: the rows and the loudness', t.settings.rows[0].words === `Mouse speed: ${stepOf('mouse', want.mouse)}` && t.settings.rows[1].words === 'Look up and down: swapped' && (sound2?.on ? Math.abs(sound2.level - want.loud) < 1e-9 : false),
    { rows: t.settings.rows.map((r) => r.words), level: sound2?.level ?? null });
  // a player in a headset: the line is not shown (the list is for a keyboard and mouse)
  const head = await page.evaluate(() => { const s = window.__game.source({ name: 'a made-up headset', words: 'headset', start() {}, stop() {}, read: () => null }); const t = window.__game.screen(); return { taken: s !== false, settings: t.settings, shown: getComputedStyle(document.getElementById('settings-line')).display }; });
  say('with a headset in the player\'s hands the title has no line for the settings', head.settings === null && head.shown === 'none', head);
  await page.close();

  // ---- 4. who never reads it: the Film setting, a scripted player, capture mode. The key is in the store all the while.
  // The two pages on the Film setting are opened small (480 by 270, one sample, as tools/smoke.mjs opens them), with the same store.
  const state = await ctx.storageState(), small = { width: 480, height: 270 }, ctx2 = await browser.newContext({ viewport: small, deviceScaleFactor: 1, storageState: state });
  await ctx2.addInitScript(COUNT, SETTINGS_KEY);
  for (const [name, query, on] of [['a scripted player', { ...q(), mode: 'bot', bot: 'average' }, ctx], ['capture mode', { mode: 'capture', take: 'court-sweep', samples: 1 }, ctx2], ['a page on the Film setting', q({ tier: 'film', samples: 1 }), ctx2]]) {
    try { ({ page, errors } = await openGame(on, site.url, query, on === ctx ? size : small)); }
    catch (e) {                                                      // a page that does not open in this browser is said, not passed
      notTaken.push(name); checks.push({ check: `${name} never reads the settings`, ok: null, notTaken: String(e?.message ?? e).slice(0, 200) });
      console.log(JSON.stringify(checks.at(-1))); for (const p of on.pages()) await p.close().catch(() => {}); continue;
    }
    const got = await page.evaluate(() => ({ ...window.__kept, /* counted before this check's own read, next */ value: localStorage.getItem('horror-vr-game.settings') !== null, settings: window.__game.screen?.()?.settings ?? null, line: !!document.getElementById('settings-line') }));
    say(`${name} never reads the settings`, got.value && got.reads === 0 && got.writes === 0 && got.settings === null && !got.line, got);
    if (name === 'a page on the Film setting') {
      const film = await turns(page, small);
      say('on the Film setting the mouse is the game\'s own, whatever is kept', film.locked && Math.abs(film.yaw / base.yaw - 1) < 0.02 && Math.abs(film.pitch / base.pitch - 1) < 0.02, { radiansAPixel: bare(film), asItWas: bare(base) });
    }
    await page.close();
  }
} catch (e) { say('the check ran to its end', false, { error: String(e?.stack ?? e).slice(0, 600) }); }

const minutes = +((Date.now() - T0) / 60000).toFixed(1);
fs.writeFileSync(path.join(ROOT, 'out/settings.json'), JSON.stringify({ pass, notTaken, seed, tier: a.tier ?? 'the page\'s own', key: SETTINGS_KEY, rows: S, minutes, checks }, null, 1));
console.log(`SETTINGS ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks${notTaken.length ? `, ${notTaken.length} not taken (${notTaken.join('; ')}: the page did not open in this browser)` : ''}, seed ${seed}, ${minutes} min.`);
await browser.close(); await site.close();
process.exit(pass ? 0 : 1);
