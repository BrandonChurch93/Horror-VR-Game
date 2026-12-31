// node tools/xrhands.mjs
// Every thing in the museum that a hand uses, used once by the left hand in an emulated Meta Quest 3, in the test browser:
// all 12 faults fixed, all 16 light switches, both lures, all 9 things taken up and thrown, all 23 hiding spots got into and
// out of, and one thing knocked over by a real step of the head. The VR check (npm run xrtest) proves each kind on one thing;
// this goes round all of them. It is a tool of its own and no part of the VR check: its lines are not the check's lines.
//
// How a thing is used here is how a player uses it: the body stands where the game takes the thing as the one in front (the
// place tools/xrreach.mjs finds as the best, then the thing's own standing point, then rings about it), the left hand is put
// 0.03 m inside its reach of the thing (src/xr/numbers.js: XR.hand.reach, handReach) on the side of the body, and the trigger
// or the grip is pressed. The game's hand is at the controller's grip, 0.05 m from the point the emulator's controller is put
// at: the tool reads the hand and puts the controller right, so the hand itself is where it says. How far the hand was then
// held out from the middle of the body is read from the page and said for every kind. Where the hand is not taken as at the
// thing there, it is put nearer (half its reach, then 0.05 m), and the last MEASURE line names the thing.
// The body is put at its standing place by the check's own door (`place`), not walked there: walking is the VR check's
// business. What the rules then did is read from what the game tells of each step (window.__game.onSounds,
// src/game/SOUNDS.md) and from the rules' own state (window.__game.night()).
//
// The nights. One hiding spot of each pair is shut for a night, so no night has all 23 open. Which are shut goes by the
// night's number, and is worked out here beforehand from the rules themselves (src/sim/night.js), so that the fewest nights are
// played: short nights first, in which only hiding spots are used and which run out to 6 AM by themselves, and a long last
// night for everything else. In the short nights no fault breaks; in the last one all 12 break in its first 13 s. Nothing
// wakes in any of them. These numbers are set for this page only (the numbers the tuning panel changes); config/rules.json is
// not touched, and a night made this way is not a balanced night.
// The nights are held for the tool (the door `hold` in src/xr/index.js, which does nothing without the emulated headset): a
// picture the tool asks for is `--per` steps of the game, so nothing here waits on seconds and a slow machine gets the same
// answers. The long waits (a fault's work, getting into a hiding spot, a night's end) go at 30 or 60 steps a picture.
// What a hand does in several steps is done on the page in one go, since every question to the page waits on a picture.
//
// One line a kind, PASS or FAIL, with its count; then MEASURE lines (no bar); then the count and XRHANDS PASS (exit 0) or
// XRHANDS FAIL (exit 1). A kind that could not be reached at all says FAIL with the reason. The whole result, thing by thing,
// is written to out/work/xrhands.json (a folder git leaves alone).
// What this cannot know: heights (the reach is measured on the map alone), the length of a player's arm, and how any of it
// feels. Those are UNKNOWN until Brandon plays on the Quest 3.
//   --width 640 --height 320   the emulator's window (each eye half of it)
//   --seed 1                   the first night's number
//   --per 10                   steps of the game with each picture asked for (1 to 60)
//   --shot out/work/hands/x.jpg   also writes a picture of the first thing of each kind as the headset is given it
//   --tell                     says on the way what was done (to stderr)
//   --dist                     draws from dist/ (after npm run build) and not from the dev server
//   --head 1.7                 the height of the emulated head over the play space's floor, m (the player's own height)
//   --hides                    the hiding spots alone: the lines of the other kinds are not run and not said
//   --only H2,H14              those hiding spots alone (and, as --hides, nothing else)
//   --breakall                 with --hides or --only: the last night is told to break all 12 faults all the same, one a second
//                              from 2 s on, as this check did before 5257a9e. That night once left the rules without a fault to
//                              pick (R274, src/sim/night.js); this is the way to try the rules' guard for it. A measure, no line.
//   --eye H2=0.3,H14=1.5       a trial: those spots are given an eye height of their own for this page (the door `hideEye` of
//                              src/xr/index.js), as the game's hides will carry one (R251). The game's data is not touched
//   --name low                 the result goes to out/work/xrhands-low.json
// (R250) In a hiding spot the eye is at the spot's own height, whatever the player's: every spot got into says how high the eye
// was in there, how far the rig was raised or lowered for it, where the hands then are over the game's floor, and how high the
// eye is again once out. One line more says it for all of them. Run it at --head 1.2 and --head 1.84 for a short and a tall player.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 640, height: 320, seed: 1, per: 10, head: 1.7 });
const HEAD = +a.head, ONLY = typeof a.only === 'string' ? a.only.split(',').map((c) => c.trim()).filter(Boolean) : null, HIDES_ONLY = !!a.hides || !!ONLY;
const BREAK_ALL = !!a.breakall;      // with --hides or --only: the last night breaks all 12 faults all the same (see the notes above)
const EYES = typeof a.eye === 'string' ? Object.fromEntries(a.eye.split(',').map((q) => { const [c, v] = q.split('='); return [c.trim(), +v]; })) : {};
if (!(HEAD > 0.2 && HEAD < 2.5) || Object.values(EYES).some((v) => !(v > 0 && v < 2.5))) throw new Error('--head and --eye want metres, as --head 1.7 --eye H2=0.3');
const NAME = a.name ? '-' + String(a.name).replace(/[^a-z0-9-]/gi, '') : '';
const PER = Math.min(60, Math.max(1, Math.round(+a.per) || 10)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, rad = (d) => (d * Math.PI) / 180, degOf = (v) => (v * 180) / Math.PI;
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const u8 = (name) => { const b = fs.readFileSync(path.join(ROOT, 'data', name)); return new Uint8Array(b.buffer, b.byteOffset, b.length); };
const { XR, handReach } = await import('../src/xr/numbers.js');
const WORDS = (await import('../src/game/input.js')).WORDS.headset;
// (R483) At J1, the Plant room's breaker, the board does not say the fix in the words `things()` gives (the map's) but in the
// night's own line for a headset, which names the hand that lifts: the one that does not hold the flashlight, as the page says
// it is (`settings.light` of its state). Exactly that sentence and the seconds left to one decimal: the old words do not pass.
const LIFT = { right: 'Lift the lever with your left hand', left: 'Lift the lever with your right hand' };      // by the flashlight's hand
const liftLine = (said, light) => typeof said === 'string' && typeof LIFT[light] === 'string' && said.startsWith(`${LIFT[light]} (`) && /^\(\d+\.\d s\)$/.test(said.slice(LIFT[light].length + 1));

// ---- before a page is opened: where to stand for each thing, and which hiding spots each night shuts ----
// the standing places, from the reach table (tools/xrreach.mjs), made afresh so that it is of this tree
try { execFileSync(process.execPath, [path.join(ROOT, 'tools/xrreach.mjs')], { cwd: ROOT, stdio: 'ignore' }); } catch { /* it says FAIL when a thing has no place to stand: its table is written all the same */ }
const REACH_ROWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'out/work/xrreach.json'), 'utf8')).rows;
const rowOf = (kind, code) => REACH_ROWS.find((q) => q.kind === kind && q.code === code) ?? null;
// the walking grid, as the game reads it
const free = u8('free.u8'), NX = 600, NY = 400, RES = 0.1, HALF = RULES.hand.body;
const isFree = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1; };
const ok = (x, z) => isFree(x - HALF, z - HALF) && isFree(x + HALF, z - HALF) && isFree(x - HALF, z + HALF) && isFree(x + HALF, z + HALF);
// the hiding spots a night shuts, by the rules' own code (a night's number is its seed: src/game/game.js)
const { makeWorld, createSim } = await import('../src/sim/night.js');
const { makePaths } = await import('../src/sim/paths.js');
const sim = createSim(makeWorld({ nav, sight: u8('sight.u8'), paths: makePaths(nav, { keep: 1500 }) }));
const EVERY_HIDE = nav.hides.map((h) => h.code), ALL_HIDES = ONLY ? EVERY_HIDE.filter((c) => ONLY.includes(c)) : EVERY_HIDE, MOST_NIGHTS = 6;
if (ONLY && ALL_HIDES.length !== ONLY.length) throw new Error(`--only names a hiding spot the game has not: ${ONLY.filter((c) => !EVERY_HIDE.includes(c)).join(', ')}`);
// (R250) the eye height of a spot, as the data has it: the trial's (--eye), else the spot's own where the data gives one (`eye`,
// R251), else the rules' standing or crouching eye by the spot's posture, as the page takes it
const MAP_HIDES = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).hides;
const dataEye = (code) => { const h = MAP_HIDES.find((q) => q.code === code) ?? nav.hides.find((q) => q.code === code); return Number.isFinite(EYES[code]) ? EYES[code] : Number.isFinite(h.eye) ? h.eye : h.posture === 'stand' ? RULES.hand.eye : RULES.hand.crouch; };
const shutIn = (nightNo) => { const cfg = structuredClone(RULES); delete cfg._from; const n = sim.openNight(cfg, null, (SEED + nightNo - 1) >>> 0, { tell: true, wish: false }); return EVERY_HIDE.filter((_, i) => !n.hideOpen[i]).filter((c) => ALL_HIDES.includes(c)); };
const PLAN = []; { const got = new Set(); for (let k = 1; k <= MOST_NIGHTS && got.size < ALL_HIDES.length; k++) { const shut = shutIn(k); PLAN.push({ night: k, shut }); for (const c of ALL_HIDES) if (!shut.includes(c)) got.add(c); } }
const NIGHTS = PLAN.length, LONG = 36000;
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks in the long night, one a second from 2 s on

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, head: HEAD, ...(HIDES_ONLY ? { hidesOnly: true } : {}), ...(ONLY ? { only: ONLY } : {}), ...(Object.keys(EYES).length ? { eyesOfTheTrial: EYES } : {}), plan: PLAN, lines, measures };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
// --tell: says on the way what was done, with the seconds gone (to stderr; these are no lines of the result)
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
const emulatorVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version;
out.emulator = `iwer ${emulatorVersion}, Meta Quest 3`;

