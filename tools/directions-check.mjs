// node tools/directions-check.mjs — the playable grid and alarm list, no renderer.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { makeDirections, makeFirstWarning, makeTabletWarning, makeRouteReminder, clearForNotice, noticeInView, dispatch, arrowAngle, pausedWarning, coverGoal, coverHeading, coverWait, coverStatus, coverDeparture, passingWarning, signRoute, DISPATCH_BREAK } from '../src/game/directions.js';
import { outageGuide } from '../src/game/tablet.js';
import { pauseInfo } from '../src/game/pause.js';
import { makeBody } from '../src/game/body.js';
import { blankIntent, WORDS } from '../src/game/input.js';
import { clockText, makeCoverSignal } from '../src/game/session.js';
import { BODY_DT, RULES_DT } from '../src/core/time.js';
import { brushDistance } from '../src/core/display-contact.js';
import { makeWorld, createSim } from '../src/sim/night.js';
import { makePaths } from '../src/sim/paths.js';

const nav = JSON.parse(read('data/nav.json'));
const map = JSON.parse(read('data/map.json'));
const sight = new Uint8Array(read('data/sight.u8')), free = new Uint8Array(read('data/free.u8'));
const sim = createSim(makeWorld({ nav, sight, paths: makePaths(nav) }));
const rules = JSON.parse(read('config/rules.json'));
const floor = makeBody({ nav, map, free, sight, rules });
const { jobs } = floor;
const directions = makeDirections(nav, sim, floor);
const restrooms = floor.makers.filter(m => m.code === 'N32' || m.code === 'N33');
const workshop = floor.makers.filter(m => m.code === 'N6' || m.code === 'N7');
const corridor = floor.makers.filter(m => ['N12', 'N13', 'N14'].includes(m.code));
const grate = floor.makers.find(m => m.code === 'N11');
const staff = floor.makers.filter(m => m.code === 'N9' || m.code === 'N10');
const court = floor.makers.filter(m => m.code === 'N18' || m.code === 'N19');
const pottery = floor.makers.filter(m => ['N22','N23'].includes(m.code));
const gallery = floor.makers.filter(m => ['N24','N25','N26'].includes(m.code));
const freight = floor.makers.filter(m => ['N4','N5'].includes(m.code));
const dock = floor.makers.filter(m => ['N1','N2','N3'].includes(m.code));
const hazards = [...restrooms, ...workshop, ...corridor, grate, ...staff, ...court, ...pottery, ...gallery, ...freight, ...dock];
assert.equal(hazards.length, 22);
function clearOfNoise(x, z) {
  for (const m of hazards) {
    assert(brushDistance(m, x, z) > m.knock + nav.res, 'directions brush ' + m.name);
  }
}
const night = { jobs: [], t: 28 };
const body = { jobs, phase: 'free', x: 23, z: 37.4, yaw: Math.PI / 2 };
const session = { night, body, cfg: { jobs: { count: 3 } }, roomName: j => map.rooms.find(r => r.id === j.room).name };
// At the Service door, an oblique walk clears the jamb partway through
// the last cell. Input batching must not add a turn back to the right.
for (const steps of [1, 3, 15]) {
  const way = makeDirections(nav, sim, floor);
  const alarm = { jobs: [{ code: 'J6', fixedAt: -1 }] };
  const p = { ...body, x: 9.02662, z: 12.420944, yaw: 3 * Math.PI / 4 };
  const start = way(p, alarm);
  assert.equal(start.door, 'D10');
  assert.equal(start.turn, 'Ahead');
  const stride = .25 / Math.SQRT2 / steps;
  for (let i = 0; i < steps; i++) {
    p.x -= stride; p.z += stride;
    way(p, alarm);
  }
  assert.equal(way(p, alarm).turn, 'Bear left');
  p.yaw += Math.PI / 8;
  assert.equal(way(p, alarm).turn, 'Ahead');
}
// In the court, look at a cast while backing toward the hazard. Warn
// about the stride, not the gaze, and only while it can make a sound.
for (const m of court) {
  const name = m.code === 'N18' ? 'Mop bucket' : 'Plaster bust';
  const view = { ...body, x: m.x, z: m.z + 2, yaw: 0 };
  const n = { jobs: [], t: 28, nmDone: [] };
  const say = (key, change = {}) => {
    const player = { ...view, ...change };
    return dispatch({ ...session, night: n }, player, directions(player, n), key)?.text ?? '';
  };
  assert(floor.ok(view.x, view.z));
  assert.equal(say('Tab'), name + ' ahead' + DISPATCH_BREAK + 'Hold Z to sneak');
  for (const key of ['X', 'A']) {
    assert.equal(say(key, { yaw: Math.PI, px: view.x, pz: view.z + .05, pace: 'run' }),
      name + ' ahead' + DISPATCH_BREAK + 'Half tilt to sneak');
  }
  for (const change of [{ px: view.x, pz: view.z - .05 }, { yaw: Math.PI }, { pace: 'sneak' },
    { crouch: true }, { tablet: true }, { prompt: 'Grip' }]) assert.equal(say('X', change), '');
  n.nmDone[m.i] = 34;
  assert.equal(say('X'), '');
  n.t = 34;
  assert.equal(!!say('X'), m.code === 'N18');
}
for (const [m,x,z,yaw,name] of [[dock[0],7,6.1,-Math.PI/2,'Pallet jack'],
    [dock[1],2.8,9.2,Math.PI/2,'Oil drum'],[dock[2],11.3,6.5,Math.PI,'Bottles']]) {
  const view = { ...body, x,z,yaw };
  assert.equal(directions(view,night).dockAhead,m.code);
  assert.match(dispatch(session,view,directions(view,night),'Tab').text,new RegExp(name+' ahead.*Hold Z'));
  assert.match(dispatch(session,view,directions(view,night),'X').text,new RegExp(name+' ahead.*Half tilt'));
  assert.equal(directions({...view,yaw:yaw+Math.PI,px:x+.06*Math.sin(yaw),pz:z+.06*Math.cos(yaw)},night).dockAhead,m.code);
  assert(!directions({...view,pace:'sneak'},night).dockAhead);
  assert(!directions(view,{...night,nmDone:{[m.i]:night.t-1}}).dockAhead);
  assert(!dispatch(session,{...view,tablet:true},directions(view,night),'X'));
}
for (const [m,x,z,name] of [[freight[0],22.1,5.5,'Crockery'],[freight[1],18.8,7.8,'Frames']]) {
  const view = { ...body, x,z,yaw:0 };
  assert.match(dispatch(session,view,directions(view,night),'Tab').text,new RegExp(name+' ahead.*Hold Z'));
  assert.match(dispatch(session,view,directions(view,night),'X').text,new RegExp(name+' ahead.*Half tilt'));
  assert(!directions({...view,pace:'sneak'},night).storageAhead);
  assert(!directions(view,{...night,nmDone:{[m.i]:night.t-1}}).storageAhead);
}
{
  const view = { ...body, x:43.4, z:37.4, yaw:Math.PI };
  const tray = gallery.find(m => m.code === 'N26');
  assert.match(dispatch(session,view,directions(view,night),'Tab').text,/Glasses ahead.*Hold Z/);
  assert.match(dispatch(session,view,directions(view,night),'X').text,/Glasses ahead.*Half tilt/);
  assert(!directions({...view,pace:'sneak'},night).galleryAhead);
  tray.moved=true;
  assert(!directions(view,night).galleryAhead);
  tray.moved=false;
}
const route = () => directions(body, night);
assert.deepEqual(route(), { room: 'office', here: 'Security office' });
const drag = WORDS['keys, drag'].look;
{
  const intro = (t, hint, key = 'Tab', change = {}, nightNo = 1, retry = false) =>
    dispatch({ ...session, nightNo, retry, night: { jobs: [], t } }, { ...body, ...change }, route(), key, false, hint)?.text;
  for (const [n, retry, label] of [[1, false, 'Night 1'], [1, true, 'Night 1 (retry)'], [2, false, 'Night 2']]) {
    const heading = label + ' · Security office';
    assert.deepEqual(intro(3.75, drag, 'Tab', {}, n, retry).split(DISPATCH_BREAK),
      [heading, 'Tab for cameras and alarms', 'P to pause']);
    for (const [key, pause] of [['X', 'A'], ['A', 'X']])
      assert.deepEqual(intro(3.75, null, key, {}, n, retry).split(DISPATCH_BREAK),
        [heading, key + ' for cameras, ' + pause + ' to pause']);
  }
  assert.match(intro(5, null), /P to pause/);
  assert.equal(intro(4, drag), drag);
  assert.equal(intro(5, ''), undefined);
  assert.equal(intro(8, drag), undefined);
  for (const key of ['Tab', 'X', 'A']) assert(intro(5, null, key).includes(key + ' for cameras'));
  for (const key of ['X', 'A']) assert.equal(intro(5, drag, key), intro(5, null, key));
  for (const state of [{ tablet: true }, { prompt: 'E: Hide' }, { phase: 'hidden' }, { loadMoving: true }])
    assert.equal(intro(5, drag, 'Tab', state), undefined);
}
night.jobs.push({ code: 'J4', brokeAt: 26, fixedAt: -1 });
assert.equal(route().next, 'Lobby');
assert.equal(route().turn, 'Behind you');
const back = route().bearing;
assert.match(dispatch(session, body, route(), 'Tab').text, /Burst pipe in Storage.*Behind you: Lobby/);
assert.match(dispatch(session, body, route(), 'Tab', true, drag).text, /Behind you: Lobby/);
assert.equal(dispatch(session, body, route(), 'X').route, true);
const message = () => dispatch(session, body, route(), 'X');
const notice = () => message()?.text ?? '';
assert.equal(message().repair, undefined);
for (const [key, value] of [['tablet', true], ['phase', 'entering'], ['phase', 'exiting'], ['prompt', 'Grip to hide'], ['loadMoving', true]]) {
  const before = body[key];
  body[key] = value;
  assert.equal(notice(), '');
  body[key] = before;
}
// The exit prompt stays available; the notice must not send the player
// out of cover, reopen the tablet, repeat a repair, or outlive the alert.
const covered = { ...body, phase: 'hidden', prompt: 'Left grip: push to get out' };
{
  const attempt = { ...session, clock: '12:00 AM', night: { jobs: [], result: { jobsFixed: 0 } } };
  const exit = 'Exit: left grip + push';
  function expectGoal(heading, compact) {
    assert.equal(coverGoal(attempt), heading);
    const prompt = heading + DISPATCH_BREAK + exit;
    assert.deepEqual(coverStatus(prompt), { heading, exit, danger: false, compact });
    assert.equal(pausedWarning({ hidden: 1, prompt }), null);
  }
  expectGoal('12:00 AM · No active alarms', 'No alarms');
  const first = { code: 'J3', fixedAt: -1 }, second = { code: 'J6', fixedAt: -1 };
  attempt.night.jobs.push(first, second);
  expectGoal('Repair: Climate alarm in Workshop', 'Climate alarm in Workshop');
  const workshop = { code: 'J3', turn: 'Behind you', next: 'Workshop' };
  const fromCover = (line, route = workshop, heading = coverGoal(attempt)) =>
    coverDeparture(coverStatus(heading + DISPATCH_BREAK + line), route);
  const grip = 'Exit: squeeze left grip';
  const direct = { heading: 'Climate alarm', compact: 'Climate alarm in Workshop',
    exit: grip, danger: false, turn: 'Behind you: Workshop' };
  assert.deepEqual(fromCover(grip), direct);
  assert.deepEqual(fromCover('Getting out'), { ...direct, exit: 'Getting out' });
  assert.deepEqual(fromCover('Exit: E', { ...workshop, turn: 'Ahead' }),
    { ...direct, exit: 'Exit: E', turn: 'Ahead: Workshop' });
  assert.deepEqual(fromCover(exit, { ...workshop, turn: 'Right', next: 'Service corridor' }),
    { ...direct, exit, heading: 'Climate alarm in Workshop', turn: 'Right: Service corridor' });
  for (const heading of ['Danger · Stay hidden', 'Spotted · Get out', '12:12 AM · No active alarms', '5:59 AM · Survive until 6 AM'])
    assert.equal(fromCover(grip, workshop, heading), null);
  for (const line of ['Release left grip', 'Left grip held: push 8 cm', ''])
    assert.equal(fromCover(line), null);
  for (const route of [null, { ...workshop, code: 'J6' }, { ...workshop, next: '' }, { ...workshop, turn: '' }])
    assert.equal(fromCover(grip, route), null);
  first.fixedAt = 120; attempt.night.result.jobsFixed++;
  assert.equal(fromCover(grip), null, 'no stale Workshop turn when the next alarm takes over');
  expectGoal('Repair: Motion sensor in Armour hall', 'Motion sensor in Armour hall');
  second.fixedAt = 420; attempt.night.result.jobsFixed++;
  attempt.clock = '3:36 AM';
  expectGoal('3:36 AM · No active alarms', 'No alarms');
  assert.equal(coverGoal({ ...attempt, cfg: { exit: true, jobs: { count: 3 } } }), '');
  assert.equal(coverGoal({ ...attempt, cfg: { jobs: { count: 0 } } }), '');
  const tap = { code: 'J12', fixedAt: -1 };
  attempt.night.jobs.push(tap);
  expectGoal('Repair: Tap in Restrooms', 'Tap in Restrooms');
  tap.fixedAt = 598; attempt.night.result.jobsFixed++;
  attempt.clock = '5:15 AM';
  expectGoal('5:15 AM · Survive until 6 AM', '5:15 / 6 AM');
  attempt.night.done = true;
  assert.equal(coverGoal(attempt), '');
}
{
  // Leave cover without raising the tablet. Use the live shift clock,
  // including the last tick when the rules have already called dawn.
  const fixes = ['J2', 'J6', 'J12'].map((code, i) => ({ code, brokeAt: 40 + i * 240, fixedAt: 80 + i * 240 }));
  const shift = { t: 710, jobs: fixes, result: { jobsFixed: 3 } };
  const run = { ...session, night: shift, cfg: rules, get clock() { return clockText(shift.t, this.cfg.night); } };
  const check = (key = 'X', change = {}, guide = {}) => dispatch(run, { ...body, ...change }, guide, key);
  for (const key of ['X', 'A', 'Tab']) {
    shift.t = 709.75;
    assert.equal(check(key), null);
    for (const [t, minute] of [[710, '55'], [715.5, '57'], [716, '58'], [719.5, '59']]) {
      shift.t = t;
      const text = '5:' + minute + ' AM · Survive until 6 AM';
      assert.equal(coverGoal(run), text);
      assert.deepEqual(check(key), { text, dawnCue: true });
    }
    for (const change of [{ tablet: true }, { prompt: 'Grip to hide' }, { loadMoving: true },
      { phase: 'entering' }, { phase: 'hidden' }, { phase: 'exiting' }])
      assert.equal(check(key, change), null);
    assert.match(check(key, {}, { grateAhead: true }).text, /^Loose grate ahead/);
    assert.equal(check(key, {}, { cover: { code: 'H23', name: 'Middle stall', turn: 'Left' } }).cover, 'H23');
    const cue = check(key);
    assert.equal(noticeInView(body, body.yaw, [], cue, true), null, 'tablet is still lowering');
    const close = { awake: true, x: body.x, z: body.z - 2 };
    assert.equal(noticeInView(body, body.yaw, [close], cue, false), null);
    assert.equal(noticeInView(body, body.yaw, [], cue, false), cue);
  }
  shift.t = 719.75; shift.done = true;
  assert.equal(check(), null);
  shift.done = false; shift.t = 716;
  run.cfg = { ...rules, exit: true };
  assert.equal(check(), null);
  run.cfg = rules;
  const last = fixes.pop();
  assert.equal(check(), null, 'not all alarms have sounded');
  fixes.push({ ...last, fixedAt: -1 });
  assert.equal(check(), null, 'an unresolved alarm still owns the night');
  fixes[2].fixedAt = 715;
  assert.equal(check().repair, 'J12', 'last repair confirmation wins');
  shift.t = 719;
  assert.equal(check().text, '5:59 AM · Survive until 6 AM');
}
{
  const pulse = { what: 'heartbeat', hiding: true, hunted: false };
  const music = (...ids) => ({ what: 'music', near: ids.map(who => ({ who })) });
  const wait = 'Danger · Stay hidden';
  const hiding = { hidden: 1, prompt: wait + DISPATCH_BREAK + 'Exit: left grip + push' };
  assert.equal(coverStatus(hiding.prompt).compact, 'Wait');
  const pauseWait = { objective: 'Danger', action: 'Stay hidden', desktop: 'Stay hidden' };
  assert.deepEqual(coverStatus(wait), { heading: wait, exit: '', danger: true, compact: 'Wait' });
  assert.deepEqual(pausedWarning({ hidden: 1, prompt: wait }), pauseWait);
  assert.equal(coverStatus(''), null);
  assert.equal(coverStatus('Getting out'), null);
  assert.equal(coverStatus('Exit: left grip + push'), null);
  for (const time of ['12:58', '5:15', '5:57', '5:59']) {
    const heading = time + ' AM · Survive until 6 AM', exit = 'Exit: right trigger + slide right';
    const prompt = heading + DISPATCH_BREAK + exit;
    assert.deepEqual(coverStatus(prompt), { heading, exit, danger: false, compact: time + ' / 6 AM' });
    assert.equal(pausedWarning({ hidden: 1, prompt }), null);
    const watch = coverHeading(wait, heading);
    assert.deepEqual(coverStatus(watch), { heading: watch, exit: '', danger: true, compact: 'Wait · ' + time + ' / 6 AM' });
    assert.deepEqual(pausedWarning({ hidden: 1, prompt: watch }), pauseWait);
    const watched = watch + DISPATCH_BREAK + exit;
    assert.deepEqual(coverStatus(watched), { heading: wait + ' · ' + time + ' / 6 AM', exit,
      danger: true, compact: 'Wait · ' + time + ' / 6 AM' });
    assert.deepEqual(pausedWarning({ hidden: 1, prompt: watched }), pauseWait);
    assert.equal(coverHeading(coverWait([], true), heading), 'Spotted · Get out');
  }
  // The creature track includes information for spatial playback. It
  // must not give away a search outside the warning music.
  assert.equal(coverWait([music(), pulse, { what: 'creature', who: 'listener', mode: 'search', far: 1 }]), '');
  assert.equal(coverWait([{ ...pulse, hunted: true }]), wait);
  assert.equal(coverWait([{ what: 'sting', who: 'listener' }, pulse]), wait);
  // No instant reversal at the edge of the music. The renewed warning,
  // a discovery and the end of this stay each cancel a pending fade.
  const signal = makeCoverSignal();
  const hear = (t, tracks = [], hidden = true, found = false) =>
    signal([music(...tracks), pulse], hidden, found, t);
  const idle = { wait: '', faded: false }, watching = { wait, faded: false };
  assert.deepEqual(hear(0), idle);
  assert.deepEqual(hear(.25, ['statue']), watching);
  assert.deepEqual(hear(.5), watching);
  assert.deepEqual(hear(1), watching);
  assert.deepEqual(hear(1.25, ['lamp']), watching);
  assert.deepEqual(hear(1.5), watching);
  const faded = hear(2.25);
  assert.deepEqual(faded, { wait: '', faded: true });
  const pa = { code: 'J9', turn: 'Right', next: 'Paintings' };
  const cue = line => coverDeparture(coverStatus('Repair: PA in Sculpture court' + DISPATCH_BREAK + line), pa, faded.faded);
  const push = 'Exit: left grip + push';
  assert.deepEqual(cue(push), { heading: 'Warning faded', compact: 'Warning faded',
    turn: 'Right: Paintings', exit: push, danger: false });
  assert.equal(cue('Getting out').heading, 'PA in Sculpture court');
  assert.equal(cue('Left grip held: push 7 cm'), null);
  assert.equal(cue('Release left grip'), null);
  assert.deepEqual(hear(4.75), idle);
  assert.deepEqual(hear(5, ['listener']), watching);
  assert.deepEqual(hear(5.25), watching);
  assert.deepEqual(hear(6), faded);
  assert.deepEqual(hear(6.25, ['statue']), watching);
  assert.deepEqual(hear(6.5, [], true, true), { wait: 'Spotted · Get out', faded: false });
  assert.deepEqual(hear(6.75, [], false), idle);
  assert.deepEqual(hear(7), idle);
  assert.deepEqual(hear(7.25, ['lamp']), watching);
  assert.deepEqual(hear(7.5, [], false), idle);
  assert.deepEqual(hear(8.5), idle);
  for (const track of [music('listener'), music('lamp'), music('statue'), music('listener', 'lamp')]) {
    const cue = coverWait([track, pulse]);
    assert.equal(cue, wait);
    assert.equal(dispatch({ ...session, coverWait: cue }, covered, route(), 'X'), null);
  }
  for (const tablet of [false, true]) {
    assert.deepEqual(pausedWarning({ ...hiding, tablet }), { objective: 'Danger', action: 'Stay hidden', desktop: 'Stay hidden' });
  }
  assert.equal(pausedWarning({ ...hiding, hidden: 0.6 }), null);
  assert.equal(pausedWarning({ hidden: 1, prompt: covered.prompt }), null);
  const glow = makeTabletWarning();
  glow.hear([music('lamp')]);
  const raised = { ...covered, tablet: true, torch: false };
  const { warning, escape } = glow.panel(raised, 'X');
  assert.equal(escape.coverAction, 'light');
  assert.deepEqual(pausedWarning({ hidden: 1, prompt: 'Exit: left grip + push', tablet: true,
    tabletWords: { warning, escapeHeading: escape.heading } }, null, glow, raised),
    { objective: 'Stay hidden', action: 'Tablet glow · X to close', desktop: 'Tablet glow · Tab to close' });
  glow.hear([music('listener', 'lamp')]);
  assert.deepEqual(glow.panel(raised, 'X'), { warning: wait, escape: { heading: 'Danger', coverAction: 'wait' } });
  const leaving = { ...raised, exitQueued: true };
  for (const key of ['X', 'A', 'Tab']) {
    assert.deepEqual(glow.panel(leaving, key), { warning: 'Getting out', escape: {} });
    assert.equal(pausedWarning({ ...hiding, tablet: true, tabletWords: { warning: 'Getting out' } }, null, glow, leaving), null);
  }
  assert.deepEqual(glow.panel({ ...leaving, tablet: false }, 'X'), { warning: null });
  // Only confirmed discovery overrides the guard's mix. Darkness,
  // changing hands and overlapping tracks can't bring the wait back.
  const found = 'Spotted · Get out', exit = 'Exit: left grip + push';
  const prompt = found + DISPATCH_BREAK + exit;
  assert.deepEqual(coverStatus(prompt), { heading: found, exit, danger: true, compact: 'Spotted' });
  const leave = { objective: 'Spotted', exit: true };
  assert.deepEqual(pausedWarning({ hidden: 1, prompt }), leave);
  const underway = { objective: 'Spotted', action: 'Getting out', desktop: 'Getting out' };
  const committed = 'Spotted' + DISPATCH_BREAK + 'Getting out';
  assert.deepEqual(coverStatus(committed), { heading: 'Spotted', exit: 'Getting out', danger: true, compact: 'Spotted' });
  assert.deepEqual(pausedWarning({ hidden: 1, prompt: committed }, null, glow, leaving), underway);
  assert.equal(pausedWarning({ hidden: .6, prompt }), null);
  for (const sounds of [[music('lamp')], [music('statue')], [music('listener', 'lamp')], [pulse]]) {
    const line = coverWait(sounds, true);
    assert.equal(line, found);
    assert.equal(dispatch({ ...session, coverWait: line }, covered, route(), 'X'), null);
    glow.hear(sounds, line);
    for (const key of ['X', 'A', 'Tab']) {
      const { warning, escape } = glow.panel({ ...raised, torch: key !== 'A' }, key);
      assert.equal(warning, key === 'Tab' ? 'Spotted · E to get out' : found);
      assert.deepEqual(escape, { heading: 'Spotted', coverAction: 'exit' });
      assert.deepEqual(pausedWarning({ hidden: 1, prompt: exit, tablet: true, tabletWords: { warning } }), leave);
      const queued = glow.panel(leaving, key);
      assert.deepEqual(queued, { warning: 'Spotted · Getting out', escape: {} });
      assert.deepEqual(pausedWarning({ hidden: 1, tablet: true, tabletWords: queued }, null, glow, leaving), underway);
    }
  }
  glow.hear([pulse], '');
  assert.equal(glow.read(raised, 'X'), null);
  assert.equal(glow.read(leaving, 'X'), 'Getting out');

  // A confirmed discovery and its pursuit must belong to the same
  // stay. The lamp's music by itself isn't an order to start running.
  const live = { ...pulse, hunted: true }, lamp = { what: 'sting', who: 'lamp' };
  const outside = [music('lamp'), { ...live, hiding: false }];
  const out = { what: 'out of hiding' }, entering = { what: 'in hiding' };
  const controls = { sprintHeld: false, stickCrouch: false };
  const guard = { phase: 'free', x: 0, z: 0, pace: 'still', holding: -1, tablet: true };
  const getOut = { ...guard, phase: 'exiting' };
  const warned = () => {
    const w = makeTabletWarning(null, null, () => controls);
    w.hear([music('lamp'), live, lamp], found);
    w.hear([music('lamp'), live], found);
    return w;
  };
  const chase = warned();
  assert(chase.escaping);
  assert.deepEqual(chase.panel(getOut, 'A'), { warning: 'Run: click tilted left stick', escape: { heading: 'The Lamplighter found you' } });
  assert.equal(chase.read(getOut, 'Tab'), 'Hold Shift to run');
  controls.sprintHeld = true;
  assert.equal(chase.read(getOut, 'X'), 'Run around a corner');
  chase.hear([...outside, out], '');
  assert.equal(chase.read(guard, 'X'), 'Run around a corner');
  assert.equal(chase.onFoot(guard, () => 'X'), null);
  controls.sprintHeld = false;
  assert.equal(chase.read(guard, 'X'), 'Run: click tilted left stick');
  assert.equal(chase.read({ ...guard, crouch: true }, 'X'), 'Stand up to run');
  controls.stickCrouch = true;
  assert.equal(chase.read({ ...guard, crouch: true }, 'A'), 'Stand: click right stick');
  assert.equal(chase.read({ ...guard, crouch: true }, 'Tab'), 'C: stand up to run');
  chase.hear(outside, '');
  for (const [key, control] of [['X','Right trigger'], ['A','Left trigger'], ['Tab','F']]) {
    const running = { ...guard, torch: true, pace: 'run' };
    const panel = chase.panel(running, key);
    assert.equal(panel.warning, control + ': beam off');
    assert.equal(panel.escape.bearing, undefined);
    const feet = { ...running, tablet: false, torch: false };
    const hint = chase.onFoot(feet, () => key);
    assert.equal(hint.text, 'The Lamplighter found you' + DISPATCH_BREAK + 'Run around a corner');
    const near = [{ awake: true, x: 0, z: 1.7 }];
    assert(clearForNotice(feet, 0, near, hint));
    assert(!clearForNotice(feet, Math.PI, near, hint));
    assert.equal(pausedWarning({ hunterCue: true, said: hint.text }, hint).action, 'Run around a corner');
    // The guard runs backwards past the bronze crate, then turns at
    // the Restrooms. Keep a clear view when the hunter is in front.
    for (const marker of [
      { focus: { kind: 'hide', open: false }, prompt: 'Lid screwed down. Try the scaffold past the bucket' },
      { focus: { kind: 'switch', canLight: true }, prompt: 'Light on' },
    ]) {
      const past = { ...feet, ...marker };
      assert.equal(chase.onFoot(past, () => key).text, hint.text);
      assert(passingWarning(past, hint));
      assert(!clearForNotice(past, Math.PI, near, hint));
      for (const change of [{ pace: 'still' }, { pace: 'walk' }, { pace: 'sneak' }, { holding: 0 }, { loadMoving: true },
        { focus: { kind: 'switch' }, prompt: 'Light off' }, { focus: { kind: 'job' }, prompt: 'Repair' },
        { focus: { kind: 'hide', open: true }, prompt: 'Pull to hide (Middle stall)' }]) {
        const action = { ...past, ...change };
        assert.equal(chase.onFoot(action, () => key), null);
        assert(!passingWarning(action, hint));
      }
    }
    for (const hide of [{prompt: 'Grip'}, {holding: 2}, {loadMoving: true}])
      assert.equal(chase.onFoot({ ...feet, ...hide }, () => key), null);
  }
  const reminder = makeRouteReminder();
  const line = { code: 'J8', room: 'storage' };
  const step = { ...guard, tablet: false, pace: 'run' };
  // At the final PA pull both themes are playing, but only the
  // Lamplighter sounds a new chase. Music alone can't start it.
  const court = [music('statue', 'lamp'), { ...live, hiding: false }];
  const bronze = { what: 'sting', who: 'statue' };
  {
    const open = floor.hides.map(h => h.code === 'H23');
    const alarm = makeTabletWarning(null, null, () => controls, b => directions.stallEscape(b, open));
    alarm.hear([...court, lamp], '', true);
    // One eastbound sprint. Looking back is not the same as turning
    // around and running back. These are body poses, not the last route.
    const run = (x, degrees, z = 37.5) => ({ ...step, x, px: x - .06, z, pz: z, yaw: degrees * Math.PI / 180 });
    const lobby = run(29.38, 90);
    const action = (b, key = 'X') => alarm.onFoot(b, () => key)?.text.split(DISPATCH_BREAK)[1];
    for (const [b, line] of [
      [run(22, 270), 'Restrooms ahead'], [run(26.58, 90), 'Restrooms behind you'],
      [lobby, 'Restrooms behind you'], [run(31.72, 0), 'Restrooms on your right'],
      [run(32.98, 180), 'Restrooms on your left'], [run(34.31, 120), 'Middle stall on your left'],
      [run(34.31, 270), 'Middle stall on your right'], [run(36.51, 169.5), 'Middle stall ahead'],
      [{ ...run(36.49, 180, 37.72), px: 36.5, pz: 37.66 }, 'Middle stall ahead'],
    ]) {
      assert.equal(action(b), line);
      assert.equal(alarm.panel({ ...b, tablet: true }, 'A').warning, line);
      const hint = alarm.onFoot(b, () => 'X');
      assert.equal(pausedWarning({ hunterCue: true, said: hint.text }, hint).desktop, line);
    }
    for (const b of [run(19, 90), run(29, 90, 36), run(37.6, 180),
        { ...lobby, px: 29.44 }, { ...lobby, px: lobby.x }, { ...lobby, pz: 37.3 }])
      assert.equal(action(b), 'Run around a corner');
    for (const [key, torch] of [['X', 'Right trigger'], ['A', 'Left trigger'], ['Tab', 'F']]) {
      assert.equal(action({ ...lobby, torch: true }, key), torch + ': beam off');
      assert.equal(action({ ...run(36.5, 180, 37.95), focus: { kind: 'hide', open: true },
        prompt: 'Pull to hide (Middle stall)' }, key), undefined);
    }
    assert(!clearForNotice(lobby, lobby.yaw, [{ awake: true, x: 25, z: 37.5 }], alarm.onFoot(lobby, () => 'X')));
    open.fill(false);
    assert.equal(action(lobby), 'Run around a corner');
    assert.equal(action(run(34.31, 120)), 'Run around a corner');
    alarm.hear([], '');
    assert.equal(action(lobby), undefined);
  }
  for (const [sounds, lit] of [[court, true], [[...court, lamp], false],
    [[...court, lamp, bronze], true], [[music('lamp'), pulse, lamp], true],
    [[music('statue'), live, lamp], true]]) {
    const w = makeTabletWarning();
    w.hear(sounds, '', lit);
    assert(!w.escaping);
    w.hear(court, '', true);
    assert(!w.escaping);
  }
  for (const end of [[live], [music('statue'), live], [...court, bronze],
    [...court, entering], [...court, { what: 'hunt ends', who: 'lamp' }]]) {
    const w = makeTabletWarning();
    w.hear([music('statue'), live, bronze], '');
    assert(w.statueChasing);
    w.hear([...court, lamp], '', true);
    assert(w.escaping && !w.statueChasing);
    assert.equal(w.read(guard, 'Tab'), 'Hold Shift to run');
    assert.equal(w.onFoot({ ...guard, tablet: false }, () => 'A').text,
      'The Lamplighter found you' + DISPATCH_BREAK + 'Run: click tilted left stick');
    w.hear([music('lamp', 'statue'), live], '', true);
    assert.equal(w.onFoot(step, () => 'X').text,
      'The Lamplighter found you' + DISPATCH_BREAK + 'Run around a corner');
    assert(!w.onFoot({ ...step, prompt: 'Left grip' }, () => 'X'));
    w.hear(end, '', true);
    w.hear(court, '', true);
    assert(!w.escaping);
  }
  assert(!reminder(step, night, line, false, chase.escaping));
  // The guard can outrun the theme while the hunter is still searching.
  // Restore both the repair bearing and the on-foot reminder on that tick.
  const distant = [music(), { ...live, hiding: false }];
  chase.hear(distant, '');
  assert(!chase.escaping && !chase.onFoot(step, () => 'X'));
  assert.deepEqual(chase.panel(guard, 'X'), { warning: null });
  assert(reminder(step, night, line, false, chase.escaping));
  for (const end of [[], distant, [music('lamp'), pulse], [...outside, entering],
    [...outside, { what: 'hunt ends', who: 'lamp' }], [live, music('lamp','listener')]]) {
    const w = warned();
    w.hear([...outside, out], '');
    assert(w.escaping);
    w.hear(end, '');
    w.hear(outside, '');
    assert(!w.escaping);
  }
  for (const [sounds, line] of [[[music('lamp'), live], found], [[live, lamp], wait],
    [[live, { what: 'sting', who: 'statue' }], found]]) {
    const w = makeTabletWarning();
    w.hear(sounds, line);
    if (line === found) assert.equal(w.read(getOut, 'A'), 'Leaving cover');
    w.hear([...outside, out], '');
    assert(!w.escaping);
  }
}
for (const key of ['X', 'A', 'Tab']) {
  const alarm = () => dispatch(session, covered, route(), key)?.text;
  assert.equal(alarm(), 'Burst pipe in Storage   ·   ' + key + ': tablet');
  assert(!dispatch(session, covered, route(), key).route);
  const prefix = coverGoal(session) + DISPATCH_BREAK;
  const idle = key === 'Tab' ? 'Exit: E' : 'Exit: ' + (key === 'X' ? 'left' : 'right') + ' grip + push';
  for (const line of [idle, 'Getting out', 'Left grip held: push 5 cm', 'Release left grip. Retry.']) {
    const guard = { ...covered, prompt: prefix + line };
    assert.equal(dispatch(session, guard, route(), key), null);
    const plan = coverDeparture(coverStatus(guard.prompt), route());
    if (line === idle || line === 'Getting out') assert.equal(plan.exit, line);
    else assert.equal(plan, null, 'never replace a grip correction with a turn');
  }
  const ready = { ...covered, prompt: prefix + idle };
  assert.equal(dispatch(session, ready, { ...route(), turn: '' }, key).text, alarm());
  assert.equal(dispatch({ ...session, coverWait: 'Danger · Stay hidden' }, ready, route(), key), null);
  covered.tablet = true;
  assert.equal(alarm(), undefined);
  covered.tablet = false;
}
night.t = 34;
assert.equal(dispatch(session, covered, route(), 'X'), null);
assert.equal(coverGoal(session), 'Repair: Burst pipe in Storage');
night.t = 28;
body.yaw *= -1;
assert.equal(route().turn, 'Ahead');
assert(Math.abs(Math.abs(route().bearing - back) - Math.PI) < 1e-6);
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
assert.equal(coverGoal(session), 'Repair: Burst pipe in Storage');
assert.match(outageGuide(route(), jobs[3], 'Storage', 'A').action, /rim.*clockwise/);
assert.equal(outageGuide(route(), jobs[10], 'Security office', 'X'), null);
assert.match(notice(), /^New: Cameras in Security office.*Route: Storage · Behind you: Armour hall$/);
assert.equal(message().route, true);
for (const key of ['X', 'A', 'Tab']) {
  const guard = { ...covered, prompt: coverGoal(session) + DISPATCH_BREAK + 'Exit: E' };
  const hidden = dispatch(session, guard, route(), key);
  assert.equal(hidden.text, 'New: Cameras in Security office   ·   ' + key + ': route to Storage');
  assert(!hidden.route);
  assert(!dispatch(session, { ...covered, tablet: true }, route(), key));
  assert(!dispatch(session, { ...body, prompt: 'Grip the rim' }, route(), key));
}
night.jobs[0].fixedAt = 28;
assert.equal(route().code, 'J11');
assert.match(outageGuide(route(), jobs[10], 'Security office', 'X').action, /Hold Restart/);
assert.equal(route().next, 'Security office');
assert.equal(notice(), '1 of 3 fixed. Next: Security office' + DISPATCH_BREAK + 'Straight ahead');
assert.equal(message().repair, 'J4');
night.jobs[1].fixedAt = 28;
assert.equal(dispatch(session, covered, route(), 'X'), null);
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
assert.equal(route().bearing, undefined);

