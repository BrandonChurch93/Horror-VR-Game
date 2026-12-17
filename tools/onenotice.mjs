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
// the three wakes off; `holdAt` stops the page's own stepping and the test takes the game's steps one by one (game.step()) and
// has the words written after each (game.frame(0)), so that every step is read and not one in a few; and for the headset's
// words a made-up source says the bare word headset. The page is flat: no headset is on, so the tablet covers the prompt in
// both sets of words, as the game does on a flat view. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { sameNotice } from '../src/game/screens.js';

const a = args({ seed: 1 });
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const T0 = Date.now(), SPOTS = ['H1', 'H19', 'H21'], LONG = 150;
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
// the rule, written out here again and not taken from the game: the same letters, or the same but for one period at the end
const alike = (said, prompt) => prompt !== '' && (said === prompt || said === prompt + '.' || said + '.' === prompt);

// ---- in Node
{
  const L = 'Cloakroom rail: rail empty';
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
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: Number(a.seed) }, { width: 960, height: 540 });
    const P = await playing(page), { G } = P;
    for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.first', 1e5]]) await G(([p, v]) => window.__game.set(p, v), [p, v]);
    // the source: the page's own keyboard, or a made-up headset. Either way the test says what the hand does through window.__w.
    await G((words) => {
      window.__w = { use: false, tablet: false };
      return window.__game.source({ name: words === 'headset' ? 'a made-up headset' : 'a made-up keyboard', words, light: 'right',
        read: () => ({ move: [0, 0], turn: [0, 0], pace: 'still', flashlight: true, cam: -1, use: window.__w.use, keep: words === 'keys', tablet: window.__w.tablet }) });
    }, words);
    await G(() => window.__game.start());
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    const shut = await G(() => window.__game.night().hides.shut);
    await G(() => window.__game.holdAt(0));           // from here the page takes no step of its own (and no wait on its steps is used)
    // one step of the game, the words written, and what the body says and the screen shows read
    const step = (n = 1) => G((n) => {
      const g = window.__game.game; let out = null;
      for (let k = 0; k < n; k++) g.step();
      g.frame(0);
      const b = g.body.state, t = g.screens.text();
      out = { steps: b.steps, prompt: b.prompt, said: b.said, saidUntil: b.saidUntil, tablet: !!b.tablet, focus: b.focus ? b.focus.kind : null, shown: { prompt: t.prompt, said: t.said }, phase: g.phase };
      return out;
    }, n);
    const put = (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]);
    const run = { words, shut, spots: [], errors };
    const places = await G(() => { const t = window.__game.things(); return { hides: t.hides, switches: t.switches }; });
    for (const code of SPOTS) {
      const h = places.hides.find((q) => q.code === code), m = map.hides.find((q) => q.code === code), line = `${h.name}: ${m.blocked}`;
      const row = { code, line, isShut: shut.includes(code), trace: [] };
      run.spots.push(row);
      if (!row.isShut) continue;
      // stood at the spot's way in (or half way to it), looking at it, until the prompt is the spot's line
      const at = [[h.x, h.z], [(h.x + h.spot[0]) / 2, (h.z + h.spot[1]) / 2]]; let stood = null;
      for (const [x, z] of at) { if (!(await put(x, z, h.spot[0], h.spot[1]))) continue; const s = await step(2); if (s.prompt === line) { stood = [x, z]; break; } }
      row.stood = stood; if (!stood) continue;
      const away = [stood[0] * 2 - h.spot[0], stood[1] * 2 - h.spot[1]];          // the point behind the player: the view turned right round
      row.before = (await step(1)).shown;
      // the use: the hand's one press, for one step
      await G(() => { window.__w.use = true; }); const s0 = await step(1); await G(() => { window.__w.use = false; });
      row.used = { steps: s0.steps, said: s0.said, saidUntil: s0.saidUntil };
      // what is done at each step after the use, by its number k (1 is the first step after the step of the use)
      const plan = (k) => ({ away: (k >= 20 && k < 40) || k >= 120, tablet: k >= 60 && k < 80 });
      let was = { away: false, tablet: false };
      for (let k = 0; k <= LONG + 6; k++) {
        const s = k === 0 ? s0 : await (async () => {
          const p = plan(k);
          if (p.away !== was.away) await put(stood[0], stood[1], ...(p.away ? away : h.spot));
          if (p.tablet !== was.tablet) await G((on) => { window.__w.tablet = on; }, p.tablet);
          was = p; return step(1);
        })();
        row.trace.push({ k, ...plan(k), left: s.saidUntil - s.steps, bodyPrompt: s.prompt, bodySaid: s.said, saidUntil: s.saidUntil, tabletUp: s.tablet, shown: s.shown, phase: s.phase });
      }
      await G(() => { window.__w.tablet = false; }); await put(stood[0], stood[1], h.spot[0], h.spot[1]); await step(2);
    }
    // the pair that says two different things: a shut spot used, then the player stood at a light switch inside the timed line
    {
      const code = SPOTS.find((c) => shut.includes(c) && run.spots.find((r) => r.code === c)?.stood), r0 = run.spots.find((r) => r.code === code), h = places.hides.find((q) => q.code === code);
      const pair = { spot: code ?? null, tried: [] }; run.pair = pair;
      if (code) {
        await put(r0.stood[0], r0.stood[1], h.spot[0], h.spot[1]); await step(2);
        await G(() => { window.__w.use = true; }); const s0 = await step(1); await G(() => { window.__w.use = false; });
        pair.used = { said: s0.said, saidUntil: s0.saidUntil, steps: s0.steps };
        for (const sw of places.switches) {
          pair.tried.push(sw.i);
          if (!(await put(sw.node[0], sw.node[1], sw.x, sw.z))) continue;
          const s = await step(2);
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
    const rows = run.spots, T = rows.flatMap((r) => r.trace.map((t) => ({ code: r.code, line: r.line, ...t })));
    say(`${W}: H1, H19 and H21 are shut on this night, the player stood at each with the spot's own line as the prompt, and each was used once`,
      rows.length === 3 && rows.every((r) => r.isShut && r.stood && r.before.prompt === r.line && r.before.said === ''), { rows: rows.map((r) => ({ code: r.code, shut: r.isShut, stood: r.stood, before: r.before })) });
    // what the body says is what it said before this change: the line with a period, for 150 steps from the step of the use, and its prompt the line while looked at
    say(`${W}: the body's own values are untouched: from the use on \`said\` is the spot's line with a period at every step read, \`saidUntil\` is the step of the use and 150, and \`prompt\` is the line while the spot is looked at and empty while it is not`,
      T.length === 3 * (LONG + 7) && rows.every((r) => r.used.saidUntil === r.used.steps + LONG) && T.every((t) => t.bodySaid === t.line + '.' && t.left === LONG - t.k && t.bodyPrompt === (t.away ? '' : t.line)),
      { used: rows.map((r) => ({ code: r.code, ...r.used })), wrong: T.filter((t) => !(t.bodySaid === t.line + '.' && t.left === LONG - t.k && t.bodyPrompt === (t.away ? '' : t.line))).slice(0, 5) });
    // at every step what is shown is what the rule gives from the body's own values of that step (the rule written out in this check)
    const want = (t) => { const prompt = t.tabletUp ? '' : t.bodyPrompt, said = t.left > 0 ? t.bodySaid : ''; return { prompt, said: alike(said, prompt) ? '' : said }; };
    const off = T.filter((t) => { const w = want(t); return t.shown.prompt !== w.prompt || t.shown.said !== w.said; });
    say(`${W}: at every one of the ${T.length} steps read the screen shows the prompt (none under the tablet) and the timed line, the timed line left out only where the shown prompt says the same`, off.length === 0, { wrong: off.slice(0, 5) });
    const lines = (t) => [t.shown.said, t.shown.prompt].filter(Boolean);
    const part = (name, pick, good) => { const S = T.filter(pick), bad = S.filter((t) => !good(t)); return { name, steps: S.length, ok: S.length > 0 && bad.length === 0, bad: bad.slice(0, 3) }; };
    const inTime = (t) => t.left > 0, parts = [
      part('looked at, tablet down, inside the timed line: one line, the prompt', (t) => inTime(t) && !t.away && !t.tabletUp, (t) => lines(t).length === 1 && lines(t)[0] === t.line),
      part('looked away inside the timed line: the timed line alone, with its period', (t) => inTime(t) && t.away && !t.tabletUp, (t) => lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('looked at again inside the timed line (steps 40 to 59 after the use): one line', (t) => t.k >= 40 && t.k < 60, (t) => lines(t).length === 1 && lines(t)[0] === t.line),
      part('the tablet up inside the timed line, the spot looked at: the timed line alone, not left out', (t) => inTime(t) && t.tabletUp && !t.away, (t) => lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('the last step of the timed line (149 after the use), looked away: the timed line', (t) => t.k === LONG - 1, (t) => t.away && lines(t).length === 1 && lines(t)[0] === t.line + '.'),
      part('from the step the timed line ends (150 after the use), looked away: no words', (t) => t.k >= LONG, (t) => t.away && lines(t).length === 0),
    ];
    say(`${W}: so, by what the player does: ${parts.map((p) => p.name).join('; ')}`, parts.every((p) => p.ok), { parts });
    say(`${W}: at no step read are there two lines on the screen that say the same but for a period`, T.every((t) => !(t.shown.said && t.shown.prompt && alike(t.shown.said, t.shown.prompt))));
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