const site = await serve({ dist: !!a.dist });
const browser = await launch();
// a page that already has the headset in it (as tools/xrtest.mjs gives it)
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
    return page;
  },
};
let errors = [], stoppedAt = null, N_XR = XR;      // N_XR: the headset's numbers as the page has them (the address may have changed one)
const done = { job: [], switch: [], lure: [], throw: [], hide: [], shut: [], knock: null, nights: [] };
out.things = done;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const night = () => xr(() => window.__game.night());
  const things = () => xr(() => window.__game.things());
  const headTo = (x, y, z, yawDeg = 0, pitchDeg = 0) => xr(([x, y, z, yw, pt]) => {
    const d = window.__headset, h = (yw * Math.PI) / 360, p = (pt * Math.PI) / 360;
    d.position.set(x, y, z);
    d.quaternion.set(Math.cos(h) * Math.sin(p), Math.sin(h) * Math.cos(p), -Math.sin(h) * Math.sin(p), Math.cos(h) * Math.cos(p));
  }, [x, y, z, yawDeg, pitchDeg]);
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [hand, id, v]);
  const press = (hand, id) => xr(([h, i]) => window.__t.press(h, i), [hand, id]);
  // hiding by hand (src/xr/way.js, from xr-38 on): the left hand takes the edge in play and does what the spot asks, getting in or
  // out, and is put back where it was held; with ?xrway=0 the left trigger as before. Answers what the hand did
  const byEdge = async () => (N_XR.way?.on ? xr(async () => { const g = await window.__fx.hide(); return { did: g.did, kind: g.kind ?? null, far: g.far ?? null, why: g.why ?? null, given: g.given ?? false, at: g.at ?? null }; }) : (await press('left', 'trigger'), { did: true, byTrigger: true }));
  const place = (x, z, lookDeg) => xr(([x, z, l]) => window.__gameXR.place(x, z, l), [x, z, lookDeg]);
  // a point of the map, in the headset's own floor space (where a controller or the head must be put to be there)
  const local = (st, x, z) => { const ry = rad(st.rig.yaw), c = Math.cos(ry), s = Math.sin(ry), dx = x - st.rig.x, dz = z - st.rig.z; return [c * dx - s * dz, s * dx + c * dz]; };
  const handAt = (x, z, y = 1.0) => xr(([x, z, y]) => window.__t.hand(x, z, y), [x, z, y]);
  const standAt = (x, z, lookDeg) => xr(([x, z, l]) => window.__t.stand(x, z, l), [x, z, lookDeg]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));
  const shot = async (tag) => {
    if (!a.shot) return;
    const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${tag}$1`)), jpg = /\.jpe?g$/i.test(file);
    const p = await xr(([type, q]) => (window.__gameXR.state().presenting ? window.__gameXR.picture(type, q) : null), [jpg ? 'image/jpeg' : 'image/png', 0.88]);
    if (!p) return;
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(p.url.split(',')[1], 'base64'));
    (out.pictures ??= []).push({ tag, file: path.relative(ROOT, file) });
  };
  // what the game tells of each step (src/game/SOUNDS.md): the entries that come once, kept with the night's number and clock
  await xr(() => {
    const ONCE = ['fault starts', 'fault fixed', 'light on', 'light off', 'dead switch', 'knocked', 'landed', 'lure starts', 'in hiding', 'out of hiding', 'dawn', 'wake'];
    window.__heard = [];
    window.__game.onSounds((sounds, told, session) => { for (const e of sounds) if (ONCE.includes(e.what)) window.__heard.push({ t: session.night.t, ...e }); });
  });
  // What a hand does in several steps is done on the page in one go: each question to the page waits for the picture being drawn,
  // and on a slow machine that wait, not the game, was most of this tool's time.
  await xr((y) => { window.__headY = y; }, HEAD);
  await installHand(page, HEAD);                    // window.__fx: the emulated left hand for a fix done by the hand itself
  await xr(() => {
    const X = window.__gameXR, H = window.__headset, fit = (spec) => (e) => spec.what.includes(e.what) && (spec.key ? e[spec.key] === spec.val : true);
    window.__t = {
      // a button pressed for one picture and let go
      press: async (hand, id) => { const c = H.controllers[hand]; c.setButtonValueImmediate(id, 1); await X.after(1); c.setButtonValueImmediate(id, 0); return X.after(1); },
      // the body stood at a place by the check's door, the head over it and level, looking `look`; null when the place is no floor
      stand: async (x, z, look) => { H.position.set(0, window.__headY, 0); H.quaternion.set(0, 0, 0, 1); if (!X.place(x, z, look)) return null; return X.after(2); },
      // the left hand at a point of the map. The game's hand is at the controller's grip, which is not the point the emulator's
      // controller is put at: the hand is read and the controller put right once, so that the hand itself is where it was wanted
      hand: async (x, z, y) => {
        const put = (wx, wz) => { const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), dx = wx - st.rig.x, dz = wz - st.rig.z; H.controllers.left.position.set(c * dx - s * dz, y, s * dx + c * dz); };
        put(x, z); let q = await X.after(1);
        if (q.hands.left) { const ex = q.hands.left[0] - x, ez = q.hands.left[2] - z; if (Math.hypot(ex, ez) > 1e-3) { put(x - ex, z - ez); q = await X.after(1); } }
        return q;
      },
      // waits until the game's body is in a phase ('hidden', 'free'), `per` steps a picture, `most` steps at the longest
      untilGame: async (phase, most, per, back) => { X.hold(true, per); let st = X.state(); const end = st.step + most; while (st.game.phase !== phase && st.phase === 'night' && st.step < end) st = await X.after(per); X.hold(true, back); return st; },
      // waits for an entry the game told after `from` that fits; answers it (or null), the rules' state then, and how many are told
      waitHeard: async (from, spec, most) => { let st = X.state(); const end = st.step + most; for (;;) { const got = window.__heard.slice(from).find(fit(spec)); if (got || st.step >= end || st.phase !== 'night') return { got: got ?? null, night: window.__game.night(), heard: window.__heard.length }; st = await X.after(8); } },
    };
  });
  const heard = (from = 0) => xr((n) => window.__heard.slice(n), from);
  const heardSoFar = () => xr(() => window.__heard.length);
  // waits for an entry of the list that came after `from` and fits; `most` steps at the longest
  // spec: { what: [names], key, val }; answers { got, night, heard }
  const waitHeard = (from, spec, most = 240) => xr(([f, s, m]) => window.__t.waitHeard(f, s, m), [from, spec, most]);
  const untilGame = (phase, most = 900) => xr(([p, m, b]) => window.__t.untilGame(p, m, 60, b), [phase, most, PER]);      // a second of the night a picture

  // ---- into the headset ----
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  N_XR = N;
  await holdAt(PER);
  await headTo(0, HEAD, 0);
  const startNight = async (length, jobTimes) => {
    await xr(([length, times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = length; }, [length, jobTimes]);
    await headTo(0, HEAD, 0);
    await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 10);
    await button('right', 'trigger', 1); const st = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
    await after(2);
    return st.phase === 'night';
  };

  // ---- standing at a thing, and the hand at it ----
  // the places to try, best first: the reach table's best place, the thing's own standing point, rings about the thing
  const placesFor = (kind, code, x, z, node, rings = [0.6, 0.9, 1.2]) => {
    const row = rowOf(kind, code);
    return [...(row?.from ? [row.from] : []), ...(row?.itsPoint ? [row.itsPoint] : []), ...(node ? [node] : []), ...rings.flatMap((d) => [...Array(8)].map((_, k) => [x + Math.cos((k * Math.PI) / 4) * d, z + Math.sin((k * Math.PI) / 4) * d]))];
  };
  const standFor = async (tries, x, z, good) => {
    for (const [px, pz] of tries) {
      if (!ok(px, pz)) continue;
      const s = await standAt(px, pz, lookAt(px, pz, x, z));
      if (!s) continue;
      if (s.phase !== 'night') return null;
      if (good(s)) return s;
    }
    return null;
  };
  // The left hand put just within `reach` of the point (x, z), on the side of the body: as little held out as the game allows.
  // Answers the state then, and how far the hand is from the middle of the body, both read from the page.
  const handFor = async (s, x, z, reach, fits) => {
    const d = Math.hypot(x - s.game.x, z - s.game.z) || 1e-9, u = [(x - s.game.x) / d, (z - s.game.z) / d];
    let nth = 0;
    for (const within of [reach - 0.03, reach * 0.5, 0.05]) {
      nth++;
      const out = Math.max(0, d - within), want = [s.game.x + u[0] * out, s.game.z + u[1] * out];
      const q = await handAt(want[0], want[1]);
      const h = q.hands.left;
      if (fits(q)) return { st: q, out: h ? Math.hypot(h[0] - q.game.x, h[2] - q.game.z) : null, far: h ? Math.hypot(h[0] - x, h[2] - z) : null, bodyFar: d, nth, hand: h ? [h[0], h[2]] : null, body: [q.game.x, q.game.z] };
    }
    return null;
  };
  // the nearest point to the body on the line from a hiding spot's way in to the spot itself (the hand may be anywhere on it)
  const onLine = (px, pz, x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((px - x0) * dx + (pz - z0) * dz) / l2)) : 0; return [x0 + dx * t, z0 + dz * t]; };
  const board = (st) => st.words.promptLines.at(-1) ?? '';

  // ---- the hiding spots of one night: every open one that was not yet done, in and out; every shut one, tried ----
  const hidesOfNight = async (nightNo, T) => {
    const open = (await night()).hides.open, planned = PLAN[nightNo - 1], asPlanned = !!planned && T.hides.every((h) => !ALL_HIDES.includes(h.code) || open.includes(h.code) === !planned.shut.includes(h.code));
    const rec = { night: nightNo, open: open.filter((c) => ALL_HIDES.includes(c)).length, shut: T.hides.filter((h) => !open.includes(h.code) && ALL_HIDES.includes(h.code)).map((h) => h.code), asPlanned, in: [], tried: [] };
    for (const h of T.hides) {
      if (!ALL_HIDES.includes(h.code)) continue;
      const isOpen = open.includes(h.code);
      if (isOpen && done.hide.some((q) => q.code === h.code && q.ok)) continue;
      const s = await standFor(placesFor('hide', h.code, h.x, h.z, h.node), h.x, h.z, (q) => q.game.focus?.kind === 'hide' && q.game.focus.i === h.i);
      if (!s) { if ((await state()).phase !== 'night') break; (isOpen ? done.hide : done.shut).push({ code: h.code, name: h.name, night: nightNo, ok: false, why: 'no place found from which the game takes it as the thing in front' }); continue; }
      const [tx, tz] = onLine(s.game.x, s.game.z, h.x, h.z, h.spot[0], h.spot[1]);
      // (R396) a spot whose thing the night took away tonight (the page names them: way.absent): the hand at its place is near no thing
      const away = !isOpen && (s.way?.absent ?? []).includes(h.code);
      const hand = await handFor(s, tx, tz, XR.hand.reach, away ? (q) => !q.hands.near : (q) => q.hands.near?.kind === 'hide' && q.hands.near.i === h.i);
      if (!hand) { (isOpen ? done.hide : done.shut).push({ code: h.code, name: h.name, night: nightNo, ok: false, ...(away ? { away } : {}), why: away ? 'its thing is away tonight and the hand was all the same taken as near a thing' : 'the hand was not taken as at it' }); continue; }
      const said = board(hand.st), from = await heardSoFar();
      if (!isOpen) {
        // shut for the night: the board says so, and the trigger takes nobody in
        const [q, inNow, toldSince] = await xr(async ([per, back, from, edge]) => { const X = window.__gameXR; await window.__t.press('left', 'trigger'); if (edge) await window.__fx.hide(); X.hold(true, per); const q = await X.after(per); X.hold(true, back); return [q, window.__game.night().player.hidden, window.__heard.slice(from)]; }, [30, PER, from, !!N_XR.way?.on]);
        const good = q.game.phase === 'free' && inNow === null && said.startsWith(`${h.name}:`) && !/to hide|hide in here/.test(said) && !toldSince.some((e) => e.what === 'in hiding');
        done.shut.push({ code: h.code, name: h.name, night: nightNo, ok: good, board: said, phase: q.game.phase, out: hand.out, ...(away ? { away, near: hand.st.hands.near ?? null, handFar: hand.far } : {}) });
        rec.tried.push(h.code); tell(`night ${nightNo}: ${h.code} shut, tried: ${good ? 'as it should be' : 'NOT as it should be'}`);
        continue;
      }
      if (!done.hide.length && nightNo === 1) await shot('hide');
      // (from xr-38 on) the trigger with the hand at the spot takes nobody in; then the hand on the spot's edge
      let trigAt = null; if (N_XR.way?.on) { await press('left', 'trigger'); trigAt = (await after(20)).game.phase; }
      const wentIn = await byEdge();
      const inside = await untilGame('hidden');
      const wIn = await waitHeard(from, { what: ['in hiding'] }, 60), tellIn = wIn.got, rulesIn = wIn.night.player.hidden;
      // (R250) half a second in, for the black of getting in to lift: how high the eye is in there, and where the hands are
      const in2 = await after(30), saidIn = board(in2), from2 = wIn.heard;
      // the head's own 10 cm in there: the eye must go with it one to one (how dark it then is under a low roof is said, not judged)
      await headTo(0, HEAD + 0.1, 0); const up2 = await after(3); await headTo(0, HEAD, 0); const back2 = await after(12);
      const wentOut = await byEdge();
      const outSt = await untilGame('free');
      const wOut = await waitHeard(from2, { what: ['out of hiding'] }, 60), tellOut = wOut.got, rulesOut = wOut.night.player.hidden;
      const out2 = outSt.phase === 'night' ? await after(30) : outSt, c0 = hand.st.counts;
      const eye = { spot: dataEye(h.code), in: in2.body.eye, drawn: in2.head.y, set: in2.body.hideEye ?? null, rig: in2.rig.y, dark: in2.veil.dark, left: in2.hands.left?.[1] ?? null, right: in2.hands.rightAt?.[1] ?? null,
        up: up2.body.eye, upDark: up2.veil.dark, upRig: up2.rig.y, back: back2.body.eye, backDark: back2.veil.dark,
        // (the ruling of Dec 13, 2:37 PM MT) the hands resting on the floor of a spot that lowered the rig: the lowest point of each shape and
        // the flashlight's light over the game's floor in there, how far each was raised, and the shapes in the headset's floor space before and after
        low: in2.hands.lowest ?? null, rest: in2.hands.rest ?? null, light: in2.torch?.pos?.[1] ?? null, before: hand.st.hands.inRig ?? null, after: out2.hands.inRig ?? null, restOut: out2.hands.rest ?? null,
        lightUnder: (out2.counts.lightUnder ?? 0) - (c0.lightUnder ?? 0), beamUnder: (out2.counts.beamUnder ?? 0) - (c0.beamUnder ?? 0),
        out: out2.body.eye, outRig: out2.rig.y, changed: (out2.counts.lifts ?? 0) - (c0.lifts ?? 0), changedSeen: (out2.counts.liftsSeen ?? 0) - (c0.liftsSeen ?? 0), posture: (MAP_HIDES.find((q) => q.code === h.code) ?? nav.hides.find((q) => q.code === h.code)).posture };
      const good = inside.game.phase === 'hidden' && tellIn?.spot === h.code && rulesIn === h.code && outSt.game.phase === 'free' && !!tellOut && rulesOut === null && ok(outSt.game.x, outSt.game.z)
        && said.includes(N_XR.way?.on ? 'to hide' : 'hide in here') && said.includes(h.name) && saidIn.includes('get out')
        && (!N_XR.way?.on || (trigAt === 'free' && wentIn.did && wentOut.did));
      const was = done.hide.findIndex((q) => q.code === h.code); if (was >= 0) done.hide.splice(was, 1);
      done.hide.push({ code: h.code, name: h.name, night: nightNo, ok: good, byEdge: !!N_XR.way?.on, trigAt, wentIn, wentOut, board: said, boardInside: saidIn, in: inside.game.phase, told: tellIn?.spot ?? null, rules: rulesIn, outPhase: outSt.game.phase, toldOut: !!tellOut, out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar, stood: [r(s.game.x), r(s.game.z)], eye });
      rec.in.push(h.code); tell(`night ${nightNo}: ${h.code} in and out: ${good ? 'yes' : 'NO'}; the eye in there ${r(eye.in, 4)} m (the spot's ${eye.spot}), with the head 0.1 m higher ${r(eye.up, 4)} m (darkness ${r(eye.upDark, 2)}), the hands ${r(eye.left ?? NaN, 3)} and ${r(eye.right ?? NaN, 3)} m over the floor (their lowest points ${r(eye.low?.left ?? NaN, 3)} and ${r(eye.low?.right ?? NaN, 3)} m), the rig at ${r(eye.rig, 4)} m, out again ${r(eye.out, 4)} m`);
      if (outSt.phase !== 'night') break;
    }
    return rec;
  };

  // ---- the nights ----
  let T = null;
  for (let nightNo = 1; nightNo <= NIGHTS; nightNo++) {
    const last = nightNo === NIGHTS;
    // a short night is as long as its hiding spots need, with room to spare; it then runs out to 6 AM by itself
    const todo = ALL_HIDES.filter((c) => !PLAN[nightNo - 1].shut.includes(c) && !done.hide.some((q) => q.code === c && q.ok)).length;
    const length = last ? LONG : 30 + 7 * todo + 2 * PLAN[nightNo - 1].shut.length;
    // with the hiding spots alone (--hides, --only) no fault breaks in the last night either: the check does not use them, and a night
    // that breaks all 12 can leave the rules without a fault to pick (src/sim/night.js: the ones left are all in the wing of the last)
    const began = await startNight(length, last && (!HIDES_ONLY || BREAK_ALL) ? JOB_TIMES : JOB_TIMES.map(() => 100000));
    if (!began) { done.nights.push({ night: nightNo, began: false }); stoppedAt = `night ${nightNo} did not start on the trigger`; break; }
    T ??= await things();
    // a trial's eye heights (--eye), given to the game's hides of this page once
    if (nightNo === 1 && Object.keys(EYES).length) out.eyesSet = await xr(([E, hides]) => hides.filter((h) => h.code in E).map((h) => window.__gameXR.hideEye(h.i, E[h.code])), [EYES, T.hides.map((h) => ({ i: h.i, code: h.code }))]);
    const info = { night: nightNo, began: true, seconds: length, last };
    tell(`night ${nightNo} began (${length} s long)`);
    done.nights.push(info);

    if (last && !HIDES_ONLY) {
      // ---- the faults: all of them break in the first seconds; each is fixed by the left trigger held with the hand at it,
      // but those a hand does itself (the table `fix.jobs` of src/xr/numbers.js): the grip on the piece, the hand going with it ----
      await holdAt(60); for (let k = 0; k < 40 && (await night()).faults.length < T.faults.length; k++) await after(60); await holdAt(PER);
      const broke = (await night()).faults.map((f) => f.code);
      info.broke = broke;
      // the breaker first: with it out, the building is dark and no switch lights a room
      // (R526, the lead's mail of Dec 21, 2026) What the board must say the fix is: the game's own table (things().faults), but
      // at J11, the Security office's recorder, the sentence below, written here and not read off the game: no other words
      // pass at J11, and a board that also has the map's old sentence does not pass.
      const RECORDER = 'Hold the recorder button until the timer ends', RECORDER_WAS = 'Restart the recorder and wait for it to boot';
      const fixSays = (f) => (f.code === 'J11' ? RECORDER : f.fix);
      const fixSaid = (text, f) => text.includes(fixSays(f)) && !(f.code === 'J11' && text.includes(RECORDER_WAS));
      for (const f of [...T.faults].sort((p, q) => (q.code === 'J1') - (p.code === 'J1'))) {
        if (!broke.includes(f.code)) { done.job.push({ code: f.code, what: f.what, ok: false, why: 'it did not break in this night' }); continue; }
        const s = await standFor(placesFor('job', f.code, f.x, f.z, f.node), f.x, f.z, (q) => q.game.focus?.kind === 'job' && (f.code === 'J1' && N.fix?.jobs?.J1 ? liftLine(q.game.prompt, q.settings?.light) : fixSaid(q.game.prompt, f)));
        if (!s) { done.job.push({ code: f.code, what: f.what, ok: false, why: 'no place found from which the game takes it as the thing in front' }); continue; }
        if (N.fix?.jobs?.[f.code]) {
          // A fault the hand does itself (src/xr/fix.js): no trigger. The left hand goes to the piece as it is drawn and does what the
          // map's words say (a lever: the grip closes on it and the hand lifts with it; buttons: the first finger pushes the lit one
          // in and holds it; a knob: the grip closes on it and the wrist turns; a wheel: both grips on its rim, going round)
          // until the rules have the fault fixed (tools/xrfixdo.mjs is that hand; tools/xrfix.mjs tries each in full:
          // the seconds, and that it stops when the hand lets go). Here it is one of the twelve, done as a player has to do it.
          const said = board(s), from = await heardSoFar();
          if (!done.job.length) await shot('fault');
          const got = await xr(async ([code, spare, back, from]) => {
            const X = window.__gameXR; X.hold(true, 3);
            const g = await window.__fx.doFix(code, spare); X.hold(true, back);
            return { ...g, told: (await window.__t.waitHeard(from, { what: ['fault fixed'], key: 'job', val: code }, 60)).got };
          }, [f.code, 20, PER, from]);
          tell(`${f.code} fixed by the hand itself: ${got.fixed}`);
          done.job.push({ code: f.code, what: f.what, secs: got.secs, ok: got.fixed && !!got.told && Math.hypot(got.end.game.x - s.game.x, got.end.game.z - s.game.z) < 1e-6 && (f.code === 'J1' ? liftLine(said, s.settings?.light) : fixSaid(said, f)) && got.end.game.holding < 0, board: said, fixed: got.fixed, told: !!got.told,
            byHand: N.fix.jobs[f.code].kind, took: got.took, out: got.out, far: got.far, nth: 1, bodyFar: Math.hypot(f.x - s.game.x, f.z - s.game.z), stood: [r(s.game.x), r(s.game.z)] });
          continue;
        }
        const hand = await handFor(s, f.x, f.z, XR.hand.reach, (q) => q.hands.near?.kind === 'job');
        if (!hand) { done.job.push({ code: f.code, what: f.what, ok: false, why: 'the hand was not taken as at it' }); continue; }
        const said = board(hand.st), from = await heardSoFar();
        if (!done.job.length) await shot('fault');
        // the trigger held until the rules have it fixed (half a second of the night a picture), then let go
        const { secs, fixed, end, told } = await xr(async ([code, spare, per, back, from]) => {
          const X = window.__gameXR, c = window.__headset.controllers.left, mine = () => window.__game.night().faults.find((q) => q.code === code), secs = mine().secs;
          c.setButtonValueImmediate('trigger', 1); let st = await X.after(1); const most = st.step + (secs + spare) * 60; let fixed = false;
          X.hold(true, per);
          while (!fixed && st.step < most && st.phase === 'night') { st = await X.after(per); fixed = mine().fixedAt >= 0; }
          X.hold(true, back);
          c.setButtonValueImmediate('trigger', 0); const end = await X.after(1);
          return { secs, fixed, end, told: (await window.__t.waitHeard(from, { what: ['fault fixed'], key: 'job', val: code }, 60)).got };
        }, [f.code, 20, Math.max(PER, 30), PER, from]);
        tell(`${f.code} fixed: ${fixed}`);
        done.job.push({ code: f.code, what: f.what, secs, ok: fixed && !!told && Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z) < 1e-6 && fixSaid(said, f), board: said, fixed, told: !!told, out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar, stood: [r(s.game.x), r(s.game.z)] });
      }

      // ---- the light switches: the left trigger with the hand at it. What the board promises is what the rules must then do ----
      const useSwitch = async (sw, mayWait) => {
        const fitsMe = (q) => q.game.focus?.kind === 'switch' && q.game.focus.i === sw.i;
        let s = await standFor(placesFor('switch', `switch ${sw.i}`, sw.x, sw.z, sw.node), sw.x, sw.z, fitsMe);
        if (!s) return { i: sw.i, room: sw.room, ok: false, why: 'no place found from which the game takes it as the thing in front' };
        const resting = (q) => q.game.prompt.includes('resting');
        if (resting(s) && !mayWait) return { i: sw.i, room: sw.room, later: true };
        // a room's breaker rests after its light went out; the switch is used when it has rested
        let waited = 0;
        if (resting(s)) { const w0 = s.step; await holdAt(60); s = await until((q) => !resting(q) || q.phase !== 'night', (RULES.lights.cool + 5) * 60, 60); await holdAt(PER); s = await after(1); waited = (s.step - w0) / 60; }
        const hand = await handFor(s, sw.x, sw.z, XR.hand.reach, (q) => q.hands.near?.kind === 'switch' && q.hands.near.i === sw.i);
        if (!hand) return { i: sw.i, room: sw.room, ok: false, why: 'the hand was not taken as at it' };
        const said = board(hand.st), want = said.endsWith('room light on') ? 'light on' : said.endsWith('room light off') ? 'light off' : 'dead switch', from = await heardSoFar();
        if (!done.switch.length) await shot('switch');
        await press('left', 'trigger');
        const w = await waitHeard(from, { what: ['light on', 'light off', 'dead switch'], key: 'room', val: sw.room }, 120), told = w.got, lit = w.night.lit.includes(sw.room);
        return { i: sw.i, room: sw.room, ok: !!told && told.what === want && lit === (want === 'light on') && said.startsWith(`${WORDS.use}:`), board: said, did: told?.what ?? null, why2: told?.why ?? null, lit, waited: r(waited, 1), out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar, stood: [r(s.game.x), r(s.game.z)] };
      };
      const later = [];
      for (const sw of T.switches) { const q = await useSwitch(sw, false); tell(`switch ${sw.i + 1} (${sw.room}): ${q.later ? 'resting, later' : q.did ?? q.why}`); if (q.later) later.push(sw); else done.switch.push(q); }

      // ---- the lures: the left trigger with the hand at it ----
      for (const m of T.makers.filter((q) => q.kind === 'lure')) {
        const s = await standFor(placesFor('lure', m.code, m.x, m.z, null), m.x, m.z, (q) => q.game.focus?.kind === 'lure' && q.game.focus.i === m.i);
        if (!s) { done.lure.push({ code: m.code, name: m.name, ok: false, why: 'no place found from which the game takes it as the thing in front' }); continue; }
        const hand = await handFor(s, m.x, m.z, XR.hand.reach, (q) => q.hands.near?.kind === 'lure' && q.hands.near.i === m.i);
        if (!hand) { done.lure.push({ code: m.code, name: m.name, ok: false, why: 'the hand was not taken as at it' }); continue; }
        const said = board(hand.st), from = await heardSoFar();
        if (!done.lure.length) await shot('lure');
        await press('left', 'trigger');
        const told = (await waitHeard(from, { what: ['lure starts'], key: 'thing', val: m.code }, 160)).got;
        tell(`${m.code} set going: ${!!told}`);
        done.lure.push({ code: m.code, name: m.name, ok: !!told && told.seconds === RULES.hand.lure[m.code] && said.startsWith(`${WORDS.use}:`), board: said, seconds: told?.seconds ?? null, out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar, stood: [r(s.game.x), r(s.game.z)] });
      }

      // ---- the things to throw: taken up by the grip with the hand at it, thrown by the hand's own swing, down again ----
      const A = [-0.15, 1.25, 0.3], SW = [0, 0.18, 0.52], FINE = Math.min(PER, 3);
      const handThen = (p, open, steps) => xr(([p, open, n]) => { const c = window.__headset.controllers.left; c.position.set(...p); if (open) c.setButtonValueImmediate('squeeze', 0); return window.__gameXR.after(n); }, [p, open, steps]);
      for (const m0 of T.makers.filter((q) => q.canThrow)) {
        const m = (await things()).makers[m0.i], reach = handReach(m.take, RULES.hand.use);
        const s = await standFor(placesFor('throw', m.code, m.x, m.z, null, [0.7, 1.0, 1.3]), m.x, m.z, (q) => q.game.prompt.startsWith(`${WORDS.grab}: pick up`) && q.game.prompt.includes(m.name));
        if (!s) { done.throw.push({ code: m.code, name: m.name, ok: false, why: 'no place found from which the game offers it to the grip' }); continue; }
        const hand = await handFor(s, m.x, m.z, reach, (q) => q.hands.canTake);
        if (!hand) { done.throw.push({ code: m.code, name: m.name, ok: false, why: 'the hand was not taken as at it' }); continue; }
        const said = board(hand.st);
        if (!done.throw.length) await shot('thing');
        await button('left', 'squeeze', 1); const held = await after(4);
        if (held.game.holding !== m.i) { await button('left', 'squeeze', 0); await after(2); done.throw.push({ code: m.code, name: m.name, ok: false, why: `the grip did not take it (the game holds ${held.game.holding})`, board: said, out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar }); continue; }
        const saidHeld = board(held), from = await heardSoFar();
        // turned to the open floor behind; the hand held out in front, then let go at the end of a swing forward and up
        await headTo(0, HEAD, 0, 180, 0); await after(2);
        await holdAt(FINE); await handThen(A, false, 8);
        const let1 = await handThen([A[0] + SW[0], A[1] + SW[1], A[2] + SW[2]], true, 2); await holdAt(PER);
        const told = (await waitHeard(from, { what: ['landed'], key: 'thing', val: m.code }, 600)).got, now = (await things()).makers[m.i];
        tell(`${m.code} taken and thrown: landed ${!!told}`);
        const flew = told && let1.thrown?.from ? Math.hypot(told.x - let1.thrown.from[0], told.z - let1.thrown.from[2]) : null;
        done.throw.push({ code: m.code, name: m.name, takes: m.takes, ok: let1.game.holding < 0 && !!told && (let1.thrown?.speed ?? 0) > 0 && said.startsWith(`${WORDS.grab}: pick up`) && saidHeld.startsWith(`${WORDS.grab}: throw`),
          board: said, boardHeld: saidHeld, speed: let1.thrown?.speed ?? null, flew, landed: told ? [told.x, told.z] : null, drawn: now.drawn, handWithin: reach, out: hand.out, far: hand.far, nth: hand.nth, bodyFar: hand.bodyFar, stood: [r(s.game.x), r(s.game.z)] });
        await headTo(0, HEAD, 0); await after(1);
      }

      // ---- a switch whose room's breaker was resting: now, or when it has rested ----
      for (const sw of later) done.switch.push(await useSwitch(sw, true));
      done.switch.sort((p, q) => p.i - q.i);

      // ---- a thing knocked over by a real step: the head steps toward it, the body walks after the head and knocks it ----
      {
        const now = (await things()).makers, cand = now.filter((m) => !m.canThrow && (m.kind === 'clang' || m.kind === 'clatter') && m.from && m.drawn === 'standing');
        for (const m of cand) {
          const [fx, fz] = m.from, d = Math.hypot(m.x - fx, m.z - fz), step = Math.min(d - 0.15, d - m.knock + 0.3), u = [(m.x - fx) / d, (m.z - fz) / d];
          await headTo(0, HEAD, 0);
          if (!(await place(fx, fz, lookAt(fx, fz, m.x, m.z)))) continue;
          const s0 = await after(2), from = await heardSoFar(), [lx, lz] = local(s0, fx + u[0] * step, fz + u[1] * step);
          await holdAt(FINE);
          await headTo(lx, HEAD, lz);
          const told = (await waitHeard(from, { what: ['knocked'], key: 'thing', val: m.code }, 240)).got, s1 = await after(1);
          await holdAt(PER);
          const all = (await heard(from)).filter((e) => e.what === 'knocked').map((e) => e.thing), after1 = (await things()).makers[m.i];
          const paces = ['sneak', 'walk', 'run'].map((k) => [k, s1.body.followed[k] - s0.body.followed[k]]).filter((p) => p[1] > 0);
          done.knock = { code: m.code, name: m.name, kind: m.kind, ok: !!told && Math.hypot(s1.rig.x - s0.rig.x, s1.rig.z - s0.rig.z) < 1e-6 && ok(s1.game.x, s1.game.z), from: m.from, knockWithin: m.knock, bodyFar: d, headStep: step,
            walked: Math.hypot(s1.game.x - s0.game.x, s1.game.z - s0.game.z), endFar: Math.hypot(s1.game.x - m.x, s1.game.z - m.z), paces, knocked: all, drawn: after1.drawn, rigMoved: Math.hypot(s1.rig.x - s0.rig.x, s1.rig.z - s0.rig.z) };
          tell(`${m.code} knocked by a step: ${!!told}`);
          await shot('knocked');
          await headTo(0, HEAD, 0); await after(2);
          break;
        }
        if (!done.knock) done.knock = { ok: false, why: cand.length ? 'the body could not be put at the start of a walk at any of them' : 'the game names no thing standing on the floor with a straight walk up to it' };
      }
    }

    // ---- the hiding spots of this night ----
    info.hides = await hidesOfNight(nightNo, T);
    if (last && HIDES_ONLY && BREAK_ALL) { info.broke = (await night()).faults.map((f) => f.code); tell(`night ${nightNo}: told to break all ${T.faults.length} faults (--breakall): ${info.broke.length} are broken after the hiding spots`); }

    if (!last) {
      // the short night runs out to 6 AM by itself; the title comes back, and the next night starts on the trigger
      await holdAt(60);
      const from = await heardSoFar();
      await until((s) => s.phase !== 'night', (length + 30) * 60, 60);
      const title = await until((s) => s.phase === 'title' && s.words.screen === 'title', 3600, 60);
      await holdAt(PER);
      tell(`night ${nightNo} ran out; the title is back: ${title.phase === 'title'}`);
      info.dawn = (await heard(from)).some((e) => e.what === 'dawn'); info.title = title.phase === 'title'; info.line = title.words.screenLines.find((l) => l.startsWith('Night')) ?? '';
      if (!info.title) { stoppedAt = `night ${nightNo} did not come to 6 AM and back to the title (the game is at: ${title.phase})`; break; }
    }
  }
  out.endedAt = (await state()).phase;
  out.heard = (await heard(0)).length;
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

