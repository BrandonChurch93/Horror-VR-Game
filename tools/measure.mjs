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
//   --light [--torch 1]                   how light each standing point is with the flashlight off (--torch 1: on): the pixels at
//                                         0, 0, 0 and the darkest pixel's level, and the mean level of the picture
//                                         (0 to 255) and the share of it under 2 of 255. Written to out/measure-light.json,
//                                         with a sheet of the pictures (out/measure-light-<setting>.jpg needs python3 and Pillow)
//   --same                                what is behind walls left out against everything drawn: the same picture, byte for byte,
//                                         and the triangles and draw calls of each; and the parts of each body joined
//                                         (tiers.<setting>.draw.join) against every part drawn by itself, the same way.
//                                         Written to out/measure-same.json. Where the two pictures differ, each pixel
//                                         is asked whether a thing that is left out is SEEN there (it is met first on a
//                                         line of sight through the pixel: the table is wrong, exit 1) or was let through
//                                         a wall by the picture with everything drawn (it is met only behind something
//                                         that is drawn, no picture from another eye shows there, and with the left-out
//                                         things casting no shadow the bytes are the same): `throughWallOnly`, the row
//                                         says "drawn through a wall", its bytes stay in it, the point does not end the
//                                         run with exit 1, and the last line counts such rows (ruled in mail 231)
//   --same --grid                         the same from the middle of every room looking four ways and from both sides of
//                                         every door (152 points). Written to out/measure-same-grid.json
//   --same --why                          where the two pictures differ: which of the things left out change a byte when
//                                         each is drawn after all by itself, where in the picture, and what else it changes
//   --point a,b                           only the standing points with these names
//   --shapes storage/crate=0              the counts with a room's piece left out that the game can show and leave out
//                                         (request R272; src/world/rooms.js, showShape), =1 shown; several, split by a comma
//   --things fuse_lever@J3=1              the counts with a loose body shown by its name (request R286; src/world/props.js),
//                                         =0 left out, =at:x:y:z:turn[:tip:roll] set at a map point, =room:lobby in another
//                                         room; several, split by a comma, done in the order written. With --probe too
//                                         (the page's own word ?things=, read in src/world/props.js; `night` there shows
//                                         every body of the night)
//   --copies all                          the counts with the copies shown (request R286; src/world/copies.js): all, or a
//                                         list by code as written there (N7=1,D2=swing:90). With --probe too.
//   --through                             things drawn through what stands in front of them, in the rooms that are seen
//                                         (ruled in mail 231: a recorded figure and no gate; exit 0 always). For each unit
//                                         seen from a standing point (a room, a placed prop or cast): the pixels where it
//                                         is drawn although every line of sight through the pixel meets it only behind
//                                         another thing. Both settings, flashlight on, the air, the glow and the fringe
//                                         off. Written to out/measure-through.json. --cap 300: at most so many pixels of
//                                         one unit are asked at a point (the rest are said as not asked). --force room:x:
//                                         the control, a unit the table leaves out made one of the seen (written to
//                                         out/work/measure-through-control.json instead). One page at a time: with three
//                                         at once the opening of a page ran out of its 30 s in two runs of two (why is
//                                         not measured; a page of this check works for minutes without a pause).
//   --jobs 3                              pages open at once (--through: 1 when not given)
//   --start                               the loading step (src/core/loading.js): the same two pictures with it and without it,
//                                         byte for byte, and one scripted night with it: how many programs are built when
//                                         the page says ready and how many by dawn (the same number: nothing was built in
//                                         the middle of the night). Written to out/measure-start.json. --seed 7 --speed 60
//                                         One setting alone: --start --tier quest (or desktop); --size 640x360 draws a quarter
//                                         of the pixels. Each setting opens three pages (with the step, without it, the night)
//                                         and says a line as each is ready; its table comes when the last setting ends.
//                                         The counts are those of the scripted night's page (?mode=bot), which does not make
//                                         the headset's things (src/xr); a ?mode=live page builds those as well.
//                                         The order of the reflection pictures is counted too: how often a face of a cube
//                                         picture was made the drawing target before the page said ready, how many of those
//                                         while the loading screen was up (all of them), and how many after ready, in the
//                                         two pictures' page and through the scripted night (none).
//   --pace                                holding the pace (src/core/pacesteps.js, pace.js): the steps it takes for fixed lists
//                                         of picture times (no browser), then a page with ?pace=1: the drawing size steps down
//                                         on this slow machine and the picture still fills the window. out/measure-pace.json
//                                         Then game time against real time (src/core/time.js, the page's loop): the game's
//                                         clock fed fixed lists of picture times (no browser), and a page in a night whose
//                                         loop is handed slow picture times as if a display had given them: the body steps
//                                         it takes against the seconds handed (60 steps are one second of the game), and the
//                                         night's own seconds. Last, the same page left to this machine's own pictures for
//                                         --seconds 10 by the browser's clock: said, and held to the same rule.
//                                         --pace --node: the lists alone, no browser.
//   --probe                               the probe page (?mode=probe) on each setting, a short walk (--frames 60 a lap): its
//                                         words as the page shows them. The times are this machine's. out/measure-probe.json
//                                         --probe --live opens ?mode=live&probe=1 instead, the page with the headset's things.
//   --cull                                the bound of the copies (src/world/copies.js: a kind of copy is left out of a
//                                         picture in which none of its shown copies lies; the lead's mail 357): the same
//                                         picture with the bound and without it, byte for byte, and the calls of each,
//                                         at every place of the probe's walk (--frames 60), at the two stills of the
//                                         start check, from one place turning past a copy until it has left the picture
//                                         on either side (--edge 18.4,0.3,34.8 the copy's middle, --from 14,37.4 the place,
//                                         --inside 2 degrees before the picture's edge to --wide 12 past it, --by 0.5 a step),
//                                         and through each camera of the tablet in a held night; each with the
//                                         bust whole, with it broken and with every copy shown. out/measure-cull.json
//                                         --only walk,stills,edge,tablet: those parts alone
//   --start, --probe, --pace wait --ready 900 seconds for a page to say it is ready (not the 90 s of the other tools: a page
//                                         with the loading step takes 50 to 90 s here alone, more with other work beside it)
//                                         and say a line each minute they wait; --limit 1800 is the seconds the scripted
//                                         night and the probe's walk may each take. A setting that stops is said in a line
//                                         `<setting>: STOPPED: ...` naming the page; the other setting still runs, the tables
//                                         still come, the last line is FAIL.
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
let points = CFG.points.map((p) => ({ fov: CFG.fov, torch: a.torch !== undefined ? Number(a.torch) : a.light ? 0 : 1, ...p }));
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

// --pace, game time against real time, first part: no browser. The game's own clock (src/core/time.js) is fed fixed lists
// of picture times, as the page's loop feeds it the seconds since the last picture. 60 body steps are one second of the
// game. What the clock itself says it does: it keeps pace down to one picture a second; a picture is counted as one
// second at most, and what is over is dropped. The rule a list is held to (`mayLose`): with every picture under 59/60 s
// no more than one step in the whole list; with pictures from 59/60 s to 1 s one step a picture; with longer pictures
// 60 steps a picture are due, give or take one a picture, and the row says how much real time was dropped.
const due = (dts) => {   // dts in seconds: the steps due by the clock's own rule, what may be lost, the real seconds dropped
  let secs = 0, counted = 0, near = 0;
  for (const d of dts) { secs += d; counted += Math.min(Math.max(d, 0), 1); if (d >= 59 / 60) near++; }
  return { seconds: secs, counted, steps: counted * 60, mayLose: 1 + near, dropped: secs - counted };
};
async function timeLists() {
  const { Clock } = await import('../src/core/time.js');
  const lists = [
    ['72 pictures a second (the Quest setting\'s pace), 10 s', Array(720).fill(1 / 72)],
    ['60 a second, 10 s', Array(600).fill(1 / 60)],
    ['30 a second, 10 s', Array(300).fill(1 / 30)],
    ['20 a second, 10 s', Array(200).fill(1 / 20)],
    ['5 a second, 10 s', Array(50).fill(1 / 5)],
    ['2 a second, 10 s', Array(20).fill(1 / 2)],
    ['uneven: 0.3 s then 0.05 s, 58 pictures', Array.from({ length: 58 }, (_, i) => (i % 2 ? 0.05 : 0.3))],
    ['60 a second with a picture of 0.8 s in every 60, 10 times', Array.from({ length: 600 }, (_, i) => (i % 60 === 59 ? 0.8 : 1 / 60))],
    ['at the limit: 1 a second, 10 s', Array(10).fill(1)],
    ['past the limit: 1 every 2 s, 10 s (half the pace is due: a picture counts as 1 s at most)', Array(5).fill(2)],
  ];
  return lists.map(([list, dts]) => {
    const c = new Clock(); let fed = 0;
    for (const d of dts) fed += c.feed(d, () => {});
    const w = due(dts), lost = +(w.steps - c.step).toFixed(3);
    return { list, pictures: dts.length, secondsFed: +w.seconds.toFixed(3), steps: c.step, gameSeconds: +(c.step / 60).toFixed(3), pace: +(c.step / 60 / w.seconds).toFixed(4),
      realSecondsDropped: +w.dropped.toFixed(3), stepsLost: lost, mayLose: w.mayLose, ok: fed === c.step && lost <= w.mayLose && lost > -1 };
  });
}

