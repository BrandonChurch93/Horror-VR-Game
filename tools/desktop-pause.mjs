// node tools/desktop-pause.mjs — real browser input from a fresh clock-in.
// With --preview, supply a private preview URL on stdin. Never log it.
import assert from 'node:assert/strict';
import { createInterface } from 'node:readline';
import { mkdirSync } from 'node:fs';
import { launch, serve } from './lib/harness.mjs';

const preview = process.argv.includes('--preview'), folder = 'out/work/desktop-pause';
const server = preview ? null : await serve();
const input = preview && createInterface({ input: process.stdin, terminal: false });
const url = preview ? await new Promise(ok => input.once('line', ok)) : server.url;
if (input) { input.close(); process.stdin.unref?.(); }
mkdirSync(folder, { recursive: true });
const browser = await launch();
const issues = [];
const page = await browser.newPage({ viewport: { width: 1040, height: 585 }, deviceScaleFactor: 1 });
page.setDefaultTimeout(100000);
page.on('pageerror', e => issues.push(e.name));
page.on('console', m => { if (m.type() === 'error') issues.push('browser error'); });
page.on('response', r => { if (r.status() >= 400) issues.push(r.status()); });
const state = () => page.evaluate(() => {
  const g = __game, s = g.screen(), n = g.night(), c = g.clock(), a = __sound.facts();
  const dialog = document.querySelector('#shift-pause'), view = document.querySelector('#view');
  return { phase: s.phase, build: g.info().commit, mouse: g.mouse(), pause: s.pause,
    still: !!dialog?.querySelector('.museum-still'), buffer: [view.width, view.height],
    size: g.info().format, fit: getComputedStyle(view).objectFit,
    cues: [...document.querySelectorAll('.play-cue')].map(e => getComputedStyle(e).visibility),
    visible: !!dialog?.matches(':modal'), focus: !!dialog?.contains(document.activeElement),
    same: !window.render_game_to_text || JSON.stringify(s.pause) === JSON.stringify(JSON.parse(render_game_to_text()).pause),
    paused: c.paused, frames: c.pictures, audio: a.context, level: a.level, gain: a.masterGain, camera: s.tabletWords?.camera,
    stable: { step: c.steps, time: n.t, night: s.night, seed: n.seed, guard: n.player, look: g.look(),
      hunters: n.creatures, jobs: n.faults, audioSteps: a.steps } };
});
const shot = tag => page.screenshot({ path: folder + '/' + (preview ? 'preview' : 'normal') + '-' + tag + '.jpg', quality: 93 });
const wait = (fn, arg) => page.waitForFunction(fn, arg);
const press = key => page.keyboard.press(key);
const waitOnPause = async () => {
  await wait(() => __game.clock().paused && __sound.facts().context === 'suspended');
  const before = await state();
  assert(before.visible && before.focus && !before.mouse.locked && before.pause.state === 'desktop' && before.same);
  assert(!before.still);
  assert.deepEqual(before.cues, ['hidden', 'hidden', 'hidden']);
  await wait(n => __game.clock().pictures > n + 5, before.frames);
  const after = await state();
  assert.deepEqual(after.stable, before.stable);
  // setViewportSize can return before the browser delivers resize.
  // Check the fit once it has drawn, and keep the original buffer.
  const { width, height } = page.viewportSize();
  assert.equal(after.fit, width * after.size.height === height * after.size.width ? 'fill' : 'cover');
  assert.deepEqual(after.buffer, before.buffer);
  return after;
};
const resume = async paused => {
  await wait(n => !__game.clock().paused && __game.clock().steps > n + 32 &&
    __sound.facts().context === 'running', paused.stable.step);
  const s = await state();
  assert(!s.pause && !s.visible && s.same);
  assert.equal(s.fit, 'fill');
  assert.deepEqual(s.cues, ['visible', 'visible', 'visible']);
  assert.deepEqual(s.size, page.viewportSize());
  assert.equal(s.stable.night, paused.stable.night);
  assert.equal(s.stable.seed, paused.stable.seed);
  return s;
};
let at = 'load';
try {
  const entry = new URL(url);
  entry.searchParams.set('pace', '1');
  await page.goto(entry.href, { waitUntil: 'domcontentloaded' });
  await wait(() => window.__game?.screen()?.starts?.key && !document.querySelector('#opening'));
  await press('p');
  const title = await state();
  assert(!title.paused && title.phase === 'title');
  assert(await page.locator('#night-title .museum-still').isVisible());
  await page.locator('#controls-line').click();
  assert.match(await page.locator('#controls-list').innerText(), /P: pause or resume/);
  await press('Escape');
  at = 'clock in';
  await page.locator('#play-desktop').click();
  await wait(() => __game.night().step > 1 && (__game.mouse().locked || __game.mouse().free));
  const first = await state();
  assert.equal(first.stable.guard.room, 'office');
  assert.equal(first.stable.night, 1);
  assert.equal(first.stable.seed, 1912);
  if (preview) assert(first.mouse.free && !first.mouse.can);
  // Refusal of a lock must still leave drag controls available.
  if (first.mouse.locked) {
    at = 'browser released mouse';
    await page.evaluate(() => document.exitPointerLock());
    const paused = await waitOnPause();
    await page.locator('#resume-desktop').click();
    const next = await resume(paused);
    assert(next.mouse.locked || next.mouse.free);
  }
  at = 'camera';
  await press('2');
  await wait(() => __game.screen().tablet && __game.screen().tabletWords?.camera === 2 && __game.night().player.tablet);
  await press('f');
  await press('c');
  await wait(() => !__game.night().player.flashlight && __game.night().player.crouch);
  at = 'pause';
  await page.keyboard.down('w');
  await press('p');
  const paused = await waitOnPause();
  assert.equal(paused.pause.room, 'Security office');
  assert.equal(paused.camera, 2);
  assert.equal(paused.pause.fixed, 0);
  // Outside the menu the same tablet pixels should still be on screen
  // when we come back from Controls and a portrait resize.
  const scene = () => page.screenshot({ clip: { x: 610, y: 190, width: 405, height: 184 } });
  const frozenScene = await scene();
  // Both slow and idle frames can resize an adaptive buffer and erase
  // it. Neither can drive resolution changes with the menu up.
  const pace = await page.evaluate(() => [__play.pace(), __play.paceFeed(80, 600), __play.paceFeed(4, 2400)]);
  assert(pace[0].on);
  assert.deepEqual(pace[1], pace[0]);
  assert.deepEqual(pace[2], pace[0]);
  assert(frozenScene.equals(await scene()), 'Pacing erased the paused view');
  at = 'adjust volume at the paused camera';
  const meter = page.locator('#pause-volume > span');
  const quieter = page.getByRole('button', { name: 'Volume: quieter' });
  const louder = page.getByRole('button', { name: 'Volume: louder' });
  assert.equal(paused.pause.volume, 1);
  assert(await louder.isDisabled());
  await quieter.click();
  for (let n = 0; n < 10; n++) await press('Enter');
  assert(await quieter.isDisabled() && await quieter.evaluate(b => document.activeElement === b));
  assert.equal(await meter.textContent(), 'Volume: Muted');
  const silent = await state();
  assert(silent.same && silent.level === 0 && silent.pause.volume === 0 && silent.audio === 'suspended');
  assert.deepEqual(silent.stable, paused.stable);
  await louder.click();
  await press('Space');
  const quieterShift = await state();
  assert.equal(await meter.textContent(), 'Volume: 2 of 10');
  assert(quieterShift.same && quieterShift.pause.volume === .2 && quieterShift.level === .2 * first.level);
  assert.deepEqual(quieterShift.stable, paused.stable);
  await shot('pause');
  await press('r');
  await press('Escape');
  await page.locator('#shift-pause .controls').click();
  const list = page.locator('#pause-controls');
  assert.match(await list.innerText(), /Tab: tablet/);
  if (preview) assert.match(await list.innerText(), /Drag with the left mouse button/);
  await shot('keys');
  at = 'narrow help';
  await page.setViewportSize({ width: 375, height: 667 });
  await list.scrollIntoViewIfNeeded();
  assert(await page.locator('#shift-pause').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
  const narrow = await waitOnPause();
  assert.deepEqual(narrow.buffer, paused.buffer);
  assert.deepEqual(narrow.stable, paused.stable);
  await shot('narrow');
  await press('Escape');
  assert(!(await list.isVisible()));
  await louder.click();
  assert.equal(await meter.textContent(), 'Volume: 3 of 10');
  assert(await page.locator('#pause-volume').evaluate(row => [...row.querySelectorAll('button, span')]
    .every(el => el.getBoundingClientRect().left >= 0 && el.getBoundingClientRect().right <= innerWidth)));
  await page.setViewportSize({ width: 1040, height: 585 });
  assert.deepEqual((await waitOnPause()).stable, paused.stable);
  assert(frozenScene.equals(await scene()), 'Paused camera changed through resize');
  at = 'resume with movement still down';
  await press('p');
  const back = await resume(paused);
  await page.keyboard.up('w');
  for (const key of ['x', 'z', 'cam', 'crouch', 'flashlight', 'tablet']) {
    assert.equal(back.stable.guard[key], paused.stable.guard[key], key);
  }
  assert.equal(back.camera, 2);
  assert.equal(back.level, .3 * first.level);
  assert(first.gain > 0 && Math.abs(back.gain - .3 * first.gain) < 1e-6);
  await shot('camera');
  at = 'new input';
  await press('Tab');
  await press('c');
  await press('f');
  await wait(() => !__game.screen().tablet && !__game.night().player.tablet &&
    !__game.night().player.crouch && __game.night().player.flashlight);
  await page.keyboard.down('d');
  await wait(z => Math.abs(__game.night().player.z - z) > .15, back.stable.guard.z);
  await page.keyboard.up('d');
  await press('Escape');
  // Once browser activation has been consumed, a native close request
  // can bypass a dialog's cancel listener. Resume must still be visible.
  await press('Escape');
  await press('Escape');
  const esc = await waitOnPause();
  assert.equal(esc.pause.volume, .3);
  await page.setViewportSize({ width: 880, height: 495 });
  assert.deepEqual((await waitOnPause()).buffer, esc.buffer);
  await page.locator('#resume-desktop').click();
  const final = await resume(esc);
  assert.notDeepEqual(final.buffer, esc.buffer);
  assert.equal(final.stable.guard.room, 'office');
  assert.deepEqual(issues, []);
  console.log(JSON.stringify({ build: first.build, mouse: first.mouse, phase: final.phase,
    paused: paused.pause, camera: back.camera, restored: back.stable.guard, audio: [paused.audio, back.audio],
    levels: [first.level, silent.level, quieterShift.level, back.level, final.level],
    gains: [first.gain, back.gain, final.gain], buffers: [paused.buffer, narrow.buffer, final.buffer],
    steps: [paused.stable.step, back.stable.step, esc.stable.step, final.stable.step], issues }));
} catch (e) {
  console.error(at, e.name, e.message.replace(/https?:\/\/\S+/g, '[address]').slice(0, 600),
    await state().catch(() => null), issues);
  process.exitCode = 1;
} finally {
  await browser.close();
  await server?.close();
}
