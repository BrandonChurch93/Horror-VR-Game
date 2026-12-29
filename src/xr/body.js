import { BODY_DT } from '../core/time.js';
import { XR } from './numbers.js';

// How a person in a headset fits onto the game's body (src/game/body.js).
//
// The game's body is the only body. It walks on the free grid, and only the game moves it. VR never writes to it:
// it asks, through the intent (src/game/input.js), and then looks at where the body went.
//
//   the head        The view is the head, always, at the player's own height: 1 unit is 1 metre. The headset's floor
//                   (the rig) is stood in the world so that the head is over the body when a night starts.
//   facing          The body is asked, every step, to face the way the head faces. So "forward" for the left stick,
//                   "in front of the hand" for the game and "what the player looks at" for the rules are all the head.
//   the right stick turns the rig about the head: the head stays where it is.
//   the left stick  asks the body to walk. The rig is carried by exactly as far as the body went: at a wall the body
//                   stops, and so does the view.
//   real steps      move the head away from the body. Past `follow.from` the body is asked to walk after the head, at a
//                   sneak, a walk or a run by how far behind it is, so the rules hear real steps as steps. This moves
//                   the body only, never the view. It waits while the left trigger is held (a fault is fixed with still feet).
//   whatever else moves the body (a hiding spot, the start of a night) carries the rig with it, under black (index.js).
//
// DECISION, leaning through a wall: the body never passes a wall, and the view is never pushed back or dragged
// (that would move the view without the head moving, which is what makes people ill). The body waits on its side;
// the picture goes dark as the head nears the wall and is black before the wall could be seen through, and black for
// as long as the head is past it. Over low furniture (a desk, a case: not free to walk, but seen over) the player
// may lean as a person can, and the picture darkens only when the head is further from the body than a lean reaches.
// Stepping back brings the picture back. Numbers: `dark` in numbers.js.

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// free, sight: the walking grid and the sight grid (600 x 400 cells of 0.1 m); speeds: config/rules.json `player`;
// share: the rules' crouched eye height over their standing one (a stick crouch lowers the view to that share)
export function makeBody({ free, sight, grid, speeds, share }) {
  const { NX, NY, res } = grid;
  const cell = (g, x, z) => { const i = Math.floor(x / res), j = Math.floor(z / res); return i >= 0 && j >= 0 && i < NX && j < NY ? g[j * NX + i] : -1; };
  const isFree = (x, z) => cell(free, x, z) === 1;
  // a wall (or anything else that cannot be seen over): the sight grid where there is one, else whatever is not free
  let seeGrid = sight;
  const solid = (x, z) => (seeGrid ? cell(seeGrid, x, z) !== 0 : !isFree(x, z));

  const s = {
    x: 0, z: 0,                          // where the game's body was when last looked at
    rx: 0, rz: 0, ry: 0, yaw: 0,         // the rig: where the headset's floor origin stands, its drop for a stick crouch, its turn
    prx: 0, prz: 0, pry: 0, pyaw: 0,     // the rig one step ago (the picture blends between the two)
    head: { x: 0, y: 1.6, z: 0, yaw: 0, pitch: 0 },   // the head in the headset's floor space, from the last frame
    hx: 0, hz: 0,                        // the head on the map
    eye: 1.6, standing: 0, crouched: false, low: false,
    seat: 0,                             // m the rig is raised for a seated player (numbers.js `seat`): 0 standing. Set by seat(), under black
    hideEye: null, lift: 0, rise: 0,     // in a hiding spot (R250): the spot's eye height the rig was set for, by how much it was raised (less than 0: lowered), how far the eye is over that height now
    look: 0,                             // which way the head faces on the map
    pace: 'still',                       // what the body was last asked for
    following: false, lean: 0, dark: 0, turned: 0, carried: 0,
    asked: null,                         // the last asking: { wx, wz (all of it), sx, sz (the stick's part), x0, z0 }
    followed: { sneak: 0, walk: 0, run: 0 },   // steps the body was asked to walk after the head, by pace (read by the check)
  };
  const headOnMap = () => {
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.hx = s.rx + c * s.head.x + n * s.head.z; s.hz = s.rz - n * s.head.x + c * s.head.z;
    s.look = s.yaw + s.head.yaw;
  };
  const still = () => { s.prx = s.rx; s.prz = s.rz; s.pry = s.ry; s.pyaw = s.yaw; };

  // the head, as the headset reports it this frame
  function setHead(x, y, z, yaw, pitch) {
    s.head.x = x; s.head.y = y; s.head.z = z; s.head.yaw = yaw; s.head.pitch = pitch;
    if (y > s.standing) s.standing = y;
    headOnMap();
  }
  // stand the rig so that the head is over a place on the map, facing `look`
  function place(x, z, look) {
    s.yaw = look - s.head.yaw; s.ry = s.seat; s.lift = 0; s.hideEye = null; s.rise = 0;
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.rx = x - (c * s.head.x + n * s.head.z); s.rz = z - (-n * s.head.x + c * s.head.z);
    s.x = x; s.z = z; s.lean = 0; s.following = false; s.asked = null;
    headOnMap(); still();
  }
  function turnAboutHead(by) {
    const hx = s.hx, hz = s.hz;
    s.yaw += by; s.turned += by;
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.rx = hx - (c * s.head.x + n * s.head.z); s.rz = hz - (-n * s.head.x + c * s.head.z);
    headOnMap();
  }
  // the right stick. A turn to the right makes the yaw smaller.
  function turn(wish) {
    if (wish.turn) turnAboutHead(-wish.turn * XR.turn.smooth * (Math.PI / 180) * BODY_DT);
    if (wish.snaps) {
      turnAboutHead(-wish.snaps * XR.turn.snap * (Math.PI / 180)); wish.snaps = 0;
      s.prx = s.rx; s.prz = s.rz; s.pyaw = s.yaw;   // a snap is one cut, not blended
    }
  }
  // (a seated player's eye is the head with the rig's rise for the seat, and so is the standing eye it is held against)
  const realCrouch = () => s.head.y + s.seat < XR.crouch.share * Math.max(s.standing + s.seat, XR.crouch.standingFloor);
  // Seated or standing (the settings board): the rig is raised by `by` metres from now on (0: standing). At one go and not
  // blended: index.js makes the picture black for it. In a hiding spot the rig stays at the spot's height and takes it on getting out.
  function seat(by) {
    const d = by - s.seat; s.seat = by;
    s.standing = s.head.y;             // the player's full height is counted anew from here (he may have stood before he sat down)
    if (s.hideEye === null) { s.ry += d; s.pry = s.ry; s.eye = s.head.y + s.ry; }
  }

  // One step of a night, before the game's body steps: what to ask of it. b: the game's body state.
  // Answers { move: [right, forward], turn: [yaw, pitch], pace, crouch } for the intent.
  function ask(wish, b) {
    still();
    turn(wish);
    const out = { move: [0, 0], turn: [wrap(s.look - b.yaw), s.head.pitch - b.pitch], pace: 'walk', crouch: wish.crouch || realCrouch() };
    s.asked = null; s.pace = 'still';
    if (b.phase !== 'free') { s.following = false; return out; }     // getting into, in or out of a hiding spot: the game moves the body
    // the left stick: forward is where the head faces
    let pace = wish.pace === 'still' ? null : wish.pace, sx = 0, sz = 0;
    if (out.crouch && pace) pace = 'sneak';                           // the game's own rule: a crouched body sneaks
    if (pace) {
      const len = Math.hypot(wish.move.x, wish.move.y) || 1, f = wish.move.y / len, r = wish.move.x / len;
      const sin = Math.sin(s.look), cos = Math.cos(s.look), d = speeds[pace] * BODY_DT;
      sx = (-sin * f + cos * r) * d; sz = (-cos * f - sin * r) * d;
    }
    // real steps: the body walks after the head
    const lx = s.hx - b.x, lz = s.hz - b.z, lean = Math.hypot(lx, lz), F = XR.follow;
    if (wish.use) s.following = false;
    else if (lean > F.from) s.following = true;
    else if (lean < F.to) s.following = false;
    let ax = 0, az = 0;
    if (s.following) {
      const need = out.crouch ? 'sneak' : lean > F.runAt ? 'run' : lean > F.walkAt ? 'walk' : 'sneak';
      if (!pace || speeds[need] > speeds[pace]) pace = need;
      ax = lx; az = lz; s.followed[pace]++;
    }
    if (!pace) return out;
    // all of it, cut to what one step at this pace covers
    let wx = sx + ax, wz = sz + az; const most = speeds[pace] * BODY_DT, all = Math.hypot(wx, wz);
    if (all > most) { const k = most / all; wx *= k; wz *= k; sx *= k; sz *= k; }
    const sin = Math.sin(s.look), cos = Math.cos(s.look);
    out.move = [(cos * wx - sin * wz) / most, (-sin * wx - cos * wz) / most];
    out.pace = pace; s.pace = pace;
    s.asked = { wx, wz, sx, sz, x0: b.x, z0: b.z };
    return out;
  }
  // After the game's body has stepped: carry the rig by what the stick moved it, and by anything the game did itself.
  // What the body walked after the head does not move the rig: the head was already there.
  // spot: null, or the hiding spot the body is getting into, is in or is getting out of: { phase, eye, roof } (index.js)
  function after(b, lowered, spot = null) {
    const a = s.asked, dx = b.x - s.x, dz = b.z - s.z;
    let cx = dx, cz = dz;                                              // the part that carries the rig
    if (a) {
      const wentX = a.wx !== 0 && Math.abs(dx - a.wx) < 1e-7, wentZ = a.wz !== 0 && Math.abs(dz - a.wz) < 1e-7;
      cx = wentX ? a.sx : dx; cz = wentZ ? a.sz : dz;
      if (!wentX && Math.abs(dx) < 1e-9) cx = 0;
      if (!wentZ && Math.abs(dz) < 1e-9) cz = 0;
    }
    s.rx += cx; s.rz += cz; s.x = b.x; s.z = b.z; s.asked = null;
    settle(true, lowered, b.phase !== 'free', spot);
  }
  // a step outside a night (the title, a catch, dawn): the right stick still turns, nothing walks
  function idle(wish, lowered, spot = null) { still(); turn(wish); settle(false, lowered, false, spot); }
  // the body moved between steps (a night began, a test stood it somewhere): the rig goes with it, at once
  function carry(b) {
    const dx = b.x - s.x, dz = b.z - s.z, far = Math.hypot(dx, dz);
    if (far < 1e-9) return 0;
    s.rx += dx; s.rz += dz; s.x = b.x; s.z = b.z; s.carried = far;
    headOnMap(); still();
    return far;
  }

  // The game has put the body into a hiding spot: the head is turned to `look` (the way out), about its own place, at one go.
  // It is done under the black of the cut that getting in is (index.js); it is not counted as a turn of the stick.
  function face(look) {
    const hx = s.hx, hz = s.hz;
    s.yaw += wrap(look - s.look);
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.rx = hx - (c * s.head.x + n * s.head.z); s.rz = hz - (-n * s.head.x + c * s.head.z);
    headOnMap(); still();
  }

  // Rebase a suspended shift on the new headset floor. There was no walk
  // or posture change to animate while the player was outside VR.
  function resume(b, look, lowered, spot) {
    place(b.x, b.z, look);
    settle(true, lowered, b.phase !== 'free', spot, true);
    still();
  }

  function settle(inNight, lowered, inHide = false, spot = null, resume = false) {
    headOnMap();
    const stand = Math.max(s.standing + s.seat, XR.crouch.standingFloor);
    const H = XR.hide, held = H.eye !== false && !!spot && Number.isFinite(spot.eye) && spot.phase !== 'exiting';
    if (held) {
      // In a hiding spot (R250): the rig is raised or lowered once, so that the eye is at the spot's own height. The head's height is
      // taken at every step of getting in, so the one that stands is the last of them; it is all under the black of that cut, and
      // index.js keeps the picture black for any picture in which this changed. Inside nothing here moves: the head moves the eye.
      // A stick crouch does nothing in there (the page's eye in a spot is the spot's too).
      if (spot.phase === 'entering' || s.hideEye === null) { s.lift = spot.eye - s.head.y; s.hideEye = spot.eye; }
      if (s.ry !== s.lift) { s.ry = s.lift; s.pry = s.ry; }           // at one go, not blended
    } else {
      // out of it (or getting out, under that cut's black): the rig goes back at one go
      if (s.hideEye !== null) { s.hideEye = null; s.lift = 0; s.ry = s.seat; s.pry = s.seat; }
      // a stick crouch (or, with `hide.eye` off, a low hiding spot) lowers the rig; a real crouch needs nothing done here
      const drop = s.seat + (lowered ? -(1 - share) * stand : 0), most = (stand * (1 - share) * BODY_DT) / XR.crouch.time;
      s.ry = resume ? drop : s.ry + Math.max(-most, Math.min(most, drop - s.ry));
    }
    s.low = !!lowered;
    s.eye = s.head.y + s.ry;
    s.rise = s.hideEye === null ? 0 : s.eye - s.hideEye;
    // how dark by height, in a spot: by how far the head has risen or sunk from the spot's eye height; black before the eye reaches
    // what is over it or the floor. The view is never held back: it goes dark, as it does when the head leans out of the spot.
    let high = 0;
    if (s.hideEye !== null) {
      const room = Number.isFinite(spot?.roof) ? spot.roof - s.hideEye - H.clear : Infinity;
      const upTo = room > 0 ? Math.min(H.riseTo, room) : H.riseTo, downTo = Math.min(H.riseTo, Math.max(0.01, s.hideEye - H.clear)), k = H.riseFrom / H.riseTo;
      high = s.rise >= 0 ? ramp(s.rise, upTo * k, upTo) : ramp(-s.rise, downTo * k, downTo);
    }
    s.crouched = s.eye < XR.crouch.share * stand;
    // how dark: the head near or past a wall, or further from the body than a lean
    s.lean = Math.hypot(s.hx - s.x, s.hz - s.z);
    // In a hiding spot the walls are not asked: most spots are inside something that cannot be seen over (a cupboard, a crate),
    // and a real head is never exactly over the body, so the picture would be black for as long as the player hides.
    // There the picture darkens only by how far the head leans from the body (`hide` in numbers.js).
    const want = inHide ? Math.max(ramp(s.lean, XR.hide.leanFrom, XR.hide.leanTo), high) : Math.max(wallDark(), inNight ? ramp(s.lean, XR.dark.leanFrom, XR.dark.leanTo) : 0, high);
    const rate = BODY_DT / XR.dark.time;
    s.dark = !inHide && want >= 1 && behindWall() ? Math.min(1, s.dark + rate) : want > s.dark ? Math.min(want, s.dark + rate * 2) : Math.max(want, s.dark - rate);
    if (high > s.dark) s.dark = high;      // by height at once, however fast the head moves: black before the eye is there
  }
  const ramp = (v, from, to) => Math.min(1, Math.max(0, (v - from) / (to - from)));
  // how near the head is to something that cannot be seen over
  function nearestSolid() {
    if (solid(s.hx, s.hz)) return 0;
    const i0 = Math.floor(s.hx / res), j0 = Math.floor(s.hz / res), n = Math.ceil(XR.dark.wallFrom / res);
    let best = 1e9;
    for (let j = j0 - n; j <= j0 + n; j++) for (let i = i0 - n; i <= i0 + n; i++) {
      if (i === i0 && j === j0) continue;
      if (!solid((i + 0.5) * res, (j + 0.5) * res)) continue;
      const dx = Math.max(i * res - s.hx, 0, s.hx - (i + 1) * res), dz = Math.max(j * res - s.hz, 0, s.hz - (j + 1) * res);
      best = Math.min(best, Math.hypot(dx, dz));
    }
    return best;
  }
  // is there something that cannot be seen through between the body and the head
  function behindWall() {
    const dx = s.hx - s.x, dz = s.hz - s.z, n = Math.ceil(Math.hypot(dx, dz) / (res / 2));
    for (let i = 1; i <= n; i++) if (solid(s.x + (dx * i) / n, s.z + (dz * i) / n)) return true;
    return false;
  }
  function wallDark() {
    if (s.lean < 1e-4) return 0;                    // the head is over the body, and the body stands in the free
    if (behindWall()) return 1;
    return 1 - ramp(nearestSolid(), XR.dark.wallTo, XR.dark.wallFrom);
  }

  // where the rig stands for the picture, `alpha` of the way from the last step to this one
  function rig(alpha) {
    return { x: s.prx + (s.rx - s.prx) * alpha, y: s.pry + (s.ry - s.pry) * alpha, z: s.prz + (s.rz - s.prz) * alpha, yaw: s.pyaw + (s.yaw - s.pyaw) * alpha };
  }
  return { state: s, setHead, place, resume, face, ask, after, idle, carry, rig, realCrouch, seat, solid, setSight: (g) => { seeGrid = g; } };
}
