// npm run sound:check
// The check of the sound that needs no ears. Opens a blank page of the dev server in the test browser, feeds scripted
// steps (tools/sound-cases.js, written to the table of src/game/SOUNDS.md) through the real sound core into an
// OfflineAudioContext, and measures what a listener would get. Prints PASS or FAIL per line; writes out/sound-check.json.
//   --only music,sides   run some parts only (the parts of tools/sound-cases.js, and `live` and `night`)
//   --seed 19 --skill average --speed 30  the night of the last part: which one the scripted player plays, and how fast
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';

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
  const game = { fn: null, onSounds(fn) { this.fn = fn; }, state: () => ({ phase: 'night', player: { flashlight: true, tablet: false }, lit: ['hall'], effects: {} }) };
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
  await wait(2500);       // the steps have stopped: after 0.75 s the loops are let go
  const after = await p.evaluate(() => ({ facts: window.__live.sound.facts(), peak: window.__peak() }));
  await p.evaluate(() => window.__live.sound.stop());
  const closed = await p.evaluate(() => window.__ctx.state);
  await p.close();
  out.live = { first, before, built, during, levels, after, closed };
  say({ ok: first.on && before.made === 0 && before.facts.context === 'not started', name: 'live: no sound and no sound context before the player\'s first key or click',
    detail: `attached and given 4 steps with no key pressed: ${before.made} contexts made, state "${before.facts.context}"; all the stand-ins were made ${built} ms after attaching` });
  const loud = Math.max(...levels), quiet = Math.min(...levels);
  say({ ok: during.made === 1 && during.state === 'running' && during.facts.loops.includes('music statue 0') && during.facts.loops.includes('fault J4') && during.facts.loops.includes('hum hall') && during.facts.groups.includes('creature statue') && !during.facts.missing.length && !during.facts.unknown.length && quiet > 1e-4,
    name: 'live: after one key the same lists sound, through the same core',
    detail: `1 context, "${during.state}" at ${during.facts.rate} Hz; after 17 steps: ${during.facts.loops.length} loops held (${during.facts.loops.join(', ')}), ${during.facts.dropped} dropped, ${during.facts.missing.length} cues missing; highest sample at the way out between ${quiet.toFixed(3)} and ${loud.toFixed(3)} in 12 looks` });
  say({ ok: after.facts.loops.length === 0 && after.facts.groups.length === 0 && after.peak < 1e-3 && closed === 'closed', name: 'live: when the steps stop (a pause, a night over) every loop is let go',
    detail: `2.5 s after the last step: ${after.facts.loops.length} loops, ${after.facts.groups.length} creatures sounding, highest sample at the way out ${after.peak.toExponential(1)}; after stop() the context is "${closed}"` });
  {
    const q = await open('?rate=44100', SETUP); await q.evaluate(ATTACH); await q.keyboard.press('KeyW');
    await q.waitForFunction(() => window.__live.sound.ready(), null, { timeout: 10000 }).catch(() => {});
    let top = 0; for (let i = 0; i < 8; i++) { await q.evaluate(() => window.__step()); await wait(250); top = Math.max(top, await q.evaluate(() => window.__peak())); }
    out.otherRate = { ...(await q.evaluate(() => ({ rate: window.__ctx.sampleRate, facts: window.__live.sound.facts() }))), top }; await q.close();
    say({ ok: out.otherRate.rate === 44100 && top > 1e-3 && !out.otherRate.facts.missing.length, name: 'live: a browser that gives another rate than the one asked for still sounds',
      detail: `a context forced to ${out.otherRate.rate} Hz: ${out.otherRate.facts.loops.length} loops held after 8 steps, highest sample at the way out ${top.toFixed(3)}` });
  }
  results.live = out;
}

