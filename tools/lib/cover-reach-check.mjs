// R396 / R397. Scripted controller poses and buttons, not a browser or a headset.
// From the repo root: node tools/lib/cover-reach-check.mjs <unused-name>
// --before requires the OLD phantom grip as a negative control. --xr=<full local
// commit> tests just that revision's XR modules against this checkout's night.
// --previous requires the intermediate fault: no grip, but a stale trigger.
// Without either flag require no grip and a trigger using the current hand.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {relative} from 'node:path';
import {parseArgs} from 'node:util';
import {createServer} from 'vite';
import {Group, Scene, Vector3} from 'three';
import {makeBody} from '../../src/game/body.js';
import {byHandOf, atEdgeOf, wordsOf, closedCover} from '../../src/game/input.js';
import {sameNotice} from '../../src/game/screens.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';
import {BODY_DT, BODY_PER_RULE} from '../../src/core/time.js';
import {loadWorld} from './world-node.mjs';

const {values: {xr, before, previous}, positionals} = parseArgs({
  options: {xr: {type: 'string'}, before: {type: 'boolean', default: false},
    previous: {type: 'boolean', default:false}}, allowPositionals: true
});
assert(!(before && previous),'Select one negative control, not both');
assert(positionals.length === 1 && /^[A-Za-z0-9-]+$/.test(positionals[0]));
assert(xr === undefined || /^[0-9a-f]{40}$/.test(xr));
const read = p => readFileSync(p, 'utf8');
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trimEnd();
const root = process.cwd(), base = git('rev-parse', 'HEAD');
assert(!git('status', '--porcelain', '--', 'src', 'data', 'config'), 'use clean runtime inputs');
const xrFile = name => xr ? git('show', xr + ':' + name) : read(name);
const index = xrFile('src/xr/index.js');
const hook = index.includes("hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open))");
assert.equal(hook, !before, 'check XR wiring before testing the modules');
assert(read('src/game/game.js').includes("screens.say(sameNotice(saidNow, promptShown) ? '' : saidNow || notice?.text || ''"));
// Use Vite's JSON/module loading with no server listening and no distribution build.
const replaced = new Set();
const server = await createServer({configFile: false, publicDir: false, appType: 'custom',
  server: {middlewareMode: true, watch: null, hmr: false}, optimizeDeps: {noDiscovery: true},
  plugins: xr ? [{name: 'probe-xr-only', enforce: 'pre', load(id) {
    const name = relative(root, id);
    if (/^src\/xr\/[a-z0-9-]+\.js$/.test(name)) { replaced.add(name); return xrFile(name); }
  }}] : []});
