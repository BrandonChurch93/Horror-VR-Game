// node tools/standcheck.mjs --unit room:sculpture [--view dark] [--kind statue] [--at x,z] [--w 960 --h 540 --samples 6] [--dist]
//   --tier quest|desktop|film     the setting the pictures are drawn on (default: the judging setting of config/judge.json).
//                                 Anything but the default is written to out/standcheck/<unit>-<setting>/
//   --eye x,y,z --aim x,y,z [--fov 75]   one view of your own, named "spot", instead of the unit's judging views: this is
//                                 how a grey-box room, which has no judging views, is checked (--unit room:dock ...)
//   --body --eye x,z --at x,z [--kinds statue,lamplighter,listener] [--tier quest] [--label words]
//                                 the same measure with the NIGHT'S OWN body (src/creatures/standins.js) and not the grey
//                                 box's stand-in: see "--body" below
// The look lock's check: "a creature in view can always be seen". For each fixed judging view of the unit
// (config/judge.json), with the flashlight off, it stands a creature stand-in at the darkest place of the view where a
// creature could stand, facing the camera, and measures how far it differs from what was behind it.
//   1. the view is drawn empty (no stand-in). A take's frame is drawn as a look from the same eye, so that its
//      flashlight is off too;
//   2. the places a creature could stand are the room's floor on a half-metre grid, clear of the walls, the furniture,
//      the loose props and the casts, with the whole figure inside the picture, 2.5 to 16 m from the eye. They are tried
//      from the darkest (mean of the empty picture over the figure's box) upward, until one is found where the figure is
//      not hidden behind something (--at x,z names the place instead);
//   3. the figure's pixels are found from a pair of pictures drawn at fifteen times the exposure, where the least
//      difference shows; the measures are then taken from the pair at the film's own exposure.
// Written to out/standcheck/<unit>/: <view>-<kind>.jpg (empty beside with the figure, as drawn above, brightened four
// times below, white ticks at the corners of the figure's box) and record.json. It gives measures, not a verdict:
// tools/standcheck.py prints them. Nothing here is random or timed; the same command gives the same numbers.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as THREE from 'three';
import { args, ROOT } from './lib/harness.mjs';
import { VIEWS } from '../src/world/views.js';

const a = args({ unit: 'room:sculpture', view: '', kind: 'statue', at: '', w: 960, h: 540, samples: 6, tries: 4, tier: '', eye: '', aim: '', fov: 75, live: false, label: '', from: 0, only: '', wait: 45, wake: false, body: false, kinds: 'statue,lamplighter,listener' });
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
// the setting in plain words, for the title line of a picture (a picture may go to someone who does not know the settings' names)
const plain = (t) => ({ quest: 'the Play setting for the headset', desktop: 'the Play setting for a desktop', film: 'the Film setting' })[t] ?? `setting ${t}`;
const cfg = read('config/judge.json'), MAP = read('data/map.json'), look = read('config/showcase.json').look;
const tier = a.tier || cfg.tier;
const own = a.eye && a.aim ? { spot: { take: 'spot', eye: String(a.eye).split(',').map(Number), aim: String(a.aim).split(',').map(Number), fov: Number(a.fov) } } : null;
const unit = own ? { stills: own } : a.body ? { stills: {} } : cfg.units[a.unit];
if (!unit) { console.error('no such unit in config/judge.json: ' + a.unit + ' (give --eye and --aim for a view of your own)'); process.exit(1); }
const roomId = String(a.unit).split(':')[1], room = MAP.rooms.find((r) => r.id === roomId);
if (!room) { console.error('no such room in data/map.json: ' + roomId); process.exit(1); }
// the stand-ins of src/world/greybox.js: height and half-width of the box each fills (metres)
const SIZE = { statue: [2.98, 0.3], lamplighter: [1.8, 0.3], listener: [1.15, 0.5] };
if (!SIZE[a.kind]) { console.error('--kind is one of ' + Object.keys(SIZE).join(', ')); process.exit(1); }
const [tall, half] = SIZE[a.kind];

