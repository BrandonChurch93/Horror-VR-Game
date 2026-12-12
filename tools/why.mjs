// node tools/why.mjs --skill careful --seeds 1-250      What happened in the seconds before the Statue caught the scripted 3D body.
//
// It plays the same nights as `npm run bot -- --dry` (the same body, the same scripted hands, the same rules, in Node), and for each
// night the Statue ends it reads the last dark stretch: the steps of the rules (4 a second), counted back from the catch, in which the
// Statue was awake and no light was on it. A lit moment of under a second inside it does not end it. For every dark step it says the
// one reason the flashlight was not on the Statue, the first that holds of:
//   in a hiding spot, getting in, getting out      no beam counts from there (src/sim/night.js)
//   flashlight off, the Lamplighter near      the scripted head had switched it off, with the Lamplighter awake within 22 m (its beam calls it)
//   flashlight off        the scripted head had switched it off, for another reason
//   too far               the Statue was further than the flashlight reaches (flash.range)
//   a wall between        no clear line from the body's own place to the Statue's
//   looking at a fault, a switch, a hiding spot, a lure      the view was on the thing the hand was taking
//   the head did not see it       the scripted head had no line to the Statue by its own way of seeing (the walking graph's)
//   the head did not hold it      the head saw it and did not mean to hold the beam on it in that step (it was fleeing, hiding, or
//                                 still inside the skill's own time to react)
//   turning               the head meant to hold it and the view had not come round to it yet
//   not explained         none of these: the view was on it, in reach, with a clear line (looked at by hand if it ever shows)
// A night goes under the reason of its last second (the last four dark steps; the earliest of them if they tie), and beside it the
// reason with the most seconds of the whole stretch. "The body walked into it" is counted apart: of the metres between the two that
// closed in the last dark stretch, more than half were the body's own steps. Nothing here is a rule or ships; it measures.
// Which nights: with --seeds a-b, every night of those seeds. Without it, the nights the body's own records name as ended by the
// Statue (out/bot-dry.json and out/bot-dry-more-*.json, npm run bot -- --dry): only those are played again, and the simulator's
// player is run on every seed of the records for the line on how its own nights end.
// What the rules were told is what is read: the body's place and the way its beam pointed as the rules had them in that step, and
// the Statue where it stood when the rules tested the beam (before it moved in that step).
//   --nohold        the same for the way before night-08 (tools/bot.mjs --nohold; with --seeds only)
//   --show N        with --seeds: the last N seconds of each night the Statue ends are printed, step by step
//   --part word     the record goes to out/why-<skill>-<word>.json (default out/why-<skill>.json)
//   --sum           no nights are played: the parts of each skill are read and added up (out/why.json), and the table is printed
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const REASONS = ['in a hiding spot', 'getting in', 'getting out', 'flashlight off, the Lamplighter near', 'flashlight off', 'too far', 'a wall between', 'looking at a fault', 'looking at a switch', 'looking at a hiding spot', 'looking at a lure',
  'the head did not see it', 'the head did not hold it', 'turning', 'not explained'];
const nohold = !!arg('nohold', false), tag = nohold ? '-nohold' : '';

