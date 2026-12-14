// npm run bot                          the scripted player plays one night of the real 3D game in the test browser (?mode=bot),
//                                      to the end; pictures on the way in out/work/bot/; the record is out/bot.json.
//                                      PASS: the night ran to its end with no error, the game went night, then caught or dawn,
//                                      then the title with its one line, and the same night played in Node ends the same way.
//   --seed 7 --skill careful           which night and which scripted player (careless, average, careful)
//   --nights 3                         that many nights in a row (seeds seed, seed + 1, ...)
//   --speed 60                         body steps for each picture drawn in the night (the night is the same night at any speed)
//   --shots 14                         how many pictures of the night to keep
//   --w 960 --h 540 --tier desktop
//   --name dawn                        keeps this run beside the others: pictures in out/work/bot-dawn/, record out/bot-dawn.json
//   The limits count the page's own clocks, not the wall clock, so a machine that stands still for a while fails no night:
//   --pictures 3600                    FAIL if the page draws that many pictures and nothing in the game moves (its phase, the
//                                      night's number, the night's clock): a game that stands still
//   --passes 3000                      FAIL if the page draws no picture in that many passes of this tool's loop (a pass is one
//                                      look at the page and 120 ms of the tool's own running): a page that answers but draws nothing
//                                      Also FAIL if the night's clock is past the night's length with no end (config/rules.json,
//                                      night; not looked at while `exit` is on there, where the rules give the way out more time).
//   --minutes 240                      the old limit by the wall clock, only when given: there is none without it
// npm run bot -- --dry 40              no browser and no pictures: the same body, the same scripted hands and the same rules, in Node,
//                                      for 40 seeds of each scripted player. Says how often the body gets through a night
//                                      beside the Round 15 simulator's player on the same seeds.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });

// the rules' world and the body in Node, as the game builds them in the browser
async function nodeGame({ stare = false, anyFace = false, keep = true, near = false, glance = true, edge = false, stand = true } = {}) {
  const { createSim, SKILLS } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const { makeBody } = await import('../src/game/body.js');
  const { makeBot } = await import('../src/game/bot.js');
  const { openSession } = await import('../src/game/session.js');
  const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
  const sim = createSim(W), nav = W.nav, map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
  const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8')));
  const cfg = structuredClone(rules); delete cfg._from;
  const player = (skill) => { const body = makeBody({ nav, map, free, sight: W.sight, rules, anyFace }); return { body, source: makeBot({ sim, nav, body, skill: SKILLS[skill], rules, stare, keep, near, glance, edge, stand }) }; };
  return { sim, nav, map, cfg, SKILLS, player, open: (p, skill, seed) => openSession({ sim, nav, map, rules, seed, body: p.body, source: p.source, brain: skill }) };
}

