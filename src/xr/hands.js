import * as THREE from 'three';
import { XR, handReach } from './numbers.js';
import { showCopy, placeCopy, turnCopy, copyAt } from '../world/copies.js';
import { loadHands } from '../world/hands.js';
import { makeSleeve } from './sleeve.js';
import { casePull } from '../game/case-hardware.js';
import { ampPull } from '../game/amp-layout.js';

// The hands in VR. The fingers point the way the controller points and the palm faces inward, as a hand on a controller
// does. The first finger follows the trigger unless wrapped around a handle. The others follow the grip.
// How a real controller sits in a real hand against these shapes is UNKNOWN until Brandon wears the headset.
//
// What is drawn (R336): a pair of worn cotton gloves, the Play settings builder's (src/world/hands.js, public/hands/: one mesh
// with a skeleton each, in the frame of the stand-in below). Nothing of them is fetched until `load()` is asked (index.js: once
// the page knows there is a headset). Until they have come, and if they do not come, the stand-in is drawn: plain shapes, each
// hand a palm, four fingers of two blocks each, a thumb and a stub of wrist. The blocks stay as the fallback (the lead's mail 249).
// When the gloves have come each glove's group stands where the stand-in's group stood, and the blocks are taken out.
//
//   right hand   holds the flashlight: a torch with its lens at a right angle to its grip, so that the fist is closed on the
//                grip and the lens looks where the controller points (index.js gives the game's own light that place and aim)
//                (R325) The torch drawn is the room's own model where the page holds it: the one copy of the kind torch
//                (src/world/copies.js), shown, placed and turned here once a picture, its lens where the pointing ray
//                starts. It is not mirrored with the hands changed over. On a page that holds no copies (?props=0) the
//                two plain cylinders of this file are drawn instead, as before: they stay as the fallback.
//   left hand    takes, throws and uses. The game picks the thing (the one in front of the body, src/game/body.js);
//                the hand must be within `hand.reach` of it, measured on the map, for the trigger or the grip to count
//                (for a thing to throw in the middle of a table: from the table's edge, `handReach` in numbers.js).
//                The stand-in lights a little when it is (a glove does not: the ruling of mail 353), and the left controller buzzes once, shortly, at the picture it comes
//                within reach. The flashlight hand can also pulse once when the beam stops a charging Statue.
//                "Buzz on reach and Statue hold" controls both. A controller without haptics still works.
//   the tablet   is the game's own tablet (src/game/tablet.js). Carry it low on the side opposite the flashlight.
//                Lift the hand or reach forward to read it above the grip. The face stays upright however the wrist
//                turns. Draw in the corners only as far as needed for both eyes (`tablet` in numbers.js).
//   a thing held is the game's own block ('held thing' in game.things.group). The game is told where the left hand is at
//                every step and stands it on the hand; here it hangs from the hand (its top at the hand, as a crate is
//                carried), and is put there again at every picture, so that it does not lag behind a hand that moves between two steps
//
// Which hand holds the flashlight is the player's to set (the settings board; `hands.light` in numbers.js). With it in the left
// hand input.js gives this file the two controllers the other way round, so "the right hand" below is still the hand of the
// flashlight and "the left hand" the hand that uses; each shape is then drawn as its mirror picture (a left hand on the torch,
// a right hand that takes). The tablet and a thing held are not mirrored: they are the game's own.
//
// The hands decide nothing about the night: they only say whether the hand is near enough to ask.

