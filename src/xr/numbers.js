// Every number VR adds, in one table.
// The three paces (sneak 1.0, walk 2.0, run 4.0 m/s) are NOT here: they are the rules' (config/rules.json, `player`).
// The body's width is the walker's (0.22 m, src/game/player.js), repeated here so both use the same collision.
// Nobody has worn a headset for any of this. Every number below is a first value from common practice in VR games,
// and whether it is comfortable is UNKNOWN until Brandon plays. Change them here, or for one visit in the address:
// ?xrturn=snap  ?xrturnspeed=120  ?xrsnap=45  ?xredge=1
export const XR = {
  stick: {
    dead: 0.15,        // tilt under this is no tilt (0..1): a stick at rest is never exactly 0
    walkAt: 0.7,       // left stick: tilt from `dead` to here sneaks, from here up walks; a click runs until the stick is let go
  },
  turn: {
    mode: 'smooth',    // 'smooth' or 'snap' (the option)
    smooth: 90,        // degrees a second at full tilt of the right stick
    snap: 30,          // degrees in one snap
    snapAt: 0.7,       // tilt that makes one snap
    snapAgain: 0.3,    // the stick must come back under this before the next snap
  },
  crouch: {
    share: 0.75,       // the eyes under this share of the player's standing eye height count as a crouch
    stickTo: 0.6,      // a right-stick click lowers the view to this share of the standing eye height (and a second click raises it)
    time: 0.12,        // seconds that lowering takes
    standingFloor: 1.0, // m: a standing eye height under this is not believed (the headset was put on sitting or lying down)
  },
  body: {
    radius: 0.22,      // m, half the body's width on the free grid (the walker's own number)
    stepMax: 0.05,     // m: a real step is followed in pieces no longer than this, so the body never jumps a thin wall
  },
  dark: {              // the picture goes black when the head goes where the body cannot follow (see body.js)
    wallFrom: 0.16,    // m from the head to a wall: the darkening starts
    wallTo: 0.07,      // m from the head to a wall: black (the nearest thing drawn is 0.05 m from the eye)
    leanFrom: 0.45,    // m from the body to the head, over low furniture: the darkening starts
    leanTo: 0.6,       // m from the body to the head: black
    time: 0.1,         // seconds from clear to black when the head passes behind a wall at one go
  },
  edge: {              // a darkened edge of the view while the sticks move it: an option, OFF unless Brandon asks
    on: false,
    open: 0.55,        // share of the view left clear when on
  },
  hand: {
    reach: 0.35,       // m: a hand this near a thing can take or use it
    throwOver: 0.1,    // s: a throw's speed is the hand's speed over this long before letting go
  },
};

// options for one visit, from the page's address
export function readOptions(search = (typeof location !== 'undefined' ? location.search : '')) {
  const p = new URLSearchParams(search);
  if (p.get('xrturn') === 'snap' || p.get('xrturn') === 'smooth') XR.turn.mode = p.get('xrturn');
  if (+p.get('xrturnspeed') > 0) XR.turn.smooth = +p.get('xrturnspeed');
  if (+p.get('xrsnap') > 0) XR.turn.snap = +p.get('xrsnap');
  if (p.get('xredge') === '1') XR.edge.on = true;
  return XR;
}
