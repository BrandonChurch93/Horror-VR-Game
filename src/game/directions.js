import { makeWalker } from './walk.js';
import { COURT_AISLE } from '../core/court-aisle.js';
import { HALL_AISLE, KEYPAD_AISLE, SENTRY_AISLE } from '../core/keypad-aisle.js';
import { HALL_COVER, HALL_RUNNER, TROLLEY_INSET } from '../core/hall-runner.js';
import { displayOffsets } from '../core/display-contact.js';
import { RULES_DT, DAWN_CUE_MINUTE, shiftMinute } from '../core/time.js';
import { CASE_TASK, caseKeyDue } from './repair-guide.js';

// The guard and the camera being watched can be in different rooms.
// Read only faults that have already sounded, in the same order as the tablet.
export const FAULT = {
  J1: 'Breaker', J2: 'Phone', J3: 'Climate alarm', J4: 'Burst pipe', J5: 'Roller door', J6: 'Motion sensor',
  J7: CASE_TASK.door, J8: 'Window', J9: 'PA', J10: 'Fire panel', J11: 'Cameras', J12: 'Tap',
};

export function faultLabel(job, work, stageEnd) {
  return caseKeyDue(job, work, stageEnd) ? CASE_TASK.key : FAULT[job.code] ?? job.what;
}

function faultDetails(session, code, stageEnd = session.body.handStageEnd) {
  const job = session.body.jobs.find(j => j.code === code);
  const work = session.night.jobs.find(j => j.code === code && j.fixedAt < 0);
  const room = session.roomName(job);
  return { room, alert: faultLabel(job, work, stageEnd) + ' in ' + room };
}

export function faultLocation(session, code, stageEnd) {
  return faultDetails(session, code, stageEnd).alert;
}

// The wired desk and the tablet read the same log, even with the video
// feed down. Do not consult the schedule or remembered jobs on a retry.
export function shiftLog(session, rules) {
  const { jobs, F } = session.night;
  const left = jobs.filter(j => j.fixedAt < 0);
  return { clock: session.clock, left, fixed: jobs.length - left.length,
    total: session.cfg?.jobs.count ?? rules.jobs.count,
    outage: F.nocam ? 'offline' : F.haze ? 'haze' : null };
}

const CONTROL = {
  J1: 'Breaker lever', J2: 'Wall phone', J3: 'Climate panel', J4: 'Valve wheel',
  J5: 'Hoist button', J6: 'Reset keypad', J7: 'Case door', J8: 'Window latch',
  J9: 'Amp cupboard', J10: 'Fire panel', J11: 'Recorder', J12: 'Tap handle',
};

// Read the same five-degree ticks that the compass draws. A shallow
// diagonal clears the Workshop bench; walking straight ahead does not.
const compassTick = bearing => Math.round(bearing * 36 / Math.PI);
export const arrowAngle = bearing => compassTick(bearing) * Math.PI / 36;
// Accept the nearer of two headings plus one compass tick. The last
// instruction at a control must allow the same turn as the route to it.
export const snapTolerance = degrees => Math.max(30, degrees / 2 + 5) * Math.PI / 180;
function turnFor(bearing) {
  const tick = compassTick(bearing), steps = Math.abs(tick);
  if (steps <= 3) return 'Ahead';
  if (steps <= 9) return tick < 0 ? 'Bear left' : 'Bear right';
  if (steps <= 27) return tick < 0 ? 'Left' : 'Right';
  return 'Behind you';
}

function compass(b, x, z, look = b.yaw) {
  const dx = x - b.x, dz = z - b.z;
  const sin = Math.sin(look), cos = Math.cos(look);
  const bearing = Math.atan2(dx*cos - dz*sin, -dx*sin - dz*cos);
  return { bearing, turn: turnFor(bearing) };
}

// Walk relative to the guard's gaze. "Turn right" would pull a desktop
// flashlight off the Statue. The stick and the arrow point the same way.
const STRAFE = ['Walk forward', 'Forward right', 'Step right', 'Back right',
  'Back up', 'Back left', 'Step left', 'Forward left'];
const switchName = room => room === 'hall' ? 'Green switch by arch' : 'Green switch by Security';
export const lightRoom = room => room === 'hall' ? 'Light Great Hall' : 'Light the Lobby';

const TURN = { 'Behind you': 'Turn around', Left: 'Turn left', Right: 'Turn right', Ahead: 'Straight ahead' };
export const turnText = turn => TURN[turn] ?? turn;
const SHORT_COVER = {
  H1: 'Loose crate', H2: 'Delivery van', H4: 'Sheeted figures', H7: 'Boiler gap',
  H9: 'Striped trolley', H14: 'Bronze crate', H18: 'Gilded shrine', H19: 'Curtained alcove',
};
const lastRepair = jobs => jobs.reduce((last, j) =>
  j.fixedAt >= 0 && (!last || j.fixedAt >= last.fixedAt) ? j : last, null);

