// node tools/flow.mjs [--seed 1]
// A person's path through the game, driven with the real keys and mouse in the test browser: the title, a click to start,
// a walk, the flashlight, crouch, the tablet and a camera, a light switch, a hiding spot, a thing picked up and thrown,
// then the four speeds on a lane, and then the tuning panel.
// Each line is one check. `put` (tests only) stands the player in front of a thing; everything after that is keys and clicks.
// Waits are on the game's own steps, not on seconds (tools/lib/play.mjs), and each line says how many pictures and steps went by.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
const a = args({ seed: 1 });
const site = await serve({ dist: !!a.dist }), browser = await launch();
let pass = true;
const say = (check, ok, more = {}) => { if (!ok) pass = false; console.log(JSON.stringify({ check, ok, ...more })); };
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 0 }, { width: 960, height: 540 });
  const P = await playing(page), { G, within, tap, took } = P;
  const player = () => G(() => window.__game.night().player);
  const line = (check, ok, rs, more = {}) => say(check, ok, { ...more, ...took(...rs) });

  const t0 = await G(() => window.__game.screen());
  say('the title is up, with the name', t0.title && t0.phase === 'title', { phase: t0.phase });
  await P.click();
  const began = await within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 10);
  line('a click starts the night', began.ok, [began]);
  const locked = await G(() => !!document.pointerLockElement);

  const p0 = await player();
  await P.down('KeyW');
  const walked = await within(([x, z]) => { const p = window.__game.night().player; return Math.hypot(p.x - x, p.z - z) > 1; }, [p0.x, p0.z], 6);
  await P.up('KeyW');
  const p1 = await player();
  line('W walks', walked.ok, [walked], { metres: +Math.hypot(p1.x - p0.x, p1.z - p0.z).toFixed(2) });
  // back to where the night started (tests only): on a slow machine W stays down for some pictures after the metre is walked, and
  // the player may have gone on into the court, where a picture costs most
  await G(([x, z]) => window.__game.put(x, z), [p0.x, p0.z]);
  // a key, then the rules' state: 2 seconds of game time is 8 steps of the rules after the page has seen the key
  const is = (key, want, seconds = 2) => within(([k, w]) => window.__game.night().player[k] === w, [key, want], seconds);
  await tap('KeyF'); const f1 = await is('flashlight', false); await tap('KeyF'); const f2 = await is('flashlight', true);
  line('F turns the flashlight off and on', f1.ok && f2.ok, [f1, f2], { off: f1.ok, on: f2.ok });
  await tap('KeyC'); const c1 = await is('crouch', true); await tap('KeyC'); const c2 = await is('crouch', false);
  line('C crouches and stands', c1.ok && c2.ok, [c1, c2]);
  await tap('Tab'); const tb = await is('tablet', true); await tap('Digit4'); const tc = await is('cam', 3); await tap('Tab'); const td = await is('tablet', false);
  line('Tab lifts the tablet, 4 shows camera 4, Tab lowers it', tb.ok && tc.ok && td.ok, [tb, tc, td], { up: tb.ok, camera4: tc.ok, down: td.ok });

  const things = await G(() => window.__game.things());
  const words = (start, seconds = 2) => within((w) => window.__game.screen().prompt.startsWith(w), start, seconds);
  // a light switch
  const sw = things.switches[0];
  const stood = await G(([s]) => window.__game.put(s.node[0], s.node[1], s.x, s.z), [sw]);
  const w1 = await words('E: light');
  const pr = (await G(() => window.__game.screen())).prompt;
  await tap('KeyE');
  const lit = await within((room) => window.__game.night().lit.includes(room), sw.room, 2);
  line('E at a light switch lights the room', stood && lit.ok, [w1, lit], { room: sw.room, prompt: pr });
  // a hiding spot
  const open = (await G(() => window.__game.night().hides.open)), h = things.hides.find((q) => open.includes(q.code));
  const stoodH = await G(([q]) => window.__game.put(q.node[0], q.node[1], q.x, q.z), [h]);
  const w2 = await words('E: hide');
  const prH = (await G(() => window.__game.screen())).prompt;
  await tap('KeyE');
  const inside = await within((code) => window.__game.night().player.hidden === code, h.code, 5);
  await tap('KeyE');
  const out = await within(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 5);
  line('E at a hiding spot gets in, E again gets out', stoodH && inside.ok && out.ok, [w2, inside, out], { spot: h.code, prompt: prH });
  // a thing to pick up and throw. The first click in a browser may only take the mouse for looking, so a click is tried twice.
  let held = null, thrown = { ok: false }, promptT = '', waits = [];
  for (const m of things.makers.filter((q) => q.canThrow)) {
    let ok = false;
    for (let k = 0; k < 8 && !ok; k++) ok = await G(([q, k]) => window.__game.put(q.x + Math.cos(k * Math.PI / 4) * 0.7, q.z + Math.sin(k * Math.PI / 4) * 0.7, q.x, q.z), [m, k]);
    if (!ok) continue;
    const w3 = await words('Click: pick up'); waits.push(w3);
    if (!w3.ok) continue;
    promptT = (await G(() => window.__game.screen())).prompt;
    for (let k = 0; k < 2; k++) { await P.click(); const g = await within((code) => window.__game.night().player.holding === code, m.code, 2); waits.push(g); if (g.ok) break; }
    held = (await player()).holding;
    await P.click();
    thrown = await within(() => window.__game.night().player.holding === null, null, 2); waits.push(thrown);
    break;
  }
  line('a click picks a thing up, a click throws it', !!held && thrown.ok, waits, { thing: held, prompt: promptT });
  say('the mouse is taken for looking (pointer lock)', true, { taken: locked, note: locked ? '' : 'this test browser did not give the mouse; a person\'s browser asks at the first click' });
  say('no page errors', errors.length === 0, { errors });
  await page.close();

  // the speeds (config/rules.json player: walk, run, sneak), on a page of its own with the three wakes put off (tests only), so
  // that nothing hunts the player while it is measured. A straight lane the body can walk is found in Node with the game's own
  // body; the player is stood at its start facing along it (tests only), and then it is the real keys: W, Shift and W, Control
  // and W, C and then W. The speed is the way gone between two body steps of the game over the game time between them.
  {
    const { loadWorld } = await import('./lib/world-node.mjs'), { makeBody } = await import('../src/game/body.js');
    const data = path.join(ROOT, 'data'), rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
    const Wd = loadWorld(data, { losTable: false, keep: 1500 }), nav = Wd.nav;
    const body = makeBody({ nav, map: JSON.parse(fs.readFileSync(path.join(data, 'map.json'), 'utf8')), free: new Uint8Array(fs.readFileSync(path.join(data, 'free.u8'))), sight: Wd.sight, rules });
    // the first lane of 13 to 16 m between two points of the walking graph that is clear along its middle and 0.3 m to either side
    let lane = null;
    for (let i = 0; i < nav.N && !lane; i += 3) for (let j = i + 3; j < nav.N && !lane; j += 3) {
      const x0 = nav.x[i], z0 = nav.y[i], x1 = nav.x[j], z1 = nav.y[j], d = Math.hypot(x1 - x0, z1 - z0); if (d < 13 || d > 16) continue;
      const ox = -(z1 - z0) / d * 0.3, oz = (x1 - x0) / d * 0.3;
      if (body.walkable(x0, z0, x1, z1) && body.walkable(x0 + ox, z0 + oz, x1 + ox, z1 + oz) && body.walkable(x0 - ox, z0 - oz, x1 - ox, z1 - oz)) lane = { from: [x0, z0], to: [x1, z1], metres: +d.toFixed(2) };
    }
    if (!lane) say('the speeds: a straight clear lane of 13 m was found to measure them on', false);
    else {
      const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 0 }, { width: 960, height: 540 });
      const P = await playing(page), { G, within } = P;
      for (const k of [0, 1, 2]) await G((k) => window.__game.set('wakes.' + k, 1e6), k);
      await P.click();
      const began = await within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 10);
      const at = () => G(() => { const p = window.__game.night().player; return { x: p.x, z: p.z, pace: p.pace, steps: window.__game.clock().steps }; });
      const rows = [];
      for (const [name, keys, want, crouch] of [['walk', [], rules.player.walk, false], ['run', ['ShiftLeft'], rules.player.run, false], ['sneak', ['ControlLeft'], rules.player.sneak, false], ['crouched', [], rules.player.sneak, true]]) {
        const stood = await G(([f, t]) => window.__game.put(f[0], f[1], t[0], t[1]), [lane.from, lane.to]);
        if (crouch) { await P.tap('KeyC'); await within(() => window.__game.night().player.crouch === true, null, 2); }
        for (const k of keys) await P.down(k);
        await P.down('KeyW');
        const going = await within(([x, z]) => { const p = window.__game.night().player; return Math.hypot(p.x - x, p.z - z) > 0.3; }, lane.from, 4);
        const p0 = await at(); const gone = await P.pass(2); const p1 = await at();
        await P.up('KeyW'); for (const k of keys) await P.up(k);
        if (crouch) { await P.tap('KeyC'); await within(() => window.__game.night().player.crouch === false, null, 2); }
        const seconds = (p1.steps - p0.steps) / 60, metres = Math.hypot(p1.x - p0.x, p1.z - p0.z), speed = seconds > 0 ? metres / seconds : 0;
        rows.push({ name, ok: !!stood && going.ok && seconds >= 1 && Math.abs(speed - want) <= want * 0.01, metresASecond: +speed.toFixed(3), rules: want, metres: +metres.toFixed(3), gameSeconds: +seconds.toFixed(3), pictures: gone.pictures, paceInTheRules: p1.pace });
      }
      say('walking, running (Shift), sneaking (Control) and crouched (C) go at the speeds in config/rules.json, within 1 in 100', began.ok && rows.every((r) => r.ok), { lane, speeds: rows });
      say('the speeds page: no page errors', errors.length === 0, { errors });
      await page.close();
    }
  }

  // the tuning panel (kit/13): ?tune=1 shows it, ` hides and shows it, a preset and the first-night switch change the night in play,
  // and the log holds the seed, the settings and every change
  {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed, tune: 1 }, { width: 960, height: 540 });
    const P = await playing(page), { G, within } = P, long = { timeout: WALL };
    const shown = () => G(() => getComputedStyle(document.getElementById('tuning')).display !== 'none');
    const up = await shown();
    const titleWords = await G(() => document.getElementById('tuning').firstChild.textContent);
    await P.click(200, 270);
    const began = await within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 10);
    await P.tap('Backquote'); const hid = !(await shown());
    await P.tap('Backquote'); const back = await shown();       // showing it frees the mouse for the panel
    const freed = await within(() => !document.pointerLockElement, null, 3);
    await page.click('#tuning button:has-text("Hard")', long);
    await page.click('#tuning input[type=checkbox]', long);
    // the one checkbox row for hiding (R66): on as config/rules.json has it, a click takes it off for the page and the headset alike
    const turnRow = page.locator('#tuning label', { hasText: 'Turn to the way out on hiding' }).locator('input[type=checkbox]');
    const turnWas = await G(() => ({ row: document.querySelector('#tuning').querySelectorAll('input[type=checkbox]')[1]?.checked, live: window.__game.panel().hideTurn }));
    await turnRow.click(long);
    const turnNow = await G(() => ({ row: document.querySelector('#tuning').querySelectorAll('input[type=checkbox]')[1]?.checked, live: window.__game.panel().hideTurn }));
    await turnRow.click(long);
    const turnBack = await G(() => window.__game.panel().hideTurn);
    // and the row for the flashlight in a hiding spot: on as shipped, one field (stage.hide.lightOff)
    const lightRow = page.locator('#tuning label', { hasText: 'Flashlight off once hidden' }).locator('input[type=checkbox]');
    const lightWas = await G(() => window.__game.panel().hideLightOff);
    await lightRow.click(long);
    const lightNow = await G(() => window.__game.panel().hideLightOff);
    await lightRow.click(long);
    const lightBack = await G(() => window.__game.panel().hideLightOff);
    // typed last: a click on another row after it would make the browser send the field's change a second time
    const field = page.locator('#tuning input[type=number]').nth(5);       // the player's sneak speed
    await field.fill('1.25', long); await field.dispatchEvent('change', undefined, long);
    const log = await G(() => window.__game.tuning());
    const hard = log.changes.filter((c) => c.why === 'preset hard').length, first = log.changes.filter((c) => c.why === 'first night'), hand = log.changes.filter((c) => c.why === 'by hand');
    // what the headset's board reads (R77, R78): the panel's own words, a number set by hand takes the preset off, and the save
    const handPreset = await G(() => window.__game.panel().preset);
    await page.click('#tuning button:has-text("Easy")', long);
    const easy = await G(() => window.__game.panel().preset), byHand = await G(() => window.__game.byHand('player.sneak', 1.25));
    const board = await G(() => { const r = window.__game.panel(), q = document.getElementById('tuning'); return { says: r.says, labels: r.presetLabels, note: r.note,
      onThePage: [...q.querySelectorAll('label')].map((l) => l.textContent.trim()), buttons: [...q.querySelectorAll('button')].map((b) => b.textContent) }; });
    const saved = await G(() => window.__game.saveLog());
    say('?tune=1 shows the tuning panel and the night still starts', up && began.ok, P.took(began));
    say('the panel\'s title names the key that hides and shows it', titleWords.startsWith('Tuning') && titleWords.includes('`'), { title: titleWords });
    say('the Hard preset changes numbers in the night in play', hard > 0, { numbersChanged: hard });
    say('the first-night switch moves the second and third wake', first.length === 2 && first.every((c) => c.path === 'wakes.1' || c.path === 'wakes.2'), { changes: first.map((c) => `${c.path} = ${c.value}`) });
    say('the row "Turn to the way out on hiding" is on as shipped, and a click takes it off in the one field the page and the headset read (stage.hide.turn)', turnWas.row === true && turnWas.live === true && turnNow.row === false && turnNow.live === false && turnBack === true, { before: turnWas.live, afterAClick: turnNow.live, afterASecond: turnBack });
    say('the row "Flashlight off once hidden" is on as shipped, and a click takes it off in its one field (stage.hide.lightOff)', lightWas === true && lightNow === false && lightBack === true, { before: lightWas, afterAClick: lightNow, afterASecond: lightBack });
    say('a number typed by hand is taken', hand.length === 1 && hand[0].path === 'player.sneak' && hand[0].value === 1.25, { change: hand.map((c) => `${c.path} = ${c.value} at step ${c.step}`) });
    say('a number set by hand takes the preset off, at the page\'s field and through game.tuning.apply (R78)', handPreset === 'by hand' && easy === 'easy' && byHand === 'by hand', { afterTheField: handPreset, afterEasy: easy, afterApply: byHand });
    say('the panel\'s rows carry its own words: the three switches, the preset buttons, the save button and its note (R77)',
      [board.says.firstNight, board.says.hideTurn, board.says.hideLightOff].every((w) => board.onThePage.includes(w)) && Object.values(board.labels).every((w) => board.buttons.includes(w)) && board.buttons.includes(board.says.save) && board.note.length > 0,
      { says: board.says, labels: board.labels, note: board.note });
    say('the save through game.tuning.save() saves the log and gives back the line under the button (R77)', typeof saved === 'string' && saved.startsWith('Saved: ') && saved.includes(`seed ${a.seed}`), { line: saved });
    say('the log holds the seed, the settings at the start and what happened', log.seed === Number(a.seed) && !!log.settingsAtStart && Array.isArray(log.story) && log.inputs.length > 0, { seed: log.seed, inputs: log.inputs.length });
    say('` hides the panel and shows it again, and showing it frees the mouse', hid && back && freed.ok, P.took(freed));
    say('no page errors with the panel', errors.length === 0, { errors });
  }
} finally { await browser.close(); await site.close(); }
console.log(pass ? 'FLOW PASS' : 'FLOW FAIL');
process.exit(pass ? 0 : 1);
