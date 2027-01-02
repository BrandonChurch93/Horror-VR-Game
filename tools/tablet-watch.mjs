// The desk, wall and tablet share a log. Check the view and feeds in a browser.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { Group, Mesh, MeshBasicMaterial, NoBlending, PerspectiveCamera, PlaneGeometry, Quaternion, Vector3 } from 'three';
import { XR } from '../src/xr/numbers.js';
import { makeInput } from '../src/xr/input.js';
import { buildCreatures } from '../src/creatures/standins.js';
import { buildTablet } from '../src/game/tablet.js';
import { buildShiftDesk } from '../src/game/shift-desk.js';
import { makeFirstWarning, makeTabletWarning, pausedWarning, clearForNotice } from '../src/game/directions.js';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const map = read('data/map.json'), rules = read('config/rules.json');
const paper = [];
globalThis.document = { createElement(tag) {
  assert.equal(tag, 'canvas');
  const ink = {
    lines: [], lit: [], angles: [],
    fillRect(x, y) {
      if (!x && !y) { this.lines = []; this.lit = []; this.angles = []; this.signal = null; }
      if (!x && y === 66) this.signal = this.fillStyle;
    },
    fillText(s) { this.lines.push(s); },
    strokeText(s) { this.lit.push(Number(s)); },
    save() {}, restore() {}, scale() {}, rotate(angle) { this.angles.push(angle); }, translate() {}, strokeRect() {},
    beginPath() {}, arc() {}, stroke() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {},
  };
  paper.push(ink);
  return { getContext: () => ink };
} };
const camera = new PerspectiveCamera(rules.hand.fov, 16 / 9, 0.01, 80);
const renderer = { xr: { isPresenting: false } };
const tablet = buildTablet({ map, rules, camera, renderer });
const panel = new Mesh(new PlaneGeometry(), new MeshBasicMaterial());
new Group().add(panel);
const desk = buildShiftDesk(panel, rules);
delete globalThis.document;
const [strip, outage, tiles, station] = paper;
assert.equal(desk.words(), null);
assert.equal(panel.geometry.index.count, 18);
// At eye level, looking west from clock-in. Keep the plate to the right
// of the court door, entirely inside Security and facing the player.
const { position, normal, uv } = panel.geometry.attributes;
const court = map.doors.find(d => d.code === 'D20');
for (let i = 8; i < 12; i++) {
  assert(normal.getX(i) > .99);
  assert(position.getX(i) > court.x + map.wall && position.getX(i) < map.start.x);
  assert(position.getZ(i) < court.y - court.w / 2 && position.getZ(i) > 35 + map.wall);
  assert(uv.getX(i) >= uv.getX(1));
}
assert(position.getY(8) > rules.hand.eye && position.getY(10) < rules.hand.eye);
assert(desk.facing(23, 37.4, 0));
assert(desk.facing(24, 38.3, 0.39));
assert(desk.facing(22, 38.3, 2 * Math.PI - 0.39));
assert(!desk.facing(23, 37.4, Math.PI / 2));
assert(!desk.facing(23, 37.4, Math.PI));
assert(!desk.facing(23, 34, 0));
const night = { jobs: [], F: {} };
const session = { night, clock: '12:00 AM', body: map, roomName: job => job.place };
const here = 'Security office';
const glowTip = 'This glow can reveal your hiding spot.';
function check(key, number, route = {}, warning = null, stageEnd, escape, statueHold) {
  tablet.step({ on: true, cam: number - 1, session, route: { here, ...route }, key, warning, stageEnd, escape, statueHold });
  const w = tablet.words();
  assert.deepEqual(tiles.lit, [number]);
  assert.deepEqual(tablet.tiles().filter(t => t.shown).map(t => t.number), [number]);
  const room = route.here ?? here;
  const hold = escape && !Number.isFinite(escape.bearing);
  const onStrip = hold && w.noPicture ? null : warning;
  const heading = ['CAM ' + number, map.cams[number - 1].name, session.clock,
    ...(onStrip ? [onStrip] : ['YOU', room]), w.fixed + ' of 3 fixed'];
  assert.deepEqual(strip.lines.slice(0, heading.length), heading);
  assert.equal(w.warning ?? null, warning);
  assert.equal(w.directions[0], onStrip ?? 'You: ' + room);
  assert.equal(w.here, room);
  // Don't pair a general light tip with a live instruction, e.g. the
  // Statue asking for the beam. Check the actual texture and text API.
  const quiet = !warning && !escape && !route.cover && !w.jobs.length && w.fixed < w.total;
  assert.equal(strip.lines.includes(glowTip), quiet);
  assert.equal(w.lines.includes(glowTip), quiet);
  if (hold) {
    // Check the words actually painted on both textures, not just the log.
    // A live feed doesn't show whatever was last painted on the outage card.
    const visible = [...(w.noPicture ? outage.lines : []), ...strip.lines].join(' · ');
    if (warning) assert.equal(visible.split(warning).length - 1, 1, visible);
    assert.equal(visible.match(/\bclose\b/gi)?.length, 1, visible);
    assert(!visible.includes('Fix all by'));
    for (const word of ['Danger', 'Stay hidden', 'Hold still', 'Spotted'])
      assert.equal(visible.split(word).length - 1, Number(!!warning?.includes(word)), visible);
    assert(!w.guide && !strip.angles.length && (!w.noPicture || !outage.angles.length));
    assert.equal(w.escapeHeading, escape.heading);
    assert.deepEqual(strip.lines.slice(-w.controls.length), w.controls);
    if (escape.control) assert.equal(w.controls[0], escape.control);
    else assert.match(w.controls[0], key === 'Tab' ? /^1–9:/ : key === 'X' ? /^Y: Next/ : /^B: Next/);
    assert.deepEqual(w.controls.slice(1), ['light', 'enter'].includes(escape.coverAction) ? [] : [key + ': Close']);
    for (const job of w.jobs) assert(strip.lines.includes(job.words));
  }
  assert.equal(w.total, 3);
  desk.show(session, key, route);
  const d = desk.words();
  assert.deepEqual([d.clock, d.code, d.fixed, d.total, d.key],
    [w.clock, w.jobs[0]?.code ?? null, w.fixed, w.total, key]);
  const status = d.code ? [d.room, d.alarm] : [d.fixed === d.total ? 'All fixed' : 'No alarms'];
  const next = d.code && route.room === 'office' && route.code === d.code ? route.next : null;
  assert.equal(d.next, next);
  assert.deepEqual(station.lines, ['AM', ...(d.code ? ['!'] : []), ...status, d.fixed + '/' + d.total,
    'Fixed', key, 'Tablet', 'Cameras', d.outage ?? 'Live', key, 'Tablet', next ?? 'Cameras + alarms'].map(s => s.toUpperCase()));
  const version = panel.material.map.version;
  desk.show(session, key, route);
  assert.equal(panel.material.map.version, version);
  return w;
}
for (const [key, next] of [['X', 'Y'], ['A', 'B'], ['Tab', null]]) {
  for (let n = 1; n <= 9; n++) {
    const w = check(key, n);
    assert.equal(w.fixed, 0);
    assert.deepEqual(w.jobs, []);
    assert.deepEqual(strip.lines.slice(6), [glowTip,
      next ? next + ': Next · ' + map.cams[n % 9].name : '1–9: Switch cameras', key + ': Close']);
  }
}
// Repaint once at the door/key boundary even while the minute, alarm
// and camera stay the same. A new attempt can't inherit a closed case.
{
  const work = { code: 'J7', fixedAt: -1, prog: 0 };
  const route = { code: 'J7', room: 'office', next: 'Lobby', door: 'D1', turn: 'Left', bearing: -.9 };
  night.jobs = [work];
  for (const key of ['Tab', 'X', 'A']) {
    for (const [prog, alarm] of [[0, 'Shut and lock the case'], [1.25, 'Shut and lock the case'],
      [1.5, 'Turn the case key'], [2.75, 'Turn the case key']]) {
      work.prog = prog;
      const w = check(key, 2, route);
      const line = alarm + ' (Antiquities)';
      assert.equal(w.sheet, 'Broken: ' + line);
      assert.equal(w.jobs[0].words, line);
      assert(strip.lines.includes(line));
      assert.equal(desk.words().alarm, alarm);
    }
    night.F.nocam = true;
    const card = check(key, 2, route);
    assert.equal(card.guide.goal, 'Turn the case key in Antiquities');
    assert.match(card.guide.action, key === 'Tab' ? /hold E to finish/ : /key counterclockwise/);
    night.F.nocam = false;
  }
  work.fixedAt = 3;
  assert.deepEqual(check('X', 2).jobs, []);
  assert.equal(desk.words().alarm, null);
  night.jobs = [];
}
// A blocked grip points to a different, open hide. Changing cameras
// never changes the target or the guard's room. Turning changes the arrow.
const detour = { cover: { code: 'H14', name: 'Bronze crate', turn: 'Turn right', bearing: Math.PI / 2 } };
for (const key of ['X', 'A', 'Tab']) {
  for (const cam of [1, 2, 9]) {
    const controls = check(key, cam).controls;
    const feed = check(key, cam, detour);
    assert.equal(feed.coverCue, 'H14');
    assert.deepEqual(feed.controls, controls);
    assert.deepEqual(feed.jobs, []);
    assert.deepEqual(feed.directions, ['You: ' + here, 'TURN RIGHT', 'Bronze crate', '0 of 3 fixed']);
    assert.deepEqual(strip.lines.slice(6), ['Turn right  ·  Bronze crate', 'No alarms', ...controls]);
    assert.deepEqual(strip.angles, [Math.PI / 2]);
    const ahead = { cover: { ...detour.cover, turn: 'Straight ahead', bearing: 0 } };
    check(key, cam, ahead);
    assert.deepEqual(strip.angles, [0]);
    assert.equal(strip.lines[6], 'Straight ahead  ·  Bronze crate');
    const urgent = check(key, cam, detour, 'Statue: use beam or switch');
    assert.equal(urgent.coverCue, undefined);
    assert.deepEqual(strip.angles, []);
    assert(!urgent.directions.includes('Bronze crate'));
    assert(!strip.lines.some(line => line.includes('Bronze crate')));
    assert.equal(strip.lines[5], 'No alarms');
    assert.deepEqual(urgent.controls, controls);
  }
}
// The SERVICE arrow beyond the rack marks the second turn. Check both
// parts on the actual textures, not just the exported route description.
{
  const rack = { here: 'Storage', room: 'storage', code: 'J6', next: 'Service corridor',
    door: 'D2', turn: 'Bear right', bearing: .4662274 };
  for (const key of ['Tab', 'A', 'X']) {
    const snap = key === 'A';
    const first = snap ? 'Forward right' : 'Right of rack';
    const after = snap ? 'Left after rack' : 'Then left to Service';
    const approach = { ...rack, turn: snap ? first : rack.turn, bend: { first, after } };
    night.jobs = [{ code: 'J6', fixedAt: -1 }];
    const one = check(key, 8, approach);
    assert.deepEqual(one.directions.slice(1, 3), [first.toUpperCase(), after]);
    assert.equal(strip.lines.at(-1), first + '  ·  ' + after);
    const compass = strip.angles.at(-1);
    assert(compass > 0);
    night.jobs.push({ code: 'J12', fixedAt: -1 });
    check(key, 8, approach);
    assert.deepEqual(strip.lines.slice(-2), [first, after]);
    assert.deepEqual(strip.angles, [compass]);
    night.jobs.push({ code: 'J11', fixedAt: -1 });
    night.F.nocam = true;
    const dark = check(key, 8, approach);
    assert.equal(dark.guide.angle, compass);
    assert(outage.lines.includes(first.toUpperCase()) && outage.lines.includes(after));
    assert(!strip.angles.length && outage.angles.at(-1) === compass);
    night.F.nocam = false;
    night.jobs.pop();
    // Keep Camera 8 up while the direction changes. Two successive
    // forward bearings can land on the same tick with a different cue.
    for (const [first, after, bearing] of [
      ['Follow stripe', 'Left to Service', -.07227],
      ['Between racks', 'Then right', .00708],
      ['Service door', 'Ahead on left', -.00796],
    ]) {
      const view = check(key, 8, { ...rack, turn: 'Ahead', bearing, bend: { first, after } });
      assert.deepEqual(view.directions.slice(1, 3), [first.toUpperCase(), after]);
      assert.deepEqual(strip.lines.slice(-2), [first, after]);
      assert.equal(Math.abs(strip.angles[0]), Math.abs(bearing) < .04 ? 0 : Math.PI / 36);
    }
    check(key, 8, { ...rack, turn: 'Left', bearing: -Math.PI / 2 });
    assert.deepEqual(strip.lines.slice(-2), ['Left', rack.next]);
    assert(strip.angles.at(-1) < 0);
  }
}
// A later outage must not steal the bearing from the first alarm.
night.jobs = ['J6', 'J12', 'J11'].map(code => ({ code, fixedAt: -1 }));
night.F.nocam = true;
session.clock = '4:22 AM';
const route = { room: 'office', code: 'J6', next: 'Sculpture court', turn: 'Ahead', door: 'D20', bearing: 0 };
const a = check('A', 1, { ...route, ...detour }), b = check('A', 2, route);
assert.deepEqual(a.directions, b.directions);
assert.equal(a.coverCue, undefined);
assert.deepEqual([desk.words().room, desk.words().alarm, desk.words().outage], ['Armour hall', 'Motion sensor', 'offline']);
assert.equal(desk.words().door, 'D20');
assert.deepEqual(b.guide, a.guide);
assert.equal(b.guide.lower, 'A: Close');
assert.deepEqual(strip.lines.slice(6), ['Route: Motion sensor (Armour hall)', 'Tap (Restrooms)', 'Cameras (Security office)']);
assert.deepEqual(b.jobs.map(j => j.row), [2, 3, 4]);
assert(outage.lines.includes(route.next) && outage.lines.includes('Hold each key: 1, 5, 9, Enter'));
for (const [prog, action] of [[1.5, 'Hold each key: 5, 9, Enter'], [2, 'Hold each key: 9, Enter'], [3, 'Hold Enter until green']]) {
  Object.assign(night.jobs[0], { prog, secs: 4 });
  assert.equal(check('A', 2, route).guide.action, action);
  assert.equal(outage.lines.at(-1), action);
}
night.jobs[0].prog = 0;
// A hunter on a distant feed is not a warning. Use only the guard's
// music, sting and heartbeat, even with three faults and no picture.
const guard = { phase: 'free', tablet: true, torch: false, pace: 'walk' };
const warning = makeTabletWarning();
const pauseTablet = (tabletWords, body, sounds = warning) =>
  pausedWarning({ tablet: true, tabletWords }, null, sounds, body);
