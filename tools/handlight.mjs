// node tools/handlight.mjs      R368 (mail 432 of Dec 15, 2026, the first way): while a hand is at the fix of a fault whose parts
//                                move (R300), the one small light of R356 is at the part whose turn it is (the lever, the button,
//                                the key: window.__game.things().grips, inTurn) for the faults named in
//                                stage.tellLight.hand.codes, and at no part for any other, in the real 3D game in the real browser
//                                (window.__game.things().tellLight: hand, code, at, strength, reach).
//   --fault J6                   the fault (else J1). It must have parts that move in the page's own record (data/rooms.json).
//   --seed N                     the night (else the first one, found in Node, whose one fault is the fault tried, for a player
//                                who waits at the map's start)
//   --tier quest | desktop       the setting (else the page's own)
//   --dist                       the built game in dist/ (else the dev server)
//   --candela n --reach n --out n   for a trial, the light's numbers (else those of config/rules.json stage.tellLight.hand;
//                                --out is for every part of the fault tried, a part named in hand.outFor too)
//   --outfor name=n,name=n       for a trial, a part's own distance from its grip (else that of hand.outFor, else hand.out)
//   --lit on | off               for a trial, the light of the fault's room: before the player goes to the fix it is put on the
//                                game's own standing place for the first switch of that room, facing it; with `on` E lights the
//                                room there, with `off` nothing is pressed. The room's state is read from the night at the
//                                switch, at every measured step and at the end; a room without a switch, or in the other
//                                state at any of them, fails the check. Anything but on or off ends the check at once.
//   --set path=n,path=n          for a trial, numbers of config/rules.json set for this run through the game's own test hook
//                                (the strength of one room's lamp); anything that is not path=number ends the check at once
//   --tag name                   the name of a trial's record (else made of its options)
//   --bar                        each part's row is judged too: made out with the flashlight off, by the hand-play checker's measure
//   --spare n                    with --bar: the pixels over the level are n in 100 more than wanted, or more (else 0)
//   --sweep 0.25,0.5,1           the measure is taken at each of these strengths too, in the same held instant (the light's
//                                strength set for the test and put back): told for each part, never judged
//                                A part named in NOT_COUNTED below (the case door of J7, ruled) is measured and told like any
//                                other, and the check does not fail by its row alone.
// Ends `HAND LIGHT PASS` or `HAND LIGHT FAIL`, exit 0 or 1. Record: out/handlight.json (out/handlight-<fault>.json for another
// fault than J1). A trial (any of --lit, --set, --candela, --reach, --out, --outfor) writes out/handlight-<fault>-trial-<tag>.json
// instead and never the record of an ordinary run. Pictures: out/work/handlight/.
// Each half of the blink of a row says the tell as it really is at that step (`tell`): the colour of the fault's tell-tale
// (bright or dark red), the strength of the lamp and the part it is at.
//
// The measure is that of the hand-play checker for the small parts (tools/play-buttons.mjs): a part's own pixels are those that
// differ by more than 2 of 255 in brightness with and without the part while the flashlight is on; with the flashlight off, at
// least half as many must differ by more than 12, by 16 or more on the mean. Here it is taken from where the fix is worked, the
// eyes on the middle of the fault's parts, while the key of the fix is held and the part's turn it is. The night is led step by
// step of the rules (`holdAt`), so a row is of the same step in every run: the first step at which the hand is at the fix and
// the turn is the part's, and the next one, are the two halves of the blink (the worse half decides, mail 425 of Dec 15); one
// step on again, the flashlight on, the part's own pixels are counted. The work has gone on by as much (told in the row). The
// checker's own run is the one that counts.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers (one
// fault, early; the three wakes put off; the light's numbers for a trial), `holdAt` holds the night at a step, and the page's
// `__play.props.show` leaves a part out of the drawing for the measure. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { ownThings } from '../src/game/own.js';
import { litOption, setOption, asAsked, roomLit, outforOption, trialTag, picturesDir, plainPictures } from './roomlight.mjs';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), TL = rules.stage.tellLight, HL0 = TL.hand ?? {};
const CODE = a.fault ?? 'J1', job = map.jobs.find((j) => j.code === CODE);
// --set path=value,path=value (R398): numbers of config/rules.json set for this run, as a test sets a number (the strength of a
// room's lamp); told in the record. --lit on | off: the light of the fault's room (see below). Lead mail 612 of Dec 16, 2026: a
// --lit that is not on or off, and a --set that is not `path=number` with a number that is one, end the check before it starts.
// What the two options mean is in tools/roomlight.mjs (checked there in Node: `node tools/roomlight.mjs`).
let MORE = [], TRY_FOR = {};
// Lead mail 691 of Dec 16, 2026: --outfor is read here with the others (the bare option, a number that is not finite and over
// nought, a name twice or a name that is no part of the fault end the check), and all of it BEFORE any file is touched.
try {
  litOption(a.lit); MORE = setOption(a.set);
  const own = job ? ownThings(read('data/rooms.json'), [job.room], map, rules.stage.switchAt).by.get(CODE)?.move ?? [] : [];
  TRY_FOR = outforOption(a.outfor, own.map((p) => p.name));
} catch (e) { console.log(`HAND LIGHT FAIL: ${e.message}`); process.exit(1); }
// A run with a number or a light of its own (--lit, --set, --candela, --reach, --out, --outfor) is a trial: its record and its
// pictures have a path of their own, so that it never takes the place of, nor clears, those of an ordinary run (lead mails 612
// and 691). --tag names it.
const TRIED = [a.lit !== undefined ? 'lit-' + a.lit : '', MORE.length ? 'set' : '', ...['candela', 'reach', 'out'].filter((k) => a[k] !== undefined), Object.keys(TRY_FOR).length ? 'outfor' : ''].filter(Boolean);
const TAG = trialTag(TRIED, a.tag), PICS = picturesDir('out/work/handlight', TAG ? `${CODE}-${TAG}` : '');
const dir = path.join(ROOT, PICS);
fs.mkdirSync(dir, { recursive: true });
for (const f of plainPictures(fs.readdirSync(dir), CODE)) fs.rmSync(path.join(dir, f));
const size = { width: 960, height: 540 }, T0 = Date.now();
// the player waits at the map's start, or, for a fault too near it to break there (jobs.minWalk), at the fault farthest from it
const FIRST = 12, farthest = map.jobs.reduce((b, j) => (Math.hypot(j.x - job.x, j.y - job.y) > Math.hypot(b.x - job.x, b.y - job.y) ? j : b), job ?? map.jobs[0]);
const atStart = !job || Math.hypot(map.start.x - job.x, map.start.y - job.y) > rules.jobs.minWalk + 5, HERE = atStart ? [map.start.x, map.start.y] : [farthest.x, farthest.y];
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];
SETS.push(...MORE);
// the two reds of a broken fault's tell-tale (src/game/things.js, the line that tints it): bright in one half of the blink, dark in the other
const BRIGHT = '#ff2a1a', DIM = '#400000';
let ROOM_LIGHT = null;                                   // --lit: what was asked of the room's light and what the night said (filled in the page)
const num = (v) => (v === undefined ? undefined : Number(v));
const HL = { candela: num(a.candela) ?? HL0.candela, reach: num(a.reach) ?? HL0.reach, out: num(a.out) ?? HL0.out };
const LIT = (HL0.codes ?? []).includes(CODE);          // is the fault one of those the hand's light is for (stage.tellLight.hand.codes)
const TRIAL = ['candela', 'reach', 'out'].filter((k) => a[k] !== undefined), SPARE = num(a.spare) ?? 0;
// R392 (lead mail 497 of Dec 16, 2026): a part named in stage.tellLight.hand.outFor has its own distance from its grip
const OUT_FOR = HL0.outFor ?? {};
const outOf = (name) => TRY_FOR[name] ?? num(a.out) ?? OUT_FOR[name] ?? HL0.out;
const SWEEP = a.sweep !== undefined ? String(a.sweep).split(',').map(Number).filter((v) => Number.isFinite(v) && v >= 0) : [];
// Parts whose row is recorded and not counted: the row gives its numbers, and the check does not fail by it alone.
// case_door@J7 (ruled, lead mail 484 of Dec 15, 2026): the leaf is more than a quarter of the view from where the fix is worked,
// and one small light at its grip cannot make half of its pixels differ; the light says which part is in turn, and the grip is there.
const NOT_COUNTED = { 'case_door@J7': 'recorded and not counted (ruled, lead mail 484 of Dec 15, 2026)' };

