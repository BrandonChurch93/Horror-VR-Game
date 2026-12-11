// Shared by the hand-play check (tools/play.mjs and tools/play-*.mjs): a night opened in the test browser and driven with the
// real keys and mouse, a record of every step of the rules taken in the page, and waits that count the game's steps, never seconds.
//
// Waiting. The game steps the rules four times a second of game time; on a slow machine a picture can take seconds and the game
// then gives fewer pictures, not a slower rule. So every wait here is "until the record shows X, or until N more steps of the
// rules have gone by". The only real-time number is a safety net (60 s plus 4 s a step) that ends a wait if the page has stopped.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, ROOT } from './lib/harness.mjs';

export { ROOT };
export const OUT = path.join(ROOT, 'out/play');
export const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
export const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
export const DT = rules.dt;                         // seconds of game time in one step of the rules
export const stepsFor = (seconds) => Math.round(seconds / DT);

// how the page is drawn. quick: the finished rooms and the air left out, a small window: the test browser then keeps close to
// real time (measured here: 0.3 s a picture against 2.2 s). The rules, the body, the keys and the sounds are the same code.
// full: as a player gets it. Lines about rules and keys use quick; every picture for a sheet is taken in full.
export const LOOKS = {
  quick: { q: { rooms: 0, air: 0 }, size: { width: 640, height: 360 } },
  full: { q: {}, size: { width: 960, height: 540 } },
  sheet: { q: {}, size: { width: 1280, height: 720 } },
};

export async function openSite({ dist = true } = {}) {
  const site = await serve({ dist }), browser = await launch();
  return { site, browser, close: async () => { await browser.close(); await site.close(); } };
}

// One page with the game at the title. look: 'quick', 'full' or 'sheet'. extra: more of the address (mode, bot, speed).
export async function openPage(ctx, seed, look = 'quick', extra = {}) {
  const L = LOOKS[look];
  const { page, errors, info } = await openGame(ctx.browser, ctx.site.url, { mode: 'live', seed, tune: 0, ...L.q, ...extra }, L.size);
  // the record: one entry for every step of the rules, written by the game's own hook for tests (window.__game.onSounds)
  await page.evaluate(() => {
    const rec = (window.__play = { steps: [], nights: 0 });
    window.__game.onSounds((sounds, told, session) => {
      const s = session.state(), b = session.body.state;
      rec.steps.push({
        step: s.step, t: s.t, night: session.seed, x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch, eye: +b.eye.toFixed(3), prompt: b.prompt, said: b.steps < b.saidUntil ? b.said : '',
        player: s.player, faults: s.faults, effects: s.effects, lit: s.lit, resting: s.resting, over: s.over, result: s.result,
        creatures: s.creatures, sounds, told,
      });
    });
  });
  const G = (fn, arg) => page.evaluate(fn, arg);
  const net = (steps) => 60000 + steps * 4000;
  const P = {
    page, errors, info, seed, look, size: L.size,
    G,
    screen: () => G(() => window.__game.screen()),
    night: () => G(() => window.__game.night()),
    things: () => G(() => window.__game.things()),
    // the last step of the rules on record (0 before the first)
    last: () => G(() => { const s = window.__play.steps; return s.length ? s[s.length - 1] : null; }),
    stepNow: () => G(() => { const s = window.__play.steps; return s.length ? s[s.length - 1].step : 0; }),
    // the record from step `from` on (inclusive)
    record: (from = 0) => G((f) => window.__play.steps.filter((s) => s.step >= f), from),
    // waits until fn(record entry, arg) is true for a step at or after `from`, or until `steps` more steps have gone by.
    // Returns that entry, or null.
    async until(fn, arg, steps = 40, from = null) {
      const f = from ?? (await P.stepNow()) + 0;
      const src = `(function(){ const fn = ${fn.toString()}; const arg = ${JSON.stringify(arg ?? null)}; const s = window.__play.steps; for (let i = s.length - 1; i >= 0 && s[i].step >= ${f}; i--) {} ` +
        `for (const e of s) { if (e.step < ${f}) continue; if (fn(e, arg)) return { hit: e }; } const n = s.length ? s[s.length - 1].step : 0; return n >= ${f + steps} ? { hit: null } : null; })()`;
      const h = await page.waitForFunction(src, null, { timeout: net(steps), polling: 50 }).catch(() => null);
      return h ? (await h.jsonValue()).hit : null;
    },
    // waits for `steps` more steps of the rules
    async steps(steps) { const f = await P.stepNow(); await page.waitForFunction(`(window.__play.steps.length ? window.__play.steps[window.__play.steps.length - 1].step : 0) >= ${f + steps}`, null, { timeout: net(steps), polling: 50 }).catch(() => null); return P.stepNow(); },
    // waits for a truth about the page that is not in the record (the screen's words, the phase), for at most `steps` steps of game time
    // when a night is running, else on the safety net alone
    async screenIs(fn, arg, steps = 40) { return page.waitForFunction(fn, arg, { timeout: net(steps), polling: 50 }).then(() => true, () => false); },
    // keys: a real key down, a real key up. tap: both sent together, so the key is down for one body step (the game keeps a
    // key pressed between two pictures until it has been read once).
    down: (code) => page.keyboard.down(code), up: (code) => page.keyboard.up(code),
    async tap(code) { const a = page.keyboard.down(code), b = page.keyboard.up(code); await a; await b; },
    click: () => page.mouse.click(L.size.width / 2, L.size.height / 2),
    // tests' own: stands the player at a place, facing a point
    put: (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]),
    // from the title: a click, and the night is on. Returns false if it did not start.
    async start() {
      await P.click();
      const ok = await P.screenIs(() => window.__game.screen().phase === 'night');
      if (ok) await P.screenIs(() => window.__play.steps.length >= 2);
      return ok;
    },
    async shot(name) { fs.mkdirSync(OUT, { recursive: true }); const file = path.join(OUT, name + '.png'); await page.screenshot({ path: file, type: 'png' }); return file; },
    close: () => page.close(),
  };
  return P;
}

