// node tools/camlight.mjs [--tier quest|desktop] [--cam C9]
//   The red light of a camera reads as ONE light (request R202, mail 239 of Dec 14), in the real 3D game in the test browser.
//   The player is stood at places round one camera, looking at it, the flashlight off, and the night is held at a rules step
//   (R199) once while the light is on and once in its dark part (it is on for 1.6 s of every 2). In each picture the red pixels
//   are counted (red at 100 of 255 or more, green and blue each under four tenths of the red) and the patches they make (pixels
//   that touch, corners too). Places: in front (along the camera's dir), from either side (square to its dir, or the nearest
//   angle to that at which the player can stand in the camera's room), from under it, and the two places of the lead's sheet (picture 302) where the camera is C9.
//   Checks: with the light on every place shows red, in ONE patch; in its dark part no place shows any red; no page error.
//   Record: out/camlight[-tier].json. Sheet: out/work/camlight/[tier ]sheet.png (each place as drawn and brightened four times).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve, launch, openGame, args } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = args({ tier: '', cam: 'C9' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const dir = path.join(ROOT, 'out/work/camlight');
fs.mkdirSync(dir, { recursive: true });
const size = { width: 1280, height: 720 }, T0 = Date.now(), tag = a.tier ? a.tier + ' ' : '';
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', rules.night - 2], ['jobs.tail', 1], ['jobs.jitter', 0]];
const AIM = 0.3;      // the view is aimed this far over the camera, so that the game's aim dot in the middle of the view is not drawn on it
const SHEET = { C9: [[8.13, 2.54], [5.27, 8.98]] };       // the places of picture 302 (room builder B's sheet)

