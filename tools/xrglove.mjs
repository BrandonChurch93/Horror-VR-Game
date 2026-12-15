// node tools/xrglove.mjs
// The gloves in place of the block hands (R336; the lead's mails 249 and of Dec 14, 11:34 PM MT). The gloves are the Play
// settings builder's (src/world/hands.js, public/hands/, data/hands.json); where they stand, how far their fingers close and
// where the finger's end is for a button are src/xr/'s (numbers.js: `torch.inHand`, `torch.fist`, `torch.finger`,
// `torch.thumb`, `fix.tipGlove`). Two parts:
//
//   1. from the files, with no browser (a second or two): the two gloves and the torch's model are read as the page reads
//      them, the fingers closed by the recipe of data/hands.json, and every point of the glove measured: where the end of the
//      open first finger is, and how the hand that holds the torch lies on the torch's grip.
//   2. on the emulated Meta Quest 3 (iwer): the gloves are asked for when the page knows the headset, they are in the first
//      picture of the headset, the fingers follow the trigger and the grip, the end of the first finger the night is given
//      is where that finger's end is drawn, and the torch's model is where the numbers say in the hand that holds it.
//      With --shot: pictures, both eyes side by side, in a room whose light the left hand has put on at its switch.
//
//   PASS or FAIL lines, then MEASURE lines (no bar), the count, and XRGLOVE PASS (exit 0) or XRGLOVE FAIL (exit 1).
//   The whole result goes to out/work/xrglove.json (a folder git leaves alone).
// What this cannot know: how a glove sits against a real hand on a real controller, and whether the hold of the torch looks
// right to a player. UNKNOWN until Brandon plays on the Quest 3.
//   --files                     part 1 only
//   --width 640 --height 320    the emulator's window (each eye half of it); 1600 by 800 for pictures to send
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot out/work/glove/x.jpg also writes pictures x-<name>.jpg
//   --dark 36,2.2,0             with --shot: where the still of the dark glove is made (R341): x, z and the look in degrees (0 looks
//                               along -z); as given here, the Workshop, before its outer wall
//   --light left                the flashlight in the LEFT hand for the visit (?xrlight=left): the right controller is then the
//                               hand that uses. The lines keep their words; the last line says which way round it was
//   --dist [folder]             draws from the built game (dist/, or the folder given) instead of the source
//   --tell                      says on the way what was done (to stderr)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';
import { XR } from '../src/xr/numbers.js';

const a = args({ width: 640, height: 320, seed: 1, head: 1.7 });
const OVER = a.light === 'left', ctl = (hand) => (OVER ? (hand === 'left' ? 'right' : 'left') : hand);
const HEAD = +a.head, SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
const HANDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/hands.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'data/map.json'), 'utf8'));
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, mm = (v) => r(v * 1000, 1), degOf = (v) => (v * 180) / Math.PI;
const far3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, head: HEAD, light: OVER ? 'left' : 'right' };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };

