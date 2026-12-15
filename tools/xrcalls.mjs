// node tools/xrcalls.mjs
// The draw calls of one picture for two eyes in the emulated Meta Quest 3 (iwer), at the start of the night, with the two
// hands and the flashlight's shape drawn and with them left out (the lead's mail 261 of Dec 14: the Quest's budget is 200
// draw calls a picture, config/showcase.json tiers.quest.budget.calls).
//
// What is counted is what three.js counted for the picture (renderer.info.render, read by src/xr/index.js after the headset's
// picture is drawn and given out by state().drawn): every draw call of both eyes and of the shadow maps drawn for it.
// The page is opened on the Play setting `quest` (?tier=quest), the night is the game's own with its rules as they are, and
// the two controllers are held 0.5 m in front of the face and 0.2 m under it, well inside the picture (a shape outside the
// picture is not drawn and costs no call). The hands are left out by the check's door handsOut
// (their shapes are not drawn; nothing else changes). MEASURE lines only: this tool has no bar and always ends with exit 0
// unless it could not run. The result also goes to out/work/xrcalls.json.
// What this cannot know: what the Quest's own browser counts or how long a draw call takes there. UNKNOWN until Brandon plays.
// And the same two counts at the view at which the probe on the setting quest counts the most draw calls (the lead's mail 285
// of Dec 14). The probe (src/core/probe.js) walks the fixed walk of config/measure.json and draws ONE flat view a picture; its
// line BUDGET then works out a frame for two eyes (the view twice, the shadow maps once). out/measure-probe.json holds the walk
// of 60 pictures a lap: the most draw calls at picture 46, worked out to 185 for two eyes. Here the emulated headset is stood
// at that picture's own place and heading (probeView), the head at the probe's eye height, in the night as it starts, and the
// picture for two eyes is counted as it is drawn: with the hands and the flashlight's shape, and with them left out.
//   --picture 46 --frames 60    which picture of the probe's lap, of how many a lap
//   --width 640 --height 320    the emulator's window (each eye half of it)
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot <file>               writes the picture of the start of the night, both eyes side by side, the flashlight seen from its side
//   --dist                      draws from dist/ (after npm run build) and not from the dev server; --dist <folder>: from that folder
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { probeView } from '../src/core/probe.js';

