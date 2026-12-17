// R432, lead replay for the interrupted pick-up and swing in xranchor.
// Node, not a browser. The N16 stand-in is not the N3 jar in xr-order-live.
// First two paths: new test on old modules, new test on the merged modules.
// Optionally add the two original judgments, then the owner's two new records.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { BODY_DT } from '../../src/core/time.js';
import { BOX_TALL } from '../../src/game/body.js';

const paths = process.argv.slice(2);
assert([2, 6].includes(paths.length), 'expected two or six record paths');
const before = '8dc784b911608fa1158e536a39be9a376a500ad0';
const mods = ['body', 'fix', 'hands', 'hide', 'input', 'numbers', 'way'].map(n => 'src/xr/' + n + '.js');
const own = "the tree's own";
const file = name => JSON.parse(readFileSync(new URL('../../' + name, import.meta.url)));
const nav = file('data/nav.json'), g = file('config/rules.json').hand.gravity;
const i = nav.noise.findIndex(x => x.code === 'N16' && x.throw), obj = nav.noise[i];
const round = n => Number(n.toFixed(6));
// These are the existing C5 test inputs, NOT adjustments to the hand's reach.
const N = 12, top = 1.1, foot = [nav.x[obj.node], round(top - BOX_TALL), nav.y[obj.node]];
const height = [];
let vy = 0, y = top - BOX_TALL;
for (let j = 0; j < N; j++) {
  vy -= g * BODY_DT;
  y += vy * BODY_DT;
  height.push(round(y));
}
const sha = b => createHash('sha256').update(b).digest('hex');
function load(p, pin) {
  const data = readFileSync(p), raw = p.endsWith('.gz') ? gunzipSync(data) : data;
  if (pin) assert.equal(sha(raw), pin, p);
  return JSON.parse(raw);
}
const kinds = [
  'opened with a swing at a picture between two steps, then off and on',
  'taken and let go between two steps (owed), then off and on',
];
function rows(r, after, original = false) {
  assert.equal(r.dirty, false);
  assert.equal(r.paired, true);
  assert.equal(r.xr, after ? own : original ? 'd5518d7b42d99904d6952855b02acc8deec4fe8b' : before);
  assert.deepEqual(r.replaced, after ? [] : mods);
  assert.equal(r.numbers.box, BOX_TALL);
  assert.equal(r.numbers.step, BODY_DT);
  assert.equal(r.numbers.gravity, g);
  const at = r.numbers.things.filter(v => v.code === obj.code);
  assert.equal(at.length, 1);
  assert(Math.hypot(foot[0] - obj.x, foot[2] - obj.y) < at[0].handReach - .02);
  assert.equal(r.lines.length, 26);
  const misses = r.lines.flatMap((v, j) => v.ok === false ? [j + 1] : []);
  assert.deepEqual(misses, original === after ? [14] : []);
  assert.equal(r.lines.filter(v => v.ok === null).length, 9);
  assert.equal(r.lines.filter(v => v.ok === true).length, 17 - misses.length);
  assert.equal(r.lines[14].ok, null);
  assert.match(r.lines[13].text, /the headset goes off and on with a letting-go owed/);
  assert.equal(r.cases.exit.length, 4);
  const keys = ['left', 'right'].flatMap(h => kinds.map(k => h + ':' + k));
  assert.deepEqual(r.cases.exit.map(v => v.hand + ':' + v.kind), keys);
  return r.cases.exit;
}
function start(r) {
  const b = r.before;
  assert.equal(b.holding, i);
  assert.equal(b.gripWasClosed, true);
  assert.equal(b.gripOpen, true);
  assert.equal(b.openingSteps, 0);
  assert.equal(b.throws, 0);
  assert(Number.isFinite(b.swing) && b.swing > 0);
  const quick = r.kind === kinds[1];
  assert.equal(b.closingSteps, quick ? 0 : 1);
  assert.equal(b.grabsToldAtTheStep, quick ? 1 : null);
  assert.equal(b.stepsOfTheLastPicture, quick ? 1 : 0);
  assert.equal(r.tookAtStep, quick ? i : undefined);
  assert.equal(b.bodySteps, quick ? 3 : 11);
  assert.deepEqual(r.across, { bodySteps: b.bodySteps, holding: i });
  assert.deepEqual(r.samples, { want: N, pictures: N, steps: N, ofTheThing: N, bodySteps: b.bodySteps + N });
  for (const key of ['told', 'kept', 'freshFoot']) assert.deepEqual(r.release[key], foot, key);
  assert.deepEqual(r.swings, Array(N).fill(0));
  assert.equal(r.gripClosed, false);
  assert.equal(r.buzz, 0);
  assert.deepEqual(r.fall.want, height);
  assert.equal(r.fall.broken, 0);
  assert.equal(r.fall.sideMm, 0);
}
function dropped(r) {
  start(r);
  assert.deepEqual(r.release.throw, { dir: [0, -1, 0], speed: 0 });
  assert.equal(r.release.holding, -1);
  assert.equal(r.throws, 1);
  assert.equal(r.heldTold, 1);
  assert.equal(r.holding, -1);
  assert.equal(r.drawn, -1);
  assert.deepEqual(r.again, { grabsTold: 0, stepsHolding: 0, picturesHolding: 0 });
  assert.deepEqual(r.hanging, { drawn: 0, top: 0, foot: 0, heldToldAfterTheFirst: 0, keptAfterTheFirst: 0 });
  assert.equal(r.fall.inTheAir, N);
  assert.deepEqual(r.fall.y, height);
  assert.equal(r.fall.riseMm, round((height[0] - foot[1]) * 1000));
  assert.deepEqual(r.bad, []);
}
function stuck(r) {
  start(r);
  assert.equal(r.release.throw, false);
  assert.equal(r.release.holding, i);
  assert.equal(r.throws, 0);
  assert.equal(r.holding, i);
  assert.equal(r.drawn, i);
  assert.equal(r.heldTold, N);
  assert.deepEqual(r.again, { grabsTold: 0, stepsHolding: N, picturesHolding: N });
  assert.deepEqual(r.hanging, { drawn: N, top: N, foot: N, heldToldAfterTheFirst: N-1, keptAfterTheFirst: N-1 });
  assert.equal(r.fall.inTheAir, 0);
  assert.deepEqual(r.fall.y, Array(N).fill(foot[1]));
  assert(r.bad.length > 0);
}
const base = load(paths[0]), next = load(paths[1]);
assert.equal(base.head, next.head);
assert.match(base.head, /^[0-9a-f]{40}$/);
assert.deepEqual(base.numbers, next.numbers);
const old = rows(base, false), fresh = rows(next, true);
for (const [k, r] of fresh.entries()) {
  const control = old[k];
  assert.deepEqual(control.before, r.before);
  assert.deepEqual(control.across, r.across);
  stuck(control);
  dropped(r);
  assert.throws(() => dropped(control), assert.AssertionError);
  console.log(r.hand, r.kind.split(' ')[0], 'prior swing', r.before.swing, 'steps', r.before.bodySteps,
    '->', r.across.bodySteps, 'release speed', r.release.throw.speed, 'base', r.release.kept, 'y at +1/+12', height[0], height.at(-1));
}
if (paths.length === 6) {
  const pins = [
    'ed444fdc61bad95d853f3f9dfe23ea91bc049e9ef0c12df64071d1072ef3a60b',
    '587c6001afa906cf64aecbaad7bdd6c178d595da8519aacf0e51775df265b766',
    '9a01369111bd96ce272825d7f0076368eda8971121114e772f13b8e755a6eac1',
    'a3f939a3b422f3e46f2682185cbf927b1b80a2a21cf048eb975f981e334437a9',
  ];
  const archive = paths.slice(2).map((p, k) => load(p, pins[k]));
  for (const [k, lead] of [base, next].entries()) {
    const history = archive[k], owner = archive[2 + k];
    assert.equal(history.head, 'ab593e64b771106d63f72f66198b20de4987d404');
    assert.equal(owner.head, 'd3b20c511f6b8d11459a75531aa337c71ae025eb');
    assert.deepEqual({ ...owner, head: lead.head }, lead);
    rows(history, !!k, true);
    assert.deepEqual(history.numbers, lead.numbers);
    assert.deepEqual(Object.keys(history.cases), Object.keys(lead.cases));
    assert.equal(Object.keys(history.cases).length, 11);
    for (const name in history.cases) {
      if (name !== 'exit') assert.deepEqual(history.cases[name], lead.cases[name], name);
    }
    // The old record discarded the intermediate samples. Compare every field it did keep.
    for (const [j, entry] of history.cases.exit.entries()) {
      for (const name in entry) assert.deepEqual(lead.cases.exit[j][name], entry[name]);
    }
    const changed = history.lines.flatMap((v, j) => JSON.stringify(v) === JSON.stringify(lead.lines[j]) ? [] : [j + 1]);
    assert.deepEqual(changed, [14, 15]);
  }
  console.log('Original 17/17 vs 16/17 kept. Only lines 14 and 15 changed; all ten other groups match on each side.');
  console.log('Both owner records match both reruns except the local merge ID.');
}
const corrupt = {
  'different item': t => t.before.holding++,
  'grip never closed': t => t.before.gripWasClosed = false,
  'earlier release': t => t.before.throws++,
  'not a quick pickup': t => t.before.closingSteps++,
  'intervening step': t => t.across.bodySteps++,
  'missed sample': t => t.samples.ofTheThing--,
  'not the fresh base': t => { for (const name of ['told','kept','freshFoot']) t.release[name][1] += .01; },
  'no first release': t => t.release.throw = false,
  'old speed': t => t.release.throw.speed = t.before.swing,
  'stale swing': t => t.swings[7] = 1,
  'sideways movement': t => t.fall.sideMm++,
  'wrong intermediate height': t => { t.fall.y[6] += .01; t.fall.want[6] += .01; },
  'second release': t => t.throws++,
  'retake': t => t.again.grabsTold++,
  'extra vibration': t => t.buzz++,
  'kept at hand': t => t.hanging.keptAfterTheFirst++,
  'drawn at hand': t => t.hanging.drawn++,
  'missing last height': t => t.fall.y.pop(),
};
for (const [name, change] of Object.entries(corrupt)) {
  const t = structuredClone(fresh[3]);
  change(t);
  assert.throws(() => dropped(t), assert.AssertionError, name);
  console.log('Rejected', name);
}
console.log('C5 REPLAY VERIFIED', next.head, '16/17 vs 17/17;', fresh.length * N, 'falling samples;', Object.keys(corrupt).length, 'mutations rejected.');