const report = {base, xr: xr ?? base, before, previous, hook, seeds: [1,2,3,4,5,6,7,8], rows: []};
const output = 'out/work/cover-reach-' + positionals[0] + '.json';
try {
  const modules = ['numbers','way','hands','input','body','fix'].map(n => 'src/xr/' + n + '.js');
  const [{XR}, {makeWay}, {makeHands}, {makeInput, makeSource}, {makeBody: makeRig}, {makeFix}] =
    await Promise.all(modules.map(n => server.ssrLoadModule('/' + n)));
  assert.deepEqual([...replaced].sort(), xr ? [...modules].sort() : []);
  report.replaced = [...replaced].sort();
  const map = JSON.parse(read('data/map.json')), rules = JSON.parse(read('config/rules.json'));
  const world = loadWorld('data', {losTable:false, keep:1500}), {nav, sight} = world;
  const free = new Uint8Array(readFileSync('data/free.u8')), sim = createSim(world);
  const body = makeBody({map, rules, nav, sight, free});
  assert.equal(body.hides.length, 23);
  for (const h of body.hides) {
    const expected = {H19:'curtain', H21:'coats'}[h.code] ?? null;
    assert.equal(h.cover, expected); assert.equal(h.coverGoneWhenShut, expected !== null);
  }
  const reach = XR.hand.reach;
  assert.equal(reach, .35); assert(XR.way.on && XR.buzz.on);
  report.reach = reach;
  // Use the actual placement, focus selection, source, hand and session code. Only
  // the environment (controller data, haptic sink and unrendered groups) is faked.
  function run(h, seed, hand, action) {
    XR.hands.light = hand === 'right' ? 'left' : 'right';
    const scene = new Scene(), rig = new Group(), tablet = {group: new Group()};
    scene.add(rig, tablet.group);
    const game = {body, live: rules, tablet, things: {group: new Group()}};
    const r = makeRig({free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye});
    const input = makeInput(), hands = makeHands({rig, game}), fix = makeFix({scene, game});
    const way = makeWay({scene, game, lookOut: () => {throw Error('entry test used exit');}});
    if (hook) hands.noThingAt(f => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const source = makeSource({body: r, input, hands, fix, way});
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const session = game.session = openSession({sim, nav, map, rules, seed, body, source});
    const open = session.night.hideOpen[h.i] === 1, gone = !open && h.coverGoneWhenShut;
    const b = body.state, e = way.edgeOf(h, 'in');
    const dx = h.x-h.ex, dz = h.z-h.ez, len = Math.hypot(dx, dz), ux = dx/len, uz = dz/len;
    assert(body.put(h.ex - ux*.4, h.ez - uz*.4, h.x, h.z));
    r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
    const updateRig = () => {
      rig.position.set(r.state.rx, r.state.ry, r.state.rz);
      rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true);
    };
    updateRig();
    const at = offset => [h.ex + dx*.51 - uz*offset, e.rest[1], h.ez + dz*.51 + ux*offset];
    const inside = at(reach - .001), outside = at(reach + .001);
    // Fixed point from the separate room trial, not the default grip in rooms.json.
    const hem = [47.24, 1.05, 38.81];
    const grip = action === 'grip', moving = action.startsWith('cross');
    const aim = {centre: at(0), inside, outside, hem, grip: e.rest, crossIn: inside, crossOut: outside}[action];
    const initial = moving ? (action === 'crossIn' ? outside : inside) : aim;
    const pulses = [], space = {}, pose = {getPose: id => id};
    const controllers = ['left','right'].map(handedness => {
      const site = {transform: {position:new Vector3(), orientation:{x:0,y:0,z:0,w:1}}};
      return {handedness, targetRaySpace:site, gripSpace:site, gamepad: {
        axes:[0,0,0,0], buttons:Array.from({length:6}, () => ({pressed:false, value:0})),
        hapticActuators:[{pulse: () => {pulses.push(handedness); return Promise.resolve(true);}}]
      }};
    });
    const controller = controllers.find(c => c.handedness === hand);
    function step(point, pressed) {
      controller.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...point)));
      const key = controller.gamepad.buttons[grip ? 1 : 0];
      key.pressed = pressed; key.value = Number(pressed);
      const wish = input.read({inputSources:controllers}, pose, space, BODY_DT);
      assert.equal(wish.pads.left, controller.gamepad);
      hands.rest(wish, null);
      session.step();
      r.after(b, false); updateRig();
      hands.frame(wish, true, null);
      way.frame({presenting:true, dt:BODY_DT, head:[r.state.hx, r.state.hz], b});
      assert(!hands.state.canTake && b.holding < 0 && !session.over);
      assert(new Vector3(...source.last.hand).distanceTo(new Vector3(...point)) < 1e-8);
    }
    function sample() {
      const w = way.state(), timed = b.steps < b.saidUntil ? b.said : '';
      // A prediction using the sameNotice helper, not screen readback.
      return {step:b.steps, focus:b.focus?.o.code, prompt:b.prompt, timed, until:b.saidUntil,
        extra:sameNotice(timed,b.prompt) ? '' : timed, use:!!source.last.use,
        distance:hands.focusFar(b), near:!!hands.state.near, buzz:pulses.length,
        edge:w.drawn?.code ?? null, holds:way.holds(), pulls:w.pulses};
    }
    step(initial,false); step(initial,false);
    const ready = sample();
    assert.equal(ready.focus,h.code);
    assert.equal(b.focus.open,open);
    assert(!ready.use && !ready.timed && !ready.holds);
    const observed = !gone || before;
    assert.equal(ready.edge === h.code, observed);
    if (hook) assert.equal(way.absent(h),gone);
    if (gone && !before) assert(!ready.near && !ready.buzz);
    if (action === 'hem') assert(Math.abs(ready.distance - .36) < 1e-9);
    step(aim,true);
    const press = sample();
    const end = grip ? e.rest.map((v,i) => v + e.need*(e.way?.[i] ?? 0)) : aim;
    step(end,grip);
    const pull = sample();
    step(end,false);
    const released = sample();
    assert.equal(released.focus,h.code);
    assert(!released.holds && !released.use);
    assert(pulses.every(side => side === hand));
    if (grip) {
      assert.equal(press.holds,observed);
      assert.equal(pull.pulls,Number(observed));
      assert.equal(press.use,observed && !open);
      assert.equal(pull.use,open);
    } else {
      assert.equal(pull.pulls,0);
      assert(!press.holds && !pull.holds);
      if (!moving) assert.equal(press.use,!observed && press.distance <= reach);
    }
    if (gone && !before) {
      assert([ready,press,pull,released].every(s => s.edge !== h.code && !s.holds && !s.near && !s.buzz));
    }
    if (action === 'centre' && observed) assert(ready.near && ready.buzz === 1);
    if (!open) {
      const warning = closedCover(h, body.hides, session.night.hideOpen).text;
      for (const s of [ready,press,pull,released]) {
        assert.equal(s.prompt,warning); assert.equal(s.extra,'');
        assert.equal(s.timed,s !== ready && press.use ? warning + '.' : '');
      }
      if (press.use) assert.equal(released.until,press.step + 150);
      r.setHead(0,rules.hand.eye,0,Math.PI,0);
    }
    step(end,false);
    const away = sample();
    if (!open) {
      assert.notEqual(away.focus,h.code);
      assert.equal(away.extra,released.timed);
    }
    while (b.steps <= BODY_PER_RULE) step(end,false);
    const entries = session.inputs.filter(i => i.hide >= 0).map(i => i.hide);
    assert.deepEqual(entries,open && grip ? [h.i] : []);
    assert.equal(b.phase,open && grip ? 'entering' : 'free');
    return {code:h.code,seed,hand,open,gone,action,gripAt:e.rest,aim,ready,press,pull,released,away,entries,
      crossing:moving ? {now:press.distance <= reach,previous:ready.distance <= reach,use:press.use} : null};
  }
  for (const seed of report.seeds) {
    const cfg = structuredClone(rules); delete cfg._from;
    const table = sim.openNight(cfg,null,seed,{tell:true,wish:false}).hideOpen;
    for (const code of ['H19','H21','H1']) for (const hand of ['left','right']) {
      const h = body.hides.find(h => h.code === code);
      const actions = ['grip','centre'];
      if (!table[h.i] && h.coverGoneWhenShut) {
        actions.push('inside','outside','crossIn','crossOut');
        if (code === 'H19') actions.push('hem');
      }
      for (const action of actions) {
        try { report.rows.push(run(h,seed,hand,action)); }
        catch (error) { console.error({code,seed,hand,action}); throw error; }
      }
    }
  }
  for (const code of ['H19','H21','H1']) {
    const rows = report.rows.filter(r => r.code === code);
    for (const open of [true,false]) assert(rows.some(r => r.open === open));
    for (const action of new Set(rows.map(r => r.action))) {
      const group = rows.filter(r => r.action === action && !r.open);
      console.log(code,action,'blocked:',group.length,'held:',group.filter(r => r.press.holds).length,
        'timers:',group.filter(r => r.press.timed).length,'buzz requests:',group.filter(r => r.press.buzz).length);
    }
  }
  const crossings = report.rows.filter(r => r.crossing);
  report.outOfStep = before ? null : crossings.filter(r => r.crossing.now !== r.crossing.use).length;
  console.log('Scripted module rows:', report.rows.length,'open entries:',report.rows.filter(r => r.entries.length).length);
  if (before) console.log('Negative control: phantom grip present. Trigger does not control missing covers.');
  else console.log('Crossings inconsistent with current pose:',report.outOfStep,'of',crossings.length);
  if (previous) console.log('Negative control: previous-pose trigger required.');
  console.log('Simulated poses only; no pixels or physical feedback tested.');
  mkdirSync('out/work',{recursive:true});
  writeFileSync(output,JSON.stringify(report)+'\n',{flag:'wx'});
  assert(crossings.length>0 && crossings.every(({crossing:c})=>c.now!==c.previous),
    'No reach changes or the fixture missed the boundary');
  if (!before) assert(crossings.every(({crossing:c})=>c.use===(previous ? c.previous : c.now)),
    previous ? 'Did not reproduce the previous-pose trigger' : 'Cover trigger disagrees with the current pose');
} finally { await server.close(); }