function listen(sounds) {
  warning.hear(sounds);
  return warning.read(guard, 'Tab');
}
const music = (...ids) => ({what:'music', near:ids.map(who => ({who}))});
const sting = who => ({what:'sting', who});
const pulse = {what:'heartbeat', hunted:true};
assert.equal(warning.clearAim(guard), false);
assert.equal(listen([{what:'creature', who:'statue', mode:'chase'}]), null);
assert.equal(warning.clearAim(guard), false);
const stop = listen([music('listener')]);
assert.equal(stop, 'Listener: stop');
assert.equal(warning.clearAim(guard), false);
const warned = check('A', 2, route, stop, null, warning.panel(guard, 'A').escape);
assert.deepEqual(pauseTablet(warned, guard), { objective: 'Danger', action: stop, desktop: stop });
assert.equal(pauseTablet(b, guard), null); // the warning never reached this picture
assert(!warned.guide);
assert.deepEqual(warned.jobs, b.jobs);
assert.deepEqual(warned.directions, ['You: Security office', '0 of 3 fixed']);
assert.deepEqual(strip.lines.slice(6), ['Motion sensor (Armour hall)', 'Tap (Restrooms)', 'Cameras (Security office)', ...warned.controls]);
// Keep the warning on the guard's tablet even if the selected camera
// is elsewhere. Do not reveal a bearing to a hunter or to an alarm.
for (const key of ['X', 'A', 'Tab']) {
  const still = { ...guard, pace: 'still' };
  const panel = warning.panel(still, key);
  assert.equal(panel.warning, 'Danger · Hold still');
  for (const cam of [1, 9]) {
    const reading = check(key, cam, route, panel.warning, null, panel.escape);
    assert.deepEqual(outage.lines, ['The camera server is down.', 'Danger', 'Hold still']);
    assert.deepEqual(reading.jobs, b.jobs);
    assert.deepEqual(pauseTablet(reading, still), { objective: 'Danger', action: 'Hold still', desktop: 'Hold still' });
  }
}
assert.equal(listen([music('listener'), pulse]), null);
assert.equal(warning.clearAim(guard), true);
const flee = listen([sting('listener'), pulse]);
assert.equal(flee, 'Listener: hold Z + S');
assert.equal(warning.clearAim(guard), true);
assert.equal(warning.statueChasing, false);
assert.equal(listen([pulse]), flee);
assert.equal(listen([music('listener'), pulse]), flee);
// A chase starts before the music. Re-read the controls and actual pace
// as the guard releases the stick, backs up, or switches to keyboard.
for (const [key, pace, line] of [
  ['X', 'run', 'center stick'], ['A', 'walk', 'center stick'],
  ['X', 'still', 'half tilt back'], ['X', 'sneak', 'keep sneaking'],
  ['Tab', 'run', 'release Shift'], ['Tab', 'still', 'hold Z + S'],
  ['Tab', 'sneak', 'keep sneaking'],
]) {
  const message = warning.read({ ...guard, pace }, key);
  assert.equal(message, 'Listener: ' + line);
  const change = check(key, 3, route, message);
  const desktop = pace === 'run' ? 'release Shift' : pace === 'sneak' ? 'keep sneaking' : 'hold Z + S';
  assert.deepEqual(pauseTablet(change, { ...guard, pace }),
    { objective: '', action: message, desktop: 'Listener: ' + desktop });
  assert.deepEqual(change.directions.slice(1), b.directions.slice(1));
  assert.deepEqual(change.jobs, b.jobs);
}
assert.equal(listen([music('listener', 'lamp'), pulse]), null);
assert.equal(listen([pulse]), null);
assert.equal(listen([music('statue'), pulse, sting('lamp')]), null);
assert.equal(listen([sting('lamp'), sting('statue'), pulse]), null);
assert.equal(warning.clearAim(guard), true);
assert.equal(warning.statueChasing, false);
assert.equal(warning.read({ ...guard, phase: 'hidden' }, 'X'), 'Danger · Stay hidden');
// One sound update. Raising the tablet or turning the beam on and off
// must update the advice immediately, even behind a closed door.
warning.hear([music('lamp')]);
assert.equal(warning.clearAim(guard), false);
for (const [key, beam] of [['Tab', 'F'], ['X', 'Right trigger'], ['A', 'Left trigger']]) {
  for (const phase of ['free', 'hidden']) {
    const player = { ...guard, phase, torch: true };
    const both = warning.read(player, key);
    assert.equal(both, beam + ': beam off · ' + key + ': close');
    const first = check(key, 1, route, both);
    assert.deepEqual(pauseTablet(first, player), { objective: '', action: both, desktop: 'F: beam off · Tab: close' });
    player.torch = false;
    const glow = warning.read(player, key);
    assert.equal(glow, 'Tablet glow · ' + key + ' to close');
    const second = check(key, 9, route, glow);
    assert.deepEqual(pauseTablet(second, player), { objective: '', action: glow, desktop: 'Tablet glow · Tab to close' });
    assert.deepEqual(first.guide, second.guide);
    assert.deepEqual(second.jobs, b.jobs);
    assert.deepEqual(second.directions.slice(1), b.directions.slice(1));
    player.tablet = false;
    assert.equal(warning.read(player, key), null);
    player.tablet = player.torch = true;
    assert.equal(warning.read(player, key), both);
  }
}
for (const phase of ['entering', 'exiting']) assert.equal(warning.read({ ...guard, phase }, 'X'), null);
const inside = { ...guard, phase: 'hidden' };
warning.hear([sting('lamp'), pulse]);
assert.equal(warning.read(inside, 'A'), 'Tablet glow · A to close');
warning.hear([pulse]);
assert.equal(warning.read(inside, 'A'), 'Tablet glow · A to close');
for (const sounds of [[music('lamp', 'statue'), pulse], [music('statue')], [music('listener')]]) {
  warning.hear(sounds);
  assert.equal(warning.read(inside, 'A'), 'Danger · Stay hidden');
}
for (const sounds of [[pulse], [sting('listener'), pulse]]) {
  warning.hear(sounds);
  assert.equal(warning.read(inside, 'A'), 'Danger · Stay hidden');
}
warning.hear([{ what: 'heartbeat', hiding: true, hunted: false }]);
assert.deepEqual(warning.panel(inside, 'X'), { warning: null });
// The outage card and the live strip each need the same instruction,
// never two warnings, a repair bearing or a missing tablet button.
for (const nocam of [false, true]) {
  night.F.nocam = nocam;
  warning.hear([music('lamp')], 'Spotted · Get out');
  for (const key of ['Tab', 'X', 'A']) {
    const panel = warning.panel(inside, key);
    const found = check(key, 8, route, panel.warning, null, panel.escape);
    assert.equal(found.warning, key === 'Tab' ? 'Spotted · E to get out' : 'Spotted · Get out');
    assert.equal(found.jobs.length, 3);
    assert.deepEqual(pauseTablet(found, inside), { objective: 'Spotted', exit: true });
    if (nocam) assert.deepEqual(outage.lines, ['The camera server is down.', ...panel.warning.split(' · ')]);
    const leaving = { ...inside, exitQueued: true };
    const queued = warning.panel(leaving, key);
    const accepted = check(key, 8, route, queued.warning, null, queued.escape);
    assert.equal(accepted.warning, 'Spotted · Getting out');
    assert.deepEqual(pauseTablet(accepted, leaving), { objective: 'Spotted', action: 'Getting out', desktop: 'Getting out' });
    assert.equal(accepted.jobs.length, 3);
    if (nocam) assert.deepEqual(outage.lines, ['The camera server is down.', 'Spotted', 'Getting out']);
  }
  warning.hear([music('listener')]);
  for (const key of ['Tab', 'X', 'A']) {
    const leaving = { ...inside, exitQueued: true };
    const queued = warning.panel(leaving, key);
    const accepted = check(key, 8, route, queued.warning, null, queued.escape);
    assert.equal(accepted.warning, 'Getting out');
    assert.equal(pauseTablet(accepted, leaving), null);
    assert.equal(warning.read(inside, key), 'Danger · Stay hidden');
  }
}
// All three alarms stay legible when the recorder fails. Keep the
// guard's actual room, even with another camera selected, and pick up
// light changes between two sound updates.
for (const key of ['Tab', 'X', 'A']) {
  for (const sounds of [[music('lamp')], [music('lamp', 'listener')], [pulse]]) {
    warning.hear(sounds);
    for (const torch of [true, false]) {
      const panel = warning.panel({ ...inside, torch }, key);
      const lost = check(key, 8, { ...route, here: 'Great Hall' }, panel.warning, null, panel.escape);
      assert.deepEqual(outage.lines, ['The camera server is down.', ...panel.warning.split(' · ')]);
      assert.equal(lost.jobs.length, 3);
      assert.deepEqual(lost.directions, ['You: Great Hall', '0 of 3 fixed']);
    }
  }
}
assert.equal(listen([music()]), null);
check('A', 2, route);
night.F.nocam = false;
night.jobs[2].fixedAt = 545;
const live = check('A', 2, route);
assert(!live.noPicture && !live.guide && live.fixed === 1);
assert.deepEqual(strip.lines.slice(6), ['Route: Motion sensor (Armour hall)', 'Tap (Restrooms)', route.turn, route.next]);
night.jobs[0].fixedAt = 576;
const tap = check('Tab', 2, { code: 'J12', next: 'Lobby', turn: 'Left', bearing: -Math.PI / 2 });
assert.equal(tap.fixed, 2);
assert.deepEqual(strip.lines.slice(6), ['Tap (Restrooms)', 'Turn left  ·  Lobby']);
const way = { code: 'J12', next: 'Lobby', turn: 'Left', bearing: -Math.PI / 2 };
warning.hear([music('lamp')]);
const glow = warning.panel(inside, 'X');
const hiddenFeed = check('X', 9, way, glow.warning, null, glow.escape);
assert.equal(hiddenFeed.camera, 9);
assert.deepEqual(hiddenFeed.directions, ['Tablet glow · X to close', '2 of 3 fixed']);
assert.deepEqual(strip.angles, []);
assert.deepEqual(strip.lines.slice(5), ['Tap (Restrooms)', 'Y: Next · ' + map.cams[0].name]);
assert.deepEqual(pauseTablet(hiddenFeed, inside), { objective: 'Stay hidden',
  action: 'Tablet glow · X to close', desktop: 'Tablet glow · Tab to close' });
