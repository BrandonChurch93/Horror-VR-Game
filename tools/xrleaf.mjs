// node tools/xrleaf.mjs
// A leaf of a fire door pushed by a hand, on the emulated Meta Quest 3 (iwer), end to end (R305; the lead's mails 249 and 332
// of Dec 14: "a hand pushes a leaf as a walker does, and no more... You give the night the places of the two hands each step").
//
// The rule is the night's and is not touched (src/game/things.js, config/rules.json `stage.leaf`): while the fire panel fault
// (J10) lasts, a walker within `near` of the plane of a shut pair and no further beside its opening than `beside` swings the
// leaves `pushed` degrees away in `open` seconds, and they shut in `shut` seconds when nobody is there. The night counts the
// two hands of a source that tells where they are as two more walkers. What is measured here is the VR side of that: that the
// places src/xr/input.js gives the night each step (`hand`, the hand that uses; `beam.from`, the hand of the flashlight) are
// where the emulated controllers are held, and that the leaves then do what the rule says, in the time it says.
//
// One night of the game's own, every fault told to break in the first seconds (as tools/xrfix.mjs does), no creature awake.
// The body stands still in the corridor, `--off` m from the plane (further than `near`: the body itself pushes nothing), and
// the emulated controllers are moved. The night is held and given out one step with each picture, and the leaves are read
// after every one (the game's own test state, window.__game.things().leaves).
//   PASS or FAIL lines, then MEASURE lines (no bar), the count, and XRLEAF PASS (exit 0) or XRLEAF FAIL (exit 1).
//   The whole result goes to out/work/xrleaf.json (a folder git leaves alone).
// What this cannot know: how the swing looks or feels to a player with a real arm. UNKNOWN until Brandon plays on the Quest 3.
//   --door D5                   the door (D1 to D5, D10 to D12)
//   --off 1.4                   how far from the plane the body stands, m (more than stage.leaf.near)
//   --width 640 --height 320    the emulator's window (each eye half of it); 1600 by 800 for a picture to send
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot out/work/leaf/x.jpg  also writes one picture, both eyes side by side, with the hand that uses held out and the leaves pushed
//   --light left                the flashlight in the LEFT hand for the visit (?xrlight=left): the right controller is then the
//                               hand that uses. The lines keep their words; the last line says which way round it was
//   --dist [folder]             draws from the built game (dist/, or the folder given) instead of the source
//   --tell                      says on the way what was done (to stderr)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 640, height: 320, seed: 1, head: 1.7, door: 'D5', off: 1.4 });
const OVER = a.light === 'left', ctl = (hand) => (OVER ? (hand === 'left' ? 'right' : 'left') : hand);
const HEAD = +a.head, SEED = +a.seed >>> 0, OFF = +a.off, size = { width: +a.width, height: +a.height };
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const LF = RULES.stage.leaf, door = MAP.doors.find((d) => d.code === a.door && Object.hasOwn(LF.stands, d.code));
if (!door) throw new Error(`--door is one of ${Object.keys(LF.stands).join(', ')}`);
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
if (!(OFF > LF.near + 0.2 && OFF < 2.5)) throw new Error(`--off wants metres, more than ${LF.near + 0.2} (stage.leaf.near and 0.2 m)`);
const SIDE = door.a === 'corridor' ? 1 : -1;                 // the corridor's side of the plane: map y greater (+1) or less (-1)
const HALF = door.w / 2, STEP = 1 / 60;                       // s: one step of the game's body (60 a second)
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);              // every fault breaks, one a second from 2 s on (tools/xrfix.mjs)
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, head: HEAD, door: door.code, off: OFF, leaf: Object.fromEntries(Object.entries(LF).filter(([k]) => k !== '_note' && k !== 'stands')), rows: [] };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;

const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4188 } });
  return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((res) => setTimeout(res, 1500))]) }; };
