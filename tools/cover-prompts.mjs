// node tools/cover-prompts.mjs — check the words against the actual VR
// handle state without drawing a scene or changing the night.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Scene } from 'three';
import { engine } from './lib/dock-throw-replay.mjs';
import { mount } from './lib/tree-xr-armour.mjs';
import { map, rules, nav, world, sim, blank } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { BODY_DT, BODY_PER_RULE } from '../src/core/time.js';
import { makeDirections, makeRouteReminder, makeFirstWarning, makeTabletWarning,
  dispatch, DISPATCH_BREAK, turnText, coverWait, coverGoal, coverStatus, coverDeparture, clearForNotice, pausedWarning } from '../src/game/directions.js';
import { pauseInfo } from '../src/game/pause.js';
import { atEdgeOf, byHandOf, wordsOf, closedCover, coverPrompt, WORDS } from '../src/game/input.js';
import { sameNotice, leftOut } from '../src/game/screens.js';
import { makeSource, makeInput } from '../src/xr/input.js';
import { XR } from '../src/xr/numbers.js';

const { api } = await engine();
const { makeWay, makeFix } = api;
const free = new Uint8Array(readFileSync('data/free.u8'));
const body = makeBody({ nav, map, rules, sight: world.sight, free });
const way = makeWay({ game: { body, live: rules }, scene: new Scene(), lookOut: () => 0 });
const source = makeSource({ input: makeInput(), way }), edge = atEdgeOf(source);
const sentry = body.hides.find(h => h.code === 'H11'), curtain = body.hides.find(h => h.code === 'H19');
const tree = body.hides.find(h => h.code === 'H15');
const keeper = body.hides.find(h => h.code === 'H16');
const confessional = body.hides.find(h => h.code === 'H20');
const wardrobe = body.hides.find(h => h.code === 'H3');
const sheets = body.hides.find(h => h.code === 'H4');
const tent = body.hides.find(h => h.code === 'H12');
const lid = body.hides.find(h => h.code === 'H17');
const shrine = body.hides.find(h => h.code === 'H18');
const antiquities = h => h === lid || h === shrine;
const rail = body.hides.find(h => h.code === 'H21');
const boiler = body.hides.find(h => h.code === 'H7');
const scaffold = body.hides.find(h => h.code === 'H13');
const booth = body.hides.find(h => h.code === 'H5');
const slides = [sheets, boiler, scaffold, tree, rail, booth];
const van = body.hides.find(h => h.code === 'H2');
const trolley = body.hides.find(h => h.code === 'H9');
const stall = body.hides.find(h => h.code === 'H23');
const locker = body.hides.find(h => h.code === 'H6');
const officeLocker = body.hides.find(h => h.code === 'H22');
const freight = body.hides.filter(h => ['H1', 'H8', 'H10', 'H14'].includes(h.code));
const caseAlarm = 'Repair: Shut and lock the case in Antiquities';
const dawnClock = '5:59 AM · Survive until 6 AM';
const boarded = sim.openNight(structuredClone(rules), null, 9, { tell: true, wish: false });
const hung = sim.openNight(structuredClone(rules), null, 19, { tell: true, wish: false });
const wired = sim.openNight(structuredClone(rules), null, 7, { tell: true, wish: false });
const night = sim.openNight(structuredClone(rules), null, 1912, { tell: true, wish: false });
const figuresNight = sim.openNight(structuredClone(rules), null, 1180, { tell: true, wish: false });
// Use the same moving key faces, handset and tap lever the browser loads.
const scene = new Scene(), finished = map.rooms.map(r => r.id);
const own = ownThings(JSON.parse(readFileSync('data/rooms.json')), finished, map, rules.stage.switchAt);
scene.add(await mount(api, ['tap_handle', 'phone_handset']));
const things = api.buildThings({ body, map, nav, rules, own, finished });
scene.add(things.group);

// A keyboard hold spans the change of part. The case is the second
// alarm in this shift, not the seventh row of the museum job list.
for (const words of [WORDS.keys, WORDS['keys, drag']]) {
  const job = body.jobs.find(j => j.code === 'J7');
  const work = { ...job, idx: 1, brokeAt: 10, prog: 0, fixedAt: -1 };
  const n = { ...boarded, t: 32, jobs: [{ code: 'J5', idx: 0, fixedAt: 5 }, work] };
  body.start();
  body.words(words);
  assert(body.put(job.x, job.z, job.wx, job.wz));
  for (const [prog, use, task] of [[0, false, 'Shut and lock the case'], [1.25, true, 'Shut and lock the case'],
    [1.5, true, 'Turn the case key'], [1.5, false, 'Turn the case key'], [1.75, true, 'Turn the case key']]) {
    work.prog = prog;
    body.step({ ...blank, keep: true, use }, n);
    assert.equal(body.state.prompt, (use ? words.keep : words.hold) + ': ' + task + ' (' + (3 - prog).toFixed(1) + ' s)');
    assert.equal(body.human().fix, use ? 1 : -1);
  }
}