if (arg('dry', false)) {
  // What-ifs, each to size one cause of the gap between the body and the simulator's player. None of them is a rule or ships:
  // --no-knocks  the body cannot knock a noise maker, and so never slows to a sneak to pass one (the hand's distances are put out of reach)
  // --aim        the flashlight is on the Statue whenever the scripted player means to hold it there, as the simulator's player's is:
  //              the body does not have to turn its view to it, nor look away to press a thing
  // --hands      the hands act as soon as the scripted player means them to and the rules allow the reach (config hand.reach), as the
  //              simulator's player's do: no walking up to the thing, no turning to face it, no standing still first
  // --stare      the old way of the scripted body: its eyes stay on the Statue while it means to hold it, also at a fault. A fault
  //              to one side of its view is then never taken, and it stands there for minutes (the test's own fault, not a player's)
  // --anyface    keyboard and mouse, what if: the hand takes the fault the body stands at wherever the view points (inside the
  //              hand's reach), so the key can be held with the beam left on the Statue. It is run with --stare
  // --beam N     a headset, what if (with --aim): the flashlight is in the right hand and stays on the Statue while the view and the
  //              left hand go to a fault or a switch, as long as the beam is within N degrees of the view; past N it stops at N.
  //              The beam is still tested from the body's own place to the Statue's own place
  // --nohold     the way before night-08, and a headset's way: a fault is held only while the view is on it, so the scripted body looks
  //              at the fault for as long as it fixes it. (The game's way on a keyboard since night-08, and this tool's default: once
  //              the use key holds a fault the hold goes on while the key is down and the body stands still in reach, wherever the
  //              view points; the scripted body looks at the fault to take it, then looks back at the Statue.) --beam, --stare and
  //              --anyface are run with it: they were measured on that body, and a headset's hand keeps no hold
  // --near       keyboard and mouse, what if, a way of playing: the scripted body does not look at a fault while the Statue is awake,
  //              held by its beam and near enough to reach it before the fault is fixed; it holds the Statue and fixes nothing
  const near = !!arg('near', false);
  // --edge       keyboard and mouse, what if, a way of playing: to take a thing while it holds the Statue, the scripted body turns only as
  //              far as puts the thing inside the view, and keeps the Statue in the beam when both can be had at once
  const edge = !!arg('edge', false);
  const stand = !arg('nostand', false);                 // --nostand: the scripted player as it went to a fault before night-08 (see src/game/bot.js)
  const noKnocks = !!arg('no-knocks', false), aim = !!arg('aim', false), hands = !!arg('hands', false), stare = !!arg('stare', false), anyFace = !!arg('anyface', false);
  const beam = arg('beam', false) === false ? null : Number(arg('beam', 180)), cosBeam = beam == null ? -2 : Math.cos(beam * Math.PI / 180), sinBeam = beam == null ? 0 : Math.sin(beam * Math.PI / 180);
  if (noKnocks) { rules.hand.bump = -1e6; rules.hand.brush = -1e6; rules.hand.auto = -1e6; }
  const keep = !(arg('nohold', false) || beam != null || stare || anyFace);
  const glance = !arg('noglance', false);                // --noglance: the scripted player as it pressed before night-08 (see src/game/bot.js); every record made before night-08 was made that way
  const ifs = [noKnocks && 'no-knocks', aim && 'aim', beam != null && 'beam' + beam, hands && 'hands', stare && 'stare', anyFace && 'anyface', !keep && beam == null && !stare && !anyFace && 'nohold', !glance && 'noglance', keep && !stand && 'nostand', edge && 'edge', near && 'near'].filter(Boolean);
  const G = await nodeGame({ stare, anyFace, keep, near, glance, edge, stand }), { sim, cfg, SKILLS } = G;
  const n = Number(arg('dry', 40)) || 40, first = Number(arg('seed', 1)), only = arg('skill', null), t0 = Date.now(), out = { nights: n, firstSeed: first, whatIf: ifs.length ? ifs : null, players: {} };
  for (const skill of only ? [only] : ['careless', 'average', 'careful']) {
    const p = G.player(skill), body = p.body;
    let now = null;                                  // the night in play, for the what-ifs
    if (aim || hands) {
      const human = body.human;
      body.human = () => {
        const h = human(), night = now.night, w = night.wish;
        if (aim && w.aim >= 0 && night.C[w.aim].awake) {
          // toward the creature's own place; with --beam, no further from the view than the angle
          const c = night.C[w.aim], dx = c.px - h.x, dy = c.py - h.y, d = Math.hypot(dx, dy), v = Math.hypot(h.fx, h.fy);
          if (d > 1e-6 && v > 1e-6) {
            const vx = h.fx / v, vy = h.fy / v, cos = (dx * vx + dy * vy) / d, side = Math.sign(vx * dy - vy * dx) || 1;
            if (cos >= cosBeam) { h.fx = dx / d; h.fy = dy / d; }
            else { h.fx = vx * cosBeam - vy * sinBeam * side; h.fy = vy * cosBeam + vx * sinBeam * side; }
          }
        }
        if (hands) { if (w.sw >= 0) h.sw = w.sw; if (w.hide >= 0) h.hide = w.hide; if (w.leave) h.leave = true; if (w.fix >= 0 && night.jobs[w.fix]?.fixedAt < 0) h.fix = w.fix; }
        return h;
      };
    }
    let wins = 0, script = 0, caught = 0, left = 0, fixed = 0, bumps = 0, stuckSteps = 0; const by = {}, ends = [];
    for (let seed = first; seed < first + n; seed++) {
      const s = G.open(p, skill, seed); now = s;
      let still = 0, lx = 0, lz = 0;               // still: steps the head wanted to be somewhere else and the body did not move
      while (!s.over) { s.step(); const b = body.state, w = s.night.wish; if (w.mode !== 'still' && b.phase === 'free' && Math.hypot(b.x - lx, b.z - lz) < 1e-4 && s.night.P.fixing < 0 && Math.hypot(G.nav.x[w.target] - b.x, G.nav.y[w.target] - b.z) > 0.6) still++; lx = b.x; lz = b.z; }
      const M = s.night.result; if (M.win) wins++; if (M.reason === 'caught') { caught++; by[M.caughtBy] = (by[M.caughtBy] ?? 0) + 1; } else if (!M.win) left++;
      fixed += M.jobsFixed; bumps += M.bumps; stuckSteps += still;
      ends.push({ seed, win: M.win, reason: M.reason, by: M.caughtBy, t: M.endT, fixed: M.jobsFixed, bumps: M.bumps, hides: M.hides, stood: +(still / 60).toFixed(1) });
      // the Round 15 simulator's own player on the same seed, kept beside the body's night so that the two can be told apart
      const R = sim.runNight(cfg, SKILLS[skill], seed); if (R.win) script++;
      ends.at(-1).simulator = { win: R.win, reason: R.reason, by: R.caughtBy, t: R.endT, fixed: R.jobsFixed, bumps: R.bumps, hides: R.hides };
    }
    out.players[skill] = { wins, share: +(100 * wins / n).toFixed(1), simulatorOnTheSameSeeds: +(100 * script / n).toFixed(1), caught, caughtBy: by, dawnWithAFaultLeft: left, faultsFixedANight: +(fixed / n).toFixed(2), knocksANight: +(bumps / n).toFixed(2), secondsHeldUpANight: +(stuckSteps / 60 / n).toFixed(1), ends };
    console.log(`${skill.padEnd(9)} body in the 3D game's rules: ${wins}/${n} nights won (${out.players[skill].share} %)   Round 15 simulator, same seeds: ${out.players[skill].simulatorOnTheSameSeeds} %   caught ${caught} ${JSON.stringify(by)}   dawn with a fault left ${left}   faults fixed a night ${out.players[skill].faultsFixedANight}   knocks a night ${out.players[skill].knocksANight}   held up ${out.players[skill].secondsHeldUpANight} s a night`);
  }
  out.seconds = +((Date.now() - t0) / 1000).toFixed(1);
  const part = arg('part', null);                  // --part <word>: more seeds of the same thing, kept beside the first run (out/bot-dry-more-<word>.json)
  const file = part && ifs.length ? `out/bot-dry-${ifs.join('-')}-part-${part}.json` : part ? `out/bot-dry-more-${part}.json` : ifs.length ? `out/bot-dry-${ifs.join('-')}.json` : 'out/bot-dry.json';
  fs.writeFileSync(path.join(ROOT, file), JSON.stringify(out, null, 1));
  console.log(`BOT DRY DONE in ${out.seconds} s (${file})`);
  process.exit(0);
}

