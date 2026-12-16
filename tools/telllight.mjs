// node tools/telllight.mjs       R356 (mail 385 of Dec 15, 2026, way A): the small light at the tell-tale of a fault that cannot be
//                                found in the dark without it (the breaker lever of the Plant room, J1), in the real 3D game in the
//                                real browser. A fault named in config/rules.json stage.tellLight.codes has the light while it is
//                                broken, in step with the blink of its tell-tale, and none while it is not broken
//                                (window.__game.things().tellLight).
//   --seed N                     the night (else the first one, found in Node, whose one fault is the fault tried, for a player
//                                who waits at the map's start)
//   --tier quest | desktop       the setting (else the page's own)
//   --dist                       the built game in dist/ (else the dev server)
//   --place x,up,z               for the test, the line of the fault is given the field `light` with this place (map metres), as a
//                                room may write it: where the light would stand
//   --bar                        the lever's rows against the hand-play checker's line are judged too (else told only)
//   --spare n                    with --bar: the pixels over the level are n in 100 more than wanted, or more (else 0)
//   --candela c --low l --reach r   for a trial, the light's numbers for this run in place of those of config/rules.json
//   --sweep s1,s2,...            for a trial, beside the rows: the same measure in each half of the blink with the light at each
//                                of these strengths (the strength in that half itself, whatever candela and low are); `s@r` is
//                                the strength s with the reach r
// Ends `TELL LIGHT PASS` or `TELL LIGHT FAIL`, exit 0 or 1. Record: out/telllight.json. Pictures: out/work/telllight/.
//
// Whether the lever can be made out by the light is the line of the hand-play checker (npm run play -- --only buttons --who J1,
// tools/play-buttons.mjs: from 1 m, the eyes on the part; its own pixels are those that differ by more than 2 of 255 with and
// without the part while the flashlight is on; with the flashlight off, at least half as many must differ by more than 12, by 16
// or more on the mean). Part 5 takes the same measure here in both halves of the blink and tells the rows; it judges them only
// with --bar, since where the light falls is the room's to set (its `tell`, or `light`). The checker's own run is the one that counts.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers (one
// fault, early; the three wakes put off; the light's strength, to show it is not in the picture with no fault on), `holdAt`
// holds the night at a step, and `own` takes off the record of what the rooms draw themselves. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { ownThings } from '../src/game/own.js';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), PROPS = read('data/props.json'), TL0 = rules.stage.tellLight;
const num = (v) => (v === undefined || !Number.isFinite(Number(v)) ? undefined : Number(v));
const TRIAL = ['candela', 'low', 'reach'].filter((k) => num(a[k]) !== undefined), TL = { ...TL0, ...Object.fromEntries(TRIAL.map((k) => [k, num(a[k])])) };
const SPARE = num(a.spare) ?? 0, SWEEP = a.sweep !== undefined ? String(a.sweep).split(',').map((q) => { const [s, r] = String(q).split('@').map(Number); return [s, r === undefined ? TL.reach : r]; }).filter(([s, r]) => Number.isFinite(s) && s >= 0 && Number.isFinite(r) && r > 0) : [];
const dir = path.join(ROOT, 'out/work/telllight');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
const FIRST = 12;
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];
const BRIGHT = '#ff2a1a', DARK = '#400000', FIXED = '#30d060';      // the colours of a fault's tell-tale (src/game/things.js)

let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const near = (p, q, e = 1e-3) => Array.isArray(p) && Array.isArray(q) && p.length === q.length && p.every((v, i) => Math.abs(v - q[i]) <= e);

