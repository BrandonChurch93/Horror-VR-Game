import { XR } from './numbers.js';

// The one small object between the controllers and the game. Everything else in src/xr reads `wish` and nothing else,
// so when the game's own input interface arrives (src/game/input.js: move, turn, pace, crouch, flashlight, use, grab,
// throw, tablet) only this file changes.
//
// Meta Quest Touch controllers, the WebXR standard layout:
//   buttons 0 trigger, 1 grip, 3 stick click, 4 X (left) or A (right), 5 Y (left) or B (right); axes 2 and 3 the stick.
//   left stick   move: light tilt sneaks, full tilt walks, a click runs until the stick is let go
//   right stick  turn (smooth, or snap as the option); a click crouches and a second click stands
//   right trigger  flashlight on and off
//   left grip    grab while held, let go to throw       left trigger  use, open, hold for a job
//   X            tablet up and down                     A and B held together  the tuning panel (later)
export function makeInput() {
  const wish = {
    move: { x: 0, y: 0 },      // right and forward, each -1..1, already past the dead zone
    pace: 'still',             // 'still', 'sneak', 'walk' or 'run'
    turn: 0,                   // smooth turn: -1 (left) .. 1 (right), 0 when the option is snap
    snaps: 0,                  // snap turns waiting to be made: +1 right, -1 left each
    crouch: false,             // the stick-click crouch (a real crouch is read from the head, in body.js)
    flashlight: true,
    grab: false, use: false,   // held
    tablet: false,
    tune: false,               // the held pair of buttons
    hands: { left: null, right: null },   // each: { pos, aim (a unit vector), grip, rot (the grip's turn, x y z w) } in the headset's floor space
    // what the hands did, for the rules to take (hands.js fills these; take() hands them over and empties them):
    acts: { sw: -1, hide: -1, door: -1, fix: -1, lures: [], throws: [] },
  };
  const was = {};              // last frame's buttons, to find the moment of a press
  let running = false, snapArmed = true;
  const pressed = (pad, i) => !!pad?.buttons[i]?.pressed;
  const edge = (name, now) => { const hit = now && !was[name]; was[name] = now; return hit; };
  const dead = (v) => (Math.abs(v) < XR.stick.dead ? 0 : v);

  function read(session, frame, space) {
    let L = null, R = null;
    wish.hands.left = wish.hands.right = null;
    for (const src of session.inputSources) {
      if (!src.gamepad) continue;
      if (src.handedness === 'left') L = src.gamepad; else if (src.handedness === 'right') R = src.gamepad;
      if (frame && space && (src.handedness === 'left' || src.handedness === 'right')) {
        const ray = src.targetRaySpace && frame.getPose(src.targetRaySpace, space), grip = src.gripSpace && frame.getPose(src.gripSpace, space);
        if (ray) {
          const p = ray.transform.position, q = ray.transform.orientation;
          // the way the controller points: -z turned by its orientation
          const ax = -2 * (q.x * q.z + q.w * q.y), ay = -2 * (q.y * q.z - q.w * q.x), az = -(1 - 2 * (q.x * q.x + q.y * q.y));
          const g = grip ? grip.transform.position : p, o = grip ? grip.transform.orientation : q;
          wish.hands[src.handedness] = { pos: [p.x, p.y, p.z], aim: [ax, ay, az], grip: [g.x, g.y, g.z], rot: [o.x, o.y, o.z, o.w] };
        }
      }
    }
    // left stick: move
    const mx = dead(L?.axes[2] ?? 0), my = dead(-(L?.axes[3] ?? 0)), tilt = Math.min(1, Math.hypot(mx, my));
    wish.move.x = mx; wish.move.y = my;
    if (!tilt) running = false; else if (edge('run', pressed(L, 3))) running = true;
    if (!tilt) was.run = pressed(L, 3);
    wish.pace = !tilt ? 'still' : running ? 'run' : tilt >= XR.stick.walkAt ? 'walk' : 'sneak';
    // right stick: turn
    const tx = dead(R?.axes[2] ?? 0);
    if (XR.turn.mode === 'snap') {
      wish.turn = 0;
      if (snapArmed && Math.abs(tx) >= XR.turn.snapAt) { wish.snaps += Math.sign(tx); snapArmed = false; }
      else if (Math.abs(tx) < XR.turn.snapAgain) snapArmed = true;
    } else wish.turn = tx;
    if (edge('crouch', pressed(R, 3))) wish.crouch = !wish.crouch;
    if (edge('flashlight', pressed(R, 0))) wish.flashlight = !wish.flashlight;
    wish.grab = pressed(L, 1);
    wish.use = pressed(L, 0);
    if (edge('tablet', pressed(L, 4))) wish.tablet = !wish.tablet;
    wish.tune = pressed(R, 4) && pressed(R, 5);
    return wish;
  }
  function reset() { running = false; snapArmed = true; wish.move.x = wish.move.y = 0; wish.pace = 'still'; wish.turn = 0; wish.snaps = 0; wish.crouch = false; wish.grab = wish.use = wish.tablet = wish.tune = false; take(); for (const k in was) delete was[k]; }
  // the rules' side takes what the hands did since it last asked: a switch pressed, a hiding spot or a door opened,
  // lures set going, things thrown that have landed ({ i, x, y } on the map). `fix` is the job the hand is on now, or -1.
  function take() {
    const a = wish.acts, got = { sw: a.sw, hide: a.hide, door: a.door, fix: a.fix, lures: a.lures, throws: a.throws };
    a.sw = a.hide = a.door = -1; a.lures = []; a.throws = [];
    return got;
  }
  return { wish, read, reset, take };
}