let pass = true; const checks = [], record = { tier: a.tier || 'the page\'s own', camera: a.cam, picture: size, places: [] };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const cam = map.cams.find((c) => c.code === a.cam);
if (!cam) throw new Error(`there is no camera ${a.cam}`);
const rad = cam.dir * Math.PI / 180, fx = Math.cos(rad), fz = Math.sin(rad);
const room = map.rooms.find((r) => r.id === cam.room), inRoom = ([x, z]) => room.rects.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
const off = ([x, z]) => { const d = Math.atan2(z - cam.y, x - cam.x) - rad; return Math.round(Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180 / Math.PI); };

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  await P.click();
  if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
  await P.tap('KeyF');                    // the flashlight off
  await P.pass(0.3);
  const drawn = (n) => page.evaluate((n) => new Promise((done) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : done()); f(); }), n);
  // holds the night at the next rules step at which this camera's light is on (or in its dark part), read from the game
  const lit = () => G((code) => window.__game.things().cameras.find((c) => c.code === code).on, a.cam);
  const holdTo = async (on) => {
    for (let tries = 0; tries < 12; tries++) {
      const n = (await G(() => window.__game.night().step)) + 1;
      await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: 60000 }); await drawn(3);
      if ((await lit()) === on) return await G(() => window.__game.night().step);
      await G(() => window.__game.holdAt());
    }
    throw new Error(`the light of ${a.cam} was never ${on ? 'on' : 'in its dark part'} in 12 steps`);
  };
  // in the page: the red pixels of a picture and the patches they make
  const red = (b64) => page.evaluate(async (b64) => {
    const im = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob()), c = new OffscreenCanvas(im.width, im.height), x = c.getContext('2d');
    x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, im.width, im.height).data, W = im.width, H = im.height, is = new Uint8Array(W * H);
    let n = 0, x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (let i = 0; i < W * H; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; if (r >= 100 && g < r * 0.4 && b < r * 0.4) { is[i] = 1; n++; const px = i % W, py = (i - px) / W; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } }
    const seen = new Uint8Array(W * H), patches = [];
    for (let i = 0; i < W * H; i++) if (is[i] && !seen[i]) { let k = 0; const st = [i]; seen[i] = 1; while (st.length) { const q = st.pop(), qx = q % W, qy = (q - qx) / W; k++; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const ux = qx + dx, uy = qy + dy; if (ux < 0 || uy < 0 || ux >= W || uy >= H) continue; const u = uy * W + ux; if (is[u] && !seen[u]) { seen[u] = 1; st.push(u); } } } patches.push(k); }
    return { red: n, patches: patches.sort((p, q) => q - p), box: n ? [x0, y0, x1, y1] : null };
  }, b64);
  const lights = () => G(() => window.__game.things().cameras ?? null);

  // the places: the first of each list on which the player can stand
  // a side: 3.5 m (then 2.5, 5 and 6 m) from the camera, square to its dir or, where a wall or a thing is in the way, the nearest angle to that in steps of 15 degrees down to 30
  const side = (s) => [90, 75, 60, 45, 30].flatMap((deg) => [3.5, 2.5, 5, 6].map((m) => { const q = rad + s * deg * Math.PI / 180; return [cam.x + Math.cos(q) * m, cam.y + Math.sin(q) * m]; }));
  const lists = [
    ['in front', [4, 3, 5, 2].map((m) => [cam.x + fx * m, cam.y + fz * m])],
    ['from one side', side(1)],
    ['from the other side', side(-1)],
    ['from under it', [[cam.x + fx * 0.8, cam.y + fz * 0.8], [cam.x + fx * 1.2, cam.y + fz * 1.2]]],
    ...(SHEET[a.cam] ?? []).map((p, i) => [`place ${i + 1} of the sheet`, [p]]),
  ];
  const shots = [];
  for (const [name, list] of lists) {
    let at = null;
    for (const p of list.filter(inRoom)) if (await G(([x, z, cx, cz, cy]) => window.__game.put(x, z, cx, cz, cy), [p[0], p[1], cam.x, cam.y, cam.h + AIM])) { at = [+p[0].toFixed(2), +p[1].toFixed(2)]; break; }
    if (!at) { record.places.push({ place: name, notTaken: 'the player can stand on none of the places tried in the camera\'s room: ' + list.filter(inRoom).map((p) => p.map((v) => v.toFixed(2)).join(', ')).join('; ') }); continue; }
    const row = { place: name, at, metres: +Math.hypot(at[0] - cam.x, at[1] - cam.y).toFixed(2), degreesOffItsDir: off(at) };
    for (const [part, on] of [['on', true], ['dark', false]]) {
      const step = await holdTo(on), png = await page.screenshot(), r = await red(png.toString('base64'));
      fs.writeFileSync(path.join(dir, `${tag}${a.cam} ${name}, light ${part}.png`), png);
      row[part] = { step, ...r };
      if (part === 'on') shots.push({ name, at, b64: png.toString('base64'), box: r.box });
      await G(() => window.__game.holdAt());
    }
    record.places.push(row); console.log(JSON.stringify(row));
  }
  const taken = record.places.filter((r) => !r.notTaken);
  say('the player could stand in front of the camera, on both sides of it and under it', ['in front', 'from one side', 'from the other side', 'from under it'].every((n) => taken.some((r) => r.place === n)), { notTaken: record.places.filter((r) => r.notTaken).map((r) => r.place) });
  say('with the light on, every place shows red', taken.length > 0 && taken.every((r) => r.on.red > 0), { redPixels: taken.map((r) => `${r.place} ${r.on.red}`).join('; ') });
  say('with the light on, the red of every place is ONE patch: no two red marks side by side', taken.length > 0 && taken.every((r) => r.on.patches.length === 1), { patches: taken.map((r) => `${r.place} ${r.on.patches.join('+') || 0}`).join('; ') });
  say('in its dark part no place shows any red', taken.length > 0 && taken.every((r) => r.dark.red === 0), { redPixels: taken.map((r) => `${r.place} ${r.dark.red}`).join('; ') });
  // the sheet: each place, 64 by 44 pixels round the light, eight times as large; as drawn above, brightened four times below
  if (shots.length) {
    const b64 = await page.evaluate(async ({ shots, title }) => {
      const CW = 64, CH = 44, K = 8, PAD = 26, c = new OffscreenCanvas(shots.length * CW * K, 2 * (CH * K + PAD)), x = c.getContext('2d');
      x.fillStyle = '#f4f2ea'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = false; x.font = '14px sans-serif';
      for (let i = 0; i < shots.length; i++) {
        const s = shots[i], im = await createImageBitmap(await (await fetch('data:image/png;base64,' + s.b64)).blob());
        const cx = s.box ? (s.box[0] + s.box[2]) / 2 : im.width / 2, cy = s.box ? (s.box[1] + s.box[3]) / 2 : im.height / 2;
        const sx = Math.max(0, Math.min(im.width - CW, Math.round(cx - CW / 2))), sy = Math.max(0, Math.min(im.height - CH, Math.round(cy - CH / 2)));
        x.fillStyle = '#111'; x.fillText(`${title}, ${s.name} (${s.at.join(', ')}): as drawn`, i * CW * K + 6, 18);
        x.drawImage(im, sx, sy, CW, CH, i * CW * K, PAD, CW * K, CH * K);
        x.fillText('the same, brightened four times', i * CW * K + 6, PAD + CH * K + 18);
        x.filter = 'brightness(4)'; x.drawImage(im, sx, sy, CW, CH, i * CW * K, 2 * PAD + CH * K, CW * K, CH * K); x.filter = 'none';
      }
      const blob = await c.convertToBlob({ type: 'image/png' }), buf = new Uint8Array(await blob.arrayBuffer()); let str = ''; for (let i = 0; i < buf.length; i += 32768) str += String.fromCharCode(...buf.subarray(i, i + 32768));
      return btoa(str);
    }, { shots, title: `${a.cam}, ${a.tier || 'the page\'s own setting'}` });
    fs.writeFileSync(path.join(dir, `${tag}sheet.png`), Buffer.from(b64, 'base64'));
  }
  record.lights = await lights();
  say('the page gave no error', errors.length === 0, { errors });
}
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, `out/camlight${a.tier ? '-' + a.tier : ''}.json`), JSON.stringify(record, null, 1) + '\n');
const ok = checks.filter((c) => c.ok).length;
console.log(`CAMLIGHT ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, camera ${a.cam}, ${a.tier || 'the page\'s own setting'}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/camlight${a.tier ? '-' + a.tier : ''}.json. Sheet: out/work/camlight/${tag}sheet.png.`);