// A kind's lines. line(id, what, ok, measured): one thing, PASS or FAIL, with what was measured.
export function makeLines(kind, seedNote = '') {
  const lines = [];
  return {
    lines,
    line(id, what, ok, measured = {}, more = {}) {
      const l = { kind, id, what, result: ok ? 'PASS' : 'FAIL', measured, ...more };
      lines.push(l);
      console.log(`${l.result}  ${kind}/${id}  ${what}  ${JSON.stringify(measured)}`);
      return ok;
    },
    skip(id, what, why) { const l = { kind, id, what, result: 'NOT TESTED', measured: {}, why }; lines.push(l); console.log(`NOT TESTED  ${kind}/${id}  ${what}  ${why}`); },
  };
}

// A line that fails gets three tries with the wait lengthened in steps: attempt(k) is given the multiplier 1, 2, 4 and returns
// { ok, ... }. Says which try passed, or that all three failed (a real fault, not a slow machine).
export async function tries(attempt, n = 3) {
  let last = null;
  for (let k = 0; k < n; k++) {
    try { last = await attempt(2 ** k, k); } catch (e) { last = { ok: false, error: String(e.message ?? e).split('\n')[0] }; }
    if (last.ok) return { ...last, tries: k + 1, slow: k > 0 ? 'passed only with a longer wait: a slow machine, not a fault' : undefined };
  }
  return { ...last, tries: n, slow: 'failed three times with the wait doubled each time: not a slow machine' };
}

export const round = (v, d = 2) => (typeof v === 'number' ? +v.toFixed(d) : v);
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// merges a kind's lines into out/play.json (the other kinds' lines stay)
export function saveLines(kind, lines, run) {
  const file = path.join(ROOT, 'out/play.json');
  const all = JSON.parse(fs.readFileSync(file, 'utf8'));
  all.lines = [...(all.lines ?? []).filter((l) => l.kind !== kind), ...lines];
  all.run = { ...(all.run ?? {}), [kind]: run };
  fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
}

// ---- places, from the walking grid (data/free.u8, 10 cm squares; data/nav.json gives its size) ----
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const freeGrid = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8')));
export const NAV = { NX: nav.NX, NY: nav.NY, res: nav.res, rooms: nav.rooms, start: nav.start, x: nav.x, y: nav.y, hides: nav.hides, jobs: nav.jobs, switches: nav.switches, noise: nav.noise };
export const isFree = (x, z) => { const i = Math.floor(x / nav.res), j = Math.floor(z / nav.res); return i >= 0 && j >= 0 && i < nav.NX && j < nav.NY && freeGrid[j * nav.NX + i] === 1; };
export const roomAt = (x, z) => map.rooms.find((r) => r.rects.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && z >= y0 && z <= y1))?.id ?? null;
// can a body walk the straight line (every 5 cm free, and 10 cm to each side)
export function clearWalk(x0, z0, x1, z1, side = 0.1) {
  const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz), n = Math.max(1, Math.ceil(len / 0.05)), px = -dz / (len || 1), pz = dx / (len || 1);
  for (let i = 0; i <= n; i++) { const x = x0 + dx * i / n, z = z0 + dz * i / n; if (!isFree(x, z) || !isFree(x + px * side, z + pz * side) || !isFree(x - px * side, z - pz * side)) return false; }
  return true;
}
// the longest straight run along x a body can walk, at least `away` metres from every noise maker and hiding spot door
export function longRun(away = 1.2) {
  let best = null;
  const near = (x, z) => map.noise.some((m) => Math.hypot(m.x - x, m.y - z) < away);
  for (let j = 2; j < nav.NY - 2; j++) {
    const z = (j + 0.5) * nav.res; let from = -1;
    for (let i = 0; i <= nav.NX; i++) {
      const x = (i + 0.5) * nav.res, ok = i < nav.NX && isFree(x, z) && isFree(x, z - 0.2) && isFree(x, z + 0.2) && !near(x, z);
      if (ok && from < 0) from = i;
      if (!ok && from >= 0) { const len = (i - from) * nav.res; if (!best || len > best.len) best = { z: +z.toFixed(2), x0: +((from + 0.5) * nav.res).toFixed(2), x1: +((i - 0.5) * nav.res).toFixed(2), len: +len.toFixed(1), room: roomAt((from + 0.5) * nav.res, z) }; from = -1; }
    }
  }
  return best;
}
// the place with the most room around it (metres to the nearest square a body cannot stand on, or noise maker)
export function openPlace() {
  let best = null;
  for (let j = 10; j < nav.NY - 10; j += 2) for (let i = 10; i < nav.NX - 10; i += 2) {
    const x = (i + 0.5) * nav.res, z = (j + 0.5) * nav.res; if (!isFree(x, z)) continue;
    let r = 0; const top = best ? 8 : 8;
    grow: for (r = 0.2; r < top; r += 0.2) { for (let a = 0; a < 24; a++) { const px = x + Math.cos(a * Math.PI / 12) * r, pz = z + Math.sin(a * Math.PI / 12) * r; if (!isFree(px, pz)) break grow; } }
    const m = Math.min(...map.noise.map((q) => Math.hypot(q.x - x, q.y - z)));
    const room = Math.min(r, m);
    if (!best || room > best.room) best = { x: +x.toFixed(2), z: +z.toFixed(2), room: +room.toFixed(1), in: roomAt(x, z) };
  }
  return best;
}
