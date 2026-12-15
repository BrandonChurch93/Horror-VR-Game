// Shared by the hand-play check (tools/play.mjs and tools/play-*.mjs): a night opened in the test browser and driven with the
// real keys and mouse, a record of every step of the rules taken in the page, and waits that count the game's steps, never seconds.
//
// Waiting. The game steps the rules four times a second of game time; on a slow machine a picture can take seconds and the game
// then gives fewer pictures, not a slower rule. So every wait here is "until the record shows X, or until N more steps of the
// rules have gone by", counted by the night builder's waits (tools/lib/play.mjs) on the game's own clock of steps. The only
// real-time number is that file's long limit, which ends a wait if the page has died.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';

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

// the Play setting the lines are run on: `desktop` (what the game picks by itself) or `quest` (npm run play -- --tier quest)
export let SETTING = 'desktop';
export const setSetting = (t) => { SETTING = t; };
const tag = () => (SETTING === 'desktop' ? '' : '-' + SETTING);
export async function openSite({ dist = true } = {}) {
  const site = await serve({ dist }), browser = await launch();
  return { site, browser, close: async () => { await browser.close(); await site.close(); } };
}

// One page with the game at the title. look: 'quick', 'full' or 'sheet'. extra: more of the address (mode, bot, speed).
export async function openPage(ctx, seed, look = 'quick', extra = {}) {
  const L = LOOKS[look];
  const { page, errors, info } = await openGame(ctx.browser, ctx.site.url, { mode: 'live', seed, tune: 0, ...(SETTING === 'desktop' ? {} : { tier: SETTING }), ...L.q, ...extra }, L.size);
  // the record: one entry for every step of the rules, written by the game's own hook for tests (window.__game.onSounds)
  await page.evaluate(() => {
    const rec = (window.__hand = { steps: [], nights: 0 });
    window.__game.onSounds((sounds, told, session) => {
      const s = session.state(), b = session.body.state;
      rec.body = b;                                               // the body's own state, live: where the player stands between two steps of the rules
      rec.steps.push({
        step: s.step, t: s.t, night: session.seed, x: b.x, z: b.z, yaw: b.yaw, pitch: b.pitch, eye: +b.eye.toFixed(3), prompt: b.prompt, said: b.steps < b.saidUntil ? b.said : '',
        player: s.player, faults: s.faults, effects: s.effects, lit: s.lit, resting: s.resting, over: s.over, result: s.result,
        // the step's list of sounds, as the game gives it (`list`: [{ what, ... }]) and the same by name (`sounds`: { what: [entries] })
        creatures: s.creatures, list: sounds, sounds: sounds.reduce((o, q) => { (o[q.what] ??= []).push(q); return o; }, {}), told,
      });
      if (rec.arm) rec.arm(s.step);                               // a start counted in steps of the rules: see walkFrom below
    });
  });
  // the waits are the night builder's (tools/lib/play.mjs): they count the game's own steps (60 body steps to a second of game
  // time), never seconds, and say how many pictures and steps went by. One step of the rules is DT seconds of game time.
  const K = await playing(page), G = K.G;
  const sent = {};                                                // how many times this check has sent each key up
  const P = {
    page, errors, info, seed, look, size: L.size, K,
    G,
    screen: () => G(() => window.__game.screen()),
    night: () => G(() => window.__game.night()),
    things: () => G(() => window.__game.things()),
    // the last step of the rules on record (null before the first)
    last: () => G(() => { const s = window.__hand.steps; return s.length ? s[s.length - 1] : null; }),
    stepNow: () => G(() => { const s = window.__hand.steps; return s.length ? s[s.length - 1].step : 0; }),
    // the last step on record and what is on the screen in words, in one call
    now: () => G(() => { const s = window.__hand.steps; return { ...(s.length ? s[s.length - 1] : {}), screen: window.__game.screen(), clock: window.__game.clock() }; }),
    // the sounds called `name` in the steps' lists from step `a` to step `b` (inclusive): [{ step, t, ...the sound's own fields }]
    heard: (name, a = 0, b = 1e9) => G(([name, a, b]) => window.__hand.steps.filter((e) => e.step >= a && e.step <= b && e.sounds[name]).flatMap((e) => [].concat(e.sounds[name]).map((s) => ({ step: e.step, t: e.t, ...(typeof s === 'object' ? s : { value: s }) }))), [name, a, b]),
    // the record from step `from` on (inclusive)
    record: (from = 0) => G((f) => window.__hand.steps.filter((s) => s.step >= f), from),
    // waits until fn(record entry, arg) is true for a step of the rules at or after `from` (default: the step now), or until
    // `steps` more steps of the rules have gone by. Returns that entry, or null. P.took says what the last wait took.
    async until(fn, arg, steps = 40, from = null) {
      const f = from ?? (await P.stepNow());
      const src = `(a) => { const fn = ${fn.toString()}; for (const e of window.__hand.steps) { if (e.step < a.from) continue; if (fn(e, a.arg)) { window.__hand.hit = e; return true; } } return false; }`;
      await G(() => { window.__hand.hit = null; });
      P.took = await K.within({ toString: () => src }, { from: f, arg: arg ?? null }, steps * DT);
      return P.took.ok ? G(() => window.__hand.hit) : null;
    },
    // waits for `steps` more steps of the rules
    async steps(steps) { P.took = await K.pass(steps * DT); return P.stepNow(); },
    // waits for a truth about the page that is not in the record (the screen's words, the phase), for at most `steps` steps of the rules
    async screenIs(fn, arg, steps = 40) { P.took = await K.within(fn, arg, steps * DT); return P.took.ok; },
    // keys: a real key down, a real key up, each seen by the page before the call returns
    down: (code) => K.down(code), up: (code) => K.up(code),
    // a press and a release sent together, so the key is down for one body step even between two slow pictures (the game keeps
    // a press until it has been read once); returns when the page has seen the release
    async tap(code) {
      if (!(code in sent)) sent[code] = await G((k) => window.__t.up[k] ?? 0, code);
      const n = ++sent[code], a = page.keyboard.down(code), b = page.keyboard.up(code); await a; await b;
      return page.waitForFunction(([k, n]) => (window.__t.up[k] ?? 0) >= n, [code, n], { timeout: WALL }).then(() => true, () => false);
    },
    click: () => K.click(L.size.width / 2, L.size.height / 2),
    // a walk from a counted start. A key reaches the page between two pictures, and where between two steps of the rules that
    // falls hangs on the machine's clock; a body walks up to a step's length (walk 2 m/s, a step of 0.25 s: 0.5 m) before the
    // rules look again, so the place the rules find it at would differ from run to run. Here the key is set down, and in the
    // game's own hook, right after the first step of the rules at which the page has seen the key, the player is stood at
    // (x, z) facing (fx, fz) again: the walk starts on a step of the rules every time. Returns that step's number, or null.
    async walkFrom(code, x, z, fx, fz) {
      const n = await G((k) => window.__t.down[k] ?? 0, code);
      await G(([k, n, x, z, fx, fz]) => { const r = window.__hand; r.started = null; r.arm = (step) => { if ((window.__t.down[k] ?? 0) > n) { r.arm = null; r.putAgain = window.__game.put(x, z, fx, fz); r.started = step; } }; }, [code, n, x, z, fx, fz]);
      await K.down(code);
      return page.waitForFunction(() => window.__hand.started !== null && { step: window.__hand.started }, null, { timeout: WALL }).then((h) => h.jsonValue()).then((v) => v.step, () => null);
    },
    // tests' own: stands the player at a place, facing a point
    put: (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]),
    // from the title: a click, and the night is on. Returns false if it did not start.
    async start() {
      await P.click();
      const ok = await P.screenIs(() => window.__game.screen().phase === 'night', null, 40);
      if (ok) await P.screenIs(() => window.__hand.steps.length >= 2, null, 8);
      return ok;
    },
    // one call that waits in the page, picture by picture: until fn(the night's state, arg) is true, and then `frames` more
    // pictures have been drawn. Gives up after `most` pictures (a count of pictures, not of seconds).
    settle: (fn, arg, frames = 2, most = 80) => G(({ src, arg, frames, most }) => new Promise((done) => {
      const f = (0, eval)('(' + src + ')'); let n = 0, ok = -1;
      const tick = () => { n++; if (ok < 0 && f(window.__game.night(), arg)) ok = n; if (ok >= 0 && n >= ok + frames) return done({ ok: true, pictures: n }); if (n >= most) return done({ ok: false, pictures: n }); requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { src: fn.toString(), arg: arg ?? null, frames, most }),
    // the picture on the screen now, as a PNG in memory; with a name it is also kept in out/play/
    async png(name) { const b = await page.screenshot({ type: 'png' }); if (name) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, name + tag() + '.png'), b); } return b; },
    async shot(name) { fs.mkdirSync(OUT, { recursive: true }); const file = path.join(OUT, name + tag() + '.png'); await page.screenshot({ path: file, type: 'png' }); return file; },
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
      const l = { kind, id, setting: SETTING, what, result: ok ? 'PASS' : 'FAIL', measured, ...more };
      lines.push(l);
      console.log(`${l.result}  ${kind}/${id}  ${what}  ${JSON.stringify(measured)}`);
      return ok;
    },
    skip(id, what, why) { const l = { kind, id, setting: SETTING, what, result: 'NOT TESTED', measured: {}, why }; lines.push(l); console.log(`NOT TESTED  ${kind}/${id}  ${what}  ${why}`); },
  };
}