export function makeDirections(nav, sim, body, grips) {
  const room = (node) => nav.rooms[nav.room[node]];
  const jobByCode = new Map(body.jobs.map((job) => [job.code, job]));
  const workTable = body.furniture.find(f => f.id === 'work_table');
  const firstRack = body.furniture.find(f => f.id === 'rack_s4');
  const turnRack = body.furniture.find(f => f.id === 'rack_s3');
  const backRack = body.furniture.find(f => f.id === 'rack_s2');
  const storageEntry = nav.doors.find(d => d.code === 'D7');
  const galleryArch = nav.doors.find(d => d.code === 'D17');
  const galleryWall = body.furniture.find(f => f.id === 'part1');
  const easelTurn = galleryWall && [galleryWall.x0 - .68, galleryWall.y0 - .05, true];
  const seat = body.furniture.find(f => f.id === 'settee');
  const courtArch = nav.doors.find(d => d.code === 'D18');
  const courtTurn = seat && courtArch && [seat.cx - 2.8, courtArch.y, true];
  const angelTurn = [COURT_AISLE.angel, COURT_AISLE.entry, true];
  const lastCast = [COURT_AISLE.lastCast, COURT_AISLE.aisle, true];
  const sheet = body.furniture.find(f => f.id === 'scaffold');
  const plinth = body.furniture.find(f => f.id === 'plinth0');
  const sheetTurn = sheet && plinth && (sheet.y1 + plinth.y0) / 2;
  // The Lobby plate is on the east face of the Security wall. Walk to
  // arm's length in front of it, not into the wall or the office door.
  const plate = body.switches.find(s => s.room === 'lobby');
  const light = plate && { room: plate.room, node: plate.node,
    x: plate.x + .55, z: plate.z, wx: plate.x, wz: plate.z };
  const hallPlate = body.switches.find(s => s.room === 'hall');
  const hallLight = hallPlate && { room: hallPlate.room, node: hallPlate.node,
    x: hallPlate.x, z: hallPlate.z - .55, wx: hallPlate.x, wz: hallPlate.z };
  const serviceDoors = new Map();
  for (const door of nav.doors) {
    if (door.a === 'corridor') serviceDoors.set(door.b, door);
    if (door.b === 'corridor') serviceDoors.set(door.a, door);
  }
  // Route to the standing place in front of a door, never to the
  // unwalkable space inside. Up close the guard turns to the grip.
  const entrances = body.hides.map(h => ({
    i: h.i, code: h.code, name: SHORT_COVER[h.code] ?? h.name, node: h.node, room: nav.hides[h.i].room,
    x: h.ex, z: h.ez, wx: h.x, wz: h.z,
  }));
  const trolley = entrances.find(h => h.code === 'H9');
  const workshopDoor = serviceDoors.get('workshop');
  const workshopAisle = workTable && workTable.y1 + .7;
  let offered, entrance, closest, until, cameraCheck;
  function nearbyCover(b, night, from, here, holdStill) {
    const request = b.coverRequest;
    const reason = request ?? lastRepair(night.jobs);
    if (!reason || !night.hideOpen) return null;
    // After a failed grip, use the door we just named. After a repair,
    // pick one door and stick to it even on a detour around a display.
    if (offered !== reason) {
      const at = request ? request.at : reason.fixedAt;
      if (night.t - at >= 8) return null;
      offered = reason;
      entrance = request ? entrances[request.to] : null;
      until = at + 8;
      cameraCheck = 'ready';
      closest = entrance ? sim.dist(entrance.node, from) : Infinity;
      if (!request) for (const h of entrances) {
        if (!night.hideOpen[h.i] || h.room !== here.id) continue;
        const d = sim.dist(h.node, from);
        if (d < closest) { closest = d; entrance = h; }
      }
      // A shut spray booth leaves no cover in the Workshop. Offer the
      // same alternative as a grip on its shutter, not the red tool cart.
      if (!request && !entrance && reason.code === 'J3' && here.id === 'workshop' &&
          workshopDoor && trolley && night.hideOpen[trolley.i]) {
        entrance = trolley;
        closest = sim.dist(trolley.node, from);
      }
    }
    if (!entrance) return null;
    // The spray booth, trolley and coat rail point through one doorway.
    // A guard who takes a different exit has made their own choice.
    const onRoute = request ? here.id === entrances[request.from].room || here.id === entrance.room
      : jobByCode.get(reason.code)?.room === here.id ||
        (reason.code === 'J3' && entrance === trolley && here.id === 'corridor' &&
          b.x >= trolley.x - 1 && b.x <= workshopDoor.x + 1);
    if (b.phase !== 'free' || !onRoute || !night.hideOpen[entrance.i] ||
        (night.t >= until && cameraCheck !== 'reading')) {
      entrance = null;
      return null;
    }
    // Don't spend the turn while the Listener is telling the guard to
    // wait. Only extend a live offer, never revive a door we passed.
    if (holdStill && b.pace === 'still' && !b.tablet) until = Math.max(until, night.t + 5);
    // Checking the restored feeds can use up the whole turn. Reserve it
    // once, only while the offer is live. Recompute it from the guard's
    // current position and heading on lowering, not the pose at green.
    if (b.tablet && cameraCheck === 'ready') cameraCheck = 'reading';
    if (!b.tablet && cameraCheck === 'reading') {
      until = Math.max(until, night.t + 5);
      cameraCheck = 'used';
    }
    // A quiet crossing from the glass case takes longer than eight
    // seconds. Keep guiding a guard who is closing the gap around the
    // exhibits. Turning in place or retracing a step buys no extra time.
    const distance = sim.dist(entrance.node, from);
    if (distance <= closest - .4) {
      closest = distance;
      until = Math.max(until, night.t + 3);
    }
    // A blocked grip asks for this route. Don't put unsolicited
    // post-repair suggestions over a quiet camera check.
    return b.tablet && !request ? null : entrance;
  }
  // Follow the *walkable* path until it crosses a threshold. A straight
  // bearing to Storage from the office would point through a solid wall.
  function firstExit(from, job) {
    const here = room(from);
    if (!job || here.id === job.room) return null;
    // A few metres saved by cutting through another room aren't worth
    // two separate directions. In particular, stay in the Service corridor
    // for the Armour hall door rather than zigzagging through Great Hall.
    // Keep a substantial shortcut and never use hidden creature positions.
    const direct = nav.doors.find((d) => (d.a === here.id && d.b === job.room) || (d.b === here.id && d.a === job.room));
    if (direct) {
      const across = room(direct.na).id === job.room ? direct.na : direct.nb;
      const via = sim.dist(from, across) + sim.dist(across, job.node);
      if (via <= sim.dist(from, job.node) + 4) return { door: direct, there: room(across) };
    } else if (serviceDoors.has(here.id) && serviceDoors.has(job.room)) {
      // A single step back from the climate dial used to change the
      // first sign from Storage to Service corridor. Prefer the two-door
      // route when close, but keep the shortcut from the spray booth.
      const door = serviceDoors.get(here.id);
      const across = room(door.na).id === 'corridor' ? door.na : door.nb;
      const via = sim.dist(across, from) + sim.dist(across, job.node);
      if (via <= sim.dist(from, job.node) + 2) return { door, there: room(across) };
    }
    let n = from;
    for (let hops = 0; n !== job.node && hops < nav.N; hops++) {
      const next = sim.nextHop(n, job.node);
      if (next === n) break;
      const there = room(next);
      if (there !== here) {
        const door = nav.doors.find((d) => (d.a === here.id && d.b === there.id) || (d.b === here.id && d.a === there.id));
        // From the sarcophagus the nearer arch is on the right. For the PA,
        // accept a small detour rather than reversing the first turn as the
        // guard steps out. Walking left still picks Great Hall straight away.
        if (here.id === 'antiq' && job.code === 'J9' && there.id === 'hall' && door && galleryArch) {
          const gallery = sim.dist(from, galleryArch.node), hall = sim.dist(from, door.node);
          if (gallery < hall && gallery + sim.dist(galleryArch.node, job.node) <= hall + sim.dist(door.node, job.node) + 4) {
            const across = room(galleryArch.na).id === 'paintings' ? galleryArch.na : galleryArch.nb;
            return { door: galleryArch, there: room(across) };
          }
        }
        return door ? { door, there } : null;
      }
      n = next;
    }
    return null;
  }

  // Give the loose grate and noisy props a wide berth. Use their home
  // positions, never a thrown carrier or moving hand. Leave room behind
  // the bottles for the deeper shelf.
  const hazards = body.makers.filter(m => ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N9', 'N10', 'N11', 'N12', 'N13', 'N14', 'N18', 'N19', 'N21', 'N22', 'N23', 'N24', 'N25', 'N26', 'N28', 'N32', 'N33'].includes(m.code)).flatMap(m => {
    const at = nav.noise[m.i], inset = m.code === 'N21' ? TROLLEY_INSET : 0;
    return displayOffsets(m.code).map(([dx, dz]) => ({
      m, cx: at.x + dx, cz: at.y + dz + inset, radius: m.knock + inset + nav.res,
    }));
  });
  const low = hazards.filter(({ m }) => ['N1', 'N2', 'N3', 'N4', 'N5', 'N11', 'N18', 'N19', 'N22', 'N23', 'N24', 'N25', 'N26'].includes(m.code));
  function pastHazards(x, z, tx, tz) {
    const dx = tx - x, dz = tz - z;
    for (const { cx, cz, radius } of hazards) {
      const along = (cx - x) * dx + (cz - z) * dz;
      if (along <= 0) continue; // Already beside one? Allow a step away.
      const t = Math.min(1, along / (dx * dx + dz * dz));
      if ((x + t * dx - cx) ** 2 + (z + t * dz - cz) ** 2 < (radius + nav.res * 0.7) ** 2) return false;
    }
    return true;
  }

  // Allow a cell for steering error at bends, a little less on the
  // straight stretches between them. This never changes player collisions.
  const lane = {
    ok: (x, z) => body.ok(x, z, nav.res) && hazards.every(({ cx, cz, radius }) =>
      (x - cx) ** 2 + (z - cz) ** 2 >= (radius + nav.res) ** 2),
    walkable: (x, z, tx, tz) => pastHazards(x, z, tx, tz) && body.walkable(x, z, tx, tz, nav.res * 0.7),
  };
  // Build the grid at load, not during the guard's first chase.
  const walker = makeWalker(lane, nav);
  const doorTurnIn = .8;
  let narrow;
  // The PA light is visible through the exhibits long before a straight
  // turn reaches it. Walk to the angel, then keep the player's line
  // between the casts until a square right turn clears both pedestals.
  function ampApproach(x, z) {
    const { entry, angel, aisle } = COURT_AISLE;
    if (x > angel + .32 && x <= courtArch.x && Math.abs(z - entry) < .85 &&
        lane.walkable(x, z, angel, entry)) return angelTurn;
    if (Math.abs(x - angel) < .7 && z >= entry - .85 && z < aisle - .13) {
      const along = Math.max(angel - .35, Math.min(x, angel + .35));
      if (lane.walkable(x, z, along, aisle)) return [along, aisle, true];
    }
    if (x <= lastCast[0] + .3 || x > angel + 1.5 || Math.abs(z - aisle) > .65) return;
    // One running step can put a shoulder inside the extra steering
    // margin. Don't turn back to a grid cell if the actual aisle is clear.
    if (lane.walkable(x, z, lastCast[0], aisle) ||
        (Math.abs(z - aisle) < .16 && pastHazards(x, z, lastCast[0], aisle) &&
          body.walkable(x, z, lastCast[0], aisle))) return lastCast;
  }
  // From Service the shortest grid route cuts west in front of the
  // cannon. Keep the arrow on the inlay instead. Preserve the guard's
  // line on each straight so a snap doesn't point back at a missed corner.
  function keypadApproach(x, z) {
    const { knight, crossing, gap, panel } = KEYPAD_AISLE;
    if (Math.abs(x - knight) < .85 && z < crossing - .2 &&
        lane.walkable(x, z, x, crossing)) return [x, crossing, true];
    if (x > gap + .3 && x < knight + .85 && z >= crossing - .2 && z < crossing + 1.6 &&
        lane.walkable(x, z, gap, z)) return [gap, z, true];
    if (Math.abs(x - gap) < .65 && z >= crossing - .2 && z < panel - .32 &&
        lane.walkable(x, z, x, panel)) return [x, panel, true];
  }
  // The standing suits face across the aisle. A diagonal can look
  // almost straight and still clip the very first plinth on a snap.
  // Face up the aisle, then use the other stick to clear the row.
  function sentryApproach(x, z, door) {
    const { x: stripe, bend } = SENTRY_AISLE;
    if (x > door.x + 1.7 || z > KEYPAD_AISLE.panel + 1 || z < door.z - .35) return;
    // Crossing is only useful if the next step can reach the entrance.
    // In particular, don't cut the last corner by aiming at the handle.
    if (Math.abs(x - door.x) > .27 && z < door.z + 1 &&
        body.walkable(x, z, door.x, z) && body.walkable(door.x, z, door.x, door.z))
      return [door.x, z, true, 'cross'];
    if (z <= door.z) return;
    if (z < door.z + 1 && Math.abs(x - door.x) <= .27 && body.walkable(x, z, x, door.z))
      return [x, door.z, true, 'door'];
    if (z <= bend) return;
    if (body.walkable(x, z, x, bend)) return [x, bend, true, 'aisle'];
    if (body.walkable(x, z, stripe, z) && body.walkable(stripe, z, stripe, bend))
      return [stripe, z, true, 'join'];
  }
  // From the sentry box the far arch looks straight ahead, through
  // glass. Keep the arrow north of the swords, then aim through the
  // gap, not at the first suit. Fall back to the grid off the stripe.
  function hallApproach(x, z, door) {
    const { swords, near, far, arch } = HALL_AISLE;
    if (x < swords + .3 && Math.abs(z - near) < 1.1) {
      // Look a stride past the curve rather than at our own feet. If
      // we're tight to the glass, that short chord can clear before
      // the full diagonal does.
      if (x >= swords - .5 && (x < swords - .18 || !lane.walkable(x, z, far, arch)) &&
          lane.walkable(x, z, swords + .36, near + .36))
        return [swords + .36, near + .36, true, 'swords'];
      // Don't correct back to the centre of the stripe a step before
      // the right turn. Only rejoin it from outside the clear lane.
      const along = Math.abs(z - near) < .3 ? z : near;
      if (x < swords - .18 && lane.walkable(x, z, swords, along))
        return [swords, along, true, 'swords'];
    }
    if (x < swords - .18 || x >= far || Math.abs(z - x - (near - swords)) > .85) return;
    // Release the diagonal as soon as the arch clears the first suit.
    if (lane.walkable(x, z, door.x, door.y)) return [door.x, door.y, false, 'arch'];
    if (x > far - 1.5 && lane.walkable(x, z, far + .9, arch)) return [far + .9, arch, true, 'knight'];
    if (lane.walkable(x, z, far, arch)) return [far, arch, true, 'knight'];
  }
  function approach(x, z, job, exit) {
    const tx = exit?.door.x ?? job.x, tz = exit?.door.y ?? job.z;
    if (job === trolley && workshopDoor) {
      // Cross between the table and the tins, then face the door. A
      // diagonal from the bench puts a 45° snap at the light switch.
      if (exit?.door === workshopDoor && workTable) {
        const end = workTable.x1 + 1, bend = workTable.y0 - 1.3;
        if (x > end + .2 && z < bend - .2 && lane.walkable(x, z, end, bend))
          return [end, bend, true];
        // Once clear of the table, keep the guard's line. Aiming back
        // at the exact corner asks for a snap beside the paint tins.
        const along = Math.abs(x - end) < .6 ? x : end;
        if (x > workTable.x1 && z < workshopAisle - .22 && lane.walkable(x, z, along, workshopAisle))
          return [along, workshopAisle, true];
        if (x > tx + .15 && z <= workshopAisle + .6 && lane.walkable(x, z, tx, workshopAisle))
          return [tx, workshopAisle, true];
        if (Math.abs(x - tx) < .4 && lane.walkable(x, z, tx, trolley.z))
          return [tx, trolley.z];
      }
      // Keep going to the stripe even after the room changes. Turning
      // west on the threshold can still catch the doorpost.
      if (!exit && Math.abs(x - workshopDoor.x) < 1 && z < tz - .12 &&
          lane.walkable(x, z, x, tz)) return [x, tz, true];
    }
    // At the end of the wall, the diagonal just misses the easel, but
    // turning west on a snap can hit it. Aim through the short straight
    // between the curves until a westward step also clears the frame.
    if (easelTurn && exit?.door.code === 'D19' && exit.there.id === 'lobby' &&
        Math.abs(x - easelTurn[0]) < .38 && z > easelTurn[1] - 1.5 && z < easelTurn[1] - .35 &&
        lane.walkable(x, z, easelTurn[0], easelTurn[1])) return easelTurn;
    // A shallow bearing to the arch reads as "Ahead" on foot, straight
    // at the donation box or behind the desk. Rejoin the stripe first,
    // but only once the player can clear the seat on their chosen side.
    if (courtTurn && exit?.door === courtArch && exit.there.id === 'sculpture' &&
        x >= courtTurn[0] && x < seat.cx && Math.abs(z - tz) > .42 && Math.abs(z - tz) < 2.4 &&
        lane.walkable(x, z, courtTurn[0], tz)) return courtTurn;
    if (!exit && job.code === 'J9' && courtArch) {
      const target = ampApproach(x, z);
      if (target) return target;
    }
    if (!exit && job.code === 'J6') {
      const target = keypadApproach(x, z);
      if (target) return target;
    }
    if (!exit && job.code === 'H11') {
      const target = sentryApproach(x, z, job);
      if (target) return target;
    }
    if (exit?.door.code === 'D13' && exit.there.id === 'hall') {
      const target = hallApproach(x, z, exit.door);
      if (target) return target;
    }
    // From the PA, a diagonal points straight through the cast on a
    // snap turn. Walk to the marked sheet, cross the gap at its foot,
    // then round the corner before aiming at the grip on the east face.
    if (!exit && job.code === 'H13' && sheetTurn && x < tx - .12) {
      if (x < plinth.x0 && z > sheetTurn + .12 && z <= jobByCode.get('J9').z + 1 &&
          lane.walkable(x, z, x, sheetTurn)) return [x, sheetTurn, true];
      if (z <= sheetTurn + .12 && z > sheet.y1 && lane.walkable(x, z, tx, z))
        return [tx, z, true];
    }
    // Between the boilers the opening is narrower than a control panel's
    // turn-in distance. Line up with its centre before facing the grip.
    // In the open aisle from the tap, face the stall before crossing
    // its floor marker. A late change of aim sends the guard right
    // across the door and then left again to find the pull.
    // The slide at the booth starts off centre. Reach the opening
    // before looking through it, or a diagonal can pass the handle.
    const turnIn = exit ? doorTurnIn : job.code === 'H7' || job.code === 'H5' ? .22 : job.code === 'H23' ? 1.25 : .45;
    const near = Math.hypot(tx - x, tz - z) < turnIn;
    if (lane.walkable(x, z, tx, tz) || (near && body.walkable(x, z, tx, tz))) {
      // Aim through the threshold, not back at its centre as we cross.
      if (near && exit) {
        const { door: d, there } = exit;
        const n = room(d.na) === there ? d.na : d.nb;
        const through = d.wall === 'h' ? [tx, tz + Math.sign(nav.y[n] - tz)] : [tx + Math.sign(nav.x[n] - tx), tz];
        // From a sideways approach the centre may be clear but a point
        // beyond it can still send the guard into the near doorpost.
        return lane.walkable(x, z, ...through) ? through : [tx, tz];
      }
      // Approach on the floor, then look at the control on the wall.
      return near ? [job.wx, job.wz] : [tx, tz];
    }
    if (!exit && job.code === 'J4') {
      // The two signed approaches to Storage's valve aisle.
      for (const aisle of [5, 9.25]) if (lane.walkable(x, z, tx, aisle)) return [tx, aisle, true];
    }
    let bend = walker.toward(x, z, tx, tz, 48);
    // The last sprint step can end inside the settee's steering margin.
    // Don't point to a nearby grid square behind the player, then back
    // again on the next stride. Use the walkable aisle itself.
    const besideSeat = job === light && bend && Math.hypot(bend[0] - x, bend[1] - z) < 2 * nav.res;
    if (!bend || besideSeat || !body.walkable(x, z, ...bend)) {
      // A player can tuck closer to an exhibit than the suggested path.
      narrow ??= makeWalker(body, nav);
      bend = narrow.toward(x, z, tx, tz);
    }
    return bend && [bend[0], bend[1], true];
  }

  // A snap can land on either side of the arrow. Steer shallow angles
  // with the walking stick. At larger snap sizes allow at least half
  // a snap plus a compass tick, so one turn can't ask for its opposite.
  // Keep the actual bearing for the arrow. Never change player input.
  function snapTurn(degrees, angle, distance, x, z, sin, cos) {
    const side = angle < 0 ? 'left' : 'right';
    if (Math.abs(angle) > snapTolerance(degrees)) {
      const offset = Math.abs(angle) * 180 / Math.PI;
      if (offset > 170) return 'Turn around';
      return (offset > 135 ? 'Turn back ' : 'Turn ') + side;
    }
    const reach = Math.min(distance, 1.5);
    const across = Math.abs(Math.sin(angle)) * reach;
    // The nearest heading can still lead into a doorpost, the edge of
    // an exhibit or a noisy prop. Check the next stretch, not a ray
    // all the way to the far side of the room.
    if (across <= .12 || (across < .43 && lane.walkable(x, z, x - sin * reach, z - cos * reach))) return 'Ahead';
    const sign = Math.sign(angle);
    const right = sign * cos, down = -sign * sin;
    const stride = Math.min(.55, reach);
    if (!lane.walkable(x, z, x + (right - sin) * stride / Math.SQRT2, z + (down - cos) * stride / Math.SQRT2)) {
      if (lane.walkable(x, z, x - sin * stride, z - cos * stride)) return 'Ahead';
      if (lane.walkable(x, z, x + right * stride, z + down * stride)) return 'Step ' + side;
    }
    return 'Forward ' + side;
  }

  // The walkable bend can be straight ahead while the doorway itself
  // is on the side wall. Preview that turn, not a turn into the jamb.
  function doorSide(door, x, z, sin, cos) {
    const dx = door.x - x, dz = door.y - z;
    const horizontal = door.wall === 'h';
    const along = horizontal ? dx : dz, forward = horizontal ? -sin : -cos;
    if (Math.hypot(dx, dz) > 4 || Math.abs(along) <= door.w / 2 ||
        Math.abs(forward) < Math.cos(Math.PI / 6) || along * forward <= 0) return;
    const right = dx * cos - dz * sin;
    const wall = horizontal ? -dz * sin : dx * cos;
    // Looking directly into the opening or already turned past it.
    if (Math.abs(right) <= nav.res || right * wall <= 0) return;
    return right < 0 ? 'left' : 'right';
  }

  // The SERVICE arrow faces Workshop. It points down the striped gap
  // between s3 and s2, not the first gap after s4. Preview the next
  // corner only when lined up; keep steering corrections and the compass.
  function storageBend(x, z, sin, cos, dx, dz, turn, side) {
    if (!firstRack || !turnRack || !backRack || !storageEntry) return;
    if (z > backRack.y1 && side === 'left')
      return { first: 'Service door', after: 'Ahead on left', cue: 'Service door ahead on the left' };
    if (!aim[2] || z < storageEntry.y - storageEntry.w / 2) return;
    if (z < firstRack.y0 && dx < 0 && sin > .5 && x >= firstRack.x0) {
      if (turn === 'Forward right')
        return { first: turn, after: 'Left after rack', cue: 'Forward right past rack, then left' };
      if (turn === 'Ahead' || turn === 'Bear right') {
        const first = turn === 'Ahead' ? 'Past rack' : 'Right of rack';
        return { first, after: 'Then left to Service', cue: first + ', then left' };
      }
    }
    if (x <= backRack.x1 || x >= firstRack.x0) return;
    if (z < turnRack.y0 && dx < 0 && sin > Math.SQRT1_2 && (turn === 'Ahead' || turn === 'Bear left'))
      return { first: 'Follow stripe', after: 'Left to Service', cue: 'Follow the stripe left' };
    if (x < turnRack.x0 && z <= backRack.y1 && dz > 0 && cos < -Math.SQRT1_2 && turn === 'Ahead')
      return { first: 'Between racks', after: 'Then right', cue: 'Between racks, then right' };
  }

  // Looking west from the ropes, the easel is visible through the gap
  // long before it is possible to turn left. Preview the bend only on
  // this approach. The actual walkable bearing still drives the arrow.
  function galleryBend(x, z, sin, cos, turn) {
    if (!galleryWall || z >= galleryWall.y0 || z < galleryWall.y0 - 2) return;
    const edge = galleryWall.x0;
    if (sin > .9 && x >= edge - .3 && x < galleryWall.x1 + 3.6 &&
        (turn === 'Ahead' || turn === 'Bear left' || turn === 'Forward left'))
      return { first: 'Pass the wall', after: 'Then left to Lobby', cue: 'Pass the wall, then left to Lobby' };
    if (aim === easelTurn && cos < -.9 && turn === 'Ahead')
      return { first: 'Step forward', after: 'Then right to Lobby', cue: 'Step forward, then right to Lobby' };
  }

  // The urn hides the Sculpture court arch. Name the side selected by
  // the walkable route on approach, then the way back in from the aisle
  // the player actually chose. Never substitute a bend for a look back.
  function lobbyBend(x, z, sin, cos, turn) {
    if (!seat || x < seat.cx - 3 || x > seat.cx + 6 || Math.abs(z - seat.cy) > 2.15) return;
    const wide = Math.abs(z - seat.cy) >= seat.r + .3;
    const back = z > seat.cy ? 'right' : 'left';
    const action = turnText(turn);
    if (aim === courtTurn) {
      const side = back === 'right' ? 'left' : 'right';
      if (cos * Math.sign(z - seat.cy) > .9 && turn === 'Ahead')
        return { first: 'Step forward', after: 'Then ' + side + ' to arch', cue: 'Step forward, then ' + side + ' to arch' };
      if (sin > .94 && action.endsWith(' ' + back))
        return { first: action, after: 'Onto stripe', cue: action + ' onto stripe' };
    }
    if (wide && x > seat.cx + seat.r && x < seat.cx + 4 &&
        cos * Math.sign(z - seat.cy) < -.9 && action === 'Turn ' + back)
      return { first: action, after: 'Past the seat', cue: action + ' past the seat' };
    if (sin < .94 || aim[0] >= x) return;
    if (x > seat.cx && !wide && aim[2]) {
      const side = aim[1] < seat.cy ? 'right' : 'left';
      if (turn === 'Ahead')
        return { first: 'Round seat', after: 'Pass on the ' + side, cue: 'Pass ' + side + ' of the round seat' };
      if (action.endsWith(' ' + side))
        return { first: action, after: 'Around the seat', cue: action + ' around the seat' };
    }
    if (!wide) return;
    if (x > seat.cx && x < seat.cx + 4 && turn === 'Ahead')
      return { first: 'Past the seat', after: 'Then bear ' + back, cue: 'Past the seat, then bear ' + back };
    if (x <= seat.cx) {
      if (turn === 'Ahead')
        return { first: 'Follow stripe', after: 'Sculpture court', cue: 'Follow stripe to Sculpture court' };
      if (action.endsWith(' ' + back))
        return { first: action, after: 'To the arch', cue: action + ' to the arch' };
    }
  }

  // Face back toward a hunter and the ordinary bearings take over.
  // Only name a bend when the arrow agrees with the forward route.
  function courtBend(x, z, sin, cos, turn) {
    const { entry, angel, aisle } = COURT_AISLE;
    if (aim === angelTurn && sin > .9 && turn === 'Ahead')
      return { first: 'Follow stripe', after: 'Left at angel', cue: 'Ahead, then left at the angel' };
    if (aim === lastCast) {
      if (x > angel - .7 && cos < -.9 && turnText(turn) === 'Turn right')
        return { first: 'Turn right', after: 'Amp cupboard', cue: 'Turn right to the amp cupboard' };
      if (sin > .9 && turn === 'Ahead')
        return { first: 'Follow stripe', after: 'Amp cupboard', cue: 'Follow stripe to amp cupboard' };
    }
    if (aim[1] !== aisle || aim[0] < angel - .35 || aim[0] > angel + .35) return;
    if (Math.abs(z - entry) < .85 && sin > .9 && turnText(turn) === 'Turn left')
      return { first: 'Turn left', after: 'At the angel', cue: 'Turn left at the angel' };
    if (cos < -.9 && turn === 'Ahead')
      return { first: 'Follow stripe', after: 'Then turn right', cue: 'Follow stripe, then turn right' };
  }

  function keypadBend(x, z, sin, cos, turn) {
    const { knight, crossing, gap, panel } = KEYPAD_AISLE;
    const action = turnText(turn);
    if (aim[2] && aim[1] === crossing && Math.abs(aim[0] - knight) < .85 && cos < -.9 && turn === 'Ahead')
      return { first: 'Straight ahead', after: 'Right at knight', cue: 'Ahead, then right at the knight' };
    if (aim[2] && aim[0] === gap && aim[1] < panel) {
      if (cos < -.97 && action === 'Turn right')
        return { first: 'Step right', after: 'At the knight', cue: 'Step right at the knight' };
      if (sin > .9 && turn === 'Ahead')
        return { first: 'To the gap', after: 'Then turn left', cue: 'To the gap, then left' };
    }
    if (aim[2] && aim[1] === panel) {
      if (sin > .9 && action === 'Turn left')
        return { first: action, after: 'Past the cannon', cue: 'Turn left at the gap' };
      if (cos < -.9 && turn === 'Ahead')
        return { first: 'Past the cannon', after: 'Then turn right', cue: 'Past the cannon, then right' };
    }
    if (aim[2] || Math.abs(z - panel) > .55 || x < 2 || x > gap + .65) return;
    if (Math.abs(x - gap) < .65 && cos < -.9 && action === 'Turn right')
      return { first: action, after: 'Reset keypad', cue: 'Turn right to the keypad' };
    if (sin > .9 && turn === 'Ahead')
      return { first: 'Follow stripe', after: 'Reset keypad', cue: 'Follow stripe to keypad' };
  }

  function hallBend(x, sin, cos, turn) {
    if (aim[3] === 'swords' && sin < -.9 && turn === 'Ahead')
      return { first: 'Past the swords', after: 'Then turn right', cue: 'Past the swords, then right' };
    const action = turnText(turn);
    if (aim[3] === 'arch' && sin < -.35 && cos < -.35 && (action === 'Bear left' || action === 'Turn left'))
      return { first: action, after: 'Great Hall', cue: action + ' to Great Hall' };
    if (x < KEYPAD_AISLE.knight && (aim[3] === 'swords' || aim[3] === 'knight') &&
        sin < -.9 && (action === 'Bear right' || action === 'Turn right'))
      return { first: action, after: 'Past the swords', cue: action + ' past the swords' };
    if (aim[3] !== 'knight') return;
    if (sin < -.35 && cos < -.35 && turn === 'Ahead')
      return { first: 'Past the knight', after: 'Then turn left', cue: 'Past the knight, then left' };
  }

  const switchReady = (b, night, room) => b.phase === 'free' && !(b.holding >= 0 || b.loadMoving) &&
    !night.F.dark && !night.roomLit[sim.R[room]] && night.t >= night.coolUntil[sim.R[room]];
  // The short way to the arch puts the stone pier between the guard
  // and the beam. Stay in the case aisle, then clear the drinks trolley
  // on the switch side. From other aisles use the usual walkable bends.
  function pastPier(x, z) {
    if (x < 25.95 && lane.walkable(x, z, 26.05, 25.1)) return [26.05, 25.1];
    if (x < hallLight.x - .15 && z < 27.25 && lane.walkable(x, z, hallLight.x, 27.25))
      return [hallLight.x, 27.25];
    return approach(x, z, hallLight);
  }
  let lastNode, lastJob, exit, aim, lastX, lastZ, hallDetour;
  function directions(b, night, snapDegrees = 0, needsLight = false, holdStill = false) {
    // A locker itself isn't walkable. Give the first turn out of cover.
    const hide = body.hides[b.hidden];
    const x = hide?.ex ?? b.x, z = hide?.ez ?? b.z;
    const node = sim.nodeAt(x, z);
    const from = node < 0 ? night.P.node : node;
    const here = room(from);
    const alarm = night.jobs.find((j) => j.fixedAt < 0);
    if (alarm) entrance = null;
    const inLobby = needsLight && light && here.id === light.room && b.phase === 'free';
    const lit = inLobby && !night.F.dark && night.roomLit[sim.R.lobby];
    const divert = inLobby && switchReady(b, night, 'lobby');
    const cover = alarm || divert ? null : nearbyCover(b, night, from, here, holdStill);
    const job = divert ? light : cover ?? jobByCode.get(alarm?.code);
    const changed = lastNode !== from || lastJob !== job;
    if (changed) exit = firstExit(from, job);
    // First find and stop the charge. Only borrow a route already going
    // through this arch. A missed wrist turn then gets "Aim again".
    const useHall = needsLight && hallLight && here.id === 'hall' && exit?.there.id === 'lobby' &&
      alarm && !holdStill && switchReady(b, night, 'hall') &&
      (hallDetour === alarm || (b.torch && b.statueHold === 'beam'));
    const reroute = !!useHall !== !!hallDetour;
    hallDetour = useHall ? alarm : null;
    const gap = aim ? Math.hypot(aim[0] - x, aim[1] - z) : Infinity;
    // A diagonal step can clear the near jamb within one grid cell.
    // While aiming at the sill, check for the turn through the opening
    // on that step, not a stride later when the guard has already turned.
    const atSill = exit && gap < doorTurnIn && aim[0] === exit.door.x && aim[1] === exit.door.y;
    const moved = atSill || cover?.code === 'H11' ? x !== lastX || z !== lastZ
      : Math.hypot(x - lastX, z - lastZ) >= (gap < 2 * nav.res ? nav.res / 4 : nav.res);
    if (changed || reroute || moved) {
      aim = useHall ? pastPier(x, z) : job && (exit || job.room === here.id) ? approach(x, z, job, exit) : null;
      lastNode = from; lastJob = job; lastX = x; lastZ = z;
    }
    const at = { room: here.id, here: here.name };
    if (lit) at.lobbyLit = true;
    // Borrow the route, not the repair log. No amber door until the
    // guard lights the room or loses the pursuit. Face the actual plate
    // only at the end of the sidestep; focus and reach still own use.
    if (divert || useHall) {
      if (!aim) return at;
      const target = useHall ? hallPlate : plate;
      const face = Math.hypot(target.x - x, target.z - z) <= .72;
      const aimAt = face ? compass(b, target.x, target.z) : compass(b, aim[0], aim[1]);
      const step = Math.round(arrowAngle(aimAt.bearing) * 4 / Math.PI);
      return { ...at, light: face ? 'face' : 'walk', next: useHall ? 'Switch by arch' : 'Switch by Security',
        bearing: aimAt.bearing, turn: face ? turnText(aimAt.turn) : STRAFE[(step + 8) % 8] };
    }
    // The compass steers around the paint, but a player cutting across
    // the room may not see it below eye level. Check the actual stride
    // when strafing or backing up, and the view when standing still.
    if ((here.id === 'dock' || here.id === 'storage' || here.id === 'plant' || here.id === 'sculpture' || here.id === 'antiq' || here.id === 'paintings') && b.phase === 'free' && !b.crouch && b.pace !== 'sneak') {
      const stride = Math.hypot(x - b.px, z - b.pz);
      const fx = stride > 1e-4 ? (x - b.px) / stride : -Math.sin(b.yaw);
      const fz = stride > 1e-4 ? (z - b.pz) / stride : -Math.cos(b.yaw);
      let nearestDock = Infinity;
      for (const { m, cx, cz } of low) {
        // The grate and mop bucket can sound again after their cooldown.
        const repeats = m.code === 'N11' || m.code === 'N18';
        if (m.broken || m.moved || night.nmDone?.[m.i] > (repeats ? night.t : 0)) continue;
        const dx = cx - x, dz = cz - z;
        const ahead = dx * fx + dz * fz, across = dz * fx - dx * fz;
        if (ahead <= 0 || ahead > 3.6 || Math.abs(across) >= m.knock) continue;
        if (m.code === 'N11') at.grateAhead = true;
        else if (body.clearLine(x, z, cx, cz)) {
          if (m.code === 'N1' || m.code === 'N2' || m.code === 'N3') {
            if (ahead < nearestDock) { at.dockAhead = m.code; nearestDock = ahead; }
          }
          else if (m.code === 'N4' || m.code === 'N5') at.storageAhead = m.code;
          else if (m.code === 'N18' || m.code === 'N19') at.sculptureAhead = m.code;
          else if (m.code === 'N24' || m.code === 'N25' || m.code === 'N26') at.galleryAhead = m.code;
          else at.potteryAhead = m.code;
        }
      }
    }
    if (!aim) return at;
    // Only the final look moves from the door to the key. Keep the
    // walkable approach and all intermediate turns. The guard can shut
    // the door without moving, so don't cache this with the walking path.
    const keyDue = caseKeyDue(job, alarm, body.handStageEnd);
    const key = keyDue && !exit && aim[0] === job.wx && aim[1] === job.wz
      ? grips?.().find(g => g.body === 'case_key@J7')?.at : null;
    const dx = (key?.[0] ?? aim[0]) - x, dz = (key?.[2] ?? aim[1]) - z;
    const sin = Math.sin(b.yaw), cos = Math.cos(b.yaw);
    const angle = Math.atan2(dx * cos - dz * sin, -dx * sin - dz * cos);
    const turn = snapDegrees > 0
      ? snapTurn(snapDegrees, angle, Math.hypot(dx, dz), x, z, sin, cos)
      : turnFor(angle);
    if (cover) {
      // Keep cover separate from alarm routes and amber door signs.
      // Name the side on an oblique turn back.
      const side = angle < 0 ? 'left' : 'right';
      let hint = turn === 'Behind you' && Math.abs(compassTick(angle)) < 34 ? 'Turn back ' + side : turnText(turn);
      if (cover.code === 'H13' && aim[2] && aim[1] === sheetTurn && cos > .9 && hint === 'Straight ahead')
        hint = 'Straight to the sheet';
      // The clear crossing to the stall also works with 45° snap turns.
      // Accept the closest heading instead of alternating left and right.
      if (!snapDegrees && cover.code === 'H23' && !aim[2] && Math.abs(angle) <= Math.PI / 8) hint = 'Straight ahead';
      // There's no arrow on foot to show a shallow diagonal. At the keypad,
      // north looks right but runs into a suit of armour before the bend.
      if (!snapDegrees && turn === 'Ahead' && aim[2]) {
        const ahead = Math.min(2.5, Math.hypot(dx, dz));
        if (!body.walkable(x, z, x - sin * ahead, z - cos * ahead)) hint = 'Step ' + side;
      }
      if (cover.code === 'H11' && aim[3]) {
        // Keep looking north on both sidesteps. The arrow still shows
        // the actual direction to move, not the direction of the gaze.
        const north = Math.atan2(sin, cos);
        const aligned = snapDegrees ? Math.abs(north) <= snapDegrees * Math.PI / 360 + 1e-6 : turnFor(north) === 'Ahead';
        if (aligned) {
          if (aim[3] === 'join') hint = dx > 0 ? 'Step right of the armour' : 'Step left to the stripe';
          else if (aim[3] === 'cross') hint = dx < 0 ? 'Step left' : 'Step right';
          else if (aim[3] === 'door') hint = 'Walk forward';
          else if (hint === 'Straight ahead') hint = z - cover.z < 2.5 ? 'Walk forward, then left' : 'Straight up the aisle';
        } else if (aim[3] !== 'cross') {
          const face = turnFor(north);
          hint = snapDegrees && Math.abs(north) < Math.PI / 2 ? (north < 0 ? 'Turn left' : 'Turn right') : turnText(face);
        }
      }
      // From Climate the straight stretch runs past the draped table
      // toward the Storage sign, not through that door. Preview the left
      // at the far end. Keep the actual turn once the booth is in reach.
      if (cover.code === 'H5' && here.id === 'workshop' && aim[2] && hint === 'Straight ahead' &&
          workTable && z < workTable.y0 && dx < 0 && sin > 0) {
        hint = x > workTable.x0 + 1.25 ? 'Pass right of the table' : 'Left before Storage';
      }
      if (cover === trolley && exit?.door === workshopDoor) {
        // Keep facing the Service door during the crossing. A turn in
        // place would give the line to the tins before the second snap.
        if (aim[2] && aim[0] === workshopDoor.x && Math.abs(z - workshopAisle) < .3 &&
            cos < -.97 && lane.walkable(x, z, aim[0], z)) hint = 'Step right';
        if (!aim[2] && hint === 'Straight ahead') hint = 'Through Service, then right';
      }
      const cue = { code: cover.code, name: cover.name, turn: hint, bearing: angle };
      if (cover.code === 'H11' && aim[3]) cue.leg = aim[3];
      return { ...at, cover: cue };
    }
    const target = job.code === 'J4' && aim[2] ? 'Valve aisle'
      : keyDue ? 'Case key' : CONTROL[job.code];
    if (turn === 'Ahead' && exit?.door.kind === 'door' && b.phase === 'free') {
      const side = doorSide(exit.door, x, z, sin, cos);
      if (side) at.doorSide = side;
    }
    if (b.phase === 'free' && here.id === 'storage' && exit?.door.code === 'D2') {
      const bend = storageBend(x, z, sin, cos, dx, dz, turn, at.doorSide);
      if (bend) at.bend = bend;
    }
    if (b.phase === 'free' && here.id === 'paintings' && exit?.door.code === 'D19') {
      const bend = galleryBend(x, z, sin, cos, turn);
      if (bend) at.bend = bend;
    }
    if (b.phase === 'free' && here.id === 'lobby' && exit?.door.code === 'D18') {
      const bend = lobbyBend(x, z, sin, cos, turn);
      if (bend) at.bend = bend;
    }
    if (b.phase === 'free' && here.id === 'sculpture' && job.code === 'J9') {
      const bend = courtBend(x, z, sin, cos, turn);
      if (bend) at.bend = bend;
    }
    if (b.phase === 'free' && here.id === 'armour' && job.code === 'J6') {
      const bend = keypadBend(x, z, sin, cos, turn);
      if (bend) at.bend = bend;
    }
    if (b.phase === 'free' && here.id === 'armour' && exit?.door.code === 'D13') {
      const bend = hallBend(x, sin, cos, turn);
      if (bend) at.bend = bend;
    }
    // Measure progress through the door we actually named. On the way
    // west to Armour, passing the Great Hall shortcut can otherwise
    // look like backtracking even as the signed door gets closer.
    const remaining = exit ? sim.dist(exit.door.node, from) + sim.dist(job.node, exit.door.node)
      : sim.dist(job.node, from);
    return { ...at, code: job.code, door: exit?.door.code ?? null, next: exit?.there.name ?? target,
      turn, bearing: angle, remaining };
  }
  // Check the side of the wall and the power at the actual key press,
  // not at the last compass sample. Never reach across the arch.
  directions.escapeSwitch = (b, night) => {
    const room = nav.room[sim.nodeAt(b.x, b.z)];
    const target = room === sim.R.lobby ? plate : room === sim.R.hall && hallDetour ? hallPlate : null;
    return target && switchReady(b, night, target.room) ? target : null;
  };
  // The escape has already selected an open hide. Borrow the same safe
  // bends as the repair route without replacing its goal or its signs.
  directions.toCover = (b, code) => {
    const h = entrances.find(e => e.code === code);
    const point = h && approach(b.x, b.z, h);
    return point && compass(b, point[0], point[1]);
  };
  // These three doorways line up. Use the guard's last actual stride,
  // not the direction of the headset: you can watch the chase behind
  // you all the way across the Lobby. Never point a westbound guard back.
  const office = nav.doors.find(d => d.code === 'D20');
  const rest = nav.doors.find(d => d.code === 'D22');
  const stall = entrances.find(h => h.code === 'H23');
  directions.stallEscape = (b, open) => {
    if (!office || !rest || !stall || !open?.[stall.i] || b.phase !== 'free' || b.pace !== 'run') return null;
    const dx = b.x - b.px, dz = b.z - b.pz;
    const atTurn = Math.abs(b.x - stall.x) < .5;
    if (b.x < office.x || b.x > stall.x + .5 || Math.abs(b.z - rest.y) > rest.w / 2 ||
        !(dx > Math.abs(dz) || (atTurn && dz > Math.abs(dx) && b.z < stall.z))) return null;
    const inside = b.x >= rest.x;
    // Aim through the last doorway until we cross it. Inside, name the
    // actual door, not the patch of floor that disappears underfoot.
    const x = inside ? stall.x : rest.x + .6, z = inside ? stall.z : rest.y;
    if (!body.walkable(b.x, b.z, x, z)) return null;
    const { bearing } = compass(b, inside ? stall.wx : x, inside ? stall.wz : z);
    const side = Math.abs(bearing) <= Math.PI / 6 ? 'ahead' : Math.abs(bearing) >= 3 * Math.PI / 4
      ? 'behind you' : bearing < 0 ? 'on your left' : 'on your right';
    return (inside ? stall.name : 'Restrooms') + ' ' + side;
  };
  return directions;
}

