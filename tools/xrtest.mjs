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
  if (a.shot) await page.screenshot({ path: path.resolve(ROOT, String(a.shot)) });   // --shot <file>: the page as the headset is given it, both eyes side by side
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

  // 5 the way out, back to the flat game
  const before = await xr(() => window.__gameXR.state());
  await xr(() => window.__gameXR.leave());
  await page.waitForFunction(() => !window.__gameXR.state().presenting, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const after = await xr(() => window.__gameXR.state());
  await page.waitForTimeout(1500);
  const later = await xr(() => window.__gameXR.state());
  check('leaving VR gives the flat game back', after.presenting === false && later.step > after.step && later.tier === flat.tier && later.canvas.width === flat.canvas.width && later.canvas.height === flat.canvas.height,
    `presenting ${after.presenting}; flat game steps ${after.step} -> ${later.step} in 1.5 s; setting ${before.tier} -> ${later.tier}; canvas ${before.canvas.width}x${before.canvas.height} -> ${later.canvas.width}x${later.canvas.height} (was ${flat.canvas.width}x${flat.canvas.height})`);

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
