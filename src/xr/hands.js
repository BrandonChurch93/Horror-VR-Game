import * as THREE from 'three';
import { XR } from './numbers.js';

// The hands in VR. Plain shapes for now (stand-ins, replaced in Phase 5): a block for the left hand, a tube for the
// flashlight in the right.
//
//   right hand   holds the flashlight (index.js gives the game's own light the hand's place and aim)
//   left hand    takes, throws and uses. The game picks the thing (the one in front of the body, src/game/body.js);
//                the hand must be within `hand.reach` of it, measured on the map, for the trigger or the grip to count.
//                The hand lights a little when it is.
//   the tablet   is the game's own tablet (src/game/tablet.js), held on the left hand instead of before the eyes.
//                It stands over the hand and faces the head, upright, however the hand is turned. It cannot be half
//                out of view: where the hand is too low, too far to the side or behind, the tablet is drawn in toward
//                the middle of the view, only as far as it takes for the whole of it to be seen by both eyes
//                (`tablet` in numbers.js). With the hand held up in front, as with a phone, it is over the hand.
//   a thing held is the game's own block, shown in the left hand instead of beside the body
//
// The hands decide nothing about the night: they only say whether the hand is near enough to ask.

// game: src/game/game.js (body.makers, body.hides, tablet, things); rig: the headset's floor in the world
export function makeHands({ rig, game }) {
  const mat = (color, glow = 0) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, emissive: color, emissiveIntensity: glow });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.14), mat(0x8a8478, 0.03));
  const right = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 12), mat(0x2a2a2c, 0.03));
  tube.rotation.x = Math.PI / 2; tube.position.z = 0.09;          // behind the lens, so the light itself is at the front end
  right.add(tube);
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
  for (const o of [left, right]) { o.visible = false; o.name = 'xr hand'; }
  rig.add(left, right);

  const body = game.body, tablet = game.tablet.group, tabletHome = tablet.parent;
  const s = {
    hand: null,                 // the left hand on the map [x, y, z], or null when there is no left controller
    near: null,                 // what the left hand is near: { kind, i, far } (the game's thing in front), or null
    canTake: false,             // the left hand is near a thing that can be thrown
    holding: -1,
    heldAt: null,               // where the thing held is drawn [x, y, z]
    tabletDrawnIn: 0,           // m the tablet is drawn away from its place over the hand, to be wholly in view (0: it is over the hand)
  };
  const _v = new THREE.Vector3();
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
  const nearThrowable = () => body.makers.some((m) => m.canThrow && !m.broken && far(m.x, m.z) <= XR.hand.reach);

  // once a picture, after the game has placed its things: put the shapes where the controllers are
  // head: the head in the headset's floor space { x, y, z, q: its turn (a quaternion) }
  function frame(wish, presenting, head) {
    const L = wish.hands.left, Rr = wish.hands.right, b = body.state;
    left.visible = !!L; right.visible = !!Rr;
    if (Rr) { right.position.set(Rr.pos[0], Rr.pos[1], Rr.pos[2]); right.quaternion.setFromUnitVectors(_v.set(0, 0, -1), new THREE.Vector3(Rr.aim[0], Rr.aim[1], Rr.aim[2])); }
    if (L) {
      left.position.set(L.grip[0], L.grip[1], L.grip[2]); left.quaternion.set(L.rot[0], L.rot[1], L.rot[2], L.rot[3]);
      left.updateMatrixWorld(true);
      _v.set(L.grip[0], L.grip[1], L.grip[2]).applyMatrix4(rig.matrixWorld);
      s.hand = [_v.x, _v.y, _v.z];
    } else s.hand = null;
    const f = b.focus, d = focusFar(b);
    s.near = f && d <= XR.hand.reach ? { kind: f.kind, i: f.i, far: d } : null;
    s.canTake = b.holding < 0 && nearThrowable();
    s.holding = b.holding;
    left.material.emissiveIntensity = s.near || s.canTake ? 0.35 : 0.03;      // the hand lights a little when it can take or use something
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
    }
    // a thing held: the game shows its block beside the body; in a headset it is in the left hand
    if (presenting && L && b.holding >= 0) {
      const m = body.makers[b.holding];
      const mesh = game.things.group.children.find((o) => o.isMesh && o.visible && o.position.x === m.x && o.position.z === m.z);
      if (mesh) mesh.position.set(s.hand[0], s.hand[1], s.hand[2]);
      s.heldAt = mesh ? mesh.position.toArray() : null;
    } else s.heldAt = null;
  }
  function reset() { s.hand = s.near = s.heldAt = null; s.canTake = false; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
  return { state: s, frame, reset, nearFocus, nearThrowable, focusFar, cameras: 9,          // the tablet's nine cameras (src/game/input.js: cam 0 to 8)
    shapes: { left, right, holder } };
}