let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const near = (p, q, e = 1e-3) => Array.isArray(p) && Array.isArray(q) && p.length === q.length && p.every((v, i) => Math.abs(v - q[i]) <= e);
const r3 = (p) => p.map((v) => +v.toFixed(3));
const END = (why) => { console.log(`HAND LIGHT FAIL: ${why}`); process.exit(1); };

// ---- the numbers and the line, in Node
if (!job) END('no such fault');
const pageLine = ownThings(read('data/rooms.json'), [job.room], map, rules.stage.switchAt).by.get(CODE) ?? null, parts = pageLine?.move ?? [];
say('config/rules.json stage.tellLight.hand: every fault named in codes is a fault of the map; candela, reach and out are numbers over nought; a part named in outFor is a part of a fault named in codes (of the fault tried: one of its parts that move) and its distance a number over nought; the fault tried has parts that move in the page\'s own record, each with its share of the fix',
  Array.isArray(HL0.codes) && HL0.codes.every((c) => map.jobs.some((j) => j.code === c)) && ['candela', 'reach', 'out'].every((k) => Number.isFinite(HL0[k]) && HL0[k] > 0 && Number.isFinite(HL[k]) && HL[k] > 0) && Object.entries(OUT_FOR).every(([n, v]) => Number.isFinite(v) && v > 0 && HL0.codes.includes(n.split('@')[1]) && (n.split('@')[1] !== CODE || parts.some((p) => p.name === n))) && parts.length > 0 && parts.every((p) => p.lo >= 0 && p.hi > p.lo && p.hi <= 1),
  { hand: Object.fromEntries(Object.entries(HL0).filter(([k]) => k !== '_note')), theFaultTriedHasTheLight: LIT, ...(TRIAL.length ? { forThisTrial: HL } : {}), parts: parts.map((p) => [p.name, p.kind, p.lo, p.hi]) });
