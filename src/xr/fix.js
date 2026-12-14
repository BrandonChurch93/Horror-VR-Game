import * as THREE from 'three';
import { XR } from './numbers.js';
import { WORDS } from '../game/input.js';

// A fix done by the hand itself (the lead's mail 248 of Dec 14, the rough pass of Phase 5).
//
// The rules stay the night's. The game goes on seeing its one input for a fix, `use`, with the fault in front of the body and
// the feet still (src/game/body.js), and counts its own seconds (src/sim/night.js). What changes in the headset, for the
// faults in the table `fix.jobs` of numbers.js, is what makes that `use` true: no longer the left trigger held anywhere within
// reach, but the left hand at the piece, gripping it, and doing what the map's words say. Letting go, or taking the hand
// away, makes `use` false, and the game stops counting as it does when the trigger is let go. Every fault that is not in the
// table is fixed as before. Keyboard and mouse know nothing of this file.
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
// What the hand moves is seen moving: a plain lever of my own, drawn at the fault while a headset is on and at no other
// time (not on the page, not in a capture frame). It shows the game's own count and nothing of its own: down when the fault
// breaks, up by the share of the fault's seconds the rules have counted, up when it is fixed or has not broken. The room's
// cabinet is the room's (pipeline/blender/rooms/plant.py: "The lever, the tell-tale and whatever moves or lights stay the
// game's"), the fault box is the night's (src/game/things.js). REQUEST (xr-34): the lever drawn for good, on both settings,
// by its owner (R300); this shape goes when it is.
//
// The words of the prompt are the game's line with the source's own name for the hold (src/game/input.js: a source may
// carry a table of its own with the same lines). For a fault in the table the line `hold` names the grip and the piece.

// CARRIED HERE UNTIL R301, TO BE TAKEN OUT: the lead's mail 249 gives these words one home, the night's table (the map's own
// fix words and the seconds left, no button name). Until the night builder has built that, the line for a fix by hand
// lives here. When R301 is on build this table and the getter `hold` below go, and the source carries the night's words.
const HOLD = { lever: 'Left grip on the lever, held and lifted' };

const WAY = 8;       // the points the way of a handle is measured at (a lever's arc of 100 degrees and 0.2 m: 8 parts are 4.4 cm apart)

