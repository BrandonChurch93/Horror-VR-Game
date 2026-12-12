// node tools/gap.mjs            The gap between the scripted player in a body (the 3D game's own body, hands and walking, in Node)
//                               and the Round 15 simulator's player, seed by seed, with what the nights that differ have in common.
//                               Reads out/bot-dry.json (npm run bot -- --dry 200) and, if it is there, out/bot-dry-no-knocks.json
//                               (npm run bot -- --dry 200 --no-knocks: the same nights with a body that cannot knock a noise maker).
//                               Writes out/bot-gap.json. Nothing here is a rule: it only counts what the two runs wrote down.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => (fs.existsSync(path.join(ROOT, f)) ? JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')) : null);
const dry = read('out/bot-dry.json'), whatIf = read('out/bot-dry-no-knocks.json');
if (!dry) { console.log('no out/bot-dry.json: run npm run bot -- --dry 200 first'); process.exit(1); }
const pct = (k, n) => +(100 * k / n).toFixed(1), mean = (a) => (a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2) : null);
// the 95 % range of a share of n nights (Wilson), in points: how far a share can move by the luck of the seeds alone
const range = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [+(100 * (c - h)).toFixed(1), +(100 * (c + h)).toFixed(1)]; };

const out = { nights: dry.nights, firstSeed: dry.firstSeed, players: {} };
for (const [skill, p] of Object.entries(dry.players)) {
  const E = p.ends.filter((e) => e.simulator), n = E.length;
  if (!n) { console.log(`${skill}: out/bot-dry.json was written before the simulator's nights were kept beside the body's; run the dry run again`); continue; }
  const body = E.filter((e) => e.win).length, sim = E.filter((e) => e.simulator.win).length;
  const both = E.filter((e) => e.win && e.simulator.win), neither = E.filter((e) => !e.win && !e.simulator.win);
  const lost = E.filter((e) => !e.win && e.simulator.win), gained = E.filter((e) => e.win && !e.simulator.win);
  const how = (list, side) => { const o = {}; for (const e of list) { const q = side(e), k = q.win ? 'won' : q.reason === 'caught' ? `caught by the ${q.by === 'lamp' ? 'Lamplighter' : q.by === 'statue' ? 'Statue' : 'Listener'}` : '6 AM with a fault left'; o[k] = (o[k] ?? 0) + 1; } return o; };
  const row = {
    nights: n, bodyWins: body, bodyShare: pct(body, n), bodyRange95: range(body, n), simulatorWins: sim, simulatorShare: pct(sim, n), simulatorRange95: range(sim, n),
    gapPoints: +(pct(body, n) - pct(sim, n)).toFixed(1),
    sameSeeds: { bothWon: both.length, bothLost: neither.length, simulatorWonBodyLost: lost.length, bodyWonSimulatorLost: gained.length },
    // the nights the simulator's player won and the body lost: how the body's night ended, and what the body did that the other did not
    simulatorWonBodyLost: {
      howTheBodysNightEnded: how(lost, (e) => e),
      withAKnockTheSimulatorDidNotMake: lost.filter((e) => e.bumps > e.simulator.bumps).length,
      heldUpOverFiveSeconds: lost.filter((e) => e.stood > 5).length,
      fixedFewerFaults: lost.filter((e) => e.fixed < e.simulator.fixed).length,
      neitherAKnockNorHeldUp: lost.filter((e) => e.bumps <= e.simulator.bumps && e.stood <= 5).length,
      knocksANight: { body: mean(lost.map((e) => e.bumps)), simulator: mean(lost.map((e) => e.simulator.bumps)) },
      hidesANight: { body: mean(lost.map((e) => e.hides)), simulator: mean(lost.map((e) => e.simulator.hides)) },
      secondsHeldUpANight: mean(lost.map((e) => e.stood)),
    },
    bodyWonSimulatorLost: { howTheSimulatorsNightEnded: how(gained, (e) => e.simulator) },
    allNights: {
      knocksANight: { body: mean(E.map((e) => e.bumps)), simulator: mean(E.map((e) => e.simulator.bumps)) },
      hidesANight: { body: mean(E.map((e) => e.hides)), simulator: mean(E.map((e) => e.simulator.hides)) },
      faultsFixedANight: { body: mean(E.map((e) => e.fixed)), simulator: mean(E.map((e) => e.simulator.fixed)) },
      secondsHeldUpANight: mean(E.map((e) => e.stood)),
      caughtBy: { body: how(E.filter((e) => !e.win), (e) => e), simulator: how(E.filter((e) => !e.simulator.win), (e) => e.simulator) },
    },
  };
  const w = whatIf?.players?.[skill];
  if (w && whatIf.nights === dry.nights && whatIf.firstSeed === dry.firstSeed) {
    row.ifTheBodyCouldNotKnock = { bodyWins: w.wins, bodyShare: w.share, gapPoints: +(w.share - row.simulatorShare).toFixed(1), pointsTheKnocksCost: +(w.share - row.bodyShare).toFixed(1) };
  }
  out.players[skill] = row;
  console.log(`${skill.padEnd(9)} body ${row.bodyShare} % (${row.bodyRange95.join(' to ')})   simulator ${row.simulatorShare} % (${row.simulatorRange95.join(' to ')})   gap ${row.gapPoints} points on ${n} seeds`);
  console.log(`          same seed: both won ${both.length}, both lost ${neither.length}, simulator won and body lost ${lost.length}, body won and simulator lost ${gained.length}`);
  console.log(`          of the ${lost.length} the body lost: ${JSON.stringify(row.simulatorWonBodyLost.howTheBodysNightEnded)}; with a knock the simulator did not make ${row.simulatorWonBodyLost.withAKnockTheSimulatorDidNotMake}, held up over 5 s ${row.simulatorWonBodyLost.heldUpOverFiveSeconds}, neither ${row.simulatorWonBodyLost.neitherAKnockNorHeldUp}`);
  console.log(`          every night: knocks ${row.allNights.knocksANight.body} (simulator ${row.allNights.knocksANight.simulator}), hides ${row.allNights.hidesANight.body} (${row.allNights.hidesANight.simulator}), faults fixed ${row.allNights.faultsFixedANight.body} (${row.allNights.faultsFixedANight.simulator}), held up ${row.allNights.secondsHeldUpANight} s`);
  if (row.ifTheBodyCouldNotKnock) console.log(`          if the body could not knock a noise maker: ${row.ifTheBodyCouldNotKnock.bodyShare} % (the knocks cost ${row.ifTheBodyCouldNotKnock.pointsTheKnocksCost} points; the gap would be ${row.ifTheBodyCouldNotKnock.gapPoints})`);
}

