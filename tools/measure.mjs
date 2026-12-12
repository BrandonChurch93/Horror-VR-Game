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
//                                         and the triangles and draw calls of each; and the parts of each body joined
//                                         (tiers.<setting>.draw.join) against every part drawn by itself, the same way.
//                                         Written to out/measure-same.json
//   --same --grid                         the same from the middle of every room looking four ways and from both sides of
//                                         every door (152 points). Written to out/measure-same-grid.json
//   --same --why                          where the two pictures differ: which of the things left out change a byte when
//                                         each is drawn after all by itself, where in the picture, and what else it changes
//   --point a,b                           only the standing points with these names
//   --jobs 3                              pages open at once
//   --start                               the loading step (src/core/loading.js): the same two pictures with it and without it,
//                                         byte for byte, and one scripted night with it: how many programs are built when
//                                         the page says ready and how many by dawn (the same number: nothing was built in
//                                         the middle of the night). Written to out/measure-start.json. --seed 7 --speed 60
//                                         One setting alone: --start --tier quest (or desktop); --size 640x360 draws a quarter
//                                         of the pixels. Each setting opens three pages (with the step, without it, the night)
//                                         and says a line as each is ready; its table comes when the last setting ends.
//                                         The counts are those of the scripted night's page (?mode=bot), which does not make
//                                         the headset's things (src/xr); a ?mode=live page builds those as well.
//   --pace                                holding the pace (src/core/pacesteps.js, pace.js): the steps it takes for fixed lists
//                                         of picture times (no browser), then a page with ?pace=1: the drawing size steps down
//                                         on this slow machine and the picture still fills the window. out/measure-pace.json
//   --probe                               the probe page (?mode=probe) on each setting, a short walk (--frames 60 a lap): its
//                                         words as the page shows them. The times are this machine's. out/measure-probe.json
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
  if (a.point) points = points.filter((p) => String(a.point).split(',').includes(p.id));
}

const mb = (b) => +(b / 1048576).toFixed(1);
const head = () => ({ when: new Date().toISOString(), commit: execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(), gpu: !!process.env.GAME_GPU });
const keep = (name, o) => { const f = path.join(ROOT, 'out', name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 2) + '\n'); console.log('wrote', path.relative(ROOT, f)); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// --pace, first part: no browser. A machine is a number: how long a picture takes at full size, as a share of the
// pace's picture time; the time falls with the count of pixels drawn (the share squared). The same lists every run.
async function paceLists() {
  const { makeSteps } = await import('../src/core/pacesteps.js');
  const rows = [];
  for (const tier of tiers) {
    const t = SHOW.tiers[tier], p = t?.draw?.pace;
    if (!p || !t.targetFps) { rows.push({ tier, list: 'no pace on this setting', ok: true }); continue; }
    const goal = 1000 / t.targetFps, last = p.steps.length - 1;
    // cost(i): the machine's load at window i; gap: a pause of that many ms put in every 50th picture
    const run = (windows, cost, gap = 0) => {
      const s = makeSteps(p, goal), at = [];
      for (let i = 0; i < windows; i++) for (let k = 0; k < p.window; k++) { if (gap && k % 50 === 0) s.feed(gap); s.feed(goal * cost(i) * s.share * s.share); if (k === p.window - 1) at.push(s.at); }
      return { at, changes: s.changes, end: s.at, waitsFor: s.waitsFor };
    };
    const fits = (load) => { let k = 0; while (k < last && load * p.steps[k] * p.steps[k] > p.slow) k++; return k; };   // the largest size this load holds the pace at
    const add = (list, r, ok, more = {}) => rows.push({ tier, list, endsAtShare: p.steps[r.end], changes: r.changes, ...more, ok });
    let r = run(40, () => 0.8); add('holds the pace easily (0.8 of the picture time), 40 windows', r, r.changes === 0 && r.end === 0);
    r = run(40, () => 0.8, 3000); add('the same with a pause of 3 s in every 50 pictures', r, r.changes === 0 && r.end === 0);
    for (const load of [1.3, 3]) {
      r = run(600, () => load);
      const share = (k) => +(r.at.filter((x) => x === k).length / r.at.length).toFixed(3);
      // most of the time at the largest size that holds the pace (or at the smallest, if none does)
      add(`${load} times too slow at full size, 600 windows`, r, share(fits(load)) > 0.9, { windowsAtEachStep: p.steps.map((_, k) => share(k)).join(' '), waitsForWindows: r.waitsFor });
    }
    r = run(200, (i) => (i < 100 ? 1.3 : 0.8)); add('1.3 times too slow for 100 windows, then easy for 100', r, r.end === 0);
    const one = run(300, (i) => 0.7 + ((i * 7) % 11) / 10).at.join(''), two = run(300, (i) => 0.7 + ((i * 7) % 11) / 10).at.join('');
    rows.push({ tier, list: 'a load that goes up and down, 300 windows, run twice', same: one === two, ok: one === two });
  }
  return rows;
}

