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
//   keep        true: once `use` holds a fault, the hold goes on while it is held and the feet stand still in reach, wherever
//               the view points (the keyboard and mouse, and the scripted player). Left out or false (a headset): a fault is
//               held only while the view is on it
//   grab        true in the step the hand closes on a thing that can be thrown
//   want        left out: the grab takes the body's own choice (body.takeable() at the place the feet end at). Or the number
//               of the thing the hand was offered (its place in body.makers, from 0): the grab takes the body's own choice
//               only if it is that thing, and nothing if it is not (lead mail 816). It never makes the body take a thing
//               (it can only refuse). Left out means the intent has no such field: a `want` that is there and holds
//               undefined is no number and refuses, as null does (lead mail 846)
//               The keyboard and mouse sends the number the last picture offered at the event of the click (R431, below)
//   throw       true in the step the hand lets it fly: along the view, at the speed of config/rules.json hand.throw. Or
//               { dir: [x, y, z], speed }: the way and the speed (m/s, cut to hand.throwMax) of the hand's own swing (R26)
//   hand        null, or [x, y, z]: where the hand that holds a thing is, in the world. The held thing is drawn there and
//               is thrown from there (R26). It is one more pusher of the leaves of the fire doors, as a walker is (R305)
//   beam        null: the flashlight points where the view looks. Or { dir: [x, y, z], from: [x, y, z] }: the way the
//               flashlight points and where it is held, in the world (from may be left out): a headset's right hand.
//               The beam is drawn from there, and the rules test the Statue against it and not against the view (R27).
//               `from` is the other hand: it too pushes the leaves of the fire doors as a walker does (R305)
//               In the world: map metres, y up, as body.x and body.z; a direction may be of any length.
//   tablet      true while the tablet is up
//   cam         the camera the tablet should show, 0 to 8, or -1 to leave it as it is
//
// `body` (what read is given) tells the source what it may need to know: body.holding (the thing in the hand, or -1),
// body.hidden, body.yaw, body.pitch, body.x, body.z.
//
// A source is { name, words, light, byHand, atEdge, start(seed), stop(), read(body, session) }: start at the start of a night, stop at its end.
// R470: a source that takes over a night that is already on (game.setSource) is given start(seed, handoff), with
// handoff = { flashlight, phase, phaseWas }: the body's flashlight and phase as they are, and the body's phase at the last read of
// the source that leaves. It keeps the flashlight as it is given and does not start lit. With no handoff it is a new night.
// `words` is optional: the names of its keys or buttons for the prompts and the title (WORDS below).
// `light` is optional (R332): 'right' or 'left', or a function that gives one: the hand that holds the flashlight. A source whose
// words are the bare word 'headset' gets the headset's lines for that way round of the hands (left out: the flashlight is in the
// right hand, the lines as they always were). It is asked when the source is set: game.setSource(source) again after a change.
// `atEdge` is optional (R333): atEdge(code) says whether the hiding spot with that code (H1 to H23) is one this source's hand
// gets into and out of at the edge of the thing, with no button pressed in the air (a headset: a leaf pulled open, a cloth drawn
// aside, an edge taken). For such a spot the prompt names what the hand does there: AT_EDGE below.
// `byHand` is optional (R301): byHand(code) says whether the fault with that code (J1 to J12) is one this source's hand fixes
// itself, at the piece, with no button held (a headset: a lever lifted, a button pushed in). For such a fault the prompt is the
// map's own fix words and the seconds left, and names no button: FIX_BY_HAND below. Every other fault keeps the line `hold`.
// Three sources fill this: the keyboard and mouse (below), the scripted player (bot.js), and later the VR sticks.
// A new source takes over with game.setSource(source) (src/game/game.js), at the title or in the middle of a night;
// game.setSource(null) gives the intent back to the keyboard and mouse.
// Nothing else in the game reads a key, a button or a stick.

// The words for what the hand does are the source's own (R23): a keyboard says "E" and "Click", a headset "left trigger" and
// "left grip". A source may carry `words`: one of the names below, or a table of its own with the same six lines. With none,
// the keyboard's words are shown. use: the press that acts; hold: the same, held (the button and no verb: three faults' own
// words begin with "Hold", and a prompt is these words, a colon, the fault's words: R103); keep: what is said while a hold is kept with
// the view free (only a source whose intent says `keep` has this line); grab: the pick up and the throw;
// start: the title's line; help: the lines under it; tune: the tuning panel's title, which names the key that shows it (R46;
// left out, the title is the one word "Tuning").
import { BODY_HZ } from '../core/time.js';
import { DISPATCH_BREAK, GETTING_OUT, exitHeading, waitingInCover } from './directions.js';
import { KEYPAD } from './repair-guide.js';