// ---- the lines ----
const outOf = (list) => list.filter((q) => q.ok && Number.isFinite(q.out));
const most = (list) => { const m = outOf(list).sort((p, q) => q.out - p.out)[0]; return m ? `${m.code ?? `switch ${m.i + 1}`} ${m.out.toFixed(2)} m` : 'none'; };
const bad = (list, id = (q) => q.code) => list.filter((q) => !q.ok).map((q) => `${id(q)}${q.why ? ` (${q.why})` : ''}`);
const count = (list, n) => `${list.filter((q) => q.ok).length} of ${n}`;
const nJobs = nav.jobs.length, nSw = nav.switches.length, lureCodes = nav.noise.filter((m) => m.kind === 'lure').map((m) => m.code), throwCodes = nav.noise.filter((m) => m.throw).map((m) => m.code);
const missing = (list, codes) => codes.filter((c) => !list.some((q) => q.code === c));
const why = stoppedAt ? `; ${stoppedAt}` : '';

if (!HIDES_ONLY) { const L = done.job, miss = missing(L, nav.jobs.map((j) => j.code));
  const own = L.filter((q) => q.byHand);
  say(L.filter((q) => q.ok).length === nJobs, 'every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work', `${count(L, nJobs)}${own.length ? ` (${own.map((q) => `${q.code} by ${{ lever: 'the grip on its lever', buttons: 'the finger on its button', knob: 'the grip on its knob, turned by the wrist', parts: 'the finger on its button, then the grip on its dial', wheel: 'both grips on its wheel' }[q.byHand] ?? q.byHand}${q.ok ? `, ${r(q.took, 2)} s from the first touch to fixed` : ''}`).join('; ')}; the others by the trigger)` : ''}${bad(L).length ? `; not: ${bad(L).join(', ')}` : ''}${miss.length ? `; not reached: ${miss.join(', ')}` : ''}${why}; the work the rules counted: ${L.filter((q) => q.ok).reduce((t, q) => t + q.secs, 0)} s in all (${L.filter((q) => q.ok).map((q) => `${q.code} ${q.secs} s`).join(', ')})`,
    `all ${nJobs} break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full`); }
