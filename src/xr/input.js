import { XR } from './numbers.js';
import { BODY_DT } from '../core/time.js';

// The one file between the controllers and the game.
//
// makeInput() reads the sticks, the buttons and the hands once a picture into `wish`.
// makeSource() is VR's source for the game's input interface (src/game/input.js): once every body step the game asks
// read(body) and gets an intent. index.js hands it over with game.setSource() when a headset session starts, and gives
// the keyboard and mouse back on a desktop resume. The body walks, the game picks the thing in front.
//
// Meta Quest Touch controllers, the WebXR standard layout:
//   buttons 0 trigger, 1 grip, 3 stick click, 4 X (left) or A (right), 5 Y (left) or B (right); axes 2 and 3 the stick.
//   left stick   move: light tilt sneaks, full tilt walks, a click runs until the stick is let go
//   right stick  turn (smooth, or snap as the option); a click crouches and a second click stands
//   right trigger  flashlight on and off (it goes off by itself once you are in a hiding spot, R86)
//   left trigger use, and hold it to fix a fault      left grip    take a thing; let go and it flies the way the hand was swinging
//                (a fault of the table `fix.jobs` in numbers.js is not the trigger's: the left hand does what the map's words
//                say at its piece, fix.js. A lever is gripped and lifted; a button is pushed in with the first finger and held;
//                a tap or a dial is gripped and turned by the wrist; a wheel is gripped on its rim and turned, by this hand alone:
//                a trial, the lead's mail 915)
//   right grip   may be closed on the rim of a wheel too (fault J4): it is never needed and earns nothing. Nothing else
//   X            tablet up and down; retry at a report  Y            the next camera, while the tablet is up
//   A            tap during the shift for pause and controls; tap again to resume (X if the flashlight is in the left hand)
//   B            while paused only, tap for smooth or snap turning (Y with the light in the left hand)
//   X / Y        while paused only, quieter / louder (A / B with the light in the left hand)
//   A and B held together  the tuning panel (tune.js); while it is up the left stick and the left trigger are the panel's
//   either trigger at the title starts the night (index.js)
//   Y at the title  the settings board (settings.js); while it is up the left stick and either trigger are the board's
// Which hand holds the flashlight is the player's to set (the settings board; `hands.light` in numbers.js). With the flashlight
// in the LEFT hand the two controllers change places for everything a hand does: the left trigger is the flashlight, the right
// trigger uses, the right grip takes and throws, A is the tablet and B the next camera, X and Y held together the tuning panel,
// B at the title the settings board. The sticks stay as they are: the left one walks, the right one turns. Below, and in every
// other file of src/xr/, "left" is then the hand that uses and "right" the hand of the flashlight.
// The words for these buttons on the title and in the prompts are the game's own (src/game/input.js, WORDS.headset).
// What the source tells the game of the hands, in the world (map metres, y up): `hand` (the left hand), `beam` (the way the
// right hand points the flashlight and where it holds it) and, when the left hand opens, `throw` (the hand's own swing).
// The same two places are what the night lets a hand push with (the leaves of the fire doors, R305): `hand` and `beam.from`.
export function makeInput() {
  const wish = {
    move: { x: 0, y: 0 },      // right and forward, each -1..1, already past the dead zone
    pace: 'still',             // 'still', 'sneak', 'walk' or 'run'
    turn: 0,                   // smooth turn: -1 (left) .. 1 (right), 0 when the option is snap
    snaps: 0,                  // snap turns waiting to be made: +1 right, -1 left each
    crouch: false,             // the stick-click crouch (a real crouch is read from the head, in body.js)
    flashlight: true,
    grab: false, use: false,   // held
    grabR: false,              // the right grip, held (a wheel's rim, fix.js)
    tablet: false, tabletPress: false, // fresh X (A when swapped), not the tablet's open state
    tune: false,               // the held pair of buttons
    settings: false,           // a fresh press of the upper button of the hand that uses (Y): the title's settings board (index.js asks at the title only)
    panel: { on: false, x: 0, y: 0, press: false, any: false },   // while the tuning panel or the settings board is up (index.js sets `on`): the left stick, a fresh pull of the left trigger, and of either trigger (`any`)
    trigger: false, triggerPress: false, // held and fresh pull, outside a panel
    pads: { left: null, right: null },    // roles after swapping: left for reach, right for a flashlight stop
    hands: { left: null, right: null },   // each: { pos, aim (a unit vector), turn (the pointing ray's turn, x y z w), grip, rot (the grip's turn) } in the headset's floor space
    curl: { left: { index: 0, rest: 0 }, right: { index: 0, rest: 0 } },   // how far the trigger and the grip are pulled, 0..1 (the drawn fingers follow)
    // (R575, a TRIAL) the left grip as last really told (the headset's floor space) for the thing the body holds, or null:
    // { thing, steps, grip }. Made by the source at a body step (makeSource, read), moved on at a picture here, drawn by hands.js.
    kept: null,
    swing: { v: [0, 0, 0], speed: 0, far: 0, over: 0 },   // the left hand's swing now: m/s in the headset's floor space, over `far` m in `over` s
    // what happened since the game last asked (a body step may come after several pictures, or several steps after one):
    fresh: { use: false, closed: false, take: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null, last: null, pull: false, pullAt: null, let: false },   // swing: the left hand's swing at the picture it opened; closedR: the right grip closed; useAt, closedAt (R419): where the left grip was (floor space) at the picture the trigger was last down and at the picture the grip closed, null with no left hand then; take: that closing may take up a thing (below, `armed`)
    // (A TRIAL, the lead's mails 874/875; R432) the ORDER of what happened since the game last asked, which the flags above
    // do not say: fresh.last: the left grip's last change, 'closed' or 'opened' (null: none); fresh.pull: `use` began (the
    // trigger was pulled, as told below), pullAt: where the left grip was at the last such picture (null: no place);
    // fresh.let: `use` ended. They are cleared with the others.
    pictures: 0,               // how many times the controllers were read
  };
  const was = {};              // last frame's buttons, to find the moment of a press
  let running = false, snapArmed = true, now = 0, modeWas = XR.turn.mode, lightWas = XR.hands.light;
  // (the lead's mails 817, 823) THE TAKING UP OF A THING ONLY. A controller that was there and is wholly gone (no gamepad of
  // the hand that uses: no button is told) says nothing of its grip, and its coming back closed is not a new squeeze: no
  // thing is taken up by that hand until its grip has been SEEN open from a controller that is there, and has closed after
  // that. armed: that open grip has been seen since the controller was last gone. there: the controller has been read since
  // the last reset (before the trial below, a controller not yet seen at all, the start of a session, had not gone). `fresh.take` is the
  // closing edge that may take a thing up; a controller gone at any picture, with a body step or between two, unsets one
  // that waits. `fresh.closed`, what the pieces of a fault are told (fix.js), the edges (way.js), the trigger, a thing
  // already held and the keys are as they were.
  // (A TRIAL, the lead's mail 839; R413) The start of a session is as a controller that has been gone: `armed` starts false,
  // here and in reset() (index.js calls it on 'enter', and nowhere else). A grip that is closed at the session's first
  // picture, or when its controller is first there, is an old squeeze: the empty hand takes up no thing, no edge and no
  // piece by it or by its opening, until that grip has been SEEN open from a controller that is there (one picture is
  // enough) and has closed after that. A level told while the controller is not there is no open sample (the branch
  // `!L` below arms nothing). A grip that is open at the first picture is armed at that picture: no delay. A thing really
  // in the hand is the game's own: no flag here is asked for it, and the grip opening lets it go, as before.
  let armed = false, there = false;
  // (A TRIAL, the lead's mails 866 and 868; R433) THE TRIGGER OF THE HAND THAT USES, after its controller was wholly gone.
  // A trigger that is down when the controller is back is an old pull, not a press: it is not told as `use` (so it takes no
  // edge of a hiding spot for a hand that carries a thing, asks no use and gets the body neither into a spot nor out of one)
  // until that trigger has been SEEN up from a controller that is there (one picture is enough) and is pulled after that.
  // And a press that waits for its body step (`fresh.use`) is dropped at the picture the controller is gone: the step that
  // comes has no hand to judge it by, and the plain use of the trigger would be told at the place the press was made.
  // armedU: that trigger has been seen up since the controller was last gone. A controller that is there with its place not
  // told is not gone. The thing in the hand is the grip's and is not touched; the flashlight's trigger, the panel's, the
  // title's (`wish.trigger`) and the keys are as they were.
  // (A TRIAL, the lead's mails 874/875; R432) The start of a session and the start of a night are as a controller that has
  // been gone: armedU starts false, `reset` sets it false (index.js, on 'enter') and so does `stale` (the source, when the
  // game starts it: a night's start, and the game giving it the body in a night). So a trigger that is down at the first
  // picture, or that started the night at the title and is still down, is an old pull: one picture up is enough, and a
  // trigger that is up at the first picture is armed at that picture (no delay).
  let armedU = false;
  // (R470) armedF: the flashlight's trigger has been SEEN up, from a controller that is there, since the session began
  // (`reset`, index.js on 'enter'). Until then a trigger that is down is an old pull (it was down when the headset took the
  // night over, or when its controller was first read) and switches nothing; letting it go switches nothing; the pull after does.
  // (R472, the lead's mail 964) The same when its controller is wholly gone within a session (no gamepad of it among the
  // input sources) and is back: a trigger that is down then is an old pull, as the trigger of the hand that uses is (armedU).
  // A controller that is there with its place not told is not gone: its trigger is read as before.
  // And the same after a picture at which the controllers are not read (`away`: the headset off, or its own menu up, where
  // the hands are the menu's): a trigger that is down at the first picture read after it, held since before or pulled
  // meanwhile, switches nothing, and the pull after its letting-go does. One that is up then is read at once.
  let armedF = false;
  // (R473, a trial) THE BOARDS' TRIGGERS, THE TITLE'S TRIGGER AND THE KEYS X AND Y. A button that is down when its controller is
  // back (it was wholly gone: not in the input sources, or with no gamepad) is an old press and not a new one, as the
  // triggers above: before, the picture with no controller read as the button let go, and its coming back down as a press
  // (the settings board wrote its row again, the tablet was put down, the title's trigger started the night after the
  // menu). And the same after a picture at which the controllers are not read (`away`).
  // up[hand][i]: button i (0 the trigger, 4 and 5 the keys; 3 the stick's click, R477 below) of the controller HELD in that hand, whichever hand uses, has
  // been seen up, from a controller that is there, since that controller was last gone, the controllers were last not read,
  // or the session began. One picture with it up arms it, each button of each controller by itself; no step of the body is
  // waited for and no time is counted. A controller that is gone says nothing: no "up" is made of it. A controller that is
  // there with its place not told is not gone. `live`: down AND armed; asked below where `pressed` was, for these only.
  // The held pair of the tuning panel, the grips, `use` and the flashlight are as they were.
  // (R477, a trial) AND THE STICKS' CLICKS (button 3: run on the left stick, crouch on the right, each on the controller HELD
  // in that hand, whichever hand has the flashlight). Before, a stick held down at its controller's return, or clicked while
  // the headset's menu was up, read as a new click: the crouch was toggled (the player stood up) and a walk became a run.
  // Now each stick's click is armed as the buttons above, by itself: one picture with it up, from a controller that is
  // there. What is already so is kept: the crouch stays as it was, and a run that was on stays on through the menu until
  // the stick is centred (nothing here ends it). The sticks' tilt (move, turn, snap) is not asked of this and never held back.
  const up = { left: [], right: [] };
  const trail = [];            // the left hand's last places: { t, p } (seconds of pictures, the headset's floor space)
  const pressed = (pad, i) => !!pad?.buttons[i]?.pressed;
  const edge = (name, now) => { const hit = now && !was[name]; was[name] = now; return hit; };
  const dead = (v) => (Math.abs(v) < XR.stick.dead ? 0 : v);

  // One button between neutral samples on the same controller. A held
  // tablet or camera key on entry isn't a volume request. The tuning
  // chord and presses overlapping on the two hands aren't taps either.
  let pauseSource = null, volumeSource = null, pauseDown = null;
  let centreMove = false, centreTurn = false, openGripR = false;
  function cancelPause() { pauseSource = volumeSource = pauseDown = null; }
  function guideAction(session, paused) {
    let light = null, free = null;
    if (session && !wish.panel.on) for (const src of session.inputSources) {
      if (!src.gamepad?.buttons[4]) continue;
      if (src.handedness === XR.hands.light) light = src;
      else if (paused && (src.handedness === 'right' || src.handedness === 'left')) free = src;
    }
    const lower = pressed(light?.gamepad, 4), upper = pressed(light?.gamepad, 5);
    const less = pressed(free?.gamepad, 4), more = pressed(free?.gamepad, 5);
    if (!light || (upper && !paused) || lower + upper + less + more > 1) { cancelPause(); return null; }
    if (light !== pauseSource || free !== volumeSource) cancelPause();
    if (lower || upper || less || more) {
      const action = lower ? 'pause' : upper ? 'turn' : less ? 'quieter' : 'louder';
      if (pauseDown && pauseDown !== action) cancelPause();
      if (pauseSource) pauseDown = action;
      return null;
    }
    const tap = pauseDown;
    pauseSource = light; volumeSource = free; pauseDown = null;
    return tap;
  }

  // dt: seconds since the last picture, as the game's clock counts them (no more than 1)
  function read(session, frame, space, dt = 0) {
    // SL, SR: the left and the right controller as they are held (the sticks). L, R: the controller of the hand that uses and of
    // the hand of the flashlight (the triggers, the grips, the face buttons, where the hands are): the same two, or the other way round
    let SL = null, SR = null;
    const over = XR.hands.light === 'left', roleOf = (h) => (over ? (h === 'left' ? 'right' : 'left') : h);
    now += Math.min(Math.max(dt, 0), 1);
    wish.hands.left = wish.hands.right = null;
    for (const src of session.inputSources) {
      if (!src.gamepad) continue;
      if (src.handedness === 'left') SL = src.gamepad; else if (src.handedness === 'right') SR = src.gamepad;
      if (frame && space && (src.handedness === 'left' || src.handedness === 'right')) {
        const ray = src.targetRaySpace && frame.getPose(src.targetRaySpace, space), grip = src.gripSpace && frame.getPose(src.gripSpace, space);
        if (ray) {
          const p = ray.transform.position, q = ray.transform.orientation;
          // the way the controller points: -z turned by its orientation
          const ax = -2 * (q.x * q.z + q.w * q.y), ay = -2 * (q.y * q.z - q.w * q.x), az = -(1 - 2 * (q.x * q.x + q.y * q.y));
          const g = grip ? grip.transform.position : p, o = grip ? grip.transform.orientation : q;
          // (R568) gripLost: the controller has a grip space and no place of it is told at this picture, so `grip` above is the
          // ray's place. A controller with no grip space: false, read as before. Asked only by a fault's buttons (fix.js, step).
          wish.hands[roleOf(src.handedness)] = { pos: [p.x, p.y, p.z], aim: [ax, ay, az], turn: [q.x, q.y, q.z, q.w], grip: [g.x, g.y, g.z], rot: [o.x, o.y, o.z, o.w], gripLost: !!src.gripSpace && !grip };
        }
      }
    }
    const L = over ? SR : SL, R = over ? SL : SR;
    wish.pads.left = L; wish.pads.right = R;
    // (R473) see `up`, above
    for (const [h, pad] of [['left', SL], ['right', SR]]) { if (!pad) up[h].length = 0; else for (const i of [0, 3, 4, 5]) if (!pressed(pad, i)) up[h][i] = true; }
    const live = (pad, i) => pressed(pad, i) && !!up[pad === SL ? 'left' : 'right'][i];
    // the hands were changed over at this picture (the settings board): a button that is held now is not a fresh press for the
    // hand it has just become, and nothing that was held goes on being held
    if (XR.hands.light !== lightWas) { lightWas = XR.hands.light; for (const k of ['panel', 'any', 'flashlight', 'tablet', 'cam', 'settings']) was[k] = true; trail.length = 0; wish.kept = null; }
    for (const [name, pad] of [['left', L], ['right', R]]) { wish.curl[name].index = pad?.buttons[0]?.value ?? 0; wish.curl[name].rest = pad?.buttons[1]?.value ?? 0; }
    // The left hand's swing: from where it was `swing.over` seconds ago to where it is now. Read at every picture; kept at the
    // picture the hand opens, for the throw.
    // The speed is known only from pictures near each other (R83). A picture that comes more than `swing.late` s after the one
    // before says where the hand is and not how it came there (it may have moved and be at rest again): the trail starts anew
    // with it, the swing is none, and a thing let go at that picture falls. A picture of no time (the check's held night,
    // between two pictures it asked for) moves the trail's last place and adds none.
    // (R574) A picture at which the grip has no place of its own (gripLost: `grip` is the ray's) is no place of the trail: the
    // trail ends there as with no hand and the swing is none, and it starts anew with the first picture that tells the grip
    // again. A controller with no grip space is never gripLost: as before.
    const S = wish.swing, hl = wish.hands.left;
    if (hl && !hl.gripLost) {
      if (wish.kept) wish.kept.grip = hl.grip;      // (R575) where the grip really is at this picture
      const end = trail[trail.length - 1];
      if (end && now - end.t > XR.swing.late + 1e-6) trail.length = 0;
      if (trail.length && now - trail[trail.length - 1].t < 1e-9) trail[trail.length - 1].p = hl.grip; else trail.push({ t: now, p: hl.grip });
      while (trail.length > 2 && trail[1].t <= now - XR.swing.over) trail.shift();
      const a = trail[0], b = trail[trail.length - 1], over = b.t - a.t;
      S.far = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]); S.over = over;
      S.v = over > 1e-6 && trail.length > 1 ? [(b.p[0] - a.p[0]) / over, (b.p[1] - a.p[1]) / over, (b.p[2] - a.p[2]) / over] : [0, 0, 0];
      S.speed = Math.hypot(S.v[0], S.v[1], S.v[2]);
    } else { trail.length = 0; S.v = [0, 0, 0]; S.speed = S.far = S.over = 0; }
    // left stick: move
    let mx = dead(SL?.axes[2] ?? 0), my = dead(-(SL?.axes[3] ?? 0));
    if (centreMove && SL && !mx && !my) centreMove = false;
    if (centreMove) mx = my = 0;
    const tilt = Math.min(1, Math.hypot(mx, my));
    // while the tuning panel is up the left hand is the panel's: the body stands still and uses nothing
    const P = wish.panel;
    P.x = mx; P.y = my; { const pulled = edge('panel', live(L, 0)); P.press = P.on && pulled; }   // a trigger already held when the panel comes up is not a press
    const trigger = live(L, 0) || live(R, 0), pulled = edge('any', trigger);
    P.any = P.on && pulled;
    wish.trigger = !P.on && trigger;
    // A trigger held on entry isn't live yet. The other trigger must
    // not clock in while the board still says to let go of both.
    wish.triggerPress = edge('title', pressed(L, 0) || pressed(R, 0)) && !P.on && pulled;
    wish.move.x = P.on ? 0 : mx; wish.move.y = P.on ? 0 : my;
    if (P.on || !tilt) { running = false; was.run = live(SL, 3); } else if (edge('run', live(SL, 3))) running = true;
    wish.pace = P.on || !tilt ? 'still' : running ? 'run' : tilt >= XR.stick.walkAt ? 'walk' : 'sneak';
    // right stick: turn
    let tx = dead(SR?.axes[2] ?? 0);
    if (centreTurn && SR && !tx) centreTurn = false;
    if (centreTurn) tx = 0;
    // the way of turning was changed (the row "Snap turn" of the board, tune.js): a stick that is pushed at that moment makes
    // no snap of its own; it must come back to rest first
    if (XR.turn.mode !== modeWas) { modeWas = XR.turn.mode; snapArmed = false; wish.snaps = 0; }
    if (XR.turn.mode === 'snap') {
      wish.turn = 0;
      if (snapArmed && Math.abs(tx) >= XR.turn.snapAt) { wish.snaps += Math.sign(tx); snapArmed = false; }
      else if (Math.abs(tx) < XR.turn.snapAgain) snapArmed = true;
    } else wish.turn = tx;
    if (edge('crouch', live(SR, 3))) wish.crouch = !wish.crouch;
    if (!R) armedF = false;
    if (!armedF) { was.flashlight = true; if (R && !pressed(R, 0)) armedF = true; }
    if (edge('flashlight', pressed(R, 0))) wish.flashlight = !wish.flashlight;
    // (R413, the lead's mail 685) A left hand that is not in this picture (no controller for it, or no place of it) does not
    // open: a grip that was closed stays closed until the hand is back, and is then what the controller says. So no opening is
    // read from a hand that is lost, and none with the swing it had before (the trail above starts anew with the hand). A grip
    // that closes while the hand is lost is read as it was (R419: it takes nothing up, now or when the hand is back).
    // (the lead's mail 861: the two rules together) `armed` (above) is asked of the controller's OWN grip (`level`), as it
    // was: a controller that is there and says open is an open sample, whether its place is told or not; one that is wholly
    // gone disarms. So a grip kept closed through a loss is no squeeze when the hand is back (no closing is read at all), and
    // one that was let go meanwhile opens then and must close again to take anything up.
    const level = pressed(L, 1), grab = wish.grab && (!L || !hl) ? true : level, trig = pressed(L, 0);
    if (!L) { if (there) { armed = false; wish.fresh.take = false; armedU = false; wish.fresh.use = false; wish.fresh.useAt = null; wish.fresh.pull = false; wish.fresh.pullAt = null; } }
    else { there = true; if (!level) armed = true; if (!trig) armedU = true; }
    const use = !P.on && trig && armedU;
    // (R571) For a fault only (the source, below). A picture at which the place of the grip is not told (no controller, no
    // place at all, or gripLost above) is a gap: fresh.gap, until the next step. fresh.blind: the last closing was at such a
    // picture, or one came after it, and is never told to a fault. A controller with no grip space has no gap while its ray is told.
    const lost = !hl || !!hl.gripLost;
    if (lost) wish.fresh.gap = wish.fresh.blind = true;
    // (R593) For the edge of a hiding spot only (the source, below), of gripLost alone: closedLost, pullLost: the last
    // closing, the last pull, was at a gripLost picture, or one came after it. (R594) A hold on an edge is let go by
    // fresh.gap, above: by any picture at which the place of the grip is not told, a controller wholly gone too.
    if (hl?.gripLost) wish.fresh.closedLost = wish.fresh.pullLost = true;
    if (grab && !wish.grab) { wish.fresh.closed = true; wish.fresh.closedAt = hl ? hl.grip : null; wish.fresh.closedLost = !!hl?.gripLost; wish.fresh.take = armed; wish.fresh.blind = lost; wish.fresh.last = 'closed'; }
    if (!grab && wish.grab) { wish.fresh.opened = true; wish.fresh.swing = { v: [...S.v], far: S.far, over: S.over }; wish.fresh.last = 'opened'; }
    if (use) { wish.fresh.use = true; wish.fresh.useAt = hl ? hl.grip : null; }
    if (use && !wish.use) { wish.fresh.pull = true; wish.fresh.pullAt = hl ? hl.grip : null; wish.fresh.pullLost = !!hl?.gripLost; }
    if (!use && wish.use) wish.fresh.let = true;
    wish.grab = grab; wish.use = use;
    if (openGripR && R && !pressed(R, 1)) openGripR = false;
    { const grabR = !openGripR && pressed(R, 1); if (grabR && !wish.grabR) wish.fresh.closedR = true; wish.grabR = grabR; }
    wish.tabletPress = edge('tablet', live(L, 4));
    if (wish.tabletPress) wish.tablet = !wish.tablet;
    if (edge('cam', live(L, 5)) && wish.tablet) wish.fresh.cam = true;
    wish.tune = pressed(R, 4) && pressed(R, 5);
    wish.settings = edge('settings', live(L, 5));
    wish.pictures++;
    return wish;
  }
  function clearFresh() {
    Object.assign(wish.fresh, { use: false, closed: false, take: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null, last: null, pull: false, pullAt: null, let: false });
  }
  function reset() {
    cancelPause(); centreMove = centreTurn = openGripR = false;
    wish.kept = null; running = false; snapArmed = true; armed = false; there = false; armedU = false; armedF = false; wish.move.x = wish.move.y = 0; wish.pace = 'still'; wish.turn = 0; wish.snaps = 0;
    wish.crouch = false; wish.grab = wish.grabR = wish.use = wish.tablet = wish.tabletPress = wish.tune = wish.trigger = wish.triggerPress = wish.settings = wish.fresh.gap = wish.fresh.blind = false;
    Object.assign(wish.panel, { on: false, x: 0, y: 0, press: false, any: false });
    clearFresh();
    trail.length = 0; wish.pads.left = wish.pads.right = null; up.left.length = up.right.length = 0;
    for (const k in was) delete was[k];
  }
  // a picture at which the controllers are not read (the headset is off, or its own menu is up): whatever the hand does
  // meanwhile is not a swing, so the trail starts anew at the next picture that is read (R83)
  // (R472) and the flashlight's trigger has to be seen up again (armedF, above)
  // (R473) and so have the boards' triggers, the title's and the keys X and Y (`up`, above), (R477) and the sticks' clicks;
  // nothing else is unset here (the crouch and a run that is on stay as they are)
  function away() { cancelPause(); trail.length = 0; armedF = false; up.left.length = up.right.length = 0; }
  // (R432, a trial) the game starts the source: a trigger that is down now is an old pull (see armedU, above)
  function stale() { cancelPause(); armedU = false; wish.use = false; wish.fresh.gap = wish.fresh.blind = false; wish.kept = null; }
  function resume(b) {
    // Keep the shift's toggles and any carried object. No stick movement,
    // stored swing, handle travel or button press from reading the guide.
    away(); clearFresh();
    running = armed = armedU = wish.use = false;
    centreMove = centreTurn = openGripR = wish.fresh.gap = true;
    wish.snaps = 0; wish.tablet = b.tablet; wish.flashlight = b.torch;
    wish.grab = b.holding >= 0;
  }
  // armed (the lead's mail 827): told to the source for the edge of a hiding spot and the pieces of a fault, below
  // armedUse (R433, a trial): for the checks; nothing in the page asks it
  return { wish, read, reset, away, stale, guideAction, resume, get armed() { return armed; }, get armedUse() { return armedU; } };
}

