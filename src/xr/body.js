import { BODY_DT } from '../core/time.js';
import { XR } from './numbers.js';

// The player's body in VR. It stands on the same 10 cm free grid as the flat walker, with the same width and the same
// test (four corners), at the same three paces, stepped 60 times a second.
//
// Two things move it:
//   the sticks      the body walks, and the headset's floor (the rig) is carried with it
//   real steps      the head moves inside the rig; the body follows the head as far as the grid lets it
// and one thing turns it: the right stick turns the rig about the head, so the head stays where it is.
//
// The height is the player's own: 1 unit is 1 metre, the eyes are where the headset is above the real floor.
//
// DECISION, leaning through a wall: the body never passes a wall, and the view is never pushed back or dragged
// (that would move the view without the head moving, which is what makes people ill). The body waits on its side;
// the picture goes dark as the head nears the wall and is black before the wall could be seen through, and black for
// as long as the head is past it. Over low furniture (a desk, a case: not free to walk, but seen over) the player
// may lean as a person can, and the picture darkens only when the head is further from the body than a lean reaches.
// Stepping back brings the picture back. Numbers: `dark` in numbers.js.

export function makeBody({ free, sight, grid, speeds }) {
  const { NX, NY, res } = grid, R = XR.body.radius;
  const cell = (g, x, z) => { const i = Math.floor(x / res), j = Math.floor(z / res); return i >= 0 && j >= 0 && i < NX && j < NY ? g[j * NX + i] : -1; };
  const isFree = (x, z) => cell(free, x, z) === 1;
  const ok = (x, z) => isFree(x - R, z - R) && isFree(x + R, z - R) && isFree(x - R, z + R) && isFree(x + R, z + R);
  // a wall (or anything else that cannot be seen over): the sight grid where there is one, else whatever is not free
  let seeGrid = sight;
  const solid = (x, z) => (seeGrid ? cell(seeGrid, x, z) !== 0 : !isFree(x, z));

  const s = {
    x: 0, z: 0, px: 0, pz: 0,            // the body on the map (the feet), now and one step ago
    rx: 0, rz: 0, ry: 0, yaw: 0,         // the rig: where the headset's floor origin stands, its drop for a stick crouch, its turn
    prx: 0, prz: 0, pry: 0, pyaw: 0,     // the rig one step ago (the picture blends between the two)
    head: { x: 0, y: 1.6, z: 0, yaw: 0, pitch: 0 },   // the head in the headset's floor space, from the last frame
    hx: 0, hz: 0,                        // the head on the map
    eye: 1.6, standing: 0, crouched: false,
    look: 0,                             // which way the head faces on the map (the walker's `yaw`)
    pace: 'still', moving: 0,            // the stick pace and its speed; `stepped` is how fast real steps moved the body
    stepped: 0, lean: 0, dark: 0, turned: 0,
  };
  const headOnMap = () => {
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.hx = s.rx + c * s.head.x + n * s.head.z; s.hz = s.rz - n * s.head.x + c * s.head.z;
    s.look = s.yaw + s.head.yaw;
  };
  // one move with the walker's own rule: each axis tried by itself, so the body slides along a wall
  function move(dx, dz) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / XR.body.stepMax));
    const x0 = s.x, z0 = s.z;
    for (let i = 0; i < n; i++) {
      if (ok(s.x + dx / n, s.z)) s.x += dx / n;
      if (ok(s.x, s.z + dz / n)) s.z += dz / n;
    }
    return [s.x - x0, s.z - z0];
  }
  const still = () => { s.px = s.x; s.pz = s.z; s.prx = s.rx; s.prz = s.rz; s.pry = s.ry; s.pyaw = s.yaw; };

  // the head, as the headset reports it this frame
  function setHead(x, y, z, yaw, pitch) {
    s.head.x = x; s.head.y = y; s.head.z = z; s.head.yaw = yaw; s.head.pitch = pitch;
    if (y > s.standing) s.standing = y;
    headOnMap();
  }
  // stand the body at a place on the map, the head over it, facing `look`
  function place(x, z, look) {
    s.yaw = look - s.head.yaw; s.ry = 0;
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.rx = x - (c * s.head.x + n * s.head.z); s.rz = z - (-n * s.head.x + c * s.head.z);
    s.x = x; s.z = z; s.standing = Math.max(s.head.y, 0); s.dark = 0; s.lean = 0;
    headOnMap(); still();
  }
  function turnAboutHead(by) {
    const hx = s.hx, hz = s.hz;
    s.yaw += by; s.turned += by;
    const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
    s.rx = hx - (c * s.head.x + n * s.head.z); s.rz = hz - (-n * s.head.x + c * s.head.z);
    headOnMap();
  }

  // one step of 1/60 s
  function step(wish) {
    still();
    // real steps: the body follows the head
    const [fx, fz] = move(s.hx - s.x, s.hz - s.z);
    s.stepped = Math.hypot(fx, fz) / BODY_DT;
    // the left stick: forward is where the head faces
    const v = wish.pace === 'still' ? 0 : speeds[wish.pace];
    s.pace = wish.pace; s.moving = 0;
    if (v) {
      const len = Math.hypot(wish.move.x, wish.move.y) || 1, f = wish.move.y / len, r = wish.move.x / len;
      const sin = Math.sin(s.look), cos = Math.cos(s.look);
      const [mx, mz] = move((-sin * f + cos * r) * v * BODY_DT, (-cos * f - sin * r) * v * BODY_DT);
      s.rx += mx; s.rz += mz;                       // the rig goes with the body, so the head goes too
      s.moving = Math.hypot(mx, mz) / BODY_DT;
      headOnMap();
    }
    // the right stick: turn about the head. A turn to the right makes the yaw smaller.
    if (wish.turn) turnAboutHead(-wish.turn * XR.turn.smooth * (Math.PI / 180) * BODY_DT);
    if (wish.snaps) {
      turnAboutHead(-wish.snaps * XR.turn.snap * (Math.PI / 180)); wish.snaps = 0;
      s.prx = s.rx; s.prz = s.rz; s.pyaw = s.yaw;   // a snap is one cut, not blended
    }
    // the stick crouch lowers the rig; a real crouch needs nothing done here
    const stand = Math.max(s.standing, XR.crouch.standingFloor);
    const drop = wish.crouch ? -(1 - XR.crouch.stickTo) * stand : 0, most = (stand * (1 - XR.crouch.stickTo) * BODY_DT) / XR.crouch.time;
    s.ry += Math.max(-most, Math.min(most, drop - s.ry));
    s.eye = s.head.y + s.ry;
    s.crouched = s.eye < XR.crouch.share * stand;
    // how dark: the head near or past a wall, or further from the body than a lean
    s.lean = Math.hypot(s.hx - s.x, s.hz - s.z);
    const want = Math.max(wallDark(), ramp(s.lean, XR.dark.leanFrom, XR.dark.leanTo));
    const rate = BODY_DT / XR.dark.time;
    s.dark = want >= 1 && behindWall() ? Math.min(1, s.dark + rate) : want > s.dark ? Math.min(want, s.dark + rate * 2) : Math.max(want, s.dark - rate);
  }
  const ramp = (v, from, to) => Math.min(1, Math.max(0, (v - from) / (to - from)));
  // how near the head is to something that cannot be seen over, as darkness 0..1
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
  return { state: s, setHead, place, step, rig, ok, solid, setSight: (g) => { seeGrid = g; } };
}