if (!HIDES_ONLY) { const L = done.switch, on = L.filter((q) => q.ok && q.did === 'light on'), off = L.filter((q) => q.ok && q.did === 'light off'), dead = L.filter((q) => q.ok && q.did === 'dead switch'), rested = L.filter((q) => q.ok && q.waited > 0), rooms = [...new Set(nav.switches.map((q) => q.room))];
  say(L.filter((q) => q.ok).length === nSw && rooms.every((room) => on.some((q) => q.room === room)), 'every light switch answers the left trigger with the hand at it', `${count(L, nSw)}: ${on.length} lit their room (${rooms.filter((room) => on.some((q) => q.room === room)).length} of the ${rooms.length} rooms with a switch were lit by hand)${off.length ? `, ${off.length} put the light of a lit room out (${off.map((q) => `switch ${q.i + 1}, ${q.room}`).join('; ')})` : ''}${dead.length ? `, ${dead.length} clicked with no light (${dead.map((q) => `switch ${q.i + 1}, ${q.room}: ${q.why2}`).join('; ')})` : ''}`
    + `${rested.length ? `; ${rested.map((q) => `switch ${q.i + 1} (${q.room}) was used once its room's breaker had rested, ${q.waited} s of the night later`).join('; ')}` : ''}${bad(L, (q) => `switch ${q.i + 1}`).length ? `; not: ${bad(L, (q) => `switch ${q.i + 1}`).join(', ')}` : ''}${L.length < nSw ? `; not reached: ${nSw - L.length}` : ''}${why}`,
    `a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests ${RULES.lights.cool} s after its light went out (config/rules.json)`); }