// A line that fails gets three tries with the wait lengthened in steps: attempt(k) is given the multiplier 1, 2, 4 and returns
// { ok, ... }. Says which try passed, or that all three failed (a real fault, not a slow machine).
export async function tries(attempt, n = 3) {
  let last = null;
  const before = [];                                                          // what each failed try said, so that a pass at a later try still tells what failed first
  const told = (l, k) => {
    const f = l.parts ? Object.entries(l.parts).filter(([, v]) => !v).map(([p]) => p) : undefined;
    const what = f ? Object.fromEntries(f.filter((p) => l[p] && typeof l[p] === 'object').map((p) => [p, l[p]])) : undefined;   // what the try measured for each part that was false
    return { wait: 2 ** k, error: l.error, partsFalse: f, whatThosePartsMeasured: what && Object.keys(what).length ? what : undefined, starts: typeof l.starts === 'string' ? l.starts : undefined };
  };
  for (let k = 0; k < n; k++) {
    try { last = await attempt(2 ** k, k); } catch (e) { last = { ok: false, error: String(e.message ?? e).split('\n')[0] }; }
    if (last.ok) return { ...last, tries: k + 1, slow: k > 0 ? 'passed only with a longer wait: a slow machine, not a fault' : undefined, earlierTries: before.length ? before : undefined };
    if (k < n - 1) before.push(told(last, k));
  }
  return { ...last, tries: n, slow: 'failed three times with the wait doubled each time: not a slow machine', earlierTries: before.length ? before : undefined };
}