// game: src/game/game.js (body.makers, body.hides, tablet, things); rig: the headset's floor in the world
export function makeHands({ rig, game, holdsRepair = () => false, heldPart = () => null, buttonReach, ampReach, holdsCover = () => false, barGrip, barBounce = () => 0 }) {
  const mat = (color, glow = 0) => {
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, emissive: color, emissiveIntensity: glow });
    material.defines.HV_HANDHELD = 1;
    return material;
  };
  const skin = () => mat(0x8a8478, 0.03);
  // One hand, in the pointing ray's own frame: -z the way it points, y up, x to the right. side: +1 the left hand (its palm
  // faces +x, inward), -1 the right. at: where the palm's middle is in that frame.
  function makeHand(side, at, m) {
    const g = new THREE.Group(), box = (w, h, d) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    const palm = box(0.028, 0.085, 0.09), wrist = box(0.03, 0.06, 0.05), thumb = box(0.02, 0.02, 0.055);
    wrist.position.z = 0.068;
    thumb.position.set(side * 0.012, 0.05, -0.028); thumb.rotation.set(0.5, -side * 0.5, 0);
    g.add(palm, wrist, thumb);
    // four fingers along the palm's front edge, the first on top; each is two blocks, bent at the knuckle and at the middle
    const fingers = [[0.032, 0.07], [0.011, 0.078], [-0.011, 0.072], [-0.032, 0.058]].map(([y, len]) => {
      const k1 = new THREE.Group(), k2 = new THREE.Group(), a = box(0.02, 0.019, len / 2), b = box(0.018, 0.018, len / 2);
      k1.position.set(0, y, -0.045); a.position.z = -len / 4; k2.position.z = -len / 2; b.position.z = -len / 4;
      k2.add(b); k1.add(a, k2); g.add(k1);
      return { k1, k2 };
    });
    g.position.set(at[0], at[1], at[2]);
    // index, rest: 0 open to 1 closed. The fingers bend about the hand's up, toward the palm's side
    const state = { index: 0, rest: 0 };
    const curl = (index, rest) => { state.index = index; state.rest = rest; fingers.forEach((f, n) => { const c = -side * (n === 0 ? index : rest) * 1.45; f.k1.rotation.y = c; f.k2.rotation.y = c; }); };
    curl(0, 0);
    // where the end of the first finger is drawn, in the world (for the check)
    const end = (v) => fingers[0].k2.localToWorld(v.set(0, 0, -0.035));
    return { group: g, curl, state, end };
  }
  // the left hand: a frame at the grip, turned as the controller points
  const left = new THREE.Group(), leftSkin = skin(), leftHand = makeHand(1, [0, 0, 0], leftSkin);
  left.add(leftHand.group);
  // the right hand: a frame where the pointing ray starts. The torch: its lens there, its head behind the lens, its grip down from the head, in the fist
  const right = new THREE.Group(), dark = mat(0x2a2a2c, 0.03);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.02, 0.07, 12), dark), grip = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.13, 12), dark);
  head.rotation.x = Math.PI / 2; head.position.z = 0.035;          // behind the lens, so the light itself is at the front end
  grip.position.set(0, -0.075, 0.05);
  const rightHand = makeHand(-1, [0.03, -0.085, 0.075], skin());
  right.add(head, grip, rightHand.group);
  // The tablet has its own holder in floor space. Undo the offsets of the raised tablet in game/tablet.js so its
  // centre stays at the intended position as the holder turns.
  const holder = new THREE.Group(), AWAY = 0.26, LOW = 0.02;
  holder.name = 'xr tablet holder';
  rig.add(holder);
  const _c = new THREE.Vector3(), _h = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4();
  const tabletUp = new THREE.Vector3();
  const _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _o = new THREE.Vector3(), _k = new THREE.Vector3(), _p = new THREE.Vector3();
  const slabSize = game.tablet.group.children[0]?.geometry?.parameters ?? { width: 0.26, height: 0.2 };   // the game's tablet, m
  // Stand the holder so that the tablet's middle is at `c` (floor space), facing the head at `_h`. Answers how far out the
  // worst corner is for either eye: the tangent of its angle from straight ahead, across or up and down.
  function standAt(c, carry) {
    holder.quaternion.setFromRotationMatrix(_m.lookAt(_h, c, tabletUp));
    if (carry) holder.quaternion.slerp(_q, carry * XR.tablet.carry.level);
    holder.position.set(0, LOW, AWAY).applyQuaternion(holder.quaternion).add(c);
    let worst = 0;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      _k.set((sx * slabSize.width) / 2, (sy * slabSize.height) / 2, 0).applyQuaternion(holder.quaternion).add(c).sub(_h).applyQuaternion(_qi);   // a corner, as the head sees it
      if (_k.z > -0.05) return 1e9;
      worst = Math.max(worst, (Math.abs(_k.x) + XR.tablet.eyes / 2) / -_k.z, Math.abs(_k.y) / -_k.z);
    }
    return worst;
  }
  // The box each hand's shape lies in, in its own frame (the fingers open and closed, so it holds for any pull of the trigger
  // or the grip to about a centimetre): for the lowest corner of a hand however it is turned (`rest`, below)
  const boxOf = (o, hand, sets) => { const b = new THREE.Box3(), c = new THREE.Box3(); for (const [i, r] of sets) { hand.curl(i, r); o.updateMatrixWorld(true); b.union(c.setFromObject(o, true)); } hand.curl(0, 0); return b; };
  const BOX = { left: boxOf(left, leftHand, [[0, 0], [1, 1]]), right: boxOf(right, rightHand, [[0.45, 1], [1, 1]]) };
  // the torch alone: the two cylinders, and the model's tail cap, a centimetre under the cylinder's end (R325)
  const TORCH_BOX = new THREE.Box3().setFromObject(head, true).union(new THREE.Box3().setFromObject(grip, true));
  for (const sx of [-0.03, 0.03]) TORCH_BOX.expandByPoint(new THREE.Vector3(sx, -XR.torch.up, XR.torch.ahead));
  BOX.right.union(TORCH_BOX);
  for (const o of [left, right]) { o.visible = false; o.name = 'xr hand'; }
  rig.add(left, right);
  // how far under its own place the lowest corner of a hand's shape is, turned as the controller points (m; turn: x y z w)
  const _b = new THREE.Vector3(), _bq = new THREE.Quaternion();
  function under(side, turn) {
    const B = BOX[side]; let low = 0;
    _bq.set(turn[0], turn[1], turn[2], turn[3]);
    const mx = XR.hands.light === 'left' ? -1 : 1;                  // the mirror picture of a shape lies in the mirrored box
    for (let k = 0; k < 8; k++) low = Math.min(low, _b.set(mx * (k & 1 ? B.max.x : B.min.x), k & 2 ? B.max.y : B.min.y, k & 4 ? B.max.z : B.min.z).applyQuaternion(_bq).y);
    return -low;
  }
  // (The lead's ruling of Dec 13, 2:37 PM MT) While a hiding spot has lowered the rig, a hand rests on the game's floor and does
  // not go under it. floor: the lowest height, in the headset's floor space, at which any part of a hand is drawn (`hide.handFloor`
  // over the game's floor), or null where nothing is held (out of a spot; in a spot that raises the rig). The hands as the
  // controllers gave them are raised in `wish` itself, by the height alone, so that everything that asks where a hand is has the
  // same hand: the shape, the flashlight's light, the beam the rules test, the tablet, a thing held. Asked again with the same
  // hands it starts from where the controllers were (`at`), so it may be asked whenever the rig's height may have changed.
  function rest(wish, floor) {
    for (const side of ['left', 'right']) {
      const h = wish.hands[side]; s.rest[side] = 0;
      if (!h) continue;
      h.at ??= [h.pos[1], h.grip[1]];
      const origin = side === 'left' ? h.at[1] : h.at[0];          // the left shape is at the grip, the right where the pointing ray starts
      const up = floor === null ? 0 : Math.max(0, floor - (origin - under(side, h.turn)));
      h.pos[1] = h.at[0] + up; h.grip[1] = h.at[1] + up; s.rest[side] = up;
    }
    s.floor = floor;
  }

  const body = game.body, tablet = game.tablet.group, tabletHome = tablet.parent;
  // The guard reads the tablet inside the hiding place, not through its slit.
  // Draw the original surfaces after the room mask and the inside handle,
  // but before the comfort border (998), blackout and words. Keep the order
  // of the case, display and outage card. No duplicate screen or camera.
  let reading = null;
  function readInCover(on) {
    if (on === !!reading) return;
    if (on) reading = tablet.children.filter(m => m.isMesh).map(m => ({
      m, order: m.renderOrder, transparent: m.material.transparent, blending: m.material.blending,
    }));
    for (const { m, order, transparent, blending } of reading) {
      m.renderOrder = on ? 997 + (order - 1000 + 1) / 4 : order;
      m.material.transparent = on ? true : transparent;
      m.material.blending = on ? THREE.NoBlending : blending;
      m.material.needsUpdate = true;
    }
    if (!on) reading = null;
  }
  // Prepare the same surfaces that the player sees on the first X press
  // in cover, without raising the tablet or requesting a camera feed.
  async function prepareCover(compile) {
    const wasReading = !!reading;
    readInCover(true);
    try { await compile(tablet); } finally { readInCover(wasReading); }
  }
  const s = {
    hand: null,                 // the left hand on the map [x, y, z], or null when there is no left controller
    near: null,                 // what the left hand is near: { kind, i, far } (the game's thing in front), or null
    canTake: false,             // the left hand is near a thing that can be thrown
    offer: -1,                  // (R413) which one: its number in the body's `makers` (the one the body would take up), or -1
    heldFootAt: null,           // (R413) where the foot of the thing held is drawn [x, y, z] (footAt), or null
    heldKept: null,             // (R575) where its foot is drawn from the kept grip while the left grip is not told [x, y, z], or null
    holding: -1,
    heldAt: null,               // where the top of the thing held is drawn [x, y, z]: at the left hand, which carries it from above
    heldFoot: 0,                // m from its middle to its top
    rest: { left: 0, right: 0 },  // m each hand is drawn over where the controller is, to rest on the floor of a hiding spot that lowered the rig (0: it is where the controller is)
    floor: null,                // that floor in the headset's floor space, m (null: none)
    torch: null,                // the model of the flashlight where the page holds it (R325): { at: its foot point in the world, turn: [ry, rx, rz] radians }, or null (the two cylinders are drawn)
    drawn: 'blocks',            // what the hands are drawn as: 'blocks' (the stand-in) or 'gloves' (R336)
    gloves: 'not asked',        // the gloves' files: 'not asked', 'asked', 'on', or 'failed: ' and why (the blocks are drawn then)
    warm: { left: false, right: false },   // each glove has been in a picture of the headset (its program is made)
    shots: 0,                   // pictures of the headset the hands have been set for, since the page began
    warmAt: { left: 0, right: 0 },         // at which of them each glove was first in (1: the first; 0: not yet)
    tabletDrawnIn: 0,           // m the tablet is drawn away from its place over the hand, to be wholly in view (0: it is over the hand)
    // the buzz: how often the hand came within reach with the buzz on (asked), how often the controller took it (given), how often
    // it had nothing to buzz with (none) or said no (refused); how many things that can buzz the left controller has at this picture
    buzz: { asked: 0, given: 0, none: 0, refused: 0, can: 0,
      beam: { asked: 0, given: 0, none: 0, refused: 0 } },
  };
  const _v = new THREE.Vector3();
  let heldThing = null, inReach = false, inBeam = false;
  // Either controller's WebXR gamepad, when haptics are supported.
  const buzzer = (pad) => pad?.hapticActuators?.[0] ?? pad?.vibrationActuator ?? null;
  // one short buzz. It decides nothing and waits for nothing: a controller without one, or one that says no, is only counted
  function buzz(pad, k = s.buzz) {
    const B = XR.buzz, a = buzzer(pad);
    k.asked++;
    if (!a) { k.none++; return; }
    try {
      const p = typeof a.pulse === 'function' ? a.pulse(B.strength, B.time)
        : typeof a.playEffect === 'function' ? a.playEffect('dual-rumble', { duration: B.time, strongMagnitude: B.strength, weakMagnitude: B.strength }) : null;
      if (!p) { k.none++; return; }
      Promise.resolve(p).then((ok) => { if (ok === false) k.refused++; else k.given++; }, () => { k.refused++; });
    } catch { k.refused++; }
  }
  // (R419) h: the left hand's place in the world. Not given, it is the hand as this file drew it last (s.hand): right for what
  // is drawn and buzzed in frame(). The source asks at a body step, which comes BEFORE this picture's frame(): it gives the hand
  // of the picture of the press (input.js), and null there (no left hand) is no hand. The reach, the light and the buzz are as they were.
  const far = (x, z, h = s.hand) => (h ? Math.hypot(x - h[0], z - h[2]) : 1e9);
  // from the hand to the nearest point of the line between two places on the map
  const farFromLine = (x0, z0, x1, z1, h = s.hand) => {
    if (!h) return 1e9;
    const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((h[0] - x0) * dx + (h[2] - z0) * dz) / l2)) : 0;
    return far(x0 + dx * t, z0 + dz * t, h);
  };
  // how far the left hand is from the thing the game has in front of the body (b.focus)
  function focusFar(b, h = s.hand) {
    const f = b.focus; if (!f) return 1e9;
    if (f.kind === 'job') return far(f.o.wx, f.o.wz, h);
    if (f.kind === 'hide') return farFromLine(f.o.ex, f.o.ez, f.o.x, f.o.z, h);      // the way in, or the spot itself
    return far(f.o.x, f.o.z, h);
  }
  const nearFocus = (b, h = s.hand) => focusFar(b, h) <= XR.hand.reach;
  // a thing in the middle of a wide piece of furniture is taken from the furniture's edge, as the rules let the body (numbers.js, handReach)
  const use = game.live.hand.use;
  // (R413, the lead's mails 685 and 808) Which thing the left hand is offered, as its number in the body's `makers`, or -1. Where
  // the night's body says what a grab would take up from where it stands now (`body.takeable()`: the one thing, the nearest
  // that is whole, on the floor or its table and behind no wall) it is that thing and no other, and only with the hand within
  // reach of it, with nothing in the hand and the body free (in a hiding spot the body takes nothing up). So the light, the
  // buzz and the grip all speak of the one thing the body would take, and of none in the air (`air`). The body still makes its
  // own choice at the step of the grip, after the feet of that step have moved: nothing here decides for it.
  // On a build whose body has no such reader the hand is offered what it was: any whole thing it is in reach of.
  const paired = typeof body.takeable === 'function';
  function offered(h = s.hand) {
    if (!h) return -1;
    if (!paired) return body.makers.find((m) => m.canThrow && !m.broken && far(m.x, m.z, h) <= handReach(m.take, use))?.i ?? -1;
    const b = body.state; if (b.holding >= 0 || b.phase !== 'free') return -1;
    const i = body.takeable(), m = i >= 0 ? body.makers[i] : null;
    return m && !m.air && far(m.x, m.z, h) <= handReach(m.take, use) ? i : -1;
  }
  const nearThrowable = (h = s.hand) => offered(h) >= 0;
  // (R413, the lead's mails 678 and 689) Where the FOOT of thing i is while it hangs from a left hand at h (the world, metres):
  // straight under the hand by the thing's own height as the night says it at this step (`makers[i].tall`: the shape the page
  // shows now, the night's box where it shows none), and not under the floor: the game's (0), or the height a resting hand is
  // kept over it in a spot that lowered the rig (`hide.handFloor`). One place for the source (what it tells the body at every
  // step a thing is held and at the step it is let go: input.js) and for the picture (frame(), below). null: no hand, no such
  // thing, or a body that tells no height (then all is as it was: the thing is stood on the hand by the rules).
  function footAt(h, i) {
    // A tall central grip may have a cap above the palm. Keep the
    // actual mesh height for collision bounds, not the hand offset.
    const maker = body.makers[i], tall = maker?.gripHeight ?? maker?.tall;
    if (!h || !Number.isFinite(tall)) return null;
    const floor = maker.support?.(h[0], h[2]) ?? 0;
    return [h[0], Math.max(h[1] - tall, floor, s.floor !== null ? XR.hide.handFloor : 0), h[2]];
  }

  // ---- the gloves (R336) ----
  // Where the right glove stands in the right hand's frame (which starts where the pointing ray does): the torch's foot point
  // is `torch.up` under and `torch.ahead` behind that start, and `torch.inHand` in the glove's own frame.
  // A glove has no light of its own, in reach of a thing or not (the lead's ruling of mail 353, Dec 15: "No glow is added and the
  // glove gets no light of its own"): what the stand-in's glow said, the buzz says to the hand and the prompt in words.
  const T = XR.torch;
  let gloves = null, asked = null, freeSleeve, lampSleeve;
  const _box = new THREE.Group();
  function wear(pair) {
    const at = [-T.inHand[0], -T.up - T.inHand[1], T.ahead - T.inHand[2]];
    for (const [h, p] of [[pair.left, [0, 0, 0]], [pair.right, at]]) { h.group.position.set(p[0], p[1], p[2]); h.group.rotation.set(0, 0, 0); h.group.scale.set(1, 1, 1); h.group.visible = true; }
    // the box each glove lies in, as BOX above: read off the frames, which the controllers have turned by now
    const boxed = (h, sets) => { const b = new THREE.Box3(), c = new THREE.Box3(); _box.add(h.group); for (const set of sets) { h.curl(...set); _box.updateMatrixWorld(true); b.union(c.setFromObject(_box, true)); } h.curl(0, 0); _box.remove(h.group); return b; };
    BOX.left = boxed(pair.left, [[0, 0], [1, 1]]);
    BOX.right = boxed(pair.right, [[T.finger, T.fist, T.thumb, T.wrap], [T.fist, T.fist, T.thumb, T.wrap]]).union(TORCH_BOX);
    left.remove(leftHand.group); right.remove(rightHand.group);
    left.add(pair.left.group); right.add(pair.right.group);
    // Cloth follows the hand, never the reverse: leave it out of both floor boxes.
    freeSleeve = makeSleeve(left, pair.left, -1);
    lampSleeve = makeSleeve(right, pair.right, 1);
    if (noShapes) for (const h of [left, right]) h.traverse((q) => { q.userData.xrMask ??= q.layers.mask; q.layers.set(31); });   // (the check's door is open: left out as the rest is)
    gloves = pair; s.drawn = 'gloves'; s.gloves = 'on';
  }
  // asks for the gloves, once. It waits for nothing: the blocks are drawn until they are there
  function load() {
    if (asked) return asked;
    s.gloves = 'asked';
    return (asked = loadHands().then(wear).catch((e) => { s.gloves = 'failed: ' + (e?.message ?? e); }));
  }
  // the end of the first finger of the hand that uses, open, in that hand's own frame, as it is drawn (for a button: input.js)
  const tip = () => { const v = gloves ? XR.fix.tipGlove : XR.fix.tip; return XR.hands.light === 'left' ? [-v[0], v[1], v[2]] : v; };

  // For the check only (tools/xrglove.mjs): where things are DRAWN, read from the shapes themselves and not from the numbers.
  //   end: the end of the first finger of the hand that uses, in the world (a glove: the middle of the points of the finger's
  //        last piece that lie within 4 mm of the furthest along it), or null with no such hand in the picture
  //   torchInHand: the foot point of the torch's model in the frame of the glove that holds it, or null (blocks, or no model)
  const _e = new THREE.Vector3(), _e2 = new THREE.Vector3(), _e3 = new THREE.Vector3();
  let lastPiece = null;
  function drawnAt() {
    let end = null, torchInHand = null;
    if (left.visible) {
      left.updateMatrixWorld(true);
      if (!gloves) end = leftHand.end(_e).toArray();
      else {
        const m = gloves.left.mesh, g = m.geometry, bones = m.skeleton.bones, n = bones.findIndex((b) => b.name === 'index3');
        if (!lastPiece) { lastPiece = []; const si = g.attributes.skinIndex, sw = g.attributes.skinWeight; for (let i = 0; i < si.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === n) w += sw.getComponent(i, k); if (w > 0.9) lastPiece.push(i); } }
        const b3 = _e2.setFromMatrixPosition(bones[n].matrixWorld), dir = _e3.setFromMatrixPosition(bones[n].parent.matrixWorld).sub(b3).negate().normalize();
        const pts = lastPiece.map((i) => m.getVertexPosition(i, new THREE.Vector3()).applyMatrix4(m.matrixWorld)), along = pts.map((q) => _e.copy(q).sub(b3).dot(dir)), far = Math.max(...along);
        const mid = new THREE.Vector3(); let k = 0; pts.forEach((q, i) => { if (along[i] > far - 0.004) { mid.add(q); k++; } });
        end = mid.multiplyScalar(1 / k).toArray();
      }
    }
    if (gloves && right.visible && s.torch) { right.updateMatrixWorld(true); torchInHand = gloves.right.group.worldToLocal(_e.set(s.torch.at[0], s.torch.at[1], s.torch.at[2])).toArray(); }
    return { end, torchInHand, drawn: s.drawn };
  }

  // once a picture, after the game has placed its things: put the shapes where the controllers are
  // The Staff and Security stacks (XR.cups) use the same free-hand grip. Held as every thing is (their top at the grip), the
  // glove stood in the top mug. Here the glove alone is drawn in one level gesture whose lowest point stands XR.cups.gap over
  // the crest of the top mug, so no point of it is under the crest's plane. `left`, the thing, the source and the state are not
  // touched: only the glove's own group inside `left`. The anchor is the stack as it is drawn (also from a kept grip). Let go, the
  // gesture stays about the grip until the stack is clear of it, then eases back to the hand as it is. The blocks are not fitted.
  const cup = { on: false, u: 0, i: -1, ry: 0, off: [0, 0, 0], yaw: 0, steps: 0, low: null, key: '', side: 0, vs: -1, px: 0, py: 0, pz: 0 }, RAD = Math.PI / 180;
  const _cm = new THREE.Matrix4(), _cn = new THREE.Matrix4(), _cq = new THREE.Quaternion(), _cs = new THREE.Vector3(), _cp = new THREE.Vector3(), _ce = new THREE.Euler();
  function cupRest() { if (gloves) { gloves.left.group.position.set(0, 0, 0); gloves.left.group.quaternion.identity(); } cup.on = false; cup.u = 0; }
  function cupFit(wish, L, b) {
    const C = XR.cups, g = gloves?.left;
    if (!g || !L || !C.on || !s.hand) return cupRest();
    const m = b.holding >= 0 ? body.makers[b.holding] : null;
    const fact = m && C.codes.includes(m.code) && heldThing?.visible ? copyAt(m.code) : null;
    if (fact) {
      if (!cup.on) { cup.side = 0; cup.vs = -1; }
      cup.on = true; cup.u = 1; cup.i = b.holding; cup.ry = fact.turn[0]; cup.steps = b.steps;
      cup.off = [heldThing.position.x - s.hand[0], heldThing.position.y + m.tall / 2 - s.hand[1], heldThing.position.z - s.hand[2]];
    } else if (cup.on) {
      const t = body.makers[cup.i], away = Math.hypot(t.x - s.hand[0] - cup.off[0], t.z - s.hand[2] - cup.off[2]), drop = s.hand[1] + cup.off[1] - t.y - t.tall;
      if (b.holding >= 0 || t.broken || away >= C.clear.away || drop >= C.clear.drop || b.steps - cup.steps > C.clear.steps) cup.on = false;
    }
    if (!cup.on) { cup.u = Math.max(0, cup.u - 1 / C.ease); if (cup.u <= 0) return cupRest(); }
    const o = g.group, key = [C.curl, C.roll, C.pitch].join();
    if (cup.key !== key) {      // the lowest point of the whole gesture, once, in the gesture's level frame
      g.curl(C.curl[0], C.curl[1], C.curl[2]); o.position.set(0, 0, 0); o.quaternion.identity(); left.updateMatrixWorld(true); g.mesh.skeleton.update();
      _cn.makeRotationFromEuler(_ce.set(C.pitch * RAD, 0, C.roll * RAD, 'XYZ')).multiply(_cm.copy(o.matrixWorld).invert()).multiply(g.mesh.matrixWorld);
      let low = null;
      for (let k = g.mesh.geometry.attributes.position.count - 1; k >= 0; k--) { g.mesh.getVertexPosition(k, _cp).applyMatrix4(_cn); if (!low || _cp.y < low[1]) low = [_cp.x, _cp.y, _cp.z]; }
      cup.low = low; cup.key = key;
    }
    const w = cup.u * cup.u * (3 - 2 * cup.u), ci = wish.curl.left.index, cr = Math.max(wish.curl.left.rest, b.holding >= 0 ? 0.6 : 0);
    g.curl(ci + (C.curl[0] - ci) * w, cr + (C.curl[1] - cr) * w, cr + (C.curl[2] - cr) * w);
    left.updateWorldMatrix(true, false);
    const e = left.matrixWorld.elements, mx = left.scale.x < 0 ? -1 : 1;
    if (Math.hypot(e[8], e[10]) > 0.3) cup.yaw = Math.atan2(e[8], e[10]);      // the ray's yaw; kept while it points steeply up or down
    // (R599, a TRIAL, B) A fast swing toward the glove (XR.cups.lead). Let go in a swing, the stack leaves the way the hand goes:
    // a glove ahead of it is gone through. So while the carried stack travels as fast as a swing, and the contact is not yet round
    // the crest by lead.clear from the way it travels, the contact slides round the crest, the shorter way, lead.turn a body step at
    // most. The glove is moved, not turned (lead.twist). No swing, or the contact behind already: nothing moves. Let go: it stays.
    if (fact && C.lead.on) {
      const r = rig.matrixWorld.elements, ax = s.hand[0] + cup.off[0] - r[12], ay = s.hand[1] + cup.off[1] - r[13], az = s.hand[2] + cup.off[2] - r[14], n = b.steps - cup.vs;   // (C) against the rig: running is no swing
      if (cup.vs < 0 || n < 0) { cup.vs = b.steps; cup.px = ax; cup.py = ay; cup.pz = az; }
      else if (n > 0) {
        const dx = ax - cup.px, dy = ay - cup.py, dz = az - cup.pz, pace = Math.hypot(dx, dy, dz) / n;
        if (pace >= C.lead.speed && pace <= C.lead.most && Math.hypot(dx, dz) > 0.001 * n) {
          // h: how far round the crest the contact is from the way of the swing, counted the way that clears (0: ahead; half a turn: behind)
          const al = Math.atan2(Math.sin(C.at * RAD), mx * Math.cos(C.at * RAD)) - cup.yaw - cup.side - Math.atan2(dz, dx), h0 = mx * Math.atan2(Math.sin(al), Math.cos(al));
          const h = h0 < C.lead.over * RAD - Math.PI ? h0 + 2 * Math.PI : h0, G = C.lead.clear * RAD, cap = C.lead.turn * RAD * n;
          if (h < G) cup.side -= mx * (G - h <= h + Math.PI ? Math.min(cap, G - h) : -Math.min(cap, h + Math.PI));
        }
        cup.vs = b.steps; cup.px = ax; cup.py = ay; cup.pz = az;
      }
    }
    const yw = cup.yaw + cup.side, yt = cup.yaw + cup.side * C.lead.twist;
    // where on the crest, in the world; how far out the crest is on that line (the mugs are turned ry about their middle)
    const cy = Math.cos(yw), sy = Math.sin(yw), lx = mx * Math.cos(C.at * RAD), lz = Math.sin(C.at * RAD), wx = lx * cy + lz * sy, wz = lz * cy - lx * sy;
    const side = 2 * Math.PI / C.crest.sides, ph = (((Math.atan2(wz, wx) + cup.ry) % side) + side) % side - side / 2, far = C.crest.r * Math.cos(side / 2) / Math.cos(ph);
    const yawG = yt + mx * C.yaw * RAD, cg = Math.cos(yawG), sg = Math.sin(yawG), p = cup.low, px = mx * p[0];
    _cm.makeRotationY(yawG); if (mx < 0) _cm.scale(_cs.set(-1, 1, 1));
    _cm.multiply(_cn.makeRotationFromEuler(_ce.set(C.pitch * RAD, 0, C.roll * RAD, 'XYZ')));
    _cm.setPosition(s.hand[0] + cup.off[0] + far * wx - (px * cg + p[2] * sg), s.hand[1] + cup.off[1] + C.gap - p[1], s.hand[2] + cup.off[2] + far * wz - (p[2] * cg - px * sg));
    _cn.copy(left.matrixWorld).invert().multiply(_cm).decompose(_cp, _cq, _cs);
    o.position.copy(_cp).multiplyScalar(w); o.quaternion.identity().slerp(_cq, w);
  }
  // Only the glove follows the visible knob. Mirror the pinch before
  // turning it, so either hand travels counterclockwise in the room.
  // The controller, tablet and repair still use the original grip.
  const pinchPose = p => new THREE.Matrix4()
    .makeRotationFromEuler(_ce.set(p.pitch * RAD, p.yaw * RAD, p.roll * RAD, 'ZYX'))
    .setPosition(...p.offset);
  const D = XR.dial, pinch = pinchPose(D), keyPinch = pinchPose(XR.caseKey), plugPinch = pinchPose(XR.ampPlug);
  const openPlug = pinchPose(XR.ampPlug.reach);
  function dialFit() {
    const dial = game.things.grips().find(p => p.body === 'climate_dial@J3');
    if (!dial) return;
    const [x, y, z] = dial.at;
    // Green may outlive focus. Don't leave the glove on the wall if
    // the player walks away with the grip still squeezed.
    if (Math.hypot(s.hand[0] - x, s.hand[1] - y, s.hand[2] - z) > XR.fix.hold) return;
    const g = gloves.left;
    g.curl(...D.curl);
    _cm.makeRotationZ((dial.value - D.middle) * RAD).scale(_cs.set(left.scale.x, 1, 1)).setPosition(x, y, z);
    _cn.copy(left.matrixWorld).invert().multiply(_cm).multiply(pinch)
      .decompose(g.group.position, g.group.quaternion, _cs);
  }
  // Seat the shaft in the palm, not through the knuckles. Only move
  // the skin; neither the tracked hand nor the stroke follows the fit.
  const S = XR.way.slide;
  const wrap = new THREE.Matrix4().makeRotationX(S.pitch * RAD)
    .multiply(new THREE.Matrix4().makeTranslation(...S.offset));
  // Roll the same wrap onto a low rail before mirroring the hand.
  // Both palms come down from above, including on the angled exit rail.
  const overhand = new THREE.Matrix4().makeRotationZ(-Math.PI / 2).multiply(wrap);
  const openRail = new THREE.Matrix4().makeRotationX(S.reach.pitch * RAD)
    .setPosition(0, S.reach.up, S.reach.back).multiply(overhand);
  const openPush = new THREE.Matrix4().makeRotationY(S.pushReach.yaw * RAD)
    .setPosition(0, S.pushReach.up, S.pushReach.back).multiply(wrap);
  // Approach the short PA pull from beside the collars, not across
  // the front like the long push bars inside hiding places.
  const openHatch = new THREE.Matrix4().makeRotationY(-20 * RAD)
    .setPosition(.020, 0, .085).multiply(wrap);
  function barFit({ point, yaw, horizontal, reach, swing, open = horizontal ? openRail : openPush }) {
    const g = gloves.left;
    _cm.makeRotationY(yaw).scale(_cs.set(left.scale.x, 1, 1)).setPosition(...point);
    _cn.copy(left.matrixWorld).invert().multiply(_cm);
    if (reach != null) {
      // Keep the analog finger curls and ease only the skin back to
      // the tracked pose as the hand leaves the bar.
      let arc = 0;
      if (!horizontal) {
        // Retreat along the bar's player-facing normal, in controller
        // space. A spring moving back into a still palm isn't a retreat.
        const normal = _v.setFromMatrixColumn(_cn, 2);
        const back = -_cp.setFromMatrixPosition(_cn).dot(normal);
        const R = S.pushReach, away = THREE.MathUtils.smoothstep(back, R.releaseFrom, R.releaseTo);
        reach *= 1 - away;
        // Clear the ribs as the fingers turn, with no offset at either end.
        const bend = 4 * reach * away;
        // A released lid moves sideways as well as back. Give the
        // uncurling fingers room mid-swing, not at contact or at rest.
        arc = R.arc * bend + (swing ? R.swingClearance * bend * bend : 0);
      }
      _cn.multiply(open).decompose(_cp, _cq, _cs);
      g.group.position.copy(_cp).multiplyScalar(reach);
      if (arc) g.group.position.addScaledVector(_v, arc);
      g.group.quaternion.identity().slerp(_cq, reach);
    } else {
      g.curl(...S.curl);
      _cn.multiply(horizontal ? overhand : wrap).decompose(g.group.position, g.group.quaternion, _cs);
    }
  }
  // Mirror the fingers in the moving part's frame, not across the room.
  function repairFit(part, reach) {
    const [x, y, z] = part.at;
    if (part.body === 'amp_hatch@J9') {
      const { yaw } = part;
      barFit({ yaw, reach, open: openHatch,
        point: [x + Math.sin(yaw) * ampPull.z, y, z + Math.cos(yaw) * ampPull.z] });
      return;
    }
    if (part.body === 'case_door@J7') {
      const yaw = part.value * RAD - Math.PI / 2, c = Math.cos(yaw), t = Math.sin(yaw);
      barFit({ yaw, point: [x + c * casePull.x + t * casePull.z, y, z + c * casePull.z - t * casePull.x] });
      return;
    }
    const plug = part.body === 'amp_plug@J9';
    if (!plug && part.body !== 'case_key@J7') return;
    if (Math.hypot(s.hand[0] - x, s.hand[1] - y, s.hand[2] - z) > XR.fix.hold) {
      fittedPart = null;
      return;
    }
    const g = gloves.left;
    if (plug) _cm.makeRotationY(part.yaw);
    else _cm.makeRotationY(-Math.PI / 2).multiply(_cn.makeRotationZ(part.value * RAD));
    _cm.scale(_cs.set(left.scale.x, 1, 1)).setPosition(x, y, z);
    _cn.copy(left.matrixWorld).invert().multiply(_cm);
    if (reach != null) {
      // Keep analog curls. As the grip moves back, follow it along the
      // socket normal immediately instead of pinning the palm to the rim.
      const normal = _v.setFromMatrixColumn(_cn, 2);
      const back = Math.max(0, -_cp.setFromMatrixPosition(_cn).dot(normal));
      const up = _k.setFromMatrixColumn(_cn, 1);
      // Pass below the stripe as the fingers straighten, not when
      // reaching across it or when the slide moves out to meet the grip.
      const arc = 4 * reach * back / XR.fix.hold;
      _cn.multiply(openPlug).decompose(_cp, _cq, _cs);
      g.group.position.copy(_cp).addScaledVector(normal, back).multiplyScalar(reach)
        .addScaledVector(up, -XR.ampPlug.reach.dip * arc);
      g.group.quaternion.identity().slerp(_cq, reach);
    } else {
      g.curl(...(plug ? XR.ampPlug : XR.caseKey).curl);
      _cn.multiply(plug ? plugPinch : keyPinch).decompose(g.group.position, g.group.quaternion, _cs);
    }
  }
  // A button press can advance a job but never counts as a grip. Use the
  // repair's own hold, including the free hand on the valve rim. At green
  // the job leaves focus first; keep that pose only for this job and grip.
  let heldRepair = null, fittedPart = null, pointedJob = null, reachedAmp = null;
  function repairPose(b) {
    const jobs = game.session.night.jobs;
    if (b.focus?.kind === 'job') {
      const job = jobs[b.focus.job];
      if (holdsRepair(b)) return job;
      if (job !== heldRepair) return null;
    }
    return heldRepair?.fixedAt >= 0 && jobs[heldRepair.idx] === heldRepair ? heldRepair : null;
  }
  // The free hand is logical left in both layouts. While carrying an
  // object the trigger works the door instead.
  function gripping(wish, presenting) {
    const L = wish.hands.left;
    return presenting && game.phase === 'night' && body.state.holding < 0 &&
      wish.grab && L && !L.gripLost && !wish.fresh?.gap && !wish.fresh?.opened;
  }
  // Sample once before the museum is drawn. The glove and the handset
  // must see the same release even on a picture between two body steps.
  function repairGrip(wish, presenting) {
    const b = body.state;
    return gripping(wish, presenting) && b.phase === 'free' ? repairPose(b) : null;
  }
  // head: the head in the headset's floor space { x, y, z, q: its turn (a quaternion) }
  function frame(wish, presenting, head, repair = repairGrip(wish, presenting)) {
    const L = wish.hands.left, Rr = wish.hands.right, b = body.state;
    // Keep only the key or plug actually taken through the green signal.
    // A new ring, a lost grip or another night isn't a handoff.
    if (repair?.code !== 'J7' && repair?.code !== 'J9') fittedPart = null;
    else if (repair.fixedAt < 0) fittedPart = heldPart(b);
    else if (heldRepair !== repair || fittedPart?.body === 'case_door@J7' || fittedPart?.body === 'amp_hatch@J9') fittedPart = null;
    heldRepair = repair;
    const onHandle = heldRepair || (gripping(wish, presenting) && holdsCover());
    // Left always means the free hand here, including the mirrored layout.
    const free = presenting && game.phase === 'night' && b.holding < 0 && L && !L.gripLost && !wish.fresh?.gap;
    left.visible = !!L; right.visible = !!Rr;
    left.scale.x = right.scale.x = XR.hands.light === 'left' ? -1 : 1;      // the hands changed over: each shape as its mirror picture
    // the right fist is closed on the torch; its first finger lies along the head and closes on the trigger
    // (the glove: closed on the grip as far as the grip lets it, `torch.fist`; the first finger lifted, and down on the trigger)
    if (Rr) {
      right.position.set(Rr.pos[0], Rr.pos[1], Rr.pos[2]); right.quaternion.set(Rr.turn[0], Rr.turn[1], Rr.turn[2], Rr.turn[3]);
      if (gloves) gloves.right.curl(T.finger + (T.fist - T.finger) * wish.curl.right.index, T.fist, T.thumb, T.wrap);
      else rightHand.curl(0.45 + 0.55 * wish.curl.right.index, 1);
    }
    torch(Rr && presenting ? Rr : null);
    let point = null;
    if (L) {
      left.position.set(L.grip[0], L.grip[1], L.grip[2]); left.quaternion.set(L.turn[0], L.turn[1], L.turn[2], L.turn[3]);
      const { index, rest } = wish.curl.left, hand = gloves ? gloves.left : leftHand;
      if (free && !onHandle && b.phase === 'free' && buttonReach && (b.focus?.kind === 'job' || pointedJob)) {
        // Use this picture's open fingertip, not a simulated press. tip()
        // already mirrors the offset; applying left.scale again would miss.
        _v.fromArray(tip()).applyQuaternion(left.quaternion).add(left.position).applyMatrix4(rig.matrixWorld);
        point = buttonReach(b, _v, pointedJob);
      }
      if (point) {
        const { mix } = point, { lerp } = THREE.MathUtils;
        hand.curl(index * (1 - mix), lerp(rest, Math.max(rest, XR.point.rest), mix), lerp(rest, XR.point.thumb, mix));
      } else hand.curl(onHandle ? Math.max(index, rest) : index, Math.max(rest, b.holding >= 0 ? 0.6 : 0));
      left.updateMatrixWorld(true);
      _v.set(L.grip[0], L.grip[1], L.grip[2]).applyMatrix4(rig.matrixWorld);
      s.hand = [_v.x, _v.y, _v.z];
    } else s.hand = null;
    pointedJob = point?.job ?? null;
    if (gloves) gloves.left.setBounce(free ? barBounce(b, s.hand) : 0);
    const f = b.focus, d = focusFar(b);
    s.near = f && d <= XR.hand.reach && !noThing(f) ? { kind: f.kind, i: f.i, far: d } : null;      // (R396) a thing that is away tonight is no thing a hand is near: no buzz, no light
    s.offer = b.holding < 0 ? offered() : -1;      // (R413) which thing: the one the body would take, or -1
    s.canTake = s.offer >= 0;
    s.holding = b.holding;
    leftSkin.emissiveIntensity = s.near || s.canTake ? 0.35 : 0.03;      // the stand-in lights a little when it can take or use something (a glove does not: wear(), above)
    // (R336) Both gloves are in the first picture of the headset they are there for, so that the program of each is made then and
    // not at the first sight of a hand in the night. A hand whose controller is not there yet is drawn that once a metre behind
    // the head, where neither eye sees it (a glove is drawn wherever it stands: its mesh is not cut at the view's edge).
    if (presenting) s.shots++;
    if (gloves && presenting && head) for (const [o, h, k] of [[left, L, 'left'], [right, Rr, 'right']]) {
      if (s.warm[k]) continue;
      if (!h) { o.visible = true; o.quaternion.copy(head.q); o.position.set(0, 0, 1).applyQuaternion(head.q).add(_p.set(head.x, head.y, head.z)); }
      s.warm[k] = true; s.warmAt[k] = s.shots;
    }
    // and buzzes once at the picture it comes within reach; not again while it stays, and not while the buzz is switched off
    const reach = !!(s.near || s.canTake), pad = wish.pads?.left ?? null;
    s.buzz.can = pad?.hapticActuators?.length ?? (pad?.vibrationActuator ? 1 : 0);
    if (reach && !inReach && presenting && XR.buzz.on) buzz(pad);
    inReach = reach;
    // Input maps the flashlight role to pads.right even after a swap.
    // Only a fresh stop, never a steady hold, a wall light or a
    // returning controller. Don't replay a missed pulse on enabling buzz.
    const caught = !!game.beamHoldingStatue;
    if (caught && !inBeam && presenting && Rr && XR.buzz.on) buzz(wish.pads?.right, s.buzz.beam);
    inBeam = caught;
    // the tablet rides on the left hand while a headset is on and there is a left hand
    const want = presenting && L ? holder : tabletHome;
    if (tablet.parent !== want) want.add(tablet);
    const inCover = !!(presenting && tablet.visible && b.phase === 'hidden');
    readInCover(inCover);
    if (want === holder && head) {
      const T = XR.tablet, most = Math.tan((T.inside * Math.PI) / 180);
      _h.set(head.x, head.y, head.z); _q.copy(head.q); _qi.copy(_q).invert();
      // Where it would be over the grip in head space (x right, y up, -z ahead).
      _o.set(L.grip[0], L.grip[1] + T.up, L.grip[2]).sub(_h).applyQuaternion(_qi);
      // A low, close hand used to push the whole slab into the centre of both
      // eyes. Carry it below the sightline on that hand's side instead. Lift
      // OR extend to read at full size. Only poses drive this, never danger.
      const C = T.carry, { smoothstep, lerp } = THREE.MathUtils;
      const carry = inCover ? 0 : smoothstep(-_o.y, C.lifted, C.low) * (1 - smoothstep(-_o.z, C.close, C.extended));
      tabletUp.copy(_up).applyQuaternion(_q).lerp(_up, 1 - carry);
      if (carry) {
        const side = XR.hands.light === 'left' ? 1 : -1;
        _o.x = lerp(_o.x, side * Math.max(C.side, side * _o.x), carry);
        _o.y = lerp(_o.y, -C.drop, carry);
        _o.z = lerp(_o.z, -C.depth, carry);
      }
      if (_o.z > -T.near) _o.z = -T.near;
      // A resting wrist would put the route over the exit handle and its
      // instruction. Raise the minimum in cover, not the hand or grab point.
      // The guard can still lift or move it sideways as usual.
      if (inCover) _o.y = Math.max(_o.y, LOW);
      const at = (k) => _c.set(_o.x * k, _o.y * k, _o.z).applyQuaternion(_q).add(_h);
      const fit = (k) => standAt(at(k), carry);
      let adjusted = inCover || carry > 0;
      if (fit(1) > most) {
        // drawn in toward the middle of the view: the furthest out at which the whole of it is still seen
        let lo = 0, hi = 1;
        for (let n = 0; n < 12; n++) { const k = (lo + hi) / 2; if (fit(k) > most) hi = k; else lo = k; }
        fit(lo);
        adjusted = true;
      }
      // and its lower edge is not under the floor a resting hand has (drawn in toward a view that looks down it could be)
      if (s.floor !== null && _c.y < s.floor + slabSize.height / 2) { _c.y = s.floor + slabSize.height / 2; standAt(_c, carry); }
      // The free hand can already be on the lock as the screen folds.
      // Take the slab down to that hip, not straight across the key.
      // Use the tablet's own animation so redraws don't advance the tuck.
      if (!b.tablet && tablet.visible && b.phase === 'free' && f?.o?.code === 'J7') {
        const stow = T.caseStow, side = XR.hands.light === 'left' ? 1 : -1;
        const t = smoothstep(game.tablet.lowered, 0, stow.by);
        _p.set(side * stow.side, -stow.drop, 0).multiplyScalar(t).applyQuaternion(_q);
        holder.position.add(_p);
        _c.add(_p);
        adjusted = true;
      }
      s.tabletDrawnIn = adjusted ? _p.set(L.grip[0], L.grip[1] + T.up, L.grip[2]).distanceTo(_c) : 0;
    }
    // a thing held: the game shows its block beside the body; in a headset it is in the left hand
    // (R575, a TRIAL) While the left grip has no place of its own (no left hand, or gripLost: `grip` is then the ray's) the
    // thing is drawn from the grip the source kept for it (wish.kept, input.js: the same point it tells the body as `carry`),
    // through the rig of this picture: it goes with the sticks and not with the head. Only for the thing held now and with no
    // body step since that the source was not asked for. No hand is drawn; heldAt and heldFootAt are null, as with no hand.
    const keep = presenting && b.holding >= 0 && wish.kept && wish.kept.thing === b.holding && wish.kept.steps === b.steps && (!L || L.gripLost) ? wish.kept : null;
    s.heldKept = null;
    if (presenting && L && b.holding >= 0 && !keep) {
      const mesh = heldThing ?? (heldThing = game.things.group.getObjectByName('held thing'));
      // The game stands the thing on the hand it was told of at the last step (its foot at the hand). Here it hangs from the
      // hand as it is now, its top at the hand, as a crate is carried: stood on the hand it is a block 0.3 m high between the
      // eyes and the floor ahead whenever the hand is in front of the body.
      // (R413) With a body that tells how tall the thing is, its foot is where the source tells the body it is (footAt): the
      // same rule from the hand of this picture, so that it is let go from where it is seen, and it stands on the floor
      // where the hand is lower than the thing is tall. foot: how far the game draws the mesh's own middle over the foot.
      const foot = mesh?.visible ? mesh.position.y - body.makers[b.holding].y : 0, at = footAt(s.hand, b.holding);
      if (mesh?.visible && at) mesh.position.set(at[0], at[1] + foot, at[2]);
      else if (mesh?.visible) mesh.position.set(s.hand[0], Math.max(s.hand[1] - foot, s.floor !== null ? XR.hide.handFloor + foot : -1e9), s.hand[2]);      // (in a spot that lowered the rig it stands on the floor)
      s.heldAt = mesh?.visible ? [s.hand[0], mesh.position.y + foot, s.hand[2]] : null; s.heldFoot = foot;
      s.heldFootAt = mesh?.visible ? at : null;
    } else {
      s.heldAt = s.heldFootAt = null;
      const mesh = keep ? heldThing ?? (heldThing = game.things.group.getObjectByName('held thing')) : null;
      if (mesh?.visible) {
        _v.set(keep.grip[0], keep.grip[1], keep.grip[2]).applyMatrix4(rig.matrixWorld);
        const foot = mesh.position.y - body.makers[b.holding].y, at = footAt([_v.x, _v.y, _v.z], b.holding);
        if (at) mesh.position.set(at[0], at[1] + foot, at[2]);
        else mesh.position.set(_v.x, Math.max(_v.y - foot, s.floor !== null ? XR.hide.handFloor + foot : -1e9), _v.z);
        s.heldKept = [mesh.position.x, mesh.position.y - foot, mesh.position.z];
      }
    }
    cupFit(wish, presenting ? L : null, b);
    const amp = gloves && free && !onHandle && !cup.u && b.phase === 'free' &&
      !(wish.grab && wish.fresh?.opened) && (b.focus?.kind === 'job' || reachedAmp)
      ? ampReach?.(b, s.hand, reachedAmp, wish.grab) : null;
    if (heldRepair?.code === 'J3' && gloves && s.hand) dialFit();
    else if (fittedPart && gloves && s.hand) repairFit(fittedPart);
    else if (amp) repairFit(amp.part, amp.mix);
    else if (!heldRepair && gloves && free && (onHandle || (!wish.grab && !cup.u))) {
      const pose = barGrip?.(b, s.hand, !wish.grab);
      if (pose) barFit(pose);
    }
    reachedAmp = heldRepair?.code === 'J9' && fittedPart ? { job: heldRepair, part: fittedPart } : amp;
    if (gloves) {
      // A missing glove can briefly warm up behind the head. Do not
      // stretch a sleeve back to it from the player's shoulder.
      freeSleeve(presenting && L && head, s.floor);
      lampSleeve(presenting && Rr && head, s.floor);
    }
  }
  // (R325) The model of the flashlight in the right hand: the copy 'torch' stands upright on its tail cap and its lens looks
  // along -z, as the right hand's own frame does, so it is turned as the controller is (and as the rig is turned in the world)
  // and its foot point is put `torch.up` under and `torch.ahead` behind where the pointing ray starts. h: the right hand, or
  // null to leave the copy out. Where the page has the copy the two cylinders are left out; where it has none they are drawn.
  const _tq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _te = new THREE.Euler(0, 0, 0, 'YXZ'), _tp = new THREE.Vector3();
  let noThing = () => false;      // (R396, index.js) is the thing the game has in front of the body away tonight (way.js: the coats, the curtain)
  let noShapes = false;      // the check's door (index.js, handsOut): the hands' shapes are left out of the picture, and the model with them
  function torch(h) {
    let real = false;
    if (h && !noShapes) {
      _tq.set(h.turn[0], h.turn[1], h.turn[2], h.turn[3]);
      _tp.set(0, -XR.torch.up, XR.torch.ahead).applyQuaternion(_tq).add(_v.set(h.pos[0], h.pos[1], h.pos[2])).applyMatrix4(rig.matrixWorld);
      _te.setFromQuaternion(rig.getWorldQuaternion(_rq).multiply(_tq), 'YXZ');
      real = showCopy('torch') && placeCopy('torch', _tp.x, _tp.y, _tp.z) && turnCopy('torch', _te.y, _te.x, _te.z);
      s.torch = real ? { at: [_tp.x, _tp.y, _tp.z], turn: [_te.y, _te.x, _te.z] } : null;
    } else { if (s.torch) showCopy('torch', false); s.torch = null; }
    head.visible = grip.visible = !real;
  }
  function reset() { heldRepair = fittedPart = pointedJob = reachedAmp = null; readInCover(false); torch(null); cupRest(); gloves?.left.setBounce(0); s.hand = s.near = s.heldAt = s.heldFootAt = s.heldKept = null; s.offer = -1; s.floor = null; s.rest.left = s.rest.right = 0; s.canTake = false; inReach = false; inBeam = !!game.beamHoldingStatue; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
  return { state: s, frame, rest, under, reset, load, prepareCover, tip, drawnAt, leaveOut: (on) => { noShapes = !!on; }, noThingAt: (fn) => { noThing = fn; }, nearFocus, nearThrowable, offered, footAt, focusFar, cameras: 9,          // the tablet's nine cameras (src/game/input.js: cam 0 to 8)
    repairGrip, shapes: { left, right, holder },
    // how far the first finger and the three under it are closed, of each hand as it is drawn (0 open to 1 a fist), for the check
    curls: () => { const of = (h) => [h.state.index, h.state.rest]; return { left: of(gloves ? gloves.left : leftHand), right: of(gloves ? gloves.right : rightHand) }; } };
}
