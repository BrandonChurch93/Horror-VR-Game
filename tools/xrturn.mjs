// node tools/xrturn.mjs
// The handoff inside a fix of two parts, done by the emulated hand on the emulated Meta Quest 3 (iwer), end to end
// (the lead's mail 830 of Dec 17: "J3, J7 and J8 actual moving parts, either hand, transition with zero second work, then
// complete"; R405, R403). A comparison tool: the same file is run on two builds of the night and says what each does.
//
// The rule and the picture are the night's and are not touched (src/game/things.js, moveParts): a fault whose fix moves two
// parts of a room, one after the other, each inside its own share of the fault's count. What is measured here is what the
// hand of the headset meets at the handoff: the hand works the FIRST part until the rules have counted exactly the end of
// its share, lets go at once, and nothing is done for 2 seconds. The second part has then had no work of its own. Where the
// night has both parts is read after every step (the game's own test state, window.__game.things().grips: value, progress,
// inTurn), beside what src/xr/fix.js has of them (window.__gameXR.state().fix.pieces). Then the hand takes the second part
// and works it to the end ("then complete").
//
// One night of the game's own, every fault told to break in the first seconds (as tools/xrfix.mjs does), no creature awake.
// The night is held and given out one step of the body (1/60 s) with each picture (--per 1): a held night is drawn at the
// start of its step, so each picture is one step's own.
//   PASS or FAIL lines, then MEASURE lines (no bar), the count, and XRTURN PASS (exit 0) or XRTURN FAIL (exit 1).
//   The whole result, with every picture's reading, goes to out/work/<name>.json (a folder git leaves alone).
// Worked out beside the measured, from the rules alone (config/rules.json dt, the fault's seconds, the night's word on each
// part's share) by two sums, both said in every line that uses them and neither a bar by itself:
//   each part its own way (R405): a = lo x secs; b = hi x secs, the LAST part secs - dt; k = (w - a) / (b - a), held to 0 and 1
//   the whole fix stretched (before R405): W = min(1, w / (secs - dt)); k = (W - lo) / (hi - lo), held to 0 and 1
// The bar of the line "the second part has not moved" is the plain one: it stands where it stood when the fault broke.
// What this cannot know: how the handoff looks or feels to a player with a real arm. UNKNOWN until Brandon plays on the Quest 3.
//   --only J3,J7,J8             the faults (each must have two parts of the night's own on this page)
//   --light left                the flashlight in the LEFT hand for the visit (?xrlight=left): the right controller is then the
//                               hand that fixes. The lines keep their words; the last line says which way round it was
//   --per 1                     steps of the body with each picture while the night is held
//   --width 640 --height 320    the emulator's window (each eye half of it)
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --name xrturn               the result's file name in out/work/
//   --dist [folder]             draws from the built game (dist/, or the folder given) instead of the source
//   --tell                      says on the way what was done (to stderr)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 640, height: 320, seed: 1, per: 1, head: 1.7, only: 'J3,J7,J8', name: 'xrturn' });
const OVER = a.light === 'left', ctl = (hand) => (OVER ? (hand === 'left' ? 'right' : 'left') : hand);
const HEAD = +a.head, PER = Math.min(60, Math.max(1, Math.round(+a.per) || 1)), SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
const r = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n, degOf = (v) => (v * 180) / Math.PI;
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const { XR } = await import('../src/xr/numbers.js');
const CODES = String(a.only).split(',').map((c) => c.trim()).filter(Boolean);
for (const c of CODES) if (!XR.fix.jobs[c] || !MAP.jobs.some((j) => j.code === c)) throw new Error(`--only names ${c}, which is no fault of the table fix.jobs`);
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks, one a second from 2 s on (tools/xrfix.mjs)
const STEP = RULES.dt, EPS = 1e-6, REST = 2;                // REST: seconds nothing is done after the hand has let go
const clamp = (v) => Math.min(1, Math.max(0, v));
// the two sums (see the head): how far part i of a line is at w seconds of work
const own405 = (w, S, lo, hi, last) => { const A = lo * S, B = last ? S - STEP : hi * S; return B > A ? clamp((w - A) / (B - A)) : 0; };
const before405 = (w, S, lo, hi) => clamp((Math.min(1, w / (S - STEP)) - lo) / (hi - lo));