if (!HIDES_ONLY) { const L = done.lure, miss = missing(L, lureCodes);
  say(L.filter((q) => q.ok).length === lureCodes.length, 'every lure is set going by the left trigger with the hand at it', `${count(L, lureCodes.length)}${L.filter((q) => q.ok).length ? `: ${L.filter((q) => q.ok).map((q) => `${q.name} (${q.code}) for ${q.seconds} s`).join(', ')}` : ''}${bad(L).length ? `; not: ${bad(L).join(', ')}` : ''}${miss.length ? `; not reached: ${miss.join(', ')}` : ''}${why}`,
    'the game tells it once (lure starts) with the seconds the rules give that lure'); }
if (!HIDES_ONLY) { const L = done.throw, miss = missing(L, throwCodes), good = L.filter((q) => q.ok), longer = good.filter((q) => q.handWithin > XR.hand.reach + 1e-9);
  say(good.length === throwCodes.length, 'every thing to throw is taken up by the grip with the hand at it, and thrown by the hand\'s swing', `${count(L, throwCodes.length)}${good.length ? `: thrown ${good.map((q) => `${q.code} ${r(q.flew ?? 0, 1)} m`).join(', ')}` : ''}${bad(L).length ? `; not: ${bad(L).join(', ')}` : ''}${miss.length ? `; not reached: ${miss.join(', ')}` : ''}${why}`
    + `${longer.length ? `; ${longer.map((q) => `${q.code} (${q.name}) may be taken with the hand within ${r(q.handWithin)} m of it: the hand was ${q.far.toFixed(2)} m from it, held out ${q.out.toFixed(2)} m from the middle of the body, the body ${r(q.bodyFar)} m from it`).join('; ')}` : ''}`,
    'the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed)'); }
