// npm run sound:check
// The check of the sound that needs no ears. Opens a blank page of the dev server in the test browser, feeds scripted
// steps (tools/sound-cases.js, written to the table of src/game/SOUNDS.md) through the real sound core into an
// OfflineAudioContext, and measures what a listener would get. Prints PASS or FAIL per line; writes out/sound-check.json.
//   --only music,sides   run some parts only (the parts of tools/sound-cases.js, and `live` and `night`)
//   --seed 16 --skill careless --slow 4   the night of the last part: which one the scripted player plays, and how many times slower
//                                          the page's processor is made (--speed 30: many body steps a picture instead)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { N } from '../src/audio/numbers.js';

const a = args({}), only = typeof a.only === 'string' ? a.only.split(',') : null;
const site = await serve(), browser = await launch();
const errors = [], results = {}, lines = [];
async function open(query = '', before = null) {
  const page = await browser.newPage();
  if (before) await page.addInitScript(before);
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.route(site.url + '__sound**', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Horror VR Game: sound check</title>' }));
  await page.goto(site.url + '__sound' + query);
  return page;
}
const say = (l) => { lines.push(l); console.log(`${l.ok ? 'PASS' : 'FAIL'}  ${l.name}\n      ${l.detail}`); };
const part = (page, name, arg) => page.evaluate(async ([n, x]) => (await import('/tools/sound-cases.js')).run(n, x), [name, arg]);

let page = await open();
try {
  const names = await page.evaluate(async () => Object.keys((await import('/tools/sound-cases.js')).PARTS));
  for (const name of names) {
    if (only && !only.includes(name)) continue;
    let out;
    try { out = await part(page, name); } catch (e) { out = { lines: [{ ok: false, name: `the part "${name}" ran`, detail: String(e).slice(0, 600) }] }; }
    results[name] = out;
    for (const l of out.lines) say(l);
    if (name === 'same' && out.hash) {
      // once more in a page that has never made a sound
      const other = await open(), again = await part(other, 'same', true); await other.close();
      results.sameFreshPage = again;
      say({ ok: again.hash === out.hash && again.pile === out.pile, name: 'and again in a fresh page', detail: `${again.hash.slice(0, 16)}; the pile-up ${again.pile.slice(0, 16)}` });
    }
  }
} finally { await page.close().catch(() => {}); }
// ---- live: the way in (src/audio/index.js) with a stand-in for the game, in a page of its own for each case
// The page counts every AudioContext that is made, and listens at the context's own way out.
const SETUP = `
  window.__made = 0;
  const AC = window.AudioContext;
  const force = new URLSearchParams(location.search).get('rate');      // ?rate=44100: a browser that will not give the rate asked for
  window.AudioContext = class extends AC { constructor(o = {}) { super(force ? { ...o, sampleRate: Number(force) } : o); window.__made++; window.__ctx = this; } };
  const join = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (to, ...rest) {
    if (to === this.context.destination && this.context instanceof AC) { const an = (this.context.__ear ??= this.context.createAnalyser()); an.fftSize = 2048; join.call(this, an); this.context.__out = this; }
    return join.call(this, to, ...rest);
  };
  // and a meter on the sound's own thread, which misses nothing however slowly the page draws: the highest sample of every
  // tenth of a second, with the context's time
  window.__meter = { top: 0, heard: 0, blocks: 0, list: [] };
  const METER = 'registerProcessor("meter", class extends AudioWorkletProcessor { constructor() { super(); this.p = 0; this.n = 0; } process(i) { for (const c of i[0] ?? []) for (let k = 0; k < c.length; k++) { const v = c[k] < 0 ? -c[k] : c[k]; if (v > this.p) this.p = v; } if (++this.n >= 38) { this.port.postMessage([currentTime, this.p]); this.p = 0; this.n = 0; } return true; } });';
  window.__meterOn = async () => {
    const c = window.__ctx; if (!c || !c.__out || c.__metered) return !!(c && c.__metered);
    c.__metered = true;
    await c.audioWorklet.addModule(URL.createObjectURL(new Blob([METER], { type: 'text/javascript' })));
    const m = new AudioWorkletNode(c, 'meter', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 2, channelCountMode: 'explicit' }), z = c.createGain(); z.gain.value = 0;
    join.call(c.__out, m); join.call(m, z); join.call(z, c.destination);
    m.port.onmessage = (e) => { const M = window.__meter, [t, v] = e.data; M.blocks++; if (v > 1e-4) M.heard++; if (v > M.top) M.top = v; M.list.push([+t.toFixed(2), v]); };
    return true;
  };
  window.__peak = () => { const an = window.__ctx && window.__ctx.__ear; if (!an) return 0; const x = new Float32Array(an.fftSize); an.getFloatTimeDomainData(x); let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); return p; };
`;
const ATTACH = async () => {
  const { attachSound } = await import('/src/audio/index.js');
  const game = { phase: 'night', fn: null, onSounds(fn) { this.fn = fn; }, ...(window.__withScreen ? { onScreen(fn) { window.__screen = fn; fn('title'); } } : {}), state: () => ({ phase: 'night', player: { flashlight: true, tablet: false }, lit: ['hall'], effects: {} }) };
  const session = { body: { state: { x: 30, z: 21.5, yaw: 0 } } };
  const t0 = performance.now();
  const sound = attachSound(game);
  window.__live = { game, session, sound, t0 };
  // one rules step as the game would give it: the Statue 6 m off with its music, the player walking, a fault near
  window.__step = () => game.fn && game.fn([{ what: 'music', near: [{ who: 'statue', far: 6, within: 16 }] }, { what: 'creature', who: 'statue', mode: 'hunt', still: false, x: 34, z: 17, far: 6 },
    { what: 'steps', pace: 'walk', x: 30, z: 21.5, wet: false }, { what: 'fault', job: 'J4', x: 27, z: 20 }], [], session);
  return { on: sound.on, why: sound.facts().why ?? null, made: window.__made };
};
async function live() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), out = {};
  for (const [name, query] of [['off', '?sound=0'], ['capture', '?mode=capture']]) {
    const p = await open(query, SETUP); const r = await p.evaluate(ATTACH);
    await p.keyboard.press('KeyW'); await p.mouse.click(200, 200);
    for (let i = 0; i < 4; i++) await p.evaluate(() => window.__step());
    out[name] = { ...r, madeAfterKeyAndSteps: await p.evaluate(() => window.__made) }; await p.close();
  }
  say({ ok: !out.off.on && !out.capture.on && out.off.madeAfterKeyAndSteps === 0 && out.capture.madeAfterKeyAndSteps === 0, name: 'live: with ?sound=0 and in capture mode nothing is made at all',
    detail: `?sound=0: off ("${out.off.why}"), ${out.off.madeAfterKeyAndSteps} sound contexts made after a key, a click and 4 steps; ?mode=capture: off ("${out.capture.why}"), ${out.capture.madeAfterKeyAndSteps} made` });

  const p = await open('', SETUP); const first = await p.evaluate(ATTACH);
  for (let i = 0; i < 4; i++) { await p.evaluate(() => window.__step()); await wait(250); }
  const before = await p.evaluate(() => ({ made: window.__made, facts: window.__live.sound.facts() }));
  await p.waitForFunction(() => window.__live.sound.facts().made, null, { timeout: 60000 });
  const built = await p.evaluate(() => Math.round(performance.now() - window.__live.t0));
  await p.keyboard.press('KeyW');
  await p.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 }).catch(() => {});
  const levels = [];
  for (let i = 0; i < 16; i++) { await p.evaluate(() => window.__step()); await wait(250); if (i >= 4) levels.push(await p.evaluate(() => window.__peak())); }
  const during = await p.evaluate(() => { window.__step(); return { made: window.__made, facts: window.__live.sound.facts(), state: window.__ctx.state }; });
  // a late picture: no step for 3 s of the clock on the wall, the game still in its night. Nothing may be let go.
  await p.evaluate(() => { window.__pics = 0; const f = () => { window.__pics++; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const lateLevels = [];
  for (let i = 0; i < 6; i++) { await wait(500); lateLevels.push(await p.evaluate(() => window.__peak())); }
  const late = await p.evaluate(() => ({ facts: window.__live.sound.facts(), pics: window.__pics }));
  // then the steps of a late picture, four in a bunch
  const bunch = await p.evaluate(() => { for (let i = 0; i < 4; i++) window.__step(); const f = window.__live.sound.facts(); return { ahead: f.ahead, loops: f.loops.length, started: f.played['music.statue.0'] }; });
  await wait(1000);
  // the game draws and does not step: after N.live.pictures pictures the loops go
  await p.evaluate(() => { window.__pics = 0; });
  await p.waitForFunction(() => window.__live.sound.facts().letGo.pictures > 0, null, { timeout: 120000 });
  const drawn = await p.evaluate(() => ({ pics: window.__pics, facts: window.__live.sound.facts() }));
  // the steps come back
  for (let i = 0; i < 4; i++) { await p.evaluate(() => window.__step()); await wait(250); }
  const back1 = await p.evaluate(() => window.__live.sound.facts().loops.length);
  // the VR code says the headset is off, and then on again: rest(true), rest(false)
  const rested = await p.evaluate(async () => {
    const s = window.__live.sound, nap = (ms) => new Promise((r) => setTimeout(r, ms));
    s.rest(true); await nap(300); window.__step();
    const a = { state: window.__ctx.state, loops: s.facts().loops.length, let: s.facts().letGo.rest, steps: s.facts().steps };
    s.rest(false); await nap(300);
    return { ...a, back: window.__ctx.state };
  });
  // the steps come back again, and then the game leaves the night
  for (let i = 0; i < 4; i++) { await p.evaluate(() => window.__step()); await wait(250); }
  const back = await p.evaluate(() => { const f = window.__live.sound.facts(); window.__live.game.phase = 'caught'; window.__left = window.__ctx.currentTime; return f; });
  await p.waitForFunction(() => !window.__live.sound.facts().loops.length && window.__peak() < 1e-3, null, { timeout: 60000 });
  const after = await p.evaluate(() => ({ facts: window.__live.sound.facts(), peak: window.__peak(), took: window.__ctx.currentTime - window.__left }));
  await p.evaluate(() => window.__live.sound.stop());
  const closed = await p.evaluate(() => window.__ctx.state);
  await p.close();
  out.live = { first, before, built, during, levels, late, bunch, drawn, rested, after, closed };
  say({ ok: first.on && before.made === 0 && before.facts.context === 'not started', name: 'live: no sound and no sound context before the player\'s first key or click',
    detail: `attached and given 4 steps with no key pressed: ${before.made} contexts made, state "${before.facts.context}"; all the stand-ins were made ${built} ms after attaching` });
  const loud = Math.max(...levels), quiet = Math.min(...levels);
  say({ ok: during.made === 1 && during.state === 'running' && during.facts.loops.includes('music statue 0') && during.facts.loops.includes('fault J4') && during.facts.loops.includes('hum hall') && during.facts.groups.includes('creature statue') && !during.facts.missing.length && !during.facts.unknown.length && quiet > 1e-4,
    name: 'live: after one key the same lists sound, through the same core',
    detail: `1 context, "${during.state}" at ${during.facts.rate} Hz; after 17 steps: ${during.facts.loops.length} loops held (${during.facts.loops.join(', ')}), ${during.facts.dropped} dropped, ${during.facts.missing.length} cues missing; highest sample at the way out between ${quiet.toFixed(3)} and ${loud.toFixed(3)} in 12 looks` });
  const n0 = during.facts.loops.length, lateLow = Math.min(...lateLevels), none = (g) => !g.state && !g.pictures && !g.hidden;
  say({ ok: late.facts.loops.length === n0 && late.facts.groups.length === during.facts.groups.length && none(late.facts.letGo) && lateLow > 1e-3 && late.facts.played['music.statue.0'] === 1,
    name: 'live: a late picture lets nothing go',
    detail: `3 s of the clock on the wall with no step (${late.pics} pictures drawn), the game still in its night: ${late.facts.loops.length} of ${n0} loops still held, ${late.facts.groups.length} creature sounding, the loops were let go ${late.facts.letGo.state + late.facts.letGo.pictures + late.facts.letGo.hidden} times, the Statue's music was started ${late.facts.played['music.statue.0']} time; highest sample at the way out at least ${lateLow.toFixed(3)} in 6 looks` });
  say({ ok: Math.abs(bunch.ahead - 0.78) < 0.06 && bunch.loops === n0 && bunch.started === 1, name: 'live: the steps a late picture brings in a bunch are played a step apart, in order',
    detail: `4 steps given at once: the last is played ${bunch.ahead.toFixed(2)} s after now (3 steps of 0.25 s and the lead of ${N.live.lead} s); ${bunch.loops} loops held, none started again` });
  say({ ok: drawn.facts.letGo.pictures === 1 && drawn.facts.loops.length === 0 && drawn.pics >= N.live.pictures - 70 && back1 === n0, name: 'live: a game that draws and does not step has stopped: its loops are let go, and come back with its steps',
    detail: `still in its night and no step: let go after ${drawn.pics} pictures counted by the page (${N.live.pictures} is the number; a picture that is late does not count twice); 4 steps later ${back1} loops are held again` });
  say({ ok: rested.state === 'suspended' && rested.loops === 0 && rested.let === 1 && rested.back === 'running' && back.loops.length === n0, name: 'live: rest(true) from the VR code (the headset is off) lets every loop go and stops the sound; rest(false) brings it back',
    detail: `after rest(true): the context is \"${rested.state}\", ${rested.loops} loops, a step given then is not played; after rest(false): \"${rested.back}\", and 4 steps later ${back.loops.length} loops are held again` });
  say({ ok: after.facts.loops.length === 0 && after.facts.groups.length === 0 && after.peak < 2e-3 && after.facts.letGo.state === 1 && closed === 'closed', name: 'live: when the game leaves the night every loop is let go',
    detail: `the game's phase turned to \"caught\" with no scream in the list: ${after.facts.loops.length} loops, ${after.facts.groups.length} creatures sounding, the way out below 0.001 within ${after.took.toFixed(2)} s of the sound's own clock; after stop() the context is \"${closed}\"` });
  {
    const q = await open('?rate=44100', SETUP); await q.evaluate(ATTACH); await q.keyboard.press('KeyW');
    await q.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 }).catch(() => {});
    let top = 0; for (let i = 0; i < 8; i++) { await q.evaluate(() => window.__step()); await wait(250); top = Math.max(top, await q.evaluate(() => window.__peak())); }
    out.otherRate = { ...(await q.evaluate(() => ({ rate: window.__ctx.sampleRate, facts: window.__live.sound.facts() }))), top }; await q.close();
    say({ ok: out.otherRate.rate === 44100 && top > 1e-3 && !out.otherRate.facts.missing.length, name: 'live: a browser that gives another rate than the one asked for still sounds',
      detail: `a context forced to ${out.otherRate.rate} Hz: ${out.otherRate.facts.loops.length} loops held after 8 steps, highest sample at the way out ${top.toFixed(3)}` });
  }
  // a page whose time all goes into drawing: no picture's callback and no timer comes between the steps (what the VR
  // builder MEASURED in the emulated headset, R49). The ear must still turn with each step of a bunch.
  {
    const q = await open('', SETUP);
    await q.evaluate(() => { window.requestAnimationFrame = () => 0; window.setInterval = () => 0; });
    await q.evaluate(ATTACH);
    await q.keyboard.press('KeyW');
    await q.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 60000 }).catch(() => {});
    const r = await q.evaluate(() => {
      const s = window.__live.sound, b = window.__live.session.body.state, yaws = [], f0 = s.facts();
      for (let i = 0; i < 4; i++) { b.yaw = -Math.PI / 2 + Math.PI * (i + 1) / 4; b.x = 30 + 0.5 * (i + 1); window.__step(); yaws.push(+s.facts().ear.yaw.toFixed(3)); }
      const f = s.facts();
      return { ready: s.ready(), yaws, body: { x: b.x, yaw: +b.yaw.toFixed(3) }, ear: f.ear, steps: f.steps - f0.steps, earSteps: f.earSteps - (f0.earSteps ?? 0), earMoves: f.earMoves, ahead: f.ahead };
    });
    await q.close();
    out.slow = r;
    say({ ok: r.ready && r.steps === 4 && r.earSteps === 4 && r.earMoves === 0 && Math.abs(r.ear.yaw - r.body.yaw) < 1e-3 && r.ear.x === r.body.x && r.yaws.every((v, i) => i === 0 || v > r.yaws[i - 1]),
      name: 'live: on a page with no picture and no timer between its steps, each step of the game still moves the ear',
      detail: `the page's picture callback and its timer taken away; 4 steps in a bunch, the body turned 45 degrees and moved 0.5 m before each: the ear was moved by a step ${r.earSteps} times (\`earSteps\`) and by a picture or the timer ${r.earMoves} times (\`earMoves\`); its yaw after each step ${r.yaws.join(', ')} radians; at the end it is at x ${r.ear.x}, yaw ${(+r.ear.yaw).toFixed(3)}, the body at x ${r.body.x}, yaw ${r.body.yaw}; the last step is played ${r.ahead.toFixed(2)} s after now` });
  }
  // the title's music: off as shipped; with N.title.on it plays while the game shows its title and goes with the night's first step.
  // `how`: 'phase' (a game that only has `phase`) or 'screen' (a game with `onScreen`, which calls back at each change and once at the start)
  {
    const run = async (on, how) => {
      const q = await open('', SETUP);
      if (on) await q.evaluate(async () => { (await import('/src/audio/numbers.js')).N.title.on = true; });
      await q.evaluate((h) => { window.__withScreen = h === 'screen'; }, how);
      await q.evaluate(ATTACH);
      await q.evaluate(() => { window.__live.game.phase = 'title'; });
      await q.keyboard.press('KeyW');
      await q.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 60000 }).catch(() => {});
      const has = () => window.__live.sound.facts().loops.includes('title');
      if (on) { await q.waitForFunction(has, null, { timeout: 20000 }).catch(() => {}); await q.waitForFunction(() => window.__peak() > 1e-3, null, { timeout: 20000 }).catch(() => {}); }
      else await q.waitForFunction(() => window.__ctx.currentTime > 1, null, { timeout: 20000 }).catch(() => {});
      const at = await q.evaluate(() => ({ loops: window.__live.sound.facts().loops, peak: window.__peak(), played: window.__live.sound.facts().played['music.title'] ?? 0 }));
      await q.evaluate(() => { window.__live.game.phase = 'night'; window.__screen?.('night'); window.__step(); });
      await q.waitForFunction(() => { const l = window.__live.sound.facts().loops; return l.length > 0 && !l.includes('title'); }, null, { timeout: 20000 }).catch(() => {});
      const night = await q.evaluate(() => ({ loops: window.__live.sound.facts().loops, played: window.__live.sound.facts().played['music.title'] ?? 0 }));
      await q.close();
      return { at, night };
    };
    const shipped = await run(false, 'screen'), byPhase = await run(true, 'phase'), byScreen = await run(true, 'screen');
    out.title = { shipped, byPhase, byScreen };
    const good = (r) => r.at.loops.join() === 'title' && r.at.peak > 1e-3 && r.at.played === 1 && r.night.loops.length > 0 && !r.night.loops.includes('title') && r.night.played === 1;
    say({ ok: shipped.at.loops.length === 0 && shipped.at.played === 0 && good(byPhase) && good(byScreen),
      name: 'live: the title\'s music is ready and off; switched on, it plays at the title and goes with the night\'s first step',
      detail: `as shipped (N.title.on false), the game at its title, a key pressed: ${shipped.at.loops.length} loops, the title's music started ${shipped.at.played} times; with it true, told by \`game.onScreen\`: loops held at the title: ${byScreen.at.loops.join(', ') || 'none'}, highest sample at the way out ${byScreen.at.peak.toFixed(3)}; after the night's first step: ${byScreen.night.loops.length} loops held, the title's among them: ${byScreen.night.loops.includes('title') ? 'yes' : 'no'}; in a game with only \`game.phase\`: ${byPhase.at.loops.join(', ') || 'none'} at the title, ${byPhase.night.loops.length} loops after, the title's among them: ${byPhase.night.loops.includes('title') ? 'yes' : 'no'}` });
  }
  results.live = out;
}

