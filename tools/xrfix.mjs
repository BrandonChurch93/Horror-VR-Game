// npm run xrfix
// A fix done by the hand itself, on the emulated Meta Quest 3 (iwer), end to end, for every fault of the table `fix.jobs` in
// src/xr/numbers.js (src/xr/fix.js; the lead's mail 248 of Dec 14). Today that is J1, the breaker's lever.
//
// The rules are not touched and not asked to change: the night is the game's own, with its faults told to break in its first
// seconds and no creature awake (as tools/xrhands.mjs does), and the seconds are the rules' own clock (the night's `t`).
// For each fault of the table, two lines:
//   1. PASS or FAIL: the left hand goes to the handle, the grip closes on it, the hand lifts with the lever, and the rules
//      have the fault fixed. The seconds from the grip to fixed, beside the rules' seconds for that fault. Before the grip: the
//      left trigger held with the hand at the handle counts nothing (the fix is no longer a button within reach).
//   2. PASS or FAIL, in the night after: the fix stops when the hand lets go. The grip opened after some work: the rules count
//      nothing more and the lever stays where it is. The same with the grip held and the hand taken away from the handle, and
//      with the grip held and the hand not lifting. Then the hand takes the lever again and the fix ends.
// Then MEASURE lines (no bar), the count, and XRFIX PASS (exit 0) or XRFIX FAIL (exit 1). The whole result goes to
// out/work/xrfix.json (a folder git leaves alone).
// What this cannot know: whether a real hand finds the handle, how the lift feels, how a real controller sits in the hand.
// Those are UNKNOWN until Brandon plays on the Quest 3.
//   --width 1600 --height 800   the emulator's window (each eye half of it)
//   --seed 1                    the first night's number
//   --per 3                     steps of the game with each picture asked for while a hand works (1 to 60)
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot out/work/fix/x.jpg   also writes one picture a fault, both eyes side by side, with the lever half way up
//   --tell                      says on the way what was done (to stderr)
//   --dist                      draws from dist/ (after npm run build) and not from the dev server; --dist <folder>: from that folder
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';

