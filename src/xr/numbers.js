// Every number VR adds, in one table.
// The three paces (sneak 1.0, walk 2.0, run 4.0 m/s) are NOT here: they are the rules' (config/rules.json, `player`),
// and so are the body's width, the reach of a use and the speed of a throw (`hand`): the game's body decides those.
// Nobody has worn a headset for any of this. Every number below is a first value from common practice in VR games,
// and whether it is comfortable is UNKNOWN until Brandon plays. Change them here, or for one visit in the address:
// ?xrturn=snap  ?xrturnspeed=120  ?xrsnap=45  ?xredge=1  ?xrbuzz=0  ?xrhideeye=0  ?xrlight=left  ?xrseat=seated  ?xrway=0
// What the player sets for himself (how the view turns, the darkened edge, the buzz, which hand holds the flashlight, seated or
// standing) is on the settings board of the title (settings.js) and is kept in the browser from one visit to the next.
// In the headset the same five are rows of the tuning board (tune.js): "Snap turn", "Smooth turn, degrees a second",
// "Snap step, degrees", "Darkened edge while a stick moves the view" and "Buzz on reach and Statue hold".
import { ampLayout } from '../game/amp-layout.js';

// A lateral bar needs room for the entire slide, not just the grip.
// Reserve its stroke, measuring the lip from each opening's lower edge.
const slideSill = () => ({
  gap: 0.01, aspect: 10, height: 0.06, least: 0.0225, inside: 0.965, belowGrip: 0.515,
  rail: { far: 0.665, turn: 31, back: 29, wing: 73, slide: true },
});
// A straight push projects a narrower stroke than a sideways slide.
const pushSill = () => ({
  gap: 0.01, aspect: 10, height: 0.06, least: 0.0225, inside: 0.95, belowGrip: 0.68,
  rail: { far: 0.625, turn: 22, back: 20, wing: 54 },
});

