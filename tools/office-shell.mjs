// Use the actual doors, plaster and clock meshes, not a second drawing.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Vector3 } from 'three';
import { blank, map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { checkTrim, sight } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';

const { api, room } = await prepare('N29', true);
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const trim = things.group.getObjectByName('Security trim');
const hour = trim.getObjectByName('Security hour'), minute = trim.getObjectByName('Security minute');
const wall = room.group.getObjectByName('office_plaster');
const count = name => trim.userData.parts.filter(p => p.piece === name).length;
checkTrim(trim, room, 'office', ['D20', 'D21'], 23, 37.4);
assert.deepEqual([count('fan'), count('stone flute'), count('clock index')], [7, 8, 60]);

// Neither the trim nor the hands can stand in front of the instruments,
// the grip or an approaching hunter. Include the edges of the wall legend.
for (const eye of [-.032, .032]) {
  const start = [23, 1.62, 37.4+eye];
  const clear = (a, b) => assert(!sight(a, b, [trim, hour, minute]), 'obstructed: ' + [a,b]);
  for (const y of [1.3, 1.88]) for (const z of [35.31, 36.47]) clear(start, [20.214,y,z]);
  clear(start, [21.38,1.02,39.15]);
  clear(start, [25.8,1.25,38.5]);
  clear(start, [25.365,1.25,36.18]);
  for (const x of [21.5, 23, 24.5]) {
    clear([23+eye,1.62,37.4], [x,.875,35.54]);
    clear([21.2+eye,1.62,39.15], [x,.875,35.54]);
  }
  for (const x of [20, 26]) for (const y of [.55, 1.62, 1.98]) {
    clear(start, [x,y,37.5]);
    clear([21.2+eye,1.62,39.15], [x,y,37.5]);
  }
}

// The two hands must turn clockwise from the player's side of the dial.
// Run through dawn on the short test setting, including the last partial
// rules tick, and check that a fresh shift starts at midnight.
const start = cfg => openSession({ sim, nav, map, body, rules:cfg, seed:1912, source:{ read:() => blank } });
function readDial(s, value, text) {
  assert.equal(s.minute, value);
  assert.equal(s.clock, text);
  things.show(s, s.night.t);
  trim.updateWorldMatrix(true, true);
  for (const [hand, part] of [[hour, value/720], [minute, value%60/60]]) {
    const dir = new Vector3(0, 1, 0).transformDirection(hand.matrixWorld);
    const angle = part*2*Math.PI;
    assert(dir.distanceTo(new Vector3(0, Math.cos(angle), -Math.sin(angle))) < 1e-6, hand.name + ' at ' + text);
    // At midnight both hands overlap; only the long one projects past
    // the short one. Check both separately when the hands diverge.
    if (hand === hour && value === 0) continue;
    const tip = hand.localToWorld(new Vector3(0, hand === hour ? .115 : .18, 0)).toArray();
    for (const eye of [-.032, .032]) {
      const seen = sight([23,1.62,37.4+eye], tip, [wall, trim, hour, minute]);
      assert(seen === hand, hand.name + ' blocked at ' + text + ' by ' + seen?.name);
    }
  }
}
const quick = start({ ...rules, night:12 });
readDial(quick, 0, '12:00 AM');
while (quick.night.t < 1.5 && !quick.over) quick.step();
readDial(quick, 45, '12:45 AM');
while (quick.night.t < 6.5 && !quick.over) quick.step();
readDial(quick, 195, '3:15 AM');
while (!quick.over) quick.step();
readDial(quick, 360, '6:00 AM');
things.before();
assert(hour.rotation.z === 0 && minute.rotation.z === 0);
readDial(start(rules), 0, '12:00 AM');
console.log('SECURITY PASS: full door clearance, both sign faces, tablet, desk, locker, switch, recorder, hunter lanes, clockwise hands, dawn and reset.');
