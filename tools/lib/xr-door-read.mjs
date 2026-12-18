// Lead QA, read only. Separate the owner's held doorway pictures from two
// independent game-body controls. Neither control is a new headset recording.
// From the lead root: node tools/lib/xr-door-read.mjs --controls
// or: node tools/lib/xr-door-read.mjs TESTED_CHECKOUT PART1_JSON
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync as read } from 'node:fs';
import { loadWorld } from './world-node.mjs';
import { points } from './xr-walk-grid.mjs';
import { createSim } from '../../src/sim/night.js';
import { makeBody } from '../../src/game/body.js';
import { blankIntent, WORDS } from '../../src/game/input.js';
import { leftOut } from '../../src/game/screens.js';
import { openSession } from '../../src/game/session.js';
import { BODY_HZ, BODY_PER_RULE } from '../../src/core/time.js';

const sha = b => createHash('sha256').update(b).digest('hex');
const json = f => JSON.parse(read(f));
const grid = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = grid;
const map = json('data/map.json'), rules = json('config/rules.json'), free = read('data/free.u8');
const bell = nav.noise.find(v => v.code === 'N27'), doors = ['D1', 'D6', 'D11'];
const near = (x, y) => assert(Math.abs(x-y) < 1e-7, x + ' vs ' + y);
const label = WORDS.headset.use + ': set it going (' + bell.name + ')';
const offsets = [-0.5, -0.1, 0.1, 0.5];
function point(code, o) {
  const d = map.doors.find(v => v.code === code);
  return d.wall === 'h' ? [d.x, d.y + o] : [d.x + o, d.y];
}
function start() {
  const body = makeBody({ nav, map, sight, free, rules }), s = body.state;
  let intent;
  const session = openSession({ sim: createSim(grid), nav, map, rules, body, seed: 1,
    source: { read: () => intent } });
  body.words(WORDS.headset);
  const step = fields => {
    intent = { ...blankIntent(), ...fields };
    const before = s.steps;
    session.step();
    assert(!session.over && s.steps === before+1 && body.ok(s.x, s.z));
  };
  const shown = () => leftOut({ headset: true, tablet: s.tablet, focus: s.focus,
    saidAbout: s.saidAbout }).prompt ? '' : s.prompt;
  return { body, s, session, step, shown };
}

// Match the owner's standFor order (not the map's nearest graph node).
function stand() {
  const { body, s, step, shown } = start();
  for (const d of [0, 0.6, 0.9, 1.2]) for (let k = 0; k < 8; k++) {
    const x = bell.x + d*Math.cos(k*Math.PI/4), z = bell.y + d*Math.sin(k*Math.PI/4);
    if (!body.put(x, z, bell.x, bell.y)) continue;
    step(); step();
    if (s.focus?.o?.code === bell.code && shown() === label) return [x, z];
  }
  assert.fail('No approach to the bell');
}
const desk = stand();
function staged() {
  const { body, s, step, shown } = start();
  assert(body.put(...desk, bell.x, bell.y));
  step({ tablet: true, cam: 2 });
  assert.equal(shown(), label);
  const rows = [];
  for (const [i, code] of doors.entries()) {
    step({ tablet: true, cam: i+2 }); // at the old location, before placing at this door
    const before = shown(), heldAt = s.steps;
    for (const off of offsets) {
      assert(body.put(...point(code, off), ...point(code, 4)));
      assert.equal(s.steps, heldAt);
      assert.equal(shown(), before);
    }
    step({ tablet: true });
    assert.notEqual(shown(), label);
    rows.push({ door: code, camera: s.cam+1, atAllFourPlacements: before, afterOneStep: shown() });
  }
  assert.equal(rows[0].atAllFourPlacements, label);
  assert(rows.slice(1).every(r => r.atAllFourPlacements !== label));
  // Re-prime the desk for each offset. In the preceding sequence only
  // the last placement at a door gets a step before the view moves on.
  const refreshed = offsets.map(off => {
    assert(body.put(...desk, bell.x, bell.y));
    step({ tablet: true, cam: 2 });
    const heldAt = s.steps;
    assert(body.put(...point('D1', off), ...point('D1', 4)));
    assert(s.cam === 2 && s.tablet && s.steps === heldAt && shown() === label);
    step({ tablet: true });
    assert(s.cam === 2 && s.tablet && s.steps === heldAt+1 && shown() !== label);
    return { off, at: point('D1', off), afterOneStep: shown() };
  });
  return { rows, refreshed };
}

