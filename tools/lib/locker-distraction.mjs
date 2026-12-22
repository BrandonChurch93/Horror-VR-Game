// R595: a distraction on the last stride into the office locker. Node only.
// --before reproduces the suspended throw. --corrected requires timely impact.
// Seed 3 isolates timing. Seed 1 has an ordinary patrol. No placement, clock
// jump, modified rule, synthetic impact, scripted opponent or bot.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { makeBody } from '../../src/game/body.js';
import { blankIntent } from '../../src/game/input.js';
import { openSession } from '../../src/game/session.js';
import { createSim } from '../../src/sim/night.js';
import { BODY_HZ, BODY_DT, BODY_PER_RULE } from '../../src/core/time.js';
import { loadWorld } from './world-node.mjs';

const eq = assert.deepEqual;
const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const wait = 64 * BODY_HZ;

// Aim for the last flight step either side of the update that confirms entry.
// Choose the launch speed, never the actual height, impact location or time.
function swing(dir, rules, target = 361) {
  const t = (target - 283 + 0.5) * BODY_DT;
  const vy = rules.hand.gravity * (t + BODY_DT) / 2 - (rules.hand.eye - 0.15) / t;
  const speed = Math.hypot(...dir) * vy;
  assert(speed > 0 && speed < rules.hand.throwMax);
  return { dir, speed };
}

// Relative movement step 1 follows the 64 s wait. Keep the route identical
// until the later throw has reached the rules, even on the losing branches.
function approach(b, mugs, door, release, arc, controls, n = b.steps + 1 - wait, leave = 0) {
  const i = blankIntent();
  if (n <= 0) return i;
  if (n <= 47 || (n >= 168 && n <= 215)) {
    const [x, z] = n <= 47 ? [mugs.x, mugs.z] : [door.ex, door.ez];
    const d = Math.atan2(b.x - x, b.z - z) - b.yaw;
    i.turn[0] = Math.max(-0.05, Math.min(0.05, Math.atan2(Math.sin(d), Math.cos(d))));
  }
  if ((n >= 48 && n <= 166) || (n >= 216 && n <= 282)) {
    i.move[1] = 1;
    i.pace = n <= 166 ? 'sneak' : 'walk';
  }
  i.grab = n === 167;
  i.use = leave !== null && (n === 284 || n === leave);
  if (n <= 376 && controls) controls.push(JSON.stringify(i));
  if (release && n === release) i.throw = arc;
  return i;
}

// The same walk before wake-up. null: stay outside. 0: stay hidden.
// A release is a normal input. The game alone chooses when and where it lands.
function quiet(api, args, mode, leave, arc) {
  const { sim, nav, map, rules } = args;
  const body = api.makeBody(args), b = body.state;
  const m = body.makers.find(o => o.code === 'N31'), h = body.hides.find(o => o.code === 'H22');
  const source = { read: () => approach(b, m, h, arc ? 283 : 0, arc, null, b.steps + 1, leave) };
  const s = openSession({ sim, nav, map, rules, body, source, seed: 3 });
  const phases = [], broken = [], events = [], cues = [], noise = [], inputs = [], path = [], order = [];
  let frozen = 0;
  s.onStep((sounds, told) => {
    const n = b.steps + 1;
    assert(!s.night.C.some(c => c.awake));
    for (const e of s.inputs.at(-1).throws) inputs.push([n, e.i, e.x, e.y]);
    for (const e of told) if (e.type === 'thrown') events.push([n, e.what, e.x, e.y]);
    for (const e of sounds) if (e.what === 'landed') cues.push([n, e.thing, e.x, e.z]);
    for (const e of s.night.sounds) if (e.what === 'thrown') {
      eq([e.byPlayer, e.loud, e.hide], [false, true, -1]);
      noise.push([n, s.night.t, e.node, e.r]);
    }
    if (told.length) order.push([n, ...told.map(e => e.type)]);
  });
  for (let n = 1; n <= 600; n++) {
    const phase = b.phase, was = m.broken, pos = [m.x, m.y, m.z];
    s.step();
    if (n === 166) eq(b.offer, m.i);
    if (n === 282) eq(b.focus.o.code, h.code);
    if (n >= 167) eq(b.holding, n < 283 || !arc ? m.i : -1);
    if (phase !== b.phase) phases.push([n, b.phase]);
    if (!was && m.broken) broken.push(n);
    if (b.phase !== 'free' && !m.broken && m.y > 0 && [m.x, m.y, m.z].every((v, k) => v === pos[k])) frozen++;
    path.push([m.x, m.y, m.z, m.broken]);
  }
  const exit = leave && (Math.ceil(leave / BODY_PER_RULE) * BODY_PER_RULE + 1);
  eq(phases, leave === null ? [] : [[286, 'entering'], [361, 'hidden'],
    ...(exit ? [[exit, 'exiting'], [exit + 45, 'free']] : [])]);
  eq(cues, events);
  eq([inputs.length, noise.length, broken.length], Array(3).fill(events.length));
  assert(events.length <= 1);
  if (broken.length) {
    const at = Math.ceil(broken[0] / BODY_PER_RULE) * BODY_PER_RULE + 1;
    eq(inputs[0].slice(0, 2), [at, m.i]);
    eq(events, [[at, 'N31', ...inputs[0].slice(2).map(x => +x.toFixed(2))]]);
    eq(noise[0].slice(0, 2), [at, (at - 1) / BODY_HZ]);
    eq(noise[0][3], rules.noise.room);
    const same = phases.find(([step]) => step === at);
    if (same?.[1] === 'hidden' || same?.[1] === 'free') {
      eq(order.find(row => row[0] === at), [at, 'thrown', same[1] === 'hidden' ? 'hide' : 'unhide']);
    }
  }
  return { row: { mode, phases, frozen, broken, events, cues, noise }, hit: { inputs, events, noise, path: hash(path) } };
}