// Desktop uses one line. A headset can break at this same boundary without
// separating "Behind you" from the name of the door.
export const DISPATCH_BREAK = '   ·   ';

// A first lesson comes from the mix, never from a patrol's position.
// Only a confirmed charge can get a turn when the picture is drawn.
const FIRST_WARNING = {
  listener: { text: 'The Listener is near' + DISPATCH_BREAK + 'Stop. Let it pass.', hunter: true, stop: true },
  statue: { text: 'Light stops the Statue' + DISPATCH_BREAK + 'Hold your beam on it', hunter: true },
};
// A moving guard gets "Stop" before the stick centres. Don't treat
// this as a stationary wait for switch prompts or cover routing.
// A raised tablet can also take over the bearing for an escape.
export function signRoute(route, warning, panel, coverWait, escaping) {
  return escaping || coverWait || warning?.stop || warning?.holdStill || panel?.escape ? null : route;
}
// The tablet button is on the hand opposite the flashlight.
export const FLASHLIGHT = { X: 'Right trigger', A: 'Left trigger', Tab: 'F' };

// The warning itself lasts as long as the guard's danger signal. A
// countdown would imply we know what the patrol will do next. Use the
// same advice even when the device, rather than the game, is muted.
const danger = (action, heading = 'Danger') => ({ heading, action, line: heading + ' · ' + action });
const STAY_HIDDEN = danger('Stay hidden');
const HOLD_STILL = danger('Hold still');
const SPOTTED = danger('Get out', 'Spotted');
export const GETTING_OUT = 'Getting out';
const SPOTTED_LEAVING = danger(GETTING_OUT, SPOTTED.heading);
// The raised tablet hides the keyboard prompt. In VR the grip stays visible.
const SPOTTED_KEYS = danger('E to get out', SPOTTED.heading);
export const DAWN_GOAL = 'Survive until 6 AM';
const dawnClock = session => session.clock + ' · ' + DAWN_GOAL;
const DAWN_SUFFIX = ' AM · ' + DAWN_GOAL;
const compactDawn = heading => heading.replace(DAWN_SUFFIX, ' / 6 AM');
const NO_ALARMS = 'No active alarms';
const REPAIR = 'Repair: ';