// scene: three's scene; game: src/game/game.js (body.jobs, body.state, session)
export function makeFix({ scene, game }) {
  const gb = game.body, rad = (d) => (d * Math.PI) / 180;
  const mat = (color, glow) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2, emissive: color, emissiveIntensity: glow });
  const group = new THREE.Group(); group.name = 'fix by hand (headset only)'; group.visible = false;
  let added = false;                       // the shapes join the scene at the first picture of a headset, not before
  const pieces = {};
  for (const [code, spec] of Object.entries(XR.fix.jobs)) {
    const o = gb.jobs.find((q) => q.code === code); if (!o) continue;
    // the way out from the wall: from the fault's point on the wall to the place the map stands the body at for it
    const dx = o.x - o.wx, dz = o.z - o.wz, d = Math.hypot(dx, dz) || 1, nx = dx / d, nz = dz / d;
    const root = new THREE.Group(); root.position.set(o.wx + nx * spec.off, spec.height, o.wz + nz * spec.off); root.rotation.y = Math.atan2(nx, nz);   // its +z looks out from the wall
    const arm = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.03), mat(0x2c2c2e, 0.03)); base.position.z = -0.005;
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, spec.arm), mat(0x2c2c2e, 0.03)); rod.position.z = spec.arm / 2;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(spec.bar, 0.036, 0.036), mat(0x8a1f16, 0.08)); bar.position.z = spec.arm;
    arm.add(rod, bar); root.add(base, arm); group.add(root);
    pieces[code] = { code, spec, o, nx, nz, root, arm, share: 1, target: 1, broken: false, handle: [0, 0, 0], held: false, use: false, far: null, off: null, under: null, takes: 0, lets: 0 };
    place(pieces[code]);
  }
  // where the middle of the handle is in the world with the lever at a share of its way up
  function handleAt(p, share) {
    const s = p.spec, a = rad(s.from + (s.to - s.from) * share), out = s.off + s.arm * Math.cos(a);
    return [p.o.wx + p.nx * out, s.height + s.arm * Math.sin(a), p.o.wz + p.nz * out];
  }
  // the lever as drawn: its arm at the share of the way up
  function place(p) {
    const s = p.spec;
    p.arm.rotation.x = -rad(s.from + (s.to - s.from) * p.share);
    p.handle = handleAt(p, p.share);
  }
  // how far a hand is from the way the handle still has to go (from where it is drawn to its top), m
  function fromWay(p, hand) {
    let least = Infinity;
    for (let k = 0; k <= WAY; k++) { const h = handleAt(p, p.share + ((1 - p.share) * k) / WAY); least = Math.min(least, Math.hypot(hand[0] - h[0], hand[1] - h[1], hand[2] - h[2])); }
    return least;
  }
  const nightJob = (code) => game.session?.night.jobs.find((j) => j.code === code) ?? null;
  // the piece of the fault the game has in front of the body, when that fault is one the hand does itself
  const claims = (b) => (b.phase === 'free' && b.focus?.kind === 'job' ? pieces[b.focus.o.code] ?? null : null);

  // Once a body step, asked by the source (input.js) in place of the trigger: is the hand doing the fix now?
  // b: the game's body; hand: the left hand in the world [x, y, z] or null; closed: the grip closed since the last step;
  // grab: the grip is held now; full: the hand already carries a thing
  function step(b, hand, { closed, grab, full }) {
    const p = claims(b);
    for (const q of Object.values(pieces)) if (q !== p && q.held) { q.held = false; q.use = false; q.lets++; }      // the body turned away from it
    if (!p) return false;
    const F = XR.fix, h = p.handle;
    p.far = hand ? Math.hypot(hand[0] - h[0], hand[1] - h[1], hand[2] - h[2]) : null;
    p.off = hand ? fromWay(p, hand) : null;
    p.under = hand ? h[1] - hand[1] : null;
    if (p.held && (!grab || !hand || p.off > F.hold || !p.broken)) { p.held = false; p.lets++; }
    if (!p.held && closed && grab && hand && !full && p.broken && p.far <= F.grip) { p.held = true; p.takes++; }
    p.use = p.held && p.under <= F.slack;
    return p.use;
  }
  // does the grip that closed at this step belong to a lever (and so takes up no thing)?
  const holds = (b) => !!claims(b)?.held;

  // Once a picture. dt: seconds since the last picture as the game's clock counts them
  function frame({ presenting, dt }) {
    if (presenting && !added) { scene.add(group); added = true; }
    group.visible = !!presenting;
    if (!presenting) return;
    for (const p of Object.values(pieces)) {
      const j = nightJob(p.code);
      p.broken = !!j && j.fixedAt < 0;
      p.target = p.broken ? Math.min(1, j.prog / j.secs) : 1;
      const secs = j?.secs ?? p.o.secs ?? 1, t = Math.max(0, dt);
      if (p.target < p.share) p.share = Math.max(p.target, p.share - t / XR.fix.trip);
      else p.share = Math.min(p.target, p.share + (t * XR.fix.lead) / secs);
      place(p);
    }
  }
  function hide() { group.visible = false; for (const p of Object.values(pieces)) { p.held = false; p.use = false; } }
  // the source's words: the game's own lines for a headset, and for a fault of the table its own name for the hold
  const words = { ...WORDS.headset };
  Object.defineProperty(words, 'hold', { enumerable: true, get() { const p = claims(gb.state); return p ? HOLD[p.spec.kind] : WORDS.headset.hold; } });
  // for the check: every piece as it is now
  const state = () => ({ shown: group.visible, pieces: Object.fromEntries(Object.values(pieces).map((p) => [p.code, { kind: p.spec.kind, broken: p.broken, share: p.share, target: p.target, handle: [...p.handle], held: p.held, use: p.use, far: p.far, off: p.off, under: p.under, top: handleAt(p, 1), takes: p.takes, lets: p.lets, hold: HOLD[p.spec.kind] }])) });
  return { claims, step, holds, frame, hide, words, state, group, byHand: (code) => !!pieces[code] };
}
