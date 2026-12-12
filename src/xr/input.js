import { XR } from './numbers.js';

// The one file between the controllers and the game.
//
// makeInput() reads the sticks, the buttons and the hands once a picture into `wish`.
// makeSource() is VR's source for the game's input interface (src/game/input.js): once every body step the game asks
// read(body) and gets an intent. index.js hands it over with game.setSource() when a headset session starts, and gives
// the keyboard and mouse back when it ends. VR decides nothing here: the body walks, the game picks the thing in front.
//
// Meta Quest Touch controllers, the WebXR standard layout:
//   buttons 0 trigger, 1 grip, 3 stick click, 4 X (left) or A (right), 5 Y (left) or B (right); axes 2 and 3 the stick.
//   left stick   move: light tilt sneaks, full tilt walks, a click runs until the stick is let go
//   right stick  turn (smooth, or snap as the option); a click crouches and a second click stands
//   right trigger  flashlight on and off
//   left trigger use, and hold it to fix a fault      left grip    take a thing; let go to throw it
//   X            tablet up and down                     Y            the next camera, while the tablet is up
//   A and B held together  the tuning panel (tune.js); while it is up the left stick and the left trigger are the panel's
//   either trigger at the title starts the night (index.js)
// What the source adds to the game's intent (src/game/input.js) for the rules to use when they are ready to: `flashlightAim`.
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
    panel: { on: false, x: 0, y: 0, press: false },   // while the tuning panel is up (index.js sets `on`): the left stick and a fresh pull of the left trigger
    trigger: false,            // either trigger, held (the title's way to start)
    hands: { left: null, right: null },   // each: { pos, aim (a unit vector), grip, rot (the grip's turn, x y z w) } in the headset's floor space
    // what happened since the game last asked (a body step may come after several pictures, or several steps after one):
    fresh: { use: false, closed: false, opened: false, cam: false },
    pictures: 0,               // how many times the controllers were read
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
    // while the tuning panel is up the left hand is the panel's: the body stands still and uses nothing
    const P = wish.panel;
    P.x = mx; P.y = my; { const pulled = edge('panel', pressed(L, 0)); P.press = P.on && pulled; }   // a trigger already held when the panel comes up is not a press
    wish.move.x = P.on ? 0 : mx; wish.move.y = P.on ? 0 : my;
    if (P.on || !tilt) { running = false; was.run = pressed(L, 3); } else if (edge('run', pressed(L, 3))) running = true;
    wish.pace = P.on || !tilt ? 'still' : running ? 'run' : tilt >= XR.stick.walkAt ? 'walk' : 'sneak';
    // right stick: turn
    const tx = dead(R?.axes[2] ?? 0);
    if (XR.turn.mode === 'snap') {
      wish.turn = 0;
      if (snapArmed && Math.abs(tx) >= XR.turn.snapAt) { wish.snaps += Math.sign(tx); snapArmed = false; }
      else if (Math.abs(tx) < XR.turn.snapAgain) snapArmed = true;
    } else wish.turn = tx;
    if (edge('crouch', pressed(R, 3))) wish.crouch = !wish.crouch;
    if (edge('flashlight', pressed(R, 0))) wish.flashlight = !wish.flashlight;
    const grab = pressed(L, 1), use = !P.on && pressed(L, 0);
    if (grab && !wish.grab) wish.fresh.closed = true;
    if (!grab && wish.grab) wish.fresh.opened = true;
    if (use) wish.fresh.use = true;
    wish.grab = grab; wish.use = use;
    if (edge('tablet', pressed(L, 4))) wish.tablet = !wish.tablet;
    if (edge('cam', pressed(L, 5)) && wish.tablet) wish.fresh.cam = true;
    wish.tune = pressed(R, 4) && pressed(R, 5);
    wish.trigger = !P.on && (pressed(L, 0) || pressed(R, 0));
    wish.pictures++;
    return wish;
  }
  function reset() {
    running = false; snapArmed = true; wish.move.x = wish.move.y = 0; wish.pace = 'still'; wish.turn = 0; wish.snaps = 0;
    wish.crouch = false; wish.grab = wish.use = wish.tablet = wish.tune = wish.trigger = false;
    Object.assign(wish.panel, { on: false, x: 0, y: 0, press: false });
    Object.assign(wish.fresh, { use: false, closed: false, opened: false, cam: false });
    for (const k in was) delete was[k];
  }
  return { wish, read, reset };
}

// VR's source for the game. body: the fit of the head onto the game's body (body.js); hands: hands.js.
export function makeSource({ input, body, hands, onStart }) {
  const wish = input.wish;
  let asked = 0, last = null;
  return {
    name: 'VR sticks and hands',
    // a night starts with the flashlight on, the tablet down, standing (as on the keyboard)
    start(seed) { wish.flashlight = true; wish.tablet = false; wish.crouch = false; Object.assign(wish.fresh, { use: false, closed: false, opened: false, cam: false }); onStart?.(seed); },
    stop() {},
    // b: the game's body state (x, z, yaw, pitch, phase, holding, focus, cam). Asked once every body step.
    read(b) {
      const f = wish.fresh, a = body.ask(wish, b);
      // the left hand acts only on what it is near; in a hiding spot the trigger alone gets out
      const use = (wish.use || f.use) && (b.phase !== 'free' || hands.nearFocus(b));
      const i = {
        move: a.move, turn: a.turn, pace: a.pace, crouch: a.crouch, flashlight: wish.flashlight,
        use, grab: f.closed && b.holding < 0 && hands.nearThrowable(), throw: f.opened && b.holding >= 0,
        tablet: wish.tablet, cam: f.cam && wish.tablet ? (b.cam + 1) % hands.cameras : -1,
      };
      // The flashlight's aim (R27): the light is in the right hand, so the beam goes where that hand points and not where
      // the body faces. On the map: yaw as the body's own (0 looks along -z, left is positive), pitch up positive, and
      // where the light is. Left out when there is no right hand: the beam then goes the way the body faces.
      const R = wish.hands.right, s = body.state;
      if (R) {
        const c = Math.cos(s.yaw), n = Math.sin(s.yaw);
        i.flashlightAim = { yaw: Math.atan2(Math.sin(s.yaw + Math.atan2(-R.aim[0], -R.aim[2])), Math.cos(s.yaw + Math.atan2(-R.aim[0], -R.aim[2]))), pitch: Math.asin(Math.max(-1, Math.min(1, R.aim[1]))),
          from: [s.rx + c * R.pos[0] + n * R.pos[2], R.pos[1] + s.ry, s.rz - n * R.pos[0] + c * R.pos[2]] };
      }
      f.use = f.closed = f.opened = f.cam = false;
      asked++; last = i;
      return i;
    },
    get asked() { return asked; }, get last() { return last; },
  };
}
