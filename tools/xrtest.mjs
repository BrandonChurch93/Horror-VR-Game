// npm run xrtest
// The game in an emulated Meta Quest 3, in the test browser. The emulator is `iwer` (MIT, a test tool only): it is put
// into the page here, before the page's own scripts run, and is never part of the game's build.
// One line a check, PASS or FAIL, with the number measured. The whole result is written to out/xrtest.json.
// This proves the path works. It does not prove comfort, scale or speed: nobody has worn a headset for this.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';

const a = args({ width: 1280, height: 640 });
const size = { width: +a.width, height: +a.height };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
const emulatorVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version;

const checks = [];
let pass = true;
const check = (name, ok, measured, note = '') => {
  if (!ok) pass = false;
  checks.push({ check: name, pass: !!ok, measured, ...(note ? { note } : {}) });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${typeof measured === 'string' ? measured : JSON.stringify(measured)}${note ? '  (' + note + ')' : ''}`);
};
const r = (v, n = 3) => Math.round(v * 10 ** n) / 10 ** n;
const turnApart = (p, q) => Math.abs(((p - q + 540) % 360) - 180);

const site = await serve({ dist: !!a.dist });
const browser = await launch();
// the shared helper opens the page itself; this gives it a page that already has the headset in it
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => {
      const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true });
      // the test browser has a WebXR of its own with no headset behind it: the emulator takes its place
      d.installRuntime({ forceInstall: true });
      window.__headset = d;
    });
    return page;
  },
};
const out = { when: new Date().toISOString(), emulator: `iwer ${emulatorVersion}, Meta Quest 3`, window: size, checks };
try {
  const { page, info, errors } = await openGame(withHeadset, site.url, { mode: 'live' }, size);
  out.commit = info.commit; out.three = info.three;
  const xr = (f, arg) => page.evaluate(f, arg);

  // 1 the page sees a headset
  const seen = await xr(async () => ({ device: window.__headset.name, version: window.__headset.version, vr: await navigator.xr.isSessionSupported('immersive-vr'), agent: navigator.userAgent.includes('Quest 3') }));
  check('the page sees the emulated headset', seen.vr === true && seen.device === 'Meta Quest 3', `${seen.device}, iwer ${seen.version}, immersive-vr offered: ${seen.vr}`);

  // 2 the session starts from the button on the page
  const flat = await xr(() => ({ ...window.__gameXR.state(), button: getComputedStyle(document.getElementById('enter-vr')).display }));
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 60000 }).catch(() => {});
  const t0 = Date.now();
  let first = await xr(() => window.__gameXR.probe());
  const ms = Date.now() - t0;
  let st = await xr(() => window.__gameXR.state());
  // --shot <file>: the page as the headset is given it, both eyes side by side (.jpg is written at quality 88)
  const shot = (file) => page.screenshot(/\.jpe?g$/i.test(file) ? { path: path.resolve(ROOT, file), type: 'jpeg', quality: 88 } : { path: path.resolve(ROOT, file) });
  if (a.shot) await shot(String(a.shot));
  check('an immersive session starts from the Enter VR button', st.presenting === true && flat.button !== 'none', `presenting ${st.presenting}, setting ${flat.tier} -> ${st.tier}, first headset frame read ${ms} ms after asking`);

  // 3 both eyes are drawn
  const eyes = first.eyes;
  check('two views are drawn', st.views === 2 && eyes.length === 2, `${st.views} views; ${eyes.map((e) => `${e.eye} ${e.width}x${e.height} at ${e.x},${e.y}`).join('; ')}`);
  check('neither eye is empty', eyes.length === 2 && eyes.every((e) => e.lit > 0.02 && e.mean > 1), eyes.map((e) => `${e.eye}: ${r(e.lit * 100, 1)} % of pixels lit, mean level ${r(e.mean, 2)} of 255`).join('; '), 'lit = brighter than 8 of 255; passes above 2 % and mean 1');
  check('the two eyes differ', first.unlike > 0.05 && eyes[0]?.hash !== eyes[1]?.hash, `mean difference ${r(first.unlike, 3)} of 255 between the same pixel of each eye; picture marks ${eyes.map((e) => e.hash).join(' and ')}`, 'passes above 0.05');

  // 4 the head's place and turn reach the camera
  const moves = [
    { x: 0, y: 1.7, z: 0, yaw: 0, pitch: 0 },
    { x: 0.3, y: 1.1, z: -0.25, yaw: 40, pitch: 0 },
    { x: -0.2, y: 1.55, z: 0.1, yaw: -75, pitch: -20 },
  ];
  let worstM = 0, worstDeg = 0; const marks = [];
  for (const m of moves) {
    await xr((m) => {
      const d = window.__headset, h = (m.yaw * Math.PI) / 360, p = (m.pitch * Math.PI) / 360;
      d.position.set(m.x, m.y, m.z);
      // yaw about the up axis, then pitch about the head's own side axis
      d.quaternion.set(Math.cos(h) * Math.sin(p), Math.sin(h) * Math.cos(p), -Math.sin(h) * Math.sin(p), Math.cos(h) * Math.cos(p));
    }, m);
    await xr(() => window.__gameXR.probe());            // one frame for the new pose to arrive
    const pr = await xr(() => window.__gameXR.probe());
    st = await xr(() => window.__gameXR.state());
    const ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry);
    const want = { x: st.rig.x + c * m.x + s * m.z, y: st.rig.y + m.y, z: st.rig.z - s * m.x + c * m.z, yaw: st.rig.yaw + m.yaw, pitch: m.pitch };
    const dm = Math.hypot(st.head.x - want.x, st.head.y - want.y, st.head.z - want.z);
    const dd = Math.max(turnApart(st.head.yaw, want.yaw), Math.abs(st.head.pitch - want.pitch), Math.abs(st.head.roll));
    worstM = Math.max(worstM, dm); worstDeg = Math.max(worstDeg, dd);
    marks.push(pr.eyes.map((e) => e.hash).join('/'));
    m.got = { x: r(st.head.x), y: r(st.head.y), z: r(st.head.z), yaw: r(st.head.yaw, 2), pitch: r(st.head.pitch, 2), roll: r(st.head.roll, 2) };
  }
  out.headMoves = moves;
  check('the eyes stand apart', Math.abs(st.head.eyesApart - 0.063) < 0.012, `${r(st.head.eyesApart * 1000, 2)} mm between the two eye cameras`, 'the emulated headset is set to 63 mm; passes within 12 mm of it');
  check("the head's place reaches the camera", worstM < 0.001, `worst error ${r(worstM * 1000, 3)} mm over ${moves.length} head places (eye height ${moves.map((m) => m.got.y).join(', ')} m asked ${moves.map((m) => m.y).join(', ')})`, 'read half way between the two eye cameras; passes under 1 mm');
  check("the head's turn reaches the camera", worstDeg < 0.05, `worst error ${r(worstDeg, 4)} degrees over ${moves.length} head turns (yaw, pitch; roll stays 0)`, 'passes under 0.05 degrees');
  check('the picture changes when the head moves', new Set(marks).size === moves.length, `${new Set(marks).size} different pictures from ${moves.length} head places`);

  // ---- the body, the sticks, the flashlight ----
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  // the emulator eases a trigger or a grip toward its value over some frames unless it is set at once
  const pad = (hand, f, ...v) => xr(([hand, f, v]) => { window.__headset.controllers[hand][f === 'updateButtonValue' ? 'setButtonValueImmediate' : f](...v); }, [hand, f, v]);
  const headTo = (x, y, z, yawDeg = 0) => xr(([x, y, z, yawDeg]) => { const d = window.__headset, h = (yawDeg * Math.PI) / 360; d.position.set(x, y, z); d.quaternion.set(0, Math.sin(h), 0, Math.cos(h)); }, [x, y, z, yawDeg]);
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const place = (x, z, look) => xr(([x, z, look]) => window.__gameXR.place(x, z, look), [x, z, look]);
  const press = async (hand, id) => { await pad(hand, 'updateButtonValue', id, 1); await after(2); await pad(hand, 'updateButtonValue', id, 0); return after(2); };
  // the map, read here as the game reads it: a long free run to walk along, and a wall to lean into
  const free = fs.readFileSync(path.join(ROOT, 'data/free.u8')), sight = fs.readFileSync(path.join(ROOT, 'data/sight.u8'));
  const NX = 600, NY = 400, RES = 0.1, R = N.body.radius;
  const isFree = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1; };
  const ok = (x, z) => isFree(x - R, z - R) && isFree(x + R, z - R) && isFree(x - R, z + R) && isFree(x + R, z + R);
  const solid = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return !(i >= 0 && j >= 0 && i < NX && j < NY) || sight[j * NX + i] !== 0; };
  let run = { len: 0 };
  for (let j = 5; j < NY - 5; j++) for (let i = 0, from = -1; i <= NX; i++) {
    const z = (j + 0.5) * RES, good = i < NX && ok((i + 0.5) * RES, z) && ok((i + 0.5) * RES, z - 0.3) && ok((i + 0.5) * RES, z + 0.3);
    if (good && from < 0) from = i;
    if (!good && from >= 0) { if (i - from > run.len) run = { len: i - from, x0: (from + 0.5) * RES, x1: (i - 0.5) * RES, z }; from = -1; }
  }
  out.walkRun = { from: [r(run.x0, 2), r(run.z, 2)], to: [r(run.x1, 2), r(run.z, 2)], metres: r(run.len * RES, 1) };
  // a place to stand as near a wall on its +x side as the body can get (the free grid keeps the body's middle about half a metre off a wall)
  let wall = null;
  for (let j = 10; j < NY - 10 && !wall; j++) for (let i = 10; i < NX - 10 && !wall; i++) {
    const x = (i + 0.5) * RES, z = (j + 0.5) * RES;
    if (!(ok(x, z) && !ok(x + 0.1, z) && ok(x - 0.5, z) && ok(x - 1, z))) continue;
    let k = 1; while (k <= 8 && !solid(x + k * RES, z)) k++;
    if (k <= 8 && solid(x + k * RES, z - 0.1) && solid(x + k * RES, z + 0.1) && solid(x + (k + 1) * RES, z)) wall = { x, z, away: (k - 0.5) * RES };
  }
  out.wallPlace = wall;

  // the three paces, measured against the game's own time (steps of 1/60 s)
  await headTo(0, 1.7, 0); await after(2);
  const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')).player;
  const speedOf = async (label, tilt, click) => {
    await place(run.x0 + 0.5, run.z, 270);                      // looking along +x
    await pad('left', 'updateAxes', 'thumbstick', 0, -tilt);    // the stick pushed away from the player
    if (click) await press('left', 'thumbstick');
    const p = await after(3), q = await after(60);
    await pad('left', 'updateAxes', 'thumbstick', 0, 0); await after(2);
    const secs = (q.step - p.step) / 60, v = Math.hypot(q.body.x - p.body.x, q.body.z - p.body.z) / secs;
    const side = Math.abs(q.body.z - p.body.z), headWith = Math.hypot(q.head.x - q.body.shownX, q.head.z - q.body.shownZ);
    check(`${label}: ${rules[label]} m/s`, Math.abs(v - rules[label]) < 0.02 && q.body.pace === label && side < 0.001 && headWith < 0.001, `${r(v, 3)} m/s over ${r(secs, 2)} s of game time (${r(Math.hypot(q.body.x - p.body.x, q.body.z - p.body.z), 3)} m), pace read as ${q.body.pace}, drift to the side ${r(side * 1000, 2)} mm, head over the body within ${r(headWith * 1000, 2)} mm`, label === 'sneak' ? `left stick tilted ${tilt}` : label === 'walk' ? `left stick tilted ${tilt}` : `left stick tilted ${tilt} and clicked`);
    return v;
  };
  out.speeds = { sneak: await speedOf('sneak', 0.4, false), walk: await speedOf('walk', 1, false), run: await speedOf('run', 1, true) };
  // letting the stick go ends the run
  await pad('left', 'updateAxes', 'thumbstick', 0, -1); const again = await after(4);
  await pad('left', 'updateAxes', 'thumbstick', 0, 0); const stopped = await after(4);
  check('the run ends when the stick is let go', again.body.pace === 'walk' && stopped.body.pace === 'still' && stopped.body.moving === 0, `pushed again without a click: ${again.body.pace}; let go: ${stopped.body.pace}, ${stopped.body.moving} m/s`);

  // smooth turn, with the head off the middle of the play space: the head must stay where it is
  await headTo(0.3, 1.7, 0.2); await after(2);
  await place(run.x0 + 2, run.z, 270);
  await pad('right', 'updateAxes', 'thumbstick', 1, 0);
  const t0s = await after(3), t1s = await after(60);
  await pad('right', 'updateAxes', 'thumbstick', 0, 0); await after(2);
  const tsecs = (t1s.step - t0s.step) / 60, rate = (t0s.body.turned - t1s.body.turned) / tsecs, slid = Math.hypot(t1s.head.x - t0s.head.x, t1s.head.z - t0s.head.z);
  check(`smooth turn: ${N.turn.smooth} degrees a second`, Math.abs(rate - N.turn.smooth) < 0.5 && slid < 0.002, `${r(rate, 2)} degrees a second to the right over ${r(tsecs, 2)} s of game time; the head slid ${r(slid * 1000, 3)} mm while turning (head 0.36 m off the middle of the play space)`, 'right stick full right; passes if the head slides under 2 mm');
  out.turn = { smooth: rate };
  check('the horizon stays level', Math.abs(t1s.head.roll) < 0.01 && Math.abs(t1s.head.pitch) < 0.01, `roll ${r(t1s.head.roll, 3)} degrees, pitch ${r(t1s.head.pitch, 3)} degrees after walking, running and turning with a level head`);

  // snap turn, the option
  await xr(() => { window.__gameXR.numbers.turn.mode = 'snap'; });
  const s0 = await after(2);
  await pad('right', 'updateAxes', 'thumbstick', -1, 0); const s1 = await after(20);       // held: one snap only
  await pad('right', 'updateAxes', 'thumbstick', 0, 0); await after(2);
  await pad('right', 'updateAxes', 'thumbstick', -1, 0); const s2 = await after(4);
  await pad('right', 'updateAxes', 'thumbstick', 0, 0); await after(2);
  await xr(() => { window.__gameXR.numbers.turn.mode = 'smooth'; });
  const snap1 = s1.body.turned - s0.body.turned, snap2 = s2.body.turned - s1.body.turned;
  check(`snap turn (option): ${N.turn.snap} degrees a snap`, Math.abs(snap1 - N.turn.snap) < 0.01 && Math.abs(snap2 - N.turn.snap) < 0.01, `stick held left for 20 steps: ${r(snap1, 3)} degrees (one snap); let go and pushed again: ${r(snap2, 3)} degrees more`);
  out.turn.snap = snap1;

  // crouch: the stick click, and a real crouch
  await headTo(0, 1.7, 0); await after(2);
  await place(run.x0 + 2, run.z, 270);
  const up = await after(2);
  await press('right', 'thumbstick'); const down = await after(20);
  await press('right', 'thumbstick'); const upAgain = await after(20);
  check('crouch on a right-stick click', !up.body.crouched && down.body.crouched && !upAgain.body.crouched && Math.abs(down.head.y - N.crouch.stickTo * 1.7) < 0.002 && Math.abs(upAgain.head.y - 1.7) < 0.002,
    `eye height standing ${r(up.head.y, 3)} m, after a click ${r(down.head.y, 3)} m (crouched: ${down.body.crouched}), after a second click ${r(upAgain.head.y, 3)} m`, `the click lowers the view to ${N.crouch.stickTo} of the standing eye height`);
  await headTo(0, 1.2, 0); const real = await after(4);
  await headTo(0, 1.4, 0); const half = await after(4);
  await headTo(0, 1.7, 0); const stood = await after(4);
  check('a real crouch crouches', real.body.crouched && !half.body.crouched && !stood.body.crouched && Math.abs(real.head.y - 1.2) < 0.001, `head lowered to ${r(real.head.y, 3)} m: crouched ${real.body.crouched}; to ${r(half.head.y, 3)} m: ${half.body.crouched}; back at ${r(stood.head.y, 3)} m: ${stood.body.crouched}`, `crouched under ${N.crouch.share} of the standing eye height 1.7 m = ${r(N.crouch.share * 1.7, 3)} m`);
  out.eye = { standing: up.head.y, crouchedByStick: down.head.y, crouchedForReal: real.head.y };

  // real steps move the body
  await headTo(0, 1.7, 0); await after(2);
  const b0 = await place(run.x0 + 2, run.z, 0);
  await headTo(0.4, 1.7, -0.3); const b1 = await after(4);
  const gap = Math.hypot(b1.body.x - b1.head.x, b1.body.z - b1.head.z), went = Math.hypot(b1.body.x - b0.body.x, b1.body.z - b0.body.z), rigMoved = Math.hypot(b1.rig.x - b0.rig.x, b1.rig.z - b0.rig.z);
  check('a real step moves the body', gap < 0.001 && Math.abs(went - 0.5) < 0.001 && rigMoved < 1e-6, `the head stepped 0.5 m; the body went ${r(went, 4)} m and stands ${r(gap * 1000, 3)} mm from under the head; the play space moved ${r(rigMoved * 1000, 3)} mm`);

  // the wall: walking into it, stepping into it, leaning through it
  if (!wall) check('a wall to test against was found on the map', false, 'none found');
  else {
    await headTo(0, 1.7, 0); await after(2);
    await place(wall.x - 1, wall.z, 270);
    await pad('left', 'updateAxes', 'thumbstick', 0, -1); const w1 = await after(90);
    await pad('left', 'updateAxes', 'thumbstick', 0, 0); await after(2);
    const faceX = wall.x + wall.away;
    check('the sticks do not walk through a wall', w1.body.free && w1.body.x <= wall.x + 0.1 + 1e-6 && w1.body.moving === 0 && w1.body.dark === 0, `walked at the wall for 1.5 s from 1 m away: the body stopped at x ${r(w1.body.x, 3)} (wall face at x ${r(faceX, 2)}, ${r(faceX - w1.body.x, 2)} m from the body's middle), standing on free ground: ${w1.body.free}, speed ${w1.body.moving} m/s, darkness ${w1.body.dark}`);
    await place(wall.x, wall.z, 0);                               // play space square to the map: the head's x is the map's x
    const l0 = await after(2);
    const leans = [];
    const D = wall.away;
    for (const d of [0.2, r(D - 0.11, 3), r(D + 0.05, 3), r(D + 0.3, 3), r(D + 0.8, 3)]) {
      await headTo(d, 1.7, 0); const st2 = await after(12); const pr = await xr(() => window.__gameXR.probe());
      leans.push({ lean: d, bodyX: st2.body.x, free: st2.body.free, dark: st2.body.dark, headX: st2.head.x, mean: Math.max(...pr.eyes.map((e) => e.mean)), viewMoved: Math.abs(st2.head.x - (wall.x + d)) });
    }
    await headTo(0, 1.7, 0); const back = await after(12); const prBack = await xr(() => window.__gameXR.probe());
    out.leans = leans;
    const never = leans.every((l) => l.free && l.bodyX <= wall.x + 0.1 + 1e-6), unpushed = Math.max(...leans.map((l) => l.viewMoved));
    const through = leans.slice(2);
    check('real steps never take the body through a wall', never, `head moved ${leans.map((l) => l.lean).join(', ')} m toward and through a wall ${r(D, 2)} m away: the body stayed at x ${leans.map((l) => r(l.bodyX - wall.x, 2)).join(', ')} m from where it stood, on free ground every time`);
    check('the view is never pushed back by a wall', unpushed < 0.001, `the head in the game was where the real head was within ${r(unpushed * 1000, 3)} mm at every lean`);
    check('past a wall the picture is black', through.every((l) => l.dark === 1 && l.mean < 0.5) && leans[0].dark === 0 && leans[1].dark > 0 && leans[1].dark < 1 && back.body.dark === 0 && Math.max(...prBack.eyes.map((e) => e.mean)) > 1,
      `darkness at each lean: ${leans.map((l) => `${l.lean} m ${r(l.dark, 2)}`).join(', ')}; brightest eye's mean level there: ${leans.map((l) => r(l.mean, 2)).join(', ')} of 255; stepping back: darkness ${back.body.dark}, mean level ${r(Math.max(...prBack.eyes.map((e) => e.mean)), 2)}`, 'before the lean the mean level was ' + r(first.eyes[0].mean, 2));
    if (a.shot) await shot(String(a.shot).replace(/(\.\w+)$/, '-wall$1'));
  }

  // the flashlight is where the right hand is and points where it points
  await headTo(0, 1.7, 0); await after(2);
  await place(run.x0 + 3, run.z, 270);
  const hands = [{ p: [0.25, 1.2, -0.3], yaw: 0, pitch: 0 }, { p: [0.1, 1.5, -0.45], yaw: 35, pitch: -25 }, { p: [0.3, 0.9, -0.2], yaw: -60, pitch: 20 }];
  let worstHand = 0, worstAim = 0;
  for (const h of hands) {
    await xr((h) => {
      const c = window.__headset.controllers.right, y = (h.yaw * Math.PI) / 360, p = (h.pitch * Math.PI) / 360;
      c.position.set(...h.p); c.quaternion.set(Math.cos(y) * Math.sin(p), Math.sin(y) * Math.cos(p), -Math.sin(y) * Math.sin(p), Math.cos(y) * Math.cos(p));
    }, h);
    const stf = await after(3);
    const ry = (stf.rig.yaw * Math.PI) / 180, c = Math.cos(ry), sn = Math.sin(ry);
    const toMap = ([x, y, z]) => [stf.rig.x + c * x + sn * z, stf.rig.y + y, stf.rig.z - sn * x + c * z];
    const yw = (h.yaw * Math.PI) / 180, pt = (h.pitch * Math.PI) / 180;
    const aimLocal = [-Math.sin(yw) * Math.cos(pt), Math.sin(pt), -Math.cos(yw) * Math.cos(pt)];
    const wantPos = toMap(h.p), wantAim = toMap([aimLocal[0], aimLocal[1], aimLocal[2]]).map((v, i) => v - toMap([0, 0, 0])[i]);
    const gotAim = stf.torch.aim.map((v, i) => v - stf.torch.pos[i]), gl = Math.hypot(...gotAim);
    const dot = Math.min(1, gotAim.reduce((t, v, i) => t + (v / gl) * wantAim[i], 0));
    h.gotPos = stf.torch.pos.map((v) => r(v, 4)); h.aimOff = (Math.acos(dot) * 180) / Math.PI;
    // the emulator may hold the pointing ray a little off the grip: the place is checked against the ray it reports
    worstHand = Math.max(worstHand, Math.hypot(...stf.torch.pos.map((v, i) => v - wantPos[i])));
    worstAim = Math.max(worstAim, h.aimOff);
  }
  out.flashlight = hands;
  check('the flashlight is in the right hand', worstHand < 0.08, `worst distance from the right controller to the flashlight ${r(worstHand * 1000, 2)} mm over ${hands.length} hand places`, 'passes under 80 mm: the light sits on the controller\'s pointing ray, which starts a little off the grip');
  check('the flashlight points where the hand points', worstAim < 0.5, `worst error ${r(worstAim, 3)} degrees over ${hands.length} aims`, 'passes under 0.5 degrees');
  const on0 = await after(2); await press('right', 'trigger'); const off1 = await after(2); await press('right', 'trigger'); const on2 = await after(2);
  check('the right trigger turns the flashlight off and on', on0.torch.on === true && off1.torch.on === false && on2.torch.on === true, `${on0.torch.on} -> ${off1.torch.on} -> ${on2.torch.on}`);

  // ---- the left hand: take and throw, use, hold for a job; the tablet ----
  // The game will hand VR its own list of things; here the list is read from the map file the rules read.
  const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
  const things = [
    ...nav.noise.map((n, i) => ({ kind: n.throw ? 'throw' : n.kind === 'lure' ? 'lure' : null, i, x: n.x, z: n.y, name: n.name })).filter((t) => t.kind),
    ...nav.switches.map((n, i) => ({ kind: 'switch', i, x: n.x, z: n.y, name: 'light switch, ' + n.room })),
    ...nav.doors.map((n, i) => ({ kind: n.kind === 'door' ? 'door' : null, i, x: n.x, z: n.y, name: n.code })).filter((t) => t.kind),
    ...nav.hides.map((n, i) => ({ kind: 'hide', i, x: n.ex ?? n.x, z: n.ey ?? n.y, name: n.name })),
    ...nav.jobs.map((n, i) => ({ kind: 'job', i, x: n.x, z: n.y, name: n.what })),
  ];
  await xr((t) => window.__gameXR.things(t), things);
  out.things = things.reduce((c, t) => ({ ...c, [t.kind]: (c[t.kind] ?? 0) + 1 }), {});
  const frames = async (n) => { let st3; for (let i = 0; i < n; i++) st3 = await after(1); return st3; };
  // the nearest place the body can stand to a thing
  const standBy = (t) => { let best = null; for (let dj = -15; dj <= 15; dj++) for (let di = -15; di <= 15; di++) { const x = (Math.floor(t.x / RES) + di + 0.5) * RES, z = (Math.floor(t.z / RES) + dj + 0.5) * RES, d = Math.hypot(x - t.x, z - t.z); if (ok(x, z) && (!best || d < best.d)) best = { x, z, d }; } return best; };
  const leftTo = (x, y, z) => xr(([x, y, z]) => { window.__headset.controllers.left.position.set(x, y, z); }, [x, y, z]);
  // stand by a thing with the play space square to the map; the answer places the left hand at a map point
  const goTo = async (t) => { const sp = standBy(t); await headTo(0, 1.7, 0); await frames(1); await place(sp.x, sp.z, 0); return { sp, hand: (x, z, y = 1.0) => leftTo(x - sp.x, y, z - sp.z) }; };
  const pick = (kind) => things.filter((t) => t.kind === kind).map((t) => ({ t, sp: standBy(t) })).filter((o) => o.sp).sort((p, q) => p.sp.d - q.sp.d)[0]?.t;

  const shapes = await frames(1);
  await press('left', 'x-button'); const tabUp = await frames(2); await press('left', 'x-button'); const tabDown = await frames(2);
  check('the hands are drawn, and X raises the tablet', shapes.hands.leftShown && shapes.hands.rightShown && tabUp.wish.tablet && tabUp.hands.tabletShown && !tabDown.wish.tablet && !tabDown.hands.tabletShown, `left hand shape ${shapes.hands.leftShown}, flashlight shape ${shapes.hands.rightShown}; tablet after X: ${tabUp.hands.tabletShown}; after X again: ${tabDown.hands.tabletShown}`, 'plain shapes for now');

  const th = pick('throw');
  if (!th) check('a thing to throw was found on the map', false, 'none');
  else {
    const g = await goTo(th), away = g.sp.d > 0.05 ? [(g.sp.x - th.x) / g.sp.d, (g.sp.z - th.z) / g.sp.d] : [1, 0];     // from the thing toward the body: open floor
    // out of reach
    await g.hand(th.x + away[0] * (N.hand.reach + 0.25), th.z + away[1] * (N.hand.reach + 0.25)); await frames(2);
    await pad('left', 'updateButtonValue', 'squeeze', 1); const far = await frames(2); await pad('left', 'updateButtonValue', 'squeeze', 0); await frames(2);
    // within reach
    await g.hand(th.x + away[0] * 0.1, th.z + away[1] * 0.1); const nearIt = await frames(2);
    await pad('left', 'updateButtonValue', 'squeeze', 1); const got = await frames(2);
    check('the left hand takes a thing only within reach', !far.hands.held && nearIt.hands.near?.i === th.i && got.hands.held?.i === th.i, `${th.name}: hand ${r(N.hand.reach + 0.25, 2)} m away, grip: holds ${far.hands.held ? 'it' : 'nothing'}; hand 0.1 m away, grip: holds ${got.hands.held ? got.hands.held.name : 'nothing'} (body ${r(g.sp.d, 2)} m from it)`, `reach ${N.hand.reach} m, measured on the map`);
    // the throw: the hand swings 0.4 m toward the open floor and up, and lets go
    await g.hand(th.x + away[0] * 0.3, th.z + away[1] * 0.3, 1.1); await frames(2);
    await g.hand(th.x + away[0] * 0.7, th.z + away[1] * 0.7, 1.3); await frames(1);
    await pad('left', 'updateButtonValue', 'squeeze', 0);
    let fl = await frames(1); for (let i = 0; i < 40 && !(fl.hands.last && fl.hands.last.landed); i++) fl = await frames(1);
    const L = fl.hands.last;
    if (!L || !L.landed) check('a thing let go with a moving hand is thrown', false, 'it never landed');
    else {
      const hs = Math.hypot(L.v[0], L.v[2]), dir = hs ? (L.v[0] * away[0] + L.v[2] * away[1]) / hs : 0;
      const tf = (L.v[1] + Math.sqrt(L.v[1] ** 2 + 2 * 9.81 * (L.from[1] - 0.04))) / 9.81, want = [L.from[0] + L.v[0] * tf, L.from[2] + L.v[2] * tf];
      const off = Math.hypot(L.landed.x - want[0], L.landed.z - want[1]), far2 = Math.hypot(L.landed.x - L.from[0], L.landed.z - L.from[2]);
      const told = fl.acts.throws.find((t) => t.i === th.i);
      check('a thing let go with a moving hand is thrown', L.speed > 0.5 && dir > 0.99 && (L.wall || off < 0.1) && !solid(L.landed.x, L.landed.z) && !!told && Math.abs(told.x - L.landed.x) < 1e-9,
        `let go at ${r(L.speed, 2)} m/s (the hand's own speed), ${r(L.from[1], 2)} m up; it flew ${r(far2, 2)} m the way the hand moved and landed ${r(off * 100, 1)} cm from where a free fall puts it${L.wall ? ' (it met a wall and dropped)' : ''}; the rules are told: thing ${told ? nav.noise[told.i].code : '?'} at ${told ? r(told.x, 2) + ', ' + r(told.y, 2) : '?'}`, 'passes if it lands within 10 cm of the free-fall point, or at the foot of a wall it met');
      out.throw = { speed: L.speed, flew: far2, offFreeFall: off, wall: L.wall };
    }
    // a still hand drops it
    await xr(() => window.__gameXR.take());
    await g.hand(th.x + away[0] * 0.1, th.z + away[1] * 0.1); await frames(2);
    await pad('left', 'updateButtonValue', 'squeeze', 1); await frames(2);
    await g.hand(th.x + away[0] * 0.5, th.z + away[1] * 0.5, 1.2); await frames(4);
    await pad('left', 'updateButtonValue', 'squeeze', 0);
    let dr = await frames(1); for (let i = 0; i < 40 && !(dr.hands.last && dr.hands.last.landed); i++) dr = await frames(1);
    const dOff = dr.hands.last?.landed ? Math.hypot(dr.hands.last.landed.x - dr.hands.last.from[0], dr.hands.last.landed.z - dr.hands.last.from[2]) : 9;
    check('a thing let go with a still hand drops', dOff < 0.01 && dr.hands.last.speed < 0.01, `let go at ${r(dr.hands.last?.speed ?? -1, 3)} m/s; it landed ${r(dOff * 100, 2)} cm from under the hand`);
  }

  // use: a switch, a door, a hiding spot, a lure; and nothing from out of reach
  await xr(() => window.__gameXR.take());
  const used = {};
  for (const kind of ['switch', 'door', 'hide', 'lure']) {
    const t = pick(kind); if (!t) { used[kind] = 'none on the map'; continue; }
    const g = await goTo(t), away = g.sp.d > 0.05 ? [(g.sp.x - t.x) / g.sp.d, (g.sp.z - t.z) / g.sp.d] : [1, 0];
    await g.hand(t.x + away[0] * (N.hand.reach + 0.25), t.z + away[1] * (N.hand.reach + 0.25)); await frames(2);
    await press('left', 'trigger'); const farUse = await xr(() => window.__gameXR.take());
    await g.hand(t.x + away[0] * 0.1, t.z + away[1] * 0.1); await frames(2);
    await press('left', 'trigger'); const nearUse = await xr(() => window.__gameXR.take());
    const key = { switch: 'sw', door: 'door', hide: 'hide' }[kind];
    const farHit = key ? farUse[key] : farUse.lures.length ? farUse.lures[0] : -1, nearHit = key ? nearUse[key] : nearUse.lures.length ? nearUse.lures[0] : -1;
    used[kind] = { name: t.name, i: t.i, far: farHit, near: nearHit, ok: farHit === -1 && nearHit === t.i };
  }
  out.used = used;
  check('the left trigger uses what the hand is near, and only that', Object.values(used).every((u) => u.ok), Object.entries(used).map(([k, u]) => typeof u === 'string' ? `${k}: ${u}` : `${k} (${u.name}): out of reach told ${u.far}, within reach told ${u.near} (it is number ${u.i})`).join('; '), 'the rules are told the thing\'s number; -1 is nothing');
  const job = pick('job');
  if (!job) check('a job was found on the map', false, 'none');
  else {
    const g = await goTo(job), away = g.sp.d > 0.05 ? [(g.sp.x - job.x) / g.sp.d, (g.sp.z - job.z) / g.sp.d] : [1, 0];
    await g.hand(job.x + away[0] * 0.1, job.z + away[1] * 0.1); await frames(2);
    await pad('left', 'updateButtonValue', 'trigger', 1); await frames(2); const j0 = await after(1), j1 = await after(60);
    await pad('left', 'updateButtonValue', 'trigger', 0); const j2 = await frames(2);
    const held = j1.hands.fixFor - j0.hands.fixFor, secs = (j1.step - j0.step) / 60;
    check('holding the left trigger at a job works on it', j1.acts.fix === job.i && Math.abs(held - secs) < 0.02 && j2.acts.fix === -1 && j2.hands.fixFor === 0, `${job.name}: held for ${r(secs, 2)} s of game time, the hand was on the job for ${r(held, 2)} s (the rules are told job ${j1.acts.fix}); let go: ${j2.acts.fix}, ${j2.hands.fixFor} s`);
  }

  // no teleport: nothing but the sticks, the head and (later) the catch moves the body. Left alone, it does not move.
  const rest0 = await after(2), rest1 = await after(60);
  check('left alone, nothing moves the view', Math.hypot(rest1.head.x - rest0.head.x, rest1.head.y - rest0.head.y, rest1.head.z - rest0.head.z) < 1e-6 && rest1.head.yaw === rest0.head.yaw, `the head moved ${r(Math.hypot(rest1.head.x - rest0.head.x, rest1.head.y - rest0.head.y, rest1.head.z - rest0.head.z) * 1000, 4)} mm and turned ${r(rest1.head.yaw - rest0.head.yaw, 4)} degrees in 1 s with the sticks at rest`);

  // 5 the way out, back to the flat game
  const before = await xr(() => window.__gameXR.state());
  await xr(() => window.__gameXR.leave());
  await page.waitForFunction(() => !window.__gameXR.state().presenting, null, { timeout: 30000 }).catch(() => {});
  const after0 = await xr(() => window.__gameXR.state());
  await page.waitForFunction((n) => window.__gameXR.state().step > n + 5, after0.step, { timeout: 30000 }).catch(() => {});
  const later = await xr(() => window.__gameXR.state());
  const carried = Math.hypot(later.flat.x - before.body.x, later.flat.z - before.body.z);
  check('leaving VR gives the flat game back', after0.presenting === false && later.step > after0.step && later.tier === flat.tier && later.canvas.width === flat.canvas.width && later.canvas.height === flat.canvas.height && carried < 0.001,
    `presenting ${after0.presenting}; the flat game steps again (${after0.step} -> ${later.step}); setting ${before.tier} -> ${later.tier}; canvas ${before.canvas.width}x${before.canvas.height} -> ${later.canvas.width}x${later.canvas.height} (was ${flat.canvas.width}x${flat.canvas.height}); the flat player stands ${r(carried * 1000, 2)} mm from where the VR body stood`);

  // 6 nothing went wrong on the page
  check('no page error', errors.length === 0, errors.length ? errors.join(' | ') : '0 errors');
  await page.close();
} catch (e) {
  check('the check ran to its end', false, String(e.message ?? e).split('\n')[0]);
} finally { await browser.close(); await site.close(); }

out.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/xrtest.json'), JSON.stringify(out, null, 2) + '\n');
console.log(pass ? 'XRTEST PASS' : 'XRTEST FAIL');
process.exit(pass ? 0 : 1);