// A page opened as openGame() opens it (tools/lib/harness.mjs), with this tool's own limit (R259). openGame() gives a
// page 90 s to say it is ready; a page with the loading step takes 50 to 90 s on this machine alone and longer with
// other work beside it, so --start, --probe and --pace wait --ready seconds instead (900 when not given), over the
// whole of the opening: the page's files, the game made, ready. A line is said each minute it waits. An error names
// the setting and the page it waited for, how long, and what the loading screen said.
// counted: a count is started before any of the page's code runs: how often a face of a cube picture is made the drawing
// target (a room's reflection picture is drawn into the six faces of one, src/world/mirror.js; nothing else in the game
// draws into a cube), and whether the loading screen was up then.
const READY_S = Number(a.ready) || 900;
const LIMIT_S = Number(a.limit) || 1800;   // the scripted night of --start and the walk of --probe: seconds each may take
async function openPage(browser, base, q, size, { counted = false } = {}) {
  const name = `setting ${q.tier ?? '(none)'}, page ?${new URLSearchParams(q).toString()}`;
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  if (counted) await page.addInitScript(() => {
    const P = WebGL2RenderingContext.prototype, inner = P.framebufferTexture2D, c = window.__cube = { faces: 0, underLoading: 0, loadingUp: 0, loadingDown: 0 };
    P.framebufferTexture2D = function (target, attachment, textarget, ...rest) {
      if (textarget >= 0x8515 && textarget <= 0x851A) { c.faces++; if (document.getElementById('loading')) c.underLoading++; }   // TEXTURE_CUBE_MAP_POSITIVE_X .. NEGATIVE_Z
      return inner.call(this, target, attachment, textarget, ...rest);
    };
    let up = false;
    new MutationObserver(() => { const on = !!document.getElementById('loading'); if (on && !up) c.loadingUp++; if (!on && up) c.loadingDown++; up = on; }).observe(document, { childList: true, subtree: true });
  });
  const t0 = Date.now(), waited = () => Math.round((Date.now() - t0) / 1000), left = () => Math.max(1000, READY_S * 1000 - (Date.now() - t0));
  // how far the page is, for a line while it waits and for the error: the programs built so far (the loading step builds
  // them one after another), asked with 3 s to answer since the page may be busy
  const sofar = async () => { const n = await Promise.race([page.evaluate(() => window.__play?.built?.().programs ?? null), new Promise((r) => setTimeout(() => r(undefined), 3000))]).catch(() => undefined);
    return n === undefined ? 'the page did not answer in 3 s' : n === null ? 'the game is not made yet' : `${n} programs built so far`; };
  const said = setInterval(async () => console.log(`${name}: not ready yet after ${waited()} s (it may take ${READY_S} s); ${await sofar()}`), 60000);
  let timer = null, info = null;
  try {
    await page.goto(base + '?' + new URLSearchParams(q).toString(), { waitUntil: 'load', timeout: left() });
    await page.waitForFunction(() => window.__game, null, { timeout: left() });
    info = await Promise.race([
      page.evaluate(() => window.__game.ready),
      new Promise((_, rej) => { timer = setTimeout(() => rej(new Error('the page did not say ready')), left()); }),
    ]);
  } catch (e) {
    const screen = await Promise.race([page.evaluate(() => document.getElementById('loading')?.textContent?.trim().replace(/\s+/g, ' ').slice(0, 160) ?? null), new Promise((r) => setTimeout(() => r(undefined), 5000))]).catch(() => undefined);
    throw new Error(`the game did not become ready in ${READY_S} s (waited ${waited()} s): ${name}; `
      + (screen === undefined ? 'the page was busy and did not answer in 5 s' : (screen === null ? 'no loading screen was up' : `the loading screen said "${screen}"`) + '; ' + await sofar())
      + `; page errors: ${errors.join(' | ') || 'none'}; ${String(e.message).split('\n')[0]}`);
  } finally { clearInterval(said); clearTimeout(timer); }
  const cube = counted ? await page.evaluate(() => ({ ...window.__cube, loadingUpNow: !!document.getElementById('loading') })) : null;
  return { page, info, errors, cube, readyMs: Date.now() - t0 };
}
const openCounted = (browser, base, q, size) => openPage(browser, base, q, size, { counted: true });

