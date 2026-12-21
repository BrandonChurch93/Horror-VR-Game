#!/usr/bin/env node
// tools/lib/storage-seam-grips.mjs -- R547 (lead 1040, Dec 21, 2026): a standalone check of the hand's way in at H4 (Storage, "Among the
// sheeted figures") with and without a grip line for H4 in data/rooms.json. It runs the REAL src/xr/way.js (makeWay), the
// real game body, session and night of the checkout it is pointed at, with made-up hands. No page, no picture, no headset,
// nothing fetched, and NO FILE IS WRITTEN OR CHANGED: the record is altered in memory as data/rooms.json is read.
//
//   node tools/lib/storage-seam-grips.mjs --repo /path/to/checkout            (default --repo: the folder it is run from)
//   optional: --grip 28.4,1.05,2.3   --stand 28.35,2.75   --json   (prints all the data after the lines)
//   exit code 0: every check passed; 1: a check failed; 2: it could not run
//
// Two runs in two child processes (way.js reads the record once, as it is loaded):
//   orig: any `grip` of an H4 line taken out of the record (the stand-in place);
//   new : the line { "code": "H4", "grip": [x, up, z] } in storage.own_things, the form of H16 (the other spot of kind among).
// way.step is told the using hand as hands.left whatever the setting (as the page's source does); the setting XR.hands.light
// changes which side an edge stands on and the hand the prompt names.
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 1 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : d; };
const REPO = resolve(arg('--repo', process.cwd())) + '/', GRIP = arg('--grip', '28.4,1.05,2.3').split(',').map(Number), STAND = arg('--stand', '28.35,2.75').split(',').map(Number);
const MODE = process.env.H4QA, r3 = (v) => Math.round(v * 1000) / 1000, r6 = (v) => Math.round(v * 1e6) / 1e6, deg = 180 / Math.PI;