// Only jobs that have actually sounded are in night.jobs. Keep the
// tablet's oldest outstanding repair, even if a newer one just rang.
export function coverGoal(session) {
  const { night, cfg } = session;
  if (night.done || cfg.exit || !cfg.jobs.count) return '';
  const outstanding = night.jobs.find(j => j.fixedAt < 0);
  if (outstanding) return REPAIR + faultLocation(session, outstanding.code);
  const done = night.result.jobsFixed === cfg.jobs.count;
  return done ? dawnClock(session) : session.clock + ' · ' + NO_ALARMS;
}

// Only the wait for dawn belongs beside a warning. The tablet still
// gets the original warning, and a spotted guard needs to get out now.
export function coverHeading(warning, goal) {
  if (warning === STAY_HIDDEN.line && goal?.endsWith(DAWN_SUFFIX))
    return warning + ' · ' + compactDawn(goal);
  return warning || goal;
}

// A patrol calls for waiting even when the dawn clock shares its line.
const WAIT_WITH_CLOCK = STAY_HIDDEN.line + ' · ';
export const waitingInCover = heading => heading === STAY_HIDDEN.line || heading.startsWith(WAIT_WITH_CLOCK);

// Keep the facts (a discovery, the clock or a fault), not instructions
// to wait or press again after the guard has committed to leaving.
export function exitHeading(heading) {
  if (heading === SPOTTED.line) return SPOTTED.heading;
  if (heading === STAY_HIDDEN.line) return '';
  return heading.startsWith(WAIT_WITH_CLOCK) ? heading.slice(WAIT_WITH_CLOCK.length) : heading;
}