function checkTiming(api, args, before) {
  const endings = [['outside', null, 0], ['early', 394, 165], ['middle', 422, 195],
    ['late', 482, 255], ['stay', 0, 315], ['carry', 422, 195]];
  const targets = [345, 346, 359, 360, 361, 362, 374, 375, 376, 377, 398, 404, 405, 406, 419, 420, 421, 422];
  const proof = [];
  let control;
  for (const [mode, leave, delay] of endings) {
    const carry = mode === 'carry';
    const { row, hit } = quiet(api, args, mode, leave, !carry);
    if (mode === 'outside') control = hit;
    const delta = before || carry ? delay : 0;
    eq(row.frozen, delta);
    const landed = !carry && 325 + delta <= 600;
    eq(row.broken, landed ? [325 + delta] : []);
    eq(row.events, landed ? [[331 + delta, 'N31', 20.22, 38.67]] : []);
    eq(row.noise, landed ? [[331 + delta, 5.5 + delta / BODY_HZ, 7830, args.rules.noise.room]] : []);
    if (!before && !carry) eq(hit, control);
    console.log(JSON.stringify(row));
    proof.push([row, hit]);
  }
  for (const target of targets) {
    const dir = [-0.25, 1, 0];
    const arc = target === 398 ? { dir, speed: args.rules.hand.throw } : swing(dir, args.rules, target);
    const outside = quiet(api, args, 'outside', null, arc);
    const quick = quiet(api, args, 'quick', 362, arc);
    const stay = quiet(api, args, 'stay', 0, arc);
    eq(outside.row.broken, [target]);
    eq(quick.row.broken, [target + (before ? 135 : 0)]);
    eq(stay.row.broken, before ? [] : [target]);
    if (!before) {
      eq(quick.hit, outside.hit);
      eq(stay.hit, outside.hit);
    }
    proof.push([target, arc, outside, quick, stay]);
  }
  console.log('Checked timing', endings.length, 'endings,', targets.length, 'boundaries,',
    endings.length + 3 * targets.length, 'runs', hash(proof));
}

