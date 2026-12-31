// node tools/tap-feedback.mjs — feed the real mounted lever pose to the
// tap. Record the label paint in memory instead of requiring WebGL here.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, MathUtils, Raycaster, Scene, ShaderLib, Vector3 } from 'three';
import { engine } from './lib/dock-throw-replay.mjs';
import { mount } from './lib/tree-xr-armour.mjs';
import { map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { blankIntent, WORDS } from '../src/game/input.js';
import { TAP_STEP } from '../src/game/repair-guide.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';
import { buildTap } from '../src/game/tap.js';
import { buildCreatures } from '../src/creatures/standins.js';
import { amber, green } from '../src/game/repair-labels.js';
import { RULES_DT } from '../src/core/time.js';

const { api } = await engine();
await mount(api, ['tap_handle']);
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const session = openSession({ map, nav, rules, sim, body, seed: 1912, source: {} });
const finished = map.rooms.map(r => r.id);
const own = ownThings(JSON.parse(readFileSync('data/rooms.json')), finished, map, rules.stage.switchAt);
const { rigs } = buildCreatures(map, rules);
const things = api.buildThings({ body, map, nav, rules, own, finished, rigs });
const pivot = JSON.parse(readFileSync('data/props.json')).tap_handle.place.find(p => p.code === 'J12');
const paint = {
  scale() {}, beginPath() {}, moveTo() {}, lineTo() {}, arc() {}, stroke() {}, fill() {},
  fillText(word) { this.words.push(word); },
  fillRect(x, y, w, h) {
    if (x === 0 && y === 0) { this.words = []; this.bars = []; }
    if (h === 26) this.bars.push(this.fillStyle);
  },
};
globalThis.document = { createElement: () => ({ getContext: () => paint }) };
const tap = buildTap(pivot);
delete globalThis.document;
const part = name => tap.group.getObjectByName('East tap ' + name);
const grip = part('grip'), dial = part('dial'), spout = part('spout'), water = part('water');
const near = (a, b) => assert(Math.abs(a - b) < .00001, a + ' vs ' + b);
const job = { idx: 0, code: 'J12', secs: 2, prog: 0, fixedAt: -1 };
// Without interpolation, t is an exact rules tick (no body substeps).
function draw(t, alpha) {
  things.show(session, t, 0, [], t, alpha);
  const out = things.grips().find(p => p.code === 'J12');
  tap.show({ body: true, out }, session.night.jobs[0], t, body.state.focus?.tapStep);
  tap.group.updateMatrixWorld();
  near(grip.rotation.y, MathUtils.degToRad(out.value));
  near(dial.rotation.z, grip.rotation.y);
  const contact = grip.localToWorld(new Vector3(.06, .017, 0));
  near(contact.distanceTo(new Vector3(...out.at)), 0);
  return things.tellLight().strength;
}
function check(word, bars, color) {
  assert.deepEqual(paint.words, ['TAP', word]);
  assert.equal(paint.bars.length, 8);
  assert.equal(paint.bars.filter(c => c === color).length, bars);
  assert.equal('#' + grip.material.color.getHexString(), color);
  assert.equal('#' + dial.material.color.getHexString(), color);
  assert.equal(water.visible, word !== 'OFF');
}
near(draw(0), 0);
assert.equal(water.visible, false);

// The glass follows the same posed joints the player sees. An actor in
// the next room, asleep, or absent on the next frame must leave no trace.
const vanity = things.group.getObjectByName('Restrooms vanity');
const glass = vanity.getObjectByName('Restrooms silvered glass');
const shader = { ...ShaderLib.standard, uniforms: {} };
glass.material.onBeforeCompile(shader);
const { uHip, uMask } = shader.uniforms;
const pass = rigs.map(({ root }, id) => {
  const x = 36 + id, z = 37.5;
  root.position.set(x, 0, z);
  return { id, x, z, awake: true };
});
things.show(session, 0, 0, pass);
for (const [i, actor] of rigs.entries()) {
  near(uHip.value[i].distanceTo(actor.body.getWorldPosition(new Vector3())), 0);
  near(uMask.value[i].distanceTo(actor.head.getWorldPosition(new Vector3())), 0);
}
things.show(session, 0, 0, [{ ...pass[0], x: 33 }, { ...pass[1], awake: false }]);
assert(uHip.value.every(v => v.z === 0));

// Trace the stream, not a guessed point on the counter. It must land
// on the inner glaze just at the bottom of the visible jet.
vanity.updateWorldMatrix(true, true);
const stream = water.children[0], basin = vanity.getObjectByName('Glazed basins');
const down = new Raycaster(stream.getWorldPosition(new Vector3()), new Vector3(0, -1, 0));
const [hit] = down.intersectObject(basin);
assert.equal(basin.userData.parts.find(p => hit.faceIndex * 3 < p.first + p.count)?.piece, 'bowl');
assert(Math.abs(hit.distance - stream.geometry.parameters.height / 2) < .001);
const fixed = spout.matrixWorld.clone(), jet = water.matrixWorld.clone();
const full = rules.stage.tellLight.tap.candela;
session.night.jobs.push(job);
const view = Object.assign(Object.create(session.night), { R: sim.R });
assert(body.put(37.78, 36.05, pivot.x, pivot.z));
function step(use, gesture) {
  const desktop = gesture === undefined;
  body.words(desktop ? WORDS.keys : WORDS.headset,
    desktop ? null : Object.assign(code => code === 'J12', { part: () => gesture }));
  body.step({ ...blankIntent(), crouch: !desktop, use, keep: desktop }, view);
  assert.equal(body.state.focus?.o.code, 'J12');
  assert.equal(body.human().fix, use ? job.idx : -1);
  return body.state.prompt;
}
near(draw(1), full);
near(grip.rotation.y, 0);
check('CLOSE', 0, amber);
assert.match(step(true), /^Keep E held/);
draw(1);
check('HOLD', 0, amber);
step(false);
draw(1);
check('CLOSE', 0, amber);
job.prog = 1;
assert.match(step(true, TAP_STEP.turn), /^Turn the tap clockwise/);
near(draw(2), full);
assert(grip.rotation.y < 0 && grip.rotation.y > -Math.PI / 2);
check('TURN', 4, amber);
// Two pictures between ticks: the geometry moves, the texture stays put.
const words = paint.words, start = dial.rotation.z;
tap.show({ body: true, out: { value: -55, progress: 55 / 90 } }, job, 2.1, TAP_STEP.turn);
near(dial.rotation.z, MathUtils.degToRad(-55));
near(grip.rotation.y, dial.rotation.z);
assert(dial.rotation.z < start && paint.words === words);
job.prog = job.secs - RULES_DT;
near(draw(2.75), full);
near(grip.rotation.y, -Math.PI / 2);
check('TURN', 7, amber);
// The same seven ticks can mean keep turning, hold, or take it again.
assert.match(step(true, TAP_STEP.hold), /^Hold left grip until green/);
draw(2.8);
check('HOLD', 7, amber);
assert(water.children[0].scale.x > 0);
assert(spout.matrixWorld.equals(fixed) && water.matrixWorld.equals(jet));
assert.match(step(false, TAP_STEP.regrip), /^Grip the tap again/);
draw(2.85);
check('CLOSE', 7, amber);
step(true, TAP_STEP.hold);
draw(2.9);
check('HOLD', 7, amber);
// Use the mounted part's real grip test. A squeeze alone, even one
// carried back into reach, must not curl the pointing finger.
const rig = new Group(), scene = new Scene(), tablet = { group: new Group() };
scene.add(rig, tablet.group);
const game = { body, session, things, tablet, live: rules, phase: 'night' };
const fix = api.makeFix({ game, scene });
const hands = api.makeHands({ game, rig, holdsRepair: fix.holds });
fix.frame({ presenting: true, dt: 1, at: [body.state.x, body.state.z] });
const at = things.grips().find(p => p.code === 'J12').at;
const away = [at[0] + 1, at[1], at[2]], turn = [0, 0, 0, 1];
const tip = [...hands.tip()];
function squeeze(grip, closed, grab, expected, { gap = false, trigger = 0, rest = Number(grab) } = {}) {
  const left = { grip, rot: turn, turn };
  const curl = { index: trigger, rest };
  fix.step(body.state, { left }, { closed, grab, full: false, gap });
  hands.frame({ hands: { left }, curl: { left: curl }, grab, fresh: { gap } }, true, null);
  assert.deepEqual(hands.curls().left, [expected, rest]);
  assert.deepEqual(curl, { index: trigger, rest });
  assert.deepEqual(hands.tip(), tip);
  assert.deepEqual(hands.state.hand, grip);
}
squeeze(away, true, true, 0);
squeeze(at, false, true, 0);
squeeze(at, false, false, .4, { trigger: .4 });
squeeze(at, true, true, 1);
squeeze(at, false, true, .8, { trigger: .2, rest: .8 });
squeeze(at, false, true, .9, { trigger: .9, rest: .8 });
squeeze(at, false, true, 0, { gap: true });
squeeze(at, false, true, 0);
squeeze(at, false, false, 0);
squeeze(at, true, true, 1);
assert.equal(job.prog, job.secs - RULES_DT);
job.prog = job.secs;
job.fixedAt = 3;
body.step({ ...blankIntent(), crouch: true }, view);
assert.notEqual(body.state.focus?.o.code, 'J12');
squeeze(at, false, true, 1);
assert.equal(fix.holds(body.state), false);
squeeze(at, false, false, .3, { trigger: .3 });
squeeze(at, true, true, 0);
hands.reset();
near(draw(3), full);
check('OFF', 8, green);
near(draw(3.25), full);
const mid = draw(3.75, 0);
assert(mid > 0 && mid < full);
near(draw(3.75, 0), mid); // No clock advance on a repeated picture.
assert(draw(3.75, .5) < mid);
near(draw(4.5), 0);
check('OFF', 8, green);
session.night.jobs.push({ ...job, idx: 1, code: 'J3', fixedAt: -1, prog: 0 });
draw(3.25);
assert.equal(things.tellLight().code, 'J3'); // Never divert a live repair's lamp.
tap.show(null, null, 0);
assert.equal(tap.group.visible, false);
things.leaveTo(null);
console.log('Tap: mirror patrol and clearing, stream landing, desktop E, TURN/HOLD, missed grip, tracking gap, regrip, curl through OFF, release, moving needle, fixed nozzle, water and lamp fade passed.');
