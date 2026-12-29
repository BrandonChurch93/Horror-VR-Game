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
}
console.log('TITLE PASS: early and held pulls, both hands, wake, Settings, tuning, pause, retry and new night.');