export const WORDS = {
  keys: {
    tabletKey: 'Tab',
    use: 'E', hold: 'E, held', keep: 'Keep E held, stand still, look anywhere', grab: 'Click', start: 'Click to start the night',
    help: ['Mouse: look.  W A S D: walk.  Shift: run.  Z: sneak.  C: crouch.  F: flashlight.  P: pause or resume.', 'E: use, hide or leave cover.  Hold E to fix while standing still.  Click: pick up, then throw.  Tab: tablet.  1 to 9: cameras.'],
    tune: 'Tuning (` hides and shows this, and frees the mouse; click the view to look around again)',
  },
  // the headset, both ways round of the hands (R332): `headset` with the flashlight in the right hand, so that the left hand
  // uses, takes and fixes; `headset, flashlight left` with the two hands changed over. The sticks stay as they are.
  headset: headsetWords('Left', 'Right', 'X', 'Y'),
  'headset, flashlight left': headsetWords('Right', 'Left', 'A', 'B'),
};
// R393 (lead mail 497 of Dec 16, 2026): the keyboard's lines for a page that may not take the mouse (the browser said no, or
// it cannot be asked: a page shown inside another one). The view is then turned by a drag with the left button, and a click
// without a drag picks up and throws. The opening can teach the drag before the player tries it.
WORDS['keys, drag'] = {
  ...WORDS.keys,
  help: ['Drag with the left mouse button: look.  ' + WORDS.keys.help[0].slice(WORDS.keys.help[0].indexOf('W A S D')), WORDS.keys.help[1]],
  tune: 'Tuning (` hides and shows this)',
  look: 'Hold the left mouse button and drag to look around.',
};
// whether a table of words is one of the keyboard's two (the player's own settings are for a keyboard and mouse: screens.js)
export const isKeys = (w) => w === WORDS.keys || w === WORDS['keys, drag'];
// uses: the hand that uses, takes and fixes ('Left' or 'Right'); light: the hand of the flashlight; tablet, board: the buttons
// of the tablet and of the settings board, which are on the controller of the hand that uses
function headsetWords(uses, light, tablet, board) {
  const hand = uses.toLowerCase();
  const pause = light === 'Right' ? 'A' : 'X';
  const changeTurn = light === 'Right' ? 'B' : 'Y';
  const tabletControl = `${tablet}: open/close tablet`;
  const movement = ['Left stick: walk, tilt lightly to sneak, click to run', 'Right stick: turn, click to crouch'];
  const approach = (name, suffix = '') => ({ ['left' + suffix]: `Turn left to ${name}`,
    ['right' + suffix]: `Turn right to ${name}`, ['closer' + suffix]: `Move closer to ${name}` });
  const wait = 'Getting ready for midnight…';
  const unavailable = { paused: 'Shift paused', panel: '', tuning: light === 'Right' ? 'Release A and B' : 'Release X and Y',
    early: 'Release the trigger', earlyBoth: 'Release both triggers' };
  const grip = (part, action, second) => [
    `Grip the ${part} with your ${hand} hand`, action, `Hold ${hand} grip until green`,
    `Open ${hand} grip, then grip the ${part}`,
    ...(second ? [`Release and grip the ${second} with your ${hand} hand`,
      `Squeeze ${hand} grip on the ${second}`,
      second === 'plug' ? 'Pull the plug straight out' : `Turn the ${second} counterclockwise`] : []),
  ];
  return {
    tabletKey: tablet,
    use: `${uses} trigger`, hold: `${uses} trigger, held`, grab: `${uses} grip`, finger: `${uses} index finger`, start: 'Pull a trigger to start the night',
    reachSwitch: `Reach for switch: ${hand} hand`,
    reachBell: `Reach for bell: ${hand} hand`,
    swing: 'Swing and release grip',
    retry: `${tablet}: retry this night`, next: 'Either trigger: new night', settings: `${board}: settings`,
    guide({ mode, smooth, snap }, volume) {
      const stepped = mode === 'snap';
      const current = stepped ? `snap turn (${snap}°)` : `smooth turn (${smooth}°/s)`;
      return {
        hint: `Tap ${pause} to resume`, turn: mode,
        turnHint: `Tap ${changeTurn} for ${stepped ? 'smooth' : 'snap'} turn`,
        volumeHint: volume ? `${volume.words}   ·   ${tablet} ${volume.less}   ·   ${board} ${volume.more}` : null,
        controls: [movement[0], `Right stick: ${current}, click to crouch`,
          `${light} trigger: flashlight`, `${uses} trigger: use switches and lures`,
          `${uses} grip: grab a handle to repair or hide`, `${uses} finger: press buttons and keypad keys`,
          `${tabletControl}. Lift to read. ${board}: next camera`],
      };
    },
    browserHelp: [
      `Before clock-in, press ${board} in VR for turn, seat and hand settings.`,
      'Left stick: walk. Tilt lightly to sneak. Click to run until you let go.',
      'Right stick: turn. Click to crouch or stand.',
      `${light} trigger: flashlight. ${uses} trigger: switches and lures.`,
      `${uses} hand: press buttons. Grip handles to fix, pick up or hide.`,
      `${tablet}: open or close the tablet. ${board}: next camera.`,
      `Lift your ${hand} hand to read. Lowering it leaves the screen lit.`,
      `${pause}: pause or resume. ${changeTurn} while paused: smooth or snap turn.`,
      `Volume while paused: ${tablet} quieter, ${board} louder.`,
    ],
    startCues: { ...unavailable, wait, missing: 'Wake a controller to start',
      held: 'Release the trigger, then pull again', both: 'Release both triggers, then pull one' },
    nextCues: { ...unavailable, wait: 'Preparing the controls…', missing: 'Wake a controller for a new night',
      held: 'New night: release the trigger first', both: 'New night: release both triggers first' },
    retryCues: { paused: '', panel: '', tuning: '', wait: '', early: `Release ${tablet}`, missing: `Wake the ${hand} controller to retry`,
      held: `Release ${tablet}, then press it again to retry` },
    help: [...movement,
      `${light} trigger: flashlight`, `${uses} trigger: use switches and lures`,
      `${uses} grip: pick up or hide`, `${uses} hand: press buttons and turn handles`,
      `${tabletControl}. Lift to read. Still lit when low`, `${board}: settings here or next camera. ${pause}: pause`],
    tune: 'Tuning',
    edge: `${uses} grip on the edge`, edgeFull: `${uses} trigger at the edge`,
    approach: { J2: approach('the handset'), J3: { ...approach('Reset'), ...approach('the dial', 'Dial') }, J6: approach('the keypad'),
      J12: { ...approach('the tap'), stepLeft: 'Step left to the tap', stepRight: 'Step right to the tap' } },
    byHand: { J1: `Lift the lever with your ${uses.toLowerCase()} hand`, J7: [null, 'Turn the key until the light is green'],
      J9: [null, 'Take the plug and pull it straight out'],
      J5: `Hold lower button with your ${hand} index finger`,
      J11: `Hold Restart with your ${hand} index finger`,
      J6: KEYPAD.map(key => `Hold ${key} with your ${hand} index finger`) },
    byPart: { J10: ['Silence', 'Reset'].map(key => `Hold ${key} with your ${hand} index finger`),
      J1: grip('lever', 'Lift the lever all the way up'),
      J2: grip('handset', 'Lift up and away from the wall'),
      J7: grip('case handle', 'Swing the door shut', 'key'),
      J8: grip('window pull', 'Swing the window shut', 'latch'),
      J9: grip('brass handle', 'Pull the hatch open to the left', 'plug'),
      J3: [`Press Reset with your ${hand} index finger`, `Reset done. ${uses} hand to the dial`,
        'Keep Reset pressed', `Squeeze ${hand} grip on the dial`, 'Turn the dial counterclockwise',
        `Hold ${hand} grip until green`, `Grip the dial again with your ${hand} hand`],
      J4: [`${uses} hand: reach for the rim`, `Squeeze ${hand} side grip`, `Move ${hand} hand clockwise`,
        `Hold ${hand} grip until green`, `Grip rim again with ${hand} hand`],
      J12: ['Crouch at the tap: click right stick', `Reach for the tap with your ${hand} hand`,
        `Squeeze ${hand} grip on the tap`, 'Turn the tap clockwise', `Hold ${hand} grip until green`,
        `Grip the tap again with your ${hand} hand`] },
  };
}
// Time left for the action named on this line, not the following action.
export const FIX_BY_HAND = (fix, left) => `${fix} (${left.toFixed(1)} s)`;
// R483 (lead 993 of Dec 20, 2026): what that line says the hand does. A table may carry `byHand`, its own words for a fault by
// its code: the headset's say which hand lifts the breaker's lever (J1), the hand that does not hold the flashlight. Any other
// fault, and any table without the line (the keyboard's, a source's own), keeps the fix words it is given.
// R505 (lead 1020 of Dec 21, 2026; words only, no motion and no rule): a line may also be a list, one entry for each equal part
// of the fault's work in turn, and a part with no entry keeps the fix words. The headset's J7 is two parts, the case door and
// then the key: from the half of the work the rules have paid (the map's seconds of the fault, through the body's `left`) it
// says to turn the key. `done` is the share of the work that is paid, 0 to 1; a caller that gives none reads the first part.
// R537 (lead 1037 of Dec 21, 2026; words only, no motion and no rule): J9, the amp cupboard in the Sculpture court, is a door
// swung open and then a plug pulled out, one second of its two each (the headset's own parts end at 0.5 and at 1: src/xr/numbers.js).
// The map's "Open the amp cupboard and pull the plug" stood for both seconds, also with the door open and the plug in the hand.
// Its hand says no part (handPart answers for two buttons, a button and a dial, two turns: not for a door and a pull), so the
// second half has its words here, by the work the rules have paid, as J7's has: the door is open when its second is paid and
// not before. The first half, the key and the trigger keep the map's words.
// R612 (lead 1084 of Dec 22, 2026; words only, no motion and no rule): J6, the motion sensor's panel in the Armour hall, is four
// keys pressed in turn, a quarter of its four seconds each (the room's four parts carry no `share`, so src/game/own.js shares
// them alike; the headset's own stand-ins end at 0.25, 0.5, 0.75 and 1: src/xr/numbers.js), and a key counts only while it is
// held in. The map's "Key in the reset on the wall panel" stood for all four seconds and said neither to hold nor which key is
// due. The key that is due has the lit ring round it, so each quarter says to hold the ringed key and which of the four it
// is, by the work the rules have paid, as J7's and J9's halves do; the seconds after the words count down as before. Its hand
// says no part (handPart answers for two buttons, not four). The key and the trigger keep the map's words.
export const byHandWords = (W, code, fix, done = 0) => {
  const w = W?.byHand?.[code];
  return (Array.isArray(w) ? w[Math.min(w.length - 1, Math.floor(done * w.length))] : w) ?? fix;
};
// R517 (lead 1029 of Dec 21, 2026; words only, no motion and no rule): a table may also carry `byPart`, its own words for a
// fault by its code and by the part of it that is due NOW, as the source's hand itself says it (byHandOf below: `part`, 0 for
// the first part). The headset's J10 is two buttons, silence and then reset, and how the fault's seconds are shared between
// them is the page's (the room's own buttons share them equally; the plain stand-ins four seconds and one), so the paid share
// alone cannot say which is due and no half is assumed here. A part with no entry, a fault with no line, a table without
// `byPart` (the keyboard's, a source's own) and a part that is not a whole number of the list give nothing: the caller then
// keeps the words it had (byHandWords above).
// R519 (lead 1030 of Dec 21, 2026): J2 has one part with words of its own, the room's own handset on its spring, which the hand
// tilts up and holds; the map's "Lift the handset, listen, hang up" would have a player carry it to the ear, and the handle is
// then let go. The hand says 0 only where that handset is the one in the room; at the plain stand-in it says nothing and the
// map's words stay.
// J3 also distinguishes touching Reset, reaching the dial, turning and holding it. The wording
// follows the free hand. The source decides when a step changes, not the text or a second timer.
// R532 (lead 1035 of Dec 21, 2026): J8, the window in Paintings, is a leaf pulled shut and then a latch turned by the wrist. The
// map's "Reach up, pull it shut, drop the latch" stood for all three seconds, also with the leaf shut and the hand at the
// latch. Its second part has words of its own, as J3's has; the first part, a hand that says no part (the plain rail and
// latch that stand in where a page holds no room say none) and the key and the trigger keep the map's words.
export const byPartWords = (W, code, part) => {
  const w = W?.byPart?.[code];
  return Array.isArray(w) && Number.isInteger(part) && part >= 0 && part < w.length ? w[part] ?? null : null;
};
// R402a (lead mails 535 and 537 of Dec 16, 2026; lead mail 914 of Dec 18): what the screens say the fix of a fault is. For every
// fault it is the map's own string (data/map.json, jobs, fix), but for those named here: the map still says "Turn the wheel
// valve shut with both hands" of J4, the wheel valve in Storage, and the screens say it without the last three words. The map,
// the six seconds, the noise, the reach and every rule stay as they are; only the words shown change, here and nowhere else: the
// body's table of faults takes its `fix` from fixWords, and the prompt of every source (the key's line, the kept hold's line,
// the line of a fix by hand) and window.__game.things().faults read that.
// R523 (lead mail of Dec 21, 2026, after R521): the map says of J5, the roller door alarm in the Loading dock, "Hold the hoist
// button until the door is down", and no door comes down: the roller door is a fixed slab of the wall, down all night. What
// does end in the step the fault is fixed is the alarm (the siren's request and the night's own amber light over the button),
// so the screens say that, for the key, the trigger and the hand alike. As with J4: the map, the six seconds, the noise and
// every rule stay; no other fault's words change.
// R526 (lead mail of Dec 21, 2026, after R525): the map says of J11, the recorder in the Security office, "Restart the recorder
// and wait for it to boot", which reads as a press and a wait; the rules pay a second of the eight only while the button is
// held, and a player who lets go to wait is never done. So the screens say to hold, and until when: the seconds that stand
// after these words in every source's line (the key's, the trigger's, the hand's) count down while it is held, stand still
// while it is not, and go with the words in the step the fault is fixed. As with J4 and J5: the map, the eight seconds, the
// quiet and every rule stay; no other fault's words change.
export const FIX_WORDS = {
  J1: 'Lift the breaker lever', J2: 'Lift and hold the handset',
  J3: 'Reset the climate panel', J4: 'Turn the wheel valve shut',
  J5: 'Hold the hoist button until the alarm stops', J6: 'Reset the motion sensor',
  J7: 'Shut and lock the case', J8: 'Close and latch the window',
  J9: 'Open the hatch and unplug the PA', J11: 'Hold the recorder button until the timer ends',
};
export const fixWords = (code, ofTheMap) => FIX_WORDS[code] ?? ofTheMap ?? 'Fix it';
// whether a source's hand fixes the fault `code` itself: a function the source carries, or nothing
// R517: a source may also carry handPart(code, done): which part of that fault its hand is to do now (0: the first), for the
// share of the work that is paid (`done`, 0 to 1, as the caller has it at that body step); null or nothing when it does not
// know. It is asked each time the words are made and nothing of an earlier picture is kept. It rides on the function given
// here as `part`, so that the body is told of it by the same door (body.words) and a source without it is as it was. A
// handPart that throws is one that does not know: the words are not worth a night.
export const byHandOf = (source) => {
  if (typeof source?.byHand !== 'function') return null;
  const by = (code) => !!source.byHand(code);
  if (typeof source.handPart === 'function') by.part = (code, done) => { try { return source.handPart(code, done); } catch { return null; } };
  if (typeof source.handStageEnd === 'function') by.stageEnd = (code, done) => source.handStageEnd(code, done);
  if (typeof source.handApproach === 'function') by.approach = (code, part) => source.handApproach(code, part);
  return by;
};
// The words at a hiding spot the source's hand gets into and out of at the edge (R333), in place of the word for `use`:
// which hand and how it closes are the table's (edge; edgeFull when that hand carries a thing, so that its grip is closed
// already and its first finger hooks the edge), what it then does is the kind of spot's, the same for every source: a spot
// that is shut (a locker, a crate) is pulled open from outside and pushed open from inside, a soft one (a curtain, a flap)
// is drawn aside, and at any other the edge is only taken. A table without the line `edge` keeps its word for `use`.
export const EDGE_DOES = { shut: ['pulled open', 'pushed open'], soft: ['drawn aside', 'drawn aside'] };
export const AT_EDGE = (W, kind, inside, full) => {
  const by = full ? (W.edgeFull ?? W.edge) : W.edge; if (!by) return W.use;
  const does = EDGE_DOES[kind]?.[inside ? 1 : 0];
  return does ? `${by}, ${does}` : by;
};
// whether a source's hand gets into and out of the hiding spot `code` at its edge: a function the source carries, or nothing
export const atEdgeOf = (source) => {
  if (typeof source?.atEdge !== 'function') return null;
  const edge = code => !!source.atEdge(code);
  if (typeof source.atHandle === 'function') edge.engaged = spot => source.atHandle(spot);
  if (typeof source.edgeHint === 'function') edge.hint = (spot, inside) => source.edgeHint(spot, inside);
  return edge;
};

