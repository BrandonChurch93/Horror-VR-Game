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
const HOLD = { lever: 'Left grip on the lever, held and lifted', button: 'Left finger on the button, pushed in and held', buttons: 'Left finger on the lit button, pushed in and held' };

const WAY = 8;       // the points the way of a handle is measured at (a lever's arc of 100 degrees and 0.2 m: 8 parts are 4.4 cm apart)

// scene: three's scene; game: src/game/game.js (body.jobs, body.state, session)
export function makeFix({ scene, game }) {
  const gb = game.body, rad = (d) => (d * Math.PI) / 180, F = XR.fix;
  const mat = (color, glow) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2, emissive: color, emissiveIntensity: glow });
  const far3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const group = new THREE.Group(); group.name = 'fix by hand (headset only)'; group.visible = false;
  let added = false;                       // the shapes join the scene at the first picture of a headset, not before

  // ---- a lever ----
  const lever = {
    hold: () => HOLD.lever,
    build(p) {
      const s = p.spec, arm = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.03), mat(0x2c2c2e, 0.03)); base.position.z = -0.005;
      const rod = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, s.arm), mat(0x2c2c2e, 0.03)); rod.position.z = s.arm / 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(s.bar, 0.036, 0.036), mat(0x8a1f16, 0.08)); bar.position.z = s.arm;
      arm.add(rod, bar); p.root.add(base, arm); p.arm = arm;
      Object.assign(p, { handle: [0, 0, 0], held: false, far: null, off: null, under: null, takes: 0, lets: 0 });
    },
    // where the middle of the handle is in the world with the lever at a share of its way up
    at(p, share) { const s = p.spec, a = rad(s.from + (s.to - s.from) * share); return p.point(0, s.arm * Math.sin(a), s.arm * Math.cos(a)); },
    place(p) { const s = p.spec; p.arm.rotation.x = -rad(s.from + (s.to - s.from) * p.share); p.handle = lever.at(p, p.share); },
    // how far a hand is from the way the handle still has to go (from where it is drawn to its top), m
    fromWay(p, hand) { let least = Infinity; for (let k = 0; k <= WAY; k++) least = Math.min(least, far3(hand, lever.at(p, p.share + ((1 - p.share) * k) / WAY))); return least; },
    step(p, { grip: hand, closed, grab, full }) {
      const h = p.handle;
      p.far = hand ? far3(hand, h) : null; p.off = hand ? lever.fromWay(p, hand) : null; p.under = hand ? h[1] - hand[1] : null;
      if (p.held && (!grab || !hand || p.off > F.hold || !p.broken)) { p.held = false; p.lets++; }
      if (!p.held && closed && grab && hand && !full && p.broken && p.far <= F.grip) { p.held = true; p.takes++; }
      return p.held && p.under <= F.slack;
    },
    drop(p) { if (p.held) { p.held = false; p.lets++; } },
    state: (p) => ({ handle: [...p.handle], top: lever.at(p, 1), held: p.held, far: p.far, off: p.off, under: p.under, takes: p.takes, lets: p.lets }),
  };

  // ---- one button, or several pressed in turn ----
  const buttons = {
    hold: (p) => (p.spec.list.length > 1 ? HOLD.buttons : HOLD.button),
    build(p) {
      const s = p.spec;
      p.caps = s.list.map((b) => {
        const m = mat(0x3a3a3c, 0.03), cap = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.deep, 14), m);
        cap.rotation.x = Math.PI / 2;                       // its round faces look out from the wall and into it
        const seat = new THREE.Mesh(new THREE.BoxGeometry(s.r * 2 + 0.016, s.r * 2 + 0.016, 0.006), mat(0x1c1c1e, 0.02)); seat.position.set(b.side, b.up, -s.deep + 0.003);
        p.root.add(seat, cap);
        return { b, cap, m, push: 0, face: [0, 0, 0], side: null, depth: null, on: false };
      });
      Object.assign(p, { turn: 0, pressed: -1 });
    },
    place(p) {
      const s = p.spec;
      p.turn = p.broken ? Math.max(0, s.list.findIndex((b) => p.target < b.to - 1e-9)) : -1;
      if (p.broken && p.turn < 0) p.turn = s.list.length - 1;
      p.caps.forEach((c, i) => {
        const done = p.broken && i < p.turn, lit = p.broken && i === p.turn;
        const push = done ? F.travel : c.on ? Math.min(F.travel, Math.max(0, c.depth)) : 0;
        c.push = push; c.cap.position.set(c.b.side, c.b.up, -s.deep / 2 - push);
        c.face = p.point(c.b.side, c.b.up, 0);                                  // the middle of its face at rest
        c.m.color.setHex(lit ? 0xb8891a : done ? 0x1f5a2a : 0x3a3a3c); c.m.emissive.setHex(lit ? 0xb8891a : done ? 0x1f5a2a : 0x3a3a3c); c.m.emissiveIntensity = lit ? 0.55 : done ? 0.12 : 0.03;
      });
    },
    step(p, { tip }) {
      p.pressed = -1; let least = Infinity;
      p.caps.forEach((c, i) => {
        if (!tip) { c.side = c.depth = null; c.on = false; return; }
        const d = [tip[0] - c.face[0], tip[1] - c.face[1], tip[2] - c.face[2]], out = d[0] * p.nx + d[2] * p.nz;
        c.depth = -out; c.side = Math.hypot(d[0] - out * p.nx, d[1], d[2] - out * p.nz);
        c.on = c.side <= F.press && c.depth >= 0 && c.depth <= F.through;         // the finger is on it (it goes in under the finger)
        if (c.on && c.depth >= F.in && c.side < least) { least = c.side; p.pressed = i; }     // of two keys under one finger, the one it is nearer the middle of
      });
      return p.broken && p.pressed >= 0 && p.pressed === p.turn;
    },
    drop(p) { p.pressed = -1; for (const c of p.caps) c.on = false; },
    state: (p) => ({ turn: p.turn, pressed: p.pressed, buttons: p.caps.map((c) => ({ face: [...c.face], push: c.push, side: c.side, depth: c.depth, to: c.b.to })) }),
  };
  const KINDS = { lever, buttons };

  const pieces = {};
  let seen = null;                         // the left hand as the source last gave it, for the check
  for (const [code, spec] of Object.entries(F.jobs)) {
    const o = gb.jobs.find((q) => q.code === code), kind = KINDS[spec.kind]; if (!o || !kind) continue;
    // the way out from the wall: from the fault's point on the wall to the place the map stands the body at for it
    const dx = o.x - o.wx, dz = o.z - o.wz, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d;
    const root = new THREE.Group(); root.position.set(o.wx + nx * spec.off, spec.height, o.wz + nz * spec.off); root.rotation.y = Math.atan2(nx, nz);   // its +z looks out from the wall, its +x to the right of one who looks at the wall
    group.add(root);
    // a point of the piece's own frame (to the right, up, out from the wall; from the root) in the world
    const point = (right, up, out) => [root.position.x + nz * right + nx * out, spec.height + up, root.position.z - nx * right + nz * out];
    const p = pieces[code] = { code, spec, kind, o, nx, nz, root, point, share: 1, target: 1, broken: false, use: false };
    kind.build(p); kind.place(p);
  }
  const nightJob = (code) => game.session?.night.jobs.find((j) => j.code === code) ?? null;
  // the piece of the fault the game has in front of the body, when that fault is one the hand does itself
  const claims = (b) => (b.phase === 'free' && b.focus?.kind === 'job' ? pieces[b.focus.o.code] ?? null : null);

  // Once a body step, asked by the source (input.js) in place of the trigger: is the hand doing the fix now?
  // b: the game's body; hand: the left hand in the world, or null: { grip: [x, y, z] the middle of the grip, tip: [x, y, z]
  // the end of the first finger as drawn open }; closed: the grip closed since the last step; grab: the grip is held now;
  // full: the hand already carries a thing
  function step(b, hand, { closed, grab, full }) {
    seen = hand;
    const p = claims(b);
    for (const q of Object.values(pieces)) if (q !== p) { q.kind.drop(q); q.use = false; }      // the body turned away from it
    if (!p) return false;
    p.use = !!p.kind.step(p, { grip: hand?.grip ?? null, tip: hand?.tip ?? null, closed, grab, full });
    return p.use;
  }
  // does the grip that closed at this step belong to a piece (and so takes up no thing)?
  const holds = (b) => !!claims(b)?.held;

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
      p.kind.place(p);
      p.root.visible = !at || Math.hypot(at[0] - p.root.position.x, at[1] - p.root.position.z) <= F.seen;      // not drawn from far off (the Quest's draw calls)
    }
  }
  function hide() { group.visible = false; for (const p of Object.values(pieces)) { p.kind.drop(p); p.use = false; } }
  // the source's words: the game's own lines for a headset, and for a fault of the table its own name for the hold
  const words = { ...WORDS.headset };
  Object.defineProperty(words, 'hold', { enumerable: true, get() { const p = claims(gb.state); return p ? p.kind.hold(p) : WORDS.headset.hold; } });
  // for the check: every piece as it is now
  const state = () => ({ shown: group.visible, hand: seen ? { grip: [...seen.grip], tip: [...seen.tip] } : null, pieces: Object.fromEntries(Object.values(pieces).map((p) => [p.code, { kind: p.spec.kind, out: [p.nx, p.nz], drawn: p.root.visible, broken: p.broken, share: p.share, target: p.target, use: p.use, hold: p.kind.hold(p), ...p.kind.state(p) }])) });
  return { claims, step, holds, frame, hide, words, state, group, byHand: (code) => !!pieces[code] };
}
