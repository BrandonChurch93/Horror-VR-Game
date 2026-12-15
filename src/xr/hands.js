import * as THREE from 'three';
import { XR, handReach } from './numbers.js';
import { showCopy, placeCopy, turnCopy } from '../world/copies.js';

// The hands in VR. Plain shapes for now (stand-ins, replaced in Phase 5): each hand is a palm, four fingers of two blocks
// each, a thumb and a stub of wrist. The fingers point the way the controller points and the palm faces inward, as a hand
// on a controller does. The first finger closes as far as the trigger is pulled, the other three as far as the grip is.
// How a real controller sits in a real hand against these shapes is UNKNOWN until Brandon wears the headset.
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
//                The hand lights a little when it is, and the left controller buzzes once, shortly, at the picture it comes
//                within reach (`buzz` in numbers.js; the row "Buzz in the left hand when it reaches a thing" of the tuning board switches
//                the buzz off). A controller that cannot buzz is asked nothing and nothing fails.
//   the tablet   is the game's own tablet (src/game/tablet.js), held on the left hand instead of before the eyes.
//                It stands over the hand and faces the head, upright, however the hand is turned. It cannot be half
//                out of view: where the hand is too low, too far to the side or behind, the tablet is drawn in toward
//                the middle of the view, only as far as it takes for the whole of it to be seen by both eyes
//                (`tablet` in numbers.js). With the hand held up in front, as with a phone, it is over the hand.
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
export function makeHands({ rig, game }) {
  const mat = (color, glow = 0) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, emissive: color, emissiveIntensity: glow });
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
    const curl = (index, rest) => fingers.forEach((f, n) => { const c = -side * (n === 0 ? index : rest) * 1.45; f.k1.rotation.y = c; f.k2.rotation.y = c; });
    curl(0, 0);
    return { group: g, curl };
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
  // Where the game's tablet is held: a place of its own in the headset's floor space, put over the left hand and
  // turned to the head once a picture (frame, below). The game hangs its tablet 0.26 m in front of whatever holds it and
  // 0.02 m low, facing back at it; `holder` is stood that far behind the tablet's place, on the line from the head.
  const holder = new THREE.Group(), AWAY = 0.26, LOW = 0.02;
  holder.name = 'xr tablet holder';
  rig.add(holder);
  const _c = new THREE.Vector3(), _h = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4();
  const _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _o = new THREE.Vector3(), _k = new THREE.Vector3(), _p = new THREE.Vector3();
  const slabSize = game.tablet.group.children[0]?.geometry?.parameters ?? { width: 0.26, height: 0.2 };   // the game's tablet, m
  // Stand the holder so that the tablet's middle is at `c` (floor space), facing the head at `_h`. Answers how far out the
  // worst corner is for either eye: the tangent of its angle from straight ahead, across or up and down.
  function standAt(c) {
    holder.quaternion.setFromRotationMatrix(_m.lookAt(_h, c, _up));              // its back to the head, its top up: no roll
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
  for (const sx of [-0.03, 0.03]) BOX.right.expandByPoint(new THREE.Vector3(sx, -XR.torch.up, XR.torch.ahead));      // the model's tail cap is a centimetre under the cylinder's end (R325)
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
  const s = {
    hand: null,                 // the left hand on the map [x, y, z], or null when there is no left controller
    near: null,                 // what the left hand is near: { kind, i, far } (the game's thing in front), or null
    canTake: false,             // the left hand is near a thing that can be thrown
    holding: -1,
    heldAt: null,               // where the top of the thing held is drawn [x, y, z]: at the left hand, which carries it from above
    heldFoot: 0,                // m from its middle to its top
    rest: { left: 0, right: 0 },  // m each hand is drawn over where the controller is, to rest on the floor of a hiding spot that lowered the rig (0: it is where the controller is)
    floor: null,                // that floor in the headset's floor space, m (null: none)
    torch: null,                // the model of the flashlight where the page holds it (R325): { at: its foot point in the world, turn: [ry, rx, rz] radians }, or null (the two cylinders are drawn)
    tabletDrawnIn: 0,           // m the tablet is drawn away from its place over the hand, to be wholly in view (0: it is over the hand)
    // the buzz: how often the hand came within reach with the buzz on (asked), how often the controller took it (given), how often
    // it had nothing to buzz with (none) or said no (refused); how many things that can buzz the left controller has at this picture
    buzz: { asked: 0, given: 0, none: 0, refused: 0, can: 0 },
  };
  const _v = new THREE.Vector3();
  let heldThing = null, inReach = false;
  // what the left controller buzzes with: the WebXR gamepad's `hapticActuators` (the Quest Browser), or the gamepad's `vibrationActuator`
  const buzzer = (pad) => pad?.hapticActuators?.[0] ?? pad?.vibrationActuator ?? null;
  // one short buzz. It decides nothing and waits for nothing: a controller without one, or one that says no, is only counted
  function buzz(pad) {
    const B = XR.buzz, a = buzzer(pad), k = s.buzz;
    k.asked++;
    if (!a) { k.none++; return; }
    try {
      const p = typeof a.pulse === 'function' ? a.pulse(B.strength, B.time)
        : typeof a.playEffect === 'function' ? a.playEffect('dual-rumble', { duration: B.time, strongMagnitude: B.strength, weakMagnitude: B.strength }) : null;
      if (!p) { k.none++; return; }
      Promise.resolve(p).then((ok) => { if (ok === false) k.refused++; else k.given++; }, () => { k.refused++; });
    } catch { k.refused++; }
  }
  const far = (x, z) => (s.hand ? Math.hypot(x - s.hand[0], z - s.hand[2]) : 1e9);
  // from the hand to the nearest point of the line between two places on the map
  const farFromLine = (x0, z0, x1, z1) => {
    if (!s.hand) return 1e9;
    const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((s.hand[0] - x0) * dx + (s.hand[2] - z0) * dz) / l2)) : 0;
    return far(x0 + dx * t, z0 + dz * t);
  };
  // how far the left hand is from the thing the game has in front of the body (b.focus)
  function focusFar(b) {
    const f = b.focus; if (!f) return 1e9;
    if (f.kind === 'job') return far(f.o.wx, f.o.wz);
    if (f.kind === 'hide') return farFromLine(f.o.ex, f.o.ez, f.o.x, f.o.z);      // the way in, or the spot itself
    return far(f.o.x, f.o.z);
  }
  const nearFocus = (b) => focusFar(b) <= XR.hand.reach;
  // a thing in the middle of a wide piece of furniture is taken from the furniture's edge, as the rules let the body (numbers.js, handReach)
  const use = game.live.hand.use;
  const nearThrowable = () => body.makers.some((m) => m.canThrow && !m.broken && far(m.x, m.z) <= handReach(m.take, use));

  // once a picture, after the game has placed its things: put the shapes where the controllers are
  // head: the head in the headset's floor space { x, y, z, q: its turn (a quaternion) }
  function frame(wish, presenting, head) {
    const L = wish.hands.left, Rr = wish.hands.right, b = body.state;
    left.visible = !!L; right.visible = !!Rr;
    left.scale.x = right.scale.x = XR.hands.light === 'left' ? -1 : 1;      // the hands changed over: each shape as its mirror picture
    // the right fist is closed on the torch; its first finger lies along the head and closes on the trigger
    if (Rr) { right.position.set(Rr.pos[0], Rr.pos[1], Rr.pos[2]); right.quaternion.set(Rr.turn[0], Rr.turn[1], Rr.turn[2], Rr.turn[3]); rightHand.curl(0.45 + 0.55 * wish.curl.right.index, 1); }
    torch(Rr && presenting ? Rr : null);
    if (L) {
      left.position.set(L.grip[0], L.grip[1], L.grip[2]); left.quaternion.set(L.turn[0], L.turn[1], L.turn[2], L.turn[3]);
      leftHand.curl(wish.curl.left.index, Math.max(wish.curl.left.rest, b.holding >= 0 ? 0.6 : 0));      // closed on a thing held, as far as its size lets it
      left.updateMatrixWorld(true);
      _v.set(L.grip[0], L.grip[1], L.grip[2]).applyMatrix4(rig.matrixWorld);
      s.hand = [_v.x, _v.y, _v.z];
    } else s.hand = null;
    const f = b.focus, d = focusFar(b);
    s.near = f && d <= XR.hand.reach ? { kind: f.kind, i: f.i, far: d } : null;
    s.canTake = b.holding < 0 && nearThrowable();
    s.holding = b.holding;
    leftSkin.emissiveIntensity = s.near || s.canTake ? 0.35 : 0.03;      // the hand lights a little when it can take or use something
    // and buzzes once at the picture it comes within reach; not again while it stays, and not while the buzz is switched off
    const reach = !!(s.near || s.canTake), pad = wish.pads?.left ?? null;
    s.buzz.can = pad?.hapticActuators?.length ?? (pad?.vibrationActuator ? 1 : 0);
    if (reach && !inReach && presenting && XR.buzz.on) buzz(pad);
    inReach = reach;
    // the tablet rides on the left hand while a headset is on and there is a left hand
    const want = presenting && L ? holder : tabletHome;
    if (tablet.parent !== want) want.add(tablet);
    if (want === holder && head) {
      const T = XR.tablet, most = Math.tan((T.inside * Math.PI) / 180);
      _h.set(head.x, head.y, head.z); _q.copy(head.q); _qi.copy(_q).invert();
      // where it would be over the hand, as the head sees it (x right, y up, -z ahead), and no nearer than `near` in front
      _o.set(L.grip[0], L.grip[1] + T.up, L.grip[2]).sub(_h).applyQuaternion(_qi);
      if (_o.z > -T.near) _o.z = -T.near;
      const at = (k) => _c.set(_o.x * k, _o.y * k, _o.z).applyQuaternion(_q).add(_h);
      s.tabletDrawnIn = 0;
      if (standAt(at(1)) > most) {
        // drawn in toward the middle of the view: the furthest out at which the whole of it is still seen
        let lo = 0, hi = 1;
        for (let n = 0; n < 12; n++) { const k = (lo + hi) / 2; if (standAt(at(k)) > most) hi = k; else lo = k; }
        standAt(at(lo));
        s.tabletDrawnIn = _p.set(L.grip[0], L.grip[1] + T.up, L.grip[2]).distanceTo(_c);      // m from its place over the hand
      }
      // and its lower edge is not under the floor a resting hand has (drawn in toward a view that looks down it could be)
      if (s.floor !== null && _c.y < s.floor + slabSize.height / 2) { _c.y = s.floor + slabSize.height / 2; standAt(_c); }
    }
    // a thing held: the game shows its block beside the body; in a headset it is in the left hand
    if (presenting && L && b.holding >= 0) {
      const mesh = heldThing ?? (heldThing = game.things.group.getObjectByName('held thing'));
      // The game stands the thing on the hand it was told of at the last step (its foot at the hand). Here it hangs from the
      // hand as it is now, its top at the hand, as a crate is carried: stood on the hand it is a block 0.3 m high between the
      // eyes and the floor ahead whenever the hand is in front of the body.
      const foot = mesh?.visible ? mesh.position.y - body.makers[b.holding].y : 0;
      if (mesh?.visible) mesh.position.set(s.hand[0], Math.max(s.hand[1] - foot, s.floor !== null ? XR.hide.handFloor + foot : -1e9), s.hand[2]);      // (in a spot that lowered the rig it stands on the floor)
      s.heldAt = mesh?.visible ? [s.hand[0], mesh.position.y + foot, s.hand[2]] : null; s.heldFoot = foot;
    } else s.heldAt = null;
  }
  // (R325) The model of the flashlight in the right hand: the copy 'torch' stands upright on its tail cap and its lens looks
  // along -z, as the right hand's own frame does, so it is turned as the controller is (and as the rig is turned in the world)
  // and its foot point is put `torch.up` under and `torch.ahead` behind where the pointing ray starts. h: the right hand, or
  // null to leave the copy out. Where the page has the copy the two cylinders are left out; where it has none they are drawn.
  const _tq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _te = new THREE.Euler(0, 0, 0, 'YXZ'), _tp = new THREE.Vector3();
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
  function reset() { torch(null); s.hand = s.near = s.heldAt = null; s.floor = null; s.rest.left = s.rest.right = 0; s.canTake = false; inReach = false; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
  return { state: s, frame, rest, under, reset, leaveOut: (on) => { noShapes = !!on; }, nearFocus, nearThrowable, focusFar, cameras: 9,          // the tablet's nine cameras (src/game/input.js: cam 0 to 8)
    shapes: { left, right, holder },
    curls: () => ({ left: [leftHand.group.children[3].rotation.y, leftHand.group.children[4].rotation.y], right: [rightHand.group.children[3].rotation.y, rightHand.group.children[4].rotation.y] }) };     // first finger, second finger (radians at the knuckle), for the check
}