// The red grip should tell a fleeing guard where to go, not just why it
// won't move. Link the words to the same entrance used for the next turn.
const OTHER_COVER = {
  H1:  ['H2',  'Crate nailed shut. Hide under the delivery van'],
  H2:  ['H1',  'Van boarded up. Try the loose crate past the jack'],
  H3:  ['H4',  'Wardrobe locked. Try the figures by Workshop'],
  H4:  ['H3',  'Figures boarded off. Try the wardrobe by the dock'],
  H5:  ['H9',  'Booth shutter down. Try the corridor trolley'],
  H9:  ['H5',  'Trolley boarded up. Try the Workshop spray booth'],
  H11: ['H12', 'Sentry box locked. Try the tent past the knight'],
  H12: ['H11', 'Tent laced shut. Try the sentry box past the knight'],
  H13: ['H14', 'Scaffold boarded up. Try the crate by Security'],
  H14: ['H13', 'Lid screwed down. Try the scaffold past the bucket'],
  H17: ['H18', 'Sarcophagus sealed. Try the shrine in the tomb'],
  H18: ['H17', 'Shrine wired shut. Try the upright sarcophagus'],
  H19: ['H20', 'Curtain gone. Try the confessional'],
  H20: ['H19', 'Confessional locked. Try the curtained alcove'],
  H21: ['H22', 'Coat rail empty. Try the Security office locker'],
};
export function closedCover(h, hides, hideOpen) {
  const other = OTHER_COVER[h.code];
  if (other) {
    const to = hides.findIndex(spot => spot.code === other[0]);
    if (to >= 0 && hideOpen?.[to] === 1) return { text: other[1], to };
  }
  return { text: `${h.name}: ${h.shut}`, to: -1 };
}

