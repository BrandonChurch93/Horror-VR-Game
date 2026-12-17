// npm run sound:check
// The check of the sound that needs no ears. Opens a blank page of the dev server in the test browser, feeds scripted
// steps (tools/sound-cases.js, written to the table of src/game/SOUNDS.md) through the real sound core into an
// OfflineAudioContext, and measures what a listener would get. Prints PASS or FAIL per line; writes out/sound-check.json.
//   --only music,sides   run some parts only (the parts of tools/sound-cases.js, and `takes`, `live`, `life`, `twin`, `night`, `others`, `cues`)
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
  // and a tape of the way out, every sample of it, kept on the sound's own thread. Each block of 128 is numbered by the
  // tape's own count from its first (the thread's \`currentFrame\` was MEASURED to name a block by the block before it now
  // and then, and to jump at the start; the samples themselves come whole and in order).
  window.__tape = [];
  const TAPE = 'registerProcessor("tape", class extends AudioWorkletProcessor { constructor() { super(); this.k = 0; this.f0 = -1; } process(i) { if (this.f0 < 0) this.f0 = currentFrame; const a = i[0], f = this.f0 + 128 * this.k++; if (a && a[0]) this.port.postMessage([f, a[0].slice(), (a[1] || a[0]).slice(), currentFrame]); return true; } });';
  window.__tapeOn = async () => {
    const c = window.__ctx;
    await c.audioWorklet.addModule(URL.createObjectURL(new Blob([TAPE], { type: 'text/javascript' })));
    const m = new AudioWorkletNode(c, 'tape', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 2, channelCountMode: 'explicit' }), z = c.createGain(); z.gain.value = 0;
    join.call(c.__out, m); join.call(m, z); join.call(z, c.destination);
    m.port.onmessage = (e) => window.__tape.push(e.data);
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