// A clear Lamplighter sting in the room light replaces the turn, not
// the repairs. Pausing offers the keyboard equivalent of the stick click.
{
  const lit = makeTabletWarning(null, null, undefined, b => b.escapeLine);
  const mix = [music('statue', 'lamp'), pulse];
  lit.hear([...mix, sting('lamp')], '', true);
  for (const key of ['X', 'A', 'Tab']) {
    const { warning, escape } = lit.panel(guard, key, way);
    const feed = check(key, 9, way, warning, null, escape);
    assert(!feed.guide && feed.fixed === 2 && strip.lines.includes('Tap (Restrooms)'));
    assert.deepEqual(pauseTablet(feed, guard, lit), { objective: 'The Lamplighter found you',
      action: key === 'Tab' ? 'Hold Shift to run' : 'Run: click tilted left stick', desktop: 'Hold Shift to run' });
    for (const line of ['Restrooms behind you', 'Middle stall on your right', 'Middle stall ahead']) {
      const runner = { ...guard, pace: 'run', escapeLine: line };
      const panel = lit.panel(runner, key, way);
      assert.equal(panel.warning, line);
      const runningFeed = check(key, 9, way, panel.warning, null, panel.escape);
      assert.deepEqual(pauseTablet(runningFeed, runner, lit),
        { objective: 'The Lamplighter found you', action: line, desktop: line });
    }
    lit.hear(mix, '', true);
  }
  lit.hear([pulse], '');
  assert.equal(lit.read(guard, 'Tab'), null);
}
const bronze = listen([music('statue')]);
assert.equal(bronze, 'Statue: use beam or switch');
for (const [key, cam, trigger] of [['Tab',2,'F'], ['X',3,'Right trigger'], ['A',9,'Left trigger']]) {
  warning.hear([music('statue'), pulse, sting('statue')]);
  // Re-aim and hand off to the room without changing the camera.
  for (const [torch, hold, line] of [[false, null, trigger + ': beam on'], [true, 'beam', 'Beam holds the Statue'],
      [true, null, 'Statue: aim again'], [true, 'beam', 'Beam holds the Statue'], [false, 'room', 'Room lights hold it']]) {
    const now = { ...guard, torch, statueHold: hold };
    const p = warning.panel(now, key, way);
    assert.equal(p.warning, line);
    const changed = check(key, cam, way, p.warning, null, p.escape, p.statueHold);
    assert.equal(changed.statueHold ?? null, hold);
    assert.equal(strip.signal, hold ? '#a3dfbc' : '#ffb379');
    assert.deepEqual(pauseTablet(changed, now), { objective: '', action: line, desktop: !hold && !torch ? 'F: beam on' : line });
    assert.equal(changed.camera, cam);
    assert.deepEqual(changed.directions.slice(1), tap.directions.slice(1));
    assert.deepEqual(strip.lines.slice(5), ['Tap (Restrooms)', 'Turn left  ·  Lobby']);
  }
}
// At the Lobby plate the E action takes over the arrow, not the light
// confirmation or the unfinished tap. A dead feed still shows the key.
{
  const target = { ...way, here: 'Lobby', room: 'lobby', light: 'walk', next: 'Switch by Security' };
  const atPlate = { ...guard, torch: true, statueHold: 'beam', focus: { kind: 'switch', o: { room: 'lobby' } } };
  const p = warning.panel(atPlate, 'Tab', target);
  for (const offline of [false, true]) {
    night.F.nocam = offline;
    const frame = check('Tab', 3, target, p.warning, null, p.escape, p.statueHold);
    assert.deepEqual(frame.controls, ['E: Light the Lobby', 'Tab: Close']);
    assert.equal(frame.warning, 'Beam holds the Statue');
    assert.equal(frame.statueHold, 'beam');
    assert.equal(frame.fixed, 2);
    assert(strip.lines.includes('Tap (Restrooms)'));
  }
  night.F.nocam = false;
  // A charge begins with the tablet already up. Check what the camera
  // actually sees, including a window resize before the next body step.
  const { group } = tablet, slab = group.children[0];
  const { width, height, depth } = slab.geometry.parameters;
  const read = (clearAim) => tablet.step({ on: true, cam: 2, session, route: target, clearAim, ...p });
  const project = (x, y, z) => slab.localToWorld(new Vector3(x, y, z)).project(camera);
  for (let i = 0; i < 20; i++) read(warning.clearAim(atPlate));
  for (const aspect of [16 / 9, 4 / 3, 1, 390 / 844, 21 / 9]) {
    camera.aspect = aspect; camera.updateProjectionMatrix();
    const top = tablet.top();
    const corners = [];
    for (const x of [-width / 2, width / 2]) for (const y of [-height / 2, height / 2])
      for (const z of [-depth / 2, depth / 2]) corners.push(project(x, y, z));
    assert(corners.every(p => Math.abs(p.x) < 1 && Math.abs(p.y) < 1));
    assert(corners.every(p => (aspect > 1 ? p.x : p.y) < -0.15));
    assert(Math.abs(top - (1 - Math.max(...corners.map(p => p.y))) * 50) < 1e-6);
    for (const tile of tablet.tiles()) assert.equal(tablet.tileAt(...tile.at), tile.cam);
  }
  // No residual shift or scaling on a hand, or on a normal reading.
  renderer.xr.isPresenting = true;
  group.updateMatrix();
  assert.equal(group.position.x, 0);
  assert(Math.abs(group.position.y + 0.02) < 1e-6);
  assert.equal(group.scale.x, 1);
  renderer.xr.isPresenting = false;
  const holder = new Group();
  holder.add(group);
  group.updateMatrix();
  assert.equal(group.position.x, 0);
  assert.equal(group.scale.x, 1);
  camera.add(group);
  camera.aspect = 16 / 9; camera.updateProjectionMatrix();
  // A second look while still backing up comes from the same side.
  for (let i = 0; i < 20; i++) {
    tablet.step({ on: false });
    if (group.visible) assert(project(width / 2, 0, depth / 2).x < 0);
  }
  assert.equal(tablet.top(), null);
  for (let i = 0; i < 20; i++) {
    read(true);
    assert(project(width / 2, 0, depth / 2).x < 0);
  }
  for (let i = 0; i < 20; i++) read(false);
  group.updateMatrix();
  assert.equal(group.position.x, 0);
  assert.equal(group.scale.x, 1);
  // Changing feeds, overlapping themes and losing a name aren't the
  // end of an attack. Entering cover does give the guard the big view.
  const other = makeTabletWarning();
  function settle(player, cam) {
    const panel = other.panel(player, 'Tab', target);
    assert.equal(other.statueChasing, false);
    assert.equal(panel.escape?.control, undefined);
    assert.equal(panel.statueHold, undefined);
    for (let i = 0; i < 20; i++) tablet.step({ on: true, session, cam, route: target,
      ...panel, clearAim: other.clearAim(player) });
    group.updateMatrix();
    assert.equal(tablet.words().camera, cam + 1);
    assert(!tablet.words().controls.includes('E: Light the Lobby'));
  }
  for (const sounds of [[sting('listener'), pulse], [sting('lamp'), pulse],
    [music('lamp','listener'), pulse], [pulse]]) {
    other.hear(sounds);
    settle(atPlate, 1);
    assert(project(width / 2, -height / 2, depth / 2).x < -0.15);
    settle(atPlate, 8);
    assert(project(width / 2, -height / 2, depth / 2).x < -0.15);
    settle(inside, 8);
    assert.equal(group.position.x, 0);
    assert.equal(group.scale.x, 1);
  }
  // The last straight path in the dock passes the guard's shoulder.
  // A clear aiming dot alone didn't stop the neck swinging behind Camera 9.
  other.hear([sting('lamp'), pulse]);
  settle(atPlate, 8);
  const edge = Math.max(...[-1, 1].flatMap(y => [-1, 1].map(z =>
    project(width / 2, y * height / 2, z * depth / 2).x)));
  const cast = buildCreatures(map, rules), lamp = cast.rigs[1];
  const lens = camera.clone(false), eye = [8.09, rules.hand.eye, 3.105];
  lens.position.fromArray(eye);
  cast.face(1, 1, 0);
  const approach = n => [{ awake: false, x: 0, z: 0, vx: 0, vz: 0 },
    { awake: true, mode: 'chase', x: 6.24 + .0465 * n, z: 3.55 - .0015 * n, vx: 2.79, vz: -.09 }];
  for (let n = 0; n <= 19; n++) {
    cast.step(approach(n + 1), null, eye);
    if (n !== 13 && n !== 19) continue;
    cast.place(approach(n));
    lens.rotation.set(...(n === 13 ? [-.099, 1.84] : [-.15, 2]), 0, 'YXZ');
    lens.updateMatrixWorld();
    const eyes = [-1, 1].map(s => lamp.head.localToWorld(new Vector3(.059 * s, .081 + .0025 * s, -.11)));
    const mouth = lamp.maw.localToWorld(new Vector3(0, -.115, -.119));
    for (const point of [...eyes, mouth]) {
      const { x, y, z } = point.project(lens);
      assert(x > edge && x < 1 && Math.abs(y) < 1 && Math.abs(z) < 1, 'Lamplighter lost behind tablet or out of frame');
    }
  }
  other.hear([music('lamp'), {what:'heartbeat', hunted:false}]);
  settle(atPlate, 0);
  assert.equal(group.position.x, 0);
  assert.equal(group.scale.x, 1);
  console.log('DESKTOP AIM PASS: all three chases, overlapping cues, cover, patrol, nine tiles, landscape, portrait and headset.');
}
assert.equal(listen([pulse]), 'F: beam on');
const retry = makeTabletWarning();
retry.hear([pulse]);
assert.equal(retry.read(guard, 'X'), null); // same seed, new attempt
assert.equal(pauseTablet(check('X', 1, way), guard, retry), null);
assert.equal(listen([]), null);
assert.equal(listen([pulse]), null);
check('A', 9, way);
night.jobs[1].fixedAt = 640;
assert.equal(check('X', 2).fixed, 3);
assert.equal(strip.lines[6], 'All fixed. Survive until 6 AM.');
const afterRepairs = check('X', 2, detour);
assert.deepEqual(strip.lines.slice(6), ['Turn right  ·  Bronze crate', 'All fixed', ...afterRepairs.controls]);
tablet.step({ on: false });
assert.equal(tablet.words(), null);
assert(station.lines.includes('ALL FIXED'));
desk.show(null);
assert.equal(desk.words(), null);
assert.deepEqual(station.lines, []);
night.jobs = [];
session.clock = '12:00 AM';
for (const key of ['X', 'A', 'Tab']) {
  // The light risk is the same after a repair and inside a shut crate.
  // A passing hunter gets the row, then a quiet feed gets its tip back.
  night.jobs = [{ code: 'J5', fixedAt: 48 }];
  const crate = { here: 'Loading dock' };
  warning.hear([]);
  const quiet = check(key, 9, crate);
  assert.equal(quiet.fixed, 1);
  assert.equal(quiet.controls.at(-1), key + ': Close');
  assert.equal(pauseTablet(quiet, inside), null);
  for (const who of ['statue', 'lamp']) {
    warning.hear([music(who)]);
    const panel = warning.panel(inside, key);
    const watch = check(key, 7, crate, panel.warning, null, panel.escape);
    assert(!watch.noPicture && !watch.jobs.length);
    assert.equal(strip.lines[5], 'No alarms');
  }
  warning.hear([]);
  const clear = warning.panel(inside, key);
  assert.equal(clear.warning, null);
  assert.deepEqual(check(key, 9, crate, clear.warning, null, clear.escape).lines, quiet.lines);
}
night.jobs = [];
check('X', 1);
assert.deepEqual(desk.words(), {clock: '12:00 AM', code: null, room: null, alarm: null, key: 'X', fixed: 0, total: 3, outage: null, next: null, door: null});
// The live video has no outage card or alarm to carry a pointer.
// Draw the escape on the strip, keep both camera controls, and use
// the same objective on pause even if there are no outstanding jobs.
for (const key of ['X', 'A', 'Tab']) {
  const van = map.hides.find(h => h.code === 'H2');
  const p = { ...guard, x: 8.95, z: 8.05, pace: 'run' };
  const hear = makeFirstWarning();
  const alarm = makeTabletWarning(hear.escape, (_p, code) => {
    assert.equal(code, 'H2');
    return { bearing: Math.PI / 2, turn: 'Right' };
  });
  const chase = [pulse, sting('listener')];
  assert.equal(hear(chase, p, 55.5, key !== 'Tab', van), null);
  alarm.hear(chase);
  for (const cam of [1, 9]) {
    const { warning, escape } = alarm.panel(p, key);
    const feed = check(key, cam, detour, warning, null, escape);
    assert.equal(feed.coverCue, undefined);
    assert(!feed.noPicture && !feed.guide && !feed.jobs.length);
    assert.deepEqual(strip.angles, [Math.PI / 2]);
    assert.deepEqual(strip.lines.slice(5), ['Turn right  ·  Delivery van', 'No alarms', ...feed.controls]);
    assert.equal(feed.controls[1], key + ': Close');
    assert.deepEqual(pauseTablet(feed, p, alarm), { objective: 'The Listener heard you',
      action: 'Sprint to the van', desktop: 'Sprint to the van' });
  }
  hear([pulse], p, 59.5, key !== 'Tab', van);
  alarm.hear([pulse]);
  assert.deepEqual(alarm.panel(p, key), { warning: null, escape: {} });
  const plain = check(key, 9);
  assert.deepEqual(strip.angles, []);
  assert.equal(pauseTablet(plain, p, alarm), null);
}
night.jobs = [{code: 'J3', fixedAt: -1}];
night.F.haze = true;
session.clock = '12:25 AM';
const first = {room:'office', code:'J3', next:'Lobby', door:'D21', turn:'Behind you', bearing:Math.PI};
assert(check('X', 1, first).noPicture);
assert.deepEqual([desk.words().room, desk.words().alarm, desk.words().outage], ['Workshop', 'Climate alarm', 'haze']);
assert.equal(station.lines.at(-1), 'LOBBY');
// After the bucket rings the guard must stop moving, even when the
// cameras are down and the Workshop compass normally fills the screen.
for (const key of ['X', 'A', 'Tab']) {
  const riser = map.hides.find(h => h.code === 'H10');
  const p = { ...guard, pace: 'still', x: 57.2, z: 11, yaw: 0, steps: 8853, saidUntil: 0 };
  const hear = makeFirstWarning(null, null, { ...riser, ez: riser.ey, z: riser.y });
  const alarm = makeTabletWarning(hear.escape);
  function read(sounds, time, cam) {
    assert.equal(hear(sounds, p, time, key !== 'Tab'), null);
    alarm.hear(sounds);
    const { warning, escape } = alarm.panel(p, key);
    return check(key, cam, first, warning, null, escape);
  }
  const away = read([pulse, sting('listener'), { what: 'knocked', thing: 'N14', x: 57.2, z: 10.6 }], 147.5, 1);
  assert.equal(away.guide.next, 'Away from drip');
  assert.equal(Math.abs(away.guide.angle), Math.PI);
  p.z = 12.1;
  const wait = read([pulse, music('listener')], 149, 2);
  assert(!wait.guide);
  assert.deepEqual(outage.angles, []);
  assert.deepEqual(strip.angles, []);
  assert.deepEqual(outage.lines, ['The cameras see only haze.', 'Danger', 'Hold still']);
  assert.deepEqual(strip.lines.slice(6), ['Climate alarm (Workshop)', ...wait.controls]);
  assert.deepEqual(pauseTablet(wait, p, alarm), { objective: 'Danger',
    action: 'Hold still', desktop: 'Hold still' });
  night.F.haze = false;
  const search = read([music('listener')], 155, 9);
  assert.deepEqual(search.directions, ['Danger · Hold still', '0 of 3 fixed']);
  assert.equal(search.warning, wait.warning);
  assert.deepEqual(strip.angles, []);
  assert(!search.noPicture);
  night.F.haze = true;
  const quiet = read([], 169, 9);
  assert.equal(quiet.guide.next, 'Riser cupboard');
  assert.equal(read([], 179, 9).guide.next, first.next);
}
// Default-night poses, from the Lobby threshold through the trolley to
// the red curtains. A camera change shouldn't steer us back to the job.
for (const key of ['X', 'A', 'Tab']) {
  const arch = map.doors.find(d => d.code === 'D16');
  const player = { ...guard, pace: 'walk', x: 29.547, z: 30.491, yaw: -.698, steps: 4081, saidUntil: 0 };
  const hall = { room: 'hall', here: 'Great Hall', code: 'J3', next: 'Service corridor', door: 'D5', turn: 'Right', bearing: 2.176 };
  const chase = [pulse, sting('listener')], pursuit = [pulse, music('listener')];
  const hear = makeFirstWarning(arch), alarm = makeTabletWarning(hear.escape);
  function read(sounds, time, cam) {
    assert.equal(hear(sounds, player, time, key !== 'Tab'), null);
    alarm.hear(sounds);
    const { warning, escape } = alarm.panel(player, key);
    return check(key, cam, hall, warning, null, escape);
  }
  const turn = read(chase, 68, 1);
  assert.equal(turn.warning, key === 'Tab' ? 'Hold Shift to run' : 'Run: click tilted left stick');
  assert(turn.guide.angle < 0 && turn.guide.next === 'Red carpet');
  assert.deepEqual(outage.lines.slice(0, 2), ['Listener! Left past the arch', key + ': Close']);
  assert.deepEqual(pauseTablet(turn, player, alarm), { objective: 'Listener! Left past the arch',
    action: turn.warning, desktop: 'Hold Shift to run' });
  assert.deepEqual(strip.lines.slice(-2), ['Climate alarm (Workshop)', 'The cameras see only haze.']);
  player.pace = 'run';
  assert.equal(alarm.read(player, key), 'Through the arch, then left');
  // First stride after lowering the feed. The tablet is still animating
  // when the guard needs the next turn, not another sprint instruction.
  const stride = { ...player, tablet: false, x: 29.707, z: 29.768, yaw: 37.5 * Math.PI / 180 };
  const cue = hear.onFoot(stride, () => key);
  assert.match(cue.text, /red carpet/);
  assert.doesNotMatch(cue.text, /click|Shift/);
  tablet.step({ on: false, cam: 0, session });
  assert(tablet.group.visible);
  const shows = (b, advice, hunters = []) => clearForNotice(b, b.yaw, hunters, advice, tablet.group.visible);
  assert(shows(stride, cue));
  assert(!shows({ ...stride, tablet: true }, cue));
  assert(!shows({ ...stride, pace: 'walk' }, cue));
  assert(!shows(stride, { route: true }));
  assert(!shows(stride, cue, [{ awake: true, x: 29, z: 29 }]));
  Object.assign(player, { x: 29.245, z: 29.2, yaw: .901, focus: { kind: 'switch' }, prompt: 'Light on' });
  assert.equal(read([pulse], 68.5, 2).warning, 'Straight ahead: red carpet');
  Object.assign(player, { x: 27.848, z: 28.4, yaw: 0, focus: null, offer: 20, prompt: 'Pick up bottles' });
  const sidestep = read(pursuit, 68.75, 2);
  assert.equal(sidestep.warning, 'Turn left to the red curtains');
  assert.equal(sidestep.guide.angle, -Math.PI / 2);
  assert.equal(sidestep.guide.next, 'Red curtains');
  player.yaw = 1.419;
  assert.equal(read(pursuit, 69, 2).guide.next, 'Red curtains');
  Object.assign(player, { x: 24.52, z: 28.4, yaw: 1.57, offer: -1, prompt: '' });
  const hide = read(pursuit, 69.75, 3);
  assert.equal(hide.warning, 'Hide behind the red curtains');
  assert.deepEqual(hide.directions.slice(1), ['AHEAD', 'Red curtains', '0 of 3 fixed']);
  assert(Math.abs(hide.guide.angle) < 1e-6);
  assert.deepEqual(hide.jobs, turn.jobs);
  assert.equal(outage.lines[0], 'Follow the red carpet');
  assert(!outage.lines.includes(hall.next));
  assert.deepEqual(pauseTablet(hide, player, alarm), { objective: 'Follow the red carpet',
    action: hide.warning, desktop: hide.warning });
  const glance = alarm.panel({ ...player, yaw: -1.57 }, key);
  assert.equal(glance.warning, null);
  assert(!check(key, 3, hall, glance.warning, null, glance.escape).guide);
  assert.deepEqual(outage.angles, []);
  assert.equal(alarm.read({ ...player, tablet: false }, key), null);
  const { warning, escape } = alarm.panel(player, key);
  night.F.haze = false;
  const live = check(key, 4, hall, warning, null, escape);
  assert(!live.noPicture && !live.guide);
  assert.equal(strip.lines.at(-1), 'Straight ahead  ·  Red curtains');
  night.F.haze = true;
  night.jobs.push({ code: 'J6', fixedAt: -1 });
  const two = read(pursuit, 70.25, 4);
  assert.deepEqual(strip.lines.slice(-2), ['Climate alarm (Workshop)', 'Motion sensor (Armour hall)']);
  assert.equal(two.guide.next, 'Red curtains');
  night.jobs.pop();
  const bar = { ...player, x: 21.85, prompt: 'Slide to hide', focus: { kind: 'hide', open: true, o: { code: 'H15' } } };
  const entry = alarm.panel(bar, key);
  const reach = check(key, 1, hall, entry.warning, null, entry.escape);
  assert.equal(reach.warning, key === 'Tab' ? 'Tab: close · E: hide' : key + ': close · Grip and slide');
  assert.equal(alarm.read({ ...bar, holding: 0 }, key), key === 'Tab' ? 'Tab: close · E: hide' : key + ': close · Trigger and slide');
  assert.equal(reach.escapeHeading, 'Red curtains');
  assert.deepEqual(pauseTablet(reach, bar, alarm), { objective: 'Red curtains',
    action: reach.warning, desktop: 'Tab: close · E: hide' });
  const expired = read(pursuit, 72, 1);
  assert(!expired.warning && !expired.guide); // no restart, no reversal
  const resume = read([], 73, 1);
  assert.equal(resume.guide.next, hall.next);
  assert.match(resume.guide.action, /Reset|hold E/);
  assert(!resume.warning && !resume.guide.alert);
  // In the hollow tree the alarm is still live. Don't show the Service
  // corridor arrow on the outage card or on the camera strip until quiet.
  Object.assign(player, { phase: 'hidden', pace: 'still' });
  for (const [cam, sounds] of [[3, pursuit], [4, [music('listener')]]]) {
    const hidden = read(sounds, 77 + cam, cam);
    assert.equal(hidden.warning, 'Danger · Stay hidden');
    assert.deepEqual(hidden.jobs, turn.jobs);
    assert(!hidden.guide && hidden.noPicture);
    assert.deepEqual(strip.angles, []);
    assert.deepEqual(outage.angles, []);
    assert.deepEqual(outage.lines, ['The cameras see only haze.', 'Danger', 'Stay hidden']);
    assert.deepEqual(strip.lines.slice(6), ['Climate alarm (Workshop)', ...hidden.controls]);
    assert.deepEqual(hidden.directions, ['You: Great Hall', '0 of 3 fixed']);
    assert.deepEqual(pauseTablet(hidden, player, alarm), { objective: 'Danger',
      action: 'Stay hidden', desktop: 'Stay hidden' });
  }
  night.F.haze = false;
  const liveWait = read([music('listener')], 82, 4);
  assert(!liveWait.noPicture);
  assert.deepEqual(liveWait.directions, [liveWait.warning, '0 of 3 fixed']);
  night.F.haze = true;
  read([music('listener')], 83, 4);
  const after = read([{what: 'heartbeat', hiding: true, hunted: false}], 90, 4);
  assert(!after.warning && !after.escapeHeading);
  assert.deepEqual(after.guide, resume.guide);
  Object.assign(player, { phase: 'free', pace: 'run' });
  const closed = makeFirstWarning(), ordinary = makeTabletWarning(closed.escape);
  Object.assign(player, { x: 29.547, z: 30.491, yaw: -.698 });
  closed(chase, player, 68, key !== 'Tab');
  ordinary.hear(chase);
  assert.equal(ordinary.read(player, key), key === 'Tab' ? 'Listener: release Shift' : 'Listener: center stick');
  const fresh = makeFirstWarning(arch), mixed = makeTabletWarning(fresh.escape);
  for (const [t, mix] of [[68, chase], [68.25, [pulse, music('listener', 'lamp')]], [68.5, pursuit]]) {
    fresh(mix, player, t, true);
    mixed.hear(mix);
    if (t > 68) assert.equal(mixed.read(player, key), null);
  }
}
// The wall arrow is fixed to the room, not to the view or another room's route.
check('X', 2, first);
const lit = panel.material.map.version;
check('X', 2, {...first, turn:'Ahead', bearing:0});
assert.equal(panel.material.map.version, lit);
check('X', 2, {...first, room:'lobby', next:'Great Hall', door:'D16'});
assert.equal(station.lines.at(-1), 'CAMERAS + ALARMS');
check('X', 2, first);
assert.equal(station.lines.at(-1), 'LOBBY');
// With the clock, room and camera unchanged the control itself may
// change. Check the actual printed line on both sides of the handoff.
const climateEnd = (code, done) => code === 'J3' && done < 3/5 ? 3/5 : 1;
Object.assign(night.jobs[0], { prog: 2.75, secs: 5 });
assert.match(check('X', 2, first, null, climateEnd).guide.action, /^Hold Reset.*Grip dial.*counterclockwise/);
night.jobs[0].prog = 3;
const dial = 'Reset done · Grip dial, turn counterclockwise';
assert.equal(check('X', 2, first, null, climateEnd).guide.action, dial);
assert.equal(strip.lines.at(-1), dial);
night.jobs.push({ code: 'J6', fixedAt: -1 });
for (const key of ['A', 'X', 'Tab']) {
  const w = check(key, 2, first, null, climateEnd);
  assert.equal(w.guide.action, key === 'Tab' ? 'Stand still and hold E to finish' : dial);
  assert.equal(outage.lines.at(-1), w.guide.action);
  assert.deepEqual(strip.lines.slice(6), ['Route: Climate alarm (Workshop)', 'Motion sensor (Armour hall)']);
  assert.equal(desk.words().code, 'J3');
}
night.jobs[0].fixedAt = 310;
night.F.haze = false;
const restored = check('X', 2, route);
assert(!restored.noPicture && !restored.guide);
assert.equal(restored.fixed, 1);
assert.deepEqual(strip.lines.slice(6), ['Motion sensor (Armour hall)', 'Straight ahead  ·  Sculpture court']);
assert.equal(desk.words().code, 'J6');
night.F = {nocam:true};
night.jobs = [{code:'J11', fixedAt:-1}];
check('A', 2, {...first, code:'J11', door:null, next:'Recorder'});
assert.equal(station.lines.at(-1), 'RECORDER');
night.jobs[0].fixedAt = 51;
night.F = {};
check('A', 2, first);
assert.equal(station.lines.at(-1), 'CAMERAS + ALARMS');
console.log('TABLET + DESK + WALL PASS: nine feeds, both VR hands and keyboard, both exits, recorder, outage, haze, hunter warnings, mixed cues, all fixed, retry and idle texture.');

