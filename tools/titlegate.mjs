// node tools/titlegate.mjs       R421 (lead mails 732 and 736 of Dec 16, 2026): the player's own start is taken at a title that is
//                                there to be played, and not before (src/game/screens.js). In the real game in the test browser,
//                                with real keys and a real mouse (trusted events), five pages:
//                                  held    a key goes down before the title exists and stays down; the other key is tapped while
//                                          the page loads behind its loading screen; at the title the held key repeats; it is let
//                                          go; then a fresh press. (Run twice: Enter held and Space tapped, then the other way.)
//                                  cover   something of the host's lies over the whole page (a piece this check puts there itself,
//                                          with a name of its own) while the game draws under it: a key, a click; the piece is
//                                          taken off and a key comes in the same turn; then the piece is put back and taken off.
//                                  first   no loading screen: a click on the title before the page's loop is on; then, the moment
//                                          the page says it is ready, a real click; a short night to dawn with a key held down
//                                          through it into the next title; Settings; then a test's own __game.start().
//                                  failed  the graphics are lost while the page loads, so the page cannot start: keys, a click.
//                                  caught  (lead mail 758 of Dec 17, 2026) a real catch in a real night; a key goes down while
//                                          the catch is on the screen and stays down; at the title that comes back it repeats;
//                                          it is let go; then one fresh press, held, with its repeats in the new night. (Run
//                                          twice: Enter, then Space.)
//   --only held,cover,first,failed,caught  some of the pages
//   --before                     for a tree without the change: the same pages, and the lines are counted the same way. It is
//                                the control: there the lines on an early key and on a repeat are expected to fail.
//   --dist                       the built game in dist/ (else the dev server)
// Ends `TITLE GATE PASS` or `TITLE GATE FAIL`, exit 0 or 1. Record: out/titlegate.json (out/titlegate-before.json).
//
// What this check does that a player cannot: it reads the page (window.__game.screen(), clock(), night()), it sets the night
// short and the wakes off on the `first` page (set), it has the three wake at once on the `caught` page (set), it loses the graphics by the browser's own test piece on the `failed`
// page, and on two lines it sends a made-up key or click from inside the page, because no real one can be timed to fall
// between two lines of the page's code; those lines say so. It adds no hook. Waits are on the page's pictures and steps.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';

const a = args({});
const only = a.only ? String(a.only).split(',') : ['held', 'cover', 'first', 'failed', 'caught'];
const T0 = Date.now(), LONG = 15 * 60000;
let pass = true; const checks = [], pages = {};
const say = (page, check, ok, more = {}) => { ok = !!ok; if (!ok) pass = false; checks.push({ page, check, ok, ...more }); console.log(JSON.stringify({ page, check, ok, ...more })); };

