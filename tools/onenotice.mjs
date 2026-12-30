// node tools/onenotice.mjs        R396, part B (lead mails 646, 651 and 675 of Dec 16, 2026): the notice of a shut hiding spot is shown
//                                once. In Node: the one comparison (src/game/screens.js, sameNotice) on a table. In the real game
//                                in the test browser, with the keyboard's words and with a headset's: at H1, H19 and H21 on a night
//                                they are shut the spot is used once and every body step of the next 156 is read: what the body
//                                says (prompt, said, saidUntil) and what the screen shows (screens.text()), while the spot is
//                                looked at, looked away from, looked at again, with the tablet up and down, and past the end of
//                                the timed line; and a pair that says two different things (the spot's timed line and a light
//                                switch's prompt), which must both show.
//   --seed N                     the night (else 1: the three spots are shut on it; the check says so if they are not)
//   --dist                       the built game in dist/ (else the dev server)
// Ends `ONE NOTICE PASS` or `ONE NOTICE FAIL`, exit 0 or 1. Record: out/onenotice.json.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place and turns the view; `set` puts
// the three wakes off; a made-up source (window.__game.source) takes the hand: the body gives a source its own state at
// every body step, so the body's values are read there at every step; and the time the browser hands the page's loop is made
// up, one body step to a picture, so that the words on the screen are read at every step too (the count of steps that had a
// picture of their own is in the record). For the headset's words the source says the bare word headset. No hook was added
// for this check. The page is flat: no headset is on, so the tablet covers the prompt in
// both sets of words, as the game does on a flat view. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { sameNotice } from '../src/game/screens.js';
import { closedCover } from '../src/game/input.js';

const a = args({ seed: 1 });
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const T0 = Date.now(), SPOTS = ['H1', 'H19', 'H21'], LONG = 150;
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
// the rule, written out here again and not taken from the game: the same letters, or the same but for one period at the end
const alike = (said, prompt) => prompt !== '' && (said === prompt || said === prompt + '.' || said + '.' === prompt);

// ---- in Node
{
  const L = 'Coat rail empty. Try the Security office locker';
  const table = [
    [L, L, true, 'the same letters'], [L + '.', L, true, 'the timed line has one period more'], [L, L + '.', true, 'the prompt has one period more'],
    [L + '..', L, false, 'two periods more'], [L + '. ', L, false, 'a period and a space'], [L + '!', L, false, 'another mark'], [L.toUpperCase() + '.', L, false, 'other case'],
    [' ' + L + '.', L, false, 'a space in front'], ['Crate with a loose side: nailed shut.', L, false, 'another spot\'s line'], [L + '.', '', false, 'no prompt shown (looked away, the tablet up)'],
    ['', '', false, 'neither'], ['', L, false, 'no timed line'], ['.', '', false, 'a period against nothing'], [L + '.', L + ' (0.5 s)', false, 'a prompt that only begins like it'], [L + '.', L.slice(0, -1), false, 'a prompt one letter short'],
  ];
  const rows = table.map(([said, prompt, want, what]) => ({ what, said, prompt, want, got: sameNotice(said, prompt) }));
  say(`the comparison says "the same notice" for the same letters and for one period more at the end of either, and for nothing else (${rows.length} pairs)`, rows.every((r) => r.got === r.want), { rows });
  say('it takes no other thing than two strings (a missing line is not the same as anything)', sameNotice(undefined, L) === false && sameNotice(L, undefined) === false && sameNotice(null, null) === false);
}