const T0 = Date.now();
const lines = [], measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, per: PER, head: HEAD, only: CODES, hand: OVER ? 'the RIGHT controller fixes (?xrlight=left)' : 'the LEFT controller fixes', jobs: {} };
const say = (okay, name, measured, note = '') => { lines.push({ check: name, pass: !!okay, measured, ...(note ? { note } : {}) }); console.log(`${okay ? 'PASS' : 'FAIL'}  ${name}: ${measured}${note ? `  (${note})` : ''}`); };
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;

const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4189 } });
  return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((res) => setTimeout(res, 1500))]) }; };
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
let errors = [], stoppedAt = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED, ...(OVER ? { xrlight: 'left' } : {}) }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const headTo = (x, y, z) => xr(([x, y, z]) => { const d = window.__headset; d.position.set(x, y, z); d.quaternion.set(0, 0, 0, 1); }, [x, y, z]);
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [ctl(hand), id, v]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));

  await installHand(page, HEAD, OVER);      // window.__fx: the emulated hand that fixes (tools/xrfixdo.mjs)

  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  await holdAt(10);
  await headTo(0, HEAD, 0);
  // the night: no creature wakes, every fault breaks in the first seconds, 10 hours long
  await xr(([times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = 36000; }, [JOB_TIMES]);
  await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 1);
  await button('right', 'trigger', 1); const begun = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
  await after(2);
  if (begun.phase !== 'night') throw new Error('the night did not start on the trigger');
  await holdAt(60);
  for (let k = 0; k < 40; k++) { const f = (await xr(() => window.__game.night())).faults; if (CODES.every((c) => f.some((q) => q.code === c && q.fixedAt < 0))) break; await after(1); }
  await holdAt(PER);
  const T = await xr(() => window.__game.things());
  const fx = (name, ...list) => xr(([n, l]) => window.__fx[n](...l), [name, list]);
  const faultNow = (code) => fx('fault', code);
  const mark = (code, p) => { const t = p.parts[Math.max(0, p.turn)]; return t.kind === 'lever' ? [t.handle[0], XR.fix.jobs[code].height, t.handle[2]] : t.face ?? t.at ?? t.centre ?? t.handle; };
  // stood at the fault as tools/xrfix.mjs stands a body there (its standAt, word for word in what it does)
  const NEAR = 0.6;
  const standAt = async (code) => {
    const f = T.faults.find((q) => q.code === code), spec = XR.fix.jobs[code];
    const pitch = degOf(Math.atan2(spec.height - HEAD, Math.max(0.2, Math.hypot(f.node[0] - f.x, f.node[1] - f.z) - spec.off))) * 0.65;
    let s = await fx('stand', f.node[0], f.node[1], lookAt(f.node[0], f.node[1], f.x, f.z), pitch);
    if (!s) return { f, s };
    if (s.fix.pieces[code].adopted) {
      const m = mark(code, s.fix.pieces[code]), flat = (x, z) => Math.hypot(m[0] - x, m[2] - z), tip = (x, z) => degOf(Math.atan2(m[1] - HEAD, Math.max(0.2, flat(x, z)))) * 0.65;
      let at = [f.node[0], f.node[1]];
      for (let k = 0; k < 40 && flat(at[0], at[1]) > NEAR; k++) {
        const d = flat(at[0], at[1]), to = [at[0] + ((m[0] - at[0]) / d) * 0.05, at[1] + ((m[2] - at[1]) / d) * 0.05];
        const q = await fx('stand', to[0], to[1], lookAt(to[0], to[1], f.x, f.z), tip(to[0], to[1]));
        if (!q || q.game.focus?.kind !== 'job' || q.game.focus.o?.code !== code) break;
        at = to;
      }
      s = await fx('stand', at[0], at[1], lookAt(at[0], at[1], f.x, f.z), tip(at[0], at[1]));
      if (!s) return { f, s };
    }
    await fx('light', ...mark(code, s.fix.pieces[code]));
    return { f, s: await after(2) };
  };
  // one picture's reading: the night's parts as it tells them, what the headset's fix has of them, the rules' count
  const read = (code, tag) => xr(([c, tag]) => {
    const st = window.__gameXR.state(), p = st.fix.pieces[c], f = window.__fx.fault(c), g = window.__game.things().grips.filter((q) => q.code === c), ck = window.__game.clock?.() ?? {};
    const far = (u, v) => (u && v ? Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) : null);
    return { tag, step: st.step, t: window.__game.night().t, worked: f.worked, fixedAt: f.fixedAt, turn: p.turn, use: !!st.intent?.use, alpha: ck.alpha ?? null,
      v: g.map((q) => q.value), k: g.map((q) => q.progress), in: g.map((q) => !!q.inTurn),
      held: p.parts.map((t) => !!t.held), local: p.parts.map((t) => t.local), role: p.parts.map((t) => t.role),
      apart: p.parts.map((t, i) => (g[i] && t.kind !== 'button' ? far(g[i].at, t.handle ?? t.at) : null)) };
  }, [code, tag]);

  for (const code of CODES) {
    const mapJob = MAP.jobs.find((j) => j.code === code), S = mapJob.secs, name = `${code} (${mapJob.room}, "${mapJob.fix}")`;
    const rec = out.jobs[code] = { code, fix: mapJob.fix, secs: S, trace: [] };
    try {
      const f0 = await faultNow(code);
      if (!f0 || f0.fixedAt >= 0) { say(false, `${name}: the handoff`, 'the fault did not break'); continue; }
      const { s } = await standAt(code);
      if (!s || s.game.focus?.kind !== 'job' || !s.game.prompt.includes(mapJob.fix)) { say(false, `${name}: the handoff`, `the game does not take it as the thing in front from its own standing point (prompt: "${s?.game.prompt ?? ''}")`); continue; }
      const p0 = s.fix.pieces[code], g0 = (await xr(() => window.__game.things().grips)).filter((q) => q.code === code);
      if (!p0.real || p0.parts.length !== 2 || g0.length !== 2) { say(false, `${name}: the handoff`, `not two parts of the night's own on this page (the hand takes the night's parts: ${p0.real}; parts of the piece: ${p0.parts.length}; parts the night tells: ${g0.length})`); continue; }
      const lo = g0.map((q) => q.lo), hi = g0.map((q) => q.hi), back = g0.map((q) => !!q.back), kinds = p0.parts.map((t) => t.kind), bodies = g0.map((q) => q.body);
      const firstSecs = hi[0] * S, unit = g0.map((q) => (q.kind === 'slide' ? 'm' : 'degrees'));
      const keep = async (tag) => { const q = await read(code, tag); rec.trace.push(q); return q; };
      const start = await keep('broken');
      const from = start.v.slice();
      Object.assign(rec, { bodies, kinds, shares: g0.map((q) => [q.lo, q.hi]), back, from, stood: [r(s.game.x), r(s.game.z)], firstSecs });
      tell(`${code}: stood at ${rec.stood}; ${bodies.join(', ')}; the first part's share ends at ${firstSecs} s of ${S}`);

      // ---- (a) the first part worked until the rules have counted the end of its share, and no further ----
      await fx('touch', code);
      let q = await keep('first'), cap = (S + 20) * 60;
      while (q.worked < firstSecs - 1e-9 && q.fixedAt < 0 && cap-- > 0) { await fx('work', { code, most: PER, upTo: firstSecs }); q = await keep('first'); }
      const atCount = q;
      // ---- (b) the hand lets go at once; nothing is done for REST seconds ----
      await fx('release', code, kinds[0]);
      const let0 = await keep('let go');
      for (let k = 0; k < Math.round((REST * 60) / PER); k++) { await after(PER); await keep('rest'); }
      const rested = rec.trace[rec.trace.length - 1];
      const upToHere = rec.trace.filter((x) => x.tag !== 'broken'), resting = rec.trace.filter((x) => x.tag === 'let go' || x.tag === 'rest');
      const moved2 = upToHere.reduce((m, x) => (Math.abs(x.v[1] - from[1]) > Math.abs(m.d) ? { d: x.v[1] - from[1], worked: x.worked, tag: x.tag, k: x.k[1] } : m), { d: 0, worked: 0, tag: '', k: 0 });
      rec.handoff = { workedAtCount: atCount.worked, workedLetGo: let0.worked, workedRested: rested.worked, used: resting.filter((x) => x.use).length, held2: upToHere.filter((x) => x.held[1]).length,
        turn: rested.turn, inTurn: rested.in, role: rested.role, first: { atCount: atCount.k[0], letGo: let0.k[0], rested: rested.k[0], value: rested.v[0] }, second: { atCount: atCount.v[1], letGo: let0.v[1], rested: rested.v[1], progress: rested.k[1], most: moved2 }, apart: rested.apart };
      const sums = { own: own405(firstSecs, S, lo[1], hi[1], true), before: before405(firstSecs, S, lo[1], hi[1]) };
      rec.sums = sums;
      say(atCount.worked === firstSecs && let0.worked === firstSecs && rested.worked === firstSecs && rec.handoff.used === 0 && rec.handoff.held2 === 0 && rested.turn === 1,
        `${name}: the hand works the first part to the end of its share and lets go, with no work on the second`,
        `the ${bodies[0]} (${kinds[0]}) worked until the rules had counted ${atCount.worked} s (its share ends at ${firstSecs} s of ${S}); the hand let go in the next picture: ${let0.worked} s counted then, ${rested.worked} s ${REST} s later; pictures in those ${REST} s in which the hand's doing counted: ${rec.handoff.used}; pictures in which the ${bodies[1]} was held, from the first touch on: ${rec.handoff.held2}; the part the count is in, as the headset has it: ${rested.turn === 1 ? `the second (the night says in turn: ${rested.in.join(', ')})` : `part ${rested.turn + 1} (the night says in turn: ${rested.in.join(', ')})`}`,
        'the rules count a quarter second at a time; the count stands exactly where the first part\'s share ends');
      say(Math.abs(moved2.d) <= EPS,
        `${name}: the second part has not moved before any work of its own`,
        `the ${bodies[1]} stood at ${r(from[1], 4)} ${unit[1]} when the fault broke; at the picture of the count ${r(atCount.v[1], 4)}, when the hand let go ${r(let0.v[1], 4)}, ${REST} s later ${r(rested.v[1], 4)}; the most it was from where it stood, in any picture from the first touch to the end of the ${REST} s: ${r(Math.abs(moved2.d), 4)} ${unit[1]} (${r(moved2.k * 100, 2)} % of its way)`,
        `worked out for ${firstSecs} s of work, the share ${r(lo[1], 4)} to ${r(hi[1], 4)}: each part its own way (R405) ${r(sums.own * 100, 2)} % of its way; the whole fix stretched (before R405) ${r(sums.before * 100, 2)} %`);
      say(back[0] ? Math.abs(rested.k[0]) <= EPS : rested.k[0] >= 1 - EPS,
        `${name}: the first part is ${back[0] ? 'back at its start (it goes back by itself)' : 'at its end'} once the hand has let go at the handoff`,
        `the ${bodies[0]} at ${r(atCount.k[0] * 100, 2)} % of its way in the picture of the count, ${r(let0.k[0] * 100, 2)} % when the hand let go, ${r(rested.k[0] * 100, 2)} % ${REST} s later (${r(rested.v[0], 4)} ${unit[0]})`,
        back[0] ? 'the night\'s doing: a part that goes back by itself is out while no hand is at the work' : 'the quarter second that was counted last is drawn out after the hand has let go');
      say(rested.apart[1] != null && rested.apart[1] <= EPS,
        `${name}: the hand's place for the second part is where the night has it`,
        `${rested.apart[1] == null ? 'NOT counted' : `${r(rested.apart[1] * 1000, 3)} mm`} between where the headset's fix has the ${bodies[1]} taken and where the night says it is taken, ${REST} s after the hand let go`);

      // ---- (c) then complete: the second part taken and worked to the end ----
      const wasWorked = (await faultNow(code)).worked;
      await fx('touch', code); const tAgain = await xr(() => window.__fx.touchedAt);
      q = await keep('second'); cap = (S + 20) * 60;
      while (q.fixedAt < 0 && cap-- > 0) { await fx('work', { code, most: PER }); q = await keep('second'); }
      for (const kind of [...new Set(kinds)].reverse()) await fx('release', code, kind);
      await keep('fixed');
      for (let k = 0; k < Math.round(60 / PER); k++) { await after(PER); await keep('after'); }
      const fin = await faultNow(code), last = rec.trace[rec.trace.length - 1], second = rec.trace.filter((x) => x.tag === 'second');
      let stepMost = 0, backMost = 0, firstMove = null, firstBack = 0;
      for (let i = 1; i < second.length; i++) {
        const d = (second[i].k[1] - second[i - 1].k[1]);
        stepMost = Math.max(stepMost, d); backMost = Math.min(backMost, d);
        if (firstMove == null && Math.abs(second[i].v[1] - second[0].v[1]) > EPS) firstMove = { worked: second[i].worked, pictures: i, value: second[i].v[1] };
        if (!back[0]) firstBack = Math.max(firstBack, Math.abs(second[i].k[0] - second[0].k[0]));
      }
      const even = 1 / (((S - STEP) - lo[1] * S) * 60 / PER), evenBefore = 1 / ((hi[1] - lo[1]) * (S - STEP) * 60 / PER);
      rec.complete = { fixed: fin.fixedAt >= 0, worked: fin.worked, workedBefore: wasWorked, seconds: fin.fixedAt >= 0 ? fin.fixedAt - tAgain : null, pictures: second.length, startValue: second[0].v[1], startProgress: second[0].k[1],
        endValue: last.v[1], endProgress: last.k[1], firstEnd: last.k[0], stepMost, backMost, firstMove, firstMovedWhile: firstBack, even, evenBefore, apartAtTouch: second[0].apart[1] };
      const c = rec.complete;
      say(c.fixed && c.seconds <= S - c.workedBefore + 0.5 && c.backMost >= -1e-9 && c.endProgress >= 1 - EPS && (back[0] ? true : c.firstEnd >= 1 - EPS),
        `${name}: taken then, the second part goes to its end, never back, and the fault is fixed`,
        `the ${bodies[1]} taken at ${r(c.startValue, 4)} ${unit[1]} (${r(c.startProgress * 100, 2)} % of its way; it stood at ${r(from[1], 4)} when the fault broke); `
        + `the fault was ${c.fixed ? `fixed ${r(c.seconds, 2)} s later (the rules still wanted ${r(S - c.workedBefore, 2)} s)` : 'NOT fixed'}; a second after, the ${bodies[1]} at ${r(c.endValue, 4)} ${unit[1]} (${r(c.endProgress * 100, 2)} % of its way), the ${bodies[0]} at ${r(c.firstEnd * 100, 2)} %; `
        + `the most it went back between two pictures: ${r(-c.backMost * 100, 4)} % of its way`,
        'the bar on the seconds is that of tools/xrfix.mjs, line 2: the seconds the rules still wanted and half a second');
      measure(`${code}: the ${bodies[1]} while the hand worked it (${c.pictures} pictures, ${PER} step${PER === 1 ? '' : 's'} of the body each): it first stood elsewhere than at the touch ${c.firstMove ? `${c.firstMove.pictures} pictures after it, the rules at ${c.firstMove.worked} s` : 'never'}; the most it went between two pictures ${r(c.stepMost * 100, 3)} % of its way (an even pace over its own way, R405: ${r(c.even * 100, 3)} %; over its share of the stretched fix, before R405: ${r(c.evenBefore * 100, 3)} %); the ${bodies[0]} moved ${back[0] ? '(it goes back by itself: not counted)' : `${r(c.firstMovedWhile * 100, 4)} % of its way`} meanwhile; the hand's place ${c.apartAtTouch == null ? 'NOT counted' : `${r(c.apartAtTouch * 1000, 3)} mm`} from the night's at the touch`);
      tell(`${code}: done (the night at ${r(last.t, 1)} s)`);
    } catch (e) { say(false, `${name}: the handoff`, `the tool stopped at it: ${String(e?.message ?? e).split('\n')[0]}`); }
  }
  out.endedAt = (await state()).phase;
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.message ?? e).split('\n')[0]}`; }
await browser.close(); await site.close();

if (stoppedAt) say(false, 'the tool ran to its end', stoppedAt);
if (errors.length) say(false, 'no error on the page', errors.slice(0, 3).join(' | '));
const passed = lines.filter((l) => l.pass).length, failed = lines.length - passed;
out.lines = lines; out.measures = measures; out.passed = passed; out.failed = failed; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, `out/work/${String(a.name).replace(/[^\w.-]/g, '')}.json`), JSON.stringify(out));
console.log(`${passed} of ${lines.length} lines passed, ${failed} failed, of the table only ${CODES.join(', ')} (${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
if (OVER) console.log('HANDS    the flashlight was in the LEFT hand (?xrlight=left): the hand that fixed was the RIGHT controller');
console.log(`XRTURN ${failed ? 'FAIL' : 'PASS'}`);
process.exit(failed ? 1 : 0);