if (a.pace || a.start || a.probe) {
  const out = { ...head(), rows: [] };
  let ok = true;
  if (a.pace) {
    out.what = 'holding the pace: fixed lists of picture times through src/core/pacesteps.js (no browser), then a live page with ?pace=1 on this machine';
    out.rows = await paceLists();
    console.table(out.rows);
    ok = out.rows.every((r) => r.ok);
  }
  const site = await serve({ dist: !!a.dist }), browser = await launch();
  try {
    if (a.pace && !a.node) {
      out.pages = [];
      for (const tier of tiers) {
        const { page, errors } = await openGame(browser, site.url, { mode: 'live', tier, tune: 0, pace: 1, warm: 0 }, { width: W, height: H });
        await page.evaluate(() => window.__game.start());
        // The machine here is too slow to be told from a pause, so the page is handed picture times as if a display had
        // given them: slow ones until the smallest size, then fast ones until it steps up once. At each step: the size
        // the canvas draws, the size it is shown at, and that the game still draws.
        const read = () => page.evaluate(() => { const c = document.getElementById('view'), p = window.__play.pace(); return { ...p, drawn: [c.width, c.height], shown: [c.clientWidth, c.clientHeight], pictures: window.__game.clock().pictures }; });
        const feed = (dt, n) => page.evaluate(([dt, n]) => window.__play.paceFeed(dt, n), [dt, n]);
        const first = await read(), p = SHOW.tiers[tier].draw.pace, steps = [], want = (k) => [Math.floor(first.drawn[0] * p.steps[k]), Math.floor(first.drawn[1] * p.steps[k])].join('x');
        let good = first.on && first.step === 0;
        const note = async (k) => { const was = (await read()).pictures; let now = await read(); for (let i = 0; i < 60 && now.pictures < was + 2; i++) { await wait(500); now = await read(); }
          steps.push(`${now.share}: ${now.drawn.join('x')}`); good &&= now.step === k && now.drawn.join('x') === want(k) && now.shown[0] === W && now.shown[1] === H && now.pictures >= was + 2; return now; };
        let now = first;
        for (let k = 1; k < p.steps.length; k++) { await feed(first.paceMs * 3, p.window); now = await note(k); }
        await page.screenshot({ path: path.join(ROOT, `out/work/measure-pace-${tier}.png`) });
        await feed(first.paceMs * 0.5, p.window * p.calm); now = await note(p.steps.length - 2);
        const row = { tier, window: `${W}x${H}`, on: now.on, paceMs: +first.paceMs.toFixed(1), drawnFirst: first.drawn.join('x'), stepsDown: steps.slice(0, -1).join('  '), thenUp: steps[steps.length - 1], shown: now.shown.join('x'), changes: now.changes, errors: errors.length,
          ok: good && errors.length === 0 };
        out.pages.push({ ...row, errorLines: errors }); ok &&= row.ok;
        await page.close();
      }
      console.table(out.pages.map(({ errorLines, ...r }) => r));
    }
    if (a.start) {
      out.what = 'the loading step: two pictures with it and without it, and one scripted night with it (programs built at ready and by dawn)';
      for (const tier of tiers) {
        const pics = {}, readyMs = {};
        for (const warm of [1, 0]) {
          const t0 = Date.now();
          const { page, errors } = await openGame(browser, site.url, { mode: 'live', tier, tune: 0, warm }, { width: W, height: H });
          readyMs[warm] = Date.now() - t0;
          console.log(`${tier}: the page was ready ${warm ? 'with' : 'without'} the loading step after ${readyMs[warm]} ms`);   // said as it goes: a run that is stopped shows how far it came
          // The pictures are taken once the game has made its first body step, on both pages. The Statue's stand-in turns to
          // face into the court at that step (src/creatures/standins.js, R95) and stands the other way before it; whether
          // the step has run when a page says it is ready is a matter of timing, and the two pages then differed by the
          // Statue alone (MEASURED on 2d74dd7, desktop: 3,960 and 2,288 pixels of 640x360), which is not the loading step's doing.
          await page.waitForFunction(() => window.__game.clock().steps > 0);
          pics[warm] = await page.evaluate(async () => { const g = window.__game, h = []; g.loadTake('court-sweep'); for (const n of [45, 240]) { g.renderFrame(n); h.push((await g.hash()).sha256.slice(0, 16)); } return h; });
          if (errors.length) { ok = false; console.log(tier, 'errors', errors); }
          await page.close();
        }
        const { page, errors } = await openGame(browser, site.url, { mode: 'bot', bot: 'average', seed: a.seed ?? 7, nights: 1, speed: a.speed ?? 60, tune: 0, tier, warm: 1 }, { width: W, height: H });
        const at = await page.evaluate(() => ({ loaded: window.__play.loaded(), built: window.__play.built() }));
        console.log(`${tier}: the scripted night's page is ready (programs ${at.built.programs}, geometries ${at.built.geometries}, textures ${at.built.textures}); the night runs now, to dawn or 10 minutes`);
        const t0 = Date.now();
        let end = null;
        for (;;) { end = await page.evaluate(() => ({ built: window.__play.built(), nights: window.__game.nights()?.length ?? 0, t: window.__game.night()?.t ?? null, night: window.__game.nights()?.[0] ?? null, state: window.__game.night() })); if (end.nights >= 1 || Date.now() - t0 > 600000) break; await wait(1000); }
        const row = { tier, samePictures: pics[1].join() === pics[0].join(), cases: at.loaded.cases, passes: at.loaded.passes, programsBefore: at.loaded.programsBefore, programsAtReady: at.built.programs, programsAtDawn: end.built.programs,
          geometriesAtReady: at.built.geometries, geometriesAtDawn: end.built.geometries, texturesAtReady: at.built.textures, texturesAtDawn: end.built.textures, nightEnded: end.nights >= 1, loadingStepMs: at.loaded.ms, readyMsWith: readyMs[1], readyMsWithout: readyMs[0], errors: errors.length };
        row.ok = row.samePictures && row.nightEnded && row.programsAtReady === row.programsAtDawn && row.geometriesAtReady === row.geometriesAtDawn && errors.length === 0;
        out.rows.push({ ...row, pictures: pics[1], night: end.night, jobs: end.state?.jobs ?? null, errorLines: errors }); ok &&= row.ok;
        await page.close();
      }
      console.table(out.rows.map(({ pictures, errorLines, night, jobs, ...r }) => r));
    }
    if (a.probe) {
      out.what = 'the probe page on each setting, a short walk; the times are this machine\'s and say nothing about a Quest 3 or a gaming PC';
      for (const tier of tiers) {
        const { page, errors } = await openGame(browser, site.url, { mode: 'live', probe: 1, tier, warm: 1, frames: a.frames ?? 60 }, { width: W, height: H });
        const t0 = Date.now();
        let f = null;
        for (;;) { f = await page.evaluate(() => window.__play.probe?.() ?? null); if (f?.done || Date.now() - t0 > 600000) break; await wait(1000); }
        const shown = await page.evaluate(() => document.getElementById('probe')?.textContent ?? '');
        await page.screenshot({ path: path.join(ROOT, `out/work/measure-probe-${tier}.png`) });
        const row = { tier, done: !!f?.done, wordsShown: shown === f?.text && shown.length > 0, programs: f?.programs?.join(' ') ?? '', errors: errors.length };
        row.ok = row.done && row.wordsShown && f.programs[0] === f.programs[2] && errors.length === 0;
        out.rows.push({ ...row, facts: f, errorLines: errors }); ok &&= row.ok;
        console.log('\n' + (f?.text ?? 'the probe did not finish') + '\n');
        await page.close();
      }
      console.table(out.rows.map(({ facts, errorLines, ...r }) => r));
    }
  } finally { await browser.close(); await site.close(); }
  keep(a.pace ? 'measure-pace.json' : a.start ? 'measure-start.json' : 'measure-probe.json', out);
  console.log(ok ? 'PASS' : 'FAIL');
  process.exit(ok ? 0 : 1);
}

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
        const r = await page.evaluate((why) => {
          const g = window.__game, c = document.getElementById('view'), gl = c.getContext('webgl2'), play = globalThis.__play?.unseen, join = globalThis.__play?.joined;
          if (!play) return null;
          const shot = () => {
            g.renderFrame(0);
            const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4);
            gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
            const f = g.info().gl.frame;
            return { px, f: { triangles: f.triangles, calls: f.calls, shadowTriangles: f.shadow.triangles, shadowCalls: f.shadow.calls }, last: play.last(), joined: join?.last() ?? null };
          };
          const differ = (x, y) => { let n = 0, most = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d) { n++; if (d > most) most = d; } } return { bytes: n, largest: most }; };
          const cut = shot(), again = shot();
          play.test(false); const whole = shot(); play.test(true);
          // the parts of each body joined (tiers.<setting>.draw.join) against every part drawn by itself
          let apart = null;
          if (join) { join.test(false); apart = shot(); join.test(true); }
          const res = { cut: cut.f, whole: whole.f, hidden: cut.last, differs: differ(cut.px, whole.px), control: differ(cut.px, again.px),
            apart: apart && { f: apart.f, differs: differ(cut.px, apart.px), joined: cut.joined } };
          // --why, where the two pictures differ: each thing that is left out, drawn after all by itself. The ones that
          // change a byte are the ones the picture needs; where in the picture, and what else it changes (the counts).
          if (why && res.differs.bytes && play.keep) {
            const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
            const where = (x, y) => { let n = 0, most = 0, x0 = w, x1 = -1, y0 = h, y1 = -1; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d) { n++; if (d > most) most = d; const p = i >> 2, px = p % w, py = h - 1 - ((p / w) | 0); if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } } return { bytes: n, largest: most, box: n ? [x0, y0, x1, y1] : null }; };
            const names = play.names();
            res.why = { whole: where(cut.px, whole.px), size: [w, h], things: [] };
            for (let i = 0; i < names.length; i++) {
              play.keep(i); const one = shot(); play.keep(-1);
              const d = where(cut.px, one.px), toWhole = differ(one.px, whole.px);
              res.why.things.push({ thing: names[i], ...d, bytesLeftToEverything: toWhole.bytes, triangles: one.f.triangles - cut.f.triangles, calls: one.f.calls - cut.f.calls, shadowTriangles: one.f.shadowTriangles - cut.f.shadowTriangles, shadowCalls: one.f.shadowCalls - cut.f.shadowCalls });
            }
            const back = shot(); res.why.backToCut = differ(cut.px, back.px).bytes;
          }
          return res;
        }, !!a.why);
        await page.close();
        if (!r) throw new Error('this build has no switch for what is behind walls (globalThis.__play.unseen)');
        const row = { tier, point: p.id, samePicture: r.differs.bytes === 0, bytesDifferent: r.differs.bytes, largestDifference: r.differs.largest, controlBytesDifferent: r.control.bytes,
          unitsHidden: r.hidden?.hidden ?? 0, triangles: r.cut.triangles, trianglesWhole: r.whole.triangles, calls: r.cut.calls, callsWhole: r.whole.calls,
          shadowTriangles: r.cut.shadowTriangles, shadowTrianglesWhole: r.whole.shadowTriangles };
        if (r.apart) Object.assign(row, { samePictureJoined: r.apart.differs.bytes === 0, bytesDifferentJoined: r.apart.differs.bytes, joinedInPicture: r.apart.joined?.picture ?? 0, joinedInShadow: r.apart.joined?.shadow ?? 0,
          callsApart: r.apart.f.calls, shadowCalls: r.cut.shadowCalls, shadowCallsApart: r.apart.f.shadowCalls, trianglesApart: r.apart.f.triangles });
        if (r.why) row.why = r.why;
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
    out.what = 'what is behind walls left out (tiers.<setting>.draw.hideUnseen) against everything drawn, and the parts of each body joined (tiers.<setting>.draw.join) against every part drawn by itself; live mode, flashlight on: the same picture byte for byte, and the counts of each';
    const file = path.join(ROOT, a.why ? 'out/measure-same-why.json' : a.grid ? 'out/measure-same-grid.json' : 'out/measure-same.json');
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.table(out.rows);
    console.log('wrote', path.relative(ROOT, file));
    await browser.close(); await site.close(); process.exit(out.rows.every((r) => r.samePicture && r.samePictureJoined !== false) ? 0 : 1);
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
