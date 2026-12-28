// node tools/button-repairs.mjs — real controls from the title, no scene
// setters. The visual checks run separately against the packaged preview.
import assert from 'node:assert/strict';
import { playNight } from './lib/night-xr-tape.mjs';
import * as alarm from './lib/alarm-route.mjs';
import * as hoist from './lib/hoist-route.mjs';
import * as recorder from './lib/recorder-route.mjs';
import { WORDS, byHandWords, byPartWords } from '../src/game/input.js';

for (const [name, tape, code, duration] of [
  ['alarm', alarm, 'J10', 5], ['hoist', hoist, 'J5', 6], ['recorder', recorder, 'J11', 8],
]) {
  const { rows, labels } = tape.route(name === 'alarm' ? 'retake' : 'lift');
  const sample = new Map();
  if (name === 'alarm') {
    // Keep pressing across the handoff without a new picture to move
    // the ring. The last quarter of Silence and two more ticks use the
    // same finger pose. Only the first may count.
    const stop = labels.indexOf('silence-last'), end = labels.indexOf('wrong-silence');
    assert(stop >= 0 && end === stop + 2);
    const row = rows[stop];
    for (const { n, ...pose } of rows.slice(stop + 1, end + 1)) {
      assert.deepEqual({ ...pose, n: row.n }, row);
      row.n += n;
    }
    rows.splice(stop + 1, end - stop);
    labels.splice(stop, end - stop + 1, 'wrong-silence');
  }
  const result = await playNight({ ...tape.query, offset: tape.offset }, rows, null, {
    [name](r) {
      if (!labels[r.i]) return;
      const j = r.night.faults.find(j => j.code === code);
      if (j) sample.set(labels[r.i], { worked: j.worked, prompt: r.prompt, panel: r.panel, state: r.night });
    },
  });
  const at = label => {
    const frame = sample.get(label);
    assert(frame?.panel.real, name + ': missing mounted control at ' + label);
    return frame;
  };
  const paused = (before, after, count) => {
    assert.equal(at(before).worked, count);
    assert.equal(at(after).worked, count);
    assert.equal(at(after).panel.pressed, -1);
  };
  assert.equal(at('panel').worked, 0);
  if (name === 'alarm') {
    assert.equal(at('wrong-reset').worked, 0);
    assert.equal(at('silence-short').worked, 0);
    paused('silence-4', 'silence-banked', 1);
    assert.match(at('panel').prompt, /Silence.*\(2\.5 s\)$/);
    assert.match(at('silence-banked').prompt, /Silence.*\(1\.5 s\)$/);
    const handoff = at('wrong-silence');
    assert.deepEqual([handoff.worked, handoff.panel.pressed, handoff.panel.turn], [2.5, 0, 1]);
    assert.match(handoff.prompt, /^Hold Reset with your left index finger \(2\.5 s\)$/);
    paused('reset-4', 'reset-banked', 3.5);
    assert.equal(at('reset-10').worked, duration);
  } else {
    assert.equal(at('short').worked, 0);
    const mid = duration * 2;
    paused('tick-' + mid, 'tick-' + (mid + 4), duration / 2);
    assert.equal(at('tick-' + (mid + 5)).worked, duration / 2 + 0.25);
    if (name === 'recorder') {
      assert.equal(at('tick-20').state.effects.camerasOut, true);
      assert.equal(at('clear').state.effects.camerasOut, false);
      assert.equal(at('clear').state.player.cam, 3);
      assert.equal(at('next').state.player.cam, 4);
    }
  }
  assert.match(at('panel').prompt, /left index finger/);
  assert.equal(at('clear').worked, duration);
  assert.equal(at('clear').state.player.tablet, true);
  assert.equal(at('clear').prompt, '');
  assert.deepEqual(result.fixed.map(e => e[2]), [code]);
  console.log(code, 'fixed from the title on seed', tape.query.seed, 'at', result.fixed[0][0], 's');
}

for (const [table, hand] of [[WORDS.headset, 'left'], [WORDS['headset, flashlight left'], 'right']]) {
  const finger = new RegExp('your ' + hand + ' index finger$');
  for (const code of ['J5', 'J11']) assert.match(byHandWords(table, code), finger);
  for (const index of [0, 1]) assert.match(byPartWords(table, 'J10', index), finger);
}
