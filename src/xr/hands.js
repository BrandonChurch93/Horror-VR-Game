import * as THREE from 'three';
import { BODY_DT } from '../core/time.js';
import { XR } from './numbers.js';

// The hands in VR. Plain shapes for now: a block for the left hand, a tube for the flashlight in the right,
// a slab for the tablet, a ball for a thing picked up.
//
//   right hand   holds the flashlight (index.js gives the game's own light the hand's place and aim)
//   left grip    near a thing that can be thrown: takes one; letting go throws it with the hand's own speed
//   left trigger near a light switch, a door or a hiding spot: uses it once; near a job: works on it while held;
//                near a lure: sets it going
//   X            raises and lowers the tablet on the left hand
//
// "Near" is the left hand within `hand.reach` of the thing, measured on the map (the things' heights are not known yet).
// What the hands did is written to wish.acts in the rules' own words (src/sim/night.js, "a real player's step").
// The hands decide nothing about the night: the rules check what they are told.
//
// things: [{ kind: 'throw' | 'switch' | 'door' | 'hide' | 'job' | 'lure', i, x, z }]  i is the thing's place in its own
// list in data/nav.json. The game hands the list over with setThings(); with no list the hands hold nothing.

const G = 9.81;                 // m/s2, the fall of a thrown thing
const BALL = 0.04;              // m, the radius of the stand-in for a thing in the hand

export function makeHands({ rig, scene, solid }) {
  const mat = (color, glow = 0) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, emissive: color, emissiveIntensity: glow });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.14), mat(0x8a8478, 0.03));
  const right = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 12), mat(0x2a2a2c, 0.03));
  tube.rotation.x = Math.PI / 2; tube.position.z = 0.09;          // behind the lens, so the light itself is at the front end
  right.add(tube);
  const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.012, 0.17), new THREE.MeshBasicMaterial({ color: 0x1b2a33, fog: false }));
  tablet.position.set(0.06, 0.1, -0.06); tablet.rotation.x = 1.0;  // held up off the hand, its face tipped toward the player
  left.add(tablet);
  const ballShape = new THREE.Mesh(new THREE.SphereGeometry(BALL, 12, 8), mat(0xb9b2a0, 0.05));
  for (const o of [left, right, tablet, ballShape]) { o.visible = false; o.name = 'xr hand'; }
  rig.add(left, right); scene.add(ballShape);

  let things = [];
  const s = {
    near: null,                 // the thing the left hand is near, or null
    held: null,                 // the thing in the left hand, or null
    flying: null,               // { i, p: [x, y, z], v: [x, y, z] } on the map
    last: null,                 // the last throw: { i, from, v, speed, landed: { x, z }, wall } (for the check)
    fixFor: 0,                  // seconds the hand has been on the job
    hand: [0, 0, 0],            // the left hand on the map
  };
  const trail = [];             // the left hand's last places: { t, p }
  const was = { grab: false, use: false };
  const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _z = new THREE.Vector3();

  // once a frame: put the shapes where the controllers are, find what the left hand is near
  function frame(wish, t) {
    const L = wish.hands.left, Rr = wish.hands.right;
    left.visible = !!L; right.visible = !!Rr;
    tablet.visible = !!L && wish.tablet;
    if (Rr) { right.position.set(Rr.pos[0], Rr.pos[1], Rr.pos[2]); right.quaternion.setFromUnitVectors(_z.set(0, 0, -1), _v.set(Rr.aim[0], Rr.aim[1], Rr.aim[2])); }
    if (L) {
      left.position.set(L.grip[0], L.grip[1], L.grip[2]); left.quaternion.set(L.rot[0], L.rot[1], L.rot[2], L.rot[3]);
      _v.set(L.grip[0], L.grip[1], L.grip[2]).applyMatrix4(rig.matrixWorld);
      s.hand = [_v.x, _v.y, _v.z];
      trail.push({ t, p: [_v.x, _v.y, _v.z] });
      while (trail.length > 2 && trail[1].t <= t - XR.hand.throwOver) trail.shift();
      let best = null, bd = XR.hand.reach;
      for (const th of things) { const d = Math.hypot(th.x - _v.x, th.z - _v.z); if (d <= bd) { bd = d; best = th; } }
      s.near = best;
    } else { s.near = null; trail.length = 0; }
    left.material.emissiveIntensity = s.near ? 0.35 : 0.03;      // the hand lights a little when it can take or use something
    if (s.held) { ballShape.visible = true; ballShape.position.set(s.hand[0], s.hand[1], s.hand[2]); }
    else if (s.flying) { ballShape.visible = true; ballShape.position.set(s.flying.p[0], s.flying.p[1], s.flying.p[2]); }
  }

  // once a step of 1/60 s: grips and triggers, and the flight of a thrown thing
  function step(wish) {
    const a = wish.acts, grab = wish.grab && !!wish.hands.left, use = wish.use && !!wish.hands.left;
    if (grab && !was.grab && !s.held && s.near?.kind === 'throw') s.held = s.near;
    if (!grab && was.grab && s.held) {
      // the throw: the hand's speed over the last `throwOver` seconds
      const now = trail[trail.length - 1], old = trail[0], dt = now && old ? now.t - old.t : 0;
      const v = dt > 1e-4 ? [(now.p[0] - old.p[0]) / dt, (now.p[1] - old.p[1]) / dt, (now.p[2] - old.p[2]) / dt] : [0, 0, 0];
      s.flying = { i: s.held.i, p: s.hand.slice(), v };
      s.last = { i: s.held.i, from: s.hand.slice(), v: v.slice(), speed: Math.hypot(v[0], v[1], v[2]), landed: null, wall: false };
      s.held = null;
    }
    if (use && !was.use && s.near) {
      if (s.near.kind === 'switch') a.sw = s.near.i;
      else if (s.near.kind === 'door') a.door = s.near.i;
      else if (s.near.kind === 'hide') a.hide = s.near.i;
      else if (s.near.kind === 'lure') a.lures.push(s.near.i);
    }
    if (use && s.near?.kind === 'job') { a.fix = s.near.i; s.fixFor += BODY_DT; } else { a.fix = -1; s.fixFor = 0; }
    was.grab = grab; was.use = use;
    const f = s.flying;
    if (f) {
      f.v[1] -= G * BODY_DT;
      const nx = f.p[0] + f.v[0] * BODY_DT, nz = f.p[2] + f.v[2] * BODY_DT;
      if (solid(nx, nz)) { f.v[0] = f.v[2] = 0; s.last.wall = true; }       // it meets a wall and drops at its foot
      else { f.p[0] = nx; f.p[2] = nz; }
      f.p[1] += f.v[1] * BODY_DT;
      if (f.p[1] <= BALL) {
        f.p[1] = BALL;
        a.throws.push({ i: f.i, x: f.p[0], y: f.p[2] });                    // the rules' map y is the world's z
        if (a.throws.length > 16) a.throws.shift();
        s.last.landed = { x: f.p[0], z: f.p[2] };
        ballShape.position.set(f.p[0], f.p[1], f.p[2]);                     // it lies where it fell
        s.flying = null;
      }
    }
  }
  function reset() { s.near = s.held = s.flying = s.last = null; s.fixFor = 0; trail.length = 0; was.grab = was.use = false; for (const o of [left, right, tablet, ballShape]) o.visible = false; }
  return { state: s, frame, step, reset, setThings: (list) => { things = list ?? []; }, shapes: { left, right, tablet, ball: ballShape } };
}