if (arg('sum', false)) {
  const out = { whatIf: nohold ? 'nohold' : null, skills: {} };
  for (const skill of ['average', 'careful']) {
    const parts = fs.readdirSync(path.join(ROOT, 'out')).filter((f) => new RegExp(`^why-${skill}${tag}-(?!nohold)[^-]+\\.json$`).test(f)).map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'out', f), 'utf8')));
    if (!parts.length) continue;
    const nights = parts.flatMap((p) => p.nights).sort((a, b) => a.seed - b.seed), played = parts.reduce((a, p) => a + p.played, 0), n = nights.length;
    const add = (k) => parts.reduce((a, p) => { for (const [w, c] of Object.entries(p.caughtWhile[k])) a[w] = (a[w] ?? 0) + c; return a; }, {});
    const gap = nights.filter((q) => q.simulator !== 'caught by statue');
    const table = (list, key) => REASONS.map((r) => { const q = list.filter((e) => e[key] === r); return { reason: r, nights: q.length, share: +(100 * q.length / Math.max(1, list.length)).toFixed(1), seeds: q.slice(0, 3).map((e) => e.seed) }; }).filter((r) => r.nights);
    const S = out.skills[skill] = { played, caughtByTheStatue: n, share: +(100 * n / played).toFixed(1), simulatorCaughtByTheStatue: parts.reduce((a, p) => a + p.simulatorCaughtByTheStatue, 0),
      notCaughtByTheStatueInTheSimulator: gap.length, byLastSecond: table(nights, 'last'), byLastSecondWhereTheSimulatorWasNotCaught: table(gap, 'last'), byMostOfTheStretch: table(nights, 'main'),
      walkedIntoIt: { nights: nights.filter((q) => q.walkedIn).length, seeds: nights.filter((q) => q.walkedIn).slice(0, 3).map((q) => q.seed) },
      darkSecondsMedian: nights.map((q) => q.darkSeconds).sort((a, b) => a - b)[n >> 1] ?? null, startedAtMetresMedian: nights.map((q) => q.startedAt).sort((a, b) => a - b)[n >> 1] ?? null,
      whatTheRulesWroteAtTheCatch: { body: add('body'), simulator: add('simulator') } };
    console.log(`\n${skill}${nohold ? ' (the way before night-08)' : ''}: ${played} nights, the Statue ends ${n} (${S.share} %); the simulator's player is caught by the Statue in ${S.simulatorCaughtByTheStatue}. In ${gap.length} of the ${n} the simulator's player was not caught by the Statue.`);
    console.log('  the last second before the catch                 all nights      of them, simulator not caught by the Statue      seeds');
    for (const r of S.byLastSecond) { const g = S.byLastSecondWhereTheSimulatorWasNotCaught.find((q) => q.reason === r.reason); console.log(`  ${r.reason.padEnd(26)} ${String(r.nights).padStart(4)}  ${String(r.share).padStart(5)} %      ${String(g?.nights ?? 0).padStart(4)}  ${String(g?.share ?? 0).padStart(5)} %      ${r.seeds.join(', ')}`); }
    console.log('  most of the last dark stretch:  ' + S.byMostOfTheStretch.map((r) => `${r.reason} ${r.nights}`).join(',  '));
    const H = nights.filter((q) => q.caughtWhile === 'hidden' && q.hide), seen = H.filter((q) => q.hide.seenGettingIn), kinds = (l) => Object.entries(l.reduce((a, q) => { a[q.hide.kind] = (a[q.hide.kind] ?? 0) + 1; return a; }, {})).map(([k, c]) => `${k} ${c}`).join(', ');
    S.caughtInAHidingSpot = { nights: H.length, theStatueSawTheBodyGetIn: seen.length, ofThoseWithTheFlashlightOn: seen.filter((q) => q.hide.flashlightOn).length, ofThoseInLight: seen.filter((q) => q.hide.playerInLight).length,
      foundLater: H.length - seen.length, kindsSeen: kinds(seen), kindsFoundLater: kinds(H.filter((q) => !q.hide.seenGettingIn)), seedsSeen: seen.slice(0, 3).map((q) => q.seed), seedsFoundLater: H.filter((q) => !q.hide.seenGettingIn).slice(0, 3).map((q) => q.seed) };
    console.log(`  caught inside a hiding spot: ${H.length} nights. The Statue saw the body get in: ${seen.length} (flashlight on in ${S.caughtInAHidingSpot.ofThoseWithTheFlashlightOn}, in light of any kind in ${S.caughtInAHidingSpot.ofThoseInLight}; ${S.caughtInAHidingSpot.kindsSeen}; seeds ${S.caughtInAHidingSpot.seedsSeen.join(', ')}). Found later: ${H.length - seen.length} (${S.caughtInAHidingSpot.kindsFoundLater}; seeds ${S.caughtInAHidingSpot.seedsFoundLater.join(', ')})`);
    console.log(`  the body walked into it (more than half the metres that closed were its own): ${S.walkedIntoIt.nights} nights (seeds ${S.walkedIntoIt.seeds.join(', ')})`);
    console.log(`  the last dark stretch: ${S.darkSecondsMedian} s in the middle night, begun with the Statue ${S.startedAtMetresMedian} m away`);
    console.log(`  what the rules wrote at the catch: 3D body ${JSON.stringify(S.whatTheRulesWroteAtTheCatch.body)}   simulator's player ${JSON.stringify(S.whatTheRulesWroteAtTheCatch.simulator)}`);
  }
  fs.writeFileSync(path.join(ROOT, `out/why${tag}.json`), JSON.stringify(out, null, 1));
  console.log(`written: out/why${tag}.json`);
  process.exit(0);
}

