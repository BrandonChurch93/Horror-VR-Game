// node tools/xrfix.mjs        (npm run xrfix once the lead has put the script into package.json, R304)
// A fix done by the hand itself, on the emulated Meta Quest 3 (iwer), end to end, for every fault of the table `fix.jobs` in
// src/xr/numbers.js (src/xr/fix.js; the lead's mails 248 and 249 of Dec 14). A lever is gripped and lifted (J1); a button is
// pushed in with the first finger and held, several in turn (J5, J10, J11, J6).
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
//   --tell                      says on the way what was done (to stderr)
//   --dist                      draws from dist/ (after npm run build) and not from the dev server; --dist <folder>: from that folder
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 640, height: 320, seed: 1, per: 3, head: 1.7 });
const HEAD = +a.head, PER = Math.min(60, Math.max(1, Math.round(+a.per) || 3)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;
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
    return page;
  },
};
let errors = [], stoppedAt = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED }, size);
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
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [hand, id, v]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));

  await installHand(page, HEAD);            // window.__fx: the emulated left hand (tools/xrfixdo.mjs)

  // ---- into the headset ----
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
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
  const inFrom = (p, b, depth, aside = 0) => [b.face[0] - p.out[0] * depth + p.out[1] * aside, b.face[1], b.face[2] - p.out[1] * depth - p.out[0] * aside];
  // the point of a piece that the head tips to and the flashlight is pointed at
  const mark = (code, p) => (p.kind === 'lever' ? [p.handle[0], XR.fix.jobs[code].height, p.handle[2]] : litOf(p).face);
  // stood at the fault as the map stands a body there, looking at its point on the wall, the head tipped toward the piece
  const standAt = async (code) => {
    const f = T.faults.find((q) => q.code === code), spec = XR.fix.jobs[code];
    const pitch = degOf(Math.atan2(spec.height - HEAD, Math.max(0.2, Math.hypot(f.node[0] - f.x, f.node[1] - f.z) - spec.off))) * 0.65;
    const s = await fx('stand', f.node[0], f.node[1], lookAt(f.node[0], f.node[1], f.x, f.z), pitch);
    if (!s) return { f, s };
    await fx('light', ...mark(code, s.fix.pieces[code]));
    return { f, s: await after(2) };
  };
  const keep = (code, rec, shot) => {
    if (!shot?.url) return;
    const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${code}$1`));
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(shot.url.split(',')[1], 'base64'));
    rec.picture = { file: path.relative(ROOT, file), share: shot.share, worked: shot.worked };
  };

  // ================= line 1: from the first touch to fixed =================
  const ONE = {
    lever: async ({ code, spec, mapJob, rec, name, f, s }) => {
      const p0 = s.fix.pieces[code];
      rec.down = { share: p0.share, handle: p0.handle.map(r3), broken: p0.broken, shown: s.fix.shown };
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
      const tGrip = await nightT();
      await button('left', 'squeeze', 1);
      const w = await work({ code, lead: 0.02, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: TYPE });
      await button('left', 'squeeze', 0); const end = await after(2);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
      rec.lift = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, farMost: w.farMost, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), shareAtEnd: end.fix.pieces[code].share, holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6);
      rec.up = { share: up.st.fix.pieces[code].share, broken: up.st.fix.pieces[code].broken };
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= mapJob.secs + 0.5 && rec.trigger.worked === 0 && rec.closedAway.worked === 0 && !rec.closedAway.held && rec.lift.moved < 1e-6
        && rec.prompt.includes(mapJob.fix) && rec.prompt.startsWith(`${p0.hold}: `) && rec.lift.holding < 0;
      say(ok, `${name}: the left hand grips the lever and lifts it, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the grip to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second); the hand's grip ${cm(rec.far0)} cm from the handle when it closed, never more than ${cm(w.farMost)} cm from it while it lifted; `
        + `before the grip, the left trigger held 1 s with the hand at the handle: ${rec.trigger.worked} s worked; a grip closed 0.3 m away and brought to the handle closed: ${rec.closedAway.worked} s worked; the body moved ${r(rec.lift.moved * 1000, 2)} mm; the lever was drawn at ${r(rec.down.share * 100)} % of its way up when broken and at ${r(rec.up.share * 100)} % after the fix; the game's prompt, shown on the board: "${rec.prompt}"`,
        `the lever's handle goes ${r(spec.arm * (Math.sin((spec.to * Math.PI) / 180) - Math.sin((spec.from * Math.PI) / 180)), 2)} m up; emulated hand, ${PER} steps of the game a picture`);
      return took;
    },
    buttons: async ({ code, spec, mapJob, rec, name, s }) => {
      const n = spec.list.length, p0 = s.fix.pieces[code], b0 = litOf(p0), aside = spec.list[Math.max(0, p0.turn)].side >= 0 ? 0.1 : -0.1;
      rec.down = { turn: p0.turn, face: b0.face.map(r3), push: b0.push, broken: p0.broken, shown: s.fix.shown, buttons: n };
      // the finger 2 cm in front of the lit button: nothing. Then the trigger held there for a second: nothing (it was the fix before)
      let q = await fx('hand', 'tip', ...inFrom(p0, b0, -0.02));
      rec.tipAt = q.fix.hand?.tip.map(r3);
      await button('left', 'trigger', 1); const tr = await wait(1); await button('left', 'trigger', 0); await after(1);
      rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null, depth: litOf(tr.st.fix.pieces[code]).depth };
      // the finger pushed 1 cm in, 10 cm beside the middle of the button: it presses nothing
      await fx('put', 'tip', ...inFrom(p0, b0, 0.01, aside));
      const beside = await wait(0.5);
      rec.beside = { worked: (await faultNow(code)).worked, use: beside.st.intent?.use ?? null, side: litOf(beside.st.fix.pieces[code]).side, pressed: beside.st.fix.pieces[code].pressed };
      // more than one button: the finger pushed into one that is not lit (the last): it goes in, and counts nothing
      if (n > 1) {
        await fx('put', 'tip', ...inFrom(p0, p0.buttons[n - 1], 0.01));
        const other = await wait(0.5), po = other.st.fix.pieces[code];
        rec.notLit = { worked: (await faultNow(code)).worked, use: other.st.intent?.use ?? null, pressed: po.pressed, lit: po.turn, push: po.buttons[n - 1].push };
      }
      await fx('put', 'tip', ...inFrom(p0, b0, -0.05)); await after(1);
      // the finger pushes the lit button in and holds it, each in its turn, until the rules have it fixed
      const tPress = await nightT();
      const w = await work({ code, depth: 0.01, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: TYPE });
      await fx('put', 'tip', ...inFrom(p0, b0, -0.1)); const end = await after(2);
      const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tPress : null;
      rec.press = { pressAt: tPress, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, lits: w.lits, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), holding: end.game.holding };
      keep(code, rec, w.shot);
      const up = await wait(0.6), pu = up.st.fix.pieces[code];
      rec.up = { broken: pu.broken, pushes: pu.buttons.map((b) => b.push) };
      const most = mapJob.secs + 0.5 + 0.25 * (n - 1);          // going from one button to the next may cost the rules one of their counts
      const ok = took !== null && took >= mapJob.secs - 1e-6 && took <= most && rec.trigger.worked === 0 && rec.trigger.use === false && rec.beside.worked === 0 && rec.beside.pressed < 0
        && (n === 1 || (rec.notLit.worked === 0 && rec.notLit.pressed === n - 1 && rec.notLit.push > 0)) && w.lits.length === n && w.lits.every((v, i) => v === i) && rec.press.moved < 1e-6
        && rec.prompt.includes(mapJob.fix) && rec.prompt.startsWith(`${p0.hold}: `) && rec.up.pushes.every((v) => v === 0);
      say(ok, `${name}: the left hand's first finger pushes ${n > 1 ? `the ${n} buttons in, each in its turn, and holds them` : 'the button in and holds it'}, and the rules have it fixed`,
        `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the first push to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second)${n > 1 ? `; the buttons lit and pressed in this order: ${w.lits.map((v) => v + 1).join(', ')}` : ''}; `
        + `before the push, the left trigger held 1 s with the finger ${cm(-rec.trigger.depth)} cm in front of the button: ${rec.trigger.worked} s worked; the finger pushed in ${cm(rec.beside.side)} cm beside the button's middle: ${rec.beside.worked} s worked`
        + `${n > 1 ? `; the finger pushed into button ${n}, not lit: it went in ${cm(rec.notLit.push)} cm, ${rec.notLit.worked} s worked` : ''}; the body moved ${r(rec.press.moved * 1000, 2)} mm; after the fix the cap${n > 1 ? 's are' : ' is'} out again; the game's prompt, shown on the board: "${rec.prompt}"`,
        `the button's cap is ${cm(spec.r * 2)} cm across and goes in ${cm(XR.fix.travel)} cm; the finger counts within ${cm(XR.fix.press)} cm of its middle line; emulated hand, ${PER} steps of the game a picture`);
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
      await fx('put', 'grip', ...pNow.top); const jumped = (await after(1)).fix.pieces[code];
      part = await work({ code, follow: false, most: (mapJob.secs + 20) * 60 });
      await button('left', 'squeeze', 0); await after(1);
      const fin = await faultNow(code);
      stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, ahead: jumped.far, heldAfterJump: jumped.held, lets: part.st.fix.pieces[code].lets - took0.lets, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAhead : null };
      rec.stop = stop;
      const ok = stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && Math.abs(stop.open.shareAfter - stop.open.workedBefore / mapJob.secs) < 1e-6
        && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === false && stop.away.grip === true
        && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.use === false
        && stop.end.fixed && stop.end.heldAfterJump === true && stop.end.seconds <= mapJob.secs - stop.end.workedBefore + 0.5;
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the grip opened after ${stop.open.workedBefore} s of work: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the lever still at ${r(stop.open.shareAfter * 100)} % of its way up; `
        + `taken up again to ${stop.away.workedBefore} s, then the hand ${stop.away.by} m under the handle with the grip still closed: ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
        + `taken up again and the hand kept still, grip closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s (the lever rose ${cm(stop.still.under)} cm over the hand and stopped), ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
        + `taken up once more and the hand put at once at the top of the lever's way, ${cm(stop.end.ahead)} cm ahead of the handle, and kept there: it kept its hold, and the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(mapJob.secs - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        'the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off');
    },
    buttons: async ({ code, spec, mapJob, rec, name, s }) => {
      const n = spec.list.length, stop = {}, asideOf = (p) => (spec.list[Math.max(0, p.turn)].side >= 0 ? 0.1 : -0.1);
      let pNow = s.fix.pieces[code];
      await fx('hand', 'tip', ...inFrom(pNow, litOf(pNow), -0.02));
      // (a) pushed and held for about a second of work, then the finger is drawn back 10 cm (a first button whose part of the
      // count is a second or less: three quarters of its part, so that the finger is drawn back from the button that is lit)
      let part = await work({ code, depth: 0.01, most: 600, upTo: Math.min(1, Math.round(spec.list[0].to * mapJob.secs * 3) / 4) });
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
      const ok = stop.back.workedAfter === stop.back.workedBefore && stop.back.use === false && stop.back.pushWhile > 0 && stop.back.pushAfter === 0
        && stop.aside.workedAfter === stop.aside.workedBefore && stop.aside.use === false
        && stop.through.workedAfter === stop.through.workedBefore && stop.through.use === false
        && stop.end.fixed && stop.end.seconds <= mapJob.secs - stop.end.workedBefore + 0.5 + 0.25 * (n - 1);
      say(ok, `${name}: the fix stops when the hand lets go`,
        `the finger drawn back after ${stop.back.workedBefore} s of work: ${stop.back.workedAfter} s worked ${stop.back.waited} s later, the cap out again (it was ${cm(stop.back.pushWhile)} cm in under the finger); `
        + `pushed again to ${stop.aside.workedBefore} s, then the finger slid ${cm(stop.aside.side)} cm off the button's middle, still pushed in: ${stop.aside.workedAfter} s worked ${stop.aside.waited} s later; `
        + `pushed again to ${stop.through.workedBefore} s, then the finger put ${cm(stop.through.depth)} cm in, through the wall: ${stop.through.workedAfter} s worked ${stop.through.waited} s later; `
        + `pushed once more and held: the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(mapJob.secs - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
        `the rules keep the seconds already worked${n > 1 ? '; a button whose part is done stays in, and the next one is lit' : ''}`);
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
        if (!s || s.game.focus?.kind !== 'job' || !s.game.prompt.includes(mapJob.fix)) { say(false, line, `the game does not take it as the thing in front from its own standing point (prompt: "${s?.game.prompt ?? ''}")`); continue; }
        if (nightNo === 1) { rec.stood = [r(s.game.x), r(s.game.z)]; rec.prompt = s.game.prompt; rec.board = s.words.promptLines.join(' '); }
        tell(`${code}: night ${nightNo}, stood at ${[r(s.game.x), r(s.game.z)]}`);
        const got = await KIND[spec.kind]({ code, spec, mapJob, rec, name, f, s });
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
  if (rec.picture) measure(`${code}: picture ${rec.picture.file}, both eyes side by side, the piece at ${r(rec.picture.share * 100)} % of its way, ${rec.picture.worked} s worked`);
}
measure(`the numbers of the hand (src/xr/numbers.js, fix): grip ${XR.fix.grip} m, hold ${XR.fix.hold} m, slack ${XR.fix.slack} m; press ${XR.fix.press} m, in ${XR.fix.in} m, through ${XR.fix.through} m, travel ${XR.fix.travel} m; the headset's own word for the trigger's hold on every other fault stays "${WORDS.hold}"`);
if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrfix.json'), JSON.stringify(out, null, 1));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed${ONE_NIGHT ? ', the first night alone' : TWO_ALONE ? ', line 2 of each fault alone' : ''}${ONLY ? `, of the table only ${CODES.join(', ')}` : ''} (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
console.log(`XRFIX ${ONE_NIGHT ? 'LINES 1 ' : TWO_ALONE ? 'LINES 2 ' : ''}${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