// Use real open/closed choices, but no creature data, and never emit
// an amber repair arrow. Check both retreats from the same valve.
{
  const after = (code, seed = 1912) => ({
    jobs: [{ code, brokeAt: 10, fixedAt: 30 }], t: 30,
    hideOpen: sim.openNight(rules, null, seed, { tell: true }).hideOpen,
  });
  const climate = { ...body, x: 40.2, z: 1, yaw: 0 };
  const valve = { ...body, x: 16.4, z: .9, yaw: 0 };
  const keypad = { ...body, x: 0.95, z: 23.35, yaw: Math.PI / 2 };
  const sink = { ...body, x: 37.9, z: 36.05, yaw: 0 };
  const breaker = { ...body, x: 59, z: 2.6, yaw: -Math.PI / 2 };
  const phone = { ...body, x: 42.9, z: 2.2, yaw: Math.PI / 2 };
  const amp = { ...body, x: .933, z: 36.933, yaw: Math.PI / 2 };
  assert.equal(directions(amp, after('J9')).cover.code, 'H14', 'boarded scaffold offered after PA repair');
  for (const [start, repair, destination, turn, seed] of [
    [breaker, 'J1', 'H7', 'Turn back right'],
    [phone, 'J2', 'H6', 'Turn around'],
    [climate, 'J3', 'H5', 'Turn left'],
    [valve, 'J4', 'H3', 'Turn around', 1],
    [valve, 'J4', 'H4', 'Turn right', 2],
    [keypad, 'J6', 'H11', 'Turn right'],
    [amp, 'J9', 'H13', 'Turn right', 9],
    [sink, 'J12', 'H23', 'Turn back left'],
  ]) {
    const b = { ...start }, n = after(repair, seed);
    const d = () => directions(b, n);
    const cue = key => dispatch({ ...session, night: n }, b, d(), key);
    const say = key => cue(key)?.text ?? '';
    const spot = floor.hides.find(h => h.code === destination);
    assert.match(say('X'), /1 of 3 fixed/);
    assert.equal(cue('X').cover, undefined);
    n.t += 1.25;
    const r = d();
    assert.equal(r.cover.code, destination);
    assert.equal(r.cover.turn, turn);
    assert.equal(cue('X').cover, destination);
    assert.equal(cue('X').repair, undefined);
    for (const field of ['door', 'bearing', 'code', 'next']) assert.equal(r[field], undefined);
    const name = ({ H7: 'Boiler gap', H4: 'Sheeted figures' })[destination] ?? spot.name;
    for (const key of ['Tab', 'X', 'A']) assert.equal(say(key), 'Cover: ' + name + '   ·   ' + turn);
    b.tablet = true;
    assert.equal(d().cover, undefined);
    assert.equal(say('X'), '');
    b.tablet = false; b.prompt = 'Grip';
    assert.equal(say('X'), '');
    b.prompt = '';
    if (repair === 'J6') {
      // No compass accompanies green cover text. The walk from the keys
      // using only those words and the real grip is in cover-prompts.mjs.
      for (const degrees of [0, 30, 45]) {
        const onFoot = (x, z, text, leg) => {
          Object.assign(b, { x, z, yaw: 0 });
          const cue = directions(b, n, degrees).cover;
          assert.equal(cue.turn, text, [degrees, x, z, cue.turn].join(' '));
          assert.equal(cue.leg, leg);
          if (leg === 'join') assert.equal(arrowAngle(cue.bearing), Math.PI / 2);
          if (leg === 'cross') assert.equal(arrowAngle(cue.bearing), -Math.PI / 2);
        };
        for (const x of [.769, .95, .997, 1.17]) {
          assert(!floor.walkable(x, 23.24, x, 15.44));
          onFoot(x, 23.24, 'Step right of the armour', 'join');
        }
        for (const x of [1.369, 1.45, 1.9, 2.15]) {
          assert(floor.walkable(x, 23.24, x, 15.1));
          onFoot(x, 23.24, 'Straight up the aisle', 'aisle');
          onFoot(x, 16.95, 'Walk forward, then left', 'aisle');
          // One step can clear the last plinth without changing grid cell.
          onFoot(x, 15.46, 'Walk forward, then left', 'aisle');
          onFoot(x, 15.44, 'Step left', 'cross');
          onFoot(x, 15.017, 'Step left', 'cross');
        }
        onFoot(1.069, 15.44, 'Walk forward', 'door');
      }
      continue;
    }
    b.yaw -= r.cover.bearing;
    assert.equal(d().cover.turn, repair === 'J3' ? 'Pass right of the table' :
      repair === 'J9' ? 'Straight to the sheet' : 'Straight ahead');
    b.yaw = 0;
    let steps = 0;
    while (Math.hypot(spot.ex - b.x, spot.ez - b.z) > 0.44) {
      const c = d().cover;
      assert.equal(c.code, spot.code);
      const angle = arrowAngle(c.bearing);
      const stride = rules.player.run * 4 * BODY_DT;
      const x = b.x + stride * Math.sin(angle), z = b.z - stride * Math.cos(angle);
      assert(++steps < 200 && floor.walkable(b.x, b.z, x, z), 'Blocked on the way to ' + spot.name);
      clearOfNoise(x, z);
      b.x = x; b.z = z;
      n.t += stride / rules.player.run;
    }
    b.phase = 'entering'; b.hidden = spot.i;
    assert.equal(d().cover, undefined);
    b.phase = 'free'; b.hidden = -1;
    assert.equal(d().cover, undefined);
  }
  const n = after('J6', 666); // sentry box shut, campaign tent open
  n.t = 33;
  assert.equal(directions(keypad, n).cover.code, 'H12');
  assert.equal(directions(body, n).cover, undefined);
  assert.equal(directions(keypad, n).cover, undefined);
  const next = after('J6');
  next.t = 38;
  assert.equal(directions(keypad, next).cover, undefined);
  const busy = after('J6');
  busy.jobs.push({ code: 'J12', brokeAt: 31, fixedAt: -1 });
  busy.t = 32;
  assert.equal(directions(keypad, busy).cover, undefined);
  assert.equal(directions(keypad, busy).code, 'J12');
  assert.equal(directions(keypad, { jobs: [], t: 0 }).cover, undefined);
  // A shuttered booth, not a new alarm. Guide through the Workshop
  // door to the striped sheet. Never turn the amber repair arrow on.
  const closed = after('J3', 1913);
  const cart = floor.hides.find(h => h.code === 'H9');
  assert.equal(directions(climate, closed).cover.code, 'H9');
  closed.t += 1.25;
  const through = { ...climate, x: 36, z: 8.8, yaw: Math.PI, pace: 'sneak' };
  const hint = directions(through, closed);
  assert.equal(hint.cover.turn, 'Through Service, then right');
  assert.equal(hint.door, undefined);
  assert.equal(signRoute(hint, { holdStill: true }), null);
  assert.equal(signRoute(hint, { stop: true }), null);
  for (const prop of [{ focus: { kind: 'switch' } }, { offer: 0 }]) {
    const guard = { ...through, ...prop, prompt: 'Use' };
    const cue = key => dispatch({ ...session, night: closed }, guard, hint, key);
    for (const key of ['Tab', 'X', 'A']) assert.equal(cue(key).cover, 'H9');
    guard.pace = 'still';
    assert.equal(cue('X'), null);
    guard.pace = 'walk'; guard.holding = 0;
    assert.equal(cue('X'), null);
  }
  const turnIn = { ...through, z: cart.ez };
  assert.equal(directions(turnIn, closed).cover.turn, 'Turn right');
  assert.equal(directions({ ...turnIn, x: 38 }, closed).cover, undefined);
  assert.equal(directions(turnIn, closed).cover, undefined);
  const noCart = after('J3', 19);
  noCart.hideOpen = noCart.hideOpen.slice();
  noCart.hideOpen[cart.i] = 0;
  assert.equal(directions(climate, noCart).cover, undefined);
  const nextCall = after('J3', 19);
  assert.equal(directions(climate, nextCall).cover.code, 'H9');
  nextCall.jobs.push({ code: 'J6', brokeAt: 31, fixedAt: -1 });
  nextCall.t = 31;
  assert.equal(directions(through, nextCall).code, 'J6');
  assert.equal(directions(through, nextCall).cover, undefined);

  // A post-repair wait for the Listener can last longer than the
  // original offer. Only a genuine stop during a live turn buys time.
  for (const pace of ['still', 'walk']) {
    const n = after('J3'), guard = { ...climate, pace };
    const guide = hold => directions(guard, n, 0, false, hold).cover;
    assert.equal(guide(false).code, 'H5');
    for (const t of [36, 39, 42]) { n.t = t; guide(true); }
    n.t = 42.5;
    assert.equal(guide(false)?.code, pace === 'still' ? 'H5' : undefined);
    n.t = 47;
    assert.equal(guide(false), undefined);
    n.t = 48;
    assert.equal(guide(true), undefined);
  }

  // The guard reads the restored camera past the original deadline,
  // then lowers it facing a different way. Only this first check buys time.
  const reading = { ...climate, tablet: true };
  const checked = after('J3');
  const booth = directions(climate, checked).cover;
  const facing = { ...climate, yaw: -booth.bearing };
  for (const t of [31, 39, 42]) {
    checked.t = t;
    assert.equal(directions(reading, checked).cover, undefined);
  }
  const resumed = directions(facing, checked);
  assert.equal(resumed.cover.code, 'H5');
  assert.equal(resumed.cover.turn, 'Pass right of the table');
  for (const key of ['Tab', 'X', 'A'])
    assert.match(dispatch({ ...session, night: checked }, facing, resumed, key).text, /Spray booth.*Pass right of the table/);
  assert(!clearForNotice(facing, facing.yaw, [{ awake: true, x: 39, z: 2 }]));
  assert.equal(dispatch({ ...session, night: checked }, { ...facing, prompt: 'Grip' }, resumed, 'X'), null);
  checked.t = 46;
  assert.equal(directions(climate, checked).cover.turn, 'Turn left');
  assert.equal(directions(reading, checked).cover, undefined);
  checked.t = 47;
  assert.equal(directions(climate, checked).cover, undefined);
  // The Storage sign is straight ahead in the aisle; the booth isn't.
  // Sample the recorded return, the actual left and the final approach.
  const retreat = after('J3');
  retreat.t = 31.25;
  for (const [x, z, yaw, turn] of [
    [40.1994, 1.00159, 125.715, 'Pass right of the table'],
    [38.7372, 1.64772, 110.715, 'Pass right of the table'],
    [34.80874, 3.13335, 110.715, 'Left before Storage'],
    [33.3, 3.63, 110.715, 'Bear left'],
    [31.3, 6.2, 180, 'Straight ahead'],
    [34.8, 6.7, 90, 'Straight ahead'], // other side of the table
  ]) {
    const guard = { ...climate, x, z, yaw: yaw * Math.PI / 180 };
    const cue = directions(guard, retreat).cover;
    assert.equal(cue.code, 'H5');
    assert.equal(cue.turn, turn);
    if (turn === 'Left before Storage' || turn === 'Pass right of the table') {
      assert(Math.abs(cue.bearing) < .2, 'Keep steering along the aisle until the corner');
      for (const snap of [30, 45]) assert.deepEqual(directions(guard, retreat, snap).cover, cue);
    }
  }
  for (const interruption of ['late', 'leave', 'enter', 'shut', 'alarm']) {
    const n = after('J3');
    assert.equal(directions(climate, n).cover.code, 'H5');
    n.t = interruption === 'late' ? 38 : 31;
    assert.equal(directions(reading, n).cover, undefined);
    if (interruption === 'leave') directions({ ...body, tablet: true }, n);
    if (interruption === 'enter') directions({ ...reading, phase: 'entering' }, n);
    if (interruption === 'shut') {
      const i = floor.hides.find(h => h.code === 'H5').i;
      n.hideOpen[i] = 0;
      directions(reading, n);
      n.hideOpen[i] = 1;
    }
    if (interruption === 'alarm') {
      n.jobs.push({ code: 'J6', brokeAt: 32, fixedAt: -1 });
      n.t = 32;
      assert.equal(directions(reading, n).code, 'J6');
    }
    n.t = 43;
    const d = directions(climate, n);
    assert.equal(d.cover, undefined, interruption);
    if (interruption === 'alarm') assert.equal(d.next, 'Service corridor');
  }

  // Read the clear tablet, turn west, then back away from the Statue
  // at sneak speed. The original cue died halfway across Antiquities.
  const atCase = { ...body, x: 58.5, z: 23.2, yaw: Math.PI/2, pace: 'sneak' };
  const n7 = after('J7', 7), guide = () => directions(atCase, n7).cover;
  const lid = floor.hides.find(h => h.code === 'H17');
  assert.equal(guide().code, lid.code);
  atCase.tablet = true; n7.t += 1.25;
  assert.equal(guide(), undefined);
  atCase.tablet = false; n7.t += 2.75;
  assert.equal(guide().turn, 'Bear left');
  atCase.yaw = 0;
  while (Math.hypot(lid.ex - atCase.x, lid.ez - atCase.z) > .44) {
    const c = guide();
    assert.equal(c?.code, lid.code, 'lost direction on quiet walk to the sarcophagus');
    const angle = arrowAngle(c.bearing), stride = rules.player.sneak * 4 * BODY_DT;
    const x = atCase.x + stride * Math.sin(angle), z = atCase.z - stride * Math.cos(angle);
    assert(n7.t < 55 && floor.walkable(atCase.x, atCase.z, x, z));
    clearOfNoise(x, z);
    atCase.x = x; atCase.z = z; n7.t += 4 * BODY_DT;
  }
  assert(n7.t > 38);
  n7.t += 3;
  assert.equal(guide(), undefined);
  assert.equal(directions({ ...body, x: 58.5, z: 23.2 }, after('J7')).cover.code, 'H18');
}