// A player who reads the instruction, moves the left stick or flicks
// the right stick once, then reads again. No bearings or coordinates.
function steer(walk, degrees) {
  let prior = 0;
  return word => {
    const side = word.endsWith('left') || word.startsWith('Step left ') ? -1 : 1;
    if (/^Turn (back )?(left|right|around)$/.test(word)) {
      assert.notEqual(prior, -side, 'opposite snap without walking: ' + word);
      walk(1, { turn: [-side * degrees * Math.PI / 180, 0] });
      walk(11);
      prior = side;
      return;
    }
    prior = 0;
    assert.match(word, /^(Straight ahead|Straight to the sheet|Straight up the aisle|Walk forward(, then left)?|Step right of the armour|Step left to the stripe|Pass right of the table|Left before Storage|Through Service, then right|(Step|Forward) (left|right))$/);
    const move = word.startsWith('Step') ? [side, 0] : word.startsWith('Forward') ? [side, 1] : [0, 1];
    walk(12, { move });
  };
}
// The destination may already be in the alarm heading. Read the
// visible action, not the route object, even on that last approach.
function readTurn(text, room, targets) {
  const lines = text.split(DISPATCH_BREAK), line = lines.at(-1);
  // Walk along the stripe to the bend; wait for an actual turn
  // command before snapping. A preview isn't a second stick input.
  if (targets.includes('Service corridor')) {
    if (['Past rack, then left', 'Follow the stripe left', 'Between racks, then right',
      'Service door ahead on the left'].includes(line)) return 'Straight ahead';
    if (line === 'Forward right past rack, then left') return 'Forward right';
  }
  if (targets.includes('Reset keypad')) {
    if (['Ahead, then right at the knight', 'To the gap, then left', 'Past the cannon, then right', 'Follow stripe to keypad'].includes(line))
      return 'Straight ahead';
    if (line === 'Step right at the knight') return 'Step right';
    if (line === 'Turn left at the gap') return 'Turn left';
    if (line === 'Turn right to the keypad') return 'Turn right';
  }
  if (targets.includes('Great Hall')) {
    if (['Past the swords, then right', 'Past the knight, then left'].includes(line)) return 'Straight ahead';
    if (line === 'Turn right past the swords') return 'Turn right';
    if (line === 'Turn left to Great Hall') return 'Turn left';
  }
  if (line.includes(': ')) {
    const [turn, next] = line.split(': ');
    assert(targets.includes(next), text);
    return turnText(turn);
  }
  assert.equal(lines.length, 2, text);
  assert(lines[0].endsWith(' in ' + room), text);
  return /^Door ahead on the (left|right)$/.test(line) ? 'Straight ahead' : line;
}
function followWorkshop(W, key, degrees, fromTree = false, shift = night) {
  const job = body.jobs.find(j => j.code === 'J3');
  const n = { ...shift, P: { ...shift.P }, R: sim.R, jobs: [{ ...job, idx: 0, brokeAt: 50.25, prog: 0, fixedAt: -1 }], t: fromTree ? 91 : 61 };
  const session = { night: n, body, cfg: rules, roomName: j => map.rooms.find(r => r.id === j.room).name };
  const game = { body, things: {}, live: rules, session };
  const fix = makeFix({ game, scene: new Scene() });
  const sticks = makeSource({ input: makeInput(), fix, way });
  const directions = makeDirections(nav, sim, body);
  const b = body.state, rooms = new Set(), seen = new Set();
  const route = () => directions(b, n, sticks.snapDegrees());
  const remember = makeRouteReminder();
  let reminder;
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      const sneak = fromTree || (shift === hung && n.jobs[0].fixedAt >= 0);
      body.step({ ...blank, flashlight: false, pace: sneak ? 'sneak' : 'walk', ...input }, n);
      n.t += BODY_DT;
      reminder = remember(b, n, route());
    }
  };
  XR.turn.mode = 'snap';
  XR.turn.snap = degrees;
  assert.equal(sticks.snapDegrees(), degrees);
  body.start();
  body.words(W, byHandOf(sticks), edge);
  way.hide();
  fix.frame({ presenting: true, dt: BODY_DT, at: [job.x, job.z] });
  if (fromTree) {
    // Start inside, looking out into the aisle. The body's exit puts
    // us back on the floor. No waypoints or bearings after that.
    n.P.hidden = tree.i;
    walk(1, { turn: [-Math.PI / 2 - b.yaw, 0] });
    n.P.hidden = -1;
  }
  walk(1);
  const move = steer(walk, degrees);
  for (let i = 0; i < 240; i++) {
    const d = route();
    rooms.add(d.room);
    if (b.prompt.startsWith('Press Reset')) break;
    let word;
    if (b.prompt.endsWith(' to Reset')) {
      word = b.prompt === 'Move closer to Reset' ? 'Straight ahead' : b.prompt.replace(' to Reset', '');
    } else if (fromTree) {
      const shown = dispatch(session, b, d, key, reminder);
      assert(shown?.route, `Missing turn at ${n.t.toFixed(2)} in ${d.here}: ${b.prompt || 'blank'} (${degrees}°)`);
      word = readTurn(shown.text, 'Workshop', ['Service corridor', 'Workshop', 'Climate panel']);
      seen.add(shown.text.includes(DISPATCH_BREAK) ? 'alarm' : 'turn only');
    } else word = turnText(d.turn);
    seen.add(word);
    move(word);
  }
  assert.deepEqual([...rooms], fromTree ? ['hall', 'corridor', 'workshop'] : ['office', 'lobby', 'hall', 'corridor', 'workshop']);
  if (fromTree) assert(seen.has('alarm') && seen.has('turn only'));
  else assert(seen.has('Forward left') && seen.has('Forward right'));
  assert.match(b.prompt, /^Press Reset with your (left|right) index finger/);
  assert.equal(b.focus.o, job);
  if (fromTree) {
    XR.turn.mode = 'smooth';
    return;
  }
  // This is a word-only walk. The dial test covers working the panel.
  n.jobs[0].fixedAt = n.t;
  n.t += 1.25;
  walk(1);
  const cue = () => dispatch({ night: n, cfg: rules }, b, route(), key);
  if (shift === hung) {
    assert(!n.hideOpen[booth.i] && n.hideOpen[trolley.i]);
    const turns = [];
    for (let i = 0; i < 130 && b.prompt !== W.grab + ': squeeze to hide'; i++) {
      const [name, word] = (cue()?.text ?? '').split(DISPATCH_BREAK);
      assert.equal(name, 'Cover: Striped trolley', [degrees, b.x, b.z, b.prompt, turns.slice(-6)].join(' '));
      turns.push(word);
      move(word);
    }
    const preview = turns.indexOf('Through Service, then right');
    assert(turns.indexOf('Step right') >= 0 && turns.indexOf('Step right') < preview);
    assert(turns.indexOf('Turn right', preview) > preview);
    assert.equal(b.focus?.o, trolley);
    assert.equal(b.prompt, W.grab + ': squeeze to hide');
    assert.equal(cue(), null);
    XR.turn.mode = 'smooth';
    return;
  }
  let approaching = false;
  const landmarks = new Set();
  for (let i = 0; !b.prompt && i < 70; i++) {
    const [name, word] = (cue()?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Spray booth');
    if (word === 'Pass right of the table' || word === 'Left before Storage') landmarks.add(word);
    if (b.focus?.o === booth) approaching = true;
    move(word);
  }
  assert.deepEqual([...landmarks], ['Pass right of the table', 'Left before Storage']);
  assert(approaching, 'keep guiding between floor focus and the hanging slide');
  assert.equal(b.focus?.o, booth);
  assert.equal(b.prompt, W.grab + ': slide ' + (key === 'X' ? 'left' : 'right') + ' to hide (Spray booth)');
  const [x,,z] = way.edgeOf(booth, 'in').rest;
  assert(Math.hypot(b.x - x, b.z - z) <= XR.way.pullPrompt, 'asked for the slide too soon');
  assert.equal(cue(), null);
  XR.turn.mode = 'smooth';
  assert.equal(sticks.snapDegrees(), 0);
}
// Start just outside the booth or sentry box, facing out of the door,
// or at the climate panel after staying to check the restored cameras.
// Use tablet directions until we see local instructions. The actual
// position of the mounted controls only checks the result of the walk.
function followAlarm(W, key, degrees, code, fromPanel = false) {
  const pad = code === 'J6', phone = code === 'J2', exit = pad ? booth : sentry;
  const job = body.jobs.find(j => j.code === code);
  const fault = { ...job, idx: 0, brokeAt: 10, prog: 0, fixedAt: -1 };
  const n = { ...night, R: sim.R, jobs: [fault], t: 32 };
  const session = { night: n, cfg: rules, R: sim.R, work: j => j.prog, body,
    roomName: j => map.rooms.find(r => r.id === j.room).name };
  const fix = makeFix({ game: { body, things, live: rules, session }, scene });
  const sticks = makeSource({ input: makeInput(), fix, way });
  const directions = makeDirections(nav, sim, body), b = body.state;
  const route = () => directions(b, n, sticks.snapDegrees());
  const remind = makeRouteReminder(), listen = makeFirstWarning();
  const tablet = makeTabletWarning(listen.escape, directions.toCover);
  let reminder;
  const walk = (steps, input = {}) => {
    const start = n.t;
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, pace: fromPanel && fault.fixedAt < 0 ? 'sneak' : 'walk', ...input }, n);
      n.t = start + (i + 1) * BODY_DT;
      reminder = remind(b, n, route());
    }
  };
  XR.turn.mode = 'snap';
  XR.turn.snap = degrees;
  body.start();
  body.words(W, byHandOf(sticks), edge);
  way.hide();
  if (phone) {
    // Coming up the aisle from Workshop, the alarm marker is already
    // in focus, but the grip is off to the left and over a metre away.
    assert(body.put(42.899, 3.188, 42.866, 2.188));
  } else if (fromPanel) {
    const panel = body.jobs.find(j => j.code === 'J3');
    assert(body.put(panel.x, panel.z, panel.wx, panel.wz));
  } else assert(body.put(exit.ex, exit.ez, exit.ex, 2 * exit.ez - exit.z));
  things.show(session, n.t, 0, [], n.t);
  fix.frame({ presenting: true, dt: BODY_DT, at: [job.x, job.z] });
  const control = fix.state().pieces[code], first = control.parts[0];
  assert(control.real);
  const move = steer(walk, degrees), rooms = new Set();
  const distance = ([x,,z]) => Math.hypot(x - b.x, z - b.z);
  const hand = key === 'X' ? 'left' : 'right';
  let checkedContact = false;
  const pause = (d, headset = true) => pauseInfo(session, { night: 1, route: d }, null, sticks, headset);
  // The alarm rang while the guard was still inside. As in live play,
  // the first step back on the floor should bring up a fresh turn.
  if (!fromPanel) remind({ ...b, phase: 'hidden' }, n, route());
  walk(1);
  if (phone) assert.equal(b.prompt, 'Turn left to the handset');
  if (fromPanel) {
    const music = [{ what: 'music', near: [{ who: 'listener' }] }];
    walk(1, { tablet: true });
    listen(music, b, n.t, true);
    tablet.hear(music);
    assert.equal(tablet.panel(b, key).warning, 'Danger · Hold still');
    walk(1, { tablet: false });
    walk(6 * 60);
    assert.match(listen(music, b, n.t, true).text, /Hold still/);
    assert.equal(dispatch(session, b, route(), key, reminder), null);
    walk(BODY_PER_RULE);
    assert.match(listen([], b, n.t, true).text, /Hold still/);
    walk(BODY_PER_RULE);
    const calm = listen([], b, n.t, true);
    assert.deepEqual(calm, { resume: true });
    reminder = remind(b, n, route(), calm?.resume);
  }
  for (let i = 0; i < 360; i++) {
    const d = route();
    rooms.add(d.room);
    const guide = pause(d);
    assert.equal(guide.room, d.here);
    assert.equal(guide.cover, null);
    assert.equal(guide.keyAction, undefined);
    if (b.focus?.o !== job) {
      const turn = d.bend?.cue ?? turnText(d.turn) + ': ' + d.next;
      assert.equal(guide.handAction, turn);
      assert.equal(pause(d, false).keyAction, turn);
      if (fromPanel || !pad || d.bend) {
        const shown = dispatch(session, b, d, key, reminder);
        assert(shown?.route, `Missing turn in ${d.here}: ${b.prompt || 'blank'} at ${b.x.toFixed(2)}, ${b.z.toFixed(2)} (${degrees}°)`);
        move(readTurn(shown.text, session.roomName(job), pad ? ['Service corridor', 'Armour hall', 'Reset keypad']
          : ['Great Hall', 'Lobby', 'Restrooms', 'Tap handle']));
      } else move(turnText(d.turn));
      continue;
    }
    const match = /^(Move closer|Turn left|Turn right|Step left|Step right) to the (keypad|tap|handset)$/.exec(b.prompt);
    if (!match) break;
    assert.equal(match[2], pad ? 'keypad' : phone ? 'handset' : 'tap');
    assert.equal(guide.handAction, b.prompt, 'step into reach before asking for a hand action');
    if (phone) assert.equal(pause(d, false).keyAction, 'Stand still and hold E to repair.');
    if (!checkedContact && match[1] === 'Move closer') {
      const cue = () => fix.approach(code, fix.handPart(code, 0));
      assert.equal(cue(), 'closer');
      if (pad) {
        // Even when the farthest key is beyond the approach threshold,
        // a free finger lifted to move between keys is already in reach.
        const keys = ['1', '5', '9', 'Enter'];
        for (const [i, part] of control.parts.entries()) {
          fault.prog = i;
          const above = part.face.map((v, j) => v + part.looks[j] * .028);
          const prior = control.parts[Math.max(0, i - 1)];
          const halfway = above.map((v, j) => (v + prior.face[j] + prior.looks[j] * .028) / 2);
          for (const tip of [halfway, above]) {
            assert.equal(fix.step(b, { left: { tip, grip: tip } }, {}), false, 'no credit for hovering');
            walk(1);
            assert.equal(b.prompt, 'Hold ' + keys[i] + ' with your ' + hand + ' index finger (1.0 s)');
          }
          fix.step(b, { left: { tip: above, grip: above, gripLost: true } }, {});
          assert.equal(cue(), 'closer', 'tracking loss must not leave a finger over the keys');
        }
        fault.prog = 0;
        const away = first.face.map((v, j) => v + first.looks[j] * .16);
        fix.step(b, { left: { tip: away, grip: away } }, {});
        assert.equal(cue(), 'closer', 'withdrawn hand beyond reach');
        const tip = first.face.map((v, i) => v - first.looks[i] * .01);
        assert(fix.step(b, { left: { tip, grip: first.face } }, {}));
      } else if (phone) {
        assert(distance(first.handle) > XR.fix.pressPrompt);
        fix.step(b, { left: { grip: first.handle, rot: [0, 0, 0, 1] } }, {});
        assert.equal(fix.handPart(code, 0), 0, 'contact without a squeeze');
      } else {
        fix.step(b, { left: { grip: first.at, rot: [0, 0, 0, 1] } }, {});
        assert.equal(fix.handPart(code, 0), 2);
      }
      assert.equal(cue(), null, 'contact before the feet reach the marker');
      fix.step(b, null, {});
      assert.equal(cue(), 'closer');
      checkedContact = true;
    }
    move(match[1] === 'Move closer' ? 'Straight ahead' : match[1]);
  }
  assert(checkedContact);
  assert.equal(b.focus?.o, job);
  if (phone) {
    assert.equal(first.body, 'phone_handset@J2');
    assert(distance(first.handle) <= XR.fix.pressPrompt);
    assert.equal(b.prompt, 'Grip the handset with your ' + hand + ' hand (4.0 s)');
    assert.match(pause(route()).handAction, /Lift.*handset/);
    fault.prog = 4;
    fault.fixedAt = n.t;
    n.t += 1.25;
    walk(1);
    const handle = way.edgeOf(locker, 'in').rest;
    let passedMarker = false;
    for (let i = 0; !b.prompt && i < 60; i++) {
      const [name, word] = (dispatch(session, b, route(), key)?.text ?? '').split(DISPATCH_BREAK);
      assert.equal(name, 'Cover: Staff locker');
      if (b.focus?.o === locker && distance(handle) > XR.way.pullPrompt) passedMarker = true;
      move(word);
    }
    assert(passedMarker, 'keep guiding past the floor marker to the Staff locker handle');
    assert.equal(b.focus?.o, locker);
    assert.equal(b.prompt, W.grab + ': pull to hide (Staff locker) · Opens loudly');
    assert(distance(handle) <= XR.way.pullPrompt, 'asked for the locker pull too soon');
  } else if (pad) {
    assert.deepEqual([...rooms], fromPanel ? ['workshop', 'corridor', 'armour'] : ['workshop', 'storage', 'corridor', 'armour']);
    assert.equal(control.parts.length, 4);
    assert(control.parts.every(k => distance(k.face) <= XR.fix.keypadPrompt), 'all four keys must be in reach');
    for (const [i, name] of ['1', '5', '9', 'Enter'].entries()) {
      fault.prog = i;
      walk(1);
      assert.equal(b.prompt, 'Hold ' + name + ' with your ' + hand + ' index finger (1.0 s)');
      const handoff = pause(route(), false);
      assert(handoff.handAction.startsWith(W.finger + ': Hold ' + name));
      assert.equal(handoff.keyAction, 'Stand still and hold E to ' + (i ? 'finish.' : 'repair.'));
      assert(handoff.objective.endsWith((4 - i).toFixed(1) + ' s left in total.'));
    }
    fault.fixedAt = n.t;
    n.t += 1.25;
    walk(1);
    // Turning away after holding four keys is not an oscillation on
    // the approach. Still reject opposite snaps during the escape.
    const leaveKeypad = steer(walk, degrees);
    for (let i = 0; !b.prompt && i < 45; i++) {
      const notice = dispatch(session, b, route(), key);
      const [name, word] = (notice?.text ?? '').split(DISPATCH_BREAK);
      assert.equal(name, 'Cover: Sentry box');
      const behind = { awake: true, x: b.x + 3 * Math.sin(b.yaw), z: b.z + 3 * Math.cos(b.yaw) };
      assert(clearForNotice(b, b.yaw, [behind], notice));
      assert(!clearForNotice(b, b.yaw + Math.PI, [behind], notice));
      assert(!clearForNotice(b, b.yaw, [behind], { route: true }));
      if (word === 'Straight up the aisle') assert(body.walkable(b.x, b.z, b.x, 15.1));
      if (word === 'Step left') assert(body.walkable(b.x, b.z, sentry.ex, b.z));
      leaveKeypad(word);
    }
    assert.equal(b.prompt, W.grab + ': pull to hide (Sentry box)');
    assert(distance(way.edgeOf(sentry, 'in').rest) <= XR.way.pullPrompt);
  } else {
    assert.deepEqual([...rooms], ['armour', 'hall', 'lobby', 'rest']);
    assert.equal(first.body, 'tap_handle@J12');
    assert.match(b.prompt, /^Crouch at the tap/);
    assert.equal(pause(route()).handAction, 'Crouch first. ' + W.grab + ': Turn the tap clockwise and hold');
    assert(distance(first.at) <= XR.fix.tapPrompt);
    walk(1, { crouch: true });
    assert.equal(pause(route()).handAction, W.grab + ': Turn the tap clockwise and hold');
    assert.equal(b.prompt, 'Reach for the tap with your ' + hand + ' hand (2.0 s)');
    for (const side of [-1, 1]) {
      const x = first.at[0] + side * .4;
      assert(body.put(x, 36.05, x, 35));
      walk(1);
      assert.equal(b.prompt, 'Step ' + (side < 0 ? 'right' : 'left') + ' to the tap');
      move(b.prompt.split(' to ')[0]);
      assert.match(b.prompt, /^Crouch at the tap/);
    }
  }
  XR.turn.mode = 'smooth';
}
// Seed 1912, smooth stick stop at 2:57 AM. The guard completed all four
// presses here without another step. Check the words before the hand rises.
function keypadStop(W, hand) {
  const job = body.jobs.find(j => j.code === 'J6');
  const fault = { ...job, idx: 0, brokeAt: 10, prog: 0, fixedAt: -1 };
  const n = { ...night, R: sim.R, jobs: [fault], t: 32 };
  const session = { night: n, cfg: rules, R: sim.R, work: j => j.prog, body,
    roomName: j => map.rooms.find(r => r.id === j.room).name };
  const fix = makeFix({ game: { body, things, live: rules, session }, scene });
  const sticks = makeSource({ input: makeInput(), fix, way });
  const directions = makeDirections(nav, sim, body), b = body.state;
  XR.turn.mode = 'smooth';
  body.start();
  body.words(W, byHandOf(sticks), edge);
  way.hide();
  const x = .9504504956707689, z = 23.348691889173203;
  const look = (stand, faceX, faceZ) => {
    assert(body.put(stand, z, faceX, faceZ));
    things.show(session, n.t, 0, [], n.t);
    fix.frame({ presenting: true, dt: BODY_DT, at: [job.x, job.z] });
    body.step({ ...blank, flashlight: false }, n);
    assert.equal(b.focus?.o, job);
    const route = directions(b, n, sticks.snapDegrees());
    return pauseInfo(session, { night: 1, route }, null, sticks, true).handAction;
  };
  const action = look(x, 0, z);
  assert.equal(directions(b, n, 0).remaining, 0);
  const pad = fix.state().pieces.J6;
  assert(pad.real && pad.parts.length === 4 && pad.pressed === -1);
  assert.equal(fault.prog, 0);
  assert.equal(b.prompt, 'Hold 1 with your ' + hand + ' index finger (1.0 s)');
  assert(action.startsWith(W.finger + ': Hold 1'));
  // Facing the floor marker keeps the job in focus but leaves the
  // mounted keys to the left.
  assert.equal(look(x, job.x, job.z), 'Turn left to the keypad');
  // Far enough back that 1 is still near but Enter isn't. Checking only
  // the first key would strand the player halfway through the code.
  const back = pad.parts[0].face[0] + XR.fix.keypadPrompt - .003;
  const distances = pad.parts.map(({ face }) => Math.hypot(face[0] - back, face[2] - z));
  assert(distances[0] < XR.fix.keypadPrompt && distances[3] > XR.fix.keypadPrompt);
  assert.equal(look(back, 0, z), 'Move closer to the keypad');
  assert.equal(b.prompt, 'Move closer to the keypad');
}
// Start at the finished keypad. The next input must come from words a
// guard can read, not a map position, target bearing or distance to cover.
function followSentry(W, key) {
  const n = { ...night, jobs: [{ code: 'J6', brokeAt: 10, fixedAt: 30 }], t: 31.25 };
  const directions = makeDirections(nav, sim, body);
  const b = body.state, seen = new Set();
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, ...input }, n);
      n.t += BODY_DT;
    }
  };
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(.95, 23.35, 0, 23.35));
  walk(1);
  for (let i = 0; !b.prompt && i < 32; i++) {
    const notice = dispatch({ night: n, cfg: rules }, b, directions(b, n), key);
    const [name, move] = (notice?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Sentry box');
    seen.add(move);
    switch (move) {
      case 'Turn right': case 'Bear right': walk(20, { turn: [-Math.PI / 120, 0] }); break;
      case 'Step right of the armour': walk(15, { move: [1, 0] }); break;
      case 'Straight up the aisle':
        assert(body.walkable(b.x, b.z, b.x, 15.1));
        walk(12, { move: [0, 1], pace: 'run' }); break;
      case 'Walk forward, then left': case 'Walk forward': walk(12, { move: [0, 1] }); break;
      case 'Step left': walk(15, { move: [-1, 0] }); break;
      default: assert.fail('Unexpected turn: ' + move);
    }
  }
  assert.deepEqual([...seen], ['Turn right', 'Bear right', 'Step right of the armour', 'Straight up the aisle',
    'Walk forward, then left', 'Step left', 'Walk forward']);
  assert.equal(b.prompt, W.grab + ': pull to hide (Sentry box)');
  assert.equal(b.focus.o, sentry);
  const [x,,z] = way.edgeOf(sentry, 'in').rest;
  assert(Math.hypot(x - b.x, z - b.z) <= .65, 'asked for the pull too soon');
  assert.equal(dispatch({ night: n, cfg: rules }, b, directions(b, n), key), null);
  // A tracked hand that actually reaches the bar wins over the feet.
  assert(body.put(x, z + .85, x, z));
  walk(1);
  assert.equal(b.focus.o, sentry);
  assert.equal(b.prompt, '');
  const grip = way.edgeOf(sentry, 'in').rest;
  way.step(b, { left: { grip } }, { grab: false });
  assert.equal(coverPrompt(W, edge, sentry, false, true), W.use + ': pull to hide (Sentry box)');
}
// Turn from the tap with the torch off. Only steering words can drive
// the sticks. The bar position checks the answer, never the next input.
function followStall(W, key, crouch, degrees) {
  const n = { ...night, jobs: [{ code: 'J12', brokeAt: 21, fixedAt: 30 }], t: 31.25 };
  const directions = makeDirections(nav, sim, body);
  const b = body.state, turns = [];
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, crouch, ...input }, n);
      n.t += BODY_DT;
      directions(b, n, degrees);
    }
  };
  const cue = () => dispatch({ night: n, cfg: rules }, b, directions(b, n, degrees), key);
  const steerOnce = steer(walk, degrees);
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(37.895, 36.051, 37.895, 35.3));
  walk(1);
  let crossed = false;
  for (let i = 0; !b.prompt && i < 30; i++) {
    const [name, move] = (cue()?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Middle stall');
    if (turns.at(-1) !== move) turns.push(move);
    if (b.focus?.o === stall) {
      crossed = true;
      assert.equal(coverPrompt(WORDS.keys, null, stall, false, false), 'E: hide in here (Middle stall)');
    }
    steerOnce(move);
  }
  assert(crossed, 'no directions between desktop focus and VR reach');
  assert.equal(turns[0], 'Turn back left');
  assert(turns.includes('Straight ahead'));
  const pull = W.grab + ': pull to hide (Middle stall)';
  assert.equal(b.prompt, pull);
  const grip = way.edgeOf(stall, 'in').rest;
  assert(Math.hypot(b.x - grip[0], b.z - grip[2]) <= .65, 'stall pull out of reach');
  assert.equal(cue(), null);
  walk(12, { move: [0, -1] });
  assert.equal(b.focus.o, stall);
  assert.equal(b.prompt, '');
  assert.match(cue().text, /^Cover: Middle stall/);
  way.step(b, { left: { grip } }, { grab: false });
  assert.equal(coverPrompt(W, edge, stall, false, false), pull);
  assert.equal(coverPrompt(W, edge, stall, true, false), W.grab + ': push to get out');
}
// Start looking at the silenced cupboard. Use the instructions alone
// until the grip takes over, not the desired route or the arrow angle.
function followScaffold(W, key, degrees) {
  const n = { ...boarded, jobs: [{ code: 'J9', brokeAt: 21, fixedAt: 30 }], t: 31.25 };
  const directions = makeDirections(nav, sim, body);
  const b = body.state, turns = [];
  const walk = (steps, input = {}) => {
    for (let i = 0; i < steps; i++) {
      way.step(b, null, { grab: false });
      body.step({ ...blank, flashlight: false, ...input }, n);
      n.t += BODY_DT;
      directions(b, n, degrees);
    }
  };
  const cue = () => dispatch({ night: n, cfg: rules }, b, directions(b, n, degrees), key);
  const move = steer(walk, degrees);
  body.start(); body.words(W, null, edge); way.hide();
  assert(body.put(.933, 36.933, .15, 36.933));
  walk(1);
  for (let i = 0; !b.prompt && i < 45; i++) {
    const [name, word] = (cue()?.text ?? '').split(DISPATCH_BREAK);
    assert.equal(name, 'Cover: Sheeted scaffold', [b.x, b.z, b.yaw, turns].join(' '));
    if (turns.at(-1) !== word) turns.push(word);
    move(word);
  }
  assert.deepEqual(turns.slice(0, 3), ['Turn right', 'Straight to the sheet', 'Turn right']);
  assert(turns.includes('Turn left'));
  assert.equal(b.focus?.o, scaffold);
  assert.equal(b.prompt, W.grab + ': slide ' + (key === 'X' ? 'left' : 'right') + ' to hide (Sheeted scaffold)');
  const [x,,z] = way.edgeOf(scaffold, 'in').rest;
  assert(Math.hypot(b.x - x, b.z - z) <= XR.way.pullPrompt);
  assert.equal(cue(), null);
}
// Stop on the actual exit marker and turn back across the sheet. It
// should stay usable throughout the turn, even before walking a step.
function leaveTrolley(W, key) {
  const b = body.state, h = trolley;
  const n = { ...night, P: { ...night.P, hidden: h.i }, t: 87, R: sim.R,
    jobs: [{ ...body.jobs.find(j => j.code === 'J3'), idx: 0, brokeAt: 50.25, prog: 0, fixedAt: -1 }] };
  const session = { night: n, body, cfg: rules, roomName: () => 'Workshop' };
  const directions = makeDirections(nav, sim, body), remind = makeRouteReminder();
  const step = (input = {}) => {
    body.step({ ...blank, ...input }, n);
    const d = directions(b, n);
    return dispatch(session, b, d, key, remind(b, n, d));
  };
  body.start(); body.words(W, null, edge); way.hide();
  step({ turn: [Math.PI / 2 - b.yaw, 0] });
  n.P.hidden = -1;
  assert.equal(step().text, 'Climate alarm in Workshop' + DISPATCH_BREAK + 'Turn around');
  n.t += 1;
  const right = { text: 'Climate alarm in Workshop' + DISPATCH_BREAK + 'Turn right', route: true };
  assert.deepEqual(step({ turn: [-b.yaw, 0] }), right);
  assert.equal(b.focus.o, h);
  assert.equal(b.prompt, W.grab + ': squeeze to hide');
  assert.equal(step({ crouch:true }), null);
  assert.deepEqual(step(), right);
  const grip = way.edgeOf(h, 'in').rest;
  const reach = grab => way.step(b, { left: { grip } }, { grab, closed: grab, at: grip });
  assert.equal(step({ use: reach(false) }), null);
  assert(b.focus.engaged);
  assert.equal(step({ use: reach(true) }), null);
  assert.equal(b.entryQueued, h.i);
  way.step(b, null, { grab: false });
  assert.equal(step(), null);
  assert.equal(b.prompt, 'Getting in');
  assert.equal(body.human().hide, h.i);
}
// Centre the stick for a snap beside each hiding place in the lane.
// Closing the hand too soon, reaching the bar or crouching is different.
function passControl(W, key, code) {
  const h = body.hides.find(h => h.code === code);
  const n = { ...night, t: 112, R: sim.R, jobs: [{ ...body.jobs[2], idx: 0, brokeAt: 50.25, prog: 0, fixedAt: -1 }] };
  assert.equal(n.hideOpen[h.i], 1);
  const b = body.state, directions = makeDirections(nav, sim, body);
  const session = { night: n, body, cfg: rules, roomName: () => 'Workshop' };
  const remind = makeRouteReminder();
  const cue = () => {
    const d = directions(b, n);
    return dispatch(session, b, d, key, remind(b, n, d));
  };
  body.start(); body.words(W, null, edge); way.hide();
  assert(body.put(h.ex, h.ez + .25, h.x, h.z));
  body.step({ ...blank, tablet: true }, n);
  assert.equal(cue(), null);
  const pace = { ...blank, pace: 'sneak', move: [1, 0] };
  body.step(pace, n);
  assert.equal(b.focus?.o, h);
  if (code === 'H9') {
    assert.equal(b.prompt, W.grab + ': squeeze to hide');
    assert.equal(coverPrompt(W, edge, h, false, true), W.use + ': squeeze to hide');
    assert.equal(coverPrompt(W, edge, h, true, false), W.grab + ': squeeze to get out');
    assert.equal(coverPrompt(WORDS.keys, null, h, false, false), 'E: hide in here (' + h.name + ')');
  } else {
    // The floor marker can be in focus before the bar is within reach.
    assert.equal(b.prompt, '');
    assert(cue()?.route);
    for (let i = 0; i < 8; i++) body.step({ ...pace, move: [0, 1] }, n);
    assert(b.prompt.endsWith('hide (' + h.name + ')'), b.prompt);
    body.step(pace, n);
  }
  assert(cue()?.route);
  body.step(blank, n);
  assert(cue()?.keepPrompt);
  n.t += .75;
  assert.equal(cue(), null);
  body.step({ ...pace, crouch: true }, n);
  assert.equal(cue(), null);
  const grip = way.edgeOf(h, 'in').rest;
  const move = (at, grab, closed = false) => {
    const use = way.step(b, { left: { grip: at } }, { grab, closed, at });
    body.step({ ...pace, use }, n);
    assert.equal(b.focus?.o, h);
  };
  move([grip[0], grip[1] + .6, grip[2]], true, true);
  assert(cue()?.route);
  move(grip, true);
  assert.match(b.prompt, /^Release .* grip\. Squeeze again on the bar\./);
  assert.equal(cue(), null);
  move(grip, false);
  assert.equal(cue(), null);
  move(grip, true, true);
  if (h.kind === 'shut') move([grip[0], grip[1], grip[2] + XR.way.pull + .01], true);
  assert.equal(body.human().hide, h.i);
  assert.equal(cue(), null);
}
function turnAtExit(W, edge) {
  body.start();
  body.words(W, null, edge);
  way.hide();
  assert(body.put(tree.ex, tree.ez, tree.x, tree.z));
  body.step(blank, night);
  assert.equal(tree.name, 'Red curtains');
  assert.notEqual(curtain.name, tree.name);
  assert.match(body.state.prompt, /hide.*Red curtains/);
  body.step({ ...blank, turn: [Math.PI, 0], use: true }, night);
  assert.equal(body.state.prompt, '');
  assert.equal(body.state.focus.o, tree);
  assert.equal(body.human().hide, tree.i); // only the hint changed, not the input
  body.step({ ...blank, turn: [-Math.PI, 0] }, night);
  assert.match(body.state.prompt, /hide.*Red curtains/);
  assert.equal(night.hideOpen[curtain.i], 0);
  assert(body.put(curtain.ex, curtain.ez, curtain.ex, curtain.ez - 1));
  body.step(blank, night);
  assert.equal(body.state.prompt, 'Curtain gone. Try the confessional');
  assert.equal(night.hideOpen[tent.i], 0);
  assert(body.put(tent.ex, tent.ez, tent.x, tent.z));
  body.step(blank, night);
  assert.equal(body.state.prompt, 'Tent laced shut. Try the sentry box past the knight');
  assert.equal(night.hideOpen[shrine.i], 1);
  assert.equal(wired.hideOpen[shrine.i], 0);
  assert.equal(wired.hideOpen[lid.i], 1);
  assert(body.put(shrine.ex, shrine.ez, shrine.x, shrine.z));
  body.step(blank, wired);
  assert.equal(body.state.prompt, 'Shrine wired shut. Try the upright sarcophagus');
  assert.equal(night.hideOpen[rail.i], 0);
  assert.equal(hung.hideOpen[rail.i], 1);
  assert.equal(night.hideOpen[body.hides.find(h => h.code === 'H22').i], 1);
  assert(body.put(rail.ex, rail.ez, rail.x, rail.z));
  body.step(blank, night);
  assert.equal(body.state.prompt, 'Coat rail empty. Try the Security office locker');
  assert(way.absent(rail, false) && !way.absent(rail, true));
  body.step({ ...blank, use: true }, night);
  assert.equal(body.state.said, body.state.prompt + '.');
  body.step(blank, hung);
  assert.equal(body.state.prompt, coverPrompt(W, edge, rail, false, false));
  assert.equal(boarded.hideOpen[van.i], 0);
  assert.equal(boarded.hideOpen[body.hides.find(h => h.code === 'H1').i], 1);
  assert(body.put(van.ex, van.ez, van.x, van.z));
  body.step(blank, boarded);
  assert.equal(body.state.prompt, 'Van boarded up. Try the loose crate past the jack');
  body.step({ ...blank, use: true }, boarded);
  assert.equal(body.state.phase, 'free');
  assert.equal(body.state.said, body.state.prompt + '.');
  body.step(blank, night);
  assert.equal(body.state.prompt, coverPrompt(W, edge, van, false, false));
}
// Use actual nightly draws. Check that the *named* alternative and the
// subsequent walking directions agree, including the three doorway routes.
function checkDetours() {
  const targets = {
    H1: ['H2', 'delivery van'], H2: ['H1', 'loose crate'],
    H3: ['H4', 'figures'], H4: ['H3', 'wardrobe'],
    H5: ['H9', 'trolley'], H9: ['H5', 'Workshop spray booth'],
    H11: ['H12', 'tent'], H12: ['H11', 'sentry box'],
    H13: ['H14', 'crate'], H14: ['H13', 'scaffold'],
    H17: ['H18', 'shrine'], H18: ['H17', 'sarcophagus'],
    H19: ['H20', 'confessional'], H20: ['H19', 'curtained alcove'],
    H21: ['H22', 'Security office locker'],
  };
  const seen = new Set(), directions = makeDirections(nav, sim, body);
  const b = body.state;
  for (const seed of [1, 2, 3, 12]) {
    const n = sim.openNight(structuredClone(rules), null, seed, { tell: true, wish: false });
    for (const h of body.hides.filter(h => !n.hideOpen[h.i])) {
      const [code, name] = targets[h.code];
      seen.add(h.code);
      body.start();
      body.words(WORDS.keys);
      assert.equal(b.coverRequest, null);
      assert(body.put(h.ex, h.ez, h.x, h.z), h.code);
      body.step(blank, n);
      assert.equal(b.focus?.o, h);
      assert(b.prompt.includes(name), b.prompt);
      assert.equal(directions(b, n).cover, undefined, 'redirected a passing glance');
      body.step({ ...blank, use: true }, n);
      assert.equal(b.phase, 'free');
      assert.equal(body.human().hide, -1);
      assert.equal(b.said, b.prompt + '.');
      assert(sameNotice(b.said, b.prompt));
      assert.deepEqual(leftOut({ ...b, headset: true, tablet: true }), { prompt: true, said: true });
      const to = body.hides.find(q => q.code === code);
      assert.equal(n.hideOpen[to.i], 1, code);
      assert.deepEqual(b.coverRequest, { from: h.i, to: to.i, at: n.t });
      const route = directions(b, n);
      assert.equal(route.cover?.code, code, h.code);
      assert(Number.isFinite(route.cover.bearing));
      assert.equal(dispatch({ night: n, cfg: rules }, b, route, 'Tab'), null, 'duplicate while in reach');
      const away = { ...b, prompt: '', focus: null, pace: 'sneak', steps: b.saidUntil };
      assert.equal(dispatch({ night: n, cfg: rules }, away, route, 'Tab')?.cover, code);
      const reading = { ...away, tablet: true };
      const panel = directions(reading, n);
      assert.deepEqual(panel.cover, route.cover);
      for (const field of ['door', 'code', 'next', 'bearing']) assert.equal(panel[field], undefined);
      assert.equal(dispatch({ night: n, cfg: rules }, reading, panel, 'Tab'), null);
      // Read past the original deadline, turning to face the first bend.
      // Lowering once keeps the turn for five seconds, not indefinitely.
      const later = { ...n, t: n.t + 9 };
      const facing = { ...reading, yaw: reading.yaw - route.cover.bearing };
      const ahead = directions(facing, later).cover;
      assert.equal(ahead.code, code);
      assert(Math.abs(ahead.bearing) < 1e-6);
      assert.deepEqual(directions({ ...facing, tablet: false }, later).cover, ahead);
      assert.equal(directions(reading, { ...n, t: n.t + 13 }).cover.code, code);
      assert.equal(directions(reading, { ...n, t: n.t + 14 }).cover, undefined);
      assert.equal(directions(away, { ...n, t: n.t + 15 }).cover, undefined);
      const retry = makeDirections(nav, sim, body);
      assert.equal(retry(away, n).cover.code, code);
      assert.equal(retry({ ...away, x: to.ex, z: to.ez }, n).cover?.code, code);
      assert.equal(retry(away, { ...n, t: n.t + 60 }).cover, undefined);
      const shut = n.hideOpen.slice();
      shut[to.i] = 0;
      const fallback = { text: h.name + ': ' + h.shut, to: -1 };
      assert.deepEqual(closedCover(h, body.hides, shut), fallback);
      assert.deepEqual(closedCover(h, [h], n.hideOpen), fallback);
      const alarm = { ...n, jobs: [{ ...body.jobs[0], fixedAt: -1, idx: 0, prog: 0 }] };
      body.step(blank, alarm);
      assert.equal(b.coverRequest, null);
      body.step({ ...blank, use: true }, alarm);
      assert.equal(b.coverRequest, null);
      assert.equal(directions(b, alarm).code, alarm.jobs[0].code);
    }
  }
  assert.deepEqual(seen, new Set(map.hides.filter(h => h.blocked).map(h => h.code)));
  console.log('Closed cover:', seen.size, 'doors, open alternatives, tablet, expiry, fallback and alarm priority passed.');
}
// The turn past the boarded van falls within pickup reach of the bottles.
// Taking them is still a choice, not the next step to the hiding crate.
function passBottles(W, key) {
  const n = { ...boarded, t: 67.5 }, session = { night: n, cfg: rules };
  const directions = makeDirections(nav, sim, body), b = body.state;
  const cue = () => dispatch(session, b, directions(b, n), key);
  body.start();
  body.words(W);
  assert(body.put(van.ex, van.ez, van.x, van.z));
  body.step({ ...blank, use: true }, n);
  assert.equal(body.hides[b.coverRequest.to].code, 'H1');
  assert(body.put(10.9, 7.7, 11.9, 7.7));
  while (b.steps < b.saidUntil) body.step(blank, n);
  n.t = 71.25;
  const bottles = body.takeable();
  assert.equal(body.makers[bottles]?.code, 'N3');
  assert.equal(b.offer, bottles);
  assert.equal(b.prompt, W.grab + ': take bottles');
  assert.equal(cue()?.text, 'Cover: Loose crate' + DISPATCH_BREAK + 'Turn left');
  assert.equal(dispatch(session, { ...b, coverRequest: null }, directions(b, n), key), null);
  const hazard = dispatch(session, b, { ...directions(b, n), dockAhead: 'N1' }, key);
  assert.match(hazard.text, /^Pallet jack ahead/);
  body.step({ ...blank, turn: [Math.PI / 2, 0] }, n);
  assert.equal(cue()?.text, 'Cover: Loose crate' + DISPATCH_BREAK + 'Straight ahead');
  assert.equal(b.offer, bottles);
  body.step({ ...blank, grab: true, want: bottles }, n);
  assert.equal(b.holding, bottles);
  assert.equal(b.prompt, key === 'Tab' ? 'Click: throw to distract' : 'Swing and release to distract');
  assert.equal(cue(), null);
  body.step({ ...blank, throw: true }, n);
  assert.equal(b.holding, -1);
  assert(b.loadMoving);
  assert.equal(cue(), null);
  for (let i = 0; b.loadMoving && i < 2 / BODY_DT; i++) {
    n.t += BODY_DT;
    body.step(blank, n);
  }
  assert(body.makers[bottles].broken);
  assert.equal(b.offer, -1);
  assert.equal(cue()?.text, 'Cover: Loose crate' + DISPATCH_BREAK + 'Straight ahead');
}
checkDetours();
passBottles(WORDS.keys, 'Tab');
passBottles(WORDS.headset, 'X');
passBottles(WORDS['headset, flashlight left'], 'A');
// Wait is advice. The same first press still requests the exit, including
// after a new sound while in cover or a tablet check during the search.
const wait = coverWait([{ what: 'music', near: [{ who: 'listener' }] }]);
assert.equal(wait, 'Danger · Stay hidden');
function pauseUnderCover(spot, hands, full = false, headset = false, tablet = false, danger = '') {
  // One job paid, one interrupted elsewhere. The camera is not the guard.
  const b = { phase: 'hidden', hidden: spot.i, holding: full ? 0 : -1 };
  const roomName = j => map.rooms.find(r => r.id === j.room).name;
  const n = { ...night, P: { ...night.P, hidden: spot.i, fixing: -1 },
    jobs: [{ code: 'J3', fixedAt: 70 }, { code: 'J12', prog: .75, fixedAt: -1 }] };
  const session = { body: { ...body, state: b }, night: n, clock: '4:35 AM', cfg: rules, roomName };
  const view = { night: 1, hidden: 1, route: { here: roomName(nav.hides[spot.i]) }, tablet,
    tabletWords: { camera: 'Lobby', warning: danger },
    prompt: coverPrompt(wordsOf(hands), hands ? edge : null, spot, true, full, danger, tablet) };
  return pauseInfo(session, view, pausedWarning(view, null, null, b), hands, headset);
}
function underCover(W, edge, spot, exit) {
  body.start();
  body.words(W, null, edge);
  way.hide();
  const n = { ...night, P: { ...night.P, entering: 0, exiting: 0, hidden: spot.i }, coverWait: '' };
  const b = body.state;
  if (spot === sentry) assert(body.put(spot.ex, spot.ez, spot.ex, 2 * spot.ez - spot.z));
  body.step(blank, n);
  const ordinary = b.prompt;
  assert.match(ordinary, /get out$/);
  if (spot === sentry) {
    // Head up, looking through the slit when the alarm starts. Read
    // the first turn at the bar without ever pressing the tablet key.
    const key = edge ? XR.hands.light === 'right' ? 'X' : 'A' : 'Tab';
    const alarm = { ...n, t: 525, jobs: [{ code: 'J12', brokeAt: 525, fixedAt: -1 }] };
    const session = { body, night: alarm, cfg: rules, roomName: j => map.rooms.find(r => r.id === j.room).name };
    alarm.coverGoal = coverGoal(session);
    const directions = makeDirections(nav, sim, body);
    for (const tablet of [false, true, false]) {
      body.step({ ...blank, tablet }, alarm);
      const route = directions(b, alarm);
      assert.equal(route.door, 'D13');
      assert.equal(dispatch(session, b, route, key), null, 'no tablet reminder over the turn');
      const plan = coverDeparture(coverStatus(b.prompt), route);
      if (tablet) assert.equal(plan, null);
      else assert.deepEqual([plan.heading, plan.turn, plan.exit],
        ['Tap in Restrooms', 'Left: Great Hall', 'Exit: ' + exit]);
      assert(!body.human().leave);
    }
  }
  const quiet = { body, night: n, cfg: rules, clock: '3:36 AM' };
  const current = { night: 1, route: { here: 'Test room' } };
  const read = () => pauseInfo(quiet, current, null, edge ? source : null, !!edge);
  assert.equal(read().objective, 'No active alarms. Wait for the next one.');
  assert.equal(read().handAction ?? read().keyAction, undefined);
  quiet.night = { ...n, jobs: ['J3', 'J6', 'J12'].map(code => ({ code, fixedAt: 90 })) };
  assert.equal(read().objective, 'Survive until 6 AM.');
  assert.equal(read().handAction ?? read().keyAction, undefined);
  for (const tablet of [true, false]) {
    const hands = edge ? source : null;
    const flat = pauseUnderCover(spot, hands, false, false, tablet);
    assert.equal(flat.objective, 'Tap in Restrooms. 1.3 s left in total.');
    assert.equal(flat.fixed, 1);
    assert.equal(flat.cover, spot.name);
    assert.equal(flat.keyAction, 'E: get out');
    assert.equal(flat.handAction, hands ? ordinary : undefined);
    if (hands) {
      const carried = pauseUnderCover(spot, hands, true, true, tablet);
      assert.equal(carried.handAction, ordinary.replace('grip', 'trigger'));
      assert.equal(carried.keyAction, undefined);
    }
    const hunt = pauseUnderCover(spot, hands, false, false, tablet, wait);
    assert.equal(hunt.objective, 'Danger');
    assert.equal(hunt.keyAction, 'Stay hidden');
    if (hands) assert.equal(hunt.handAction, hunt.keyAction);
    const seen = pauseUnderCover(spot, hands, false, false, tablet, coverWait([], true));
    assert.equal(seen.objective, 'Spotted');
    assert.equal(seen.keyAction, 'E: get out');
    if (hands) {
      assert.equal(seen.handAction, ordinary);
      const full = pauseUnderCover(spot, hands, true, true, tablet, coverWait([], true));
      assert.equal(full.handAction, ordinary.replace('grip', 'trigger'));
      assert.equal(full.keyAction, undefined);
    }
  }
  for (const [goal, watched] of [
    ['3:36 AM · No active alarms', wait],
    ['Repair: Tap in Restrooms', wait],
    ['5:15 AM · Survive until 6 AM', wait + ' · 5:15 / 6 AM'],
  ]) {
    n.coverGoal = goal;
    for (const tablet of [false, true, false]) {
      body.step({ ...blank, tablet }, n);
      assert.equal(b.prompt, (tablet ? '' : goal + DISPATCH_BREAK) + 'Exit: ' + exit);
      assert(!body.human().leave);
    }
    body.step(blank, { ...n, coverWait: wait });
    assert.equal(b.prompt, watched);
  }
  // The minute advances during the warning, including while the tablet
  // owns the clock. Discovery puts the exit first, never a suggestion to wait.
  n.coverWait = wait;
  for (const [minute, tablet] of [['5:57', false], ['5:58', true], ['5:59', false]]) {
    n.coverGoal = minute + ' AM · Survive until 6 AM';
    body.step({ ...blank, tablet }, n);
    const heading = wait + ' · ' + minute + ' / 6 AM';
    assert.equal(b.prompt, tablet ? '' : heading);
    assert.equal(n.coverWait, wait);
    assert(!body.human().leave);
  }
  body.step(blank, { ...n, coverWait: coverWait([], true) });
  assert.equal(b.prompt, 'Spotted · Get out' + DISPATCH_BREAK + 'Exit: ' + exit);
  n.coverWait = '';
  body.step(blank, n);
  assert.equal(b.prompt, n.coverGoal + DISPATCH_BREAK + 'Exit: ' + exit);
  body.step({ ...blank, use: true }, n);
  assert.equal(b.prompt, n.coverGoal + DISPATCH_BREAK + 'Getting out');
  assert.equal(read().handAction ?? read().keyAction, 'Getting out');
  assert.equal(read().objective, 'Survive until 6 AM.');
  assert(body.human().leave);
  assert(!b.exitQueued);
  quiet.night = n;
  n.coverGoal = '';
  body.step(blank, n);
  assert.equal(b.prompt, ordinary);
  for (const cue of [wait, coverWait([], true)]) for (const tablet of [false, true]) {
    n.coverWait = cue;
    body.step({ ...blank, tablet }, n);
    const heading = tablet ? '' : cue;
    const shown = cue === wait ? heading : [heading, 'Exit: ' + exit].filter(Boolean).join(DISPATCH_BREAK);
    assert.equal(b.prompt, shown);
    body.step({ ...blank, tablet, use: true }, n);
    const leaving = cue === wait || tablet ? 'Getting out' : 'Spotted' + DISPATCH_BREAK + 'Getting out';
    assert.equal(b.prompt, leaving);
    assert(b.exitQueued);
    assert.equal(read().handAction ?? read().keyAction, 'Getting out');
    assert.equal(read().objective, 'No active alarms.');
    assert(body.human().leave);
    body.step({ ...blank, tablet, use: true }, n);
    assert(!body.human().leave);
  }
  body.step(blank, { ...n, P: { ...n.P, exiting: 0.25 } });
  assert.equal(b.prompt, '');
}
// The grip can go green and open again before the very next rules tick.
// The action must still appear once, without asking for a second stroke.
function queuedGrip(W, h, inside, warning = '') {
  body.start();
  body.words(W, null, edge);
  way.hide();
  const b = body.state;
  const coverGoal = h === wardrobe ? 'Repair: Motion sensor in Armour hall'
    : h === officeLocker ? caseAlarm
    : antiquities(h) ? dawnClock
    : h === sheets ? 'Repair: Cameras in Security office' : 'Repair: Burst pipe in Storage';
  const draw = h.code === 'H1' ? boarded : h === lid ? wired : h === sheets || h === shrine ? figuresNight
    : h === rail || h === scaffold ? hung : night;
  assert(draw.hideOpen[h.i], h.code + ' must be available on the test night');
  const n = { ...draw, P: { ...draw.P, hidden: inside ? h.i : -1 }, coverGoal, coverWait: warning };
  if (!inside) assert(body.put(h.ex, h.ez, h.x, h.z));
  body.step(blank, n);
  const { rest, way: dir, need } = way.edgeOf(h, inside ? 'out' : 'in');
  const move = (d, grab, closed = false) => {
    const grip = rest.map((v, i) => v + dir[i] * d);
    const use = way.step(b, { left: { grip } }, { grab, closed, at: grip });
    body.step({ ...blank, use }, n);
    return b.prompt;
  };
  const idle = move(0, false);
  move(0, true, true);
  if (inside && (h === officeLocker || antiquities(h)) && !warning) {
    // A patrol can approach and leave while the guard holds the bar
    // still. Keep the dawn clock, but suppress an outstanding repair.
    const music = { what: 'music', near: [] };
    const mix = [music, { what: 'heartbeat', hiding: true, hunted: false }];
    if (h === officeLocker) mix.push({ what: 'fault', job: 'J7' });
    const held = coverGoal + DISPATCH_BREAK + W.grab + ' held: push 7 cm';
    assert.equal(move(.08, true), held);
    music.near.push({ who: 'statue' });
    n.coverWait = coverWait(mix);
    const danger = antiquities(h) ? wait + ' · 5:59 / 6 AM' : wait;
    assert.equal(move(.08, true), danger + DISPATCH_BREAK + 'Release ' + W.grab.toLowerCase() + ' to stay · 7 cm to exit');
    music.near.pop();
    n.coverWait = coverWait(mix);
    assert.equal(move(.08, true), held);
  }
  const watched = warning === wait && antiquities(h) ? wait + ' · 5:59 / 6 AM' : warning;
  const heading = inside ? (watched || coverGoal) + DISPATCH_BREAK : '';
  const hand = XR.hands.light === 'right' ? 'left' : 'right';
  const slide = h === rail && !inside ? 'right' : hand;
  if (warning === wait) {
    // Let go partway and keep moving with an open hand. Neither
    // crossing the latch nor the next rules tick should let us out.
    assert.equal(move(need / 2, true), heading + 'Release ' + W.grab.toLowerCase() + ' to stay · 8 cm to exit');
    assert.equal(move(need / 2, false), idle);
    assert.equal(move(need, false), idle);
    assert(!b.exitQueued && !body.human().leave);
    assert.equal(b.hidden, h.i);
    move(need / 2, true, true);
  }
  const motion = slides.includes(h) ? 'slide ' + slide : inside ? 'push' : 'pull';
  const last = warning === wait ? 'Release ' + W.grab.toLowerCase() + ' to stay · 1 cm to exit'
    : W.grab + ' held: ' + motion + ' 1 cm';
  assert.equal(move(need - .001, true), heading + last);
  assert(!b.exitQueued);
  const facts = warning === wait ? (antiquities(h) ? '5:59 / 6 AM' + DISPATCH_BREAK : '') : heading;
  const pending = inside ? facts + 'Getting out' : 'Getting in';
  assert.equal(move(need, true), pending);
  assert.equal(move(need, false), pending);
  assert.equal(b.exitQueued, inside);
  if (inside) {
    // Pause after the glove opens, before the next rules tick. A
    // player leaving the headset needs no second press on either input.
    const session = { body, cfg: rules, clock: '4:35 AM', roomName: () => 'Restrooms',
      night: { ...n, jobs: [{ code: 'J12', prog: .75, fixedAt: -1 }] } };
    const view = { night: 1, hidden: 1, prompt: b.prompt, route: { here: h.name } };
    const paused = pauseInfo(session, view, pausedWarning(view, null, null, b), source);
    assert.equal(paused.objective, 'Tap in Restrooms. 1.3 s left in total.');
    assert.equal(paused.handAction, 'Getting out');
    assert.equal(paused.keyAction, paused.handAction);
  }
  const action = body.human();
  assert(!b.exitQueued);
  assert.equal(action.hide, inside ? -1 : h.i);
  assert.equal(action.leave, inside);
  assert.equal(move(0, false), idle);
  const next = body.human();
  assert.equal(next.hide, -1);
  assert(!next.leave);
  way.hide();
}
// Drive the same inside bar as the controller. Confirm the clock, alarm
// and warning survive changing the hand instruction on that very step.
function pushOut(W, spot, full) {
  way.hide();
  const b = { phase: 'hidden', hidden: spot.i };
  const { rest, way: dir, need } = way.edgeOf(spot, 'out');
  const at = d => rest.map((x, i) => x + dir[i] * d);
  const move = (d, grab, closed = false, gripLost = false) =>
    way.step(b, { left: { grip: at(d), gripLost } }, { grab, closed, at: at(d) });
  const key = full ? W.use : W.grab;
  const label = (heading, tablet = false) => coverPrompt(W, edge, spot, true, full, heading, tablet);
  const alarm = spot === locker || spot === wardrobe ? 'Repair: Motion sensor in Armour hall'
    : spot === officeLocker ? caseAlarm
    : antiquities(spot) ? dawnClock
    : spot === confessional ? 'Repair: Burst pipe in Storage' : 'Repair: Tap in Restrooms';
  const alert = wait + ' · 5:59 / 6 AM';
  const spotted = coverWait([], true);
  assert.equal(need, .15);
  move(0, false);
  const idle = label(alarm);
  assert.equal(idle, alarm + DISPATCH_BREAK + 'Exit: ' + key.toLowerCase() + ' + push');
  assert.equal(label(alert), alert, 'open hand at the push bar');
  assert.equal(label(alert, true), '', 'only the tablet shows the warning');
  move(0, true, true);
  assert.equal(label(alarm), alarm + DISPATCH_BREAK + key + ' held: push 15 cm');
  const release = 'Release ' + key.toLowerCase() + ' to stay · ';
  assert.equal(label(wait), wait + DISPATCH_BREAK + release + '15 cm to exit');
  assert.equal(move(need / 2, true), false);
  const held = key + ' held: push 8 cm';
  assert.equal(label(alarm), alarm + DISPATCH_BREAK + held);
  assert.equal(label(alarm, true), held);
  assert.equal(label(spotted), spotted + DISPATCH_BREAK + held);
  assert.equal(pauseUnderCover(spot, source, full, true, false, spotted).handAction, held);
  assert.equal(pauseUnderCover(spot, source, full, true, false, wait).handAction, 'Stay hidden');
  const still = release + '8 cm to exit';
  assert.equal(label(alert, true), still);
  assert.deepEqual(coverStatus(label(alert)), { heading: alert, danger: true, compact: 'Wait · 5:59 / 6 AM', exit: still });
  assert.equal(label(spotted, true), held);
  assert.equal(move(need / 2, false), false);
  assert.equal(label(alert), alert, 'release cancels the push without suggesting another');
  assert.equal(label(alert, true), '');
  assert.equal(label(spotted), spotted + DISPATCH_BREAK + 'Exit: ' + key.toLowerCase() + ' + push');
  assert.equal(move(need / 2, true, true), false);
  assert.equal(label(alarm), alarm + DISPATCH_BREAK + held);
  assert(!coverPrompt(W, edge, spot === locker ? stall : locker, true, full, alarm).includes('held'));
  assert(!coverPrompt(W, edge, spot, false, full).includes('held'));
  move(need / 2, true, false, true);
  assert.equal(label(alarm), idle);
  move(need / 2, true);
  assert.equal(label(alert), alert + DISPATCH_BREAK + 'Missed · Release ' + key.toLowerCase());
  assert.equal(label(alarm), alarm + DISPATCH_BREAK + 'Release ' + key.toLowerCase() + '. Retry.');
  move(need / 2, false);
  assert.equal(label(alarm), idle);
  move(need / 2, true, true);
  assert.equal(label(alarm), alarm + DISPATCH_BREAK + held);
  move(.12, true);
  assert.equal(label(alarm, true), key + ' held: push 3 cm');
  move(.11, true);
  assert.equal(label(alarm, true), key + ' held: push 4 cm');
  assert.equal(move(.149, true), false);
  assert.equal(label(alarm, true), key + ' held: push 1 cm');
  assert.equal(move(need, true), true);
  assert(!label(alarm).includes('held'));
  assert.equal(move(need, true), false);
  way.hide();
}
// The pull counts along the outward path, not around the hinge. Letting
// go, missing, losing tracking or finishing must clear the held text.
function pullIn(W, spot, full) {
  way.hide();
  const b = { phase: 'free', focus: { kind: 'hide', o: spot, open: true } };
  const { rest, way: dir, need } = way.edgeOf(spot, 'in');
  const move = (d, grab, closed = false, gripLost = false) => {
    const grip = rest.map((v, i) => v + dir[i] * d);
    return way.step(b, { left: { grip, gripLost } }, { grab, closed, at: grip });
  };
  const label = () => coverPrompt(W, edge, spot, false, full);
  const key = full ? W.use : W.grab, held = key + ' held: pull ';
  assert.equal(need, .2);
  move(0, false);
  const idle = label();
  const warning = ['H3', 'H6', 'H14', 'H17', 'H22'].includes(spot.code) ? ' · Opens loudly' : '';
  assert.equal(idle, key + ': pull to hide (' + spot.name + ')' + warning);
  move(.5, true, true);
  move(0, true);
  assert(label().startsWith('Release ' + key.toLowerCase()));
  move(0, false);
  assert.equal(move(0, true, true), false);
  assert.equal(label(), held + '20 cm');
  // Backing away on the beam route shifts the midpoint by under 0.5 mm.
  assert.equal(move(.0994, true), false);
  assert.equal(label(), held + '11 cm');
  assert.equal(move(.09955, true), false);
  assert.equal(label(), held + '10 cm');
  assert.equal(move(.1, true), false);
  assert.equal(label(), held + '10 cm');
  move(.1, false);
  assert.equal(label(), idle);
  move(.1, true, true);
  assert.equal(label(), held + '10 cm');
  move(.1, true, false, true);
  assert(!label().includes('held'));
  move(.1, false);
  move(.1, true, true);
  move(.199, true);
  assert.equal(label(), held + '1 cm');
  assert.equal(move(.1996, true), false);
  assert.equal(label(), held + '1 cm');
  assert.equal(move(need, true), true);
  assert(!label().includes('held'));
  assert.equal(move(need, true), false);
  way.hide();
  b.focus.open = false;
  move(0, false);
  move(0, true, true);
  assert(!label().includes('held'));
  way.hide();
}
// The outside hand can stay closed while the inside rail replaces it.
// Only the next squeeze is an attempt to leave.
function holdThroughEntry(W, hand, full, spot) {
  way.hide();
  const b = { phase: 'free', hidden: -1, holding: full ? 0 : -1,
    focus: { kind: 'hide', o: spot, open: true } };
  const press = (grip, grab, closed = false) =>
    way.step(b, { left: { grip } }, { grab, closed, at: grip });
  const enter = way.edgeOf(spot, 'in'), exit = way.edgeOf(spot, 'out');
  const squeeze = spot === van || spot === trolley;
  const tip = e => squeeze ? e.rest : e.rest.map((v, i) => v + e.need * e.way[i]);
  const prompt = tablet => coverPrompt(W, edge, spot, true, full, wait, tablet);
  const release = 'Release ' + (full ? W.use : W.grab).toLowerCase();
  press(enter.rest, false);
  assert.equal(press(enter.rest, true, true), squeeze);
  if (!squeeze) assert.equal(press(tip(enter), true), true);
  b.phase = 'entering'; b.hidden = spot.i; b.focus = null;
  assert.equal(press(tip(enter), true), null);
  b.phase = 'hidden';
  assert.equal(press(exit.rest, true), false);
  assert.equal(prompt(), wait + DISPATCH_BREAK + release);
  assert.equal(prompt(true), release);
  assert.equal(press(tip(exit), true), false);
  assert.equal(way.state().cur.d, 0);
  press(exit.rest, false);
  assert.equal(prompt(), wait);
  assert.equal(prompt(true), '');
  const key = (full ? W.use : W.grab).toLowerCase();
  const control = squeeze ? 'Exit: squeeze ' + key : 'Exit: ' + key + ' + slide ' + hand;
  for (const heading of [caseAlarm, coverWait([], true)])
    assert.equal(coverPrompt(W, edge, spot, true, full, heading), heading + DISPATCH_BREAK + control);
  const far = exit.rest.map((v, i) => i === 1 ? v + .5 : v);
  assert.equal(press(far, true, true), false);
  assert.equal(press(exit.rest, true), false);
  assert.equal(prompt(), wait + DISPATCH_BREAK + 'Missed · ' + release);
  assert.equal(prompt(true), 'Missed · ' + release);
  press(exit.rest, false);
  assert.equal(press(exit.rest, true, true), squeeze);
  if (!squeeze) assert.equal(press(tip(exit), true), true);
  way.hide();
}
// A closed hand that missed the slide mustn't get the same instruction
// as a confirmed grip. Read actual progress on both sides of the fabric.
function fittedSlide(h, W, hand, inside, full) {
  way.hide();
  const b = inside ? { phase: 'hidden', hidden: h.i }
    : { phase: 'free', focus: { kind: 'hide', o: h, open: true } };
  const { rest, way: dir, need } = way.edgeOf(h, inside ? 'out' : 'in');
  const move = (d, grab, closed = false) => {
    const grip = rest.map((x, i) => x + dir[i] * d);
    return way.step(b, { left: { grip } }, { grab, closed, at: grip });
  };
  const label = (heading, tablet) => coverPrompt(W, edge, h, inside, full, heading, tablet);
  const key = full ? W.use : W.grab;
  const held = key + ' held: slide ' + (h === rail && !inside ? 'right' : hand) + ' ';
  const alarm = h === sheets ? 'Repair: Cameras in Security office' : 'Repair: Motion sensor in Armour hall';
  move(0, false);
  const idle = label();
  if (inside) {
    assert.equal(label(wait), wait);
    assert.equal(label(wait, true), '');
  }
  move(.5, true, true);
  move(0, true);
  assert(label().startsWith('Release ' + key.toLowerCase()));
  if (inside) assert.equal(label(wait), wait + DISPATCH_BREAK + 'Missed · Release ' + key.toLowerCase());
  move(0, false);
  assert.equal(move(0, true, true), false);
  assert.equal(label(), held + (inside ? '15' : '20') + ' cm');
  assert.equal(move(need / 2, true), false);
  assert.equal(label(), held + (inside ? '8' : '10') + ' cm');
  if (inside) {
    assert.equal(label(alarm), alarm + DISPATCH_BREAK + held + '8 cm');
    assert.equal(label(alarm, true), held + '8 cm');
    const still = 'Release ' + key.toLowerCase() + ' to stay · 8 cm to exit';
    assert.equal(label(wait), wait + DISPATCH_BREAK + still);
    assert.equal(label(wait, true), still);
    const spotted = coverWait([], true);
    assert.equal(label(spotted), spotted + DISPATCH_BREAK + held + '8 cm');
    assert.equal(label(spotted, true), held + '8 cm');
    assert.equal(pauseUnderCover(h, source, full, true).handAction, held + '8 cm');
  }
  move(need / 2, false);
  assert.equal(label(), idle);
  if (inside) {
    assert.equal(label(wait), wait);
    assert.equal(label(alarm), alarm + DISPATCH_BREAK + 'Exit: ' + key.toLowerCase() + ' + slide ' + hand);
  }
  move(need / 2, true, true);
  move(need - .001, true);
  assert.equal(label(), held + '1 cm');
  assert.equal(move(need, true), true);
  assert(!label().includes('held'));
  assert.equal(move(need, true), false);
  way.hide();
}
underCover(WORDS.keys, null, tree, 'E');
underCover(WORDS.keys, null, wardrobe, 'E');
underCover(WORDS.keys, null, officeLocker, 'E');
underCover(WORDS.keys, null, lid, 'E');
underCover(WORDS.keys, null, shrine, 'E');
underCover(WORDS.keys, null, sheets, 'E');
underCover(WORDS.keys, null, booth, 'E');
underCover(WORDS.keys, null, sentry, 'E');
underCover(WORDS['keys, drag'], null, sentry, 'E');
underCover(WORDS['keys, drag'], null, van, 'E');
underCover(WORDS.keys, null, trolley, 'E');
turnAtExit(WORDS.keys, null);
assert.equal(coverPrompt(WORDS.keys, null, rail, false, false), 'E: hide in here (Cloakroom rail)');
assert.equal(coverPrompt(WORDS.keys, null, sentry, false, false), 'E: hide in here (Sentry box)');
assert.equal(coverPrompt(WORDS.keys, null, sentry, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, tent, false, false), 'E: hide in here (Campaign tent)');
assert.equal(coverPrompt(WORDS.keys, null, tent, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, lid, false, false), 'E: hide in here (Upright sarcophagus) · Opens loudly');
assert.equal(coverPrompt(WORDS.keys, null, lid, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, shrine, false, false), 'E: hide in here (Gilded shrine in the tomb)');
assert.equal(coverPrompt(WORDS.keys, null, shrine, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, confessional, false, false, '', false, true), 'E: hide in here (Confessional)');
assert.equal(coverPrompt(WORDS.keys, null, wardrobe, false, false), 'E: hide in here (Wardrobe) · Opens loudly');
assert.equal(coverPrompt(WORDS['keys, drag'], null, wardrobe, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, officeLocker, false, false), 'E: hide in here (Office locker) · Opens loudly');
assert.equal(coverPrompt(WORDS['keys, drag'], null, officeLocker, true, false), 'E: get out');
assert.equal(coverPrompt(WORDS.keys, null, sheets, false, false), 'E: hide in here (Among the sheeted figures)');
assert.equal(coverPrompt(WORDS['keys, drag'], null, sheets, true, false), 'E: get out');
for (const light of ['left', 'right']) {
  XR.hands.light = light;
  const W = wordsOf(source), hand = light === 'right' ? 'left' : 'right';
  leaveTrolley(W, light === 'right' ? 'X' : 'A');
  for (const code of ['H8', 'H9']) passControl(W, light === 'right' ? 'X' : 'A', code);
  keypadStop(W, hand);
  followSentry(W, light === 'right' ? 'X' : 'A');
  for (const degrees of [30, 45]) {
    const key = light === 'right' ? 'X' : 'A';
    followScaffold(W, key, degrees);
    followWorkshop(W, key, degrees);
    followWorkshop(W, key, degrees, false, hung);
    followWorkshop(W, key, degrees, true);
    followAlarm(W, key, degrees, 'J6', true);
    for (const code of ['J2', 'J6', 'J12']) followAlarm(W, key, degrees, code);
  }
  for (const crouch of [true, false]) for (const degrees of [30, 45]) {
    followStall(W, light === 'right' ? 'X' : 'A', crouch, degrees);
  }
  turnAtExit(W, edge);
  for (const spot of [tree, booth, van, trolley]) for (const full of [false, true]) holdThroughEntry(W, hand, full, spot);
  for (const h of [confessional, wardrobe, ...slides, officeLocker, lid, shrine, ...freight]) for (const inside of [false, true]) queuedGrip(W, h, inside);
  // A patrol takes priority until the stroke is complete.
  for (const h of [sentry, wardrobe, ...slides, officeLocker, lid, shrine, ...freight]) queuedGrip(W, h, true, wait);
  for (const spot of [van, trolley]) {
    underCover(W, edge, spot, 'squeeze ' + hand + ' grip');
    assert.equal(coverPrompt(W, null, spot, true, false, wait), wait);
    assert.equal(coverPrompt(W, null, spot, true, false, caseAlarm), caseAlarm + DISPATCH_BREAK + 'Exit: ' + W.use);
    assert.equal(coverPrompt(W, edge, spot, true, true, wait + ' · 5:59 / 6 AM', false, true),
      '5:59 / 6 AM' + DISPATCH_BREAK + 'Getting out');
  }
  underCover(W, edge, tree, hand + ' grip + slide ' + hand);
  underCover(W, edge, booth, hand + ' grip + slide ' + hand);
  for (const spot of [locker, sentry, stall, confessional, wardrobe, officeLocker, lid, shrine, ...freight]) {
    underCover(W, edge, spot, hand + ' grip + push');
    for (const full of [false, true]) {
      pullIn(W, spot, full);
      pushOut(W, spot, full);
    }
  }
  for (const h of [...slides, tent, curtain]) for (const inside of [false, true]) for (const full of [false, true])
    fittedSlide(h, W, hand, inside, full);
  underCover(W, edge, sheets, hand + ' grip + slide ' + hand);
  underCover(W, edge, tent, hand + ' grip + slide ' + hand);
  underCover(W, edge, curtain, hand + ' grip + slide ' + hand);
  assert.equal(coverPrompt(W, edge, tree, true, true, wait), wait);
  assert.equal(coverPrompt(W, edge, tree, true, true, wait, true), '');
  assert.equal(coverPrompt(W, edge, rail, false, false), W.grab + ': slide right to hide (Cloakroom rail)');
  assert.equal(coverPrompt(W, edge, rail, true, false), W.grab + ': slide ' + hand + ' to get out');
  assert.equal(coverPrompt(W, edge, tree, true, false), W.grab + ': slide ' + hand + ' to get out');
  assert.equal(coverPrompt(W, edge, keeper, false, false), W.grab + ': pull to hide (Inside the wolf diorama)');
  assert.equal(coverPrompt(W, edge, keeper, true, false), W.grab + ': push to get out');
  assert.equal(coverPrompt(W, edge, lid, false, false), W.grab + ': pull to hide (Upright sarcophagus) · Opens loudly');
  assert.equal(coverPrompt(W, edge, lid, true, false), W.grab + ': push to get out');
  assert.equal(coverPrompt(W, edge, shrine, false, false), W.grab + ': pull to hide (Gilded shrine in the tomb)');
  assert.equal(coverPrompt(W, edge, shrine, true, false), W.grab + ': push to get out');
  assert.equal(coverPrompt(W, edge, tent, false, false), W.grab + ': slide ' + hand + ' to hide (Campaign tent)');
  assert.equal(coverPrompt(W, edge, tent, true, false), W.grab + ': slide ' + hand + ' to get out');
  for (const inside of [false, true]) {
    const b = inside ? { phase: 'hidden', hidden: sentry.i } : { phase: 'free', focus: { kind: 'hide', o: sentry, open: true } };
    const bar = way.edgeOf(sentry, inside ? 'out' : 'in').rest;
    const high = [bar[0], bar[1] + 0.6, bar[2]];
    const move = (grip, grab, closed = false) => way.step(b, { left: { grip } }, { grab, closed, at: grip });
    const text = full => coverPrompt(W, edge, sentry, inside, full);
    assert(coverPrompt(W, edge, curtain, inside, false).includes('slide ' + hand));
    way.hide();
    move(high, false);
    const idle = text(false);
    assert.equal(idle, W.grab + (inside ? ': push to get out' : ': pull to hide (Sentry box)'));
    move(high, true, true);
    assert.equal(text(false), idle);
    move(bar, true);
    assert(!way.holds());
    for (const full of [false, true]) {
      const button = hand + (full ? ' trigger' : ' grip');
      assert.equal(text(full), 'Release ' + button + '. Squeeze again on the bar.');
      if (inside) assert.equal(pauseUnderCover(sentry, source, full, true).handAction, text(full));
      const miss = 'Missed · Release ' + button;
      assert.equal(coverPrompt(W, edge, sentry, inside, full, wait), inside ? wait + DISPATCH_BREAK + miss : text(full));
      assert.equal(coverPrompt(W, edge, sentry, inside, full, wait, true), inside ? miss : text(full));
      assert(!coverPrompt(W, edge, curtain, inside, full).includes('Release'));
      assert(!coverPrompt(W, edge, sentry, !inside, full).includes('Release'));
    }
    move(bar, false);
    assert.equal(text(false), idle);
    move(bar, true, true);
    assert(way.holds());
    assert.equal(text(false), W.grab + (inside ? ' held: push 15 cm' : ' held: pull 20 cm'));
  }
}
console.log('Cover prompts: keyboard, both hands, word-only routes to the Staff phone and locker, Reset, booth or striped trolley, keypad and sentry box, tap and stall, PA to scaffold, 30°/45° snap, trolley and cupboard grips, crouch, sidesteps, backing away, early reach, closed cover, slides, regrip and queued exits through pause passed.');
