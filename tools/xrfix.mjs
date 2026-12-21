// node tools/xrfix.mjs        (npm run xrfix once the lead has put the script into package.json, R304)
// A fix done by the hand itself, on the emulated Meta Quest 3 (iwer), end to end, for every fault of the table `fix.jobs` in
// src/xr/numbers.js (src/xr/fix.js; the lead's mails 248 and 249 of Dec 14). A lever is gripped and lifted (J1); a button is
// pushed in with the first finger and held, several in turn (J5, J10, J11, J6); a tap, a dial and a wheel are gripped and
// turned (J12, J3, J4); a handset is taken to the ear and hung up (J2); a leaf is swung, a rail pulled, a plug drawn (J7, J8, J9).
//
// The rules are not touched and not asked to change: the nights are the game's own, with every fault told to break in the
// first seconds and no creature awake (as tools/xrhands.mjs does), and the seconds are the rules' own clock (the night's `t`).
// Two nights, and for each fault of the table one line from each:
//   1. PASS or FAIL, in the first night: the left hand goes to the piece and does what the map's words say, and the rules have
//      the fault fixed. The seconds from the first touch (the grip closing on the lever, the finger going to the button) to
//      fixed, beside the rules' seconds for that fault. Before it: the left trigger held with the hand at the piece counts
//      nothing (the fix is no longer a button within reach), and the hand beside the piece counts nothing (a grip closed away
//      from the lever and brought to it; a finger pushed in beside the button, or into a button that is not the lit one).
//   2. PASS or FAIL, in the night after: the fix stops when the hand lets go. After some work the hand lets go in each way
//      there is (a lever: the grip opened, the hand taken away with the grip held, the hand not lifting; a button: the finger
//      drawn back, slid off to the side, pushed through the wall): the rules count nothing more and the piece stays where it
//      was. Then the hand takes it again and the fix ends.
// Then MEASURE lines (no bar), the count, and XRFIX PASS (exit 0) or XRFIX FAIL (exit 1). The whole result goes to
// out/work/xrfix.json (a folder git leaves alone).
// What this cannot know: whether a real hand finds the piece, how the lift or the push feels, how a real controller sits in
// the hand, whether a real first finger is where the drawn one is. Those are UNKNOWN until Brandon plays on the Quest 3.
//   --width 640 --height 320    the emulator's window (each eye half of it); 1600 by 800 for a picture to send
//   --only J5,J10               these faults of the table alone
//   --nights 1                  the first night alone (line 1 of each fault): for a picture, or as the first half of the check
//   --nights 2                  line 2 of each fault alone, in one long night of its own: the second half of the check
//                               (the two halves are the whole check run in two parts; neither says XRFIX PASS for the whole)
//   --seed 1                    the first night's number
//   --per 3                     steps of the game with each picture asked for while a hand works (1 to 60)
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot out/work/fix/x.jpg   also writes one picture a fault, both eyes side by side, with the fix half done
//   --seat                      the visit starts seated (?xrseat=seated): with --head 1.2 the head is at a sitting height
//   --arm 0.36                  a trial: J1's lever arm, m (the handle's way up is 1.53 times it)
//   --late                      line 2 of a fault of several things: a proof of the tool. Before the last taking the hand lets
//                               go and takes again until a count of the rules falls in the picture of the touch itself
//   --boards                    with --shot: also writes each board's own drawing (the words before they are put in the room)
//   --tell                      says on the way what was done (to stderr)
//   --light left                the flashlight in the LEFT hand for the visit (?xrlight=left; the settings board's row): the right
//                               controller then does everything the lines below call the left hand's, and the left controller what
//                               they call the right's. The lines keep their words; the last line says which way round it was
//   --tier quest                the page is opened on that Play setting (?tier=). In a headset the game is drawn with the
//                               setting `quest` whichever the page was opened on (src/xr/index.js); the last line says both
//   --dist                      draws from dist/ (after npm run build) and not from the dev server; --dist <folder>: from that folder
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 640, height: 320, seed: 1, per: 3, head: 1.7 });
const OVER = a.light === 'left', ctl = (hand) => (OVER ? (hand === 'left' ? 'right' : 'left') : hand);
const HEAD = +a.head, PER = Math.min(60, Math.max(1, Math.round(+a.per) || 3)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;
// R301, R326: the prompt of a fault the hand fixes itself is the map's own fix words and the seconds left, and no button's name
const byHandLine = (prompt, fix) => typeof prompt === 'string' && prompt.startsWith(`${fix} (`) && /^\(\d+\.\d s\)$/.test(prompt.slice(fix.length + 1));
// (R483) What that line says the fix is. At J1, the Plant room's breaker, it is not the map's words but the night's own line for
// a headset, which names the hand that lifts: the one that does not hold the flashlight (--light). At J4 the screens leave the
// map's last three words out (R402a: FIX_WORDS in src/game/input.js). At every other fault: the map's own words, as before.
// Exactly one sentence for each: at J1 the map's old words do not pass, nor the other hand's sentence.
const LIFT = { right: 'Lift the lever with your left hand', left: 'Lift the lever with your right hand' };      // by the flashlight's hand
// (R524, the lead's mail of Dec 21, 2026) At J5, the Loading dock's hoist button, the night's own line since R523, for every
// input: the sentence below (the map's line still ends "until the door is down"; no door moves in the game). It is written
// here, not read off the game or the map: the map's words do not pass at J5.
const HOIST = 'Hold the hoist button until the alarm stops';
// (R526, the lead's mail of Dec 21, 2026) At J11, the Security office's recorder, the night's own line for every input: the
// sentence below (the map's line says "Restart the recorder and wait for it to boot"). Written here, not read off the game or
// the map: the map's words do not pass at J11.
const RECORDER = 'Hold the recorder button until the timer ends';
const saysOf = (job) => (job.code === 'J1' ? LIFT[OVER ? 'left' : 'right'] : job.code === 'J4' ? 'Turn the wheel valve shut' : job.code === 'J5' ? HOIST : job.code === 'J11' ? RECORDER : job.fix);
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const { XR } = await import('../src/xr/numbers.js');
const WORDS = (await import('../src/game/input.js')).WORDS.headset;
const ONLY = typeof a.only === 'string' ? a.only.split(',').map((c) => c.trim()).filter(Boolean) : null;
const CODES = Object.keys(XR.fix.jobs).filter((c) => !ONLY || ONLY.includes(c));
if (!CODES.length) throw new Error('--only names no fault of the table fix.jobs');
const ONE_NIGHT = +a.nights === 1, TWO_ALONE = +a.nights === 2;
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks, one a second from 2 s on (tools/xrhands.mjs)
const secsOf = (code) => MAP.jobs.find((j) => j.code === code).secs;
// s: the first night's length: the faults break, then each of the table is tried (about 6 s) and fixed (its own seconds, with room), and it runs out to 6 AM by itself
const NIGHT = 2 + nav.jobs.length + CODES.reduce((t, c) => t + secsOf(c) + 10, 0) + 15;

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, head: HEAD, ...(ONLY ? { only: ONLY } : {}), jobs: {} };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
// ---- line 2: where a thing that stays where it is left stands once the hand has let go (R391; night-51, its way A) ----
// A plain shape of mine shows the count itself: `worked` of the fault's S seconds (src/xr/fix.js, frame: target).
// A part of the NIGHT's (a room's own lever, door, key, leaf, latch, tap, dial) is drawn with the work between two counts
// of the rules, goes evenly, and is at its end in the picture of the step that has the fault fixed. Where it is left
// follows from the rules alone, and is worked out here, not read from the night's code: the rules count STEP seconds a
// step (config/rules.json, dt); a picture between two steps shows the count before the step on its way to the count after
// it; the step that counts the last STEP of the S seconds fixes the fault, and the picture of that step still stands at
// S - STEP. So the whole way is gone in S - STEP seconds of the work as drawn. A hand that lets go after `worked` seconds:
// the picture comes up to that count and stops there, at worked / (S - STEP) of the way, and never past its end. A part
// with a share of the count (lo to hi, the night's word, R369) has that place within its share.
//
// R405 (lead mails 576, 578 and 838; the night's f7ce011f): a line of TWO PARTS OR MORE of the night's is no longer drawn by
// that sum. Each part goes its way inside its own share of the count, the room's own lo and hi (R369): from lo x S seconds
// of work to hi x S seconds. Only the LAST part of the line ends one step of the rules early (S - STEP), so that it is at
// its end in the picture before the step that has the fault fixed (R391, kept for the end of the fix). A part whose way has
// no width in the count stands at its start until the fault is fixed. So a part let go inside its share stands at
// (worked - lo x S) / (hi x S - lo x S) of its way, and the last one at (worked - lo x S) / (S - STEP - lo x S).
// Which sum holds a part is settled by what the part IS, before any place of it is read, and by nothing that is measured:
// a part of the night's (`real`) in a line of two or more is held to R405; a part that is alone in its line, and a plain
// shape of mine, are held to the sum above, to the last place, as before. The sum before R405 is kept (leftAt, unchanged)
// and both values are written into the record and the line for every comparison R405 changes (leftOf). This file is for a
// build that holds R405. For a build before it there is no switch here: the tool as it was is run there unchanged
// (tools/xrfix.mjs of build ac43bfc2, git blob 15182f56b262).
const STEP = RULES.dt;
// ---- line 2 sums: begin (tools/xrsum.mjs reads the lines from here to the end mark as they stand, and checks them) ----
const leftAt = (worked, S, real, lo = 0, hi = 1) => Math.min(1, Math.max(0, ((real ? Math.min(1, worked / (S - STEP)) : worked / S) - lo) / (hi - lo)));
const leftAtR405 = (worked, S, lo, hi, last) => { const a = lo * S, b = last ? S - STEP : hi * S; return b > a ? Math.min(1, Math.max(0, (worked - a) / (b - a))) : 0; };
// n: the parts of the line; i: this part's place in it (0 first). `at` is what the line is held to; B and beforeR405 are both kept
const leftOf = (worked, S, real, lo, hi, n, i) => {
  const several = !!real && n > 1, last = i === n - 1, beforeR405 = leftAt(worked, S, real, lo, hi), B = several ? leftAtR405(worked, S, lo, hi, last) : beforeR405;
  return { sum: several ? 'R405' : 'beforeR405', worked, secs: S, step: STEP, lo, hi, parts: n, part: i, last, real: !!real, B, beforeR405, at: B };
};
// ---- line 2 sums: end ----
const LINE2 = 'R405: a part of the night\'s in a line of two parts or more is held to its own share of the count, the last part ending one step of the rules early; one part alone and a plain shape of mine as before R405';
out.line2 = { held: LINE2, step: STEP, before: "a build before R405 is checked by the tool as it was, unchanged: tools/xrfix.mjs of build ac43bfc2, git blob 15182f56b262" };
const leftSays = (real, n = 1) => (!real ? '' : n > 1
  ? `; the night's part of a line of several is left at the seconds worked within its own share of the fault's seconds, the room's own share (R369); only the last part's share ends one step of the rules (${STEP} s) early (R405; R391 for the end)`
  : `; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (${STEP} s), within its share of the count (R391)`);
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;

// --dist with a folder (as --dist out/work/distfix, built with `npx vite build --outDir out/work/distfix`) draws from that
// folder: for trying this file while another check holds dist/ under its browser
const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4189 } });
  return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((r) => setTimeout(r, 1500))]) }; };