// ---- the real game in the test browser
const { serve, launch, openGame } = await import('./lib/harness.mjs');
const seed = Number(arg('seed', 7)), skill = String(arg('skill', 'careful')), nights = Number(arg('nights', 1)), speed = Number(arg('speed', 60));
const want = Number(arg('shots', 14)), size = { width: Number(arg('w', 960)), height: Number(arg('h', 540)) };
const name = arg('name', null), tag = name ? 'bot-' + name : 'bot';          // --name dawn: pictures in out/work/bot-dawn/, record out/bot-dawn.json
const dir = path.join(ROOT, 'out/work', tag);
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const T0 = Date.now(), site = await serve({ dist: !!arg('dist', false) }), browser = await launch();
let pass = true; const fails = [], shots = [], phases = [];
const fail = (why) => { pass = false; fails.push(why); };
try {
  const { page, info, errors } = await openGame(browser, site.url, { mode: 'bot', bot: skill, seed, nights, speed, tune: 0, tier: arg('tier', 'desktop') }, size);
  // every sound of every step, counted in the page
  await page.evaluate(() => { window.__heard = {}; window.__game.onSounds((list) => { for (const e of list) window.__heard[e.what] = (window.__heard[e.what] ?? 0) + 1; }); });
  const shot = async (name, why) => { const file = `${String(shots.length + 1).padStart(2, '0')} ${name}.jpg`; await page.screenshot({ path: path.join(dir, file), type: 'jpeg', quality: 88 }); shots.push({ file, why }); };
  // a picture is worth keeping when the night shows something new: each kind once, then the next of the same kind a while later
  const seen = {}; let lastKept = -1e9, moments = 0;
  const kinds = (n) => {
    const k = [], p = n.player, near = n.creatures.filter((c) => c.awake && c.far !== null && c.far < 9);
    if (p.fixing) k.push('fixing a fault ' + p.fixing);
    if (p.hidden) k.push('hidden in ' + p.hidden);
    if (p.tablet) k.push('tablet up');
    if (p.holding) k.push('carrying ' + p.holding);
    // the name says how near the creature is by the rules, not that it is in the picture: the scripted player looks where it walks
    for (const c of near) k.push(`${c.id} ${c.mode === 'patrol' ? 'on patrol' : 'hunting'} within 9 m, in view or not`);
    if (n.lit.length) k.push('a room light on');
    if (n.effects.strobe || n.effects.haze || n.effects.water.length || n.effects.dark) k.push('a fault at work');
    return k;
  };
  let last = null, quiet = 0;
  // the limits (see the top): what the page itself counts (window.__game.clock(): its body steps and its pictures), not the time of day
  const mostPictures = Number(arg('pictures', 3600)), mostPasses = Number(arg('passes', 3000)), minutes = arg('minutes', null);
  let moved = '', movedAt = 0, drew = -1, passes = 0;
  for (;;) {
    const n = await page.evaluate(() => { const g = window.__game, n = g.night(); return { phase: n.phase, night: n.night, t: n.t, clock: n.clock, over: n.over, player: n.player, creatures: n.creatures, lit: n.lit, effects: n.effects, faults: n.faults, screen: g.screen(), nights: g.nights().length, page: g.clock() }; });
    if (phases.at(-1) !== n.phase) {
      phases.push(n.phase);
      if (n.phase === 'night' && shots.length === 0) await shot(`night ${n.night} begins`, 'the first picture of the night');
      if (n.phase === 'title') await shot(`title after night ${n.night}`, n.screen.last);
    }
    if (n.phase === 'caught' || n.phase === 'dawn') {
      const key = `${n.night} ${n.phase}` + (n.phase === 'caught' && n.screen.black >= 1 ? ' black' : ' ' + Math.floor(quiet / (n.phase === 'dawn' ? 4 : 2)));
      if (!seen[key] && quiet < (n.phase === 'dawn' ? 28 : 12)) { seen[key] = true; await shot(`night ${n.night} ${n.phase === 'caught' ? (n.screen.black >= 1 ? 'the black after the catch' : 'caught, in the face') : (n.screen.words ? 'dawn, the words' : 'dawn, the front doors')}`, n.phase); }
      quiet++;
    } else quiet = 0;
    if (n.phase === 'night' && moments < want) {
      const fresh = kinds(n).filter((k) => !seen[k]);
      if (fresh.length || (n.t - lastKept > 720 / want && kinds(n).length)) { for (const k of fresh) seen[k] = true; lastKept = n.t; moments++; await shot(`night ${n.night} ${n.clock.replace(':', '.')} ${(fresh[0] ?? kinds(n)[0]).replace(/[^a-zA-Z0-9 ]/g, '')}`, kinds(n).join('; ')); }
    }
    last = n;
    if (n.phase === 'title' && n.nights >= nights) break;
    const now = `${n.phase} ${n.night} ${n.t} ${n.nights}`;
    if (now !== moved) { moved = now; movedAt = n.page.pictures; }
    if (n.page.pictures !== drew) { drew = n.page.pictures; passes = 0; } else passes++;
    if (n.page.pictures - movedAt > mostPictures) { fail(`the game stands still: ${n.page.pictures - movedAt} pictures drawn and nothing moved, in ${n.phase} at ${n.clock} of night ${n.night}`); break; }
    if (passes > mostPasses) { fail(`the page draws nothing: no picture in ${passes} passes of the tool, in ${n.phase} at ${n.clock} of night ${n.night}`); break; }
    if (!rules.exit && n.phase === 'night' && n.t > rules.night) { fail(`the night's clock is past the night's length (${rules.night} s) and no end came: ${n.t} s, night ${n.night}`); break; }
    if (minutes !== null && Date.now() - T0 > Number(minutes) * 60000) { fail(`not over after ${minutes} minutes by the wall clock: at ${n.clock} of night ${n.night}`); break; }
    await page.waitForTimeout(120);
  }
  const end = await page.evaluate(() => ({ nights: window.__game.nights(), screen: window.__game.screen(), heard: window.__heard, steps: window.__game.info().step, state: window.__game.night() }));
  if (errors.length) fail('errors in the page: ' + errors.join(' | '));
  if (end.nights.length !== nights) fail(`${end.nights.length} of ${nights} nights came to an end`);
  for (let i = 0; i < phases.length; i++) if (phases[i] === 'night' && !(['caught', 'dawn'].includes(phases[i + 1]) && phases[i + 2] === 'title')) fail('the game did not go night, then caught or dawn, then the title: ' + phases.join(' > '));
  if (!end.screen.title || !end.screen.last) fail('the title screen is not up with its one line');
  // the same nights in Node: the same seed and the same scripted hands must come to the same end
  const G = await nodeGame(), replay = [];
  for (const N of end.nights) {
    const p = G.player(skill), s = G.open(p, skill, N.seed); while (!s.over) s.step();
    const M = s.night.result, same = M.reason === N.reason && M.endT === N.endT && M.jobsFixed === N.jobsFixed && (M.caughtBy ?? null) === (N.caughtBy ?? null);
    if (!same) fail(`night ${N.night} (seed ${N.seed}) ended differently in Node: ${M.reason} at ${M.endT} s`);
    replay.push({ seed: N.seed, same, node: { reason: M.reason, endT: M.endT, jobsFixed: M.jobsFixed, caughtBy: M.caughtBy ?? null } });
  }
  const out = { pass, fails, player: skill, firstSeed: seed, nights: end.nights, phases, speed, size: `${size.width}x${size.height}`, tier: info.tier, card: info.gl.card, commit: info.commit,
    bodySteps: end.steps, pagePictures: last?.page.pictures ?? null, soundsHeard: end.heard, sameInNode: replay, pictures: shots, minutes: +((Date.now() - T0) / 60000).toFixed(1) };
  fs.writeFileSync(path.join(ROOT, `out/${tag}.json`), JSON.stringify(out, null, 1));
  for (const N of end.nights) console.log(`night ${N.night}  seed ${N.seed}  ${N.line}`);
  console.log(`phases: ${phases.join(' > ')}   pictures: ${shots.length} in out/work/${tag}/   sounds heard: ${Object.keys(end.heard).length} kinds   same in Node: ${replay.every((r) => r.same)}   ${out.minutes} min`);
  for (const f of fails) console.log('FAIL  ' + f);
  console.log(pass ? 'BOT PASS' : 'BOT FAIL');
} finally { await browser.close(); await site.close(); }
process.exit(pass ? 0 : 1);
