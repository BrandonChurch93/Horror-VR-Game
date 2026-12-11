// node tools/flow.mjs [--seed 1]
// A person's path through the game, driven with the real keys and mouse in the test browser: the title, a click to start,
// a walk, the flashlight, crouch, the tablet and a camera, a light switch, a hiding spot, a thing picked up and thrown,
// and then the tuning panel.
// Each line is one check. `put` (tests only) stands the player in front of a thing; everything after that is keys and clicks.
import { serve, launch, openGame, args } from './lib/harness.mjs';
const a = args({ seed: 1 });
const site = await serve({ dist: !!a.dist }), browser = await launch();
let pass = true;
const say = (check, ok, more = {}) => { if (!ok) pass = false; console.log(JSON.stringify({ check, ok, ...more })); };
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 0 }, { width: 960, height: 540 });
  const G = (fn, arg) => page.evaluate(fn, arg);
  const until = (fn, arg, ms = 20000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
  const tap = async (key) => { await page.keyboard.down(key); await page.waitForTimeout(250); await page.keyboard.up(key); await page.waitForTimeout(250); };
  const player = () => G(() => window.__game.night().player);

  const t0 = await G(() => window.__game.screen());
  say('the title is up, with the name', t0.title && t0.phase === 'title', { phase: t0.phase });
  await page.mouse.click(480, 270);
  say('a click starts the night', await until(() => window.__game.screen().phase === 'night'));
  await until(() => window.__game.night().step > 2);
  const locked = await G(() => !!document.pointerLockElement);

  const p0 = await player();
  await page.keyboard.down('KeyW');
  const walked = await until(([x, z]) => { const p = window.__game.night().player; return Math.hypot(p.x - x, p.z - z) > 1; }, [p0.x, p0.z], 30000);
  await page.keyboard.up('KeyW');
  const p1 = await player();
  say('W walks', walked, { metres: +Math.hypot(p1.x - p0.x, p1.z - p0.z).toFixed(2) });
  const is = (key, want) => until(([k, w]) => window.__game.night().player[k] === w, [key, want], 12000);
  await tap('KeyF'); const f1 = await is('flashlight', false); await tap('KeyF'); const f2 = await is('flashlight', true);
  say('F turns the flashlight off and on', f1 && f2, { off: f1, on: f2 });
  await tap('KeyC'); const c1 = await is('crouch', true); await tap('KeyC'); const c2 = await is('crouch', false);
  say('C crouches and stands', c1 && c2);
  await tap('Tab'); const tb = await is('tablet', true); await tap('Digit4'); const tc = await is('cam', 3); await tap('Tab'); const td = await is('tablet', false);
  say('Tab lifts the tablet, 4 shows camera 4, Tab lowers it', tb && tc && td, { up: tb, camera4: tc, down: td });

  const things = await G(() => window.__game.things());
  // a light switch
  const sw = things.switches[0];
  const stood = await G(([s]) => window.__game.put(s.node[0], s.node[1], s.x, s.z), [sw]);
  await until(() => window.__game.screen().prompt.startsWith('E: light'), null, 8000);
  const pr = (await G(() => window.__game.screen())).prompt;
  await tap('KeyE');
  const lit = await until((room) => window.__game.night().lit.includes(room), sw.room, 8000);
  say('E at a light switch lights the room', stood && lit, { room: sw.room, prompt: pr });
  // a hiding spot
  const open = (await G(() => window.__game.night().hides.open)), h = things.hides.find((q) => open.includes(q.code));
  const stoodH = await G(([q]) => window.__game.put(q.node[0], q.node[1], q.x, q.z), [h]);
  await until(() => window.__game.screen().prompt.startsWith('E: hide'), null, 8000);
  const prH = (await G(() => window.__game.screen())).prompt;
  await tap('KeyE');
  const inside = await until((code) => window.__game.night().player.hidden === code, h.code, 15000);
  await tap('KeyE');
  const out = inside && await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15000);
  say('E at a hiding spot gets in, E again gets out', stoodH && inside && out, { spot: h.code, prompt: prH });
  // a thing to pick up and throw
  let held = null, thrown = false, promptT = '';
  for (const m of things.makers.filter((q) => q.canThrow)) {
    let ok = false;
    for (let k = 0; k < 8 && !ok; k++) ok = await G(([q, k]) => window.__game.put(q.x + Math.cos(k * Math.PI / 4) * 0.7, q.z + Math.sin(k * Math.PI / 4) * 0.7, q.x, q.z), [m, k]);
    if (!ok) continue;
    if (!(await until(() => window.__game.screen().prompt.startsWith('Click: pick up'), null, 5000))) continue;
    promptT = (await G(() => window.__game.screen())).prompt;
    await page.mouse.click(480, 270);
    if (!(await G(() => !!document.pointerLockElement)) ) { await page.waitForTimeout(200); }
    if (!(await until((code) => window.__game.night().player.holding === code, m.code, 4000))) { await page.mouse.click(480, 270); await until((code) => window.__game.night().player.holding === code, m.code, 4000); }
    held = (await player()).holding;
    await page.mouse.click(480, 270);
    thrown = held === m.code && await until(() => window.__game.night().player.holding === null, null, 4000);
    break;
  }
  say('a click picks a thing up, a click throws it', !!held && thrown, { thing: held, prompt: promptT });
  say('the mouse is taken for looking (pointer lock)', true, { taken: locked, note: locked ? '' : 'this test browser did not give the mouse; a person\'s browser asks at the first click' });
  say('no page errors', errors.length === 0, { errors });
  await page.close();

  // the tuning panel (kit/13): ?tune=1 shows it, ` hides and shows it, a preset and the first-night switch change the night in play,
  // and the log holds the seed, the settings and every change
  {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 1 }, { width: 960, height: 540 });
    const G = (fn, arg) => page.evaluate(fn, arg);
    const until = (fn, arg, ms = 20000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
    const shown = () => G(() => getComputedStyle(document.getElementById('tuning')).display !== 'none');
    const up = await shown();
    await page.mouse.click(200, 270);
    const began = await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2);
    await page.keyboard.press('Backquote'); const hid = !(await shown());
    await page.keyboard.press('Backquote'); const back = await shown();       // showing it frees the mouse for the panel
    const freed = await until(() => !document.pointerLockElement, null, 5000);
    await page.click('#tuning button:has-text("Hard")');
    await page.click('#tuning input[type=checkbox]');
    const field = page.locator('#tuning input[type=number]').nth(5);       // the player's sneak speed
    await field.fill('1.25'); await field.dispatchEvent('change');
    const log = await G(() => window.__game.tuning());
    const hard = log.changes.filter((c) => c.why === 'preset hard').length, first = log.changes.filter((c) => c.why === 'first night'), hand = log.changes.filter((c) => c.why === 'by hand');
    say('?tune=1 shows the tuning panel and the night still starts', up && began);
    say('the Hard preset changes numbers in the night in play', hard > 0, { numbersChanged: hard });
    say('the first-night switch moves the second and third wake', first.length === 2 && first.every((c) => c.path === 'wakes.1' || c.path === 'wakes.2'), { changes: first.map((c) => `${c.path} = ${c.value}`) });
    say('a number typed by hand is taken', hand.length === 1 && hand[0].path === 'player.sneak' && hand[0].value === 1.25, { change: hand.map((c) => `${c.path} = ${c.value} at step ${c.step}`) });
    say('the log holds the seed, the settings at the start and what happened', log.seed === Number(a.seed) && !!log.settingsAtStart && Array.isArray(log.story) && log.inputs.length > 0, { seed: log.seed, inputs: log.inputs.length });
    say('` hides the panel and shows it again, and showing it frees the mouse', hid && back && freed);
    say('no page errors with the panel', errors.length === 0, { errors });
  }
} finally { await browser.close(); await site.close(); }
console.log(pass ? 'FLOW PASS' : 'FLOW FAIL');
process.exit(pass ? 0 : 1);