const site = typeof a.dist === 'string' && a.dist ? await serveFrom(a.dist) : await serve({ dist: !!a.dist });
const browser = await launch();
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
    // --boards: every flat drawing the page makes for itself is kept by the page, so that a board's own drawing (the words before
    // they are put in the room) can be written beside the picture, with the faces the page holds and each drawing's own face
    if (a.boards) await page.addInitScript(() => {
      const made = new Map(), get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const g = get.call(this, kind, ...rest); if (kind === '2d' && g) made.set(this, g); return g; };
      window.__fxBoards = () => ({
        faces: [...document.fonts].map((f) => `${f.family} ${f.style} ${f.weight} ${f.status}`),
        list: [...made].map(([c, g], i) => ({ i, w: c.width, h: c.height, font: g.font, align: g.textAlign, url: c.toDataURL('image/png') })),
      });
    });
    return page;
  },
};
let errors = [], stoppedAt = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED, ...(OVER ? { xrlight: 'left' } : {}), ...(a.seat ? { xrseat: 'seated' } : {}), ...(a.tier ? { tier: String(a.tier) } : {}) }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const headTo = (x, y, z, yawDeg = 0, pitchDeg = 0) => xr(([x, y, z, yw, pt]) => {
    const d = window.__headset, h = (yw * Math.PI) / 360, p = (pt * Math.PI) / 360;
    d.position.set(x, y, z);
    d.quaternion.set(Math.cos(h) * Math.sin(p), Math.sin(h) * Math.cos(p), -Math.sin(h) * Math.sin(p), Math.cos(h) * Math.cos(p));
  }, [x, y, z, yawDeg, pitchDeg]);
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [ctl(hand), id, v]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));

  await installHand(page, HEAD, OVER);      // window.__fx: the emulated left hand (tools/xrfixdo.mjs)

  // ---- into the headset ----
  if (a.seat) await headTo(0, HEAD, 0);      // a visit that starts seated takes its rise at the first picture: the head is at its height before it
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  // --arm: a trial of another length of J1's lever arm, here and in the page (the handle's way is read from the table each picture)
  if (a.arm != null && XR.fix.jobs.J1) { XR.fix.jobs.J1.arm = +a.arm; await xr((v) => { window.__gameXR.numbers.fix.jobs.J1.arm = v; }, +a.arm); }
  // where the left controller and the head are in the play space (the room of the player: its floor is the real floor)
  const real = () => xr(() => { const d = window.__headset, c = d.controllers.left.position, h = d.position; return { hand: [c.x, c.y, c.z], head: [h.x, h.y, h.z], level: Math.hypot(c.x - h.x, c.z - h.z), line: Math.hypot(c.x - h.x, c.y - h.y, c.z - h.z) }; });
  await holdAt(10);
  await headTo(0, HEAD, 0);
  const startNight = async (length) => {
    await xr(([length, times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = length; }, [length, JOB_TIMES]);
    await headTo(0, HEAD, 0);
    await holdAt(10);
    await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 1);
    await button('right', 'trigger', 1); const st = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
    await after(2);
    if (st.phase !== 'night') return false;
    // every fault of the table has broken
    await holdAt(60);
    for (let k = 0; k < 40; k++) { const f = (await xr(() => window.__game.night())).faults; if (CODES.every((c) => f.some((q) => q.code === c && q.fixedAt < 0))) break; await after(1); }
    await holdAt(PER);
    return true;
  };
  let T = null;
  const fx = (name, ...list) => xr(([n, l]) => window.__fx[n](...l), [name, list]);
  const faultNow = (code) => fx('fault', code), nightT = () => xr(() => window.__game.night().t);
  const wait = (secs) => fx('wait', secs), work = (o) => fx('work', o);
  const r3 = (v) => r(v, 3), cm = (v) => r(v * 100, 1);
  const TYPE = /\.png$/i.test(String(a.shot)) ? 'image/png' : 'image/jpeg';
  // the lit button of a fault with buttons as the page has it, and a point `depth` m in from its face, `aside` m to its right
  const litOf = (p) => p.buttons[Math.max(0, p.turn)];
  // (R320) the night's own parts of a fault as the game tells them (window.__game.things().grips), beside what src/xr/fix.js
  // says the hand takes: the bodies' names, and how far the two are apart at most, m. null: the night poses none on this page
  const apart3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const nightParts = async (code, p) => {
    const g = (await xr(() => window.__game.things().grips)).filter((q) => q.code === code); if (!g.length) return null;
    // a button's face is the front of the room's own body where that stands out in front of the night's point (the page
    // measures it on the body's nodes: lift, along the way the button looks): the point set against the night's is the
    // face taken back by that much, so `apart` is how far the face is OFF the button's own line; `lift` is said beside it
    const back = (t) => (t.face && t.lift > 0 && t.looks ? t.face.map((v, k) => v - t.looks[k] * t.lift) : t.face);
    const mine = p.parts.map((t) => t.handle ?? back(t) ?? t.at), apart = g.length === mine.length ? Math.max(...g.map((q, i) => apart3(q.at, mine[i]))) : null;
    const lift = Math.max(0, ...p.parts.map((t) => t.lift ?? 0));
    // (R369) the night's word on each part's share of the count (lo, hi), and how far the end the hand works a part to is from it
    const shares = g.map((q) => [q.lo, q.hi]), off = g.length === p.parts.length && g.every((q) => Number.isFinite(q.lo) && Number.isFinite(q.hi)) ? Math.max(...g.map((q, i) => Math.abs(q.hi - p.parts[i].to))) : null;
    return { bodies: g.map((q) => q.body), kinds: g.map((q) => q.kind), back: g.map((q) => !!q.back), apart, lift, progress: g.map((q) => q.progress), shares, off };
  };
  // what a line says of it, and whether it is as it must be: the hand takes the night's parts, no shape of mine is drawn
  const realOk = (p, np) => (np ? p.real === true && p.drawn === false && np.apart !== null && np.apart < 1e-6 && np.lift <= XR.fix.through / 2 && p.told === true && np.off !== null && np.off < 1e-9 : p.real === false);
  const realSays = (p, np) => (np ? `; the hand takes the night's own ${np.bodies.join(', ')} (R320): taken by the hand: ${p.real}, a shape of mine drawn over it: ${p.drawn}, the hand's place ${np.apart === null ? 'NOT counted' : `${r(np.apart * 1000, 3)} mm`} from where the night says the part is taken${np.lift > 0 ? ` once the face is taken back the ${r(np.lift * 1000, 1)} mm that the room's own body stands out in front of that point (the finger meets the body's front)` : ''}; each part's share of the count is the night's word (R369): ${p.told}, ${np.shares.map((v) => v.map((x) => (Number.isFinite(x) ? r(x, 3) : 'not said')).join(' to ')).join(', ')}, the end the hand works a part to ${np.off === null ? 'NOT counted' : r(np.off, 6)} off it` : '; the night poses no part for this fault on this page: the plain shape of mine is drawn and taken');
  // a point `aside` m off a fault's lit button, to the side that is away from its other buttons (as the buttons lie now)
  const asideOf = (p, by = 0.1) => {
    const b = litOf(p), c = p.buttons.reduce((v, q) => [v[0] + q.face[0] / p.buttons.length, v[1] + q.face[2] / p.buttons.length], [0, 0]);
    return (b.face[0] - c[0]) * p.out[1] - (b.face[2] - c[1]) * p.out[0] >= -1e-6 ? by : -by;
  };
  // the share of the count each button's part ends at: the table's for a plain shape of mine; for the night's what
  // src/xr/fix.js reads from the room's record (src/game/own.js gives every part of a line the same share unless the record
  // says otherwise)
  const endsOf = (p, spec) => (p.real ? p.parts.map((t) => t.to) : spec.list.map((q) => q.to));
  // does the night's button go back by itself (night-43: `back`; out while nothing presses it, out again when its share is over)?
  const goesBack = (p) => p.real && p.parts.some((t) => t.back);
  const inFrom = (p, b, depth, aside = 0) => [b.face[0] - p.out[0] * depth + p.out[1] * aside, b.face[1], b.face[2] - p.out[1] * depth - p.out[0] * aside];
  // the point of a piece that the head tips to and the flashlight is pointed at
  const mark = (code, p) => { const t = p.parts[Math.max(0, p.turn)]; return t.kind === 'lever' ? [t.handle[0], XR.fix.jobs[code].height, t.handle[2]] : t.face ?? t.at ?? t.centre ?? t.handle; };
  // a point `d` m out from the wall in front of a point of a piece, and a point of a wheel's rim `deg` degrees clockwise from its top
  const outFrom = (p, at, d) => [at[0] + p.out[0] * d, at[1], at[2] + p.out[1] * d];
  const rimAt = (p, w, deg) => { const q = (deg * Math.PI) / 180; return [w.centre[0] + p.out[1] * Math.sin(q) * w.r, w.centre[1] + Math.cos(q) * w.r, w.centre[2] - p.out[0] * Math.sin(q) * w.r]; };
  const touched = () => xr(() => window.__fx.touchedAt);
  const pieceNow = async (code) => (await state()).fix.pieces[code];
  const SIDE = { left: -90, right: 90 };      // where the tool's hands take a wheel: 9 o'clock and 3 o'clock
  // stood at the fault as the map stands a body there, looking at its point on the wall, the head tipped toward the piece
  // (J7, J12) A fault whose parts are the night's own of another kind than the row (`adopted`): they are where the room built
  // them, not where the row has its shape. Where the part in turn is more than NEAR m (on the map) from the map's standing
  // place, the body is stood nearer it: 5 cm at a time along the straight line to it, as far as the game lets a body stand
  // and still has the fault as the thing in front; the head tips toward the part itself
  const NEAR = 0.6;
  const standAt = async (code) => {
    const f = T.faults.find((q) => q.code === code), spec = XR.fix.jobs[code];
    const pitch = degOf(Math.atan2(spec.height - HEAD, Math.max(0.2, Math.hypot(f.node[0] - f.x, f.node[1] - f.z) - spec.off))) * 0.65;
    let s = await fx('stand', f.node[0], f.node[1], lookAt(f.node[0], f.node[1], f.x, f.z), pitch);
    if (!s) return { f, s };
    if (s.fix.pieces[code].adopted) {
      const m = mark(code, s.fix.pieces[code]), flat = (x, z) => Math.hypot(m[0] - x, m[2] - z), tip = (x, z) => degOf(Math.atan2(m[1] - HEAD, Math.max(0.2, flat(x, z)))) * 0.65;
      let at = [f.node[0], f.node[1]];
      for (let k = 0; k < 40 && flat(at[0], at[1]) > NEAR; k++) {
        const d = flat(at[0], at[1]), to = [at[0] + ((m[0] - at[0]) / d) * 0.05, at[1] + ((m[2] - at[1]) / d) * 0.05];
        const q = await fx('stand', to[0], to[1], lookAt(to[0], to[1], f.x, f.z), tip(to[0], to[1]));
        if (!q || q.game.focus?.kind !== 'job' || q.game.focus.o?.code !== code) break;
        at = to;
      }
      s = await fx('stand', at[0], at[1], lookAt(at[0], at[1], f.x, f.z), tip(at[0], at[1]));
      if (!s) return { f, s };
    }
    await fx('light', ...mark(code, s.fix.pieces[code]));
    return { f, s: await after(2) };
  };
  const keep = (code, rec, shot) => {
    if (!shot?.url) return;
    const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${code}$1`));
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(shot.url.split(',')[1], 'base64'));
    rec.picture = { file: path.relative(ROOT, file), share: shot.share, worked: shot.worked };
    if (shot.boards) {
      rec.boards = { faces: shot.boards.faces, list: shot.boards.list.map((b) => { const f = file.replace(/(\.\w+)$/, `-board${b.i}.png`); fs.writeFileSync(f, Buffer.from(b.url.split(',')[1], 'base64')); return { file: path.relative(ROOT, f), w: b.w, h: b.h, font: b.font, align: b.align }; }) };
      measure(`${code}: the boards' own drawings: ${rec.boards.list.map((b) => `${b.file} ${b.w}x${b.h} "${b.font}"`).join('; ')}; faces the page holds: ${rec.boards.faces.join(', ') || 'none'}`);
    }
  };

  // ================= line 1: from the first touch to fixed =================
  const ONE = {
    lever: async ({ code, spec, mapJob, rec, name, f, s }) => {
      const p0 = s.fix.pieces[code], np = await nightParts(code, p0);
      rec.night = np;
      rec.down = { share: p0.share, handle: p0.handle.map(r3), broken: p0.broken, shown: s.fix.shown, real: p0.real, drawn: p0.drawn };
      // the hand at the handle, open: nothing. Then the trigger held there for a second: nothing (it was the fix before)
      let q = await fx('hand', 'grip', ...p0.handle);
      rec.handAt = q.fix.hand?.grip.map(r3); rec.far0 = q.fix.pieces[code].far;
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // the grip closed far from the handle, then brought to it still closed: it does not take hold
      await fx('hand', 'grip', p0.handle[0] + p0.out[0] * 0.3, p0.handle[1], p0.handle[2] + p0.out[1] * 0.3);
      await button('left', 'squeeze', 1); await after(2);
      await fx('hand', 'grip', ...p0.handle);
      const carried = await wait(0.5);
      rec.closedAway = { held: carried.st.fix.pieces[code].held, worked: (await faultNow(code)).worked, holding: carried.st.game.holding };
      await button('left', 'squeeze', 0); await after(2);
      // the grip closes on the handle and the hand lifts with the lever until the rules have it fixed
      const tGrip = await nightT(), real0 = await real();
      await button('left', 'squeeze', 1);
      const w = await work({ code, lead: 0.02, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: TYPE });
      const real1 = await real(), seat = (await state()).settings?.seat ?? null;
      await button('left', 'squeeze', 0); const end = await after(2);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      rec.real = { down: real0, up: real1, seat, handle: { down: p0.handle.map(r3), up: w.st.fix.pieces[code].handle.map(r3) }, body: [r(s.game.x), r(s.game.z)] };
      measure(`${code}: the hand's way in the player's own room${a.seat ? ' (seated' + (seat ? `: the view raised ${r(seat.by, 3)} m` : '') + ')' : ' (standing)'}, head ${r(real0.head[1], 2)} m over the real floor: the controller ${r(real0.hand[1], 3)} m over the floor at the grip and ${r(real1.hand[1], 3)} m when fixed (${r(real1.hand[1] - real0.hand[1], 3)} m up); level with the floor it is ${r(real0.level, 3)} m from the head at the grip and ${r(real1.level, 3)} m when fixed; in a straight line ${r(real0.line, 3)} and ${r(real1.line, 3)} m; the handle in the game ${r(p0.handle[1], 3)} to ${r(w.st.fix.pieces[code].handle[1], 3)} m over its floor`);
      rec.lift = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, farMost: w.farMost, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), shareAtEnd: end.fix.pieces[code].share, holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6);
      rec.up = { share: up.st.fix.pieces[code].share, broken: up.st.fix.pieces[code].broken };
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= mapJob.secs + 0.5 && rec.trigger.worked === 0 && rec.closedAway.worked === 0 && !rec.closedAway.held && rec.lift.moved < 1e-6
        && byHandLine(rec.prompt, saysOf(mapJob)) && rec.lift.holding < 0 && realOk(p0, np);
      const rose = rec.real.handle.up[1] - rec.real.handle.down[1];
      say(ok, `${name}: the left hand grips the lever and lifts it, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the grip to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second); the hand's grip ${cm(rec.far0)} cm from the handle when it closed, never more than ${cm(w.farMost)} cm from it while it lifted; `
        + `before the grip, the left trigger held 1 s with the hand at the handle: ${rec.trigger.worked} s worked; a grip closed 0.3 m away and brought to the handle closed: ${rec.closedAway.worked} s worked; the body moved ${r(rec.lift.moved * 1000, 2)} mm; the lever was ${p0.real ? 'posed by the night' : 'drawn'} at ${r(rec.down.share * 100)} % of its way up when broken and at ${r(rec.up.share * 100)} % after the fix; the game's prompt, shown on the board: "${rec.prompt}"${realSays(p0, np)}`,
        `the lever's handle went ${r(rose, 3)} m up under the hand${p0.real ? '' : ` (the table: ${r(spec.arm * (Math.sin((spec.to * Math.PI) / 180) - Math.sin((spec.from * Math.PI) / 180)), 2)} m)`}; emulated hand, ${PER} steps of the game a picture`);
      return took;
    },
    buttons: async ({ code, spec, mapJob, rec, name, s }) => {
      const n = spec.list.length, p0 = s.fix.pieces[code], b0 = litOf(p0), aside = asideOf(p0), np = await nightParts(code, p0), ends = endsOf(p0, spec);
      rec.night = np;
      rec.down = { turn: p0.turn, face: b0.face.map(r3), push: b0.push, broken: p0.broken, shown: s.fix.shown, buttons: n, real: p0.real, drawn: p0.drawn, ...(p0.real ? { looks: b0.looks.map(r3), wall: p0.out.map(r3), ring: b0.ring, faces: p0.buttons.map((b) => b.face.map(r3)) } : {}) };
      // (R524, lead 1032) J5 only: the setup of this test, not the game and not a check that was here. The hand's helper
      // (tools/xrfixdo.mjs, hand) learns how far the finger's end is from the controller by putting the controller once and
      // reading the game back: its first picture is uncorrected. Asked 2 cm in front of the button, that first picture had the
      // finger's end inside the button, and the rules counted a quarter second before this test had pressed anything
      // (kit/mail/lead-1031-hoist.md, Test follow-up). So at J5 the finger's end is first learned 20 cm in front of the face,
      // clear of it, and every picture of the setup is read: where the game has the finger's end, measured from the face at
      // rest (the face as the page had it before any hand came near), and the seconds the rules have worked. Nothing is taken
      // off a count: the rules must have worked 0 s at every one of these pictures, and the uncorrected picture and the first
      // picture near the button must both be in front of the face. Every other fault's buttons: as before, not touched.
      const setup = code === 'J5' ? [] : null;
      const seen = async (what, asked) => {
        if (!setup) return;
        const st = await state(), f = await faultNow(code), tip = st.fix.hand?.tip ?? null, bt = litOf(st.fix.pieces[code]);
        const d = tip ? tip.map((v, i) => v - b0.face[i]) : null, deep = d ? -(d[0] * p0.out[0] + d[2] * p0.out[1]) : null;
        setup.push({ what, step: st.step, askedMm: asked, tip: tip ? tip.map((v) => r(v, 5)) : null, inMm: d ? r(deep * 1000, 3) : null,
          offMm: d ? r(Math.hypot(d[0] + deep * p0.out[0], d[1], d[2] + deep * p0.out[1]) * 1000, 3) : null, worked: f.worked, use: st.intent?.use ?? null,
          pressed: st.fix.pieces[code].pressed, capDepthMm: typeof bt.depth === 'number' ? r(bt.depth * 1000, 3) : null, push: bt.push ?? null });
      };
      if (setup) {
        const far = inFrom(p0, b0, -0.2);
        await seen('before the hand is put', null);
        await fx('put', 'tip', ...far); await after(1);
        await seen('asked 200 mm in front, the first picture, uncorrected', [-200, 0]);
        await fx('hand', 'tip', ...far);
        await seen('asked 200 mm in front, put right', [-200, 0]);
        await fx('put', 'tip', ...inFrom(p0, b0, -0.02)); await after(1);
        await seen('asked 20 mm in front, the first picture', [-20, 0]);
      }
      // the finger 2 cm in front of the lit button: nothing. Then the trigger held there for a second: nothing (it was the fix before)
      let q = await fx('hand', 'tip', ...inFrom(p0, b0, -0.02));
      rec.tipAt = q.fix.hand?.tip.map(r3);
      await seen('asked 20 mm in front, put right', [-20, 0]);
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null, depth: litOf(tr.st.fix.pieces[code]).depth };
      await seen('after the left trigger held 1 s there and let go', [-20, 0]);
      // the finger pushed 1 cm in, 10 cm beside the middle of the button: it presses nothing
      await fx('put', 'tip', ...inFrom(p0, b0, 0.01, aside));
      const beside = await wait(0.5);
      rec.beside = { worked: (await faultNow(code)).worked, use: beside.st.intent?.use ?? null, side: litOf(beside.st.fix.pieces[code]).side, pressed: beside.st.fix.pieces[code].pressed };
      await seen('after 0.5 s pushed 10 mm in, 100 mm beside the button', [10, r(aside * 1000, 1)]);
      // more than one button: the finger pushed into one that is not lit (the last): it goes in, and counts nothing
      if (n > 1) {
        await fx('put', 'tip', ...inFrom(p0, p0.buttons[n - 1], 0.01));
        const other = await wait(0.5), po = other.st.fix.pieces[code];
        rec.notLit = { worked: (await faultNow(code)).worked, use: other.st.intent?.use ?? null, pressed: po.pressed, lit: po.turn, push: po.buttons[n - 1].push };
      }
      await fx('put', 'tip', ...inFrom(p0, b0, -0.05)); await after(1);
      await seen('asked 50 mm in front, the last picture before the push', [-50, 0]);
      // (R524) J5: 0 s worked at each of the 8 pictures of the setup; the uncorrected one and the first near one in front of the face
      const calm = !setup || (setup.length === 8 && setup.every((k) => k.worked === 0) && setup[1].inMm !== null && setup[1].inMm < 0 && setup[3].inMm !== null && setup[3].inMm < 0);
      if (setup) rec.setup = setup;
      // the finger pushes the lit button in and holds it, each in its turn, until the rules have it fixed
      const tPress = await nightT();
      // the picture: at half of the count, or, when a button's part ends just there, in the middle of the next one's part (so
      // that the finger is on the button that is lit, not on its way to it)
      const edge = ends.findIndex((v) => Math.abs(v - 0.5) < 0.02), shotAt = edge >= 0 && edge < n - 1 ? (ends[edge] + ends[edge + 1]) / 2 : 0.5;
      const w = await work({ code, depth: 0.01, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? shotAt : null, type: TYPE });
      await fx('put', 'tip', ...inFrom(p0, b0, -0.1)); const end = await after(2);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tPress : null;
      rec.press = { pressAt: tPress, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, lits: w.lits, inMost: w.inMost, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6), pu = up.st.fix.pieces[code];
      rec.up = { broken: pu.broken, pushes: pu.buttons.map((b) => b.push) };
      const most = mapJob.secs + 0.5 + 0.25 * (n - 1);          // going from one button to the next may cost the rules one of their counts
      // the night's buttons: the one in turn has my ring and no other; one not in turn stays out under the finger; fixed, all are
      // out again where they go back by themselves (night-43), and in where they do not
      const asReal = !p0.real || (b0.ring === true && p0.buttons.filter((b) => b.ring).length === 1 && pu.buttons.every((b) => !b.ring));
      const backs = goesBack(p0), caps = p0.real ? (n === 1 || rec.notLit.push === 0) && rec.up.pushes.every((v) => (backs ? v < 1e-9 : v > 0)) && w.inMost.length === n && w.inMost.every((v) => v > 0) : (n === 1 || rec.notLit.push > 0) && rec.up.pushes.every((v) => v === 0);
      const ok = calm && realOk(p0, np) && asReal && caps && took !== null && took >= mapJob.secs - 1e-6 && took <= most && rec.trigger.worked === 0 && rec.trigger.use === false && rec.beside.worked === 0 && rec.beside.pressed < 0
        && (n === 1 || (rec.notLit.worked === 0 && rec.notLit.pressed === n - 1)) && w.lits.length === n && w.lits.every((v, i) => v === i) && rec.press.moved < 1e-6
        && byHandLine(rec.prompt, saysOf(mapJob));
      say(ok, `${name}: the left hand's first finger pushes ${n > 1 ? `the ${n} buttons in, each in its turn, and holds them` : 'the button in and holds it'}, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the first push to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second)${n > 1 ? `; the buttons lit and pressed in this order: ${w.lits.map((v) => v + 1).join(', ')}` : ''}; `
        + `before the push, the left trigger held 1 s with the finger ${cm(-rec.trigger.depth)} cm in front of the button: ${rec.trigger.worked} s worked; the finger pushed in ${cm(rec.beside.side)} cm beside the button's middle: ${rec.beside.worked} s worked`
        + `${n > 1 ? `; the finger pushed into button ${n}, not ${p0.real ? 'the one with the ring' : 'lit'}: ${p0.real ? `the night has it ${r(rec.notLit.push * 1000, 2)} mm in` : `it went in ${cm(rec.notLit.push)} cm`}, ${rec.notLit.worked} s worked` : ''}; the body moved ${r(rec.press.moved * 1000, 2)} mm; after the fix ${p0.real ? `the night has the button${n > 1 ? 's' : ''} ${rec.up.pushes.map((v) => r(v * 1000, 2)).join(', ')} mm in${backs ? ` (out again: the night's button goes back by itself; under the finger ${n > 1 ? 'they were' : 'it was'} seen ${w.inMost.map((v) => r(v * 1000, 2)).join(', ')} mm in at most)` : ''}, and no ring is drawn` : `the cap${n > 1 ? 's are' : ' is'} out again`}; the game's prompt, shown on the board: "${rec.prompt}"`
        + `${realSays(p0, np)}${p0.real ? `; my lit ring is round the button in turn and no other; the button looks out along ${b0.looks.map((v) => r(v, 3)).join(', ')} (the wall on the map: ${r(p0.out[0], 3)}, 0, ${r(p0.out[1], 3)})` : ''}`,
        `${setup ? `(R524) the setup, picture by picture: where the game has the finger's end from the button's face at rest (mm in; under 0 is in front; mm off its line) and the seconds the rules had worked: ${setup.map((k) => `${k.what} (step ${k.step}): ${k.inMm} mm in, ${k.offMm} mm off, ${k.worked} s`).join('; ')}; wanted: 0 s at each, the uncorrected and the first near picture in front of the face; ` : ''}${p0.real ? `the night's button goes in as the night counts, not under the finger; my ring is ${cm((p0.ringR ?? spec.ring ?? spec.r) * 2)} cm across${b0.measured ? ` round a body that reaches ${r(b0.across * 1000, 1)} mm from its middle line` : ''}` : `the button's cap is ${cm(spec.r * 2)} cm across and goes in ${cm(XR.fix.travel)} cm`}; the finger counts within ${cm(XR.fix.press)} cm of its middle line; emulated hand, ${PER} steps of the game a picture`);
      return took;
    },

    // a knob (a tap's head, a dial): the left grip closes on it and the wrist turns it
    knob: async ({ code, spec, mapJob, rec, name, s }) => {
      const p0 = s.fix.pieces[code], at = outFrom(p0, p0.at, 0.03), nm = spec.name ?? 'knob', np = await nightParts(code, p0);
      // (J12) the night's own part (a room's tap handle): how far it turns and about which line is the part's own
      const turn = p0.real ? p0.sweep : spec.turn, start = p0.real ? p0.angle : spec.start ?? 0;
      rec.down = { knob: p0.at.map(r3), angle: p0.angle, broken: p0.broken, shown: s.fix.shown, ...(p0.real ? { axis: p0.axis.map(r3), radius: p0.radius, head: s.fix.head ?? [s.game.x, HEAD, s.game.z] } : {}) };
      // the hand at the knob, open: nothing. Then the trigger held there for a second: nothing
      let q = await fx('hand', 'grip', ...at);
      rec.far0 = q.fix.pieces[code].far;
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // the grip closed 0.3 m out from the knob, then brought to it still closed: it does not take hold
      await fx('hand', 'grip', ...outFrom(p0, p0.at, 0.33));
      await button('left', 'squeeze', 1); await after(2);
      await fx('hand', 'grip', ...at);
      const carried = await wait(0.5);
      rec.closedAway = { held: carried.st.fix.pieces[code].held, worked: (await faultNow(code)).worked, holding: carried.st.game.holding };
      await button('left', 'squeeze', 0); await after(2);
      // the grip closes on the knob and the wrist turns with it until the rules have it fixed
      await fx('touch', code); const tGrip = await touched();
      const w = await work({ code, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: TYPE });
      const end = await fx('release', code, 'knob'); await after(1);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      rec.turn = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, farMost: w.farMost, rolled: w.rolled, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6);
      rec.up = { angle: up.st.fix.pieces[code].angle, broken: up.st.fix.pieces[code].broken, knob: up.st.fix.pieces[code].at.map(r3) };
      const g = Math.sign(turn), headFar = rec.down.head ? Math.hypot(rec.down.head[0] - p0.at[0], rec.down.head[1] - p0.at[1], rec.down.head[2] - p0.at[2]) : null;
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= mapJob.secs + 0.5 && rec.trigger.worked === 0 && rec.trigger.use === false && rec.closedAway.worked === 0 && !rec.closedAway.held && rec.turn.moved < 1e-6
        && byHandLine(rec.prompt, saysOf(mapJob)) && rec.turn.holding < 0 && realOk(p0, np)
        && g * w.rolled >= Math.abs(turn) - XR.fix.behind - 1 && Math.abs(rec.up.angle - (start + turn)) < 0.01;
      say(ok, `${name}: the left hand grips the ${nm} and the wrist turns it, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the grip to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second); the hand turned ${r(Math.abs(w.rolled))} degrees ${g > 0 ? 'with' : 'against'} the clock, the ${nm} ${Math.abs(turn)}; the grip ${cm(rec.far0)} cm from the ${nm} when it closed, never more than ${cm(w.farMost)} cm from it while it turned; `
        + `before the grip, the left trigger held 1 s with the hand at the ${nm}: ${rec.trigger.worked} s worked; a grip closed 0.3 m away and brought to the ${nm} closed: ${rec.closedAway.worked} s worked; the body moved ${r(rec.turn.moved * 1000, 2)} mm; `
        + (p0.real ? `the night had its ${np?.bodies.join(', ')} at ${r(rec.down.angle)} degrees when broken and at ${r(rec.up.angle)} after the fix (with the clock for one who looks along ${rec.down.axis.join(', ')} at it), its grip then ${cm(Math.hypot(...rec.up.knob.map((v, i) => v - rec.down.knob[i])))} cm from where it was taken; the grip was ${r(headFar, 3)} m from the emulated head, ${r(rec.down.head[1] - p0.at[1], 3)} m under it`
          : `the ${nm}'s pointer was drawn at ${r(rec.down.angle)} degrees when broken and at ${r(rec.up.angle)} after the fix`)
        + `; the game's prompt, shown on the board: "${rec.prompt}"${realSays(p0, np)}`,
        `${p0.real ? `the grip is ${cm(p0.radius)} cm from the part's own axis (under fix.wrist, ${XR.fix.wrist} m: turned by the wrist)` : `the ${nm} is ${cm(spec.r * 2)} cm across`}; the hand may be ${XR.fix.behind} degrees behind it; emulated hand, turned about the middle of its grip, ${PER} steps of the game a picture`);
      return took;
    },
    // a wheel: both grips on its rim, going round; the right hand keeps the flashlight
    wheel: async ({ code, spec, mapJob, rec, name, s }) => {
      const p0 = s.fix.pieces[code];
      rec.down = { centre: p0.centre.map(r3), r: p0.r, angle: p0.angle, broken: p0.broken, shown: s.fix.shown, torch: s.game.torch };
      // both hands at the rim, open: nothing. Then the left trigger held for a second: nothing
      let q = await fx('hand', 'grip', ...rimAt(p0, p0, SIDE.left)); q = await fx('hand', 'right', ...rimAt(p0, p0, SIDE.right));
      await fx('aim', ...outFrom(p0, p0.centre, -0.2)); q = await after(1);
      rec.far0 = { left: q.fix.pieces[code].left.far, right: q.fix.pieces[code].right.far };
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // one hand alone on the rim, its grip closed for a second: nothing, each in its turn
      await button('left', 'squeeze', 1); let one = await wait(1);
      rec.leftAlone = { held: one.st.fix.pieces[code].left.held, worked: (await faultNow(code)).worked, use: one.st.intent?.use ?? null, holding: one.st.game.holding };
      await button('left', 'squeeze', 0); await after(1);
      await button('right', 'squeeze', 1); one = await wait(1);
      rec.rightAlone = { held: one.st.fix.pieces[code].right.held, worked: (await faultNow(code)).worked, use: one.st.intent?.use ?? null, torch: one.st.game.torch };
      await button('right', 'squeeze', 0); await after(1);
      // both grips close on the rim and both hands go round with the wheel until the rules have it fixed
      await fx('touch', code); const tGrip = await touched();
      const w = await work({ code, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: TYPE });
      const pe = w.st.fix.pieces[code];
      const end = await fx('release', code, 'wheel'); await after(1);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      const beamWent = w.beam0 && w.beam1 ? Math.hypot(w.beam1[0] - w.beam0[0], w.beam1[1] - w.beam0[1], w.beam1[2] - w.beam0[2]) : null;
      rec.turn = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, farMost: w.farMost, left: pe.left.travel, right: pe.right.travel,
        beamMost: w.beamMost, beamWent, dark: w.dark, torch: end.game.torch, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6);
      rec.up = { angle: up.st.fix.pieces[code].angle, broken: up.st.fix.pieces[code].broken };
      const g = Math.sign(spec.turn), chord = 2 * spec.r * Math.sin((Math.abs(spec.turn) * Math.PI) / 360);
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= mapJob.secs + 0.5 && rec.trigger.worked === 0 && rec.trigger.use === false
        && rec.leftAlone.worked === 0 && rec.leftAlone.held === true && rec.leftAlone.use === false && rec.leftAlone.holding < 0 && rec.rightAlone.worked === 0 && rec.rightAlone.held === true && rec.rightAlone.use === false
        && rec.turn.moved < 1e-6 && byHandLine(rec.prompt, saysOf(mapJob)) && rec.turn.holding < 0
        && g * rec.turn.left >= Math.abs(spec.turn) - XR.fix.behind - 1 && g * rec.turn.right >= Math.abs(spec.turn) - XR.fix.behind - 1 && Math.abs(rec.up.angle - spec.turn) < 0.01
        && rec.down.torch === true && rec.rightAlone.torch === true && rec.turn.torch === true && w.dark === 0 && w.beamMost < 0.15 && beamWent !== null && beamWent > chord * 0.8;
      say(ok, `${name}: both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the two grips to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second); the left hand went ${r(Math.abs(rec.turn.left))} degrees round the hub, the right ${r(Math.abs(rec.turn.right))}, the wheel ${Math.abs(spec.turn)}; the grips ${cm(rec.far0.left)} and ${cm(rec.far0.right)} cm from the rim when they closed, never more than ${cm(w.farMost)} cm from it; `
        + `the flashlight stayed on (${w.dark} pictures dark of ${w.pictures}), its light started never more than ${cm(w.beamMost)} cm from the middle of the right grip, and went ${cm(beamWent ?? 0)} cm with that hand (the rim's way straight across: ${cm(chord)} cm); `
        + `before the grips, the left trigger held 1 s with both hands at the rim: ${rec.trigger.worked} s worked; the left grip alone closed on the rim 1 s: ${rec.leftAlone.worked} s worked; the right grip alone 1 s: ${rec.rightAlone.worked} s worked; the body moved ${r(rec.turn.moved * 1000, 2)} mm; the wheel was drawn at ${r(rec.down.angle)} degrees when broken and at ${r(rec.up.angle)} after the fix; the game's prompt, shown on the board: "${rec.prompt}"`,
        `the wheel is ${cm(spec.r * 2)} cm across; a hand holds within ${cm(XR.fix.rim)} cm of the rim and may be ${XR.fix.behind} degrees behind the wheel; the right grip does nothing else in the game; emulated hands, ${PER} steps of the game a picture`);
      return took;
    },
    // parts in a row (a button held, then a dial turned): each as its own kind, the hand going from one to the next
    parts: async ({ code, spec, mapJob, rec, name, s }) => {
      const p0 = s.fix.pieces[code], n = p0.parts.length, first = p0.parts[0], kn = p0.parts.findIndex((t) => t.kind === 'knob'), knob = p0.parts[kn], nm = spec.parts[kn]?.name ?? 'knob';
      rec.down = { parts: p0.parts.map((t) => t.kind), turn: p0.turn, face: first.face?.map(r3), knob: knob?.at.map(r3), angle: knob?.angle, broken: p0.broken, shown: s.fix.shown };
      // the finger 2 cm in front of the lit button, the trigger held there for a second: nothing
      await fx('hand', 'tip', ...inFrom(p0, first, -0.02));
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // the grip closed on the dial while the count is still in the button's part: it takes no hold and counts nothing
      await fx('hand', 'grip', ...outFrom(p0, knob.at, 0.03));
      await button('left', 'squeeze', 1); const early = await wait(0.5);
      rec.early = { held: early.st.fix.pieces[code].parts[kn].held, far: early.st.fix.pieces[code].parts[kn].far, worked: (await faultNow(code)).worked, use: early.st.intent?.use ?? null, holding: early.st.game.holding };
      await button('left', 'squeeze', 0); await after(2);
      // the finger pushes the button and holds it; when its part is done the hand lets go, grips the dial and turns it
      await fx('touch', code); const tPress = await touched();
      const w = await work({ code, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.8 : null, type: TYPE });
      const end = await fx('release', code, p0.parts[n - 1].kind); await after(1);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tPress : null;
      rec.done = { pressAt: tPress, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, lits: w.lits, went: w.took, rolled: w.rolled, farMost: w.farMost, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6), pu = up.st.fix.pieces[code];
      rec.up = { broken: pu.broken, push: pu.parts[0].push, angle: pu.parts[kn].angle };
      const g = Math.sign(knob.sweep), most = mapJob.secs + 1;       // going from the button to the dial costs the time the hand takes for it
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= most && rec.trigger.worked === 0 && rec.trigger.use === false && rec.early.worked === 0 && rec.early.held === false && rec.early.use === false
        && w.lits.length === n && w.lits.every((v, i) => v === i) && w.took.length === n - 1 && rec.done.moved < 1e-6 && rec.done.holding < 0
        && byHandLine(rec.prompt, saysOf(mapJob)) && g * w.rolled >= Math.abs(knob.sweep) - XR.fix.behind - 1 && rec.up.push === 0 && Math.abs(rec.up.angle - (rec.down.angle + knob.sweep)) < 0.01;
      say(ok, `${name}: the left hand's first finger holds the button in, then its grip turns the ${nm}, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the first push to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second; the hand's way from the button to the ${nm} is in it); the parts lit and worked in this order: ${w.lits.map((v) => v + 1).join(', ')}; the hand took the ${nm} when ${w.took[0] ? r(w.took[0].worked, 2) : '?'} s were worked, and turned ${r(Math.abs(w.rolled))} degrees ${g > 0 ? 'with' : 'against'} the clock, the ${nm} ${Math.abs(knob.sweep)}; `
        + `before the push, the left trigger held 1 s with the finger in front of the button: ${rec.trigger.worked} s worked; the grip closed on the ${nm} while the button was lit: no hold, ${rec.early.worked} s worked; the body moved ${r(rec.done.moved * 1000, 2)} mm; the ${nm}'s pointer was drawn at ${r(rec.down.angle)} degrees when broken and at ${r(rec.up.angle)} after the fix, the cap out again; the game's prompt at the start, shown on the board: "${rec.prompt}"`,
        `the button's part is the first ${r(first.to * mapJob.secs, 2)} s of the count, the ${nm}'s the rest; emulated hand, ${PER} steps of the game a picture`);
      return took;
    },

    // things the left grip takes and moves, one after the other (a leaf swung, a key turned; a rail pulled, a latch pushed; a door opened, a plug pulled)
    moves: async ({ code, spec, mapJob, rec, name, s }) => {
      const p0 = s.fix.pieces[code], n = p0.parts.length, first = p0.parts[0], S = mapJob.secs, np = await nightParts(code, p0);
      const grab = (p, t) => (t.kind === 'knob' ? outFrom(p, t.at, 0.03) : t.handle), nm = (i) => spec.parts?.[i]?.name ?? spec.kind;
      // a part of the night's that goes back by itself (J2, the room's handset): it is at its start again when the hand lets go and when the fault is fixed
      const goes = (i) => !!p0.parts[i].back;
      rec.down = { parts: p0.parts.map((t) => ({ kind: t.kind, at: grab(p0, t).map(r3), local: t.local, angle: t.angle ?? null })), broken: p0.broken, shown: s.fix.shown, head: s.fix.head ?? [s.game.x, HEAD, s.game.z] };
      // the hand at the first thing's handle, open: nothing. Then the trigger held there for a second: nothing
      const g0 = grab(p0, first);
      let q = await fx('hand', 'grip', ...g0);
      rec.far0 = q.fix.pieces[code].parts[0].far;
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // the grip closed 0.3 m over the handle, then brought to it still closed: it does not take hold
      await fx('hand', 'grip', g0[0], g0[1] + 0.3, g0[2]);
      await button('left', 'squeeze', 1); await after(2);
      await fx('hand', 'grip', ...g0);
      const carried = await wait(0.5);
      rec.closedAway = { held: carried.st.fix.pieces[code].parts[0].held, worked: (await faultNow(code)).worked, holding: carried.st.game.holding };
      await button('left', 'squeeze', 0); await after(2);
      // the grip closed on the last thing while the count is still in the first: no hold, nothing counted (one thing alone: no such step)
      if (n > 1) {
        await fx('hand', 'grip', ...grab(p0, p0.parts[n - 1]));
        await button('left', 'squeeze', 1); const early = await wait(0.5);
        rec.early = { held: early.st.fix.pieces[code].parts[n - 1].held, worked: (await faultNow(code)).worked, use: early.st.intent?.use ?? null, holding: early.st.game.holding };
        await button('left', 'squeeze', 0); await after(2);
      } else rec.early = null;
      // the grip closes on each thing in its turn and the hand takes it along its way until the rules have the fault fixed
      await fx('touch', code); const tGrip = await touched();
      const w = await work({ code, most: (S + 20) * 60, shotAt: a.shot ? first.to / 2 : null, type: TYPE });
      const end = await fx('release', code, p0.parts[n - 1].kind); await after(1);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      rec.done = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, lits: w.lits, went: w.took, rolled: w.rolled, farMost: w.farMost, wentMost: w.wentMost, wayOff: w.wayOff, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6), pu = up.st.fix.pieces[code];
      rec.up = { broken: pu.broken, parts: pu.parts.map((t) => ({ at: grab(pu, t).map(r3), local: t.local, angle: t.angle ?? null })) };
      // straight across from where a thing was taken to where it ended (a part that goes back: to the furthest it was seen on its way)
      const most = (i) => w.wentMost[i] ?? 0, endAt = (i) => { const t = p0.parts[i], k = most(i) * 16, j = Math.min(15, Math.floor(k)), f = k - j; return t.way[j].map((v, c) => v + (t.way[j + 1][c] - v) * f); };
      const wentOf = (i) => { const a0 = rec.down.parts[i], a1 = goes(i) ? endAt(i) : rec.up.parts[i].at; return Math.hypot(a1[0] - a0.at[0], a1[1] - a0.at[1], a1[2] - a0.at[2]); };
      // (J7) a handle of the night's own: the way src/xr/fix.js has for its grip (round the body's own axis) beside where the
      // night had the grip when the fault was broken and has it now: how far apart at most, m; how far from the emulated head
      // the hand had to go at most along that way
      const far3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      const ways = p0.parts.map((t, i) => (t.kind === 'handle' ? { apart: goes(i) ? Math.max(far3(t.way[0], p0.parts[i].handle), far3(t.way[0], pu.parts[i].handle), w.wayOff) : Math.max(far3(t.way[0], p0.parts[i].handle), far3(t.way[16], pu.parts[i].handle)), length: t.length, radius: t.radius,
        headMost: Math.max(...t.way.map((q) => far3(q, rec.down.head))), headAt: [far3(t.way[0], rec.down.head), far3(t.way[16], rec.down.head)] } : null));
      rec.ways = ways;
      const longest = S + 0.5 + 0.5 * (n - 1);          // the hand's way from one thing to the next is in it
      const ok = took !== null && took >= S - 1e-6 && took <= longest && rec.trigger.worked === 0 && rec.trigger.use === false && rec.closedAway.worked === 0 && !rec.closedAway.held
        && (!rec.early || (rec.early.worked === 0 && rec.early.held === false && rec.early.use === false))
        && w.lits.length === n && w.lits.every((v, i) => v === i) && w.took.length === n - 1 && rec.done.moved < 1e-6 && rec.done.holding < 0
        && byHandLine(rec.prompt, saysOf(mapJob)) && rec.down.parts.every((t) => t.local === 0) && rec.up.parts.every((t, i) => (goes(i) ? t.local === 0 && most(i) >= 0.9 : t.local === 1)) && rec.up.broken === false
        && p0.parts.every((t, i) => (t.kind === 'knob' ? Math.abs(rec.up.parts[i].angle - rec.down.parts[i].angle - t.sweep) < 0.01 : wentOf(i) > 0.05))
        && (!np || realOk(p0, np)) && ways.every((q) => !q || q.apart < 1e-3);
      const told = p0.parts.map((t, i) => (t.kind === 'knob' ? `the ${nm(i)} turned ${r(Math.abs(rec.up.parts[i].angle - rec.down.parts[i].angle))} degrees${p0.real ? ` ${t.sweep > 0 ? 'with' : 'against'} the clock for one who looks along ${t.axis.map(r3).join(', ')} at it` : ''} (the hand ${r(Math.abs(w.rolled))})`
        : t.kind === 'handle' && goes(i) ? `the ${nm(i)} turned ${r(Math.abs(t.sweep) * most(i))} of its ${r(Math.abs(t.sweep))} degrees about its own hinge with the hand and is back at ${r(Math.abs(rec.up.parts[i].angle - rec.down.parts[i].angle))} degrees after the fix (it goes back by itself, the night's doing), its grip ${cm(ways[i].length * most(i))} cm along its way of ${cm(ways[i].length)} cm (${cm(wentOf(i))} cm straight across, ${cm(ways[i].radius)} cm from the hinge); the way counted for it was never more than ${r(ways[i].apart * 1000, 3)} mm from where the night had the grip, in every picture of the work; the grip was ${r(ways[i].headAt[0], 3)} m from the emulated head when taken, ${r(ways[i].headAt[1], 3)} m at its way's end, never more than ${r(ways[i].headMost, 3)} m`
        : t.kind === 'handle' ? `the ${nm(i)} turned ${r(Math.abs(rec.up.parts[i].angle - rec.down.parts[i].angle))} degrees about its own hinge, its handle ${cm(ways[i].length)} cm along its way (${cm(wentOf(i))} cm straight across, ${cm(ways[i].radius)} cm from the hinge); the way counted for it is ${r(ways[i].apart * 1000, 3)} mm at most from where the night had the handle at its two ends; the handle was ${r(ways[i].headAt[0], 3)} m from the emulated head when taken, ${r(ways[i].headAt[1], 3)} m at its end, never more than ${r(ways[i].headMost, 3)} m`
        : t.kind === 'leaf' ? `the ${nm(i)} swung ${r(Math.abs(rec.up.parts[i].angle - rec.down.parts[i].angle))} degrees, its handle ${cm(wentOf(i))} cm straight across` : `the ${nm(i)} went ${cm(wentOf(i))} cm`)).join(', then ');
      say(ok, `${name}: the left grip takes ${n > 1 ? 'each thing in its turn' : 'the thing'} and moves it, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the first grip to fixed`}, beside the rules' ${S} s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: ${w.lits.map((v) => v + 1).join(', ')}; ${told}; `
        + `the grip ${cm(rec.far0)} cm from the first handle when it closed, never more than ${cm(w.farMost)} cm from a handle while it held; ${w.took.map((k) => `the hand took the ${nm(k.part)} when ${r(k.worked, 2)} s were worked; `).join('')}`
        + `before the grip, the left trigger held 1 s with the hand at the ${nm(0)}: ${rec.trigger.worked} s worked; a grip closed 0.3 m over the handle and brought to it closed: ${rec.closedAway.worked} s worked; ${rec.early ? `the grip closed on the ${nm(n - 1)} while the ${nm(0)} was ${p0.real ? 'in turn' : 'lit'}: no hold, ${rec.early.worked} s worked; ` : ''}the body moved ${r(rec.done.moved * 1000, 2)} mm; the game's prompt at the start, shown on the board: "${rec.prompt}"${np ? realSays(p0, np) : ''}`,
        `${p0.parts.map((t, i) => `the ${nm(i)}'s part ends at ${r(t.to * S, 2)} s of the count`).join(', ')}; the hand may be ${cm(XR.fix.slack)} cm behind a handle; emulated hand, ${PER} steps of the game a picture`);
      return took;
    },
    // a handset: taken from its hook, to the ear, held there, hung up
    handset: async ({ code, spec, mapJob, rec, name, s }) => {
      const p0 = s.fix.pieces[code], S = mapJob.secs, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      rec.down = { home: p0.home.map(r3), at: p0.at.map(r3), stage: p0.stage, broken: p0.broken, shown: s.fix.shown };
      // the hand at the handset, open: nothing. Then the trigger held there for a second: nothing
      let q = await fx('hand', 'grip', ...p0.home);
      rec.far0 = q.fix.pieces[code].far;
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
      // the grip closed 0.3 m out from the handset, then brought to it still closed: it does not take it
      await fx('hand', 'grip', ...outFrom(p0, p0.home, 0.3));
      await button('left', 'squeeze', 1); await after(2);
      await fx('hand', 'grip', ...p0.home);
      const carried = await wait(0.5);
      rec.closedAway = { held: carried.st.fix.pieces[code].held, worked: (await faultNow(code)).worked, holding: carried.st.game.holding };
      await button('left', 'squeeze', 0); await after(2);
      // the grip closes on the handset; the hand takes it to the ear, holds it there, and hangs it up, until the rules have the fault fixed
      await fx('touch', code); const tGrip = await touched();
      const w = await work({ code, most: (S + 20) * 60, shotAt: a.shot ? 0.05 : null, type: TYPE });      // the picture: on the way up, while the hand with the handset is still before the eyes
      const end = await fx('release', code, 'handset'); await after(1);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      rec.done = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, stages: w.stages, earLeast: w.earLeast, carried: w.carried, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6), pu = up.st.fix.pieces[code];
      rec.up = { broken: pu.broken, held: pu.held, fromHook: far(pu.at, pu.home) };
      const ok = took !== null && took >= S - 1e-6 && took <= S + 0.5 && rec.trigger.worked === 0 && rec.trigger.use === false && rec.closedAway.worked === 0 && !rec.closedAway.held
        && w.stages.join(',') === 'lift,listen,back' && w.earLeast !== null && w.earLeast <= XR.fix.ear && w.carried > 0.3 && rec.done.moved < 1e-6 && rec.done.holding < 0
        && byHandLine(rec.prompt, saysOf(mapJob)) && rec.down.stage === 'lift' && rec.up.broken === false && rec.up.held === false && rec.up.fromHook < 1e-6;
      say(ok, `${name}: the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the grip to fixed`}, beside the rules' ${S} s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: ${w.stages.join(', ')}; the hand came within ${cm(w.earLeast ?? 0)} cm of the middle of the head (the ear: within ${cm(XR.fix.ear)} cm), and the handset was drawn with it up to ${cm(w.carried)} cm from its hook; `
        + `the grip ${cm(rec.far0)} cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: ${rec.trigger.worked} s worked; a grip closed 0.3 m away and brought to the handset closed: ${rec.closedAway.worked} s worked; the body moved ${r(rec.done.moved * 1000, 2)} mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "${rec.prompt}"`,
        `lifting is the first ${r(spec.lift * S, 2)} s of the count, listening to ${r(spec.back * S, 2)} s, hanging up the rest; emulated hand, held ${cm(0.12)} cm beside the middle of the head, ${PER} steps of the game a picture`);
      return took;
    },
  };

  // ================= line 2: the fix stops when the hand lets go =================
  const TWO = {
    lever: async ({ code, mapJob, rec, name, s }) => {
      const stop = {};
      await fx('hand', 'grip', ...s.fix.pieces[code].handle);
      // (a) work for about a second, then the grip opens
      await button('left', 'squeeze', 1);
      let part = await work({ code, lead: 0.02, most: 600, upTo: 1 });
      await button('left', 'squeeze', 0); await after(1);
      let was = await faultNow(code), shareWas = (await state()).fix.pieces[code].share;
      let rest = await wait(2);
      stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, shareBefore: shareWas, shareAfter: rest.st.fix.pieces[code].share, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held };
      // (b) the hand takes it again, works on, then is taken 0.4 m away from the handle with the grip still closed
      let hNow = rest.st.fix.pieces[code].handle;
      await fx('hand', 'grip', ...hNow);
      await button('left', 'squeeze', 1);
      part = await work({ code, lead: 0.02, most: 600, upTo: was.worked + 0.5 });
      was = await faultNow(code); hNow = part.st.fix.pieces[code].handle;
      await fx('put', 'grip', hNow[0], hNow[1] - 0.4, hNow[2]); await after(1);
      rest = await wait(2);
      stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.4, grip: rest.st.wish.grab, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held, shareAfter: rest.st.fix.pieces[code].share };
      await button('left', 'squeeze', 0); await after(1);
      // (c) the hand takes it again and does not lift: the grip stays closed at the place it closed
      hNow = (await state()).fix.pieces[code].handle;
      await fx('hand', 'grip', ...hNow);
      was = await faultNow(code);
      await button('left', 'squeeze', 1);
      part = await work({ code, follow: false, most: 180 });
      const still = await faultNow(code);
      rest = await wait(1);
      stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: (await faultNow(code)).worked, under: rest.st.fix.pieces[code].under, held: rest.st.fix.pieces[code].held, use: rest.st.intent?.use };
      await button('left', 'squeeze', 0); await after(1);
      // (d) and the hand takes it once more and goes at once to the top of the lever's way, faster than the lever rises: it
      // keeps its hold, waits there, and the lever comes up to it in the seconds the rules still want
      const pNow = (await state()).fix.pieces[code]; was = await faultNow(code);
      await fx('hand', 'grip', ...pNow.handle);
      await button('left', 'squeeze', 1); const took0 = (await after(1)).fix.pieces[code];
      const tAhead = await nightT();
      if (!pNow.top) { say(false, `${name}: the fix stops when the hand lets go`, 'the top of the lever\'s way is not known: the night\'s lever was never seen there'); return; }
      await fx('put', 'grip', ...pNow.top); const jumped = (await after(1)).fix.pieces[code];
      part = await work({ code, follow: false, most: (mapJob.secs + 20) * 60 });
      await button('left', 'squeeze', 0); await after(1);
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, ahead: jumped.far, heldAfterJump: jumped.held, lets: part.st.fix.pieces[code].lets - took0.lets, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAhead : null };
      rec.stop = stop;
      const ok = stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && Math.abs(stop.open.shareAfter - leftAt(stop.open.workedBefore, mapJob.secs, s.fix.pieces[code].real)) < 1e-6
        && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === false && stop.away.grip === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.use === false
        && stop.end.fixed && stop.end.heldAfterJump === true && stop.end.seconds <= mapJob.secs - stop.end.workedBefore + 0.5;
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the grip opened after ${stop.open.workedBefore} s of work: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the lever still at ${r(stop.open.shareAfter * 100)} % of its way up (worked out: ${r(leftAt(stop.open.workedBefore, mapJob.secs, s.fix.pieces[code].real) * 100)} %); `
        + `taken up again to ${stop.away.workedBefore} s, then the hand ${stop.away.by} m under the handle with the grip still closed: ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
        + `taken up again and the hand kept still, grip closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s (the lever rose ${cm(stop.still.under)} cm over the hand and stopped), ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
        + `taken up once more and the hand put at once at the top of the lever's way, ${cm(stop.end.ahead)} cm ahead of the handle, and kept there: it kept its hold, and the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(mapJob.secs - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off${leftSays(s.fix.pieces[code].real)}`);
    },
    buttons: async ({ code, spec, mapJob, rec, name, s }) => {
      const n = spec.list.length, stop = {};
      let pNow = s.fix.pieces[code]; const isReal = pNow.real, backs = goesBack(pNow), ends = endsOf(pNow, spec);
      await fx('hand', 'tip', ...inFrom(pNow, litOf(pNow), -0.02));
      // (a) pushed and held for about a second of work, then the finger is drawn back 10 cm (a first button whose part of the
      // count is a second or less: three quarters of its part, so that the finger is drawn back from the button that is lit)
      let part = await work({ code, depth: 0.01, most: 600, upTo: Math.min(1, Math.round(ends[0] * mapJob.secs * 3) / 4) });
      pNow = part.st.fix.pieces[code]; const pushWhile = litOf(pNow).push;
      await fx('put', 'tip', ...inFrom(pNow, litOf(pNow), -0.1)); await after(1);
      let was = await faultNow(code), rest = await wait(2);
      stop.back = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, pushWhile, pushAfter: litOf(rest.st.fix.pieces[code]).push, lit: rest.st.fix.pieces[code].turn };
      // (b) pushed again, worked on, then the finger slides 10 cm off to the side, still pushed in
      part = await work({ code, depth: 0.01, most: 600, upTo: was.worked + 0.5 });
      pNow = part.st.fix.pieces[code];
      await fx('put', 'tip', ...inFrom(pNow, litOf(pNow), 0.01, asideOf(pNow))); await after(1);
      was = await faultNow(code); rest = await wait(2);
      stop.aside = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, side: litOf(rest.st.fix.pieces[code]).side };
      // (c) pushed again, worked on, then the hand goes on through the wall: the finger 20 cm in
      part = await work({ code, depth: 0.01, most: 600, upTo: was.worked + 0.5 });
      pNow = part.st.fix.pieces[code];
      await fx('put', 'tip', ...inFrom(pNow, litOf(pNow), 0.2)); await after(1);
      was = await faultNow(code); rest = await wait(1);
      stop.through = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 1, use: rest.st.intent?.use, depth: litOf(rest.st.fix.pieces[code]).depth };
      await fx('put', 'tip', ...inFrom(pNow, litOf(pNow), -0.1)); await after(1);
      // (d) pushed once more and held to the end
      was = await faultNow(code); const tAgain = await nightT();
      part = await work({ code, depth: 0.01, most: (mapJob.secs + 20) * 60 });
      await fx('put', 'tip', ...inFrom(pNow, litOf(pNow), -0.1)); await after(1);
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAgain : null, lits: part.lits };
      rec.stop = stop;
      // a plain cap of mine comes out again with the finger, and so does a button of the night's that goes back by itself
      // (night-43); one that does not stays as far in as the seconds worked have it
      const ok = stop.back.workedAfter === stop.back.workedBefore && stop.back.use === false && stop.back.pushWhile > 0 && (isReal && !backs ? stop.back.pushAfter >= stop.back.pushWhile - 1e-9 : stop.back.pushAfter < 1e-9)
        && stop.aside.workedAfter === stop.aside.workedBefore && stop.aside.use === false
        && stop.through.workedAfter === stop.through.workedBefore && stop.through.use === false
        && stop.end.fixed && stop.end.seconds <= mapJob.secs - stop.end.workedBefore + 0.5 + 0.25 * (n - 1);
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the finger drawn back after ${stop.back.workedBefore} s of work: ${stop.back.workedAfter} s worked ${stop.back.waited} s later, ${isReal ? (backs ? `the night's button out again, ${r(stop.back.pushAfter * 1000, 2)} mm in (it was ${r(stop.back.pushWhile * 1000, 2)} mm in under the finger; the rules keep the seconds worked)` : `the night's button still ${r(stop.back.pushAfter * 1000, 2)} mm in (the rules keep the seconds worked)`) : `the cap out again (it was ${cm(stop.back.pushWhile)} cm in under the finger)`}; `
        + `pushed again to ${stop.aside.workedBefore} s, then the finger slid ${cm(stop.aside.side)} cm off the button's middle, still pushed in: ${stop.aside.workedAfter} s worked ${stop.aside.waited} s later; `
        + `pushed again to ${stop.through.workedBefore} s, then the finger put ${cm(stop.through.depth)} cm in, through the wall: ${stop.through.workedAfter} s worked ${stop.through.waited} s later; `
        + `pushed once more and held: the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(mapJob.secs - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked${n > 1 ? '; a button whose part is done stays in, and the next one is lit' : ''}`);
    },

    knob: async ({ code, spec, mapJob, rec, name, s }) => {
      // (J12) the night's own part: how far it turns, and where it stands with nothing worked, are the part's own
      const p0 = s.fix.pieces[code], turn = p0.real ? p0.sweep : spec.turn, start = p0.real ? p0.angle - p0.local * p0.sweep : spec.start ?? 0;
      const stop = {}, S = mapJob.secs, nm = spec.name ?? 'knob', g = Math.sign(turn);
      // (a) a quarter of the fault's seconds worked, then the grip opens
      await fx('touch', code);
      let part = await work({ code, most: 600, upTo: S / 4 });
      await fx('release', code, 'knob');
      let was = await faultNow(code), angleWas = (await pieceNow(code)).angle;
      let rest = await wait(2);
      stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, angleBefore: angleWas, angleAfter: rest.st.fix.pieces[code].angle, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held };
      // (b) taken again, worked on, then the hand is taken 0.4 m down from the knob with the grip still closed
      await fx('touch', code);
      part = await work({ code, most: 600, upTo: was.worked + S / 4 });
      was = await faultNow(code); let pNow = part.st.fix.pieces[code];
      await fx('put', 'grip', pNow.at[0], pNow.at[1] - 0.4, pNow.at[2]); await after(1);
      rest = await wait(2);
      stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.4, grip: rest.st.wish.grab, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held };
      await fx('release', code, 'knob');
      // (c) taken again and the hand does not turn; then it turns 30 degrees the wrong way
      was = await faultNow(code);
      await fx('touch', code);
      part = await work({ code, follow: false, most: 180 });
      const still = await faultNow(code);
      rest = await wait(1); const still2 = await faultNow(code), behind = rest.st.fix.pieces[code];
      pNow = await pieceNow(code); await fx('roll', pNow, -g * 30); await after(1);
      rest = await wait(1);
      stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: still2.worked, wanted: behind.wanted, turned: behind.turned, held: behind.held, use: rest.st.intent?.use,
        wrong: rest.st.fix.pieces[code].turned, workedWrong: (await faultNow(code)).worked, heldWrong: rest.st.fix.pieces[code].held };
      await fx('release', code, 'knob');
      // (d) taken once more and turned at once the whole way that is left, faster than the knob turns: the hand keeps its
      // hold, waits there, and the knob comes round to it in the seconds the rules still want
      was = await faultNow(code); pNow = await pieceNow(code);
      await fx('touch', code); const tAhead = await nightT();
      const left = (1 - pNow.local) * turn;
      await fx('roll', pNow, left); const jumped = (await after(1)).fix.pieces[code];
      part = await work({ code, follow: false, most: (S + 20) * 60 });
      const lets = part.st.fix.pieces[code].lets;
      await fx('release', code, 'knob');
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, ahead: left, turnedAfterJump: jumped.turned, heldAfterJump: jumped.held, lets: lets - jumped.lets, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAhead : null };
      rec.stop = stop;
      const ok = stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && Math.abs(stop.open.angleAfter - (start + leftAt(stop.open.workedBefore, S, p0.real) * turn)) < 0.01
        && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === false && stop.away.grip === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.workedWrong === stop.still.workedAfter4s && stop.still.use === false
        && stop.end.fixed && stop.end.heldAfterJump === true && stop.end.lets === 0 && stop.end.seconds <= S - stop.end.workedBefore + 0.5;
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the grip opened after ${stop.open.workedBefore} s of work: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the ${nm}${p0.real ? '' : "'s pointer"} still at ${r(stop.open.angleAfter)} degrees (worked out: ${r(start + leftAt(stop.open.workedBefore, S, p0.real) * turn)}); `
        + `taken up again to ${stop.away.workedBefore} s, then the hand ${stop.away.by} m under the ${nm} with the grip still closed: ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
        + `taken up again and the hand not turned, grip closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s (the ${nm} went ${r(Math.abs(stop.still.wanted))} degrees on from the hand and stopped), ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; then turned ${r(Math.abs(stop.still.wrong))} degrees the wrong way: ${r(stop.still.workedWrong - stop.still.workedAfter4s, 2)} s more; `
        + `taken up once more and turned at once the ${r(Math.abs(stop.end.ahead))} degrees that were left, and kept there: it kept its hold, and the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(S - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked; the ${nm} shows them; a hand that turns faster than the ${nm} is not thrown off${leftSays(p0.real)}`);
    },
    wheel: async ({ code, spec, mapJob, rec, name, s }) => {
      const stop = {}, S = mapJob.secs, g = Math.sign(spec.turn);
      const one = async (key, hand, upTo) => {
        // worked on with both hands, then this hand's grip opens; the other keeps its hold
        const part = await work({ code, most: 900, upTo });
        const was = await faultNow(code), angleWas = part.st.fix.pieces[code].angle;
        await button(hand, 'squeeze', 0); await after(1);
        const rest = await wait(2), q = rest.st.fix.pieces[code];
        stop[key] = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, angleBefore: angleWas, angleAfter: q.angle, use: rest.st.intent?.use, left: q.left.held, right: q.right.held, torch: rest.st.game.torch };
        await button(hand, 'squeeze', 1); await after(1);
      };
      await fx('touch', code);
      await one('left', 'left', S / 4);
      await one('right', 'right', stop.left.workedBefore + S / 8);
      // (c) worked on, then the left hand is taken 0.4 m down from the rim with its grip still closed
      let part = await work({ code, most: 900, upTo: stop.right.workedBefore + S / 8 });
      let was = await faultNow(code), pNow = part.st.fix.pieces[code];
      const lAt = rimAt(pNow, pNow, pNow.left.at);
      await fx('put', 'grip', lAt[0], lAt[1] - 0.4, lAt[2]); await after(1);
      let rest = await wait(2);
      stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.4, grip: rest.st.wish.grab, use: rest.st.intent?.use, left: rest.st.fix.pieces[code].left.held, right: rest.st.fix.pieces[code].right.held };
      await button('left', 'squeeze', 0); await after(1);
      await fx('hand', 'grip', ...lAt); await button('left', 'squeeze', 1); await after(1);
      // (d) both hold and neither goes round
      was = await faultNow(code);
      part = await work({ code, follow: false, most: 180 });
      const still = await faultNow(code);
      rest = await wait(1); pNow = rest.st.fix.pieces[code];
      stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: (await faultNow(code)).worked, wanted: pNow.left.wanted - pNow.left.travel, left: pNow.left.held, right: pNow.right.held, use: rest.st.intent?.use };
      // (e) both hands go at once the whole way round that is left, faster than the wheel turns: they keep their hold,
      // wait there, and the wheel comes round to them in the seconds the rules still want
      was = await faultNow(code); const tAhead = await nightT();
      const left = spec.turn - pNow.angle, lets0 = pNow.left.lets + pNow.right.lets;
      await fx('put', 'grip', ...rimAt(pNow, pNow, pNow.left.at - pNow.left.travel + pNow.left.wanted + left));
      await fx('put', 'right', ...rimAt(pNow, pNow, pNow.right.at - pNow.right.travel + pNow.right.wanted + left));
      const jumped = (await after(1)).fix.pieces[code];
      part = await work({ code, follow: false, most: (S + 20) * 60 });
      const pe = part.st.fix.pieces[code];
      await fx('release', code, 'wheel');
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, ahead: left, heldAfterJump: jumped.left.held && jumped.right.held, lets: pe.left.lets + pe.right.lets - lets0, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAhead : null, torch: part.st.game.torch };
      rec.stop = stop;
      const stays = (o) => o.workedAfter === o.workedBefore && o.use === false;
      const ok = stays(stop.left) && stop.left.left === false && stop.left.right === true && Math.abs(stop.left.angleAfter - leftAt(stop.left.workedBefore, S, s.fix.pieces[code].real) * spec.turn) < 0.01
        && stays(stop.right) && stop.right.right === false && stop.right.left === true && stop.right.torch === true
        && stays(stop.away) && stop.away.left === false && stop.away.grip === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.use === false
        && stop.end.fixed && stop.end.heldAfterJump === true && stop.end.lets === 0 && stop.end.seconds <= S - stop.end.workedBefore + 0.5 && stop.end.torch === true;
      say(ok, `${name}: the fix stops when a hand lets go`,
        `the left grip opened after ${stop.left.workedBefore} s of work, the right still holding: ${stop.left.workedAfter} s worked ${stop.left.waited} s later, the wheel still at ${r(stop.left.angleAfter)} degrees (worked out: ${r(leftAt(stop.left.workedBefore, S, s.fix.pieces[code].real) * spec.turn)}); `
        + `both again to ${stop.right.workedBefore} s, then the right grip opened, the left still holding: ${stop.right.workedAfter} s worked ${stop.right.waited} s later (the flashlight still on); `
        + `both again to ${stop.away.workedBefore} s, then the left hand ${stop.away.by} m under the rim with its grip still closed: ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
        + `taken up again and both hands kept still, grips closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s (the wheel went ${r(Math.abs(stop.still.wanted))} degrees on from the hands and stopped), ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
        + `then both hands put at once the ${r(Math.abs(stop.end.ahead))} degrees round that were left, and kept there: they kept their hold, and the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(S - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked; the wheel shows them; one hand alone turns nothing${leftSays(s.fix.pieces[code].real)}`);
    },
    parts: async ({ code, spec, mapJob, rec, name, s }) => {
      const stop = {}, S = mapJob.secs, p0 = s.fix.pieces[code], first = p0.parts[0], kn = p0.parts.findIndex((t) => t.kind === 'knob'), nm = spec.parts[kn]?.name ?? 'knob', begin = p0.parts[kn - 1].to * S;
      // (a) the button held for a second of work, then the finger is drawn back 10 cm
      await fx('touch', code);
      let part = await work({ code, most: 600, upTo: Math.min(1, Math.round(first.to * S * 3) / 4) });
      const pushWhile = part.st.fix.pieces[code].parts[0].push;
      await fx('release', code, 'button');
      let was = await faultNow(code), rest = await wait(2);
      stop.back = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, pushWhile, pushAfter: rest.st.fix.pieces[code].parts[0].push, lit: rest.st.fix.pieces[code].turn };
      // (b) pushed again and held to the end of its part; the hand goes to the dial and turns it half a second of work; the grip opens
      await fx('touch', code);
      part = await work({ code, most: (S + 20) * 60, upTo: begin + 0.5 });
      was = await faultNow(code); const angleWas = part.st.fix.pieces[code].parts[kn].angle, litWas = part.st.fix.pieces[code].turn;
      await fx('release', code, 'knob');
      rest = await wait(2);
      stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, angleBefore: angleWas, angleAfter: rest.st.fix.pieces[code].parts[kn].angle, lit: litWas, went: part.took, push: rest.st.fix.pieces[code].parts[0].push, role: rest.st.fix.pieces[code].parts[0].role };
      // (c) the finger pushed into the button again, whose part is done: it counts nothing
      await fx('hand', 'tip', ...inFrom(p0, first, 0.01)); rest = await wait(1);
      stop.done = { workedAfter: (await faultNow(code)).worked, use: rest.st.intent?.use, pressed: rest.st.fix.pieces[code].pressed };
      await fx('put', 'tip', ...inFrom(p0, first, -0.1)); await after(1);
      // (d) the dial taken again and turned to the end
      was = await faultNow(code);
      await fx('touch', code); const tAgain = await touched();
      part = await work({ code, most: (S + 20) * 60 });
      await fx('release', code, 'knob');
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAgain : null, late: part.late };
      // where the rules' count leaves the dial: worked out from the count, the fault's seconds and the room's shares alone (R405; the sum before it kept beside)
      const left = leftOf(stop.open.workedBefore, S, p0.real, p0.parts[kn - 1].to, p0.parts[kn].to, p0.parts.length, kn), angleOf = (share) => spec.parts[kn].start + share * spec.parts[kn].turn;
      stop.open.left = { ...left, unit: 'degrees', expected: angleOf(left.at), expectedB: angleOf(left.B), expectedBeforeR405: angleOf(left.beforeR405) };
      rec.stop = stop;
      const ok = stop.back.workedAfter === stop.back.workedBefore && stop.back.use === false && stop.back.pushWhile > 0 && stop.back.pushAfter === 0 && stop.back.lit === 0
        && stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && stop.open.lit === kn && stop.open.went.length === 1 && Math.abs(stop.open.angleAfter - angleOf(left.at)) < 0.01
        && stop.done.workedAfter === stop.open.workedAfter && stop.done.use === false
        && stop.end.fixed && stop.end.seconds <= S - stop.end.workedBefore + 0.5;
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the finger drawn back after ${stop.back.workedBefore} s of work: ${stop.back.workedAfter} s worked ${stop.back.waited} s later, the cap out again (it was ${cm(stop.back.pushWhile)} cm in under the finger); `
        + `pushed again to the end of the button's part (${r(begin, 2)} s), the hand to the ${nm} and turning it to ${stop.open.workedBefore} s, then the grip opened: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the ${nm}'s pointer still at ${r(stop.open.angleAfter)} degrees (worked out: ${r(angleOf(left.at))}${left.sum === 'R405' ? `; by the sum before R405: ${r(angleOf(left.beforeR405))}` : ''}); `
        + `the finger pushed into the button again, its part done: ${r(stop.done.workedAfter - stop.open.workedAfter, 2)} s more worked in 1 s; `
        + `the ${nm} taken once more and turned on: the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(S - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked; a part that is done stays done, and the next one is lit${leftSays(p0.real, p0.parts.length)}`);
    },

    moves: async ({ code, spec, mapJob, rec, name, s }) => {
      const stop = {}, S = mapJob.secs, p0 = s.fix.pieces[code], n = p0.parts.length, firstSecs = p0.parts[0].to * S, nm = (i) => spec.parts?.[i]?.name ?? spec.kind, goes = !!p0.parts[0].back;      // goes: the first thing goes back by itself when the hand lets go (J2, the room's handset)
      const now = async () => (await state()).fix.pieces[code], live = (p) => p.parts[Math.max(0, p.turn)], grab = (p, t) => (t.kind === 'knob' ? outFrom(p, t.at, 0.03) : t.handle);
      // (a) the first thing taken and moved for a while, then the grip opens
      await fx('touch', code);
      let part = await work({ code, most: 600, upTo: Math.min(1, Math.round(firstSecs * 3) / 4) });
      await fx('release', code, live(part.st.fix.pieces[code]).kind);
      let was = await faultNow(code), rest = await wait(2);
      stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, local: rest.st.fix.pieces[code].parts[0].local, held: rest.st.fix.pieces[code].parts[0].held };
      // (b) taken again, and at once the hand is 0.4 m under the handle with the grip still closed
      await fx('touch', code);
      let pn = await now(), h = grab(pn, live(pn));
      await fx('put', 'grip', h[0], h[1] - 0.4, h[2]); await after(2);
      was = await faultNow(code); rest = await wait(2);
      stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.4, grip: rest.st.wish.grab, use: rest.st.intent?.use, held: live(rest.st.fix.pieces[code]).held };
      await button('left', 'squeeze', 0); await after(1);
      // (c) taken again, and the hand kept still with the grip closed
      was = await faultNow(code);
      await fx('touch', code);
      part = await work({ code, follow: false, most: 180 });
      const still = await faultNow(code);
      rest = await wait(1);
      stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: (await faultNow(code)).worked, use: rest.st.intent?.use };
      await button('left', 'squeeze', 0); await after(1);
      // (d) taken once more and moved to the end, each thing that is left in its turn
      was = await faultNow(code);
      await fx('touch', code); let tAgain = await touched();
      // --late (a proof of the tool, not of the game): the hand lets go and takes the thing again until one of the rules'
      // counts falls in the picture of the touch itself, before the work begins (see xrfixdo, work)
      if (a.late) for (let k = 0; k < 120 && (await faultNow(code)).worked === was.worked; k++) { await fx('release', code, live(await now()).kind); await after(k % 7); await fx('touch', code); tAgain = await touched(); }
      stop.forced = a.late ? (await faultNow(code)).worked - was.worked : null;
      part = await work({ code, most: (S + 20) * 60 });
      await fx('release', code, p0.parts[n - 1].kind);
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAgain : null, went: part.took.length, late: part.late };      // late: the count ended a part in the picture between the touch and the work (xrfixdo, work)
      // where the rules' count leaves the first thing: worked out from the count, the fault's seconds and the room's shares alone (R405; the sum before it kept beside).
      // A thing that goes back by itself is at its start, as before, and no sum is asked
      const left = goes ? null : leftOf(stop.open.workedBefore, S, p0.real, 0, p0.parts[0].to, n, 0);
      if (left) stop.open.left = { ...left, unit: 'share of its way', expected: left.at, expectedB: left.B, expectedBeforeR405: left.beforeR405 };
      rec.stop = stop;
      const ok = stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && stop.open.held === false && Math.abs(stop.open.local - (goes ? 0 : left.at)) < 1e-6
        && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === false && stop.away.grip === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.use === false
        && stop.end.fixed && stop.end.seconds <= S - stop.end.workedBefore + 0.5 + 0.5 * stop.end.went;
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the grip opened after ${stop.open.workedBefore} s of work: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the ${nm(0)} ${goes ? 'back' : 'still'} at ${r(stop.open.local * 100)} % of its way${goes ? ' (it goes back by itself, the night\'s doing)' : ` (worked out: ${r(left.at * 100)} %${left.sum === 'R405' ? `; by the sum before R405: ${r(left.beforeR405 * 100)} %` : ''})`}; `
        + `taken again, then the hand ${stop.away.by} m under the handle with the grip still closed: ${stop.away.workedBefore} s worked then, ${stop.away.workedAfter} s ${stop.away.waited} s later; `
        + `taken again and the hand kept still, grip closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s, ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
        + `taken once more and moved on: the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(S - stop.end.workedBefore, 2)} s; the hand went on to another thing ${stop.end.went} time${stop.end.went === 1 ? '' : 's'}${stop.end.late ? '; a count of the rules ended a part in the picture between the touch and the work, and the hand let that part go for the next' : ''})` : 'NOT fixed'}`,
        goes ? 'the rules keep the seconds already worked; a thing that goes back by itself is taken at its start again and brought to where the count is; a hand that does not move is left behind' : `the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind${leftSays(p0.real, n)}`);
    },
    handset: async ({ code, mapJob, rec, name, s }) => {
      const stop = {}, S = mapJob.secs, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      const now = async () => (await state()).fix.pieces[code];
      // (a) taken from its hook and not lifted: the hand stays at the hook, grip closed
      let was = await faultNow(code);
      await fx('touch', code);
      let part = await work({ code, follow: false, most: 120 });
      stop.kept = { workedBefore: was.worked, workedAfter2s: (await faultNow(code)).worked, use: part.st.intent?.use, held: part.st.fix.pieces[code].held };
      // (b) from there to the ear, and held there to 2 s of work; then the grip opens
      part = await work({ code, most: (S + 20) * 60, upTo: 2 });
      const stageWas = part.st.fix.pieces[code].stage, carriedTo = part.carried;
      await fx('release', code, 'handset');
      was = await faultNow(code); let rest = await wait(2);
      stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, use: rest.st.intent?.use, stage: stageWas, carried: carriedTo, fromHook: far(rest.st.fix.pieces[code].at, rest.st.fix.pieces[code].home), held: rest.st.fix.pieces[code].held };
      // (c) taken again from the hook, to the ear, on to 2.5 s; then the hand 0.5 m under the ear with the grip still closed
      await fx('touch', code);
      part = await work({ code, most: (S + 20) * 60, upTo: 2.5 });
      let pn = await now(), ear = await xr(([c]) => { const st = window.__gameXR.state(), p = st.fix.pieces[c]; return window.__fx.earOf(p, p); }, [code]);
      await fx('put', 'grip', ear[0], ear[1] - 0.5, ear[2]); await after(2);
      was = await faultNow(code); rest = await wait(2);
      stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.5, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held, toEar: rest.st.fix.pieces[code].toEar };
      // (d) back to the ear and on to 3 s, where the listening is done; then the hand stays at the ear and does not hang up
      part = await work({ code, most: (S + 20) * 60, upTo: 3 });
      was = await faultNow(code);
      part = await work({ code, follow: false, most: 180 });
      const still = await faultNow(code);
      rest = await wait(1);
      stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: (await faultNow(code)).worked, use: rest.st.intent?.use, stage: rest.st.fix.pieces[code].stage };
      // (e) and it is hung up
      was = await faultNow(code); const tAgain = await nightT();
      part = await work({ code, most: (S + 20) * 60 });
      await fx('release', code, 'handset');
      const fin = await faultNow(code); pn = await now();
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAgain : null };
      rec.stop = stop;
      const ok = stop.kept.workedAfter2s - stop.kept.workedBefore <= 0.5 + 1e-9 && stop.kept.use === false && stop.kept.held === true
        && stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && stop.open.held === false && stop.open.stage === 'listen' && stop.open.fromHook < 1e-6
        && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.5 + 1e-9 && stop.still.use === false && stop.still.stage === 'back'
        && stop.end.fixed && stop.end.seconds <= S - stop.end.workedBefore + 0.5;
      say(ok, `${name}: the fix stops when the hand lets go, or does not do what the count is at`,
        `taken from its hook and kept there, grip closed: ${r(stop.kept.workedAfter2s - stop.kept.workedBefore, 2)} s worked in 2 s; `
        + `then to the ear and held there to ${stop.open.workedBefore} s of work, and the grip opened: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the handset back on its hook (it had been ${cm(stop.open.carried)} cm from it); `
        + `taken again, to the ear, to ${stop.away.workedBefore} s, then the hand ${stop.away.by} m under the ear with the grip still closed (${cm(stop.away.toEar ?? 0)} cm from the head): ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
        + `back at the ear to ${stop.still.workedBefore} s, where the listening is done, and kept at the ear: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s, ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
        + `then hung up: the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(S - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        'the rules keep the seconds already worked; a handset let go is back on its hook at once');
    },
  };

  // one night, one line for each fault of the table
  const round = async (KIND, what, nightNo) => {
    for (const code of CODES) {
      const spec = XR.fix.jobs[code], mapJob = MAP.jobs.find((j) => j.code === code), rec = out.jobs[code] ??= { code, kind: spec.kind, fix: mapJob.fix, secs: mapJob.secs };
      const name = `${code} (${mapJob.room}, "${mapJob.fix}")`, line = `${name}: ${what}`;
      try {
        const f0 = await faultNow(code);
        if (!f0 || f0.fixedAt >= 0) { say(false, line, `the fault did not break in night ${nightNo}`); continue; }
        const { f, s } = await standAt(code);
        if (!s || s.game.focus?.kind !== 'job' || !s.game.prompt.includes(saysOf(mapJob))) { say(false, line, `the game does not take it as the thing in front from its own standing point (prompt: "${s?.game.prompt ?? ''}")`); continue; }
        if (nightNo === 1) { rec.stood = [r(s.game.x), r(s.game.z)]; rec.prompt = s.game.prompt; rec.board = s.words.promptLines.join(' '); }
        out.setting = (await state()).tier ?? null;      // the Play setting the headset's picture is drawn with
        tell(`${code}: night ${nightNo}, stood at ${[r(s.game.x), r(s.game.z)]}`);
        // (J2) a handset's row whose handset is the room's own, posed by the night (`adopted`): one thing the grip takes and moves
        const kind = spec.kind === 'handset' && s.fix.pieces[code].adopted ? 'moves' : spec.kind;
        const got = await KIND[kind]({ code, spec, mapJob, rec, name, f, s });
        tell(`${code}: night ${nightNo} done${got != null ? `, took ${got}` : ''} (the night at ${r(await nightT(), 1)} s)`);
      } catch (e) { say(false, line, `the tool stopped at it: ${String(e?.message ?? e).split('\n')[0]}`); }
    }
  };

  // ================= night 1 =================
  if (TWO_ALONE) {
    if (!(await startNight(36000))) stoppedAt = 'the night did not start on the trigger';
    else { T = await xr(() => window.__game.things()); await round(TWO, 'the fix stops when the hand lets go', 2); }
  } else if (!(await startNight(NIGHT))) stoppedAt = 'the first night did not start on the trigger';
  else {
    T = await xr(() => window.__game.things());
    await round(ONE, 'the hand does the fix, and the rules have it fixed', 1);
    out.night1 = { length: NIGHT, endedAt: await nightT() };
    // ---- the night runs out, the title comes back ----
    await holdAt(60);
    await until((s) => s.phase !== 'night', (NIGHT + 30) * 60, 1);
    const title = await until((s) => s.phase === 'title' && s.words.screen === 'title', 3600, 1);
    tell(`night 1 over, the game at: ${title.phase}`);
    if (title.phase !== 'title') stoppedAt = `the first night did not come to 6 AM and back to the title (the game is at: ${title.phase})`;
    // ================= night 2 =================
    else if (ONE_NIGHT) tell('the first night alone was asked for');
    else if (!(await startNight(36000))) stoppedAt = 'the second night did not start on the trigger';
    else await round(TWO, 'the fix stops when the hand lets go', 2);
  }
  out.endedAt = (await state()).phase;
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

for (const [code, rec] of Object.entries(out.jobs)) {
  if (rec.down?.handle) measure(`${code}: the lever's handle when the fault is broken is at ${rec.down.handle.join(', ')} (map x, m over the floor, map y), ${r(rec.down.handle[1], 2)} m up; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.down?.face) measure(`${code}: the middle of the face of the ${rec.down.buttons > 1 ? 'first button' : 'button'} is at ${rec.down.face.join(', ')} (map x, m over the floor, map y), ${r(rec.down.face[1], 2)} m up; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.down?.knob) measure(`${code}: the middle of the ${XR.fix.jobs[code].name ?? XR.fix.jobs[code].parts?.find((q) => q.kind === 'knob')?.name ?? 'knob'} is at ${rec.down.knob.join(', ')} (map x, m over the floor, map y), ${r(rec.down.knob[1], 2)} m up; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.down?.centre) measure(`${code}: the wheel's hub is at ${rec.down.centre.join(', ')} (map x, m over the floor, map y), ${r(rec.down.centre[1], 2)} m up, its rim ${r(rec.down.r, 2)} m from it; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (typeof rec.down?.parts?.[0] === 'object') measure(`${code}: ${rec.down.parts.map((t, i) => `the ${XR.fix.jobs[code].parts ? XR.fix.jobs[code].parts[i].name ?? t.kind : XR.fix.jobs[code].kind} is taken at ${t.at.join(', ')}`).join('; ')} (map x, m over the floor, map y) when the fault is broken; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.down?.home) measure(`${code}: the handset hangs at ${rec.down.home.join(', ')} (map x, m over the floor, map y), ${r(rec.down.home[1], 2)} m up; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.picture) measure(`${code}: picture ${rec.picture.file}, both eyes side by side, the piece at ${r(rec.picture.share * 100)} % of its way, ${rec.picture.worked} s worked`);
}
measure(`the numbers of the hand (src/xr/numbers.js, fix): grip ${XR.fix.grip} m, hold ${XR.fix.hold} m, slack ${XR.fix.slack} m; press ${XR.fix.press} m, in ${XR.fix.in} m, through ${XR.fix.through} m, travel ${XR.fix.travel} m; behind ${XR.fix.behind} degrees, rim ${XR.fix.rim} m, ear ${XR.fix.ear} m; the headset's own word for the trigger's hold on every other fault stays "${WORDS.hold}"`);
if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrfix.json'), JSON.stringify(out, null, 1));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed${ONE_NIGHT ? ', the first night alone' : TWO_ALONE ? ', line 2 of each fault alone' : ''}${ONLY ? `, of the table only ${CODES.join(', ')}` : ''}${a.tier ? `, the page opened on the setting ${a.tier}, the headset drawn with the setting ${out.setting ?? '?'}` : ''} (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
if (OVER) console.log('HANDS    the flashlight was in the LEFT hand (?xrlight=left): in every line above "the left hand" was the RIGHT controller and "the right hand" the LEFT controller');
console.log(`XRFIX ${ONE_NIGHT ? 'LINES 1 ' : TWO_ALONE ? 'LINES 2 ' : ''}${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