// Follow the actual escape compass, not the direct line through the
// pallet jack on nights when the van is boarded. Borrowing the arrow
// must not move the normal repair goal.
for (const [code, x, z, yaw] of [['H1', 8.95, 8.05, Math.PI / 2],
    ['H2', 8.95, 8.05, Math.PI / 2], ['H9', 27.13, 11.27, -Math.PI / 2]]) {
  const h = floor.hides.find(h => h.code === code);
  const b = { ...body, x, z, yaw, pace: 'run', tablet: true };
  const start = { ...b }, shift = { jobs: [{ code: 'J3', fixedAt: -1 }] };
  const original = directions(start, shift);
  for (let i = 0; Math.hypot(b.x - h.ex, b.z - h.ez) > .45; i++) {
    assert(i < 50, code + ' never reached entrance');
    const { bearing } = directions.toCover(b, code);
    const angle = arrowAngle(bearing) - yaw;
    const tx = b.x + .2 * Math.sin(angle), tz = b.z - .2 * Math.cos(angle);
    assert(floor.walkable(b.x, b.z, tx, tz), code + ' crosses an obstacle');
    clearOfNoise(tx, tz);
    b.x = tx; b.z = tz;
  }
  assert.deepEqual(directions(start, shift), original);
}

// The guard can learn a warning from the mix without seeing through
// walls. Stand still, let it pass and pick up the route in the same room.
{
  const b = { ...body, x: 28.34, z: 32.41, yaw: 0, pace: 'walk', tablet: false };
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 65.75 };
  const music = (...names) => ({ what: 'music', near: names.map(who => ({ who })) });
  const warning = [music('listener')];
  const hunted = { what: 'heartbeat', hunted: true };
  const chase = [...warning, hunted, { what: 'sting', who: 'listener' }];
  const listen = makeFirstWarning(), remind = makeRouteReminder();
  const cue = (t, sounds) => {
    n.t = t;
    const d = directions(b, n);
    const advice = listen(sounds, b, t, true);
    if (advice?.text) assert.equal(advice.hunter, true);
    const back = remind(b, n, d, advice?.resume);
    return advice?.waiting ? '' : advice?.text ?? dispatch({ ...session, night: n }, b, d, 'X', back)?.text ?? '';
  };
  assert.match(cue(65.75, warning), /The Listener is near.*Stop/);
  b.pace = 'still';
  const holding = 'Danger' + DISPATCH_BREAK + 'Hold still';
  assert.equal(cue(67.75, warning), holding);
  assert.equal(cue(69.75, warning), holding);
  b.tablet = true;
  assert.equal(cue(70, warning), '');
  b.tablet = false;
  assert.equal(cue(89.25, warning), holding);
  assert.equal(cue(89.5, [music()]), holding);
  assert.match(cue(89.75, [music()]), /Climate alarm in Workshop.*Great Hall/);
  assert.equal(cue(94.75, [music()]), '');
  b.pace = 'walk';
  assert.equal(cue(95.75, warning), '');

  // Read the words the player saw. A pending sound, route direction or
  // suppressed close-range notice is not an invitation to reveal a hunter.
  const pause = notice => pausedWarning({ hunterCue: notice.hunter, said: notice.text }, notice);
  for (const vr of [true, false]) {
    // Muted, walking back down the corridor after the Staff phone:
    // a new repair gets a fresh stop cue, not a turn into the Listener.
    const returningGuard = { ...b, x: 28.79, z: 12.074, yaw: Math.PI / 2, pace: 'sneak' };
    const returning = makeFirstWarning();
    const pass = (t, code, mix = warning, patch = {}) =>
      returning(mix, { ...returningGuard, ...patch }, t, vr, null, true, code);
    const stopCue = 'The Listener is near' + DISPATCH_BREAK + 'Stop. Let it pass.';
    assert.equal(pass(65.75, 'J2').text, stopCue);
    assert.equal(pass(70, 'J2', []), null);
    assert.equal(pass(120, 'J2'), null);
    assert.equal(pass(160, null), null, 'cover is not a new repair');
    assert.equal(pass(279, 'J6', warning, { phase: 'hidden' }), null);
    assert.equal(pass(305, 'J6', warning, { tablet: true }), null);
    assert.equal(pass(306, 'J6', warning, { prompt: 'Hold 1' }), null);
    assert.equal(pass(307, 'J6', [music('statue', 'listener')]), null);
    assert.equal(pass(308.25, 'J6').text, stopCue);
    assert.equal(pass(308.5, 'J6', warning, { pace: 'still' }).text, holding);
    assert.deepEqual(pass(330, 'J6', [], { pace: 'still' }), { resume: true });
    assert.equal(pass(332, 'J6'), null);
    assert.match(pass(540, 'J12', chase).text, /heard you/);
    assert.equal(pass(560, 'J12', []), null);
    assert.equal(pass(562, 'J12'), null, 'a gap in readings is not a new approach');
    // Same Workshop alarm, from the scaffold sprint to the cleaning cart.
    // Replay the guard's mix, including a single dip and a single stray beat.
    const corridor = makeFirstWarning();
    const atCart = (t, mix = warning, pace = 'sneak') =>
      corridor(mix, { ...returningGuard, pace }, t, vr, null, true, 'J3');
    const silent = [music()];
    assert.match(atCart(128.5, chase, 'run').text, /heard you/);
    for (let t = 151; t < 180.75; t += RULES_DT) assert.equal(atCart(t, silent), null);
    assert.equal(atCart(180.75), null);
    assert.equal(atCart(181).text, stopCue);
    for (let t = 181.25; t < 184.25; t += RULES_DT)
      atCart(t, warning, t >= 182.75 && t <= 183.5 ? 'still' : 'sneak');
    assert.equal(atCart(184.25, silent), null);
    assert.equal(atCart(184.5), null);
    for (let t = 184.75; t < 186.5; t += RULES_DT) assert.equal(atCart(t, silent), null);
    assert.equal(atCart(186.5), null, 'a lone beat does not replay the warning');
    for (let t = 186.75; t <= 187.5; t += RULES_DT) {
      const stop = atCart(t);
      assert.equal(stop.text, stopCue);
      assert.equal(stop.stop, true);
      assert.equal(pause(stop).action, 'Stop. Let it pass.');
    }
    for (let t = 187.75; t <= 197.5; t += RULES_DT)
      assert.equal(atCart(t, warning, 'still').text, holding);
    assert.equal(atCart(197.75).text, holding);
    assert.equal(atCart(198), null, 'let the guard sneak on without a second lesson');
    assert.equal(atCart(198.25, silent), null);
    assert.equal(atCart(198.5), null);
    assert.equal(atCart(198.75), null);
    assert.match(atCart(199, chase).text, /heard you/);
    // At the Workshop bench the Listener crosses the corridor behind
    // the guard, close enough to suppress a normal turn. Keep the wait
    // cue for a muted player. Clear it on a glance back, not a step later.
    const bench = { ...b, x: 37.045, z: 8.268, yaw: 0, pace: 'still' };
    const patrol = { awake: true, x: 41.23, z: 12.05 };
    const atBench = makeFirstWarning();
    const benchWait = atBench(warning, bench, 123, vr);
    assert.equal(benchWait.text, holding);
    assert(clearForNotice(bench, 0, [patrol], benchWait));
    assert(!clearForNotice(bench, Math.PI, [patrol], benchWait));
    assert(!clearForNotice(bench, 0, [patrol, { ...patrol, z: 6 }], benchWait));
    assert(!clearForNotice(bench, 0, [patrol], null));
    assert.deepEqual(atBench([music()], bench, 133, vr), { resume: true });
    // On the walk from the phone to the locker, the guard turns and
    // takes one step as the wait appears. The mix hears that last step
    // on the next tick, after the stick has already been released.
    const aisle = { ...bench, x: 43.499, z: 1.941, yaw: -Math.PI / 2 };
    const step = { ...aisle, pace: 'sneak', x: 43.749 };
    const locker = makeFirstWarning();
    assert.match(locker(warning, step, 70, vr).text, /Listener is near/);
    assert.equal(locker([music()], step, 75, vr), null);
    assert.equal(locker(warning, aisle, 151.75, vr).text, holding);
    assert.equal(locker(warning, step, 152, vr).text, holding);
    const atRest = { ...step, pace: 'still' };
    assert.equal(locker(warning, atRest, 152.25, vr).text, holding);
    assert.equal(locker([music()], atRest, 152.5, vr).text, holding);
    assert.deepEqual(locker([music()], atRest, 152.75, vr), { resume: true });
    // A sustained stride gives up the wait. A fresh hunt never waits.
    assert.equal(locker(warning, atRest, 153, vr).text, holding);
    assert.equal(locker(warning, step, 153.25, vr).text, holding);
    assert.equal(locker(warning, step, 153.5, vr), null);
    assert.equal(locker(warning, atRest, 154, vr).text, holding);
    assert.match(locker(chase, step, 154.25, vr).text, /heard you/);
    // A one-tick break on the way back out cannot send the guard
    // through the doorway. This also covers lifting or lowering the
    // tablet inside that break; the next real warning wins immediately.
    const nearPanel = makeFirstWarning(), tablet = makeTabletWarning(nearPanel.escape);
    const check = (t, s, raised = false) => {
      const guard = { ...bench, tablet: raised };
      const alert = nearPanel(s, guard, t, vr);
      tablet.hear(s);
      if (!raised) return alert;
      assert.equal(alert, null);
      return tablet.panel(guard, vr ? 'X' : 'Tab');
    };
    assert.equal(check(342.5, warning, true).warning, 'Danger · Hold still');
    assert.equal(check(342.75, [music()]).text, holding);
    assert.equal(check(343, warning).text, holding);
    const gap = check(343.25, [music()], true);
    assert.equal(gap.warning, 'Danger · Hold still');
    assert(!Number.isFinite(gap.escape.bearing));
    assert.deepEqual(check(343.5, [music()]), { resume: true });

    // At the corridor light plate, waiting out the Listener takes
    // longer than the walking prompt. Don't lose the turn on release.
    const plate = { ...b, x: 29.887, z: 12.917, yaw: -.727, focus: { kind: 'switch' },
      pace: 'sneak', prompt: vr ? 'Left trigger: room light on' : 'E: room light on' };
    const hear = makeFirstWarning(), turnBack = makeRouteReminder();
    const shift = { jobs: n.jobs, t: 116 };
    function atPlate(t, sounds) {
      shift.t = t;
      const notice = hear(sounds, plate, t, vr);
      const route = directions(plate, shift);
      const reminder = turnBack(plate, shift, route, notice?.resume);
      return notice?.text ? notice : dispatch({ ...session, night: shift }, plate, route, vr ? 'X' : 'Tab', reminder);
    }
    atPlate(116, []);
    plate.pace = 'still';
    assert.equal(atPlate(116.25, warning).text, holding);
    assert.equal(atPlate(122.75, warning).text, holding);
    assert.equal(atPlate(123, [music()]).text, holding);
    const returned = { text: 'Ahead: Workshop', route: true, keepPrompt: true };
    assert.deepEqual(atPlate(123.25, [music()]), returned);
    assert.deepEqual(atPlate(127, [music()]), returned);
    assert.equal(atPlate(128.25, [music()]), null);
    assert.equal(check(344, warning).text, holding);
    assert.match(check(344.25, chase).text, /heard you/);
    const arch = map.doors.find(d => d.code === 'D16');
    const approach = { ...b, x: 29.25, z: 30.85, yaw: -0.7 };
    const turn = makeFirstWarning(arch);
    assert.match(turn(warning, b, 65.75, vr).text, /Stop/);
    const run = turn(chase, approach, 67.75, vr);
    assert.deepEqual(pause(run), { objective: 'Listener! Left past the arch',
      action: vr ? 'Run: click tilted left stick' : 'Hold Shift to run', desktop: 'Hold Shift to run' });
    const atSwitch = { ...approach, focus: { kind: 'switch' }, offer: -1, prompt: 'Light on' };
    assert.equal(makeFirstWarning(arch)(chase, atSwitch, 67.75, vr).text, run.text);
    assert.equal(makeFirstWarning(arch)(chase, { ...atSwitch, holding: 0 }, 67.75, vr), null);
    const running = { ...approach, pace: 'run' };
    // These changes happen on body steps without a second sound tick.
    // The running step can also be the one that lowers the tablet.
    const key = () => vr ? 'X' : 'Tab';
    const live = state => turn.onFoot(state, key);
    assert.equal(live(approach).text, run.text);
    assert.equal(live({ ...running, tablet: true }), undefined);
    assert.deepEqual(pause(live(running)), { objective: 'The Listener heard you',
      action: 'Through the arch, then left', desktop: 'Through the arch, then left' });
    assert.equal(live(approach).text, run.text);
    assert.equal(pause(turn([...warning, hunted], running, 68, vr)).action, 'Through the arch, then left');
    assert.equal(pausedWarning({ said: '', hunterCue: true }, run), null);
    assert.equal(pausedWarning({ said: 'Climate alarm in Workshop', hunterCue: false }, run), null);
    assert.equal(pausedWarning({ tablet: true, tabletWords: null, said: run.text, hunterCue: true }, run), null);
    const along = { ...approach, x: 27, z: 28.4, yaw: Math.PI / 2, pace: 'run' };
    const pursuit = [...warning, hunted];
    const dockAlarm = makeFirstWarning(), lane = { ...along, x: 9.95, z: 8.05 };
    const van = floor.hides.find(h => h.code === 'H2'), loose = floor.hides.find(h => h.code === 'H1');
    assert.doesNotMatch(dockAlarm(warning, lane, 55.25, vr, van).text, /Sprint/);
    assert.match(dockAlarm(chase, lane, 55.5, vr, van).text, /heard you.*Sprint to the van/);
    const grip = { ...lane, x: 4.2, z: 6.6 };
    assert.match(dockAlarm(pursuit, grip, 57, vr, van).text, /between the wheels/);
    assert.equal(dockAlarm(pursuit, { ...grip, prompt: 'Grip' }, 57.5, vr, van), null);
    assert.match(makeFirstWarning()(chase, lane, 55.5, vr, loose).text, /Loose crate by Storage/);
    const behind = { awake: true, x: 30, z: 28.5 };
    // On the way through the arch we first brush the light switch,
    // then the trolley. Neither should consume the directions to H15.
    const corner = { ...along, x: 29.41, z: 29.41, yaw: 0.80 };
    const moving = { ...corner, focus: atSwitch.focus, prompt: atSwitch.prompt };
    assert.equal(pause(live(moving)).action, 'Straight ahead: red carpet');
    assert(passingWarning(moving, live(moving)));
    assert.equal(live({ ...moving, pace: 'still' }), null);
    const onTurn = turn(pursuit, { ...corner, focus: atSwitch.focus, prompt: atSwitch.prompt }, 68.5, vr);
    assert.equal(pause(onTurn).action, 'Straight ahead: red carpet');
    assert(clearForNotice(corner, corner.yaw, [{ awake: true, x: 33.49, z: 27.49 }], onTurn));
    assert.match(turn(pursuit, { ...corner, x: 28.81, z: 28.61, yaw: 1.10 }, 68.75, vr).text, /red curtains/);
    const bottles = { ...along, offer: 20, prompt: 'Pick up bottles' };
    assert.equal(pause(live({ ...bottles, yaw: 0 })).action, 'Turn left to the red curtains');
    assert.equal(pause(live(bottles)).action, 'Hide behind the red curtains');
    assert(passingWarning(bottles, live(bottles)));
    assert.equal(live({ ...bottles, pace: 'still' }), null);
    assert.equal(live({ ...along, yaw: -Math.PI / 2 }), null);
    assert.equal(pause(live(along)).action, 'Hide behind the red curtains');
    assert.equal(turn(pursuit, { ...bottles, pace: 'still' }, 68.9, vr), null);
    assert.equal(pause(turn(pursuit, { ...bottles, yaw: 0 }, 69, vr)).action, 'Turn left to the red curtains');
    assert.equal(pause(turn(pursuit, bottles, 69.1, vr)).action, 'Hide behind the red curtains');
    const tree = turn(pursuit, along, 69.25, vr);
    assert.equal(tree.hunter, true);
    assert.match(tree.text, /carpet.*red curtains/);
    assert.equal(pause(tree).action, 'Hide behind the red curtains');
    assert(clearForNotice(along, along.yaw, [behind], tree));
    assert(!clearForNotice(along, -along.yaw, [behind], tree));
    assert(!clearForNotice(along, along.yaw, [behind, { ...behind, x: 24 }], tree));
    assert(!clearForNotice(along, along.yaw, [behind], null));
    assert.equal(turn(pursuit, { ...along, yaw: -Math.PI / 2 }, 69.4, vr), null);
    assert.equal(turn(pursuit, { ...along, z: 27 }, 69.5, vr), null);
    assert.equal(turn(pursuit, { ...along, prompt: 'Slide to hide', offer: -1 }, 70, vr), null);
    assert.equal(turn(pursuit, along, 70.25, vr), null);
    const retreat = vr ? /heard you.*Center stick\. Half tilt back/ : /heard you.*Release Shift\. Hold Z \+ S/;
    assert.match(makeFirstWarning(arch)(chase, { ...approach, yaw: Math.PI }, 67, vr).text, retreat);
    // The tablet owns the warning row. Dropping it during a chase
    // hands off only the time left, even if the music starts later.
    const raised = { ...b, tablet: true, pace: 'run' };
    const first = [hunted, { what: 'sting', who: 'listener' }];
    const lower = makeFirstWarning();
    assert.equal(lower(first, raised, 534, vr), null);
    assert.equal(lower([hunted], raised, 534.25, vr), null);
    assert.equal(lower(pursuit, raised, 534.5, vr), null);
    assert.match(lower(pursuit, b, 535, vr).text, retreat);
    assert.match(lower(pursuit, { ...b, pace: 'sneak' }, 535.25, vr).text, /Keep sneaking to cover/);
    const box = floor.hides.find(h => h.code === 'H11');
    const back = makeFirstWarning(null, null, null, p => floor.walkable(p.x, p.z, box.ex, box.ez));
    const sneak = { ...b, x: 7.76, z: 16.725, pace: 'sneak' };
    assert.equal(back(first, raised, 534, vr), null);
    assert.match(back(pursuit, sneak, 535, vr).text, /Keep sneaking to cover/);
    // The guard clears the display between the hunt update at body
    // step 32145 and the picture ten steps later. No second sound.
    const guard = { ...sneak, x: 7.039826, z: 16.308640 };
    const hint = back(pursuit, guard, 535.75, vr);
    assert.match(hint.text, /Keep sneaking to cover/);
    Object.assign(guard, { x: 6.895489, z: 16.225307 });
    assert.match(hint.text, /Sneak to the sentry box/);
    guard.pace = 'run';
    assert.match(hint.text, retreat);
    assert.deepEqual(pause(hint), { objective: 'The Listener heard you',
      action: vr ? 'Center stick. Half tilt back' : 'Release Shift. Hold Z + S', desktop: 'Release Shift. Hold Z + S' });
    Object.assign(guard, sneak);
    assert.match(hint.text, /Keep sneaking to cover/);
    assert.equal(pause(hint).desktop, 'Keep sneaking to cover');
    assert.equal(lower(pursuit, raised, 537, vr), null);
    assert.equal(lower(pursuit, b, 538, vr), null);
    // Being motionless is not enough. During a hunt the Listener is
    // coming to the noise. Don't renew an expired turn or tell us to stop.
    const stopped = { ...b, pace: 'still' };
    assert.deepEqual(lower(pursuit, stopped, 539, vr), { waiting: true });
    assert.equal(lower(warning, stopped, 541, vr).text, holding);
    assert.deepEqual(pause(lower(warning, stopped, 542, vr)),
      { objective: 'Danger', action: 'Hold still', desktop: 'Hold still' });
    assert.equal(lower(warning, { ...stopped, tablet: true }, 543, vr), null);
    assert.equal(lower(warning, stopped, 544, vr).text, holding);
    assert.deepEqual(lower([music()], stopped, 545, vr), { resume: true });
    assert.equal(lower([music()], stopped, 546, vr), null);
    const withTree = makeFirstWarning(arch);
    assert.equal(withTree(first, { ...approach, tablet: true }, 50, vr), null);
    assert.equal(pause(withTree.onFoot(running, key)).action, 'Through the arch, then left');
    assert.match(withTree(pursuit, along, 51, vr).text, /red curtains/);
    assert.equal(withTree.escape(along).action, pause(tree).action);
    const bar = { ...along, x: 20.92, pace: 'still', offer: -1,
      focus: { kind: 'hide', open: true, o: { code: 'H15' } },
      prompt: (vr ? 'Left grip: slide left to hide' : 'E: hide in here') + ' (Red curtains)' };
    assert.equal(withTree(pursuit, bar, 53, vr), null);
    assert.equal(withTree.onFoot(bar, key), null);
    assert.equal(withTree.escape({ ...bar, tablet: true }).heading, 'Red curtains');
    const paused = prompt => pausedWarning({ prompt, said: '', tablet: false }, null, null, bar);
    assert.deepEqual(paused(bar.prompt), { objective: 'Red curtains',
      action: vr ? 'Left grip: slide left to hide' : 'E: hide in here', desktop: 'E: hide in here' });
    assert.equal(paused(''), null);
    assert.equal(paused('Release right grip. Squeeze again on the bar.').action,
      'Release right grip. Squeeze again on the bar.');
    assert.equal(pausedWarning({ prompt: bar.prompt }, null, null, { ...bar, focus: { ...bar.focus, open: false } }), null);
    assert.equal(withTree.onFoot(along, key).text, tree.text);
    assert.equal(withTree(pursuit, { ...along, tablet: true }, 53.75, vr), null);
    assert.equal(withTree(pursuit, along, 54, vr), null);
    assert.equal(withTree.escape(along), null);
    assert.equal(withTree.onFoot(along, key), undefined);
    for (const [sounds, block] of [
      [[music('lamp', 'listener'), hunted], {}], [[music()], {}],
      [pursuit, { phase: 'hidden' }], [pursuit, { prompt: 'Grip to hide' }],
      [pursuit, { steps: 2, saidUntil: 4 }],
    ]) {
      const interrupted = makeFirstWarning();
      assert.equal(interrupted(first, raised, 534, vr), null);
      assert.equal(interrupted(sounds, { ...raised, ...block }, 534.25, vr), null);
      assert.equal(interrupted(pursuit, b, 534.5, vr), null);
    }
    const trolley = floor.hides.find(h => h.code === 'H9');
    const stack = { ...b, x: 25.8, z: 11.27, yaw: 0, pace: 'still' };
    const crash = [...chase, { what: 'knocked', thing: 'N13', kind: 'clatter' }];
    const away = makeFirstWarning(arch, trolley);
    assert.match(away(crash, stack, 55.25, vr).text, /heard you.*Run right to the trolley/);
    const east = { ...stack, x: 27.13, yaw: -Math.PI / 2, pace: 'run' };
    const hurry = away(pursuit, east, 55.75, vr);
    assert.match(hurry.text, /Run to the striped trolley.*Sneak the last few steps/);
    assert(!clearForNotice(east, east.yaw, [{ awake: true, x: 30, z: 11.4 }], hurry));
    const stop = away(pursuit, { ...east, x: 30.13 }, 56.5, vr);
    assert.match(stop.text, vr ? /Sneak.*half tilt/ : /Sneak.*hold Z/);
    assert.equal(pause(stop).desktop, 'Release Shift and hold Z');
    assert.equal(away(pursuit, { ...east, x: 32.29, prompt: 'Squeeze to hide' }, 58.25, vr), null);
    assert.equal(away(pursuit, east, 58.5, vr), null);
    assert.match(makeFirstWarning(arch, trolley)(crash, { ...stack, yaw: Math.PI }, 55, vr).text, /Run left/);
    assert.match(makeFirstWarning(arch, trolley)(crash, { ...stack, yaw: Math.PI / 2 }, 55, vr).text, /Turn back/);
    assert.doesNotMatch(makeFirstWarning(arch)(crash, stack, 55, vr).text, /trolley/);
    const other = makeFirstWarning(arch, trolley);
    assert.doesNotMatch(other(chase, stack, 40, vr).text, /trolley/);
    other([music()], stack, 45, vr);
    assert.match(other(crash, stack, 55.25, vr).text, /Run right to the trolley/);
    assert.equal(other(pursuit, { ...east, tablet: true }, 56, vr), null);
    for (const key of vr ? ['X', 'A'] : ['Tab']) {
      const heard = makeFirstWarning(arch, trolley);
      const alarm = makeTabletWarning(heard.escape, directions.toCover);
      function during(pose, t, audio, cover) {
        const p = { ...pose, tablet: true };
        assert.equal(heard(audio, p, t, vr, cover), null);
        alarm.hear(audio);
        return alarm.panel(p, key);
      }
      assert.equal(during(stack, 55.25, crash).warning, 'Run right to the trolley');
      const sprint = during(east, 56, pursuit);
      assert.equal(sprint.warning, 'Run to the striped trolley');
      assert.equal(sprint.escape.next, 'Striped trolley');
      assert.equal(sprint.escape.turn, 'Ahead');
      assert.equal(alarm.read(east, key), null);
      const near = { ...east, x: 30.13 };
      const slow = during(near, 56.5, pursuit);
      assert.equal(slow.warning, vr ? 'Center stick, then half tilt' : 'Release Shift and hold Z');
      assert.equal(alarm.read({ ...near, tablet: true }, 'Tab'), 'Release Shift and hold Z');
      assert.match(heard(pursuit, near, 57, vr).text, /Sneak up to the trolley/);
      assert.equal(during(near, 59.25, pursuit).warning, null);
      for (const cover of [van, loose]) {
        const dock = makeFirstWarning(), tablet = makeTabletWarning(dock.escape, directions.toCover);
        const p = { ...lane, tablet: true, x: 8.95 };
        dock(chase, p, 60, vr, cover);
        tablet.hear(chase);
        const { warning, escape } = tablet.panel(p, key);
        assert.equal(warning, cover === van ? 'Sprint to the van' : 'Loose crate by Storage');
        assert.equal(escape.next, cover === van ? 'Delivery van' : 'Loose crate');
        assert.equal(escape.bearing, directions.toCover(p, cover.code).bearing);
        if (cover === van) assert.equal(tablet.read({ ...grip, tablet: true }, key), 'Hide between the wheels');
        else {
          const pastJack = { ...p, x: 10.9, z: 4.35, yaw: 0 };
          dock(pursuit, pastJack, 61.5, vr, loose, false);
          tablet.hear(pursuit);
          assert.equal(tablet.panel(pastJack, key).escape.next, 'Loose crate');
          assert.equal(tablet.panel(pastJack, key).escape.turn, 'Ahead');
          assert.match(dock(pursuit, { ...pastJack, tablet: false }, 61.75, vr, loose, false).text, /Loose crate/);
          const outside = makeFirstWarning();
          outside(chase, pastJack, 60, vr, loose, false);
          assert.equal(outside.escape(pastJack), undefined);
        }
        assert.equal(tablet.read({ ...p, prompt: 'Grip' }, key), null);
        assert.deepEqual(tablet.panel({ ...p, phase: 'hidden' }, key), {
          warning: 'Danger · Stay hidden', escape: { heading: 'Danger', coverAction: 'wait' },
        });
        tablet.hear([hunted, music('listener', 'lamp')]);
        assert.equal(tablet.read(p, key), null);
      }
    }
    const riser = floor.hides.find(h => h.code === 'H10');
    const spill = { ...stack, x: 57.2, z: 11 };
    const clang = { what: 'knocked', thing: 'N14', kind: 'clang', x: 57.2, z: 10.6 };
    const rung = [...chase, clang];
    const west = makeFirstWarning(arch, trolley, riser);
    assert.equal(west([music(), clang], spill, 55, vr), null);
    assert.match(west(crash, stack, 56, vr).text, /trolley/);
    west([music()], stack, 65, vr);
    assert.match(west(rung, spill, 143, vr).text, /heard you.*Sneak back, then stop/);
    assert.match(west(pursuit, { ...spill, yaw: -Math.PI/2 }, 143.25, vr).text, /Sneak right/);
    assert.match(west(pursuit, { ...spill, yaw: Math.PI }, 143.5, vr).text, /Sneak forward/);
    assert.match(west(pursuit, { ...spill, yaw: Math.PI/2 }, 143.75, vr).text, /Sneak left/);
    const still = { ...spill, z: 12.1 };
    const wait = west(pursuit, still, 144.5, vr);
    assert.equal(wait.text, holding);
    assert(!clearForNotice(still, Math.PI/2, [{ awake: true, x: 52, z: 11.5 }], wait));
    assert.equal(west(pursuit, still, 149, vr).text, holding);
    assert.equal(west(warning, still, 159, vr).text, holding);
    const quiet = [music()];
    assert.match(west(quiet, still, 162, vr).text, /Turn left.*Riser cupboard/);
    assert.match(west(quiet, { ...still, yaw: -Math.PI/2 }, 162.25, vr).text, /Turn around.*Riser/);
    assert.match(west(quiet, { ...still, yaw: Math.PI }, 162.5, vr).text, /Turn right.*Riser/);
    const approaching = { ...still, pace: 'sneak', yaw: Math.PI/2, x: 51.9 };
    const tip = west(quiet, approaching, 168, vr);
    assert.match(tip.text, vr ? /Riser.*Half tilt/ : /Riser.*Hold Z/);
    assert.equal(pause(tip).desktop, 'Hold Z to sneak');
    assert.equal(west(quiet, { ...approaching, x: 49.7, prompt: 'Pull' }, 170, vr), null);
    assert.equal(west(quiet, approaching, 170.25, vr), null);
    assert.equal(makeFirstWarning(arch, trolley, riser)(rung, { ...spill, tablet: true }, 147, vr), null);
    for (const cupboard of [riser, null]) {
      const hear = makeFirstWarning(arch, trolley, cupboard);
      const alarm = makeTabletWarning(hear.escape, directions.toCover);
      const raised = (pose, t, sounds) => {
        const player = { ...pose, tablet: true };
        assert.equal(hear(sounds, player, t, vr), null);
        alarm.hear(sounds);
        return alarm.panel(player, vr ? 'X' : 'Tab');
      };
      const start = raised(spill, 147.5, rung);
      assert.equal(start.warning, 'Sneak back, then stop');
      assert.equal(start.escape.turn, 'Behind you');
      const right = raised({ ...spill, yaw: -Math.PI/2 }, 148, pursuit);
      assert.equal(right.warning, 'Sneak right, then stop');
      assert.equal(arrowAngle(right.escape.bearing), Math.PI/2);
      const halt = raised(still, 149, pursuit);
      assert.equal(halt.warning, 'Danger · Hold still');
      assert.equal(halt.escape.heading, 'Danger');
      assert.equal(halt.escape.coverAction, undefined);
      assert(!Number.isFinite(halt.escape.bearing));
      assert.deepEqual(raised(still, 158, warning), halt);
      const onward = raised(still, 169, quiet);
      if (cupboard) {
        assert.equal(onward.escape.next, 'Riser cupboard');
        assert.equal(onward.escape.turn, 'Left');
        assert.equal(raised(approaching, 170, quiet).warning, vr ? 'Half tilt to sneak' : 'Hold Z to sneak');
        assert.match(hear(quiet, approaching, 170.25, vr).text, /Riser cupboard ahead/);
        assert.equal(raised(approaching, 179, quiet).warning, null);
      } else assert.deepEqual(onward, { warning: null });
    }
    const shut = makeFirstWarning(arch, trolley);
    assert.doesNotMatch(shut(rung, spill, 148, vr).text, /cupboard|trolley/);
    assert.deepEqual(shut(quiet, still, 169, vr), { resume: true });
    const fresh = makeFirstWarning();
    for (const block of [{ tablet: true }, { phase: 'hidden' }, { phase: 'entering' },
      { prompt: 'Grip the handle' }, { steps: 19, saidUntil: 20 }]) {
      assert.equal(fresh(warning, { ...b, ...block }, 60, vr), null);
    }
    assert.equal(fresh([music('listener', 'lamp')], b, 61, vr), null);
    assert.equal(fresh([music('lamp'), hunted, { what: 'sting', who: 'statue' }], b, 62, vr), null);
    assert.match(fresh(warning, b, 65.75, vr).text, /Stop/);
    assert.match(fresh(chase, b, 67.75, vr).text, retreat);
    assert.doesNotMatch(fresh([...warning, hunted], b, 68, vr).text, /Stop/);
    assert.equal(fresh(warning, b, 81, vr), null);
    assert.equal(fresh([music()], b, 88, vr), null);
    assert.match(fresh(chase, b, 92, vr).text, retreat);
    assert.equal(fresh(pursuit, b, 96, vr), null);
    // Coming back through the Great Hall, don't send the guard on to
    // the tap just because the first chase already taught this lesson.
    const doorway = { ...atSwitch, x: 18, z: 21, pace: 'run', tablet: false };
    const footfall = (x, pace) => ({ what: 'steps', x, z: 21, pace });
    const again = fresh([...chase, footfall(18, 'run')], doorway, 98, vr);
    assert.match(again.text, retreat);
    assert(passingWarning(doorway, again));
    assert(!passingWarning({ ...doorway, holding: 1 }, again));
    const slow = { ...doorway, pace: 'sneak', x: 17 };
    assert.equal(pause(fresh(pursuit, slow, 98.5, vr)).action, 'Sneak back, then stop');
    // Another loud step moves the stop point. A sneak doesn't.
    fresh([...pursuit, footfall(17, 'walk')], { ...slow, pace: 'walk' }, 99, vr);
    assert.notEqual(fresh(pursuit, { ...slow, x: 16 }, 99.5, vr).text, holding);
    const clear = { ...slow, x: 15.5 };
    const holdPoint = fresh([...pursuit, footfall(15.5, 'sneak')], clear, 100, vr);
    assert.equal(holdPoint.text, holding);
    assert(passingWarning(clear, holdPoint));
    assert.equal(pause(holdPoint).action, 'Hold still');
    const watch = makeTabletWarning(fresh.escape, directions.toCover);
    const reading = { ...clear, pace: 'still', tablet: true };
    assert.equal(fresh(pursuit, reading, 100.25, vr), null);
    watch.hear(chase);
    assert.deepEqual(watch.panel(reading, vr ? 'X' : 'Tab'),
      { warning: 'Danger · Hold still', escape: { heading: 'Danger' } });
    const staying = { ...reading, tablet: false };
    assert.equal(fresh(warning, staying, 103, vr).text, holding);
    assert.deepEqual(fresh([music()], { ...staying, prompt: '' }, 104, vr), { resume: true });
    const freeze = fresh([music('statue')], b, 120, vr);
    assert.deepEqual(pause(freeze), { objective: 'Light stops the Statue',
      action: 'Hold your beam on it', desktop: 'Hold your beam on it' });
    const light = { ...b, torch: true };
    const both = [music('listener', 'statue'), hunted], charge = { what: 'sting', who: 'statue' };
    const mixed = [...both, charge];
    // In Great Hall the Statue starts its pursuit at the tail of the
    // Listener's theme. Its own music comes in after a gap. The same
    // trigger advice should survive the gap and stop at a real conflict.
    const onFoot = makeFirstWarning(), onCamera = makeTabletWarning();
    const darkHall = { ...b, torch: false, pace: 'sneak' };
    const inHand = { ...darkHall, tablet: true };
    const beam = vr ? 'Right trigger: beam on' : 'F: beam on';
    for (const [i, sounds] of [[...warning, hunted, charge], [hunted], [...warning, hunted], both].entries()) {
      assert.equal(pause(onFoot(sounds, darkHall, 563.25 + .25 * i, vr)).action, beam);
      onCamera.hear(sounds);
      assert.equal(onCamera.read(inHand, vr ? 'X' : 'Tab'), beam);
    }
    assert.equal(pause(onFoot(both, darkHall, 567.25, vr)).action, beam);
    // Same Great Hall stride. Look around with the head, not the body
    // or the flashlight. No sound tick or camera movement is needed.
    const player = { ...darkHall, x: 21.007, z: 25.139, yaw: -8.639 };
    const statue = { id: 'statue', awake: true, mode: 'chase', x: 29.3, z: 24.5, lit: false };
    const cue = onFoot(both, player, 567.5, vr);
    const show = (look, target = statue, advice = cue, range = rules.flash.range) =>
      noticeInView(player, look, [target], advice, false, floor.clearLine, range);
    assert.deepEqual(pause(show(player.yaw)), { objective: 'Statue: turn left', action: beam, desktop: 'F: beam on' });
    assert.equal(pause(show(0)).objective, 'Statue: turn right');
    assert.equal(pause(show(Math.PI/2)).objective, 'Statue: turn around');
    assert.equal(show(-Math.PI/2), cue);
    assert.equal(show(-Math.PI/2 + Math.PI/8), cue);
    assert.equal(player.yaw, -8.639);
    assert.equal(show(player.yaw, statue, freeze), freeze, 'no turn on music alone');
    assert.equal(show(player.yaw, { ...statue, x: 26 }), null, 'leave close view clear');
    assert.equal(noticeInView(player, player.yaw, [statue], cue, true, floor.clearLine, rules.flash.range), null);
    assert.equal(noticeInView(player, player.yaw, [statue], cue, false, () => false, rules.flash.range), cue);
    for (const patch of [{ awake: false }, { mode: 'patrol' }, { mode: 'goto' }, { lit: true }, { id: 'lamp' }])
      assert.equal(show(player.yaw, { ...statue, ...patch }), cue);
    const facing = -Math.PI/2, far = { ...statue, x: 39.9, z: 21.83 };
    assert.equal(show(facing, far), cue, 'switch the beam on first');
    player.torch = true;
    assert.deepEqual(pause(show(player.yaw)), { objective: 'Statue: turn left', action: 'Aim at its chest', desktop: 'Aim at its chest' });
    assert.equal(pause(show(player.yaw, far)).objective, 'Statue: turn left', 'turn first even at long range');
    assert.deepEqual(pause(show(facing, far)), {
      objective: 'Statue out of range', action: 'Aim at its chest', desktop: 'Aim at its chest' });
    assert.equal(noticeInView(player, facing, [far], cue, false, () => false, rules.flash.range), cue, 'no range through walls');
    assert.equal(show(facing, far, cue, 20), cue, 'live flashlight tuning');
    // Whole coordinates make the inclusive 14 m boundary exact.
    const edge = { ...statue, x: 35, z: player.z, far: 14.3 };
    assert.equal(noticeInView({ ...player, x: 21 }, facing, [edge], cue, false, floor.clearLine, 14), cue, 'inclusive straight-line range');
    assert.equal(show(facing, { ...statue, x: 34.66, z: 23.51, far: 14.03 }), cue, 'inside range around the pier');
    player.statueHold = 'beam';
    assert.equal(show(facing, far), cue, 'the actual hold takes priority');
    assert.equal(show(player.yaw), cue);
    assert.equal(pause(cue).action, 'Beam holds it. Sneak past.');
    player.statueHold = 'room';
    assert.equal(show(player.yaw), cue);
    assert.equal(pause(cue).action, 'Room lights hold it');
    const gone = [music('statue'), hunted, { what: 'hunt ends', who: 'statue' }];
    assert.equal(onFoot(gone, darkHall, 567.75, vr), null);
    onCamera.hear(gone);
    assert(!onCamera.statueChasing);
    for (const conflict of [[music('lamp'), hunted, charge], [...chase, charge], [...warning, hunted]]) {
      assert.equal(onFoot(conflict, darkHall, 568, vr), null);
      onCamera.hear(conflict);
      assert.equal(onCamera.read(inHand, vr ? 'X' : 'Tab'), null);
    }
    assert.equal(fresh(both, b, 124, vr), null);
    assert.deepEqual(pause(fresh(mixed, { ...b, torch: false }, 125, vr)), {
      objective: 'Light stops the Statue', action: vr ? 'Right trigger: beam on' : 'F: beam on', desktop: 'F: beam on' });
    const firstAim = fresh(both, light, 125.25, vr);
    assert.equal(pause(firstAim).action, 'Aim at its chest');
    light.statueHold = 'beam';
    assert.equal(pause(firstAim).action, 'Beam holds it. Sneak past.');
    light.statueHold = 'room';
    assert.equal(pause(firstAim).action, 'Room lights hold it');
    light.statueHold = null;
    assert.equal(pause(fresh(both, light, 129, vr)).action, 'Aim at its chest');
    assert.deepEqual(fresh(both, { ...light, statueHold: 'beam' }, 129.25, vr), { resume: true });
    assert.equal(fresh(both, light, 129.5, vr), null);
    const atWall = makeFirstWarning();
    atWall(mixed, darkHall, 125, vr);
    assert.deepEqual(atWall(both, { ...darkHall, statueHold: 'room' }, 129, vr), { resume: true });
    // From Great Hall to Storage with the volume down. The Statue
    // chase outlives its first lesson. A second theme isn't a second
    // hunter, but a second hunt can start without a nearby sting.
    {
      const foot = makeFirstWarning(), camera = makeTabletWarning(foot.escape, directions.toCover);
      const start = who => ({ what: 'hunt starts', who });
      const end = who => ({ what: 'hunt ends', who });
      const bronze = [music('statue'), hunted];
      const corridor = { ...darkHall, x: 26.55, z: 11.79, yaw: Math.PI / 2, torch: true, statueHold: 'room' };
      const stopped = { ...corridor, pace: 'still' };
      const open = { ...stopped, tablet: true };
      const route = { room: 'corridor', next: 'Storage', bearing: 0, door: 'D2', code: 'J4', turn: 'Ahead' };
      const tick = (t, sounds, feet, hold) => {
        camera.hear(sounds);
        return foot(sounds, feet, t, vr, null, true, route.code, hold);
      };
      const first = tick(297.25, [...bronze, start('statue'), charge], darkHall);
      assert.equal(pause(first).action, beam);
      assert.deepEqual(tick(301.25, bronze, light, 'beam'), { resume: true });
      assert.equal(tick(319.75, both, light, 'beam'), null);
      // The fresh rules hold arrives before the body updates.
      const stop = tick(322, both, { ...corridor, statueHold: 'beam' }, 'room');
      assert.equal(stop.text, stopCue);
      const frozen = { id: 'statue', x: 29.08, z: 12.29, mode: 'chase', awake: true, lit: true };
      const passing = { id: 'listener', x: 26.34, z: 11.79, awake: true };
      const visible = (p, advice, targets, yaw = p.yaw) => clearForNotice(p, yaw, targets, advice);
      assert(visible(corridor, stop, [frozen]));
      assert(!visible(corridor, stop, [frozen, passing]));
      const hold = tick(322.25, both, stopped);
      assert.equal(hold.text, holding);
      assert(visible(stopped, hold, [frozen]));
      assert(!visible(stopped, hold, [frozen, passing]));
      assert(!visible(stopped, hold, [frozen], -stopped.yaw));
      assert.equal(tick(323, both, open), null);
      assert.deepEqual(camera.panel(open, key(), route), { warning: 'Danger · Hold still', escape: { heading: 'Danger' } });
      assert.equal(camera.read({ ...open, pace: 'walk' }, key(), route), 'Listener: stop');
      assert.equal(camera.read({ ...open, statueHold: 'beam' }, key(), route), 'Beam holds the Statue');
      assert.equal(camera.read({ ...open, statueHold: null }, key(), route), 'Check the Statue');
      assert(camera.statueChasing);
      assert.equal(tick(333.5, both, stopped).text, holding);
      assert.deepEqual(tick(336, bronze, stopped), { resume: true });
      assert.equal(tick(336.25, bronze, stopped), null);
      assert.deepEqual(camera.panel(open, key(), route), { warning: 'Room lights hold it', statueHold: 'room' });
      const turn = { route: true };
      assert(visible(stopped, turn, [frozen]));
      assert(!visible(stopped, turn, [frozen], -stopped.yaw));
      assert(!visible({ ...stopped, statueHold: 'beam' }, turn, [frozen]));
      assert(!visible(stopped, turn, [frozen, { ...passing, x: 28 }]));
      for (const patch of [{ prompt: 'Grip' }, { phase: 'hidden' }, { holding: 1 }, { loadMoving: true }])
        assert.equal(tick(337, both, { ...stopped, ...patch }), null);
      assert.equal(tick(338, both, stopped, null), null);
      assert.equal(tick(339, [music('lamp', 'listener', 'statue'), hunted], stopped), null);
      assert.equal(tick(340, both, stopped).text, holding);
      assert.equal(tick(341, [...both, start('listener')], stopped), null);
      assert.equal(tick(342, both, stopped), null);
      assert.notEqual(camera.read(open, key(), route), 'Danger · Hold still');
      assert.equal(tick(343, [...both, end('listener')], stopped).text, holding);
      assert.equal(tick(344, [...both, end('statue'), start('listener')], stopped), null);
      assert.equal(tick(345, both, stopped), null);
    }
    for (const sounds of [mixed, both]) {
      watch.hear(sounds);
      assert(watch.statueChasing);
      assert.equal(watch.read({ ...reading, torch: false }, 'X'), 'Right trigger: beam on');
      assert.equal(watch.read({ ...reading, torch: true, statueHold: 'beam' }, 'X'), 'Beam holds the Statue');
    }
    for (const conflict of [[music('lamp', 'statue'), hunted, charge], [...mixed, chase.at(-1)], both]) {
      assert.equal(fresh(conflict, b, 130, vr), null);
      watch.hear(conflict);
      assert(!watch.statueChasing);
      assert.equal(watch.read(reading, 'X'), null);
    }
    const lamp = fresh([music('lamp')], light, 135, vr);
    assert.match(lamp.text, vr ? /Right trigger: beam off/ : /F: beam off/);
    assert.equal(pause(lamp).desktop, 'F: beam off');
    light.torch = false;
    assert.match(lamp.text, /Tablet closed\. Beam off/);
    assert.equal(pause(lamp).desktop, 'Tablet closed. Beam off.');
    assert.equal(fresh([music('lamp')], light, 139, vr), null);
    const dark = { ...light, pace: 'still' }, lantern = [music('lamp')];
    assert.equal(fresh(lantern, dark, 140, vr), null, 'no late turn after walking through the warning');
    for (const [when, sounds] of [[138, []], [139, lantern]]) {
      const lesson = makeFirstWarning();
      assert.match(lesson(lantern, dark, 135, vr).text, /Tablet closed\. Beam off/);
      assert.deepEqual(lesson(sounds, dark, when, vr), { resume: true });
      assert.equal(lesson(sounds, dark, when + .25, vr), null);
    }
    for (const [guard, mix] of [[dark, [...lantern, hunted]], [{ ...dark, torch: true }, lantern]]) {
      const lesson = makeFirstWarning();
      assert(lesson(lantern, guard, 135, vr).hunter);
      assert.equal(lesson(mix, guard, 139, vr), null);
    }
  }
  let key = 'A';
  const light = { ...b, torch: true };
  const tell = makeFirstWarning(null, null, null, null, () => key);
  const near = [music('lamp')];
  assert.equal(tell(near, { ...light, phase: 'hidden' }, 9, true), null);
  assert.equal(tell(near, { ...light, tablet: true }, 10, true), null);
  const lamp = tell(near, light, 11, true);
  assert.match(lamp.text, /Lamplighter tracks light.*Left trigger: beam off/);
  const headsetWords = { hunterCue: true, said: lamp.text };
  key = 'Tab';
  assert.deepEqual(pausedWarning(headsetWords, lamp), { objective: 'The Lamplighter tracks light',
    action: 'Left trigger: beam off', desktop: 'F: beam off' });
  assert.match(lamp.text, /F: beam off/);
  assert.equal(tell([music('lamp', 'listener')], light, 12, true), null);
  assert.equal(tell(near, light, 13, true), null);
  const noSting = makeFirstWarning();
  assert.match(noSting(warning, b, 0, true).text, /Stop/);
  assert.equal(noSting([...warning, hunted], b, 1, true), null);

  // Crossing from Great Hall with the tap still open. Follow the rounded
  // needle, not a line through the seat, and look back across the aisle.
  const plate = floor.switches.find(s => s.room === 'lobby');
  const shift = { t: 580, jobs: [{ code: 'J12', brokeAt: 526, fixedAt: -1 }],
    F: { dark: false }, coolUntil: { [sim.R.lobby]: 580, [sim.R.hall]: 580 }, roomLit: {} };
  const guard = { ...b, x: 29.55, z: 30.08, yaw: -109 * Math.PI / 180, torch: true, tablet: true };
  const alarm = makeTabletWarning();
  const route = (p = guard) => directions(p, shift, 0, alarm.needsStatueLight);
  const follow = (p, key) => alarm.panel(p, key, route(p));
  const musicOnly = music('statue'), charge = { what: 'sting', who: 'statue' };
  const frozen = { id: 'statue', awake: true, mode: 'chase', lit: true, x: 34.657, z: 23.505 };
  const held = (p, target = frozen, sight = floor.clearLine) => alarm.holdsStatue(p, route(p), target, sight);
  for (const heard of [[musicOnly], [musicOnly, hunted], [music('statue', 'listener'), hunted]]) {
    alarm.hear(heard);
    assert(!alarm.statueChasing);
    const musicGuard = { ...guard, tablet: false, statueHold: 'room', z: 29.5 };
    follow(musicGuard, 'X');
    assert(!held(musicGuard), 'music and a lit figure are not a confirmed charge');
    assert.equal(route().next, 'Restrooms');
  }
  alarm.hear([musicOnly, hunted, charge]);
  assert.equal(route({ ...guard, z: 29.5 }).next, 'Lobby');
  // Don't turn toward the plate until the guard has actually stopped
  // the charge. Side-step around the pier without turning the beam.
  const aisle = { ...guard, x: 21.007, z: 25.139, yaw: -Math.PI / 2, tablet: false, pace: 'sneak' };
  const step = (p, sight = floor.clearLine, key = 'X') => {
    const leg = route(p);
    return dispatch({ ...session, night: shift }, p, leg, key, true, null, alarm.holdsStatue(p, leg, frozen, sight));
  };
  assert.equal(route(aisle).next, 'Lobby');
  aisle.statueHold = 'beam';
  assert.equal(route(aisle).turn, 'Walk forward');
  assert.equal(route(aisle).next, 'Switch by arch');
  const bend = { ...aisle, x: 26.007 };
  assert.equal(route(bend).turn, 'Forward right');
  assert.match(step({ ...bend, statueHold: null }).text, /Forward right · Aim again/);
  const cart = { ...bend, x: 28.128, z: 28.26, offer: 0, prompt: 'Left grip: take bottles' };
  assert.match(step(cart).text, /Green switch by arch.*Step right · Beam holds it/);
  assert.equal(step({ ...cart, pace: 'still' }), null);
  assert.equal(step({ ...cart, holding: 0, offer: -1 }), null);
  const wall = { ...aisle, x: 28.128, z: 29.26 };
  assert.match(step(wall).text, /Turn right to switch/);
  const reached = { ...wall, pace: 'still', focus: { kind: 'switch', o: directions.escapeSwitch(wall, shift) },
    prompt: 'Left trigger: room light on' };
  assert.equal(reached.focus.o.room, 'hall');
  assert.equal(step(reached), null);
  assert.equal(follow({ ...reached, tablet: true }, 'Tab').escape.control, 'E: Light Great Hall');
  shift.roomLit[sim.R.hall] = 1;
  const lit = { ...reached, focus: { ...reached.focus, canDarken: true }, statueHold: 'room',
    torch: false, yaw: -8.247, prompt: 'Left trigger: room light off' };
  assert.equal(route(lit).next, 'Lobby');
  follow(lit, 'X');
  assert.deepEqual(step(lit), { text: 'Lights hold it · Ahead: Lobby', route: true, keepPrompt: true, offPlate: '' });
  assert.deepEqual(step(lit, () => false), { text: 'Ahead: Lobby', route: true, keepPrompt: true });
  const glance = { ...lit, focus: null, prompt: '', yaw: -7.104 };
  assert.deepEqual(step(glance), { text: 'Room lights hold the Statue' + DISPATCH_BREAK + 'Right: Lobby', route: true });
  for (const [key, beam, wall] of [['X', 'Right trigger', 'Left trigger'], ['A', 'Left trigger', 'Right trigger'], ['Tab', 'F', 'E']]) {
    const atPlate = { ...lit, torch: true, prompt: wall + ': room light off' };
    const away = { ...glance, torch: true };
    const action = beam + ': beam off';
    const cue = step(atPlate, floor.clearLine, key);
    assert(cue.keepPrompt);
    assert.equal(cue.text, 'Lights hold it · Ahead: Lobby' + (key === 'Tab' ? DISPATCH_BREAK + action : ''));
    assert.equal(cue.offPlate, key === 'Tab' ? undefined : action);
    assert.deepEqual(step(away, floor.clearLine, key), { text: 'Lights hold it · Right: Lobby' + DISPATCH_BREAK + action, route: true });
    assert(!noticeInView(atPlate, 0, [{ awake: true, x: atPlate.x, z: atPlate.z - 1 }], cue));
    assert.equal(step(atPlate, () => false, key).offPlate, undefined);
    assert(!step(away, () => false, key).text.includes('beam off'));
    assert(!step({ ...away, statueHold: 'beam' }, floor.clearLine, key).text.includes('beam off'));
    assert.equal(step({ ...away, tablet: true }, floor.clearLine, key), null);
    assert.equal(atPlate.prompt, wall + ': room light off');
    assert(atPlate.torch && away.torch);
  }
  assert.equal(step(glance, () => false).text, 'Tap in Restrooms' + DISPATCH_BREAK + 'Right: Lobby');
  assert.equal(step({ ...glance, statueHold: null }).text, 'Tap in Restrooms' + DISPATCH_BREAK + 'Right: Lobby');
  assert.equal(step({ ...glance, tablet: true }), null);
  assert(!held({ ...glance, phase: 'entering' }));
  for (const change of [{ id: 'lamp' }, { awake: false }, { lit: false }, { mode: 'goto' }])
    assert(!held(glance, { ...frozen, ...change }));
  shift.jobs.push({ code: 'J6', brokeAt: shift.t, fixedAt: -1 });
  assert.match(step(glance).text, /^New: .*Armour hall.*Route: Restrooms.*Right: Lobby/);
  assert.equal(step({ ...lit, torch: true }).offPlate, undefined);
  assert(!step({ ...glance, torch: true }).text.includes('beam off'));
  shift.jobs.pop();
  assert(!alarm.needsStatueLight);
  follow({ ...guard, statueHold: 'room' }, 'X');
  assert(!held({ ...guard, statueHold: 'room' }, frozen, () => true), 'do not carry the hall stop into the Lobby');
  assert.equal(route().next, 'Restrooms', 'holding across the arch must not send the guard to another switch');
  alarm.hear([musicOnly, hunted, { what: 'light off', room: 'hall' }]);
  assert(!held(lit), 'switching off clears a stale hold');
  assert.equal(route().next, 'Switch by Security', 'the original room lost power');
  follow(lit, 'X');
  assert.equal(route().next, 'Restrooms');
  alarm.hear([musicOnly, hunted, charge]);
  assert(!held(lit), 'a second charge cannot inherit the stop');
  assert.equal(route().next, 'Switch by Security', 'a new charge needs its own light');
  shift.roomLit[sim.R.hall] = 0;
  alarm.hear([musicOnly, hunted]);
  assert.equal(route().light, 'walk');
  assert.equal(route().turn, 'Step right');
  assert.equal(follow(guard, 'X').escape.next, 'Switch by Security');
  assert.equal(follow(guard, 'X').warning, 'Statue: aim again');
  // A sprint can end beside the settee, inside the compass's extra
  // margin. Don't reverse the next step back toward the charge.
  for (const [x, z] of [[30.66, 31.2], [30.35, 31.168], [30.14, 31.13]]) {
    assert.equal(route({ ...guard, x, z, yaw: -96 * Math.PI / 180 }).turn, 'Back up');
  }
  const confirmed = follow({ ...guard, statueHold: 'beam' }, 'X');
  assert.equal(confirmed.warning, 'Beam holds the Statue');
  assert.equal(confirmed.statueHold, 'beam');
  assert.deepEqual(confirmed.escape, follow(guard, 'X').escape);
  for (const [key, trigger] of [['X', 'Right trigger'], ['A', 'Left trigger'], ['Tab', 'F']]) {
    const off = { ...guard, torch: false };
    const panel = follow(off, key);
    assert.equal(panel.warning, trigger + ': beam on');
    const view = { tablet: true, tabletWords: { warning: panel.warning, escapeHeading: panel.escape.heading }, route: route() };
    assert.equal(pausedWarning(view, null, alarm, off).desktop, 'F: beam on');
  }
  for (const block of [{ holding: 0 }, { loadMoving: true }, { phase: 'entering' }]) {
    assert.equal(route({ ...guard, ...block }).next, 'Restrooms');
  }
  for (const reason of ['power', 'cooldown']) {
    shift.F.dark = reason === 'power';
    shift.coolUntil[sim.R.lobby] = shift.t + (reason === 'cooldown' ? 1 : 0);
    assert.equal(route().next, 'Restrooms');
    assert.deepEqual(follow(guard, 'A'), { warning: 'Statue: aim again' });
    assert.equal(follow({ ...guard, torch: false }, 'A').warning, 'Left trigger: beam on');
  }
  shift.t++;
  const down = { ...guard, tablet: false };
  const onFoot = p => dispatch({ ...session, night: shift }, p, route(p), 'X');
  assert.match(onFoot(down).text, /Green switch by Security.*Step right · Aim again/);
  assert.match(onFoot({ ...down, statueHold: 'beam' }).text, /Step right · Beam holds it/);
  const nearby = [{ awake: true, x: 34.1, z: 31.6 }];
  assert(!clearForNotice(down, down.yaw, nearby, onFoot(down)));
  assert(clearForNotice(down, down.yaw + Math.PI, nearby, onFoot(down)));
  let steps = 0;
  while (route().light === 'walk') {
    const leg = follow(guard, 'X').escape;
    const angle = guard.yaw - arrowAngle(leg.bearing);
    const x = guard.x - .2 * Math.sin(angle), z = guard.z - .2 * Math.cos(angle);
    assert(++steps < 50 && floor.walkable(guard.x, guard.z, x, z), 'Blocked on the switch detour');
    guard.x = x; guard.z = z; guard.yaw += .04;
  }
  assert.equal(route().light, 'face');
  assert(Math.hypot(plate.x - guard.x, plate.z - guard.z) <= .72);
  for (const key of ['X', 'A', 'Tab']) assert.equal(follow(guard, key).warning, key + ': close · Face switch');
  const ready = { ...guard, tablet: false, focus: { kind: 'switch', o: plate }, prompt: 'Left trigger: room light on' };
  assert.equal(onFoot(ready), null);
  const resume = makeRouteReminder();
  resume(ready, shift, route(ready));
  shift.roomLit[sim.R.lobby] = 1;
  assert.equal(route().next, 'Restrooms');
  assert.equal(route().code, 'J12');
  assert.deepEqual(follow(guard, 'X'), { warning: 'Statue: aim again' }, 'the switch alone proves nothing');
  assert.deepEqual(follow({ ...guard, statueHold: 'room', torch: false }, 'X'),
    { warning: 'Room lights hold it', statueHold: 'room' });
  const blocked = { ...guard, torch: false };
  alarm.hear([musicOnly, hunted, { what: 'light off', room: 'hall' }]);
  assert.deepEqual(follow(blocked, 'X'), { warning: 'Check the Statue' });
  assert.equal(route(blocked).next, 'Restrooms');
  for (const dark of [{ what: 'light put out', room: 'lobby' }, { what: 'breaker pops', room: 'lobby' },
      { what: 'light off', room: 'lobby' }, { what: 'fault starts', job: 'J1' }]) {
    alarm.hear([musicOnly, hunted, dark]);
    assert.deepEqual(follow(blocked, 'X'), { warning: 'Right trigger: beam on' });
    follow({ ...blocked, tablet: false, statueHold: 'room' }, 'X');
  }
  const past = { ...guard, x: 34.12, z: 37.44, torch: false };
  assert.equal(route(past).room, 'rest');
  assert.deepEqual(follow(past, 'X'), { warning: 'Statue: use beam or switch' });
  alarm.hear([musicOnly, hunted, charge]);
  assert.deepEqual(follow(past, 'X'), { warning: 'Right trigger: beam on' });
  const away = { ...guard, tablet: false, yaw: -Math.PI / 2 };
  assert(resume(away, shift, route(away)));
  shift.roomLit[sim.R.lobby] = 0;
  alarm.hear([musicOnly]);
  assert(!alarm.statueChasing);
  assert.equal(route().next, 'Restrooms');
  assert.equal(follow(guard, 'X').escape, undefined);
}