const a = args({ width: 640, height: 320, seed: 1, head: 1.7, picture: 46, frames: 60 });
const PROBE = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/measure.json'), 'utf8')).probe;
const HEAD = +a.head, SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
const SHOW = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/showcase.json'), 'utf8'));
const BUDGET = SHOW.tiers.quest.budget.calls;
const T0 = Date.now(), measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, head: HEAD, budget: BUDGET };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;
const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4199 } });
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
let errors = [], stopped = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED, tier: 'quest' }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200) => { let st = await xr(() => window.__gameXR.state()); const end = st.step + most; while (!good(st) && st.step < end) st = await after(1); return st; };
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  await xr((y) => {
    const H = window.__headset; window.__gameXR.hold(true, 10);
    H.position.set(0, y, 0); H.quaternion.set(0, 0, 0, 1);
    H.controllers.left.position.set(-0.12, y - 0.2, -0.5); H.controllers.right.position.set(0.12, y - 0.2, -0.5);      // both hands well inside the picture
  }, HEAD);
  // the same picture with the hands drawn, left out, and drawn again
  const both = async () => {
    const shown = await after(1); await xr(() => window.__gameXR.handsOut(true));
    const left = await after(1); await xr(() => window.__gameXR.handsOut(false));
    const again = await after(1);
    return { shown: shown.drawn, out: left.drawn, again: again.drawn, hands: !!shown.hands.leftShown && !!shown.hands.rightShown, tier: shown.tier, phase: shown.phase, torch: shown.game.torch, yaw: shown.game.yaw };
  };
  const title = await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600);
  out.title = await both();
  await xr(() => window.__headset.controllers.right.setButtonValueImmediate('trigger', 1)); const st = await until((s) => s.phase === 'night', 600);
  await xr(() => window.__headset.controllers.right.setButtonValueImmediate('trigger', 0)); await after(2);
  if (st.phase !== 'night') stopped = `the night did not start on the trigger (the game is at: ${st.phase}; the title was at: ${title.phase})`;
  else {
    out.start = await both();
    // (R325) is the flashlight in the hand the model itself (the copy 'torch' of src/world/copies.js) or the two plain cylinders
    { const h = (await xr(() => window.__gameXR.state())).hands; out.model = h.torch ?? null; }
    // --shot: the picture of the start of the night, both eyes side by side, the hands tipped a little so that the flashlight is seen from its side
    if (a.shot) {
      await xr(() => { const H = window.__headset, q = (ax, deg) => { const h = (deg * Math.PI) / 360; return [ax[0] * Math.sin(h), ax[1] * Math.sin(h), ax[2] * Math.sin(h), Math.cos(h)]; };
        H.controllers.right.position.set(0.1, H.position.y - 0.12, -0.34); H.controllers.right.quaternion.set(...q([0, 1, 0], 35));
        H.controllers.left.position.set(-0.14, H.position.y - 0.14, -0.38); });
      await after(3);
      const got = await xr(([t]) => window.__gameXR.picture(t, 0.88), [/\.png$/i.test(String(a.shot)) ? 'image/png' : 'image/jpeg']); await after(1);
      fs.mkdirSync(path.dirname(path.resolve(String(a.shot))), { recursive: true });
      fs.writeFileSync(path.resolve(String(a.shot)), Buffer.from(got.url.split(',')[1], 'base64'));
      out.shot = { file: String(a.shot), torch: got.state.hands.torch ?? null };
      await xr(() => { const H = window.__headset; H.controllers.left.position.set(-0.12, H.position.y - 0.2, -0.5); H.controllers.right.position.set(0.12, H.position.y - 0.2, -0.5); H.controllers.right.quaternion.set(0, 0, 0, 1); });
      await after(2);
    }
    // the same from the place the night starts at, the head turned a quarter each time
    out.round = [];
    for (const deg of [90, 180, 270]) {
      await xr((d) => { const h = (d * Math.PI) / 360, H = window.__headset, c = Math.cos(2 * h), s = Math.sin(2 * h), y = H.position.y;
        H.quaternion.set(0, Math.sin(h), 0, Math.cos(h));
        H.controllers.left.position.set(-0.12 * c - 0.5 * s, y - 0.2, 0.12 * s - 0.5 * c); H.controllers.right.position.set(0.12 * c - 0.5 * s, y - 0.2, -0.12 * s - 0.5 * c);
        H.controllers.left.quaternion.copy(H.quaternion); H.controllers.right.quaternion.copy(H.quaternion); }, deg);
      await after(2); out.round.push({ deg, ...(await both()) });
    }
    // the probe's busiest view: the body stood at that picture's place, looking its way; the head at the probe's eye height
    const v = probeView(PROBE, +a.picture, +a.frames), look = (v.yaw * 180) / Math.PI;
    const stood = await xr(([x, z, deg, y]) => {
      const H = window.__headset; H.position.set(0, y, 0); H.quaternion.set(0, 0, 0, 1);
      H.controllers.left.position.set(-0.12, y - 0.2, -0.5); H.controllers.right.position.set(0.12, y - 0.2, -0.5);
      H.controllers.left.quaternion.set(0, 0, 0, 1); H.controllers.right.quaternion.set(0, 0, 0, 1);
      return window.__gameXR.place(x, z, deg);
    }, [v.pos[0], v.pos[2], look, PROBE.eye]);
    if (!stood) out.probe = { picture: +a.picture, frames: +a.frames, at: [v.pos[0], v.pos[2]], look, stood: false };
    else { await after(3); const q = await both(), s2 = await xr(() => window.__gameXR.state());
      out.probe = { picture: +a.picture, frames: +a.frames, at: [v.pos[0], v.pos[2]], look, eye: PROBE.eye, stood: true, body: [s2.game.x, s2.game.z], ...q }; }
  }
} catch (e) { stopped = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

const line = (name, q) => measure(`${name}: ${q.shown.calls} draw calls with the two hands and the flashlight's shape drawn (${q.shown.triangles.toLocaleString('en-US')} triangles), ${q.out.calls} with them left out (${q.out.triangles.toLocaleString('en-US')} triangles): the hands are ${q.shown.calls - q.out.calls} draw calls; drawn again with the hands: ${q.again.calls}; the budget of the setting quest is ${BUDGET}: ${q.shown.calls > BUDGET ? 'OVER' : 'within'} with the hands, ${q.out.calls > BUDGET ? 'OVER' : 'within'} without`);
if (out.start) measure(`the flashlight in the hand at the start of the night: ${out.model ? `the model (the copy torch of src/world/copies.js), its foot point at ${out.model.at.map((v) => +v.toFixed(3)).join(', ')} in the world` : 'the two plain cylinders (the page holds no copy of the torch)'}`);
if (out.title) line(`the title, one picture for two eyes (setting ${out.title.tier}, both hands shown: ${out.title.hands})`, out.title);
if (out.start) line(`the start of the night, one picture for two eyes (setting ${out.start.tier}, both hands shown: ${out.start.hands}, the flashlight ${out.start.torch ? 'on' : 'off'})`, out.start);
for (const q of out.round ?? []) line(`the same place, the head turned ${q.deg} degrees`, q);
if (out.probe?.stood) line(`the view of picture ${out.probe.picture} of the probe's lap of ${out.probe.frames} (the body at ${out.probe.body.map((v) => +v.toFixed(2)).join(', ')} on the map, looking ${+out.probe.look.toFixed(1)} degrees, the head at ${out.probe.eye} m), in the night as it starts, one picture for two eyes (the flashlight ${out.probe.torch ? 'on' : 'off'})`, out.probe);
else if (out.probe) measure(`the view of picture ${out.probe.picture} of the probe's lap of ${out.probe.frames}: the game did not let the body stand at ${out.probe.at.map((v) => +v.toFixed(2)).join(', ')}`);
if (stopped) console.log(`NOT RUN TO ITS END  ${stopped}`);
if (errors.length) console.log(`PAGE ERRORS  ${errors.slice(0, 3).join(' | ')}`);
out.measures = measures; out.stopped = stopped; out.errors = errors; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrcalls.json'), JSON.stringify(out, null, 1));
console.log(`XRCALLS ${stopped || errors.length ? 'NOT DONE' : 'DONE'} (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
process.exit(stopped || errors.length ? 1 : 0);