// The gap by cause: one what-if at a time (npm run bot -- --dry 200 with --no-knocks, --aim, --hands, or all three), on the same
// seeds. The points a what-if gives back are the size of its cause; they need not add up (a night lost to two causes is given
// back by neither alone), so the run with all three is beside them, and what is left after it is the rest.
const IFS = [['no-knocks', 'the body neither knocks a noise maker nor slows to a sneak to pass one'], ['aim', 'the flashlight is on the Statue whenever the scripted player means it to be, without turning the view'],
  ['hands', 'the hands act as soon as the scripted player means them to, from as far as the rules allow'], ['no-knocks-aim-hands', 'all three']];
const statue = (p) => p.caughtBy?.statue ?? 0;
out.byCause = {};
console.log('\nThe gap by cause, in points of nights won (what-ifs; none of them is a rule or ships)');
for (const [skill, row] of Object.entries(out.players)) {
  const base = dry.players[skill], sim = row.simulatorShare, table = [];
  const simBy = row.allNights.caughtBy.simulator;
  console.log(`${skill}: body ${row.bodyShare} %, simulator ${sim} %, gap ${row.gapPoints}; caught by the Statue ${statue(base)} (simulator ${simBy['caught by the Statue'] ?? 0}); 6 AM with a fault left ${base.dawnWithAFaultLeft} (simulator ${simBy['6 AM with a fault left'] ?? simBy['dawn with a fault left'] ?? '?'})`);
  for (const [name, what] of IFS) {
    const w = read(`out/bot-dry-${name}.json`), q = w?.players?.[skill];
    if (!q || w.nights !== dry.nights || w.firstSeed !== dry.firstSeed) { console.log(`  ${name.padEnd(20)} not run`); continue; }
    const line = { whatIf: name, what, bodyShare: q.share, pointsGivenBack: +(q.share - row.bodyShare).toFixed(1), gapLeft: +(q.share - sim).toFixed(1), caughtByTheStatue: statue(q), caughtByTheLamplighter: q.caughtBy?.lamp ?? 0, caughtByTheListener: q.caughtBy?.listener ?? 0, dawnWithAFaultLeft: q.dawnWithAFaultLeft, faultsFixedANight: q.faultsFixedANight, knocksANight: q.knocksANight };
    table.push(line);
    console.log(`  ${name.padEnd(20)} ${String(q.share).padStart(5)} %   gives back ${String(line.pointsGivenBack).padStart(5)}   gap left ${String(line.gapLeft).padStart(6)}   Statue ${String(line.caughtByTheStatue).padStart(3)}  Lamplighter ${String(line.caughtByTheLamplighter).padStart(3)}  Listener ${String(line.caughtByTheListener).padStart(3)}  fault left ${String(line.dawnWithAFaultLeft).padStart(3)}  fixed ${line.faultsFixedANight}`);
  }
  out.byCause[skill] = table;
}