export const round = (v, d = 2) => (typeof v === 'number' ? +v.toFixed(d) : v);
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// merges a kind's lines into out/play.json (the other kinds' lines stay)
// part: true when only some of the kind's lines were run (--who): those lines replace their namesakes, the others stay
// things: with part, the codes of the things that were run (--who H2,H9 in the kind hidesee): every line of such a thing
// goes, not only the namesakes, so a line the new run no longer gives (another creature, another place) does not stay behind
export function saveLines(kind, lines, run, part = false, things = null) {
  const file = path.join(ROOT, 'out/play.json');
  const all = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const l of lines) l.commit = run.commit;                               // the commit each line ran on
  const ids = new Set(lines.map((l) => l.id));
  all.lines = [...(all.lines ?? []).filter((l) => l.kind !== kind || (l.setting ?? 'desktop') !== SETTING || (part && !ids.has(l.id) && !(things && things.includes(String(l.id).split('-')[0])))), ...lines];
  if (part) { const rest = all.lines.filter((l) => l.kind === kind && (l.setting ?? 'desktop') === SETTING); run = { ...run, pass: rest.filter((l) => l.result === 'PASS').length, fail: rest.filter((l) => l.result === 'FAIL').length, notCounted: rest.filter((l) => l.result === 'NOT COUNTED').length, inPart: true }; }
  all.run = { ...(all.run ?? {}), [kind + (SETTING === 'desktop' ? '' : '@' + SETTING)]: { setting: SETTING, ...run } };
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