// ---- in the game
const site = await serve({ dist: !!a.dist }), browser = await launch();
const record = { seed: Number(a.seed), runs: [] };
try {
  for (const words of ['keys', 'headset']) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: Number(a.seed) }, { width: 320, height: 180 });
    const P = await playing(page), { G } = P;
    // the page's time, for this test: every picture is told that one body step of time (and a thousandth of a millisecond) has
    // gone by since the picture before, however long the machine took to draw it, so that the game takes one body step to a
    // picture and the words on the screen can be read at every step. Nothing of the game is changed: it is the time the browser
    // hands to the page's loop that is made up (all that ask in one picture get the same time).
    await G(() => {
      const raf = window.requestAnimationFrame.bind(window); let t = performance.now(), real = -1;
      window.__raf = raf;
      window.requestAnimationFrame = (cb) => raf((now) => { if (now !== real) { real = now; t += 1000 / 60 + 1e-3; } cb(t); });
    });
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.first', 1e5]]) await G(([p, v]) => window.__game.set(p, v), [p, v]);
    // the source: a made-up keyboard or a made-up headset. The body hands its own state to a source at every body step (as it
    // does to the keyboard and to a headset), so the source is where the test reads the body's values, step by step, and says
    // what the hand does: at each step of a run it uses the spot (step 0), turns the view away or back, lifts the tablet.
    await G((words) => {
      const w = window.__w = { b: null, go: null, run: null, once: false };
      const vals = (b) => ({ steps: b.steps, prompt: b.prompt, said: b.said, saidUntil: b.saidUntil, tablet: !!b.tablet });
      // every picture (after the game has drawn it): the body's values of that instant and the words on the screen
      const tick = () => {
        const r = w.run;
        if (r && !r.done && w.b) { const t = window.__game.screen(); r.pics.push({ ...vals(w.b), shown: { prompt: t.prompt, said: t.said }, phase: t.phase }); }
        window.__raf(tick);
      };
      window.__raf(tick);
      return window.__game.source({ name: words === 'headset' ? 'a made-up headset' : 'a made-up keyboard', words, light: 'right',
        read: (b) => {
          w.b = b;
          const i = { move: [0, 0], turn: [0, 0], pace: 'still', flashlight: true, cam: -1, use: false, keep: words === 'keys', tablet: false };
          if (w.once) { w.once = false; i.use = true; return i; }
          if (w.go && !w.run) { w.run = { ...w.go, U: b.steps + 1, steps: [], pics: [], was: false, done: false }; w.go = null; }
          const r = w.run;
          if (!r || r.done) return i;
          const k = b.steps + 1 - r.U;                    // the step about to be taken, counted from the step of the use
          if (k >= 1) r.steps.push({ k: k - 1, ...vals(b) });   // the body as the step before left it
          if (k > r.long + 6) { r.done = true; return i; }
          const away = (k >= 20 && k < 40) || k >= 120;
          if (away !== r.was) { window.__game.put(r.stood[0], r.stood[1], ...(away ? r.away : r.spot)); r.was = away; }
          i.use = k === 0; i.tablet = k >= 60 && k < 80;
          return i;
        } });
    }, words);
    await G(() => window.__game.start());
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    const shut = await G(() => window.__game.night().hides.shut);
    const put = (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]);
    // the body's values and the words on the screen, read together between two pictures
    const both = () => G(() => { const b = window.__w.b, t = window.__game.screen(); return { steps: b.steps, prompt: b.prompt, said: b.said, saidUntil: b.saidUntil, tablet: !!b.tablet, shown: { prompt: t.prompt, said: t.said }, phase: t.phase }; });
    const plan = (k) => ({ away: (k >= 20 && k < 40) || k >= 120, tablet: k >= 60 && k < 80 });   // what the source does at step k, written here again
    const run = { words, shut, spots: [], errors };
    const places = await G(() => { const t = window.__game.things(); return { hides: t.hides, switches: t.switches }; });
    // stood back from the spot's way in, looking at it, until the body's prompt is the spot's line. Back by 0.6 m or so: nearer
    // than 0.35 m the body counts a thing as faced whichever way the view points, and the test is to look away from it.
    const standAt = async (h, line) => {
      const ux = h.x - h.spot[0], uz = h.z - h.spot[1], ul = Math.hypot(ux, uz) || 1, o = [ux / ul, uz / ul], side = [-o[1], o[0]];
      for (const far of [0.6, 0.5, 0.8, 0.45, 1]) for (const [a, b] of [[1, 0], [0.8, 0.6], [0.8, -0.6], [0, 1], [0, -1]]) {
        const x = h.x + (o[0] * a + side[0] * b) * far, z = h.z + (o[1] * a + side[1] * b) * far;
        if (!(await put(x, z, h.x, h.z))) continue;
        if ((await P.within((line) => window.__w.b?.prompt === line, line, 0.2)).ok) { await P.pass(0.1); return [x, z]; }
      }
      return null;
    };
    for (const code of SPOTS) {
      const h = places.hides.find((q) => q.code === code), m = map.hides.find((q) => q.code === code);
      const line = closedCover({ ...h, shut: m.blocked }, places.hides, places.hides.map(q => Number(!shut.includes(q.code)))).text;
      const row = { code, line, isShut: shut.includes(code), steps: [], pics: [] };
      run.spots.push(row);
      if (!row.isShut) continue;
      const stood = await standAt(h, line);
      row.stood = stood; if (!stood) continue;
      row.before = (await both()).shown; row.fromTheWayInM = +Math.hypot(stood[0] - h.x, stood[1] - h.z).toFixed(2);
      // the run: the use at its first step, then 156 steps more, each read in the page
      await G((go) => { window.__w.go = go; }, { stood, spot: [h.x, h.z], away: [stood[0] * 2 - h.x, stood[1] * 2 - h.z], long: LONG });
      row.wait = await P.within(() => window.__w.run?.done === true, null, 6);
      const r = await G(() => { const r = window.__w.run; window.__w.run = null; return r && { U: r.U, steps: r.steps, pics: r.pics }; });
      if (!r) continue;
      const at0 = r.steps.find((t) => t.k === 0);
      row.used = at0 ? { steps: at0.steps, said: at0.said, saidUntil: at0.saidUntil } : null;
      const shape = (t, k) => ({ k, ...plan(k), left: t.saidUntil - t.steps, bodyPrompt: t.prompt, bodySaid: t.said, saidUntil: t.saidUntil, tabletUp: t.tablet });
      row.steps = r.steps.map((t) => shape(t, t.k));
      row.pics = r.pics.map((t) => ({ ...shape(t, t.steps - r.U), shown: t.shown, phase: t.phase })).filter((t) => t.k >= 0 && t.k <= LONG + 6);
      await put(stood[0], stood[1], h.x, h.z); await P.pass(0.1);
    }
    // the pair that says two different things: a shut spot used, then the player stood at a light switch inside the timed line
    {
      const code = SPOTS.find((c) => shut.includes(c) && run.spots.find((r) => r.code === c)?.stood), r0 = run.spots.find((r) => r.code === code), h = places.hides.find((q) => q.code === code);
      const pair = { spot: code ?? null, tried: [] }; run.pair = pair;
      if (code && (await standAt(h, r0.line))) {
        await G(() => { window.__w.once = true; });
        await P.within(() => window.__w.once === false && window.__w.b.steps < window.__w.b.saidUntil, null, 0.5);
        const s0 = await both();
        pair.used = { said: s0.said, saidUntil: s0.saidUntil, steps: s0.steps };
        for (const sw of places.switches) {
          pair.tried.push(sw.i);
          if (!(await put(sw.node[0], sw.node[1], sw.x, sw.z))) continue;
          await P.pass(0.1);
          const s = await both();
          if (s.prompt && s.prompt !== r0.line && s.steps < s.saidUntil) { Object.assign(pair, { switch: sw.i, room: sw.room, bodyPrompt: s.prompt, bodySaid: s.said, left: s.saidUntil - s.steps, shown: s.shown }); break; }
          if (s.steps >= s.saidUntil) break;
        }
      }
    }
    record.runs.push(run);
    await page.close();
  }

  for (const run of record.runs) {
    const W = `with the ${run.words === 'keys' ? 'keyboard\'s' : 'headset\'s'} words`;
    const rows = run.spots, flat = (key) => rows.flatMap((r) => r[key].map((t) => ({ code: r.code, line: r.line, ...t })));
    const S = flat('steps'), T = flat('pics');                // S: the body at every step; T: the body and the screen at every picture
    say(`${W}: H1, H19 and H21 are shut on this night, the player stood at each with the spot's own line as the prompt, and each was used once`,
      rows.length === 3 && rows.every((r) => r.isShut && r.stood && r.before.prompt === r.line && r.before.said === ''), { rows: rows.map((r) => ({ code: r.code, shut: r.isShut, stood: r.stood, before: r.before, fromTheWayInM: r.fromTheWayInM, wait: r.wait })) });
    // what the body says is what it said before this change: the line with a period, for 150 steps from the step of the use, and its prompt the line while looked at
    const bodyOk = (t) => t.bodySaid === t.line + '.' && t.left === LONG - t.k && t.bodyPrompt === (t.away ? '' : t.line) && t.tabletUp === t.tablet;
    say(`${W}: the body's own values are untouched, read at every one of the ${LONG + 7} steps of each spot from the step of the use: \`said\` is the spot's line with a period, \`saidUntil\` is the step of the use and 150, \`prompt\` is the line while the spot is looked at and empty while it is not, and the tablet is up at the steps it is lifted`,
      S.length === 3 * (LONG + 7) && rows.every((r) => r.used && r.used.saidUntil === r.used.steps + LONG && r.steps.every((t, n) => t.k === n)) && S.every(bodyOk),
      { read: S.length, used: rows.map((r) => ({ code: r.code, ...r.used })), wrong: S.filter((t) => !bodyOk(t)).slice(0, 5) });
    // the pictures: the page draws at its own pace, so a step may have no picture of its own; how many had one is counted
    const segs = [['looked at', 1, 19], ['looked away', 20, 39], ['looked at again', 40, 59], ['the tablet up', 60, 79], ['the tablet down again', 80, 119], ['looked away again', 120, 149], ['past the end of the timed line', 150, 156]];
    const cover = rows.map((r) => { const ks = new Set(r.pics.map((t) => t.k)); return { code: r.code, pictures: r.pics.length, stepsWithAPicture: ks.size, of: LONG + 7,
      lastInside: Math.max(-1, ...[...ks].filter((k) => k < LONG)), firstPast: Math.min(999, ...[...ks].filter((k) => k >= LONG)), bySegment: segs.map(([name, a, b]) => `${name} (${a} to ${b}): ${[...ks].filter((k) => k >= a && k <= b).length} of ${b - a + 1}`) }; });
    say(`${W}: the screen was read at every picture the page drew in those steps, and every stretch of what the player does had pictures (steps with a picture of their own: ${cover.map((c) => `${c.code} ${c.stepsWithAPicture} of ${c.of}`).join(', ')})`,
      cover.length === 3 && cover.every((c) => segs.every(([, a, b]) => rows.find((r) => r.code === c.code).pics.some((t) => t.k >= a && t.k <= b))) && T.every((t) => t.phase === 'night'), { cover });
    say(`${W}: at every picture the body's values are those read at that step (the two readings agree)`,
      T.every((t) => { const s = S.find((q) => q.code === t.code && q.k === t.k); return s && s.bodyPrompt === t.bodyPrompt && s.bodySaid === t.bodySaid && s.saidUntil === t.saidUntil && s.tabletUp === t.tabletUp; }));
    // at every picture what is shown is what the rule gives from the body's own values of that step (the rule written out in this check)
    const want = (t) => { const prompt = t.tabletUp ? '' : t.bodyPrompt, said = t.left > 0 ? t.bodySaid : ''; return { prompt, said: alike(said, prompt) ? '' : said }; };
    const off = T.filter((t) => { const w = want(t); return t.shown.prompt !== w.prompt || t.shown.said !== w.said; });
    say(`${W}: at every one of the ${T.length} pictures the screen shows the prompt (none under the tablet) and the timed line, the timed line left out only where the shown prompt says the same`, T.length > 0 && off.length === 0, { wrong: off.slice(0, 5) });
    const lines = (t) => [t.shown.said, t.shown.prompt].filter(Boolean);
    const part = (name, pick, good) => { const Q = T.filter(pick), bad = Q.filter((t) => !good(t)); return { name, pictures: Q.length, ok: Q.length > 0 && bad.length === 0, bad: bad.slice(0, 3) }; };
    const inTime = (t) => t.left > 0, parts = [
      part('looked at, tablet down, inside the timed line: one line, the prompt', (t) => inTime(t) && !t.away && !t.tabletUp, (t) => lines(t).length === 1 && lines(t)[0] === t.line),
      part('looked away inside the timed line: the timed line alone, with its period', (t) => inTime(t) && t.away && !t.tabletUp, (t) => lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('looked at again inside the timed line (steps 40 to 59 after the use): one line', (t) => t.k >= 40 && t.k < 60, (t) => lines(t).length === 1 && lines(t)[0] === t.line),
      part('the tablet up inside the timed line, the spot looked at: the timed line alone, not left out', (t) => inTime(t) && t.tabletUp && !t.away, (t) => lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('the last ten steps of the timed line (140 to 149 after the use), looked away: the timed line', (t) => t.k >= LONG - 10 && t.k < LONG, (t) => t.away && lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('from the step the timed line ends (150 after the use), looked away: no words', (t) => t.k >= LONG, (t) => t.away && lines(t).length === 0),
    ];
    say(`${W}: so, by what the player does: ${parts.map((p) => p.name).join('; ')}`, parts.every((p) => p.ok), { parts });
    say(`${W}: at no picture are there two lines on the screen that say the same but for a period`, T.every((t) => !(t.shown.said && t.shown.prompt && alike(t.shown.said, t.shown.prompt))));
    const pr = run.pair;
    say(`${W}: a pair that says two different things is shown whole: inside the timed line of a shut spot the player stands at a light switch; the prompt is the switch's, the timed line the spot's, and both are on the screen`,
      !!pr && pr.switch !== undefined && pr.left > 0 && pr.bodyPrompt !== '' && !alike(pr.bodySaid, pr.bodyPrompt) && pr.shown.prompt === pr.bodyPrompt && pr.shown.said === pr.bodySaid, { pair: pr });
    say(`${W}: the page gave no error`, run.errors.length === 0, { errors: run.errors.slice(0, 5) });
  }
} catch (e) { say('the check ran to its end', false, { error: String(e.stack ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/onenotice.json'), JSON.stringify(record, null, 1));
console.log(`ONE NOTICE ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${record.seed}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/onenotice.json.`);
process.exit(pass ? 0 : 1);