// Warn before the player commits. The night decides whether anyone
// actually hears the entry; this is not a sighting or a chase alert.
export const LOUD_ENTRY = ' · Opens loudly';
const entryTarget = h => ' (' + h.name + ')' + (h.entry === 'noisy' ? LOUD_ENTRY : '');

// In VR the grip is already in use when carrying a distraction. Do not
// ask the guard to let it go in order to try the handle again.
export function coverPrompt(W, edge, h, inside, full, heading = '', tablet = false, pending = false) {
  const byHand = h && edge?.(h.code);
  // The raised tablet owns the clock and warnings. Feedback about a
  // held, missed or completed grip still belongs at the handle.
  if (inside && pending) heading = exitHeading(heading);
  const prefix = inside && heading && !tablet ? heading + DISPATCH_BREAK : '';
  if (inside && pending) return prefix + GETTING_OUT;
  if (byHand && pending) return 'Getting in';
  const action = byHand && edge.hint?.(h, inside);
  if (action === 'approach') return '';
  const wait = inside && waitingInCover(heading);
  // A search isn't an invitation to press E, squeeze or start sliding.
  // Only suppress the idle hint. An actual stroke still needs its
  // cancellation distance, and an entry grip or a miss needs release.
  if (wait && (!action || action === 'take' || action === 'left' || action === 'right'))
    return tablet ? '' : heading;
  const exit = prefix + 'Exit: ';
  if (!action) {
    const key = byHand ? AT_EDGE(W, h.kind, inside, full) : W.use;
    if (inside && heading) return exit + key;
    return inside ? key + ': get out' : key + ': hide in here' + entryTarget(h);
  }
  const key = full ? W.use : W.grab;
  if (action === 'release') return prefix + 'Release ' + key.toLowerCase();
  const distance = action.slideLeft ?? (inside ? action.pushLeft : action.pullLeft);
  if (distance != null) {
    // Round away sub-millimetre drift before counting whole centimetres.
    // Only the latch can finish a stroke, never show zero while still held.
    const mm = Math.round(distance * 1000);
    const cm = Math.max(1, Math.ceil(mm / 10)) + ' cm';
    // Only a held, unfinished exit can still be cancelled. A spotted
    // guard needs the direction instead, even halfway through a slide.
    if (wait) return prefix + 'Release ' + key.toLowerCase() + ' to stay · ' + cm + ' to exit';
    const move = action.slide ? 'slide ' + action.slide : inside ? 'push' : 'pull';
    return prefix + key + ' held: ' + move + ' ' + cm;
  }
  if (wait && action === 'push') return prefix + 'Exit bar: ' + key.toLowerCase();
  if (inside && heading && action === 'retry')
    return prefix + (wait ? 'Missed · Release ' + key.toLowerCase() : 'Release ' + key.toLowerCase() + '. Retry.');
  if (action === 'retry') return 'Release ' + key.toLowerCase() + '. Squeeze again on the bar.';
  const move = action === 'take' ? 'squeeze' : action === 'left' || action === 'right' ? 'slide ' + action : action;
  // Keep the exit a control reference, not an order to leave. This is
  // still the handle's own prompt, with its usual clearance in VR.
  if (inside && heading) return exit +
    (action === 'take' ? 'squeeze ' + key.toLowerCase() : key.toLowerCase() + ' + ' + move);
  // The striped trolley already carries a HIDE plate. Keep the squeeze
  // on one line so the Workshop turn can stay beside it at full size.
  if (!inside && action === 'take' && h.code === 'H9') return key + ': squeeze to hide';
  return key + ': ' + move + (inside ? ' to get out' : ' to hide' + entryTarget(h));
}
// which hand holds a source's flashlight: 'left' when it says so (a word, or a function that gives it), else 'right'
export const lightOf = (source) => ((typeof source?.light === 'function' ? source.light() : source?.light) === 'left' ? 'left' : 'right');
export const wordsOf = (source) => {
  if (source?.words === 'headset') return WORDS[lightOf(source) === 'left' ? 'headset, flashlight left' : 'headset'];
  return (typeof source?.words === 'string' ? WORDS[source.words] : source?.words) ?? WORDS.keys;
};