// Read before stepping to act on a fresh press, then after stepping to
// describe the next press. Raw levels can explain a blocked button but
// must never start a night: the headset may have arrived with it held.
export function titleControls(wish, steps, away, report) {
  const settled = steps >= XR.words.startAfter / BODY_DT;
  const blocked = away ? 'paused' : wish.panel.on ? 'panel' : wish.tune ? 'tuning' : null;
  const { left: use, right: light } = wish.pads;
  const held = Number(!!use?.buttons[0]?.pressed) + Number(!!light?.buttons[0]?.pressed);
  const level = (present, down) => {
    if (blocked) return blocked;
    if (!present) return 'missing';
    if (down === 2) return settled ? 'both' : 'earlyBoth';
    if (down) return settled ? 'held' : 'early';
    return settled ? 'ready' : 'wait';
  };
  const start = level(use?.buttons[0] || light?.buttons[0], held);
  const retry = report ? level(use?.buttons[4], use?.buttons[4]?.pressed) : null;
  const command = blocked || wish.settings || !settled ? null
    : report && wish.tabletPress ? 'retry' : wish.triggerPress ? 'start' : null;
  return { start, retry, command };
}

// VR's source for the game. body: the fit of the head onto the game's body (body.js); hands: hands.js.
// lightOff: () => is the flashlight to go off once the body is in a hiding spot (the game's `stage.hide.lightOff`, R86)
// The end of the left hand's first finger as hands.js draws it, open, in the headset's floor space: the grip's place and the
// point `v` of the hand's own frame (hands.tip(): `fix.tipGlove` of the glove, `fix.tip` of the stand-in, whichever is drawn),
// turned as the controller points (the hand is drawn at the grip, turned so)
function tipOf(h, v) {
  const [x, y, z, w] = h.turn;
  const cx = y * v[2] - z * v[1] + w * v[0], cy = z * v[0] - x * v[2] + w * v[1], cz = x * v[1] - y * v[0] + w * v[2];
  return [h.grip[0] + v[0] + 2 * (y * cz - z * cy), h.grip[1] + v[1] + 2 * (z * cx - x * cz), h.grip[2] + v[2] + 2 * (x * cy - y * cx)];
}

