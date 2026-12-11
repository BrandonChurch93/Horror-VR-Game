// npm run measure
// What a frame costs, in counts, for the Play settings (quest, desktop): the live page drawing the game from a fixed
// list of standing points (config/measure.json). Counts mean the same on every machine; frame times do not, and the
// machines this is written on draw in software. One table, written to out/measure.json.
//   npm run measure                       every standing point, quest and desktop
//   npm run measure -- --tier quest       one setting
//   npm run measure -- --point corridor   one standing point
//   npm run measure -- --search           the court from a ring of eyes and headings, heaviest first (to choose court-heaviest)
//   npm run measure -- --times            the older table as well: frame times in capture mode and the largest picture
//   --dist                                draw from the built site instead of src/
//   --mode capture                        the same points through capture mode (a check that live mode's counts are the drawing path's)
//   --detail                              each row carries the list of pictures and their computed bytes
//   --light                               how light each standing point is with the flashlight off: mean level of the picture
//                                         (0 to 255) and the share of it under 2 of 255. Written to out/measure-light.json,
//                                         with a sheet of the pictures (out/measure-light-<setting>.jpg needs python3 and Pillow)
//   --same                                what is behind walls left out against everything drawn: the same picture, byte for byte,
//                                         and the triangles and draw calls of each. Written to out/measure-same.json
//   --jobs 3                              pages open at once
// How a point is counted: the page is opened as ?mode=live&tier=<setting>&take=spot&eye=..&aim=.., so it is live mode's
// renderer, drawing size and settings; one frame is drawn from the point through the same drawView() the live loop
// uses, and the counts of that frame are read straight after. A fresh page for each point, so programs and textures
// are those of the start view plus this one view.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({});
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/measure.json'), 'utf8'));
const SHOW = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/showcase.json'), 'utf8'));
const tiers = a.tier ? String(a.tier).split(',') : CFG.tiers;
const [W, H] = a.size ? String(a.size).split('x').map(Number) : CFG.size;
let points = CFG.points.map((p) => ({ fov: CFG.fov, torch: a.light ? 0 : 1, ...p }));
if (a.point) points = points.filter((p) => String(a.point).split(',').includes(p.id));
if (a.search) {
  // the court (0..20 by 30..40): eyes on a grid at standing height, eight headings each
  points = [];
  for (const x of [1, 5.5, 10, 14.5, 19]) for (const z of [31, 35, 39]) for (let k = 0; k < 8; k++) {
    const h = k * Math.PI / 4;
    points.push({ id: `court@${x},${z}/${k * 45}`, what: 'search', eye: [x, 1.62, z], aim: [x + Math.sin(h) * 10, 1.5, z + Math.cos(h) * 10], fov: CFG.fov, torch: 1 });
  }
}

if (a.grid) {
  // the whole building, for --same: the middle of every room's rectangles looking four ways, and both sides of every
  // door and arch, 1 m back, looking through it and away from it
  const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
  points = [];
  const add = (id, x, z, dx, dz) => points.push({ id, what: 'grid', eye: [+x.toFixed(2), 1.62, +z.toFixed(2)], aim: [+(x + dx * 10).toFixed(2), 1.6, +(z + dz * 10).toFixed(2)], fov: CFG.fov, torch: 1 });
  for (const r of MAP.rooms) r.rects.forEach(([x0, z0, x1, z1], i) => {
    const x = (x0 + x1) / 2, z = (z0 + z1) / 2;
    [[1, 0, 'e'], [-1, 0, 'w'], [0, 1, 's'], [0, -1, 'n']].forEach(([dx, dz, n]) => add(`${r.id}${i}/${n}`, x, z, dx, dz));
  });
  for (const d of MAP.doors) for (const side of [-1, 1]) {
    const [nx, nz] = d.wall === 'h' ? [0, side] : [side, 0], x = d.x + nx, z = d.y + nz;
    add(`${d.code}${side < 0 ? 'a' : 'b'}/through`, x, z, -nx, -nz);
    add(`${d.code}${side < 0 ? 'a' : 'b'}/away`, x, z, nx, nz);
  }
}