export function blankIntent() {
  return { move: [0, 0], turn: [0, 0], pace: 'walk', crouch: false, flashlight: true, use: false, keep: false, grab: false, throw: false, tablet: false, cam: -1, hand: null, beam: null };
}

// Keyboard and mouse: W A S D, mouse look, Shift runs, Z or Ctrl sneaks, C crouches (press to go down, press to stand), F flashlight,
// Tab tablet, 1 to 9 cameras, E to use and hold, click to grab and to throw.
// R438 (lead mail 908 of Dec 17, 2026): Z, held, sneaks as either Ctrl does and is the one the help names (both tables of
// words above: the second is made from the first). Ctrl held with W is a browser's own chord for closing the tab (STATED by
// Chrome's list of shortcuts; UNKNOWN for this page with the mouse taken), so the help no longer sends a player to it. Both
// Ctrl keys and the arrows are read as they always were, Shift still wins over a sneak, and Z is one of the WALKING keys: held
// through the click on Start it sneaks at once, as a held Ctrl does. No key is taken from the browser for this.
// hide: { spots (the body's hiding spots: x, z, the place in front of each, ex, ez, and its look point, lx, lz), turn() (is the turn on: config/rules.json,
// stage.hide.turn), seconds() (how long getting in takes: player.hideEnter) }. While the body gets into a spot the view is turned,
// evenly over that time, to the spot's own look point and levelled, so that the first thing seen from inside is the room a
// creature comes through (R63, R66). The look point is the way out into the room, or where the map's `view` names something else
// (the wolf diorama looks through its glass into the hall, not at its way in at the end) the map's own (R116). The mouse still turns the view meanwhile, and is alone again once the body is in. A headset turns
// its own head-rig the same way from the same two places (src/xr/).
// hide.lightOff() (config/rules.json, stage.hide.lightOff): once the body is in, the flashlight is switched off, as a person hiding
// would. Not at the start of getting in: the rules' own test of who saw the getting-in is made with the flashlight as the player had
// it. F switches it on again inside, at the player's own risk, and getting out leaves it as it is.
// set(): the player's own settings (settings.js, R308): { mouse (a share of the look speed), swap (up and down swapped) }, or nothing
// R393: where the page may not take the mouse (the browser refuses the lock, or has none to give: a page inside another page
// that does not allow it), the view is turned while the left button is held down on the view and the mouse moves, at the same
// speed and with the same settings; a press let go again within `still` pixels is the click that picks up and throws. Such a
// page is `free`. A page that is given the mouse is as it always was: a free page asks again at a press on the view (while it
// has held the mouse before, or has been refused fewer than `asks` times: a page that is never given it is not asked for ever,
// so that the browser's own line about it is not written at every press), and is free no longer once it has the mouse.
// changed(): called when the page becomes free or stops being so, so that the title and the prompts can say which (words).
export function makeKeyboardMouse(canvas, { look = 0.0022, still = 4, asks = 2, hide = null, set = null, changed = null, offer = null } = {}) {
  const keys = new Set(), fresh = new Set();     // fresh: pressed since the last read, so a tap between two slow pictures is not lost
  // held: every key that is down, night or not. A night starts with the walking keys that are down already (W held through the
  // click on Start walks at once); the keys that switch something (F, Tab, C, E, 1 to 9) count only from a press in the night.
  // When the window loses the keyboard every key is let go: the page never hears a key come up while it is away.
  const held = new Set(), WALKING = /^(Key[WASDZ]|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Control(Left|Right))$/;
  let yaw = 0, pitch = 0, flashlight = true, tablet = false, crouch = false, cam = -1, click = false, on = false;
  // R431 (lead mails 850, 854, 856 and 883): a click that picks up says which thing the player was shown. offer(): the number of
  // the thing the last picture offered to pick up, or -1 (game.js). It is read at the EVENT that makes the click (the press of a
  // held mouse; the release of a short press on a free page; never a drag) and goes with the grab as its `want`, which the body
  // can only refuse by (R413). A click made with no pick-up shown (another prompt, the tablet up, none) or with no whole number
  // from 0 takes nothing, at that step and at every later one. A throw of what is held is as it was. With no offer() given to
  // this source the click is as it always was: a grab with no `want`.
  let clickWant = -1;
  const shown = () => { let n = -1; try { n = offer(); } catch { /* a picture that cannot say is a picture that offers nothing */ } return Number.isInteger(n) && n >= 0 ? n : -1; };
  const clicked = () => { click = true; clickWant = offer ? shown() : -1; };
  let getIn = 0;                                 // body steps left of the turn to the way out, while the body gets into a hiding spot
  let phaseWas = 'free';                         // the body's phase at the last read: the flashlight goes off in the step the body is in
  const wrap = (a) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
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
  const can = typeof canvas.requestPointerLock === 'function', locked = () => document.pointerLockElement === canvas;
  let free = !can, had = false, noes = 0, dragged = false, drag = null;     // drag: { moved } while the left button is down on the view of a free page
  let asked = false;                             // an asking is out: its refusal is counted once, though the browser may tell it twice (the promise and the event)
  const setFree = (v) => { if (free === v) return; free = v; drag = null; try { changed?.(v); } catch { /* the words are not worth a night */ } };
  const no = () => { if (locked()) return; if (asked) { asked = false; noes++; } setFree(true); };
  // the one place the mouse is asked for. A refusal comes back as a promise that fails, as the page's own event, or (an old
  // browser, a page that may not) as a throw: each is caught here, so that a click on Start never throws
  const ask = () => {
    if (!can || locked()) return;
    if (free && !had && noes >= asks) return;
    asked = true;
    try { const p = canvas.requestPointerLock(); if (p && typeof p.catch === 'function') p.catch(no); } catch { no(); }
  };
  const turned = (e) => { const s = set?.(), k = look * (s?.mouse ?? 1); yaw -= e.movementX * k; pitch -= e.movementY * k * (s?.swap ? -1 : 1); };
  const move = (e) => {
    if (!on) return;
    if (locked()) { turned(e); return; }
    if (!free || !drag) return;
    if (!(e.buttons & 1)) { drag = null; return; }          // let go where the page did not hear it
    drag.moved += Math.abs(e.movementX) + Math.abs(e.movementY); turned(e);
    if (drag.moved > still) dragged = true;
  };
  const press = (e) => {
    if (!on) return;
    if (locked()) { if (e.button === 0) clicked(); return; }
    ask();
    if (free && e.button === 0) drag = { moved: 0 };
  };
  const release = (e) => { if (e.button !== 0 || !drag) return; if (on && free && drag.moved <= still) clicked(); drag = null; };
  let interrupt = null;
  const clearInput = () => {
    keys.clear(); fresh.clear(); drag = null; click = false; clickWant = cam = -1; yaw = pitch = 0;
  };
  addEventListener('keydown', down); addEventListener('keyup', up);
  addEventListener('blur', () => { held.clear(); clearInput(); if (on) interrupt?.('blur'); });
  addEventListener('mousemove', move); canvas.addEventListener('mousedown', press); addEventListener('mouseup', release);
  if (can) {
    let captured = false;
    document.addEventListener('pointerlockchange', () => {
      if (locked()) {
        if (!on) { document.exitPointerLock?.(); return; }
        captured = had = true; noes = 0; asked = false; setFree(false);
      } else if (captured) {
        // A browser can consume Escape itself. A refused request, on
        // the other hand, must leave the player free to drag and play.
        captured = false;
        if (on) interrupt?.('mouse');
      }
    });
    document.addEventListener('pointerlockerror', no);
  }

  return {
    name: 'keyboard and mouse', get words() { return free ? 'keys, drag' : 'keys'; },
    get sprintHeld() { return keys.has('ShiftLeft') || keys.has('ShiftRight'); },
    // No drag lesson on a page with mouse capture. Once learned, keep
    // its slot quiet, including on retry and when returning from VR.
    get dragHint() { return !free || had ? null : dragged ? '' : WORDS['keys, drag'].look; },
    // for tests: is the page free (R393), has it held the mouse, how often it was refused in a row
    get mouse() { return { free, can, had, refused: noes, locked: locked(), dragging: !!drag }; },
    // a night starts with the flashlight on, the tablet down, standing. R470: a night taken over from another source (hand: the
    // game's handoff) keeps the flashlight as the body has it, on or off, and the phase of the last read, so that the
    // switching-off in hiding is neither missed nor made twice. F counts from the next press, as at the start of a night.
    start(sd, hand) {
      on = true; drag = null; ask(); keys.clear(); fresh.clear();
      for (const k of held) if (WALKING.test(k)) keys.add(k);
      yaw = pitch = 0; flashlight = hand ? !!hand.flashlight : true;
      tablet = !!hand?.tablet; crouch = !!hand?.crouch;
      cam = -1; click = false; clickWant = -1;
      phaseWas = hand?.phaseWas ?? hand?.phase ?? 'free';
    },
    onInterrupt(fn) { interrupt = fn; },
    stop() { on = false; clearInput(); if (locked()) document.exitPointerLock?.(); },
    // A pause is not a new night. Keep the turn into cover and its
    // flashlight timing. Discard presses not yet seen by the body, as
    // well as any keys held through the dialog.
    resume(body) {
      held.clear(); clearInput();
      flashlight = body.torch; tablet = body.tablet; crouch = body.crouch;
      on = true; ask();
    },
    read(body) {
      const i = blankIntent();
      const has = (...c) => c.some((k) => keys.has(k) || fresh.has(k));
      i.move[0] = (has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0);
      i.move[1] = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0);
      i.turn[0] = yaw; i.turn[1] = pitch; yaw = pitch = 0;
      if (body.phase === 'hidden' && phaseWas === 'entering' && hide?.lightOff?.()) flashlight = false;
      phaseWas = body.phase;
      if (body.phase !== 'entering') getIn = 0;
      else if (hide?.turn() && hide.spots[body.hidden]) {
        const h = hide.spots[body.hidden];
        if (getIn === 0) getIn = Math.max(1, Math.round(hide.seconds() * BODY_HZ) - 1);          // the body is in its first step of getting in
        if (getIn > 0) {
          const out = Math.atan2(-((h.lx ?? h.ex) - h.x), -((h.lz ?? h.ez) - h.z));                 // the yaw that looks from the spot to its look point (the place in front of it, or the map's own: R116)
          i.turn[0] += wrap(out - (body.yaw + i.turn[0])) / getIn; i.turn[1] += -(body.pitch + i.turn[1]) / getIn;
          if (--getIn === 0) getIn = -1;                                                         // turned: nothing more until the body is in
        }
      }
      i.pace = has('ShiftLeft', 'ShiftRight') ? 'run' : has('ControlLeft', 'ControlRight', 'KeyZ') ? 'sneak' : 'walk';
      i.crouch = crouch; i.flashlight = flashlight; i.tablet = tablet; i.cam = cam; cam = -1;
      i.use = has('KeyE'); i.keep = true;
      if (click) { if (body.holding >= 0) i.throw = true; else if (!offer) i.grab = true; else if (clickWant >= 0) { i.grab = true; i.want = clickWant; } click = false; clickWant = -1; }
      fresh.clear();
      return i;
    },
  };
}