const a = args({ width: 1600, height: 800, seed: 1, per: 3, head: 1.7 });
const HEAD = +a.head, PER = Math.min(60, Math.max(1, Math.round(+a.per) || 3)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const { XR } = await import('../src/xr/numbers.js');
const WORDS = (await import('../src/game/input.js')).WORDS.headset;
const CODES = Object.keys(XR.fix.jobs);
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks, one a second from 2 s on (tools/xrhands.mjs)
const NIGHT = 60;                                           // s: the first night's length; it runs out to 6 AM by itself

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, head: HEAD, jobs: {} };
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

  await xr((y) => { window.__headY = y; }, HEAD);
  await xr(() => {
    const X = window.__gameXR, H = window.__headset, C = H.controllers.left;
    const fault = (code) => window.__game.night().faults.find((q) => q.code === code) ?? null;
    let off = [0, 0, 0];           // from the place the controller is put at to where the game has the hand's grip (found once, hand())
    const put = (x, y, z) => { const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), dx = x - off[0] - st.rig.x, dz = z - off[2] - st.rig.z; C.position.set(c * dx - s * dz, y - off[1] - st.rig.y, s * dx + c * dz); };
    window.__t = {
      fault, put,
      // the left hand's grip at a point of the world [x, y, z]: put, read back, put right
      hand: async (x, y, z) => {
        put(x, y, z); let q = await X.after(1);
        for (let k = 0; k < 3 && q.hands.left; k++) {
          const e = [q.hands.left[0] - x, q.hands.left[1] - y, q.hands.left[2] - z]; if (Math.hypot(...e) < 5e-4) break;
          off = [off[0] + e[0], off[1] + e[1], off[2] + e[2]]; put(x, y, z); q = await X.after(1);
        }
        return q;
      },
      // the right hand, held low at the right, points the flashlight at a point of the world, so that the piece is seen in the picture
      light: (x, y, z) => {
        const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), dx = x - st.rig.x, dz = z - st.rig.z;
        const at = [0.24, window.__headY - 0.42, -0.26], d = [c * dx - s * dz - at[0], y - st.rig.y - at[1], s * dx + c * dz - at[2]];
        const yw = Math.atan2(-d[0], -d[2]) / 2, pt = Math.atan2(d[1], Math.hypot(d[0], d[2])) / 2, R = H.controllers.right;
        R.position.set(...at); R.quaternion.set(Math.cos(yw) * Math.sin(pt), Math.sin(yw) * Math.cos(pt), -Math.sin(yw) * Math.sin(pt), Math.cos(yw) * Math.cos(pt));
      },
      stand: async (x, z, look, pitch) => {
        const p = ((pitch ?? 0) * Math.PI) / 360;
        H.position.set(0, window.__headY, 0); H.quaternion.set(Math.sin(p), 0, 0, Math.cos(p));
        if (!X.place(x, z, look)) return null; return X.after(2);
      },
      // The hand works the lever: at every picture it is put `lead` m over the middle of the handle as the lever was drawn
      // in the picture before (lead 0: it stays where it is). Until the fault is fixed, or the rules have counted `upTo`
      // seconds of work on it, or `most` steps have gone. `shotAt`: the share of the way up at which one picture is taken.
      work: async ({ code, lead, follow, most, upTo, shotAt, type }) => {
        let st = X.state(), f = fault(code), shot = null; const end = st.step + most, t0 = window.__game.night().t;
        let used = 0, pictures = 0, farMost = 0;
        while (st.step < end && st.phase === 'night' && f && f.fixedAt < 0 && !(upTo != null && f.worked >= upTo - 1e-9)) {
          const p = st.fix.pieces[code];
          if (follow) put(p.handle[0], p.handle[1] + lead, p.handle[2]);
          st = await X.after(1); f = fault(code); pictures++;
          if (st.intent?.use) used++;
          if (st.fix.pieces[code].far != null) farMost = Math.max(farMost, st.fix.pieces[code].far);
          if (shotAt != null && !shot && st.fix.pieces[code].share >= shotAt) shot = { ...(await X.picture(type, 0.88)), share: st.fix.pieces[code].share, worked: f.worked };
        }
        const n = window.__game.night();
        return { st, fault: f, t0, t1: n.t, shot, used, pictures, farMost };
      },
      // waits `secs` of the night with nothing changed, `per` steps a picture
      wait: async (secs, per) => { let st = X.state(); const end = st.step + Math.round(secs * 60); while (st.step < end && st.phase === 'night') st = await X.after(1); return { st, t: window.__game.night().t }; },
    };
  });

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
  // stood at the fault as the map stands a body there, looking at its point on the wall, the head tipped down toward the lever
  const standAt = async (code) => {
    const f = T.faults.find((q) => q.code === code);
    const s = await xr(([x, z, l, p]) => window.__t.stand(x, z, l, p), [f.node[0], f.node[1], lookAt(f.node[0], f.node[1], f.x, f.z), -25]);
    if (!s) return { f, s };
    const p = s.fix.pieces[code];
    await xr(([x, y, z]) => window.__t.light(x, y, z), [p.handle[0], XR.fix.jobs[code].height, p.handle[2]]);
    return { f, s: await after(2) };
  };
  const faultNow = (code) => xr((c) => window.__t.fault(c), code);

  for (const code of CODES) {
    const spec = XR.fix.jobs[code], mapJob = MAP.jobs.find((j) => j.code === code), rec = { code, kind: spec.kind, fix: mapJob.fix, secs: mapJob.secs };
    out.jobs[code] = rec;
    const name = `${code} (${mapJob.room}, "${mapJob.fix}")`;

    // ================= night 1: from the grip to fixed =================
    if (!(await startNight(NIGHT))) { stoppedAt = 'the first night did not start on the trigger'; break; }
    T ??= await xr(() => window.__game.things());
    let f0 = await faultNow(code);
    if (!f0 || f0.fixedAt >= 0) { say(false, `${name}: grip and lift fixes it`, 'the fault did not break in this night'); continue; }
    const { f, s } = await standAt(code);
    if (!s || s.game.focus?.kind !== 'job' || !s.game.prompt.includes(mapJob.fix)) { say(false, `${name}: grip and lift fixes it`, `the game does not take it as the thing in front from its own standing point (prompt: "${s?.game.prompt ?? ''}")`); continue; }
    rec.stood = [r(s.game.x), r(s.game.z)]; rec.prompt = s.game.prompt; rec.board = s.words.promptLines.join(' ');
    const p0 = s.fix.pieces[code];
    rec.down = { share: p0.share, handle: p0.handle.map((v) => r(v, 3)), broken: p0.broken, shown: s.fix.shown };
    tell(`${code}: stood at ${rec.stood}, the lever at share ${r(p0.share, 3)}, handle ${rec.down.handle}`);
    // the hand at the handle, open: nothing. Then the trigger held there for a second: nothing (it was the fix before)
    let q = await xr(([x, y, z]) => window.__t.hand(x, y, z), p0.handle);
    rec.handAt = q.hands.left?.map((v) => r(v, 3)); rec.far0 = q.fix.pieces[code].far;
    await button('left', 'trigger', 1); const tr = await xr(([s, p]) => window.__t.wait(s, p), [1, PER]); await button('left', 'trigger', 0); await after(1);
    rec.trigger = { held: 1, worked: (await faultNow(code)).worked, use: tr.st.intent?.use ?? null };
    // the grip closed far from the handle, then brought to it still closed: it does not take hold
    const dn = Math.hypot(f.node[0] - f.x, f.node[1] - f.z) || 1, out3 = [(f.node[0] - f.x) / dn, (f.node[1] - f.z) / dn];      // the way out from the wall
    await xr(([x, y, z]) => window.__t.hand(x, y, z), [p0.handle[0] + out3[0] * 0.3, p0.handle[1], p0.handle[2] + out3[1] * 0.3]);
    await button('left', 'squeeze', 1); await after(2);
    q = await xr(([x, y, z]) => window.__t.hand(x, y, z), p0.handle);
    const carried = await xr(([s, p]) => window.__t.wait(s, p), [0.5, PER]);
    rec.closedAway = { held: carried.st.fix.pieces[code].held, worked: (await faultNow(code)).worked, holding: carried.st.game.holding };
    await button('left', 'squeeze', 0); await after(2);
    // the grip closes on the handle and the hand lifts with the lever until the rules have it fixed
    const tGrip = (await xr(() => window.__game.night())).t;
    await button('left', 'squeeze', 1);
    const w = await xr((o) => window.__t.work(o), { code, lead: 0.02, follow: true, most: (mapJob.secs + 20) * 60, shotAt: a.shot ? 0.5 : null, type: /\.png$/i.test(String(a.shot)) ? 'image/png' : 'image/jpeg' });
    await button('left', 'squeeze', 0); const end = await after(2);
    const f1 = await faultNow(code), took = f1.fixedAt >= 0 ? f1.fixedAt - tGrip : null;
    rec.lift = { gripAt: tGrip, fixedAt: f1.fixedAt, seconds: took, worked: f1.worked, pictures: w.pictures, used: w.used, farMost: w.farMost, moved: Math.hypot(end.game.x - s.game.x, end.game.z - s.game.z), shareAtEnd: end.fix.pieces[code].share, holding: end.game.holding };
    if (w.shot?.url) {
      const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${code}$1`));
      fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(w.shot.url.split(',')[1], 'base64'));
      rec.picture = { file: path.relative(ROOT, file), share: w.shot.share, worked: w.shot.worked };
    }
    const up = await xr(([s, p]) => window.__t.wait(s, p), [0.6, PER]);
    rec.up = { share: up.st.fix.pieces[code].share, broken: up.st.fix.pieces[code].broken };
    const ok1 = took !== null && took >= mapJob.secs - 1e-6 && took <= mapJob.secs + 0.5 && rec.trigger.worked === 0 && rec.closedAway.worked === 0 && !rec.closedAway.held && rec.lift.moved < 1e-6
      && rec.prompt.includes(mapJob.fix) && rec.prompt.startsWith(`${p0.hold}: `) && rec.lift.holding < 0;
    say(ok1, `${name}: the left hand grips the ${spec.kind} and lifts it, and the rules have it fixed`,
      `${took === null ? 'NOT fixed' : `${r(took, 2)} s of the night from the grip to fixed`}, beside the rules' ${mapJob.secs} s for this fault (the rules count four times a second); the hand's grip ${r(rec.far0 * 100, 1)} cm from the handle when it closed, never more than ${r(w.farMost * 100, 1)} cm from it while it lifted; `
      + `before the grip, the left trigger held 1 s with the hand at the handle: ${rec.trigger.worked} s worked; a grip closed 0.3 m away and brought to the handle closed: ${rec.closedAway.worked} s worked; the body moved ${r(rec.lift.moved * 1000, 2)} mm; the lever was drawn at ${r(rec.down.share * 100)} % of its way up when broken and at ${r(rec.up.share * 100)} % after the fix; the game's prompt, shown on the board: "${rec.prompt}"`,
      `the lever's handle goes ${r(spec.arm * (Math.sin((spec.to * Math.PI) / 180) - Math.sin((spec.from * Math.PI) / 180)), 2)} m up; emulated hand, ${PER} steps of the game a picture`);
    tell(`${code}: night 1 done, took ${took}`);

    // ---- the night runs out, the title comes back ----
    await holdAt(60);
    await until((s) => s.phase !== 'night', (NIGHT + 30) * 60, 1);
    const title = await until((s) => s.phase === 'title' && s.words.screen === 'title', 3600, 1);
    if (title.phase !== 'title') { stoppedAt = `the first night did not come to 6 AM and back to the title (the game is at: ${title.phase})`; break; }

    // ================= night 2: the fix stops when the hand lets go =================
    if (!(await startNight(36000))) { stoppedAt = 'the second night did not start on the trigger'; break; }
    f0 = await faultNow(code);
    if (!f0 || f0.fixedAt >= 0) { say(false, `${name}: the fix stops when the hand lets go`, 'the fault did not break in the second night'); continue; }
    tell(`${code}: night 2 begun`);
    const two = await standAt(code);
    if (!two.s || two.s.game.focus?.kind !== 'job') { say(false, `${name}: the fix stops when the hand lets go`, 'the game does not take it as the thing in front in the second night'); continue; }
    const h0 = two.s.fix.pieces[code].handle;
    await xr(([x, y, z]) => window.__t.hand(x, y, z), h0);
    const stop = {};
    // (a) work for about a second, then the grip opens
    await button('left', 'squeeze', 1);
    let part = await xr((o) => window.__t.work(o), { code, lead: 0.02, follow: true, most: 600, upTo: 1 });
    await button('left', 'squeeze', 0); await after(1);
    let was = await faultNow(code), shareWas = (await state()).fix.pieces[code].share;
    let rest = await xr(([s, p]) => window.__t.wait(s, p), [2, PER]);
    stop.open = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, shareBefore: shareWas, shareAfter: rest.st.fix.pieces[code].share, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held };
    // (b) the hand takes it again, works on, then is taken 0.4 m away from the handle with the grip still closed
    let hNow = rest.st.fix.pieces[code].handle;
    await xr(([x, y, z]) => window.__t.hand(x, y, z), hNow);
    await button('left', 'squeeze', 1);
    part = await xr((o) => window.__t.work(o), { code, lead: 0.02, follow: true, most: 600, upTo: was.worked + 0.5 });
    was = await faultNow(code); hNow = part.st.fix.pieces[code].handle;
    await xr(([x, y, z]) => window.__t.put(x, y, z), [hNow[0], hNow[1] - 0.4, hNow[2]]); await after(1);
    shareWas = (await state()).fix.pieces[code].share;
    rest = await xr(([s, p]) => window.__t.wait(s, p), [2, PER]);
    stop.away = { workedBefore: was.worked, workedAfter: (await faultNow(code)).worked, waited: 2, by: 0.4, grip: rest.st.wish.grab, use: rest.st.intent?.use, held: rest.st.fix.pieces[code].held, shareAfter: rest.st.fix.pieces[code].share };
    await button('left', 'squeeze', 0); await after(1);
    // (c) the hand takes it again and does not lift: the grip stays closed at the place it closed
    hNow = (await state()).fix.pieces[code].handle;
    await xr(([x, y, z]) => window.__t.hand(x, y, z), hNow);
    was = await faultNow(code);
    await button('left', 'squeeze', 1);
    part = await xr((o) => window.__t.work(o), { code, lead: 0, follow: false, most: 180 });
    const still = await faultNow(code);
    rest = await xr(([s, p]) => window.__t.wait(s, p), [1, PER]);
    stop.still = { workedBefore: was.worked, workedAfter3s: still.worked, workedAfter4s: (await faultNow(code)).worked, under: rest.st.fix.pieces[code].under, held: rest.st.fix.pieces[code].held, use: rest.st.intent?.use };
    await button('left', 'squeeze', 0); await after(1);
    // (d) and the hand takes it once more and goes at once to the top of the lever's way, faster than the lever rises: it
    // keeps its hold, waits there, and the lever comes up to it in the seconds the rules still want
    let pNow = (await state()).fix.pieces[code]; hNow = pNow.handle; was = await faultNow(code);
    await xr(([x, y, z]) => window.__t.hand(x, y, z), hNow);
    await button('left', 'squeeze', 1); const took0 = (await after(1)).fix.pieces[code];
    const tAhead = (await xr(() => window.__game.night())).t;
    await xr(([x, y, z]) => window.__t.put(x, y, z), pNow.top); const jumped = (await after(1)).fix.pieces[code];
    part = await xr((o) => window.__t.work(o), { code, lead: 0, follow: false, most: (mapJob.secs + 20) * 60 });
    await button('left', 'squeeze', 0); await after(1);
    const fin = await faultNow(code);
    stop.end = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: was.worked, ahead: jumped.far, heldAfterJump: jumped.held, lets: part.st.fix.pieces[code].lets - took0.lets, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAhead : null };
    rec.stop = stop;
    const ok2 = stop.open.workedAfter === stop.open.workedBefore && stop.open.use === false && Math.abs(stop.open.shareAfter - stop.open.workedBefore / mapJob.secs) < 1e-6
      && stop.away.workedAfter === stop.away.workedBefore && stop.away.use === false && stop.away.held === false && stop.away.grip === true
      && stop.still.workedAfter4s === stop.still.workedAfter3s && stop.still.workedAfter3s - stop.still.workedBefore <= 0.75 + 1e-9 && stop.still.use === false
      && stop.end.fixed && stop.end.heldAfterJump === true && stop.end.seconds <= mapJob.secs - stop.end.workedBefore + 0.5;
    say(ok2, `${name}: the fix stops when the hand lets go`,
      `the grip opened after ${stop.open.workedBefore} s of work: ${stop.open.workedAfter} s worked ${stop.open.waited} s later, the lever still at ${r(stop.open.shareAfter * 100)} % of its way up; `
      + `taken up again to ${stop.away.workedBefore} s, then the hand ${stop.away.by} m under the handle with the grip still closed: ${stop.away.workedAfter} s worked ${stop.away.waited} s later; `
      + `taken up again and the hand kept still, grip closed: ${r(stop.still.workedAfter3s - stop.still.workedBefore, 2)} s more worked in 3 s (the lever rose ${r(stop.still.under * 100, 1)} cm over the hand and stopped), ${r(stop.still.workedAfter4s - stop.still.workedAfter3s, 2)} s more in the second after; `
      + `taken up once more and the hand put at once at the top of the lever's way, ${r(stop.end.ahead * 100, 1)} cm ahead of the handle, and kept there: it kept its hold, and the fault was ${stop.end.fixed ? `fixed ${r(stop.end.seconds, 2)} s later (the rules still wanted ${r(mapJob.secs - stop.end.workedBefore, 2)} s)` : 'NOT fixed'}`,
      'the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off');
  }
  out.endedAt = (await state()).phase;
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

for (const [code, rec] of Object.entries(out.jobs)) {
  if (rec.down) measure(`${code}: the lever's handle when the fault is broken is at ${rec.down.handle.join(', ')} (map x, m over the floor, map y), ${r(rec.down.handle[1], 2)} m up; the body stood at ${rec.stood?.join(', ')}; the head at ${HEAD} m`);
  if (rec.picture) measure(`${code}: picture ${rec.picture.file}, both eyes side by side, the lever at ${r(rec.picture.share * 100)} % of its way up, ${rec.picture.worked} s worked`);
}
measure(`the numbers of the hand (src/xr/numbers.js, fix): grip ${XR.fix.grip} m, hold ${XR.fix.hold} m, slack ${XR.fix.slack} m; the headset's own word for the trigger's hold on every other fault stays "${WORDS.hold}"`);
if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrfix.json'), JSON.stringify(out, null, 1));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
console.log(failed ? 'XRFIX FAIL' : 'XRFIX PASS');
process.exit(failed ? 1 : 0);
