import * as THREE from 'three';
import { XR } from './numbers.js';
import { WORDS } from '../game/input.js';

// A fix done by the hand itself (the lead's mails 248 and 249 of Dec 14, the rough pass of Phase 5).
//
// The rules stay the night's. The game goes on seeing its one input for a fix, `use`, with the fault in front of the body and
// the feet still (src/game/body.js), and counts its own seconds (src/sim/night.js). What changes in the headset, for the
// faults in the table `fix.jobs` of numbers.js, is what makes that `use` true: no longer the left trigger held anywhere within
// reach, but the left hand at the piece, doing what the map's words say. Letting go, or taking the hand away, makes `use`
// false, and the game stops counting as it does when the trigger is let go. Every fault that is not in the table is fixed as
// before. Keyboard and mouse know nothing of this file.
//
//   a lever (J1, "Open the panel and throw the big lever back up")
//       The left grip closes with the hand within `fix.grip` of the handle: the hand holds it. While it holds, `use` is
//       true as long as the hand is not under the handle (by more than `fix.slack`): the hand lifts, and the lever comes
//       up under it as fast as the game counts and no faster. A hand that lifts faster than that is not thrown off: it
//       holds as long as it is within `fix.hold` of the way the handle still has to go (from where it is to its top), so
//       it may go ahead and wait at the top. A hand that stops lifting is left behind: the count stops once the handle
//       as drawn is the slack over it, and the lever stops at what the rules had counted by then (they count four times
//       a second; tools/xrfix.mjs measures how far over the hand that is). The grip opened, or the hand further than
//       `fix.hold` from that way (under the handle, or off to a side): it has let go, and must close on the handle
//       again. The lever stays where it was left: the rules keep the seconds already worked.
//
//   buttons (J5 "Hold the hoist button until the door is down", J10 "Hold silence, then reset", J11 "Restart the recorder
//   and wait for it to boot", J6 "Key in the reset on the wall panel")
//       No grip and no trigger: the tip of the left hand's first finger (as the hand is drawn, open) pushes a button in.
//       `use` is true while that tip is within `fix.press` of the button's middle line and at least `fix.in` past its face
//       at rest, and no further in than `fix.through` (a hand held through the wall presses nothing). The cap goes in
//       under the finger as far as it is pushed, up to `fix.travel`. The finger drawn back or slid off: `use` is false and
//       the count stops; the rules keep the seconds already worked. A fault with more than one button has them pressed
//       in turn: each has its part of the fault's seconds (`to`: the share of the count at which its part ends), the one
//       whose part the count is in is lit, and only that one counts. A button whose part is done stays in.
//
//   a knob (J12 "Turn the tap off"; J3's dial, "Hold the reset, then turn the dial back")
//       The left grip closes with the hand within `fix.grip` of the knob: the hand holds it. While it holds, `use` is true as
//       long as the hand has turned at least as far as the knob has since the grip closed, less `fix.behind` degrees: the
//       hand turns (the wrist rolls about the line that stands out from the wall), and the knob comes round under it as
//       fast as the game counts and no faster. A hand that turns faster may go ahead and wait. A hand that stops turning,
//       or turns the other way, is left behind and the count stops. The grip opened, or the hand further than `fix.hold`
//       from the knob: it has let go, and must close on it again (a wrist that cannot make the whole turn in one go lets go
//       and takes it again: the knob stays where it was, the rules keep the seconds already worked).
//
//   a wheel (J4 "Turn the wheel valve shut with both hands")
//       Both grips close, each hand within `fix.rim` of the wheel's rim: the left hand and the right, which keeps the
//       flashlight (the lead's mail 249, ruling on J4: its light goes where that hand goes). `use` is true while both hold
//       and each hand has gone at least as far round the hub as the wheel has since that hand took it, less `fix.behind`
//       degrees. A hand that opens, or leaves the rim by more than `fix.rim`, has let go: the count stops until both hold
//       again (so the hands may go round one after the other).
//
//   several parts in turn (J3: a button, then a dial; J7, J8, J9: two things moved one after the other)
//       A fault's seconds may be shared between parts (`to`: the share of the count at which a part ends). Only the part
//       the count is in is live, and it is lit amber; a part that is done is green and stays as it was left.
//
//   a thing on a way of its own (J7 "Swing the case door shut and turn the key", J8 "Reach up, pull it shut, drop the latch",
//   J9 "Open the amp cupboard and pull the plug"): a leaf that swings on an upright hinge, or a thing that slides along a line
//       The left grip closes with the hand within `fix.grip` of the thing's handle: the hand holds it. While it holds, `use`
//       is true as long as the hand is not behind the handle along its way (by more than `fix.slack`): the hand goes, and the
//       thing comes with it as fast as the game counts and no faster. A hand that goes faster keeps its hold as long as it
//       is within `fix.hold` of the way the handle still has to go, and may wait at the end. A hand that stops is left behind
//       and the count stops. The grip opened, or the hand off that way: it has let go, and the thing stays where it was.
//
//   a handset (J2 "Lift the handset, listen, hang up")
//       The left grip closes with the hand within `fix.grip` of the handset on its hook: the hand has it, and it goes where
//       the hand goes. The fault's seconds are three stages. Lift (the first `lift` of the count): `use` is true while the
//       hand is at least as far on its way from the hook to the ear as the count is through the stage. Listen (to `back`):
//       while the hand is within `fix.ear` of the head. Hang up (the rest): while the hand is at least as far on its way back
//       to the hook. The grip opened at any time: the handset is back on its hook at once (it is not left in the air), `use`
//       is false, and the rules keep the seconds already worked: the hand takes it again and goes on where the count is.
//
// What the hand moves is seen moving: plain shapes of my own, drawn at the fault while a headset is on and at no other
// time (not on the page, not in a capture frame). They show the game's own count and nothing of their own. The rooms'
// pieces are the rooms', the fault boxes are the night's (src/game/things.js). REQUEST R300: the moving parts drawn for
// good, on both settings, by their owners; these shapes go when they are.
//
// The words of the prompt are the game's line with the source's own name for the hold (src/game/input.js: a source may
// carry a table of its own with the same lines). For a fault in the table the line `hold` names the hand and the piece.