const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const { createSim, SKILLS } = await import('../src/sim/night.js');
const { loadWorld } = await import('./lib/world-node.mjs');
const { makeBody } = await import('../src/game/body.js');
const { makeBot } = await import('../src/game/bot.js');
const { openSession } = await import('../src/game/session.js');

const skill = String(arg('skill', 'careful'));
let seedList = null, recordSeeds = null;
if (arg('seeds', false)) { const [from, to] = String(arg('seeds')).split('-').map(Number); seedList = []; for (let q = from; q <= to; q++) seedList.push(q); }
else {
  const ends = new Map();
  for (const f of fs.readdirSync(path.join(ROOT, 'out')).filter((f) => f === 'bot-dry.json' || /^bot-dry-more-.*\.json$/.test(f))) for (const e of JSON.parse(fs.readFileSync(path.join(ROOT, 'out', f), 'utf8')).players?.[skill]?.ends ?? []) ends.set(e.seed, e);
  recordSeeds = [...ends.keys()].sort((a, b) => a - b);
  seedList = recordSeeds.filter((q) => { const e = ends.get(q); return !e.win && e.reason === 'caught' && e.by === 'statue'; });
  const [k, of] = String(arg('slice', '1/1')).split('/').map(Number); seedList = seedList.filter((q, i) => i % of === k - 1);       // --slice 2/4: every fourth night, from the second
  if (!seedList.length) { console.log(`no night of the ${skill} body ended by the Statue in out/bot-dry*.json: run npm run bot -- --dry first, or give --seeds a-b`); process.exit(1); }
}
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8')));
const cfg = structuredClone(rules); delete cfg._from;
const body = makeBody({ nav, map, free, sight: W.sight, rules });
const source = makeBot({ sim, nav, body, skill: SKILLS[skill], rules, keep: !nohold, glance: !arg('noglance', false), edge: !!arg('edge', false), stand: !arg('nostand', false) });