// ================= 1. from the files =================
globalThis.self ??= globalThis;
const readGlb = (file) => { const buf = fs.readFileSync(path.join(ROOT, 'public', file)); return new Promise((ok, no) => new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', ok, no)); };
const v = new THREE.Vector3(), Q = new THREE.Quaternion();
// a glove as src/world/hands.js makes it: the same bones, the same lines to close about, the same recipe
async function glove(side) {
  const root = (await readGlb(HANDS[side].file)).scene, group = new THREE.Group(); let mesh = null;
  root.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  group.add(root); group.updateMatrixWorld(true);
  const facing = new THREE.Vector3(side === 'left' ? 1 : -1, 0, 0), bones = {};
  root.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  const fingers = ['thumb', 'index', 'middle', 'ring', 'little'].map((name) => {
    const three = [1, 2, 3].map((i) => bones[name + i]);
    const along = new THREE.Vector3().setFromMatrixPosition(three[2].matrixWorld).sub(new THREE.Vector3().setFromMatrixPosition(three[0].matrixWorld)).normalize();
    const toPalm = along.clone().cross(facing).normalize(), down = new THREE.Vector3(-1, 0, 0);
    return { name, bend: HANDS.bend[name === 'thumb' ? 'thumb' : 'finger'], joints: three.map((b, i) => ({ bone: b, rest: b.quaternion.clone(), about: (name === 'thumb' && i > 0 ? down : toPalm).clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()) })) };
  });
  const curl = (index = 0, rest = 0, thumb = rest) => {
    for (const f of fingers) { const k = HANDS.rest + (1 - HANDS.rest) * (f.name === 'thumb' ? thumb : f.name === 'index' ? index : rest); f.joints.forEach((j, i) => j.bone.quaternion.copy(j.rest).multiply(Q.setFromAxisAngle(j.about, f.bend[i] * k))); }
    group.updateMatrixWorld(true);
  };
  const si = mesh.geometry.attributes.skinIndex, sw = mesh.geometry.attributes.skinWeight, names = mesh.skeleton.bones.map((b) => b.name);
  // the bone each point follows most, and how much
  const owner = [], weight = [];
  for (let i = 0; i < si.count; i++) { let best = 0, who = ''; for (let k = 0; k < 4; k++) if (sw.getComponent(i, k) > best) { best = sw.getComponent(i, k); who = names[si.getComponent(i, k)]; } owner.push(who); weight.push(best); }
  const at = (i) => { mesh.getVertexPosition(i, v); return v.applyMatrix4(mesh.matrixWorld).clone(); };
  // the end of the first finger: of the points of its last piece, the middle of those within 4 mm of the furthest along it
  const end = () => {
    const b3 = new THREE.Vector3().setFromMatrixPosition(bones.index3.matrixWorld), dir = b3.clone().sub(new THREE.Vector3().setFromMatrixPosition(bones.index2.matrixWorld)).normalize();
    const pts = []; for (let i = 0; i < si.count; i++) if (owner[i] === 'index3' && weight[i] > 0.9) pts.push(at(i));
    const along = pts.map((p) => p.clone().sub(b3).dot(dir)), most = Math.max(...along), mid = new THREE.Vector3(); let n = 0;
    pts.forEach((p, i) => { if (along[i] > most - 0.004) { mid.add(p); n++; } });
    return mid.multiplyScalar(1 / n).toArray();
  };
  return { side, points: si.count, curl, owner, at, end };
}
const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'public', file))).digest('hex');
{
  const same = ['left', 'right'].map((s) => ({ side: s, bytes: fs.statSync(path.join(ROOT, 'public', HANDS[s].file)).size, sha: sha(HANDS[s].file) }));
  say(same.every((q) => q.bytes === HANDS[q.side].bytes && q.sha === HANDS[q.side].sha256), 'the two gloves\' files are the ones of their record (data/hands.json)',
    same.map((q) => `${HANDS[q.side].file}: ${q.bytes} bytes, sha256 ${q.sha.slice(0, 12)}${q.sha === HANDS[q.side].sha256 ? ', as recorded' : ', NOT as recorded'}`).join('; '));
  const L = await glove('left'), R = await glove('right');
  // the open hand, as the page draws it with the trigger and the grip at rest
  L.curl(0, 0); R.curl(0, 0);
  const eL = L.end(), eR = R.end(), want = XR.fix.tipGlove;
  out.files = { end: { left: eL.map((x) => r(x, 4)), right: eR.map((x) => r(x, 4)) } };
  say(far3(eL, want) < 0.001 && far3(eR, [-want[0], want[1], want[2]]) < 0.001, 'the end of the open glove\'s first finger is where the numbers have it for a button (`fix.tipGlove`)',
    `the left glove: ${eL.map((x) => r(x, 4)).join(', ')} m in the hand's own frame, ${mm(far3(eL, want))} mm from the number (${want.join(', ')}); the right glove, its mirror picture: ${eR.map((x) => r(x, 4)).join(', ')}, ${mm(far3(eR, [-want[0], want[1], want[2]]))} mm; the stand-in's finger ended at ${XR.fix.tip.join(', ')}`,
    'the middle of the points of the finger\'s last piece that lie within 4 mm of the furthest along it; passes within 1 mm');

  // the torch's model: upright on its tail cap, its grip a cylinder about the upright line through its foot point
  const tp = []; { const sc = (await readGlb('props/torch.glb')).scene; sc.updateMatrixWorld(true); sc.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) tp.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone()); }); }
  const top = Math.max(...tp.map((p) => p.y));
  // how thick the grip is: the ring of most points between the tail cap and the head
  const rings = {}; for (const p of tp) if (p.y > 0.022 && p.y < 0.6 * top) { const k = Math.hypot(p.x, p.z).toFixed(4); rings[k] = (rings[k] ?? 0) + 1; }
  const GRIP = +Object.entries(rings).sort((p, q) => q[1] - p[1])[0][0];
  // where the head begins: the lowest point further from the line than the grip and the tail cap are, and in front (the lens looks along -z)
  const headFrom = Math.min(...tp.filter((p) => p.z < -(GRIP + 0.006)).map((p) => p.y));
  const IN = XR.torch.inHand, lineX = IN[0], lineZ = IN[2], foot = IN[1], gripTop = foot + headFrom;
  // of each part of the right glove (the palm, the thumb, each finger): how far its nearest point is from the grip's skin
  // (less than 0: inside the grip). Only points at the grip's height count.
  const parts = (g) => { const least = {}; for (let i = 0; i < g.points; i++) { const p = g.at(i); if (p.y < foot || p.y > gripTop) continue; const f = g.owner[i].replace(/[0-9]/, ''), d = Math.hypot(p.x - lineX, p.z - lineZ) - GRIP; if (!(f in least) || d < least[f]) least[f] = d; } return least; };
  const TT = XR.torch, FOUR = ['index', 'middle', 'ring', 'little'];
  R.curl(TT.fist, TT.fist, TT.thumb); const held = parts(R);
  R.curl(TT.finger, TT.fist, TT.thumb); const atRest = parts(R);
  R.curl(0.75, 0.75, 0.75); const makers = parts(R);
  out.files.grip = { thick: GRIP, top: r(gripTop, 4), held, atRest, makers };
  say(Math.abs(held.hand) < 0.002, 'the palm of the glove that holds the torch lies on the torch\'s grip (`torch.inHand`)',
    `the grip's skin is ${mm(GRIP)} mm from its line, and the grip ${mm(headFrom)} mm high under the head; its line stands at ${lineX}, ${lineZ} of the hand's frame, its foot ${-foot} m under the palm's middle; the palm's nearest point is ${mm(held.hand)} mm from the grip's skin`,
    'less than 0: inside the grip; passes within 2 mm either way');
  say(FOUR.every((f) => held[f] > -0.004 && held[f] < 0.004), 'closed as far as `torch.fist`, the four fingers lie on the grip',
    `at ${TT.fist} of a fist: ${FOUR.map((f) => `${f} ${mm(held[f])} mm`).join(', ')} from the grip's skin; at the maker's 0.75 (given "from pictures only", not measured against a grip): ${FOUR.map((f) => `${f} ${mm(makers[f])} mm`).join(', ')}`,
    'less than 0: inside the grip; passes within 4 mm either way');
  say(atRest.index > 0.005 && atRest.index < 0.03, 'with the trigger at rest the first finger is lifted off the grip (`torch.finger`), and comes down on it as the trigger is pulled',
    `at ${TT.finger}: ${mm(atRest.index)} mm off the grip; pulled, at ${TT.fist}: ${mm(held.index)} mm`, 'passes between 5 and 30 mm off');
  // the thumb crosses the top of the grip and the neck of the head: how much of it is inside the torch, for the number and for 0.75
  const thumbIn = (t) => { R.curl(TT.fist, TT.fist, t); let n = 0, all = 0, deep = 0; for (let i = 0; i < R.points; i++) { if (!R.owner[i].startsWith('thumb')) continue; all++; const p = R.at(i); if (p.y < foot || p.y > foot + top) continue; const d = Math.hypot(p.x - lineX, p.z - lineZ) - (p.y < gripTop ? GRIP : GRIP + 0.006); if (d < 0) { n++; deep = Math.min(deep, d); } } return { n, all, deep }; };
  const th = thumbIn(TT.thumb), th75 = thumbIn(0.75);
  measure(`the thumb of the glove that holds the torch crosses the top of the grip: at \`torch.thumb\` ${TT.thumb}, ${th.n} of its ${th.all} points are inside the torch, ${mm(-th.deep)} mm at the deepest; at 0.75, ${th75.n} points, ${mm(-th75.deep)} mm (the head over the grip taken as 6 mm thicker than the grip)`);
  tell('the files are measured');
}