// CARRIED HERE UNTIL R301, TO BE TAKEN OUT: the lead's mail 249 gives these words one home, the night's table (the map's own
// fix words and the seconds left, no button name). Until the night builder has built that, the line for a fix by hand
// lives here. When R301 is on build this table and the getter `hold` below go, and the source carries the night's words.
const HOLD = {
  lever: 'Left grip on the lever, held and lifted', button: 'Left finger on the button, pushed in and held', buttons: 'Left finger on the lit button, pushed in and held',
  knob: (name) => `Left grip on the ${name}, held and turned`, wheel: 'Both grips on the wheel, held and turned',
  move: (name, verb) => `Left grip on the ${name}, held and ${verb}`,
  handset: { lift: 'Left grip on the handset, lifted to the ear', listen: 'Left grip on the handset, held at the ear', back: 'Left grip on the handset, hung up again' },
};

const WAY = 8;       // the points the way of a handle is measured at (a lever's arc of 100 degrees and 0.2 m: 8 parts are 4.4 cm apart)
const GREY = 0x3a3a3c, AMBER = 0xb8891a, GREEN = 0x1f5a2a;

// scene: three's scene; game: src/game/game.js (body.jobs, body.state, session)
export function makeFix({ scene, game }) {
  const gb = game.body, rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI, F = XR.fix;
  const mat = (color, glow) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2, emissive: color, emissiveIntensity: glow });
  const far3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const group = new THREE.Group(); group.name = 'fix by hand (headset only)'; group.visible = false;
  let added = false;                       // the shapes join the scene at the first picture of a headset, not before
  // the colour of a part by its place in the fault's turn: lit while the count is in it, green once it is done
  const tint = (m, role) => { const c = role === 'now' ? AMBER : role === 'done' ? GREEN : GREY; m.color.setHex(c); m.emissive.setHex(c); m.emissiveIntensity = role === 'now' ? 0.55 : role === 'done' ? 0.12 : 0.03; };
  // How far a hand has turned, clockwise as one who looks at the wall sees it, between two of its turns (quaternions in the
  // world): the part of the turn from `was` to `now` that is about the line standing out from the wall (nx, 0, nz), degrees
  const rolled = (now, was, nx, nz) => {
    const [ax, ay, az, aw] = now, bx = -was[0], by = -was[1], bz = -was[2], bw = was[3];
    const x = aw * bx + ax * bw + ay * bz - az * by, z = aw * bz + ax * by - ay * bx + az * bw, w = aw * bw - ax * bx - ay * by - az * bz;
    let a = 2 * Math.atan2(x * nx + z * nz, w); if (a > Math.PI) a -= 2 * Math.PI; else if (a < -Math.PI) a += 2 * Math.PI;
    return -deg(a);
  };
  const sgn = (v) => (v < 0 ? -1 : 1);

  // Every kind of part: build (its shapes), place (drawn at the share `t.local` of its own way, with `t.role`), step (is
  // the hand doing it now? `live`: the count is in this part), drop (the hand is no longer at the piece), state, hold (words)

  // ---- a lever ----
  const lever = {
    hold: () => HOLD.lever,
    build(p, t) {
      const s = t.s, arm = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.03), mat(0x2c2c2e, 0.03)); base.position.z = -0.005;
      const rod = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, s.arm), mat(0x2c2c2e, 0.03)); rod.position.z = s.arm / 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(s.bar, 0.036, 0.036), mat(0x8a1f16, 0.08)); bar.position.z = s.arm;
      arm.add(rod, bar); p.root.add(base, arm); t.arm = arm;
      Object.assign(t, { handle: [0, 0, 0], held: false, far: null, off: null, under: null, takes: 0, lets: 0 });
    },
    // where the middle of the handle is in the world with the lever at a share of its way up
    at(p, t, share) { const s = t.s, a = rad(s.from + (s.to - s.from) * share); return p.point(0, s.arm * Math.sin(a), s.arm * Math.cos(a)); },
    place(p, t) { const s = t.s; t.arm.rotation.x = -rad(s.from + (s.to - s.from) * t.local); t.handle = lever.at(p, t, t.local); },
    // how far a hand is from the way the handle still has to go (from where it is drawn to its top), m
    fromWay(p, t, hand) { let least = Infinity; for (let k = 0; k <= WAY; k++) least = Math.min(least, far3(hand, lever.at(p, t, t.local + ((1 - t.local) * k) / WAY))); return least; },
    step(p, t, { left }, { closed, grab, full }, live) {
      const h = t.handle, hand = left?.grip ?? null;
      t.far = hand ? far3(hand, h) : null; t.off = hand ? lever.fromWay(p, t, hand) : null; t.under = hand ? h[1] - hand[1] : null;
      if (t.held && (!grab || !hand || t.off > F.hold || !live)) { t.held = false; t.lets++; }
      if (!t.held && closed && grab && hand && !full && live && t.far <= F.grip) { t.held = true; t.takes++; }
      return t.held && t.under <= F.slack;
    },
    drop(p, t) { if (t.held) { t.held = false; t.lets++; } },
    state: (p, t) => ({ handle: [...t.handle], top: lever.at(p, t, 1), held: t.held, far: t.far, off: t.off, under: t.under, takes: t.takes, lets: t.lets }),
  };

  // ---- a button (the fault's buttons see the finger together: step() below) ----
  const button = {
    hold: (p) => (p.parts.filter((t) => t.kind === 'button').length > 1 ? HOLD.buttons : HOLD.button),
    build(p, t) {
      const s = t.s;
      t.m = mat(GREY, 0.03); t.cap = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.deep, 14), t.m);
      t.cap.rotation.x = Math.PI / 2;                       // its round faces look out from the wall and into it
      const seat = new THREE.Mesh(new THREE.BoxGeometry(s.r * 2 + 0.016, s.r * 2 + 0.016, 0.006), mat(0x1c1c1e, 0.02)); seat.position.set(s.side, s.up, -s.deep + 0.003);
      p.root.add(seat, t.cap);
      Object.assign(t, { push: 0, face: [0, 0, 0], side: null, depth: null, on: false });
    },
    place(p, t) {
      const s = t.s, push = t.role === 'done' ? F.travel : t.on ? Math.min(F.travel, Math.max(0, t.depth)) : 0;
      t.push = push; t.cap.position.set(s.side, s.up, -s.deep / 2 - push);
      t.face = p.point(s.side, s.up, 0);                                      // the middle of its face at rest
      tint(t.m, t.role);
    },
    // where the finger's tip is by this button: is it on it (the cap goes in under it)?
    feel(p, t, tip) {
      if (!tip) { t.side = t.depth = null; t.on = false; return; }
      const d = [tip[0] - t.face[0], tip[1] - t.face[1], tip[2] - t.face[2]], out = d[0] * p.nx + d[2] * p.nz;
      t.depth = -out; t.side = Math.hypot(d[0] - out * p.nx, d[1], d[2] - out * p.nz);
      t.on = t.side <= F.press && t.depth >= 0 && t.depth <= F.through;
    },
    drop(p, t) { t.on = false; },
    state: (p, t) => ({ face: [...t.face], push: t.push, side: t.side, depth: t.depth }),
  };

  // ---- a knob, turned by the wrist ----
  const knob = {
    hold: (p, t) => HOLD.knob(t.s.name ?? 'knob'),
    build(p, t) {
      // `rides`: the knob sits on a leaf (the part of that number) and swings with it; it is where its numbers say once the leaf is flat on the piece's plane
      const s = t.s, dial = new THREE.Group(), host = s.rides != null ? p.parts[s.rides] : null; dial.position.set((s.side ?? 0) - (host ? host.s.hinge : 0), s.up ?? 0, 0);
      t.m = mat(GREY, 0.03);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.deep, 14), t.m); body.rotation.x = Math.PI / 2; body.position.z = s.deep / 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(s.r * 0.5, s.r * 2 * (s.long ?? 1), 0.014), mat(0xd8d2c4, 0.12)); bar.position.z = s.deep + 0.007;   // the pointer: it shows the turn
      dial.add(body, bar); (host ? host.swing : p.root).add(dial); t.dial = dial;
      Object.assign(t, { at: [0, 0, 0], angle: 0, held: false, far: null, turned: 0, wanted: 0, local0: 0, was: null, takes: 0, lets: 0 });
    },
    place(p, t) {
      const s = t.s; t.angle = (s.start ?? 0) + t.local * s.turn; t.dial.rotation.z = -rad(t.angle);       // clockwise for one who looks at the wall
      t.at = p.point(s.side ?? 0, s.up ?? 0, s.deep); tint(t.m, t.role === 'rest' || t.role === 'wait' ? 'rest' : t.role);
    },
    step(p, t, { left }, { closed, grab, full }, live) {
      const hand = left?.grip ?? null, rot = left?.rot ?? null;
      t.far = hand ? far3(hand, t.at) : null;
      if (t.held && (!grab || !hand || !rot || t.far > F.hold || !live)) { t.held = false; t.lets++; }
      if (!t.held && closed && grab && hand && rot && !full && live && t.far <= F.grip) { t.held = true; t.takes++; t.turned = 0; t.local0 = t.local; t.was = rot; }
      if (!t.held) { t.was = null; return false; }
      t.turned += rolled(rot, t.was, p.nx, p.nz); t.was = rot;
      const g = sgn(t.s.turn); t.wanted = (t.local - t.local0) * t.s.turn;
      return g * t.turned >= g * t.wanted - F.behind;
    },
    drop(p, t) { if (t.held) { t.held = false; t.lets++; } t.was = null; },
    state: (p, t) => ({ at: [...t.at], angle: t.angle, sweep: t.s.turn, held: t.held, far: t.far, turned: t.turned, wanted: t.wanted, takes: t.takes, lets: t.lets }),
  };

  // ---- a wheel, turned by both hands on its rim ----
  const wheel = {
    hold: () => HOLD.wheel,
    build(p, t) {
      const s = t.s, turn = new THREE.Group(); turn.position.set(s.side ?? 0, s.up ?? 0, 0);
      t.m = mat(GREY, 0.03);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(s.r, s.tube, 8, 28), t.m);                          // lies flat on the wall's plane
      const one = new THREE.Mesh(new THREE.BoxGeometry(0.022, s.r * 2, 0.014), mat(0xd8d2c4, 0.12));          // the light spoke shows the turn
      const two = new THREE.Mesh(new THREE.BoxGeometry(s.r * 2, 0.022, 0.012), mat(0x2c2c2e, 0.03));
      const stem = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, s.stem), mat(0x2c2c2e, 0.03)); stem.position.set(s.side ?? 0, s.up ?? 0, -s.stem / 2);
      turn.add(ring, one, two); p.root.add(stem, turn); t.turn = turn;
      const hand = () => ({ held: false, far: null, at: null, travel: 0, local0: 0, was: null, takes: 0, lets: 0 });
      Object.assign(t, { centre: [0, 0, 0], angle: 0, L: hand(), R: hand() });
    },
    place(p, t) { const s = t.s; t.angle = t.local * s.turn; t.turn.rotation.z = -rad(t.angle); t.centre = p.point(s.side ?? 0, s.up ?? 0, 0); tint(t.m, t.role === 'rest' || t.role === 'wait' ? 'rest' : t.role); },
    // a hand by the wheel: how far it is from the rim's circle (m), and where it is round the hub (degrees clockwise from the top, as one who looks at the wall sees it)
    feel(p, t, h, grip) {
      if (!grip) { h.far = h.at = null; return; }
      const d = [grip[0] - t.centre[0], grip[1] - t.centre[1], grip[2] - t.centre[2]], out = d[0] * p.nx + d[2] * p.nz, right = d[0] * p.nz - d[2] * p.nx;
      h.far = Math.hypot(Math.hypot(right, d[1]) - t.s.r, out); h.at = deg(Math.atan2(right, d[1]));
    },
    one(p, t, h, grip, closed, grab, free, live) {
      wheel.feel(p, t, h, grip);
      if (h.held && (!grab || !grip || h.far > F.rim || !live)) { h.held = false; h.lets++; }
      if (!h.held && closed && grab && grip && free && live && h.far <= F.rim) { h.held = true; h.takes++; h.travel = 0; h.local0 = t.local; h.was = h.at; }
      if (!h.held) { h.was = null; return false; }
      let d = h.at - h.was; if (d > 180) d -= 360; else if (d < -180) d += 360;
      h.travel += d; h.was = h.at;
      const g = sgn(t.s.turn);
      return g * h.travel >= g * (t.local - h.local0) * t.s.turn - F.behind;
    },
    step(p, t, { left, right }, { closed, grab, full, closedR, grabR }, live) {
      const l = wheel.one(p, t, t.L, left?.grip ?? null, closed, grab, !full, live), r = wheel.one(p, t, t.R, right?.grip ?? null, closedR, grabR, true, live);
      return l && r;
    },
    drop(p, t) { for (const h of [t.L, t.R]) { if (h.held) { h.held = false; h.lets++; } h.was = null; } },
    state: (p, t) => {
      const hand = (h) => ({ held: h.held, far: h.far, at: h.at, travel: h.travel, wanted: (t.local - h.local0) * t.s.turn, takes: h.takes, lets: h.lets });
      return { centre: [...t.centre], r: t.s.r, angle: t.angle, sweep: t.s.turn, left: hand(t.L), right: hand(t.R) };
    },
  };

  // ---- a thing on a way of its own: the hand grips its handle and takes it along. `way`: build (its shapes), place, at
  // (where the handle is at a share of the way), share (how far along the way a hand is, 0 to 1), length (m), more (for the check)
  const mover = (way) => {
    // how far a hand is from the way the handle still has to go (from where it is drawn to its end), m
    const fromWay = (p, t, hand) => { let least = Infinity; for (let k = 0; k <= WAY; k++) least = Math.min(least, far3(hand, way.at(p, t, t.local + ((1 - t.local) * k) / WAY))); return least; };
    return {
      hold: (p, t) => HOLD.move(t.s.name ?? 'handle', t.s.verb ?? 'moved'),
      build(p, t) {
        t.m = mat(GREY, 0.03); way.build(p, t);
        t.way = []; for (let k = 0; k <= 16; k++) t.way.push(way.at(p, t, k / 16));           // the handle's whole way, for the check
        Object.assign(t, { handle: [0, 0, 0], held: false, far: null, off: null, ahead: null, takes: 0, lets: 0 });
      },
      place(p, t) { way.place(p, t); t.handle = way.at(p, t, t.local); tint(t.m, t.role); },
      step(p, t, { left }, { closed, grab, full }, live) {
        const hand = left?.grip ?? null;
        t.far = hand ? far3(hand, t.handle) : null; t.off = hand ? fromWay(p, t, hand) : null;
        t.ahead = hand ? (way.share(p, t, hand) - t.local) * way.length(t) : null;             // m the hand is ahead of the handle along the way (less than 0: behind it)
        if (t.held && (!grab || !hand || t.off > F.hold || !live)) { t.held = false; t.lets++; }
        if (!t.held && closed && grab && hand && !full && live && t.far <= F.grip) { t.held = true; t.takes++; }
        return t.held && t.ahead >= -F.slack;
      },
      drop(p, t) { if (t.held) { t.held = false; t.lets++; } },
      state: (p, t) => ({ name: t.s.name ?? 'handle', handle: [...t.handle], way: t.way, length: way.length(t), held: t.held, far: t.far, off: t.off, ahead: t.ahead, takes: t.takes, lets: t.lets, ...way.more(p, t) }),
    };
  };
  // a leaf on an upright hinge: `hinge` m to the right of the piece's middle, lying to the right of it (`dir` 1) or to the left
  // (-1) when flat on the piece's plane, `from` and `to` degrees out from that plane; its handle `grip` m from the hinge
  const leafWay = {
    build(p, t) {
      const s = t.s, swing = new THREE.Group(); swing.position.set(s.hinge, 0, 0);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.tall, s.thick ?? 0.02), s.glass
        ? new THREE.MeshStandardMaterial({ color: 0x9fb4b8, roughness: 0.25, metalness: 0, transparent: true, opacity: 0.3, depthWrite: false })
        : mat(0x3b2a1c, 0.03));
      pane.position.set((s.dir * s.w) / 2, s.up ?? 0, 0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.07), t.m); bar.position.set(s.dir * s.grip, 0, 0);      // the handle: it stands out on both faces
      swing.add(pane, bar); p.root.add(swing); t.swing = swing; t.angle = s.from;
    },
    at(p, t, share) { const s = t.s, a = rad(s.from + (s.to - s.from) * share); return p.point(s.hinge + s.dir * s.grip * Math.cos(a), 0, s.grip * Math.sin(a)); },
    place(p, t) { const s = t.s; t.angle = s.from + (s.to - s.from) * t.local; t.swing.rotation.y = -s.dir * rad(t.angle); },
    share(p, t, hand) {
      const s = t.s, h = p.point(s.hinge, 0, 0), dx = hand[0] - h[0], dz = hand[2] - h[2], out = dx * p.nx + dz * p.nz, right = dx * p.nz - dz * p.nx;
      return Math.min(1, Math.max(0, (deg(Math.atan2(out, s.dir * right)) - s.from) / (s.to - s.from)));
    },
    length: (t) => rad(Math.abs(t.s.to - t.s.from)) * t.s.grip,
    more: (p, t) => ({ angle: t.angle, sweep: t.s.to - t.s.from }),
  };
  // a thing that slides along a line from `a` to `b` (each: m to the right, up, out from the piece's middle); the hand takes its middle
  const slideWay = {
    build(p, t) {
      const s = t.s; t.body = new THREE.Mesh(new THREE.BoxGeometry(...s.size), t.m); p.root.add(t.body);
      if (s.plate) { const plate = new THREE.Mesh(new THREE.BoxGeometry(...s.plate.size), mat(0x1c1c1e, 0.02)); plate.position.set(...s.plate.at); p.root.add(plate); }
    },
    mid: (t, k) => t.s.a.map((v, i) => v + (t.s.b[i] - v) * k),
    at(p, t, share) { return p.point(...slideWay.mid(t, share)); },
    place(p, t) { t.body.position.set(...slideWay.mid(t, t.local)); },
    share(p, t, hand) {
      const A = slideWay.at(p, t, 0), B = slideWay.at(p, t, 1), d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
      return Math.min(1, Math.max(0, ((hand[0] - A[0]) * d[0] + (hand[1] - A[1]) * d[1] + (hand[2] - A[2]) * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])));
    },
    length: (t) => far3(t.s.a, t.s.b),
    more: () => ({}),
  };
  const leaf = mover(leafWay), slide = mover(slideWay);

  // ---- a handset: taken from its hook, carried to the ear, held there, hung up again ----
  const handset = {
    hold: (p, t) => HOLD.handset[t.stage],
    // the stage the game's own count is in
    stageOf: (p, t) => (p.target < t.s.lift - 1e-9 ? 'lift' : p.target < t.s.back - 1e-9 ? 'listen' : 'back'),
    build(p, t) {
      const s = t.s; t.m = mat(GREY, 0.03);
      const hook = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.03, 0.04), mat(0x1c1c1e, 0.02)); hook.position.set(0, s.size[1] / 2 - 0.03, -0.035); p.root.add(hook);
      t.body = new THREE.Mesh(new THREE.BoxGeometry(...s.size), t.m); group.add(t.body);      // in the world, not on the piece: it goes with the hand
      t.home = p.point(0, 0, 0); t.rest = p.root.quaternion.clone();
      Object.assign(t, { stage: 'lift', held: false, far: null, toEar: null, toHome: null, at: [...t.home], ear: null, want: 0, takes: 0, lets: 0 });
    },
    place(p, t) {
      t.stage = handset.stageOf(p, t);
      const hand = t.held ? seen?.left : null;
      if (hand) { t.body.position.set(...hand.grip); t.body.quaternion.set(...hand.rot); t.at = [...hand.grip]; }      // its length lies across the palm
      else { t.body.position.set(...t.home); t.body.quaternion.copy(t.rest); t.at = [...t.home]; }
      t.body.visible = p.root.visible; tint(t.m, t.role);
    },
    step(p, t, { left, head }, { closed, grab, full }, live) {
      const hand = left?.grip ?? null, s = t.s;
      t.ear = head ? [...head] : null;
      t.toHome = hand ? far3(hand, t.home) : null; t.toEar = hand && head ? far3(hand, head) : null; t.far = t.held ? 0 : t.toHome;
      if (t.held && (!grab || !hand || !live)) { t.held = false; t.lets++; }
      if (!t.held && closed && grab && hand && !full && live && t.toHome <= F.grip) { t.held = true; t.takes++; t.far = 0; }
      if (!t.held || !head) return false;
      // the way between the hook and the ear, m (the ear: anywhere within `fix.ear` of the head; the hook: within `fix.grip` of it)
      const L = Math.max(0.1, far3(t.home, head) - F.ear), stage = handset.stageOf(p, t), near = (far, by) => 1 - Math.min(1, Math.max(0, (far - by) / L));
      if (stage === 'listen') { t.want = 1; return t.toEar <= F.ear; }
      if (stage === 'lift') { t.want = p.target / s.lift; return (near(t.toEar, F.ear) - t.want) * L >= -F.slack; }
      t.want = (p.target - s.back) / (1 - s.back); return (near(t.toHome, F.grip) - t.want) * L >= -F.slack;
    },
    drop(p, t) { if (t.held) { t.held = false; t.lets++; } },
    state: (p, t) => ({ home: [...t.home], at: [...t.at], ear: t.ear, stage: t.stage, held: t.held, far: t.far, toEar: t.toEar, toHome: t.toHome, want: t.want, takes: t.takes, lets: t.lets }),
  };
  const KINDS = { lever, button, knob, wheel, leaf, slide, handset };
  // the parts of a fault as its row of the table gives them: { kind, s: the part's own numbers, begin, end: the shares of the fault's count it runs between }
  const partsOf = (spec) => {
    const list = spec.kind === 'buttons' ? spec.list.map((b) => ({ kind: 'button', s: { r: spec.r, deep: spec.deep, side: b.side, up: b.up }, end: b.to }))
      : spec.kind === 'parts' ? spec.parts.map((q) => ({ kind: q.kind, s: q, end: q.to }))
        : spec.kind === 'moves' ? spec.parts.map((q) => ({ kind: q.kind, s: q, end: q.ends }))      // `ends`: a leaf's `to` is its angle
        : [{ kind: spec.kind, s: spec, end: 1 }];
    list.forEach((t, i) => { t.begin = i ? list[i - 1].end : 0; t.local = 1; t.role = 'rest'; });
    return list;
  };

  const pieces = {};
  let seen = null;                         // the hands as the source last gave them, for the check
  for (const [code, spec] of Object.entries(F.jobs)) {
    const o = gb.jobs.find((q) => q.code === code); if (!o) continue;
    const parts = partsOf(spec); if (parts.some((t) => !KINDS[t.kind])) continue;
    // the way out from the wall: from the fault's point on the wall to the place the map stands the body at for it
    const dx = o.x - o.wx, dz = o.z - o.wz, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d;
    const root = new THREE.Group(); root.position.set(o.wx + nx * spec.off, spec.height, o.wz + nz * spec.off); root.rotation.y = Math.atan2(nx, nz);   // its +z looks out from the wall, its +x to the right of one who looks at the wall
    group.add(root);
    // a point of the piece's own frame (to the right, up, out from the wall; from the root) in the world
    const point = (right, up, out) => [root.position.x + nz * right + nx * out, spec.height + up, root.position.z - nx * right + nz * out];
    const p = pieces[code] = { code, spec, parts, o, nx, nz, root, point, share: 1, target: 1, broken: false, use: false, turn: -1, pressed: -1 };
    for (const t of parts) { KINDS[t.kind].build(p, t); KINDS[t.kind].place(p, t); }
  }
  const nightJob = (code) => game.session?.night.jobs.find((j) => j.code === code) ?? null;
  // the piece of the fault the game has in front of the body, when that fault is one the hand does itself
  const claims = (b) => (b.phase === 'free' && b.focus?.kind === 'job' ? pieces[b.focus.o.code] ?? null : null);
  const dropAll = (p) => { for (const t of p.parts) KINDS[t.kind].drop(p, t); p.pressed = -1; p.use = false; };
  const NONE = { left: null, right: null };

  // Once a body step, asked by the source (input.js) in place of the trigger: are the hands doing the fix now?
  // b: the game's body; hands: { left, right, head } in the world; a hand: null or { grip: [x, y, z] the middle of the grip, rot: the
  // hand's turn (a quaternion), and for the left tip: [x, y, z] the end of the first finger as drawn open }; head: [x, y, z];
  // closed: the left grip closed since the last step; grab: it is held now; full: the left hand already carries a thing;
  // closedR, grabR: the same of the right grip
  function step(b, hands, flags) {
    seen = hands ?? NONE;
    const p = claims(b);
    for (const q of Object.values(pieces)) if (q !== p) dropAll(q);      // the body turned away from it
    if (!p) return false;
    // the buttons see the finger together: of two keys under one finger, the one it is nearer the middle of
    p.pressed = -1; let least = Infinity;
    p.parts.forEach((t, i) => { if (t.kind !== 'button') return; button.feel(p, t, seen.left?.tip ?? null); if (t.on && t.depth >= F.in && t.side < least) { least = t.side; p.pressed = i; } });
    let use = false;
    p.parts.forEach((t, i) => { if (t.kind === 'button') return; const did = KINDS[t.kind].step(p, t, seen, flags, i === p.turn); if (i === p.turn) use = did; });
    if (p.parts[p.turn]?.kind === 'button') use = p.pressed === p.turn;
    p.use = !!use;
    return p.use;
  }
  // does the grip that closed at this step belong to a piece (and so takes up no thing)?
  const holds = (b) => !!claims(b)?.parts.some((t) => t.held || t.L?.held);

  // Once a picture. dt: seconds since the last picture as the game's clock counts them; at: [x, z] where the head is on the map
  function frame({ presenting, dt, at }) {
    if (presenting && !added) { scene.add(group); added = true; }
    group.visible = !!presenting;
    if (!presenting) return;
    for (const p of Object.values(pieces)) {
      const j = nightJob(p.code);
      p.broken = !!j && j.fixedAt < 0;
      p.target = p.broken ? Math.min(1, j.prog / j.secs) : 1;
      const secs = j?.secs ?? p.o.secs ?? 1, t = Math.max(0, dt);
      if (p.target < p.share) p.share = Math.max(p.target, p.share - t / F.trip);
      else p.share = Math.min(p.target, p.share + (t * F.lead) / secs);
      // the part the count is in
      p.turn = p.broken ? p.parts.findIndex((q) => p.target < q.end - 1e-9) : -1;
      if (p.broken && p.turn < 0) p.turn = p.parts.length - 1;
      p.root.visible = !at || Math.hypot(at[0] - p.root.position.x, at[1] - p.root.position.z) <= F.seen;      // not drawn from far off (the Quest's draw calls)
      p.parts.forEach((q, i) => {
        q.local = Math.min(1, Math.max(0, (p.share - q.begin) / (q.end - q.begin)));
        q.role = !p.broken ? 'rest' : i < p.turn ? 'done' : i === p.turn ? 'now' : 'wait';
        KINDS[q.kind].place(p, q);
      });
    }
  }
  function hide() { group.visible = false; for (const p of Object.values(pieces)) dropAll(p); }
  // the words for the hold at a piece: those of the part the count is in
  const holdOf = (p) => { const t = p.parts[Math.max(0, p.turn)]; return KINDS[t.kind].hold(p, t); };
  // the source's words: the game's own lines for a headset, and for a fault of the table its own name for the hold
  // CARRIED HERE UNTIL R308, TO BE TAKEN OUT: with the flashlight in the left hand (the settings board, `hands.light`) the game's
  // lines for a headset name the wrong hand for the triggers, the grip, the finger and the tablet's button. Until the night's
  // table has the lines for both ways round, the hand's name is changed over here, in the source's own words (R23), and only
  // while the hands are changed over: with the flashlight in the right hand every line is the game's, letter for letter.
  const OTHER = { Left: 'Right', Right: 'Left', left: 'right', right: 'left' };
  const over = (t) => (XR.hands.light !== 'left' ? t : String(t).replace(/\b(Left|Right|left|right) (trigger|grip|finger)/g, (m, h, w) => `${OTHER[h]} ${w}`).replace(/\bX: tablet/, 'A: tablet'));
  const words = { ...WORDS.headset };
  // (`use` at a hiding spot and inside one: what the hand does there, way.js's own line, handed on by index.js with useAt())
  let useAt = null;
  Object.defineProperty(words, 'use', { enumerable: true, get() { return over(useAt?.(gb.state) ?? WORDS.headset.use); } });
  Object.defineProperty(words, 'grab', { enumerable: true, get() { return over(WORDS.headset.grab); } });
  Object.defineProperty(words, 'help', { enumerable: true, get() { return WORDS.headset.help.map(over); } });
  Object.defineProperty(words, 'hold', { enumerable: true, get() { const p = claims(gb.state); return over(p ? holdOf(p) : WORDS.headset.hold); } });
  // for the check: every piece as it is now. `parts`: every part with its kind, the share its part ends at, its role and
  // its own numbers. A fault of buttons alone also has them as `buttons`; a fault that is one lever, one knob or one wheel
  // has that part's numbers beside its own
  const state = () => ({
    shown: group.visible,
    hand: seen?.left ? { grip: [...seen.left.grip], tip: [...seen.left.tip] } : null, right: seen?.right ? { grip: [...seen.right.grip] } : null, head: seen?.head ? [...seen.head] : null,
    pieces: Object.fromEntries(Object.values(pieces).map((p) => {
      const parts = p.parts.map((t) => ({ kind: t.kind, to: t.end, role: t.role, local: t.local, ...KINDS[t.kind].state(p, t) }));
      return [p.code, {
        kind: p.spec.kind, out: [p.nx, p.nz], drawn: p.root.visible, broken: p.broken, share: p.share, target: p.target, use: p.use, hold: holdOf(p),
        ...(parts.every((t) => t.kind === 'button') ? { buttons: parts } : parts.length === 1 ? parts[0] : {}),
        kind: p.spec.kind, turn: p.turn, pressed: p.pressed, parts,
      }];
    })),
  });
  return { claims, step, holds, frame, hide, words, state, group, byHand: (code) => !!pieces[code], useAt(f) { useAt = f; } };
}