if (a.pace || a.start || a.probe || a.cull) {
  const out = { ...head(), rows: [] };
  let ok = true;
  const stopped = (tier, e) => { const why = String(e?.message ?? e).split('\n')[0]; console.log(`${tier}: STOPPED: ${why}`); out.rows.push({ tier, ok: false, stopped: why }); ok = false; };
  if (a.pace) {
    out.what = 'holding the pace: fixed lists of picture times through src/core/pacesteps.js (no browser), then a live page with ?pace=1 on this machine';
    out.rows = await paceLists();
    console.table(out.rows);
    ok = out.rows.every((r) => r.ok);
    out.time = { what: 'game time against real time: the game\'s clock fed fixed lists of picture times (no browser); then a page in a night, its loop handed picture times, and left to this machine\'s own', lists: await timeLists(), pages: [] };
    console.table(out.time.lists);
    ok &&= out.time.lists.every((r) => r.ok);
  }
  const site = await serve({ dist: !!a.dist }), browser = await launch();
  try {
    if (a.pace && !a.node) {
      out.pages = [];
      for (const tier of tiers) {
        const { page, errors } = await openPage(browser, site.url, { mode: 'live', tier, tune: 0, pace: 1, warm: 0 }, { width: W, height: H });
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
      // Game time against real time on the page. A night is started; from then on every picture's time passes through a
      // tap on requestAnimationFrame (the number the page's loop, three.js's, is handed). First the tap hands out fixed
      // lists of slow picture times in place of the browser's, as --pace does for the drawing size: the same on every
      // machine. After each list: the body steps the game took and the seconds its night went on, against the seconds
      // handed. Then the tap hands on the browser's own times for --seconds by the browser's clock and only notes them:
      // what this machine does, held to the same rule (pictures over 1 s lose their time over it, and the row says so).
      // The window is small (320 by 180) so that this machine's own pictures come more than once a second; the count of
      // steps does not hang on the window.
      const lists = [['5 a second, 20 pictures', Array(20).fill(200)], ['2 a second, 8 pictures', Array(8).fill(500)],
        ['uneven: 300 ms then 50 ms, 24 pictures', Array.from({ length: 24 }, (_, i) => (i % 2 ? 50 : 300))], ['20 a second, 60 pictures', Array(60).fill(50)]];
      const small = { width: 320, height: 180 };
      for (const tier of tiers) {
        const { page, errors } = await openPage(browser, site.url, { mode: 'live', tier, tune: 0, pace: 1, warm: 0 }, small);
        await page.evaluate(() => window.__game.start());
        await page.waitForFunction(() => window.__game.night()?.phase === 'night' && window.__game.night().t > 0, null, { timeout: 180000 });
        await page.evaluate(() => {
          const raf = window.requestAnimationFrame.bind(window), t = window.__time = { queue: [], at: null, real: null, held: false, note: false, own: [] };
          // One picture of the browser's is one time for every loop of the page that asks (the game's, the pace's, the sound's).
          // What a picture is handed: the next time of the queue; with the queue empty, no time at all while `held`, and
          // else the browser's own time since its last picture. `own` notes each picture: the time it was handed and the
          // game's steps and the night's seconds before it.
          window.requestAnimationFrame = (fn) => raf((ms) => {
            if (ms !== t.real) {
              const dt = t.queue.length ? t.queue.shift() : t.held || t.real === null ? 0 : ms - t.real;
              if (t.at === null) t.at = ms;
              t.at += dt; t.real = ms;
              if (t.note) t.own.push({ ms: dt, before: window.__game.clock().steps, night: window.__game.night()?.t ?? null });
            }
            return fn(t.at);
          });
        });
        const facts = () => page.evaluate(() => { const g = window.__game, n = g.night(); return { steps: g.clock().steps, pictures: g.clock().pictures, phase: n?.phase ?? null, t: n?.t ?? null }; });
        // hold: no time passes between lists (the same time is handed again), so that what is read belongs to the list alone
        const hand = async (dts) => {
          await page.evaluate(() => { window.__time.held = true; });
          await page.waitForFunction(() => { const c = window.__game.clock(), t = window.__time; if (t.seen === c.steps) return (t.still = (t.still ?? 0) + 1) >= 3; t.seen = c.steps; t.still = 0; return false; }, null, { polling: 'raf', timeout: 180000 });
          const was = await facts();
          await page.evaluate((dts) => { window.__time.queue.push(...dts); }, dts);
          await page.waitForFunction(() => window.__time.queue.length === 0, null, { polling: 'raf', timeout: 600000 });
          await page.waitForFunction(() => { const c = window.__game.clock(), t = window.__time; if (t.seen === c.steps) return (t.still = (t.still ?? 0) + 1) >= 3; t.seen = c.steps; t.still = 0; return false; }, null, { polling: 'raf', timeout: 180000 });
          return [was, await facts()];
        };
        for (const [list, dts] of lists) {
          const [was, now] = await hand(dts), w = due(dts.map((d) => d / 1000)), steps = now.steps - was.steps, lost = +(w.steps - steps).toFixed(3);
          const row = { tier, window: '320x180', list: 'handed: ' + list, pictures: dts.length, secondsHanded: +w.seconds.toFixed(3), steps, gameSeconds: +(steps / 60).toFixed(3), nightSeconds: +(now.t - was.t).toFixed(2),
            pace: +(steps / 60 / w.seconds).toFixed(4), realSecondsDropped: +w.dropped.toFixed(3), stepsLost: lost, mayLose: w.mayLose, inTheNight: was.phase === 'night' && now.phase === 'night', errors: errors.length };
          // the night's own seconds go by the rules' quarter seconds: within one rules step of the seconds handed
          // (one step may come over from the list before: the clock keeps what is left of a step, so -1 is let through)
          row.ok = lost <= w.mayLose && lost >= -1 && row.inTheNight && Math.abs(row.nightSeconds - w.counted) <= 0.5 && errors.length === 0;
          out.time.pages.push(row); ok &&= row.ok;
        }
        // this machine's own pictures, by the browser's clock
        const secs = Number(a.seconds) || 10;   // with the lists above under 30 s of the night: before the first creature wakes
        const was = await facts();
        await page.evaluate(() => { const t = window.__time; t.own = []; t.note = true; t.held = false; });
        await wait(secs * 1000);
        const own = await page.evaluate(() => { const t = window.__time; t.note = false; return t.own; });
        const now = await facts();
        if (own.length >= 2) {
          // from the first noted picture to the last: the steps between them against the times between them
          const dts = own.slice(0, -1).map((p) => p.ms / 1000), w = due(dts), steps = own[own.length - 1].before - own[0].before, lost = +(w.steps - steps).toFixed(3), sorted = [...dts].sort((x, y) => x - y);
          const row = { tier, window: '320x180', list: `this machine's own pictures, ${secs} s`, pictures: dts.length, secondsHanded: +w.seconds.toFixed(3), steps, gameSeconds: +(steps / 60).toFixed(3), nightSeconds: +(own[own.length - 1].night - own[0].night).toFixed(2),
            pace: +(steps / 60 / w.seconds).toFixed(4), realSecondsDropped: +w.dropped.toFixed(3), stepsLost: lost, mayLose: w.mayLose, inTheNight: was.phase === 'night' && now.phase === 'night', errors: errors.length,
            picturesASecond: +(dts.length / w.seconds).toFixed(2), middlePictureMs: Math.round(sorted[sorted.length >> 1] * 1000), longestPictureMs: Math.round(sorted[sorted.length - 1] * 1000), picturesOver1s: dts.filter((d) => d > 1).length };
          // the night's own seconds between the same two pictures, within one rules step of the game's seconds
          row.ok = lost <= w.mayLose && lost >= -1 && row.inTheNight && Math.abs(row.nightSeconds - row.gameSeconds) <= 0.5 && errors.length === 0;
          out.time.pages.push(row); ok &&= row.ok;
        } else { out.time.pages.push({ tier, list: `this machine's own pictures, ${secs} s`, pictures: own.length, ok: false, why: 'fewer than two pictures came' }); ok = false; }
        if (errors.length) console.log(tier, 'errors', errors);
        await page.close();
      }
      console.table(out.time.pages);
    }
    if (a.start) {
      out.what = 'the loading step: two pictures with it and without it, and one scripted night with it (programs built at ready and by dawn); the reflection pictures\' cube faces counted against the loading screen';
      for (const tier of tiers) { try {
        const pics = {}, readyMs = {}, cube = {};
        for (const warm of [1, 0]) {
          const t0 = Date.now();
          const { page, errors, cube: c } = await openCounted(browser, site.url, { mode: 'live', tier, tune: 0, warm }, { width: W, height: H });
          cube[warm] = c;
          readyMs[warm] = Date.now() - t0;
          console.log(`${tier}: the page was ready ${warm ? 'with' : 'without'} the loading step after ${readyMs[warm]} ms`);   // said as it goes: a run that is stopped shows how far it came
          // The pictures are taken once the game has made its first body step, on both pages. The Statue's stand-in turns to
          // face into the court at that step (src/creatures/standins.js, R95) and stands the other way before it; whether
          // the step has run when a page says it is ready is a matter of timing, and the two pages then differed by the
          // Statue alone (MEASURED on 2d74dd7, desktop: 3,960 and 2,288 pixels of 640x360), which is not the loading step's doing.
          await page.waitForFunction(() => window.__game.clock().steps > 0);
          pics[warm] = await page.evaluate(async () => { const g = window.__game, h = []; g.loadTake('court-sweep'); for (const n of [45, 240]) { g.renderFrame(n); h.push((await g.hash()).sha256.slice(0, 16)); } return h; });
          cube[warm].after = await page.evaluate(() => window.__cube.faces) - cube[warm].faces;   // cube faces drawn since ready, the two pictures among it
          if (errors.length) { ok = false; console.log(tier, 'errors', errors); }
          await page.close();
        }
        const { page, errors, cube: nightCube } = await openCounted(browser, site.url, { mode: 'bot', bot: 'average', seed: a.seed ?? 7, nights: 1, speed: a.speed ?? 60, tune: 0, tier, warm: 1 }, { width: W, height: H });
        const at = await page.evaluate(() => ({ loaded: window.__play.loaded(), built: window.__play.built() }));
        console.log(`${tier}: the scripted night's page is ready (programs ${at.built.programs}, geometries ${at.built.geometries}, textures ${at.built.textures}); the night runs now, to dawn or ${LIMIT_S} s`);
        const t0 = Date.now();
        let end = null, said = 1;
        for (;;) { end = await page.evaluate(() => ({ built: window.__play.built(), nights: window.__game.nights()?.length ?? 0, t: window.__game.night()?.t ?? null, night: window.__game.nights()?.[0] ?? null, state: window.__game.night() })); if (end.nights >= 1 || Date.now() - t0 > LIMIT_S * 1000) break;
          if (Date.now() - t0 >= said * 60000) { console.log(`${tier}: the night is at ${end.t} s of the game after ${Math.round((Date.now() - t0) / 1000)} s here`); said++; } await wait(1000); }
        const row = { tier, samePictures: pics[1].join() === pics[0].join(), cases: at.loaded.cases, passes: at.loaded.passes, programsBefore: at.loaded.programsBefore, programsAtReady: at.built.programs, programsAtDawn: end.built.programs,
          geometriesAtReady: at.built.geometries, geometriesAtDawn: end.built.geometries, texturesAtReady: at.built.textures, texturesAtDawn: end.built.textures, nightEnded: end.nights >= 1, loadingStepMs: at.loaded.ms, readyMsWith: readyMs[1], readyMsWithout: readyMs[0], errors: errors.length };
        // The order of the reflection pictures (cube faces made the drawing target): with the loading step, all of them
        // before ready and under the loading screen, which is down at ready; none after, in the two pictures or in the night.
        // (A test tool's page without the step puts no loading screen up: its count is said, not judged.)
        const nightAfter = await page.evaluate(() => window.__cube.faces) - nightCube.faces;
        Object.assign(row, { cubeFacesByReady: cube[1].faces, underTheLoadingScreen: cube[1].underLoading, afterReady: cube[1].after, loadingScreenDownAtReady: !cube[1].loadingUpNow && cube[1].loadingUp === 1 && cube[1].loadingDown === 1,
          nightCubeFacesByReady: nightCube.faces, nightUnderTheLoadingScreen: nightCube.underLoading, cubeFacesInTheNight: nightAfter, cubeFacesWithoutTheStep: cube[0].faces });
        row.mirrorOk = row.cubeFacesByReady > 0 && row.underTheLoadingScreen === row.cubeFacesByReady && row.afterReady === 0 && row.loadingScreenDownAtReady
          && row.nightCubeFacesByReady > 0 && row.nightUnderTheLoadingScreen === row.nightCubeFacesByReady && row.cubeFacesInTheNight === 0;
        row.ok = row.samePictures && row.nightEnded && row.programsAtReady === row.programsAtDawn && row.geometriesAtReady === row.geometriesAtDawn && row.mirrorOk && errors.length === 0;
        out.rows.push({ ...row, pictures: pics[1], night: end.night, jobs: end.state?.jobs ?? null, errorLines: errors }); ok &&= row.ok;
        await page.close();
      } catch (e) { stopped(tier, e); } }   // a setting that stops is said and gets its row; the next setting still runs and the tables still come
      const MIRROR = ['cubeFacesByReady', 'underTheLoadingScreen', 'afterReady', 'loadingScreenDownAtReady', 'nightCubeFacesByReady', 'nightUnderTheLoadingScreen', 'cubeFacesInTheNight', 'cubeFacesWithoutTheStep', 'mirrorOk'];
      console.table(out.rows.map(({ pictures, errorLines, night, jobs, stopped: why, ...r }) => Object.fromEntries(Object.entries(r).filter(([k]) => !MIRROR.includes(k)))));
      console.table(out.rows.map((r) => Object.fromEntries([['tier', r.tier], ...MIRROR.map((k) => [k, r[k]])])));
    }
    if (a.cull) {
      out.what = 'the bound of the copies: the same picture with it and without it, byte for byte, and the calls of each';
      const only = a.only ? String(a.only).split(',') : ['walk', 'stills', 'edge', 'moved', 'tablet'], frames = Number(a.frames ?? 60);
      const BUST = 'plaster_bust@N19', PIECES = 'N19/broken';
      // the three states of the copies, one after the other: [name, the words for __play.props.say, the words for __play.copies.say]
      const STATES = [['as the page has it, the bust whole', '', ''], ['the bust broken', `${BUST}=0`, `${PIECES}=1`], ['every copy shown', `${BUST}=0`, `all=1,${PIECES}=1`]];
      // In the page: draw() draws one picture; the picture and its counts are read back with the bound and without it;
      // where the two differ, with the bound once more (the control: is the picture the same twice?); and (blank) with
      // no copy drawn at all, which says whether a copy lies in the picture.
      const TOOL = `(() => {
        const c = document.getElementById('view'), gl = c.getContext('webgl2'), cp = globalThis.__play.copies;
        const read = () => { const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
        const differ = (x, y) => { let n = 0; for (let i = 0; i < x.length; i += 4) if (x[i] !== y[i] || x[i + 1] !== y[i + 1] || x[i + 2] !== y[i + 2] || x[i + 3] !== y[i + 3]) n++; return n; };
        const frame = () => { const f = window.__game.info().gl.frame; return { calls: f.calls, triangles: f.triangles, shadowCalls: f.shadow.calls }; };
        globalThis.__cull = {
          state(things, copies) { cp.cull(true); cp.blank(false); if (things) globalThis.__play.props.say(things); cp.say(copies); return cp.kinds().map((k) => k.kind + ' ' + k.shown + ' of ' + k.copies).join(', '); },
          three(draw, blank = false) {
            cp.cull(true); draw();                                   // once unmeasured: a first picture also draws shadow maps that the next ones keep
            draw(); const on = read(), fOn = frame();
            cp.cull(false); draw(); const off = read(), fOff = frame();
            cp.cull(true);
            const r = { on: fOn, off: fOff, pixelsThatDiffer: differ(on, off), control: 0 };
            if (r.pixelsThatDiffer) { draw(); r.control = differ(on, read()); }   // the control, where they differ: the picture with the bound once more
            if (blank) { cp.blank(true); draw(); r.pixelsOfCopies = differ(on, read()); cp.blank(false); }
            return r;
          },
          // the counts of a picture with no copy drawn at all
          none(draw) { cp.blank(true); draw(); const f = frame(); cp.blank(false); return f; },
        };
      })()`;
      const two = (f, eyes = 2) => f.shadowCalls + eyes * (f.calls - f.shadowCalls);   // a frame for two eyes: the view twice, the shadow maps once
      for (const tier of tiers) { try {
        const eyes = SHOW.tiers[tier].budget?.eyes ?? 1, row = { tier, eyes, parts: {} }; let good = true;
        if (only.includes('walk') || only.includes('edge') || only.includes('moved')) {
          // the probe's page with a walk of its own of four pictures; the 60 places are drawn below by the test's own call
          const { page, errors } = await openPage(browser, site.url, { mode: 'probe', tier, warm: 0, frames: 2 }, { width: W, height: H });
          await page.waitForFunction(() => window.__play.probe?.()?.done, null, { timeout: LIMIT_S * 1000 });
          await page.evaluate(TOOL);
          if (only.includes('walk')) for (const [name, things, copies] of STATES) {
            const shown = await page.evaluate(([t, c]) => globalThis.__cull.state(t, c), [things, copies]);
            const r = [], t0 = Date.now();
            for (let n = frames; n < frames * 2; n++) { r.push({ at: n % frames, ...(await page.evaluate(([n, frames]) => globalThis.__cull.three(() => globalThis.__play.probeDraw(n, 0, frames)), [n, frames])) });
              if (r.length % 20 === 0) console.log(`${tier}, the probe's walk, ${name}: ${r.length} of ${frames} places after ${Math.round((Date.now() - t0) / 1000)} s`); }
            const worstOff = r.reduce((x, y) => (two(y.off, eyes) > two(x.off, eyes) ? y : x)), worstOn = r.reduce((x, y) => (two(y.on, eyes) > two(x.on, eyes) ? y : x));
            const part = { state: name, shown, places: r.length, differ: r.filter((x) => x.pixelsThatDiffer).map((x) => x.at), controlDiffers: r.filter((x) => x.control).map((x) => x.at),
              placesWithFewerCalls: r.filter((x) => x.on.calls < x.off.calls).length,
              worstWithout: { at: worstOff.at, viewCalls: worstOff.off.calls, shadowCalls: worstOff.off.shadowCalls, frameCalls: two(worstOff.off, eyes), withTheBoundThere: two(worstOff.on, eyes) },
              worstWith: { at: worstOn.at, viewCalls: worstOn.on.calls, shadowCalls: worstOn.on.shadowCalls, frameCalls: two(worstOn.on, eyes) }, rows: r };
            part.ok = !part.differ.length && !part.controlDiffers.length;
            (row.parts.walk ??= []).push(part); good &&= part.ok;
            console.log(`${tier}, the probe's walk, ${name} (${shown}): ${part.places} places, ${part.differ.length} differ${part.differ.length ? ' (' + part.differ.join(', ') + ')' : ''}, control differs at ${part.controlDiffers.length}; fewer calls at ${part.placesWithFewerCalls}; worst place without the bound: picture ${part.worstWithout.at}, ${part.worstWithout.frameCalls} calls a frame for ${eyes} eye(s), with it there ${part.worstWithout.withTheBoundThere}; worst with it: picture ${part.worstWith.at}, ${part.worstWith.frameCalls}`);
          }
          if (only.includes('edge')) {
            // one place, the eye turning so that a copy leaves the picture on its left and on its right: at every
            // step the same bytes; the last step at which the copy still has pixels in the picture (the very edge) and
            // the first at which the bound leaves it out
            const mid = String(a.edge ?? '18.4,0.3,34.8').split(',').map(Number), from = String(a.from ?? '14,37.4').split(',').map(Number), cfg = CFG.probe;
            const shown = await page.evaluate(([t, c]) => globalThis.__cull.state(t, c), [`${BUST}=0`, `all=0,${PIECES}=1`]);   // the pieces of the bust and no other copy
            const to = Math.atan2(-(mid[0] - from[0]), -(mid[2] - from[1])), half = Math.atan(Math.tan(cfg.fov * Math.PI / 360) * W / H) * 180 / Math.PI;
            const steps = [], wide = Number(a.wide ?? 12), inside = Number(a.inside ?? 2), by = Number(a.by ?? 0.5); for (const side of [-1, 1]) for (let d = half - inside; d <= half + wide + 0.001; d += by) steps.push({ side, degrees: +d.toFixed(2) });
            const r = [], t0 = Date.now();
            for (const s of steps) { r.push(await page.evaluate(([s, to, from, eye, fov]) => {
              const v = { t: 0, pos: [from[0], eye, from[1]], yaw: to + s.side * s.degrees * Math.PI / 180, pitch: 0, fov, torch: { on: true, yaw: 0, pitch: 0 }, flags: undefined };
              return { ...s, ...globalThis.__cull.three(() => globalThis.__play.probeDraw(v, 0), true) };
            }, [s, to, from, cfg.eye, cfg.fov]));
              if (r.length % 10 === 0) console.log(`${tier}, turning past a copy: ${r.length} of ${steps.length} places after ${Math.round((Date.now() - t0) / 1000)} s`); }
            const sides = [-1, 1].map((side) => {
              // pixels of the copy: those that change when no copy is drawn, so its shadow in the picture counts too;
              // left out of the view: the view's own calls (all but the shadow maps') are fewer with the bound
              const view = (f) => f.calls - f.shadowCalls;
              const l = r.filter((x) => x.side === side), seen = l.filter((x) => x.pixelsOfCopies), cut = l.filter((x) => view(x.on) < view(x.off));
              return { side: side < 0 ? 'the copy leaves on the right of the picture' : 'the copy leaves on the left of the picture', steps: l.length,
                lastWithPixels: seen.length ? { degrees: seen.at(-1).degrees, pixels: seen.at(-1).pixelsOfCopies } : null, firstLeftOutOfTheView: cut.length ? cut[0].degrees : null,
                leftOutOfTheViewWithPixelsOfIt: l.filter((x) => x.pixelsOfCopies && view(x.on) < view(x.off)).length,
                leftOutOfAShadowMap: l.filter((x) => x.on.shadowCalls < x.off.shadowCalls).length };
            });
            const part = { state: 'the pieces of the broken bust and no other copy', shown, from, copyMiddle: mid, halfPictureDegrees: +half.toFixed(2), places: r.length, differ: r.filter((x) => x.pixelsThatDiffer).map((x) => `${x.side}:${x.degrees}`), controlDiffers: r.filter((x) => x.control).length, sides, rows: r };
            part.ok = !part.differ.length && !part.controlDiffers && sides.every((s) => s.lastWithPixels && s.firstLeftOutOfTheView !== null);   // the same picture at every step, and the copy does leave the view
            row.parts.edge = part; good &&= part.ok;
            console.log(`${tier}, turning past a copy (${shown}): ${part.places} places, ${part.differ.length} differ, control differs at ${part.controlDiffers}; ` + sides.map((s) => `${s.side}: last pixels of it at ${s.lastWithPixels?.degrees} degrees off the middle (${s.lastWithPixels?.pixels} pixels), first left out of the view at ${s.firstLeftOutOfTheView}, left out of a shadow map at ${s.leftOutOfAShadowMap} of ${s.steps}`).join('; '));
            // a picture of the copy at the very edge, for the eye
            const at = r.filter((x) => x.side === 1 && x.pixelsOfCopies).at(-1);
            if (at) { const b64 = await page.evaluate(([to, from, eye, fov, off]) => { globalThis.__play.probeDraw({ t: 0, pos: [from[0], eye, from[1]], yaw: to + off * Math.PI / 180, pitch: 0, fov, torch: { on: true, yaw: 0, pitch: 0 }, flags: undefined }, 0); return window.__game.png(); }, [to, from, cfg.eye, cfg.fov, at.degrees]);
              fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, `out/work/measure-cull-edge-${tier}.png`), Buffer.from(b64, 'base64')); }
          }
          if (only.includes('moved')) {
            // one place, the eye still: a copy placed elsewhere, turned and tipped, left out, shown again, and a copy of a
            // kind with many copies brought into the picture. After every change: the same bytes with the bound and
            // without it; the kind's sphere holds the copy's place; in the picture the kind is drawn, behind the eye it is
            // left out of the view; left out altogether it costs no call (the counts of a picture with no copy drawn).
            const from = [14, 37.4], mid = [18.4, 0.3, 34.8], cfg = CFG.probe, to = Math.atan2(-(mid[0] - from[0]), -(mid[2] - from[1]));
            const shown = await page.evaluate(([t, c]) => globalThis.__cull.state(t, c), [`${BUST}=0`, `all=0,${PIECES}=1`]);
            const many = await page.evaluate(() => { const l = globalThis.__play.copies.list(), k = globalThis.__play.copies.kinds().filter((k) => k.copies > 1 && k.kind !== 'leaf').sort((x, y) => y.copies - x.copies)[0]; return k ? { kind: k.kind, code: l.find((c) => c.kind === k.kind).code, copies: k.copies } : null; });
            // [what is done, the words for __play.copies.say, the copy looked at, where it must be: 'in' the picture, 'behind' the eye, 'out' (not shown)]
            const STEPS = [
              ['the pieces of the bust at home, in the middle of the picture', `${PIECES}=home`, PIECES, 'in'],
              ['moved behind the eye', `${PIECES}=at:11.4:0.3:39:0`, PIECES, 'behind'],
              ['moved back into the picture at another place, turned, tipped and rolled', `${PIECES}=at:17:0.6:36:40:90:20`, PIECES, 'in'],
              ['left out', `${PIECES}=0`, PIECES, 'out'],
              ['shown again where it was left', `${PIECES}=1`, PIECES, 'in'],
              ['left out again', `${PIECES}=0`, PIECES, 'out'],
              ...(many ? [
                [`one copy of a kind with ${many.copies} copies (${many.kind}, ${many.code}) shown and placed behind the eye, no other copy shown`, `${many.code}=1,${many.code}=at:11.4:0.3:39:0`, many.code, 'behind'],
                ['the same copy thrown into the picture: placed there, tipped', `${many.code}=at:17.5:0.5:35.6:30:80:0`, many.code, 'in'],
                ['a second look after it is moved a hand\'s width', `${many.code}=at:17.6:0.5:35.6:30:80:0`, many.code, 'in'],
                ['back home and left out', `${many.code}=home,${many.code}=0`, many.code, 'out'],
              ] : []),
            ];
            const r = [];
            for (const [what, words, code, where] of STEPS) {
              const x = await page.evaluate(([words, code, to, from, eye, fov]) => {
                const cp = globalThis.__play.copies; cp.say(words);
                const v = { t: 0, pos: [from[0], eye, from[1]], yaw: to, pitch: 0, fov, torch: { on: true, yaw: 0, pitch: 0 }, flags: undefined }, draw = () => globalThis.__play.probeDraw(v, 0);
                const three = globalThis.__cull.three(draw, true), none = globalThis.__cull.none(draw), c = cp.at(code), k = cp.kinds().find((k) => k.kind === c.kind);
                return { ...three, none, copy: { shown: c.shown, at: c.at }, kind: k.kind, shownOfTheKind: k.shown, bound: k.bound,
                  placeInsideTheBound: k.bound ? Math.hypot(k.bound[0] - c.at[0], k.bound[1] - c.at[1], k.bound[2] - c.at[2]) <= k.bound[3] : null };
              }, [words, code, to, from, cfg.eye, cfg.fov]);
              const view = (f) => f.calls - f.shadowCalls;
              x.what = what; x.where = where;
              x.ok = !x.pixelsThatDiffer && !x.control && (where === 'in' ? x.pixelsOfCopies > 0 && view(x.on) === view(x.off) && x.placeInsideTheBound === true
                : where === 'behind' ? x.pixelsOfCopies === 0 && view(x.on) < view(x.off) && x.placeInsideTheBound === true
                : x.bound === null && x.on.calls === x.off.calls && x.on.calls === x.none.calls && x.pixelsOfCopies === 0);
              r.push(x);
              console.log(`${tier}, a copy moved, ${what}: ${x.pixelsThatDiffer} pixels differ (control ${x.control}), pixels of copies ${x.pixelsOfCopies}, calls ${x.off.calls} without the bound, ${x.on.calls} with it, ${x.none.calls} with no copy drawn; the sphere ${x.bound ? x.bound.map((n) => +n.toFixed(3)).join(' ') + (x.placeInsideTheBound ? ' holds the copy\'s place' : ' DOES NOT hold the copy\'s place') : 'none (no copy of the kind shown)'}: ${x.ok ? 'ok' : 'NOT ok'}`);
            }
            await page.evaluate(([t, c]) => globalThis.__cull.state(t, c), ['', `${PIECES}=home`]);
            const part = { state: 'a copy moved, turned, left out and shown again, the eye still', shown, from, places: r.length, differ: r.filter((x) => x.pixelsThatDiffer).map((x) => x.what), controlDiffers: r.filter((x) => x.control).length, notOk: r.filter((x) => !x.ok).map((x) => x.what), rows: r };
            part.ok = r.every((x) => x.ok);
            row.parts.moved = part; good &&= part.ok;
            console.log(`${tier}, a copy moved: ${part.places} changes, ${part.differ.length} differ, ${part.notOk.length} not as they must be`);
          }
          if (errors.length) { good = false; row.errors = errors; console.log(tier, 'errors', errors); }
          await page.close();
        }
        if (only.includes('stills')) {
          // the two stills of the start check (--start): the live page, frames 45 and 240 of the take court-sweep
          const { page, errors } = await openPage(browser, site.url, { mode: 'live', tier, tune: 0, warm: 0 }, { width: W, height: H });
          await page.waitForFunction(() => window.__game.clock().steps > 0);
          await page.evaluate(TOOL);
          for (const [name, things, copies] of STATES) {
            const shown = await page.evaluate(([t, c]) => globalThis.__cull.state(t, c), [things, copies]);
            const r = await page.evaluate(() => { const g = window.__game; g.loadTake('court-sweep'); return [45, 240].map((n) => ({ frame: n, ...globalThis.__cull.three(() => g.renderFrame(n), true) })); });
            const part = { state: name, shown, places: r.length, differ: r.filter((x) => x.pixelsThatDiffer).map((x) => x.frame), controlDiffers: r.filter((x) => x.control).map((x) => x.frame), rows: r };
            part.ok = !part.differ.length && !part.controlDiffers.length;
            (row.parts.stills ??= []).push(part); good &&= part.ok;
            console.log(`${tier}, the start check's stills, ${name}: ${r.map((x) => `frame ${x.frame}: ${x.pixelsThatDiffer} pixels differ (control ${x.control}), calls ${x.off.calls} without the bound, ${x.on.calls} with it (a frame for ${eyes} eye(s): ${two(x.off, eyes)}, ${two(x.on, eyes)}), pixels of copies ${x.pixelsOfCopies}`).join('; ')}`);
          }
          if (errors.length) { good = false; row.errors = [...(row.errors ?? []), ...errors]; console.log(tier, 'errors', errors); }
          await page.close();
        }
        if (only.includes('tablet')) {
          // through each camera of the tablet, in a held night (as tools/feed.mjs holds it): the whole window with the
          // tablet up, with the bound, with it once more, without it, and with no copy drawn
          const { playing } = await import('./lib/play.mjs');
          const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: a.seed ?? 1, tier }, { width: 960, height: 540 });
          const P = await playing(page), { G } = P, cams = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).cams;
          for (const k of [0, 1, 2]) await G((k) => window.__game.set('wakes.' + k, 1e6), k);
          const pictures = async (n) => { const p = (await P.now()).pictures; await page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: 300000 }); };
          let at = 0;
          const hold = async (n) => { at = n; await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.screen().phase === 'night' && window.__game.night().step >= n, n, { timeout: 600000 }); await pictures(2); };
          const again = async () => { await pictures(1); const d = await G(() => window.__game.screen().feed.drawn); if (!(await G(() => window.__game.feedAgain()))) throw new Error('the tablet is down: no camera picture to draw again');
            await page.waitForFunction((to) => window.__game.screen().feed.drawn >= to, d + 1, { timeout: 300000 }); await pictures(1); };
          const shot = async () => { await again(); return { png: await page.screenshot({ type: 'png', timeout: 180000 }), feed: await G(() => { const f = window.__game.screen().feed; return { calls: f.calls, triangles: f.triangles }; }) }; };
          await G((n) => window.__game.holdAt(n), 40); await P.click(); await hold(40);
          await P.tap('Tab'); await hold(at + 8);
          if ((await G(() => window.__game.night().player.tablet)) !== true) throw new Error('the tablet did not come up');
          const shown = await G(([c]) => { const cp = globalThis.__play.copies; cp.say(c); return cp.kinds().map((k) => k.kind + ' ' + k.shown + ' of ' + k.copies).join(', '); }, [STATES[2][2]]);
          // The dust in the flashlight's beam is not drawn in this test. It is in the player's own view only (a camera's
          // picture leaves it out), and in a held night one speck of it changed one pixel beside the tablet from picture
          // to picture by itself (found Dec 15: 11 of 33 pictures taken with nothing switched differed from the first of their camera in
          // one pixel; none of 18 without the specks), which made the picture with the bound differ from itself.
          const dustOff = await G(() => { let n = 0; globalThis.__play.copies.group.parent.traverse((o) => { if (o.name === 'dust') { o.geometry.setDrawRange(0, 0); n++; } }); return n; });
          if (dustOff !== 1) throw new Error(`the dust of the player's view was not found (${dustOff})`);
          const r = [];
          for (let k = 1; k <= cams.length; k++) {
            await P.tap('Digit' + k); await hold(at + 8);
            if ((await G(() => window.__game.night().player.cam)) !== k - 1) throw new Error(`camera ${k} did not come up`);
            await G(() => globalThis.__play.copies.cull(true)); const on = await shot(), twice = await shot();
            await G(() => globalThis.__play.copies.cull(false)); const off = await shot();
            await G(() => { globalThis.__play.copies.cull(true); globalThis.__play.copies.blank(true); }); const none = await shot();
            await G(() => globalThis.__play.copies.blank(false));
            const one = { camera: k, name: cams[k - 1].name, same: on.png.equals(off.png), control: on.png.equals(twice.png), aCopyInThePicture: !on.png.equals(none.png), cameraCallsWith: on.feed.calls, cameraCallsWithout: off.feed.calls, cameraCallsWithNoCopy: none.feed.calls };
            if (!one.same) {
              // a camera whose picture differs: both pictures kept (out/work), and the kinds that
              // make the difference (the bound taken off one kind at a time: the picture is then that without the bound)
              fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
              fs.writeFileSync(path.join(ROOT, `out/work/measure-cull-tablet-${tier}-camera${k}-with.png`), on.png); fs.writeFileSync(path.join(ROOT, `out/work/measure-cull-tablet-${tier}-camera${k}-without.png`), off.png);
              one.kinds = [];
              for (const kind of await G(() => globalThis.__play.copies.kinds().filter((q) => q.shown).map((q) => q.kind))) {
                await G((kind) => globalThis.__play.copies.cull(false, kind), kind); const s = await shot(); await G((kind) => globalThis.__play.copies.cull(true, kind), kind);
                if (!s.png.equals(on.png)) one.kinds.push({ kind, asWithout: s.png.equals(off.png), cameraCalls: s.feed.calls, bound: await G((kind) => globalThis.__play.copies.kinds().find((q) => q.kind === kind).bound, kind) });
              }
            }
            r.push(one); console.log(`${tier}, tablet, ` + JSON.stringify(one));
            if (k === 4) { fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, `out/work/measure-cull-tablet-${tier}.png`), on.png); }
          }
          const part = { state: STATES[2][0] + ' in a held night', shown, window: '960x540', dust: 'the specks in the flashlight beam of the player\'s own view are not drawn in this test', places: r.length, differ: r.filter((x) => !x.same).map((x) => x.camera), controlDiffers: r.filter((x) => !x.control).map((x) => x.camera), camerasWithACopyInThePicture: r.filter((x) => x.aCopyInThePicture).length, rows: r };
          part.ok = !part.differ.length && !part.controlDiffers.length && part.camerasWithACopyInThePicture > 0;
          row.parts.tablet = part; good &&= part.ok;
          if (errors.length) { good = false; row.errors = [...(row.errors ?? []), ...errors]; console.log(tier, 'errors', errors); }
          await page.close();
        }
        row.ok = good; out.rows.push(row); ok &&= good;
      } catch (e) { stopped(tier, e); } }
      console.table(out.rows.flatMap((r) => Object.entries(r.parts ?? {}).flatMap(([name, p]) => (Array.isArray(p) ? p : [p]).map((q) => ({ tier: r.tier, part: name, state: q.state, places: q.places, differ: q.differ.length, controlDiffers: Array.isArray(q.controlDiffers) ? q.controlDiffers.length : q.controlDiffers, ok: q.ok })))));
    }
    if (a.probe) {
      out.what = 'the probe page on each setting, a short walk; the times are this machine\'s and say nothing about a Quest 3 or a gaming PC';
      for (const tier of tiers) { try {
        // the page step 16 names, ?mode=probe; --live: ?mode=live&probe=1, the same walk on the page that also makes the headset's things
        const q = a.live ? { mode: 'live', probe: 1 } : { mode: 'probe' };
        const { page, errors } = await openPage(browser, site.url, { ...q, tier, warm: 1, frames: a.frames ?? 60, ...(a.copies ? { copies: a.copies } : {}), ...(a.things ? { things: a.things } : {}) }, { width: W, height: H });
        const t0 = Date.now();
        let f = null, said = 1;
        for (;;) { f = await page.evaluate(() => window.__play.probe?.() ?? null); if (f?.done || Date.now() - t0 > LIMIT_S * 1000) break;
          if (Date.now() - t0 >= said * 60000) { console.log(`${tier}: the probe's walk is not done yet after ${Math.round((Date.now() - t0) / 1000)} s here (it may take ${LIMIT_S} s)`); said++; } await wait(1000); }
        const shown = await page.evaluate(() => document.getElementById('probe')?.textContent ?? '');
        await page.screenshot({ path: path.join(ROOT, `out/work/measure-probe-${tier}.png`) });
        const row = { tier, page: '?' + new URLSearchParams(q).toString(), done: !!f?.done, wordsShown: shown === f?.text && shown.length > 0, programs: f?.programs?.join(' ') ?? '', errors: errors.length };
        row.ok = row.done && row.wordsShown && f.programs[0] === f.programs[2] && errors.length === 0;
        out.rows.push({ ...row, facts: f, errorLines: errors }); ok &&= row.ok;
        console.log('\n' + (f?.text ?? `the probe did not finish in ${LIMIT_S} s`) + '\n');
        await page.close();
      } catch (e) { stopped(tier, e); } }
      console.table(out.rows.map(({ facts, errorLines, stopped: why, ...r }) => r));
    }
  } finally { await browser.close(); await site.close(); }
  keep(a.pace ? 'measure-pace.json' : a.start ? 'measure-start.json' : a.cull ? 'measure-cull.json' : 'measure-probe.json', out);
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
      const { page, info, errors } = await openGame(browser, site.url, { mode: a.mode ?? 'live', tier, take: 'spot', ...(a.detail ? { counts: 'detail' } : {}), ...(a.mode === 'capture' ? { w: W, h: H } : {}), eye: p.eye.join(','), aim: p.aim.join(','), fov: p.fov, torch: p.torch, ...(a.copies ? { copies: a.copies } : {}) }, { width: W, height: H });
      out.card = info.gl.card;
      if (a.shapes) {
        const set = await page.evaluate((list) => list.map(([room, shape, on]) => [room, shape, window.__play.shapes.show(room, shape, on)]), String(a.shapes).split(',').map((s) => { const [k, v] = s.split('='), [room, shape] = k.split('/'); return [room, shape, v !== '0']; }));
        for (const [room, shape, there] of set) if (!there) throw new Error(`--shapes: the room ${room} is not loaded on the setting ${tier}, so its piece ${shape} is neither shown nor left out`);
      }
      if (a.things) {
        const said = await page.evaluate((list) => list.map(([name, what]) => {
          const p = window.__play.props, w = what.split(':');
          return [name, what, w[0] === 'at' ? p.pose(name, ...w.slice(1).map(Number)) : w[0] === 'room' ? p.room(name, w[1]) : p.show(name, what !== '0')];
        }), String(a.things).split(',').map((s) => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; }));
        for (const [name, what, there] of said) if (!there) throw new Error(`--things: the setting ${tier} holds no body ${name}, so ${what} did nothing`);
      }
      // the first frame from a new point also draws what is drawn once (the moon's shadow map): count the second
      const [first, f] = await page.evaluate(() => { const g = window.__game; g.renderFrame(0); const one = g.info().gl.frame; g.renderFrame(0); return [one, g.info().gl.frame]; });
      if (a.through) {
        // Where in the picture is a thing drawn THROUGH what stands in front of it? (RULING 2 of mail 231 of the lead: a
        // count, recorded and no gate.) For each unit that is seen from the point (a room, a placed prop or cast): the
        // picture with it left out against the picture with it drawn, casting no shadow in either, the air, the glow and
        // the fringe off in both (they spread a thing's light over the pixels beside it). A pixel that differs is one
        // where the unit is drawn. It is asked further only if the unit is at none of the nine pixel middles round it
        // in a flat picture of the units (world/visible.js, units): then lines of sight every 1/8 pixel through it and
        // half a pixel round it say whether the unit is met first on one of them (it is seen there: a thing thinner than
        // a pixel), only behind something else on them (DRAWN THROUGH), or on none (neither: said, not counted).
        const r = await page.evaluate(([eye, cap, force]) => {
          const g = window.__game, c = document.getElementById('view'), gl = c.getContext('webgl2'), play = globalThis.__play?.unseen, join = globalThis.__play?.joined, bare = globalThis.__play?.bare;
          if (!play?.drop || !play.units || !bare) return null;
          // --force <unit>: the control. A unit that the table leaves out here is made one of the seen
          if (force && play.force(force) < 0) return { error: `there is no unit "${force}"` };
          const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
          const shot = () => { g.renderFrame(0); const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
          bare(true); join?.test(false);
          try {
            const plain = shot();
            const seen = play.seen(), ids = play.units(eye);
            if (!ids || ids.w !== w || ids.h !== h) return { error: 'no flat picture of the units from this eye' };
            const near = new Uint32Array(w * h);
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
              const id = ids.px[(y * w + x) * 4], gid = ids.px[(y * w + x) * 4 + 1];
              const bit = ((id >= 1 && id <= 32 ? 1 << (id - 1) : 0) | (gid >= 1 && gid <= 32 ? 1 << (gid - 1) : 0)) >>> 0;
              if (!bit) continue;
              for (let j = Math.max(0, y - 1); j <= Math.min(h - 1, y + 1); j++) for (let k = Math.max(0, x - 1); k <= Math.min(w - 1, x + 1); k++) near[j * w + k] |= bit;
            }
            const res = { seen: seen.length, drawn: 0, through: 0, seenThin: 0, inner: 0, neither: 0, candidates: 0, notAsked: 0, units: [], backBytes: 0 };
            for (const [i, name] of seen) {
              play.drop(i); const without = shot();
              const casters = play.shade(false);
              play.drop(-1); const withIt = shot();
              play.shade(true);
              const bit = (1 << i) >>> 0, cand = [];
              let drawn = 0;
              for (let p = 0; p < w * h; p++) { const q = p * 4; if (without[q] !== withIt[q] || without[q + 1] !== withIt[q + 1] || without[q + 2] !== withIt[q + 2]) { drawn++; if (!(near[p] & bit)) cand.push([p % w, h - 1 - ((p / w) | 0)]); } }
              res.drawn += drawn; res.candidates += cand.length;
              if (!cand.length) { if (drawn) res.units.push({ unit: name, pixelsDrawn: drawn, asked: 0 }); continue; }
              const ask = cand.slice(0, cap), key = new Map(), pts = [];
              for (const [x, y] of ask) for (let j = -4; j <= 12; j++) for (let k = -4; k <= 12; k++) { const id = (y * 8 + j) * (w * 8 + 16) + (x * 8 + k + 8); if (!key.has(id)) { key.set(id, pts.length); pts.push([x + k / 8, y + j / 8]); } }
              const lines = play.sight(pts, [w, h], eye, true);
              const u = { unit: name, pixelsDrawn: drawn, castersOff: casters, asked: ask.length, notAsked: cand.length - ask.length, seenThin: 0, inner: 0, through: 0, neither: 0, first: {}, behind: {}, nearestGap: null, at: [], thinAt: [] };
              if (!lines) { u.error = 'no lines of sight from this eye'; res.units.push(u); continue; }
              for (const [x, y] of ask) {
                let first = false, inner = false, behind = false, gap = Infinity; const f = {}, b = {};
                for (let j = -4; j <= 12; j++) for (let k = -4; k <= 12; k++) {
                  const q = lines[key.get((y * 8 + j) * (w * 8 + 16) + (x * 8 + k + 8))];
                  if (!q) continue;
                  if (q.firstOut) first = true;
                  else if (q.inner) inner = true;
                  else if (q.behind) { behind = true; f[q.first] = 1; b[q.behind] = 1; if (q.behindAt - q.firstAt < gap) gap = q.behindAt - q.firstAt; }
                }
                if (first) { u.seenThin++; if (u.thinAt.length < 12) u.thinAt.push([x, y]); }
                else if (inner) u.inner++;   // a picture inside the picture (a mirror, a screen): drawn from another eye, not judged
                else if (behind) { u.through++; for (const n of Object.keys(f)) u.first[n] = (u.first[n] ?? 0) + 1; for (const n of Object.keys(b)) u.behind[n] = (u.behind[n] ?? 0) + 1; if (u.nearestGap === null || gap < u.nearestGap) u.nearestGap = +gap.toFixed(3); if (u.at.length < 12) u.at.push([x, y]); }
                else u.neither++;
              }
              res.through += u.through; res.seenThin += u.seenThin; res.inner += u.inner; res.neither += u.neither; res.notAsked += u.notAsked;
              res.units.push(u);
            }
            // and the page is as it was: the same bytes as the first picture
            const back = shot();
            for (let q = 0; q < plain.length; q++) if (plain[q] !== back[q]) res.backBytes++;
            return res;
          } finally { play.drop(-1); play.shade(true); play.force(null); join?.test(true); bare(false); }
        }, [p.eye, Number(a.cap) || 300, a.force ? String(a.force) : null]);
        await page.close();
        if (!r) throw new Error('this build has no switch for dropping a seen unit (globalThis.__play.unseen.drop, .units; __play.bare)');
        if (r.error) throw new Error(r.error);
        const row = { tier, point: p.id, unitsSeen: r.seen, pixelsDrawnThrough: r.through, pixelsOfThinThings: r.seenThin, pixelsInAMirror: r.inner, pixelsNeither: r.neither, pixelsAsked: r.candidates - r.notAsked, pixelsNotAsked: r.notAsked, backBytes: r.backBytes,
          through: r.units.filter((u) => u.through).map((u) => `${u.unit}: ${u.through} px behind ${Object.keys(u.first).join(', ')} (nearest ${u.nearestGap} m)`).join('; '), units: r.units };
        if (errors.length) row.errors = errors;
        rows.set(p.id, row); console.log(JSON.stringify({ ...row, units: undefined }));
        return;
      }
      if (a.same) {
        // the picture with what is behind walls left out against the picture with everything drawn: every byte, and the counts of each
        const r = await page.evaluate(([why, eye]) => {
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
          // Where the two pictures differ, is a thing that is left out SEEN there? Lines of sight through each pixel
          // that differs and half a pixel round it, an eighth of a pixel apart (every place a sample of the pixel can
          // lie), against all that stands in the scene (world/visible.js, sight). A left-out thing met FIRST on one of
          // them is seen: the table is wrong and the point fails. If none is met first and one is met BEHIND what is
          // first on a line of every such pixel, the drawing with everything in it let that thing through a wall (a
          // very thin face seen edge-on, on software drawing: MEASURED Dec 14, 2026, hall-arch, the spray booth's side
          // behind the corridor's wall): the fault is in that picture, not in what is left out. The bytes stay in the row.
          // A pixel whose first thing shows a picture drawn from another eye (a mirror, a screen) counts as seen.
          if (res.differs.bytes && play.sight) {
            const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, pix = [];
            for (let p = 0; p < w * h && pix.length <= 400; p++) { const i = p * 4; if (cut.px[i] !== whole.px[i] || cut.px[i + 1] !== whole.px[i + 1] || cut.px[i + 2] !== whole.px[i + 2] || cut.px[i + 3] !== whole.px[i + 3]) pix.push([p % w, h - 1 - ((p / w) | 0)]); }
            if (pix.length <= 400) {
              const key = new Map(), pts = [];
              for (const [x, y] of pix) for (let j = -4; j <= 12; j++) for (let k = -4; k <= 12; k++) { const id = (y * 8 + j) * (w * 8 + 16) + (x * 8 + k + 8); if (!key.has(id)) { key.set(id, pts.length); pts.push([x + k / 8, y + j / 8]); } }
              const seen = play.sight(pts, [w, h], eye);
              if (seen) {
                const t = { pixels: pix.length, lines: pts.length, seenFirst: 0, throughWall: 0, neither: 0, first: {}, behind: {}, seen: {}, nearestGap: Infinity };
                for (const [x, y] of pix) {
                  let first = false, behind = false;
                  for (let j = -4; j <= 12; j++) for (let k = -4; k <= 12; k++) {
                    const q = seen[key.get((y * 8 + j) * (w * 8 + 16) + (x * 8 + k + 8))];
                    if (!q) continue;
                    if (q.firstOut || q.inner) { first = true; t.seen[q.first] = (t.seen[q.first] ?? 0) + 1; }
                    else if (q.behind) { behind = true; t.first[q.first] = (t.first[q.first] ?? 0) + 1; t.behind[q.behind] = (t.behind[q.behind] ?? 0) + 1; if (q.behindAt - q.firstAt < t.nearestGap) t.nearestGap = q.behindAt - q.firstAt; }
                  }
                  if (first) t.seenFirst++; else if (behind) t.throughWall++; else t.neither++;
                }
                if (!Number.isFinite(t.nearestGap)) t.nearestGap = null;
                // and it is no shadow of a thing left out: everything drawn once more, the left-out things casting none
                // (each part by itself, since a joined shadow mesh casts for its parts): the same bytes as everything drawn
                if (play.shade && !t.seenFirst && !t.neither) {
                  play.test(false); join?.test(false); t.castersOff = play.shade(false);
                  const dark = shot();
                  play.shade(true); join?.test(true); play.test(true);
                  t.shadowBytes = differ(dark.px, whole.px).bytes;
                }
                res.sight = t;
              }
            }
          }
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
        }, [!!a.why, p.eye]);
        await page.close();
        if (!r) throw new Error('this build has no switch for what is behind walls (globalThis.__play.unseen)');
        const row = { tier, point: p.id, samePicture: r.differs.bytes === 0, bytesDifferent: r.differs.bytes, largestDifference: r.differs.largest, controlBytesDifferent: r.control.bytes,
          unitsHidden: r.hidden?.hidden ?? 0, triangles: r.cut.triangles, trianglesWhole: r.whole.triangles, calls: r.cut.calls, callsWhole: r.whole.calls,
          shadowTriangles: r.cut.shadowTriangles, shadowTrianglesWhole: r.whole.shadowTriangles };
        if (r.apart) Object.assign(row, { samePictureJoined: r.apart.differs.bytes === 0, bytesDifferentJoined: r.apart.differs.bytes, joinedInPicture: r.apart.joined?.picture ?? 0, joinedInShadow: r.apart.joined?.shadow ?? 0,
          callsApart: r.apart.f.calls, shadowCalls: r.cut.shadowCalls, shadowCallsApart: r.apart.f.shadowCalls, trianglesApart: r.apart.f.triangles });
        if (r.sight) {
          // every pixel that differs is one the drawing let through a wall, and no left-out thing is seen: not a fault of what is left out
          row.throughWallOnly = r.sight.seenFirst === 0 && r.sight.neither === 0 && r.sight.throughWall === r.sight.pixels && r.sight.shadowBytes === 0;
          if (row.throughWallOnly) row.says = `drawn through a wall: ${row.bytesDifferent} bytes in ${r.sight.pixels} pixels, a far thing behind a wall that stands first on every line of sight`;
          row.sight = r.sight;
        }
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
          let sum = 0, under = 0, black = 0, least = 255;
          for (let i = 0; i < px.length; i += 4) { const v = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]; sum += v; if (v < 2) under++; if (v < least) least = v; if (!px[i] && !px[i + 1] && !px[i + 2]) black++; }
          g.renderFrame(0);
          return { mean: sum / (w * h), under: under / (w * h), black, least, png: c.toDataURL('image/png') };
        });
        await page.close();
        const dir = path.join(ROOT, 'out/measure-light'); fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, `${tier}-${p.id}.png`), Buffer.from(l.png.split(',')[1], 'base64'));
        // blackPixels: pixels at 0, 0, 0 (never fully black is the rule); darkestLevel: the least luminance of any pixel
        const row = { tier, point: p.id, meanLevel: +l.mean.toFixed(2), shareUnder2of255: +l.under.toFixed(4), blackPixels: l.black, darkestLevel: +l.least.toFixed(2) };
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
    await Promise.all(Array.from({ length: Math.max(1, Number(a.jobs ?? (a.through ? 1 : 3))) }, async () => { while (todo.length) await one(todo.shift()); }));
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

  if (a.through) {
    out.what = 'things drawn through what stands in front of them, in the rooms that are seen: for each unit seen from a standing point, the pixels where it is drawn although it is met only behind another thing on every line of sight through the pixel; live mode, flashlight on, the air, the glow and the fringe off; a recorded figure, no gate. Not counted: a piece drawn through another piece of the same unit';
    const file = path.join(ROOT, a.force ? 'out/work/measure-through-control.json' : 'out/measure-through.json');
    if (a.force) { out.control = `the unit ${a.force} made one of the seen`; fs.mkdirSync(path.dirname(file), { recursive: true }); }
    out.total = { rows: out.rows.length, pixelsDrawnThrough: out.rows.reduce((n, r) => n + r.pixelsDrawnThrough, 0), points: out.rows.filter((r) => r.pixelsDrawnThrough).map((r) => `${r.tier} ${r.point} ${r.pixelsDrawnThrough}`), pixelsNeither: out.rows.reduce((n, r) => n + r.pixelsNeither, 0), pixelsNotAsked: out.rows.reduce((n, r) => n + r.pixelsNotAsked, 0) };
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.table(out.rows.map(({ units, through, ...r }) => r));
    for (const r of out.rows) if (r.through) console.log(`${r.tier} ${r.point}: ${r.through}`);
    console.log('wrote', path.relative(ROOT, file));
    console.log(`${out.total.rows} rows: ${out.total.pixelsDrawnThrough} pixels drawn through what stands in front${out.total.points.length ? ' (' + out.total.points.join(', ') + ')' : ''}; ${out.total.pixelsNeither} pixels differ with the unit on no line of sight; ${out.total.pixelsNotAsked} not asked`);
    await browser.close(); await site.close(); process.exit(0);
  }
  if (a.same) {
    out.what = 'what is behind walls left out (tiers.<setting>.draw.hideUnseen) against everything drawn, and the parts of each body joined (tiers.<setting>.draw.join) against every part drawn by itself; live mode, flashlight on: the same picture byte for byte, and the counts of each';
    const file = path.join(ROOT, a.why ? 'out/measure-same-why.json' : a.grid ? 'out/measure-same-grid.json' : 'out/measure-same.json');
    // ruled in mail 231 of the lead: a row that differs only by pixels drawn through a wall passes, and never in silence
    const through = out.rows.filter((r) => !r.samePicture && r.throughWallOnly === true), bad = out.rows.filter((r) => !(r.samePicture || r.throughWallOnly === true) || r.samePictureJoined === false);
    out.drawnThroughAWall = { rows: through.length, bytes: through.reduce((n, r) => n + r.bytesDifferent, 0), points: through.map((r) => `${r.tier} ${r.point}`) };
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.table(out.rows.map(({ sight, why, ...r }) => r));
    console.log('wrote', path.relative(ROOT, file));
    console.log(`${out.rows.length} rows: ${out.rows.length - through.length - bad.length} the same byte for byte, ${through.length} drawn through a wall and passed (${out.drawnThroughAWall.bytes} bytes${through.length ? ': ' + out.drawnThroughAWall.points.join(', ') : ''}), ${bad.length} differ otherwise${bad.length ? ': ' + bad.map((r) => `${r.tier} ${r.point}`).join(', ') : ''}`);
    await browser.close(); await site.close(); process.exit(bad.length ? 1 : 0);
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
