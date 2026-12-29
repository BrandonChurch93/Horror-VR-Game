// node tools/cover-prompts.mjs — check the words against the actual VR
// handle state without drawing a scene or changing the night.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Scene } from 'three';
import { engine } from './lib/dock-throw-replay.mjs';
import { map, rules, nav, world, sim, blank } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { BODY_DT } from '../src/core/time.js';
import { makeDirections, dispatch, DISPATCH_BREAK } from '../src/game/directions.js';
import { atEdgeOf, wordsOf, coverPrompt, WORDS } from '../src/game/input.js';
import { makeSource, makeInput } from '../src/xr/input.js';
import { XR } from '../src/xr/numbers.js';

const { api: { makeWay } } = await engine();
const free = new Uint8Array(readFileSync('data/free.u8'));
const body = makeBody({ nav, map, rules, sight: world.sight, free });
const way = makeWay({ game: { body, live: rules }, scene: new Scene(), lookOut: () => 0 });
const source = makeSource({ input: makeInput(), way }), edge = atEdgeOf(source);
const sentry = body.hides.find(h => h.code === 'H11'), curtain = body.hides.find(h => h.code === 'H19');
const tree = body.hides.find(h => h.code === 'H15');
const keeper = body.hides.find(h => h.code === 'H16');
const tent = body.hides.find(h => h.code === 'H12');
const shrine = body.hides.find(h => h.code === 'H18');
const rail = body.hides.find(h => h.code === 'H21');
const van = body.hides.find(h => h.code === 'H2');
const stall = body.hides.find(h => h.code === 'H23');
const boarded = sim.openNight(structuredClone(rules), null, 9, { tell: true, wish: false });
const hung = sim.openNight(structuredClone(rules), null, 19, { tell: true, wish: false });
const wired = sim.openNight(structuredClone(rules), null, 7, { tell: true, wish: false });
const night = sim.openNight(structuredClone(rules), null, 1912, { tell: true, wish: false });
// Start at the finished keypad. The next input must come from words a
// guard can read, not a map position, target bearing or distance to cover.
function followSentry(W, key) {
  const n = { ...night, jobs: [{ code: 'J6', brokeAt: 10, fixedAt: 30 }], t: 31.25 };
  const directions = makeDirections(nav, sim, body);
  const b = body.state, seen = new Set();
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, ...input }, n);
      n.t += BODY_DT;
    }
  };
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(.95, 23.35, 0, 23.35));
  walk(1);
  for (let i = 0; !b.prompt && i < 32; i++) {
    const notice = dispatch({ night: n, cfg: rules }, b, directions(b, n), key);
    const [name, move] = (notice?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Sentry box');
    seen.add(move);
    switch (move) {
      case 'Turn right': case 'Bear right': walk(20, { turn: [-Math.PI / 120, 0] }); break;
      case 'Step right': walk(15, { move: [1, 0] }); break;
      case 'Straight ahead': walk(12, { move: [0, 1], pace: 'run' }); break;
      case 'Walk forward': walk(12, { move: [0, 1] }); break;
      case 'Step left': walk(15, { move: [-1, 0] }); break;
      default: assert.fail('Unexpected turn: ' + move);
    }
  }
  assert.deepEqual([...seen], ['Turn right', 'Bear right', 'Step right', 'Straight ahead', 'Walk forward', 'Step left']);
  assert.equal(b.prompt, W.grab + ': pull to hide (Sentry box)');
  assert.equal(b.focus.o, sentry);
  const [x,,z] = way.edgeOf(sentry, 'in').rest;
  assert(Math.hypot(x - b.x, z - b.z) <= .65, 'asked for the pull too soon');
  assert.equal(dispatch({ night: n, cfg: rules }, b, directions(b, n), key), null);
  // A tracked hand that actually reaches the bar wins over the feet.
  assert(body.put(x, z + .85, x, z));
  walk(1);
  assert.equal(b.focus.o, sentry);
  assert.equal(b.prompt, '');
  const grip = way.edgeOf(sentry, 'in').rest;
  way.step(b, { left: { grip } }, { grab: false });
  assert.equal(coverPrompt(W, edge, sentry, false, true), W.use + ': pull to hide (Sentry box)');
}
// Turn from the tap with the torch off. Only steering words can drive
// the sticks. The bar position checks the answer, never the next input.
function followStall(W, key, crouch, degrees) {
  const n = { ...night, jobs: [{ code: 'J12', brokeAt: 21, fixedAt: 30 }], t: 31.25 };
  const directions = makeDirections(nav, sim, body);
  const b = body.state, turns = [];
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, crouch, ...input }, n);
      n.t += BODY_DT;
      directions(b, n);
    }
  };
  const cue = () => dispatch({ night: n, cfg: rules }, b, directions(b, n), key);
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(37.895, 36.051, 37.895, 35.3));
  walk(1);
  let crossed = false;
  for (let i = 0; !b.prompt && i < 30; i++) {
    const [name, move] = (cue()?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Middle stall');
    if (turns.at(-1) !== move) turns.push(move);
    if (b.focus?.o === stall) {
      crossed = true;
      assert.equal(coverPrompt(WORDS.keys, null, stall, false, false), 'E: hide in here (Middle stall)');
    }
    if (move === 'Straight ahead') walk(12, { move: [0, 1] });
    else {
      assert.match(move, /^(Turn back|Turn|Bear) (left|right)$/);
      // A snap changes heading in one step. Centre before turning again.
      const angle = degrees * Math.PI / 180;
      walk(1, { turn: [move.endsWith('left') ? angle : -angle, 0] });
      walk(19);
    }
  }
  assert(crossed, 'no directions between desktop focus and VR reach');
  if (degrees === 30) assert.deepEqual(turns, ['Turn back left', 'Turn left', 'Bear left', 'Straight ahead']);
  const pull = W.grab + ': pull to hide (Middle stall)';
  assert.equal(b.prompt, pull);
  const grip = way.edgeOf(stall, 'in').rest;
  assert(Math.hypot(b.x - grip[0], b.z - grip[2]) <= .65, 'stall pull out of reach');
  assert.equal(cue(), null);
  walk(12, { move: [0, -1] });
  assert.equal(b.focus.o, stall);
  assert.equal(b.prompt, '');
  assert.match(cue().text, /^Cover: Middle stall/);
  way.step(b, { left: { grip } }, { grab: false });
  assert.equal(coverPrompt(W, edge, stall, false, false), pull);
  assert.equal(coverPrompt(W, edge, stall, true, false), W.grab + ': push to get out');
}
function turnAtExit(W, edge) {
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(tree.ex, tree.ez, tree.x, tree.z));
  body.step(blank, night);
  assert.match(body.state.prompt, /hide.*Hollow tree trunk/);
  body.step({ ...blank, turn: [Math.PI, 0], use: true }, night);
  assert.equal(body.state.prompt, '');
  assert.equal(body.state.focus.o, tree);
  assert.equal(body.human().hide, tree.i); // only the hint changed, not the input
  body.step({ ...blank, turn: [-Math.PI, 0] }, night);
  assert.match(body.state.prompt, /hide.*Hollow tree trunk/);
  assert.equal(night.hideOpen[curtain.i], 0);
  assert(body.put(curtain.ex, curtain.ez, curtain.ex, curtain.ez - 1));
  body.step(blank, night);
  assert.equal(body.state.prompt, curtain.name + ': ' + curtain.shut);
  assert.equal(night.hideOpen[tent.i], 0);
  assert(body.put(tent.ex, tent.ez, tent.x, tent.z));
  body.step(blank, night);
  assert.equal(body.state.prompt, 'Campaign tent: laced shut');
  assert.equal(night.hideOpen[shrine.i], 1);
  assert.equal(wired.hideOpen[shrine.i], 0);
  assert(body.put(shrine.ex, shrine.ez, shrine.x, shrine.z));
  body.step(blank, wired);
  assert.equal(body.state.prompt, 'Gilded shrine in the tomb: doors wired shut');
  assert.equal(night.hideOpen[rail.i], 0);
  assert.equal(hung.hideOpen[rail.i], 1);
  assert.equal(night.hideOpen[body.hides.find(h => h.code === 'H22').i], 1);
  assert(body.put(rail.ex, rail.ez, rail.x, rail.z));
  body.step(blank, night);
  assert.equal(body.state.prompt, 'Coat rail empty. Try the Security office locker');
  assert(way.absent(rail, false) && !way.absent(rail, true));
  body.step({ ...blank, use: true }, night);
  assert.equal(body.state.said, body.state.prompt + '.');
  body.step(blank, hung);
  assert.equal(body.state.prompt, coverPrompt(W, edge, rail, false, false));
  assert.equal(boarded.hideOpen[van.i], 0);
  assert.equal(boarded.hideOpen[body.hides.find(h => h.code === 'H1').i], 1);
  assert(body.put(van.ex, van.ez, van.x, van.z));
  body.step(blank, boarded);
  assert.equal(body.state.prompt, 'Van boarded up. Try the loose crate past the jack');
  body.step({ ...blank, use: true }, boarded);
  assert.equal(body.state.phase, 'free');
  assert.equal(body.state.said, body.state.prompt + '.');
  body.step(blank, night);
  assert.equal(body.state.prompt, coverPrompt(W, edge, van, false, false));
}
turnAtExit(WORDS.keys, null);
assert.equal(coverPrompt(WORDS.keys, null, rail, false, false), 'E: hide in here (Cloakroom rail)');
assert.equal(coverPrompt(WORDS.keys, null, sentry, false, false), 'E: hide in here (Sentry box)');
assert.equal(coverPrompt(WORDS.keys, null, sentry, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, tent, false, false), 'E: hide in here (Campaign tent)');
assert.equal(coverPrompt(WORDS.keys, null, tent, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, shrine, false, false), 'E: hide in here (Gilded shrine in the tomb)');
assert.equal(coverPrompt(WORDS.keys, null, shrine, true, false), 'E: get out');
for (const light of ['left', 'right']) {
  XR.hands.light = light;
  const W = wordsOf(source), hand = light === 'right' ? 'left' : 'right';
  followSentry(W, light === 'right' ? 'X' : 'A');
  for (const crouch of [true, false]) for (const degrees of [30, 45]) {
    followStall(W, light === 'right' ? 'X' : 'A', crouch, degrees);
  }
  turnAtExit(W, edge);
  assert.equal(coverPrompt(W, edge, rail, false, false), W.grab + ': slide right to hide (Cloakroom rail)');
  assert.equal(coverPrompt(W, edge, rail, true, false), W.grab + ': slide ' + hand + ' to get out');
  assert.equal(coverPrompt(W, edge, tree, true, false), W.grab + ': slide ' + hand + ' to get out');
  assert.equal(coverPrompt(W, edge, keeper, false, false), W.grab + ': pull to hide (Inside the wolf diorama)');
  assert.equal(coverPrompt(W, edge, keeper, true, false), W.grab + ': push to get out');
  assert.equal(coverPrompt(W, edge, shrine, false, false), W.grab + ': pull to hide (Gilded shrine in the tomb)');
  assert.equal(coverPrompt(W, edge, shrine, true, false), W.grab + ': push to get out');
  assert.equal(coverPrompt(W, edge, tent, false, false), W.grab + ': slide ' + hand + ' to hide (Campaign tent)');
  assert.equal(coverPrompt(W, edge, tent, true, false), W.grab + ': slide ' + hand + ' to get out');
  for (const inside of [false, true]) {
    const b = inside ? { phase: 'hidden', hidden: sentry.i } : { phase: 'free', focus: { kind: 'hide', o: sentry, open: true } };
    const bar = way.edgeOf(sentry, inside ? 'out' : 'in').rest;
    const high = [bar[0], bar[1] + 0.6, bar[2]];
    const move = (grip, grab, closed = false) => way.step(b, { left: { grip } }, { grab, closed, at: grip });
    const text = full => coverPrompt(W, edge, sentry, inside, full);
    assert(coverPrompt(W, edge, curtain, inside, false).includes('slide ' + hand));
    way.hide();
    move(high, false);
    const idle = text(false);
    assert.equal(idle, W.grab + (inside ? ': push to get out' : ': pull to hide (Sentry box)'));
    move(high, true, true);
    assert.equal(text(false), idle);
    move(bar, true);
    assert(!way.holds());
    for (const full of [false, true]) {
      const button = hand + (full ? ' trigger' : ' grip');
      assert.equal(text(full), 'Release ' + button + '. Squeeze again on the bar.');
      assert(!coverPrompt(W, edge, curtain, inside, full).includes('Release'));
      assert(!coverPrompt(W, edge, sentry, !inside, full).includes('Release'));
    }
    move(bar, false);
    assert.equal(text(false), idle);
    move(bar, true, true);
    assert(way.holds());
    assert.equal(text(false), idle);
  }
}
console.log('Cover prompts: keyboard, both hand settings, word-only routes from keypad and tap, crouch, backing away, early reach, closed cover, slides and regrip passed.');
