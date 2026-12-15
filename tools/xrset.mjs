// node tools/xrset.mjs
// The settings board of the title in the emulated Meta Quest 3 (iwer): src/xr/settings.js, the lead's mail 249 of Dec 14.
// One line a check, PASS or FAIL, with what was measured; the last line says XRSET PASS or XRSET FAIL. Exit 1 on a FAIL.
//
// What it does, as a player would with the controllers (buttons, the left stick, the triggers), on one page of one browser:
//   the title names the board; Y brings it up; its rows start at the numbers of today (src/xr/numbers.js)
//   each row is changed and what is in force is read back; a trigger on the board starts no night
//   the flashlight goes to the left hand: the shapes are mirrored, the words name the hands as they are, B is the board's button
//   seated: the head is put at a sitting height, the row is set, the picture is black at the change and the eye is at the rules' standing eye
//   a night is started: the left trigger is the flashlight, the light is at the left controller, A is the tablet, a stick crouch lowers the eye
//   the page is loaded again: what was set is in force again from the browser's one key, read once
//   the address names two rows: those two hold for the visit, the key is left as it was
//   a flat page (the settings quest and film) and a recording page are loaded: the key is never read
// What this cannot know: whether any of it is comfortable, or how the board reads in a real headset. UNKNOWN until Brandon plays.
//   --width 640 --height 320    the emulator's window (each eye half of it)
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head standing, m;  --sit 1.2  seated
//   --shot <file.jpg>           a picture of both eyes with the board up
//   --dist                      draws from dist/ (after npm run build); --dist <folder>: from that folder
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';

const a = args({ width: 640, height: 320, seed: 1, head: 1.7, sit: 1.2 });
const HEAD = +a.head, SIT = +a.sit, SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const T0 = Date.now(), lines = [], out = { when: new Date().toISOString(), window: size, seed: SEED, checks: [] };
const r = (v, n = 2) => (Number.isFinite(v) ? +v.toFixed(n) : v);
const check = (name, ok, measured) => { out.checks.push({ name, ok: !!ok, measured }); const l = `${ok ? 'PASS' : 'FAIL'}  ${name}: ${measured}`; lines.push(l); console.log(l); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4197 } });
  return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((res) => setTimeout(res, 1500))]) }; };