// Backing into reach with a mouse. The beam and the view point together.
// A held key on approach must not light the room or turn it off again.
{
  const alarm = makeTabletWarning();
  const n = sim.openNight(rules, null, 1912, { tell: true });
  const view = Object.assign(Object.create(n), { R: sim.R });
  const player = makeBody({ nav, map, free, sight, rules,
    reachBehind: (s, night) => alarm.needsStatueLight && guide.escapeSwitch(s, night) });
  const guide = makeDirections(nav, sim, player), p = player.state;
  const plate = player.switches.find(s => s.room === 'lobby');
  const step = (use, tablet = false) => {
    player.step({ ...blankIntent(), use, tablet, keep: true }, view);
    return player.human();
  };
  player.start();
  const near = () => assert(player.put(26.78, 35.62, 30, 30));
  near();
  const theme = { what: 'music', near: [{ who: 'statue' }] };
  alarm.hear([theme]);
  assert.equal(step(true).sw, -1, 'music alone is not a chase');
  alarm.hear([theme, { what: 'heartbeat', hunted: true }, { what: 'sting', who: 'statue' }]);
  assert(player.put(25.5, 36.7, 24, 36.7));
  assert.equal(guide.escapeSwitch(p, view), null, 'Security side of wall');
  assert.equal(step(false).sw, -1);
  near();
  n.F.dark = true;
  assert.equal(step(true).sw, -1);
  assert(!p.focus?.behind);
  n.F.dark = false;
  n.coolUntil[sim.R.lobby] = n.t + 1;
  step(false);
  assert.equal(step(true).sw, -1);
  assert(!p.focus?.behind);
  n.coolUntil[sim.R.lobby] = n.t;
  assert(player.put(27.55, 36.5, 30, 30));
  step(false);
  assert.equal(step(true).sw, -1, 'outside arm’s reach');
  near();
  const yaw = p.yaw;
  assert.equal(step(true, true).sw, -1, 'no new press');
  assert(p.focus.behind);
  const route = guide(p, n, 0, true);
  const panel = alarm.panel({ ...p, statueHold: 'beam' }, 'Tab', route);
  assert.equal(panel.warning, 'Beam holds the Statue');
  assert.equal(panel.escape.control, 'E: Light the Lobby');
  assert.equal(panel.escape.bearing, undefined);
  assert.equal(step(false).sw, -1);
  assert.equal(p.prompt, panel.escape.control);
  const hand = step(true);
  assert.equal(hand.sw, plate.i);
  assert(hand.flash && p.yaw === yaw);
  n.tick(hand);
  assert(n.roomLitEff(sim.R.lobby));
  assert.equal(step(true).sw, -1);
  step(false);
  assert.equal(step(true).sw, -1, 'never turn a lit room off behind you');
  assert(!p.focus?.behind);
  assert(player.put(p.x, p.z, plate.x, plate.z));
  step(false);
  assert.equal(p.prompt, 'E: room light off');
  assert(p.focus.canDarken && !p.focus.canLight);
  assert.equal(step(true).sw, plate.i);
  // A body without the keyboard fallback still has to face the control.
  const vr = makeBody({ nav, map, free, sight, rules });
  vr.start();
  vr.words(WORDS.headset);
  n.roomLit[sim.R.lobby] = 0;
  assert(vr.put(26.78, 35.62, 30, 30));
  vr.step({ ...blankIntent(), use: true }, view);
  assert.equal(vr.human().sw, -1);
  assert(!vr.state.focus?.behind);
}