function visit(api, args, label, release, dir) {
  const { sim, nav, map, rules } = args;
  const body = api.makeBody(args), b = body.state;
  const mugs = body.makers.find(o => o.code === 'N31');
  const door = body.hides.find(o => o.code === 'H22');
  const arc = release ? swing(dir, rules) : null;
  const controls = [], guard = [], flight = [], phases = [], broken = [];
  const events = [], cues = [], impacts = [], heard = [], updates = [];
  const source = { read: () => approach(b, mugs, door, release, arc, controls) };
  const session = openSession({ sim, nav, map, rules, body, source, seed: 1 });
  const night = session.night, ear = night.C.find(c => c.id === 'listener');
  session.onStep((sounds, told) => {
    const n = b.steps + 1 - wait;
    for (const e of told) if (e.type === 'thrown') events.push([n, e.what, e.x, e.y]);
    for (const e of sounds) if (e.what === 'landed') cues.push([n, e.thing, e.x, e.z]);
    for (const e of session.inputs.at(-1).throws) impacts.push([n, e.i, e.x, e.y]);
    for (const e of night.sounds) if (e.what === 'thrown') {
      eq([e.loud, e.byPlayer, e.hide], [true, false, -1]);
      heard.push([n, night.t, e.node, e.r]);
    }
    if (n === 361 || n === 376) {
      assert(ear.awake);
      updates.push({ n, t: night.t, target: ear.last, mode: ear.mode, heardAt: ear.heardAt,
        heardHide: ear.heardHide, noises: night.sounds.map(e => e.node), order: told.map(e => e.type) });
    }
  });
  for (let n = 1 - wait; n <= 1500 && !session.over; n++) {
    const was = mugs.broken, phase = b.phase;
    session.step();
    if (n === 166) eq(b.offer, mugs.i);
    if (n === 282) eq(b.focus.o.code, door.code);
    if (n >= 167) eq(b.holding, !release || n < release ? mugs.i : -1);
    if (!was && mugs.broken) broken.push(n);
    if (b.phase !== phase) phases.push([n, b.phase]);
    if (n <= 376) guard.push([b.x, b.z, b.eye, b.yaw, b.pace, b.phase, b.hidden, b.torch]);
    if (release && n >= release && n < release + 79) flight.push([mugs.x, mugs.y, mugs.z, mugs.broken]);
  }
  eq(guard.length, wait + 376);
  eq(controls.length, 376);
  eq(phases, [[286, 'entering'], [361, 'hidden']]);
  eq(events, cues);
  eq([impacts.length, broken.length, heard.length], Array(3).fill(events.length));
  eq(updates.map(row => [row.n, row.t]), [[361, 70], [376, 70.25]]);
  const story = session.story.filter(e => ['hunt', 'hide', 'caught', 'giveup', 'thrown'].includes(e.type))
    .map(e => [e.t, e.type, e.who ?? e.hide ?? e.what]);
  return { label, release, arc, controls: hash(controls), guard: hash(guard), flight: hash(flight),
    broken, impacts, events, heard, updates, story, end: night.t, over: session.over, last: b.steps };
}

export function checkDistraction(expect, api = { makeBody, createSim }) {
  assert(['--before', '--corrected'].includes(expect), 'Choose --before or --corrected');
  const world = loadWorld('data', { losTable: false, keep: 1500 });
  const args = { nav: world.nav, sight: world.sight, free: new Uint8Array(readFileSync('data/free.u8')),
    rules: read('config/rules.json'), map: read('data/map.json'), sim: api.createSim(world) };
  checkTiming(api, args, expect === '--before');
  const rows = [visit(api, args, 'carry', 0)];
  for (const [label, dir] of [['near', [-0.25, 1, 0]], ['across', [0.8, 1, 0]]]) {
    for (const n of [282, 283]) rows.push(visit(api, args, label, n, dir));
  }
  const chase = [67.75, 'hunt', 'listener'], hide = [70, 'hide', 'H22'];
  for (const row of rows) {
    const { label, release, broken, heard, updates, story, end, over } = row;
    eq([row.guard, row.controls], [rows[0].guard, rows[0].controls]);
    if (expect === '--before' || !release) {
      eq(broken, []);
      eq(story, [chase, hide, [71, 'caught', 'listener']]);
      eq(updates.map(u => [u.target, u.heardHide]), [[7832, 21], [7832, 21]]);
      eq([end, over], [71, true]);
    } else {
      const early = release === 282, near = label === 'near';
      const node = near ? 7830 : 7841, n = early ? 361 : 376, t = early ? 70 : 70.25;
      const thrown = [t, 'thrown', 'N31'], caught = !early && near;
      const last = caught ? [70.5, 'caught', 'listener'] : [near ? 80.75 : early ? 80 : 80.25, 'giveup', 'listener'];
      eq(broken, [release + 78]);
      eq(heard, [[n, t, node, args.rules.noise.room]]);
      eq(row.events[0].slice(0, 2), [n, 'N31']);
      eq(row.impacts[0][0], n);
      eq(story, [chase, ...(early ? [thrown, hide] : [hide, thrown]), last]);
      eq(updates.map(u => u.noises), early ? [[node, 7832], []] : [[7832], [node]]);
      eq(updates.map(u => u.target), [early ? node : 7832, node]);
      eq(updates.map(u => u.heardHide), early ? [-1, -1] : [21, 21]);
      eq([end, over], [caught ? 70.5 : 88.75, caught]);
    }
    console.log('Pursuit', JSON.stringify(row));
  }
  if (expect === '--corrected') for (const i of [1, 3]) {
    eq(rows[i].flight, rows[i + 1].flight);
    eq(rows[i].events[0].slice(1), rows[i + 1].events[0].slice(1));
    eq(rows[i].impacts[0].slice(1), rows[i + 1].impacts[0].slice(1));
  }
  const digest = hash(rows);
  console.log('Checked distraction', expect, digest);
  return { rows, digest };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  eq(process.argv.length, 3);
  checkDistraction(process.argv[2]);
}
