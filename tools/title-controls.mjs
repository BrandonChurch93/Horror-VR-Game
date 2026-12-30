// node tools/title-controls.mjs — use the same pad reader as a live frame.
import assert from 'node:assert/strict';
import { BODY_DT } from '../src/core/time.js';
import { WORDS } from '../src/game/input.js';
import { retryTip } from '../src/game/screens.js';
import { makeInput, titleControls } from '../src/xr/input.js';
import { XR } from '../src/xr/numbers.js';
import { makeSettings } from '../src/xr/settings.js';
import { makeSettings as makeGameSettings } from '../src/game/settings.js';
import { readFileSync } from 'node:fs';

const table = JSON.parse(readFileSync(new URL('../config/rules.json', import.meta.url))).stage.settings;
const ready = Math.ceil(XR.words.startAfter / BODY_DT);
const dockLoss = { reason: 'caught', caughtBy: 'lamp', atCatch: { flashlight: false, tablet: true } };
const pad = (handedness, pressed = []) => ({ handedness, gamepad: {
  axes: [0, 0, 0, 0],
  buttons: Array.from({ length: 6 }, (_, i) => ({ pressed: pressed.includes(i), value: Number(pressed.includes(i)) })),
} });

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  const hand = light === 'right' ? 'left' : 'right', key = hand === 'left' ? 'X' : 'A';
  const words = light === 'right' ? WORDS.headset : WORDS['headset, flashlight left'];
  const camera = light === 'right' ? 'Y' : 'B';
  const help = words.browserHelp.join('\n');
  assert(help.includes(key + ': open or close the tablet') && help.includes(camera + ': next camera'));
  assert(help.includes('Lift your ' + hand + ' hand to read. Lowering it leaves the screen lit.'));
  const tabletHelp = key + ': open/close tablet. Lift to read. Still lit when low';
  assert(words.help.includes(tabletHelp));
  assert(words.help.some(line => line.includes(camera + ': settings here or next camera')));
  assert(help.includes('press ' + camera + ' in VR'));
  assert(help.toLowerCase().includes(light + ' trigger: flashlight') && !/mouse|keyboard/i.test(help));
  const pause = light === 'right' ? 'A' : 'X';
  assert(help.includes(pause + ': pause') && words.help.join(' ').includes(pause + ': pause'));
  const change = light === 'right' ? 'B' : 'Y';
  assert(help.includes(change + ' while paused: smooth or snap turn'));
  assert(help.includes('Volume while paused: ' + key + ' quieter, ' + camera + ' louder.'));
  const gameSettings = makeGameSettings(table);
  const volumes = [];
  gameSettings.onChange((name, value) => { assert.equal(name, 'loud'); volumes.push(value); });
  for (const mode of ['smooth', 'snap']) {
    const turn = { mode, smooth: 105, snap: 45 };
    assert.equal(words.guide(turn).volumeHint, null);
    const guide = words.guide(turn, gameSettings.volume());
    assert.equal(guide.volumeHint, 'Volume: 10 of 10   ·   ' + key + ' quieter   ·   ' + camera + ' louder');
    assert.equal(guide.hint, 'Tap ' + pause + ' to resume');
    assert.equal(guide.turn, mode);
    assert.equal(guide.turnHint, 'Tap ' + change + ' for ' + (mode === 'smooth' ? 'snap' : 'smooth') + ' turn');
    assert(guide.controls.includes(key + ': open/close tablet. Lift to read. ' + camera + ': next camera'));
    assert(guide.controls.join(' ').toLowerCase().includes(hand + ' grip: grab a handle'));
    assert(guide.controls[1].includes(mode === 'smooth' ? 'smooth turn (105°/s)' : 'snap turn (45°)'));
  }
  const input = makeInput();
  const frame = (use = [], lamp = [], steps = ready, report = true) => {
    const inputSources = [use && pad(hand, use), lamp && pad(light, lamp)].filter(Boolean);
    return titleControls(input.read({ inputSources }), steps, false, report);
  };
  const expect = (got, start, retry = null, command = null) =>
    assert.deepEqual(got, { start, retry, command });

  expect(frame([], [0], 0, false), 'early');
  expect(frame([], [0], ready, false), 'held');
  expect(frame([0], [0], ready, false), 'both');
  expect(frame([], [], ready - 1, false), 'wait');
  expect(frame([0], [], ready - 1, false), 'early');
  expect(frame([0], [], ready, false), 'held');
  expect(frame([], [], ready, false), 'ready');
  expect(frame([0], [], ready, false), 'held', null, 'start');

  // Reports keep retry separate from starting the next night.
  const advice = retryTip(dockLoss, words.tabletKey);
  assert(advice.includes('flashlight was off') && advice.includes(key + ' for tablet'));
  assert(advice.toLowerCase().includes(light + ' trigger for beam') && !/retry|new night/i.test(advice));
  assert.equal(words.retry, key + ': retry this night');
  assert.equal(words.next, 'Either trigger: new night');
  expect(frame([], [0], ready - 1), 'early', 'wait');
  expect(frame([], [0]), 'held', 'ready');
  expect(frame([4], [0]), 'held', 'held', 'retry');
  expect(frame([4]), 'ready', 'held');
  expect(frame([4], [0]), 'held', 'held', 'start');
  expect(frame(null, null), 'missing', 'missing');
  expect(frame(null), 'ready', 'missing');
  expect(frame([4]), 'ready', 'held');
  expect(frame(), 'ready', 'ready');
  assert(words.retryCues.held.includes('Release ' + key));
  assert(words.retryCues.missing.includes(hand + ' controller'));
  expect(frame([4, 5], [0]), 'held', 'held'); // opening Settings takes priority
  input.wish.panel.on = true;
  frame();
  expect(frame([0, 4]), 'panel', 'panel');
  input.wish.panel.on = false;
  expect(frame([0, 4]), 'held', 'held');
  frame();
  expect(frame([0, 4], [4, 5]), 'tuning', 'tuning');
  frame();
  input.away();
  expect(titleControls(input.wish, ready, true, true), 'paused', 'paused');
  expect(frame([4], [0]), 'held', 'held');
  expect(frame(), 'ready', 'ready');
  expect(frame([4]), 'ready', 'held', 'retry');

  // Keep real input sources for a complete press, release and chord.
  const lightPad = pad(light), freePad = pad(hand);
  const session = { inputSources: [lightPad, freePad] };
  for (const src of session.inputSources) src.targetRaySpace = src.gripSpace = {};
  const tracked = { getPose: () => ({ transform: {
    position: { x: 0, y: 1, z: -.5 }, orientation: { x: 0, y: 0, z: 0, w: 1 },
  } }) };
  const readPads = () => input.read(session, tracked, {});
  const buttons = (src, down) => { src.gamepad.buttons = pad(src.handedness, down).gamepad.buttons; };
  let paused = false;
  const tap = (down, free = []) => {
    buttons(lightPad, down); buttons(freePad, free);
    return input.guideAction(session, paused);
  };
  input.reset();
  assert(!tap([4]) && !tap([])); // already held on arrival
  assert(!tap([], [4]) && !tap([]));
  assert(!tap([], [5]) && !tap([])); // next camera, not volume
  assert(!tap([5]) && !tap([])); // no changing turn during a chase
  assert(!tap([4]) && !tap([4]) && tap([]) === 'pause' && !tap([]));
  assert(!tap([4]) && !tap([4, 5]) && readPads().tune);
  assert(!tap([4]) && !tap([])); // upper button released first
  assert(!tap([4, 5]) && !tap([5]) && !tap([]));
  for (const cancel of [input.away, input.stale, () => input.guideAction(null, paused),
    () => input.guideAction({ inputSources: [freePad] }, paused)]) {
    assert(!tap([4])); cancel(); assert(!tap([]));
    paused = true;
    assert(!tap([5])); cancel(); assert(!tap([5]) && !tap([]));
    paused = false;
  }
  input.wish.panel.on = true;
  assert(!tap([4])); input.wish.panel.on = false;
  assert(!tap([]) && !tap([4]) && tap([]) === 'pause');

  paused = true;
  assert(!tap([], [5]) && !tap([])); // camera key still down on entry
  assert(!tap([], [4, 5]) && !tap([], [5]) && !tap([]));
  assert(!tap([], [5]) && !tap([], [4]) && !tap([]));
  assert(!tap([], [4]) && !tap([5], [4]) && !tap([5]) && !tap([]));
  for (const cancel of [input.away, () => input.guideAction(null, paused),
    () => input.guideAction({ inputSources: [lightPad] }, paused)]) {
    assert(!tap([], [4])); cancel(); assert(!tap([], [4]) && !tap([]));
  }
  const changeVolume = (button, expected) => {
    assert(!tap([], [button]) && !tap([], [button]));
    const action = tap([]);
    assert.equal(action, expected);
    assert(!tap([]));
    gameSettings.step('loud', action === 'louder' ? 1 : -1);
  };
  for (let i = 0; i < 11; i++) changeVolume(4, 'quieter');
  assert.equal(gameSettings.volume().words, 'Volume: Muted');
  assert.equal(gameSettings.rows()[2].words, 'Loudness: 0 of 10');
  changeVolume(5, 'louder');
  assert.deepEqual(volumes, [.9, .8, .7, .6, .5, .4, .3, .2, .1, 0, .1]);
  assert.equal(gameSettings.volume().words, 'Volume: 1 of 10');
  assert(!tap([5]) && !tap([4, 5]) && !tap([4]) && !tap([]));
  assert(!tap([4]) && !tap([4, 5]) && !tap([5]) && !tap([]));
  assert(!tap([4]) && !tap([5]) && !tap([])); // no neutral frame
  assert(!tap([5]) && !tap([5]) && tap([]) === 'turn' && !tap([]));
  assert(!tap([4]) && tap([]) === 'pause');
  paused = false;

  // Sticks, flashlight, use, grip, tablet and camera all pressed while
  // reading. Keep the crouch and camera; require neutral before moving.
  input.wish.crouch = true;
  input.resume({ holding: -1, tablet: true, torch: false });
  for (const src of session.inputSources) src.gamepad.axes = [0, 0, .8, -.8];
  tap([0, 1, 3], [0, 1, 3, 4, 5]);
  const w = readPads();
  assert(w.crouch && w.tablet && !w.tabletPress && !w.fresh.cam && !w.flashlight && !w.use);
  assert(!w.fresh.take && !w.grabR && w.fresh.gap && !w.turn && !w.snaps && w.pace === 'still');
  tap([]);
  readPads();
  assert(!w.turn && w.pace === 'still');
  for (const src of session.inputSources) src.gamepad.axes = [0, 0, 0, 0];
  readPads();
  for (const src of session.inputSources) src.gamepad.axes = [0, 0, .8, -.8];
  tap([0], [0, 1, 5]);
  readPads();
  assert(w.flashlight && w.use && w.fresh.take && w.fresh.cam && w.turn && w.pace === 'walk');
  tap([], [4]); readPads();
  assert(!w.tablet && w.tabletPress);

  // A change from pause uses the title's setting and save path, with
  // neither board open. Respect the player's chosen speed and step.
  let saved = JSON.stringify({ smooth: 105, snap: 45, light });
  globalThis.window = { localStorage: {
    getItem() { return saved; }, setItem(k, value) { assert.equal(k, XR.settings.key); saved = value; },
  } };
  globalThis.document = { createElement: () => ({ getContext: () => ({}) }) };
  const settings = makeSettings({ scene: { add() {} } });
  settings.begin();
  const stick = session.inputSources.find(src => src.handedness === 'right').gamepad;
  tap([]);
  for (const mode of ['snap', 'smooth']) {
    settings.toggleTurn();
    assert.equal(XR.turn.mode, mode);
    assert.deepEqual(JSON.parse(saved), { turn: mode, smooth: 105, snap: 45, light });
    assert(!settings.report().open);
    input.resume({ holding: -1, tablet: false, torch: true });
    stick.axes[2] = 1;
    readPads(); readPads();
    assert(!w.turn && !w.snaps);
    stick.axes[2] = 0; readPads();
    stick.axes[2] = -1; readPads(); readPads();
    assert.deepEqual([w.turn, w.snaps], mode === 'snap' ? [0, -1] : [-1, 0]);
    settings.end();
    XR.turn.mode = mode === 'snap' ? 'smooth' : 'snap';
    assert.deepEqual(settings.begin(), ['turn']);
    assert.equal(XR.turn.mode, mode);
  }
  assert.equal(settings.report().writes, 2);
  settings.end();
  delete globalThis.window; delete globalThis.document;
}
console.log('TITLE PASS: both hands, wake, Settings, tuning, retry, new night, volume taps, saved turn modes and neutral sticks on resume.');