// Use the actual night rather than inferring a hit from a trigger or switch.
// A raised wrist and the court's stonework interrupt the line to the Statue.
{
  const n = sim.openNight(rules, null, 7, { only: ['statue'], wakeAll: true });
  const statue = n.C[0], room = sim.R.sculpture, spot = sim.roomAnchor[room];
  const sw = nav.switches.findIndex(s => s.room === 'sculpture'), plate = nav.switches[sw].node;
  const at = node => ({ x: nav.x[node], y: nav.y[node] });
  function step(node, extra) {
    const { x, y } = at(node);
    n.tick({ x, y, flash: true, fx: nav.x[statue.node] - x, fy: nav.y[statue.node] - y,
      pace: 'still', fh: 1.4, fup: 0, ftall: [2, 2, 2], ...extra });
    assert(!n.done);
    return n.P.statueHold;
  }
  while (!statue.awake || n.t < statue.graceUntil + rules.dt) {
    step(spot);
    if (!statue.awake || n.t < statue.graceUntil) assert.equal(n.P.statueHold, null);
  }
  assert(n.P.own && statue.lit && n.P.statueHold === 'beam');
  const start = n.posOf(statue);
  assert.equal(step(spot), 'beam');
  assert.deepEqual(n.posOf(statue), start);
  assert.equal(step(spot, { fup: 8 }), null);
  assert(!statue.lit);
  assert.notDeepEqual(n.posOf(statue), start);
  assert.equal(step(spot), 'beam');
  assert.equal(step(plate, { sw }), null, 'lit but blocked, even in the same room');
  assert(statue.lit && n.roomLitEff(room));
  assert.equal(step(spot), 'room', 'room takes priority over the beam');
  assert.equal(step(spot, { flash: false }), 'room');
  assert.equal(step(nav.start.node, { flash: false }), null, 'no sight through the Security wall');
  assert(statue.lit);
  assert.equal(step(plate, { sw, flash: false }), null);
  assert(!statue.lit && !n.roomLitEff(room));
}