// Make a cardinal route on the same free-space grid. Feed every movement
// through the unmodified session. No body.put, forced clock or modified wakes.
function walk() {
  const { body, s, session, step, shown } = start();
  const { res } = nav;
  const perCell = Math.round(res * BODY_HZ / rules.player.walk);
  near(perCell*rules.player.walk/BODY_HZ, res);
  const check = ([x, z]) => { near(s.x, x); near(s.z, z); };
  const trace = createHash('sha256');
  const pos = () => [s.x, s.z].map(v => +v.toFixed(6));
  check([map.start.x, map.start.y]);
  let firstClear = null, metres = 0, moved = 0, lastBell = null;
  function go(target, tablet) {
    for (const [x, z] of points(body, nav, target)) {
      const dx = Math.round((x-s.x)/res), dz = Math.round((z-s.z)/res);
      assert.equal(Math.abs(dx)+Math.abs(dz), 1);
      const c = Math.cos(s.yaw), t = Math.sin(s.yaw), move = [c*dx-t*dz, -t*dx-c*dz];
      for (let j = 0; j < perCell; j++) {
        const [oldX, oldZ] = [s.x, s.z];
        step({ move, tablet });
        const d = Math.hypot(s.x-oldX, s.z-oldZ);
        near(d, rules.player.walk/BODY_HZ);
        metres += d; moved++;
        if (tablet) {
          assert(s.tablet && s.cam === 2);
          const range = Math.hypot(s.x-bell.x, s.z-bell.y);
          if (shown() === label) {
            assert(range <= rules.hand.use + 1e-7);
            lastBell = { step: s.steps, at: pos(), range };
          } else if (!firstClear) firstClear = { step: s.steps, at: pos(), range };
        }
        trace.update(JSON.stringify([s.steps, ...pos(), shown(), s.cam, s.tablet]) + '\n');
      }
      check([x, z]);
    }
    check(target);
  }
  go(desk, false);
  const yaw = Math.atan2(s.x-bell.x, s.z-bell.y);
  step({ turn: [yaw-s.yaw, 0] });
  assert.equal(shown(), label);
  step({ use: true });
  for (let i = 0; i < BODY_PER_RULE; i++) step({ tablet: true, cam: 2 });
  assert.equal(shown(), label);
  const ring = session.story.filter(e => e.type === 'lure');
  assert.equal(ring.length, 1); assert.equal(ring[0].what, bell.code);
  const startAway = s.steps;
  go(point('D1', 0.5), true);
  const crosses = [];
  for (const off of [...offsets].reverse()) {
    go(point('D1', off), true);
    assert.notEqual(shown(), label);
    crosses.push({ at: pos(), step: s.steps, prompt: shown() });
  }
  // Turn in place. Cross back facing in the direction used for the pictures.
  const turn = Math.PI-s.yaw;
  const increments = Math.ceil(Math.abs(turn)*BODY_HZ/(Math.PI/2));
  for (let j = 0; j < increments; j++) {
    step({ tablet: true, turn: [turn/increments, 0] });
    assert.notEqual(shown(), label);
  }
  near(Math.cos(s.yaw), -1);
  check(point('D1', -0.5));
  for (const off of offsets) {
    go(point('D1', off), true);
    assert.notEqual(shown(), label);
    crosses.push({ at: pos(), step: s.steps, prompt: shown() });
  }
  assert(firstClear && lastBell && firstClear.step === lastBell.step+1);
  assert(firstClear.range > rules.hand.use && lastBell.range <= rules.hand.use);
  assert.equal(session.story.filter(e => e.type === 'lure').length, 1);
  return { desk, ring, startAway, lastBell, firstClear, crosses, moved, metres: +metres.toFixed(6),
    movementHash: trace.digest('hex'), turnSteps: increments, bodySteps: s.steps, events: ring.length };
}

function saved(root, file) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  const head = git('-C', root, 'rev-parse', 'HEAD'), raw = read(file), r = JSON.parse(raw);
  const inputs = ['src', 'config/rules.json', 'data', 'tools/xrtest.mjs', 'tools/lib/world-node.mjs'];
  git('-C', root, 'diff', '--quiet', 'HEAD', '--', ...inputs);
  git('diff', '--quiet', head, '--', ...inputs);
  assert.equal(sha(read('tools/xrtest.mjs')), 'e073fc7e464de7d05518700d85ec8532967d6615015baa7b7a66403e8c480daf');
  assert(/^[a-f0-9]{7,40}$/.test(r.commit) && head.startsWith(r.commit));
  assert(r.part.part === 1 && r.part.of === 3 && r.seed === 1);
  assert(r.lure.code === bell.code && r.lure.page === label && r.lure.board === label && r.lure.all === 1);
  near(r.lure.bodyFar, Math.hypot(desk[0]-bell.x, desk[1]-bell.y));
  const rows = r.doorways.spots, pics = r.pictures.filter(p => p.tag.startsWith('door-'));
  assert.equal(rows.length, doors.length*offsets.length);
  assert.equal(pics.length, doors.length*2);
  const log = [], m = { all: { share: 0, max: 0 }, again: { share: 0, max: 0 } };
  let preceding = null;
  for (const [i, code] of doors.entries()) {
    const pair = pics.slice(i*2,i*2+2);
    assert.deepEqual(pair.map(v => v.tag), ['door-'+code+'-before', 'door-'+code+'-past']);
    assert(pair.every(v => v.phase === 'night' && v.step === pair[0].step && v.step >= r.hold.fromStep && v.step <= r.hold.untilStep));
    if (preceding !== null) assert.equal(pair[0].step - preceding, 2*r.hold.per);
    preceding = pair[0].step;
    const held = rows.filter(v => v.door === code);
    assert.deepEqual(held.map(v => v.off), offsets);
    for (const p of held) {
      assert(p.put && p.tablet && p.cam === i+2 && Number.isInteger(p.leftOut));
      for (const k of ['all','again']) {
        assert.equal(p[k].length, 2);
        for (const v of p[k]) {
          assert(v.share >= 0 && v.share <= 1 && Number.isInteger(v.max) && v.max >= 0 && v.max <= 255);
          for (const f of ['share','max']) m[k][f] = Math.max(m[k][f], v[f]);
        }
      }
      for (const e of [0,1]) assert(p.all[e].share <= p.again[e].share+0.0005);
    }
    log.push({ code, steps: pair.map(v => v.step), camera: held[0].cam+1, omitted: held.map(v => v.leftOut) });
  }
  return { head, report: sha(raw), original: r.verdict, poses: rows.length, eyesPerComparison: 2,
    greatestShareOver8AndPeakDelta: m, log, note: 'Frames have step numbers, not prompt text. Inspect both eyes separately.' };
}
const [base, report] = process.argv.slice(2);
assert(base === '--controls' || (base && report));
console.log(JSON.stringify({ recorded: base === '--controls' ? null : saved(base, report),
  independentBodyOnly: { staged: staged(), walk: walk() } }, null, 2));