if (!HIDES_ONLY) { const k = done.knock;
  say(!!k?.ok, 'a thing standing on the floor is knocked over by a real step', k?.ok ? `${k.name} (${k.code}): the body stood ${r(k.bodyFar)} m from it; the head stepped ${r(k.headStep)} m toward it; the game's body walked ${r(k.walked)} m after the head (${k.paces.map((p) => `${p[0]} for ${p[1]} steps`).join(', then ') || 'no pace'}) and came within ${r(k.endFar)} m of it; the game told: knocked ${k.knocked.join(', ')}; it is drawn: ${k.drawn}; the play space moved ${r(k.rigMoved * 1000, 3)} mm`
    : `${k?.why ?? (k ? `${k.name} (${k.code}): the head stepped ${r(k.headStep)} m toward it from ${r(k.bodyFar)} m; the body walked ${r(k.walked)} m and ended ${r(k.endFar)} m from it; the game told no knock of it (it knocks within ${r(k.knockWithin)} m, at a walk or a run)` : 'not reached')}${why}`,
    'no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak'); }
{ const L = done.hide, good = L.filter((q) => q.ok), miss = missing(L, ALL_HIDES), by = done.nights.filter((n) => n.hides).map((n) => `night ${n.night}: ${n.hides.in.length} got into (${n.hides.open} open, shut: ${n.hides.shut.join(' ')})`);
  say(good.length === ALL_HIDES.length, N_XR.way?.on ? 'every hiding spot is got into and out of by the left hand on its edge' : 'every hiding spot is got into and out of by the left trigger with the hand at it', `${N_XR.way?.on ? `the trigger with the hand at the spot took nobody in at ${L.filter((q) => q.trigAt === 'free').length} of ${L.length}; the grip closed on the edge at most ${r(Math.max(0, ...L.map((q) => Math.max(q.wentIn?.far ?? 0, q.wentOut?.far ?? 0))) * 100, 1)} cm from it; by kind getting in: ${['shut', 'soft', 'take'].map((k) => `${k} ${L.filter((q) => q.wentIn?.kind === k).length}`).join(', ')}; the edge stood at the room's own place for the hand (R354) at ${L.filter((q) => q.wentIn?.given).length} of ${L.length}${L.some((q) => q.wentIn?.given) ? ` (${L.filter((q) => q.wentIn?.given).map((q) => q.code).join(' ')})` : ''}; ` : ''}${count(L, ALL_HIDES.length)} over ${done.nights.filter((n) => n.hides).length} nights; ${by.join('; ')}${bad(L).length ? `; not: ${bad(L).join(', ')}` : ''}${miss.length ? `; not reached: ${miss.join(', ')}` : ''}${why}`,
    `a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: ${done.nights.filter((n) => n.hides).every((n) => n.hides.asPlanned) ? 'the page had the same in every night' : 'THE PAGE HAD OTHERS in a night'}`); }
