// node tools/play-list.mjs [--max 400]
// Step 1 and 2 of the hand-play check, in Node, no browser. Writes the skeleton of out/play.json: every thing a player can
// act on, read from data/map.json and config/rules.json, with what must happen in the kit's own words (kit/02-SUBJECT.md,
// kit/07-QUALITY-BAR.md, kit/09-QA-GAUNTLET.md), and the seeds that carry each fault and each hiding spot (tools/play-seeds.mjs).
// The lines of `npm run play` are kept if the file is already there. Nothing here reads the clock: the same files give the same record.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const map = read('data/map.json'), rules = read('config/rules.json');
const roomName = Object.fromEntries(map.rooms.map((r) => [r.id, r.name])), wingOf = Object.fromEntries(map.rooms.map((r) => [r.id, r.wing]));
const count = (list, key) => list.reduce((o, x) => { const k = typeof key === 'function' ? key(x) : x[key]; o[k] = (o[k] || 0) + 1; return o; }, {});
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// where each fault's effect can be read in window.__game.night(), taken from the kit's words for the fault (map.json, `until`)
// and the names src/game/SOUNDS.md gives for the standing effects. null: the state has no name for it.
const READ = {
  J1: { effects: { dark: true } }, J2: { effects: { mask: true } }, J3: { effects: { haze: true } },
  J4: { effects: { water: ['storage', 'corridor'] } }, J5: null, J6: { effects: { strobe: true } }, J7: null,
  J8: { effects: { mask: true } }, J9: { effects: { pa: true } }, J10: { effects: { fireDoors: true } },
  J11: { effects: { camerasOut: true } }, J12: { effects: { water: ['rest', 'lobby'] } },
};
const PULLS = { J2: ['listener'], J5: ['listener', 'lamp'], J6: ['lamp'], J7: ['listener'], J8: ['listener'] };

const faults = map.jobs.map((j) => ({
  code: j.code, what: j.what, place: j.place, room: j.room, wing: j.wing, stand: [j.x, j.y], thing: [j.wx, j.wy],
  holdSeconds: j.secs, loud: j.loud, fix: j.fix, effect: j.until, makes: j.makes,
  readInState: READ[j.code], pulls: PULLS[j.code] ?? [],
}));
const hides = map.hides.map((h) => ({
  code: h.code, name: h.name, kind: h.kind, kindName: map.kind_name[h.kind], room: h.room, wing: wingOf[h.room], spot: [h.x, h.y], door: [h.ex, h.ey],
  posture: h.posture, entry: h.entry, view: h.view, group: h.group, shutLooksLike: h.blocked ?? null,
  openEveryNight: h.group === 'keep',
}));
const makers = map.noise.map((m) => ({
  code: m.code, name: m.name, kind: m.kind, room: m.room, at: [m.x, m.y], heard: m.reach, heardMetres: rules.noise[m.reach],
  thrown: m.throw ?? null,
  how: m.kind === 'lure' ? 'E sets it going' : m.kind === 'auto' ? 'goes off by itself when the player is near' : 'walking into it knocks it',
}));
const switches = map.switches.map((s, i) => ({ n: i + 1, room: s.room, roomName: roomName[s.room], at: [s.x, s.y] }));
const cameras = map.cams.map((c, i) => ({ code: c.code, digit: i + 1, name: c.name, room: c.room, at: [c.x, c.y], height: c.h, looks: c.dir, lens: map.cam_fov }));
const creatures = map.creatures.map((c) => ({ id: c.id, name: c.name, code: c.code, tall: c.tall, sense: c.sense, wakes: c.wake.text, wakeRoom: c.wake.room, wakeAt: [c.wake.x, c.wake.y] }));