export const XR = {
  stick: {
    dead: 0.15,        // tilt under this is no tilt (0..1): a stick at rest is never exactly 0
    walkAt: 0.7,       // left stick: tilt from `dead` to here sneaks, from here up walks; a click runs until the stick is let go
  },
  turn: {
    mode: 'smooth',    // 'smooth' or 'snap' (the option): in the headset the row "Snap turn" of the tuning board (tune.js, R102); in the address ?xrturn=snap
    smooth: 90,        // degrees a second at full tilt of the right stick
    snap: 30,          // degrees in one snap
    snapAt: 0.7,       // tilt that makes one snap
    snapAgain: 0.3,    // the stick must come back under this before the next snap
  },
  crouch: {
    share: 0.75,       // the eyes under this share of the player's standing eye height count as a crouch
    time: 0.12,        // seconds a right-stick click takes to lower the view (and a second click to raise it).
                       // How far it lowers is the rules' own: their crouched eye over their standing eye (1.0 / 1.62 of the player's height)
    standingFloor: 1.0, // m: a standing eye height under this is not believed (the headset was put on sitting or lying down)
  },
  follow: {            // real steps: the game's body is asked to walk after the head (body.js)
    from: 0.12,        // m from the body to the head: the body starts after it (under this a sway of the head moves nothing)
    to: 0.02,          // m: near enough, the body stops
    walkAt: 0.2,       // m behind: it follows at a walk (nearer than this at a sneak)
    runAt: 0.35,       // m behind: it follows at a run
  },
  dark: {              // the picture goes black when the head goes where the body cannot follow (see body.js)
    wallFrom: 0.16,    // m from the head to a wall: the darkening starts
    wallTo: 0.07,      // m from the head to a wall: black (the nearest thing drawn is 0.05 m from the eye)
    leanFrom: 0.45,    // m from the body to the head, over low furniture: the darkening starts
    leanTo: 0.6,       // m from the body to the head: black
    time: 0.1,         // seconds from clear to black when the head passes behind a wall at one go
    cut: 0.3,          // seconds the picture takes to come up from black after a cut. A cut is whenever the game, not the player,
                       // moves the body: a night starts, into and out of a hiding spot, dawn at the front doors, back to the title
  },
  edge: {              // a darkened edge of the view while the sticks move it: an option, OFF unless Brandon asks
    on: false,         // in the headset: the row "Darkened edge while a stick moves the view" of the tuning board; in the address ?xredge=1
    open: 0.55,        // share of the view (up and down) left clear when on
    time: 0.15,        // seconds the edge takes to darken and to clear
  },
  hand: {
    reach: 0.35,       // m, measured on the map: the left hand this near a thing can take or use it
                       // (a thing in the middle of a piece of furniture: `handReach` below adds the rules' own lean)
  },
  buzz: {              // free hand: entering reach. Flashlight hand: stopping a charging Statue.
                       // Pulse once on contact, not while held (hands.js).
    on: true,          // headset: "Buzz on reach and Statue hold"; address: ?xrbuzz=0
    strength: 0.5,     // 0 to 1, of the most the controller gives
    time: 40,          // ms
                       // First values. Whether it is felt at all, or is too much, is UNKNOWN: nobody on the build has a headset, and the
                       // emulated controller only says that it was asked
  },
  point: {             // Glove pose only. Button contact is still measured by fix.in, press and through.
    near: .13, far: .23,  // m from the closest cap: fully pointing, then back to the player's normal grip
    rest: .88, thumb: .55,
  },
  dial: {              // Workshop: pinch the lower rim at the middle of the quarter turn.
    curl: [0.30, 0.70, 0.81],              // index, other fingers, thumb
    offset: [-0.030, -0.0852, 0.048],      // m from the centre of the knob face
    pitch: 33.7, yaw: 29.5, roll: 21.7,   // degrees, ZYX, before mirroring
    middle: -45,                            // knob angle in degrees
  },
  caseKey: {           // Pinch the 18 mm bow from below so the cuff stays clear at the end of the turn.
    curl: [.39, .91, .82],
    offset: [-.022668, .003561, .101403],  // m from the key grip in the lock's frame
    pitch: 3.8796, yaw: 47.2163, roll: -105.9389, // degrees, ZYX, before mirroring
  },
  ampPlug: {           // Take the red rim from the side, clear of the lead and the open hatch.
    curl: [.22, .80, .96],
    offset: [-.041384, -.063920, .075852], // m from the moving plug centre, in the wall frame
    pitch: 44.8314, yaw: 31.7716, roll: 6.2671, // degrees, ZYX, before mirroring
    reach: {           // Open fingertips beside the rim, not through the socket.
      offset: [-.032122, -.098523, .106177],
      pitch: 36.066, yaw: 35.593, roll: -5.509,
      dip: .05,        // m below the straight blend as the fingers unfold
    },
  },
  cups: {              // (R597, a TRIAL) the mugs of the office shelf in the glove of the hand that takes (hands.js, cupFit). The glove is
                       // drawn level, palm down, in one gesture, and the lowest point of that gesture stands `gap` over the crest of the
                       // top mug; the rest of it is over the crest's plane, beside the stack. The controller's frame, the thing and the
                       // source are as they were: only the glove's own shape is moved, and only for this thing
    on: true,
    codes: ['N10', 'N31'],
    curl: [0.45, 0.45, 0],   // the gesture: the first finger, the other three, the thumb (0 open to 1 closed)
    roll: -90, pitch: 0,     // degrees: the glove's own frame about its z (-90: palm down), then about x
    yaw: 80,                 // degrees: the glove's turn from the ray's (the other way with the hands changed over)
    at: 313,                 // degrees, atan2(z, x) in the frame of the ray's yaw: where on the crest the lowest point stands
    gap: 0.00005,            // m over the crest
    crest: { r: 0.068, sides: 12 },   // the top mug's rim: straight sides, a corner at 0 of the mugs' own frame (MEASURED, mugs.glb)
    clear: { away: 0.3, drop: 0.2, steps: 240 },   // let go: the gesture stays until the stack is this far off (m, level; m, under) or this long (body steps)
    ease: 24,                // pictures from the gesture back to the hand as it is
    lead: {                  // (R599, a TRIAL, B) a fast swing toward the glove: the contact slides round the crest, out of the way the stack will leave by
      on: true,
      speed: 0.065, most: 0.2,   // m a body step, of the carried stack: slower is no swing (walking, a wind-up); faster is no hand (the rig turned, the tracking jumped)
      clear: 135, over: 5,   // degrees round the crest from the way of the swing: from `clear` to `over` past straight behind, the contact stays where it is
      turn: 45,              // degrees a body step, at most, that the contact slides
      twist: 0,              // how much of the slide the glove turns about itself as well (0: it is only moved; 1: it goes round the stack as one)
    },
  },
  hands: {             // which hand does what (the settings board of the title, settings.js; the lead's mail 249)
    light: 'right',    // 'right' or 'left': the hand that holds the flashlight. The other hand takes, throws, uses and fixes, and
                       // carries the tablet. Everywhere else in src/xr/ "the right hand" is the hand of the flashlight and "the
                       // left hand" the hand that uses: with 'left' here input.js hands the two controllers over the other way
                       // round (the trigger, the grip and the two face buttons of each; the sticks stay: left walks, right turns),
                       // and hands.js draws each shape as its mirror picture. In the address: ?xrlight=left
  },
  torch: {             // the flashlight in the hand, the model itself (R325: the one copy of the kind torch, src/world/copies.js)
    up: 0.150,         // m: the middle of its lens over its foot point (the tail cap), and
    ahead: 0.050,      // m ahead of it. Not mine: the two numbers of that file's own note, kept here so that the lens stands
                       // where the controller's pointing ray starts and the game's light leaves. If the model changes, they change there first
    // The glove on it (R336; the gloves are the Play settings builder's, src/world/hands.js):
    inHand: [-0.032, -0.076, -0.02],   // m: the torch's foot point in the frame of the hand that holds it (the palm's middle at the
                       // origin, the fingers along -z, y up; the right hand's, its palm to -x). STATED by the gloves' maker, from pictures
                       // only. MEASURED against the model's grip (18 mm about its line), tools/xrglove.mjs: the palm lies on it (0.1 mm)
    fist: 0.65,        // nominal closure; the index follows the trigger from finger to fist
    finger: 0.5,
    thumb: 1,
    // Additional curl per joint from knuckle to pad, only for the lamp.
    // Bend more at the knuckle and less in the middle so the fingers wrap
    // the 18 mm radius instead of touching it at the tips of a loose claw.
    wrap: {
      thumb:  [.24,  .12,  .48],
      index:  [.31, -.36, -.09],
      middle: [.31, -.25, -.09],
      ring:   [.31, -.33, -.07],
      little: [.29, -.44, -.18],
    },
  },
  seat: {              // seated or standing (the settings board; the lead's mail 249)
    mode: 'standing',  // 'standing': the eye is at the player's own height (1 unit is 1 metre), as it has been.
                       // 'seated': the floor of the headset is raised once, under black, by what the head lacks to the rules' own
                       // standing eye (config/rules.json, hand.eye: 1.62 m) at the moment the row is pressed, or at the first
                       // picture of a visit that starts seated. After that the head moves the eye as it does standing. A stick
                       // crouch lowers the view by the same share as standing. In the address: ?xrseat=seated
                       // Whether that height feels right to a seated player is UNKNOWN: nobody on the build has a headset
    most: 1.2,         // m: the floor is never raised by more than this (a headset lying on a table at the moment of the choice)
  },
  settings: {          // the settings board of the title (settings.js)
    key: 'horror-vr-game.vr.settings',   // the one key it is kept under in the browser (localStorage). Read when a headset comes
                       // on and never else: a recording (capture) and a flat page, whatever its Play setting, never read it
    width: 1.1, height: 0.62, far: 1.3, up: -0.08,   // m: the board; `far` in front of the head, `up` above the eyes
    turnAway: 60, walkAway: 0.8,                     // put down again after the head has turned this far (degrees) or gone this far (m)
    snap: { step: 15, min: 15, max: 90 },            // degrees: one step of the row, the least and the most it sets
    smooth: { step: 15, min: 30, max: 180 },         // degrees a second: the same (as the tuning board's rows have them)
                       // the stick's tilt and its going on while held are the tuning board's (`tune.tilt`, `tune.again`, `tune.every`)
  },
  swing: {             // a throw is the left hand's own swing (input.js); the most a throw may have is the rules' (hand.throwMax)
    over: 0.06,        // s: the hand's speed is taken over this long before it opens (about 5 pictures at 90 a second)
    late: 0.1,         // s: a picture that comes later than this after the one before breaks the swing: where the hand is then is known, how fast
                       // it moves is not, and a thing let go at it falls (R83). So a headset that draws fewer than 10 pictures a second cannot throw
    gain: 1,           // the thing leaves at the hand's speed times this (1: as fast as the hand)
  },
  fix: {               // a fix done by the hand itself (fix.js; the lead's mail 248 of Dec 14). The rules stay the night's: the game still
                       // sees its one `use` and counts its own seconds. These numbers only say when the hand makes that `use` true.
                       // First values, chosen by the VR builder, Dec 14, 2026. Whether a real hand finds the handle, and whether lifting
                       // it for the rules' seconds is comfortable, is UNKNOWN until Brandon plays: nobody on the build has a headset.
    grip: 0.12,        // m, in space (not on the map): the left hand this near the handle at the picture its grip closes takes hold of it
    hold: 0.2,         // m, in space: a hand that holds and gets further than this from the way the handle still has to go (from
                       // where it is drawn to its top) has let go of it. A hand that lifts faster than the lever rises keeps hold
    slack: 0.03,       // m: a lever: the hand may be this far under the handle and still be lifting it
    lead: 1.5,         // the drawn piece comes after the game's own count at up to this many times the speed the count gives
                       // it (the rules count four times a second; the piece is drawn every picture and does not jump)
    trip: 0.15,        // s: how long the drawn piece takes to fall back the whole way when the fault breaks
    seen: 8,           // m on the map: a piece is drawn only while the head is this near it. A piece is 2 to 8 shapes, and each shape
                       // is two draw calls in a two-eye picture; the budget of the setting `quest` is 200 (config/showcase.json, tiers.quest.budget.calls)
    pressPrompt: .7,   // m on the floor to Reset, the dial or handset. Tracked contact wins sooner.
    keypadPrompt: .72, // m to the farthest key. At the aisle stop, Enter is .711 m away before the 6 mm press.
    tapPrompt: .88,    // m on the floor to the tap. The counter stops the guard about .83 m from the spindle.
    press: 0.05,       // m: a button: the tip of the left hand's first finger this near the button's middle line is on it
    in: 0.006,         // m: a button counts as pressed once the tip is this far past its face at rest
    through: 0.12,     // m: a tip further in than this presses nothing (a hand held through the wall)
    travel: 0.015,     // m: how far a button's cap goes in under the finger
    ring: 0.0015,      // m: how thick the lit ring is that is drawn round the night's own button while the count is in it (R320: a
                       // room's button has no light of its own; of two or four, the ring says which). Its radius is taken from
                       // the room's own body as it is built (how far the body reaches from its line of travel) and `ringGap`
                       // more; a job's `ring` is the radius used only where that body cannot be measured
    ringGap: 0.004,    // m: how far the ring stands clear of the room's button all round (STATED: a first value; the round
                       // buttons had 4 mm from xr-39 on, a square key is measured to its corner)
    tip: [0, 0.032, -0.115],   // m: the end of the left hand's first finger, open, in the hand's own frame (to the right, up, back: hands.js draws it there)
                       // That is the stand-in's finger (the blocks, drawn until the gloves have come and if they do not come).
    tipGlove: [0.021, 0.032, -0.110],   // m: the same end on the glove (R336), open: 21 mm to the palm's side, 5 mm shorter. MEASURED from
                       // the glove's own file with the fingers as the open hand has them (tools/xrglove.mjs: 0.0207, 0.0321, -0.1101)
    behind: 8,         // degrees: a knob or a wheel: the hand may have turned this much less than the piece has since it took it, and
                       // still be turning it (as `slack` for a lever). A hand that does not turn is left behind by this much
                       // (the wheel, a TRIAL, the lead's mail 915: less than the fault's count is on from where the hand has paid
                       // to, so these degrees are spent once for a fault and not once for a grip; fix.js. The number is as it was)
    wrist: 0.12,       // m: a part of the night's own that turns (a room built it; data/rooms.json, own_things, `move`), whose grip is
                       // nearer the part's own axis than this, is turned by the wrist as a knob is (the case key: on its axis; the
                       // tap handle: 0.06 m); one whose grip is this far out or further is a handle the hand goes with along its
                       // way (the case door: 0.578 m; the breaker lever: 0.36 m; as the record had them on Dec 15). The same length as `grip`: a hand that takes such
                       // a grip is at the axis itself. STATED: chosen Dec 15, not measured on a person
    rim: 0.1,          // m, in space: a wheel: a hand takes the rim, and keeps it, within this distance of the rim's circle
    ear: 0.25,         // m, in space: a handset is at the ear while the left grip is this near the middle of the head (the eyes'
                       // middle: a hand that holds a thing to the ear is about 0.1 to 0.15 m beside it). STATED, not measured on a person
    jobs: {            // the faults a hand does itself. Every other fault is the left trigger held within `hand.reach`, as before
      J1: {            // "Open the panel and throw the big lever back up" (data/map.json). (R320) The hand takes the room's own lever
                       // (breaker_lever, room builder C) wherever the night poses it (game.things.grips()), and nothing of mine is
                       // drawn there. These numbers are the plain lever of mine that stands in on a page that holds no such body
                       // (?props=0, ?rooms=0): they are taken from the lever's line in the room's record (data/rooms.json, plant,
                       // own_things J1, `move`: a turn about x from 100 to 0 degrees, the grip at 0, -0.2758, 0.2314 m) and from
                       // where the night poses it (MEASURED with tools/xrfix.mjs, Dec 15: the handle 0.341 m from the wall at both
                       // ends of its way, 0.974 and 1.526 m over the floor)
        kind: 'lever',
        off: 0.11,     // m from the wall's face to the lever's hinge (0.341 m less the grip's 0.2314 m out from the hinge)
        height: 1.25,  // m over the floor: the hinge (the middle between the handle's two ends)
        arm: 0.36,     // m from the hinge to the middle of the handle (the grip is 0.2758 m under and 0.2314 m out from the hinge)
        from: -50,     // degrees over level: where the arm points when the breaker is out (down and out from the wall)
        to: 50,        // degrees over level: where it points when it is thrown back up. The handle goes 0.55 m up between the two
        bar: 0.12,     // m: the handle's width, across the hand
      },
      J5: {            // "Hold the hoist button until the door is down" (Loading dock). The room draws the hoist's button station itself, over
                       // the night's box, which it has taken out (data/rooms/dock.json, own_things J5; pipeline/blender/rooms/dock.py alarm():
                       // the station's face 0.09 m off the wall, its two buttons 4 cm in radius and 2.5 cm proud at 1.61 and 1.75 m). The
                       // room's buttons do not move: a cap of mine sits over the lower one (the door goes DOWN) and goes in under the finger
        kind: 'buttons', off: 0.145, height: 1.61, r: 0.044, deep: 0.03,
        ring: 0.024,   // m: used only where the page cannot measure the room's button (fix.ringGap): hoist_button was 0.02 m in radius (MEASURED in public/props/hoist_button.glb, Dec 15), and 4 mm more
        list: [{ side: 0, up: 0, to: 1 }],
      },
      J10: {           // "Hold silence, then reset" (Lobby): two buttons side by side on the front of the night's fault box
                       // (0.17 m off the wall, 1.03 to 1.47 m up, the tell-tale band from 1.32 m): the left one, silence, for the
                       // fault's seconds but the last; the right one, reset, for the last
        kind: 'buttons', off: 0.2, height: 1.22, r: 0.03, deep: 0.03,
        ring: 0.016,   // m: used only where the page cannot measure the room's buttons: fire_silence, fire_reset were 0.012 m in radius (MEASURED in their files, Dec 15), and 4 mm more
        list: [{ side: -0.07, up: 0, to: 0.8 }, { side: 0.07, up: 0, to: 1 }],
      },
      J11: {           // "Restart the recorder and wait for it to boot" (Security office): one button on the front of the night's box,
                       // held while it boots (the game wants the hold for all of the fault's seconds, by keys as well)
        kind: 'buttons', off: 0.2, height: 1.22, r: 0.035, deep: 0.03,
        ring: 0.011,   // m: used only where the page cannot measure the room's button: recorder_restart was 0.007 m in radius until rooms-b-43 built it again larger (Dec 15), which is why the ring is measured now
        list: [{ side: 0, up: 0, to: 1 }],
      },
      J6: {            // "Key in the reset on the wall panel" (Armour hall): four keys, two by two, on the front of the night's box,
                       // pressed in turn (top left, top right, bottom left, bottom right), a quarter of the fault's seconds each
        kind: 'buttons', off: 0.2, height: 1.2, r: 0.026, deep: 0.03,
        ring: 0.012,   // m: used only where the page cannot measure the room's keys (reset_key_1, _5, _9, _enter; built again by rooms-b-43, Dec 15)
        list: [{ side: -0.04, up: 0.04, to: 0.25 }, { side: 0.04, up: 0.04, to: 0.5 }, { side: -0.04, up: -0.04, to: 0.75 }, { side: 0.04, up: -0.04, to: 1 }],
      },
      J12: {           // "Turn the tap off" (Restrooms). The hand takes the room's own tap handle (tap_handle, room builder B) wherever
                       // the night poses it, and nothing of mine is drawn there: a quarter of a turn about its upright axis, against
                       // the clock for one who looks down on it, in the fault's 2 seconds (data/rooms.json, rest, own_things J12,
                       // `move`: on Dec 15 a turn about y from -90 to 0 degrees, the grip 0.06 m from the axis: turned by the wrist,
                       // fix.wrist). Axis, ends and grip are read from that record and the body's own node each time, not kept here:
                       // the room may build the handle again and the hand follows. It did the same day (rooms-b-44: the record
                       // of the room, data/rooms/rest.json, has a turn about y from 0 to -90, the grip 0.06 m from the axis on the
                       // other side: with the clock for one who looks down on it), and the hand took it so with no change here.
                       // These numbers are the plain tap's head of mine that stands in on a page that holds no such body (?props=0,
                       // ?rooms=0): on the front of the night's fault box (0.17 m off the wall), a quarter of a turn with the clock
        kind: 'knob', name: 'tap', off: 0.17, height: 1.22, r: 0.035, deep: 0.04,
        turn: 90,      // degrees, clockwise as one who looks at the wall sees it (less than 0: the other way)
        start: 0,      // degrees: where the pointer stands while the fault is broken (0: upright)
        long: 1.6,     // the pointer's length in knob widths (a tap's head is a bar)
      },
      J3: {            // "Hold the reset, then turn the dial back" (Workshop): on the front of the night's box a button, held for the
                       // fault's first 3 seconds, and to its right a dial, turned back (against the clock) a quarter of a turn in the last 2
        kind: 'parts', off: 0.2, height: 1.22,
        parts: [
          { kind: 'button', side: -0.07, up: 0, r: 0.03, deep: 0.03, to: 0.6 },
          { kind: 'knob', name: 'dial', side: 0.07, up: 0, r: 0.035, deep: 0.03, turn: -90, start: 90, to: 1 },
        ],
      },
      J4: {            // The wheel valve in Storage (the map's words on Dec 18: "Turn the wheel valve shut with both hands"; the words
                       // are the night's, R402a). A TRIAL (the lead's mail 915, R402b and R410): ONE hand turns it, the hand that
                       // uses, on its rim, a third of a turn clockwise in the fault's 6 seconds; the flashlight's hand is free to
                       // aim and to switch its light. Where a page holds the room's own valve wheel and the night poses it
                       // (data/rooms.json, storage, own_things J4, `move`), the hand takes THAT wheel on its rim and nothing of mine
                       // is drawn (fix.js, adopt): hub, rim and turn are read from the record and the body each time, not kept here.
                       // The row below is the stand-in for a page that holds no such body: a wheel 0.32 m across, flat on the wall's
                       // plane in front of the night's box
        kind: 'wheel', off: 0.24, height: 1.25, r: 0.16, tube: 0.014,
        stem: 0.07,    // m: the wheel's stem, from its hub back to the box's front
        turn: 120,     // degrees, clockwise as one who looks at the wall sees it
      },
      // The four below are things the left grip takes and moves (batch 2c). Their shapes are plain ones of mine, in the headset
      // only, over what the rooms and the night draw standing still; they go when the owners draw the moving parts (R300).
      J2: {            // "Lift the handset, listen, hang up" (Staff room). (R380, rooms-c-36, room builder C) Where the room's wall
                       // phone is on the page and the night poses its handset (data/rooms.json, staff, own_things J2, `move`: on
                       // Dec 15 phone_handset, a turn about x from 0 to 45 degrees that goes back by itself, its grip 0.27 m from
                       // the hinge), the hand takes THAT handset and nothing of mine is drawn: the left grip closes on it on its
                       // base and lifts it up and out along its way, a part of a circle round its hinge (21.1 cm), as the fault's
                       // 4 s are counted. The night has it on its base again when the grip opens and when the fault is fixed. Axis,
                       // ends and grip are read from the record and the body's own nodes each time, not kept here. There is no
                       // stage at the ear then: the room's form has none (the lead's to rule; how it feels is UNKNOWN).
                       // The row below is the stand-in for a page that does not hold the room's phone (?props=0, ?rooms=0, a build
                       // before the room's record is folded): a plain handset of mine hangs on the front of the night's fault box.
                       // The left grip takes it; the first second of the fault's 4 it is lifted to the ear, the next two it is held
                       // there, the last it is hung up again
        kind: 'handset', off: 0.2, height: 1.3,
        size: [0.05, 0.2, 0.045],   // m: the handset, hanging upright (across, tall, deep)
        lift: 0.25,    // the share of the fault's count at which the lifting ends and the listening begins
        back: 0.75,    // the share at which the listening ends and the hanging up begins
      },
      J7: {            // "Swing the case door shut and turn the key" (Antiquities). The hand takes the room's own case door and key
                       // (case_door, case_key, room builder B) wherever the night poses them, and nothing of mine is drawn there
                       // (data/rooms.json, antiq, own_things J7, `move`: on Dec 15 before rooms-b-44 the door a turn about y from
                       // -100 to 0 degrees, its grip 0.578 m from the hinge: a handle the hand goes with, 1.01 m of way; the key a
                       // turn about z from 0 to 90, its grip on the axis: turned by the wrist, against the clock for one who looks
                       // at it). Axis, ends and grip are read from that record and the bodies' own nodes each time, not kept here:
                       // the room may build them again (another opening angle, another key) and the hand follows. It did the same
                       // day (rooms-b-44: the record of the room, data/rooms/antiq.json, has the door from -50 to 0, its grip still
                       // 0.578 m from the hinge: 0.50 m of way), and the hand took it so with no change here. Each has half of
                       // the fault's 3 seconds (the record gives no shares; the night says each part's share and which part the count is in, R369, and the hand takes its word). What follows is the plain leaf and key of mine that
                       // stand in on a page that holds no such body (?props=0, ?rooms=0).
                       // The room leaves a doorway in the wall cases' front for
                       // it, 0.60 m wide between a stile on its north side and a post on its south, from the base (0.88 m) to the top
                       // rail (2.14 m), and says the leaf and the key are not its own (pipeline/blender/rooms/antiq.py). The night's box
                       // stands in that doorway and comes 0.17 m out of the cases' front, so my leaf hangs 0.19 m out, clear of it: a
                       // pane of glass hinged at the post, standing 30 degrees open while the fault is broken, swung shut in the
                       // fault's first 2 seconds; then the key on it, a quarter of a turn in the last. At 30 degrees the leaf's
                       // free edge is 0.49 m from the wall, 0.21 m in front of the middle of a body stood where the map stands it
                       // (0.70 m from the wall); at 40 it would be 0.12 m from it
        kind: 'moves', off: 0.19, height: 1.25,
        parts: [
          { kind: 'leaf', name: 'case door', hinge: 0.3, dir: -1, w: 0.6, tall: 1.22, up: 0.26, glass: true,
            from: 30, to: 0,     // degrees out from the cases' front: open, and shut
            grip: 0.52,          // m from the hinge to the handle (at the piece's height, 1.25 m)
            ends: 2 / 3 },       // the share of the fault's count at which this part ends (`to` is the leaf's angle here)
          { kind: 'knob', name: 'key', rides: 0, side: -0.22, up: -0.13, r: 0.018, deep: 0.035, long: 1.8, turn: 90, start: 0, ends: 1 },
        ],
      },
      J8: {            // "Reach up, pull it shut, drop the latch" (Paintings). The night poses the room's own parts for this fault and
                       // the hand takes those (R320; rooms-c-34, R377): the east leaf of the window, which stands open 50 degrees
                       // into the room while the fault is on and turns shut about its own upright, and the latch on the other
                       // leaf's meeting stile. The leaf's pull is an upright bar, its middle 1.70 m over the floor and 0.74 m from
                       // the hinge: a handle, held by the grip along 0.64 m of way in the first 2 of the fault's 3 seconds (the
                       // record's shares 2 and 1, as the night says them, R369). The latch's knob is 5.5 cm from its pin, 1.89 m
                       // over the floor when the latch stands up and 1.84 m when it is dropped: a knob, turned 75 degrees by the
                       // wrist in the last second. None of that is in this table: it is read from the record each time the night
                       // first poses the parts (data/rooms.json, own_things, move). Whether a seated or a short player reaches the
                       // latch is UNKNOWN (the grip takes it from 0.12 m: from 1.77 m up), and so is whether the open leaf, whose
                       // pull stands 0.56 m further into the room than when shut, is in the body's way.
                       // What follows is the plain rail and latch of mine that stand in on a page that holds no such body
                       // (?props=0, ?rooms=0), 6 cm in front of the wall: a rail across the window at 1.78 m, which the hand
                       // reaches up for and pulls down to 1.52 m in the fault's first 2 seconds (the night's box ends at 1.47 m);
                       // then a latch, pushed 8 cm down in the last. A rail that comes down is a sash and the room's window is a
                       // casement: the stand-in says what the hand does, not how the window is built.
        kind: 'moves', off: 0.06, height: 1.52,
        parts: [
          { kind: 'slide', name: 'window', a: [0, 0.26, 0], b: [0, 0, 0], size: [0.7, 0.05, 0.05], ends: 2 / 3 },
          { kind: 'slide', name: 'latch', a: [-0.045, 0.14, 0.045], b: [-0.045, 0.06, 0.045], size: [0.09, 0.022, 0.03], ends: 1 },
        ],
      },
      J9: ampLayout,
    },
  },
  catch: {             // a catch in the headset: the creature is brought to the head (catchOnHead in index.js), and the light is turned onto it
    light: [0.04, -0.08, 0],   // m to the right of, above and behind the middle of the eyes: where the light shines from, at the creature's
                       // head, for the length of the lunge. Beside the head, where the flat game carries the flashlight (0.22, -0.2, -0.1),
                       // it lit less than half of a head that is 0.44 m from the eyes (MEASURED, xrtest). How it looks in a headset is UNKNOWN
  },
  hide: {              // inside a hiding spot (hide.js): a dark shell stands in the world round the spot, with one opening toward the way out (or the spot's look point, R141)
    far: 0.5,          // m from the spot's place to the opening
    room: 0.6,         // m from the spot's place to the shell's sides and back
    shut: { wide: 1.0, tall: 0.1 },    // m: the opening of a spot with a door or boards round it
    open: { wide: 1.2, tall: 0.16 },   // m: the opening of the others (under, among, behind something soft)
                       // `wide` and `tall` only where config/rules.json has no `stage.hide.band`: with a band the opening is as high as the
                       // page's band and as wide as the page's view, taken as 16 wide by 9 high (hide.js)
    byBand: true,      // false: the opening is the `wide` and `tall` above whatever the rules say, as it was before xr-23. For a before-and-after
                       // picture only (tools/xrhides.mjs --slot sets it on its own page); a player's night never has it false
    soft: 0.05,        // m: round the opening the black comes in over this
    over: { H16: { edge: 0.5 } },  // m above the entry eye. The wolf diorama has tall glass; the old lining cut across the Statue on its return.
    under: { H12: { edge: 0.3, soft: 0.025 } },   // (R635, the lead, Dec 23) by the map's code of the spot: there, and at no other spot, the opening's clear part
                       // reaches down to `edge` m under the level of the eyes (never less far than the band gives: 0.246 m), and the black comes in under it over
                       // `soft` m (never over more than the band gives: 0.046 m). The prompt hangs under the end of that soft edge as before (words.js): its board's
                       // top is 0.335 m under the eye (the band's: 0.302). H12, the campaign tent: with the head 42 degrees to the right the clear part ended 20.0
                       // degrees under level and the black was whole from 23.4, across the Listener's lower face (the lead's picture 1235); now 24.0 and 25.8
                       // (WORKED OUT). At 0.33 m with the band's soft edge the prompt lost letters with the head 3 degrees up (the lead's visit); here the letters'
                       // foot leaves a view that sees 45 degrees down at 5.1 degrees up, looking straight out (WORKED OUT). A real headset's is UNKNOWN. A stand-in until Phase 5
    corner: { H11: { front: 0.2, side: 0.3, over: 0.62, under: 1.15 } },   // (R638, the lead, Dec 23; a trial) by the map's code of the spot: there, and at no other spot, one more pane,
                       // low at the shell's RIGHT FRONT corner: in the front wall and in the right wall, one opening round the corner with no black between. It stands
                       // still: no head, creature or route is asked. `front`, `side`: m along each wall from the corner; `over`, `under`: its clear part's top and foot, m
                       // under the level of the eyes. The black comes in over `soft` on the sides that are not the corner; it is as dim as the opening. H11, the sentry box:
                       // at the Listener's closest drawn pose no pixel of it was seen; its rays met the right wall 0.254 to 0.500 m forward of the spot's place and 0.667 to
                       // 1.100 m under the eye, and the front beside and under the opening (the lead MEASURED, mail 1102). The pane holds those with 0.05 m to spare and lies
                       // under the prompt's board on both walls (hide.js gives no pane where it would not). What the box shows of itself there is UNKNOWN here
    side: {            // (R494, the lead, Dec 20) one more pane, in the shell's RIGHT wall, at a spot named here and at no other. A stand-in
                       // until Phase 5 draws each spot from inside. H2 (under the delivery van; the map's word for its view: "feet, between
                       // the wheels") looks along the van, and its way out and the lane a search comes by lie to its right, where the van
                       // is open under its sill between the wheels. The shell's right wall stood black in front of that strip (the lead
                       // MEASURED it in the emulated headset, level, a quarter turn to the right: 11,289 pixel centres of the left eye and
                       // 11,342 of the right, all blocked by the shell, none by the static dock)
      spots: {         // by the map's code of the spot
        H2: { from: [2.75, 6.45], to: [4.75, 6.45] },   // map m [x, z]: the two ends, on the floor, of the strip that is to be seen (STATED by
                       // the lead: z 6.45 is the line of the spot's way out, x 2.75 to 4.75 lies between the wheels). Its height is the spot's
                       // own: from the floor to its `roof` (H2: 0.5 m, the van's sill). hide.js works the pane out from these, the spot's
                       // place and look, and the shell's size: a hole that stands still in the wall. No head, creature or route is asked
      },
      eyes: 0.063,     // m between the two eyes the pane is worked out for, for a head at the spot's middle that looks square at the wall: the
                       // emulated headset's (tools/xrtest.mjs) and the lead's figures. A player's own is UNKNOWN: 10 mm more widens the
                       // strip's picture on the wall by 2.6 mm at each end (WORKED OUT), less than the soft edge
    },
    dim: 0.25,         // only where config/rules.json has no `stage.hide.dim` (it comes with night-07): how black the pane in the opening is (0 clear, 1 black)
    leanFrom: 0.2,     // m from the body to the head in there: the picture starts to darken (there is no room to lean)
    leanTo: 0.35,      // m: black, before the head could reach the shell
    eye: true,         // (R250, the lead, Dec 13, 12:31 PM MT) the eye in a hiding spot is at the spot's own height, whatever the player's:
                       // at getting in, under the black that is there already, the rig is raised or lowered once by the spot's eye height
                       // less the head's height (the head's at the last step of getting in, not the standing height the rig keeps: it holds
                       // for a seated player, and what is seen when the black lifts is what the page measures). Inside, the head moves the
                       // eye one to one: never pinned, never slowed. At getting out, under that black, the rig goes back.
                       // The spot's eye height: what the game's own hide carries (`eye` at `gb.hides[i]`, R251, night-23: the map's own
                       // where it has one, as H2 lying at 0.3 m, else the rules' standing or crouching eye). The map's word for the
                       // posture is not asked here (R256). A game whose hides carry no height gets the rules' standing eye (`hand.eye`).
                       // false (or ?xrhideeye=0 in the address) turns it off: the eye in a standing spot is then the player's own, and a
                       // low spot (its eye at the rules' crouching eye or under) lowers the rig by the rules' share of the player's standing height, as before xr-28.
                       // How the jump in height under black and a floor that is not the real one feel is UNKNOWN: nobody on the build has a headset
    riseFrom: 0.2,     // m the head has risen over, or sunk under, the spot's eye height: the picture starts to darken (as far as the lean)
    riseTo: 0.35,      // m: black. Nearer where the spot has less room: the picture is black `clear` before the eye reaches what is
                       // over it or the floor, and starts to darken at the same share of that (riseFrom / riseTo). What is over the
                       // eye in a spot is the game's own number (`roof` of its hide, from data/map.json: R264, night-24; H2: 0.5 m,
                       // the sill of the delivery van). A roof that is not over the spot's eye by more than `clear` is not used
    clear: 0.07,       // m: the eye draws from 0.05 m into the picture; black comes this far before a roof or the floor
    handFloor: 0.05,   // m over the game's floor (the lead's ruling of Dec 13, 2:37 PM MT): while a hiding spot has lowered the rig, a hand,
                       // what it holds and the flashlight's light are drawn no lower than this. A player who stands while the game has
                       // the eye low (lying under the van at 0.3 m, the rig 1.4 m down) holds the hands under the game's floor: there a
                       // hand is lost, and so is the light. So the hand rests on the ground, as a lying person's does. Only the height is
                       // held: nothing sideways, and over this height the hand follows the player one to one. It is the lowest corner
                       // of the hand's shape that is held to it (hands.js). Out of a spot, and in one that raises the rig, nothing is done
    turn: true,        // on getting in, under the black, the head is turned to look out of the opening (the page turns its view the same way).
                       // The switch for it is the game's: `stage.hide.turn` in config/rules.json, the row "Turn to the way out on hiding" of
                       // the tuning panel and of the board in the headset (R66, R73); the page reads the same field. This one is only the
                       // address's: ?xrhideturn=0 turns it off for a visit, whatever the field says; then the player gets in facing the back
                       // of the shell and turns round himself. Whether the turn under black is comfortable is UNKNOWN: nobody on the build has a headset
  },
  probe: {             // the probe in the headset (probe.js): the head is stood at fixed places of the probe's walk; nothing glides
    hold: 200,         // pictures drawn from one place before the next (2.8 s at 72 a second; the black and the coming up are part of it)
    black: 12,         // pictures of black at each change of place (0.17 s at 72 a second): the place changes at the first of them
    rise: 22,          // pictures the picture then takes to come up from black (0.3 s at 72 a second, as `dark.cut`)
                       // so each place is seen clear for 166 pictures, 2.3 s at 72 a second (the lead's floor is 2 s). With 1,800 pictures
                       // a lap that is 9 places a lap, twice round, 50 s. How the cuts feel is UNKNOWN: nobody on the build has a headset
    glide: false,      // ?xrprobeglide=1: the walk as the screen walks it, the view moving by itself throughout. Not for a person in a headset
  },
  tablet: {            // the game's tablet in the non-flashlight hand (hands.js)
    up: 0.16,          // m: centre above the grip when raised to read
    caseStow: { side: .36, drop: .42, by: .78 }, // extra metres toward the hip while putting it away at the case
    carry: {           // m in head space: keep a relaxed hand's screen below the path ahead
      side: 0.19, drop: 0.27, depth: 0.57,
      low: 0.11, lifted: 0.01,    // blend out as the over-grip centre approaches eye level
      close: 0.275, extended: 0.36, // or the player reaches forward
      level: 0.28,                // fraction of the tilt back toward the viewing plane
    },
    inside: 38,        // degrees: every corner of the tablet is kept within this of straight ahead, across and up and down, for
                       // both eyes. The emulated headset's eye sees 45 each way; what a Quest 3's eye sees is UNKNOWN here
    eyes: 0.075,       // m: the eyes are taken to be this far apart for that (the wide end, so that it holds for anyone)
    near: 0.3,         // m: the tablet is never drawn nearer than this in front of the head
  },
  way: {               // hiding by hand (way.js; the lead's mail 249 of Dec 14). The rules stay the night's: the game still sees its one
                       // `use` at a spot. These numbers only say when the hand makes it. First values, chosen by the VR builder,
                       // Dec 14, 2026. Whether a real hand finds the edge, outside and inside, is UNKNOWN until Brandon plays.
                       // The places are stand-ins until each room's record gives what a hand takes at its spots (R302).
    on: true,          // off (?xrway=0): the left trigger with the hand at the spot gets in, and the trigger alone gets out, as before xr-38
    in: 0.45,          // m from the spot's way in, toward the spot: where the edge stands. MEASURED on data/map.json, Dec 14: at 21 of
                       // the 23 spots the face of the piece the spot is in is 0.5 m from the way in on that line; the edge stands 5 cm out of it
    high: 1.05,        // m over the floor: the edge of a spot one stands in
    least: 0.4,        // m over the floor: no edge outside stands lower (a spot one gets under)
    hem: 0.2,          // m under the spot's eye: the edge of a spot one gets under whose roof the map does not give
    aside: 0.18,       // m: the edge of a shut spot stands this far to the side of the hand that uses, off the middle line; a leaf or a
                       // cloth is twice this wide
    far: 1.0,          // m on the map: a place for the hand that a room's record gives (`grip` in `own_things`, R354) is taken only this
                       // near the line between the spot and its way in: further off it is a slip of the record, and the stand-in
                       // place stays. (The nine of rooms-b-41 are 0 to 0.2 m from that line: MEASURED on the records, Dec 15)
    onLine: 0.05,      // m: a given place this near the spot's middle line counts as on it (the plain leaf or cloth then lies to
                       // the side away from the hand that uses, as the stand-in's does); further off, it reaches from the place
                       // toward the line, over the opening
    grip: 0.14,        // m, in space: the hand this near the edge when it closes takes it
    pullPrompt: .65, // m across the floor to a moving grip. Tracked contact wins sooner.
    pull: 0.2,         // m: how far the edge is pulled toward the body (shut) or drawn to the side (soft) for the game's one `use`
    hold: 0.3,         // m, in space: a hand further than this from the edge's way has let go
    back: 0.4,         // s: an edge let go before the end falls shut again in this time
    seen: 4,           // m on the map: walking, the edge of the nearest spot within this is drawn (one spot at a time)
    leaf: { tall: 0.5, thick: 0.02 },      // m: the plain leaf or cloth
    bar: { long: 0.24, thick: 0.035 },     // m: the bar a hand takes
    slide: {           // Fit the glove to the ribs, roll for a horizontal squeeze, then mirror for the other hand.
      curl: [.58, .638, 1],
      offset: [-.0317, 0, .0235],
      pitch: 9,
      // Degrees and metres in the rail frame. Open fingers hang on
      // the player's side of the shaft, clear of the van and canvas.
      reach: { pitch: -63, up: .022, back: .074 },
      // Sweep open fingers across the near face of an upright push
      // bar. Keep the heel of the glove clear of the cupboard doors.
      pushReach: { yaw: -45, up: .008, back: .079, releaseFrom: .05, releaseTo: .15, arc: .04, swingClearance: .02 },
    },
    inside: {          // the edge inside a spot, for getting out
      far: 0.35,       // m in front of the spot's place, the way the eyes look out
      under: 0.3,      // m under the spot's eye
      underBySpot: { H13: .415 }, // keep the scaffold slide below the Listener's low pass
      aside: 0.15,     // m to the side of the hand that uses
      least: 0.1,      // m over the height a resting hand is held to (`hide.handFloor`): no lower, so that a hand on the floor takes it
      push: 0.15,      // m: how far it is pushed away from the body (shut) or drawn to the side (soft)
    },
  },
  tune: {              // the tuning panel on a board (tune.js)
    hold: 0.4,         // s: A and B held together this long bring the panel up, and take it away again
    width: 1.1, height: 0.825, far: 1.3, up: -0.1,   // m: the board; `far` in front of the head, `up` above the eyes
    turnAway: 60, walkAway: 0.8,                     // put down again after the head has turned this far (degrees) or gone this far (m)
    tilt: 0.6,         // left stick past this moves a row or changes a number
    again: 0.4,        // s the stick is held before it goes on by itself
    every: 0.12,       // s between two goes after that
  },
  words: {             // the game's screens and prompts, drawn on a board in the world (words.js)
    screen: { width: 1.6, height: 0.9, far: 2.0, up: -0.05, turnAway: 50, walkAway: 0.8 },   // m; the title, the ending line
    closing: { up: 1.25, side: 48, top: 160, pad: 32 }, // above the doorway, clear of the lock and the sunrise
    titleScale: 1.8,   // R663: enlarge only the title face, not its distance, anchor, recenter thresholds or the closing words
    prompt: { width: 0.9, height: 0.225, far: 1.2, up: -0.38, turnAway: 35, walkAway: 0.4, inset: 4 },
    // Keep hunter tips and pickup instructions above the hand. Leave a
    // little vertical slack (metres) as the player stands up with a load.
    // Inset is the clearance from the top of the tighter lens in degrees.
    raised: { up: 0.48, level: 0.18, inset: 7, turnAway: 16, walkAway: 0.22 },
    // At the sarcophagus, stay low on a retreat. Facing the pull, aim
    // through the dark band between the mask and the crest instead.
    aisle: {
      drop: 0.27, floor: 0.3, inside: 0.99, turnAway: 14, walkAway: 0.15,
      lid: { far: 1.2, left: 0, tilt: -4, height: 1.59, face: 0.48 },
    },
    // H2: above the HIDE / CLOSED sign on the walk in, below the
    // half-metre grip when looking down. The sign tops out at 1.52 m.
    vanLine: {
      down: 34, back: 31, inside: 0.94, floor: 0.07, turnAway: 14, walkAway: 0.12,
      minApproachEye: 1.52,
      approach: { far: 1.25, left: 0, up: 0.13, tilt: 6 },
      working: { far: 0.4, left: 0, up: -1.09, tilt: -70 },
    },
    // Clear the TICKETS plaque through the Security window. If the
    // guard looks down, use the lower ledge above the clock, then the
    // space below the desk when looking steeply down at the chair.
    deskLine: {
      down: 32, back: 28, inside: 0.98, floor: 0.26, turnAway: 18, walkAway: 0.22,
      approach: { far: 1.3, left: 0, up: 0.48, tilt: 20 },
      fallback: { far: 1.3, left: 0, up: 0.13, tilt: 6 },
      working: { far: 0.56, left: 0, up: -1.28, tilt: -66 },
    },
    // Clear the amber nameplate on approach and the switches when the
    // guard looks down. Separate pitches keep the text still near the cut.
    panelLine: {
      jobs: ['J1', 'J2', 'J3', 'J5', 'J6', 'J8', 'J9', 'J10', 'J11'],
      down: 16, back: 12, inside: 0.975, floor: 0.26, turnAway: 18, walkAway: 0.22,
      approach: { far: 1.2, left: 0, up: 0.47, tilt: 21 },
      working: { far: 0.75, left: 0, up: -1.04, tilt: -54 },
      // Keep the same anchors until the guard moves, including through
      // a release or "repair complete". A raised window latch and a
      // waist-high lever need different space from a push button.
      stations: {
        J1: {
          down: 14, back: 10,
          approach: { far: 1.2, left: 0, up: 0.56, tilt: 25 },
          working: { far: 1.25, left: 0.68, up: -0.82, tilt: -33 },
        },
        // The low centre line crosses the fingertip on the lower keys.
        // Keep the countdown beside the keypad through the last press.
        J6: { working: { far: 1.24, left: 0.78, up: -0.85, tilt: -34 } },
        J8: { approach: { far: 1.28, left: 0.53, up: -0.2, tilt: -9 } },
        J9: { approach: { far: 1.14, left: -0.18, up: -0.9, tilt: -38 } },
      },
    },
    // R678: leave the open glass door clear. Metres relative to the eyes at placement,
    // angles in degrees. On a downward look, keep the line above the
    // entire swing of the brass pull and the key on the fixed post.
    caseLine: {
      down: 28, back: 22, inside: 0.99, floor: 0.3, slabGap: 0.04, // gap in half-eye heights
      approach: { far: 1.81, left: 1.32, up: -1.31, tilt: -20 },
      working: { far: 1.28, left: 0, up: -0.18, tilt: -8 },
    },
    long: { width: 2.4, height: 1.6, far: 2.2, up: 0, turnAway: 60, walkAway: 1.0 },         // m; a long text: the probe's result (probe.js)
    inSpot: {
      gap: 0.01, edge: 0.03, // m below the opening, m past a corner before moving onto the next wall
      // Metres away from the working hand, then the head angles (degrees)
      // at which the line starts and finishes sliding back under the gaze.
      clear: {
        // The inside bar is 15 cm to the side and 35 cm ahead. Keep the
        // first word beside the bar when looking straight at that grip.
        H11: { offset: 0.06, turn: [18, 40] },
        // The locker looks through the neighbouring bay at a low hunter.
        // Drop below the vents on the turn (metres down per metre away).
        H22: { offset: 0.145, turn: [8, 26], peekSlope: 0.86 },
        H6: { offset: 0.06, turn: [18, 40], peekSlope: 0.86 },
        // The valve aisle comes into view through the wardrobe grille
        // earlier than a locker vent. Clear the low approach on the turn.
        H3: { offset: 0.145, turn: [8, 26], peekSlope: 0.88 },
        // The Lamplighter crosses the dock at head height. Leave room
        // to look up at it without losing the line on either side wall.
        H1: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H4: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H7: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        // The push bars face down the corridor, not out the doors.
        // Drop the warnings below the Listener at the side grilles.
        H8: { offset: 0.145, turn: [8, 26], peekSlope: 0.86 },
        H10: { offset: 0.145, turn: [8, 26], peekSlope: 0.86 },
        H12: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H13: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H14: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H15: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H16: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H17: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H18: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H19: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H20: { offset: 0.145, turn: [8, 26], peekSlope: 0.56 },
        H21: { offset: 0.135, turn: [27, 47], peekSlope: 0.73 },
        H23: { offset: 0.06, turn: [18, 40] },
        H5: { offset: 0.025, turn: [26, 54] },
      },
    },
    coverInset: 3,      // degrees of space above the words when looking down to pull
    sooner: { J1: 18, J2: 18, J3: 18, J5: 18, J6: 18, J7: 18, J8: 18, J9: 18, J10: 18, J11: 18,
      J12: 18, H6: 22, H22: 14, 'corridor#6': 22, 'H21 shut': 14, H18: 14, 'H18 shut': 14, H17: 22, H19: 14, 'H19 shut': 14,
      // The turns from the window and valve end looking down at a brass pull.
      // Bring the controller name back in before it leaves the far eye.
      H20: 14, 'H20 shut': 14, H3: 14, 'H3 shut': 14,
      H4: 14, 'H4 shut': 14, H2: 14, 'H2 shut': 14, H1: 14, 'H1 shut': 14,
      H7: 14, H8: 14, H10: 14, H12: 14, 'H12 shut': 14, H15: 14, H21: 14,
      H13: 14, 'H13 shut': 14, H14: 14, 'H14 shut': 14, H16: 14 },   // degrees before re-anchoring the prompt
                       // (R614) 'corridor#6': a light switch by its room and its place in the map's list (data/map.json, switches[6]: the Service corridor's, x 31.0, y 12.8). Its line lost letters at the eye's edge at 33.1 degrees of turn (the lead's visit, steps 4,568 and 4,569)
                       // (R648, the lead, Dec 23; a trial) 'H21 shut': a hiding spot while it is shut, by its code and the word shut (index.js): the Cloakroom rail with nothing on it, looked at from outside, the hand empty, no timed line, the line shown the body's own. Its line ran past the edge of both eyes at 30 degrees of turn (the lead's replay, step 579). The open rail and every other shut spot keep prompt.turnAway. Off: take 'H21 shut' out
    // (R650, the lead, Dec 23; a trial) ends: while the prompt is about this (the codes of sooner), the board is also put down again when the head has gone and turned so that an end of it stands further off the middle of the view, to the side, than the turn alone may bring it: the turn above and half the board's width as seen from prompt.far (22 + 20.56 = 42.56 degrees at the shut Cloakroom rail). No number of its own. With no travel it is the turn's own rule; travel alone, up to prompt.walkAway, never comes to it (38.8 degrees at most). At that rail 0.4 m of run with 20 degrees of turn left letters outside both eyes (the lead's replay, steps 2641 and 2642; WORKED OUT from those two numbers: an end 51.7 degrees off). Off: take 'H21 shut' out
    // R668: only the open Gilded shrine's own instruction, outside with an empty hand.
    // Use the rail's turn and travel limits; never move the hand or shrink the text.
    // R676: use those same limits for the open upright sarcophagus on the way in.
    // Keep the grip, text size, exit instruction and the rest of the museum unchanged.
    // R687: the same recentering on the run to the wolf diorama pull.
    // When the curtain is gone the turn to the boards still needs the alternative route.
    ends: { J1: true, J2: true, J3: true, J5: true, J6: true, J7: true, J8: true, J9: true, J10: true,
      J11: true, J12: true, 'H21 shut': true, H18: true, H17: true, H16: true, H19: true, 'H19 shut': true, H2: true, 'H2 shut': true,
      H3: true, 'H3 shut': true, H4: true, 'H4 shut': true, H20: true, 'H20 shut': true,
      H7: true, H8: true, H10: true, H12: true, 'H12 shut': true, H15: true, 'H18 shut': true, H21: true, H22: true,
      H1: true, 'H1 shut': true, H13: true, 'H13 shut': true, H14: true, 'H14 shut': true },
    // Text below the opening. Gap in metres beyond the soft edge; heights
    // per metre to the wall. Leave the opening clear even in the safety fade.
    sill: {
      H1: { ...pushSill(), twoRows: true },
      // The wide wardrobe can carry the alarm and the changing push
      // distance on separate rows below the brass grille.
      H3: { ...pushSill(), twoRows: true },
      // Keep the repair and the moving hand below the low patrol gap.
      H4: { ...slideSill(), twoRows: true },
      H7: { ...slideSill(), twoRows: true },
      H8: { ...pushSill(), twoRows: true },
      H10: { ...pushSill(), twoRows: true },
      // Looking up the aisle at an angle can clip the far end. Let the
      // line fit the lens without sliding its near end across the grip.
      H12: slideSill(),
      H13: { ...slideSill(), twoRows: true },
      H14: { ...pushSill(), twoRows: true },
      H15: { ...slideSill(), twoRows: true },
      // The keeper's spring rod stands in front of the glass. Set
      // the line on the lower rail, to either side of its whole stroke.
      H16: pushSill(),
      // Both Antiquities doors look onto the Statue's route. Keep the
      // clock and warning above the push distance, below the opening.
      H17: { ...pushSill(), twoRows: true },
      H18: { ...pushSill(), twoRows: true },
      H19: slideSill(),
      H20: pushSill(),
      // The Listener walks right up to the coats. Put the exit cue
      // under the grip, not across its face when the guard looks down.
      H21: { ...slideSill(), twoRows: true, belowGrip: 0.65 },
      // The guard watches the Lobby through the next bay. Keep the
      // alarm separate from the distance while the push moves away.
      H22: { ...pushSill(), twoRows: true },
    },
    // (R627) level: while the body stands free at this open hiding spot (the game's own focus), the prompt's board is kept no more than this many m over or under its own height under the eye (prompt.up). A stick crouch at the trolley (eye 1.62 to 1.00 m) left it 0.62 m too high: 2.5% over the top of both eyes at 30 degrees down (the lead's tape, seed 425, steps 16,839 to 16,842)
    level: { H9: 0.4 },
    // (R628) over: while the prompt is about this fault (the game's own code of what is in front of the hand), the board's middle stands this many m over the eye, not prompt.up under it, and it is put down afresh when that begins and when it ends. At the Plant room breaker the glove on the lever rose into the usual place near the end of the lift (the lead's picture 1222, seed 425, step 22,275): the handle ends 1.526 m over the floor.
    // A head that looks down more than 30.5 degrees would lose such a board over the top of the eye's picture, so its top edge is held inside it: the board comes down only as far as that asks, with the head, and is back at its place when the head looks up again. It does not move sideways, and nothing is eased
    // Leave the arrows, working glove and signal below the text.
    over: { J1: 0.2, J2: 0.2, J3: 0.205, J4: 0.105, J5: 0.205, J6: 0.205, J7: 0.2,
      J8: 0.205, J9: 0.2, J10: 0.205, J11: 0.205, J12: 0.16 },
    // (R647, the lead, Dec 23; a trial) lifted: the game leaves the timed line for a shut hiding spot (the body's saidAbout 'shut spot') out while the tablet is up and gives it back the moment the tablet is put away (screens.js, leftOut), when the tablet is still drawn on its way down. While that line stands alone, with no prompt, and came back with the tablet drawn, the board's middle stands this many m over the eye, not prompt.up under it, from then until that line ends: it does not come down when the tablet is gone. As with words.over its top edge is held inside the eye's picture.
    // A line that comes up with no tablet drawn, a new or repeated line (the body's saidUntil is another) and a board that also carries a prompt stand where they always did. At the Cloakroom rail (H21) the line came back over Camera 1 and the tablet's buttons (the lead's visit, steps 535 to 550; the line ends at 591). Off: lifted: null
    lifted: 0.2,
    // (R639, the lead, Dec 23; a trial) dock: while the game's tablet is drawn and the prompt is the body's own line for an open fault (its words and the seconds left), the prompt's one board stands just over the
    // tablet's slab where that is when wholly raised (`raised`: its place in what holds it, m: the game's own LOW and AWAY, src/game/tablet.js), square to the head. The raise and the lowering do not carry the board: it stands there from the first picture the tablet is drawn in to the last, whatever the fault. Nothing is written twice. gap: m between that slab's highest corner, as the head sees it, and the board's foot.
    // The board is drawn smaller by as much as it is nearer than prompt.far, and then larger until no stretch of it, across or up, is shorter in either eye's picture than the same stretch of the board in its own place, where an eye sees that (R640: told at a grid of its points, and `spare` times over for what lies between them); it does not shrink while it stands, and wanting more than `most` times it does not dock. Its foot stands `gap` over the higher of the raised slab and the slab as drawn. It takes the place only while all four of its corners are within `inside` of the
    // middle of both eyes' pictures (1 is a picture's edge), and keeps it until one is past `out`; where it cannot, it stands at the head's own heading instead, as high, and stays there in the world until a corner is past `out`. Else, and when the tablet is gone, the board is in its own place, which the usual rules have gone on keeping all the while (R640): nothing is put down afresh. null: no dock, as before R639.
    // WORKED OUT, not seen in a headset: these are a first trial's numbers
    dock: { gap: 0.01, inside: 0.94, out: 1, raised: [0, -0.02, -0.26], most: 1.5, spare: 1.01 },
    startAfter: 1.0,   // s: the title must have been up this long before a trigger starts the night (a trigger held through a catch starts nothing)
    // far: metres in front of the head; up: metres above the eyes (negative is below);
    // a board is put down again in front of the head after the head has turned `turnAway` degrees from it or gone `walkAway` metres
  },
};