const site = typeof a.dist === 'string' && a.dist ? await serveFrom(a.dist) : await serve({ dist: !!a.dist });
const browser = await launch();
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
    return page;
  },
};
let errors = [], stoppedAt = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED, ...(OVER ? { xrlight: 'left' } : {}) }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const headTo = (x, y, z) => xr(([x, y, z]) => { const d = window.__headset; d.position.set(x, y, z); d.quaternion.set(0, 0, 0, 1); }, [x, y, z]);
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [ctl(hand), id, v]);
  const fx = (name, ...list) => xr(([n, l]) => window.__fx[n](...l), [name, list]);

  await installHand(page, HEAD, OVER);      // window.__fx: the emulated hands (tools/xrfixdo.mjs); here only its `put`, `stand` and `aim`

  // ---- into the headset, into a night with every fault broken ----
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  await xr(([times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = 3600; }, [JOB_TIMES]);
  await headTo(0, HEAD, 0);
  await holdAt(10);
  await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 1);
  await button('right', 'trigger', 1); const begun = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
  await after(2);
  if (begun.phase !== 'night') throw new Error('the night did not start on the trigger');
  await holdAt(60);
  let fire = false;
  for (let k = 0; k < 40 && !fire; k++) { fire = await xr(() => { const n = window.__game.night(); return n.effects?.fireDoors === true && n.faults.some((q) => q.code === 'J10' && q.fixedAt < 0); }); if (!fire) await after(1); }
  if (!fire) throw new Error('the fire panel fault (J10) did not break');
  tell('the night is on, J10 is broken');

  // ---- the page's part: the leaves read after every step; a hand put so that the place the NIGHT is given is the place wanted ----
  await xr(([code]) => {
    const X = window.__gameXR, F = window.__fx, off = { grip: [0, 0, 0], right: [0, 0, 0] };
    const leaf = () => window.__game.things().leaves.find((q) => q.code === code);
    // what the night was given at its last step: the hand that uses (`hand`), the hand of the flashlight (`beam.from`)
    const given = (which, st) => (which === 'right' ? st.intent?.beam?.from : st.intent?.hand) ?? null;
    const put = (which, p) => F.put(which, p[0] - off[which][0], p[1] - off[which][1], p[2] - off[which][2]);
    const heard = []; window.__game.onSounds((list) => { for (const e of list) heard.push(e.what); });
    window.__lf = {
      leaf, heard,
      // a hand held at a point: put, the night's own place for it read back, put right (the controller's place is not the grip's)
      hold: async (which, p) => {
        let g = null;
        for (let k = 0; k < 5; k++) { put(which, p); g = given(which, await X.after(1)); if (!g) return null; const e = g.map((v, i) => v - p[i]); if (Math.hypot(...e) < 5e-4) break; off[which] = off[which].map((v, i) => v + e[i]); }
        return g;
      },
      // the hands are put (no step yet), then `most` steps one at a time: the leaves after each, and what the night was given at the last
      act: async (puts, most) => {
        const d0 = leaf(), rows = []; let st = X.state(); const step0 = st.step;
        for (const [which, p] of puts) put(which, p);
        for (let k = 0; k < most && st.phase === 'night'; k++) { st = await X.after(1); const d = leaf(); rows.push([st.step - step0, d.degrees[0], d.degrees[1], d.push]); }
        return { before: [d0.degrees[0], d0.degrees[1], d0.push], rows, hand: given('grip', st), from: given('right', st), view: st.view, phase: st.phase, shown: [st.hands.leftShown, st.hands.rightShown] };
      },
    };
  }, [door.code]);
  const lf = (name, ...list) => xr(([n, l]) => window.__lf[n](...l), [name, list]);

  // The plane is the game's own: the line the shut leaves lie in as they were hung (things.js: the hinge line, proud of the
  // wall's face), not the map's line of the wall. Every "from the plane" below is from it.
  const hung = await lf('leaf');
  if (!hung?.shown || !Number.isFinite(hung.z)) throw new Error(`the page does not show the leaves of ${door.code}`);
  const PLANE = hung.z, MID = hung.x;
  out.plane = { z: PLANE, x: MID, hinges: hung.hinges, wall: door.y };

  // ---- the body stood in the corridor, OFF m from the plane, looking at the door ----
  let stood = null;
  for (const dx of [0, -0.3, 0.3]) { const s = await fx('stand', MID + dx, PLANE + SIDE * OFF, SIDE > 0 ? 0 : 180, 0); if (s) { stood = [MID + dx, PLANE + SIDE * OFF]; break; } }
  if (!stood) throw new Error(`the body could not be stood ${OFF} m from ${door.code}`);
  await holdAt(1);
  // places of the hands on the map [x, m over the floor, y]: `away` m from the plane, `aside` m from the middle of the opening
  // (the hand that uses on the left of one who looks at the door, the other on the right)
  const at = (which, away, aside = 0.2, up = 1.25) => [MID + (which === 'grip' ? -1 : 1) * SIDE * aside, up, PLANE + SIDE * away];
  const BACK = OFF - 0.1, OUT = LF.near - 0.15;
  const gl = await lf('hold', 'grip', at('grip', BACK)), gr = await lf('hold', 'right', at('right', BACK));
  if (!gl || !gr) throw new Error('the night was not given the place of a hand (intent.hand, intent.beam.from)');
  // the leaves are let come to rest (the body was just stood here)
  await lf('act', [], 90);
  const off = (p) => (p ? r(Math.abs(p[2] - PLANE), 3) : null), besideOf = (p) => (p ? r(Math.abs(p[0] - MID), 3) : null);
  const stays = (q, deg) => q.rows.every((w) => w[1] === deg && w[2] === deg);
  const first = (q, good) => q.rows.find(good)?.[0] ?? null;
  const TO = -SIDE * LF.pushed;                               // the far side of one who stands in the corridor
  const eyeOff = (q) => (q.view ? r(Math.abs(q.view.z - PLANE), 3) : null);
  const head = () => xr(() => window.__gameXR.state().head);
  const keep = (name, q, more = {}) => { out.rows.push({ row: name, before: q.before, after: q.rows.at(-1)?.slice(1), handOff: off(q.hand), handBeside: besideOf(q.hand), fromOff: off(q.from), fromBeside: besideOf(q.from), eyeOff: eyeOff(q), ...more }); };

  // 1. both hands held back: nothing
  const rest = await lf('act', [['grip', at('grip', BACK)], ['right', at('right', BACK)]], 45);
  keep('both hands held back', rest);
  say(rest.before[0] === 0 && rest.before[1] === 0 && stays(rest, 0) && rest.rows.every((w) => w[3] === 0) && eyeOff(rest) > LF.near && off(rest.hand) > LF.near && off(rest.from) > LF.near && rest.shown.every(Boolean),
    `${door.code}, the fire panel fault on, the body ${OFF} m from the plane and both hands held back: the pair stays shut`,
    `leaves ${rest.rows.at(-1).slice(1, 3).join(' and ')} degrees through ${rest.rows.length} steps; the eye ${eyeOff(rest)} m from the plane, the hand that uses ${off(rest.hand)} m, the hand of the flashlight ${off(rest.from)} m (the rule's near: ${LF.near} m)`);

  // 2 to 5. each hand alone held out to the leaves, and drawn back
  const outAndBack = async (which, name) => {
    const other = which === 'grip' ? 'right' : 'grip';
    const o = await lf('act', [[which, at(which, OUT)], [other, at(other, BACK)]], 45);
    const g = which === 'grip' ? o.hand : o.from, far = which === 'grip' ? o.from : o.hand;
    const moved = first(o, (w) => w[1] !== 0 || w[2] !== 0), full = first(o, (w) => w[1] === TO && w[2] === TO), h = await head();
    const reach = g && h ? r(Math.hypot(g[0] - h.x, g[1] - h.y, g[2] - h.z), 2) : null;
    keep(`${name} held out`, o, { movedAfterSteps: moved, fullAfterSteps: full, reach });
    say(full !== null && full * STEP <= LF.open + 0.05 + 1e-9 && o.rows.at(-1)[1] === TO && o.rows.at(-1)[2] === TO && o.rows.at(-1)[3] === -SIDE && off(g) <= LF.near && off(far) > LF.near && eyeOff(o) > LF.near,
      `${name} alone held out to the shut pair swings both leaves ${LF.pushed} degrees away from the player, in the rule's time`,
      `the night was given the hand ${off(g)} m from the plane and ${besideOf(g)} m beside the middle of the opening (the other hand ${off(far)} m, the eye ${eyeOff(o)} m; near ${LF.near} m); the leaves first moved ${moved === null ? 'never' : `${moved} step${moved === 1 ? '' : 's'}`} after the hand was put there and stood at ${o.rows.at(-1).slice(1, 3).join(' and ')} degrees ${full === null ? 'never' : `${r(full * STEP, 3)} s`} after it (the rule's open: ${LF.open} s; the bar: ${LF.open} s and 0.05 s); push ${o.rows.at(-1)[3]}; the hand ${reach} m from the head`);
    const b = await lf('act', [[which, at(which, BACK)], [other, at(other, BACK)]], 60);
    const gb = which === 'grip' ? b.hand : b.from;
    const began = first(b, (w) => w[1] !== TO || w[2] !== TO), shut = first(b, (w) => w[1] === 0 && w[2] === 0);
    keep(`${name} drawn back`, b, { movedAfterSteps: began, shutAfterSteps: shut });
    say(shut !== null && shut * STEP <= LF.shut + 0.05 + 1e-9 && b.rows.at(-1)[3] === 0 && stays({ rows: b.rows.filter((w) => w[0] >= shut) }, 0) && off(gb) > LF.near,
      `${name} drawn back: the pair shuts again, in the rule's time`,
      `the night was given the hand ${off(gb)} m from the plane; the leaves began to shut ${began === null ? 'never' : `${began} step${began === 1 ? '' : 's'}`} after the hand was drawn back and were shut ${shut === null ? 'never' : `${r(shut * STEP, 3)} s`} after it (the rule's shut: ${LF.shut} s; the bar: ${LF.shut} s and 0.05 s)`);
  };
  await outAndBack('grip', 'the hand that uses (the left)');
  tell('the hand that uses is done');
  await outAndBack('right', 'the hand of the flashlight (the right)');
  tell('the hand of the flashlight is done');

  // 6. and no more: a hand as near the plane but beside the opening pushes nothing; nor does a hand just short of `near`
  const ASIDE = HALF + LF.beside + 0.15;
  const side = await lf('act', [['grip', at('grip', OUT, ASIDE)], ['right', at('right', BACK)]], 45);
  keep('the hand that uses held out beside the opening', side);
  say(stays(side, 0) && side.rows.every((w) => w[3] === 0) && off(side.hand) <= LF.near && besideOf(side.hand) > HALF + LF.beside,
    'a hand held as near the plane but beside the opening pushes nothing',
    `the night was given the hand ${off(side.hand)} m from the plane and ${besideOf(side.hand)} m beside the middle of the opening (half the opening ${HALF} m and the rule's beside ${LF.beside} m: ${r(HALF + LF.beside, 2)} m); leaves ${side.rows.at(-1).slice(1, 3).join(' and ')} degrees through ${side.rows.length} steps`);
  const short = await lf('act', [['grip', at('grip', LF.near + 0.1)], ['right', at('right', BACK)]], 45);
  keep('the hand that uses held just short of near', short);
  say(stays(short, 0) && short.rows.every((w) => w[3] === 0) && off(short.hand) > LF.near && off(short.hand) < LF.near + 0.15,
    'a hand held in the opening\'s width but just further from the plane than the rule\'s near pushes nothing',
    `the night was given the hand ${off(short.hand)} m from the plane and ${besideOf(short.hand)} m beside the middle (near ${LF.near} m); leaves ${short.rows.at(-1).slice(1, 3).join(' and ')} degrees through ${short.rows.length} steps`);

  // 7. the body did not move, and a hand made no sound of a door
  const end = await state(), heard = await xr(() => window.__lf.heard.filter((w) => /door/.test(w)));
  const went = Math.hypot(end.game.x - stood[0], end.game.z - stood[1]);
  say(went < 0.02 && heard.length === 0 && end.phase === 'night', 'through all of it the body stood where it was stood, and no sound of a door was made for a hand',
    `the body ${r(went * 100, 1)} cm from where it was stood (${stood.map((v) => r(v, 2)).join(', ')}); sounds of a door: ${heard.length ? heard.join(', ') : 'none'}`);

  // ---- a picture: the hand that uses held out, the leaves pushed, the flashlight on the door ----
  if (a.shot) {
    await lf('act', [['grip', at('grip', OUT, 0.2, 1.35)], ['right', at('right', BACK)]], 30);
    await fx('aim', MID, 1.3, PLANE - SIDE * 0.5); await after(6);
    const type = /\.png$/i.test(String(a.shot)) ? 'image/png' : 'image/jpeg';
    const got = await xr(([t]) => window.__gameXR.picture(t, 0.88), [type]); await after(1);
    const file = path.resolve(ROOT, String(a.shot)), d = await lf('leaf');
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(got.url.split(',')[1], 'base64'));
    out.picture = { file: path.relative(ROOT, file), degrees: d.degrees, torch: got.state.game.torch };
  }
  out.endedAt = (await state()).phase;
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

if (out.picture) measure(`picture ${out.picture.file}, both eyes side by side: ${door.code} with the hand that uses held out, the leaves at ${out.picture.degrees.join(' and ')} degrees, the flashlight ${out.picture.torch ? 'on' : 'off'}`);
measure(`the rule (config/rules.json, stage.leaf; the night's, not touched): pushed ${LF.pushed} degrees, near ${LF.near} m, beside ${LF.beside} m, open ${LF.open} s, shut ${LF.shut} s; ${door.code} at ${door.x}, ${door.y}, ${door.w} m wide${out.plane ? `, the plane of its shut leaves as hung at map y ${r(out.plane.z, 3)} (${r(Math.abs(out.plane.z - door.y) * 100, 1)} cm from the wall's line)` : ''}; the head at ${HEAD} m; one step of the game with each picture`);
if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrleaf.json'), JSON.stringify(out, null, 1));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
if (OVER) console.log('HANDS    the flashlight was in the LEFT hand (?xrlight=left): "the hand that uses (the left)" was the RIGHT controller and "the hand of the flashlight (the right)" the LEFT controller');
console.log(`XRLEAF ${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