const mb = (b) => +(b / 1048576).toFixed(1);
const site = await serve({ dist: !!a.dist });
const browser = await launch();
const out = {
  what: 'counts of one frame, live mode, from fixed standing points; texture and vertex bytes are computed from sizes and formats, not read from the card',
  when: new Date().toISOString(), commit: execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(), gpu: !!process.env.GAME_GPU,
  window: `${W}x${H}`, rows: [],
};
try {
  for (const tier of tiers) {
    const budget = SHOW.tiers[tier]?.budget ?? null;
    const todo = [...points], rows = new Map();
    const one = async (p) => {
      const { page, info, errors } = await openGame(browser, site.url, { mode: a.mode ?? 'live', tier, take: 'spot', ...(a.detail ? { counts: 'detail' } : {}), ...(a.mode === 'capture' ? { w: W, h: H } : {}), eye: p.eye.join(','), aim: p.aim.join(','), fov: p.fov, torch: p.torch }, { width: W, height: H });
      out.card = info.gl.card;
      // the first frame from a new point also draws what is drawn once (the moon's shadow map): count the second
      const [first, f] = await page.evaluate(() => { const g = window.__game; g.renderFrame(0); const one = g.info().gl.frame; g.renderFrame(0); return [one, g.info().gl.frame]; });
      if (a.same) {
        // the picture with what is behind walls left out against the picture with everything drawn: every byte, and the counts of each
        const r = await page.evaluate(() => {
          const g = window.__game, c = document.getElementById('view'), gl = c.getContext('webgl2'), play = globalThis.__play?.unseen;
          if (!play) return null;
          const shot = () => {
            g.renderFrame(0);
            const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
            gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
            const f = g.info().gl.frame;
            return { px, f: { triangles: f.triangles, calls: f.calls, shadowTriangles: f.shadow.triangles, shadowCalls: f.shadow.calls }, last: play.last() };
          };
          const differ = (x, y) => { let n = 0, most = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d) { n++; if (d > most) most = d; } } return { bytes: n, largest: most }; };
          const cut = shot(), again = shot();
          play.test(false); const whole = shot(); play.test(true);
          return { cut: cut.f, whole: whole.f, hidden: cut.last, differs: differ(cut.px, whole.px), control: differ(cut.px, again.px) };
        });
        await page.close();
        if (!r) throw new Error('this build has no switch for what is behind walls (globalThis.__play.unseen)');
        const row = { tier, point: p.id, samePicture: r.differs.bytes === 0, bytesDifferent: r.differs.bytes, largestDifference: r.differs.largest, controlBytesDifferent: r.control.bytes,
          unitsHidden: r.hidden?.hidden ?? 0, triangles: r.cut.triangles, trianglesWhole: r.whole.triangles, calls: r.cut.calls, callsWhole: r.whole.calls,
          shadowTriangles: r.cut.shadowTriangles, shadowTrianglesWhole: r.whole.shadowTriangles };
        if (errors.length) row.errors = errors;
        rows.set(p.id, row); console.log(JSON.stringify(row));
        return;
      }
      if (a.light) {
        // the picture itself, read back straight after it is drawn: luminance is 0.2126 R + 0.7152 G + 0.0722 B of the 8-bit values
        const l = await page.evaluate(() => {
          const g = window.__game, c = document.getElementById('view'), gl = c.getContext('webgl2');
          g.renderFrame(0);
          const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
          gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
          let sum = 0, under = 0;
          for (let i = 0; i < px.length; i += 4) { const v = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]; sum += v; if (v < 2) under++; }
          g.renderFrame(0);
          return { mean: sum / (w * h), under: under / (w * h), png: c.toDataURL('image/png') };
        });
        await page.close();
        const dir = path.join(ROOT, 'out/measure-light'); fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, `${tier}-${p.id}.png`), Buffer.from(l.png.split(',')[1], 'base64'));
        const row = { tier, point: p.id, meanLevel: +l.mean.toFixed(2), shareUnder2of255: +l.under.toFixed(4) };
        if (errors.length) row.errors = errors;
        rows.set(p.id, row); console.log(JSON.stringify(row));
        return;
      }
      await page.close();
      if (!f) throw new Error('this build does not report the counts of a frame (info().gl.frame): ' + errors.join(' | '));
      const row = {
        tier, point: p.id, drew: f.drew.join('x'),
        triangles: f.triangles, calls: f.calls, trianglesWhole: f.trianglesWhole,
        shadowMaps: f.shadow.maps, shadowTriangles: f.shadow.triangles, shadowCalls: f.shadow.calls,
        ...(f.outside?.calls ? { outsideTriangles: f.outside.triangles, outsideCalls: f.outside.calls } : {}),
        scenePasses: f.passes.scene, screenPasses: f.passes.screen, passes: f.passes.shadowMaps + f.passes.scene + f.passes.screen,
        programs: f.programs, textures: f.textures, texturesCounted: f.texturesCounted, textureMB: mb(f.textureBytes),
        texturesWhole: f.texturesWhole, textureWholeMB: mb(f.textureBytesWhole), geometries: f.geometries, vertexMB: mb(f.vertexBytes), points: f.points,
      };
      if (budget) {
        // over or under the working budget of this setting (config/showcase.json, tiers.<setting>.budget)
        // A headset draws the view once for each eye and the shadow maps once (three.js draws its WebXR eyes one after the
        // other). Where the budget says eyes: 2, the frame it is held against is worked out from the counted one-eye frame:
        // shadow + 2 x (the rest). COMPUTED, not counted in a headset; the two-eye frame can be counted once the VR
        // builder's session runs in this tree.
        const eyes = budget.eyes ?? 1;
        if (eyes > 1) {
          row.frameTriangles = row.shadowTriangles + eyes * (row.triangles - row.shadowTriangles);
          row.frameCalls = row.shadowCalls + eyes * (row.calls - row.shadowCalls);
        }
        const over = [];
        for (const [k, v] of Object.entries({ triangles: row.frameTriangles ?? row.triangles, calls: row.frameCalls ?? row.calls, programs: row.programs, textureMB: row.textureWholeMB, shadowMaps: row.shadowMaps, passes: row.passes })) {
          if (typeof budget[k] === 'number' && v > budget[k]) over.push(`${k} ${v} > ${budget[k]}`);
        }
        row.budget = over.length ? 'OVER: ' + over.join('; ') : 'under';
      }
      if (first.passes.shadowMaps !== f.passes.shadowMaps) row.firstFrame = { triangles: first.triangles, calls: first.calls, shadowMaps: first.passes.shadowMaps };
      if (a.detail) row.list = f.list;
      if (errors.length) row.errors = errors;
      rows.set(p.id, row);
      console.log(JSON.stringify(row));
    };
    // a few pages at a time: counts do not depend on how long a frame took
    await Promise.all(Array.from({ length: Math.max(1, Number(a.jobs ?? 3)) }, async () => { while (todo.length) await one(todo.shift()); }));
    for (const p of points) out.rows.push(rows.get(p.id));
  }
  if (a.search) out.rows.sort((x, y) => y.triangles - x.triangles);

  if (a.times) {
    // the older table: frame time for each setting on the test take in capture mode, and the largest picture this machine draws
    out.times = [];
    for (const [tier, w, h] of [['quest', 1280, 720], ['desktop', 1280, 720], ['desktop', 1920, 1080], ['film', 1920, 1080], ['film', 3840, 2160]]) {
      const { page } = await openGame(browser, site.url, { mode: 'capture', tier, take: 'court-sweep', w, h });
      const r = await page.evaluate(async () => {
        const g = window.__game, times = [];
        g.renderFrame(0); g.finish(); // first frame compiles programs: not counted
        for (let i = 1; i <= 5; i++) { const t = performance.now(); g.renderFrame(i * 40); g.finish(); times.push(performance.now() - t); }
        return { times };
      });
      const s = [...r.times].sort((x, y) => x - y);
      out.times.push({ tier, size: `${w}x${h}`, medianMs: +s[Math.floor(s.length / 2)].toFixed(1), worstMs: +s[s.length - 1].toFixed(1) });
      await page.close();
    }
    const { page } = await openGame(browser, site.url, { mode: 'capture', tier: 'film', take: 'court-sweep', w: 7680, h: 4320 });
    out.largest = await page.evaluate(() => { const gl = document.getElementById('view').getContext('webgl2'); window.__game.renderFrame(0); return { asked: '7680x4320', drew: gl.drawingBufferWidth + 'x' + gl.drawingBufferHeight }; });
    await page.close();
  }

  if (a.same) {
    out.what = 'what is behind walls left out (tiers.<setting>.draw.hideUnseen) against everything drawn, live mode, flashlight on: the same picture byte for byte, and the counts of each';
    const file = path.join(ROOT, a.grid ? 'out/measure-same-grid.json' : 'out/measure-same.json');
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.table(out.rows);
    console.log('wrote', path.relative(ROOT, file));
    await browser.close(); await site.close(); process.exit(out.rows.every((r) => r.samePicture) ? 0 : 1);
  }
  if (a.light) {
    out.what = 'how light each standing point is with the flashlight off, live mode: mean level of the picture (0 to 255) and the share of it under 2 of 255';
    const file = path.join(ROOT, 'out/measure-light.json');
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.table(out.rows);
    console.log('wrote', path.relative(ROOT, file), 'and the pictures in out/measure-light/');
    await browser.close(); await site.close(); process.exit(0);
  }
  const file = path.join(ROOT, a.search ? 'out/measure-search.json' : 'out/measure.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
  console.table(out.rows.map(({ tier, point, triangles, calls, shadowMaps, shadowTriangles, shadowCalls, frameTriangles, frameCalls, passes, programs, textures, textureMB, textureWholeMB, vertexMB, budget }) => ({ tier, point, triangles, calls, shadowMaps, shadowTriangles, shadowCalls, ...(frameTriangles !== undefined ? { frameTriangles, frameCalls } : {}), passes, programs, textures, textureMB, textureWholeMB, vertexMB, ...(budget ? { budget } : {}) })));
  if (out.times) { console.table(out.times); console.log('largest', out.largest); }
  console.log('card', out.card, '\nwrote', path.relative(ROOT, file));
} finally { await browser.close(); await site.close(); }
process.exit(0);