// How near the left hand has to be to a thing to throw, measured on the map. `take` is how near the rules want the body to
// take it up (src/game/body.js) and `use` their plain distance for a use (config/rules.json, hand.use). They are the same for
// a thing a body can stand at. For a thing in the middle of a wide piece of furniture the rules add a lean past the nearest
// place to stand, so that the mugs in the middle of the staff room's table are taken from the table's edge; the hand gets
// the same more. Without it the hand had to be 0.90 m out from the middle of the body for those mugs (MEASURED on the map,
// tools/xrreach.mjs); with it 0.55 m. Whether that is easy by hand is UNKNOWN until Brandon plays.
export const handReach = (take, use) => XR.hand.reach + Math.max(0, take - use);

// The stationary carriage and tracked glove must meet at the same height.
export const insideGripUnder = code => XR.way.inside.underBySpot[code] ?? XR.way.inside.under;

// options for one visit, from the page's address
// (`asked`: which of the player's own settings the address named. Those hold for the visit, whatever the browser has kept: settings.js)
export const asked = new Set();
export function readOptions(search = (typeof location !== 'undefined' ? location.search : '')) {
  const p = new URLSearchParams(search);
  if (p.get('xrturn') === 'snap' || p.get('xrturn') === 'smooth') { XR.turn.mode = p.get('xrturn'); asked.add('turn'); }
  if (+p.get('xrturnspeed') > 0) { XR.turn.smooth = +p.get('xrturnspeed'); asked.add('smooth'); }
  if (+p.get('xrsnap') > 0) { XR.turn.snap = +p.get('xrsnap'); asked.add('snap'); }
  if (p.get('xredge') === '1') { XR.edge.on = true; asked.add('edge'); }
  if (p.get('xrbuzz') === '0') { XR.buzz.on = false; asked.add('buzz'); }
  if (p.get('xrlight') === 'left' || p.get('xrlight') === 'right') { XR.hands.light = p.get('xrlight'); asked.add('light'); }
  if (p.get('xrseat') === 'seated' || p.get('xrseat') === 'standing') { XR.seat.mode = p.get('xrseat'); asked.add('seat'); }
  if (p.get('xrhideturn') === '0') XR.hide.turn = false;
  if (p.get('xrway') === '0') XR.way.on = false;
  if (p.get('xrhideeye') === '0') XR.hide.eye = false;
  if (p.get('xrprobeglide') === '1') XR.probe.glide = true;
  // the check's short walk only: a walk of a few pictures cannot hold a place for 200
  for (const k of ['hold', 'black', 'rise']) { const v = p.get('xrprobe' + k); if (v !== null && v !== '' && Number.isInteger(+v) && +v >= (k === 'hold' ? 1 : 0)) XR.probe[k] = +v; }
  return XR;
}