// ---- night: a whole night of the real game (?mode=bot), with the hook of src/main.js. Everything here waits on steps of
// the game and never on seconds: a slow machine falls behind the clock on the wall, and the check must not mind.
// (With software drawing a picture takes about a second, so the scripted player is run at many body steps a picture, as
// `npm run bot` does; the lists then come in bunches with gaps longer than N.live.quiet, and every bunch starts its loops again.)
async function night() {
  const seed = Number(a.seed) || 19, skill = typeof a.skill === 'string' ? a.skill : 'average', speed = Number(a.speed) || 30;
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
    const T = window.__tally = { whats: {}, steps: 0, musicSteps: 0, loopsMost: 0, groupsMost: 0, screamAt: null, played: 0 };
    window.__game.onSounds((sounds) => {
      const f = window.__sound.facts(); if (f.context !== 'running') return;
      T.steps++;
      for (const s of sounds) { T.whats[s.what] = (T.whats[s.what] ?? 0) + 1; if (s.what === 'scream') T.screamAt = +window.__ctx.currentTime.toFixed(2); }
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
  const from = await p.evaluate(() => window.__game.night().step);
  await p.evaluate((k) => window.__game.speed(k), speed);
  await p.waitForFunction(() => window.__game.screen().phase !== 'night', null, long);
  const end = await p.evaluate(() => ({ phase: window.__game.screen().phase, nights: window.__game.screen().nights, facts: window.__sound.facts(), tally: window.__tally, made: window.__made, state: window.__ctx.state }));
  await p.waitForFunction(() => window.__game.screen().phase === 'title', null, long);
  await p.waitForFunction(() => !window.__sound.facts().loops.length && !window.__sound.facts().groups.length, null, long);
  const after = await p.evaluate(() => ({ facts: window.__sound.facts(), line: window.__game.screen().nights.at(-1)?.line ?? '', meter: window.__meter, now: window.__ctx.currentTime }));
  await ctx.close();
  const T = end.tally, f = end.facts, n = end.nights.at(-1) ?? {}, caught = n.reason === 'caught', M = after.meter;
  const kinds = Object.keys(T.whats), cues = Object.keys(f.played), screams = cues.filter((c) => c.endsWith('.scream')), musics = cues.filter((c) => c.startsWith('music.')), feet = cues.filter((c) => c.startsWith('step.'));
  const afterScream = T.screamAt == null ? 0 : Math.max(0, ...M.list.filter(([t]) => t >= T.screamAt).map(([, v]) => v));
  const quietEnd = M.list.length ? M.list.at(-1)[1] : 0;
  results.night = { seed, skill, speed, before, from, end, after: { ...after, meter: { ...M, list: undefined } }, afterScream, errors: errs };
  say({ ok: before.made === 0 && before.facts.context === 'not started', name: 'night: the real game with the hook makes no sound and no sound context before the first key',
    detail: `?mode=bot, the ${skill} scripted player, seed ${seed}: at rules step ${before.step} with no key pressed ${before.made} contexts were made, state "${before.facts.context}"` });
  say({ ok: end.made === 1 && T.steps > 8 && M.heard > 0 && !f.missing.length && !f.unknown.length && kinds.includes('music') && kinds.includes('steps') && feet.length > 0 && (!T.musicSteps || musics.length > 0) && (!caught || (screams.length === 1 && afterScream > 1e-3)),
    name: 'night: after one key the night sounds to its end: steps, the warning music, and the catch',
    detail: `key pressed at rules step ${from}, then ${speed} body steps a picture; the night ended "${n.reason}"${caught ? ' by ' + n.caughtBy : ''} at ${n.clock}; ${T.steps} lists played, of ${kinds.length} kinds (${kinds.map((k) => `${k} ${T.whats[k]}`).join(', ')}); ${cues.length} different cues started (${feet.length} of footsteps), ${f.dropped} dropped, ${f.missing.length} missing, ${f.unknown.length} kinds not known; most at once: ${T.loopsMost} loops, ${T.groupsMost} creatures; `
      + `warning music asked in ${T.musicSteps} lists, started: ${musics.join(', ') || 'none'}; scream: ${screams.join(', ') || 'none'}, highest sample at the way out after it ${afterScream.toFixed(3)}; the way out was above 0.0001 in ${M.heard} of ${M.blocks} tenths of a second, highest sample ${M.top.toFixed(3)}; context "${end.state}" at ${f.rate} Hz` });
  say({ ok: !after.facts.loops.length && !after.facts.groups.length && quietEnd < 1e-2, name: 'night: back at the title nothing is left sounding', detail: `${after.facts.loops.length} loops, ${after.facts.groups.length} creatures sounding, the last tenth of a second at the way out ${quietEnd.toExponential(1)}; the title's line: "${after.line}"` });
  say({ ok: !errs.length, name: 'night: no page error in the night', detail: errs.length ? errs.slice(0, 5).join(' | ') : 'none' });
}
if (!only || only.includes('live')) { try { await live(); } catch (e) { say({ ok: false, name: 'the live part ran', detail: String(e).slice(0, 600) }); } }
if (!only || only.includes('night')) { try { await night(); } catch (e) { say({ ok: false, name: 'the night part ran', detail: String(e).slice(0, 600) }); } }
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
say({ ok: !errors.length, name: 'no page error', detail: errors.length ? errors.slice(0, 5).join(' | ') : 'none' });

const failed = lines.filter((l) => !l.ok).length;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/sound-check.json'), JSON.stringify({ pass: !failed, lines, results }, null, 1));
console.log(`\nsound:check ${failed ? 'FAIL' : 'PASS'}: ${lines.length - failed} of ${lines.length} lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.`);
await browser.close(); await site.close();
process.exit(failed ? 1 : 0);
