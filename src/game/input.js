// The one way a player's intent reaches the body.
//
// A source is anything with read(body): it is asked once every body step (60 times a second) and answers with an intent:
//
//   move        [right, forward], each from -1 to 1 (the body's own left-right and forward-back; longer than 1 is cut to 1)
//   turn        [yaw, pitch] in radians to turn during this one step (left and up are positive)
//   pace        'sneak', 'walk' or 'run' (speeds are config/rules.json, player)
//   crouch      true while crouched (a crouched body moves at the sneak speed at most)
//   flashlight  true while the flashlight is on
//   use         true while the use button is held: a press acts on the thing in front (a switch, a hiding spot, a lure);
//               a hold with the feet still works on a fault
//   grab        true in the step the hand closes on a thing that can be thrown
//   throw       true in the step the hand lets it fly
//   tablet      true while the tablet is up
//   cam         the camera the tablet should show, 0 to 8, or -1 to leave it as it is
//
// `body` (what read is given) tells the source what it may need to know: body.holding (the thing in the hand, or -1),
// body.hidden, body.yaw, body.pitch, body.x, body.z.
//
// A source is { name, start(seed), stop(), read(body, session) }: start at the start of a night, stop at its end.
// Three sources fill this: the keyboard and mouse (below), the scripted player (bot.js), and later the VR sticks.
// A new source takes over with game.setSource(source) (src/game/game.js), at the title or in the middle of a night.
// Nothing else in the game reads a key, a button or a stick.

export function blankIntent() {
  return { move: [0, 0], turn: [0, 0], pace: 'walk', crouch: false, flashlight: true, use: false, grab: false, throw: false, tablet: false, cam: -1 };
}

// Keyboard and mouse: W A S D, mouse look, Shift runs, Ctrl sneaks, C crouches (press to go down, press to stand), F flashlight,
// Tab tablet, 1 to 9 cameras, E to use and hold, click to grab and to throw.
export function makeKeyboardMouse(canvas, { look = 0.0022 } = {}) {
  const keys = new Set(), fresh = new Set();     // fresh: pressed since the last read, so a tap between two slow pictures is not lost
  // held: every key that is down, night or not. A night starts with the walking keys that are down already (W held through the
  // click on Start walks at once); the keys that switch something (F, Tab, C, E, 1 to 9) count only from a press in the night.
  // When the window loses the keyboard every key is let go: the page never hears a key come up while it is away.
  const held = new Set(), WALKING = /^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Control(Left|Right))$/;
  let yaw = 0, pitch = 0, flashlight = true, tablet = false, crouch = false, cam = -1, click = false, on = false;
  const down = (e) => {
    held.add(e.code);
    if (!on) return;
    if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
    if (e.repeat) return;
    keys.add(e.code); fresh.add(e.code);
    if (e.code === 'KeyF') flashlight = !flashlight;
    if (e.code === 'Tab') tablet = !tablet;
    if (e.code === 'KeyC') crouch = !crouch;
    const d = /^Digit([1-9])$/.exec(e.code); if (d) { cam = Number(d[1]) - 1; tablet = true; }
  };
  const up = (e) => { keys.delete(e.code); held.delete(e.code); };
  const move = (e) => { if (on && document.pointerLockElement === canvas) { yaw -= e.movementX * look; pitch -= e.movementY * look; } };
  const press = (e) => {
    if (!on) return;
    if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.(); return; }
    if (e.button === 0) click = true;
  };
  addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', () => { keys.clear(); held.clear(); });
  addEventListener('mousemove', move); canvas.addEventListener('mousedown', press);

  return {
    name: 'keyboard and mouse',
    // a night starts with the flashlight on, the tablet down, standing
    start() { on = true; try { canvas.requestPointerLock?.()?.catch?.(() => {}); } catch { /* no mouse to take: the next click asks again */ } keys.clear(); fresh.clear(); for (const k of held) if (WALKING.test(k)) keys.add(k); yaw = pitch = 0; flashlight = true; tablet = false; crouch = false; cam = -1; click = false; },
    stop() { on = false; keys.clear(); if (document.pointerLockElement === canvas) document.exitPointerLock?.(); },
    read(body) {
      const i = blankIntent();
      const has = (...c) => c.some((k) => keys.has(k) || fresh.has(k));
      i.move[0] = (has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0);
      i.move[1] = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0);
      i.turn[0] = yaw; i.turn[1] = pitch; yaw = pitch = 0;
      i.pace = has('ShiftLeft', 'ShiftRight') ? 'run' : has('ControlLeft', 'ControlRight') ? 'sneak' : 'walk';
      i.crouch = crouch; i.flashlight = flashlight; i.tablet = tablet; i.cam = cam; cam = -1;
      i.use = has('KeyE');
      if (click) { if (body.holding >= 0) i.throw = true; else i.grab = true; click = false; }
      fresh.clear();
      return i;
    },
  };
}
