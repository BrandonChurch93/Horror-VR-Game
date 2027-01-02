// node tools/words.mjs           R332, R333, R334 (mail 333 of Dec 14, 2026): the headset's words in the night's one table.
//                                In Node: the lines for both ways round of the hands, held against the change-over the VR
//                                builder carried (src/xr/fix.js of xr-37) and against its words at a hiding spot (src/xr/way.js,
//                                useWords), both written out here again. In the real game in the test browser: a made-up
//                                source that says the bare word headset, which hand holds the flashlight, and that its hand
//                                gets in and out at the edge; the title and the prompts at one hiding spot of each kind.
//   --tier quest | desktop       the setting (else the page's own)
//   --dist                       the built game in dist/ (else the dev server)
//   --node-only                  wording checks only; no browser or record
// Ends `WORDS PASS` or `WORDS FAIL`, exit 0 or 1. Record: --record path (default out/words.json).
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` puts the three wakes off,
// and `source` gives the intent to a made-up source as a headset's is given. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { DISPATCH_BREAK } from '../src/game/directions.js';
import { WORDS, wordsOf, lightOf, AT_EDGE, atEdgeOf } from '../src/game/input.js';
import { nightReport, retryTip } from '../src/game/screens.js';

const a = args({});
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const size = { width: 960, height: 540 }, T0 = Date.now();
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// ---- in Node
const R = WORDS.headset, L = WORDS['headset, flashlight left'];
{
  const was = { use: 'Left trigger', hold: 'Left trigger, held', grab: 'Left grip', start: 'Pull a trigger to start the night', tune: 'Tuning' };
  const board = (light) => L === light ? ['B: settings','A: open/close tablet'] : ['Y: settings','X: open/close tablet'];
  const controls = W => W.help.length === 8 && W.help[0].includes('sneak') && W.help[0].includes('click to run')
    && W.help[1].includes('click to crouch') && W.help.every(line => line.includes(': '))
    && W.help[5].includes('press buttons and turn handles') && !W.help.join(' ').includes('hold it to fix')
    && board(W).every(key => W.help.filter(line => line.startsWith(key)).length === 1) && W.help[7].includes('next camera');
  say('right flashlight: name the left hand for repairs, give the sneak and run controls and distinguish tablet and settings',
    Object.keys(was).every(k => R[k] === was[k]) && controls(R) && R.help[2] === 'Right trigger: flashlight'
    && R.help[4] === 'Left grip: pick up or hide' && R.help[5].startsWith('Left hand:'), { help: R.help });
  const caught = caughtBy => retryTip({ reason: 'caught', caughtBy, win: false });
  say('advice follows the cause of the loss and clears for a fresh game or a win',
    caught('statue').includes('freeze') && caught('lamp').includes('light') && caught('listener').includes('noise')
    && !retryTip() && !retryTip({ win: true }));
  const missed = { reason:'jobs left broken', win:false, jobsFixed:1, jobs:['J5','J7','J9'], faultsAtEnd:['J7','J9'] };
  const report = (result, catchRoom, jobs) => nightReport(1, {
    night:{ result, jobs }, cfg:{ jobs:{ count:3 } }, clock:'2:28 AM', body:map, catchRoom,
    roomName:job => map.rooms.find(r => r.id === job.room).name,
  }, map.creatures);
  say('the chained-door report lists only open alarms in order, with the tablet names and the repair rooms',
    report(missed) === 'Night 1 · 6 AM · Doors still chained\n1 of 3 faults fixed. Missed repairs:\nAntiquities — Shut and lock the case\nSculpture court — PA'
    && report(missed, null, [{ code: 'J7', prog: 1.5 }]).endsWith('Antiquities — Turn the case key\nSculpture court — PA')
    && report({ ...missed, jobsFixed:2, faultsAtEnd:['J9'] }) === 'Night 1 · 6 AM · Doors still chained\n2 of 3 faults fixed. Missed repair:\nSculpture court — PA'
    && report({ ...missed, faultsAtEnd:[] }) === 'Night 1 · 6 AM · Doors still chained\n1 of 3 faults fixed.'
    && [R,L,WORDS.keys].every(w => retryTip(missed,w.tabletKey) === `In play: ${w.tabletKey} for tablet · Follow the amber signs`));
  const won = { ...missed, reason:'dawn', win:true, jobsFixed:3 };
  const dawn = 'Night 1 · 6 AM · You survived\n3 of 3 faults fixed';
  say('each hunter reports the guard’s room at contact, not the alarm rooms; dawn never repeats it',
    map.creatures.every(({ id, name }) =>
      report({ ...missed, reason:'caught', caughtBy:id }, 'Loading dock') ===
        `Night 1 · 2:28 AM · Loading dock\n${name} caught you · 1 of 3 faults fixed`)
    && report(won, 'Loading dock') === dawn && report(missed, 'Loading dock') === report(missed));
  say('a catch on a shorter retry and a win never repeat the missed rooms',
    report({ ...missed, reason:'caught', caughtBy:'lamp' }) === 'Night 1: The Lamplighter caught you at 2:28 AM, with 1 of 3 faults fixed.'
    && report(won) === dawn);
  say('survival counts belong to this attempt, including a quiet shift and repeated chases by the same hunter',
    report({ ...won, chases:[0,0,1], closeCalls:1, hides:4 }) === dawn + '\n1 chase · 1 close call · You hid 4 times'
    && report({ ...won, chases:[2,1,1], closeCalls:2, hides:1 }) === dawn + '\n4 chases · 2 close calls · You hid once'
    && report({ ...won, chases:[0,0,0], closeCalls:0, hides:0 }) === dawn + '\n0 chases · 0 close calls · You never hid');
  say('a partial record never invents zeroes or counts only some of the hunters',
    report({ ...won, chases:[2], hides:1 }) === dawn + '\nYou hid once'
    && report({ ...won, chases:[0,,1], closeCalls:null, hides:-1 }) === dawn);
  const loss = { reason: 'caught', caughtBy: 'listener', win: false };
  say('Listener retry names the active controls, not those of the last attempt',
    /Release Shift.*Z \+ S/.test(retryTip(loss, WORDS.keys.tabletKey)) && [R, L].every(w =>
      /left stick.*halfway back/.test(retryTip(loss, w.tabletKey)) && !retryTip(loss, w.tabletKey).includes('Shift')));
  const lamp = { ...loss, caughtBy:'lamp' };
  const variants = [
    [false, true, 'Your flashlight was off. The tablet was lit.', 'Close the tablet'],
    [true, false, 'Your flashlight was on. The tablet was closed.', 'Switch off the beam'],
    [true, true, 'Your flashlight and tablet were both lit.', 'Switch off the beam and close the tablet'],
    [false, false, 'Your flashlight and tablet were off.', 'Stay out of'],
  ];
  for (const [w, key, beam] of [[R, 'X', 'Right trigger'], [L, 'A', 'Left trigger'],
    [WORDS.keys, 'Tab', 'F'], [WORDS['keys, drag'], 'Tab', 'F']]) {
    const statue = { ...loss, caughtBy:'statue' };
    const advice = atCatch => retryTip({ ...statue, atCatch }, w.tabletKey);
    const off = advice({ flashlight:false }), on = advice({ flashlight:true });
    say('Statue: flashlight toggle or retreat with ' + beam + (w.look ? ' (drag)' : ''),
      off.startsWith('Your flashlight was off.') && off.includes('Aim at its chest') &&
      off.includes('In play: ' + beam + ' toggles the flashlight.') &&
      on.startsWith('Your beam was on') && on.includes('Aim at its chest') &&
      on.endsWith(key === 'Tab' ? 'Hold S to back away.' : 'Pull the left stick back.') &&
      !on.includes('toggles') && advice().includes('freeze') &&
      retryTip({ ...statue, win:true, atCatch:{ flashlight:false } }, key) === '');
    const controls = `In play: ${key} for tablet · ${beam} for beam`;
    const tip = atCatch => retryTip({ ...lamp, atCatch }, w.tabletKey);
    say('Lamplighter: lights at contact, not an assumed cause, with ' + beam + ' and ' + key +
      (w.look ? ' (drag)' : ''), w.tabletKey === key && tip() === 'The Lamplighter tracks light.\n' + controls
      && variants.every(([flashlight, tablet, seen, advice]) => {
        const [fact, action, keys, extra] = tip({ flashlight, tablet }).split('\n');
        return fact === seen && action.startsWith(advice) && keys === controls && extra === undefined;
      }));
  }
  // the change-over as the VR builder carried it (src/xr/fix.js of xr-37, `over`), written out here again
  const OTHER = { Left: 'Right', Right: 'Left', left: 'right', right: 'left' };
  const over = (t) => String(t).replace(/\b(Left|Right|left|right) (trigger|grip|finger|hand)/g, (m, h, w) => `${OTHER[h]} ${w}`)
    .replace(/^X: open\/close tablet/, 'A: open/close tablet').replace(/^Y: settings/, 'B: settings').replace(/\bA: pause/, 'X: pause');
  const same = ['use', 'hold', 'grab', 'start', 'tune', 'edge', 'edgeFull'].filter((k) => L[k] !== over(R[k]));
  say('with the flashlight in the left hand every line is what the VR builder\'s own change-over made of the first (the triggers, the grips, A for the tablet; the sticks stay), and the settings board is on B (R332)',
    same.length === 0 && controls(L) && L.help.every((line,i) => line === over(R.help[i])) && L.use === 'Right trigger' && L.help[2] === 'Left trigger: flashlight', { differ: same, lines: L });
  say('a source that says the bare word headset gets the lines for the hand its `light` names (a word, or a function that gives it); with none, the flashlight is in the right hand; keys and a table of the source\'s own are as before',
    wordsOf({ words: 'headset' }) === R && wordsOf({ words: 'headset', light: 'right' }) === R && wordsOf({ words: 'headset', light: 'left' }) === L && wordsOf({ words: 'headset', light: () => 'left' }) === L && wordsOf({ words: 'headset', light: () => 'both' }) === R
    && wordsOf({}) === WORDS.keys && wordsOf(null) === WORDS.keys && wordsOf({ words: 'keys', light: 'left' }) === WORDS.keys && wordsOf({ words: R }) === R && lightOf({ light: 'left' }) === 'left' && lightOf({}) === 'right');
  // the words at a hiding spot as the VR builder carried them (src/xr/way.js of xr-37, useWords), written out here again
  const kindOf = (k) => (k === 'shut' || k === 'soft' ? k : 'take');
  const carried = (W, kind, inside, full) => { const k = kindOf(kind), by = over2(W, full ? 'Left trigger at the edge' : 'Left grip on the edge'); return k === 'take' ? by : `${by}, ${k === 'soft' ? 'drawn aside' : inside ? 'pushed open' : 'pulled open'}`; };
  const over2 = (W, t) => (W === L ? over(t) : t);
  const kinds = [...new Set(map.hides.map((h) => h.kind))], rows = [];
  for (const W of [R, L]) for (const kind of kinds) for (const inside of [false, true]) for (const full of [false, true]) rows.push({ light: W === L ? 'left' : 'right', kind, inside, full, says: AT_EDGE(W, kind, inside, full), carried: carried(W, kind, inside, full) });
  say(`the words at a hiding spot whose edge the hand takes (R333): for each of the map's ${kinds.length} kinds of spot, outside and inside, with the hand empty and with a thing in it, both ways round of the hands, they are the words the VR builder carried`,
    rows.length === kinds.length * 8 && rows.every((r) => r.says === r.carried), { kinds, differ: rows.filter((r) => r.says !== r.carried), examples: rows.filter((r) => r.light === 'right' && !r.full).map((r) => `${r.kind}, ${r.inside ? 'inside' : 'outside'}: ${r.says}`) });
  say('a table without the line edge (the keyboard\'s) keeps its word for use, and a source without atEdge has none', AT_EDGE(WORDS.keys, 'shut', false, false) === 'E' && atEdgeOf({}) === null && atEdgeOf({ atEdge: (c) => c === 'H1' })('H1') === true && atEdgeOf({ atEdge: (c) => c === 'H1' })('H2') === false);
}

