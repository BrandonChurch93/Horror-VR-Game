import * as THREE from 'three';
import { XR } from './numbers.js';
import { snapTolerance } from '../game/directions.js';
import { TAP_STEP } from '../game/repair-guide.js';
import ROOMS from '../../data/rooms.json';
import { propBody } from '../world/props.js';
import { BODY_PER_RULE, RULES_DT } from '../core/time.js';      // (R499) read only: how many body steps a step of the rules is, and its seconds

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
//       J7's key alone (a TRIAL, the lead's mail 1015 of Dec 20: R499, R410 for this fault): what the hand has turned is
//       kept for the broken fault and not for the grip, as the wheel's is. Its first grip in a fault starts as every
//       knob's does. A later grip starts where the hand had paid to: it is asked exactly what ONE grip kept closed all the
//       while would be asked, so a hand that does not turn earns what one grip earns (one count: a quarter second, 18
//       degrees of the room's key), however often it opens and closes, and never finishes. Nothing is kept ahead
//       of the count, a turn the wrong way is no debt once the grip opens, and what the count goes on while the hand does
//       NOT hold is another's work (the keyboard's E): done, once, and not owed. A wrist that turned on while the grip was
//       open or the hand not seen has paid as far as the drawn key went on meanwhile. Forgotten when the fault is fixed and
//       when the night's fault is another. Every other knob is as above.
//
//   a wheel (J4, the wheel valve in Storage; a TRIAL, the lead's mail 915 of Dec 18: R402b and R410 for this fault alone)
//       ONE hand turns it: the hand that uses (the left; the right when the flashlight is held in the left). Its grip
//       closes within `fix.rim` of the rim's circle, anywhere round, and the hand goes round the hub with the clock.
//       What the hand has to match is the night's own count of the fault at this body step, laid along the wheel's whole
//       turn (6 s: 120 degrees), and never a picture's pose. What the hand has PAID of that turn is kept for the broken
//       fault, not for the grip (`paid`): a grip starts paying where the last one left off, so `use` is true while the
//       hand holds and has gone round, since its grip, at least as far as the count is on from there, less `fix.behind`
//       degrees. That allowance is spent once for a fault: a hand that does not move earns what one grip kept closed
//       earns, however often it opens and closes, and never finishes. Nothing is kept ahead of the count (a hand that
//       ran ahead and lets go starts at the count), and a turn the wrong way is not kept as a debt once the grip opens.
//       A hand that opens, or leaves the rim by more than `fix.rim`, has let go: the count stops until it holds again
//       (so a hand may take the rim again further back). What the count goes on while the hand does NOT hold is another's
//       work (the keyboard's E, between two sessions: the lead's mail 918): at the next grip it is taken as done, once,
//       and is not owed by the hand; what the hand owed when it let go it still owes, no less and no more.
//       The paying is forgotten when the fault is fixed, and when the
//       night's fault is another (a new break, a new night).
//       The flashlight's hand is free the whole time: its trigger and its aim are its own. It may be laid on the rim and
//       its grip closed there (told in the state, for the check): it is never needed, it earns nothing, and whether it
//       holds, lags or lets go changes nothing of `use`.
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
//   a handset (J2 "Lift the handset, listen, hang up"; the stand-in: where the night poses the room's own handset the hand
//       takes that one, see (J2, J7, J12) below)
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
// (R320, and the buttons of J5, J10, J11 and J6) WHERE THE NIGHT POSES THE REAL PARTS, they are what the hand takes. A room
// may build the parts a fix moves and say so in its record (`move` in `own_things`); the night then shows them, poses them
// by its own count, and tells where the hand takes each one in every picture (`game.things.grips()`, src/game/things.js).
// For a fault that grips() names with as many parts as its row of the table has, of the kinds the row has (a lever is a
// `turn`, a button is a `slide`), nothing of mine is drawn: the handle of the lever is the night's grip, the face of a
// button is the night's grip, each as posed in that picture, and how far a part has come is what the night says it has.
// The part the count is in is the one whose share of the fault's seconds the count is in: the shares are the night's (every
// part of a line alike unless the record's part says `share`, src/game/own.js), read here from the record itself, since
// grips() does not say them. It is NOT read from how far the parts are: since night-43 a button or a key goes back by itself
// (`back`): it is out while nothing presses it, in only while the hand is at the work and the count is in its share, and out
// again when its share is over and when the fault is fixed. The way a lever's handle still has to go is
// taken from the places the night has had it at (it is seen at its top whenever the fault is not on, and all the way down
// when the fault starts); where none is known yet the hand has to stay within `fix.hold` of the handle itself.
// A page that does not hold the bodies (the room not loaded, ?props=0, ?rooms=0) gets no grips for the fault, and the plain
// shapes below are drawn and taken as before: they are the fallback. Nothing here decides anything: the game sees its `use`.
//
// (J2, J7, J12) WHERE THE NIGHT POSES PARTS OF OTHER KINDS THAN THE ROW HAS (the room's case door and its key, both a `turn`,
// where my row has a leaf and a knob; the room's tap handle, a `turn` about an upright line, where my row has a knob on
// the wall; the handset of the room's wall phone, a `turn` that goes back by itself, where my row has a handset carried
// to the ear: R380), the row is set aside and the hand takes the night's parts as the room's record says they move (data/rooms.json,
// own_things, `move`: kind, axis, from, to, grip). Nothing of mine is drawn. What the hand has to do follows from the record:
//   a `turn` whose grip is at least `fix.wrist` from the part's own axis (the case door: 0.58 m): a handle. The left grip
//       closes within `fix.grip` of the night's grip, and the hand goes with it along its way, a part of a circle round the
//       part's axis: `use` is true while the hand is not behind the handle along that way by more than `fix.slack`, and the
//       hand keeps its hold within `fix.hold` of the way still to go, as with a leaf of mine.
//       A handle that goes back by itself (`back`; the room's handset of J2: grip 0.27 m from its hinge): the night has it at
//       its start whenever no hand is at the work and where the count is while one is. The grip closes on it where it is
//       drawn; `use` is true while the hand is not more than `fix.slack` behind the place the COUNT is at on the way, and the
//       hand keeps its hold within `fix.hold` of the whole way. So a hand that takes it again after letting go takes it at
//       its start and brings its hand to where the count was: the handset comes up to the hand there (the night's pace,
//       rules.json, move.trip). My plain handset is not drawn then, and there are no stages at the ear.
//   a `turn` whose grip is nearer its axis than that (the key: on it; the tap handle: 0.06 m): turned by the wrist. The left
//       grip closes within `fix.grip` of the night's grip and the hand turns about the part's own axis as far as the part
//       has come since, less `fix.behind` degrees, as with a knob of mine. The axis is the body's own, as it stands in the
//       room (src/world/props.js, propBody: read, never written).
//   a `slide` no longer than `fix.slack`: a button, as above.
//   a `turn` where the row is one wheel (J4, the lead's mail 915: the room's own valve wheel in Storage, where a page
//       holds it): that wheel is taken on its rim by the hand that uses, as the row's is, and my plain wheel is not drawn,
//       so the hand takes only what is seen. The rim's circle lies round the body's own axis, in the plane the night's
//       grip goes round in, as far from the axis as that grip is (the record's `grip`), and the hand may close anywhere
//       round it. Taken only where that axis stands out from the wall and the grip is at least `fix.wrist` from it: any
//       other wheel leaves the row as it is.
// A `slide` longer than that is not taken this way: the row stays.
//
// The words of the prompt are the night's (R301, R326): for a fault in the table the source says `byHand(code)`, and the
// game's line is then the map's own fix words and the seconds left, with no button's name (src/game/input.js, FIX_BY_HAND).
// No word of a fix is kept in this file.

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
  // (n: that line as [x, y, z], pointing at the one who turns: for a knob of the night's it is the part's own axis)
  const rolled = (now, was, n) => {
    const [ax, ay, az, aw] = now, bx = -was[0], by = -was[1], bz = -was[2], bw = was[3];
    const x = aw * bx + ax * bw + ay * bz - az * by, y = aw * by - ax * bz + ay * bw + az * bx, z = aw * bz + ax * by - ay * bx + az * bw, w = aw * bw - ax * bx - ay * by - az * bz;
    let a = 2 * Math.atan2(x * n[0] + y * n[1] + z * n[2], w); if (a > Math.PI) a -= 2 * Math.PI; else if (a < -Math.PI) a += 2 * Math.PI;
    return -deg(a);
  };
  const sgn = (v) => (v < 0 ? -1 : 1);
  // (R320) the night's parts: which kind of the night's a kind of mine is, the night's parts by their fault as posed in this
  // picture, and the places a real part has been seen at (by how far it had come, 0 to 1, at most one a 32nd)
  const REAL = { lever: 'turn', button: 'slide' };
  // the share of the fault's count at which each of the night's parts ends, by the fault's code, as src/game/own.js makes them
  // from the record's line (data/rooms.json, own_things, `move`; a part's `share`, left out: 1)
  // MOVES: the record's own line of each part (kind, axis, from, to, grip), by the fault's code
  const ENDS = new Map(), MOVES = new Map();
  const AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }, _sn = new THREE.Vector3(), _sv = new THREE.Vector3();
  for (const rec of Object.values(ROOMS ?? {})) for (const l of rec?.own_things ?? []) {
    if (typeof l?.code !== 'string' || !Array.isArray(l.move) || !l.move.length || ENDS.has(l.code)) continue;
    MOVES.set(l.code, l.move);
    const w = l.move.map((m) => (Number.isFinite(m?.share) && m.share > 0 ? m.share : 1)), sum = w.reduce((v, x) => v + x, 0); let at = 0;
    ENDS.set(l.code, w.map((x) => (at += x) / sum));
  }
  const endOf = (p, i, n) => { const e = ENDS.get(p.code); return e && e.length === n ? e[i] : (i + 1) / n; };
  const nightParts = () => { const m = new Map(); for (const g of game.things.grips?.() ?? []) { const l = m.get(g.code); if (l) l.push(g); else m.set(g.code, [g]); } return m; };
  const seenAt = (t, g) => {
    const path = t.path ?? (t.path = []), k = g.progress, i = path.findIndex((q) => q.k >= k - 1 / 64);
    if (i >= 0 && Math.abs(path[i].k - k) <= 1 / 64) { path[i].at[0] = g.at[0]; path[i].at[1] = g.at[1]; path[i].at[2] = g.at[2]; }
    else path.splice(i < 0 ? path.length : i, 0, { k, at: [g.at[0], g.at[1], g.at[2]] });
  };
  // how far point h is from the line from a to b, m
  const farLine = (h, a, b) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
    const u = l2 > 0 ? Math.max(0, Math.min(1, ((h[0] - a[0]) * d[0] + (h[1] - a[1]) * d[1] + (h[2] - a[2]) * d[2]) / l2)) : 0;
    return far3(h, [a[0] + d[0] * u, a[1] + d[1] * u, a[2] + d[2] * u]);
  };

  // Every kind of part: build (its shapes), place (drawn at the share `t.local` of its own way, with `t.role`), step (is
  // the hand doing it now? `live`: the count is in this part), drop (the hand is no longer at the piece), state

  // ---- a lever ----
  const lever = {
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
    place(p, t) {
      if (t.real) { t.handle = [t.real.at[0], t.real.at[1], t.real.at[2]]; seenAt(t, t.real); return; }      // the night's lever: its grip as posed
      const s = t.s; t.arm.rotation.x = -rad(s.from + (s.to - s.from) * t.local); t.handle = lever.at(p, t, t.local);
    },
    // the night's lever: where its handle is at its top, once it has been seen there
    top(p, t) { const q = t.path?.[t.path.length - 1]; return q && q.k >= 1 - 1e-6 ? [...q.at] : null; },
    // how far a hand is from the way the handle still has to go (from where it is drawn to its top), m
    fromWay(p, t, hand) {
      if (t.real) {      // from the handle through every place it has been seen at further on
        let least = far3(hand, t.handle), a = t.handle;
        for (const q of t.path ?? []) if (q.k > t.local + 1e-6) { least = Math.min(least, farLine(hand, a, q.at)); a = q.at; }
        return least;
      }
      let least = Infinity; for (let k = 0; k <= WAY; k++) least = Math.min(least, far3(hand, lever.at(p, t, t.local + ((1 - t.local) * k) / WAY))); return least; },
    step(p, t, { left }, { closed, grab, full }, live) {
      const h = t.handle, hand = left?.grip ?? null;
      t.far = hand ? far3(hand, h) : null; t.off = hand ? lever.fromWay(p, t, hand) : null; t.under = hand ? h[1] - hand[1] : null;
      if (t.held && (!grab || !hand || t.off > F.hold || !live)) { t.held = false; t.lets++; }
      if (!t.held && closed && grab && hand && !full && live && t.far <= F.grip) { t.held = true; t.takes++; }
      return t.held && t.under <= F.slack;
    },
    drop(p, t) { if (t.held) { t.held = false; t.lets++; } },
    state: (p, t) => ({ handle: [...t.handle], top: t.real ? lever.top(p, t) : lever.at(p, t, 1), held: t.held, far: t.far, off: t.off, under: t.under, takes: t.takes, lets: t.lets }),
  };

  // The room's own button as it is built, measured on its own nodes the first time the night poses it (the room builders
  // build these bodies again and the record's point for the hand does not always follow: since rooms-b-43 the recorder's
  // restart button and the four reset keys stand 15 and 27 mm out in front of it). n: the way the button looks out, along
  // its own line of travel (the record's axis, turned as the body stands in the room; out is against the push). lift: how
  // far the body comes out in front of the night's point along n, never less than 0. across: how far it reaches from
  // that line. The finger's face is the body's front, and the ring goes round the body there (fix.ringGap clear of it).
  // Read, never written: nothing of the body is changed. No such body, or a part that does not slide: the night's point
  // and the job's own ring stay.
  const shapeOf = (p, t, g) => {
    if (t.shape?.body === g.body) return t.shape;
    t.shape = { body: g.body, n: null, lift: 0, across: null };
    const m = MOVES.get(p.code)?.[p.parts.indexOf(t)], ax = AXES[m?.axis];
    let b = null; try { b = propBody(g.body); } catch { b = null; }
    if (!b || !ax || m.kind !== 'slide' || !Number.isFinite(m.from) || !Number.isFinite(m.to) || m.to === m.from) return t.shape;
    b.updateWorldMatrix(true, true);
    const sg = m.from > m.to ? 1 : -1, n = _sn.set(ax[0] * sg, ax[1] * sg, ax[2] * sg).transformDirection(b.matrixWorld).toArray();
    let lift = -Infinity, across = 0;
    b.traverse((q) => {
      const pos = q.isMesh && !q.isInstancedMesh ? q.geometry?.attributes?.position : null; if (!pos) return;
      for (let k = 0; k < pos.count; k++) {
        _sv.fromBufferAttribute(pos, k).applyMatrix4(q.matrixWorld);
        const d = [_sv.x - g.at[0], _sv.y - g.at[1], _sv.z - g.at[2]], along = d[0] * n[0] + d[1] * n[1] + d[2] * n[2];
        if (along > lift) lift = along;
        across = Math.max(across, Math.hypot(d[0] - along * n[0], d[1] - along * n[1], d[2] - along * n[2]));
      }
    });
    if (Number.isFinite(lift)) Object.assign(t.shape, { n, lift: Math.max(0, lift), across });
    return t.shape;
  };

  // ---- a button (the fault's buttons see the finger together: step() below) ----
  const button = {
    build(p, t) {
      const s = t.s;
      t.m = mat(GREY, 0.03); t.cap = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.deep, 14), t.m);
      t.cap.rotation.x = Math.PI / 2;                       // its round faces look out from the wall and into it
      const seat = new THREE.Mesh(new THREE.BoxGeometry(s.r * 2 + 0.016, s.r * 2 + 0.016, 0.006), mat(0x1c1c1e, 0.02)); seat.position.set(s.side, s.up, -s.deep + 0.003);
      p.root.add(seat, t.cap);
      Object.assign(t, { push: 0, face: [0, 0, 0], side: null, depth: null, fromRest: null, on: false });
    },
    place(p, t) {
      if (t.real) {      // the night's button: the middle of its face as posed. It goes in as the night counts, not under the finger
        const g = t.real, at = [g.at[0], g.at[1], g.at[2]];
        // the way it looks out, from the two ends of its own way as the night has posed it (until both are seen: the wall's)
        // (a button that goes back by itself is never seen quite at its end: the furthest in it has been seen at serves)
        if (!t.ends) t.ends = [null, null, 0];
        if (g.progress <= 1e-6) t.ends[0] = at; else if (g.progress >= t.ends[2]) { t.ends[1] = at; t.ends[2] = g.progress; }
        if (t.ends[0] && t.ends[1]) { const [a, b] = t.ends, l = far3(a, b); if (l > 2e-4) t.out = [(a[0] - b[0]) / l, (a[1] - b[1]) / l, (a[2] - b[2]) / l]; }
        t.push = t.ends[0] ? far3(at, t.ends[0]) : 0;      // how far in the night has it, m
        // the face the finger meets: the front of the room's body where that stands out in front of the night's point (shapeOf)
        const sh = shapeOf(p, t, g), n = sh.lift > 0 ? button.out(p, t) : null;
        t.face = n ? [at[0] + n[0] * sh.lift, at[1] + n[1] * sh.lift, at[2] + n[2] * sh.lift] : at;
        // (R522) how far in from its place at rest the night has it, along the button's own line (never less than 0; not
        // yet seen at rest: 0): the finger's press is asked from the face at rest (feel)
        const o = button.out(p, t), e = t.ends[0];
        t.sunk = e ? Math.max(0, (e[0] - at[0]) * o[0] + (e[1] - at[1]) * o[1] + (e[2] - at[2]) * o[2]) : 0;
        return;
      }
      const s = t.s, push = t.role === 'done' ? F.travel : t.on ? Math.min(F.travel, Math.max(0, t.depth)) : 0;
      t.push = push; t.cap.position.set(s.side, s.up, -s.deep / 2 - push);
      t.face = p.point(s.side, s.up, 0);                                      // the middle of its face at rest
      tint(t.m, t.role);
    },
    // where the finger's tip is by this button: is it on it (the cap goes in under it)?
    feel(p, t, tip) {
      if (!tip) { t.side = t.depth = t.fromRest = null; t.on = false; return; }
      const n = button.out(p, t), d = [tip[0] - t.face[0], tip[1] - t.face[1], tip[2] - t.face[2]], out = d[0] * n[0] + d[1] * n[1] + d[2] * n[2];
      t.depth = -out; t.side = Math.hypot(d[0] - out * n[0], d[1] - out * n[1], d[2] - out * n[2]);
      // (R522, the lead's mail of Dec 21, 2026) A button of the night's that goes back by itself goes in as the night counts,
      // not under the finger. While the count is in it, the finger is asked from its face AT REST: a tip held still keeps
      // the press it has while the cap goes in under the count. (Asked from the moving cap, a tip 6 to 11 mm past the rest
      // face of J5's button lost its press once the cap had gone in far enough, the cap sprang back out, and every other
      // quarter second was lost: MEASURED by the lead, seed 9, a tip 8 mm in.) `depth` stays what it was, the way past the
      // cap as it is posed now; `fromRest` is what the press is asked of. Any other button: the two are one number.
      t.fromRest = t.depth + (t.real?.back && p.parts[p.turn] === t ? t.sunk ?? 0 : 0);
      t.on = t.side <= F.press && t.fromRest >= 0 && t.fromRest <= F.through;
    },
    // the way the button looks out, in the world: the night's button's own, once seen; else out from the wall
    out: (p, t) => (t.real && (t.shape?.n || t.out)) || [p.nx, 0, p.nz],
    drop(p, t) { t.on = false; },
    state: (p, t) => ({ face: [...t.face], push: t.push, side: t.side, depth: t.depth, fromRest: t.fromRest ?? null, ...(t.real ? { looks: [...button.out(p, t)], ring: !!p.ring?.visible && p.parts[p.turn] === t, lift: t.shape?.lift ?? 0, across: t.shape?.across ?? null, measured: !!t.shape?.n } : {}) }),
  };

  // ---- a knob, turned by the wrist ----
  // (R499, a TRIAL: the knobs of the faults in CARRY, J7's key alone) What the hand has not turned is kept across its grips,
  // on the PIECE and for the fault that is broken now, as the wheel keeps it. All of it is reckoned by the night's own count
  // at this asking, as a share of the knob's whole turn the way the part is DRAWN for that count (knob.count: the row's own
  // knob by j.prog of j.secs within its share of the fault; the night's own part as src/game/things.js moveParts poses it:
  // the last of several parts has gone its whole way one step of the rules before the fault is fixed, so J7's key turns its
  // 90 degrees in the counts from 1.5 s to 2.75 s, 18 degrees a count, and not 15):
  //   p.kjob:   the night's own fault (its object in night.jobs) that the three below belong to
  //   p.kpaid:  how far along the knob's whole turn the hand has paid, as a share of it (0 to 1); null: no grip yet in this
  //             fault (the first grip starts where the part is drawn then, as every knob's grip does, and no further on
  //             than the count)
  //   p.kat:    the share the count was at when the hand last let go while the fault was broken; null: it holds, or has not
  //             held yet. What the count is on from there at the next grip was another's work (the keyboard's E; the hand
  //             tells `use` only while it holds, and the rules count by the last body step before their tick): `kpaid` goes
  //             on by as much, so that work is done and not owed, and the hand owes what it owed
  //   p.kother: all of that so far in this fault, the same share (for the check)
  //   p.krot, p.klocal: the hand's turn (a quaternion) at the last step it held, and how far the part was drawn then (t.wasAt); null:
  //             it holds, or has not held. A wrist that went on turning the right way while the grip was open or the hand
  //             not seen (a quick retake, a pose lost for a moment) has paid that too, but no more of it than the drawn part
  //             itself went on meanwhile: a hand that follows the key it sees is not stopped by a debt it cannot see, and
  //             a hand that does not turn is given nothing
  //   p.koff:   all of that so far in this fault, the same share (for the check)
  //   p.kc, p.kp, p.kn: the count (j.prog) as last seen, and the pictures drawn (`pics`) and the body step (`asked`) when it
  //             was first seen so. No picture since, a whole step of the rules on (c.stale): the part as drawn is not where
  //             the night has it, and the count stands in for it in what is asked of the hand (a frozen page, one picture
  //             over half a second: a hand at rest would else be given a count for every step of the rules in it). With a
  //             picture in every 14 body steps or fewer this never is
  // t.from: where the grip of now started, the same share (null: a grip that carries nothing)
  // (R501, a TRIAL) The same for the three other knobs of the night's that a room built: J12's tap, J3's dial, J8's latch
  // (the lead's mails 1016 and of 10:40 PM, Dec 20: grips taken again and again with a wrist that does not turn had each
  // of them fixed). The dial and the latch are the last of two parts, as the key is. The tap is the ONE part of its line,
  // and the night draws such a part over the whole count less one step of the rules (knob.count): 90 degrees in the counts
  // to 1.75 s of its 2 s, 7 counts and not 8. No other fault's knob carries, and no part of another kind
  const CARRY = ['J7', 'J12', 'J3', 'J8'], carries = (p) => CARRY.includes(p.code);
  const knob = {
    build(p, t) {
      // `rides`: the knob sits on a leaf (the part of that number) and swings with it; it is where its numbers say once the leaf is flat on the piece's plane
      const s = t.s, dial = new THREE.Group(), host = s.rides != null ? p.parts[s.rides] : null; dial.position.set((s.side ?? 0) - (host ? host.s.hinge : 0), s.up ?? 0, 0);
      t.m = mat(GREY, 0.03);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.deep, 14), t.m); body.rotation.x = Math.PI / 2; body.position.z = s.deep / 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(s.r * 0.5, s.r * 2 * (s.long ?? 1), 0.014), mat(0xd8d2c4, 0.12)); bar.position.z = s.deep + 0.007;   // the pointer: it shows the turn
      dial.add(body, bar); (host ? host.swing : p.root).add(dial); t.dial = dial;
      Object.assign(t, { at: [0, 0, 0], angle: 0, held: false, far: null, turned: 0, wanted: 0, local0: 0, from: null, was: null, takes: 0, lets: 0 });
    },
    // the line a knob turns about, pointing at the one who turns it: out from the wall; the night's part: its own axis
    axis: (p, t) => t.n ?? [p.nx, 0, p.nz],
    // how far it turns in all, degrees clockwise for one who looks along that line at it
    sweep: (t) => (t.real ? t.sweep : t.s.turn),
    place(p, t) {
      if (t.real) { const g = t.real; t.at = [g.at[0], g.at[1], g.at[2]]; t.angle = t.cw * g.value; return; }      // the night's part: its grip as posed, its turn as the night says it
      const s = t.s; t.angle = (s.start ?? 0) + t.local * s.turn; t.dial.rotation.z = -rad(t.angle);       // clockwise for one who looks at the wall
      t.at = p.point(s.side ?? 0, s.up ?? 0, s.deep); tint(t.m, t.role === 'rest' || t.role === 'wait' ? 'rest' : t.role);
    },
    // (R499) at every asking of a knob that carries: another fault of the night's than the one kept, or none: nothing is kept;
    // a fault that is not broken: nothing paid is kept
    // the night's count of the fault as a share of this knob's turn, the way the part is drawn for it (see above)
    count(p, t) {
      const c = wheel.count(p, t), j = c.j;
      if (c.share === null || !t.real) return c;
      // (R501) the one part of a line: the whole count over the fix's seconds less one step, then its own share of that
      // (src/game/things.js moveParts, a line of one part)
      if (p.parts.length < 2) { const way = j.secs - RULES_DT; return way > 0 ? { ...c, share: Math.min(1, Math.max(0, (Math.min(1, j.prog / way) - t.lo) / (t.upTo - t.lo))) } : c; }
      const a = t.lo * j.secs, b = t === p.parts[p.parts.length - 1] ? j.secs - RULES_DT : t.upTo * j.secs;
      return b > a ? { ...c, share: Math.min(1, Math.max(0, (j.prog - a) / (b - a))) } : c;
    },
    sync(p, t) {
      const c = knob.count(p, t);
      if (p.kjob !== c.j) { p.kjob = c.j; p.kpaid = p.kat = p.krot = p.klocal = p.kc = null; p.kother = p.koff = 0; }
      if (!c.broken) p.kpaid = p.kat = p.krot = p.klocal = null;
      if (c.j && c.j.prog !== p.kc) { p.kc = c.j.prog; p.kp = pics; p.kn = asked; }
      c.stale = c.share !== null && pics === p.kp && asked - p.kn >= BODY_PER_RULE - 1;
      return c;
    },
    // how far the part is drawn, for what is asked of the hand: the count where no picture has come (c.stale)
    drawn: (t, c) => (c?.stale ? Math.max(t.local, c.share) : t.local),
    // the hand lets go (the grip opened, the hand or its turn not there, too far, the count elsewhere, the body turned away).
    // (R499) It has paid as far as it turned in this grip: no further than the count is (nothing is kept ahead), and no less
    // than where the grip started (a turn the wrong way is no debt)
    let(p, t, c = carries(p) ? knob.sync(p, t) : null) {
      if (c && c.share !== null && t.from !== null) {
        const sw = knob.sweep(t);
        p.kpaid = Math.min(c.share, t.from + Math.max(0, sgn(sw) * t.turned) / (Math.abs(sw) || 1)); p.kat = c.share;
        p.krot = t.was ? [...t.was] : null; p.klocal = t.wasAt ?? t.local;
      }
      t.held = false; t.lets++; t.from = null;
    },
    step(p, t, { left }, { closed, grab, full }, live) {
      const hand = left?.grip ?? null, rot = left?.rot ?? null, c = carries(p) ? knob.sync(p, t) : null;
      t.far = hand ? far3(hand, t.at) : null;
      if (t.held && (!grab || !hand || !rot || t.far > F.hold || !live)) knob.let(p, t, c);
      if (!t.held && closed && grab && hand && rot && !full && live && t.far <= F.grip) {
        t.held = true; t.takes++; t.turned = 0; t.local0 = t.local; t.was = rot; t.from = null; if (c) t.wasAt = t.local;
        // (R499) the grip starts where the hand had paid to (its first grip in this fault: where the part is drawn, as every
        // knob's; no further on than the count), and what the count went on since the hand let go was another's work: done,
        // once, and not owed. So a later grip is asked what ONE grip kept closed since the first would be asked: the part as
        // drawn may go `fix.behind` past what the hand has paid, and no further (a drawing ahead of the count is not owed)
        if (c && c.share !== null) {
          const eff = knob.drawn(t, c);
          const other = p.kpaid !== null && p.kat !== null ? Math.max(0, c.share - p.kat) : 0, sw = knob.sweep(t), all = Math.abs(sw) || 1;
          // the wrist's own turn since the last step it held, the right way, and no more than the drawn part went on since
          const off = p.kpaid !== null && p.krot ? Math.min(Math.max(0, sgn(sw) * rolled(rot, p.krot, knob.axis(p, t))) / all, Math.max(0, t.local - p.klocal)) : 0;
          p.kpaid = Math.min(c.share, (p.kpaid ?? eff) + other + off); p.kat = p.krot = p.klocal = null; p.kother += other; p.koff += off;
          t.from = p.kpaid;
          t.local0 = t.from + Math.max(0, eff - c.share);
        }
      }
      if (!t.held) { t.was = null; return false; }
      t.turned += rolled(rot, t.was, knob.axis(p, t)); t.was = rot; if (c) t.wasAt = t.local;      // (R499) wasAt: how far the part was drawn when `was` was the hand's turn
      const sw = knob.sweep(t), g = sgn(sw); t.wanted = (knob.drawn(t, c) - t.local0) * sw;
      return g * t.turned >= g * t.wanted - F.behind;
    },
    drop(p, t) { if (t.held) knob.let(p, t); t.was = null; },
    // (R499) a knob that carries also says, for the check: `paid`, `letAt`, `other`, `off` (p.kpaid, p.kat, p.kother, p.koff) and `from`
    state: (p, t) => ({ at: [...t.at], angle: t.angle, sweep: knob.sweep(t), axis: [...knob.axis(p, t)], ...(t.real ? { radius: t.radius } : {}), held: t.held, far: t.far, turned: t.turned, wanted: t.wanted, takes: t.takes, lets: t.lets,
      ...(carries(p) ? { paid: p.kpaid ?? null, letAt: p.kat ?? null, other: p.kother ?? 0, off: p.koff ?? 0, from: t.from ?? null } : {}) }),
  };

  // ---- a handle of the night's that goes round its part's own axis (the room's case door): the hand takes it and goes with
  // it along its way. t.o: a point of that axis, t.a: its direction, both in the world; t.m: the record's line of the part ----
  const round = (at, o, a, by) => {      // a point taken `by` (radians) round the line through o along a
    const v = [at[0] - o[0], at[1] - o[1], at[2] - o[2]], c = Math.cos(by), s = Math.sin(by), d = (v[0] * a[0] + v[1] * a[1] + v[2] * a[2]) * (1 - c);
    return [o[0] + v[0] * c + (a[1] * v[2] - a[2] * v[1]) * s + a[0] * d, o[1] + v[1] * c + (a[2] * v[0] - a[0] * v[2]) * s + a[1] * d, o[2] + v[2] * c + (a[0] * v[1] - a[1] * v[0]) * s + a[2] * d];
  };
  const handle = {
    // where the grip is at a share of its way: from where the night has it in this picture, round the part's axis
    at: (t, share) => round(t.real.at, t.o, t.a, rad((t.m.to - t.m.from) * (share - t.real.progress))),
    // (J2, the room's handset) A part that goes back by itself (`back`: the night has it at its start whenever no hand is at
    // the work, and where the count is while one is) is not where the count left it: the hand is measured against the place
    // the count is at on the part's way (`goal`, `mark`), and keeps its hold anywhere along the whole way. Any other handle
    // stays where the count left it, and that place is the measure, as before.
    place(p, t) {
      const g = t.real; t.handle = [g.at[0], g.at[1], g.at[2]]; t.angle = g.value;
      if (!t.way) { t.way = []; for (let k = 0; k <= 16; k++) t.way.push(handle.at(t, k / 16)); }      // the grip's whole way, once: it does not change
      t.back = !!g.back;
      t.goal = t.back ? Math.min(1, Math.max(0, (p.target - t.lo) / (t.upTo - t.lo))) : t.local;
      t.mark = t.back ? handle.at(t, t.goal) : t.handle;
    },
    // how far a hand is from the way the handle still has to go (from where it is to its end), m
    // (a part that goes back by itself: from its whole way)
    fromWay(t, hand) {
      const from = t.back ? 0 : t.local;
      let a = t.back ? t.way[0] : t.handle, least = far3(hand, a);
      for (let k = 0; k <= 16; k++) if (k / 16 > from + 1e-6) { least = Math.min(least, farLine(hand, a, t.way[k])); a = t.way[k]; }
      return least;
    },
    // m the hand is ahead of the handle along its way (less than 0: behind it), no further than the way's two ends
    // (a part that goes back by itself: ahead of the place the count is at)
    ahead(t, hand) {
      const u = (q) => { const v = [q[0] - t.o[0], q[1] - t.o[1], q[2] - t.o[2]], d = v[0] * t.a[0] + v[1] * t.a[1] + v[2] * t.a[2]; return [v[0] - t.a[0] * d, v[1] - t.a[1] * d, v[2] - t.a[2] * d]; };
      const h = u(t.mark), q = u(hand), cr = (h[1] * q[2] - h[2] * q[1]) * t.a[0] + (h[2] * q[0] - h[0] * q[2]) * t.a[1] + (h[0] * q[1] - h[1] * q[0]) * t.a[2];
      const by = Math.atan2(cr, h[0] * q[0] + h[1] * q[1] + h[2] * q[2]) * sgn(t.m.to - t.m.from) * t.radius;
      return Math.min((1 - t.goal) * t.length, Math.max(-t.goal * t.length, by));
    },
    step(p, t, { left }, { closed, grab, full }, live) {
      const hand = left?.grip ?? null;
      t.far = hand ? far3(hand, t.handle) : null; t.off = hand ? handle.fromWay(t, hand) : null; t.ahead = hand ? handle.ahead(t, hand) : null;
      if (t.held && (!grab || !hand || t.off > F.hold || !live)) { t.held = false; t.lets++; }
      if (!t.held && closed && grab && hand && !full && live && t.far <= F.grip) { t.held = true; t.takes++; }
      return t.held && t.ahead >= -F.slack;
    },
    drop(p, t) { if (t.held) { t.held = false; t.lets++; } },
    state: (p, t) => ({ handle: [...t.handle], way: t.way, length: t.length, radius: t.radius, about: [...t.o], axis: [...t.a], angle: t.angle, sweep: t.m.to - t.m.from, goal: t.goal, held: t.held, far: t.far, off: t.off, ahead: t.ahead, takes: t.takes, lets: t.lets }),
  };

  // ---- a wheel, turned on its rim by the hand that uses (a TRIAL, the lead's mail 915: R402b, one hand, the flashlight's
  // hand free; R410, nothing earned by a hand that does not go round). What is kept is kept on the PIECE, for the fault that
  // is broken now, and not on a grip:
  //   p.job:   the night's own fault (its object in night.jobs) that the two below belong to
  //   p.paid:  how far along the wheel's whole turn the hand that uses has paid, as a share of it (0 to 1); null: no grip
  //            yet in this fault (the first grip starts where the count is then)
  //   p.at:    (the lead's mail 918) the share the count was at when the hand that uses last let go while the fault was
  //            broken; null: it holds, or has not held yet. At its next grip the count is on from there by what another
  //            input did meanwhile (this hand tells `use` only while it holds, and the rules count a quarter second by
  //            the last body step before their tick, so nothing of the hand's own is counted after the asking it let go
  //            at): `paid` goes on by as much, so that work is done and not owed, and the hand owes what it owed
  //   p.other: all of that so far in this fault, the same share (for the check)
  //   p.marks: for the check alone (nothing in the game reads them): when the hand that uses last took the rim and last
  //            let go ({ step: the body step the asking was for, t: the night's second, fixed: had the rules the fault
  //            fixed by then }), how often it let go while the fault was broken (letsBroken) and how often the rim was
  //            taken off it with the fault fixed (letsFixed: the page does that at the first asking after the fixing
  //            step, and it is no letting go of the player's), and that first asking (fixedSeen)
  // h.from: where a hand's grip of now started, the same share (the hand that uses: where it had paid to) ----
  const wheel = {
    build(p, t) {
      const s = t.s, turn = new THREE.Group(); turn.position.set(s.side ?? 0, s.up ?? 0, 0);
      t.m = mat(GREY, 0.03);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(s.r, s.tube, 8, 28), t.m);                          // lies flat on the wall's plane
      const one = new THREE.Mesh(new THREE.BoxGeometry(0.022, s.r * 2, 0.014), mat(0xd8d2c4, 0.12));          // the light spoke shows the turn
      const two = new THREE.Mesh(new THREE.BoxGeometry(s.r * 2, 0.022, 0.012), mat(0x2c2c2e, 0.03));
      const stem = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, s.stem), mat(0x2c2c2e, 0.03)); stem.position.set(s.side ?? 0, s.up ?? 0, -s.stem / 2);
      turn.add(ring, one, two); p.root.add(stem, turn); t.turn = turn;
      Object.assign(t, { centre: [0, 0, 0], angle: 0, L: wheel.hand(), R: wheel.hand() });
    },
    hand: () => ({ held: false, far: null, at: null, travel: 0, from: 0, was: null, takes: 0, lets: 0 }),
    // how far it turns in all, degrees clockwise for one who looks at it, and how far its rim is from its hub: the row's
    // numbers, or the room's own wheel as the record and the body have it (adopt)
    sweep: (t) => (t.real ? t.sweep : t.s.turn),
    rim: (t) => (t.real ? t.radius : t.s.r),
    place(p, t) {
      if (t.real) { const g = t.real; t.at = [g.at[0], g.at[1], g.at[2]]; t.angle = t.cw * g.value; return; }      // the room's wheel: its hub is the body's own (adopt), its grip and its turn as the night poses them
      const s = t.s; t.angle = t.local * s.turn; t.turn.rotation.z = -rad(t.angle); t.centre = p.point(s.side ?? 0, s.up ?? 0, 0); tint(t.m, t.role === 'rest' || t.role === 'wait' ? 'rest' : t.role);
    },
    // a hand by the wheel: how far it is from the rim's circle (m), and where it is round the hub (degrees clockwise from the top, as one who looks at the wall sees it)
    // (the room's wheel: the circle lies round the body's own axis; `n`: that axis, pointing at the one who turns it)
    feel(p, t, h, grip) {
      if (!grip) { h.far = h.at = null; return; }
      const d = [grip[0] - t.centre[0], grip[1] - t.centre[1], grip[2] - t.centre[2]];
      const n = t.real ? t.n : [p.nx, 0, p.nz], out = d[0] * n[0] + d[1] * n[1] + d[2] * n[2], l = Math.hypot(n[0], n[2]) || 1;
      const right = (d[0] * n[2] - d[2] * n[0]) / l, up = (d[1] - out * n[1]) / l;      // across the axis: level to the right, and the upright as it lies in the wheel's plane
      h.far = Math.hypot(Math.hypot(right, up) - wheel.rim(t), out); h.at = deg(Math.atan2(right, up));
    },
    // The night's fault of this piece as the rules have it at this asking, and the share of this wheel's whole turn its
    // count is at (null: not broken). The count is the rules' own (j.prog of j.secs) within the part's share of the fault
    // (the row's: begin to end; the room's wheel: the night's lo to hi), read here, just before the body steps
    count(p, t) {
      const j = nightJob(p.code), broken = !!j && j.fixedAt < 0, lo = t.real ? t.lo : t.begin, hi = t.real ? t.upTo : t.end;
      return { j, broken, fixed: !!j && !broken, share: broken && hi > lo ? Math.min(1, Math.max(0, (Math.min(1, j.prog / j.secs) - lo) / (hi - lo))) : null };
    },
    stamp: (p, c) => ({ step: asked, t: game.session?.night.t ?? null, fixed: c.fixed }),
    // at every asking (step, drop): another fault of the night's than the one kept, or none: every hold is off and nothing
    // is kept; a fault that is not broken: nothing paid is kept
    sync(p, t) {
      const c = wheel.count(p, t);
      if (p.job !== c.j || !p.marks) {
        for (const h of [t.L, t.R]) { h.held = false; h.was = null; }
        p.job = c.j; p.paid = null; p.at = null; p.other = 0; p.marks = { tookAt: null, letAt: null, letsBroken: 0, letsFixed: 0, fixedSeen: null };
      }
      if (!c.broken) p.paid = p.at = null;
      if (!c.fixed) p.marks.fixedSeen = null; else if (!p.marks.fixedSeen) p.marks.fixedSeen = wheel.stamp(p, c);
      return c;
    },
    gone: (t, h) => sgn(wheel.sweep(t)) * h.travel,                                       // degrees a hand has gone the wheel's way since its grip
    owed: (t, h, c) => (c.share - h.from) * Math.abs(wheel.sweep(t)),                     // degrees the count is on from where that grip started
    // a hand lets go. The hand that uses (`pays`): it has paid as far as it went round in this grip, no further than the
    // count is (nothing is kept ahead), and no less than where the grip started (a turn the wrong way is no debt)
    let(p, t, h, c, pays) {
      if (pays && c.broken) p.paid = Math.min(c.share, h.from + Math.max(0, wheel.gone(t, h)) / Math.abs(wheel.sweep(t)));
      if (pays) p.at = c.broken ? c.share : null;
      h.held = false; h.lets++; h.was = null;
      if (pays) { p.marks.letAt = wheel.stamp(p, c); if (c.broken) p.marks.letsBroken++; else if (c.fixed) p.marks.letsFixed++; }
    },
    // one hand at the rim. `on`: the count is in this wheel and the rules have the fault broken at this asking
    one(p, t, h, grip, closed, grab, free, on, c, pays) {
      wheel.feel(p, t, h, grip);
      if (h.held && (!grab || !grip || h.far > F.rim || !on)) wheel.let(p, t, h, c, pays);
      if (!h.held && closed && grab && grip && free && on && h.far <= F.rim) {
        h.held = true; h.takes++; h.travel = 0; h.was = h.at;
        // (R410) the hand that uses starts where it had paid to (its first grip in this fault: where the count is);
        // (918) what the count went on since this hand let go was another's work: done, once, and not owed by the hand
        if (pays) {
          const other = p.paid != null && p.at != null ? Math.max(0, c.share - p.at) : 0;
          p.paid = Math.min(c.share, (p.paid ?? c.share) + other); p.at = null; p.other += other;
          p.marks.tookAt = wheel.stamp(p, c);
        }
        h.from = pays ? p.paid : c.share;
      }
      if (!h.held) return false;
      let d = h.at - h.was; if (d > 180) d -= 360; else if (d < -180) d += 360;
      h.travel += d; h.was = h.at;
      return wheel.gone(t, h) >= wheel.owed(t, h, c) - F.behind;
    },
    // (R402b) the hand that uses does it alone. The flashlight's hand is felt at the rim too and may hold it (told in the
    // state, for the check), but is not asked: it is never needed and earns nothing
    step(p, t, { left, right }, { closed, grab, full, closedR, grabR }, live) {
      const c = wheel.sync(p, t), on = live && c.broken;
      const l = wheel.one(p, t, t.L, left?.grip ?? null, closed, grab, !full, on, c, true);
      wheel.one(p, t, t.R, right?.grip ?? null, closedR, grabR, true, on, c, false);
      return l;
    },
    drop(p, t) { const c = wheel.sync(p, t); for (const h of [t.L, t.R]) { if (h.held) wheel.let(p, t, h, c, h === t.L); h.was = null; } },
    // for the check: the wheel, each hand, and of the hand that uses: `work`: the rules' seconds worked on the fault,
    // `along`: degrees the count is along the wheel's whole turn (null: not broken), `paidTo`: degrees of it the hand does
    // not owe: what it has paid, and what another input did between its grips (null: no grip yet in this fault), `lag`:
    // degrees the hand is behind the count (a hand that holds: with what it has gone in this grip; less than 0: ahead; a
    // hand that has let go: what it owed then), `otherTo`: degrees taken as another's work so far in this fault,
    // `otherNow`: degrees the count has gone on since the hand let go, not taken yet, and the marks
    state: (p, t) => {
      const c = wheel.count(p, t), sw = wheel.sweep(t), all = Math.abs(sw), same = c.j === p.job;
      const hand = (h) => ({ held: h.held, far: h.far, at: h.at, travel: h.travel, wanted: h.held && c.broken ? sgn(sw) * wheel.owed(t, h, c) : 0, takes: h.takes, lets: h.lets });
      const paid = same && c.broken ? p.paid ?? null : null;
      const at = same && c.broken ? p.at ?? null : null;
      const lag = !c.broken || !same ? 0 : t.L.held ? wheel.owed(t, t.L, c) - wheel.gone(t, t.L) : paid === null ? 0 : ((at ?? c.share) - paid) * all;
      return { centre: [...t.centre], r: wheel.rim(t), angle: t.angle, sweep: sw, ...(t.real ? { at: [...t.at], axis: [...t.n] } : {}), left: hand(t.L), right: hand(t.R),
        work: c.j ? c.j.prog : null, along: c.broken ? c.share * all : null, paidTo: paid === null ? null : paid * all, lag,
        otherTo: same ? (p.other ?? 0) * all : 0, otherNow: at === null ? 0 : Math.max(0, c.share - at) * all,
        ...(same && p.marks ? p.marks : { tookAt: null, letAt: null, letsBroken: 0, letsFixed: 0, fixedSeen: null }) };
    },
  };

  // ---- (the lead's mails 959 and 960; R454) a straight pull is paid for by the hand's own travel. Asked of ONE stand-in
  // slide, the amp cupboard's plug (J9); every other part on a way of its own (J9's door, J8's window and latch) is as it
  // was: paid by where the hand is. A hand at the plug still has to hold it and be no more than `fix.slack` behind it as
  // drawn (that tolerance is of the hand's place, as before). And now the rules count a quarter second for it only if
  // the hand has pulled all that was counted for it so far and at least HALF of the count asked for: the tolerance of
  // the travel is half of one count of the rules along the line (J9: 15 mm of 30), so no count is had for no travel and
  // none can be skipped. Kept on the part for the fault as it is broken now, not for a grip:
  //   t.job:  the night's own fault (its object in night.jobs) the rest belongs to
  //   t.from: m along the line the count was at when the hand first took the plug in this fault, and on by what another
  //           input counted while the hand had let go (the lead's mail 918: done, and not owed by the hand; this hand
  //           tells `use` only while it holds); null: no grip yet. The count less this: what was counted for the hand
  //   t.done: the stretches of the line, [from, to] in m from where the plug sits, that the hand has gone along toward
  //           the line's end while it held; t.pull: m, all of them together. A stretch counts once: standing still,
  //           trembling, going back, going across, a grip closed further on and the same stretch again add nothing
  //   t.was:  m along the line the hand was at, at the asking before (null: it did not hold)
  //   t.let:  m the count was at when the hand last let go (null: it holds, or has not held yet)
  // When the hand lets go, the counts it was paid stay (they are the rules'), and what it pulled beyond them is dropped,
  // from the far end of what it pulled: nothing is kept ahead for a later grip, and that stretch can be pulled again.
  // J9: a pull of less than 15 mm earns nothing; the fault is fixed by 105 mm of pull or more, held to the end.
  // (the lead's mail 961; R454) the same is asked of the amp cupboard's stand-in door: the hand's own swing around the
  // hinge. Its line is the arc of its handle: m along it are the angle around the hinge times the handle's arm, so going
  // toward the hinge or away from it, up or down adds nothing; one count of the rules is 22.5 degrees of its 90, the
  // tolerance 11.25 (half a count, as for the plug). Where "the plug" is said below, the door is meant as well.
  const PULLED = { J9: ['plug', 'cupboard door'] };
  const pulled = (p, t) => PULLED[p.code]?.includes(t.s.name) ?? false;
  // (the lead's mail 1036; R535) the amp cupboard's stand-in door alone: a hand that holds it and goes more than `fix.grip`
  // over or under the height of its handle has let go of it. The hand takes the handle within `fix.grip` of it, so it is
  // never further than that over or under it when it takes it; and it held it until it was `fix.hold` from the way the
  // handle still has to go. Between the two a closed hand well under the handle (to 199 mm, the lead's mail 964) still held
  // the door, and swung around the hinge down there it was paid for all of it: over and under add nothing to the swing and
  // took nothing from it. Now the hold ends where the take does, upward and downward. Along the arc, toward the hinge and
  // away from it, and going back, the hold is `fix.hold` from the way as before; the take is as before; and a hand that
  // has let go takes the handle again only when its grip opens and closes at it, as before. No other part is asked this.
  const LEVEL = { J9: ['cupboard door'] };
  const level = (p, t) => LEVEL[p.code]?.includes(t.s.name) ?? false;
  // (the lead's mail 1036; R536) the amp cupboard's stand-in plug alone: a hand that holds it and goes more than `fix.grip`
  // off its straight line, across it (over it, under it, to either side: how far along it the hand is adds nothing), has
  // let go of it. The hand takes the plug within `fix.grip` of it, so it is never further than that off the line when it
  // takes it; and it held it until it was `fix.hold` from the way the plug still has to go, so a closed hand 150 mm under
  // the line still held it and was paid for pulling down there. Now the hold ends where the take does, across the line.
  // Along the line (ahead of the plug, beyond its end) the hold is `fix.hold` as before; the take, the travel asked (R454),
  // what is kept when the hand lets go, and the retake only by a grip that opens and closes at the plug are as before.
  // No other part is asked this (the door has its own, above).
  const ACROSS = { J9: ['plug'] };
  const across = (p, t) => ACROSS[p.code]?.includes(t.s.name) ?? false;
  const pull = {
    clear(t, j) { t.job = j; t.from = null; t.done = []; t.pull = 0; t.was = null; t.let = null; },
    // at every asking: another fault of the night's than the one kept, or one that is not broken: nothing is kept. Gives
    // where the rules' own count (j.prog of j.secs, within the part's share of the fault) is along the line, m, and the
    // m one count of theirs is
    sync(t, j, length) {
      const broken = !!j && j.fixedAt < 0, share = t.end - t.begin;
      if (t.job !== j || (!broken && (t.from !== null || t.pull > 0))) pull.clear(t, j);
      if (!broken || !(share > 0)) return { goal: 0, tick: 0 };
      return { goal: Math.min(1, Math.max(0, (Math.min(1, j.prog / j.secs) - t.begin) / share)) * length, tick: (game.live.dt / (j.secs * share)) * length };
    },
    // what the hand pulled beyond what was counted for it is dropped, the furthest stretches first
    trim(t, c) {
      let over = t.pull - Math.max(0, c.goal - (t.from ?? c.goal));
      if (!(over > 0)) return;
      t.pull -= over; t.done.sort((a, b) => a[0] - b[0]);
      while (over > 0 && t.done.length) { const s = t.done[t.done.length - 1], l = s[1] - s[0]; if (l <= over) { t.done.pop(); over -= l; } else { s[1] -= over; over = 0; } }
    },
    // the hand takes the plug: it owes from where the count is now less what was counted for it before; nothing is ahead
    take(t, c, at) { if (t.from === null) t.from = c.goal; else if (t.let !== null) t.from += Math.max(0, c.goal - t.let); pull.trim(t, c); t.let = null; t.was = at; },
    // the hand lets go
    let(t, c) { pull.trim(t, c); t.let = c.goal; t.was = null; },
    // the hand, holding, is at `at` m of the line: what it went toward the end since the asking before is pulled, where no
    // stretch of it was pulled already
    go(t, at) {
      const a0 = t.was, b0 = at; t.was = at;
      if (a0 === null || !(b0 > a0)) return;
      let a = a0, b = b0, more = b0 - a0;
      for (let i = t.done.length - 1; i >= 0; i--) {
        const [x, y] = t.done[i]; if (y < a0 || x > b0) continue;
        more -= Math.max(0, Math.min(y, b0) - Math.max(x, a0)); a = Math.min(a, x); b = Math.max(b, y); t.done.splice(i, 1);
      }
      t.done.push([a, b]); t.pull += Math.max(0, more);
    },
    // m the hand has still to pull before the rules may count once more for it (0 or less: they may)
    owed: (t, c) => c.goal - (t.from ?? c.goal) + c.tick / 2 - t.pull,
  };

  // ---- a thing on a way of its own: the hand grips its handle and takes it along. `way`: build (its shapes), place, at
  // (where the handle is at a share of the way), share (how far along the way a hand is, 0 to 1), length (m), more (for the check)
  const mover = (way) => {
    // how far a hand is from the way the handle still has to go (from where it is drawn to its end), m
    const fromWay = (p, t, hand) => { let least = Infinity; for (let k = 0; k <= WAY; k++) least = Math.min(least, far3(hand, way.at(p, t, t.local + ((1 - t.local) * k) / WAY))); return least; };
    return {
      build(p, t) {
        t.m = mat(GREY, 0.03); way.build(p, t);
        t.way = []; for (let k = 0; k <= 16; k++) t.way.push(way.at(p, t, k / 16));           // the handle's whole way, for the check
        Object.assign(t, { handle: [0, 0, 0], held: false, far: null, off: null, ahead: null, takes: 0, lets: 0 });
        if (pulled(p, t)) pull.clear(t, null);
      },
      place(p, t) { way.place(p, t); t.handle = way.at(p, t, t.local); tint(t.m, t.role); },
      step(p, t, { left }, { closed, grab, full }, live) {
        const hand = left?.grip ?? null;
        t.far = hand ? far3(hand, t.handle) : null; t.off = hand ? fromWay(p, t, hand) : null;
        t.ahead = hand ? (way.share(p, t, hand) - t.local) * way.length(t) : null;             // m the hand is ahead of the handle along the way (less than 0: behind it)
        // (959, 960) the plug: the rules' count along its line at this asking, and where the hand is along it, m
        const c = pulled(p, t) ? pull.sync(t, nightJob(p.code), way.length(t)) : null, at = c && hand ? way.share(p, t, hand) * way.length(t) : null;
        const high = hand && level(p, t) ? Math.abs(hand[1] - t.handle[1]) : 0;                // (R535) m the hand is over or under the handle's height
        const wide = hand && way.beside && across(p, t) ? way.beside(p, t, hand) : 0;          // (R536) m the hand is off the plug's line, across it
        if (t.held && (!grab || !hand || t.off > F.hold || high > F.grip || wide > F.grip || !live)) { t.held = false; t.lets++; if (c) pull.let(t, c); }
        if (!t.held && closed && grab && hand && !full && live && t.far <= F.grip) { t.held = true; t.takes++; if (c) pull.take(t, c, at); }
        if (c && t.held) pull.go(t, at);
        return t.held && t.ahead >= -F.slack && (!c || pull.owed(t, c) <= 1e-9);
      },
      drop(p, t) { if (t.held) { t.held = false; t.lets++; if (pulled(p, t)) pull.let(t, pull.sync(t, nightJob(p.code), way.length(t))); } },
      // (959, 960) the plug alone, for the check: `pull`: m the hand has pulled in this fault and has kept; `from`: m the
      // count was at where the hand owes from (null: no grip yet); `owed`: m it has still to pull before the rules may count
      // once more for it (0 or less: they may)
      state: (p, t) => ({ name: t.s.name ?? 'handle', handle: [...t.handle], way: t.way, length: way.length(t), held: t.held, far: t.far, off: t.off, ahead: t.ahead, takes: t.takes, lets: t.lets, ...way.more(p, t),
        ...(pulled(p, t) ? { pull: t.pull, from: t.from, owed: pull.owed(t, pull.sync(t, nightJob(p.code), way.length(t))) } : {}) }),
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
      // The visible shaft follows the eased door, not the controller
      // (which can already be several degrees farther around the hinge).
      if (p.code === 'J9') t.fit = { body: 'amp_hatch@J9',
        get at() { return t.handle; }, get yaw() { return p.root.rotation.y + swing.rotation.y; } };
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
      // The mounted PA follows this slide, not a separate room grip.
      // place() replaces handle as the last bit of travel settles at green.
      if (p.code === 'J9') t.fit = { body: 'amp_plug@J9', yaw: p.root.rotation.y, get at() { return t.handle; } };
    },
    mid: (t, k) => t.s.a.map((v, i) => v + (t.s.b[i] - v) * k),
    at(p, t, share) { return p.point(...slideWay.mid(t, share)); },
    place(p, t) { t.body.position.set(...slideWay.mid(t, t.local)); },
    share(p, t, hand) {
      const A = slideWay.at(p, t, 0), B = slideWay.at(p, t, 1), d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
      return Math.min(1, Math.max(0, ((hand[0] - A[0]) * d[0] + (hand[1] - A[1]) * d[1] + (hand[2] - A[2]) * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])));
    },
    // (R536) m a hand is off the line itself, across it: the line is taken as long as need be, so along it adds nothing
    beside(p, t, hand) {
      const A = slideWay.at(p, t, 0), B = slideWay.at(p, t, 1), d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [hand[0] - A[0], hand[1] - A[1], hand[2] - A[2]];
      const k = (w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
      return Math.hypot(w[0] - d[0] * k, w[1] - d[1] * k, w[2] - d[2] * k);
    },
    length: (t) => far3(t.s.a, t.s.b),
    more: () => ({}),
  };
  const leaf = mover(leafWay), slide = mover(slideWay);

  // ---- a handset: taken from its hook, carried to the ear, held there, hung up again ----
  const handset = {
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
  const KINDS = { lever, button, knob, wheel, leaf, slide, handset, handle };
  // the parts of a fault as its row of the table gives them: { kind, s: the part's own numbers, begin, end: the shares of the fault's count it runs between }
  const partsOf = (spec) => {
    const list = spec.kind === 'buttons' ? spec.list.map((b) => ({ kind: 'button', s: { r: spec.r, deep: spec.deep, side: b.side, up: b.up }, end: b.to }))
      : spec.kind === 'parts' ? spec.parts.map((q) => ({ kind: q.kind, s: q, end: q.to }))
        : spec.kind === 'moves' ? spec.parts.map((q) => ({ kind: q.kind, s: q, end: q.ends }))      // `ends`: a leaf's `to` is its angle
        : [{ kind: spec.kind, s: spec, end: 1 }];
    list.forEach((t, i) => { t.begin = i ? list[i - 1].end : 0; t.local = 1; t.role = 'rest'; });
    return list;
  };

  // (J7, J12) The night's own parts of a fault whose row is of other kinds, as the hand takes them (see the top): the parts
  // in the night's order, or null where the record and the night's list do not go together, or a part is of a kind the hand
  // has no way with yet (the row stays then, and its plain shapes)
  const _o = new THREE.Vector3(), _a = new THREE.Vector3();
  const adopt = (p, list) => {
    const mv = MOVES.get(p.code); if (!mv || mv.length !== list.length) return null;
    // (J4, the lead's mail 915) a row with a wheel is taken only as the one wheel it is, where the night has one part and
    // that part turns: else the row stays
    const hasWheel = p.mine.some((t) => t.kind === 'wheel'), asWheel = hasWheel && p.mine.length === 1 && list.length === 1 && mv[0]?.kind === 'turn';
    if (hasWheel && !asWheel) return null;
    const parts = [];
    for (let i = 0; i < list.length; i++) {
      const m = mv[i], g = list[i], ax = AXES[m?.axis];
      if (!ax || m.kind !== g.kind || g.body !== `${m.body}@${p.code}` || !Number.isFinite(m.from) || !Number.isFinite(m.to) || m.to === m.from) return null;
      if (m.kind === 'slide') {
        if (Math.abs(m.to - m.from) > F.slack) return null;
        parts.push({ kind: 'button', s: {}, push: 0, face: [0, 0, 0], side: null, depth: null, on: false }); continue;
      }
      if (m.kind !== 'turn') return null;
      // the part's axis in the world: through the body's own middle, along its own x, y or z as it stands in the room
      let b = null; try { b = propBody(g.body); } catch { b = null; }
      if (!b) return null;
      b.updateWorldMatrix(true, false);
      const o = _o.setFromMatrixPosition(b.matrixWorld).toArray(), a = _a.set(ax[0], ax[1], ax[2]).transformDirection(b.matrixWorld).toArray();
      const v = [g.at[0] - o[0], g.at[1] - o[1], g.at[2] - o[2]], d = v[0] * a[0] + v[1] * a[1] + v[2] * a[2], radius = Math.hypot(v[0] - a[0] * d, v[1] - a[1] * d, v[2] - a[2] * d);
      // the room's own wheel, taken on its rim as the row's is. Its hub: on the body's own axis, in the plane the night's grip
      // goes round in; its rim: as far from that axis as the grip; `n`: the axis, pointing at the one who turns it; `cw`,
      // `sweep`: as with a part turned by the wrist. An axis that does not stand out from the wall, or a grip nearer the
      // axis than `fix.wrist` (no rim for a hand): the row stays
      if (asWheel) {
        const out = a[0] * p.nx + a[2] * p.nz, side = out < 0 ? -1 : 1; if (Math.abs(out) <= 0.3 || radius < F.wrist) return null;
        parts.push({ kind: 'wheel', s: {}, m, n: a.map((q) => q * side), cw: -side, sweep: -side * (m.to - m.from), radius, centre: [o[0] + a[0] * d, o[1] + a[1] * d, o[2] + a[2] * d], at: [0, 0, 0], angle: 0, L: wheel.hand(), R: wheel.hand() });
        continue;
      }
      if (radius >= F.wrist) { parts.push({ kind: 'handle', s: {}, m, o, a, radius, length: rad(Math.abs(m.to - m.from)) * radius, handle: [0, 0, 0], mark: [0, 0, 0], way: null, angle: 0, goal: 0, back: false, lo: 0, held: false, far: null, off: null, ahead: null, takes: 0, lets: 0 }); continue; }
      // turned by the wrist. The line it is seen along points at the one who turns it: out from the wall where the axis stands
      // on the wall, else up; `cw`: what a turn the night's way round is, clockwise for one who looks along that line at it
      const out = a[0] * p.nx + a[2] * p.nz, side = out < -0.3 ? -1 : out > 0.3 ? 1 : a[1] < 0 ? -1 : 1;
      parts.push({ kind: 'knob', s: {}, m, n: a.map((q) => q * side), cw: -side, sweep: -side * (m.to - m.from), radius, at: [0, 0, 0], angle: 0, held: false, far: null, turned: 0, wanted: 0, local0: 0, from: null, was: null, takes: 0, lets: 0 });
    }
    parts.forEach((t, i) => { t.end = endOf(p, i, parts.length); t.begin = i ? parts[i - 1].end : 0; t.local = 1; t.role = 'rest'; });
    return parts;
  };

  const pieces = {};
  let seen = null;                         // the hands as the source last gave them, for the check
  let pics = 0;                            // (R499) the pictures drawn so far (frame), for J7's key: has one come since the count went on?
  let asked = 0;                           // the body step the last asking was for (the body has made one fewer), for the wheel's marks
  for (const [code, spec] of Object.entries(F.jobs)) {
    const o = gb.jobs.find((q) => q.code === code); if (!o) continue;
    const parts = partsOf(spec); if (parts.some((t) => !KINDS[t.kind])) continue;
    // the way out from the wall: from the fault's point on the wall to the place the map stands the body at for it
    const dx = o.x - o.wx, dz = o.z - o.wz, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d;
    const root = new THREE.Group(); root.position.set(o.wx + nx * spec.off, spec.height, o.wz + nz * spec.off); root.rotation.y = Math.atan2(nx, nz);   // its +z looks out from the wall, its +x to the right of one who looks at the wall
    group.add(root);
    // a point of the piece's own frame (to the right, up, out from the wall; from the root) in the world
    const point = (right, up, out) => [root.position.x + nz * right + nx * out, spec.height + up, root.position.z - nx * right + nz * out];
    // mine: the row's parts; parts: the parts the hand takes now (the row's, or the night's own of other kinds: adopt)
    const p = pieces[code] = { code, spec, parts, mine: parts, o, nx, nz, root, point, share: 1, target: 1, broken: false, use: false, turn: -1, pressed: -1, real: false,
      night: null, nightOf: null };
    for (const t of parts) { KINDS[t.kind].build(p, t); KINDS[t.kind].place(p, t); }
    // (R320) a thin lit ring of mine round the night's button that the count is in: the room's buttons have no light of their
    // own, and of two or four the hand must know which. Drawn only while the fault is on and the night poses its buttons
    if (spec.kind === 'buttons') { p.ringR = spec.ring ?? spec.r; p.ring = new THREE.Mesh(new THREE.TorusGeometry(p.ringR, F.ring, 6, 24), mat(AMBER, 0.55)); p.ring.name = `ring ${code}`; p.ring.visible = false; group.add(p.ring); }
  }
  const _z = new THREE.Vector3(0, 0, 1), _n = new THREE.Vector3();
  const nightJob = (code) => game.session?.night.jobs.find((j) => j.code === code) ?? null;
  // the piece of the fault the game has in front of the body, when that fault is one the hand does itself
  const claims = (b) => (b.phase === 'free' && b.focus?.kind === 'job' ? pieces[b.focus.o.code] ?? null : null);
  const dropAll = (p) => { for (const t of p.parts) KINDS[t.kind].drop(p, t); p.pressed = -1; p.use = p.grabbing = false; };
  // A controller sample can span more than one rules tick. A held
  // handle or button cannot finish the next part before the next frame.
  // Prefer the mounted hardware's own limits, e.g. the case closes
  // halfway through the repair; the gallery pane takes two thirds.
  const due = (p, t, done) => t && done >= (p.real ? t.lo : t.begin) - 1e-9 &&
    done < (p.real ? t.upTo : t.end) - 1e-9;
  // Use the same boundary for the instruction timer and the handoff.
  // The count can change before the next picture moves the lit ring.
  function handStageEnd(code, done) {
    const p = pieces[code];
    if (!p || p.parts.length <= 1) return 1;
    const t = p.parts.find(part => due(p, part, done));
    return t ? (p.real ? t.upTo : t.end) : 1;
  }
  const NONE = { left: null, right: null };

  // Once a body step, asked by the source (input.js) in place of the trigger: are the hands doing the fix now?
  // b: the game's body; hands: { left, right, head } in the world; a hand: null or { grip: [x, y, z] the middle of the grip, rot: the
  // hand's turn (a quaternion), and for the left tip: [x, y, z] the end of the first finger as drawn open }; head: [x, y, z];
  // closed: the left grip closed since the last step; grab: it is held now; full: the left hand already carries a thing;
  // closedR, grabR: the same of the right grip
  function step(b, hands, flags) {
    // (R570) a left hand whose controller has a grip space with no place told at this step (gripLost, input.js) is no hand at
    // a fault: its grip and its turn are the ray's, guessed. Every part lets go as with no hand: what is paid is kept, the
    // count stops, and a grip still closed when the place is told again takes nothing (a fresh closing does, as always).
    seen = hands?.left?.gripLost ? { ...hands, left: null } : hands ?? NONE; asked = (b?.steps ?? 0) + 1;
    const p = claims(b);
    for (const q of Object.values(pieces)) if (q !== p) dropAll(q);      // the body turned away from it
    if (!p) return false;
    // (R571) flags.gap: at a picture since the last step the place of the left grip was not told (input.js). What the left
    // hand held is let go first, by its own rule (what is paid is kept; where the hand was is forgotten, so a hand that
    // comes back somewhere else has turned nothing). A closing told at this same step takes anew, below. Not the buttons,
    // not the right hand at a wheel.
    if (flags.gap) for (const t of p.parts) { if (t.kind === 'wheel') { if (t.L.held) wheel.let(p, t, t.L, wheel.sync(p, t), true); t.L.was = null; } else if (t.kind !== 'button') KINDS[t.kind].drop(p, t); }
    // the buttons see the finger together: of two keys under one finger, the one it is nearer the middle of
    p.pressed = -1; let least = Infinity;
    // (R568) a left hand whose controller has a grip space with no place told (gripLost, input.js) presses no button: its
    // tip is worked out from the ray's place, not the hand's (the lead, Dec 21, 2026: held 30 mm clear, read as 11 mm in,
    // paid a quarter second). As with no hand: the count stops, the seconds worked are kept. All buttons: J5, J10, J11, J6, and J3's reset.
    p.parts.forEach((t, i) => { if (t.kind !== 'button') return; button.feel(p, t, seen.left && !seen.left.gripLost ? seen.left.tip ?? null : null); if (t.on && t.fromRest >= F.in && t.side < least) { least = t.side; p.pressed = i; } });
    const j = nightJob(p.code), count = j?.fixedAt < 0 ? j.prog / j.secs : 1;
    p.grabbing = !!flags.grab;
    let use = false;
    for (const t of p.parts) {
      const live = p.turn >= 0 && due(p, t, count);
      if (t.kind === 'button') {
        if (live && t === p.parts[p.pressed]) use = true;
      } else if (KINDS[t.kind].step(p, t, seen, flags, live) && live) use = true;
    }
    p.use = !!use;
    return p.use;
  }
  // does the grip that closed at this step belong to a piece (and so takes up no thing)?
  const heldPiece = (b) => claims(b)?.parts.find((t) => t.held || t.L?.held);
  const holds = (b) => !!heldPiece(b);
  // The displayed stage can advance before the old grip opens. Never
  // infer that the hand has taken the next part from the ring alone.
  function heldPart(b) {
    const t = heldPiece(b);
    return t?.real ?? t?.fit ?? null;
  }

  // Drawing only. The ring moves to the plug before the hand lets go
  // of the hatch. Stay with that shaft until the glove moves away.
  function ampReach(b, grip, previous, grab) {
    const p = claims(b) ?? (!b.focus && previous?.job.fixedAt >= 0 && pieces.J9);
    if (p?.code !== 'J9') return null;
    const job = nightJob(p.code);
    if (!job) return null;
    const prior = previous?.job === job ? previous.part : null;
    const hatch = p.parts[0].fit, plug = p.parts[1].fit;
    // After green only a glove already on the plug may withdraw from it.
    if (job.fixedAt >= 0 && prior !== plug) return null;
    let part = job.fixedAt >= 0 ? plug : p.parts[p.turn]?.fit;
    if (!part) return null;
    if (prior === hatch && part === plug && far3(grip, hatch.at) < far3(grip, plug.at)) {
      if (grab && previous.mix == null && far3(grip, hatch.at) <= F.grip) return previous;
      part = hatch;
    }
    if (grab) return null;
    const distance = far3(grip, part.at);
    // Fade linearly: a faster turn halfway back sends the extended
    // fingertip toward the cabinet even while the wrist is retreating.
    return distance < F.hold ? { job, part, mix: 1 - distance / F.hold } : null;
  }

  // Picture only. Follow the whole keypad between keys, not the ring or
  // the last step's press. At green let this same hand withdraw naturally.
  function buttonReach(b, tip, previous) {
    const p = claims(b) ?? (!b.focus && previous?.fixedAt >= 0 && pieces[previous.code]);
    if (!p) return null;
    const job = nightJob(p.code);
    if (!job) return null;
    if (job.fixedAt >= 0) {
      if (job !== previous) return null;
    } else {
      // The count can advance a picture before the ring. Keep pointing
      // across a key change, but not from the Workshop reset to its dial.
      const done = job.prog / job.secs, now = p.parts[p.turn];
      const stage = due(p, now, done) ? now : p.parts.find(t => due(p, t, done));
      if (stage?.kind !== 'button') return null;
    }
    let distance = Infinity;
    for (const t of p.parts) if (t.kind === 'button') {
      const [x, y, z] = t.face;
      distance = Math.min(distance, Math.hypot(tip.x - x, tip.y - y, tip.z - z));
    }
    const { near, far } = XR.point;
    return distance < far ? { job, mix: 1 - THREE.MathUtils.smoothstep(distance, near, far) } : null;
  }

  // Once a picture. dt: seconds since the last picture as the game's clock counts them; at: [x, z] where the head is on the map
  function frame({ presenting, dt, at }) {
    if (presenting && !added) { scene.add(group); added = true; }
    group.visible = !!presenting;
    if (!presenting) return;
    pics++;
    const night = nightParts();
    for (const p of Object.values(pieces)) {
      const j = nightJob(p.code);
      p.broken = !!j && j.fixedAt < 0;
      // Unlike a closed case the PA's resting position is the beginning
      // of its stroke. A new night mustn't start with its plug removed.
      p.target = p.broken ? Math.min(1, j.prog / j.secs) : !j && p.code === 'J9' ? 0 : 1;
      if (p.code === 'J9' && !j) p.share = 0;
      const secs = j?.secs ?? p.o.secs ?? 1, t = Math.max(0, dt);
      if (p.target < p.share) p.share = Math.max(p.target, p.share - t / F.trip);
      else p.share = Math.min(p.target, p.share + (t * F.lead) / secs);
      // (R320) the night poses this fault's parts on this page: they are what the hand takes, and my shapes are not drawn
      const list = night.get(p.code); let parts = p.mine, real = !!list && list.length === parts.length && parts.every((q, i) => REAL[q.kind] === list[i].kind);
      // (J7, J12) the night poses parts of other kinds than the row has: the hand takes those as the record says they move
      if (!real && list) {
        if (p.nightOf !== list[0]) { p.night = adopt(p, list); p.nightOf = list[0]; }
        if (p.night) { parts = p.night; real = true; }
      }
      if (real !== p.real || parts !== p.parts) { dropAll(p); p.real = real; p.parts = parts; }
      p.parts.forEach((q, i) => { q.real = real ? list[i] : null; });
      if (real) {
        p.root.visible = false;
        if (parts !== p.mine) for (const q of p.mine) if (q.kind === 'handset') q.body.visible = false;      // my plain handset is in the world, not on the piece
        // (R369, night-46) the night says each part's share of the count (lo, hi) and which part the count is in (inTurn):
        // its word is taken. A night that does not say it: the record's shares as this page reads them (endOf)
        const told = list.every((g) => Number.isFinite(g.lo) && Number.isFinite(g.hi)), hi = (i) => (told ? list[i].hi : endOf(p, i, list.length));
        p.turn = !p.broken ? -1 : told && list.some((g) => g.inTurn) ? list.findIndex((g) => g.inTurn) : list.findIndex((g, i) => p.target < hi(i) - 1e-9);
        if (p.broken && p.turn < 0) p.turn = p.parts.length - 1;
        p.told = told;
        p.parts.forEach((q, i) => { q.local = list[i].progress; q.upTo = hi(i); q.lo = told ? list[i].lo : i ? hi(i - 1) : 0; q.role = !p.broken ? 'rest' : i < p.turn ? 'done' : i === p.turn ? 'now' : 'wait'; KINDS[q.kind].place(p, q); });
        p.share = list.some((g) => g.back) ? p.target : list.reduce((v, g) => v + g.progress, 0) / list.length;      // how far the fault's work is (parts that go back say nothing of it); else how far the night has its parts, all together
        const now = p.ring && p.turn >= 0 && p.parts[p.turn].kind === 'button' ? p.parts[p.turn] : null;
        if (p.ring) p.ring.visible = !!now && (!at || Math.hypot(at[0] - now.face[0], at[1] - now.face[2]) <= F.seen);
        if (p.ring?.visible) {
          const n = button.out(p, now), R = now.shape?.across != null ? now.shape.across + F.ringGap : p.spec.ring ?? p.spec.r;
          // the ring goes round the room's body as it is built: made again only when the button in turn is of another size
          if (Math.abs(R - p.ringR) > 1e-4) { p.ring.geometry.dispose(); p.ring.geometry = new THREE.TorusGeometry(R, F.ring, 6, 24); p.ringR = R; }
          p.ring.position.set(now.face[0], now.face[1], now.face[2]); p.ring.quaternion.setFromUnitVectors(_z, _n.set(n[0], n[1], n[2]));
        }
        continue;
      }
      // the part the count is in
      if (p.ring) p.ring.visible = false;
      p.turn = p.broken ? p.parts.findIndex((q) => p.target < q.end - 1e-9) : -1;
      if (p.broken && p.turn < 0) p.turn = p.parts.length - 1;
      const mounted = p.code === 'J9' && game.things?.poseAmp?.(p.share);
      p.root.visible = !mounted && (!at || Math.hypot(at[0] - p.root.position.x, at[1] - p.root.position.z) <= F.seen);
      p.parts.forEach((q, i) => {
        q.local = Math.min(1, Math.max(0, (p.share - q.begin) / (q.end - q.begin)));
        q.role = !p.broken ? 'rest' : i < p.turn ? 'done' : i === p.turn ? 'now' : 'wait';
        KINDS[q.kind].place(p, q);
      });
    }
  }
  function hide() { group.visible = false; for (const p of Object.values(pieces)) dropAll(p); }
  // for the check: every piece as it is now. `parts`: every part with its kind, the share its part ends at, its role and
  // its own numbers. A fault of buttons alone also has them as `buttons`; a fault that is one lever, one knob or one wheel
  // has that part's numbers beside its own
  const state = () => ({
    shown: group.visible,
    hand: seen?.left ? { grip: [...seen.left.grip], tip: [...seen.left.tip] } : null, right: seen?.right ? { grip: [...seen.right.grip] } : null, head: seen?.head ? [...seen.head] : null,
    pieces: Object.fromEntries(Object.values(pieces).map((p) => {
      // `real`: the night poses the fault's parts and the hand takes those (R320); a part then names the night's body
      const parts = p.parts.map((t) => ({ kind: t.kind, to: t.real ? t.upTo ?? t.end : t.end, role: t.role, local: t.local, ...(t.real ? { body: t.real.body, value: t.real.value, back: !!t.real.back } : {}), ...KINDS[t.kind].state(p, t) }));
      return [p.code, {
        kind: p.spec.kind, real: p.real, adopted: p.parts !== p.mine, told: !!p.real && !!p.told, out: [p.nx, p.nz], drawn: p.root.visible || p.mine.some((q) => q.kind === 'handset' && q.body.visible), ...(p.ring ? { ringR: p.ringR } : {}), broken: p.broken, share: p.share, target: p.target, use: p.use,
        ...(parts.every((t) => t.kind === 'button') ? { buttons: parts } : parts.length === 1 ? parts[0] : {}),
        kind: p.spec.kind, turn: p.turn, pressed: p.pressed, parts,
      }];
    })),
  });
  // (R517, the lead's mail 1029 of Dec 21, 2026) Which of a fault's two buttons the count is in, for the night's prompt: 0 or
  // 1, at the count the caller has NOW (`done`: the share of the fault's seconds that is paid, 0 to 1). It is not read off
  // what a picture left behind (`turn`, a part's `inTurn`, how far a button is in, where a finger is), and the handoff is no
  // fixed share: it is asked of the same ends frame() goes by. Where the night poses the two buttons: each part's `hi` as the
  // night says it, and for a night that does not say it the record's shares (endOf). Where it poses none: the row's `to`.
  // null: not a fault of two buttons in turn, the fault not on in this night, no count, or parts posed here that are not
  // the row's two buttons (nothing is guessed). It draws nothing, moves nothing and keeps nothing.
  // (R519, the lead's mail of Dec 21, 2026, job 412) The room's own handset that goes back by itself (J2 as the page holds
  // it now) is ONE part and the whole count is its own: part 0, for the night's words about that one part (the map's
  // "Lift the handset, listen, hang up" is three things in turn, and the hand does one: it lifts). 0 is said only where all
  // of this holds NOW, each asked here and not taken from another answer:
  //   the row is my handset (the fault a handset is carried to the ear for where the page holds no phone);
  //   the record has one part for the fault, a `turn` that goes `back`;
  //   the fault is on in this night and not fixed, and the count is a number;
  //   the night poses exactly one part for it, a `turn` that goes `back`, of the record's own body;
  //   and the page has THAT part in the hand's place of the row (adopt, frame: real, the same object, a handle).
  // Anything else (no part posed, two posed, another kind, one that stays, another body, not adopted yet or adopted from
  // another part, fixed, no night, the plain handset of the fallback): what was said before, which for this row is null.
  const springPart = (code) => {
    const p = pieces[code]; if (!p || p.mine.length !== 1 || p.mine[0].kind !== 'handset') return false;
    const mv = MOVES.get(code); if (!mv || mv.length !== 1 || mv[0]?.kind !== 'turn' || mv[0].back !== true) return false;
    const j = nightJob(code); if (!j || !(j.fixedAt < 0)) return false;
    let list = null; for (const g of game.things?.grips?.() ?? []) if (g?.code === code) (list ??= []).push(g);
    if (!list || list.length !== 1 || list[0]?.kind !== 'turn' || list[0].back !== true || list[0].body !== `${mv[0].body}@${code}`) return false;
    const t = p.night?.length === 1 ? p.night[0] : null;
    return !!t && p.real === true && p.parts === p.night && p.nightOf === list[0] && t.kind === 'handle' && t.m === mv[0];
  };
  // (R530, the lead's mail 1034 of Dec 21, 2026, job 416) A fault whose row is a button and then a dial (J3, "Hold the reset,
  // then turn the dial back"): 0 while the count is in the button's share, 1 from the count at which the hand must turn the
  // dial, for the night's words about the dial. The handoff is where frame() has it and nowhere else (the record's shares
  // are 3 and 2, the row's `to` 0.6: not the half), asked of the count the caller has NOW, so a count that has gone back
  // under it says 0 again. An answer is given only where all of this holds NOW:
  //   the row is exactly a button and then a knob;
  //   the count is a number, the fault is on in this night and not fixed;
  //   and either the night poses no part for it and the hand has the row's own two shapes (the row's `to`),
  //   or the night poses exactly the record's two parts, a `slide` and then a `turn` of the record's own bodies, and the
  //   page has THOSE two in the hand's place of the row as a button and a knob (adopt, frame: real, the same objects): then
  //   each part's `hi` as the night says it, and for a night that does not say it the record's shares (endOf).
  // Anything else (one part posed, three, other kinds or bodies, not adopted yet, a dial the hand takes as a handle, fixed,
  // no night, no count): null, nothing is guessed, and what was said before stays (for this row: null). It draws nothing,
  // moves nothing and keeps nothing; no other row is a button and then a knob, so no other fault's answer changes.
  const dialPart = (code, done) => {
    const p = pieces[code]; if (!p || p.mine.length !== 2 || p.mine[0].kind !== 'button' || p.mine[1].kind !== 'knob') return null;
    if (!Number.isFinite(done) || done < 0) return null;
    const j = nightJob(code); if (!j || !(j.fixedAt < 0)) return null;
    let list = null; for (const g of game.things?.grips?.() ?? []) if (g?.code === code) (list ??= []).push(g);
    let ends;
    if (!list) { if (p.real || p.parts !== p.mine) return null; ends = p.mine.map((q) => q.end); }
    else {
      const mv = MOVES.get(code), t = p.night;
      if (!mv || mv.length !== 2 || list.length !== 2 || mv[0]?.kind !== 'slide' || mv[1]?.kind !== 'turn') return null;
      if (list.some((g, i) => g?.kind !== mv[i].kind || g.body !== `${mv[i].body}@${code}`)) return null;
      if (p.real !== true || !t || p.parts !== t || p.nightOf !== list[0] || t.length !== 2 || t[0].kind !== 'button' || t[1].kind !== 'knob' || t[1].m !== mv[1]) return null;
      const told = list.every((g) => Number.isFinite(g.lo) && Number.isFinite(g.hi));
      ends = list.map((g, i) => (told ? g.hi : endOf(p, i, 2)));
    }
    if (!ends.every((e) => Number.isFinite(e))) return null;
    const i = ends.findIndex((e) => done < e - 1e-9);
    return i < 0 ? ends.length - 1 : i;
  };
  // (R532, the lead's mail 1035 of Dec 21, 2026) A fault whose row is two plain slides of mine and whose own parts, where a
  // room built them, are two that turn one after the other, the first held by the grip and the second turned by the wrist
  // (J8, "Reach up, pull it shut, drop the latch": the window's leaf, then the latch): 0 while the count is in the leaf's
  // share, 1 from the count at which the leaf is shut and the hand must turn the latch, for the night's words about the
  // latch alone. The handoff is where frame() has it and nowhere else: each part's `hi` as the night says it, and for a
  // night that does not say it the record's shares (endOf; the record's are 2 and 1). It is asked of the count the caller
  // has NOW, so a count that has gone back under it says 0 again. An answer is given only where all of this holds NOW:
  //   the row is exactly two slides;
  //   the count is a number, the fault is on in this night and not fixed;
  //   the record has two parts for the fault, both a `turn` that stays, and the night poses exactly those two, in that
  //   order, of the record's own bodies;
  //   and the page has THOSE two in the hand's place of the row, the first as a handle and the second as a knob (adopt,
  //   frame: real, the same objects, the record's own lines).
  // Anything else: null, nothing is guessed, and what was said before stays (for this row: null). That is so above all on a
  // page that holds no such bodies: the two slides of mine that stand in there (a rail pulled down, a latch pushed down) are
  // never answered for, their `ends` are not asked. It draws nothing, moves nothing and keeps nothing; no other row is two
  // slides, so no other fault's answer changes.
  const latchPart = (code, done) => {
    const p = pieces[code]; if (!p || p.mine.length !== 2 || p.mine.some((q) => q.kind !== 'slide')) return null;
    if (!Number.isFinite(done) || done < 0) return null;
    const j = nightJob(code); if (!j || !(j.fixedAt < 0)) return null;
    let list = null; for (const g of game.things?.grips?.() ?? []) if (g?.code === code) (list ??= []).push(g);
    const mv = MOVES.get(code), t = p.night;
    if (!list || !mv || mv.length !== 2 || list.length !== 2) return null;
    if (list.some((g, i) => mv[i]?.kind !== 'turn' || mv[i].back === true || g?.kind !== 'turn' || g.back === true || g.body !== `${mv[i].body}@${code}`)) return null;
    if (p.real !== true || !t || p.parts !== t || p.nightOf !== list[0] || t.length !== 2 || t[0].kind !== 'handle' || t[1].kind !== 'knob' || t[0].m !== mv[0] || t[1].m !== mv[1]) return null;
    const told = list.every((g) => Number.isFinite(g.lo) && Number.isFinite(g.hi));
    const ends = list.map((g, i) => (told ? g.hi : endOf(p, i, 2)));
    if (!ends.every((e) => Number.isFinite(e))) return null;
    const i = ends.findIndex((e) => done < e - 1e-9);
    return i < 0 ? ends.length - 1 : i;
  };
  // A wrist can reach the end before the last time step is credited.
  // Only then say "hold"; after a regrip ask for just the unpaid turn.
  const atStop = t => {
    const sweep = knob.sweep(t);
    return sgn(sweep) * t.turned + F.behind >= (1 - (t.from ?? t.local0)) * Math.abs(sweep);
  };
  function gripPrompt(p, part) {
    const t = p.parts[part];
    if (!t.held) {
      if (part === 0) return p.grabbing ? 3 : 0;
      return p.grabbing || t.far == null || t.far > F.grip ? 4 : 5;
    }
    if (part === 1) {
      const end = t.kind === 'knob' ? atStop(t)
        : t.pull + (t.from ?? 0) >= slideWay.length(t) - 1e-6;
      return end ? 2 : 6;
    }
    if (t.kind === 'lever') {
      const top = lever.top(p, t);
      if (top && seen.left?.grip[1] >= top[1] - F.slack) return 2;
    }
    if (t.back && t.ahead + F.slack >= (1 - t.goal) * t.length) return 2;
    return 1;
  }
  const handPart = (code, done) => {
    if (Number.isFinite(done) && done >= 0 && nightJob(code)?.fixedAt < 0) {
      const p = pieces[code];
      if (code === 'J1' && p?.real && p.parts[0]?.kind === 'lever') return gripPrompt(p, 0);
      if (code === 'J2' && springPart(code)) return gripPrompt(p, 0);
      if (code === 'J9' || (code === 'J7' && p?.real)) {
        const i = p?.parts.findIndex(t => due(p, t, done));
        if (i >= 0) return gripPrompt(p, i);
      }
      if (code === 'J8') {
        const i = latchPart(code, done);
        if (i !== null) return gripPrompt(p, i);
      }
    }
    if (code === 'J12') {
      const p = pieces.J12, t = p?.parts[0];
      if (!p?.real || t?.kind !== 'knob' || !(nightJob(code)?.fixedAt < 0)) return null;
      if (t.held) return atStop(t) ? TAP_STEP.hold : TAP_STEP.turn;
      if (t.far != null && t.far <= F.grip) return TAP_STEP.grip;
      if (p.kat != null) return TAP_STEP.regrip;
      return game.body.state.crouch ? TAP_STEP.reach : TAP_STEP.crouch;
    }
    if (code === 'J4') {
      // L is the use role, even with the torch in the left hand. Measure
      // the unpaid part of this turn, not a new full turn after a regrip.
      const p = pieces.J4, t = p?.parts[0], h = t?.L;
      if (!h || !(nightJob(code)?.fixedAt < 0)) return null;
      if (h.held) return wheel.gone(t, h) + F.behind >= (1 - h.from) * Math.abs(wheel.sweep(t)) ? 3 : 2;
      if (p.at != null) return 4;
      return h.far != null && h.far <= F.rim ? 1 : 0;
    }
    const dial = dialPart(code, done);
    if (dial !== null) {
      if (code !== 'J3') return dial;
      const p = pieces.J3, t = p.parts[1];
      if (dial === 0) return p.pressed === 0 ? 2 : 0;
      if (t.held) return atStop(t) ? 5 : 4;
      if (t.far != null && t.far <= F.grip) return 3;
      return p.kat != null ? 6 : 1;
    }
    const p = pieces[code]; if (!p || p.mine.length !== 2 || p.mine.some((q) => q.kind !== 'button')) return null;
    if (!Number.isFinite(done) || done < 0) return null;
    const j = nightJob(code); if (!j || !(j.fixedAt < 0)) return null;
    let list = null; for (const g of game.things?.grips?.() ?? []) if (g?.code === code) (list ??= []).push(g);
    if (list && (list.length !== 2 || list.some((g) => g.kind !== REAL.button))) return null;
    const told = !!list && list.every((g) => Number.isFinite(g.lo) && Number.isFinite(g.hi));
    const ends = list ? list.map((g, i) => (told ? g.hi : endOf(p, i, 2))) : p.mine.map((q) => q.end);
    if (!ends.every((e) => Number.isFinite(e))) return null;
    const i = ends.findIndex((e) => done < e - 1e-9);
    return i < 0 ? ends.length - 1 : i;
  };
  // The job marker can be in focus long before the hand can reach.
  // These are directions only. Contact with the control wins.
  function approach(code, part) {
    const b = gb.state;
    // After a break for cover, aim at the knob, not the already green
    // button. A hand on the knob or holding it keeps its own prompt.
    const dial = code === 'J3' && (part === 1 || part === 6);
    let dx = 0, dz = 0, far = 0, limit = F.pressPrompt;
    if (code === 'J2' && part === 0) {
      // The marker comes into view from the aisle, well before the
      // handset. Follow the mounted grip, not the wall or alert light.
      const t = pieces.J2.parts[0];
      if (!t.handle || (t.far != null && t.far <= F.grip)) return null;
      dx = t.handle[0] - b.x; dz = t.handle[2] - b.z;
      far = Math.hypot(dx, dz);
    } else if (dial || (code === 'J12' && (part === TAP_STEP.crouch || part === TAP_STEP.reach || part === TAP_STEP.regrip))) {
      const { at } = dial ? pieces.J3.parts[1] : pieces.J12.parts[0];
      dx = at[0] - b.x; dz = at[2] - b.z;
      far = Math.hypot(dx, dz);
      if (!dial) limit = F.tapPrompt;
    } else if (code === 'J6' || (code === 'J3' && part === 0)) {
      // Aim at the whole keypad, not a new direction between keys.
      if (code === 'J6') limit = F.keypadPrompt;
      const tip = code === 'J6' && seen?.left?.tip;
      for (const { face, on, kind } of pieces[code].parts) {
        if (kind !== 'button') continue;
        // Lifting between keys doesn't mean the player has stepped
        // away. A nearby finger keeps the instruction, not the press.
        if (!face || on || (tip && far3(tip, face) <= F.press)) return null;
        const x = face[0] - b.x, z = face[2] - b.z;
        dx += x; dz += z;
        far = Math.max(far, Math.hypot(x, z));
      }
    } else {
      return null;
    }
    const sin = Math.sin(b.yaw), cos = Math.cos(b.yaw);
    const angle = Math.atan2(dx * cos - dz * sin, -dx * sin - dz * cos);
    if (Math.abs(angle) > snapTolerance(XR.turn.mode === 'snap' ? XR.turn.snap : 0)) {
      return (angle < 0 ? 'left' : 'right') + (dial ? 'Dial' : '');
    }
    if (far <= limit) return null;
    // Already against the sink but off centre: move along the edge,
    // not straight into the basin. A diagonal heading can slide along it.
    if (code === 'J12' && Math.abs(sin) < .25 && !gb.ok(b.x, b.z - .04)) {
      return dx < 0 ? 'stepLeft' : 'stepRight';
    }
    return dial ? 'closerDial' : 'closer';
  }
  return { claims, step, holds, heldPart, buttonReach, ampReach, frame, hide, state, group, byHand: (code) => !!pieces[code], handPart, handStageEnd, approach };
}