// ---- night: a whole night of the real game (?mode=bot), with the hook of src/main.js. Everything here waits on steps of
// the game and never on seconds: a slow machine falls behind the clock on the wall, and the check must not mind.
// The night is played as a person plays it (speed 1: the game is fed the real time between two pictures, at most a second
// of it), with the page slowed (`--slow 4`: the test browser's processor four times slower), so that pictures come late
// and bring their steps in bunches. A late picture must let no loop go: each loop is started as often as the lists
// begin it and no more, and there is no hole at the way out. (`--speed 30` plays the night at many steps a picture instead.)
// The night played when none is named is the careless scripted player's seed 16: 151 s of the night at cafca0d (125 s when it
// was picked), with the first hour's
// chime, two hides and a getting out (cloth), a hunt and the Statue's catch, so that the hour and cloth go through the
// real game too. MEASURED Dec 11, 2026 over seeds 1 to 40 of the three scripted players in Node: it is the shortest night
// that gives both. If the rules change that night, this part says so and another night must be picked.
// Two more nights follow it when none is named, so that all three creatures' music, sting, sounds and scream have started
// in the browser at the commit being checked: the shortest nights of those 120 (MEASURED in Node, Dec 11, 2026, at
// cafca0d) that end in a catch by the Lamplighter (careless, seed 14) and by the Listener (careless, seed 19). Each gives
// one line. If the rules change who catches the guard in one of them, its line says so and another night must be picked.
const OTHERS = [{ who: 'lamp', seed: 14, skill: 'careless' }, { who: 'listener', seed: 19, skill: 'careless' }];
const WHO = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };
async function night(o = {}) {
  const usual = !o.who && a.seed === undefined && a.skill === undefined, seed = o.seed ?? (Number(a.seed) || 16), skill = o.skill ?? (typeof a.skill === 'string' ? a.skill : 'careless'), speed = Number(a.speed) || 1, slow = Number(a.slow) || 4;
  const long = { timeout: 20 * 60000 };
  const ctx = await browser.newContext({ viewport: { width: 480, height: 270 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(SETUP);
  const p = await ctx.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  // speed 1 until the key is pressed, so that the night is still young when the sound comes on
  await p.goto(site.url + '?' + new URLSearchParams({ mode: 'bot', bot: skill, seed, speed: 1, tune: 0 }), { waitUntil: 'load' });
  await p.waitForFunction(() => window.__game && window.__sound, null, long);
  await p.evaluate(() => window.__game.ready);
  // listen beside the sound: every list the game gives, and what the sound had going after each
  await p.evaluate(() => {
    const T = window.__tally = { whats: {}, steps: 0, musicSteps: 0, loopsMost: 0, groupsMost: 0, screamAt: null, firstAt: null, aheadMost: 0, runs: {}, on: new Set(), letGo: null, bunches: {}, lastPic: -1, inPic: 0 };
    window.__pic = 0; window.__gaps = []; let last = 0;
    const draw = (ms) => { window.__pic++; if (window.__timing && window.__game.screen().phase === 'night') { if (last) window.__gaps.push(ms - last); last = ms; } requestAnimationFrame(draw); };
    requestAnimationFrame(draw);
    window.__game.onSounds((sounds) => {
      const f = window.__sound.facts(); if (f.context !== 'running') return;       // (the sound's own listener was there first: this step is already played)
      T.steps++;
      const at = +(window.__ctx.currentTime + f.ahead).toFixed(3), asked = new Set();    // when this step sounds
      T.firstAt ??= at; T.aheadMost = Math.max(T.aheadMost, f.ahead); T.letGo = f.letGo;
      if (window.__pic !== T.lastPic) { if (T.inPic) T.bunches[T.inPic] = (T.bunches[T.inPic] ?? 0) + 1; T.lastPic = window.__pic; T.inPic = 0; }
      T.inPic++;
      for (const s of sounds) {
        T.whats[s.what] = (T.whats[s.what] ?? 0) + 1; if (s.what === 'scream') T.screamAt = at;
        if (s.what === 'music') for (const m of s.near) asked.add('music.' + m.who + '.0');
        if (s.what === 'fault') asked.add('fault.' + s.job);
      }
      for (const k of asked) if (!T.on.has(k)) T.runs[k] = (T.runs[k] ?? 0) + 1;      // a loop the lists begin (again)
      T.on = asked;
      if (sounds.some((s) => s.what === 'music' && s.near.length)) T.musicSteps++;
      T.loopsMost = Math.max(T.loopsMost, f.loops.length); T.groupsMost = Math.max(T.groupsMost, f.groups.length);
    });
  });
  await p.waitForFunction(() => window.__game.night().step >= 2, null, long);
  const before = await p.evaluate(() => ({ made: window.__made, facts: window.__sound.facts(), step: window.__game.night().step }));
  await p.waitForFunction(() => window.__sound.facts().made, null, long);
  await p.keyboard.press('ShiftRight');                       // the player's first key: one the game does not use
  await p.waitForFunction(() => window.__sound.ready(), null, long);
  await p.evaluate(() => window.__meterOn());
  const from = await p.evaluate(() => { window.__timing = true; return window.__game.night().step; });
  if (slow > 1) await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: slow });
  if (speed > 1) await p.evaluate((k) => window.__game.speed(k), speed);
  await p.waitForFunction(() => window.__game.screen().phase !== 'night', null, long);
  const end = await p.evaluate(() => { const T = window.__tally; if (T.inPic) T.bunches[T.inPic] = (T.bunches[T.inPic] ?? 0) + 1; return { phase: window.__game.screen().phase, nights: window.__game.screen().nights, facts: window.__sound.facts(), tally: { ...T, on: [...T.on] }, doors: window.__game.night()?.doors ?? null, gaps: window.__gaps, made: window.__made, state: window.__ctx.state }; });
  await p.waitForFunction(() => window.__game.screen().phase === 'title', null, long);
  await p.waitForFunction(() => !window.__sound.facts().loops.length && !window.__sound.facts().groups.length, null, long);
  const after = await p.evaluate(() => ({ facts: window.__sound.facts(), line: window.__game.screen().nights.at(-1)?.line ?? '', meter: window.__meter, now: window.__ctx.currentTime }));
  await ctx.close();
  const T = end.tally, f = end.facts, n = end.nights.at(-1) ?? {}, caught = n.reason === 'caught', M = after.meter;
  const kinds = Object.keys(T.whats), cues = Object.keys(f.played), screams = cues.filter((c) => c.endsWith('.scream')), musics = cues.filter((c) => c.startsWith('music.')), feet = cues.filter((c) => c.startsWith('step.'));
  const afterScream = T.screamAt == null ? 0 : Math.max(0, ...M.list.filter(([t]) => t >= T.screamAt).map(([, v]) => v));
  const quietEnd = M.list.length ? M.list.at(-1)[1] : 0;
  if (o.who) {
    // one of the two other nights: the creature that catches the guard has started its music, its sting, its own sounds and its scream
    const w = o.who, mine = cues.filter((c) => c.startsWith(`creature.${w}.`)), body = mine.filter((c) => !/\.(wake|hunt|lost|scream)$/.test(c)), n1 = (c) => f.played[c] ?? 0;
    const others = Object.keys(WHO).filter((k) => k !== w).map((k) => `${WHO[k]}: music ${n1(`music.${k}.0`)}, sting ${n1(`sting.${k}`)}, its own cues ${cues.filter((c) => c.startsWith(`creature.${k}.`)).length}`);
    results['night ' + w] = { seed, skill, slow, before, from, end: { ...end, gaps: undefined }, after: { ...after, meter: { ...M, list: undefined } }, afterScream, errors: errs };
    say({ ok: caught && n.caughtBy === w && before.made === 0 && end.made === 1 && n1(`music.${w}.0`) > 0 && n1(`sting.${w}`) > 0 && body.length > 0 && n1(`creature.${w}.scream`) === 1 && screams.length === 1 && afterScream > 1e-3
        && n1('catch.hit') === (T.whats['catch hit'] ?? 0) && !f.missing.length && !f.unknown.length && M.top < N.master.knee && !after.facts.loops.length && !after.facts.groups.length && quietEnd < 1e-2 && !errs.length,
      name: `night: a night that ${WHO[w]} ends starts its music, its sting, its own sounds and its scream`,
      detail: `?mode=bot, the ${skill} scripted player, seed ${seed}: the night ended "${n.reason}"${caught ? ' by ' + (WHO[n.caughtBy] ?? n.caughtBy) : ''} at ${n.clock}${caught && n.caughtBy === w ? '' : ` (THIS NIGHT NO LONGER ENDS BY ${WHO[w]}: pick another, see the note above \`night\` in tools/sound-check.mjs)`}; key pressed at rules step ${from}, ${T.steps} lists played of ${kinds.length} kinds, ${cues.length} different cues started, ${f.dropped} dropped, ${f.missing.length} missing, ${f.unknown.length} kinds not known; `
        + `${WHO[w]}: the lists began its music ${T.runs[`music.${w}.0`] ?? 0} time(s) and held ${T.whats.sting ?? 0} sting(s) in all; started, by cue and how often: \`music.${w}.0\` ${n1(`music.${w}.0`)}, \`sting.${w}\` ${n1(`sting.${w}`)}, its own sounds ${body.map((c) => `\`${c.slice(`creature.${w}.`.length)}\` ${f.played[c]}`).join(', ') || 'none'}, `
        + `${['wake', 'hunt', 'lost'].map((k) => `\`${k}\` ${n1(`creature.${w}.${k}`)}`).join(', ')}, \`creature.${w}.scream\` ${n1(`creature.${w}.scream`)}, \`catch.hit\` ${n1('catch.hit')}; highest sample at the way out after the scream ${afterScream.toFixed(3)}, in the whole night ${M.top.toFixed(3)} (the master starts to bend at ${N.master.knee}); `
        + `the others in this night: ${others.join('; ')}; back at the title ${after.facts.loops.length} loops and ${after.facts.groups.length} creatures sounding; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}` });
    return;
  }
  // the guard's own body, the hour and the catch hit, which the list names from `night-05` on: what is asked for is played
  const started = (start) => cues.filter((c) => c.startsWith(start)).reduce((n, c) => n + f.played[c], 0);
  const own = [['heartbeat', 'heart.'], ['breath', 'breath.'], ['cloth', 'cloth.'], ['hour', 'hour.'], ['catch hit', 'catch.']].filter(([k]) => kinds.includes(k)).map(([k, start]) => ({ what: k, lists: T.whats[k], started: started(start) }));
  const notGiven = usual ? ['hour', 'cloth'].filter((k) => !kinds.includes(k)) : [];      // the usual night is there to bring these two through the real game
  const ownOk = own.every((o) => (o.what === 'hour' || o.what === 'catch hit' ? o.started === o.lists : o.started > 0)) && Array.isArray(end.doors?.shut) && !notGiven.length;
  // the late pictures, and what they did to the sound
  const gaps = end.gaps.map((g) => g / 1000).sort((x, y) => x - y), mid = gaps.length ? gaps[gaps.length >> 1] : 0, longest = gaps.length ? gaps.at(-1) : 0, late = gaps.filter((g) => g > 0.75).length;
  const lastAt = T.screamAt ?? Infinity, inNight = M.list.filter(([t]) => t >= T.firstAt + 0.5 && t <= lastAt), holes = inNight.filter(([, v]) => v < 1e-4).length, lowest = inNight.length ? Math.min(...inNight.map(([, v]) => v)) : 0;
  const runs = Object.entries(T.runs).map(([cue, begun]) => ({ cue, begun, started: f.played[cue] ?? 0 })), again = runs.filter((r) => r.started !== r.begun);
  const let0 = T.letGo ?? {}, letInNight = (let0.state ?? 0) + (let0.pictures ?? 0) + (let0.hidden ?? 0);
  results.night = { own, doors: end.doors, seed, skill, speed, slow, before, from, end: { ...end, gaps: undefined }, gaps: { count: gaps.length, mid, longest, late }, runs, holes, lowest, after: { ...after, meter: { ...M, list: undefined } }, afterScream, errors: errs };
  say({ ok: before.made === 0 && before.facts.context === 'not started', name: 'night: the real game with the hook makes no sound and no sound context before the first key',
    detail: `?mode=bot, the ${skill} scripted player, seed ${seed}: at rules step ${before.step} with no key pressed ${before.made} contexts were made, state "${before.facts.context}"` });
  say({ ok: end.made === 1 && T.steps > 8 && M.heard > 0 && !f.missing.length && !f.unknown.length && kinds.includes('music') && kinds.includes('steps') && feet.length > 0 && (!T.musicSteps || musics.length > 0) && (!caught || (screams.length === 1 && afterScream > 1e-3)) && M.top < N.master.knee && ownOk,
    name: 'night: after one key the night sounds to its end: steps, the warning music, and the catch',
    detail: `key pressed at rules step ${from}${speed > 1 ? `, then ${speed} body steps a picture` : ''}; the night ended "${n.reason}"${caught ? ' by ' + n.caughtBy : ''} at ${n.clock}; ${T.steps} lists played, of ${kinds.length} kinds (${kinds.map((k) => `${k} ${T.whats[k]}`).join(', ')}); ${cues.length} different cues started (${feet.length} of footsteps), ${f.dropped} dropped, ${f.missing.length} missing, ${f.unknown.length} kinds not known; most at once: ${T.loopsMost} loops, ${T.groupsMost} creatures; `
      + `the guard's own sounds, the hour and the catch hit, entries in the lists and cues started: ${own.map((o) => `${o.what} ${o.lists} and ${o.started}`).join(', ') || 'none asked for'}${notGiven.length ? ` (THIS NIGHT NO LONGER GIVES ${notGiven.join(' and ')}: pick another, see the note above \`night\` in tools/sound-check.mjs)` : ''}; the state's \`doors.shut\`: ${Array.isArray(end.doors?.shut) ? `a list, ${end.doors.shut.length} doors at the night's end` : 'not there'}; warning music asked in ${T.musicSteps} lists, started: ${musics.join(', ') || 'none'}; scream: ${screams.join(', ') || 'none'}, highest sample at the way out after it ${afterScream.toFixed(3)}; the way out was above 0.0001 in ${M.heard} of ${M.blocks} tenths of a second, highest sample ${M.top.toFixed(3)} (${(20 * Math.log10(Math.max(M.top, 1e-10))).toFixed(1)} dBFS; the master starts to bend at ${N.master.knee} and lets nothing past ${N.master.top}); context "${end.state}" at ${f.rate} Hz` });
  say({ ok: (speed > 1 || late > 3) && letInNight === 0 && !again.length && runs.length > 0 && holes === 0 && inNight.length > 20,
    name: 'night: a late picture lets no loop go',
    detail: `${speed > 1 ? `${speed} body steps a picture` : `played as a person plays, the page's processor slowed ${slow} times`}: ${gaps.length} pictures in the night, ${mid.toFixed(2)} s apart in the middle of them and ${longest.toFixed(2)} s at the longest, ${late} of them more than 0.75 s after the one before; `
      + `steps to a picture: ${Object.entries(T.bunches).map(([k, v]) => `${k} in ${v} pictures`).join(', ')}; the last step of a bunch was played up to ${T.aheadMost.toFixed(2)} s after it came; `
      + `the loops were let go ${letInNight} times before the night's last step; each loop the lists begin was started as often as they begin it: ${runs.map((r) => `${r.cue} begun ${r.begun}, started ${r.started}`).join('; ')}; `
      + `at the way out, from half a second after the first step to the night's last: ${holes} of ${inNight.length} tenths of a second below 0.0001, the lowest ${lowest.toFixed(4)}` });
  say({ ok: !after.facts.loops.length && !after.facts.groups.length && quietEnd < 1e-2 && after.facts.letGo.state >= 1, name: 'night: back at the title nothing is left sounding', detail: `the loops were let go by the game's state ${after.facts.letGo.state} time, by pictures without a step ${after.facts.letGo.pictures} times; ${after.facts.loops.length} loops, ${after.facts.groups.length} creatures sounding, the last tenth of a second at the way out ${quietEnd.toExponential(1)}; the title's line: "${after.line}"` });
  say({ ok: !errs.length, name: 'night: no page error in the night', detail: errs.length ? errs.slice(0, 5).join(' | ') : 'none' });
}
// ---- a kept take as a file: laid in src/audio/kept/ under its cue's name, found by the site, read by the way in, played, and
// taken away again. The file is the first half of the chime's stand-in, made offline by the part `takes`. If a take of that
// name is already kept there, it is left alone and measured as it is. (The dev server finds the file as it comes: no new start.)
async function keptFile() {
  const f = results.takes?.file; if (!f) return;
  const { readWav } = await import('../src/audio/wav.js');
  const dir = path.join(ROOT, 'src/audio/kept'), file = path.join(dir, f.cue + '.wav'), was = fs.existsSync(file);
  const listed = async () => { const q = await open(); try { return await q.evaluate(async () => Object.keys((await import('/src/audio/kept.js')).KEPT)); } finally { await q.close(); } };
  const until = async (want) => { let names = [], looks = 0; do { names = await listed(); looks++; } while (names.includes(f.cue) !== want && looks < 60); return { names, looks }; };
  const away = () => { if (!was && fs.existsSync(file)) fs.rmSync(file); };
  let found = null, r = null, gone = null;
  process.on('exit', away);
  try {
    if (!was) fs.writeFileSync(file, Buffer.from(f.base64, 'base64'));
    const w = readWav(fs.readFileSync(file)), seconds = w.ch[0].length / w.rate;
    found = await until(true);
    const p = await open('', SETUP); await p.evaluate(ATTACH);
    await p.waitForFunction(() => { const x = window.__live.sound.facts(); return x.takesRead && x.made; }, null, { timeout: 60000 });
    const before = await p.evaluate(() => ({ made: window.__made, facts: window.__live.sound.facts() }));
    await p.keyboard.press('KeyW');
    await p.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 });
    await p.evaluate(() => window.__meterOn());
    // the game's steps, four a second: a second of quiet night, the hour, and quiet steps until the stand-in would have ended
    const quiet = () => p.evaluate(() => window.__live.game.fn([{ what: 'music', near: [] }], [], window.__live.session));
    for (let i = 0; i < 4; i++) { await quiet(); await new Promise((d) => setTimeout(d, 250)); }
    const t0 = await p.evaluate(() => { window.__live.game.fn([{ what: 'music', near: [] }, { what: 'hour', hour: 1 }], [], window.__live.session); return window.__ctx.currentTime; });
    for (let i = 0; i < Math.ceil(f.standIn * 4) + 2; i++) { await new Promise((d) => setTimeout(d, 250)); await quiet(); }
    const end = await p.evaluate(() => ({ facts: window.__live.sound.facts(), list: window.__meter.list }));
    await p.evaluate(() => window.__live.sound.stop()); await p.close();
    const top = (a, b) => Math.max(0, ...end.list.filter(([t]) => t >= t0 + a && t < t0 + b).map(([, v]) => v));
    r = { was, seconds, file: { bytes: fs.statSync(file).size, bits: w.bits, channels: w.ch.length, rate: w.rate }, before: before.facts.takes, contexts: before.made, takes: end.facts.takes, refused: end.facts.refused,
      played: end.facts.played[f.cue] ?? 0, missing: end.facts.missing, tops: { before: top(-0.9, -0.1), inTake: top(0.1, Math.min(seconds, f.standIn) - 0.2), afterTake: top(seconds + 0.3, f.standIn) } };
  } finally {
    // The dev server tells its pages to load again when a file comes or goes, and keeps that word for the next page of
    // the site if none is listening (Vite: a `full-reload` with no client is held back). The next page would be the
    // night's, loaded again under its own feet. So a page of the check's own listens: one takes what is held back from
    // the file's coming, a second is listening while the file goes. Both wait on the server's "connected", not on seconds.
    // (a page the server itself gives, a file of the site shown as text: the browser lets only such a page listen to the server)
    const listen = async () => { const q = await browser.newPage(); const up = new Promise((done) => q.on('console', (m) => { if (m.text().includes('[vite] connected')) done(); })); await q.goto(site.url + 'src/audio/kept.js'); await q.evaluate(() => { import('/@vite/client'); }); await up; return q; };
    await (await listen()).close();
    const q = await listen();
    away(); process.off('exit', away);
    gone = was ? null : await until(false);
    await q.close();
  }
  results.takesLive = { found, gone, ...r };
  const t = r.takes.find((k) => k.name === f.cue);
  say({ ok: found.names.includes(f.cue) && !!t && Math.abs(t.seconds - r.seconds) < 1e-9 && !r.refused.length && r.played === 1 && !r.missing.length && r.contexts === 0 && r.tops.inTake > 4 * r.tops.before && (was || !gone.names.includes(f.cue)),
    name: 'live: a .wav laid in src/audio/kept/ is found by the site, read by the game\'s way in and played in place of the stand-in',
    detail: `${was ? `a take \`${f.cue}.wav\` was already kept there and was left alone` : `\`${f.cue}.wav\` written there: the first half of the stand-in, made offline (${r.file.bytes} bytes, ${r.file.bits} bits, ${r.file.channels} channel, ${r.file.rate} Hz)`}; `
      + `the site lists it (${found.looks} look${found.looks > 1 ? 's' : ''}); before any key the way in has read it (${r.contexts} sound contexts made): takes ${r.before.map((k) => k.name).join(', ') || 'none'}; `
      + `the cue is ${t ? t.seconds.toFixed(2) : '?'} s long as the file is (${r.seconds.toFixed(2)} s; the stand-in ${f.standIn.toFixed(2)} s), refused ${r.refused.length}; one \`hour\` in a quiet night: \`${f.cue}\` started ${r.played} time, ${r.missing.length} cues missing; `
      + `highest sample at the way out: ${r.tops.before.toFixed(4)} in the second before it, ${r.tops.inTake.toFixed(4)} while the take lasts (${(r.tops.inTake / r.tops.before).toFixed(1)} times; the limit is 4 times), ${r.tops.afterTake.toFixed(4)} from 0.3 s after its end to where the stand-in would have ended`
      + (was ? '' : `; the file taken away again: the site lists ${gone.names.length ? gone.names.join(', ') : 'no take'} (${gone.looks} look${gone.looks > 1 ? 's' : ''})`) });
}
if (!only || only.includes('takes')) { try { await keptFile(); } catch (e) { say({ ok: false, name: 'the kept file\'s part ran', detail: String(e).slice(0, 600) }); } }
if (!only || only.includes('live')) { try { await live(); } catch (e) { say({ ok: false, name: 'the live part ran', detail: String(e).slice(0, 600) }); } }
if (!only || only.includes('night')) { try { await night(); } catch (e) { say({ ok: false, name: 'the night part ran', detail: String(e).slice(0, 600) }); } }
// (`--only others` runs the two other nights alone; a night named with --seed or --skill is played alone)
if ((!only || only.includes('night') || only.includes('others')) && a.seed === undefined && a.skill === undefined) for (const o of OTHERS) { try { await night(o); } catch (e) { say({ ok: false, name: `the night of ${WHO[o.who]} ran`, detail: String(e).slice(0, 600) }); } }
// ---- the page of cues: every cue of the bank is on it by name, and it names nothing the bank does not have
if (!only || only.includes('cues')) {
  const { makeBank } = await import('../src/audio/bank.js');
  const names = makeBank().names, file = path.join(ROOT, 'src/audio/CUES.md'), page = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const listed = new Set(); let standIn = 0;
  for (const row of page.split('\n')) {
    if (!row.startsWith('| `')) continue;
    const first = row.split('|')[1], run = first.match(/^ `(.+)\.(\d+)` to `(.+)\.(\d+)` \((\d+)\) $/);
    if (run) for (let k = Number(run[2]); k <= Number(run[4]); k++) listed.add(`${run[1]}.${k}`);
    else for (const m of first.matchAll(/`([^`]+)`/g)) listed.add(m[1]);
    if (/\| stand-in \|\s*$/.test(row)) standIn++;
  }
  const missing = names.filter((n) => !listed.has(n) && !n.startsWith('echo.')), extra = [...listed].filter((n) => !names.includes(n)), rows = page.split('\n').filter((r) => r.startsWith('| `') && !r.startsWith('| `echo.')).length;
  results.cues = { cues: names.length, listed: listed.size, missing, extra, rows, standIn };
  say({ ok: !!page && !missing.length && !extra.length && standIn === rows, name: 'cues: src/audio/CUES.md names every cue of the bank, names nothing else, and says "stand-in" beside each',
    detail: `${names.length} cues in the bank, ${listed.size} names on the page in ${rows} rows, ${standIn} of them marked stand-in; missing from the page: ${missing.join(', ') || 'none'}; on the page and not in the bank: ${extra.join(', ') || 'none'}` });
}
// ---- the plan of takes for the day Brandon gives a number: a table, counted. Nothing is called
if (!only || only.includes('cues')) {
  const { makeBank } = await import('../src/audio/bank.js'), { count, page } = await import('../src/audio/takes.js');
  const names = makeBank().names, c = count(names), file = path.join(ROOT, 'src/audio/TAKES.md'), same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === page(names);
  const src = fs.readFileSync(path.join(ROOT, 'src/audio/takes.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'tools/sound-takes.mjs'), 'utf8');
  const calls = /\bfetch\s*\(|XMLHttpRequest|node:https?|['"]https?['"]|child_process|process\.env|api[_-]?key\s*[:=]/i.test(src);
  results.takes = { ...c, same, calls };
  say({ ok: !c.bad.length && same && !calls, name: 'cues: the plan of takes (src/audio/takes.js) keeps the seconds the kit states for the kit\'s list, and calls nothing',
    detail: `${c.calls} calls planned, none made: ${c.effects.calls} sound effects of ${c.effects.seconds} s, ${c.music.calls} pieces of music of ${c.music.seconds} s, ${c.speech.calls} of speech; ${c.none.length} cues of the bank have no line in the kit's list and each has one answer (${c.ways.cut ?? 0} cut from a take, ${c.ways.own ?? 0} a take of its own, ${c.ways.out ?? 0} left out; ${c.ways.lead ?? 0} of them the lead's choice, and ${c.added.length} of those add a take to the kit's list); src/audio/TAKES.md is ${same ? '' : 'NOT '}the table's own; the table and its tool hold no fetch, no key and no network module${c.bad.length ? '; WRONG: ' + c.bad.join('; ') : ''}` });
}
say({ ok: !errors.length, name: 'no page error', detail: errors.length ? errors.slice(0, 5).join(' | ') : 'none' });

const failed = lines.filter((l) => !l.ok).length;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/sound-check.json'), JSON.stringify({ pass: !failed, lines, results }, null, 1));
console.log(`\nsound:check ${failed ? 'FAIL' : 'PASS'}: ${lines.length - failed} of ${lines.length} lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.`);
await browser.close(); await site.close();
process.exit(failed ? 1 : 0);