const things = {
  flow: {
    must: [
      'kit/02: "Keyboard and mouse: WASD, mouse look, Shift runs, Ctrl sneaks, C crouches, F flashlight, Tab tablet, 1 to 9 cameras, E to use and hold for a job, click to grab and throw."',
      'kit/02: "You start at the desk in the Security office with the flashlight, the tablet and tonight\'s job sheet."',
      'kit/02: "Flashlight reach 14 m."',
      'kit/09 line 1: "Title, start, play, caught, title. Title, start, play, dawn with three fixed, the doors unchain, title. Dawn with a fault broken ends as a loss."',
    ],
    config: { walk: rules.player.walk, run: rules.player.run, sneak: rules.player.sneak, start: map.start, eye: rules.hand.eye, crouchEye: rules.hand.crouch, flashlightReach: rules.flash.range, bodyStepsASecond: 60, rulesStepsASecond: 1 / rules.dt },
  },
  cameras: {
    count: cameras.length,
    must: [
      'kit/02: "Tablet: nine cameras with a 100 degree lens, the clock, and the job sheet. Its glow can be seen by the Lamplighter at 14 m. Five rooms have no camera."',
      'kit/09 line 9: "All 9 cameras show their rooms. The cameras-out fault blanks them."',
    ],
    config: { lens: map.cam_fov, tabletSeenAt: rules.lamp.seeTablet, feed: rules.stage.feed, roomsWithNoCamera: map.rooms.map((r) => r.id).filter((id) => !map.cams.some((c) => c.room === id)) },
    things: cameras,
  },
  switches: {
    count: switches.length,
    must: [
      'kit/02: "Room lights hold 25 s on a tired breaker, then need 45 s."',
      'kit/09 line 10: "All 16 light switches work on the tired breaker (25 s on, 45 s rest)."',
    ],
    config: { hold: rules.lights.hold, cool: rules.lights.cool, use: rules.hand.use, reach: rules.hand.reach, perRoom: count(switches, 'room'), roomsWithNone: map.rooms.map((r) => r.id).filter((id) => !map.switches.some((s) => s.room === id)) },
    things: switches,
  },
  hides: {
    count: hides.length, openANight: hides.length - (new Set(hides.filter((h) => h.group !== 'keep').map((h) => h.group))).size,
    must: [
      'kit/02: "23 hiding spots in four kinds: shut in (12), soft cover (7), among the exhibits (2), crouch under (2). Getting in takes 1.2 s and makes a sound."',
      'kit/02: "Replay: which three faults, the wake order, which 16 of the 23 hiding spots are open, and the creatures\' routes change with the night\'s seed."',
      'kit/09 line 6: "All 23 hiding spots can be entered and left, and hide the player by the rules. The 7 shut ones each night are visibly shut."',
    ],
    config: { enter: rules.player.hideEnter, exit: rules.player.hideExit, entryHeardAt: rules.noise.hideEntry, byKind: count(hides, 'kind'), byEntry: count(hides, 'entry'), groups: hides.reduce((o, h) => { (o[h.group] = o[h.group] || []).push(h.code); return o; }, {}), shutRule: 'one of each pair p1 to p6 and one of the three in opt is shut each night; the eight in keep are always open' },
    things: hides,
  },
  makers: {
    count: makers.length,
    must: [
      'kit/02: "33 noise makers: 10 that shatter, 8 that clang, 11 that clatter, 2 lures, 2 that go off by themselves. Nine can be thrown."',
      'kit/09 line 8: "All 33 noise makers make their noise, and the Listener answers it. The 9 throwables can be thrown."',
    ],
    config: { byKind: count(makers, 'kind'), canBeThrown: makers.filter((m) => m.thrown).map((m) => m.code), bump: rules.hand.bump, brush: rules.hand.brush, auto: rules.hand.auto, throwSpeed: rules.hand.throw, gravity: rules.hand.gravity, lureSeconds: rules.hand.lure, lureRest: rules.hand.lureRest, heardMetres: { room: rules.noise.room, next: rules.noise.next, wing: rules.noise.wing } },
    things: makers,
  },
  faults: {
    count: faults.length, aNight: rules.jobs.count,
    must: [
      'kit/02: "Three of the twelve faults break during the night, each in a wing not yet used and at least a 25 m walk away."',
      'kit/02: "12 faults (J1 to J12 in data/map.json) ... Each changes the night until fixed. Each fix is done with one hand, so the flashlight stays in the other, and takes 2 to 8 s. Two are loud (the pipe and the roller door)."',
      'kit/02: "No fault ever covers the warning music."',
      'kit/09 line 7: "All 12 faults break, show, change the night as written, and can be fixed with one hand."',
    ],
    config: { count: rules.jobs.count, breakAtSeconds: [0, 1, 2].map((i) => rules.jobs.first + i * (rules.night - rules.jobs.tail - rules.jobs.first) / (rules.jobs.count - 1)), jitterSeconds: rules.jobs.jitter, minWalk: rules.jobs.minWalk, mustFix: rules.jobs.mustFix, loudFixHeardAt: rules.noise.fixLoud, byWing: faults.reduce((o, f) => { (o[f.wing] = o[f.wing] || []).push(f.code); return o; }, {}), holdSecondsRange: [Math.min(...faults.map((f) => f.holdSeconds)), Math.max(...faults.map((f) => f.holdSeconds))], loud: faults.filter((f) => f.loud).map((f) => f.code) },
    things: faults,
  },
  creatures: {
    count: creatures.length,
    must: [
      'kit/02: "The three creatures wake at 0:30, 4:30 and 8:30 in a shuffled order. None wakes within 20 m of you."',
      'kit/02: "Warning music starts when a hunter is within 16 m. A sting plays when a hunt starts within 30 m."',
      'kit/07: "No creature wakes within 20 m of the player. No catch inside 2 s of a wake." "The warning music always plays before a catch that comes from out of view."',
    ],
    config: { wakeSeconds: rules.wakes, wakeClock: rules.wakes.map(mmss), wakeClear: rules.wakeClear, wakeWait: rules.wakeWait, music: rules.music, sting: rules.sting, speeds: { statue: { patrol: rules.statue.patrol, chase: rules.statue.chase }, lamp: { patrol: rules.lamp.patrol, chase: rules.lamp.chase }, listener: { patrol: rules.listener.patrol, investigate: rules.listener.investigate, charge: rules.listener.charge } }, listenerMemory: rules.listener.memory },
    things: creatures,
  },
  catch: {
    must: [
      'kit/02: "At 1.0 m the creature is in your face: it lunges to your head, the light catches it, it screams, and the picture cuts to black. Then the title screen."',
      'kit/02: "Lose: caught, or 6 AM with a fault still broken. Both end at the title screen with a short line on how the night went."',
      'kit/07: "The warning music always plays before a catch that comes from out of view."',
      'Brandon: a catch "in your face like screaming"; "music starts to play when one of them is close and you know you have to hide somewhere".',
    ],
    config: { catchR: rules.catchR, stage: rules.stage.catch },
  },
  dawn: {
    must: [
      'kit/02: "Length: 12 minutes for midnight to 6 AM. Two minutes is one hour on the clocks."',
      'kit/02: "Win: 6 AM with all three fixed. The chain drops from the front doors. Lose: caught, or 6 AM with a fault still broken. Both end at the title screen with a short line on how the night went."',
    ],
    config: { nightSeconds: rules.night, stage: rules.stage.dawn },
  },
};