// Leave the tablet open beyond the alarm, then put it away. The
// reminder is short, follows a stationary turn, and yields to the hand.
{
  const remind = makeRouteReminder();
  const b = { ...body, x: 23, z: 37.4, yaw: Math.PI / 2, tablet: true, holding: -1 };
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 51 };
  const step = () => {
    const d = directions(b, n);
    return dispatch({ ...session, night: n }, b, d, 'X', remind(b, n, d))?.text ?? '';
  };
  const guide = (key) => outageGuide(directions(b, n), jobs[2], 'Workshop', key);
  assert.equal(step(), '');
  assert.equal(guide('X').next, 'Lobby');
  assert.match(guide('X').caption, /Turn around/);
  assert.match(guide('A').lower, /^A:/);
  assert.match(guide('Tab').action, /hold E/);
  assert.match(guide('X').action, /Reset.*counterclockwise/);
  n.t = 62; b.tablet = false;
  assert.match(step(), /Climate alarm in Workshop.*Behind you: Lobby/);
  b.yaw *= -1;
  assert.match(step(), /Ahead: Lobby/);
  n.t = 68;
  assert.equal(step(), '');
  b.x = 27; b.prompt = 'Left trigger: room light on';
  b.focus = { kind: 'switch' }; b.pace = 'still';
  assert.equal(step(), '');
  b.pace = 'walk';
  assert.match(step(), /Great Hall$/);
  b.pace = 'still';
  const door = directions(b, n);
  const both = dispatch({ ...session, night: n }, b, door, 'X', remind(b, n, door));
  assert(both.keepPrompt && both.route);
  assert.equal(both.text, door.turn + ': Great Hall');
  n.t += .75;
  assert.equal(step(), '');
  b.prompt = ''; b.focus = null;
  assert.match(step(), /Great Hall$/);
  n.t = 80; b.phase = 'hidden';
  assert.equal(step(), '');
  b.phase = 'free';
  assert.match(step(), /Great Hall$/);
  b.x = 36; b.z = 9.5;
  assert.equal(guide('X').next, 'Climate panel');
  assert.match(step(), /Climate panel$/);
  // Approaching the worktable, the guard has to veer around it. Then
  // turn in place until the pointer is upright, and turn too far.
  Object.assign(b, { x: 37.247, z: 8.166, yaw: 0 });
  const diagonal = guide('X');
  assert.equal(diagonal.caption, 'Bear right');
  assert.equal(Math.round(diagonal.angle * 180 / Math.PI), 30);
  assert.match(step(), /Bear right: Climate panel$/);
  b.yaw -= diagonal.angle;
  assert.equal(guide('Tab').caption, 'Straight ahead');
  assert.match(step(), /Ahead: Climate panel$/);
  b.yaw -= diagonal.angle;
  assert.equal(guide('A').caption, 'Bear left');
  assert.match(step(), /Bear left: Climate panel$/);
  n.jobs[0].fixedAt = n.t;
  assert.match(step(), /Repair complete/);
  assert.equal(guide('X'), null);
  const retry = { t: 0, jobs: [] };
  assert.equal(remind(b, retry, directions(b, retry)), false);
}

// Leaving the striped trolley looking away from D3. Name the alarm
// room once. Keep naming a different first door and the panel inside.
for (const key of ['Tab', 'X', 'A']) {
  const b = { ...body, x: 32.3, z: 11.4, yaw: 96.772 * Math.PI / 180, pace: 'still', holding: -1, offer: -1 };
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 5252 * BODY_DT };
  const show = (view, remind = true) => dispatch({ ...session, night: n }, view, directions(view, n), key, remind);
  const heading = 'Climate alarm in Workshop' + DISPATCH_BREAK;
  assert.equal(directions(b, n).door, 'D3');
  assert.deepEqual(show(b), { text: heading + 'Turn around', route: true });
  assert.equal(show({ ...b, yaw: 0 }).text, heading + 'Turn right');
  assert.equal(show({ ...b, yaw: Math.PI }).text, heading + 'Turn left');
  // The corridor bend and the opening are different points. Facing
  // east the door is left, facing west it's right; neither is a snap.
  for (const [x, z, yaw, side] of [[32.549, 11.378, -85, 'left'], [34.69, 10.76, -75, 'left'], [37.31, 10.76, 75, 'right']]) {
    const view = { ...b, x, z, yaw: yaw * Math.PI / 180 };
    const a = directions(view, n);
    assert.equal(a.door, 'D3');
    assert.equal(a.turn, 'Ahead');
    assert.equal(a.doorSide, side);
    for (const snap of [0, 30, 45]) {
      const route = directions(view, n, snap);
      assert.equal(route.turn, a.turn);
      assert.equal(route.bearing, a.bearing);
      assert.equal(dispatch({ ...session, night: n }, view, route, key, true).text, heading + 'Door ahead on the ' + side);
    }
  }
  assert.equal(show({ ...b, x: 36, z: 11.5, yaw: 0 }).text, heading + 'Straight ahead');
  assert.equal(show({ ...b, x: 34.69, z: 10.76, yaw: -Math.PI / 3 }).text, heading + 'Straight ahead');
  assert.equal(show({ ...b, x: 30, z: 14, yaw: 0 }).text, heading + 'Ahead: Service corridor');
  assert.match(show({ ...b, x: 36, z: 9.5, yaw: 0 }).text, /: Climate panel$/);
  assert.equal(show({ ...b, tablet: true }), null);
  n.jobs[0].brokeAt = n.t;
  assert.equal(show(b, false).text, heading + 'Turn around');
  n.jobs.push({ code: 'J6', brokeAt: n.t, fixedAt: -1 });
  assert.equal(show(b).text, 'New: Motion sensor in Armour hall' + DISPATCH_BREAK + 'Route: Workshop · Turn around');
}

// Only the just-vacated trolley yields a stationary marker to the turn.
// There is no second timer, and no delay before E or a grip can re-enter.
for (const key of ['Tab', 'X', 'A']) {
  const h = floor.hides.find(h => h.code === 'H9');
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 86 };
  const b = { ...body, x: h.ex, z: h.ez, yaw: 0, pace: 'still', holding: -1, offer: -1,
    prompt: 'Hide', focus: { kind: 'hide', i: h.i, o: h, open: true } };
  const remind = makeRouteReminder();
  const cue = (t, patch = {}, current = n) => {
    current.t = t;
    const view = { ...b, ...patch }, route = directions(view, current);
    return dispatch({ ...session, night: current }, view, route, key, remind(view, current, route));
  };
  const out = { phase: 'exiting', hidden: h.i };
  const right = { text: 'Climate alarm in Workshop' + DISPATCH_BREAK + 'Turn right', route: true };
  assert.equal(cue(86, out), null);
  assert.deepEqual(cue(87), right);
  assert.deepEqual(cue(88, { pace: 'sneak' }), right);
  assert.deepEqual(cue(88.25), right);
  for (const patch of [{ crouch: true }, { holding: 0 }, { loadMoving: true },
    { focus: { ...b.focus, engaged: true } }, { entryQueued: h.i, pace: 'walk' },
    { focus: { ...b.focus, open: false } }]) assert.equal(cue(89, patch), null);
  assert.deepEqual(cue(91.99), right);
  assert.equal(cue(92), null);
  cue(93, out);
  assert.deepEqual(cue(94), right);
  assert.equal(cue(95, { tablet: true }), null);
  assert.equal(cue(96), null);
  cue(97, { ...out, hidden: floor.hides.find(o => o.code === 'H8').i });
  assert.equal(cue(98), null);
  cue(99, out);
  assert.equal(cue(100, {}, { ...n }), null);
}

// Distance is left to walk on the floor grid. A turn or a backtrack
// doesn't buy more time. Catch up, then pass the old closest point.
for (const key of ['Tab', 'X', 'A']) {
  const remind = makeRouteReminder();
  const b = { ...body, x: 30, z: 12.7, yaw: -1, pace: 'sneak', holding: -1, offer: -1 };
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 104 };
  const d = directions(b, n);
  assert(d.remaining > 0 && Number.isFinite(d.remaining));
  function at(t, walked, patch = {}) {
    n.t = t;
    const view = { ...b, ...patch };
    const route = { ...d, remaining: d.remaining - walked };
    return dispatch({ ...session, night: n }, view, route, key, remind(view, n, route));
  }
  assert.equal(at(104, 0), null);
  assert.equal(at(105, .25), null);
  const turn = d.turn + ': Workshop';
  assert.equal(at(106, .5).text, turn);
  assert.equal(at(108, .25).text, turn);
  assert.equal(at(109, .5, { pace: 'still' }), null);
  assert.equal(at(110, 1).text, turn);
  const tins = { offer: 6, prompt: 'Take paint tins' };
  assert.equal(at(110, 1, tins).text, turn);
  const stopped = { ...tins, pace: 'still' };
  const shared = at(110.25, 1, stopped);
  assert(shared.keepPrompt && shared.route);
  assert.equal(shared.text, turn);
  assert.equal(at(110.25, 1, { ...stopped, crouch: true }), null);
  assert.equal(at(110.75, 1, stopped), null);
  assert.equal(at(111, 1, { holding: 6, prompt: 'Throw paint tins' }), null);
  assert.equal(at(111, 1, { loadMoving: true }), null);
  assert.equal(at(111, 1, { tablet: true }), null);
  assert.equal(at(111.25, 1).text, 'Climate alarm in Workshop' + DISPATCH_BREAK + 'Straight ahead');
  assert.equal(at(116.25, 1), null);
}

// The Listener catches up on the run through the arch. A glance back
// clears the turn in the same frame, before the next sound or step.
{
  const b = { ...body, x: 28.18, z: 28.32, yaw: -5 * Math.PI / 8, pace: 'run' };
  const behind = { awake: true, x: 26, z: 25.3 };
  const ahead = { awake: true, x: 30, z: 29 };
  const turn = { route: true };
  assert(clearForNotice(b, b.yaw, [behind], turn));
  assert(!clearForNotice(b, b.yaw + Math.PI, [behind], turn));
  assert(!clearForNotice(b, b.yaw, [behind, ahead], turn));
  assert(!clearForNotice({ ...b, pace: 'walk' }, b.yaw, [behind], turn));
  assert(!clearForNotice(b, b.yaw, [behind], { repair: 'J6' }));
}

// Do not trade the tap direction for a detour to Security as the guard
// runs by the rail. Stopping or taking the handle still gets its own cue.
for (const open of [false, true]) {
  const o = floor.hides.find(h => h.code === 'H21');
  const focus = { kind: 'hide', o, open };
  const b = { ...body, x: 32.42, z: 34.95, yaw: Math.PI, pace: 'run', holding: -1, focus,
    prompt: open ? 'Slide to hide' : 'Coat rail empty. Try the Security office locker' };
  const n = { jobs: [{ code: 'J12', brokeAt: 525, fixedAt: -1 }], t: 582 };
  const d = directions(b, n);
  const remind = makeRouteReminder();
  remind({ ...b, tablet: true }, n, d);
  const see = view => dispatch({ ...session, night: n }, view, d, 'X', remind(view, n, d));
  // Facing south past the coats, the Restrooms door is on the east wall.
  assert.equal(d.door, 'D22');
  assert.equal(d.turn, 'Ahead');
  assert.equal(see(b).text, 'Tap in Restrooms' + DISPATCH_BREAK + 'Door ahead on the left');
  assert.equal(see({ ...b, crouch: true }), null);
  assert.equal(see({ ...b, holding: 1 }), null);
  assert.equal(see({ ...b, focus: { ...focus, engaged: true } }), null);
  b.pace = 'still';
  assert(see(b).keepPrompt);
  n.t += .75;
  assert.equal(see(b), null);
}

