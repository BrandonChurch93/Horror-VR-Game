// node tools/title-controls.mjs — use the same pad reader as a live frame.
import assert from 'node:assert/strict';
import { BODY_DT } from '../src/core/time.js';
import { WORDS } from '../src/game/input.js';
import { makeInput, titleControls } from '../src/xr/input.js';
import { XR } from '../src/xr/numbers.js';

const ready = Math.ceil(XR.words.startAfter / BODY_DT);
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
  assert(help.includes(key + ': raise or lower the tablet') && help.includes(camera + ': next camera'));
  assert(help.includes('press ' + camera + ' in VR'));
  assert(help.toLowerCase().includes(light + ' trigger: flashlight') && !/mouse|keyboard/i.test(help));
  const pause = light === 'right' ? 'A' : 'X';
  assert(help.includes(pause + ': pause') && words.help.join(' ').includes(pause + ': pause'));
  assert.equal(words.resume, 'Tap ' + pause + ' to resume');
  assert(words.controls.includes(key + ' / ' + camera + ': tablet / next camera'));
  assert(words.controls.join(' ').toLowerCase().includes(hand + ' grip: grab a handle'));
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
  const tap = (down, free = []) => {
    buttons(lightPad, down); buttons(freePad, free);
    return input.pausePress(session);
  };
  input.reset();
  assert(!tap([4]) && !tap([])); // already held on arrival
  assert(!tap([], [4]) && !tap([]));
  assert(!tap([4]) && !tap([4]) && tap([]) && !tap([]));
  assert(!tap([4]) && !tap([4, 5]) && readPads().tune);
  assert(!tap([4]) && !tap([])); // upper button released first
  assert(!tap([4, 5]) && !tap([5]) && !tap([]));
  for (const cancel of [input.away, input.stale, () => input.pausePress(null),
    () => input.pausePress({ inputSources: [freePad] })]) {
    assert(!tap([4])); cancel(); assert(!tap([]));
  }
  input.wish.panel.on = true;
  assert(!tap([4])); input.wish.panel.on = false;
  assert(!tap([]) && !tap([4]) && tap([]));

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
}
console.log('TITLE PASS: early and held pulls, both hands, wake, Settings, tuning, retry, new night, pause guide and fresh inputs on resume.');