// Run the real holder with the same tablet, including its strip and camera row.
// Measure a fully raised tablet, independent of previous close/open steps.
for (let i = 0; i < 60; i++) tablet.step({ on: true, cam: 0, session, key: 'X' });
// As in dock-throw-replay, load the model manifests the way Vite does.
register('data:text/javascript,' + encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const { makeHands } = await import('../src/xr/hands.js');
const rig = new Group(), body = { state: { holding: -1, phase: 'free' }, makers: [] };
const game = { tablet, body, live: rules, beamHoldingStatue: false };
const hands = makeHands({ rig, game });
// A completed or interrupted warm-up must not leave the tablet in front
// of the museum. Use the actual cover ordering, including the outage card.
{
  const surfaces = () => tablet.group.children.filter(m => m.isMesh)
    .map(m => [m.renderOrder, m.material.transparent, m.material.blending, m.visible]);
  const before = surfaces();
  await hands.prepareCover(group => {
    assert.equal(group, tablet.group);
    assert.deepEqual(surfaces(), before.map(([order, , , visible]) => [997 + (order - 999) / 4, true, NoBlending, visible]));
  });
  assert.deepEqual(surfaces(), before);
  await assert.rejects(hands.prepareCover(async () => { throw Error('interrupted'); }), /interrupted/);
  assert.deepEqual(surfaces(), before);
}
const slab = tablet.group.children[0], { width, height } = slab.geometry.parameters;
function drawHand(grip, q, turn = [0, 0, 0, 1]) {
  const wish = { hands: { left: { grip, turn } }, curl: { left: { index: 0, rest: 0 } } };
  hands.frame(wish, true, { x: 0, y: 0, z: 0, q });
  assert.deepEqual(hands.state.hand, grip);
}
function place(grip, q = new Quaternion(), turn) {
  drawHand(grip, q, turn);
  const inv = q.clone().invert();
  for (const x of [-width / 2, width / 2]) for (const y of [-height / 2, height / 2]) {
    const p = slab.localToWorld(new Vector3(x, y, 0)).applyQuaternion(inv);
    assert(p.z < 0 && Math.max(Math.abs(p.x) + XR.tablet.eyes / 2, Math.abs(p.y)) / -p.z <= Math.tan(XR.tablet.inside * Math.PI / 180));
  }
  return tablet.group.getWorldPosition(new Vector3()).applyQuaternion(inv);
}
const light = XR.hands.light;
for (const side of [-1, 1]) {
  XR.hands.light = side < 0 ? 'right' : 'left';
  // A relaxed hand during a downward glance in the corridor. The top edge
  // should be below the search, not just below the horizon.
  const down = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -0.45);
  const grip = new Vector3(side * 0.104, -0.264, -0.336).applyQuaternion(down).toArray();
  const carry = place(grip, down);
  assert(carry.x * side > width / 2);
  for (const x of [-width / 2, width / 2]) {
    const top = slab.localToWorld(new Vector3(x, height / 2, 0)).applyQuaternion(down.clone().invert());
    assert(top.y / -top.z < -0.22);
  }
  for (const turn of [[0, 0, 0, 1], [0, 0, Math.sin(0.44), Math.cos(0.44)]]) {
    const held = [side * 0.05, -0.276, -0.37];
    assert(place(held, undefined, turn).distanceTo(new Vector3(...held).add(new Vector3(0, XR.tablet.up, 0))) < 1e-5);
    assert.equal(hands.state.tabletDrawnIn, 0);
  }
  body.state.phase = 'hidden';
  assert(place(grip, down).y > 0); // clear the inside handle
  body.state.phase = 'free';
  assert(place(grip, down).distanceTo(carry) < 1e-5);

  // Reach across the body to the case key. The tablet is still drawn
  // four ticks after dismissal, when a fresh squeeze can take the key.
  const look = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -33 * Math.PI / 180);
  const inv = look.clone().invert(), reach = [-side * .156, -.37, -.71];
  const key = new Vector3(-side * .076, -.37, -.68).applyQuaternion(inv);
  const open = place(reach, look);
  body.state.focus = { kind: 'job', o: { code: 'J7', wx: reach[0], wz: reach[2] } };
  body.state.tablet = true;
  assert(place(reach, look).distanceTo(open) < 1e-5);
  body.state.tablet = false;
  for (let i = 0; i < 4; i++) tablet.step({ on: false, cam: 0, session });
  drawHand(reach, look);
  const tucked = slab.getWorldPosition(new Vector3()).applyQuaternion(inv);
  assert(tablet.group.visible && side * (tucked.x - open.x) > width && tucked.y < open.y);
  for (const eye of [-XR.tablet.eyes / 2, XR.tablet.eyes / 2]) {
    const corners = [];
    for (const x of [-width / 2, width / 2]) for (const y of [-height / 2, height / 2])
      for (const z of [-.004, .004]) corners.push(slab.localToWorld(new Vector3(x, y, z)).applyQuaternion(inv));
    const across = p => side * (p.x - eye) / -p.z, up = p => p.y / -p.z;
    assert(corners.every(p => p.z < 0));
    assert(Math.min(...corners.map(across)) > across(key) + .05 ||
      Math.max(...corners.map(up)) < up(key) - .05, 'tablet covers the key on a fresh grip');
  }
  drawHand(reach, look);
  assert(slab.getWorldPosition(new Vector3()).applyQuaternion(inv).equals(tucked), 'redraw advanced the tuck');
  body.state.tablet = true;
  for (let i = 0; i < 60; i++) tablet.step({ on: true, cam: 0, session, key: 'X' });
  assert(place(reach, look).distanceTo(open) < 1e-5);
  body.state.focus = null;
}
XR.hands.light = light;
console.log('TABLET CARRY PASS: both sides, raised and rolled grip, cover, case key clearance in both eyes, redraw and return.');