// A patrol at an idle exit can leave only the warning and, near
// dawn, the clock. Pause and the desktop colour still need its status.
export function coverStatus(prompt) {
  if (!prompt || (!prompt.includes(DISPATCH_BREAK) && !waitingInCover(prompt))) return null;
  const [heading, exit = ''] = prompt.split(DISPATCH_BREAK);
  const found = heading === SPOTTED.line || heading === SPOTTED.heading;
  const danger = found || waitingInCover(heading);
  const compact = found ? SPOTTED.heading : danger ? heading.replace(STAY_HIDDEN.line, 'Wait')
    : heading.endsWith(' · ' + NO_ALARMS) ? 'No alarms'
    : heading.startsWith(REPAIR) ? heading.slice(REPAIR.length)
    : compactDawn(heading);
  return { heading, exit, danger, compact };
}

// The route starts at the spot's walkable exit and follows the current
// gaze. Only attach it to the matching repair, never a warning or clock.
function routedFault(status, route) {
  if (!status?.exit || !status.heading.startsWith(REPAIR) || !route?.turn || !route.next) return null;
  const fault = route.code === 'J7' && status.compact.startsWith(CASE_TASK.key + ' in ')
    ? CASE_TASK.key : FAULT[route.code];
  return fault && status.compact.startsWith(fault + ' in ') ? fault : null;
}

// Keep the original compact label for sills that only fit one line.
export function coverDeparture(status, route, faded = false) {
  const fault = routedFault(status, route);
  if (!fault) return null;
  // A missed grip or an unfinished push needs its own feedback. On
  // green keep the turn in place while the exit changes to “Getting out”.
  if (status.exit !== GETTING_OUT && !status.exit.startsWith('Exit: ')) return null;
  const turn = route.turn + ': ' + route.next;
  // Report the change in the warning, not an all-clear. Keep the turn
  // and the control on the same lines as the repair that follows it.
  if (faded && status.exit !== GETTING_OUT)
    return { ...status, heading: 'Warning faded', compact: 'Warning faded', turn };
  const heading = status.compact === fault + ' in ' + route.next ? fault : status.compact;
  return { ...status, heading, turn };
}

function pausedDanger({ heading, action }) {
  return { objective: heading, action, desktop: action };
}

// The same sound can call for a different button on desktop. A handoff
// needs both readings, without replaying the sound or starting a new hint.
function controlCue(heading, key, action) {
  return {
    hunter: true,
    get text() { return heading + DISPATCH_BREAK + action(key()); },
    get desktopAction() { return action('Tab'); },
  };
}

// Start with what actually made it into the last picture. Never promote
// a suppressed notice or a remembered sound to a new warning on pause.
export function pausedWarning(view, warning, tabletWarning, body) {
  const inCover = view.hidden === 1 && coverStatus(view.prompt);
  const tabletLine = view.tablet && view.tabletWords?.warning;
  if (body?.exitQueued) return inCover?.heading === SPOTTED.heading || tabletLine === SPOTTED_LEAVING.line
    ? pausedDanger(SPOTTED_LEAVING) : null;
  if (inCover?.heading === SPOTTED.line || tabletLine === SPOTTED.line || tabletLine === SPOTTED_KEYS.line)
    return { objective: SPOTTED.heading, exit: true };
  if (tabletLine) {
    const action = tabletLine;
    if (action === STAY_HIDDEN.line) return pausedDanger(STAY_HIDDEN);
    if (action === HOLD_STILL.line) return pausedDanger(HOLD_STILL);
    const objective = view.tabletWords?.escapeHeading ?? view.tabletWords?.guide?.alert ?? '';
    return { objective, action, desktop: tabletWarning.read(body, 'Tab', view.route) ?? action };
  }
  // In cover the warning shares the exit prompt, not the pursuit
  // overlay. Don't send the guard back to an alarm on pause.
  if (inCover?.danger) return pausedDanger(STAY_HIDDEN);
  // At the last step the grip owns the line, not the chase or the
  // Workshop alarm. Carry the actual hand, direction or retry onto pause.
  if (!view.tablet && !view.said && view.prompt && body?.phase === 'free' && atCurtains(body)) {
    return { objective: HALL_COVER, action: view.prompt.replace(' (' + HALL_COVER + ')', ''), desktop: 'E: hide in here' };
  }
  if (view.tablet || !view.hunterCue || !view.said) return null;
  const [heading, move] = view.said.split(DISPATCH_BREAK);
  const action = move ?? heading;
  return { objective: move ? heading : '', action, desktop: warning?.desktopAction ?? action };
}

// At the dead end a sprint west can take you straight into the Listener.
// Step away from the north wall instead. Describe this in the direction
// the player is looking, not where they were facing at the clang.
function clearSpill(b, noise) {
  const stop = noise.z + 1.45;
  if (b.z >= stop) return HOLD_STILL;
  const cos = Math.cos(b.yaw);
  const step = Math.abs(cos) > .7 ? (cos > 0 ? 'back' : 'forward') : Math.sin(b.yaw) > 0 ? 'left' : 'right';
  return { ...compass(b, b.x, stop), next: 'Away from drip',
    heading: 'The Listener heard you', action: 'Sneak ' + step + ', then stop' };
}

function riserLeg(b, h) {
  if (b.x < h.ex - .8 || Math.abs(b.z - h.ez) > 1.4) return null;
  const aim = compass(b, h.ex, Math.abs(h.ex - b.x) < 1 ? h.z : h.ez);
  const goal = { ...aim, next: 'Riser cupboard' };
  if (aim.turn === 'Ahead') return { ...goal, heading: 'Riser cupboard ahead',
    control: k => k === 'Tab' ? 'Hold Z to sneak' : 'Half tilt to sneak' };
  return { ...goal, heading: turnText(aim.turn), action: 'Sneak to the Riser cupboard' };
}

function escapeNotice(leg, key) {
  const notice = leg.control ? controlCue(leg.heading, key, leg.control)
    : { text: (leg.after ? [leg.action, leg.after] : [leg.heading, leg.action]).join(DISPATCH_BREAK), hunter: true };
  if (leg.carpet) notice.carpet = true;
  if (leg === HOLD_STILL) notice.holdStill = true;
  return notice;
}

function trolleyLeg(b, cover) {
  const remaining = cover.ex - b.x;
  if (remaining < 0 || Math.abs(b.z - cover.ez) > 1.4) return null;
  const forward = -Math.sin(b.yaw);
  const goal = { cover: cover.code, next: 'Striped trolley' };
  if (remaining <= 3) {
    return { ...goal, heading: 'Sneak up to the trolley',
      control: k => k === 'Tab' ? 'Release Shift and hold Z' : 'Center stick, then half tilt' };
  }
  const heading = 'The Listener heard you';
  // The view has room for a preview of the next move. The tablet's
  // one warning line must name the action to take *now*.
  if (forward > .7) return { ...goal, heading, action: 'Run to the striped trolley', after: 'Sneak the last few steps' };
  const action = forward < -.7 ? 'Turn back for the trolley'
    : Math.cos(b.yaw) > 0 ? 'Run right to the trolley' : 'Run left to the trolley';
  return { ...goal, heading, action };
}

function dockLeg(b, cover) {
  const action = cover.code === 'H1' ? 'Loose crate by Storage'
    : Math.abs(b.x - cover.ex) < 1.7 ? 'Hide between the wheels' : 'Sprint to the van';
  return { cover: cover.code, next: SHORT_COVER[cover.code], heading: 'The Listener heard you', action };
}

function warningMix(sounds, statueChasing = false, roomHunt = false) {
  const music = sounds.find(s => s.what === 'music');
  const tracks = music?.near ?? [];
  const hunted = sounds.some(s => s.what === 'heartbeat' && s.hunted);
  const stings = sounds.filter(s => s.what === 'sting');
  const sting = stings[0]?.who, track = tracks[0]?.who;
  // Another hunt can keep the heartbeat racing after this charge ends,
  // even while the Statue's music is the only theme still playing.
  if (hunted && statueChasing && !sting && sounds.some(s => s.what === 'hunt ends' && s.who === 'statue'))
    return { track, sting, hunted, mixed: true };
  // A Statue charge can precede its music. The Listener's theme
  // doesn't make the beam unsafe; the Lamplighter's does. Only a
  // single sting starts this advice, not music or a racing heart.
  if (hunted && tracks.every(t => t.who === 'listener' || t.who === 'statue') &&
      (stings.length === 1 ? sting === 'statue' : !stings.length && statueChasing))
    return { track: 'statue', sting, hunted, mixed: false };
  if (hunted && tracks.length === 2 && tracks.some(t => t.who === 'statue')) {
    // Room lights can hold the Statue while exposing the guard to the
    // Lamplighter. Don't let the Statue's theme bury a distinct chase.
    if (roomHunt && tracks.some(t => t.who === 'lamp') &&
        (!stings.length || (stings.length === 1 && sting === 'lamp')))
      return { track: 'lamp', sting, hunted, mixed: false };
  }
  const mixed = tracks.length > 1 || stings.length > 1 || (sting && track && sting !== track);
  const quiet = music?.near?.length === 0 && !hunted && !stings.length;
  return { track, sting, hunted, mixed, quiet };
}

// The Statue can keep the heart racing long after the aiming lesson
// expires. Only its own confirmed hunt can explain that pulse while a
// Listener passes. A second hunt can start out of range of its sting.
function makeHuntMix() {
  const hunts = new Set();
  return (sounds, statueChasing, roomHunt) => {
    const mix = warningMix(sounds, statueChasing, roomHunt);
    if (!mix.hunted) hunts.clear();
    else for (const s of sounds) {
      if (s.what === 'hunt starts') hunts.add(s.who);
      if (s.what === 'hunt ends') hunts.delete(s.who);
    }
    if (!mix.sting && hunts.size === 1 && hunts.has('statue')) {
      const themes = sounds.find(s => s.what === 'music')?.near ?? [];
      if (themes.every(t => t.who === 'statue' || t.who === 'listener')) {
        mix.statueOnly = true;
        mix.listenerNear = themes.some(t => t.who === 'listener');
      }
    }
    return mix;
  };
}

// A search can end before the music does. Use only the guard's mix,
// never a creature's mode, path or position. A hidden guard has a
// heartbeat even in an empty room. Only a hunted pulse counts here.
function waitFromMix({ track, sting, hunted }) {
  return track || sting || hunted ? STAY_HIDDEN.line : '';
}
export const coverWait = (sounds, found = false) => found ? SPOTTED.line : waitFromMix(warningMix(sounds));

// Crossing the edge of the runner doesn't mean the guard has finished
// turning. A sidestep while looking straight into the hall still needs
// a left turn. Only a look back gives up the escape bearing.
const atArch = (arch, b) => arch && Math.abs(b.x - arch.x) <= arch.w / 2 &&
  b.z >= HALL_RUNNER.north && b.z < arch.y + 1.5 && Math.cos(b.yaw) > .5;
const sprint = key => key === 'Tab' ? 'Hold Shift to run' : 'Run: click tilted left stick';
const LAMP_ESCAPE = 'The Lamplighter found you';
const atCurtains = b => b.focus?.kind === 'hide' && b.focus.open && b.focus.o?.code === 'H15';
export const passingCarpetProp = b => (b.holding ?? -1) < 0 && (b.focus?.kind === 'switch' || b.offer >= 0);
const atSwitch = b => (b.holding ?? -1) < 0 && b.focus?.kind === 'switch';
export const atTicketBell = b => b.focus?.kind === 'lure' && b.focus.o?.code === 'N27';
const byButton = b => atSwitch(b) || ((b.holding ?? -1) < 0 && atTicketBell(b));
// A sealed crate can point back through the pursuit. A dark doorway
// can suggest giving away the next room. Neither is an exit grip.
const passingEscapeMarker = b => b.pace === 'run' && (b.holding ?? -1) < 0 && !b.loadMoving &&
  ((b.focus?.kind === 'hide' && b.focus.open === false) ||
   (b.focus?.kind === 'switch' && b.focus.canLight === true));
// Check again at picture time. A switch may have come into reach since
// the sound tick. A grip, a repair or a held prop still gets the line.
export const passingWarning = (b, warning) =>
  (warning.flee && passingEscapeMarker(b)) ||
  (warning.carpet && b.pace !== 'still' && passingCarpetProp(b)) ||
  ((warning.retreat || warning.holdStill) && byButton(b));

