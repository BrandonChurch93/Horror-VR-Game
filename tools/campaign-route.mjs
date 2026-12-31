// node tools/campaign-route.mjs — two walks from the actual start.
// Only the last 2 mm of the tent slide and the return of the hand
// differ. Keep all keypad presses and the earlier keeper-door pull.
import assert from 'node:assert/strict';
import { keeperInput } from './keeper-route.mjs';
import { engine } from './lib/dock-throw-replay.mjs';
import { mount } from './lib/tree-xr-armour.mjs';
import { tentRun } from './lib/trolley-pass-play.mjs';
import { isolate, route, contact, landmarks } from './lib/awning-route.mjs';

isolate();
const { api } = await engine();
for (const mode of ['short', 'run']) {
  const tape = keeperInput(route(mode));
  // Mount the actual four keys before making the repair controller.
  // The input-only fallback does not have the four physical depths.
  const props = await mount(api);
  const { summary, frames, beats } = tentRun({ ...api, makeFix(o) {
    o.scene.add(props);
    return api.makeFix(o);
  } }, tape);
  assert(beats.some(b => b.sounds.some(s => s.what === 'fault fixed' && s.job === 'J6')));
  const at = label => frames.find(f => f.label === label);
  const bar = at('takeFlap');
  assert.equal(bar.cur.kind, 'soft');
  assert.match(at('touchFlap').prompt, /slide left to hide \(Campaign tent\)/);
  for (const [label, left] of [['takeFlap', 20], ['middleFlap', 10], ['shortFlap', 1]])
    assert.equal(at(label).prompt, 'Left grip held: slide left ' + left + ' cm');
  assert.equal(Math.round(at('middleFlap').cur.d * 1000), 100);
  assert.equal(Math.round(at('shortFlap').cur.d * 1000), 199);
  assert.equal(at('shortFlap').pulses, bar.pulses);
  const reading = beats.find(b => b.step === tape.labels.phone);
  assert(reading.input.tablet && at('phone').tablet);
  const { slide, enter, hidden } = landmarks.run;
  const uses = summary.uses.filter(([step]) => step >= tape.labels.flap);
  if (mode === 'short') {
    assert.deepEqual(uses, []);
    assert.equal(at('watchHall').cur.d, 0);
    assert.equal(reading.hidden, -1);
    assert.equal(summary.steps, contact);
    assert.equal(summary.result.caughtBy, 'statue');
    assert(beats.at(-1).actors[0].sees);
  } else {
    assert.deepEqual(uses, [[slide, 'free']]);
    assert.deepEqual(summary.changes.slice(-2).map(([step,,state]) => [step,state]),
      [[enter,'entering'], [hidden,'hidden']]);
    assert.equal(reading.hidden, 11);
    assert.equal(at('phone').prompt, 'Exit: left grip + slide left');
    assert.equal(summary.result, null);
    const pass = beats.find(b => b.step === 18240);
    assert.equal(pass.hidden, 11);
    assert.equal(pass.actors[0].mode, 'patrol');
    assert(!pass.actors[0].sees);
  }
}
console.log('Campaign tent: keypad fixed, 199 mm released outside and caught; 201 mm reached cover, checked the tablet and let the Statue pass.');