// Feed two physical gamepads through the real hand swap. A fresh stop
// belongs to the flashlight, while entering reach belongs to the other hand.
const enabled = XR.buzz.on;
for (const hand of ['right', 'left']) {
  XR.hands.light = hand;
  const pulses = [], input = makeInput();
  const sources = ['left', 'right'].map(handedness => ({
    handedness, targetRaySpace: { transform: { position: new Vector3(), orientation: new Quaternion() } },
    gamepad: { axes: [0, 0, 0, 0], buttons: Array(6).fill({ value: 0, pressed: false }),
      hapticActuators: [{ pulse(strength, time) {
        pulses.push([handedness, strength, time]);
        return Promise.resolve(true);
      } }] },
  }));
  function draw(beam, tracked = true) {
    game.beamHoldingStatue = beam;
    const wish = input.read({ inputSources: sources }, {
      getPose: target => !tracked && target === sources.find(s => s.handedness === hand).targetRaySpace ? null : target,
    }, {}, 1 / 90);
    hands.frame(wish, true);
  }
  draw(false);
  draw(true); draw(true);
  draw(false); draw(true); draw(true);
  draw(false); draw(true, false); draw(true);
  XR.buzz.on = false;
  draw(false); draw(true);
  XR.buzz.on = true;
  draw(true); draw(false);
  body.state.focus = { kind: 'switch', i: 0, o: { x: 0, z: 0 } };
  draw(false); draw(false);
  body.state.focus = null;
  draw(false);
  const pulse = side => [side, XR.buzz.strength, XR.buzz.time];
  assert.deepEqual(pulses, [pulse(hand), pulse(hand), pulse(hand === 'left' ? 'right' : 'left')]);
}
XR.hands.light = light;
XR.buzz.on = enabled;
await Promise.resolve();
assert.deepEqual(hands.state.buzz.beam, { asked: 4, given: 4, none: 0, refused: 0 });
console.log('PULSE PASS: both flashlight hands, steady hold, second hit, tracking, opt-out and separate reach.');