const site = typeof a.dist === 'string' && a.dist ? await serveFrom(a.dist) : await serve({ dist: !!a.dist });
const browser = await launch();
let stopped = null, errors = [];
try {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript({ path: emulator });
  // the emulated Quest 3, and a count of every reading of the browser's store, by key (kept across nothing: a page starts at none)
  await page.addInitScript(() => {
    const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d;
    window.__reads = {}; const get = Storage.prototype.getItem; window.__rawGet = get;   // (the tool's own look at the store goes by __rawGet and is not counted)
    Storage.prototype.getItem = function (k) { window.__reads[k] = (window.__reads[k] ?? 0) + 1; return get.call(this, k); };
  });
  const open = async (q, wait = true) => {
    await page.goto(site.url + '?' + new URLSearchParams(q).toString(), { waitUntil: 'load' });
    if (!wait) return null;
    await page.waitForFunction(() => window.__game, null, { timeout: 90000 });
    return Promise.race([page.evaluate(() => window.__game.ready), new Promise((_, rej) => setTimeout(() => rej(new Error('the game did not become ready in 120 s')), 120000))]);
  };
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(2); return st; };
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [hand, id, v]);
  const press = async (hand, id) => { await button(hand, id, 1); await after(2); await button(hand, id, 0); return after(2); };
  const stick = (hand, x, y) => xr(([hand, x, y]) => window.__headset.controllers[hand].updateAxes('thumbstick', x, y), [hand, x, y]);
  const flick = async (x, y) => { await stick('left', x, y); await after(2); await stick('left', 0, 0); return after(2); };
  // to a row: the stick pulled back (y +1) is the row below; forward is -1, as for walking
  const rowTo = async (key) => { let t = await state(); const want = t.settings.rows.findIndex((x) => x.key === key); for (let i = 0; i < 12 && t.settings.sel !== want; i++) t = await flick(0, t.settings.sel < want ? 1 : -1); return t; };
  const numbers = () => xr(() => { const X = window.__gameXR.numbers; return { turn: X.turn.mode, snap: X.turn.snap, smooth: X.turn.smooth, edge: X.edge.on, buzz: X.buzz.on, light: X.hands.light, seat: X.seat.mode, key: X.settings.key, far: X.settings.far, share: X.crouch.share, most: X.seat.most, startAfter: X.words.startAfter }; });
  const kept = (key) => xr((k) => window.__rawGet.call(window.localStorage, k), key);
  // the line of the title's board that names the settings board: the night's third line of help (R334); the page's own last
  // line ("Grey-box stand-ins: nothing here is final.") comes after it
  const setLine = (q) => q.words.screenLines.find((l) => /: settings \(/.test(l)) ?? '';
  const pageWords = () => xr(() => { const t = window.__game.screen(); return { start: t.start, help: t.help, prompt: t.prompt }; });
  const pose = (y) => xr((y) => {
    const H = window.__headset; H.position.set(0, y, 0); H.quaternion.set(0, 0, 0, 1);
    H.controllers.left.position.set(-0.3, y - 0.25, -0.45); H.controllers.right.position.set(0.3, y - 0.45, -0.3);
    H.controllers.left.quaternion.set(0, 0, 0, 1); H.controllers.right.quaternion.set(0, 0, 0, 1);
  }, y);
  const enter = async () => {
    await page.click('#enter-vr');
    await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
    await xr(() => window.__gameXR.hold(true, 2));
  };
  // a place of the headset's floor space on the map
  const world = (st, p) => { const y = (st.rig.yaw * Math.PI) / 180, c = Math.cos(y), s = Math.sin(y); return [st.rig.x + c * p[0] + s * p[2], p[1] + st.rig.y, st.rig.z - s * p[0] + c * p[2]]; };
  const far3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

  // ---- visit 1: a browser that has kept nothing
  const info = await open({ mode: 'live', seed: SEED, tier: 'quest' }); out.commit = info.commit;
  const N0 = await numbers();
  await pose(HEAD); await enter();
  let st = await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N0.startAfter + 4, 3600);
  const own0 = setLine(st), reads1 = st.settings.reads;
  check('the title has one line for the settings board, and the board is not up', st.phase === 'title' && own0.startsWith('Y: settings') && st.words.screenLines.filter((l) => /: settings \(/.test(l)).length === 1 && st.words.at.screen?.fits === true && !st.settings.open && reads1 === 1 && Object.keys(st.settings.kept).length === 0 && st.settings.took.length === 0,
    `the title's line for the settings: "${own0}" (lines that name the settings: ${st.words.screenLines.filter((l) => /: settings \(/.test(l)).length}); every line of the title inside its board: ${st.words.at.screen?.fits}; the browser's key "${N0.key}" was read ${reads1} time as the headset came on and held ${Object.keys(st.settings.kept).length} rows`);
  st = await press('left', 'y-button');
  const rows0 = st.settings.rows, want0 = { turn: 'smooth', snap: 30, smooth: 90, edge: false, buzz: true, light: 'right', seat: 'standing' };
  const firstSame = Object.keys(want0).every((k) => st.settings.now[k] === want0[k]) && Object.keys(want0).every((k) => st.settings.now[k] === N0[k]);
  const bd = st.settings.at ? Math.hypot(st.settings.at.x - st.body.hx, st.settings.at.z - st.body.hz) : null;
  check('Y brings the board up, with the numbers of today', st.settings.open && st.settings.shown && rows0.length === 8 && firstSame && st.words.screen !== 'title' && Math.abs(bd - N0.far) < 0.05,
    `${rows0.length} rows: ${rows0.map((x) => `"${x.label}"${x.value ? ' ' + x.value : ''}`).join('; ')}; ${r(bd, 2)} m in front of the head; the title's board makes way: ${st.words.screen !== 'title'}`);
  if (a.shot) { const p = await xr(() => window.__gameXR.picture('image/jpeg', 0.88)); const file = path.resolve(ROOT, String(a.shot)); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(p.url.split(',')[1], 'base64')); out.shot = path.relative(ROOT, file); }

  // the way of turning: a trigger sets it, and starts no night
  const t1 = await press('right', 'trigger'), n1 = await numbers(), t2 = await press('left', 'trigger'), n2 = await numbers(), t3 = await flick(1, 0), n3 = await numbers();
  check('a trigger on the first row changes how the view turns, and starts no night', t1.phase === 'title' && t2.phase === 'title' && n1.turn === 'snap' && n2.turn === 'smooth' && n3.turn === 'snap' && t3.settings.open,
    `the right trigger: ${t1.settings.row?.value} (in force: ${n1.turn}); the left trigger: ${t2.settings.row?.value} (${n2.turn}); the left stick to the right: ${t3.settings.row?.value} (${n3.turn}); the game is at: ${t3.phase}`);
  // the two numbers
  await rowTo('snap'); const s1 = await flick(1, 0), ns1 = await numbers(); const lo = []; for (let i = 0; i < 4; i++) lo.push((await flick(-1, 0)).settings.row.value); const ns2 = await numbers();
  await stick('left', 1, 0); const heldUp = await until((s) => +s.settings.row.value >= 90, 300); await stick('left', 0, 0); await after(2); const ns3 = await numbers();
  await rowTo('smooth'); const m1 = await flick(1, 0), nm1 = await numbers(), m2 = await flick(-1, 0); await flick(-1, 0); const nm2 = await numbers();
  check('the step of the turn and the speed of the smooth turn are set by the left stick, inside their bounds', ns1.snap === 45 && ns2.snap === 15 && lo.at(-1) === '15' && ns3.snap === 90 && nm1.smooth === 105 && nm2.smooth === 75,
    `step: 30, stick right once: ${s1.settings.row.value} (in force ${ns1.snap}); left four times: ${lo.join(', ')} (15 is the least); held to the right: ${heldUp.settings.row.value} and no further (in force ${ns3.snap}); speed: 90, right once: ${m1.settings.row.value} (in force ${nm1.smooth}), left twice: ${nm2.smooth} in force (first ${m2.settings.row.value})`);
  // the edge and the buzz
  await rowTo('edge'); const e1 = await press('left', 'trigger'), ne1 = await numbers(); await rowTo('buzz'); const b1 = await flick(1, 0), nb1 = await numbers(), b2 = await flick(1, 0), nb2 = await numbers();
  check('the darkened edge and the buzz are switched', ne1.edge === true && nb1.buzz === false && nb2.buzz === false,
    `the edge: off, a trigger: ${e1.settings.row.value} (in force ${ne1.edge}); the buzz: on, stick right: ${b1.settings.row.value} (in force ${nb1.buzz}), right again: ${b2.settings.row.value} (a row of two values takes the other at a push and stays)`);

  // the flashlight to the left hand
  await rowTo('light'); const pw0 = await pageWords(); const h1 = await press('left', 'trigger'), nh1 = await numbers(), pw1 = await pageWords();
  const yNow = await press('left', 'y-button'), bAway = await press('right', 'b-button'), bBack = await press('right', 'b-button');
  const helpOver = pw1.help.join(' '), own1 = setLine(bAway);
  check('the flashlight goes to the left hand: mirrored shapes, the words name the hands as they are, B is the board\'s button', nh1.light === 'left' && h1.settings.mirrored.every((v) => v === -1) && h1.settings.open
      && helpOver.includes('Left trigger: flashlight') && helpOver.includes('Right trigger: use') && helpOver.includes('Right grip: pick up') && helpOver.includes('A: tablet') && helpOver.includes('Left stick: walk') && helpOver.includes('Right stick: turn')
      && pw0.help.join(' ').includes('Right trigger: flashlight') && yNow.settings.open && !bAway.settings.open && own1.startsWith('B: settings') && bBack.settings.open && bBack.phase === 'title',
    `a trigger on the row: ${h1.settings.row.value}; each hand's shape is drawn at ${h1.settings.mirrored.join(' and ')} of itself across (-1: its mirror picture); the title's help before: "${pw0.help[1] ?? ''} | ${pw0.help[2] ?? ''}"; after: "${pw1.help[1] ?? ''} | ${pw1.help[2] ?? ''}"; `
      + `Y now: the board stays up (${yNow.settings.open}); B: it goes (${!bAway.settings.open}) and the title's line for the settings reads "${own1}"; B again: up (${bBack.settings.open})`);

  // seated
  await pose(SIT); const sat0 = await after(2); await rowTo('seat');
  // (the board sets the seat late in a picture, so the rig takes the rise in the picture after it. The game itself counts each
  // picture in which that rise changed, and whether that picture was wholly black: a reading of the tool's own comes a picture
  // or two late on a slow machine, when the black has begun to lift, and proves nothing)
  await button('left', 'trigger', 1); const seats0 = sat0.counts.seats ?? 0, seen0 = sat0.counts.seatsSeen ?? 0;
  const sat1 = await xr(async (c0) => { const X = window.__gameXR; let s = X.state(); for (let i = 0; i < 60 && (s.counts.seats ?? 0) === c0; i++) s = await X.after(0); return s; }, seats0);
  await button('left', 'trigger', 0); const sat2 = await until((s) => s.veil.cut === 0, 120);
  const ns = await numbers(), eyeWant = RULES.hand.eye, rose = (sat2.counts.seats ?? 0) - seats0, roseSeen = (sat2.counts.seatsSeen ?? 0) - seen0;
  check('seated: the view is raised to the rules\' standing eye at one go, under black', ns.seat === 'seated' && Math.abs(sat0.body.eye - SIT) < 0.005 && rose === 1 && roseSeen === 0 && Math.abs(sat1.body.eye - eyeWant) < 0.005 && Math.abs(sat1.rig.y - (eyeWant - SIT)) < 0.005 && Math.abs(sat2.body.eye - eyeWant) < 0.005 && sat2.veil.dark < 0.01 && sat2.settings.open,
    `the head put at ${SIT} m over the floor: the eye at ${r(sat0.body.eye, 3)} m; a trigger on the row: ${sat1.settings.row?.value}; the headset's floor raised by ${r(sat1.rig.y, 3)} m in ${rose} picture, of which ${roseSeen} not wholly black (the game's own count, taken in that picture); the eye then at ${r(sat1.body.eye, 3)} m (the rules' standing eye: ${eyeWant} m); as the tool read it, the darkness was ${r(sat1.veil.dark, 2)} (1 is black); `
      + `${sat2.step - sat1.step} steps later the picture is clear again (darkness ${r(sat2.veil.dark, 2)}), the eye at ${r(sat2.body.eye, 3)} m; the board's line: "${sat2.settings.notes[1] ?? ''}"`);

  // Done, with the trigger held on: no night; then a fresh trigger starts it
  await rowTo(null); await button('left', 'trigger', 1); const d1 = await after(2), d2 = await after(20); await button('left', 'trigger', 0); const d3 = await after(4);
  check('"Done" puts the board away, and the trigger that pressed it starts no night', !d1.settings.open && d2.phase === 'title' && d3.phase === 'title' && d3.words.screen === 'title',
    `the board up after the press: ${d1.settings.open}; with the trigger held on for ${d2.step - d1.step} steps the game is at: ${d2.phase}; let go: ${d3.phase}, the title's board is back: ${d3.words.screen === 'title'}`);
  const store1 = await kept(N0.key);
  let keptNow = null; try { keptNow = JSON.parse(store1); } catch { /* shown as it is */ }
  check('what was set is kept in the browser under the one key', !!keptNow && keptNow.turn === 'snap' && keptNow.snap === 90 && keptNow.smooth === 75 && keptNow.edge === true && keptNow.buzz === false && keptNow.light === 'left' && keptNow.seat === 'seated' && Object.keys(keptNow).length === 7,
    `"${N0.key}" holds: ${store1}; written ${d3.settings.writes} times, refused ${d3.settings.refused} times`);

  // a night with the hands changed over, seated
  await button('right', 'trigger', 1); const night = await until((s) => s.phase === 'night', 900); await button('right', 'trigger', 0); const nt0 = await after(6);
  if (night.phase !== 'night') check('a night starts on a fresh trigger', false, `the game is at: ${night.phase}`);
  else {
    const L = world(nt0, [-0.3, SIT - 0.25, -0.45]), R = world(nt0, [0.3, SIT - 0.45, -0.3]);
    const lightL = nt0.torch ? far3(nt0.torch.pos, L) : null, lightR = nt0.torch ? far3(nt0.torch.pos, R) : null, handR = nt0.hands.left ? far3(nt0.hands.left, R) : null;
    const f1 = await press('left', 'trigger'), f2 = await press('left', 'trigger');
    await button('right', 'trigger', 1); const u1 = await after(2); await button('right', 'trigger', 0); const u2 = await after(2);
    const x1 = await press('left', 'x-button'), a1 = await press('right', 'a-button'), a2 = await press('right', 'a-button');
    check('in the night the left hand has the flashlight and the right hand uses', nt0.game.torch === true && f1.game.torch === false && f2.game.torch === true && u1.game.torch === true && u1.wish.use === true && u2.wish.use === false
        && lightL !== null && lightL < 0.15 && lightR > 0.4 && handR !== null && handR < 0.15 && x1.wish.tablet === false && a1.wish.tablet === true && a2.wish.tablet === false,
      `the left trigger: the flashlight ${f1.game.torch ? 'on' : 'off'}, again: ${f2.game.torch ? 'on' : 'off'}; the right trigger: the flashlight stays ${u1.game.torch ? 'on' : 'off'} and the game is given a use (${u1.wish.use}); the light is ${r(lightL, 3)} m from the left controller and ${r(lightR, 3)} m from the right; `
        + `the hand that takes is ${r(handR, 3)} m from the right controller; X: the tablet ${x1.wish.tablet ? 'is asked up' : 'is not asked for'}; A: asked ${a1.wish.tablet ? 'up' : 'down'}, A again: ${a2.wish.tablet ? 'up' : 'down'}`);
    await button('right', 'thumbstick', 1); await after(2); await button('right', 'thumbstick', 0); const c1 = await after(30);
    await button('right', 'thumbstick', 1); await after(2); await button('right', 'thumbstick', 0); const c2 = await after(30);
    const low = eyeWant * (RULES.hand.crouch / RULES.hand.eye);
    check('seated in the night: the eye is at the rules\' standing eye, and a stick crouch lowers it by the rules\' share', Math.abs(nt0.body.eye - eyeWant) < 0.005 && Math.abs(nt0.game.eye - eyeWant) < 0.02 && Math.abs(c1.body.eye - low) < 0.01 && c1.body.crouched && Math.abs(c2.body.eye - eyeWant) < 0.005 && !c2.body.crouched,
      `the head at ${SIT} m: the eye at ${r(nt0.body.eye, 3)} m in the headset and ${r(nt0.game.eye, 3)} m in the game's body; a click of the right stick: ${r(c1.body.eye, 3)} m (the rules' crouched eye: ${RULES.hand.crouch} m; crouched: ${c1.body.crouched}); a second click: ${r(c2.body.eye, 3)} m`);
  }
  const readsVisit1 = await xr((k) => window.__reads[k] ?? 0, N0.key);

  // ---- visit 2: the same browser, the page loaded again
  await open({ mode: 'live', seed: SEED, tier: 'quest' });
  const before2 = await numbers(), readsFlat2 = await xr((k) => window.__reads[k] ?? 0, N0.key);
  await pose(SIT); await enter(); const v2 = await until((s) => s.phase === 'title' && s.counts.titleSteps >= 10, 1200), n2b = await numbers(), reads2 = await xr((k) => window.__reads[k] ?? 0, N0.key);
  check('the page loaded again: what was kept is in force once the headset is on, read once', before2.turn === 'smooth' && before2.light === 'right' && readsFlat2 === 0 && reads2 === 1
      && n2b.turn === 'snap' && n2b.snap === 90 && n2b.smooth === 75 && n2b.edge === true && n2b.buzz === false && n2b.light === 'left' && n2b.seat === 'seated' && v2.settings.took.length === 7
      && Math.abs(v2.body.eye - eyeWant) < 0.005 && v2.settings.mirrored.every((x) => x === -1) && setLine(v2).startsWith('B: settings'),
    `before the headset: ${before2.turn} turn, the flashlight in the ${before2.light} hand, the key read ${readsFlat2} times; with it on: read ${reads2} time; in force: ${n2b.turn}, step ${n2b.snap}, speed ${n2b.smooth}, edge ${n2b.edge}, buzz ${n2b.buzz}, the flashlight in the ${n2b.light} hand, ${n2b.seat} (${v2.settings.took.length} rows taken); `
      + `the head at ${SIT} m, the eye at ${r(v2.body.eye, 3)} m from the first picture; shapes mirrored: ${v2.settings.mirrored.join(', ')}`);

  // ---- visit 3: the address names two rows
  await open({ mode: 'live', seed: SEED, tier: 'quest', xrlight: 'right', xrseat: 'standing' });
  await pose(HEAD); await enter(); const v3 = await until((s) => s.phase === 'title' && s.counts.titleSteps >= 10, 1200), n3b = await numbers(), store3 = await kept(N0.key);
  check('rows named in the page\'s address hold for that visit, and the key is left as it was', n3b.light === 'right' && n3b.seat === 'standing' && n3b.turn === 'snap' && n3b.edge === true && store3 === store1 && Math.abs(v3.body.eye - HEAD) < 0.005 && v3.settings.mirrored.every((x) => x === 1) && v3.settings.took.length === 5,
    `?xrlight=right&xrseat=standing: in force the flashlight in the ${n3b.light} hand, ${n3b.seat} (the eye at ${r(v3.body.eye, 3)} m with the head at ${HEAD} m), ${n3b.turn} turn, edge ${n3b.edge}; ${v3.settings.took.length} rows taken from the key; the key holds the same as before: ${store3 === store1}`);

  // ---- flat pages and a recording page: the key is never read
  const flat = [];
  for (const [name, q] of [['a flat page on the setting quest', { mode: 'live', seed: SEED, tier: 'quest' }], ['a flat page on the setting film', { mode: 'live', seed: SEED, tier: 'film' }]]) {
    await open(q); await page.waitForTimeout(1500);
    flat.push({ name, ...(await xr((k) => ({ reads: window.__reads[k] ?? 0, all: Object.keys(window.__reads).length, xr: typeof window.__gameXR, tier: window.__gameXR?.state().tier ?? null }), N0.key)) });
  }
  await open({ mode: 'capture', seed: SEED, tier: 'film', frame: 0, w: 640, h: 360 }, false); await page.waitForTimeout(8000);
  flat.push({ name: 'a recording page (capture mode, the setting film)', ...(await xr((k) => ({ reads: window.__reads[k] ?? 0, all: Object.keys(window.__reads).length, xr: typeof window.__gameXR, tier: null, canvas: !!document.querySelector('canvas') }), N0.key)) });
  check('a flat page and a recording page never read the key', flat.every((f) => f.reads === 0) && flat[2].xr === 'undefined' && flat[2].canvas === true && readsVisit1 === 1,
    flat.map((f) => `${f.name}: the key read ${f.reads} times${f.xr === 'undefined' ? ' (src/xr/ is not run there at all)' : ''}`).join('; ') + `; (the count sees a reading: ${readsVisit1} on the first visit, ${reads2} on the second, when the headset came on)`);
} catch (e) { stopped = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

const own = errors.filter((e) => !/favicon|ERR_|Failed to load resource/.test(e));
check('no error on the page', own.length === 0, own.length ? own.slice(0, 3).join(' | ') : 'none');
if (stopped) { console.log(`NOT RUN TO ITS END  ${stopped}`); out.stopped = stopped; }
const fails = out.checks.filter((c) => !c.ok).length, ok = !stopped && fails === 0;
out.seconds = Math.round((Date.now() - T0) / 1000); out.pass = ok;
console.log(`XRSET ${ok ? 'PASS' : 'FAIL'}  ${out.checks.length - fails} of ${out.checks.length} lines, ${out.seconds} s${out.commit ? `, commit ${out.commit}` : ''}`);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/xrset.json'), JSON.stringify(out, null, 2));
process.exit(ok ? 0 : 1);