function carpetLeg(arch, b) {
  const { west, east, north, south } = HALL_RUNNER;
  const sin = Math.sin(b.yaw), cos = Math.cos(b.yaw);
  if (b.z < north || b.z > arch.y + 1.5 || b.x > arch.x + arch.w / 2 || b.x < west ||
      (b.z >= arch.y && b.x < arch.x - arch.w / 2) || cos < -.5) return null;
  const middle = (north + south) / 2;
  const along = b.x <= east || (b.z <= south && (sin > .8 || b.z <= middle));
  if (along && sin < -.5) return null;
  const entry = b.z >= arch.y ? arch.x - arch.w / 2 + .55 : east;
  const aim = compass(b, along ? west : entry, middle);
  const goal = { ...aim, carpet: true, next: along ? HALL_COVER : 'Red carpet' };
  if (along) return { ...goal, heading: 'Follow the red carpet',
    action: sin < .5 ? 'Turn left to the red curtains' : 'Hide behind the red curtains' };
  // Give the run control before the click, not during a latched sprint.
  // While still on the Lobby side, a hard left would run into the wall.
  const outside = b.z >= arch.y;
  if (b.pace !== 'run') return { ...goal, control: sprint,
    heading: outside ? 'Listener! Left past the arch' : turnText(aim.turn) + ': red carpet' };
  return { ...goal, heading: 'The Listener heard you',
    action: outside ? 'Through the arch, then left' : turnText(aim.turn) + ': red carpet' };
}

// The tablet echoes the guard's audio, not the camera's room or the
// location of a hunter. A chase sting can precede the music. Remember
// who made it only while the heartbeat agrees and the mix stays clear.
export function makeTabletWarning(escapeLeg, toCover, controls = () => null, escapeHint) {
  const readMix = makeHuntMix();
  let passingListener = false;
  let hunted = false, pursuit = null, cue = null, wait = '', heldRoom = null, fleeing = false;
  function hear(sounds, coverCue, roomHunt = false) {
    const mix = readMix(sounds, pursuit === 'statue', roomHunt);
    passingListener = mix.listenerNear;
    const { track, sting, mixed } = mix;
    const spotted = wait === SPOTTED.line;
    // A racing heart tells us to clear the view even if two themes
    // overlap. It doesn't identify a hunter or enable a switch reach.
    hunted = mix.hunted;
    wait = coverCue ?? waitFromMix(mix);
    // Its search can keep the heart racing long after the Lamplighter's
    // theme has faded. Give back the turn before the next doorway.
    if (!hunted || mixed || (track && track !== pursuit) || (fleeing && !track) ||
        sounds.some(s => s.what === 'hunt ends' && s.who === pursuit)) pursuit = null;
    if (sting || pursuit !== 'statue' || (heldRoom && sounds.some(s =>
      (s.what === 'fault starts' && s.job === 'J1') ||
      (s.room === heldRoom && ['light off', 'breaker pops', 'light put out'].includes(s.what))))) heldRoom = null;
    cue = null;
    if (!mixed && sting && hunted) pursuit = sting;
    // Only a fresh sting can start the run in the open. Leaving cover
    // still requires a discovery during that stay, not a nearby patrol.
    fleeing = pursuit === 'lamp' && !sounds.some(s => s.what === 'in hiding') &&
      (sounds.some(s => s.what === 'out of hiding') ? spotted : sting ? roomHunt : fleeing);
    if (mixed) return;
    if (hunted && !pursuit && !sting) return;
    // True quiet can release the guard after a search. A confused or
    // overlapping mix above cannot: it deliberately leaves cue null.
    cue = sting ?? track ?? pursuit ?? 'quiet';
    if (cue === 'listener' && (sting || pursuit)) cue = 'heard';
  }
  function flee(b, key) {
    if (b.crouch) return key === 'Tab' ? 'C: stand up to run'
      : controls()?.stickCrouch ? 'Stand: click right stick' : 'Stand up to run';
    // A click during the push can latch the sprint before the feet move.
    if (b.pace !== 'run' && !controls()?.sprintHeld) return sprint(key);
    if (b.torch) return FLASHLIGHT[key] + ': beam off';
    return escapeHint?.(b) ?? 'Run around a corner';
  }
  function onFoot(b, key) {
    if (!fleeing || b.phase !== 'free' || b.tablet || b.holding >= 0 || b.loadMoving) return null;
    if (b.prompt && !passingEscapeMarker(b)) return null;
    const notice = controlCue(LAMP_ESCAPE, key, k => flee(b, k));
    notice.flee = true;
    return notice;
  }
  // The player can change lights, pace or input devices between sound
  // updates. Only the Lamplighter can see a lit tablet inside cover.
  function ordinary(b, key) {
    if (!b.tablet) return null;
    if (cue === 'lamp' && (b.phase === 'free' || b.phase === 'hidden')) {
      if (!b.torch) return 'Tablet glow · ' + key + ' to close';
      return FLASHLIGHT[key] + ': beam off · ' + key + ': close';
    }
    if (b.phase !== 'free') return null;
    if (cue === 'statue') return 'Statue: use beam or switch';
    if (cue === 'heard') {
      // A stick click latches the sprint until neutral. On a keyboard
      // Shift still wins if the player just adds Z to a sprint.
      if (b.pace === 'sneak') return 'Listener: keep sneaking';
      if (key !== 'Tab') return b.pace === 'still' ? 'Listener: half tilt back' : 'Listener: center stick';
      return b.pace === 'run' ? 'Listener: release Shift' : 'Listener: hold Z + S';
    }
    return null;
  }
  function stopForListener(b) {
    return { warning: b.pace === 'still' ? HOLD_STILL.line : 'Listener: stop', escape: { heading: HOLD_STILL.heading } };
  }
  function panel(b, key, route) {
    // Remember the guard's own successful switch, not where a hunter
    // goes next. Don't order the beam back on just for leaving that room.
    // The hold lasts until the next rules tick. A sprint can cross an
    // arch in that interval; the new room did not stop the Statue.
    if (pursuit === 'statue' && b.phase === 'free' && b.statueHold === 'room' && route?.room) heldRoom ??= route.room;
    if (!b.tablet) return { warning: null };
    // The desktop prompt is hidden by the tablet. Confirm the exit on
    // the feed as well, without pointing back through the search.
    if (b.exitQueued) return { warning: wait === SPOTTED.line ? SPOTTED_LEAVING.line : GETTING_OUT, escape: {} };
    // Behind cover, a repair arrow can point straight back into the
    // search. Keep the log but withhold the bearing, even in haze.
    // Light advice is preventive. Once found, going dark won't undo it.
    if (b.phase === 'hidden' && wait) {
      if (wait === SPOTTED.line) return { warning: key === 'Tab' ? SPOTTED_KEYS.line : SPOTTED.line,
        escape: { heading: SPOTTED.heading, coverAction: 'exit' } };
      const light = ordinary(b, key);
      return light ? { warning: light, escape: { heading: STAY_HIDDEN.action, coverAction: 'light' } }
        : { warning: wait, escape: { heading: STAY_HIDDEN.heading, coverAction: 'wait' } };
    }
    if (b.phase === 'exiting' && wait === SPOTTED.line && pursuit !== 'lamp')
      return { warning: 'Leaving cover', escape: { heading: SPOTTED.heading } };
    if ((b.phase === 'exiting' && wait === SPOTTED.line) || (b.phase === 'free' && fleeing))
      return { warning: flee(b, key), escape: { heading: LAMP_ESCAPE } };
    // Suppress the bearing, not the pursuit. Losing the room hold must
    // immediately give the beam or switch advice back.
    if (b.phase === 'free' && passingListener && b.statueHold === 'room') return stopForListener(b);
    if (b.phase === 'free' && pursuit === 'statue') {
      // The rules confirm a stop, not the torch button, the room the
      // camera is in or the switch state. Only a charge gets this cue.
      // Crossing behind the urn can break sight of a lit Statue. Drop
      // the confirmation without telling the guard to relight the beam.
      if (heldRoom && route?.room && !route.light && !b.statueHold)
        return { warning: route.room === heldRoom ? 'Check the Statue' : ordinary(b, key) };
      const light = b.statueHold === 'room' ? { warning: 'Room lights hold it', statueHold: 'room' }
        : b.statueHold === 'beam' && b.torch ? { warning: 'Beam holds the Statue', statueHold: 'beam' }
        : { warning: b.torch ? 'Statue: aim again' : FLASHLIGHT[key] + ': beam on' };
      if (!route?.light) return light;
      // The switch already owns E, with the tablet up or down. Retire
      // the arrow instead of sending the player around to face the wall.
      const heading = switchName(route.room);
      if (key === 'Tab' && atSwitch(b) && b.focus.o?.room === route.room)
        return { ...light, escape: { heading, control: 'E: ' + lightRoom(route.room) } };
      const notice = route.light === 'face' ? { warning: key + ': close · Face switch' } : light;
      return { ...notice, escape: { heading, next: route.next, turn: route.turn, bearing: route.bearing } };
    }
    if (b.phase === 'free' && cue && escapeLeg) {
      const leg = escapeLeg(b, cue);
      // A look back or an expired escape is not a new instruction to
      // back into the Listener. Only other hunts use the usual retreat.
      if (leg !== undefined) {
        const aim = leg?.cover ? toCover(b, leg.cover) : leg;
        // The chase is still on. With no safe turn to show, leave the
        // repair log in place but don't point back across the pursuit.
        if (!aim) return cue === 'heard' ? { warning: null, escape: {} } : { warning: null };
        if (leg === HOLD_STILL) return { warning: leg.line, escape: { heading: leg.heading } };
        if (leg.coverAction === 'enter') return { warning: leg.control(key),
          escape: { heading: leg.heading, coverAction: leg.coverAction } };
        return { warning: leg.control?.(key) ?? leg.action,
          escape: { heading: leg.heading, next: leg.next, turn: aim.turn, bearing: aim.bearing } };
      }
    }
    // Do not pair a stop instruction with an arrow to keep walking.
    if (b.phase === 'free' && cue === 'listener') return stopForListener(b);
    return { warning: ordinary(b, key) };
  }
  // The switch may still be in reach after the chase ends. Confirm only
  // a stop credited by the rules in this room. Between rules ticks a
  // step behind a pier can already hide the figure in this picture.
  function holdsStatue(b, route, statue, clearLine) {
    return pursuit === 'statue' && b.phase === 'free' && b.statueHold === 'room' &&
      heldRoom !== null && heldRoom === route?.room && statue?.id === 'statue' &&
      statue.awake && statue.mode === 'chase' && statue.lit && clearLine(b.x, b.z, statue.x, statue.z);
  }
  // The four-second lesson can expire while the beam holds a pursuit.
  // Music alone never starts a detour, even if the guard is in the Lobby.
  return { hear, panel, onFoot, holdsStatue, read: (b, key, route) => panel(b, key, route).warning,
    get escaping() { return fleeing || wait === SPOTTED.line; },
    clearAim: b => b.phase === 'free' && hunted,
    get statueChasing() { return pursuit === 'statue'; },
    // Don't send the guard to a second switch while the first one holds.
    get needsStatueLight() { return pursuit === 'statue' && !heldRoom; } };
}