// everything a creature cannot stand in: furniture, props and casts of this room (a box each, with a margin)
const blocks = MAP.furn.filter((f) => f.room === roomId).map((f) => (f.r ? [f.cx - f.r, f.cy - f.r, f.cx + f.r, f.cy + f.r] : [f.x0, f.y0, f.x1, f.y1]));   // round things by the square around them
for (const file of ['data/props.json', 'data/statues.json']) {
  // (the flashlight is in the hand, its place 'torch' stands for nothing on the floor)
  for (const p of Object.values(read(file))) for (const at of p.place ?? []) if (at.room === roomId && at.code !== 'torch') blocks.push([at.x - 0.5, at.z - 0.5, at.x + 0.5, at.z + 0.5]);
}
const free = (x, z) => blocks.every(([x0, z0, x1, z1]) => x < x0 - 0.45 || x > x1 + 0.45 || z < z0 - 0.45 || z > z1 + 0.45);

const dir = path.join('out/standcheck', String(a.unit).replace(':', '-') + (tier === cfg.tier ? '' : '-' + tier));
fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
const still = (eye, aim, fov, out, more = []) => {
  const argv = ['tools/still.mjs', '--take', 'spot', '--eye', eye.join(','), '--aim', aim.join(','), '--fov', String(fov), '--torch', '0', '--tier', tier,
    '--w', String(a.w), '--h', String(a.h), '--samples', String(a.samples), '--out', out, ...more, ...(a.dist ? ['--dist'] : [])];
  const r = JSON.parse(execFileSync('node', argv, { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
  if (r.errors.length) throw new Error('the page gave errors: ' + r.errors.join(' | '));
};
const py = (...v) => JSON.parse(execFileSync('python3', ['tools/standcheck.py', ...v.map(String)], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
const bright = ['--look.exposure', String(look.exposure * 15)];

// --body: the measure of the grey box's stand-in (how far the figure differs from what was behind it), taken of the night's
// own body in live play. A night is started, F puts the flashlight out, the player is stood at --eye facing --at
// (window.__game.put: the eye is at the rules' height and field of view, so a height in --eye is not read), and each kind in
// turn is stood at --at facing the eye (window.__game.stand, the night builder's hook for tests, R111), drawn, left out of
// the picture (window.__game.leaveOut), and the picture drawn again twice. The night is opened twice, at the look's exposure
// and at fifteen times it: as above, the figure's pixels are found in the bright pair and the measures are taken from the
// other. A night moves by itself (dust, a lamp's flicker), which a still does not: the two pictures without the figure are
// compared the same way and the share of the figure's box that changed by itself is written beside the measures
// (`boxChangedByItself`), so that a number can be told from that.
// Written to out/standcheck/body-<setting>[-<label>]/: <kind>.jpg (as the stills' sheet), the pictures, and record.json.
//   node tools/standcheck.mjs --body --tier quest --eye 6,4 --at 6,9 --label dock-lamp
//   --step 40                     each body's picture waits for a step of the night (40, 80, 120): two runs are then taken at
//                                 nearly the same step, not at the same one; the step of each picture is in the record.
//                                 MEASURED Dec 12 on the build machine, two runs: pictures at steps 44/44, 86/82, 125/123, mean
//                                 difference 7.87/7.99 (Statue), 21.07/21.21 (Lamplighter), 24.98/26.02 (Listener); no two
//                                 pictures the same bytes. With --step 900 the Listener could not be stood (its picture would
//                                 wait for step 2700). The check cannot hold the night's step itself: the page has no hook for it.
if (a.body) {
  const { serve, launch, openGame } = await import('./lib/harness.mjs');
  const RULES = read('config/rules.json'), eyeH = RULES.hand.eye, fovL = RULES.hand.fov;
  if (!read('config/measure.json').tiers.includes(tier)) { console.error('--body is live play: --tier is one of ' + read('config/measure.json').tiers.join(', ')); process.exit(1); }
  const e = String(a.eye).split(',').map(Number), at = String(a.at).split(',').map(Number), ex = e[0], ez = e[e.length - 1];
  if (!(e.length >= 2 && at.length === 2 && [ex, ez, ...at].every(Number.isFinite))) { console.error('--body needs --eye x,z and --at x,z'); process.exit(1); }
  const ID = { statue: 'statue', lamplighter: 'lamp', listener: 'listener' }, ORDER = ['statue', 'lamp', 'listener'];
  const kinds = String(a.kinds).split(',').filter(Boolean);
  for (const k of kinds) if (!ID[k]) { console.error('--kinds is a list of ' + Object.keys(ID).join(', ')); process.exit(1); }
  // the box each body is looked for in: its height on the map and a half-width that holds the widest of it
  const TALL = Object.fromEntries(MAP.creatures.map((c) => [c.id, c.tall])), HALF = { statue: 0.45, lamp: 0.45, listener: 0.6 };
  const roomAt = MAP.rooms.find((r) => r.rects.some(([x0, z0, x1, z1]) => at[0] >= x0 && at[0] < x1 && at[1] >= z0 && at[1] < z1))?.id ?? null;
  const out = path.join('out/standcheck', 'body-' + tier + (a.label ? '-' + a.label : ''));
  fs.mkdirSync(path.join(ROOT, out), { recursive: true });
  const site = await serve({ dist: !!a.dist }), browser = await launch(), W = Number(a.w), H = Number(a.h);
  const dist = Math.hypot(at[0] - ex, at[1] - ez), files = {}, pageErrors = [];
  let size = null;
  const steps = {};
  try {
    for (const [name, more] of [['', {}], ['-bright', { 'look.exposure': look.exposure * 15 }]]) {
      const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, tier, tune: 0, ...more }, { width: W, height: H });
      await page.evaluate(() => window.__game.start());
      await page.waitForFunction(() => window.__game.night()?.step > 2, null, { timeout: 120000 });
      await page.keyboard.press('KeyF');
      await page.waitForFunction(() => window.__game.night().player.flashlight === false, null, { timeout: 120000 });
      if (!await page.evaluate(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [ex, ez, at[0], at[1]])) throw new Error(`the player cannot be stood at ${ex}, ${ez}`);
      // a picture of the game's own loop, copied straight after it is drawn (two pictures on, so that what was asked is in it)
      // least: the picture is not taken before the night has made this many steps (--step N: the first body at N, the next at 2N, ...). A stood body sways and the
      // Lamplighter's lamp flickers with the night's steps (src/creatures/standins.js), and a live page makes as many steps to
      // a picture as the machine's pace gives: so two runs do not take their pictures at the same step, and the step each
      // picture was taken at is written into the record (bodyStepAtPicture).
      const snap = async (file, least = 0) => {
        const got = await page.evaluate((least) => new Promise((res) => { let n = 3; const f = () => { const steps = window.__game.night()?.step ?? 0; if (steps < least || --n > 0) return requestAnimationFrame(f); const c = document.querySelector('canvas'); res({ png: c.toDataURL('image/png'), w: c.width, h: c.height, steps }); }; requestAnimationFrame(f); }), least);
        fs.writeFileSync(path.join(ROOT, out, file), Buffer.from(got.png.split(',')[1], 'base64')); size = [got.w, got.h];
        (steps[file] ??= got.steps);
        return path.join(out, file);
      };
      for (const k of kinds) {
        const id = ID[k], i = ORDER.indexOf(id);
        // the Statue's sway counts from the step it is stood at, the other two from the night's first: with --step it is stood half-way to its picture
        if (a.step) await page.waitForFunction((n) => window.__game.night().step >= n, Number(a.step) * (0.5 + kinds.indexOf(k)), { timeout: 240000 });
        const yes = await page.evaluate(([id, x, z, fx, fz]) => window.__game.stand(id, x, z, fx, fz), [id, at[0], at[1], ex, ez]);
        if (yes !== true) throw new Error(`the night would not stand the ${k} (it has woken, or the night is over)`);
        const f = files[k] ??= {};
        f['with' + name] = await snap(`${k}${name}.png`, a.step ? Number(a.step) * (1 + kinds.indexOf(k)) : 0);
        f.drawnAt ??= await page.evaluate((i) => window.__game.screen().creatures[i], i);
        await page.evaluate((i) => window.__game.leaveOut(i, true), i);
        f['empty' + name] = await snap(`${k}-empty${name}.png`);
        f['again' + name] = await snap(`${k}-empty-again${name}.png`);
        await page.evaluate((i) => window.__game.leaveOut(i, false), i);
        await page.evaluate((id) => window.__game.stand(id), id);                       // let go: the next one is alone in the picture
      }
      pageErrors.push(...errors); await page.close();
    }
  } finally { await browser.close(); await site.close(); }
  const cam = new THREE.PerspectiveCamera(fovL, size[0] / size[1], 0.05, 200);
  cam.position.set(ex, eyeH, ez); cam.lookAt(at[0], eyeH, at[1]); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const px = (x, y, z) => { const q = new THREE.Vector3(x, y, z).project(cam); return [(q.x + 1) / 2 * size[0], (1 - q.y) / 2 * size[1]]; };
  const rows = [];
  for (const k of kinds) {
    const id = ID[k], f = files[k], foot = px(at[0], 0, at[1]), top = px(at[0], TALL[id] + 0.1, at[1]);
    const wpx = HALF[id] / (dist * Math.tan(fovL * Math.PI / 360)) * (size[1] / 2);
    const rect = [Math.round(foot[0] - wpx), Math.round(top[1]), Math.round(foot[0] + wpx), Math.round(foot[1])];
    const m = py('measure', f.empty, f.with, f['empty-bright'], f['with-bright'], JSON.stringify(rect), path.join(out, `${k}.jpg`),
      `live play, ${plain(tier)}, flashlight off: empty, and with the night's own ${k} at x ${at[0]}, z ${at[1]}, ${dist.toFixed(1)} m from the eye${a.label ? ' (' + a.label + ')' : ''}`);
    const noise = py('shown', f.empty, f.again, JSON.stringify(rect)), noiseB = py('shown', f['empty-bright'], f['again-bright'], JSON.stringify(rect));
    const row = { tier, kind: k, body: "the night's own (src/creatures/standins.js)", room: roomAt, place: { x: at[0], z: at[1], metresFromEye: +dist.toFixed(2) }, eye: [ex, eyeH, ez], fov: fovL,
      picture: size.join('x'), box: rect, drawnAt: f.drawnAt?.at ?? null, shown: f.drawnAt?.shown ?? null, bodyStepAtPicture: { asDrawn: steps[`${k}.png`] ?? null, atFifteenTimesTheExposure: steps[`${k}-bright.png`] ?? null }, ...m, boxChangedByItself: { asDrawn: noise.share, atFifteenTimesTheExposure: noiseB.share } };
    rows.push(row); console.log(JSON.stringify(row));
  }
  if (pageErrors.length) console.log(JSON.stringify({ errors: pageErrors }));
  fs.writeFileSync(path.join(ROOT, out, 'record.json'), JSON.stringify({ what: "the night's own bodies in live play, flashlight off: each against the same picture without it", tier, size: size.join('x'), rows, errors: pageErrors }, null, 2) + '\n');
  process.exit(pageErrors.length ? 1 : 0);
}

// --live: the night's own stand-ins (src/creatures/standins.js) in live play, on the Play settings. The page is opened in
// live mode, a night is started, F puts the flashlight out, and for each creature that is shown (window.__game.screen()
// .creatures) the player is stood 4 to 7 m from it on a clear line, facing it (window.__game.put), and the page's picture
// is taken. The Statue stands on its plinth from the start; the Listener is waited for until it wakes (--wait seconds of
// the night, default 45); the Lamplighter wakes too late in a night to be waited for here and is left out unless shown.
// There is no picture of the same view without the creature (a test cannot take one out of the night), so the measure is
// the body against what is beside it: the mean level of a core of the body (a column 20 cm wide through the trunk) and of
// two strips at the same height 0.6 to 1.1 m to either side of it. Luminance of 255, as the page shows it.
// Written to out/standcheck/live-<setting>/<creature>.png (the whole picture), <creature>.jpg (the figure, enlarged, as
// drawn and four times brighter, with the core and the strips marked) and out/standcheck/live.json.
//   npm run standcheck -- --live [--tier quest] [--wait 45] [--label after]
// --wake: all three wake at the start of the night, so the Lamplighter is looked at too (it wakes too late otherwise).
// --from <degrees>: where the eye stands from the creature, clockwise from north (so what is behind the creature can be
// chosen: --from 120 in the court puts its dark north-west corner behind the Statue). --only statue: the Statue alone.
if (a.live) {
  const { serve, launch, openGame } = await import('./lib/harness.mjs');
  const M = read('config/measure.json'), tiers = a.tier ? [a.tier] : M.tiers, RULES = read('config/rules.json');
  const eyeH = RULES.hand.eye, fov = RULES.hand.fov, W = Number(a.w), H = Number(a.h);
  const grid = (f) => new Uint8Array(fs.readFileSync(path.join(ROOT, f)));
  const sight = grid('data/sight.u8'), freeAt = grid('data/free.u8'), NX = 600;
  const isFree = (x, z) => { for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) if (!freeAt[(Math.floor(z * 10) + dz) * NX + Math.floor(x * 10) + dx]) return false; return true; };
  const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.04); for (let i = 1; i < n; i++) { const t = i / n; if (sight[Math.floor((z0 + (z1 - z0) * t) * 10) * NX + Math.floor((x0 + (x1 - x0) * t) * 10)]) return false; } return true; };
  // the trunk of each body, in metres above its feet, as src/creatures/standins.js builds it: [low, high] of the core
  const TALL = Object.fromEntries(MAP.creatures.map((c) => [c.id, c.tall]));
  const CORE = { statue: [0.52 * TALL.statue, 0.8 * TALL.statue], lamp: [0.52 * TALL.lamp, 0.7 * TALL.lamp], listener: [0.47 * TALL.listener, 0.64 * TALL.listener] };
  const site = await serve({ dist: !!a.dist }), browser = await launch();
  const rows = [];
  for (const t of tiers) {
    const out = path.join('out/standcheck', 'live-' + t + (a.label ? '-' + a.label : ''));
    fs.mkdirSync(path.join(ROOT, out), { recursive: true });
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', tier: t, ...(a.wake ? {} : { tune: 0 }) }, { width: W, height: H });
    await page.evaluate(() => window.__game.start());
    await page.waitForFunction(() => window.__game.night()?.step > 2, null, { timeout: 120000 });
    await page.keyboard.press('KeyF');
    await page.waitForFunction(() => window.__game.night().player.flashlight === false, null, { timeout: 120000 });
    const frames = (n) => page.evaluate((k) => new Promise((res) => { const f = () => (k-- > 0 ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); }), n);
    const look = async (name) => {
      const c = (await page.evaluate(() => window.__game.screen().creatures)).find((q) => q.name === name);
      if (!c?.shown) return { tier: t, creature: name, note: 'not shown in the night at this time' };
      // a standing place: the nearest of 6, 5, 7, 4 m on a clear line, tried round the compass from the north
      let put = null;
      for (const d of [6, 5, 7, 4]) { for (let k = 0; k < 24 && !put; k++) { const g = k * Math.PI / 12 + Number(a.from ?? 0) * Math.PI / 180, x = c.at[0] + Math.sin(g) * d, z = c.at[2] - Math.cos(g) * d;
        if (x > 1 && x < 59 && z > 1 && z < 39 && isFree(x, z) && clear(x, z, c.at[0], c.at[2]) && await page.evaluate(([px, pz, fx, fz]) => window.__game.put(px, pz, fx, fz), [x, z, c.at[0], c.at[2]])) put = { x: +x.toFixed(2), z: +z.toFixed(2), d }; } if (put) break; }
      if (!put) return { tier: t, creature: name, at: c.at, note: 'no standing place on a clear line was found' };
      // The look and the picture are taken inside the page, each straight after a picture of the game's own loop is drawn:
      // after one the player is turned to where the creature is, after the next the creature's place is read and the
      // canvas is copied. So the place read is the place drawn, and a creature that walks has had one picture's time
      // (at most 1 s of the night) to move between the turn and the picture.
      const shot = path.join(out, name + '.png');
      const got = await page.evaluate(([n, px, pz]) => new Promise((res) => {
        const where = () => window.__game.screen().creatures.find((q) => q.name === n).at;
        requestAnimationFrame(() => {
          const face = where();
          window.__game.put(px, pz, face[0], face[2]);
          requestAnimationFrame(() => res({ face, at: where(), flashlight: window.__game.night().player.flashlight, png: document.querySelector('canvas').toDataURL('image/png') }));
        });
      }), [name, put.x, put.z]);
      fs.writeFileSync(path.join(ROOT, shot), Buffer.from(got.png.split(',')[1], 'base64'));
      const face = { at: got.face }, c2 = { at: got.at };
      const moved = +Math.hypot(c2.at[0] - face.at[0], c2.at[2] - face.at[2]).toFixed(2);
      if (!clear(put.x, put.z, c2.at[0], c2.at[2])) return { tier: t, creature: name, at: c2.at, eye: [put.x, put.z], movedWhileDrawn: moved, note: 'it walked out of sight before a picture of it could be taken' };
      const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 200);
      cam.position.set(put.x, eyeH, put.z); cam.lookAt(face.at[0], eyeH, face.at[2]); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      const px = (x, y, z) => { const q = new THREE.Vector3(x, y, z).project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; };
      const dist = Math.hypot(c2.at[0] - put.x, c2.at[2] - put.z), perM = (H / 2) / (dist * Math.tan(fov * Math.PI / 360));
      const [lo, hi] = CORE[name], foot = px(c2.at[0], c2.at[1], c2.at[2]), yTop = px(c2.at[0], c2.at[1] + hi, c2.at[2])[1], yLow = px(c2.at[0], c2.at[1] + lo, c2.at[2])[1];
      const core = [foot[0] - 0.1 * perM, yTop, foot[0] + 0.1 * perM, yLow].map(Math.round);
      const sides = [[foot[0] - 1.1 * perM, yTop, foot[0] - 0.6 * perM, yLow], [foot[0] + 0.6 * perM, yTop, foot[0] + 1.1 * perM, yLow]].map((b) => b.map(Math.round));
      const whole = [foot[0] - 1.3 * perM, px(c2.at[0], c2.at[1] + TALL[name] + 0.3, c2.at[2])[1], foot[0] + 1.3 * perM, foot[1] + 0.2 * perM].map(Math.round);
      const wide = [foot[0] - 0.35 * perM, yTop, foot[0] + 0.35 * perM, yLow].map(Math.round);
      const m = py('beside', shot, JSON.stringify(core), JSON.stringify(sides), JSON.stringify(whole), path.join(out, name + '.jpg'),
        `live play, ${plain(t)}, flashlight off: the night's own ${name}, ${dist.toFixed(1)} m from the eye${a.label ? ' (' + a.label + ')' : ''}`, JSON.stringify(wide));
      return { tier: t, creature: name, at: c2.at, eye: [put.x, put.z], metresFromEye: +dist.toFixed(2), movedWhileDrawn: moved, room: MAP.rooms.find((r) => r.rects.some(([x0, z0, x1, z1]) => c2.at[0] >= x0 && c2.at[0] < x1 && c2.at[2] >= z0 && c2.at[2] < z1))?.id, flashlight: got.flashlight, ...m };
    };
    const say = (r) => { rows.push(r); console.log(JSON.stringify(r)); };
    say(await look('statue'));
    if (!a.only) {
    // --wake: the three wakes are put to the start of the night (window.__game.set, for tests only), so that the Listener
    // and the Lamplighter can both be looked at in one short run
    if (a.wake) for (const k of [0, 1, 2]) if (!await page.evaluate((k) => window.__game.set('wakes.' + k, 0), k)) throw new Error('the wakes could not be set');
    // the Listener: stand out of the way in a cheap view until it wakes, then look
    const woke = await page.waitForFunction((s) => { const n = window.__game.night(); return n.over || n.creatures.find((c) => c.id === 'listener').awake || n.t > s; }, Number(a.wait ?? 45), { timeout: 600000 }).then(() => page.evaluate(() => window.__game.night())).catch(() => null);
    if (woke && !woke.over && woke.creatures.find((c) => c.id === 'listener').awake) { await frames(2); let r = null; for (let k = 0; k < 4 && !(r = await look('listener')).metresFromEye; k++); say(r); } else say({ tier: t, creature: 'listener', note: 'it did not wake within the wait' + (woke?.over ? ' (the night ended)' : '') });
    if (a.wake) { await page.waitForFunction(() => { const n = window.__game.night(); return n.over || window.__game.screen().creatures.find((q) => q.name === 'lamp')?.shown; }, null, { timeout: 180000 }).catch(() => null); await frames(2); }
    { let r = null; for (let k = 0; k < 4 && !(r = await look('lamp')).metresFromEye; k++); say(r); }
    }
    if (errors.length) console.log(JSON.stringify({ tier: t, errors }));
    await page.close();
  }
  fs.writeFileSync(path.join(ROOT, 'out/standcheck', `live${a.label ? '-' + a.label : ''}.json`), JSON.stringify({ what: "the night's own stand-ins in live play, flashlight off: a core of the body against the strips beside it, luminance of 255", size: `${W}x${H}`, rows }, null, 2) + '\n');
  console.table(rows.map((r) => ({ setting: r.tier, creature: r.creature, room: r.room, m: r.metresFromEye, body: r.bodyMeanLuminance, beside: r.besideMeanLuminance, difference: r.difference, edges: r.edgeDifference, moved: r.movedWhileDrawn, note: r.note ?? '' })));
  await browser.close(); await site.close(); process.exit(0);
}

