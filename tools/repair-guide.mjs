// node tools/repair-guide.mjs — real XR stage clocks, no scene rendering.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { Scene } from 'three';
import { wordsOf } from '../src/game/input.js';
import { pausedRepair, pauseAlarm, repairGuide, partSeconds } from '../src/game/repair-guide.js';

// Match Vite's JSON imports, as in the controller replay.
register('data:text/javascript,' + encodeURIComponent(
  'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const { makeFix } = await import('../src/xr/fix.js');
const jobs = JSON.parse(readFileSync('data/map.json')).jobs.map(j => ({ ...j, z: j.y, wz: j.wy }));
const { handStageEnd } = makeFix({ scene: new Scene(), game: { body: { jobs, state: {} }, things: {} } });
const job = code => jobs.find(j => j.code === code);
const say = (code, prog, light = 'right', crouched = false, end = handStageEnd) => pausedRepair(
  job(code), { prog }, wordsOf({ words: 'headset', light }), end, crouched);

let samples = 0;
for (const j of jobs) for (let prog = 0; prog < j.secs; prog += .25) {
  const work = { prog, secs: j.secs };
  const flat = pausedRepair(j, work, null, handStageEnd, false);
  assert(!flat.vr);
  assert.match(flat.desktop, prog ? /Hold E again/ : /hold E to repair/);
  const end = handStageEnd(j.code, prog / j.secs);
  const seconds = partSeconds(j.secs - prog, j.secs, end);
  assert(Math.abs(seconds - (end * j.secs - prog)) < 1e-8);
  for (const [light, hand] of [['right', 'Left'], ['left', 'Right']]) {
    const r = say(j.code, prog, light);
    assert.equal(r.time, (j.secs - prog).toFixed(1) + ' s left in total.');
    assert.equal(r.time, flat.time);
    assert.match(r.desktop, /stand still and hold E/i);
    assert(r.vr.includes(hand + (['J5','J6','J10','J11'].includes(j.code) ||
      j.code === 'J3' && end < 1 ? ' index finger: ' : ' grip: ')), r.vr);
    assert.equal(r.vr.includes('(' + seconds.toFixed(1) + ' s)'), end < 1, r.vr);
    assert(!/undefined|NaN|hold E\b/i.test(r.vr));
    samples++;
  }
}
assert.equal(say('J3', 1.5).vr, 'Left index finger: Hold Reset (1.5 s)');
assert.equal(say('J3', 2.75).vr, 'Left index finger: Hold Reset (0.3 s)');
assert.equal(say('J3', 3, 'left').vr, 'Right grip: Turn the dial counterclockwise');
assert.equal(repairGuide(job('J3'), { prog: 2.75 }, handStageEnd).tablet, 'Hold Reset. Grip dial, turn counterclockwise');
assert.equal(repairGuide(job('J3'), { prog: 3 }, handStageEnd).tablet, 'Reset done · Grip dial, turn counterclockwise');
for (const [i, key] of ['1', '5', '9', 'Enter'].entries()) {
  const at = say('J6', i + .5);
  assert.equal(at.vr, 'Left index finger: Hold ' + key + (i === 3 ? '' : ' (0.5 s)'));
  assert.equal(at.time, (3.5 - i).toFixed(1) + ' s left in total.');
  assert(repairGuide(job('J6'), { prog: i }, handStageEnd).tablet.includes(key));
}
// A mounted case and the fallback cabinet can have different stage limits.
const caseEnd = (_, done) => done < .5 ? .5 : 1;
assert.match(say('J7', 1.25, 'left', false, caseEnd).vr, /Swing the case door shut/);
assert.match(say('J7', 1.5, 'left', false, caseEnd).vr, /Right grip: Turn the key/);
assert.match(repairGuide(job('J7'), { prog: 1.25 }).action, /door shut/);
assert.equal(repairGuide(job('J7'), { prog: 1.5 }).tablet, 'Turn the key counterclockwise');
assert.match(repairGuide(job('J7'), { prog: 1.5 }, handStageEnd).action, /door shut/);
assert.equal(repairGuide(job('J7'), { prog: 2 }, handStageEnd).tablet, 'Turn the key counterclockwise');
assert.match(say('J8', 1.75).vr, /pane/);
assert.match(say('J8', 2).vr, /latch/);
assert.match(say('J9', 1).vr, /plug/);
assert.match(say('J10', 3.75).vr, /Silence/);
assert.match(say('J10', 4).vr, /Reset/);
assert.match(say('J12', 0).vr, /^Crouch first/);
assert.equal(say('J12', 1, 'left', true).vr, 'Right grip: Turn the tap clockwise and hold');

const alarms = ['J3', 'J6'].map(code => ({ code, fixedAt: -1 }));
const night = { P: { fixing: 1 }, jobs: alarms };
const body = { phase: 'free', focus: { kind: 'job', job: 0 } };
assert.equal(pauseAlarm(night, body, alarms), alarms[1]);
night.P.fixing = -1;
body.focus.job = 1;
assert.equal(pauseAlarm(night, body, alarms), alarms[1]);
assert.equal(pauseAlarm(night, { ...body, phase: 'hidden' }, alarms), alarms[0]);
alarms[1].fixedAt = 12;
assert.equal(pauseAlarm(night, body, [alarms[0]]), alarms[0]);
alarms[0].fixedAt = 18;
assert.equal(pauseAlarm(night, body, []), undefined);
console.log('PASS: %d repairs, %d handed readings, desktop, stage changes and alarm priority.', jobs.length, samples);