export function makeFirstWarning(arch, trolley, riser, backToBox, tabletKey) {
  const shown = new Set();
  const readMix = makeHuntMix();
  let roomWait = false;
  let current = '', until = -1, waited = false, runner = false, escape = null, lastSound = -1;
  let dock = null, quietAfter = -1, stride = null, statueChasing = false;
  let silentFor = 0, freshPass = false;
  // A Listener charges the noise, not the place where the guard stops.
  // Measure from the last walk/run step, never from the hunter. Pacing
  // on the spot, or centring the stick without moving, isn't a retreat.
  const clearOfStep = b => stride && (b.pace === 'sneak' || b.pace === 'still') &&
    Math.hypot(b.x - stride.x, b.z - stride.z) >= 1.5 && !backToBox?.(b);
  // Undefined is an ordinary pursuit. Null is a known escape that
  // should stay quiet, not fall back to advice to reverse course.
  function escapeLeg(b, cue = 'heard') {
    if (cue === 'quiet' && waited && lastSound < quietAfter && b.pace === 'still') return HOLD_STILL;
    // The hunt can turn into a search while the music is still playing.
    // Keep the tablet off the repair route until it goes quiet.
    if (cue === 'quiet' && current === 'riser') return riserLeg(b, riser);
    if (current === 'heard' && escape?.thing === 'N14' && (cue === 'heard' || cue === 'listener'))
      return clearSpill(b, escape);
    if (current === 'heard' && (cue === 'heard' || cue === 'listener') && clearOfStep(b)) return HOLD_STILL;
    if (cue !== 'heard') return undefined;
    if (!dock && !runner && escape?.code !== 'H9') return undefined;
    if (current !== 'heard') return null;
    if (runner && b.tablet && atCurtains(b))
      return { heading: HALL_COVER, coverAction: 'enter',
        control: k => k === 'Tab' ? 'Tab: close · E: hide'
          : k + ': close · ' + (b.holding >= 0 ? 'Trigger' : 'Grip') + ' and slide' };
    if (lastSound >= until) return null;
    if (dock || escape?.code === 'H9') {
      if (b.prompt) return null;
      return dock ? dockLeg(b, dock) : trolleyLeg(b, escape);
    }
    return carpetLeg(arch, b);
  }
  function escapeOnFoot(b, key) {
    const leg = escapeLeg(b);
    if (leg === undefined) return undefined;
    if (!leg || (b.prompt && !(leg.carpet && b.pace !== 'still' && passingCarpetProp(b)))) return null;
    return escapeNotice(leg, key);
  }
  function listen(sounds, b, now, headset, dockCover = null, inLane = true, repair = null, statueHold = b.statueHold) {
    const consecutive = now === lastSound + RULES_DT;
    lastSound = now;
    const { track, sting, hunted, mixed, quiet, statueOnly, listenerNear } = readMix(sounds, statueChasing && current === 'statue');
    // A chase can end long before the repair. Count actual quiet music
    // ticks, not elapsed time. Require the Listener alone on two beats
    // after the gap so a flicker at the edge of earshot can't replay Stop.
    const solo = consecutive && track === 'listener' && !mixed && !hunted && !sting;
    const returning = solo && freshPass;
    freshPass = solo && (freshPass || silentFor >= 1.5);
    silentFor = quiet ? (consecutive ? silentFor : 0) + RULES_DT : 0;
    statueChasing = hunted && !mixed && (sting ? sting === 'statue' : statueChasing && track === 'statue');
    if (mixed || sting || !hunted) runner = false;
    // Only start a dock escape in the bottle lane. The H1 entrance is
    // beyond the jack, outside the lane but still in the Loading dock.
    const toCrate = dock?.code === 'H1' && current === 'heard' && hunted && !mixed && !sting;
    dock = inLane || toCrate ? dockCover : null;
    const key = tabletKey ?? (() => headset ? 'X' : 'Tab');
    // The room holds the Statue without aiming. Wait out the other
    // theme, then restore the turn once, even if the Statue is audible.
    // Don't consume or restart the aiming lesson, or cover a hand action.
    const pinned = statueOnly && statueHold === 'room' && b.phase === 'free' && !b.loadMoving && !(b.holding >= 0) &&
      !(b.steps < b.saidUntil) && (!b.prompt || (b.pace === 'still' && byButton(b)));
    const resume = roomWait && pinned && !listenerNear && b.pace === 'still';
    roomWait = pinned && listenerNear;
    if (roomWait) {
      if (b.tablet) return null;
      return b.pace === 'still' ? escapeNotice(HOLD_STILL, key) : FIRST_WARNING.listener;
    }
    if (resume && !b.tablet) return { resume: true };
    // Don't give contradictory advice when the music overlaps, interrupt
    // the player's hands, or tell a hiding guard to go back outside.
    // A switch can already be in reach on the single tick of the sting.
    // Keep the escape alive past it and the drinks trolley, but yield to
    // a held prop or to the actual tree grip once the tablet is down.
    const carpet = (runner && current === 'heard') || (sting === 'listener' && atArch(arch, b));
    const passing = carpet && (passingCarpetProp(b) || atCurtains(b));
    // A sting is one tick long. Keep its original four-second window
    // while the tablet is up, but never play it again on a later lift.
    const chase = sting === 'listener' || (current === 'heard' && hunted && !sting && (!track || track === 'listener'));
    const spill = escape?.thing === 'N14' && !sting && (!track || track === 'listener') &&
      (current === 'heard' || (current === 'riser' && !track && !hunted));
    // Sound reads the previous stride. Allow one tick for a final step
    // or a gap in the Listener mix without flashing a turn. A hunt or
    // different hunter still takes over immediately. At a switch or
    // bell, keep the first quiet tick so the turn can return on release.
    const settling = waited && now < quietAfter;
    const listening = (b.pace === 'still' || settling) && !hunted && !sting &&
      (track === 'listener' || (!track && waited));
    const still = listening && (track === 'listener' || settling);
    const warnAtButton = byButton(b) && (listening || (chase && !dock && !carpet && !spill && !escape));
    if (b.phase !== 'free' || (b.tablet && !chase && !spill && !still && !statueChasing) || (b.prompt && !passing && !warnAtButton) || b.steps < b.saidUntil ||
        mixed) {
      current = ''; waited = false;
      return null;
    }
    // The same wait survives a lift or drop of the tablet. Only a real
    // Listener cue while stopped can extend it, never the grace tick.
    if (still && !spill) {
      freshPass = false;
      if (track && b.pace === 'still') quietAfter = now + 2 * RULES_DT;
      if (current !== 'listener') current = '';
      waited = true;
      return b.tablet ? null : escapeNotice(HOLD_STILL, key);
    }
    // A guard who cuts both lights and stops can spend the entire turn
    // reading the Lamplighter lesson. Restore the direction once, when
    // the lesson ends or the sound goes quiet, never during a pursuit.
    const darkStop = current === 'lamp' && !b.torch && !b.tablet && b.pace === 'still' && !hunted;
    if (!track && !hunted && !sting) {
      const resume = (waited && b.pace === 'still') || (darkStop && now <= until);
      // Only offer the retreat once the warning mix has actually gone
      // quiet. A closed cupboard, a new hunt or a hand prompt cancels it.
      if (current === 'heard' && escape?.thing === 'N14' && riser && resume) {
        current = 'riser'; until = now + 10;
      }
      if (current === 'riser' && now < until) {
        const leg = escapeLeg(b, 'quiet');
        if (leg) return b.tablet ? null : escapeNotice(leg, key);
      }
      current = ''; waited = false;
      return resume && !b.tablet ? { resume: true } : null;
    }
    // A sting can precede the music if a sprint carries a long way.
    // Once it heard you, don't keep advising you to stand on that spot.
    let who = sting ?? track;
    if (sting === 'listener' || (current === 'heard' && (!who || who === 'listener'))) who = 'heard';
    else if (hunted && !sting && (who === 'listener' || who !== current)) who = '';
    // Interrupt a repair route once per approach. A fresh pursuit
    // always takes precedence, even if the guard just saw Stop.
    const noise = sting === 'listener' && sounds.find(s => s.what === 'knocked');
    const crash = noise?.thing === 'N13' ? trolley : noise?.thing === 'N14' ? noise : null;
    const newChase = sting === 'listener' || sting === 'statue';
    if (who !== current || newChase) {
      current = ''; waited = false;
      const listener = who === 'listener' || who === 'heard';
      const lesson = listener && repair ? 'listener:' + repair : who;
      const repeatStop = repair && who === 'listener' && returning;
      if (!who || (shown.has(lesson) && !newChase && !repeatStop)) return null;
      // A chase teaches the same lesson. Finishing a repair and heading
      // for cover must not replay it just because the route code cleared.
      if (listener) {
        shown.add('listener');
        freshPass = false;
      }
      escape = crash;
      // Only suggest the left turn when actually facing into the Great
      // Hall from the Lobby. Don't send a returning guard the wrong way.
      runner = who === 'heard' && atArch(arch, b);
      stride = null;
      shown.add(lesson); current = who; until = now + 4;
    }
    if (current === 'heard' && !runner && !dock && !escape) {
      const step = sounds.find(s => s.what === 'steps' && (s.pace === 'walk' || s.pace === 'run'));
      if (step) stride = now < until ? step : null;
    }
    if ((!b.tablet || escape?.thing === 'N14') && (current === 'listener' || current === 'heard'))
      waited = b.pace === 'still';
    if (!current || b.tablet) return null;
    // The last leg at the drip is a wait, not a timed turn. Only show
    // it after the player has actually cleared the spill.
    if (current === 'heard' && ((spill && clearSpill(b, escape) === HOLD_STILL) || clearOfStep(b)))
      return escapeNotice(HOLD_STILL, key);
    if (current === 'statue' && statueChasing) {
      // Switching the beam on doesn't mean it's on target. Don't send
      // the guard toward the next door while the Statue is charging.
      if (now >= until && (statueHold === 'room' || (b.torch && statueHold === 'beam'))) {
        current = '';
        return { resume: true };
      }
      const action = k => {
        if (b.statueHold === 'room') return 'Room lights hold it';
        if (!b.torch) return FLASHLIGHT[k] + ': beam on';
        return b.statueHold === 'beam' ? 'Beam holds it. Sneak past.' : 'Aim at its chest';
      };
      const cue = controlCue('Light stops the Statue', key, action);
      cue.statueHeading = heading => controlCue(heading, key, action);
      return cue;
    }
    if (now >= until) {
      if (current === 'lamp') {
        // Retire the lesson even if the guard ran right through it.
        // A much later stop isn't a request to repeat the route.
        current = '';
        return darkStop ? { resume: true } : null;
      }
      return waited ? { waiting: true } : null;
    }
    // After the bottle throw, backing up takes the guard straight
    // toward the Listener. Point to this night's open cover only on
    // the actual chase, not when the glass merely draws its attention.
    if (current === 'heard') {
      const notice = escapeOnFoot(b, key);
      if (notice !== undefined) return notice;
    }
    if (current === 'lamp') return controlCue('The Lamplighter tracks light', key,
      k => b.torch ? FLASHLIGHT[k] + ': beam off' : 'Tablet closed. Beam off.');
    if (current !== 'heard') return FIRST_WARNING[current];
    // The sound sets the deadline. Read the live body when the hint is
    // drawn: the guard can slow down or clear a display between sounds.
    const retreat = controlCue('The Listener heard you', key, k => {
      if (b.pace === 'sneak') {
        if (backToBox?.(b)) return 'Sneak to the sentry box';
        return stride ? 'Sneak back, then stop' : 'Keep sneaking to cover';
      }
      return k === 'Tab' ? 'Release Shift. Hold Z + S' : 'Center stick. Half tilt back';
    });
    retreat.retreat = true;
    return retreat;
  }
  // Share the original chase window. Opening the tablet, changing
  // cameras or pausing must never start a second four-second hint.
  listen.escape = escapeLeg;
  // The rules hear the sting before the body reads this step's stick.
  // Undefined leaves the ordinary warning alone. Null clears the turn
  // without inviting a repair direction during a glance back or a grip.
  listen.onFoot = (b, key) => {
    if (runner && current === 'heard' && lastSound < until && b.phase === 'free' && !b.tablet)
      return escapeOnFoot(b, key);
  };
  return listen;
}

// Keep a close hunter in view. Don't lose a running turn, the route
// around the armour or "Hold still" when the hunter is behind you.
// Check the head every frame so a glance back clears the view immediately.
export function clearForNotice(b, look, hunters, advice, tabletShown = false) {
  const carpet = advice?.carpet;
  // The slab takes several steps to fold away after closing the feed.
  // Only the running turn can come back early, never over an open feed.
  if (b.tablet || (tabletShown && !(carpet && b.pace === 'run'))) return false;
  if (carpet && (Math.cos(look) < -.5 || (b.x <= HALL_RUNNER.east && Math.sin(look) < -.5))) return false;
  const allowBehind = carpet || advice?.flee || advice?.light || advice?.cover === 'H11' || (advice?.holdStill && b.pace === 'still') ||
    (advice?.stop && b.statueHold === 'room') ||
    (advice?.route && b.pace === 'run');
  return !hunters.some(c => {
    if (!c.awake) return false;
    const dx = c.x - b.x, dz = c.z - b.z;
    if (dx * dx + dz * dz >= 36) return false;
    // A close, pinned Statue behind the guard mustn't eat the turn
    // back to the repair after the Listener goes quiet. Check each
    // hunter separately: that exception never applies to the patrol.
    const pinned = advice?.route && b.statueHold === 'room' && c.id === 'statue' && c.lit && c.mode === 'chase';
    return !(allowBehind || pinned) || dx * Math.sin(look) + dz * Math.cos(look) <= 0;
  });
}

// Look can change between sound ticks. Point at the figure in this
// picture, not its next path node or the controller's beam. Change only
// the heading: keep the live trigger, aim instruction and pause fallback.
export function noticeInView(b, look, hunters, advice, tabletShown, clearLine, flashRange) {
  if (!advice || !clearForNotice(b, look, hunters, advice, tabletShown)) return null;
  if (!advice.statueHeading || b.statueHold) return advice;
  const statue = hunters[0];
  if (!statue?.awake || statue.id !== 'statue' || statue.mode !== 'chase' || statue.lit) return advice;
  if (!clearLine(b.x, b.z, statue.x, statue.z)) return advice;
  // Leave enough room for a snap turn to finish without sending the
  // guard straight back the other way. Finish the turn before aiming.
  const { bearing, turn } = compass(b, statue.x, statue.z, look);
  if (Math.abs(bearing) > snapTolerance(0))
    return advice.statueHeading('Statue: turn ' + (turn === 'Behind you' ? 'around' : bearing < 0 ? 'left' : 'right'));
  // The beam travels straight through the arch, not along the chase path.
  return b.torch && Math.hypot(statue.x - b.x, statue.z - b.z) > flashRange
    ? advice.statueHeading('Statue out of range') : advice;
}

const DELAYED_ALARM = 'delayed-alarm';
const FOLLOWING = 'following';
const CONTROL_STOP = 'control-stop';
const LEAVING_TROLLEY = 'leaving-trolley';
const ringing = (job, now) => job?.fixedAt < 0 && now - job.brokeAt < 8;
// Passing a floor marker isn't a request to use it. In the Lobby even
// an empty coat rail can otherwise redirect a runner to the office.
function besideControl(b) {
  if (b.holding >= 0) return false;
  const f = b.focus;
  if (f?.kind === 'switch' || atTicketBell(b)) return true;
  if (b.crouch) return false;
  if (!f) return b.offer >= 0;
  if (f.kind !== 'hide' || f.engaged || (f.i >= 0 && b.entryQueued === f.i)) return false;
  return f.o?.code === 'H21' || (f.open && (f.o?.code === 'H8' || f.o?.code === 'H9'));
}
function passingOnRoute(b) {
  return b.pace && b.pace !== 'still' && besideControl(b);
}