// Sound off, looking at the locker when the alarm rings. The input
// stays available for longer than the ordinary announcement. Turning
// away should reveal the live route once, not on every return.
for (const key of ['Tab', 'X', 'A']) {
  const remind = makeRouteReminder();
  const b = { ...body, x: 23, z: 37.4, yaw: Math.PI / 2, pace: 'still',
    prompt: 'Hide in the locker', focus: { kind: 'hide' }, steps: 0, saidUntil: -1 };
  const n = { jobs: [], t: 50 };
  function at(t, props = {}) {
    n.t = t;
    Object.assign(b, { steps: 60 * t }, props);
    const d = directions(b, n);
    const cue = remind(b, n, d);
    return dispatch({ ...session, night: n }, b, d, key, cue)?.text ?? '';
  }
  const free = { prompt: '', focus: null };
  const light = { prompt: 'Light on', focus: { kind: 'switch' } };
  assert.equal(at(50), '');
  n.jobs.push({ code: 'J3', brokeAt: 50.25, fixedAt: -1 });
  assert.equal(at(50.25), '');
  assert.equal(at(59), '');
  assert.equal(at(60, { ...free, loadMoving: true }), '');
  at(61, { loadMoving: false, saidUntil: 63 * 60 });
  assert.match(at(63), /^Climate alarm in Workshop.*Behind you: Lobby$/);
  assert.match(at(67.75, { yaw: -Math.PI / 2 }), /Ahead: Lobby$/);
  assert.equal(at(68), '');
  assert.equal(at(69, light), '');
  assert.equal(at(70, free), '');

  n.jobs.push({ code: 'J6', brokeAt: 100, fixedAt: -1 });
  assert.equal(at(100, light), '');
  assert.equal(at(109), '');
  assert.match(at(110, { pace: 'walk' }), /^New: Motion sensor in Armour hall.*Route: Workshop · Ahead: Lobby$/);
  assert.equal(at(111, { pace: 'still' }), '');
  assert.match(at(114.75, free), /^New: Motion sensor/);
  assert.equal(at(115), '');
  assert.equal(remind(b, { jobs: [], t: 0 }, {}), false);

  // A visible notification keeps its normal eight seconds. Reaching
  // for the locker later doesn't bank another five.
  n.jobs.length = 0;
  at(49, free);
  n.jobs.push({ code: 'J3', brokeAt: 50, fixedAt: -1 });
  assert.match(at(50), /^Climate alarm in Workshop/);
  assert.match(at(57.75), /Ahead: Lobby$/);
  assert.equal(at(58), '');
  assert.equal(at(59, light), '');
  assert.equal(at(60, free), '');

  // Wait through two alerts without opening the tablet. Only the
  // newest is news; the original route remains the destination.
  n.jobs.length = 0;
  const locker = { pace: 'still', prompt: 'Hide in the locker', focus: { kind: 'hide' } };
  at(75, locker);
  n.jobs.push({ code: 'J3', brokeAt: 76, fixedAt: -1 });
  assert.equal(at(76), '');
  n.jobs.push({ code: 'J6', brokeAt: 101, fixedAt: -1 });
  assert.equal(at(101), '');
  assert.match(at(112, free), /^New: Motion sensor in Armour hall.*Route: Workshop · Ahead: Lobby$/);
  assert.equal(at(117), '');
  assert.equal(at(118, locker), '');
  assert.equal(at(120, free), '');
}

// A tablet visit, hiding or finishing the job takes over from a
// delayed alarm. Never carry the queued announcement into a retry.
for (const interrupt of ['tablet', 'hide', 'repair', 'retry']) {
  const remind = makeRouteReminder();
  let n = { jobs: [], t: 50 };
  const b = { ...body, x: 23, z: 37.4, yaw: 0, prompt: 'Grip' };
  const step = () => remind(b, n, directions(b, n));
  step();
  n.jobs.push({ code: 'J3', brokeAt: 50.25, fixedAt: -1 });
  n.t = 50.25; step();
  if (interrupt === 'tablet') b.tablet = true;
  if (interrupt === 'hide') b.phase = 'hidden';
  if (interrupt === 'repair') n.jobs[0].fixedAt = 58;
  if (interrupt === 'retry') n = { jobs: [], t: 0 };
  n.t = 59; step();
  b.tablet = false; b.phase = 'free';
  assert.equal(step(), interrupt === 'tablet' || interrupt === 'hide');
  n.t = 70; b.prompt = '';
  assert.equal(step(), false);
}

// The three switches brushed on the first repair route mustn't blank the
// next turn. The switch itself stays usable, and no other action gives way.
for (const [x, z, degrees, next] of [
  [26.20, 37.30, -45, 'Great Hall'],
  [30.01, 12.79, -65.67, 'Workshop'],
  [35.97, 9.60, -40.67, 'Climate panel']
]) {
  const n = { jobs: [{ code: 'J3', brokeAt: 50.25, fixedAt: -1 }], t: 64 };
  const b = { ...body, x, z, yaw: degrees * Math.PI / 180, focus: { kind: 'switch' }, prompt: 'E: room light on' };
  const d = directions(b, n);
  assert.equal(d.next, next);
  for (const key of ['Tab', 'X', 'A']) {
    const cue = (props, remind = true) => dispatch({ ...session, night: n }, { ...b, ...props }, d, key, remind);
    for (const pace of ['sneak', 'walk', 'run']) {
      const message = cue({ pace });
      assert(message.route);
      assert.equal(message.text, 'Climate alarm in Workshop' + DISPATCH_BREAK +
        (next === 'Workshop' ? 'Straight ahead' : 'Ahead: ' + next));
      assert.equal(cue({ pace }, false), null);
    }
    assert.equal(cue({ pace: 'still' }), null);
    assert.equal(cue({ pace: 'walk', tablet: true }), null);
    for (const kind of ['job', 'hide', 'lure']) assert.equal(cue({ pace: 'walk', focus: { kind } }), null);
  }
}

// The path from the court clips the ticket bell at the desk. Follow
// the turn without losing the optional ring or overriding danger.
for (const key of ['Tab', 'X', 'A']) {
  const n = { jobs: [{ code: 'J2', brokeAt: 50.25, fixedAt: -1 }], t: 62.75 };
  const b = { ...body, x: 24.213, z: 32.655, yaw: -1.537, pace: 'sneak', holding: -1,
    focus: { kind: 'lure', o: floor.makers.find(m => m.code === 'N27') },
    prompt: (key === 'Tab' ? 'E' : key === 'X' ? 'Left trigger' : 'Right trigger') + ': ring ticket bell' };
  const d = directions(b, n), remind = makeRouteReminder();
  assert.equal(d.door, 'D16');
  const cue = (p = b, hint = true) => dispatch({ ...session, night: n }, p, d, key, hint);
  const both = { text: 'Ahead: Great Hall', route: true, keepPrompt: true };
  for (const pace of ['walk', 'sneak', 'run']) assert.deepEqual(cue({ ...b, pace }), both);
  assert.equal(cue(b, false), null);
  for (const props of [{ holding: 2 }, { tablet: true }, { focus: { kind: 'lure', o: { code: 'N8' } } }])
    assert.equal(cue({ ...b, ...props }), null);
  const before = { ...b, x: 23.5, prompt: '', focus: null };
  remind(before, n, directions(before, n));
  n.t += .75;
  assert.deepEqual(cue(b, remind(b, n, d)), both);
  b.pace = 'still'; n.t += .25;
  assert.deepEqual(cue(b, remind(b, n, d)), both);
  n.t += .5;
  assert.equal(cue(b, remind(b, n, d)), null);
  const hear = makeFirstWarning();
  const danger = hear([{ what: 'music', near: [{ who: 'listener' }] }], b, n.t, key !== 'Tab');
  assert(danger?.holdStill && passingWarning(b, danger));
  assert(hear([{ what: 'music', near: [] }], b, n.t += .25, key !== 'Tab')?.holdStill);
  const calm = hear([{ what: 'music', near: [] }], b, n.t += .25, key !== 'Tab');
  assert(calm?.resume);
  assert.deepEqual(cue(b, remind(b, n, d, calm.resume)), both);
  assert(!clearForNotice(b, b.yaw, [{ awake: true, x: 26, z: 32 }], both));
}