if (a['node-only']) {
  console.log(`WORDS (Node) ${pass ? 'PASS' : 'FAIL'}: ${checks.filter(c => c.ok).length} of ${checks.length} checks.`);
  process.exit(pass ? 0 : 1);
}
// ---- in the game
const site = await serve({ dist: !!a.dist }), browser = await launch();
const record = { spots: [] };
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 7, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.first', 1e5]]) await G(([p, v]) => window.__game.set(p, v), [p, v]);
  // the made-up source: the bare word, the hand of the flashlight and the spots its hand does at the edge are the page's to change
  const source = (light, edge) => G(([light, edge]) => {
    window.__w = { light, edge, use: false };
    return window.__game.source({ name: 'a made-up headset', words: 'headset', light: () => window.__w.light, atEdge: (code) => window.__w.edge === 'all' || window.__w.edge === code,
      read: () => ({ move: [0, 0], turn: [0, 0], pace: 'still', flashlight: true, cam: -1, use: window.__w.use }) });
  }, [light, edge]);
  const text = () => G(() => window.__game.screen());
  const help = async () => (await text()).help;

  // 1. the title
  const keys0 = await help();
  const t1 = (await source('right', 'all')) && await help(), t2 = (await source('left', 'all')) && await help();
  say('the title uses the headset controls for the current flashlight hand, and the keyboard does not show the headset settings key',
    Array.isArray(t1) && Array.isArray(t2) && R.help.every((l) => t1.includes(l)) && L.help.every((l) => t2.includes(l)) && !t2.includes(R.help[2]) && !keys0.some((l) => /[YB]: settings/.test(l)), { right: t1, left: t2, keys: keys0 });

  // 2. in a night: one spot of each kind
  await source('right', 'all');
  await G(() => window.__game.start());
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20))) throw new Error('the night did not start');
    const kinds = [...new Set(map.hides.map((h) => h.kind))];
  const put = (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]);
  const prompt = async () => (await text()).prompt;
  const at = async (h) => { for (const [x, z] of [[h.ex, h.ey], [(h.ex + h.x) / 2, (h.ey + h.y) / 2]]) { if (!(await put(x, z, h.x, h.y))) continue; if (await until((n) => window.__game.screen().prompt.includes(n), h.name, 1)) return true; } return false; };
  for (const kind of kinds) {
    const row = { kind, tried: [] };
    for (const h of map.hides.filter((q) => q.kind === kind)) {
      row.tried.push(h.code);
      if (!(await at(h))) continue;
      const p0 = await prompt(); if (!p0.includes('hide in here')) continue;          // shut for this night: the game says its own line
      const entry = `hide in here (${h.name})` + (h.entry === 'noisy' ? ' · Opens loudly' : '');
      Object.assign(row, { code: h.code, name: h.name, outside: p0, wantOutside: `${AT_EDGE(R, kind, false, false)}: ${entry}` });
      // the prompt is written by the body's next step and shown by the next picture: a little game time goes by after each change
      await source('right', 'none'); await P.pass(0.2); row.notAtEdge = await prompt(); row.wantNotAtEdge = `${R.use}: ${entry}`;
      await source('left', h.code); await P.pass(0.2); row.otherWay = await prompt(); row.wantOtherWay = `${AT_EDGE(L, kind, false, false)}: ${entry}`;
      await source('right', 'all'); await P.pass(0.2);
      await G(() => { window.__w.use = true; });
      row.gotIn = await until(code => window.__game.night().player.hidden === code &&
        window.__game.screen().prompt.includes('Exit: '), h.code, 8);
      // Read the prompt and clock together: a new minute can begin between
      // browser calls. This quiet night has no alarms and the tablet is down.
      const inside = await G(() => {
        window.__w.use = false;
        return { prompt: window.__game.screen().prompt, clock: window.__game.night().clock };
      });
      row.inside = inside.prompt;
      row.wantInside = `${inside.clock} · No active alarms${DISPATCH_BREAK}Exit: ${AT_EDGE(R, kind, true, false)}`;
      await P.pass(0.3);
      await G(() => { window.__w.use = true; }); row.gotOut = await until(() => window.__game.night().player.hidden === null && !window.__game.night().player.gettingOut, null, 8); await G(() => { window.__w.use = false; });
      await P.pass(0.5);
      break;
    }
    row.ok = !!row.code && row.outside === row.wantOutside && row.notAtEdge === row.wantNotAtEdge && row.otherWay === row.wantOtherWay && row.gotIn && row.inside === row.wantInside && row.gotOut;
    record.spots.push(row);
  }
  say(`at one open hiding spot of each of the ${kinds.length} kinds the prompt names what the hand does at the edge, outside and inside; for a source that does not say the spot is its hand's it names the trigger as before; with the hands the other way round it names the right hand`,
    record.spots.length === kinds.length && record.spots.every((r) => r.ok), { spots: record.spots });
  const backToKeys = await G(() => window.__game.source(null)), k1 = await help();
  say('given back to the keyboard and mouse, the title\'s lines are the keyboard\'s again', backToKeys === true && JSON.stringify(k1) === JSON.stringify(keys0), { keys: k1 });
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
const file = a.record ?? 'out/words.json';
fs.writeFileSync(path.join(ROOT, file), JSON.stringify(record, null, 1));
console.log(`WORDS ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: ${file}.`);
process.exit(pass ? 0 : 1);