// Notice transitions on simulation steps. Remember a missed alarm, not
// its words: the next door and turn must follow the guard's current pose.
export function makeRouteReminder() {
  let lastNight, room, code, reading, outside, until, closest, followUntil, darkSince;
  let lastJob, lastHide, waiting = false, alarmUntil = -1, walkingUntil = -1;
  return (b, night, route, resume = false, escaping = false) => {
    const free = b.phase === 'free' && !b.tablet && !escaping;
    const latest = night.jobs.at(-1);
    // Only queue an alarm if a hand prompt was already using the line
    // when it rang. Revisiting a locker can't replay an earlier alert.
    const reset = night !== lastNight || !free || !route.code;
    if (reset || latest?.fixedAt >= 0) {
      waiting = false;
      alarmUntil = -1;
    } else if (latest !== lastJob) {
      waiting = !!b.prompt && ringing(latest, night.t);
      alarmUntil = -1;
    }
    if (waiting && (!b.prompt || passingOnRoute(b)) && !b.loadMoving && !(b.steps < b.saidUntil)) {
      waiting = false;
      alarmUntil = night.t + 5;
    }
    lastJob = latest;
    const returning = reading || !outside || room !== route.room || resume;
    // The body clears hidden on the first free step. Only the original
    // exit reminder owns this marker, never a later tablet check or night.
    if (b.phase !== 'free') lastHide = b.hidden;
    else if (reset || (outside && (returning || code !== route.code))) lastHide = -1;
    if (reset) until = -1;
    else if (returning) until = night.t + 5;
    else if (code !== route.code) {
      // After finishing one of several open jobs, let the confirmation
      // play before naming the next door. New alarms have their own cue.
      until = code ? night.t + 8 : -1;
    }
    // A quiet crossing of the Great Hall outlasts the alarm. Keep just
    // the next turn while closing the walkable distance. Looking around
    // or pacing over the same patch of floor never extends the message.
    if (reset || returning || code !== route.code) {
      closest = route.remaining;
      followUntil = -1;
    } else if (route.remaining <= closest - .4) {
      closest = route.remaining;
      followUntil = night.t + 3;
    }
    // Waiting in the dark can outlast the direction. Give the short
    // turn back on the first stride, not while watching a patrol or on
    // each glance. The ordinary hunter and grip checks still own the view.
    const darkBend = !reset && !returning && code === route.code && route.bend &&
      !b.torch && !b.prompt && !b.loadMoving && !(b.holding >= 0) && !(b.steps < b.saidUntil);
    if (darkBend && b.pace === 'still') darkSince ??= night.t;
    else {
      if (darkBend && b.pace && darkSince != null && night.t - darkSince >= 3)
        followUntil = night.t + 3;
      darkSince = null;
    }
    if (reset || code !== route.code) walkingUntil = -1;
    if (free && route.code && b.pace && b.pace !== 'still') walkingUntil = night.t + .75;
    // Waiting out the Listener at a switch or the ticket desk may take
    // longer than a pause to turn. Share the returning cue with the button.
    else if (free && route.code && resume && byButton(b)) walkingUntil = until;
    lastNight = night; room = route.room; code = route.code;
    reading = b.tablet || !!route.light; outside = b.phase === 'free' && !escaping;
    // Turning across the sheet on the way out isn't a second request
    // to hide. A reach, crouch or committed squeeze still owns the line.
    if (night.t < until && lastHide >= 0 && b.focus?.i === lastHide &&
        b.focus.o?.code === 'H9' && besideControl(b)) return LEAVING_TROLLEY;
    // Centring the stick to turn can land on a switch, prop or hide.
    // Keep one turn alongside its control for the end of the stride.
    if (night.t < walkingUntil && b.pace === 'still' && besideControl(b) &&
        night.t < Math.max(until, followUntil, alarmUntil)) return CONTROL_STOP;
    if (night.t < alarmUntil) return DELAYED_ALARM;
    if (night.t < until) return true;
    return night.t < followUntil ? FOLLOWING : false;
  };
}

// If the heading already names the very next room, give one action.
// Otherwise name the intermediate door or the control inside the room.
function routeTurn({ turn, next, doorSide, bend }, namedRoom) {
  if (bend) return bend.cue;
  if (!namedRoom || next !== namedRoom) return turn + ': ' + next;
  return doorSide ? 'Door ahead on the ' + doorSide : turnText(turn);
}

// A short dispatch, never a waypoint glued to the player's field of view.
// In quiet cover, announce a new fault without telling the guard to move.
// The exit control keeps its own line. A raised tablet or danger wins.
export function dispatch(session, b, directions, key, remind = false, dragHint = null, roomHold = false) {
  const { night, cfg } = session;
  const hidden = b.phase === 'hidden';
  // Let the guard follow a thrown or sliding load to the landing
  // without the route flashing across it as the grip opens.
  if (b.tablet || (hidden ? session.coverWait : b.phase !== 'free' || b.loadMoving)) return null;
  // Never disable use or grip. Hand the line back when the guard stops.
  const passing = remind && directions.code && (remind === LEAVING_TROLLEY || passingOnRoute(b));
  // Turning away after the room catches the Statue can bring the plate
  // back into focus. Keep the exit turn beside the room light control.
  const leavingSwitch = remind && directions.code && b.statueHold === 'room' &&
    atSwitch(b) && b.focus.o?.room === directions.room;
  const latest = night.jobs.at(-1);
  const fresh = ringing(latest, night.t) || (remind === DELAYED_ALARM && latest?.fixedAt < 0);
  const turn = routeTurn(directions);
  // A lit switch alone is not proof that the Statue is stopped. Only
  // offer the other trigger while the same-room hold is still in sight.
  const confirmed = !fresh && roomHold && b.statueHold === 'room';
  const beamOff = confirmed && b.torch ? FLASHLIGHT[key] + ': beam off' : '';
  if (remind === CONTROL_STOP || leavingSwitch || (passing && atTicketBell(b))) {
    const cue = { text: turn, route: true, keepPrompt: true };
    if (leavingSwitch && confirmed) {
      cue.text = 'Lights hold it · ' + turn;
      // Desktop can show F above E. In VR the glove at the plate gets
      // the wall action; withdrawing it frees the line for the beam.
      if (b.focus.canDarken) {
        if (key !== 'Tab') cue.offPlate = beamOff;
        else if (beamOff) cue.text += DISPATCH_BREAK + beamOff;
      }
    }
    return cue;
  }
  // On a detour from a blocked grip, a nearby prop can stay in reach
  // through the entire turn. Keep the requested turn, not an unsolicited
  // pickup lesson. A held load, actual grip or active alarm still wins.
  // The trolley is within pickup distance on the last sidestep to the
  // arch. Keep aiming while passing it. Stop for the ordinary grip.
  const passingToTrolley = directions.cover?.code === 'H9' && passingOnRoute(b) &&
    (atSwitch(b) || !b.focus);
  const passingPickup = b.offer >= 0 && ((b.coverRequest && directions.cover) ||
    (directions.light && !b.focus && passingOnRoute(b)));
  if (!hidden && b.prompt && !passing && !passingPickup && !passingToTrolley) return null;
  // No need to keep the tablet between the guard and the Statue. If the
  // view is clear, repeat the sidestep on foot. Never hide the use prompt.
  if (directions.light) {
    const action = directions.light === 'face' ? directions.turn + ' to switch'
      : !b.torch ? 'Turn on the flashlight'
      : directions.turn + (b.statueHold === 'beam' ? ' · Beam holds it' : ' · Aim again');
    return { text: switchName(directions.room) + DISPATCH_BREAK + action, hunter: true, light: true };
  }
  if (!hidden && (directions.grateAhead || directions.potteryAhead || directions.galleryAhead || directions.storageAhead || directions.dockAhead || directions.sculptureAhead)) {
    const action = key === 'Tab' ? 'Hold Z to sneak' : 'Half tilt to sneak';
    const what = directions.grateAhead ? 'Loose grate' :
      ({ N1: 'Pallet jack', N2: 'Oil drum', N3: 'Bottles', N4: 'Crockery', N5: 'Frames', N18: 'Mop bucket', N19: 'Plaster bust',
        N22: 'Amphora', N23: 'Clay pots', N24: 'Easel', N25: 'Rope posts', N26: 'Glasses' })
        [directions.dockAhead ?? directions.storageAhead ?? directions.sculptureAhead ?? directions.potteryAhead ?? directions.galleryAhead];
    // Keep the amber row for steering. Use the current bearing rather
    // than a fixed right/left: the player may be strafing or backing up.
    if ((directions.door === 'D19' && directions.room === 'paintings' &&
        (directions.galleryAhead === 'N25' || directions.galleryAhead === 'N24')) ||
        (directions.room === 'sculpture' && directions.code === 'J9' && directions.sculptureAhead))
      return { text: what + ' · ' + action + DISPATCH_BREAK + turn };
    return { text: what + ' ahead' + DISPATCH_BREAK + action };
  }
  const fixed = night.jobs.filter(j => j.fixedAt >= 0);
  const lastFix = lastRepair(fixed);
  // A rejected grip can come before the first alarm. Otherwise let the
  // repair count (or the dawn objective) show before the turn to cover.
  if (!hidden && directions.cover && fixed.length === night.jobs.length &&
      (b.coverRequest || (lastFix && night.t - lastFix.fixedAt >= 1.25))) {
    return { text: 'Cover: ' + directions.cover.name + DISPATCH_BREAK + directions.cover.turn, cover: directions.cover.code };
  }
  if (!latest) {
    if (hidden || night.t >= 8) return null;
    // Share the opening, not the timed action channel. The first real drag
    // clears the lesson immediately and can never mask a door or a warning.
    if (key === 'Tab' && night.t >= 4 && dragHint !== null) return dragHint ? { text: dragHint } : null;
    // Only DISPATCH_BREAK starts a second row in VR. Keep the night
    // and the current room together, leaving both buttons on that row.
    const heading = 'Night ' + session.nightNo + (session.retry ? ' (retry)' : '') + ' · ' + directions.here;
    const actions = key === 'Tab' ? 'Tab for cameras and alarms' + DISPATCH_BREAK + 'P to pause'
      : key + ' for cameras, ' + (key === 'X' ? 'A' : 'X') + ' to pause';
    return { text: heading + DISPATCH_BREAK + actions, clockIn: true };
  }
  if (!hidden && lastFix && lastFix.fixedAt >= latest.brokeAt && night.t - lastFix.fixedAt < 4) {
    const count = fixed.length + ' of ' + cfg.jobs.count + ' fixed';
    const next = directions.code && session.body.jobs.find(j => j.code === directions.code);
    const room = next && session.roomName(next);
    const text = next ? count + '. Next: ' + room + DISPATCH_BREAK + routeTurn(directions, room)
      : fixed.length === cfg.jobs.count ? 'All faults fixed' + DISPATCH_BREAK + DAWN_GOAL
      : 'Repair complete' + DISPATCH_BREAK + count;
    // Focus clears at green. Let VR keep the confirmation off the same part
    // without trying to infer the finished job from the next route or text.
    return { text, repair: lastFix.code };
  }
  // A guard who steps out just before dawn shouldn't have to light the
  // tablet to see the time. Use only an empty line, never a turn or a
  // control. The normal sight check clears it for a nearby hunter.
  if (!hidden && !b.prompt && !fresh && !directions.code && !night.done && !cfg.exit &&
      cfg.jobs.count > 0 && fixed.length === cfg.jobs.count && fixed.length === night.jobs.length &&
      night.result?.jobsFixed === fixed.length && night.t < cfg.night &&
      shiftMinute(night.t, cfg.night) >= DAWN_CUE_MINUTE)
    return { text: dawnClock(session), dawnCue: true };
  if (!fresh && (!remind || hidden || !directions.code)) return null;
  if (confirmed) return { text: beamOff ? 'Lights hold it · ' + turn + DISPATCH_BREAK + beamOff
    : 'Room lights hold the Statue' + DISPATCH_BREAK + turn, route: true };
  if (!fresh && remind === FOLLOWING) return { text: turn, route: true };
  const code = fresh ? latest.code : directions.code;
  const { alert, room: alarmRoom } = faultDetails(session, code);
  // A second alarm is news, not a change of destination. Keep the
  // amber line on the same job as the tablet, wall and door signs.
  if (directions.code && code !== directions.code) {
    const room = session.roomName(session.body.jobs.find(j => j.code === directions.code));
    const hint = hidden ? key + ': route to ' + room
      : 'Route: ' + room + ' · ' + routeTurn(directions, room);
    return { text: 'New: ' + alert + DISPATCH_BREAK + hint, route: !hidden };
  }
  if (hidden) {
    // The bar already names this fault. Leave room for the turn from
    // the first ring, or the live grip feedback while pushing out.
    if (routedFault(coverStatus(b.prompt), directions)) return null;
    return { text: alert + DISPATCH_BREAK + key + ': tablet' };
  }
  const hint = code !== directions.code ? key + ' for alarms' : routeTurn(directions, alarmRoom);
  return { text: alert + DISPATCH_BREAK + hint, route: code === directions.code };
}