// Coming out of the Workshop, the west end of this same corridor
// opens directly into Armour. No turn south through the Great Hall.
night.jobs = [{ code: 'J6', fixedAt: -1 }];
for (const [x, z] of [[39.855, .9], [40.2, 1], [39.51, 1.1], [39, 2], [37.13, 8.61]]) {
  const d = directions({ x, z, yaw: -Math.PI / 3 }, night, 30);
  assert.deepEqual([d.room, d.next, d.door], ['workshop', 'Service corridor', 'D3']);
}
assert.equal(directions({ x: 31.3, z: 7.4, yaw: 0 }, night, 30).next, 'Storage');
// From the spray booth through D7, the rack hides the first left turn
// to Service. Follow the actual aisle, not the sign beyond the shelf.
{
  const b = { phase: 'free', x: 29.70509, z: 5.30109, yaw: 125 * Math.PI / 180 };
  for (const snap of [0, 30, 45]) {
    const d = directions(b, night, snap);
    assert.deepEqual([d.room, d.door, d.next, d.turn],
      ['storage', 'D2', 'Service corridor', snap ? 'Forward right' : 'Bear right']);
    assert(Math.abs(d.bearing - .4662274) < .0001);
    const hint = snap ? 'Forward right past rack, then left' : 'Right of rack, then left';
    const card = outageGuide(d, jobs[5], 'Armour hall', 'X');
    assert.deepEqual([card.caption, card.next, card.angle], snap
      ? ['Forward right', 'Left after rack', arrowAngle(d.bearing)]
      : ['Right of rack', 'Then left to Service', arrowAngle(d.bearing)]);
    for (const key of ['Tab', 'X', 'A']) {
      assert.equal(dispatch(session, b, d, key, true).text.split(DISPATCH_BREAK).at(-1), hint);
    }
    const straight = directions({ ...b, yaw: Math.PI / 2 }, night, snap);
    assert.equal(straight.bend.cue, 'Past rack, then left');
    assert(!directions({ ...b, x: 27.6 }, night, snap).bend);
    assert(!directions({ ...b, yaw: -Math.PI / 2 }, night, snap).bend);
    assert(!directions(b, { jobs: [{ code: 'J4', fixedAt: -1 }] }, snap).bend);
    if (snap) {
      const turn = directions({ ...b, yaw: 3 * Math.PI / 4 }, night, snap);
      assert.equal(turn.turn, 'Turn right');
      assert(!turn.bend);
    }
    // Positions on the walk from the booth to Service. The stripe
    // turns at the second opening, not the first one past the rack.
    const way = makeDirections(nav, sim, floor);
    for (const [x, z, yaw, cue] of [
      [28.47408, 5.51815, 100, 'Past rack, then left'],
      [26.98833, 5.71376, 95, 'Follow the stripe left'],
      [25.50258, 5.90936, 95, 'Follow the stripe left'],
      [24.5128, 7.2334, 155, 'Between racks, then right'],
      [23.26487, 9.13353, 100, 'Service door ahead on the left'],
    ]) {
      const guard = { ...b, x, z, yaw: yaw * Math.PI / 180 };
      const route = way(guard, night, snap);
      assert.deepEqual([route.door, route.next, route.bend?.cue], ['D2', 'Service corridor', cue]);
      const guide = outageGuide(route, jobs[5], 'Armour hall', 'A');
      assert.deepEqual([guide.caption, guide.next, guide.angle],
        [route.bend.first, route.bend.after, arrowAngle(route.bearing)]);
      const current = { ...session, body: { ...body, state: guard }, night: { ...night, F: {}, P: { fixing: -1 } } };
      const paused = pauseInfo(current, { night: 1, route }, null, { words: WORDS.keys });
      assert.deepEqual([paused.keyAction, paused.handAction], [cue, cue]);
      for (const key of ['Tab', 'A', 'X'])
        assert.equal(dispatch(session, guard, route, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
      assert(!way({ ...guard, yaw: guard.yaw + Math.PI }, night, snap).bend);
      assert(!directions(guard, { jobs: [{ code: 'J4', fixedAt: -1 }] }, snap).bend);
    }
    // A correction around the last shelf takes precedence over the preview.
    const corner = way({ ...b, x: 23.65, z: 8.67, yaw: 155 * Math.PI / 180 }, night, snap);
    assert.equal(corner.turn, snap ? 'Turn left' : 'Left');
    assert(!corner.bend);
    const through = way({ ...b, x: 20.92821, z: 10.21159, yaw: 120 * Math.PI / 180 }, night, snap);
    assert.equal(through.next, 'Armour hall');
    assert(!through.bend);
  }
}
// From the wardrobe, approach through the Loading dock. On this side
// of Armour hall, D10 is to the left rather than to the right.
for (const [x,z,yaw,room,door,turn] of [
  [13.75,7.6,-Math.PI/2,'storage','D6','Left'],
  [5.95,9.47,Math.PI,'dock','D1','Ahead'],
  [5.95,11.6,Math.PI,'corridor','D10','Left'],
  [8.55,11.6,-Math.PI/2,'corridor','D10','Right'],
]) {
  const d = directions({x,z,yaw},night);
  assert.deepEqual([d.room,d.door,d.turn],[room,door,turn]);
}
for (const x of [36, 32, 30, 26, 18, 12, 8.5]) {
  const d = directions({ x, z: 11.5, yaw: Math.PI / 2 }, night);
  assert.deepEqual([d.room, d.next, d.door], ['corridor', 'Armour hall', 'D10']);
}

// Walk the arrow from every entrance, never through an exhibit. These
// are navigation tests, not game outcomes: no creatures or time limit.
const controls = ['Breaker lever', 'Wall phone', 'Climate panel', 'Valve wheel', 'Hoist button', 'Reset keypad',
  'Case door', 'Window latch', 'Amp cupboard', 'Fire panel', 'Recorder', 'Tap handle'];
function follow(job, x, z, source, stride = 0.08, checkStep) {
  const b = { x, z, yaw: 0 };
  let steps = 0;
  const label = job.code + ' from ' + source;
  while (Math.hypot(b.x - job.x, b.z - job.z) > 0.8) {
    const angle = arrowAngle(directions(b, night).bearing);
    assert(Number.isFinite(angle) && steps++ < 1200, label + ' stalled ' + JSON.stringify(b));
    const nx = b.x + Math.sin(angle) * stride, nz = b.z - Math.cos(angle) * stride;
    assert(floor.walkable(b.x, b.z, nx, nz), label + ' blocked ' + JSON.stringify(b));
    checkStep?.(nx, nz);
    b.x = nx; b.z = nz;
  }
  assert.equal(directions(b, night).next, controls[job.i], label);
}
follow(jobs[5], 40.2, 1, 'Workshop climate panel');

// The reset panel is due west, but the cannon blocks that turn.
// Follow the stripe through the gap, including after a dark patrol wait.
for (const snap of [0, 30, 45]) {
  const way = makeDirections(nav, sim, floor);
  for (const [x, z, yaw, cue, heading] of [
    [8.5, 15.6, 180, 'Ahead, then right at the knight'],
    [8.5, 18, 180, 'Step right at the knight'],
    [7.1, 18, 90, 'To the gap, then left'],
    [5.9, 18, 90, 'Turn left at the gap'],
    [5.9, 18, 180, 'Past the cannon, then right', 0],
    [5.9, 23.2, 180, 'Turn right to the keypad', Math.PI / 2],
    [5.9, 23.35, 90, 'Follow stripe to keypad'],
  ]) {
    const guard = { ...body, x, z, yaw: yaw * Math.PI / 180 };
    const route = way(guard, night, snap);
    assert.deepEqual([route.room, route.next, route.bend?.cue], ['armour', 'Reset keypad', cue]);
    const guide = outageGuide(route, jobs[5], 'Armour hall', 'X');
    assert.deepEqual([guide.caption, guide.next, guide.angle],
      [route.bend.first, route.bend.after, arrowAngle(route.bearing)]);
    // Test the five-degree compass arrow the player sees, not the raw bearing.
    if (heading !== undefined) assert(guide.angle === heading, cue);
    const current = { ...session, body: { ...body, state: guard }, night: { ...night, F: {}, P: { fixing: -1 } } };
    const paused = pauseInfo(current, { night: 1, route }, null, { words: WORDS.keys });
    assert.deepEqual([paused.keyAction, paused.handAction], [cue, cue]);
    for (const key of ['Tab', 'A', 'X'])
      assert.equal(dispatch(session, guard, route, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
    assert(!way({ ...guard, yaw: guard.yaw + Math.PI }, night, snap).bend);
  }
}
{
  const n = { ...night, t: 324 };
  const guard = { ...body, x: 5.9, z: 18, yaw: Math.PI, pace: 'still', torch: false };
  const route = directions(guard, n);
  const remind = makeRouteReminder();
  const turn = (time, b) => {
    n.t = time;
    return dispatch({ ...session, night: n }, b, route, 'X', remind(b, n, route));
  };
  turn(324, guard);
  turn(324.25, guard);
  assert.equal(turn(329.5, guard), null);
  const running = { ...guard, pace: 'run' };
  const cue = turn(334, running);
  assert.equal(cue.text, 'Past the cannon, then right');
  assert(!clearForNotice(running, guard.yaw, [{ awake: true, x: 5.9, z: 23 }], cue));
  assert(clearForNotice(running, guard.yaw, [{ awake: true, x: 5.9, z: 26.7 }], cue));
  assert.equal(turn(337, running), null, 'no repeat without another wait or forward progress');
}

// The alarm, first free stride and east turn must name the same arch.
// Keep the alternate route when the player actually walks west.
{
  const lid = floor.hides.find(h => h.code === 'H17');
  const guard = { ...body, yaw: 0, x: lid.ex, z: lid.ez };
  const pa = jobs.find(j => j.code === 'J9');
  night.jobs = [{ code: pa.code, fixedAt: -1 }];
  for (const pose of [{ ...guard, phase: 'hidden', hidden: lid.i, x: lid.x, z: lid.z },
    guard, { ...guard, z: lid.ez - .5 }, { ...guard, x: lid.ex + 1.5, z: lid.ez - .5 }]) {
    const r = directions(pose, night);
    assert.deepEqual([r.door, r.next, r.turn], ['D17', 'Paintings', 'Right']);
    const door = nav.doors.find(d => d.code === r.door);
    const from = sim.nodeAt(pose.hidden == null ? pose.x : lid.ex, pose.hidden == null ? pose.z : lid.ez);
    assert.equal(r.remaining, sim.dist(door.node, from) + sim.dist(pa.node, door.node));
  }
  assert.equal(directions({ ...guard, x: lid.ex - 1 }, night).door, 'D14');
  follow(pa, lid.ex, lid.ez, 'sarcophagus', rules.player.run * 4 * BODY_DT, clearOfNoise);
  // The rope warning used to erase the right turn, and the portrait
  // warning erased the left. Keep both, including on a snap-turn walk.
  for (const snap of [0, 30, 45]) {
    const way = makeDirections(nav, sim, floor);
    for (const [x, z, yaw, noise, cue] of [
      [51.53, 31.13, 180, 'Rope posts', snap ? 'Turn right: Lobby' : 'Right: Lobby'],
      [47.47, 31.13, 90, 'Easel', 'Pass the wall, then left to Lobby'],
      [45.67, 31.13, 90, 'Easel', 'Pass the wall, then left to Lobby'],
      [44.53, 31.13, 90, 'Easel', snap ? 'Turn left: Lobby' : 'Left: Lobby'],
      [44.53, 31.13, 180, null, 'Step forward, then right to Lobby'],
      [44.53, 32.53, 180, null, snap ? 'Turn right: Lobby' : 'Right: Lobby'],
      [44.53, 32.53, 90, null, 'Ahead: Lobby'],
    ]) {
      const b = { ...guard, x, z, yaw: yaw * Math.PI / 180, pace: 'run' };
      const d = way(b, night, snap);
      assert.deepEqual([d.door, d.next], ['D19', 'Lobby']);
      const quiet = { ...b, pace: 'sneak' };
      const safe = way(quiet, night, snap);
      assert(!safe.galleryAhead);
      const low = { ...b, crouch: true, pace: 'walk' };
      const duck = way(low, night, snap);
      assert(!duck.galleryAhead);
      for (const key of ['Tab', 'X', 'A']) {
        const text = dispatch(session, b, d, key, true).text;
        const action = key === 'Tab' ? 'Hold Z to sneak' : 'Half tilt to sneak';
        assert.deepEqual(text.split(DISPATCH_BREAK), [noise ? noise + ' · ' + action : 'PA in Sculpture court', cue]);
        assert.equal(dispatch(session, quiet, safe, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
        assert.equal(dispatch(session, low, duck, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
      }
      if (d.bend) {
        const guide = outageGuide(d, pa, 'Sculpture court', 'A');
        assert.deepEqual([guide.caption, guide.next, guide.angle], [d.bend.first, d.bend.after, arrowAngle(d.bearing)]);
        const current = { ...session, body: { ...body, state: b }, night: { ...night, F: {}, P: { fixing: -1 } } };
        const paused = pauseInfo(current, { night: 1, route: d }, null, { words: WORDS.keys });
        assert.deepEqual([paused.keyAction, paused.handAction], [cue, cue]);
      }
      assert(!way({ ...b, yaw: b.yaw + Math.PI }, night, snap).bend);
    }
    // The player can ignore the first suggestion and take the other
    // branch. Don't direct them through the seat or back to the fork.
    for (const [sign, pass, back] of [[-1, 'right', 'left'], [1, 'left', 'right']]) {
      const aisle = sign < 0 ? 30.9 : 34.27;
      const outward = sign < 0 ? 0 : 180;
      const steer = snap ? 'Turn ' : 'Bear ';
      for (const [x, z, yaw, cue] of [
        [32.53, sign < 0 ? 32.53 : 32.7, 90, steer + pass + ' around the seat'],
        [32.53, aisle, outward, 'Turn ' + back + ' past the seat'],
        [32.53, aisle, 90, 'Past the seat, then bear ' + back],
        [27.53, aisle, 90, 'Turn ' + back + ' onto stripe'],
        [27.53, aisle, 180 - outward, 'Step forward, then ' + pass + ' to arch'],
      ]) {
        const b = { ...guard, x, z, yaw: yaw * Math.PI / 180, pace: 'run' };
        const d = way(b, night, snap);
        assert.deepEqual([d.door, d.next, d.bend?.cue], ['D18', 'Sculpture court', cue]);
        for (const key of ['Tab', 'X', 'A']) {
          assert.equal(dispatch(session, b, d, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
          assert(!dispatch(session, { ...b, tablet: true }, d, key, true));
          const guide = outageGuide(d, pa, d.next, key);
          assert.deepEqual([guide.caption, guide.next, guide.angle], [d.bend.first, d.bend.after, arrowAngle(d.bearing)]);
        }
        const current = { ...session, body: { ...body, state: b }, night: { ...night, F: {}, P: { fixing: -1 } } };
        const paused = pauseInfo(current, { night: 1, route: d }, null, { words: WORDS.keys });
        assert.deepEqual([paused.keyAction, paused.handAction], [cue, cue]);
        assert(!way({ ...b, yaw: b.yaw + Math.PI }, night, snap).bend);
      }
      assert(!way({ ...guard, x: 27.53, z: 32.53, yaw: Math.PI / 2 }, night, snap).bend);
    }
    // At the angel, the cabinet light can be seen through the casts.
    // The first safe right turn is farther on. The recorded running
    // stride ends just beyond the stripe; don't turn back at the plinth.
    for (const [x, z, yaw, cue] of [
      [19.5, 32.53, 90, 'Ahead, then left at the angel'],
      [14.53, 32.53, 90, 'Turn left at the angel'],
      [14.53, 33.5, 180, 'Follow stripe, then turn right'],
      [14.53, 35.8, 180, 'Follow stripe, then turn right'],
      [14.53, 36.4, 180, 'Turn right to the amp cupboard'],
      [14.53, 36.53, 180, 'Turn right to the amp cupboard'],
      [13.3, 36.53, 90, 'Follow stripe to amp cupboard'],
      [8.6, 36.4, 90, 'Follow stripe to amp cupboard'],
    ]) {
      const b = { ...guard, x, z, yaw: yaw * Math.PI / 180, pace: 'run' };
      const d = way(b, night, snap);
      assert.deepEqual([d.door, d.next, d.bend?.cue], [null, 'Amp cupboard', cue]);
      assert(!d.sculptureAhead);
      for (const key of ['Tab', 'X', 'A']) {
        assert.equal(dispatch(session, b, d, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
        assert(!dispatch(session, { ...b, tablet: true }, d, key, true));
        const guide = outageGuide(d, pa, 'Sculpture court', key);
        assert.deepEqual([guide.caption, guide.next, guide.angle], [d.bend.first, d.bend.after, arrowAngle(d.bearing)]);
      }
      const current = { ...session, body: { ...body, state: b }, night: { ...night, F: {}, P: { fixing: -1 } } };
      const paused = pauseInfo(current, { night: 1, route: d }, null, { words: WORDS.keys });
      assert.deepEqual([paused.keyAction, paused.handAction], [cue, cue]);
      assert(!way({ ...b, yaw: b.yaw + Math.PI }, night, snap).bend);
    }
    for (const [x, z, yaw, what, cue] of [
      [18.4, 32.53, Math.PI / 2, 'Plaster bust', 'Ahead, then left at the angel'],
      [10.9, 33.1, 0, 'Mop bucket', snap ? 'Turn left: Amp cupboard' : 'Left: Amp cupboard'],
    ]) {
      const b = { ...guard, x, z, yaw, px: x, pz: z + (yaw ? -.05 : .05), pace: 'run' };
      const d = way(b, night, snap);
      for (const key of ['Tab', 'A', 'X']) {
        const action = key === 'Tab' ? 'Hold Z to sneak' : 'Half tilt to sneak';
        assert.deepEqual(dispatch(session, b, d, key, true).text.split(DISPATCH_BREAK), [what + ' · ' + action, cue]);
      }
      assert(!way({ ...b, pace: 'sneak' }, night, snap).sculptureAhead);
    }
    assert(!way({ ...guard, x: 3, z: 36.7, yaw: Math.PI / 2 }, night, snap).bend);
  }
  for (const z of [32.3, 32.53, 32.7])
    follow(pa, 19.75, z, 'court entry ' + z, rules.player.walk * 4 * BODY_DT, clearOfNoise);
  const back = { ...guard, x: 47, z: 31.13, px: 47.06, pz: 31.13, yaw: -Math.PI / 2 };
  assert.match(dispatch(session, back, directions(back, night), 'X').text, /Easel .*Behind you: Lobby/);
  const noAlarm = { ...night, jobs: [] };
  assert.match(dispatch({ ...session, night: noAlarm }, back, directions(back, noAlarm), 'X').text, /Easel ahead.*Half tilt/);
  assert(!dispatch(session, { ...back, tablet: true }, directions(back, night), 'X'));
  night.jobs = [{ code: 'J4', fixedAt: -1 }];
  assert.equal(directions(guard, night).door, 'D14', 'burst pipe still goes via Great Hall');
}

// Night 1 can call the player out of the Sculpture court from either
// side of the casts. Test the actual rounded bearings back to each job.
for (const [job, x, z, next] of [[jobs[2], 11.5, 35, 'Armour hall'],
  [jobs[1], 17.836, 37.572, 'Lobby'], [jobs[1], 16.004, 37.633, 'Lobby']]) {
  night.jobs = [{ code: job.code, fixedAt: -1 }];
  assert.equal(directions({ x, z, yaw: 0 }, night).next, next);
  follow(job, x, z, 'Sculpture court ' + [x, z], rules.player.run * 4 * BODY_DT, clearOfNoise);
}

// Run the rounded compass past the cart and chairs from the western hides.
const cleaner = floor.hides.find(h => h.code === 'H8');
const sheet = floor.hides.find(h => h.code === 'H9');
for (const [job, from] of [[jobs[5], sheet], [jobs[2], cleaner]]) {
  night.jobs = [{ code: job.code, fixedAt: -1 }];
  const passed = new Set();
  follow(job, from.ex, from.ez, from.name, rules.player.run * 4 * BODY_DT, (px, pz) => {
    clearOfNoise(px, pz);
    for (const m of corridor) if (Math.abs(px - m.x) < .2 && pz < 13) passed.add(m.code);
  });
  assert.deepEqual([...passed].sort(), ['N12', 'N13'], 'missed a corridor hazard from ' + from.name);
}

// Approaching the Plant room from the dead end used to cut the corner
// at the bucket. Follow the actual rounded arrow at sprint speed.
night.jobs = [{ code: 'J1', fixedAt: -1 }];
for (const z of [10.7, 11.5, 12.3]) {
  follow(jobs[0], 59, z, 'east end of Service corridor', rules.player.run * 4 * BODY_DT, clearOfNoise);
}
const riser = floor.hides.find(h => h.code === 'H10');
follow(jobs[0], riser.ex, riser.ez, riser.name, rules.player.run * 4 * BODY_DT, clearOfNoise);

// From the Riser cupboard the Staff room is the next door, not the job.
// Follow the same rounded arrow the guard gets after the search ends.
night.jobs = [{ code: 'J3', fixedAt: -1 }];
const insideRiser = { ...body, phase: 'hidden', hidden: riser.i, tablet: true };
const fromRiser = directions(insideRiser, night);
assert.deepEqual([fromRiser.room, fromRiser.door, fromRiser.next], ['corridor', 'D4', 'Staff room']);
for (const key of ['X', 'A', 'Tab']) {
  const g = outageGuide(fromRiser, jobs[2], 'Workshop', key);
  assert.deepEqual([g.next, g.goal], ['Staff room', 'Climate alarm in Workshop']);
}
follow(jobs[2], riser.ex, riser.ez, riser.name, rules.player.run * 4 * BODY_DT, clearOfNoise);

// Enter from the Workshop, Plant or Service corridor. The direct line
// to the phone from the south cuts across the back of the loose chair.
night.jobs = [{ code: 'J2', fixedAt: -1 }];
for (const door of map.doors.filter(d => d.a === 'staff' || d.b === 'staff')) {
  follow(jobs[1], door.x, door.y, 'Staff ' + door.code, rules.player.run * 4 * BODY_DT, clearOfNoise);
}
night.jobs = [{ code: 'J1', fixedAt: -1 }];

// Both entrances, plus a detour by the bench where a straight run
// to the breaker would cut across the loose steel.
for (const offset of [-.4, 0, .4]) {
  for (const [x,z] of [[55+offset,10], [50,5+offset], [51.7+offset,9.3]]) {
    follow(jobs[0], x, z, 'Plant ' + [x,z], rules.player.run * 4 * BODY_DT, clearOfNoise);
  }
}
assert(floor.walkable(grate.x, grate.z - 1, grate.x, grate.z + 1));
follow(jobs[0], grate.x, grate.z, 'on the steel');
{
  const n = { t: 56, jobs: [], nmDone: [] };
  const b = { ...body, x: 55, z: 9.8, yaw: Math.atan2(55-grate.x, 9.8-grate.z) };
  const say = (key, changes = {}) => {
    const player = { ...b, ...changes };
    return dispatch({ ...session, night: n }, player, directions(player, n), key)?.text ?? '';
  };
  assert.match(say('Tab'), /Loose grate ahead.*Hold Z/);
  for (const key of ['X', 'A']) assert.match(say(key), /Loose grate ahead.*Half tilt/);
  assert.match(say('Tab', { yaw: 0, px: b.x + .02, pz: b.z + .02 }), /Loose grate/);
  assert.equal(say('X', { px: b.x - .02, pz: b.z - .02 }), '');
  for (const change of [{ yaw: 0 }, { yaw: b.yaw + Math.PI }, { prompt: 'Grip' }, { tablet: true },
    { pace: 'sneak' }, { crouch: true }, { z: 10.4 }]) assert.equal(say('X', change), '');
  n.nmDone[grate.i] = 62;
  assert.equal(say('Tab'), '');
  n.t = 62;
  assert.match(say('Tab'), /Loose grate/);
}

night.jobs = [{ code: 'J7', fixedAt: -1 }];
const glassCase = jobs.find(j => j.code === 'J7');
// Same door, same room and alarm. Returning from cover after the swing
// must point at the key, not ask for the door again or hide the exit.
{
  const guard = { ...body, x: glassCase.x - .4, z: glassCase.z, yaw: -Math.PI / 2 };
  const work = { code: 'J7', fixedAt: -1, brokeAt: 28, secs: 3 };
  const n = { t: 29, jobs: [work], F: {}, P: { fixing: 0 } };
  const current = { ...session, night: n, body: { ...body, state: guard } };
  const turn = { code: 'J7', turn: 'Ahead', next: 'Storage' };
  const exit = 'Exit: left grip + push';
  for (const [prog, action, next] of [[1.25, 'Shut and lock the case', 'Case door'],
    [1.5, 'Turn the case key', 'Case key'], [2.75, 'Turn the case key', 'Case key']]) {
    work.prog = prog;
    const goal = action + ' in Antiquities';
    const here = directions(guard, n);
    assert.equal(here.next, next);
    assert.equal(dispatch(current, guard, here, 'X', true).text.split(DISPATCH_BREAK)[0], goal);
    assert.equal(coverGoal(current), 'Repair: ' + goal);
    const prompt = coverGoal(current) + DISPATCH_BREAK + exit;
    assert.deepEqual(coverDeparture(coverStatus(prompt), turn),
      { heading: goal, compact: goal, exit, danger: false, turn: 'Ahead: Storage' });
    assert.equal(dispatch(current, { ...guard, phase: 'hidden', prompt }, turn, 'X'), null);
    assert.equal(coverDeparture(coverStatus(prompt), { ...turn, code: 'J3' }), null);
    assert.equal(coverDeparture(coverStatus('Danger · Stay hidden' + DISPATCH_BREAK + exit), turn), null);
    const pause = pauseInfo(current, { night: 1, route: here }, null, { words: 'headset', light: 'right' });
    assert.equal(pause.objective, goal + '. ' + (3 - prog).toFixed(1) + ' s left in total.');
    assert.match(pause.handAction, prog < 1.5 ? /Swing the case door shut/ : /Turn the key counterclockwise/);
    assert.equal(outageGuide(here, glassCase, 'Antiquities', 'X', work).goal, goal);
  }
  work.prog = 1.5;
  const fallback = (_, done) => done < 2 / 3 ? 2 / 3 : 1;
  const other = { ...current.body, handStageEnd: fallback };
  assert.equal(coverGoal({ ...current, body: other }), 'Repair: Shut and lock the case in Antiquities');
  const paused = pauseInfo(current, { night: 1, route: directions(guard, n) }, null,
    { words: 'headset', light: 'right', handStageEnd: fallback });
  assert.match(paused.objective, /^Shut and lock the case/);
  assert.match(paused.handAction, /Swing the case door shut/);
}
// Seed 9: the guard doesn't take a step between the two grips. Pointing
// at the door centre would send the hand left, away from the key.
{
  const guard = { ...body, x: 58 + 8 / 15, z: 23 + 17 / 60, yaw: 614 * Math.PI / 180 };
  const work = { code: 'J7', fixedAt: -1, secs: 3, prog: 1.25 };
  const n = { t: 360, jobs: [work] };
  const key = { body: 'case_key@J7', at: [59.1688, 1.25, 23.545] };
  const mounted = makeDirections(nav, sim, floor, () => [key]);
  const door = mounted(guard, n);
  assert.equal(door.turn, 'Bear left');
  work.prog = 1.5;
  const lock = mounted(guard, n);
  assert.equal(lock.next, 'Case key');
  assert.equal(lock.turn, 'Ahead');
  assert(Math.abs(lock.bearing - .11136) < .00001);
  assert.equal(directions(guard, n).bearing, door.bearing); // no mounted prop
  const away = { ...guard, x: 10.9, z: 2.35, yaw: Math.PI };
  const leaving = mounted(away, n);
  assert.equal(leaving.next, 'Storage');
  work.prog = 0;
  assert.deepEqual(mounted(away, n), leaving);
  assert.deepEqual(mounted(guard, n), door);
}
for (const [x,z] of [[44.5,20.4],[44.5,18.4],[50.2,28.5],[46.8,28.3]]) {
  follow(glassCase, x, z, 'Antiquities ' + [x,z], rules.player.run * 4 * BODY_DT, clearOfNoise);
}
for (const m of pottery) {
  const n = { t: 56, jobs: [], nmDone: [] };
  const b = { ...body, x: m.x, z: m.z + (m.code === 'N22' ? 1.1 : -1.4), yaw: m.code === 'N22' ? 0 : Math.PI };
  const say = (key, change = {}) => {
    const player = { ...b, ...change };
    return dispatch({ ...session, night: n }, player, directions(player, n), key)?.text ?? '';
  };
  assert.match(say('Tab'), m.code === 'N22' ? /Amphora ahead.*Hold Z/ : /Clay pots ahead.*Hold Z/);
  assert.match(say('X'), /Half tilt/);
  for (const changes of [{ pace: 'sneak' }, { crouch: true }, { tablet: true }, { yaw: b.yaw + Math.PI }]) {
    assert.equal(say('A', changes), '');
  }
  m.broken = true;
  assert.equal(say('Tab'), '');
  m.broken = false;
}

night.jobs = [{ code: 'J12', fixedAt: -1 }];
// Leaving H11: the arch is beyond a glass case. Don't steer back
// toward either corner on a running step just off the brass stripe.
for (const snap of [0, 30, 45]) {
  const way = makeDirections(nav, sim, floor);
  const action = snap ? 'Turn' : 'Bear';
  for (const [x, z, yaw, degrees, cue] of [
    [3.5, 15.75, 270, 0, 'Past the swords, then right'],
    [5.953, 15.935, 245, -10, 'Past the swords, then right'],
    [6.4, 15.9, 270, 45, action + ' right past the swords'],
    [8.4, 17.9, 225, 0, 'Past the knight, then left'],
    [11.018, 20.218, 245, 10, 'Past the knight, then left'],
    [11.5, 21, 225, -40, action + ' left to Great Hall'],
    [14, 21.5, 270, 0, 'Ahead: Great Hall'],
  ]) {
    const guard = { ...body, x, z, yaw: yaw * Math.PI / 180, pace: 'run', torch: false };
    const route = way(guard, night, snap);
    assert.deepEqual([route.room, route.door, route.next], ['armour', 'D13', 'Great Hall']);
    const guide = outageGuide(route, jobs[11], 'Restrooms', 'X');
    assert(guide.angle === arrowAngle(route.bearing) && Math.round(guide.angle * 180 / Math.PI) === degrees, cue);
    if (route.bend) {
      assert.deepEqual([guide.caption, guide.next, route.bend.cue], [route.bend.first, route.bend.after, cue]);
    } else assert.equal(cue, 'Ahead: Great Hall');
    const current = { ...session, body: { ...body, state: guard }, night: { ...night, F: {}, P: { fixing: -1 } } };
    const paused = pauseInfo(current, { night: 1, route }, null, { words: WORDS.keys });
    const instruction = route.bend ? cue : 'Straight ahead: Great Hall';
    assert.deepEqual([paused.keyAction, paused.handAction], [instruction, instruction]);
    for (const key of ['Tab', 'A', 'X'])
      assert.equal(dispatch(session, guard, route, key, true).text.split(DISPATCH_BREAK).at(-1), cue);
    if (x === 8.4) {
      const warning = makeFirstWarning()([{ what: 'music', near: [{ who: 'listener' }] }],
        { ...guard, pace: 'sneak' }, 560, true, null, true, 'J12');
      assert.equal(warning.text, 'The Listener is near' + DISPATCH_BREAK + 'Stop. Let it pass.');
      assert.equal(signRoute(route, warning), null);
      const danger = pausedWarning({ hunterCue: warning.hunter, said: warning.text }, warning);
      const stopped = pauseInfo(current, { night: 1, route }, danger, { words: WORDS.keys });
      assert.equal(stopped.handAction, 'Stop. Let it pass.');
      const notice = dispatch(session, guard, route, 'X', true);
      assert(!clearForNotice(guard, guard.yaw, [{ awake: true, x: x + 2, z: z + 2 }], notice));
      assert(clearForNotice(guard, guard.yaw, [{ awake: true, x: x - 2, z: z - 2 }], notice));
    }
    assert(!way({ ...guard, yaw: guard.yaw + Math.PI }, night, snap).bend);
  }
}
// A sprint from the sentry box used to follow the arrow straight into
// the bottles. Check the five-degree compass every four movement steps.
const drinks = floor.makers.find(m => m.code === 'N21');
for (const code of ['H11', 'H15']) {
  const hide = floor.hides.find(h => h.code === code);
  follow(jobs[11], hide.ex, hide.ez, hide.name, rules.player.run * 4 * BODY_DT, (x, z) => {
    assert(Math.hypot(x - drinks.x, z - drinks.z) > drinks.knock + nav.res, 'arrow brushes bottles from ' + hide.name);
    if (Math.abs(x - drinks.x) < drinks.knock) assert(z < drinks.z, 'arrow cuts through the trolley');
  });
}
// This is steering, not an invisible wall. A player at the tray can
// still collide with it deliberately and get directions back out.
assert(floor.walkable(drinks.x - 1, drinks.z, drinks.x + 1, drinks.z));
follow(jobs[11], drinks.x, drinks.z, 'trolley');

// The compass should not send a sprint into the brass map edge on
// the return to the tap. Deliberately walking up to it still works.
const guides = floor.makers.find(m => m.code === 'N28');
for (const [x, z, start] of [[30, 30.5, 'Great Hall arch'], [39.5, 32.5, 'Paintings arch'],
  [34.55, 32.5, 'north of map'], [35.6, 34, 'east of map'], [32.4, 35.85, 'cloakroom']]) {
  follow(jobs[11], x, z, start, rules.player.run * 4 * BODY_DT, (u, v) => {
    assert(Math.hypot(u - guides.x, v - guides.z) > guides.knock + nav.res, 'arrow brushes guides from ' + start);
  });
}
follow(jobs[11], guides.x, guides.z - .43, 'map shelf');

// Enter along either jamb or through the middle. Follow the same
// rounded five-degree ticks a runner sees, not the ideal bearing.
const entrance = map.doors.find(d => d.code === 'D22');
for (const dz of [-.4, 0, .4]) {
  follow(jobs[11], entrance.x, entrance.y + dz, 'Restrooms ' + dz,
    rules.player.run * 4 * BODY_DT, clearOfNoise);
}
for (const m of restrooms) follow(jobs[11], m.x + (m.code === 'N32' ? -.6 : .3), m.z, m.name);

night.jobs = [{ code: 'J3', fixedAt: -1 }];
const fireDoor = map.doors.find(d => d.code === 'D3');
for (const dx of [-.4, 0, .4]) {
  follow(jobs[2], fireDoor.x + dx, fireDoor.y, 'Workshop ' + dx,
    rules.player.run * 4 * BODY_DT, clearOfNoise);
}
for (const m of workshop) follow(jobs[2], m.x, m.z + .3, m.name);

let entrances = 0, officeRoutes = 0;
for (const job of jobs) {
  night.jobs = [{ code: job.code, fixedAt: -1 }];
  follow(job, map.start.x, map.start.y, 'Security office');
  officeRoutes++;
  for (const door of nav.doors.filter(d => d.a === job.room || d.b === job.room)) {
    const n = [door.na, door.nb].find(i => nav.rooms[nav.room[i]].id === job.room);
    follow(job, nav.x[n], nav.y[n], door.code);
    entrances++;
  }
}

let pairs = 0;
const faces = new Set();
for (const job of jobs) {
  night.jobs = [{ code: job.code, fixedAt: -1 }];
  for (let i = 0; i < nav.N; i++) {
    const r = directions({ x: nav.x[i], z: nav.y[i], yaw: 0 }, night);
    assert.equal(r.room, nav.rooms[nav.room[i]].id);
    if (r.room === job.room) {
      if (job.code === 'J4') assert(['Valve aisle', 'Valve wheel'].includes(r.next));
      else assert.equal(r.next, controls[job.i]);
      assert.equal(r.door, null);
    } else {
      const d = nav.doors.find(d => d.code === r.door);
      assert(d && (d.a === r.room || d.b === r.room));
      assert.equal(r.next, nav.rooms.find(t => t.id === (d.a === r.room ? d.b : d.a)).name);
      faces.add(r.door + ':' + r.room);
    }
    assert(Number.isFinite(r.bearing));
    pairs++;
  }
}
console.log({ pairs, doors: nav.doors.length, faces: faces.size, entrances, officeRoutes });