const cosHalf = Math.cos(rules.flash.half * Math.PI / 180), t0 = Date.now(), LOOK = { job: 'looking at a fault', switch: 'looking at a switch', hide: 'looking at a hiding spot', lure: 'looking at a lure' };
const nights = [], whileBody = {}, whileSim = {};
let played = 0, simByStatue = 0;
for (const seed of seedList) {
  const s = openSession({ sim, nav, map, rules, seed, body, source, brain: skill });
  const log = []; let lastT = -1, bx = 0, bz = 0, sx = 0, sz = 0, have = false;
  let wasHidden = -1, hide = null, modeWas = null, flashWas = false, litWas = false;     // hide: what the Statue knew when the body last got into a spot
  while (!s.over) {
    s.step();
    const n = s.night; if (n.t === lastT && !s.over) continue; lastT = n.t;
    const S = n.C[0], P = n.P, b = body.state, w = n.wish;
    if (P.hidden >= 0 && wasHidden < 0) { const h = map.hides[P.hidden];
      hide = { spot: h.code, kind: h.kind, seenGettingIn: S.awake && S.knowsHide === P.hidden, flashlightOn: flashWas, playerInLight: litWas, statueWas: S.awake ? modeWas : 'asleep', far: +Math.hypot(S.px - body.state.x, S.py - body.state.z).toFixed(1) }; }
    wasHidden = P.hidden; modeWas = S.mode; flashWas = !!P.flash; litWas = !!n.playerLit();     // as they stood in the step before: the rules ask "in light?" as the body gets in, before the head switches the flashlight off
    if (!S.awake) { log.length = 0; have = false; continue; }
    // the rules' own test of the beam in this step (beamOn in src/sim/night.js): from the body's place as they had it, along the way they
    // were told the beam points, to the Statue where it stood before it moved in this step
    const hx = P.hx ?? b.x, hy = P.hy ?? b.z, tx = have ? sx : S.px, ty = have ? sz : S.py;
    const dx = tx - hx, dz = ty - hy, d = Math.hypot(dx, dz), cone = d < 0.01 || (dx * P.fx + dz * P.fy) / d >= cosHalf;
    let why = null;
    if (!S.lit) {
      const L = n.C[1];
      if (P.entering > 0 || b.phase === 'entering') why = 'getting in';
      else if (P.exiting > 0 || b.phase === 'exiting') why = 'getting out';
      else if (P.hidden >= 0 || b.phase !== 'free') why = 'in a hiding spot';
      else if (!P.flash) why = L.awake && Math.hypot(L.px - hx, L.py - hy) <= 22 ? 'flashlight off, the Lamplighter near' : 'flashlight off';
      else if (d > rules.flash.range) why = 'too far';
      else if (!body.clearLine(hx, hy, tx, ty)) why = 'a wall between';
      else if (LOOK[source.eyes]) why = LOOK[source.eyes];
      else if (n.bs.losSince[0] < 0) why = 'the head did not see it';
      else if (w.aim !== 0) why = 'the head did not hold it';
      else why = cone ? 'not explained' : 'turning';
    }
    // how much nearer the two came in this step, and how much of that was the body's own walking
    let mine = 0, its = 0;
    if (have && d > 1e-6) { mine = ((b.x - bx) * dx + (b.z - bz) * dz) / d; its = -((S.px - sx) * dx + (S.py - sz) * dz) / d; }
    bx = b.x; bz = b.z; sx = S.px; sz = S.py; have = true;
    log.push({ lit: S.lit, far: +d.toFixed(1), why, act: w.act, mine, its, t: n.t, statue: S.mode, head: `${w.mode}${w.aim === 0 ? ' holds it' : ''}${w.fix >= 0 ? ' wants fault ' + n.jobs[w.fix]?.code : ''}${w.sw >= 0 ? ' wants a switch' : ''}${w.hide >= 0 ? ' wants to hide' : ''}`, hand: P.fixing >= 0 ? 'fixing ' + n.jobs[P.fixing].code + ' ' + n.jobs[P.fixing].prog.toFixed(2) : b.focus ? 'in front: ' + b.focus.kind : '', eyes: source.eyes, pace: b.pace });
    if (log.length > 400) log.shift();
  }
  played++;
  const M = s.night.result, R = sim.runNight(cfg, SKILLS[skill], seed);
  // what the rules themselves wrote down at the catch (catchWhile), for the body's night and for the simulator's own player on the same seed
  if (!recordSeeds && R.reason === 'caught' && R.caughtBy === 'statue') { simByStatue++; whileSim[R.catchWhile] = (whileSim[R.catchWhile] ?? 0) + 1; }
  if (M.reason !== 'caught' || M.caughtBy !== 'statue') continue;
  whileBody[M.catchWhile] = (whileBody[M.catchWhile] ?? 0) + 1;
  if (arg('show', false)) for (const e of log.slice(-Number(arg('show')) * 4)) console.log(`  ${e.t.toFixed(2).padStart(7)}  Statue ${e.statue.padEnd(7)} ${String(e.far).padStart(5)} m ${e.lit ? 'lit ' : 'DARK'}  ${(e.why ?? '').padEnd(26)} head: ${e.head.padEnd(34)} body: ${e.pace.padEnd(5)} eyes on ${e.eyes.padEnd(8)} ${e.hand}`);
  const dark = []; let litRun = 0;                // from the catch back
  for (let k = log.length - 1; k >= 0; k--) { const e = log[k]; if (e.lit) { if (++litRun > 3) break; continue; } litRun = 0; dark.push(e); }
  const count = {}; for (const e of dark) count[e.why] = (count[e.why] ?? 0) + 1;
  const top = (c) => REASONS.reduce((a, r) => ((c[r] ?? 0) > (c[a] ?? 0) ? r : a), REASONS.find((r) => c[r]) ?? 'not explained');
  const lastFour = dark.slice(0, 4), c4 = {}; for (const e of lastFour) c4[e.why] = (c4[e.why] ?? 0) + 1;
  const best = Math.max(0, ...Object.values(c4)), last = [...lastFour].reverse().find((e) => c4[e.why] === best)?.why ?? 'not explained';
  const mine = dark.reduce((a, e) => a + Math.max(0, e.mine), 0), its = dark.reduce((a, e) => a + Math.max(0, e.its), 0), first = dark.at(-1);
  nights.push({ seed, tCatch: M.tCatch, caughtWhile: M.catchWhile, statueWas: M.catchMode, simulator: R.win ? 'won' : R.reason === 'caught' ? 'caught by ' + R.caughtBy : 'a fault left',
    last, main: top(count), darkSeconds: dark.length * 0.25, startedAt: first?.far ?? null, headAtStart: first?.act ?? null, bodyMetres: +mine.toFixed(1), statueMetres: +its.toFixed(1), walkedIn: mine > its,
    seconds: Object.fromEntries(REASONS.filter((r) => count[r]).map((r) => [r, count[r] * 0.25])), lastSteps: lastFour.map((e) => e.why).reverse(),
    hide: M.catchWhile === 'hidden' || M.catchWhile === 'getting in' ? hide : null });
}
// from the records: the simulator's player on every seed of them, once (in the first slice only, so that the parts add up)
if (recordSeeds && String(arg('slice', '1/1')).startsWith('1/')) for (const q of recordSeeds) { const R = sim.runNight(cfg, SKILLS[skill], q); if (R.reason === 'caught' && R.caughtBy === 'statue') { simByStatue++; whileSim[R.catchWhile] = (whileSim[R.catchWhile] ?? 0) + 1; } }
if (recordSeeds) played = String(arg('slice', '1/1')).startsWith('1/') ? recordSeeds.length : 0;
const out = { skill, whatIf: nohold ? 'nohold' : null, seeds: recordSeeds ? 'the nights the records name as ended by the Statue' : [seedList[0], seedList.at(-1)], played, caughtByTheStatue: nights.length, simulatorCaughtByTheStatue: simByStatue, caughtWhile: { body: whileBody, simulator: whileSim }, nights, seconds: +((Date.now() - t0) / 1000).toFixed(1) };
const part = arg('part', null), file = `out/why-${skill}${tag}${part ? '-' + part : ''}.json`;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, file), JSON.stringify(out, null, 1));
console.log(`${skill}${nohold ? ' (nohold)' : ''}: ${seedList.length} nights played again, the Statue ends ${nights.length}; of ${played} nights the simulator's player is caught by it in ${simByStatue}`);
console.log(`WHY DONE in ${out.seconds} s (${file})`);
process.exit(0);