if (MODE) {
  // ------------------------------------------------------------------ one run (child)
  register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export async function load(url, context, next) {
  if (url.endsWith('/data/rooms.json')) { const r = JSON.parse(readFileSync(fileURLToPath(url), 'utf8')); const own = (r.storage.own_things ??= []);
    for (const l of own) if (l && l.code === 'H4') delete l.grip;
    if (${JSON.stringify(MODE)} === 'new') { const l = own.find((q) => q && q.code === 'H4'); if (l) l.grip = ${JSON.stringify(GRIP)}; else own.push({ code: 'H4', grip: ${JSON.stringify(GRIP)} }); }
    return { format: 'module', shortCircuit: true, source: 'export default ' + JSON.stringify(r) + ';' }; }
  if (url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8') + ';' };
  if (url.endsWith('/src/world/props.js')) return { format: 'module', shortCircuit: true, source: 'export const propBody = () => null;' };
  return next(url, context);
}`), import.meta.url);
  process.chdir(REPO);
  const imp = (p) => import(pathToFileURL(REPO + p).href);
  const THREE = await imp('node_modules/three/build/three.module.js').catch(() => import('three'));
  const { XR } = await imp('src/xr/numbers.js'); const { makeWay } = await imp('src/xr/way.js');
  const { loadWorld } = await imp('tools/lib/world-node.mjs'); const { createSim } = await imp('src/sim/night.js');
  const { makeBody } = await imp('src/game/body.js'); const { openSession } = await imp('src/game/session.js');
  const { byHandOf, wordsOf, atEdgeOf, blankIntent } = await imp('src/game/input.js'); const { BODY_HZ } = await imp('src/core/time.js');
  const read = (p) => JSON.parse(readFileSync(REPO + p, 'utf8')), MAP = read('data/map.json'), RULES = read('config/rules.json'), FREE = new Uint8Array(readFileSync(REPO + 'data/free.u8'));
  const found = (read('data/rooms.json').storage.own_things ?? []).filter((l) => l && l.code === 'H4' && l.grip !== undefined).map((l) => l.grip);
  const realLog = console.log; console.log = () => {};
  const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
  function night(light, seed) {
    XR.hands.light = light;
    const body = makeBody({ nav, sight, rules: RULES, map: MAP, free: FREE }), b = body.state;
    const game = { body, live: { dt: 1 / BODY_HZ }, things: { grips: () => [] }, session: null };
    const way = makeWay({ scene: new THREE.Scene(), game, lookOut: (h) => Math.atan2(-(h.ex - h.x), -(h.ez - h.z)) });
    let intent = blankIntent(), was = false, steps = 0;
    const source = { name: 'headset', words: 'headset', light: () => XR.hands.light, read: () => intent, atEdge: (c) => way.atEdge(c) };
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const s = openSession({ sim, map: MAP, nav, rules: RULES, seed, body, source }); game.session = s; s.step();
    const h = body.hides.find((q) => q.code === 'H4');
    // one body step. hand: where the using hand is (null: none); grab: closed now; at: where it was when it closed (default: here)
    const one = (hand, grab, at) => { const closed = grab && !was, opened = !grab && was; was = grab; const use = way.step(b, hand ? { left: { grip: hand } } : null, { grab, closed, opened, at: closed ? (at ?? hand) : null }); intent = { ...blankIntent(), use: use === true }; s.step(); steps++; return use; };
    const focus = () => (b.focus ? `${b.focus.kind}:${b.focus.o?.code ?? b.focus.i}${b.focus.kind === 'hide' ? (b.focus.open ? ' open' : ' shut') : ''}` : 'none');
    const stand = () => { const ok = body.put(STAND[0], STAND[1], STAND[0], STAND[1] - 1); one(null, false); return ok; };
    const draw = () => { way.frame({ presenting: true, dt: 1 / BODY_HZ, head: [b.x, b.z], b }); way.group.updateMatrixWorld(true); const o = {};
      for (const m of way.group.children) { if (!m.visible) continue; const bx = new THREE.Box3().setFromObject(m); o[m.name] = { at: m.position.toArray().map(r6), size: m.scale.toArray().map(r6), turn: [m.rotation.x, m.rotation.y, m.rotation.z].map((v) => r3(v * deg)), min: bx.min.toArray().map(r6), max: bx.max.toArray().map(r6), color: '#' + m.material.color.getHexString() }; }
      return o; };
    return { s, b, body, way, h, one, focus, stand, draw, open: s.night?.hideOpen ? s.night.hideOpen[h.i] === 1 : null, n: () => steps };
  }
  let openSeed = null, shutSeed = null;
  for (let seed = 1; seed <= 40 && (openSeed === null || shutSeed === null); seed++) { const o = night('right', seed).open; if (o === true && openSeed === null) openSeed = seed; if (o === false && shutSeed === null) shutSeed = seed; }
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k, p[2] + v[2] * k], DIRS = { down: [0, -1, 0], up: [0, 1, 0], east: [1, 0, 0], west: [-1, 0, 0], north: [0, 0, -1], south: [0, 0, 1] };
  const res = { mode: MODE, found, openSeed, shutSeed, way: XR.way, hands: {} };
  for (const light of ['right', 'left']) { const who = light === 'right' ? 'left' : 'right', R = (res.hands[who] = { light });
    let N = night(light, openSeed); const h = N.h, FAR = add(GRIP, DIRS.south, 0.3);
    if (!res.grips) { res.grips = N.way.grips(); res.h4 = { x: h.x, z: h.z, ex: h.ex, ez: h.ez, kind: h.kind, name: h.name }; }
    R.edges = Object.fromEntries(N.body.hides.map((q) => [q.code, { in: N.way.edgeOf(q, 'in'), out: N.way.edgeOf(q, 'out') }]));
    const REST = R.edges.H4.in.rest, OUT = R.edges.H4.out.rest;
    // open: in front, prompt, marker far / near
    R.put = N.stand(); R.body = [r6(N.b.x), r6(N.b.z)]; R.yaw = r3(N.b.yaw * deg); R.front = N.focus(); N.one(FAR, false); R.prompt = N.b.prompt; R.markerFar = N.draw();
    N.one(REST, false); R.markerNear = N.draw(); R.restLevel = r3(Math.hypot(REST[0] - N.b.x, REST[2] - N.b.z));
    // offsets: the hand closes this far from the edge, six ways
    R.offsets = {};
    const enter = (p) => { const M = night(light, openSeed); M.stand(); M.one(p, false); const use = M.one(p, true); let n = 0; const ph = [M.b.phase]; while (M.b.phase !== 'hidden' && n < 200) { M.one(p, true); n++; if (ph[ph.length - 1] !== M.b.phase) ph.push(M.b.phase); } return { press: use === true, hidden: M.b.phase === 'hidden', steps: n, phases: ph, M }; };
    { const e = enter(REST); R.offsets['0'] = { press: e.press, hidden: e.hidden, steps: e.steps, phases: e.phases }; }
    for (const [name, v] of Object.entries(DIRS)) for (const off of [0.139, 0.141]) { const e = enter(add(REST, v, off)); R.offsets[`${off} ${name}`] = { press: e.press, hidden: e.hidden, steps: e.steps }; }
    // closes out of reach (0.3 m south, towards the body), comes to the edge closed, waits 1 s; then a fresh closing there
    { const M = night(light, openSeed); M.stand(); M.one(FAR, false); let any = M.one(FAR, true) === true; for (let k = 1; k <= 12; k++) any = (M.one(add(FAR, DIRS.north, 0.3 * k / 12), true) === true) || any; for (let k = 0; k < 60; k++) any = (M.one(REST, true) === true) || any;
      const phase = M.b.phase, held = M.way.state().cur?.held ?? null; for (let k = 0; k < 3; k++) M.one(REST, false); const fresh = M.one(REST, true) === true; R.arriveClosed = { anyPress: any, phase, held, thenFreshPress: fresh }; }
    // the closing itself was made out of reach, the hand is at the edge by the step
    { const M = night(light, openSeed); M.stand(); M.one(FAR, false); const use = M.one(REST, true, FAR); let any = use === true; for (let k = 0; k < 60; k++) any = (M.one(REST, true) === true) || any; R.closedFarHandNear = { anyPress: any, phase: M.b.phase }; }
    // held through hiding: closes at the edge, stays closed; once hidden the closed hand goes to the edge inside and stays 12 s
    { const e = enter(REST), M = e.M; let presses = 0, notHidden = 0; for (let k = 0; k < 12 * BODY_HZ; k++) { if (M.one(OUT, true) === true) presses++; if (M.b.phase !== 'hidden') notHidden++; }
      R.held = { hidden: e.hidden, heldSteps: 12 * BODY_HZ, presses, stepsNotHidden: notHidden, pulses: M.way.state().pulses, promptHidden: M.b.prompt, markerInside: M.draw() };
      for (let k = 0; k < 20; k++) M.one(OUT, false); const use = M.one(OUT, true) === true; let n = 0; const ph = [M.b.phase]; while (M.b.phase !== 'free' && n < 200) { M.one(OUT, true); n++; if (ph[ph.length - 1] !== M.b.phase) ph.push(M.b.phase); }
      R.exit = { press: use, free: M.b.phase === 'free', steps: n, phases: ph, body: [r6(M.b.x), r6(M.b.z)], pulses: M.way.state().pulses }; }
    // boarded: the other night
    if (shutSeed !== null) { const M = night(light, shutSeed); const put = M.stand(), front = M.focus(); M.one(FAR, false); const marker = M.draw(); M.one(REST, false); const prompt = M.b.prompt; const phases = new Set([M.b.phase]); const first = M.one(REST, true); phases.add(M.b.phase);
      for (let k = 0; k < 200; k++) { M.one(REST, true); phases.add(M.b.phase); } for (let k = 0; k < 5; k++) M.one(REST, false); const second = M.one(REST, true); for (let k = 0; k < 200; k++) { M.one(REST, true); phases.add(M.b.phase); }
      R.boarded = { put, open: M.open, front, prompt, promptAfter: M.b.prompt, first, second, phases: [...phases], pulses: M.way.state().pulses, absent: M.way.state().absent.includes('H4'), marker, body: [r6(M.b.x), r6(M.b.z)] }; }
  }
  realLog(JSON.stringify(res));
} else {
  // ------------------------------------------------------------------ both runs, compared (parent)
  const run = (mode) => { const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--repo', REPO, '--grip', GRIP.join(','), '--stand', STAND.join(',')], { env: { ...process.env, H4QA: mode }, encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status !== 0) { console.error(`the ${mode} run could not finish:\n${(r.stderr || '').slice(0, 1500)}`); process.exit(2); } return JSON.parse(r.stdout.trim().split('\n').pop()); };
  const O = run('orig'), N = run('new'); let pass = 0, fail = 0;
  const J = JSON.stringify, near = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= 1e-9);
  const check = (name, ok, got) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${got === undefined ? '' : '  [' + (typeof got === 'string' ? got : J(got)) + ']'}`); };
  const W = N.way, cap = (s) => s[0].toUpperCase() + s.slice(1);
  console.log(`xr-h4-grip-qa: repo ${REPO}`); console.log(`H4 ${J(N.h4)}; grip ${J(GRIP)}; body stands at ${J(STAND)} looking north; open on seed ${N.openSeed}, boarded on seed ${N.shutSeed}; H4 grip in the repo's own record: ${N.found.length ? J(N.found) : 'none'}`);
  console.log(`numbers (XR.way): take within ${W.grip} m; bar ${W.bar.long} x ${W.bar.thick} m; far ${W.far} m\n`);
  check('orig: no grip given for H4', !('H4' in O.grips.given), Object.keys(O.grips.given).join(' '));
  check('new: H4 given exactly the grip, nothing refused that orig did not refuse', near(N.grips.given.H4 ?? [], GRIP) && J(N.grips.refused) === J(O.grips.refused), { H4: N.grips.given.H4, refused: N.grips.refused });
  { const { H4: _a, ...rest } = N.grips.given; check('new: every other given grip as in orig', J(rest) === J(O.grips.given), Object.keys(rest).length + ' grips'); }
  for (const who of ['left', 'right']) { const o = O.hands[who], n = N.hands[who], codes = Object.keys(o.edges).filter((c) => c !== 'H4');
    console.log(`\n-- ${who} hand uses (flashlight ${o.light})`);
    check(`${who}: no other spot's edge moved, in or out (${codes.length} spots x 2)`, codes.every((c) => J(o.edges[c]) === J(n.edges[c])) && Object.keys(n.edges).length === codes.length + 1, codes.filter((c) => J(o.edges[c]) !== J(n.edges[c])).join(' ') || 'none moved');
    check(`${who}: H4 edge inside (to get out) unchanged`, J(o.edges.H4.out) === J(n.edges.H4.out), o.edges.H4.out.rest.map(r3));
    const eo = o.edges.H4.in, en = n.edges.H4.in;
    check(`${who}: new H4 edge rests exactly at the grip, only taken, given, upright`, near(en.rest, GRIP) && en.kind === 'take' && en.way === null && en.need === 0 && en.given === true && en.upright === true, { rest: en.rest, kind: en.kind, given: en.given, upright: en.upright });
    check(`${who}: orig H4 edge (stand-in) only taken, not given, not upright`, eo.kind === 'take' && eo.way === null && !eo.given && !eo.upright, { rest: eo.rest.map(r6), apart: r6(Math.hypot(eo.rest[0] - en.rest[0], eo.rest[1] - en.rest[1], eo.rest[2] - en.rest[2])) });
    for (const [tag, x] of [['orig', o], ['new', n]]) { const t = `${who} ${tag}`, want = `${cap(who)} grip on the edge: hide in here (${N.h4.name})`;
      check(`${t}: stands at the place, H4 in front and open`, x.put === true && x.front === 'hide:H4 open', { body: x.body, yaw: x.yaw, front: x.front, edgeLevel: x.restLevel });
      check(`${t}: prompt names the ${who} hand`, x.prompt === want, x.prompt);
      const offs = Object.entries(x.offsets), inOk = offs.filter(([k]) => !k.startsWith('0.141')), outOk = offs.filter(([k]) => k.startsWith('0.141'));
      check(`${t}: closing on the edge and 139 mm off it (6 ways) presses and hides`, inOk.length === 7 && inOk.every(([, v]) => v.press && v.hidden), { hiddenAfterSteps: [...new Set(inOk.map(([, v]) => v.steps))], phases: x.offsets['0'].phases });
      check(`${t}: closing 141 mm off it (6 ways) does nothing`, outOk.length === 6 && outOk.every(([, v]) => !v.press && !v.hidden));
      check(`${t}: closed 0.3 m away, brought to the edge closed, held 1 s: nothing; a fresh closing there then presses`, !x.arriveClosed.anyPress && x.arriveClosed.phase === 'free' && x.arriveClosed.thenFreshPress, x.arriveClosed);
      check(`${t}: a closing made out of reach with the hand at the edge by the step: nothing`, !x.closedFarHandNear.anyPress && x.closedFarHandNear.phase === 'free', x.closedFarHandNear);
      check(`${t}: held closed through hiding and 12 s at the edge inside: no second press, stays hidden`, x.held.hidden && x.held.presses === 0 && x.held.stepsNotHidden === 0 && x.held.pulses === 1, { presses: x.held.presses, stepsNotHidden: x.held.stepsNotHidden, pulses: x.held.pulses, prompt: x.held.promptHidden });
      check(`${t}: let go and a fresh closing inside gets out, to the way in`, x.exit.press && x.exit.free && near(x.exit.body, [N.h4.ex, N.h4.ez].map(r6)) && x.exit.pulses === 2, { steps: x.exit.steps, phases: x.exit.phases, body: x.exit.body });
      const m = x.markerFar['way edge'], only = Object.keys(x.markerFar).join(',');
      if (tag === 'new') check(`${t}: marker is ONE upright bar ${W.bar.thick} x ${W.bar.long} x ${W.bar.thick} m, not turned, centre at the grip`, only === 'way edge' && !!m && near(m.at, GRIP) && near(m.size, [W.bar.thick, W.bar.long, W.bar.thick]) && near(m.turn, [0, 0, 0]), m);
      else check(`${t}: marker is ONE flat bar ${W.bar.long} long across, centre at the stand-in place`, only === 'way edge' && !!m && near(m.at, x.edges.H4.in.rest.map(r6)) && near(m.size, [W.bar.long, W.bar.thick, W.bar.thick]), m);
      check(`${t}: marker colour changes when the hand is in reach`, !!x.markerNear['way edge'] && x.markerNear['way edge'].color !== m?.color, { far: m?.color, near: x.markerNear['way edge']?.color });
      const mi = x.held.markerInside['way edge inside']; check(`${t}: hidden: only the edge inside is drawn`, Object.keys(x.held.markerInside).join(',') === 'way edge inside', mi);
      const bd = x.boarded; if (!bd) { check(`${t}: boarded night found`, false); continue; }
      check(`${t}: boarded: H4 in front and shut; closing on the edge, held 200 steps, and a second fresh closing never get in`, bd.put === true && bd.open === false && bd.front === 'hide:H4 shut' && J(bd.phases) === J(['free']), { phases: bd.phases, body: bd.body, firstAnswer: bd.first, secondAnswer: bd.second, pulses: bd.pulses, absent: bd.absent, prompt: bd.prompt, promptAfter: bd.promptAfter, drawn: Object.keys(bd.marker) });
    }
    check(`${who}: orig and new alike in steps to hide and to get out`, o.offsets['0'].steps === n.offsets['0'].steps && o.exit.steps === n.exit.steps, { hide: [o.offsets['0'].steps, n.offsets['0'].steps], out: [o.exit.steps, n.exit.steps] });
  }
  console.log(`\n${fail ? 'FAILED' : 'ALL PASS'}: ${pass} passed, ${fail} failed`);
  if (process.argv.includes('--json')) console.log(J({ orig: O, new: N }));
  process.exit(fail ? 1 : 0);
}