// fix: the faults a hand does itself (fix.js): for those the grip at the piece, and not the trigger, is the game's `use`
export function makeSource({ input, body, hands, fix, way, onStart, lightOff }) {
  const wish = input.wish;
  let asked = 0, last = null, thrown = null, owed = null;
  // (R413) a thing was to be let go at a step the left hand was not in: it is let fall when the hand is back and open.
  // (A TRIAL, the lead's mails 874/875; R432) It is kept as { thing, steps }: the thing the body held then (its number) and
  // the body's count of steps at which this source is asked next. It is good only for THAT thing at THAT count: the read
  // below drops it where the body holds another thing or none, or has made a step this source was not asked for (the keys
  // had the body meanwhile: they may have thrown the thing and taken it up anew, which the body's state does not say). So
  // it lives across the end of a session and the start of the next only where no body step fell between, and never across
  // an attempt (`start` without a handoff, even if a retry keeps the seed).
  let hung = null;
  let seen = null;                               // the game's body state as last read (the game's own object: it says what the body holds now)
  let night = null;                              // the seed the game started this source with last
  const stepsOf = (b) => (Number.isFinite(b?.steps) ? b.steps : null);
  let phaseWas = 'free';                         // the body's phase at the last read (R86)
  // (R469) told: the body was given `use` at the step before this one. The body takes a press only after a step with no
  // `use` (src/game/body.js). A trigger that was held on at a picture after such a step and is UP by the next step has
  // been let go: that step says so (no `use`), so that the next pull is a press. Before, the held picture was kept for
  // the step (`fresh.use`) as if it were a pull of its own: the step after a letting-go still said `use`, and a pull one
  // step later was lost. A pull made since the last step (`fresh.pull`) is told as before, also one let go again before
  // the step; a trigger that is down at the step is told as before; and where the body was NOT given `use` at the last
  // step (the hand was out of reach then), the held picture counts as it did.
  let told = false;
  return {
    name: 'VR sticks and hands',
    // the title and the prompts name the triggers and the grip: the night's lines for a headset (src/game/input.js, WORDS.headset),
    // for the way round the hands are (R332): the source says the bare word and which hand holds the flashlight, and the night
    // picks the lines. It is asked when the source is set: index.js gives the game the source again after a change of hands.
    words: 'headset',
    light: () => XR.hands.light,
    get sprintHeld() { return wish.pace === 'run'; },
    get stickCrouch() { return wish.crouch; },
    snapDegrees: () => XR.turn.mode === 'snap' ? XR.turn.snap : 0,
    // R333: every hiding spot the hand gets into and out of at its edge (way.js); the night's prompt names the hand and what it does
    atEdge: way ? (code) => way.atEdge(code) : undefined,
    atHandle: way?.atHandle,
    edgeHint: way?.edgeHint,
    // R326 (R301): a fault of the table `fix.jobs` is one the hand fixes itself, at the piece, with no button held. The night's
    // prompt for it is then the map's own fix words and the seconds left
    byHand: fix ? (code) => fix.byHand(code) : undefined,
    // R517: of a fault with two buttons in turn (J10), which one the count is in at the count the night gives (`done`: the
    // share of the fault's seconds that is paid): 0 or 1, as the ring shows it. null: not known, and nothing is guessed
    handPart: fix ? (code, done) => fix.handPart(code, done) : undefined,
    handStageEnd: fix?.handStageEnd,
    handApproach: fix?.approach,
    // a night starts with the flashlight on, the tablet down, standing (as on the keyboard)
    // (R432, a trial) The game calls this at a night's start and also when it gives this source the body in a night that is
    // on (src/game/game.js, setSource: the first picture of a session). A letting-go that waits (`hung`) is dropped with a
    // new night and kept in the same one; a trigger that is down now is an old pull (input.stale).
    // (R470) During a handoff the flashlight, tablet and crouch keep their state. The flashlight
    // stays as the body has it, on or off, and phaseWas is the body's phase at the last read of the source that leaves, so the
    // switching-off in hiding (R86, below) is neither missed nor made twice. With no handoff it is a new night: lit, 'free'.
    start(seed, handoff) {
      phaseWas = handoff?.phaseWas ?? handoff?.phase ?? 'free'; owed = null; told = false;
      if (!handoff || seed !== night) hung = null;
      night = seed; input.stale?.();
      wish.flashlight = handoff ? !!handoff.flashlight : true;
      wish.tablet = !!handoff?.tablet; wish.crouch = !!handoff?.crouch;
      Object.assign(wish.fresh, { use: false, closed: false, take: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null, last: null, pull: false, pullAt: null, let: false });
      onStart?.(seed);
    },
    stop() {},
    // (R413, the lead's mail 685) the headset comes on or goes off: no swing is owed from before.
    // (A TRIAL, the lead's mails 874/875; R432) A letting-go that was still due when the session ended is not forgotten and
    // is not made here: the hand opened with a thing in it at a picture whose step never came (`fresh.opened`), or the hand
    // closed and opened between two steps and the body took the thing up at that step (`owed`). It waits as `hung`, for the
    // thing the body holds now, and falls once, still, when the hand is back open at the very next body step; back closed,
    // the thing is kept (the lead's mail 817). index.js calls this at the end of a session and again at the start of the
    // next: one that waits already is kept as it was written.
    reset() {
      const held = seen && seen.holding >= 0 ? seen.holding : -1, steps = stepsOf(seen);
      if (hung) { if (hung.thing !== held) hung = null; }
      else if (held >= 0 && steps !== null && (owed || wish.fresh.opened)) hung = { thing: held, steps };
      owed = null; wish.kept = null;
    },
    // b: the game's body state (x, z, yaw, pitch, phase, holding, focus, cam). Asked once every body step.
    read(b) {
      // Once the body is in a hiding spot the flashlight is switched off, as a person hiding would, and as the keys do
      // (src/game/input.js; R86): in the step the body is first seen hidden after getting in, not before, so the rules' test of
      // who saw the getting-in is made with the flashlight as the player had it. The right trigger puts it on again inside.
      if (b.phase === 'hidden' && phaseWas === 'entering' && lightOff?.()) wish.flashlight = false;
      phaseWas = b.phase;
      // (R432, a trial) a letting-go that waits is good for the thing it was written for, at the step it was written for
      seen = b;
      { const n = stepsOf(b); if (hung && (b.holding !== hung.thing || n === null || n !== hung.steps)) hung = null; }
      // (R575, a TRIAL) and so is the kept grip: for that thing, at the step this source is asked next, and no other
      { const n = stepsOf(b), k = wish.kept; if (k && (b.holding !== k.thing || n === null || n !== k.steps)) wish.kept = null; }
      const f = wish.fresh, a = body.ask(wish, b);
      // the left hand acts only on what it is near; in a hiding spot the trigger alone gets out
      // the headset's floor space to the world (map metres, y up): a place, and a way
      const s = body.state, c = Math.cos(s.yaw), n = Math.sin(s.yaw);
      const place = (p) => [s.rx + c * p[0] + n * p[2], p[1] + s.ry, s.rz - n * p[0] + c * p[2]], wayOf = (v) => [c * v[0] + n * v[2], v[1], -n * v[0] + c * v[2]];
      const L = wish.hands.left, R = wish.hands.right;
      // A fault the hand does itself (fix.js): the game's `use` is the hand at the piece, gripping it and doing what the map's
      // words say, and the trigger does nothing there. A grip that closed on the piece takes up no thing.
      const byHand = fix?.claims(b) ?? null;
      // a hand's turn in the world: the body's turn about the upright, then the grip's own
      const hy = Math.sin(s.yaw / 2), hw = Math.cos(s.yaw / 2), turned = (q) => [hw * q[0] + hy * q[2], hw * q[1] + hy * q[3], hw * q[2] - hy * q[0], hw * q[3] - hy * q[1]];
      // the hands in the world: the middle of each grip and its turn, and of the left the end of its first finger; and the head (a handset is held to the ear)
      const hs = fix ? { left: L ? { grip: place(L.grip), tip: place(tipOf(L, hands.tip())), rot: turned(L.rot), gripLost: !!L.gripLost } : null, right: R ? { grip: place(R.grip), rot: turned(R.rot) } : null, head: place([s.head.x, s.head.y, s.head.z]) } : null;
      // A hiding spot is got into and out of by the hand on its edge (way.js): the game's one `use` is the hand having done what
      // the spot asks, and the trigger does nothing there. A hand that carries a thing takes the edge with its trigger. With no
      // left hand in the picture the trigger does it as before.
      // (way.step answers null where it has no say: no spot in front of the body or round it, or no left hand)
      // (R419) What the hand is near is asked of the hand at the picture of the press, not of the hand drawn a picture before
      // it. at: the left hand at this step. A trigger that was down at a picture since the last step (f.use) is judged where
      // the hand was at the last such picture, a grip that closed (f.closed) where the hand was at the picture it closed:
      // for a press at this step's own picture that is `at`; for one at a picture between two steps it is that picture's
      // hand, as it was before. A press made with no left hand in the picture is near nothing, whatever comes after.
      const at = L ? place(L.grip) : null, useAt = f.use ? (f.useAt ? place(f.useAt) : null) : at, closedAt = f.closedAt ? place(f.closedAt) : null;
      // (the lead's mail 827) A grip that is closed when its controller comes back from being wholly gone starts no hold: not
      // of the edge of a hiding spot (`fresh` false: way.js takes no edge at that closing), not of a piece of a fault (the
      // closing edge is not told to fix.js), until that grip has been seen open and has closed again (`armed`, `fresh.take`:
      // the same state that keeps it from taking up a thing). The grip's level is told as it is, so a hold that was never
      // ended (the controller gone and back between two steps) goes on. With a thing in the hand it is the trigger that
      // takes the edge, as before; the right grip (the wheel) is as before.
      // (A TRIAL, the lead's mails 874/875; R432) THE EDGE IS TOLD WHAT HAPPENED, IN ITS ORDER, and no longer works it out
      // from the level at two steps. grab: the level now (the grip's; with a thing in the hand the trigger's, or a pull
      // since the last step, so that a tap between two steps is a press as before). closed: a closing since the last step
      // that may take the edge (the grip's `fresh.closed` of a grip seen open, mail 827; the trigger's `fresh.pull`).
      // opened: an opening since the last step (it ends a hold that was on; a closing after it may start another).
      // at: where the hand was at the picture of that closing, in the world (null: it had no place). So a key that came to
      // the edge down, went up and came down again between two steps takes it; one that went up at the picture of the step
      // has let go; a level left from a session that ended closed is nothing; and a closing made out of reach takes
      // nothing when the hand is at the edge by the step.
      // (R593, R594) lost: at a picture since the last step the place of the grip was not told (fresh.gap: gripLost, no
      // place at all, or no controller); a hold that was on is let go. A closing or a pull made at a gripLost picture (the
      // place kept is the ray's), or before one, is told with no place and takes nothing; one made after it, with the
      // place told, takes as before. A controller that was wholly gone takes by `fresh.take`, as before; one with no grip
      // space is never gripLost.
      const pullAt = f.pullAt ? place(f.pullAt) : null;
      const full = b.holding >= 0, byWay = way ? way.step(b, L ? hs : null, { grab: full ? wish.use || f.pull : wish.grab, closed: full ? f.pull : f.closed && f.take, opened: full ? f.let : f.opened, at: full ? (f.pullLost ? null : pullAt) : f.closedLost ? null : closedAt, lost: !!f.gap }) : null;
      // Where the edge has no say (way.step: null), the trigger, as before, but for these (R432, a trial):
      //   the body outside, an OPEN hiding spot in front of it that the hand gets into at its edge, no left hand at this
      //   step: nothing. A trigger pulled while the hand had its place is not a way in once the place is lost (it was
      //   judged, before this trial, where the hand had been). A spot shut for the night is left as it was (the game says
      //   its own line), and so is everything that is not a hiding spot (a switch's tap is judged where it was made).
      //   the body not outside (hidden with no left hand in the picture; on its way in or out): a pull of the trigger since
      //   the last step, told for that one step, and with no left hand only a pull made while the hand had no place. A
      //   level is never told: a trigger held since before the place was lost gets the body out of nothing.
      const edge = !L && way && b.phase === 'free' ? way.claims(b) : null;
      const plain = b.phase !== 'free' ? f.pull && (!!L || !f.pullAt) : edge?.open ? false : (wish.use || (f.use && (f.pull || !told))) && hands.nearFocus(b, useAt);
      const use = byHand ? fix.step(b, hs, { closed: f.closed && f.take && !f.blind, grab: wish.grab, gap: !!f.gap, full, closedR: f.closedR, grabR: wish.grabR })
        : (fix?.step(b, hs, {}), byWay !== null ? byWay : plain);
      const i = {
        move: a.move, turn: a.turn, pace: a.pace, crouch: a.crouch, flashlight: wish.flashlight,
        // (R419, the lead's mail 723) a thing is taken up only into a hand that is in the picture at the step that takes it:
        // a grip that closed in reach and whose hand is gone by this step is dropped with the press (cleared below), and takes
        // nothing when the hand comes back still closed. A thing already held is not let go by that. A fresh press works.
        // (mails 817, 823) nor by the grip of a controller that was wholly gone and came back closed (`fresh.take`, above)
        use, grab: f.closed && f.take && b.holding < 0 && !!L && hands.nearThrowable(closedAt) && !(byHand && fix.holds(b)) && !way?.holds(), throw: false,
        tablet: wish.tablet, cam: f.cam && wish.tablet ? (b.cam + 1) % hands.cameras : -1,
        // the left hand: a thing held is drawn there and leaves from there (R26). With no left hand: beside the body, as on keys
        // (R305, the night's: this hand and the place the beam is held from are two more that push the leaves of the fire doors
        // as a walker does, and no more. A leaf is the night's (src/game/things.js); nothing here turns one)
        hand: at,
        // (R413, the lead's mails 678 and 689) `held`: where the FOOT of the thing in the hand is at this step (hands.footAt):
        // under the hand of this step by the thing's own height as the night says it, and not under the floor. Told at every
        // step a thing is held, at the step it is let go and at the step of the grip (of the thing the hand is offered: if
        // the body takes up another, or finds the place farther from the hand than its thing is tall, it uses none and stands
        // the thing on the hand as before: the body's own test). Never a place kept from an earlier step; none without a hand
        // or where the body tells no height. `hand` stays the hand itself.
        held: null,
        // The flashlight is in the right hand: the beam goes where that hand points, from where it is held, and the rules test
        // the Statue against that and not against the way the body faces (R27). With no right hand: the way the view looks
        beam: R ? { dir: wayOf(R.aim), from: place(R.pos) } : null,
      };
      // The throw is the hand's own swing (R26): the thing leaves the way the hand was moving and as fast (times `swing.gain`),
      // and the game cuts the speed to the rules' own most (hand.throwMax). A hand that opens without moving lets the thing fall.
      // (a hand that closed and opened again between two steps of the game: the thing is taken in this step and let go in the next)
      // (A TRIAL, the lead's mails 874/875; R432) and only that: the letting-go is owed where the hand's LAST change since the
      // last step was its opening. A hand that opened and then closed (the empty hand's ordinary squeeze, seen from a level
      // that was closed before; or closed, opened, closed) has the thing and keeps it.
      const still = { v: [0, 0, 0], far: 0, over: 0 }, open = owed ?? (f.opened ? f.swing ?? still : null);
      owed = i.grab && f.last === 'opened' ? f.swing ?? still : null;
      const taking = i.grab ? hands.offered(closedAt) : -1;
      // (R413, a TRIAL for the lead's mail 852; the night's contract of mails 816 and 846) `want`: with its grab the hand says
      // which thing it was offered where it closed: that thing's number in the body's makers, from 0 (hands.offered, the
      // same question the grab itself was asked a few lines up). The body, its feet moved, still makes its own choice;
      // `want` can only refuse it: where the body's choice is no longer that very thing, nothing is taken at this step, and
      // nothing later either (the grab is the closing itself, told once: a grip kept closed asks nothing again). Nothing
      // here picks a thing or changes the body's choice. With no grab the intent has no `want` at all (left out, not
      // undefined). A grab is never told without an offer, so the number is never one the hand was not offered.
      if (i.grab) i.want = taking;
      if (at && (full || taking >= 0)) i.held = hands.footAt(at, full ? b.holding : taking);
      // (R413, the lead's mail 685) With no left hand at this step nothing is thrown or let fall: the thing stays with the body
      // (the rules hold it beside the body), the swing is forgotten, and no place is told. When the hand is back: closed, the
      // thing is kept; open, it is let fall once, still, from where it hangs then.
      const next = stepsOf(b) === null ? null : b.steps + 1;      // the body's count when this source is asked next
      // (R575, a TRIAL; the lead's job 433) `carry`: a thing ALREADY held, at a step the left grip has no place of its own (no
      // left hand, or gripLost): where its foot is by the grip as it was last really told in this possession (wish.kept),
      // through the rig of this step (hands.footAt, as `held`). { thing, steps: the body's count before this step, foot }.
      // `held` is then null; `hand` is as it was (none, or the ray's place). A grip that is told: no `carry`, and it is kept
      // for the next step. Never for a thing taken up since, after a step this source was not asked for, or from before a
      // start, a reset or a change of hands. Left out (not undefined) where there is none.
      // (the lead's mail after VR 407) A grab told at this step with a grip that is told seeds it for the thing the hand is offered:
      // good at the next step only if the body then holds that very thing. No `carry` at the step of the grab.
      if ((full || taking >= 0) && L && !L.gripLost && next !== null) wish.kept = { thing: full ? b.holding : taking, steps: next, grip: L.grip };
      else if (wish.kept) {
        wish.kept.steps = next;
        const foot = hands.footAt(place(wish.kept.grip), b.holding);
        if (foot) { i.carry = { thing: b.holding, steps: b.steps, foot }; i.held = null; }
      }
      if (!at) { if ((open || hung) && full) hung = { thing: b.holding, steps: next }; owed = null; }
      else if (hung && full) { if (!wish.grab) i.throw = { dir: [0, -1, 0], speed: 0 }; hung = null; if (i.throw) thrown = { ...i.throw, from: i.hand, foot: i.held, ...(i.carry ? { carry: i.carry.foot } : null), far: 0, over: 0, thing: b.holding }; }
      else if (open && full) {
        const w = open, speed = Math.hypot(w.v[0], w.v[1], w.v[2]) * XR.swing.gain;
        i.throw = speed > 1e-3 ? { dir: wayOf(w.v), speed } : { dir: [0, -1, 0], speed: 0 };
        thrown = { ...i.throw, from: i.hand, foot: i.held, ...(i.carry ? { carry: i.carry.foot } : null), far: w.far, over: w.over, thing: b.holding };
      }
      if (!full) hung = null;
      f.use = f.closed = f.take = f.opened = f.cam = f.closedR = f.pull = f.let = f.gap = false; f.swing = f.useAt = f.closedAt = f.pullAt = f.last = null;
      told = !!i.use; asked++; last = i;
      return i;
    },
    get asked() { return asked; }, get last() { return last; }, get thrown() { return thrown; },     // thrown: the last throw given to the game (for the check)
  };
}