// ---- twin: the live sound at the way out against the same steps offline, sample by sample, with the room's echo in it.
// The game's way in is given its steps on the sound's own clock (each when the one before is less than half a step
// ahead), so every step lies a step after the one before, as offline. The ear stands in the Great Hall, then in the
// corridor, then in a back room, and a chair is knocked over 3 m ahead of it in each. The way out is taped, every sample.
// The same steps are then rendered offline twice, through the same core: once as they are, and once with nothing sent to
// any echo. What is left when the first is taken from the tape says whether the live sound is the offline sound; what is
// left when the second is taken from it is the room's echo as it left the way out. (So what the offline lines of this
// check prove of the placing, the levels and the echo holds for what the game plays, for these steps.)
// A second line, on the same page: giving the long echo to its node was MEASURED here to hold the page for longer than a
// live step lies ahead (N.live.lead), so what that step started came a block late and the tape was not the twin. The
// sound now makes its echo nodes ahead and uses a creature's own again once silent (engine.js, `warm`): the line counts
// the nodes made, those to spare while the Statue is in hearing, gone and back, and the steps whose work overran.
const ROOMS = [['the Great Hall', { x: 30, z: 21.5 }], ['the corridor', { x: 30, z: 11.5 }], ['a back room, the storage', { x: 21, z: 5 }]];
const TWIN = async (ears) => {
  const A = await import('/src/audio/offline.js'), { makeSound } = await import('/src/audio/core.js');
  const N = A.N, dt = A.RULES.dt, R = A.RATE, QUIET = 4, EACH = 14, COUNT = EACH * ears.length, s = window.__live.sound, ctx = window.__ctx, body = window.__live.session.body.state;
  const chair = A.MAP.noise.find((q) => q.code === 'N9');
  const earAt = (i) => ({ ...ears[Math.floor(i / EACH)], yaw: -Math.PI / 2 });        // looking along +x: the chair is straight ahead
  const list = (i) => { const e = earAt(i); return [{ what: 'music', near: [] }, ...(i % EACH === QUIET ? [{ what: 'knocked', thing: 'N9', kind: chair.kind, name: chair.name, x: e.x + 3, z: e.z }] : [])]; };
  const nap = (ms) => new Promise((d) => setTimeout(d, ms));
  // live: the steps, on the sound's own clock
  const given = [];
  for (let i = 0; i < COUNT; i++) {
    while (s.facts().ahead > dt / 2) await nap(4);
    Object.assign(body, earAt(i));
    const t = ctx.currentTime; window.__live.game.fn(list(i), [], window.__live.session); const f = s.facts();
    given.push({ t, ahead: f.ahead, n: f.steps });
  }
  const first = Math.round((given[0].t + N.live.lead) * R);              // the frame the first step should lie at
  while (ctx.currentTime < first / R + COUNT * dt + 0.2) await nap(20);
  const facts = s.facts(), state = window.__live.game.state();
  // then, untaped: a creature's own echo. The Statue comes into hearing in the Great Hall for two steps, is gone until
  // its echo has rung out (the steps go on; at most 80 of them), and comes again for two steps
  const turn = async (l) => { while (s.facts().ahead > dt / 2) await nap(4); window.__live.game.fn(l, [], window.__live.session); };
  const none = [{ what: 'music', near: [] }], statue = [...none, { what: 'creature', who: 'statue', mode: 'hunt', still: false, x: ears[0].x + 4, z: ears[0].z - 4.5, far: 6 }];
  Object.assign(body, earAt(0));
  while (s.facts().warming) await turn(none);
  const own = { before: s.facts().echoes, away: 0 };
  await turn(statue); await turn(statue); own.there = s.facts().echoes;
  do { await turn(none); own.away++; } while (s.facts().echoes.spare < own.before.spare && own.away < 80);
  own.gone = s.facts().echoes;
  await turn(statue); await turn(statue); own.again = s.facts().echoes;
  own.kinds = Object.keys(N.echo.send).length; own.each = N.live.echoes; own.overran = s.facts().lateSteps; own.steps = s.facts().steps - given[0].n + 1;
  s.stop(); await nap(100);
  const late = given.filter((g, i) => i > 0 && g.ahead < dt / 2).length;   // a step that came after its time is played at once, off the others' beat
  const tape = window.__tape, len = tape[tape.length - 1][0] + 128, L = new Float32Array(len), Rt = new Float32Array(len);
  for (const [f, l, r] of tape) { L.set(l, f); Rt.set(r, f); }
  const jumps = []; for (let k = 1; k < tape.length; k++) if (tape[k][3] - tape[k][0] !== tape[k - 1][3] - tape[k - 1][0]) jumps.push([tape[k][0], tape[k][3] - tape[k][0]]);
  // offline: the same steps with the same numbers, the first as far into a block of 128 as it lay live
  const off = first % 128;
  const twin = async (echo) => {
    const keep = { ...N.echo.send }; for (const k of Object.keys(keep)) if (!echo) N.echo.send[k] = 0;
    try {
      const o = new OfflineAudioContext({ numberOfChannels: 8, length: off + Math.ceil(COUNT * dt * R), sampleRate: R });
      await A.bank().load(A.KEPT);
      const snd = makeSound(o, { map: A.MAP, rules: A.RULES, stems: true, level: facts.level, bank: A.bank() });
      const st = { player: state.player, lit: state.lit, effects: state.effects, doors: state.doors, phase: state.phase };
      for (let i = 0; i < COUNT; i++) snd.step(list(i), { n: given[0].n + i, when: off / R + i * dt, listener: earAt(i), state: st });
      const buf = await o.startRendering();
      return { l: buf.getChannelData(0), r: buf.getChannelData(1), n: buf.length };
    } finally { for (const k of Object.keys(keep)) N.echo.send[k] = keep[k]; }
  };
  const te = await twin(true), t0 = await twin(false);
  const dB = (v) => +(v > 0 ? 20 * Math.log10(v) : -200).toFixed(1);
  // the tape slid by d frames against a twin, over a span of the twin: the level of the tape, and of what is left of it
  const left = (t, d, a, b) => { let x = 0, y = 0, top = 0; a = Math.max(0, Math.round(a)); b = Math.min(t.n, Math.round(b)); for (let i = a; i < b; i++) { const l = L[i + d] ?? 0, r = Rt[i + d] ?? 0, p = l - t.l[i], q = r - t.r[i]; x += p * p + q * q; y += l * l + r * r; top = Math.max(top, Math.abs(p), Math.abs(q)); } const n = Math.max(1, 2 * (b - a)); return { left: Math.sqrt(x / n), live: Math.sqrt(y / n), top }; };
  // where the tape lies against the twin: by its own count of blocks, give or take whole blocks (see the tape)
  const at0 = off + QUIET * dt * R; let slide = first - off, best = Infinity;
  for (let m = -40; m <= 40; m++) { const d = first - off + 128 * m, q = left(te, d, at0, at0 + R / 2).left; if (q < best) { best = q; slide = d; } }
  const whole = left(te, slide, off, te.n);
  const spans = [[0, 0.5], [0.5, 1], [1, 2.5]];
  const rooms = ears.map((e, k) => {
    const at = off + (k * EACH + QUIET) * dt * R;
    return { kind: A.places(e.x, e.z).echo, room: A.places(e.x, e.z).room, spans: spans.map(([a, b]) => { const w = left(te, slide, at + a * R, at + b * R), n = left(t0, slide, at + a * R, at + b * R); return { live: dB(w.live), twin: dB(w.left), echo: dB(n.left) }; }) };
  });
  return { jumps: jumps.length, made: window.__echoMs ?? [], own, overran: facts.lateSteps, rate: ctx.sampleRate, steps: COUNT, seconds: COUNT * dt, late, first: given[0].n, blocksOff: (slide - (first - off)) / 128, played: facts.played['knock.N9'] ?? 0, missing: facts.missing, dropped: facts.dropped,
    whole: { live: dB(whole.live), left: dB(whole.left), top: whole.top }, rooms };
};
// ---- life: the whole life of the way in (src/audio/index.js): stop() ends it once and for good, and nothing after it
// (a second stop, rest() either way, the page hidden and shown, a key, a click, a touch, steps of the game, a level)
// may ask anything of the closed clock, start a timer or a picture, play a step, or leave a refused promise behind.
// And where the clock itself refuses (made to by the check: a resume, a suspend, a close refused, a close held back),
// the refusal is counted in facts().clockRefusals, nothing is asked again, and the clock is shown as it is.
// The page counts what is asked: every timer set and cleared, every picture asked for, every suspend(), resume() and
// close() of the sound's clock, every refused promise nobody took and every error. Nothing here waits on seconds: the
// waits are pictures of the page, the state of the sound's clock, and a step's quarter second on the sound's own clock.
// "Hidden" is the page's own word made to say so, with the browser's event sent after it (the test browser has no
// second tab to go to): STATED, not a real hidden tab.
const LIFE = SETUP + `
  const L = window.__life = { timers: 0, cleared: 0, rafs: 0, refused: [], errors: [], asked: { suspend: 0, resume: 0, close: 0 } };
  const si = window.setInterval, ci = window.clearInterval, ra = window.requestAnimationFrame.bind(window), ids = new Set();
  window.setInterval = function (...a) { const id = si.apply(window, a); L.timers++; ids.add(id); return id; };
  window.clearInterval = function (id) { if (ids.delete(id)) L.cleared++; return ci.call(window, id); };
  window.requestAnimationFrame = function (f) { L.rafs++; return ra(f); };
  window.addEventListener('unhandledrejection', (e) => L.refused.push(String(e.reason)));
  window.addEventListener('error', (e) => L.errors.push(String(e.message)));
  // and the check can make the clock refuse: the next \`fail[k]\` asks of that kind are refused (a promise refused, the
  // real clock not asked), the next \`throws[k]\` throw at once, and with \`slow\` the next close waits for release()
  L.fail = { suspend: 0, resume: 0, close: 0 }; L.throws = { suspend: 0, resume: 0, close: 0 }; L.slow = false; L.release = null; L.said = 0;
  for (const k of ['suspend', 'resume', 'close']) {
    const f = AC.prototype[k];
    AC.prototype[k] = function () {
      L.asked[k]++;
      if (L.throws[k] > 0) { L.throws[k]--; throw new DOMException('made to throw by the check: ' + k, 'InvalidStateError'); }
      if (L.fail[k] > 0) { L.fail[k]--; return Promise.reject(new DOMException('made to fail by the check: ' + k, 'InvalidStateError')); }
      if (k === 'close' && L.slow) { L.slow = false; return new Promise((yes, no) => { L.release = () => f.call(this).then(yes, no); }); }
      return f.call(this);
    };
  }
  for (const k of ['log', 'info', 'warn', 'error', 'debug']) { const f = console[k]; console[k] = function (...a) { L.said++; return f.apply(console, a); }; }
  window.__pics = (n) => new Promise((r) => { const f = () => (n-- > 0 ? ra(f) : r()); f(); });
  window.__until = (fn, most = 1800) => new Promise((r) => { const f = () => (fn() || most-- <= 0 ? r(!!fn()) : ra(f)); f(); });
  window.__state = (want) => window.__until(() => window.__ctx.state === want);
  window.__steps = async (n) => {
    for (let i = 0; i < n; i++) {
      const c = window.__ctx, t = c && c.state === 'running' ? c.currentTime + 0.25 : -1;
      window.__step();
      await (t < 0 ? window.__pics(4) : window.__until(() => c.state !== 'running' || c.currentTime >= t));
    }
  };
  window.__hide = (h) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') });
    document.dispatchEvent(new Event('visibilitychange'));
  };
  window.__count = () => {
    const f = window.__live.sound.facts();
    return { made: window.__made, state: window.__ctx ? window.__ctx.state : 'none', context: f.context, stopped: f.stopped ?? null, ready: window.__live.sound.ready(), clockClose: f.clockClose ?? null,
      no: f.clockRefusals ?? { resume: -1, suspend: -1, close: -1 }, said: L.said, peak: window.__peak(), steps: f.steps, loops: f.loops ? f.loops.length : 0,
      played: JSON.stringify(f.played ?? {}), letGo: f.letGo, level: f.level, timers: L.timers, live: L.timers - L.cleared, rafs: L.rafs, asked: { ...L.asked }, refused: L.refused.slice(), errors: L.errors.slice() };
  };
  window.__top = async (n) => { let p = 0; for (let i = 0; i < n; i++) { await window.__steps(1); p = Math.max(p, window.__peak()); } return p; };
`;
async function life() {
  const out = {}, err0 = errors.length;
  const same = (x, y) => x.asked.suspend === y.asked.suspend && x.asked.resume === y.asked.resume && x.asked.close === y.asked.close;
  const asked = (c) => `${c.asked.suspend} suspend, ${c.asked.resume} resume, ${c.asked.close} close`;
  const none = (c) => c.no.resume === 0 && c.no.suspend === 0 && c.no.close === 0;
  const no = (c) => `clockRefusals: resume ${c.no.resume}, suspend ${c.no.suspend}, close ${c.no.close}`;
  const clean = (...cs) => cs.every((c) => !c.refused.length && !c.errors.length);
  const bad = (...cs) => { const b = cs.flatMap((c) => [...c.refused, ...c.errors]); return b.length ? ': ' + b.slice(0, 2).join(' | ').slice(0, 200) : ''; };
  const started = async (p, n = 8) => {
    await p.evaluate(ATTACH);
    await p.waitForFunction(() => window.__live.sound.facts().made, null, { timeout: 60000 });
    await p.keyboard.press('KeyW');
    await p.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 });
    await p.evaluate((k) => window.__steps(k), n);
  };
  // everything that can come after a stop: both rests twice, hidden and shown, a key, a click, a touch, steps, a level, a stop
  const later = async (p) => {
    await p.evaluate(() => { const s = window.__live.sound; s.rest(true); s.rest(false); s.rest(true); s.rest(false); window.__hide(true); window.__hide(false); });
    await p.keyboard.press('KeyW'); await p.mouse.click(200, 200);
    return p.evaluate(async () => {
      const s = window.__live.sound; let threw = '';
      window.dispatchEvent(new Event('touchend')); window.dispatchEvent(new Event('pointerdown'));
      await window.__steps(4);
      try { s.level(0.5); s.level(1); s.ready(); s.stop(); } catch (e) { threw = String(e); }
      await window.__pics(30);
      return { ...window.__count(), threw };
    });
  };

  // 1. stopped before the first key or click
  {
    const p = await open('', LIFE); await p.evaluate(ATTACH);
    const a = await p.evaluate(async () => { await window.__steps(4); return window.__count(); });
    await p.evaluate(() => { const s = window.__live.sound; s.stop(); s.stop(); });
    const b = await later(p); await p.close();
    out.before = { a, b };
    say({ ok: b.made === 0 && b.context === 'not started' && b.stopped === true && b.ready === false && b.clockClose === 'none' && none(b) && b.timers === a.timers && b.rafs === a.rafs && same(a, b) && b.asked.close === 0 && b.steps === 0 && !b.threw && clean(a, b),
      name: 'life: stop() before the first key or click, twice: no sound clock is ever made, whatever comes after',
      detail: `after two stops, then rest(true), rest(false) twice over, the page hidden and shown, a key, a click, a touch, 4 steps, a level and a third stop, 30 pictures on: ${b.made} sound contexts made (state "${b.context}"), ${b.timers - a.timers} timers and ${b.rafs - a.rafs} pictures asked for by the sound, ${asked(b)} asked of a clock, ${b.steps} steps played, ${b.refused.length} refused promises, ${b.errors.length} errors${b.threw ? ', threw ' + b.threw : ''}${bad(a, b)}` });
  }
  // 2. stopped while the night sounds
  {
    const p = await open('', LIFE); await started(p);
    const a = await p.evaluate(() => window.__count());
    const [mid, b] = await p.evaluate(async () => {
      const s = window.__live.sound; s.stop(); const m = window.__count(); s.stop();
      await window.__state('closed'); s.stop(); await window.__pics(30);
      return [m, window.__count()];
    });
    const c = await later(p); await p.close();
    out.active = { a, mid, b, c };
    say({ ok: a.state === 'running' && a.loops > 0 && a.live === 1 && b.state === 'closed' && b.stopped === true && mid.ready === false && b.ready === false && b.clockClose === 'closed' && none(b) && b.asked.close === 1 && b.asked.suspend === a.asked.suspend && b.asked.resume === a.asked.resume && b.live === 0 && b.rafs === mid.rafs && b.made === 1 && clean(a, b),
      name: 'life: stop() while the night sounds, three times: the clock is closed once, the timer and the pictures of the sound end',
      detail: `before: "${a.state}", ${a.loops} loops held, ${a.steps} steps played, ${a.live} timer running; after stop(), stop(), the clock closed, stop() and 30 pictures: "${b.state}", ready() false from the first stop on: ${!mid.ready && !b.ready}, the close "${b.clockClose}", close() asked ${b.asked.close} time, ${b.live} timers running (${b.timers} set, ${b.cleared ?? b.timers - b.live} cleared), ${b.rafs - mid.rafs} pictures asked for by the sound since the first stop, ${b.refused.length} refused promises, ${b.errors.length} errors${bad(a, b)}` });
    say({ ok: c.state === 'closed' && same(b, c) && c.made === 1 && c.timers === b.timers && c.live === 0 && c.rafs === b.rafs && c.steps === a.steps && c.played === a.played && !c.threw && clean(c),
      name: 'life: after that stop, rest(true) and rest(false), the page hidden and shown, a key, a click, a touch and steps of the game start nothing',
      detail: `rest(true), rest(false) twice over, hidden and shown, a key, a click, a touch, 4 steps, a level, a stop, 30 pictures on: the clock is "${c.state}" and was asked ${asked(c)} (as before: ${asked(b)}), ${c.made} context made in all, ${c.timers - b.timers} new timers, ${c.rafs - b.rafs} new pictures asked for, ${c.steps - a.steps} more steps played (${c.steps} as at the stop), no cue played again: ${c.played === a.played}, ${c.refused.length} refused promises, ${c.errors.length} errors${c.threw ? ', threw ' + c.threw : ''}${bad(c)}` });
  }
  // 3. stopped while resting (the headset off), and then told to wake: the case of the VR builder's note (R420)
  {
    const p = await open('', LIFE); await started(p, 4);
    const [a, b] = await p.evaluate(async () => {
      const s = window.__live.sound; s.rest(true); await window.__state('suspended'); const a = window.__count();
      s.stop(); await window.__state('closed'); s.rest(false); s.rest(true); s.rest(false); await window.__pics(30);
      return [a, window.__count()];
    });
    await p.close(); out.resting = { a, b };
    // 4. stopped while the page is hidden, and then shown
    const q = await open('', LIFE); await started(q, 4);
    const [h, v] = await q.evaluate(async () => {
      window.__hide(true); await window.__state('suspended'); const a = window.__count();
      window.__live.sound.stop(); await window.__state('closed'); window.__hide(false); window.__hide(true); window.__hide(false); await window.__pics(30);
      return [a, window.__count()];
    });
    await q.close(); out.hidden = { h, v };
    say({ ok: a.state === 'suspended' && b.state === 'closed' && b.asked.close === 1 && b.asked.resume === a.asked.resume && b.asked.suspend === a.asked.suspend && b.live === 0 && clean(a, b)
        && h.state === 'suspended' && v.state === 'closed' && v.asked.close === 1 && v.asked.resume === h.asked.resume && v.asked.suspend === h.asked.suspend && v.live === 0 && clean(h, v),
      name: 'life: stopped while resting and then told rest(false); stopped while hidden and then shown: the closed clock is not woken, nothing is refused',
      detail: `resting ("${a.state}"), stop(), then rest(false), rest(true), rest(false): "${b.state}", ${b.asked.resume - a.asked.resume} resume and ${b.asked.suspend - a.asked.suspend} suspend asked after the stop, ${b.refused.length} refused promises, ${b.errors.length} errors; hidden ("${h.state}"), stop(), then shown, hidden, shown: "${v.state}", ${v.asked.resume - h.asked.resume} resume and ${v.asked.suspend - h.asked.suspend} suspend asked after the stop, ${v.refused.length} refused promises, ${v.errors.length} errors${bad(a, b, h, v)}` });
  }
  // 5. stopped in the very turn of the first key: the clock is made, asked to start and closed at once
  {
    const p = await open('', LIFE); await p.evaluate(ATTACH);
    await p.waitForFunction(() => window.__live.sound.facts().made, null, { timeout: 60000 });
    await p.evaluate(() => window.addEventListener('keydown', () => window.__live.sound.stop(), { once: true }));
    await p.keyboard.press('KeyW');
    const a = await p.evaluate(async () => { await window.__state('closed'); await window.__pics(30); return window.__count(); });
    const b = await later(p); await p.close();
    out.atOnce = { a, b };
    say({ ok: a.made === 1 && a.state === 'closed' && a.asked.close === 1 && a.live === 0 && same(a, b) && b.made === 1 && b.timers === a.timers && b.rafs === a.rafs && b.steps === 0 && !b.threw && clean(a, b),
      name: 'life: stop() in the turn of the first key itself: the clock is made and closed once, and nothing after it',
      detail: `the key made ${a.made} context, asked ${asked(a)}; "${a.state}", ${a.live} timers running; then both rests, hidden and shown, a key, a click, a touch, 4 steps, 30 pictures: ${asked(b)}, ${b.timers - a.timers} new timers, ${b.rafs - a.rafs} new pictures asked for, ${b.steps} steps played, ${b.refused.length + a.refused.length} refused promises, ${b.errors.length + a.errors.length} errors${bad(a, b)}` });
  }
  // 6. and with no stop at all, everything goes on as it did: hidden and shown, rest and wake, the two together, a lost focus
  {
    const p = await open('', LIFE); await started(p);
    const r = await p.evaluate(async () => {
      const s = window.__live.sound, C = window.__count, o = {};
      o.top0 = await window.__top(8); o.a = C();
      window.__hide(true); await window.__state('suspended'); window.__step(); o.hid = C();
      window.__hide(false); await window.__state('running'); await window.__steps(4); o.shown = C();
      s.rest(true); await window.__state('suspended'); window.__step(); o.rest = C();
      s.rest(false); await window.__state('running'); await window.__steps(4); o.woke = C();
      // resting and hidden at once: only when both are over does the clock go on
      s.rest(true); await window.__state('suspended'); window.__hide(true); window.__hide(false); await window.__pics(20); o.restShown = C();
      window.__hide(true); s.rest(false); await window.__pics(20); o.hidWoke = C();
      window.__hide(false); await window.__state('running'); await window.__steps(4); o.both = C();
      // the window loses its focus and has it again: the sound does not listen to that
      window.dispatchEvent(new Event('blur')); await window.__steps(2); o.blur = C(); window.dispatchEvent(new Event('focus')); await window.__steps(2);
      o.top1 = await window.__top(8); o.z = C();
      return o;
    });
    await p.close(); out.ordinary = r;
    const n0 = r.a.loops;
    say({ ok: r.a.state === 'running' && n0 > 0 && r.hid.state === 'suspended' && r.hid.loops === 0 && r.hid.letGo.hidden === 1 && r.hid.steps === r.a.steps && r.shown.state === 'running' && r.shown.loops === n0
        && r.rest.state === 'suspended' && r.rest.loops === 0 && r.rest.letGo.rest === 1 && r.rest.steps === r.shown.steps && r.woke.state === 'running' && r.woke.loops === n0
        && r.restShown.state === 'suspended' && r.hidWoke.state === 'suspended' && r.both.state === 'running' && r.both.loops === n0
        && r.blur.state === 'running' && r.blur.loops === n0 && same(r.both, r.z) && r.z.state === 'running' && r.z.loops === n0 && r.z.stopped === false
        && r.z.ready === true && r.z.clockClose === 'none' && none(r.z) && r.z.level === r.a.level && r.top0 > 1e-3 && r.top1 > 1e-3 && r.z.made === 1 && r.z.live === 1 && r.z.asked.close === 0 && clean(r.z),
      name: 'life: with no stop, all goes on as before: hidden and shown, rest and wake, both at once, a lost focus; the loops go and come back, the level stays',
      detail: `${n0} loops held; hidden: "${r.hid.state}", ${r.hid.loops} loops, a step then is not played; shown: "${r.shown.state}", ${r.shown.loops} loops 4 steps on; rest(true): "${r.rest.state}", ${r.rest.loops} loops; rest(false): "${r.woke.state}", ${r.woke.loops} loops 4 steps on; resting and shown again: "${r.restShown.state}"; hidden and told to wake: "${r.hidWoke.state}"; neither: "${r.both.state}", ${r.both.loops} loops; focus lost: "${r.blur.state}", ${r.blur.loops} loops, nothing asked of the clock; in all ${asked(r.z)}, none refused (${no(r.z)}), ${r.z.made} context, ${r.z.live} timer running; level ${r.a.level} then ${r.z.level}; highest sample at the way out over 8 steps ${r.top0.toFixed(3)} at first, ${r.top1.toFixed(3)} at the end; ${r.z.refused.length} refused promises, ${r.z.errors.length} errors${bad(r.z)}` });
  }
  // 7. the clock refuses to start again (rest(false), and the page shown): counted, taken, not asked again; the next wake works
  {
    const p = await open('', LIFE); await started(p);
    const r = await p.evaluate(async () => {
      const s = window.__live.sound, C = window.__count, L = window.__life, o = {};
      o.a = C();
      s.rest(true); await window.__state('suspended'); o.rested = C();
      L.fail.resume = 1; s.rest(false); await window.__pics(30); window.__step(); o.no1 = C();
      s.rest(false); await window.__state('running'); await window.__steps(4); o.back = C();
      window.__hide(true); await window.__state('suspended'); o.hid = C();
      L.fail.resume = 1; window.__hide(false); await window.__pics(30); o.no2 = C();
      window.__hide(true); window.__hide(false); await window.__state('running'); await window.__steps(4); o.z = C();
      return o;
    });
    await p.close(); out.noResume = r;
    const n0 = r.a.loops;
    say({ ok: n0 > 0 && r.no1.state === 'suspended' && r.no1.context === 'suspended' && r.no1.ready === false && r.no1.no.resume === 1 && r.no1.asked.resume === r.rested.asked.resume + 1 && r.no1.asked.suspend === r.rested.asked.suspend && r.no1.steps === r.rested.steps
        && r.back.state === 'running' && r.back.loops === n0 && r.back.asked.resume === r.no1.asked.resume + 1
        && r.no2.state === 'suspended' && r.no2.ready === false && r.no2.no.resume === 2 && r.no2.asked.resume === r.hid.asked.resume + 1 && r.no2.asked.suspend === r.hid.asked.suspend
        && r.z.state === 'running' && r.z.ready === true && r.z.loops === n0 && r.z.no.resume === 2 && r.z.no.suspend === 0 && r.z.no.close === 0 && r.z.clockClose === 'none' && r.z.made === 1 && r.z.live === 1 && r.z.asked.close === 0 && r.z.said === r.a.said && r.z.level === r.a.level && clean(r.z),
      name: 'life: a clock that refuses to start again (after a rest, after the page is shown) is counted and left alone; the next wake starts it',
      detail: `resume made to fail once at rest(false): the clock stays "${r.no1.state}" (facts say "${r.no1.context}", ready() ${r.no1.ready}), ${no(r.no1)}, resume asked ${r.no1.asked.resume - r.rested.asked.resume} time in 30 pictures and suspend ${r.no1.asked.suspend - r.rested.asked.suspend} (nothing asked again), a step then is not played; the next rest(false): "${r.back.state}", ${r.back.loops} of ${n0} loops 4 steps on; made to fail once when the page is shown: "${r.no2.state}", ${no(r.no2)}, resume asked ${r.no2.asked.resume - r.hid.asked.resume} time; shown again: "${r.z.state}", ${r.z.loops} loops; ${r.z.made} context, ${r.z.live} timer, ${r.z.said - r.a.said} lines written to the console, level ${r.z.level}, ${r.z.refused.length} refused promises nobody took, ${r.z.errors.length} errors${bad(r.z)}` });
  }
  // 8. the clock refuses to stop (a promise refused; a throw at once; when the page is hidden): counted, taken, not masked
  {
    const p = await open('', LIFE); await started(p);
    const r = await p.evaluate(async () => {
      const s = window.__live.sound, C = window.__count, L = window.__life, o = { threw: '' };
      o.a = C();
      L.fail.suspend = 1; s.rest(true); await window.__pics(30); o.no1 = C();
      s.rest(false); await window.__steps(4); o.b = C();
      L.throws.suspend = 1; try { s.rest(true); } catch (e) { o.threw = String(e); } await window.__pics(30); o.no2 = C();
      s.rest(false); await window.__steps(4); o.c = C();
      L.fail.suspend = 1; window.__hide(true); await window.__pics(30); o.no3 = C();
      window.__hide(false); await window.__steps(4); o.z = C();
      return o;
    });
    await p.close(); out.noSuspend = r;
    const n0 = r.a.loops;
    say({ ok: n0 > 0 && r.no1.state === 'running' && r.no1.context === 'running' && r.no1.loops === 0 && r.no1.no.suspend === 1 && r.no1.asked.suspend === r.a.asked.suspend + 1 && r.no1.asked.resume === r.a.asked.resume
        && r.b.state === 'running' && r.b.loops === n0 && !r.threw && r.no2.state === 'running' && r.no2.context === 'running' && r.no2.no.suspend === 2 && r.no2.asked.suspend === r.b.asked.suspend + 1 && r.c.loops === n0
        && r.no3.state === 'running' && r.no3.context === 'running' && r.no3.no.suspend === 3 && r.no3.asked.suspend === r.c.asked.suspend + 1
        && r.z.state === 'running' && r.z.loops === n0 && r.z.no.suspend === 3 && r.z.no.resume === 0 && r.z.no.close === 0 && r.z.clockClose === 'none' && r.z.made === 1 && r.z.live === 1 && r.z.asked.close === 0 && r.z.said === r.a.said && r.z.level === r.a.level && clean(r.z),
      name: 'life: a clock that refuses to stop (at a rest, by a throw, when the page is hidden) is counted and shown as it is, still running',
      detail: `suspend made to fail once at rest(true): the clock is "${r.no1.state}" and the facts say "${r.no1.context}" (not masked), ${r.no1.loops} loops (let go all the same), ${no(r.no1)}, suspend asked ${r.no1.asked.suspend - r.a.asked.suspend} time in 30 pictures (not asked again); rest(false): ${r.b.loops} of ${n0} loops 4 steps on; made to throw at once: rest(true) threw nothing: ${!r.threw}, "${r.no2.context}", ${no(r.no2)}; made to fail when hidden: "${r.no3.context}", ${no(r.no3)}; shown: "${r.z.state}", ${r.z.loops} loops; ${r.z.made} context, ${r.z.live} timer, ${r.z.said - r.a.said} lines written to the console, level ${r.z.level}, ${r.z.refused.length} refused promises nobody took, ${r.z.errors.length} errors${bad(r.z)}` });
  }
  // 9. the clock refuses to close: stopped all the same, counted, not asked again, and shown as it is
  {
    const p = await open('', LIFE); await started(p);
    const a = await p.evaluate(() => window.__count());
    const [mid, b, still] = await p.evaluate(async () => {
      const s = window.__live.sound; window.__life.fail.close = 1; s.stop(); const m = window.__count();
      const q = await window.__until(() => window.__peak() < 1e-3); s.stop(); await window.__pics(30);
      return [m, window.__count(), q];
    });
    const c = await later(p); await p.close();
    out.noClose = { a, mid, b, still, c };
    say({ ok: a.state === 'running' && a.loops > 0 && mid.ready === false && mid.stopped === true && b.state === 'running' && b.context === 'running' && b.ready === false && b.clockClose === 'refused' && b.no.close === 1 && b.no.resume === 0 && b.no.suspend === 0
        && b.asked.close === 1 && b.live === 0 && b.rafs === mid.rafs && b.loops === 0 && still && c.asked.close === 1 && same(b, c) && c.context === 'running' && c.ready === false && c.clockClose === 'refused' && c.no.close === 1
        && c.steps === a.steps && c.played === a.played && c.timers === b.timers && c.rafs === b.rafs && c.made === 1 && c.said === a.said && !c.threw && clean(a, b, c),
      name: 'life: a clock that refuses to close: the sound is stopped all the same, the refusal counted, the close not asked again, the clock shown as it is',
      detail: `close made to fail once at stop(): at once ready() ${mid.ready}; after a second stop() and 30 pictures the clock is "${b.state}" and the facts say "${b.context}" (not masked), the close "${b.clockClose}", ${no(b)}, close() asked ${b.asked.close} time, ${b.live} timers running, ${b.rafs - mid.rafs} pictures asked for by the sound, ${b.loops} loops, the way out under 0.001: ${still}; then both rests, hidden and shown, a key, a click, a touch, 4 steps, a level, a stop, 30 pictures: asked ${asked(c)} (as before: ${asked(b)}), ${c.steps - a.steps} more steps played, ${c.timers - b.timers} new timers, ready() ${c.ready}, ${c.said - a.said} lines written to the console, ${c.refused.length} refused promises nobody took, ${c.errors.length} errors${c.threw ? ', threw ' + c.threw : ''}${bad(a, b, c)}` });
  }
  // 10. the close is slow: from stop() on the sound is not ready and does nothing, while the clock still says that it runs
  {
    const p = await open('', LIFE); await started(p);
    const r = await p.evaluate(async () => {
      const s = window.__live.sound, C = window.__count, L = window.__life, o = {};
      o.a = C();
      L.slow = true; s.stop(); o.mid = C();
      await window.__steps(4); s.rest(true); s.rest(false); window.__hide(true); window.__hide(false); s.stop();
      window.dispatchEvent(new Event('pointerdown')); await window.__pics(30); o.held = C();
      L.release(); await window.__state('closed'); await window.__pics(5); o.z = C();
      return o;
    });
    await p.close(); out.slowClose = r;
    say({ ok: r.a.state === 'running' && r.a.ready === true && r.mid.state === 'running' && r.mid.context === 'running' && r.mid.ready === false && r.mid.stopped === true && r.mid.clockClose === 'asked' && r.mid.asked.close === 1
        && r.held.state === 'running' && r.held.context === 'running' && r.held.ready === false && r.held.clockClose === 'asked' && same(r.mid, r.held) && r.held.steps === r.a.steps && r.held.played === r.a.played && r.held.live === 0 && r.held.rafs === r.mid.rafs && r.held.timers === r.mid.timers && r.held.made === 1
        && r.z.state === 'closed' && r.z.context === 'closed' && r.z.clockClose === 'closed' && r.z.ready === false && same(r.mid, r.z) && none(r.z) && r.z.said === r.a.said && clean(r.z),
      name: 'life: a slow close: from stop() on the sound is not ready and plays nothing, the clock is shown running until it has closed',
      detail: `the close held back by the check: at stop() ready() ${r.mid.ready} (before: ${r.a.ready}), the facts say "${r.mid.context}", the close "${r.mid.clockClose}"; 4 steps, both rests, hidden and shown, a stop, a click and 30 pictures on: still "${r.held.context}", "${r.held.clockClose}", ready() ${r.held.ready}, asked ${asked(r.held)} (as at the stop: ${asked(r.mid)}), ${r.held.steps - r.a.steps} more steps played, ${r.held.live} timers running, ${r.held.rafs - r.mid.rafs} pictures asked for by the sound; the close let through: "${r.z.context}", the close "${r.z.clockClose}", ${no(r.z)}, ${r.z.said - r.a.said} lines written to the console, ${r.z.refused.length} refused promises nobody took, ${r.z.errors.length} errors${bad(r.z)}` });
  }
  const mine = errors.slice(err0);
  say({ ok: !mine.length, name: 'life: the browser itself reports no error and no refused promise in any of these ten pages', detail: mine.length ? mine.slice(0, 4).join(' | ').slice(0, 400) : 'none (the test browser\'s own list of page errors, which takes in a promise refused and not taken, and of errors written to its console)' });
  results.life = out;
}
async function twin() {
  let r = null, tries = 0; const t0 = Date.now();
  do {
    tries++;
    const p = await open('', SETUP); await p.evaluate(ATTACH);
    await p.waitForFunction(() => { const x = window.__live.sound.facts(); return x.takesRead && x.made; }, null, { timeout: 60000 });
    // how long the page is held each time an echo is given to its node (the test's own clock; no sample is made from it)
    await p.evaluate(() => {
      const d = Object.getOwnPropertyDescriptor(ConvolverNode.prototype, 'buffer'); window.__echoMs = [];
      Object.defineProperty(ConvolverNode.prototype, 'buffer', { get() { return d.get.call(this); }, set(b) { const t = performance.now(); d.set.call(this, b); if (this.context === window.__ctx) window.__echoMs.push([+(b.length / b.sampleRate).toFixed(2), +(performance.now() - t).toFixed(1), window.__live.sound.facts().steps]); } });
    });
    await p.keyboard.press('KeyW');
    await p.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 });
    await p.evaluate(() => window.__tapeOn());
    r = await p.evaluate(TWIN, ROOMS.map(([, ear]) => ear));
    await p.close();
  } while ((r.late || r.overran) && tries < 3);       // a step given late, or held up by the test browser, is not the sound's: the take is made again, three times at most
  results.twin = { tries, ms: Date.now() - t0, ...r };
  const kinds = ['long', 'slap', 'close'], limit = 60;
  const ok = !r.late && !r.overran && r.played === ROOMS.length && !r.missing.length && r.whole.left <= r.whole.live - limit && r.rooms.every((q, k) => q.kind === kinds[k] && q.spans[0].twin <= q.spans[0].echo - limit);
  say({ ok, name: 'live: what leaves the way out is the same steps\' offline sound, sample for sample, and the room\'s echo is in it: the Great Hall, the corridor, a back room',
    detail: `the game's way in given ${r.steps} steps on the sound's own clock (${r.seconds} s; ${r.late} came late, ${r.overran} were still at work when their time came; take ${tries}), the ear in ${ROOMS.map(([n]) => n).join(', then in ')}, a chair knocked over 3 m ahead of it in each `
      + `(\`knock.N9\` started ${r.played} times, ${r.missing.length} cues missing, ${r.dropped} dropped), the way out taped, every sample, at ${r.rate} Hz. Against the same steps offline: over the whole take the tape is at ${r.whole.live} dBFS `
      + `and what is left when the offline sound is taken from it at ${r.whole.left} dBFS; no sample differs by more than ${r.whole.top.toExponential(1)} (the limit: ${limit} dB under). Against the same steps offline with nothing sent to any echo, `
      + `what is left is the room's echo as it left the way out, in the first half second after the chair starts, the next half second, and the 1.5 s after: `
      + r.rooms.map((q, k) => `${ROOMS[k][0]} (${q.kind}) ${q.spans.map((w) => w.echo).join(', ')} dBFS (with the echo offline too: ${q.spans.map((w) => w.twin).join(', ')}; the tape itself ${q.spans.map((w) => w.live).join(', ')})`).join('; ')
      + `. -200 stands for nothing at all. The room's tone and the lit hall's hum play all the while` });
  const o = r.own, ms = (list) => list.map(([sec, t]) => `${sec} s ${t} ms`).join(', ') || 'none', sum = (list) => +list.reduce((x, q) => x + q[1], 0).toFixed(1);
  const ahead = r.made.slice(0, o.kinds), rest = r.made.slice(o.kinds);
  say({ ok: !o.overran && ahead.every((q) => q[2] === 0) && r.made.length === o.kinds * o.each && o.before.made === o.kinds * o.each && o.there.spare < o.before.spare && o.gone.spare === o.before.spare && o.again.spare === o.there.spare && o.again.made === o.before.made,
    name: 'live: an echo is made before the step that needs it, and a creature\'s own echo is used again once it has rung out',
    detail: `the same page. Giving an echo to its node holds the page (by the test's own clock): the first of each kind, made when the sound starts and before any step, ${ms(ahead)} (${sum(ahead)} ms in all); `
      + `the ${rest.length} others, one a turn of the timer, ${sum(rest)} ms in all, the longest ${Math.max(0, ...rest.map((q) => q[1]))} ms (${rest.filter((q) => q[2] > 0).length} of them after the first step had been given). ${r.made.length} nodes made in all (${o.each} of each of ${o.kinds} kinds) and none after: `
      + `${o.before.made} made and ${o.before.spare} to spare before the Statue came into hearing, ${o.there.spare} to spare while it was there (2 steps), ${o.gone.spare} again ${o.away} steps after it had gone, ${o.again.spare} when it came again (2 steps), ${o.again.made} made. `
      + `Of the ${o.steps} steps of this page ${o.overran} were still at work when their time came (a step's sound lies ${N.live.lead} s ahead of its work)` });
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
      + `at the way out, from half a second after the first step to the night's last: ${holes} of ${inNight.length} tenths of a second below 0.0001, the lowest ${lowest.toFixed(4)}. Not asked of this line, counted only: ${end.facts.lateSteps} of the night's steps were still at work when their time came (the page ${slow} times slower), ${end.facts.echoes?.made} echo nodes made` });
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
if (!only || only.includes('life')) { try { await life(); } catch (e) { say({ ok: false, name: 'the life part ran', detail: String(e).slice(0, 600) }); } }
if (!only || only.includes('twin')) { try { await twin(); } catch (e) { say({ ok: false, name: 'the twin part ran', detail: String(e).slice(0, 600) }); } }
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