// ---- The one table (asked for by the lead, Dec 11): the gap sized by cause, each cause with its points and with the word on
// whether a real player meets it too. The causes are measured one at a time by tools/ladder.mjs (the scripted head with a point
// body on the walking graph: out/bot-ladder.json), where each row differs from the row before it by one thing only; what is left
// after the last row is the 3D body itself (all the body's nights: out/bot-dry.json and out/bot-dry-more-*.json, same seeds).
const ladder = read('out/bot-ladder.json');
if (ladder) {
  const more = fs.readdirSync(path.join(ROOT, 'out')).filter((f) => /^bot-dry-more-.*\.json$/.test(f)).map((f) => read('out/' + f));
  out.table = {};
  console.log('\nTHE GAP BY CAUSE, in points of nights won (a minus is a loss against the simulator\'s player). MEASURED; nothing here is a rule or ships.');
  for (const skill of Object.keys(ladder.players)) {
    const L = ladder.players[skill], nL = ladder.nights[skill] ?? ladder.nights;
    const ends = new Map();
    for (const d of [dry, ...more]) for (const e of d.players?.[skill]?.ends ?? []) if (e.simulator) ends.set(e.seed, e);
    const E = [...ends.values()], n = E.length, share = (f) => pct(E.filter(f).length, n);
    const body = { won: share((e) => e.win), statue: share((e) => !e.win && e.reason === 'caught' && e.by === 'statue'), lamp: share((e) => !e.win && e.reason === 'caught' && e.by === 'lamp'),
      listener: share((e) => !e.win && e.reason === 'caught' && e.by === 'listener'), left: share((e) => !e.win && e.reason !== 'caught') };
    const simSame = share((e) => e.simulator.win), gap = +(body.won - simSame).toFixed(1);
    const now = !!L['on time with all three'];           // the ladder as it is run since night-07: the scripted body acts in the step its head thinks in
    const d = (a, b) => +(L[a].share - L[b].share).toFixed(1), full = L[now ? 'on time with all three' : 'late, placed, turns, knocks'], sum = +(full.share - L.simulator.share).toFixed(1);
    const moved = (a, b) => `Statue ${(L[a].caughtByTheStatue - L[b].caughtByTheStatue).toFixed(1)}, Lamplighter ${(L[a].caughtByTheLamplighter - L[b].caughtByTheLamplighter).toFixed(1)}, Listener ${(L[a].caughtByTheListener - L[b].caughtByTheListener).toFixed(1)}, 6 AM with a fault left ${(L[a].dawnWithAFaultLeft - L[b].dawnWithAFaultLeft).toFixed(1)}`;
    const one = now ? +(d('on time and placed', 'on time') + d('on time and turns', 'on time') + d('on time and knocks', 'on time')).toFixed(1) : +(d('late, placed', 'late') + d('late, turns', 'late') + d('late, knocks', 'late')).toFixed(1);
    const rows = now ? [
      { cause: 'the Statue: the beam has to be pointed', points: d('on time', 'simulator'), losses: moved('on time', 'simulator'), realPlayer: 'meets it too',
        why: 'the simulator\'s player lights the Statue by naming it; any body lights it only if it is inside the 25 degree beam' },
      { cause: 'the body has a place of its own, between the points of the walking graph', points: d('on time and placed', 'on time'), losses: moved('on time and placed', 'on time'), realPlayer: 'meets it too',
        why: 'the body is told to the rules by where it is: they count it part of the way along the link it stands nearest, and test the beam from its own place to the creature\'s own place' },
      { cause: 'the Statue: how fast the beam comes round', points: d('on time and turns', 'on time'), losses: moved('on time and turns', 'on time'), realPlayer: 'meets it too (a hand turns faster than the scripted body)', why: 'the scripted body turns at 9 radians a second' },
      { cause: 'knocks', points: d('on time and knocks', 'on time'), losses: moved('on time and knocks', 'on time'), realPlayer: 'meets them too, and so does the simulator\'s player', why: 'the point body knocks by the scripted player\'s own chances' },
      { cause: 'the last three together are not their sum', points: +(sum - d('on time', 'simulator') - one).toFixed(1), losses: '', realPlayer: '', why: 'a night lost to two causes is counted once' },
    ] : [
      { cause: 'the Statue: the beam has to be pointed', points: d('on time', 'simulator'), losses: moved('on time', 'simulator'), realPlayer: 'meets it too',
        why: 'the simulator\'s player lights the Statue by naming it; any body lights it only if it is inside the 25 degree beam, tested from the body\'s point of the walking graph' },
      { cause: 'feet and hands one rules step late', points: d('feet and hands late', 'on time'), losses: moved('feet and hands late', 'on time'), realPlayer: 'only the scripted player',
        why: 'the scripted head thinks inside a rules step and its body acts in the quarter second after; the simulator\'s player acts in the step it thinks in. A real player\'s own slowness is what the skill\'s react time already stands for' },
      { cause: 'the flashlight one rules step late', points: d('late', 'feet and hands late'), losses: moved('late', 'feet and hands late'), realPlayer: 'only the scripted player', why: 'as above, for the switch of the flashlight and where it points' },
      { cause: 'the body counts as standing on its nearest point of the walking graph', points: d('late, placed', 'late'), losses: moved('late, placed', 'late'), realPlayer: 'meets it too',
        why: 'the simulator\'s player is counted part of the way along a link; a body is told to the rules by where it is, and they take the nearest point' },
      { cause: 'the Statue: how fast the beam comes round', points: d('late, turns', 'late'), losses: moved('late, turns', 'late'), realPlayer: 'meets it too (a hand turns faster than the scripted body)', why: 'the scripted body turns at 9 radians a second' },
      { cause: 'knocks', points: d('late, knocks', 'late'), losses: moved('late, knocks', 'late'), realPlayer: 'meets them too, and so does the simulator\'s player',
        why: 'the point body knocks by the scripted player\'s own chances. The 3D body knocks less often than the simulator\'s player, so knocks are not a cause of the gap' },
      { cause: 'the last three together are not their sum', points: +(sum - d('late', 'simulator') - one).toFixed(1), losses: '', realPlayer: '', why: 'a night lost to two causes is counted once' },
    ];
    const rest = +(gap - sum).toFixed(1);
    const restBy = `Statue ${(body.statue - full.caughtByTheStatue).toFixed(1)}, Lamplighter ${(body.lamp - full.caughtByTheLamplighter).toFixed(1)}, Listener ${(body.listener - full.caughtByTheListener).toFixed(1)}, 6 AM with a fault left ${(body.left - full.dawnWithAFaultLeft).toFixed(1)}`;
    rows.push({ cause: 'what is left: the 3D body itself', points: rest, losses: restBy, realPlayer: 'UNKNOWN how much of it a real player meets: no record says what the body was doing when these nights were lost (tools/why.mjs reads the Statue\'s)',
      why: 'walking round corners and through doors instead of along links, turning to face a thing and stopping before the hands act, being held up' });
    out.table[skill] = { ladderNights: nL, ladderRange95Points: +(196 * Math.sqrt(0.25 / nL) * Math.SQRT2).toFixed(1), bodyNights: n, bodyRange95Points: +(196 * Math.sqrt(0.25 / n) * Math.SQRT2).toFixed(1),
      simulator: L.simulator.share, simulatorOnTheBodysSeeds: simSame, body: body.won, gapPoints: gap, pointBodyWithEveryCause: full.share, rows,
      howNightsEnd: { simulator: { statue: L.simulator.caughtByTheStatue, lamplighter: L.simulator.caughtByTheLamplighter, listener: L.simulator.caughtByTheListener, faultLeft: L.simulator.dawnWithAFaultLeft },
        pointBodyWithEveryCause: { statue: full.caughtByTheStatue, lamplighter: full.caughtByTheLamplighter, listener: full.caughtByTheListener, faultLeft: full.dawnWithAFaultLeft },
        body: { statue: body.statue, lamplighter: body.lamp, listener: body.listener, faultLeft: body.left } } };
    console.log(`\n${skill}: simulator ${L.simulator.share} % (${nL} seeds), 3D body ${body.won} % against ${simSame} % on its ${n} seeds: gap ${gap}. A difference of two shares moves about ${out.table[skill].ladderRange95Points} points by luck on ${nL} seeds, ${out.table[skill].bodyRange95Points} on ${n}.`);
    for (const r of rows) console.log(`  ${String(r.points >= 0 ? '+' + r.points : r.points).padStart(6)}  ${r.cause.padEnd(70)} ${r.realPlayer}${r.losses ? `\n          nights lost more, in points: ${r.losses}` : ''}`);
    const H = out.table[skill].howNightsEnd, line = (k, o) => `  ${k.padEnd(28)} Statue ${String(o.statue).padStart(5)} %  Lamplighter ${String(o.lamplighter).padStart(5)} %  Listener ${String(o.listener).padStart(5)} %  6 AM with a fault left ${String(o.faultLeft).padStart(5)} %`;
    console.log('  how the nights end, of all nights:'); console.log(line('simulator', H.simulator)); console.log(line('point body, every cause', H.pointBodyWithEveryCause)); console.log(line('3D body', H.body));
  }
}
// THE BODIES: the same scripted head in every way a player can hold the game. Each line is every night there is of it:
// out/bot-dry<-name>.json and its parts (out/bot-dry-more-*.json for the body that ships, out/bot-dry-<name>-part-*.json for the rest).
{
  const BODIES = [
    ['', 'keyboard and mouse: once the key holds a fault the hold goes on wherever the view points', 'the body the game has (since night-08)'],
    ['edge', 'keyboard and mouse, what if: to take a thing it turns only as far as keeps the Statue in the beam, when both can be had', 'what if, a way of playing; does not ship'],
    ['nostand', 'the body the game has, the scripted player with the press fix and without feet first at a fault', 'the scripted player between the two fixes of night-08'],
    ['noglance', 'the body the game has, the scripted player before both fixes of night-08', 'the scripted player as it was until night-08'],
    ['nohold', 'keyboard and mouse, the way before night-08: it looks at the fault for as long as it fixes it', 'the default until night-08; does not ship on a keyboard'],
    ['stare', 'keyboard and mouse, the old scripted way: eyes held on the Statue', "the test's own fault: it stands at a fault for minutes"],
    ['stare-anyface', 'keyboard and mouse, what if: the hand takes the fault wherever the view points', 'what if; does not ship'],
    ['nohold-near', 'the way before night-08, what if: it holds the Statue and does not fix while the Statue could reach it first', 'what if, a way of playing; does not ship'],
    ['aim-beam60', 'headset, what if: the beam stays on the Statue up to 60 degrees from the view', 'what if; does not ship'],
    ['aim-beam90', 'headset, what if: up to 90 degrees', 'what if; UNKNOWN whether a real arm and headset reach it'],
    ['aim-beam120', 'headset, what if: up to 120 degrees', 'what if; UNKNOWN whether a real arm and headset reach it'],
  ];
  const files = fs.readdirSync(path.join(ROOT, 'out'));
  out.bodies = {};
  console.log('\nTHE BODIES, nights won and how the rest end, in shares of all nights. MEASURED; the simulator is the Round 15 player on the same seeds.');
  console.log('Only the first line has both fixes of the scripted player (src/game/bot.js: glance, stand). The edge line was measured with the press fix only: compare it with the line below it. The what-ifs under the line "before both fixes" were measured before them: compare those with that line.');
  for (const skill of ['average', 'careful']) {
    out.bodies[skill] = []; console.log(`\n${skill}`);
    for (const [name, what, note] of BODIES) {
      const list = files.filter((f) => (name ? f === `bot-dry-${name}.json` || f.startsWith(`bot-dry-${name}-part-`) : f === 'bot-dry.json' || /^bot-dry-more-/.test(f)) && f.endsWith('.json'));
      const ends = new Map(); for (const f of list) for (const e of read('out/' + f).players?.[skill]?.ends ?? []) if (e.simulator) ends.set(e.seed, e);
      const E = [...ends.values()], n = E.length; if (!n) continue;
      const share = (f) => pct(E.filter(f).length, n), by = (k) => share((e) => !e.win && e.reason === 'caught' && e.by === k);
      const row = { body: name || 'default', what, note, nights: n, won: share((e) => e.win), simulator: share((e) => e.simulator.win), statue: by('statue'), lamplighter: by('lamp'), listener: by('listener'), faultLeft: share((e) => !e.win && e.reason !== 'caught') };
      row.gapPoints = +(row.won - row.simulator).toFixed(1); out.bodies[skill].push(row);
      console.log(`  ${what.padEnd(106)} ${String(row.won).padStart(5)} %  simulator ${String(row.simulator).padStart(5)} %  gap ${String(row.gapPoints).padStart(6)}   Statue ${String(row.statue).padStart(5)}  Lamplighter ${String(row.lamplighter).padStart(5)}  Listener ${String(row.listener).padStart(5)}  fault left ${String(row.faultLeft).padStart(5)}   ${n} seeds`);
    }
  }
}
fs.writeFileSync(path.join(ROOT, 'out/bot-gap.json'), JSON.stringify(out, null, 1));
console.log('written: out/bot-gap.json');