// ---- a held night stands still (mail 432 of Dec 15), in Node: the clock of src/core/time.js, held, is fed pictures that come
// sooner and later than one body step; no step is taken and every picture is drawn at alpha 0. Not held, it goes on as before.
{
  const { Clock, BODY_DT } = await import('../src/core/time.js');
  const c = new Clock(), dts = [BODY_DT * 0.4, BODY_DT * 0.999, BODY_DT * 1.6, 0.004, 0.1, BODY_DT * 0.5], alphas = [];
  c.feed(0.25, () => {}, null, () => c.step >= 8);
  const at = c.step; alphas.push(c.alpha);
  for (const dt of dts) { c.feed(dt, () => {}, null, () => c.step >= 8); alphas.push(c.alpha); }
  const free = new Clock(); let n = 0; for (const dt of dts) n += free.feed(dt, () => {}, null, null);
  const sum = dts.reduce((x, y) => x + y, 0), wantN = Math.floor(sum / BODY_DT + 1e-9);
  say('a held night stands still: the clock, held at a step, takes no step more and gives alpha 0 in every picture, whether the picture comes sooner or later than one body step; not held, it takes the steps of the time fed and keeps the rest',
    at === 8 && c.step === 8 && alphas.every((x) => x === 0) && n === wantN && free.step === wantN && free.alpha > 0 && free.alpha < 1,
    { heldAt: at, stepAfter: c.step, alphas, notHeld: { secondsFed: +sum.toFixed(5), steps: n, alpha: +free.alpha.toFixed(3) } });
}

// ---- the numbers and the line, in Node
const CODE = a.fault ?? TL.codes[0], job = map.jobs.find((j) => j.code === CODE);
const finite = ['candela', 'low', 'reach', 'out'].every((k) => Number.isFinite(TL[k]) && TL[k] >= 0);
say('config/rules.json stage.tellLight: every fault named is a fault of the map; candela, reach and out are numbers over nought, low is a share from 0 to 1, the colour is the bright red of the tell-tale',
  Array.isArray(TL.codes) && TL.codes.length > 0 && TL.codes.every((c) => map.jobs.some((j) => j.code === c)) && !!job && finite && TL.candela > 0 && TL.reach > 0 && TL.out > 0 && TL.low <= 1 && TL.color === BRIGHT,
  { tellLight: Object.fromEntries(Object.entries(TL0).filter(([k]) => k !== '_note')), ...(TRIAL.length ? { forThisTrial: Object.fromEntries(TRIAL.map((k) => [k, TL[k]])) } : {}) });
if (!job) { console.log('TELL LIGHT FAIL: no such fault'); process.exit(1); }
const pageLine = ownThings(read('data/rooms.json'), [job.room], map, rules.stage.switchAt).by.get(CODE) ?? null;
const WX = job.wx ?? job.x, WZ = job.wy ?? job.y;
const PLACE = a.place ? String(a.place).split(',').map(Number) : null;
if (PLACE && !(PLACE.length === 3 && PLACE.every(Number.isFinite))) { console.log('TELL LIGHT FAIL: --place wants x,up,z'); process.exit(1); }
const atMark = pageLine?.light ? pageLine.light : pageLine?.tell ? [pageLine.tell[0] + pageLine.face[0] * TL.out, pageLine.tell[1], pageLine.tell[2] + pageLine.face[1] * TL.out] : null, atBox = [WX, 1.37 + TL.out, WZ];
const record = { fault: CODE, tellLight: Object.fromEntries(Object.entries(TL).filter(([k]) => k !== '_note')), pagesOwnLine: pageLine, wanted: { beforeTheMark: atMark, overTheNightsBox: atBox }, states: {} };