// ================= 2. in the emulated headset =================
let errors = [], stoppedAt = null;
if (!a.files) {
  const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
  out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;
  const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4189 } });
    return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((res) => setTimeout(res, 1500))]) }; };
  const site = typeof a.dist === 'string' && a.dist ? await serveFrom(a.dist) : await serve({ dist: !!a.dist });
  const browser = await launch();
  const asked = [];                 // every file of the hands the page asked for, and when (ms from the tool's start)
  const withHeadset = {
    newPage: async (o) => {
      const page = await browser.newPage(o);
      page.on('request', (q) => { if (/\/hands\/[^/]+\.glb/.test(q.url())) asked.push({ file: q.url().replace(/^.*\/hands\//, 'hands/').replace(/\?.*$/, ''), at: Date.now() - T0 }); });
      await page.addInitScript({ path: emulator });
      await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
      return page;
    },
  };
  try {
    const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED, ...(OVER ? { xrlight: 'left' } : {}) }, size);
    const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
    const xr = (f, arg) => page.evaluate(f, arg);
    const state = () => xr(() => window.__gameXR.state());
    const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
    const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
    const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
    const button = (hand, id, val) => xr(([hand, id, val]) => window.__headset.controllers[hand].setButtonValueImmediate(id, val), [ctl(hand), id, val]);
    const fx = (name, ...list) => xr(([n, l]) => window.__fx[n](...l), [name, list]);
    // a controller in the play space: its place, and its turn about the upright (degrees; 0 points along -z, more turns it to the left)
    const hand = (which, p, yawDeg = 0, rollDeg = 0) => xr(([h, p, y, ro]) => { const c = window.__headset.controllers[h], q = new DOMPoint(0, Math.sin((y * Math.PI) / 360), 0, Math.cos((y * Math.PI) / 360)), k = [0, 0, Math.sin((ro * Math.PI) / 360), Math.cos((ro * Math.PI) / 360)];
      c.position.set(...p); c.quaternion.set(q.w * k[0] + q.y * k[2], q.w * k[1] + q.y * k[3], q.w * k[2] - q.y * k[0], q.w * k[3]); }, [ctl(which), p, yawDeg, rollDeg]);
    const headTo = (pitchDeg = 0) => xr(([y, pt]) => { const d = window.__headset, p = (pt * Math.PI) / 360; d.position.set(0, y, 0); d.quaternion.set(Math.sin(p), 0, 0, Math.cos(p)); }, [HEAD, pitchDeg]);
    const shots = [];
    const shot = async (tag, what) => {
      if (!a.shot) return null;
      const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${tag}$1`)), type = /\.png$/i.test(file) ? 'image/png' : 'image/jpeg';
      const got = await xr(([t]) => window.__gameXR.picture(t, 0.88), [type]);
      fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(got.url.split(',')[1], 'base64'));
      shots.push({ file: path.relative(ROOT, file), what, drawn: got.state.hands.drawn, lit: await xr(() => window.__game.night().lit), light: got.state.game.torch });      // which room lights are on at this very picture
      return got.state;
    };

    // ---- before VR is entered: the gloves are asked for because the headset is there, and come ----
    const t0 = Date.now(); let pre = await state();
    while (!/^(on|failed)/.test(pre.hands.gloves) && Date.now() - t0 < 60000) { await new Promise((res) => setTimeout(res, 250)); pre = await state(); }
    const files = ['left', 'right'].map((s) => HANDS[s].file), times = files.map((f) => asked.filter((q) => q.file === f).length);
    out.before = { gloves: pre.hands.gloves, presenting: pre.presenting, asked: asked.slice(), waited: Date.now() - t0 };
    say(pre.hands.gloves === 'on' && !pre.presenting && times.every((n) => n === 1), 'the gloves are asked for as soon as the page knows the headset, once, and have come before VR is entered',
      `the gloves: ${pre.hands.gloves}; VR entered: ${pre.presenting}; the page asked for ${files.map((f, i) => `${f} ${times[i]} time${times[i] === 1 ? '' : 's'}`).join(' and ')}; they were there ${Date.now() - t0 < 300 ? 'at once' : `${r((Date.now() - t0) / 1000, 1)} s`} after the game was ready`,
      'nothing of the hands is fetched on a page with no headset: src/xr/index.js asks only when immersive VR is offered');

    await installHand(page, HEAD, OVER);      // window.__fx: the emulated hands (tools/xrfixdo.mjs)

    // ---- into the headset: the first picture ----
    // no controller is moved or pressed before it: the emulator's own first places
    const w0 = Date.now();
    await page.click('#enter-vr');
    await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
    // the page says it is in the headset before its first picture there is drawn: the check waits for a picture the hands were set for
    await page.waitForFunction(() => window.__gameXR.state().hands.shots >= 1, null, { timeout: 60000 });
    const first = await state(), firstMs = Date.now() - w0;
    const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
    out.first = { drawn: first.hands.drawn, warm: first.hands.warm, warmAt: first.hands.warmAt, shots: first.hands.shots, shown: [first.hands.leftShown, first.hands.rightShown], phase: first.phase, ms: firstMs };
    say(first.hands.drawn === 'gloves' && first.hands.warmAt.left === 1 && first.hands.warmAt.right === 1, 'both gloves are in the first picture of the headset, so that their program is made at the start',
      `the page counts the pictures of the headset its hands are set for: the left glove was first in picture ${first.hands.warmAt.left}, the right in picture ${first.hands.warmAt.right} (0: in none yet; read after picture ${first.hands.shots}, the game at: ${first.phase}); drawn as ${first.hands.drawn}; where a controller is: left ${first.hands.leftShown}, right ${first.hands.rightShown}; from the press of Enter VR to that picture: ${firstMs} ms on this machine, in software drawing`,
      'a hand whose controller is not there yet is drawn once a metre behind the head, where neither eye sees it');
    await xr(([times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = 3600; }, [[100000]]);
    await headTo(0);
    await holdAt(10);
    await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 1);
    await button('right', 'trigger', 1); const begun = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
    await after(2);
    if (begun.phase !== 'night') throw new Error('the night did not start on the trigger');
    await holdAt(1);
    tell('the night is on');

    // ---- the fingers follow the trigger and the grip ----
    const LP = [-0.12, HEAD - 0.27, -0.36], RP = [0.12, HEAD - 0.27, -0.36];
    await headTo(-28); await hand('left', LP); await hand('right', RP);
    const f0 = await after(2);
    await button('left', 'trigger', 1); const f1 = await after(1); await button('left', 'trigger', 0);
    await button('left', 'squeeze', 1); const f2 = await after(1); await button('left', 'squeeze', 0);
    const lightWas = f2.game.torch;
    await button('right', 'trigger', 1); const f3 = await after(1); await button('right', 'trigger', 0); await after(1);
    if ((await state()).game.torch !== lightWas) { await button('right', 'trigger', 1); await after(1); await button('right', 'trigger', 0); await after(1); }      // the flashlight as it was
    const cl = (st) => st.hands.curls, is = (x, w) => Math.abs(x - w) < 0.005, TT = N.torch;
    out.fingers = { open: cl(f0), leftTrigger: cl(f1), leftGrip: cl(f2), rightTrigger: cl(f3) };
    say(f0.hands.drawn === 'gloves' && f0.hands.leftShown && f0.hands.rightShown && is(cl(f0).left[0], 0) && is(cl(f0).left[1], 0) && is(cl(f1).left[0], 1) && is(cl(f1).left[1], 0) && is(cl(f2).left[0], 0) && is(cl(f2).left[1], 1)
      && is(cl(f0).right[0], TT.finger) && is(cl(f0).right[1], TT.fist) && is(cl(f3).right[0], TT.fist) && is(cl(f3).right[1], TT.fist),
      'the fingers of the gloves follow the trigger and the grip',
      `how far closed, 0 open to 1 a fist, the first finger and the three under it: the hand that uses, at rest ${cl(f0).left.join(' and ')}; its trigger pulled ${cl(f1).left.join(' and ')}; its grip pulled ${cl(f2).left.join(' and ')}; the hand on the flashlight ${cl(f0).right.join(' and ')}; its trigger pulled ${cl(f3).right.join(' and ')}`,
      `the hand on the flashlight is closed as far as the grip lets it (\`torch.fist\` ${TT.fist}), its first finger lifted (\`torch.finger\` ${TT.finger}) and down on the trigger`);

    // ---- the end of the first finger: where the night is given it, and where it is drawn ----
    const ends = [];
    for (const [name, p, yaw, roll] of [['level, pointing ahead', LP, 0, 0], ['turned 40 degrees to the right', LP, -40, 0], ['rolled 60 degrees', [-0.1, HEAD - 0.2, -0.4], 0, 60], ['turned 90 degrees to the left and rolled 30', [-0.05, HEAD - 0.3, -0.3], 90, -30]]) {
      await hand('left', p, yaw, roll); const st = await after(2), d = await xr(() => window.__gameXR.handsDrawn());
      ends.push({ name, given: st.fix.hand?.tip ?? null, drawn: d.end, off: st.fix.hand?.tip && d.end ? far3(st.fix.hand.tip, d.end) : null, fromGrip: st.fix.hand?.tip ? far3(st.fix.hand.tip, st.fix.hand.grip) : null });
    }
    out.ends = ends;
    say(ends.every((e) => e.off !== null && e.off < 0.0015), 'the end of the first finger the night is given for a button is where that finger\'s end is drawn',
      ends.map((e) => `the hand ${e.name}: ${e.off === null ? 'not given' : `${mm(e.off)} mm apart (${mm(e.fromGrip)} mm from the middle of the grip)`}`).join('; '),
      'the drawn end is read from the glove\'s own points in the page (window.__gameXR.handsDrawn()); passes within 1.5 mm');
    await hand('left', LP);

    // ---- the torch's model in the hand that holds it ----
    const tor = [];
    for (const [name, p, yaw, roll] of [['level, pointing ahead', RP, 0, 0], ['turned 90 degrees to the left', RP, 90, 0], ['turned 50 degrees to the right and rolled 40', RP, -50, 40]]) {
      await hand('right', p, yaw, roll); const st = await after(2), d = await xr(() => window.__gameXR.handsDrawn());
      tor.push({ name, model: !!st.hands.torch, inHand: d.torchInHand, off: d.torchInHand ? far3(d.torchInHand, TT.inHand) : null });
    }
    out.torch = tor;
    say(tor.every((e) => e.model && e.off !== null && e.off < 0.001), 'the torch\'s model stands in the glove that holds it where the numbers say (`torch.inHand`)',
      tor.map((e) => `the hand ${e.name}: ${e.model ? `its foot point at ${e.inHand.map((x) => r(x, 4)).join(', ')} of the glove's frame, ${mm(e.off)} mm from the number` : 'no model drawn'}`).join('; '),
      `the number: ${TT.inHand.join(', ')}; the model's lens stays where the pointing ray starts; passes within 1 mm`);
    await hand('right', RP);

    // ---- what the hands cost in a picture (no bar here: tools/xrcalls.mjs holds the budget) ----
    { const shown = await after(1); await xr(() => window.__gameXR.handsOut(true)); const left = await after(1); await xr(() => window.__gameXR.handsOut(false)); await after(1);
      out.cost = { shown: shown.drawn, out: left.drawn };
      measure(`a two-eye picture with both gloves and the torch in view: ${shown.drawn.calls} draw calls, ${shown.drawn.triangles} triangles; the same picture with the hands left out: ${left.drawn.calls} and ${left.drawn.triangles}; the hands and the torch: ${shown.drawn.calls - left.drawn.calls} calls, ${shown.drawn.triangles - left.drawn.triangles} triangles (setting ${shown.tier})`); }

    // ---- pictures, in a room the left hand has lit at its switch ----
    if (a.shot) {
      const things = await xr(() => window.__game.things());
      let lit = null;
      for (const sw of things.switches.slice(0, 8)) {
        let s = null;
        for (const [px, pz] of [sw.node, ...[0.6, 0.9].flatMap((d) => [...Array(8)].map((_, k) => [sw.x + Math.cos((k * Math.PI) / 4) * d, sw.z + Math.sin((k * Math.PI) / 4) * d]))]) {
          const q = await fx('stand', px, pz, degOf(Math.atan2(-(sw.x - px), -(sw.z - pz))), 0);
          if (q && q.game.focus && q.game.focus.kind === 'switch' && q.game.focus.i === sw.i) { s = q; break; }
        }
        if (!s) continue;
        const d = Math.hypot(s.game.x - sw.x, s.game.z - sw.z) || 1;
        await fx('hand', 'grip', sw.x + ((s.game.x - sw.x) / d) * 0.1, 1.2, sw.z + ((s.game.z - sw.z) / d) * 0.1);
        await button('left', 'trigger', 1); await after(1); await button('left', 'trigger', 0);
        let on = false; for (let k = 0; k < 20 && !on; k++) { await after(8); on = await xr((room) => window.__game.night().lit.includes(room), sw.room); }
        if (on) { lit = sw.room; break; }
      }
      out.lit = lit; tell(`the room lit: ${lit}`);
      const see = async (tag, what, set) => { await set(); await after(3); const st = await shot(tag, what); await after(1); return st; };
      await headTo(-30);
      await see('view', 'both gloves as the player sees them: the hand that uses open, the other on the torch', async () => { await hand('left', [-0.13, HEAD - 0.27, -0.34]); await hand('right', [0.13, HEAD - 0.27, -0.34]); });
      await see('closed', 'the hand that uses closed (trigger and grip pulled), the trigger of the hand on the torch pulled', async () => { await button('left', 'trigger', 1); await button('left', 'squeeze', 1); await button('right', 'trigger', 1); });
      await button('left', 'trigger', 0); await button('left', 'squeeze', 0); await button('right', 'trigger', 0); await after(2);
      if ((await state()).game.torch !== lightWas) { await button('right', 'trigger', 1); await after(1); await button('right', 'trigger', 0); await after(1); }
      await headTo(-12);
      await see('palm', 'the glove on the torch from the palm\'s side, the open glove beside it palm up', async () => { await hand('right', [0.1, HEAD - 0.12, -0.3], 90, 0); await hand('left', [-0.12, HEAD - 0.14, -0.32], 0, -90); });
      await see('front', 'the glove on the torch from the front and from behind the fingers; the open glove from its back', async () => { await hand('right', [0.1, HEAD - 0.12, -0.3], 150, 0); await hand('left', [-0.12, HEAD - 0.14, -0.32], 0, 90); });
      await see('back', 'the glove on the torch from the back of the hand', async () => { await hand('right', [0.1, HEAD - 0.12, -0.3], -90, 0); await hand('left', [-0.12, HEAD - 0.14, -0.32], 0, 0); });
      // ---- (R341) the glove that uses, in the dark: about 0.6 m before the eyes, the flashlight off, before an unlit wall ----
      // Four pictures from one stand: the flashlight on the glove with and without the hands (what differs is the glove: it
      // throws no shadow), then the flashlight off with and without the hands. No bar: what is seen, in numbers.
      {
        const [dx, dz, dlook] = String(a.dark ?? '36,2.2,0').split(',').map(Number);
        const roomOf = (x, z) => MAP.rooms.find((q) => q.rects.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && z >= y0 && z < y1));
        const room = roomOf(dx, dz), litNow = await xr(() => window.__game.night().lit);
        await headTo(0);
        const stood = await fx('stand', dx, dz, dlook, 0);
        if (!stood) measure(`(R341) no stand at ${dx}, ${dz}: the still of the dark glove was not made`);
        else {
          // the open glove upright, its back to the eyes, 0.6 m before them; the other hand low, behind the body
          const h = Math.SQRT1_2, up = (80 * Math.PI) / 360, qx = [Math.sin(up), 0, 0, Math.cos(up)], qy = [0, h, 0, h];
          const mul = (a2, b2) => [a2[3] * b2[0] + a2[0] * b2[3] + a2[1] * b2[2] - a2[2] * b2[1], a2[3] * b2[1] - a2[0] * b2[2] + a2[1] * b2[3] + a2[2] * b2[0], a2[3] * b2[2] + a2[0] * b2[1] - a2[1] * b2[0] + a2[2] * b2[3], a2[3] * b2[3] - a2[0] * b2[0] - a2[1] * b2[1] - a2[2] * b2[2]];
          const AT = [OVER ? 0.02 : -0.02, HEAD - 0.02, -0.6], Q = mul(OVER ? [0, -h, 0, h] : qy, qx);
          const held = (which, p, q) => xr(([c, p, q]) => { const o = window.__headset.controllers[c]; o.position.set(...p); o.quaternion.set(...q); }, [ctl(which), p, q]);
          await held('left', AT, Q); let st = await after(2);
          const g = st.fix.hand.grip, eye = [st.game.x, HEAD, st.game.z];
          const png = async () => (await xr(() => window.__gameXR.picture('image/png'))).url;
          const light = async (on) => { if ((await state()).game.torch !== on) { await button('right', 'trigger', 1); await after(1); await button('right', 'trigger', 0); await after(2); } return (await state()).game.torch; };
          await light(true); await fx('light', g[0], g[1] + 0.05, g[2]); await after(3);
          const litA = await png(); await xr(() => window.__gameXR.handsOut(true)); await after(2); const litB = await png(); await xr(() => window.__gameXR.handsOut(false));
          const off = await light(false); await hand('right', [0.3, HEAD - 0.7, 0.25]); await after(4);
          st = await state(); const darkA = await png(); await xr(() => window.__gameXR.handsOut(true)); await after(2); const darkB = await png(); await xr(() => window.__gameXR.handsOut(false)); await after(1);
          await light(lightWas);
          // the numbers, counted in a page of their own: levels 0 to 255 as the picture has them (0.2126 R + 0.7152 G + 0.0722 B)
          const calc = await browser.newPage();
          const got = await calc.evaluate(async ([litA, litB, darkA, darkB]) => {
            const data = async (url) => { const im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
            const [la, lb, da, db] = await Promise.all([litA, litB, darkA, darkB].map(data)), W = la.width, H = la.height, N = W * H;
            const lev = (d, i) => 0.2126 * d[4 * i] + 0.7152 * d[4 * i + 1] + 0.0722 * d[4 * i + 2];
            const mask = new Uint8Array(N); let n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0;
            for (let i = 0; i < N; i++) { const m = Math.max(Math.abs(la.data[4 * i] - lb.data[4 * i]), Math.abs(la.data[4 * i + 1] - lb.data[4 * i + 1]), Math.abs(la.data[4 * i + 2] - lb.data[4 * i + 2])); if (m > 6 && i % W < W / 2) { mask[i] = 1; n++; const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
            // a ring of wall around the glove: within `R` picture points of it, not of it
            const R = Math.max(4, Math.round(W / 130)), ring = new Uint8Array(N);
            for (let y = Math.max(0, y0 - R); y <= Math.min(H - 1, y1 + R); y++) for (let x = Math.max(0, x0 - R); x <= Math.min(W / 2 - 1, x1 + R); x++) { const i = y * W + x; if (mask[i]) continue; let near = false; for (let v = -R; v <= R && !near; v += 2) for (let u = -R; u <= R && !near; u += 2) { const xx = x + u, yy = y + v; if (xx >= 0 && yy >= 0 && xx < W / 2 && yy < H && mask[yy * W + xx]) near = true; } if (near) ring[i] = 1; }
            const over = (d, m) => { let sum = 0, k = 0, lo = 255, hi = 0, black = 0, rgb = [0, 0, 0]; for (let i = 0; i < N; i++) if (m[i]) { const v = lev(d, i); sum += v; k++; if (v < lo) lo = v; if (v > hi) hi = v; if (!d[4 * i] && !d[4 * i + 1] && !d[4 * i + 2]) black++; for (let c = 0; c < 3; c++) rgb[c] += d[4 * i + c]; } return { points: k, mean: k ? sum / k : null, least: k ? lo : null, most: k ? hi : null, black, rgb: rgb.map((v) => (k ? v / k : null)) }; };
            let differ2 = 0, differ4 = 0; for (let i = 0; i < N; i++) if (mask[i]) { const d = Math.abs(lev(da.data, i) - lev(db.data, i)); if (d >= 2) differ2++; if (d >= 4) differ4++; }
            // the outline: of the glove's points that have wall next to them, how many are 2 levels or more from that wall point
            let edge = 0, edgeSeen = 0; for (let i = 0; i < N; i++) if (mask[i]) { const x = i % W; for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < N && !mask[j] && Math.abs((j % W) - x) <= 1) { edge++; if (Math.abs(lev(da.data, i) - lev(da.data, j)) >= 2) edgeSeen++; break; } }
            const times4 = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), o = new ImageData(new Uint8ClampedArray(da.data), W, H); for (let i = 0; i < 4 * N; i++) if (i % 4 !== 3) o.data[i] = Math.min(255, o.data[i] * 4); x.putImageData(o, 0, 0); return c.toDataURL('image/jpeg', 0.88); };
            const asIs = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(da, 0, 0); return c.toDataURL('image/jpeg', 0.88); };
            return { W, H, points: n, box: [x0, y0, x1, y1], ring: R, glove: over(da.data, mask), behind: over(db.data, mask), around: over(da.data, ring), lit: over(la.data, mask), differ2, differ4, edge, edgeSeen, whole: over(db.data, new Uint8Array(N).fill(1)), jpg: asIs(), jpg4: times4() };
          }, [litA, litB, darkA, darkB]);
          await calc.close();
          const base = path.resolve(ROOT, String(a.shot).replace(/\.\w+$/, '')), save = (tag, url) => { const f = `${base}-${tag}.${/^data:image\/png/.test(url) ? 'png' : 'jpg'}`; fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); return path.relative(ROOT, f); };
          const files = { asDrawn: save('dark', got.jpg), times4: save('dark-times4', got.jpg4), png: save('dark', darkA), noHands: save('dark-nohands', darkB), lit: save('dark-lit', litA), litNoHands: save('dark-lit-nohands', litB) };
          const far = Math.hypot(g[0] - eye[0], g[1] - eye[1], g[2] - eye[2]), one = (v) => (v === null ? 'none' : r(v, 1)), pc = (k, of) => (of ? `${Math.round((100 * k) / of)} of 100` : 'none');
          out.dark = { stand: [dx, dz, dlook], room: room?.id, roomLit: litNow.includes(room?.id), litRooms: litNow, flashlight: off, gripFromEyes: far, drawn: st.hands.drawn, ...got, jpg: undefined, jpg4: undefined, files };
          measure(`(R341) the dark glove, the stand: the ${room?.name ?? 'room'} (${room?.id}), at ${dx}, ${dz} looking ${dlook} degrees, its room light ${litNow.includes(room?.id) ? 'ON' : 'off'} (lit rooms: ${litNow.join(', ') || 'none'}); the flashlight ${off ? 'ON' : 'off'}; the middle of the glove's grip ${r(far, 2)} m from the eyes; drawn as ${st.hands.drawn}; window ${got.W} by ${got.H}`);
          measure(`(R341) the dark glove, as drawn (levels 0 to 255; the left eye): the glove covers ${got.points} picture points; over them its level is ${one(got.glove.mean)} on average (least ${one(got.glove.least)}, most ${one(got.glove.most)}; red, green, blue ${got.glove.rgb.map(one).join(', ')}), ${got.glove.black} of them fully black; the wall behind those same points, the hands left out: ${one(got.behind.mean)} (red, green, blue ${got.behind.rgb.map(one).join(', ')}); the wall within ${got.ring} points around the glove: ${one(got.around.mean)}; ${pc(got.differ2, got.points)} of the glove's points are 2 levels or more from the wall behind them, ${pc(got.differ4, got.points)} 4 or more; along its outline ${pc(got.edgeSeen, got.edge)} of ${got.edge} points are 2 levels or more from the wall point next to them; under the flashlight the same points average ${one(got.lit.mean)}`);
          measure(`(R341) made four times brighter (each of red, green and blue times 4, no higher than 255): the glove ${one(Math.min(255, got.glove.mean * 4))}, the wall around it ${one(Math.min(255, got.around.mean * 4))} on average (the averages times 4)`);
          measure(`(R341) pictures: ${files.asDrawn} (as drawn), ${files.times4} (four times brighter); for the count: ${files.png}, ${files.noHands}, ${files.lit}, ${files.litNoHands}`);
        }
      }
      out.pictures = shots;
      for (const s of shots) measure(`picture ${s.file}, both eyes side by side: ${s.what}; drawn as ${s.drawn}; at this picture the room lights on: ${s.lit.join(', ') || 'none'}${lit && !s.lit.includes(lit) ? ` (the light of the ${lit} was out again: the trigger pulled for the picture 'closed' is pulled at its switch)` : ''}; the flashlight ${s.light ? 'on' : 'off'}`);
    }
    out.endedAt = (await state()).phase;
  } catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
  await browser.close(); await site.close();
}

if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrglove.json'), JSON.stringify(out, null, 1));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed (${a.files ? 'the files only' : `${out.emulator}; commit ${out.commit ?? '?'}`}; ${out.seconds} s)`);
if (OVER) console.log('HANDS    the flashlight was in the LEFT hand (?xrlight=left): "the hand that uses" was the RIGHT controller and "the hand on the torch" the LEFT controller');
console.log(`XRGLOVE ${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
