// node tools/directions-check.mjs — the playable grid and alarm list, no renderer.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { makeDirections, dispatch } from '../src/game/directions.js';
import { makeBody } from '../src/game/body.js';
import { makeWorld, createSim } from '../src/sim/night.js';
import { makePaths } from '../src/sim/paths.js';

const nav = JSON.parse(read('data/nav.json'));
const map = JSON.parse(read('data/map.json'));
const sight = new Uint8Array(read('data/sight.u8')), free = new Uint8Array(read('data/free.u8'));
const sim = createSim(makeWorld({ nav, sight, paths: makePaths(nav) }));
const { jobs, walkable } = makeBody({ nav, map, free, sight, rules: JSON.parse(read('config/rules.json')) });
const directions = makeDirections(nav, sim, jobs, walkable);
const night = { jobs: [], t: 28 };
const body = { jobs, phase: 'free', x: 23, z: 37.4, yaw: Math.PI / 2 };
const session = { night, body, cfg: { jobs: { count: 3 } }, roomName: j => map.rooms.find(r => r.id === j.room).name };
const route = () => directions(body, night);
assert.deepEqual(route(), { room: 'office', here: 'Security office' });
night.jobs.push({ code: 'J4', brokeAt: 26, fixedAt: -1 });
assert.equal(route().next, 'Lobby');
assert.equal(route().turn, 'Behind you');
assert.match(dispatch(session, body, route(), 'Tab').text, /Burst pipe in Storage.*Behind you: Lobby/);
const message = () => dispatch(session, body, route(), 'X');
const notice = () => message()?.text ?? '';
assert.equal(message().repair, undefined);
for (const [key, value] of [['tablet', true], ['phase', 'hidden'], ['prompt', 'Grip to hide']]) {
  const before = body[key];
  body[key] = value;
  assert.equal(notice(), '');
  body[key] = before;
}
body.yaw *= -1;
assert.equal(route().turn, 'Ahead');
body.x = 17.5; // the other exit, not the one the sign recommended
assert.equal(route().next, 'Armour hall');
const storage = (x, z, yaw = 0) => {
  const { room, next, turn } = directions({ x, z, yaw }, night);
  assert.equal(room, 'storage');
  return [next, turn];
};
assert.deepEqual(storage(21, 9.5), ['Valve aisle', 'Left']);
assert.deepEqual(storage(21, 9.5, Math.PI / 2), ['Valve aisle', 'Ahead']);
assert.deepEqual(storage(16.4, 9.5), ['Valve wheel', 'Ahead']);
assert.deepEqual(storage(12.6, 5), ['Valve aisle', 'Right']);
assert.deepEqual(storage(16.4, 1), ['Valve wheel', 'Ahead']);
night.jobs.push({ code: 'J11', brokeAt: 28, fixedAt: -1 });
assert.equal(route().code, 'J4');
assert.match(notice(), /Cameras in Security office.*X for alarms/);
night.jobs[0].fixedAt = 28;
assert.equal(route().code, 'J11');
assert.match(notice(), /Repair complete.*1 of 3 fixed/);
assert.equal(message().repair, 'J4');
night.jobs[1].fixedAt = 28;
assert.equal(route().door, undefined);
assert.match(notice(), /Repair complete.*2 of 3 fixed/);
assert.equal(message().repair, 'J11');
night.t = 32;
assert.equal(notice(), '');
night.jobs.push({ code: 'J1', brokeAt: 32, fixedAt: 34 });
night.t = 34;
assert.match(notice(), /All faults fixed.*Survive until 6 AM/);
assert.equal(message().repair, 'J1');
night.jobs.length = 0;
assert.equal(route().code, undefined);

let pairs = 0;
const faces = new Set();
for (const job of jobs) {
  night.jobs = [{ code: job.code, fixedAt: -1 }];
  for (let i = 0; i < nav.N; i++) {
    const r = directions({ x: nav.x[i], z: nav.y[i], yaw: 0 }, night);
    assert.equal(r.room, nav.rooms[nav.room[i]].id);
    if (r.room === job.room) {
      if (job.code === 'J4') assert(['Valve aisle', 'Valve wheel'].includes(r.next));
      else assert.equal(r.next, 'Red light');
      assert.equal(r.door, null);
    } else {
      const d = nav.doors.find(d => d.code === r.door);
      assert(d && (d.a === r.room || d.b === r.room));
      assert.equal(r.next, nav.rooms.find(t => t.id === (d.a === r.room ? d.b : d.a)).name);
      faces.add(r.door + ':' + r.room);
    }
    pairs++;
  }
}
console.log({ pairs, doors: nav.doors.length, faces: faces.size });