// (R250) the eye in each spot, at the head's height this run was given
{ const L = done.hide.filter((q) => q.eye), near = (v, w) => Math.abs(v - w) < 0.001, mm = (v) => r(v * 1000, 1);
  const good = (q) => near(q.eye.in, q.eye.spot) && near(q.eye.drawn, q.eye.spot) && q.eye.set === q.eye.spot && q.eye.dark === 0 && near(q.eye.up, q.eye.spot + 0.1) && q.eye.upRig === q.eye.rig && near(q.eye.back, q.eye.spot) && q.eye.backDark === 0 && near(q.eye.out, HEAD) && q.eye.outRig === 0 && q.eye.changedSeen === 0 && near(q.eye.rig, q.eye.spot - HEAD);
  const by = [...new Set(L.map((q) => q.eye.spot))].sort((p, q) => q - p).map((e) => { const G = L.filter((q) => q.eye.spot === e), off = Math.max(...G.map((q) => Math.abs(q.eye.in - e))), lows = (k) => `${r(Math.min(...G.map((q) => q.eye[k] ?? NaN)), 3)} m`;
    return `${e} m in ${G.length} (${G.map((q) => q.code).join(' ')}): the eye at most ${mm(off)} mm from it, the rig ${G[0].eye.rig < 0 ? 'lowered' : 'raised'} by ${r(Math.abs(G[0].eye.rig), 3)} m, the left hand ${lows('left')} and the right hand ${lows('right')} over the game's floor at the lowest`; });
  const notGood = L.filter((q) => !good(q)), under = L.filter((q) => (q.eye.left ?? 1) < 0 || (q.eye.right ?? 1) < 0);
  say(L.length === ALL_HIDES.length && !notGood.length && N_XR.hide.eye !== false, 'in every hiding spot the eye is at the spot\'s own height, whatever the player\'s (R250)',
    `the head ${HEAD} m over the play space's floor: ${L.length - notGood.length} of ${ALL_HIDES.length}; the spot's eye height ${by.join('; ')}${notGood.length ? `; NOT: ${notGood.map((q) => `${q.code} (the spot's ${q.eye.spot} m, the eye in there ${r(q.eye.in, 4)} m, the eyes' cameras ${r(q.eye.drawn, 4)} m, darkness ${q.eye.dark}, with the head 0.1 m higher ${r(q.eye.up, 4)} m and back ${r(q.eye.back, 4)} m with darkness ${q.eye.backDark}, out again ${r(q.eye.out, 4)} m with the rig at ${r(q.eye.outRig, 4)} m, pictures not wholly black in which the rig's height changed: ${q.eye.changedSeen})`).join('; ')}` : ''}; `
      + `the head's own 0.1 m up in there moves the eye 0.1 m, at most ${mm(Math.max(0, ...L.map((q) => Math.abs(q.eye.up - q.eye.spot - 0.1))))} mm off, with the rig where it was, the picture then clear but in ${L.filter((q) => q.eye.upDark > 0).length}${L.some((q) => q.eye.upDark > 0) ? ` (${L.filter((q) => q.eye.upDark > 0).map((q) => `${q.code}: darkness ${r(q.eye.upDark, 2)}`).join(', ')})` : ''}, and clear again with the head back; `
      + `out again the eye is at most ${mm(Math.max(0, ...L.map((q) => Math.abs(q.eye.out - HEAD))))} mm from the head's own height; pictures in which the rig's height changed for a spot: ${L.reduce((n, q) => n + q.eye.changed, 0)}, of them not wholly black: ${L.reduce((n, q) => n + q.eye.changedSeen, 0)}${N_XR.hide.eye === false ? '; the switch `hide.eye` (src/xr/numbers.js) is OFF on this page' : ''}${why}`,
    `the spot's eye height: ${Object.keys(EYES).length ? `this run's trial for ${Object.entries(EYES).map(([c, v]) => `${c} ${v} m`).join(', ')} (--eye), else ` : ''}the spot's own where the data gives one, else the rules' standing eye ${RULES.hand.eye} m in a spot to stand in and their crouching eye ${RULES.hand.crouch} m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm`);
  if (under.length) measure(`a hand under the game's floor in a hiding spot, with the head ${HEAD} m up and the hands where this tool holds them (the left 1.0 m over the play space's floor, at the spot; the right where the emulator leaves it): ${under.map((q) => `${q.code} (eye ${q.eye.spot} m): left ${r(q.eye.left ?? NaN, 3)} m, right ${r(q.eye.right ?? NaN, 3)} m`).join('; ')}. The hands ride on the rig, so they are as far under the eyes as the player holds them; a hand under the floor is not seen`);
}
// (the lead's ruling of Dec 13, 2:37 PM MT) while a hiding spot has the rig lowered, no hand and no light under the game's floor
{ const L = done.hide.filter((q) => q.eye && q.eye.low), low = L.filter((q) => q.eye.rig < 0), F = N_XR.hide.handFloor, mm = (v) => r(v * 1000, 1);
  const apart = (p, q) => (p && q ? Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) : p === q ? 0 : 1e9), moved = (q) => Math.max(apart(q.eye.before.left, q.eye.after.left), apart(q.eye.before.right, q.eye.after.right));
  const lowest = (q) => Math.min(q.eye.low.left ?? 1e9, q.eye.low.right ?? 1e9);
  const good = (q) => (q.eye.rig >= 0 || (lowest(q) >= F - 0.001 && (q.eye.light === null || q.eye.light >= 0))) && q.eye.lightUnder === 0 && q.eye.beamUnder === 0 && moved(q) < 0.001 && (q.eye.restOut?.left ?? 0) === 0 && (q.eye.restOut?.right ?? 0) === 0;
  const notGood = L.filter((q) => !good(q)), raised = low.filter((q) => q.eye.rest.left > 0 || q.eye.rest.right > 0);
  say(Number.isFinite(F) && L.length === ALL_HIDES.length && !notGood.length, 'while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game\'s floor',
    `the head ${HEAD} m over the play space's floor: ${L.length - notGood.length} of ${ALL_HIDES.length}; the rig was lowered in ${low.length}${low.length ? `: the lowest point of a hand's shape in there ${r(Math.min(...low.map(lowest)), 3)} m over the game's floor at the least (the hands' floor: ${F} m), the flashlight's light ${r(Math.min(...low.map((q) => q.eye.light ?? 1e9)), 3)} m at the least` : ''}`
      + `${raised.length ? `; a hand was drawn over where the controller is in ${raised.length} (${raised.map((q) => `${q.code}: left by ${r(q.eye.rest.left, 3)} m, right by ${r(q.eye.rest.right, 3)} m`).join('; ')})` : '; no hand had to be drawn over where the controller is'}`
      + `; pictures in a spot with the light under the floor: ${L.reduce((n, q) => n + q.eye.lightUnder, 0)}, steps in which the rules were given a beam from under it: ${L.reduce((n, q) => n + q.eye.beamUnder, 0)}; out again both hands' shapes are at most ${mm(Math.max(0, ...L.map(moved)))} mm from where they were before getting in, in the headset's own space, and none is drawn over its controller`
      + `${notGood.length ? `; NOT: ${notGood.map((q) => `${q.code} (the rig at ${r(q.eye.rig, 3)} m, the lowest points ${r(q.eye.low.left ?? NaN, 3)} and ${r(q.eye.low.right ?? NaN, 3)} m, the light ${r(q.eye.light ?? NaN, 3)} m, light under the floor in ${q.eye.lightUnder} pictures, beam in ${q.eye.beamUnder} steps, out again ${mm(moved(q))} mm off)`).join('; ')}` : ''}${why}`,
    `the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is`); }
{ const L = done.shut, want = done.nights.filter((n) => n.hides).reduce((t, n) => t + n.hides.shut.length, 0);
  say(L.length === want && L.every((q) => q.ok) && (want > 0 || !!ONLY), 'a hiding spot shut for the night says so on the board and takes nobody in', `${L.filter((q) => q.ok).length} of ${want} tries over ${done.nights.filter((n) => n.hides).length} nights (${[...new Set(L.filter((q) => q.ok).map((q) => q.code))].length} different spots)${L.filter((q) => q.ok).length ? `; the board said, for one: "${L.find((q) => q.ok).board}"` : ''}${L.some((q) => q.away) ? `; at ${L.filter((q) => q.away).length} of the tries the thing itself was away that night (R396: ${L.filter((q) => q.away).map((q) => `${q.code} in night ${q.night}`).join(', ')}): the hand, put at the place as at any other spot, was near no thing in ${L.filter((q) => q.away && q.ok && q.near === null).length} of them, and the board said, for one: "${L.find((q) => q.away && q.board)?.board ?? ''}"` : ''}${bad(L).length ? `; not: ${bad(L, (q) => `${q.code} in night ${q.night}${q.board ? ` (the board said "${q.board}", the body was: ${q.phase})` : ''}`).join(', ')}` : ''}${why}`,
    'the left trigger with the hand at it: the body stays free and the game tells no hiding'); }
{ const short = done.nights.filter((n) => n.began && !n.last), L = done.nights;
  say(L.length === NIGHTS && L.every((n) => n.began) && short.every((n) => n.dawn && n.title), 'each night starts on the trigger at the title, and a night that runs out comes back to the title', `${L.filter((n) => n.began).length} of ${NIGHTS} nights started; ${short.filter((n) => n.dawn && n.title).length} of ${NIGHTS - 1} short nights ran out to 6 AM and came back to the title${short.length ? ` (${short.map((n) => `night ${n.night}, ${n.seconds} s: "${n.line}"`).join('; ')})` : ''}${why}`,
    `the short nights are ${PLAN.slice(0, -1).length ? 'as long as their hiding spots need' : 'none'} and the last is ${LONG} s, for this page only; the game's night is ${RULES.night} s`); }
say(errors.length === 0 && !stoppedAt, 'no page error', `${errors.length} errors${errors.length ? `: ${errors.slice(0, 3).join(' | ').slice(0, 300)}` : ''}${why}`);

// ---- measures: how far the hand was held out, read from the page (no bar) ----
if (HIDES_ONLY && BREAK_ALL) { const L = done.nights.find((q) => q.last);
  // the rules' way of picking, played again on the order in which the faults broke: at which pick was their list empty (the case of R274)?
  const wingOf = Object.fromEntries(nav.jobs.map((j) => [j.code, j.wing])), empty = []; let picked = new Set(), used = new Set(), lastWing = null, fits = true;
  for (const [k, c] of (L?.broke ?? []).entries()) {
    let cand = nav.jobs.filter((j) => !picked.has(j.code) && !used.has(j.wing));
    if (!cand.length) { used = new Set([lastWing]); cand = nav.jobs.filter((j) => !picked.has(j.code) && !used.has(j.wing)); }
    if (!cand.length) { used = new Set(); cand = nav.jobs.filter((j) => !picked.has(j.code)); empty.push(`${k + 1} (${c}, in the wing of the one before: ${wingOf[c]})`); }
    if (!cand.some((j) => j.code === c)) fits = false;
    picked.add(c); used.add(wingOf[c]); lastWing = wingOf[c];
  }
  measure(`(--breakall) the last night was told to break all ${nav.jobs.length} faults, one a second from 2 s on, as this check did before 5257a9e: ${L?.broke ? `${L.broke.length} of ${nav.jobs.length} were broken when its hiding spots were done (${L.broke.join(', ') || 'none'})` : 'the night did not get that far'}; the rules' list of faults to pick from was empty at ${L?.broke ? (empty.length ? `pick ${empty.join(', ')}` : 'no pick') : 'an unknown pick'}${fits ? '' : ' (the order read does not fit the rules\' way of picking: not to be relied on)'} (worked out by playing the wings rule of src/sim/night.js again on the order in which the faults broke; that is the case that once threw); page errors in the whole run: ${errors.length}`); }
if (HIDES_ONLY) measure(`the hiding spots alone (${ONLY ? `--only ${ONLY.join(',')}` : '--hides'}): the lines of the faults, the light switches, the lures, the things to throw and the knock were not run and are not said`);
const kinds = [['faults', done.job], ['hiding spots', done.hide], ['light switches', done.switch], ['lures', done.lure], ['things to throw', done.throw]];
for (const [word, L] of kinds) { const g = outOf(L); if (g.length) measure(`${word}: the hand was held out ${Math.min(...g.map((q) => q.out)).toFixed(2)} to ${Math.max(...g.map((q) => q.out)).toFixed(2)} m from the middle of the body (the most: ${most(L)}), over ${g.length} used`); }
{ const all = kinds.flatMap(([, L]) => L.filter((q) => q.ok && q.nth > 0)), first = all.filter((q) => q.nth === 1), nearer = all.filter((q) => q.nth > 1);
  measure(`the hand is put 0.03 m inside its reach of the thing (the reach: ${XR.hand.reach} m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: ${first.length} of ${all.length} things used were taken as at hand there${nearer.length ? `; the hand had to come nearer for ${nearer.map((q) => q.code ?? `switch ${q.i + 1}`).join(', ')}` : ''}; heights are not counted`); }
out.seconds = Math.round((Date.now() - T0) / 1000);
measure(`${out.seconds} s on this machine at ${size.width}x${size.height}, ${NIGHTS} nights (${PLAN.map((p) => `night ${p.night} shuts ${p.shut.join(' ')}`).join('; ')})`);
out.passed = lines.filter((l) => l.pass).length; out.failed = lines.length - out.passed; out.verdict = out.failed ? 'FAIL' : 'PASS';
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, `out/work/xrhands${NAME}.json`), JSON.stringify(out, null, 2) + '\n');
console.log(`${out.passed} of ${lines.length} checks passed, ${out.failed} failed`);
console.log(`XRHANDS ${out.verdict}`);
process.exit(out.failed ? 1 : 0);