async function seedOf() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: map.start.x, y: map.start.y });
    if (n.jobs[0]?.code === CODE) return s;
  }
  throw new Error('no night found whose first fault is ' + CODE);
}
const seed = a.seed !== undefined ? Number(a.seed) : await seedOf();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  for (const k of TRIAL) if (!(await G(([p, v]) => window.__game.set(p, v), ['stage.tellLight.' + k, TL[k]]))) throw new Error('could not set the light\'s ' + k);
  const page0 = await G(() => window.__game.own());
  const light = () => G(() => window.__game.things().tellLight ?? null);
  const state = () => G(() => window.__game.night());
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const put = (x, z, fx, fz, fy) => G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [x, z, fx, fz, fy]);
  const png = async (name) => { const b = await page.screenshot({ type: 'png' }); if (name) fs.writeFileSync(path.join(dir, name + '.png'), b); return b; };
  // holds the night at a step and waits until that same instant is drawn
  const holdAt = async (n) => { await G((n) => window.__game.holdAt(n), n); const ok = await until((n) => window.__game.night().step >= n, n, 30); await pictures(3); return ok; };
  const letGo = () => G(() => window.__game.holdAt());
  const watch = () => G(() => {
    const w = window.__watch = { rows: [], on: true };
    const tick = () => { if (!w.on) return; const l = window.__game.things().tellLight, n = window.__game.night(); if (l && n && w.rows.length < 4000) w.rows.push([n.t, l.code, l.strength, l.marks.map((m) => m.colour).join(' ')]); requestAnimationFrame(tick); };
    tick(); return true;
  });
  const watched = () => G(() => { const w = window.__watch; w.on = false; return w.rows; });
  const dark = (l) => !!l && l.code === null && l.strength === 0 && l.at[1] < 0;
  const wantOf = (colour) => (colour === BRIGHT ? TL.candela : colour === DARK ? +(TL.candela * TL.low).toFixed(5) : 0);     // this check's own sum
  const markOf = (l) => l?.marks.find((m) => m.code === CODE)?.colour;

  // ---- 1. at the title and in the night before the fault: no light, and its strength is not in the picture
  await pictures(3);
  const l0 = await light();
  say('at the title the light gives nothing: no fault is named, its strength is 0 and it is kept under the floor', dark(l0), { light: l0 });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const fault = (await G(() => window.__game.things())).faults.find((q) => q.code === CODE);
  // 1 m in front of the lever, the eyes on it (as the hand-play checker stands); the flashlight off
  const B = PROPS[pageLine?.move?.[0]?.name?.split('@')[0]]?.place?.find((p) => p.code === CODE) ?? { x: WX, y: 1.25, z: WZ };
  const ux = job.x - WX, uz = job.y - WZ, ul = Math.hypot(ux, uz) || 1, eye = [B.x + ux / ul, B.z + uz / ul];
  const look = async () => (await put(eye[0], eye[1], B.x, B.z, B.y)) || (await put(fault.node[0], fault.node[1], B.x, B.z, B.y));
  // the flashlight off before the night is held: asked of the rules' own night, which takes the key in at its next step, so the
  // answer is waited for after each tap and the key is pressed again (three times at most) if it did not take (mail 432, 3a)
  const flash = async (on) => {
    const is = () => G(() => window.__game.night().player.flashlight);
    for (let k = 0; k < 3 && (await is()) !== on; k++) { await P.tap('KeyF'); await until((on) => window.__game.night().player.flashlight === on, on, 1); }
    return (await is()) === on;
  };
  // held at step 8; if the flashlight is found on at the held step after all, the night is let go, the key pressed again and the
  // night held four steps on (twice at most): every such step is before the fault, which breaks at 12 s
  let off1 = await flash(false), stood = await look(), held1 = await holdAt(8), tries1 = 1;
  while (tries1 < 3 && (await state()).player.flashlight) { await letGo(); await pictures(2); off1 = await flash(false); stood = await look(); held1 = await holdAt(8 + 4 * tries1); tries1++; }
  const l1 = await light(), n1 = await state();
  const p1 = await png(`1 ${CODE} before the fault, flashlight off`), p1b = await png(null);
  await G((v) => window.__game.set('stage.tellLight.candela', v), 1000); await pictures(3);
  const l1x = await light(), p1x = await png(null);
  await G((v) => window.__game.set('stage.tellLight.candela', v), TL.candela); await pictures(2);
  say(`in the night before the fault, 1 m in front of the lever with the flashlight off, the light gives nothing; with its strength set to 1000 for the test the picture of the same instant is the same byte for byte, so with no fault on nothing of it is in the room`,
    off1 && stood && held1 && dark(l1) && dark(l1x) && n1.faults.length === 0 && !n1.player.flashlight && p1.equals(p1b) && p1.equals(p1x),
    { stoodAt: eye, eyesOn: [B.x, B.y, B.z], step: n1.step, flashlight: n1.player.flashlight, triesToPutItOff: tries1, light: l1, twoPicturesOfTheSameInstantAreTheSame: p1.equals(p1b), withStrength1000TheSame: p1.equals(p1x) });
  await letGo();
  const back = await put(map.start.x, map.start.y, map.start.x, map.start.y - 3), t1 = (await state()).t;
  say('the player waits at the map\'s start before the fault breaks', back && t1 < FIRST - 1, { secondsOfTheNight: t1, theFaultBreaksAt: FIRST });
  record.states.before = { title: l0, night: l1 };

  // ---- 2. the fault breaks: the light is at the mark, and its strength goes with the mark in every picture
  const broke = await until((c) => window.__game.night().faults.some((q) => q.code === c && q.fixedAt < 0), CODE, FIRST + 6);
  await pictures(2); await watch(); await P.pass(3);
  const w2 = await watched(), l2 = await light(), s2 = await state();
  const wrong2 = w2.filter((r) => r[1] !== CODE || r[2] !== wantOf(r[3]) || !(r[3] === BRIGHT || r[3] === DARK));
  say(`the one fault of this night is ${CODE}; while it is broken the light is at it, in every picture watched: full (stage.tellLight.candela) while its tell-tale is bright, the share stage.tellLight.low while it is dark`,
    broke && s2.faults.length === 1 && w2.length >= 2 && wrong2.length === 0, { faults: s2.faults.map((f) => f.code), picturesWatched: w2.length, wrong: wrong2.slice(0, 5), light: l2 });
  say(pageLine?.light ? `the light stands where the page's own line (data/rooms.json) names its place (light)` : pageLine?.tell ? `the light stands stage.tellLight.out before the mark of the page's own line (data/rooms.json), out into the room the way the line says the wall faces` : `the page's record has no line with a mark for ${CODE}: the light stands stage.tellLight.out over the band of the night's own box`,
    near(l2.at, atMark ?? atBox) && l2.colour === BRIGHT && l2.reach === TL.reach, { at: l2.at, wanted: atMark ?? atBox, colour: l2.colour, reach: l2.reach });
  // both halves of the blink, each at a step held: two steps one after the other are the two halves (the mark blinks twice a second)
  const h = (await state()).step + 2, halves = [];
  for (const n of [h, h + 1]) {
    const ok = await holdAt(n), stand = await look(); await pictures(3);
    const l = await light(), s = await state(), mark = markOf(l), name = `2 ${CODE} broken, the mark ${mark === BRIGHT ? 'bright' : 'dark'}, flashlight off`;
    const p = await png(name), q = await png(null);
    halves.push({ held: ok, stood: stand, step: s.step, mark, strength: l.strength, wanted: wantOf(mark), flashlight: s.player.flashlight, twoPicturesTheSame: p.equals(q) });
  }
  await letGo();
  say('held at two steps one after the other the mark is once bright and once dark, and the light is full at the one and at its low share at the other; the flashlight is off',
    halves.every((x) => x.held && x.stood && x.strength === x.wanted && !x.flashlight && x.twoPicturesTheSame) && halves.some((x) => x.mark === BRIGHT) && halves.some((x) => x.mark === DARK), { halves });
  record.states.broken = { light: l2, halves };

  // ---- 3. the record taken off while the fault is broken: the light goes to the night's own box; put on again, back to the mark
  if (pageLine?.tell) {
    const off = await G(() => window.__game.own(null)); await pictures(3);
    const l3 = await light();
    const ROOMS = read('data/rooms.json'), again = [...ownThings(ROOMS, Object.keys(ROOMS), map, rules.stage.switchAt).by.entries()].filter(([c]) => page0.things.includes(c));
    await G((l) => window.__game.own(l), { by: again, fittings: page0.fittings }); await pictures(3);
    const l3b = await light(), on = await G(() => window.__game.own());
    say('with the record of the rooms taken off the light stands over the band of the night\'s own box; with it put on again it is before the mark as before',
      !off.things.includes(CODE) && l3.code === CODE && near(l3.at, atBox) && on.things.includes(CODE) && near(l3b.at, atMark), { overTheBox: l3.at, wanted: atBox, again: l3b.at });
  }

  // ---- 5 (before the fix). the lever by the hand-play checker's measure, in both halves of the blink
  const body = pageLine?.move?.[0]?.name;
  if (body && (await G(() => !!window.__play?.props?.show))) {
    const ROOMS = read('data/rooms.json'), mine = [...ownThings(ROOMS, Object.keys(ROOMS), map, rules.stage.switchAt).by.entries()].filter(([c]) => page0.things.includes(c));
    if (PLACE) { await G((l) => window.__game.own(l), { by: mine.map(([c, l]) => [c, c === CODE ? { ...l, light: PLACE } : l]), fittings: page0.fittings }); await pictures(3); }
    const show = (on) => G(([b, on]) => window.__play.props.show(b, on), [body, on]);
    const holdNext = async (par) => { await letGo(); await pictures(2); let t = (await state()).step + 3; if (t % 2 !== par) t++; return holdAt(t); };
    const measure = (pics) => page.evaluate(async (pics) => {
      const px = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, g = new Float32Array(c.width * c.height); for (let i = 0; i < g.length; i++) g[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]; return g; };
      const [on, onOut, off, offOut] = await Promise.all(pics.map(px));
      let own = 0, n12 = 0, s = 0;
      for (let i = 0; i < on.length; i++) { if (Math.abs(on[i] - onOut[i]) > 2) own++; const d = Math.abs(off[i] - offOut[i]); if (d > 12) { n12++; s += d; } }
      return { ownPixels: own, wanted: Math.ceil(own / 2), over12: n12, by: n12 ? +(s / n12).toFixed(1) : 0 };
    }, pics.map((b) => b.toString('base64')));
    const rows = [];
    for (const par of [0, 1]) {
      await letGo(); const fOn = await flash(true), h1 = await holdNext(par); await look(); await pictures(3);
      const lOn = await light(), on = await png(null); await show(false); await pictures(3); const onOut = await png(null); await show(true);
      await letGo(); const fOff = await flash(false), h2 = await holdNext(par); await look(); await pictures(3);
      const l = await light(), s = await state(), mark = markOf(l) === BRIGHT ? 'bright' : 'dark';
      const off = await png(`5 ${CODE} the lever, the mark ${mark}, flashlight off`); await show(false); await pictures(3); const offOut = await png(`5 ${CODE} without the lever, the mark ${mark}, flashlight off`); await show(true); await pictures(2);
      const m = await measure([on, onOut, off, offOut]);
      const judge = (m) => ({ spare: m.wanted ? +((m.over12 - m.wanted) / m.wanted * 100).toFixed(1) : null, madeOut: m.ownPixels > 0 && m.over12 >= m.wanted * (1 + SPARE / 100) && m.by >= 16 });
      // a trial: the same measure whole (the pair with the flashlight on too: the pixels that count as the lever's own
      // move with the light) in the same half of the blink with the light at each strength and reach asked for (candela
      // set to it and low to 1, so that it is the strength of this half whichever half it is), then the numbers put back
      const sweep = [];
      for (const [v, r] of SWEEP) {
        await G(([v, r]) => window.__game.set('stage.tellLight.candela', v) && window.__game.set('stage.tellLight.low', 1) && window.__game.set('stage.tellLight.reach', r), [v, r]);
        await letGo(); await flash(true); await holdNext(par); await look(); await pictures(3);
        const oOn = await png(null); await show(false); await pictures(3); const oOnOut = await png(null); await show(true);
        await letGo(); await flash(false); await holdNext(par); await look(); await pictures(3);
        const ls = await light(), o = await png(null); await show(false); await pictures(3); const oOut = await png(null); await show(true); await pictures(2);
        const ms = await measure([oOn, oOnOut, o, oOut]); sweep.push({ strength: ls.strength, reach: ls.reach, ...ms, ...judge(ms) });
      }
      if (SWEEP.length) { await G(([c, l, r]) => window.__game.set('stage.tellLight.candela', c) && window.__game.set('stage.tellLight.low', l) && window.__game.set('stage.tellLight.reach', r), [TL.candela, TL.low, TL.reach]); await pictures(3); }
      rows.push({ mark, sameHalfWithTheFlashlightOn: markOf(lOn) === markOf(l), step: s.step, flashlight: s.player.flashlight, strength: l.strength, at: l.at, ...m, ...judge(m), ...(SWEEP.length ? { sweep, strengthPutBack: (await light()).strength } : {}), ran: fOn && fOff && h1 && h2 });
    }
    await letGo();
    const ran = rows.every((r) => r.ran && r.sameHalfWithTheFlashlightOn && !r.flashlight) && rows.some((r) => r.mark === 'bright') && rows.some((r) => r.mark === 'dark'), made = rows.every((r) => r.madeOut);
    say(`the lever from 1 m by the hand-play checker's measure with the flashlight off, once with the mark bright and once dark${PLACE ? ', the light put at --place for the test' : ', the light where the page\'s line puts it'}: ${a.bar ? `made out in both${SPARE ? `, with ${SPARE} in 100 of the wanted pixels to spare` : ''}` : 'the rows are told, judged only with --bar'}${made ? '' : ' (NOT made out in both)'}`,
      ran && (!a.bar || made), { part: body, lightPutAt: PLACE ?? 'as the line has it', rows });
    record.lever = { part: body, lightPutAt: PLACE ?? 'as the line has it', spareAsked: SPARE, madeOutInBothHalves: made, rows };
    if (PLACE) { await G((l) => window.__game.own(l), { by: mine, fittings: page0.fittings }); await pictures(3); }
  } else record.lever = { notTaken: body ? 'the page has no window.__play.props.show to take the part out of the picture' : 'the line of the fault names no part that moves' };

  // ---- 4. fixed: no light
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const places = [fault.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([fault.x + Math.cos(k * Math.PI / 6) * r, fault.z + Math.sin(k * Math.PI / 6) * r]);
  const reach = async () => { for (const p of places) { if (!(await put(p[0], p[1], fault.x, fault.z))) continue; if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5)) return true; } return false; };
  const reached = await reach(), secs = s2.faults[0].secs;
  await P.down('KeyE');
  const fixed = await until((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE, secs + 8);
  await P.up('KeyE');
  await pictures(2); await watch(); await P.pass(2);
  const w4 = await watched(), l4 = await light();
  await look(); await pictures(3); await png(`4 ${CODE} fixed`);
  say('once the fault is fixed the light gives nothing, in every picture watched, and the mark is green', reached && fixed && dark(l4) && markOf(l4) === FIXED && w4.length >= 2 && w4.every((r) => r[1] === null && r[2] === 0), { light: l4, picturesWatched: w4.length });
  record.states.fixed = l4;
  record.page = { leftToTheRoomsAsThePageWasMade: page0.things };
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, 'out/telllight.json'), JSON.stringify(record, null, 1));
console.log(`TELL LIGHT ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, fault ${CODE}, ${pageLine?.tell ? 'the page\'s own record' : 'the night\'s own box'}, ${a.tier ?? 'the page\'s own'} setting, light ${TL.candela} and ${TL.low} of it, reach ${TL.reach}${TRIAL.length ? ' (a trial)' : ''}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/telllight.json. Pictures: out/work/telllight/.`);
process.exit(pass ? 0 : 1);