// ---- reading a picture (no picture library in the repo's packages: a blank page of the test browser reads the PNG) ----
// read(ctx, png, { name: [x0, y0, x1, y1] }) with the corners as parts of the frame (0 to 1). For each part: its size, the mean
// brightness (0 to 255, Rec. 709 weights on the picture's own values), the share of it brighter than 16 of 255 ("not black":
// 16 is black in video levels), the brightness 95 in 100 points stay under, and a small 32 by 18 picture of brightness for telling
// two pictures apart. grow: { name: [times bigger, times brighter] } also gives that part back as a PNG (for reading words).
export async function read(ctx, png, parts, grow = {}) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ b64, parts, grow }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const out = { width: img.width, height: img.height, parts: {} };
    for (const [name, [fx0, fy0, fx1, fy1]] of Object.entries(parts)) {
      const x0 = Math.round(fx0 * img.width), y0 = Math.round(fy0 * img.height), w = Math.max(1, Math.round((fx1 - fx0) * img.width)), h = Math.max(1, Math.round((fy1 - fy0) * img.height));
      const d = g.getImageData(x0, y0, w, h).data, n = w * h, hist = new Uint32Array(256), TW = 32, TH = 18, sum = new Float64Array(TW * TH), cnt = new Uint32Array(TW * TH);
      let total = 0, over = 0, red = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        total += l; if (l > 16) over++; hist[Math.min(255, Math.round(l))]++;
        const k = Math.min(TH - 1, Math.floor(y * TH / h)) * TW + Math.min(TW - 1, Math.floor(x * TW / w)); sum[k] += l; cnt[k]++;
      }
      let p95 = 0, acc = 0; for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= n * 0.95) { p95 = v; break; } }
      const part = { px: [x0, y0, w, h], mean: +(total / n).toFixed(1), notBlack: +(over / n).toFixed(3), p95, thumb: Array.from(sum, (v, k) => Math.round(v / Math.max(1, cnt[k]))) };
      if (grow[name]) {
        const [times, gain] = grow[name], c2 = document.createElement('canvas'); c2.width = w * times; c2.height = h * times;
        const g2 = c2.getContext('2d'); g2.imageSmoothingQuality = 'high'; g2.filter = `brightness(${gain})`; g2.drawImage(c, x0, y0, w, h, 0, 0, w * times, h * times);
        part.png = c2.toDataURL('image/png').split(',')[1];
      }
      out.parts[name] = part;
    }
    return out;
  }, { b64: png.toString('base64'), parts, grow });
}
// The share of a picture brighter than 16 of 255, split (asked by the lead, Dec 12, 5:48 and 8:17 AM MT, for the view from inside a
// hiding spot): the hide's own green mark (its two bars), the words outside the hide's band of view (there the screen holds only
// the prompt), and the rest, which is the room (and the dot in the middle). Brighter than 16 is as in read(): Rec. 709 brightness.
// Green is my rule: the green value over 1.25 times the red and over 1.25 times the blue and at least 8 over both. The band is the
// outer edges of config/rules.json stage.hide.band, in hundredths of the height. The same rule as tools/play-bars.py.
export async function roomShare(ctx, png, band = [rules.stage?.hide?.band?.[0] ?? 38, rules.stage?.hide?.band?.[3] ?? 62]) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ b64, band }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const w = img.width, h = img.height, d = g.getImageData(0, 0, w, h).data, n = w * h;
    let over = 0, green = 0, outside = 0;
    for (let y = 0; y < h; y++) {
      const inBand = y >= band[0] / 100 * h && y < band[1] / 100 * h;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4, r = d[i], gr = d[i + 1], b = d[i + 2];
        if (0.2126 * r + 0.7152 * gr + 0.0722 * b > 16) {
          over++;
          if (gr > 1.25 * r && gr > 1.25 * b && gr - r >= 8 && gr - b >= 8) green++;
          else if (!inBand) outside++;
        }
      }
    }
    const f = (v) => +(v / n).toFixed(4);
    // The same count with the grain averaged away (the lead's ruling of Dec 13, 9:57 PM MT: the line counts the room, not the
    // grain). On the desktop setting a fine grain lies over the dark (about 4.5 of 255, other in each picture) and lifts single
    // pixels of a flat dark wall over 16. The room's pixels are those the count above takes for the room: inside the band and not
    // green (as drawn). Each of them gets the mean brightness of the room's pixels in the 7 by 7 round it (pixels outside the
    // band, green ones and those beyond the picture's edge are left out of the mean, so neither the words nor a bar leaks in),
    // and is counted when that mean is over 16.
    const l = new Float32Array(n), m = new Float32Array(n);
    for (let y = 0; y < h; y++) {
      const inBand = y >= band[0] / 100 * h && y < band[1] / 100 * h;
      for (let x = 0; x < w; x++) {
        const k = y * w + x, i = k * 4, r = d[i], gr = d[i + 1], b = d[i + 2], v = 0.2126 * r + 0.7152 * gr + 0.0722 * b;
        if (inBand && !(v > 16 && gr > 1.25 * r && gr > 1.25 * b && gr - r >= 8 && gr - b >= 8)) { m[k] = 1; l[k] = v; }
      }
    }
    const box = (src) => {   // the sum over the 7 by 7, nothing beyond the edge
      const t = new Float64Array(n), o = new Float64Array(n);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let k = Math.max(0, x - 3); k <= Math.min(w - 1, x + 3); k++) s += src[y * w + k]; t[y * w + x] = s; }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let k = Math.max(0, y - 3); k <= Math.min(h - 1, y + 3); k++) s += t[k * w + x]; o[y * w + x] = s; }
      return o;
    };
    const sumL = box(l), sumM = box(m);
    let room = 0; for (let k = 0; k < n; k++) if (m[k] && sumL[k] / sumM[k] > 16) room++;
    return { brighterThan16: f(over), theGreenBars: f(green), theWordsOutsideTheBand: f(outside), withoutTheBarsAndTheWords: f(over - green - outside), bandInHundredths: band,
      withTheGrainAveragedAway: { how: 'of the pixels inside the band and not green, those whose mean brightness with the like pixels in the 7 by 7 round them is over 16 of 255, as a share of the whole view', withoutTheBarsAndTheWords: f(room) } };
  }, { b64: png.toString('base64'), band });
}
// The view through a gap (a hiding spot's view is a band across the frame, the rest masked black). rows: [first, last + 1] of
// the band in pixels, or null to find it in this picture (the rows where three points in ten or more are brighter than 16:
// use a picture with the room's light on). Measured in the middle half of the band, away from its soft edges: the mean
// brightness, the share of points brighter than 16, and `edges`: of all pairs of squares of 8 pixels side by side, the share
// whose brightness differs by more than 8 of 255 (one flat wall gives none).
export async function band(ctx, png, rows = null) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ b64, rows }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const W = img.width, H = img.height, d = g.getImageData(0, 0, W, H).data, l = new Float32Array(W * H);
    for (let k = 0; k < W * H; k++) l[k] = 0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2];
    if (!rows) {
      let y0 = -1, y1 = -1;
      for (let y = 0; y < H; y++) { let n = 0; for (let x = 0; x < W; x++) if (l[y * W + x] > 16) n++; if (n >= 0.3 * W) { if (y0 < 0) y0 = y; y1 = y + 1; } }
      if (y0 < 0) return { rows: null };
      rows = [y0, y1];
    }
    const q = Math.floor((rows[1] - rows[0]) / 4), a = rows[0] + q, b = rows[1] - q;
    let sum = 0, over = 0, n = 0;
    for (let y = a; y < b; y++) for (let x = 0; x < W; x++) { const v = l[y * W + x]; sum += v; if (v > 16) over++; n++; }
    const C = 8, SW = Math.floor(W / C), SH = Math.floor((b - a) / C), sq = new Float32Array(SW * SH);
    for (let j = 0; j < SH; j++) for (let i = 0; i < SW; i++) { let t = 0; for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) t += l[(a + j * C + y) * W + i * C + x]; sq[j * SW + i] = t / (C * C); }
    let pairs = 0, edge = 0;
    for (let j = 0; j < SH; j++) for (let i = 0; i + 1 < SW; i++) { pairs++; if (Math.abs(sq[j * SW + i] - sq[j * SW + i + 1]) > 8) edge++; }
    return { rows, shareOfTheFrame: +((rows[1] - rows[0]) / H).toFixed(3), mean: +(sum / n).toFixed(1), brighterThan16: +(over / n).toFixed(3), edges: pairs ? +(edge / pairs).toFixed(3) : 0 };
  }, { b64: png.toString('base64'), rows });
}
// Words drawn on the picture, in one part of the frame: how far their ink stands from what is behind them. The ground is the
// middle value of the part's brightness; the ink is the mean of the 3 points in 100 furthest from it; the ratio is that of
// the two as light (the sRGB curve taken off, 0.05 added to each, the brighter over the darker: the ratio the web's
// accessibility rules use, where 4.5 to 1 is asked of small words). Also gives the part back three times bigger, for the reader of words.
export async function ink(ctx, png, part) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ b64, part }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const x0 = Math.round(part[0] * img.width), y0 = Math.round(part[1] * img.height), w = Math.round((part[2] - part[0]) * img.width), h = Math.round((part[3] - part[1]) * img.height);
    const d = g.getImageData(x0, y0, w, h).data, l = new Float32Array(w * h);
    for (let k = 0; k < w * h; k++) l[k] = 0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2];
    const sorted = Float32Array.from(l).sort(), ground = sorted[Math.floor(sorted.length / 2)];
    const far = Array.from(l, (v) => Math.abs(v - ground)).sort((a, b) => b - a), cut = far[Math.floor(far.length * 0.03)];
    let sum = 0, n = 0; for (const v of l) if (Math.abs(v - ground) >= cut && cut > 0) { sum += v; n++; }
    const inkLevel = n ? sum / n : ground, lin = (v) => { const u = v / 255; return u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4; };
    const a = lin(inkLevel) + 0.05, b = lin(ground) + 0.05;
    const c2 = document.createElement('canvas'); c2.width = w * 3; c2.height = h * 3; const g2 = c2.getContext('2d'); g2.imageSmoothingQuality = 'high'; g2.drawImage(c, x0, y0, w, h, 0, 0, w * 3, h * 3);
    return { ground: +ground.toFixed(1), ink: +inkLevel.toFixed(1), ratio: +(Math.max(a, b) / Math.min(a, b)).toFixed(2), png: c2.toDataURL('image/png').split(',')[1] };
  }, { b64: png.toString('base64'), part });
}
// What differs between two pictures of the same view, in one part of the frame: both are reduced to squares of `cell` pixels
// (the tablet's picture has grain, which a square's mean smooths away) and a square counts as changed when its brightness
// differs by more than `by` of 255. Gives the share of the part that changed, the box round the changed squares (parts of the
// part, 0 to 1), and over the changed squares only: the mean and the greatest difference and the mean brightness in each picture.
// Beside them, whatever `by` is (the lead's ruling of Dec 14, 1:38 AM MT): `strongest12`, the mean of the 12 squares that differ
// most, `twelfth`, the twelfth of them, and `sixteenOrMore`, how many squares differ by 16 or more.
// The second answer beside a made-out line (the lead's rulings of Dec 14, 1:38 and 2:00 AM MT), for a `differ` made with squares of
// 4 pixels over 12 of 255: twelve squares or more, as the line, and the 12 squares that differ most differ by 16 or more in
// the mean. It cannot fail where the line passes and does not fall when more of a figure shows with weaker squares. `fair`:
// whether the pair is one the line counts at all. The line's own answer is never changed by it.
export const SECOND_WORDS = 'Beside each line, not changing it, a second answer (`second`, the lead\'s ruling of Dec 14, 1:38 AM MT): twelve squares or more over 12, and the 12 squares that differ most (`strongest12`, with the `twelfth`) differ by 16 or more in the mean; `sixteenOrMore` is how many squares differ by 16 or more.';
export function second(d, fair = true) {
  if (!d) return null;
  const one = fair && d.changed >= 12 && d.meanDifference >= 16, two = fair && d.changed >= 12 && d.strongest12 >= 16;
  return { strongest12: d.strongest12, twelfth: d.twelfth, sixteenOrMore: d.sixteenOrMore, answer: two ? 'PASS' : 'FAIL', differsFromTheLine: one !== two };
}
export const secondSaid = (d, fair = true) => { const s = second(d, fair); return s ? `strongest 12 ${s.strongest12} (twelfth ${s.twelfth}), 16 or more ${s.sixteenOrMore}, second ${s.answer}${s.differsFromTheLine ? ' OTHER THAN THE LINE' : ''}` : 'no pair'; };
export async function differ(ctx, pngA, pngB, part, cell = 4, by = 12) {
  if (!ctx.eye) { ctx.eye = await ctx.browser.newPage(); await ctx.eye.goto('about:blank'); }
  return ctx.eye.evaluate(async ({ a, b, part, cell, by }) => {
    const grid = async (b64) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const x0 = Math.round(part[0] * img.width), y0 = Math.round(part[1] * img.height), w = Math.round((part[2] - part[0]) * img.width), h = Math.round((part[3] - part[1]) * img.height);
      const d = g.getImageData(x0, y0, w, h).data, W = Math.floor(w / cell), H = Math.floor(h / cell), out = new Float64Array(W * H);
      for (let y = 0; y < H * cell; y++) for (let x = 0; x < W * cell; x++) { const i = (y * w + x) * 4; out[Math.floor(y / cell) * W + Math.floor(x / cell)] += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / (cell * cell); }
      return { W, H, v: out };
    };
    const A = await grid(a), B = await grid(b);
    let n = 0, sum = 0, most = 0, la = 0, lb = 0, bx0 = A.W, by0 = A.H, bx1 = -1, by1 = -1, noise = 0, n16 = 0;
    const difs = new Float64Array(A.v.length);
    for (let k = 0; k < A.v.length; k++) {
      const dif = Math.abs(A.v[k] - B.v[k]); noise += dif; difs[k] = dif; if (dif >= 16) n16++;
      if (dif > by) { n++; sum += dif; most = Math.max(most, dif); la += A.v[k]; lb += B.v[k]; const x = k % A.W, y = Math.floor(k / A.W); bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
    }
    const r = (v) => +v.toFixed(1);
    difs.sort(); const top = Array.from(difs.subarray(Math.max(0, difs.length - 12))).reverse();   // the 12 that differ most, the greatest first
    return { squares: A.v.length, squarePixels: cell, changed: n, share: +(n / A.v.length).toFixed(4), meanDifferenceOfAll: r(noise / A.v.length),
      strongest12: top.length === 12 ? r(top.reduce((x, y) => x + y, 0) / 12) : null, twelfth: top.length === 12 ? r(top[11]) : null, sixteenOrMore: n16,
      box: n ? [bx0 / A.W, by0 / A.H, (bx1 + 1) / A.W, (by1 + 1) / A.H].map((v) => +v.toFixed(3)) : null,
      meanDifference: n ? r(sum / n) : 0, greatestDifference: r(most), brightnessInFirst: n ? r(la / n) : null, brightnessInSecond: n ? r(lb / n) : null };
  }, { a: pngA.toString('base64'), b: pngB.toString('base64'), part, cell, by });
}
// a word on how far a long kind has got, to the terminal only (never part of a line)
// several nights at once, each on a page of its own: the waits count the game's steps, so a page that draws more slowly
// because others are drawing gives the same answers. Results come back in the order of `items`.
export async function pool(items, most, fn) {
  const out = new Array(items.length); let next = 0;
  await Promise.all(Array.from({ length: Math.min(most, items.length) }, async () => { while (next < items.length) { const i = next++; out[i] = await fn(items[i], i); } }));
  return out;
}
// A page whose pictures the check can take one by one (for motion judged from frames in a row). Nothing of the game is edited:
// a script of the check's own runs in the page before the game loads and does two things.
//   the clock   the game is handed the time of each picture by the browser. Here the check hands it a time of its own instead:
//               `window.__frames.inc` seconds on for every picture (null: the real time, as a player gets it; 0: time stands
//               still and the same instant is drawn again). So a catch can be stepped a tenth of a second at a time and each
//               instant held while its picture is taken, on any machine, the same every time. `hold` names a phase of the
//               game (`caught`): the clock is stopped by itself in the picture in which the game enters it.
//   the scene   three.js tells a listener called __THREE_DEVTOOLS__ about each scene it makes; the check keeps the scene, so
//               that one object (a creature, by its name in the scene) can be left out of a picture and put back: the same
//               instant with and without it, compared, is how much of the picture the creature covers.
// Use: openPage(framesCtx(ctx), seed, look, extra); then framesOf(P).
export function framesCtx(ctx) {
  return { ...ctx, browser: { newPage: async (o) => {
    const page = await ctx.browser.newPage(o);
    await page.addInitScript(() => {
      const t = new EventTarget(), F = (window.__frames = { scenes: [], inc: null, hold: null, held: false, pictures: 0, v: 0 });
      t.addEventListener('observe', (e) => { if (e.detail?.isScene) F.scenes.push(e.detail); });
      window.__THREE_DEVTOOLS__ = t;
      const raf = window.requestAnimationFrame.bind(window); let lastReal = null;
      window.requestAnimationFrame = (cb) => raf((ms) => {
        if (ms !== lastReal) { F.v += F.inc === null ? (lastReal === null ? 0 : ms - lastReal) : F.inc * 1000; lastReal = ms; F.pictures++; }
        cb(F.v);
        if (F.hold && !F.held && window.__game?.night?.().phase === F.hold) { F.inc = 0; F.held = true; window.__game.speed?.(1); }   // (a scripted night: back to one picture for each instant)
      });
    });
    return page;
  } } };
}
export function framesOf(P) {
  const G = P.G;
  const wait = (n) => G((n) => new Promise((done) => { const to = window.__frames.pictures + n; const tick = () => (window.__frames.pictures >= to ? done(window.__frames.pictures) : requestAnimationFrame(tick)); requestAnimationFrame(tick); }), n);
  return {
    wait,
    // seconds of game time for every picture from now on (null: real time)
    pace: (inc) => G((inc) => { window.__frames.inc = inc; }, inc),
    // stop the clock by itself in the picture in which the game enters this phase
    holdAt: (phase) => G((p) => { window.__frames.hold = p; window.__frames.held = false; }, phase),
    held: () => G(() => window.__frames.held),
    // time on by `seconds`, in one picture, and stopped again
    async on(seconds) { await G((s) => { const F = window.__frames, p = F.pictures; F.inc = s; const tick = () => { if (F.pictures > p) F.inc = 0; else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, seconds); return wait(3); },
    // `n` pictures of `inc` seconds each, counted in the page itself (so the same number every time, whatever the machine),
    // then the clock stopped again. Ends early, the clock left stopped, if the hold has stopped it.
    go: (n, inc) => G(([n, inc]) => new Promise((done) => {
      const F = window.__frames, p0 = F.pictures; F.inc = inc;
      const tick = () => { if (F.held) return done({ pictures: F.pictures - p0, held: true }); if (F.pictures - p0 >= n) { F.inc = 0; return done({ pictures: F.pictures - p0, held: false }); } requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), [n, inc]),
    // the clock, stopped, is brought to the edge of a step of the rules: on by 5 ms a picture until the game's step number
    // changes. What follows then falls in the same pictures every time, to 5 ms.
    align: () => G(() => new Promise((done) => {
      const F = window.__frames, H = window.__hand.steps, s0 = H.length, p0 = F.pictures; F.inc = 0.005;
      const tick = () => { if (H.length !== s0 || F.pictures - p0 > 120) { F.inc = 0; done({ pictures: F.pictures - p0, stepsMore: H.length - s0, t: H.length ? H[H.length - 1].t : null }); } else requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    })),
    // a step of the rules for every picture (0.25 s) until the night's clock reads `t` or more, then stopped
    toTime: (t) => G((t) => new Promise((done) => {
      const F = window.__frames, H = window.__hand.steps, p0 = F.pictures, now = () => (H.length ? H[H.length - 1].t : 0);
      if (now() >= t) { F.inc = 0; return done({ t: now(), pictures: 0 }); }
      F.inc = 0.25;
      const tick = () => { if (now() >= t || window.__game.night().over || F.pictures - p0 > 4000) { F.inc = 0; done({ t: now(), pictures: F.pictures - p0 }); } else requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), t),
    // leave the object called `name` (under the scene's group `group`) out of the drawing, or put it back. Its lights stay.
    // where an object of the scene is, by the names on the way to it: { visible, x, y, z } or null
    where: (...names) => G((names) => { for (const sc of window.__frames.scenes) { let o = sc; for (const n of names) o = o?.children.find((c) => c.name === n); if (o) { const p = o.getWorldPosition(o.position.clone()); return { visible: o.visible, x: +p.x.toFixed(3), y: +p.y.toFixed(3), z: +p.z.toFixed(3), parts: o.children.map((c) => ({ visible: c.visible, y: +c.position.y.toFixed(3), rx: +c.rotation.x.toFixed(3), rz: +c.rotation.z.toFixed(3) })).slice(0, 6) }; } } return null; }, names),
    show: (group, name, on) => G(([group, name, on]) => {
      let n = 0;
      for (const sc of window.__frames.scenes) { const g = sc.children.find((c) => c.name === group), o = g?.children.find((c) => c.name === name); if (!o) continue;
        o.traverse((q) => { if (q.isLight) return; if (on) q.layers.set(0); else q.layers.set(31); n++; }); }
      return n;
    }, [group, name, on]),
  };
}
export const say = (...a) => process.stderr.write(`   . ${a.join(' ')}\n`);
// how far apart two small pictures of brightness are: the mean difference, 0 to 255 (0: the same picture)
export const apart = (a, b) => +(a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length).toFixed(1);
// the share of the small picture's squares that changed by more than `by`
export const changed = (a, b, by = 12) => +(a.filter((v, i) => Math.abs(v - b[i]) > by).length / a.length).toFixed(3);

// reads the words in a PNG with the machine's `tesseract`, if it has one (it is not one of the repo's packages; without it
// the words are UNKNOWN and the caller says so). Returns the words on one line, or null.
import { execFileSync as run0 } from 'node:child_process';
import os from 'node:os';
export function words(pngBase64) {
  const file = path.join(os.tmpdir(), `play-words-${process.pid}.png`);
  try { fs.writeFileSync(file, Buffer.from(pngBase64, 'base64')); return run0('tesseract', [file, '-', '--psm', '6'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().replace(/\s+/g, ' ').trim(); }
  catch { return null; }
  finally { try { fs.unlinkSync(file); } catch {} }
}
// does `text` hold `want` with at most `wrong` letters wrong (a reader of small words on a picture gets a letter wrong now and then)
export function holds(text, want, wrong = 2) {
  if (text == null) return null;
  const t = text.toLowerCase(), w = want.toLowerCase(), n = w.length;
  for (let i = 0; i + n - wrong <= t.length; i++) for (let len = n - wrong; len <= n + wrong; len++) {
    const s = t.slice(i, i + len); if (s.length < len) continue;
    const d = Array.from({ length: s.length + 1 }, (_, a) => [a]); for (let b = 1; b <= n; b++) d[0][b] = b;
    for (let a = 1; a <= s.length; a++) for (let b = 1; b <= n; b++) d[a][b] = Math.min(d[a - 1][b] + 1, d[a][b - 1] + 1, d[a - 1][b - 1] + (s[a - 1] === w[b - 1] ? 0 : 1));
    if (d[s.length][n] <= wrong) return true;
  }
  return false;
}
// where the tablet's picture and its two lines of words sit in the frame, as parts of the frame (measured on pictures of the
// night at 960 by 540 and 1280 by 720, the tablet held up; a little inside the picture's edge)
export const TABLET = { picture: [0.336, 0.365, 0.664, 0.690], words: [0.322, 0.700, 0.680, 0.775], whole: [0.318, 0.320, 0.682, 0.780],
  // the tablet's own dark edge, above and beside the picture: nothing of it is brighter than 16 of 255 unless something stands in front of the tablet
  edgeTop: [0.322, 0.326, 0.678, 0.350], edgeLeft: [0.319, 0.330, 0.327, 0.770], edgeRight: [0.673, 0.330, 0.681, 0.770] };

// What a hiding spot's lines lean on that is not the room's own light: a word in the record, by the lead's ruling, so that a
// reader knows what holds the line up. STATED to the checker; nothing here is measured.
export const LEANS = {
  H22: "the desk's lit panel: a flat white bar on the desk's front that stands for the monitors and stays until they are built (R253; STATED by room builder B through the lead, R252). A figure before the desk is read against it, and it lights the room round it with the room's lights off",
};