// the kit's counts beside the map's
const kitCounts = [
  ['faults', 12, faults.length], ['hiding spots', 23, hides.length], ['hiding spots open a night', 16, things.hides.openANight],
  ['shut in', 12, things.hides.config.byKind.shut], ['soft cover', 7, things.hides.config.byKind.soft], ['among the exhibits', 2, things.hides.config.byKind.among], ['crouch under', 2, things.hides.config.byKind.under],
  ['noise makers', 33, makers.length], ['that shatter', 10, things.makers.config.byKind.shatter], ['that clang', 8, things.makers.config.byKind.clang], ['that clatter', 11, things.makers.config.byKind.clatter],
  ['lures', 2, things.makers.config.byKind.lure], ['that go off by themselves', 2, things.makers.config.byKind.auto], ['can be thrown', 9, things.makers.config.canBeThrown.length],
  ['light switches', 16, switches.length], ['cameras', 9, cameras.length], ['rooms with no camera', 5, things.cameras.config.roomsWithNoCamera.length],
  ['loud fixes', 2, things.faults.config.loud.length], ['shortest fix (s)', 2, things.faults.config.holdSecondsRange[0]], ['longest fix (s)', 8, things.faults.config.holdSecondsRange[1]],
  ['creatures', 3, creatures.length], ['rooms', 14, map.rooms.length],
].map(([what, kit, mapHas]) => ({ what, kit, map: mapHas, same: kit === mapHas }));

const seeds = JSON.parse(execFileSync(process.execPath, [path.join(ROOT, 'tools/play-seeds.mjs'), '--max', String(arg('max', 400)), '--json'], { maxBuffer: 1 << 26 }).toString());
delete seeds.searched.seconds;

const file = path.join(ROOT, 'out/play.json');
const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const out = {
  project: 'Horror VR Game',
  what: 'The hand-play check: every thing a player can act on, what must happen (the kit\'s words), the seeds that carry each, and one line a thing from `npm run play`.',
  from: { map: 'data/map.json', rules: 'config/rules.json', kit: ['kit/02-SUBJECT.md', 'kit/07-QUALITY-BAR.md', 'kit/09-QA-GAUNTLET.md'] },
  kitCounts, things, seeds,
  lines: old.lines ?? [], run: old.run ?? null,
};
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
const bad = kitCounts.filter((c) => !c.same);
console.log(`out/play.json: ${faults.length} faults, ${hides.length} hiding spots, ${makers.length} noise makers (${things.makers.config.canBeThrown.length} thrown), ${switches.length} switches, ${cameras.length} cameras, ${creatures.length} creatures`);
console.log(bad.length ? 'the kit and the map differ: ' + JSON.stringify(bad) : `the kit's ${kitCounts.length} counts all match the map`);
console.log(`seeds: all 23 hiding spots in ${seeds.hidingSpots.seeds.join(' and ')}; all twelve faults in ${seeds.faults.seeds.join(', ')}; both in ${seeds.both.seeds.join(', ')}`);
