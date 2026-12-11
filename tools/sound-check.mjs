// npm run sound:check
// The check of the sound that needs no ears. Opens a blank page of the dev server in the test browser, feeds scripted
// steps (tools/sound-cases.js, written to the table of src/game/SOUNDS.md) through the real sound core into an
// OfflineAudioContext, and measures what a listener would get. Prints PASS or FAIL per line; writes out/sound-check.json.
//   --only music,sides   run some parts only
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';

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
    if (to === this.context.destination && this.context instanceof AC) { const an = (this.context.__ear ??= this.context.createAnalyser()); an.fftSize = 2048; join.call(this, an); }
    return join.call(this, to, ...rest);
  };
  window.__peak = () => { const an = window.__ctx && window.__ctx.__ear; if (!an) return 0; const x = new Float32Array(an.fftSize); an.getFloatTimeDomainData(x); let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); return p; };
`;
const ATTACH = async () => {
  const { attachSound } = await import('/src/audio/index.js');
  const game = { fn: null, onSounds(fn) { this.fn = fn; } };
  const session = { body: { state: { x: 30, z: 21.5, yaw: 0 } } };
  const t0 = performance.now();
  const sound = attachSound(game);
  window.__live = { game, session, sound, t0 };
  // one rules step as the game would give it: the Statue 6 m off with its music, the player walking, a fault near
  window.__step = () => game.fn && game.fn([{ what: 'music', near: [{ who: 'statue', far: 6, within: 16 }] }, { what: 'creature', who: 'statue', mode: 'hunt', still: false, x: 34, z: 17, far: 6 },
    { what: 'steps', pace: 'walk', x: 30, z: 21.5, wet: false }, { what: 'fault', job: 'J4', x: 27, z: 20 }], { player: { flashlight: true, tablet: false }, lit: ['hall'], effects: {} }, session);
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
  const during = await p.evaluate(() => ({ made: window.__made, facts: window.__live.sound.facts(), state: window.__ctx.state }));
  await wait(2500);       // the steps have stopped: after 0.75 s the loops are let go
  const after = await p.evaluate(() => ({ facts: window.__live.sound.facts(), peak: window.__peak() }));
  await p.evaluate(() => window.__live.sound.stop());
  const closed = await p.evaluate(() => window.__ctx.state);
  await p.close();
  out.live = { first, before, built, during, levels, after, closed };
  say({ ok: first.on && before.made === 0 && before.facts.context === 'not started', name: 'live: no sound and no sound context before the player\'s first key or click',
    detail: `attached and given 4 steps with no key pressed: ${before.made} contexts made, state "${before.facts.context}"; all the stand-ins were made ${built} ms after attaching` });
  const loud = Math.max(...levels), quiet = Math.min(...levels);
  say({ ok: during.made === 1 && during.state === 'running' && during.facts.loops.includes('music statue 0') && during.facts.loops.includes('fault J4') && during.facts.groups.includes('creature statue') && !during.facts.missing.length && !during.facts.unknown.length && quiet > 1e-4,
    name: 'live: after one key the same lists sound, through the same core',
    detail: `1 context, "${during.state}" at ${during.facts.rate} Hz; after 16 steps: ${during.facts.loops.length} loops held (${during.facts.loops.join(', ')}), ${during.facts.dropped} dropped, ${during.facts.missing.length} cues missing; highest sample at the way out between ${quiet.toFixed(3)} and ${loud.toFixed(3)} in 12 looks` });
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
if (!only || only.includes('live')) { try { await live(); } catch (e) { say({ ok: false, name: 'the live part ran', detail: String(e).slice(0, 600) }); } }
say({ ok: !errors.length, name: 'no page error', detail: errors.length ? errors.slice(0, 5).join(' | ') : 'none' });

const failed = lines.filter((l) => !l.ok).length;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/sound-check.json'), JSON.stringify({ pass: !failed, lines, results }, null, 1));
console.log(`\nsound:check ${failed ? 'FAIL' : 'PASS'}: ${lines.length - failed} of ${lines.length} lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.`);
await browser.close(); await site.close();
process.exit(failed ? 1 : 0);