// in the page, before any of its own code: what is on it at an instant, and every key and click with the instant before it
function watch() {
  const t = window.__tg = { events: [], ready: false };
  const at = () => {
    let s = null, c = null, n = null;
    try { s = window.__game?.screen?.() ?? null; c = window.__game?.clock?.() ?? null; n = window.__game?.night?.() ?? null; } catch { /* not made yet */ }
    const note = document.getElementById('note')?.textContent ?? '';
    return { game: !!s, phase: s?.phase ?? null, title: s?.title ?? null, last: s?.last || undefined, starts: s?.starts ?? null, settingsOpen: s?.settings?.open ?? null, night: n?.night ?? null, step: n?.step ?? null,
      pictures: c?.pictures ?? null, steps: c?.steps ?? null, ready: t.ready, loading: !!document.getElementById('loading'), cover: !!document.getElementById('piece-of-the-check'), note: note.slice(0, 140) };
  };
  t.at = at;
  for (const name of ['keydown', 'keyup', 'click']) addEventListener(name, (e) => {
    const row = { name, code: e.code ?? 'mouse', trusted: e.isTrusted, repeat: e.repeat ?? false, on: e.target?.id || e.target?.tagName || '', before: at() };
    t.events.push(row);
    setTimeout(() => { row.after = at(); }, 0);
  }, true);
  const wait = () => { if (!window.__game?.ready) { requestAnimationFrame(wait); return; } window.__game.ready.then(() => { t.ready = true; t.atReady = at(); }); };
  wait();
}
// the host's piece over the whole page: put there as soon as the page has a body, before the game's code runs
function piece() {
  window.__piece = (on) => {
    let p = document.getElementById('piece-of-the-check');
    if (on && !p) { p = document.createElement('div'); p.id = 'piece-of-the-check'; p.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#123'; p.textContent = 'A piece of the check, over the whole page'; document.body.appendChild(p); }
    if (!on && p) p.remove();
  };
  const go = () => { if (document.body) window.__piece(true); else requestAnimationFrame(go); };
  addEventListener('DOMContentLoaded', () => window.__piece(true), { once: true }); go();
}
// a click from inside the page on the title, the moment the title is first up: before the page's loop is on
function clickEarly() {
  window.__early = null;
  const look = () => {
    const line = document.getElementById('settings-line'), title = line?.parentElement;
    if (!title || title.style.display === 'none' || !window.__game?.screen?.()) return false;
    const before = window.__tg.at();
    title.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    window.__early = { before, after: window.__tg.at() };
    return true;
  };
  const m = new MutationObserver(() => { if (look()) m.disconnect(); });
  m.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
}

const site = await serve({ dist: !!a.dist }), browser = await launch();
const size = { width: 1280, height: 720 };
async function open(name, q, inits = [], view = size) {
  const page = await browser.newPage({ viewport: view, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  await page.addInitScript(watch);
  for (const fn of inits) await page.addInitScript(fn);
  await page.goto(site.url + '?' + new URLSearchParams(q).toString(), { waitUntil: 'commit' });
  const at = () => page.evaluate(() => window.__tg.at());
  const until = (fn, arg) => page.waitForFunction(fn, arg, { timeout: LONG, polling: 50 }).then(() => true, () => false);
  const ready = () => until(() => window.__tg?.ready);
  // n more pictures of the page's loop
  const pictures = async (n) => { const p = (await at()).pictures ?? 0; return until((to) => (window.__game?.clock?.().pictures ?? 0) >= to, p + n); };
  const events = () => page.evaluate(() => window.__tg.events);
  const isNight = () => until(() => window.__game.screen()?.phase === 'night' && window.__game.night().step >= 2);
  pages[name] = { query: q, view, errors };
  return { page, at, until, ready, pictures, events, isNight, errors, say: (check, ok, more) => say(name, check, ok, more) };
}
const still = (s) => s.phase === 'title' && s.title === true && (s.night ?? 0) === 0;

// ---- held: one key down before the title exists and held; the other tapped while loading; repeat; let go; fresh press
async function held(heldKey, tapKey) {
  const name = `held ${heldKey}, tapped ${tapKey}`, P = await open(name, { mode: 'live', seed: 5, warm: 1 });
  const { page } = P;
  try {
    await P.until(() => !!document.getElementById('loading') || !!window.__game?.screen?.());
    const s0 = await P.at();
    await page.keyboard.down(heldKey);
    const s1 = await P.at(), e1 = (await P.events()).at(-1);
    P.say(`${heldKey} goes down before the game and its title exist, behind the loading screen, and is held`, s0.loading && !s0.game && e1?.name === 'keydown' && e1.code === heldKey && e1.trusted && !e1.repeat && !e1.before.game, { before: s0, after: s1 });
    await P.until(() => window.__game?.screen?.()?.title === true || window.__tg.ready);
    const s2 = await P.at();
    await page.keyboard.press(tapKey);
    const ev = await P.events(), e2 = ev.findLast((e) => e.name === 'keydown' && e.code === tapKey), s3 = await P.at();
    P.say(`${tapKey} is tapped while the page loads: the title is built, the loading screen is over it, the page is not ready, no picture is drawn`, !!e2 && e2.trusted && !e2.repeat && e2.before.title === true && e2.before.loading && !e2.before.ready && !e2.before.pictures, { before: e2?.before, after: s3 });
    P.say('no night starts on it', still(s3), { after: s3, wasBefore: s2.phase });
    await P.ready(); await P.until(() => window.__game.clock().pictures >= 4);
    const s4 = await P.at();
    P.say('the page is ready and has drawn 4 pictures: the title is up, no night was started behind the loading screen, and the title now takes a key', still(s4) && s4.ready && !s4.loading && s4.starts?.key === true && s4.starts?.click === true, { at: s4, atReady: await page.evaluate(() => window.__tg.atReady) });
    const n0 = (await P.events()).length;
    await page.keyboard.down(heldKey);                        // the key is still down: the browser sends its repeat
    await P.pictures(3);
    const e3 = (await P.events())[n0], s5 = await P.at();
    P.say(`the held ${heldKey} repeats at the title, in view: a real repeat, and no night starts`, !!e3 && e3.name === 'keydown' && e3.code === heldKey && e3.trusted && e3.repeat === true && e3.before.title === true && e3.before.ready && still(s5), { event: e3 && { repeat: e3.repeat, trusted: e3.trusted, before: e3.before }, after: s5 });
    await page.keyboard.up(heldKey); await P.pictures(2);
    const s6 = await P.at();
    P.say('let go: the title stands, nothing was kept from the early presses', still(s6), { after: s6 });
    const n1 = (await P.events()).length;
    await page.keyboard.press(heldKey);
    const began = await Promise.race([P.isNight(), new Promise((r) => setTimeout(() => r(false), 120000))]);
    const e4 = (await P.events())[n1], s7 = await P.at();
    P.say(`a fresh press of ${heldKey} at the title starts the night`, began && s7.phase === 'night' && s7.night === 1 && !!e4 && e4.trusted && !e4.repeat && e4.before.title === true, { before: e4?.before, after: s7 });
    if (began) {
      const p0 = await page.evaluate(() => { const p = window.__game.night().player; return [p.x, p.z]; });
      await page.keyboard.down('KeyW'); await P.until((s) => window.__game.clock().steps >= s, s7.steps + 90); await page.keyboard.up('KeyW');
      const p1 = await page.evaluate(() => { const p = window.__game.night().player; return [p.x, p.z]; });
      P.say('in the night the keyboard is as it was: W held for 90 body steps walks the player', Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 0.5, { from: p0, to: p1 });
    }
    P.say('no error on the page', P.errors.length === 0, { errors: P.errors });
  } finally { await page.close(); }
}

// ---- cover: a piece of the host's over the whole page while the game draws under it
async function cover() {
  const P = await open('cover', { mode: 'live', seed: 5 }, [piece]);
  const { page } = P;
  try {
    await P.ready(); await P.until(() => window.__game.clock().pictures >= 6);
    const s0 = await P.at();
    P.say('ready, 6 pictures drawn under the piece: the title is up and takes no key (a click it would take: none can reach it)', still(s0) && s0.cover && s0.starts?.key === false && s0.starts?.click === true, { at: s0 });
    await page.keyboard.press('Enter'); await page.keyboard.press('Space'); await P.pictures(2);
    const s1 = await P.at();
    P.say('Enter and Space, fresh, under the piece: no night starts', still(s1), { after: s1 });
    await page.mouse.click(size.width / 2, size.height / 2); await P.pictures(2);
    const e1 = (await P.events()).findLast((e) => e.name === 'click'), s2 = await P.at();
    P.say('a real click lands on the piece, not on the title: no night starts', still(s2) && e1?.on === 'piece-of-the-check', { on: e1?.on, after: s2 });
    // the piece comes off, and in the same turn of the page, before any picture, a key (made up: no real key can be timed so)
    const s3 = await page.evaluate(() => { window.__piece(false); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter', bubbles: true })); return window.__tg.at(); });
    P.say('the piece is taken off and a key comes in the same turn, before the bare title has been shown (a made-up key): no night starts', still(s3) && !s3.cover && s3.starts?.key === false, { after: s3 });
    await P.until(() => window.__game.screen().starts?.key === true || window.__game.screen().phase !== 'title');
    const s4 = await P.at();
    P.say('the title takes a key once two pictures of it have been drawn bare, not sooner', still(s4) && s4.starts?.key === true && s4.pictures - s3.pictures >= 2, { picturesSinceThePieceCameOff: s4.pictures - s3.pictures, at: s4 });
    await page.evaluate(() => window.__piece(true));
    await page.keyboard.press('Enter'); await P.pictures(2);
    const s5 = await P.at();
    P.say('the piece is put back over the title: a fresh Enter under it starts no night', still(s5) && s5.cover, { after: s5 });
    await page.evaluate(() => window.__piece(false)); await P.pictures(3);
    const n1 = (await P.events()).length;
    await page.keyboard.press('Space');
    const began = await Promise.race([P.isNight(), new Promise((r) => setTimeout(() => r(false), 120000))]);
    const e2 = (await P.events())[n1], s6 = await P.at();
    P.say('the piece is off again and three pictures on: a fresh Space starts the night', began && s6.phase === 'night' && s6.night === 1 && !!e2 && e2.trusted && !e2.repeat && e2.code === 'Space', { before: e2?.before, after: s6 });
    P.say('no error on the page', P.errors.length === 0, { errors: P.errors });
  } finally { await page.close(); }
}

// ---- first: the plain page of the tests (no loading screen). Before the loop; at ready; the next title; Settings; start()
async function first() {
  const P = await open('first', { mode: 'live', seed: 5 }, [clickEarly]);
  const { page } = P;
  try {
    await P.ready();
    const early = await page.evaluate(() => window.__early);
    P.say('a click on the title the moment it is first up, before the page\'s loop is on (a made-up click): no night starts', !!early && early.before.title === true && !early.before.ready && !early.before.pictures && still(early.after), { early });
    for (const [p, v] of [['night', 12], ['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6]]) if (!(await page.evaluate(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
    await page.mouse.click(size.width / 2, size.height / 2);
    const began = await Promise.race([P.isNight(), new Promise((r) => setTimeout(() => r(false), 120000))]);
    const e1 = (await P.events()).findLast((e) => e.name === 'click' && e.trusted), s1 = await P.at();
    P.say('a real click straight after the page says it is ready starts the night, as every test tool does it', began && s1.night === 1 && !!e1 && e1.before.title === true && e1.before.ready, { picturesDrawnBeforeTheClick: e1?.before.pictures, before: e1?.before, after: s1 });
    // Space goes down in the night's last moments and is held through dawn into the next title
    await P.until(() => ['dawn', 'caught', 'title'].includes(window.__game.screen().phase));
    const s2 = await P.at();
    await page.keyboard.down('Space');
    await P.until(() => window.__game.screen().phase === 'title');
    const t0 = await P.at();
    await P.until((p) => window.__game.clock().pictures >= p + 3 || window.__game.screen().phase !== 'title', t0.pictures);
    const s3 = await P.at();
    P.say('the night runs to dawn and the title comes back; Space, held down since before it, has started nothing; this title takes a key anew after its own pictures', s2.phase !== 'title' && still({ ...s3, night: 0 }) && s3.night === 1 && s3.starts?.key === true, { whenSpaceWentDown: s2.phase, atTheTitle: t0, threePicturesOn: s3 });
    const n0 = (await P.events()).length;
    await page.keyboard.down('Space'); await P.pictures(3);
    const e2 = (await P.events())[n0], s4 = await P.at();
    P.say('its repeat at this title starts nothing', !!e2 && e2.repeat === true && e2.trusted && s4.phase === 'title' && s4.night === 1, { event: e2 && { repeat: e2.repeat, before: e2.before }, after: s4 });
    await page.keyboard.up('Space');
    await page.click('#settings-line'); await P.pictures(2);
    const s5 = await P.at();
    await page.click('#settings-line'); await P.pictures(2);
    const s6 = await P.at();
    P.say('Settings opens and shuts on its line, and starts nothing', s5.phase === 'title' && s5.settingsOpen === true && s6.phase === 'title' && s6.settingsOpen === false, { open: s5.settingsOpen, shut: s6.settingsOpen });
    const ph = await page.evaluate(() => window.__game.start());
    const s7 = await P.at();
    P.say('a test\'s own __game.start() starts the second night at once, as before', ph === 'night' && s7.phase === 'night' && s7.night === 2, { answer: ph, after: s7 });
    P.say('no error on the page', P.errors.length === 0, { errors: P.errors });
  } finally { await page.close(); }
}

// ---- failed: the graphics are lost while the page loads; the page says it could not start
async function failed() {
  const P = await open('failed', { mode: 'live', seed: 5, warm: 1 });
  const { page } = P;
  try {
    await P.until(() => !!window.__play?.built || window.__tg.ready);
    const s0 = await P.at();
    const lost = await page.evaluate(() => { const gl = document.getElementById('view').getContext('webgl2'), x = gl?.getExtension('WEBGL_lose_context'); if (!x) return false; x.loseContext(); return true; });
    const told = await Promise.race([P.until(() => (document.getElementById('note')?.textContent ?? '').startsWith('Could not start:') || window.__tg.ready), new Promise((r) => setTimeout(() => r(false), 600000))]);
    const s1 = await P.at();
    P.say('the graphics are lost while the page loads: the page says it could not start, is not ready, and has drawn no picture of the game', lost && told && s1.note.startsWith('Could not start:') && !s1.ready && !s1.pictures && !s0.ready, { whenLost: s0, after: s1 });
    P.say('the title is built and takes neither a click nor a key', s1.title === true && s1.starts?.click === false && s1.starts?.key === false, { starts: s1.starts });
    await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    await page.mouse.click(size.width / 2, size.height / 2);
    await page.waitForTimeout(500);
    const ev = await P.events(), s2 = await P.at();
    P.say('Enter, Space and a real click: no night starts', still(s2) && ev.filter((e) => e.trusted && (e.name === 'keydown' || e.name === 'click')).length === 3, { events: ev.map((e) => [e.name, e.code, e.on]), after: s2 });
    const s3 = await page.evaluate(() => { const t = document.getElementById('settings-line')?.parentElement; t?.dispatchEvent(new MouseEvent('click', { bubbles: true })); return window.__tg.at(); });
    P.say('a click on the title itself, under the loading screen (a made-up click): no night starts', still(s3), { after: s3 });
    pages.failed.note = s3.note;
  } finally { await page.close(); }
}

// ---- caught: a real catch; a key down while the catch is on the screen, held into the title that comes back
async function caught(key) {
  // a small view: the test browser draws the night without a graphics card, and at the size of the other pages a picture of
  // the night takes longer than the whole catch (3 s), so that no key could be put down while the catch is on the screen
  const small = { width: 480, height: 270 };
  const name = `caught, ${key} held`, P = await open(name, { mode: 'live', seed: 5 }, [], small);
  const { page } = P;
  try {
    await P.ready();
    await page.mouse.click(small.width / 2, small.height / 2);
    const began = await Promise.race([P.isNight(), new Promise((r) => setTimeout(() => r(false), 120000))]);
    for (const [p, v] of [['wakes.0', 0.25], ['wakes.1', 0.25], ['wakes.2', 0.25]]) if (!(await page.evaluate(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
    // the player stands where the night began, flashlight as it is, and touches nothing: the three are awake and come
    await P.until(() => ['dawn', 'caught', 'title'].includes(window.__game.screen().phase));
    await page.keyboard.down(key);                                      // at once: the catch is 3 seconds long
    const e0 = (await P.events()).findLast((e) => e.name === 'keydown' && e.code === key), s1 = await P.at(), ended = await page.evaluate(() => window.__game.nights?.().at(-1) ?? null);
    P.say('a real night, started by a real click, ends in a real catch (the three were woken at once; the player stood still)', began && e0?.before.phase === 'caught' && ended?.reason === 'caught', { night: ended && { reason: ended.reason, caughtBy: ended.caughtBy, endT: ended.endT } });
    P.say(`${key} goes down while the catch is on the screen: a real first press, and it is held`, !!e0 && e0.trusted && !e0.repeat && e0.before.phase === 'caught', { event: e0 && { repeat: e0.repeat, trusted: e0.trusted, before: e0.before }, after: s1 });
    await P.until(() => window.__game.screen().phase === 'title');
    const t0 = await P.at();
    await P.until((p) => window.__game.clock().pictures >= p + 3 || window.__game.screen().phase !== 'title', t0.pictures);
    const s2 = await P.at();
    P.say('the title comes back with the line of that night; the key, still down, has started nothing; this title takes a key anew after its own pictures', s2.phase === 'title' && s2.title === true && s2.night === 1 && /caught you/.test(s2.last ?? '') && s2.starts?.key === true, { atTheTitle: t0, threePicturesOn: s2 });
    const n0 = (await P.events()).length;
    await page.keyboard.down(key); await P.pictures(3);                 // the key is still down: the browser sends its repeat
    const e1 = (await P.events())[n0], s3 = await P.at();
    P.say(`the held ${key} repeats at that title, in view: a real repeat, and no night starts`, !!e1 && e1.name === 'keydown' && e1.code === key && e1.trusted && e1.repeat === true && e1.before.phase === 'title' && e1.before.title === true && s3.phase === 'title' && s3.night === 1, { event: e1 && { repeat: e1.repeat, trusted: e1.trusted, before: e1.before, after: e1.after }, threePicturesOn: s3 });
    const n1 = (await P.events()).length;
    await page.keyboard.up(key); await P.pictures(3);
    const e2 = (await P.events())[n1], s4 = await P.at();
    P.say('the key is let go: that alone starts nothing', !!e2 && e2.name === 'keyup' && e2.code === key && e2.trusted && s4.phase === 'title' && s4.night === 1, { event: e2 && { name: e2.name, before: e2.before, after: e2.after }, threePicturesOn: s4 });
    const n2 = (await P.events()).length;
    await page.keyboard.down(key);                                      // the next fresh press, and it stays down
    const again = await Promise.race([P.isNight(), new Promise((r) => setTimeout(() => r(false), 120000))]);
    const e3 = (await P.events())[n2], s5 = await P.at();
    P.say(`the next fresh press of ${key} starts the second night`, again && s5.phase === 'night' && s5.night === 2 && !!e3 && e3.name === 'keydown' && e3.trusted && !e3.repeat && e3.before.phase === 'title', { event: e3 && { repeat: e3.repeat, before: e3.before }, after: s5 });
    const n3 = (await P.events()).length;
    await page.keyboard.down(key); await page.keyboard.down(key); await P.pictures(3);
    await page.keyboard.up(key); await P.pictures(2);
    const reps = (await P.events()).slice(n3).filter((e) => e.name === 'keydown' && e.code === key), s6 = await P.at(), all = await page.evaluate(() => window.__game.nights?.().map((n) => n.night) ?? null);
    P.say('exactly once: held on with two more repeats and then let go, it is still the second night, running on, and one night has ended, not two', reps.length === 2 && reps.every((e) => e.repeat && e.trusted) && s6.phase === 'night' && s6.night === 2 && s6.step >= s5.step && JSON.stringify(all) === '[1]', { repeats: reps.length, after: s6, nightsEnded: all });
    P.say('no error on the page', P.errors.length === 0, { errors: P.errors });
  } finally { await page.close(); }
}

try {
  for (const name of only) {
    try {
      if (name === 'held') { await held('Enter', 'Space'); await held('Space', 'Enter'); }
      else if (name === 'cover') await cover();
      else if (name === 'first') await first();
      else if (name === 'failed') await failed();
      else if (name === 'caught') { await caught('Enter'); await caught('Space'); }
      else throw new Error('no page named ' + name);
    } catch (e) { say(name, 'the page ran to its end', false, { error: String(e).slice(0, 300) }); }
  }
} finally {
  await browser.close(); await site.close();
}
const ok = checks.filter((c) => c.ok).length;
const record = { tool: 'tools/titlegate.mjs', before: !!a.before, only, dist: !!a.dist, seconds: Math.round((Date.now() - T0) / 1000), pass, passed: ok, of: checks.length, pages, checks };
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out', a.before ? 'titlegate-before.json' : 'titlegate.json'), JSON.stringify(record, null, 1) + '\n');
console.log(`TITLE GATE ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length}${a.before ? ' (the control: a tree without the change)' : ''}`);
process.exit(pass ? 0 : 1);