if (!parts.length) END('the fault has no part that moves in data/rooms.json');
const WX = job.wx ?? job.x, WZ = job.wy ?? job.y;
const atMark = !TL.codes.includes(CODE) ? null : pageLine.light ? pageLine.light : pageLine.tell ? [pageLine.tell[0] + pageLine.face[0] * TL.out, pageLine.tell[1], pageLine.tell[2] + pageLine.face[1] * TL.out] : null;
const record = { fault: CODE, hand: { ...HL, ...(Object.keys(OUT_FOR).length ? { outFor: OUT_FOR } : {}) }, trial: [...TRIAL, ...Object.keys(TRY_FOR).map((n) => `outFor ${n} ${TRY_FOR[n]}`)], parts: parts.map((p) => ({ name: p.name, kind: p.kind, back: !!p.back, lo: p.lo, hi: p.hi })), rows: [] };

async function seedOf() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs[0]?.code === CODE) return s;
  }
  throw new Error('no night found whose first fault is ' + CODE);
}
const seed = a.seed !== undefined ? Number(a.seed) : await seedOf();
record.seed = seed;
if (MORE.length) record.set = MORE;

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  const wall = (fn, arg) => page.waitForFunction(fn, arg, { timeout: WALL }).then(() => true, () => false);       // a wait a held night does not end
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  for (const k of TRIAL) if (!(await G(([p, v]) => window.__game.set(p, v), ['stage.tellLight.hand.' + k, HL[k]]))) throw new Error('could not set the light\'s ' + k);
  for (const [n, v] of Object.entries(TRY_FOR)) { if (!parts.some((p) => p.name === n) || !(v > 0)) throw new Error('--outfor: ' + n + ' is no part of the fault tried, or its distance is not a number over nought'); if (!(await G(([q, v]) => window.__game.set(q, v), ['stage.tellLight.hand.outFor.' + n, v]))) throw new Error('could not set the light\'s out for ' + n); }
  if (a.out !== undefined) for (const p of parts) if (OUT_FOR[p.name] !== undefined && TRY_FOR[p.name] === undefined && !(await G(([q, v]) => window.__game.set(q, v), ['stage.tellLight.hand.outFor.' + p.name, HL.out]))) throw new Error('could not set the light\'s out for ' + p.name);
  const light = () => G(() => window.__game.things().tellLight ?? null);
  const state = () => G(() => window.__game.night());
  const grips = () => G((c) => window.__game.things().grips.filter((g) => g.code === c), CODE);
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return wall((to) => window.__game.clock().pictures >= to, p + n); };
  const put = (x, z, fx, fz, fy) => G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [x, z, fx, fz, fy]);
  const png = async (name) => { const b = await page.screenshot({ type: 'png' }); if (name) fs.writeFileSync(path.join(dir, name + '.png'), b); return b; };
  const letGo = () => G(() => window.__game.holdAt());
  const show = (name, on) => G(([b, on]) => window.__play.props.show(b, on), [name, on]);
  const canHide = await G(() => !!window.__play?.props?.show);
  const dark = (l) => !!l && l.code === null && l.hand === null && l.strength === 0 && l.at[1] < 0;
  // as R356 has the lamp with no hand at the fix: at the fault's tell-tale if it is one of stage.tellLight.codes, else none
  const asR356 = (l) => !!l && l.hand === null && (atMark ? l.code === CODE && near(l.at, atMark) && l.strength > 0 && l.reach === TL.reach : dark(l));
  // the flashlight: asked of the rules' own night, which takes the key in at its next step
  const flash = async (on) => {
    const is = () => G(() => window.__game.night().player.flashlight);
    for (let k = 0; k < 3 && (await is()) !== on; k++) { await P.tap('KeyF'); await until((on) => window.__game.night().player.flashlight === on, on, 1); }
    return (await is()) === on;
  };
  // The night is led step by step of the rules (`holdAt`): held, a key pressed, one step on, held again. So each row is of a
  // step that is the same in every run, however few pictures the browser draws. `on(k)`: k steps on, then held.
  const on = async (k = 1) => { const to = (await state()).step + k; await G((n) => window.__game.holdAt(n), to); const ok = await wall((n) => window.__game.night().step >= n, to); await pictures(3); return ok; };
  const turnOf = async (name) => { const s = await state(), g = (await grips()).find((q) => q.body === name), f = s.faults.find((q) => q.code === CODE); return { s, g, f, mine: !!g && g.inTurn && s.player.fixing === CODE, gone: !f || f.fixedAt >= 0 || !g || f.worked / f.secs >= g.hi }; };
  const measure = (pics) => page.evaluate(async (pics) => {
    const px = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, g = new Float32Array(c.width * c.height); for (let i = 0; i < g.length; i++) g[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]; return g; };
    const [on, onOut, off, offOut] = await Promise.all(pics.map(px));
    let own = 0, n12 = 0, s = 0;
    for (let i = 0; i < on.length; i++) { if (Math.abs(on[i] - onOut[i]) > 2) own++; const d = Math.abs(off[i] - offOut[i]); if (d > 12) { n12++; s += d; } }
    return { ownPixels: own, wanted: Math.ceil(own / 2), over12: n12, by: n12 ? +(s / n12).toFixed(1) : 0 };
  }, pics.map((b) => b.toString('base64')));

  // ---- 1. the night; the fault breaks; the player at the fix, no key held: the lamp is as R356 has it
  await pictures(3);
  const l0 = await light();
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const fault = (await G(() => window.__game.things())).faults.find((q) => q.code === CODE);
  const waited = await put(HERE[0], HERE[1], HERE[0], HERE[1] - 3);
  const broke = await until((c) => window.__game.night().faults.some((q) => q.code === c && q.fixedAt < 0), CODE, FIRST + 6);
  await P.pass(rules.stage.move.trip + 0.5);
  // --lit on | off (R398, lead mail 533 of Dec 16, 2026): before the player goes to the fix it is put on the game's own standing
  // place for the first light switch of the fault's room, facing it; with `on` E lights the room there (read back from the
  // night's state), with `off` nothing is pressed. The record says which (`roomLight`).
  if (a.lit) {
    // the room's state is read from the night itself each time (lead mail 612): at the switch, at every measured step (each
    // half's `roomLit`) and at the end; nothing is taken from what was asked
    const room = map.jobs.find((j) => j.code === CODE).room, sw = (await G(() => window.__game.things().switches)).find((q) => q.room === room);
    const litNow = async () => roomLit((await state())?.lit, room);          // true, false, or null when the night's list could not be read (lead mail 691)
    ROOM_LIGHT = { room, asked: a.lit, switchFound: !!sw, stoodAtTheSwitch: false, wordsOfTheSwitch: false };
    if (sw && (await put(sw.node[0], sw.node[1], sw.x, sw.z))) {
      ROOM_LIGHT.stoodAtTheSwitch = true; ROOM_LIGHT.atSwitch = sw.i + 1; ROOM_LIGHT.litBefore = await litNow();
      const at = ROOM_LIGHT.wordsOfTheSwitch = await until(() => /light on/.test(window.__game.screen().prompt ?? ''), null, 8);
      if (a.lit === 'on' && at) { await P.tap('KeyE'); await until((room) => window.__game.night().lit.includes(room), room, 16); }
      await P.pass(2);
      ROOM_LIGHT.lit = await litNow();
    }
    record.roomLight = ROOM_LIGHT;
    console.log(JSON.stringify({ roomLight: record.roomLight }));
  }
  const g0 = await grips(), mid = [0, 1, 2].map((i) => g0.reduce((s, g) => s + g.at[i], 0) / (g0.length || 1));
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), prompt = () => until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5);
  const places = [fault.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([fault.x + Math.cos(k * Math.PI / 6) * r, fault.z + Math.sin(k * Math.PI / 6) * r]);
  let stoodAt = null, eyesOn = null;
  for (const p of places) {
    if (!(await put(p[0], p[1], fault.x, fault.z))) continue;
    if (!(await prompt())) continue;
    stoodAt = p; eyesOn = 'the fault';
    if (g0.length && (await put(p[0], p[1], mid[0], mid[2], mid[1])) && (await prompt())) eyesOn = 'the middle of its parts'; else await put(p[0], p[1], fault.x, fault.z);
    break;
  }
  const off0 = await flash(false);
  await pictures(3);
  const l1 = await light(), s1 = await state(), g1 = await grips();
  say('at the title the light gives nothing; in the night, the fault broken and the player at the fix with no key held, the lamp is as R356 has it (at the tell-tale of a fault named in stage.tellLight.codes, else none) and is at no part; the count is in the first part\'s share',
    dark(l0) && waited && broke && !!stoodAt && off0 && s1.player.fixing === null && asR356(l1) && g1.length === parts.length && g1.every((g, i) => g.inTurn === (i === 0)),
    { stoodAt, eyesOn, flashlight: s1.player.flashlight, fixing: s1.player.fixing, light: l1, inTurn: g1.map((g) => [g.body, g.inTurn]) });
  await png(`1 ${CODE} broken, no key held, flashlight off`);
  if (!stoodAt || g1.length !== parts.length) throw new Error('the fix could not be reached, or the page does not hold the parts');

  // ---- 2. the key held: at each part in turn the night is held; the lamp is at that part; the rows of the measure
  const secs = s1.faults.find((q) => q.code === CODE).secs, rows = [];
  let letGoRow = null;
  await on(1);                                   // held from here on
  await P.down('KeyE');
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i], row = { part: p.name, share: [p.lo, p.hi] };
    rows.push(row);
    // on, a step at a time, until the hand is at the fix and the turn is this part's (at most the steps of the whole fix and four more)
    let t = await turnOf(p.name);
    for (let k = 0; k < secs * 4 + 4 && !t.mine && !t.gone; k++) { await on(1); t = await turnOf(p.name); }
    row.held = t.mine;
    if (!row.held) { row.notTaken = t.gone ? 'the turn of the part had gone by' : 'the hand did not come to the fix'; continue; }
    const l = await light(), s = t.s, g = t.g, f = t.f;
    const eye = [s.player.x, s.player.eye, s.player.z], d = Math.hypot(eye[0] - g.at[0], eye[1] - g.at[1], eye[2] - g.at[2]), k = Math.min(outOf(p.name), d) / d, want = g.at.map((v, j) => v + (eye[j] - v) * k);
    const offPic = await png(`2 ${CODE} ${p.name} in turn, key held, flashlight off`), offPic2 = await png(null);
    Object.assign(row, { out: outOf(p.name), step: s.step, worked: +(f.worked / f.secs).toFixed(3), fixing: s.player.fixing, flashlight: s.player.flashlight, light: { hand: l.hand, code: l.code, strength: l.strength, reach: l.reach, at: r3(l.at) }, grip: r3(g.at), eye: r3(eye), wantedAt: r3(want),
      lampOk: (LIT ? l.hand === p.name && l.code === CODE && l.strength === HL.candela && l.reach === HL.reach && near(l.at, want, 3e-3) : asR356(l)) && s.player.fixing === CODE && !s.player.flashlight, twoPicturesTheSame: offPic.equals(offPic2) });
    if (canHide) {
      // the two halves of the blink: this step and the next one, each with the part and without it, the flashlight off; at each
      // the same held step at other strengths too (--sweep): the light's strength set for the test, and put back
      const half = async (first, tt) => {
        const withIt = first ?? await png(null); await show(p.name, false); await pictures(3); const without = await png(first ? `2 ${CODE} without ${p.name}, key held, flashlight off` : null); await show(p.name, true); await pictures(2);
        const ln = await light(), tellNow = (ln.tells ?? []).find((q) => q.code === CODE)?.colour ?? null;
        // the tell as it really is in this half (lead mail 616): the colour of the fault's tell-tale now, and the lamp as it stands
        const h = { step: tt.s.step, worked: +(tt.f.worked / tt.f.secs).toFixed(3), mark: ln.marks.find((q) => q.code === CODE)?.colour ?? null, tell: { colour: tellNow, bright: tellNow === null ? null : tellNow === BRIGHT ? true : tellNow === DIM ? false : null, lampStrength: ln.strength, lampAtThePart: ln.hand }, ...(ROOM_LIGHT ? { roomLit: roomLit(tt.s?.lit, ROOM_LIGHT.room) } : {}), withIt, without, swept: [] };
        for (const v of SWEEP) {
          await G((v) => window.__game.set('stage.tellLight.hand.candela', v), v); await pictures(3);
          const lv = await light(), a1 = await png(null); await show(p.name, false); await pictures(3); const a2 = await png(null); await show(p.name, true); await pictures(2);
          h.swept.push({ candela: v, strength: lv.strength, withIt: a1, without: a2 });
        }
        if (SWEEP.length) { await G((v) => window.__game.set('stage.tellLight.hand.candela', v), HL.candela); await pictures(3); h.strengthPutBack = (await light()).strength; }
        return h;
      };
      const halves = [await half(offPic, t)];
      await on(1); let t1 = await turnOf(p.name);
      if (t1.mine && !t1.s.player.flashlight) halves.push(await half(null, t1)); else row.secondHalf = t1.gone ? 'the turn of the part had gone by after one step' : 'not taken';
      // the pair with the flashlight on: the key pressed in the held night, one step on (two if the first did not take it)
      await P.tap('KeyF'); await on(1); let t2 = await turnOf(p.name);
      if (!t2.s.player.flashlight && !t2.gone) { await on(1); t2 = await turnOf(p.name); }
      row.heldLit = t2.mine && t2.s.player.flashlight;
      if (row.heldLit) {
        const lit = await png(null); await show(p.name, false); await pictures(3); const litOut = await png(null); await show(p.name, true); await pictures(2);
        const judge = (m) => ({ over12: m.over12, by: m.by, spare: m.wanted ? +((m.over12 - m.wanted) / m.wanted * 100).toFixed(1) : null, madeOut: m.ownPixels > 0 && m.over12 >= m.wanted * (1 + SPARE / 100) && m.by >= 16 });
        row.halves = [];
        for (const h of halves) {
          const m = await measure([lit, litOut, h.withIt, h.without]);
          row.ownPixels = m.ownPixels; row.wanted = m.wanted;
          const o = { step: h.step, worked: h.worked, mark: h.mark, tell: h.tell, ...(ROOM_LIGHT ? { roomLit: h.roomLit } : {}), ...judge(m) };
          if (h.swept.length) { o.sweep = []; for (const w of h.swept) o.sweep.push({ candela: w.candela, strength: w.strength, ...judge(await measure([lit, litOut, w.withIt, w.without])) }); }
          row.halves.push(o);
        }
        // the worse half decides (mail 425, point 3a)
        const worse = row.halves.reduce((x, y) => (y.over12 < x.over12 ? y : x));
        // lead mail 621: the two states of the fault's tell-tale at the two measured steps, by its colour read from the drawing
        row.tellAtTheHalves = row.halves.map((h) => ({ step: h.step, colour: h.tell.colour, state: h.tell.bright === true ? 'bright' : h.tell.bright === false ? 'dark' : 'not read' }));
        row.bothStatesOfTheTell = row.halves.length === 2 && row.halves.some((h) => h.tell.bright === true) && row.halves.some((h) => h.tell.bright === false);
        Object.assign(row, { over12: worse.over12, by: worse.by, spare: worse.spare, madeOut: row.halves.length === 2 && row.halves.every((h) => h.madeOut), stepLit: t2.s.step, workedLit: +(t2.f.worked / t2.f.secs).toFixed(3) });
        if (SWEEP.length) row.sweep = SWEEP.map((v, k) => { const hs = row.halves.map((h) => h.sweep[k]), w = hs.reduce((x, y) => (y.over12 < x.over12 ? y : x)); return { candela: v, over12: w.over12, by: w.by, spare: w.spare, madeOut: hs.length === 2 && hs.every((h) => h.madeOut) }; });
      } else row.notMeasured = t2.gone ? 'the turn of the part had gone by before the flashlight was on' : 'the flashlight did not come on in two steps';
      // the flashlight off again, as many steps on as it takes (two at most)
      if (t2.s.player.flashlight) { await P.tap('KeyF'); await on(1); if ((await state()).player.flashlight) await on(1); }
      row.flashlightOffAgain = !(await state()).player.flashlight;
    } else row.notMeasured = 'the page has no window.__play.props.show to take the part out of the picture';
    if (i === 0) {
      // the key let go while the fault is still broken, two steps on: the lamp is as R356 has it again
      await P.up('KeyE'); await on(2);
      const l2 = await light(), s2 = await state(), stillBroken = s2.faults.some((q) => q.code === CODE && q.fixedAt < 0);
      letGoRow = { stillBroken, step: s2.step, fixing: s2.player.fixing, light: l2, ok: !stillBroken || (s2.player.fixing === null && asR356(l2)) };
      await P.down('KeyE');
    }
  }
  await letGo();
  const lamps = rows.filter((r) => r.held), measured = rows.filter((r) => r.madeOut !== undefined);
  say(`the key of the fix held: at ${parts.length === 1 ? 'the part' : `each of the ${parts.length} parts`} in its turn the night was held, and ${LIT ? 'the lamp is at that part: its name told, stage.tellLight.hand.out (or the part\'s own distance, hand.outFor) from its grip towards the player\'s eyes, steady at stage.tellLight.hand.candela with its reach' : 'the fault not being one of stage.tellLight.hand.codes, the lamp is at no part and as R356 has it'}; two pictures of the held instant are the same`,
    rows.length === parts.length && rows.every((r) => r.held && r.lampOk && r.twoPicturesTheSame), { secondsOfTheFix: secs, rows: rows.map((r) => ({ part: r.part, held: r.held, step: r.step, worked: r.worked, light: r.light, grip: r.grip, wantedAt: r.wantedAt, twoPicturesTheSame: r.twoPicturesTheSame, ...(r.notTaken ? { notTaken: r.notTaken } : {}) })) });
  const aside = measured.filter((r) => NOT_COUNTED[r.part]);
  const made = measured.length === parts.length && measured.every((r) => r.madeOut || NOT_COUNTED[r.part]);
  say(`each part in its turn by the hand-play checker's measure with the flashlight off, from where the fix is worked: ${a.bar ? `made out${SPARE ? `, with ${SPARE} in 100 of the wanted pixels to spare` : ''}` : 'the rows are told, judged only with --bar'}${made ? '' : ' (NOT every part made out)'}${aside.length ? `; recorded and not counted: ${aside.map((r) => `${r.part} (${r.madeOut ? 'made out' : 'not made out'}, ${r.spare > 0 ? '+' : ''}${r.spare} in 100)`).join(', ')}` : ''}`,
    lamps.length === parts.length && (!a.bar || made), { rows: rows.map((r) => ({ part: r.part, ownPixels: r.ownPixels, wanted: r.wanted, over12: r.over12, by: r.by, spare: r.spare, madeOut: r.madeOut, ...(NOT_COUNTED[r.part] ? { counted: false, why: NOT_COUNTED[r.part] } : {}), halves: (r.halves ?? []).map((h) => ({ step: h.step, worked: h.worked, mark: h.mark, tell: h.tell, ...(ROOM_LIGHT ? { roomLit: h.roomLit } : {}), over12: h.over12, by: h.by, spare: h.spare, madeOut: h.madeOut })), bothStatesOfTheTell: r.bothStatesOfTheTell, workedLit: r.workedLit, ...(r.secondHalf ? { secondHalf: r.secondHalf } : {}), ...(r.sweep ? { sweep: r.sweep } : {}), ...(r.notMeasured ? { notMeasured: r.notMeasured } : {}), ...(r.notTaken ? { notTaken: r.notTaken } : {}) })) });
  say('the key let go while the fault is still broken: the lamp is at no part and as R356 has it again', !!letGoRow && letGoRow.ok && letGoRow.stillBroken, { ...letGoRow });
  for (const r of aside) { r.counted = false; r.why = NOT_COUNTED[r.part]; }
  record.rows = rows; record.keyLetGo = letGoRow; record.madeOutEveryPart = measured.length === parts.length && measured.every((r) => r.madeOut); record.madeOutEveryPartThatCounts = made; record.notCounted = aside.map((r) => r.part);
  if (ROOM_LIGHT) {
    const hs = rows.flatMap((r) => (r.halves ?? []).map((h) => ({ part: r.part, step: h.step, roomLit: h.roomLit })));
    ROOM_LIGHT.litAtTheEnd = roomLit((await state())?.lit, ROOM_LIGHT.room);
    // a switch that is not there, a player who could not stand at it, or a room in the other state at any measured step: not a pass
    say(`--lit ${a.lit}: the room has a switch, the player stood at it and its words came; the room's light, read from the night, is ${a.lit} after the switch, at every measured step and at the end`,
      asAsked({ asked: a.lit, switchFound: ROOM_LIGHT.switchFound, stood: ROOM_LIGHT.stoodAtTheSwitch, words: ROOM_LIGHT.wordsOfTheSwitch, atTheSwitch: ROOM_LIGHT.lit, atTheMeasures: hs.map((h) => h.roomLit), atTheEnd: ROOM_LIGHT.litAtTheEnd }), { ...ROOM_LIGHT, atTheMeasuredSteps: hs });
  }

  // ---- 3. fixed: no light
  const fixed = await until((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE, secs + 8);
  await P.up('KeyE'); await P.pass(0.5);
  const l3 = await light();
  await pictures(2); await png(`3 ${CODE} fixed`);
  say('once the fault is fixed the lamp gives nothing and is at no part', fixed && dark(l3), { fixed, light: l3 });
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
const out = TAG ? `out/handlight-${CODE}-trial-${TAG}.json` : CODE === 'J1' ? 'out/handlight.json' : `out/handlight-${CODE}.json`;
if (TRIED.length) record.trialRun = { options: TRIED, ...(MORE.length ? { set: MORE } : {}) };
fs.writeFileSync(path.join(ROOT, out), JSON.stringify(record, null, 1));
console.log(`HAND LIGHT ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, fault ${CODE}, ${a.tier ?? 'the page\'s own'} setting, light ${HL.candela} at ${[...new Set(parts.map((p) => outOf(p.name)))].join(' and ')} m, reach ${HL.reach}${TRIED.length ? ' (a trial)' : ''}${(record.notCounted ?? []).length ? `, recorded and not counted: ${record.notCounted.join(', ')}` : ''}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: ${out}. Pictures: ${PICS}/.`);
process.exit(pass ? 0 : 1);