const record = [];
for (const [id, v] of Object.entries(unit.stills)) {
  if (a.view && !String(a.view).split(',').includes(id)) continue;
  // the view's camera
  const cam = new THREE.PerspectiveCamera(60, Number(a.w) / Number(a.h), 0.05, 200);
  cam.rotation.order = 'YXZ';
  let eye, aim, fov;
  if (v.take === 'spot') { eye = v.eye; aim = v.aim; fov = v.fov; } else {
    const s = VIEWS[v.take].view(v.frame ?? 0), d = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(s.pitch, s.yaw, 0, 'YXZ'));
    eye = s.pos; aim = [s.pos[0] + d.x * 10, s.pos[1] + d.y * 10, s.pos[2] + d.z * 10]; fov = s.fov;
  }
  cam.fov = fov; cam.position.set(...eye); cam.lookAt(...aim); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const px = (x, y, z) => { const p = new THREE.Vector3(x, y, z).project(cam); return [(p.x + 1) / 2 * a.w, (1 - p.y) / 2 * a.h, p.z]; };
  const box = (x, z) => {
    // the figure's box on the picture: its feet and head on its axis, widened by its half-width at that distance
    const f = px(x, 0, z), t = px(x, tall, z), dist = Math.hypot(x - eye[0], z - eye[2]);
    const wpx = half / (dist * Math.tan(fov * Math.PI / 360)) * (a.h / 2);
    return { x0: Math.round(Math.min(f[0], t[0]) - wpx), x1: Math.round(Math.max(f[0], t[0]) + wpx), y0: Math.round(t[1]), y1: Math.round(f[1]), dist, behind: f[2] > 1 || t[2] > 1 };
  };
  const base = path.join(dir, `${id}-empty.png`), baseB = path.join(dir, `${id}-empty-bright.png`);
  still(eye, aim, fov, base, ['--creatures', '0']);
  still(eye, aim, fov, baseB, ['--creatures', '0', ...bright]);

  let places = [];
  if (a.at) { const [x, z] = String(a.at).split(',').map(Number); places = [{ x, z, ...box(x, z) }]; } else {
    for (const [x0, z0, x1, z1] of room.rects) for (let x = x0 + 1; x <= x1 - 1 + 1e-6; x += 0.5) for (let z = z0 + 1; z <= z1 - 1 + 1e-6; z += 0.5) {
      if (!free(x, z)) continue;
      const b = box(x, z);
      if (b.behind || b.dist < 2.5 || b.dist > 16 || b.x0 < a.w * 0.03 || b.x1 > a.w * 0.97 || b.y0 < a.h * 0.03 || b.y1 > a.h * 0.97) continue;
      places.push({ x, z, ...b });
    }
    if (!places.length) { console.log(JSON.stringify({ view: id, note: 'no place in this view where the whole figure would stand in the picture' })); record.push({ view: id, place: null }); continue; }
    // the darkest first: mean of the empty picture over each box
    const means = py('means', base, JSON.stringify(places.map((p) => [p.x0, p.y0, p.x1, p.y1])));
    places.forEach((p, i) => { p.mean = means[i]; });
    places.sort((p, q) => p.mean - q.mean || p.x - q.x || p.z - q.z);
  }
  let done = null;
  const tried = [];
  for (const p of places.slice(0, a.at ? 1 : Number(a.tries))) {
    const turn = Math.atan2(-(eye[0] - p.x), -(eye[2] - p.z)) * 180 / Math.PI;       // 0 degrees faces north; it faces the eye
    const stand = ['--stand', `${a.kind}@${p.x},${p.z},${turn.toFixed(1)}`];
    const withB = path.join(dir, `${id}-${a.kind}-bright.png`), withF = path.join(dir, `${id}-${a.kind}.png`);
    still(eye, aim, fov, withB, [...stand, ...bright]);
    const rect = [p.x0, p.y0, p.x1, p.y1];
    const shown = py('shown', baseB, withB, JSON.stringify(rect));
    tried.push({ x: p.x, z: p.z, boxMean: p.mean ?? null, shareOfBoxFilled: shown.share });
    if (shown.share < 0.12 && !a.at) continue;                                    // hidden behind something: the next darkest
    still(eye, aim, fov, withF, stand);
    const m = py('measure', base, withF, baseB, withB, JSON.stringify(rect), path.join(dir, `${id}-${a.kind}.jpg`), `${a.unit}, ${plain(tier)}, view ${id}, flashlight off: empty, and with a plain test figure the size of the ${a.kind} at x ${p.x}, z ${p.z}`);
    done = { view: id, tier, kind: a.kind, place: { x: p.x, z: p.z, metresFromEye: +p.dist.toFixed(2) }, box: rect, tried, ...m };
    break;
  }
  if (!done) done = { view: id, tier, kind: a.kind, place: null, tried, note: `the ${a.tries} darkest places were all hidden behind something; name one with --at x,z` };
  record.push(done);
  console.log(JSON.stringify(done));
}
fs.writeFileSync(path.join(ROOT, dir, 'record.json'), JSON.stringify({ unit: a.unit, tier, kind: a.kind, size: `${a.w}x${a.h}`, samples: Number(a.samples), views: record }, null, 2) + '\n');
process.exit(0);
