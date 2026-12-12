import { blankIntent } from './input.js';
import { Random } from '../core/random.js';
import { BODY_DT } from '../core/time.js';
import { makeWalker } from './walk.js';

// The scripted player in the real 3D game (?mode=bot). The Round 15 scripted player thinks, four times a second, inside the rules
// (night.wish: where it wants to be, how fast, what it wants its hands to do). This turns that into the same intent a keyboard
// gives: it walks the body along the walking graph, turns to face what it uses, holds the flashlight on the Statue, and presses use.
// It reads nothing a person could not act on through the input interface, and it writes nothing but an intent.
//
// Things that make a noise: a person steps round them or does not. The scripted player's chance of a knock (its bumpRun,
// bumpWalk and bumpAuto) is rolled once for each thing each time it comes near: careful, it slows to a sneak and passes;
// careless, it keeps its pace and the body knocks it.
// While it fixes a fault it looks at the fault, as a person does, and the beam leaves the Statue for as long: every skill does, as
// soon as it stands at the fault and until the fault is fixed or its head wants something else (its head, the Round 15 scripted
// player, decides when to leave a fault). stare (off; `npm run bot -- --dry N --stare`, a what-if that does not ship) is the old
// way: its eyes stay on the Statue, so a fault to one side of its view is never taken and it stands there for minutes.
// keep (on; the game's way on keyboard and mouse since night-08): its intent says `keep`, so the body keeps a hold on a fault
// wherever the view points (body.js). It looks at the fault to take it, and once the rules have the fault in hand it puts its eyes
// and beam back on the Statue while its head means to hold the Statue. Off (`npm run bot -- --dry N --nohold`, the way before
// night-08 and the headset's way, which does not ship on a keyboard): it looks at the fault for as long as it fixes it.
// glance (on since night-08): its eyes stay on a switch or a hiding spot through the step in which it presses. Before, it turned
// its eyes back to the Statue in the very step of the press, the thing left the middle of its view before the hand took it, and
// the press went into the air: it stood at the switch or the spot glancing and pressing again while the Statue came on. Found by
// playing again the nights the Statue ends (tools/why.mjs). Off (`npm run bot -- --dry N --noglance`): the way before.
// stand (on since night-08): with the Statue held by its beam and a fault to take, it walks to the fault's place with its eyes
// still on the Statue and looks at the fault only once its feet stand. Before, it turned to the fault 1.3 m short of its place
// and walked the rest with the Statue in the dark. Off (`--nostand`): the way before.
// edge is a what-if of tools/bot.mjs (--edge); it does not ship: when it must look at a fault, a switch or a hiding spot while its
// head means to hold the Statue, it turns only as far as puts the thing inside the view (half the view's angle from the middle)
// and keeps the Statue inside the beam if both can be had at once; if not, it looks at the thing as before.
// near is a what-if of tools/bot.mjs (--near); it does not ship: it does not look at the fault while the Statue is awake, held by
// its beam, and near enough to reach it before the fault is fixed (the Statue's chase speed times the seconds the fault still
// needs and half a second more); it holds the Statue instead and fixes nothing.
export function makeBot({ sim, nav, body, skill, rules, stare = false, keep = true, glance = true, stand = true, edge = false, near: nearStatue = false }) {
  const TURN = 9 * BODY_DT, hand = rules.hand;                 // how fast the body turns (radians a body step)
  const walker = makeWalker(body, nav);
  let dice = null, cool = 0, near = new Map(), camT = 0;
  let eyes = 'ahead';                                          // where it looked in its last step, for tests (tools/why.mjs): 'creature', a thing's kind ('job', 'switch', 'hide', 'lure'), 'way' or 'ahead'
  const X = nav.x, Y = nav.y;
  const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
  const wrap = (a) => { a %= Math.PI * 2; if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return a; };

  function tap(i, steps) { if (cool > 0) return false; i.use = true; cool = steps; return true; }

  return {
    name: 'scripted player',
    get eyes() { return eyes; },
    start(seed) { dice = new Random(seed >>> 0).stream('scripted feet'); cool = 0; near = new Map(); camT = 0; },
    stop() {},
    read(b, session) {
      const i = blankIntent(), night = session.night, w = night.wish, P = night.P;
      i.keep = keep;
      if (cool > 0) cool--;
      i.flashlight = !!w.flash; i.tablet = !!w.tablet;
      if (w.tablet) { camT++; i.cam = Math.floor(camT / 90) % 9; }
      if (b.phase !== 'free') { if (b.phase === 'hidden' && w.leave) tap(i, 40); return i; }

      // what the hands want, and where that is
      let goal = null, face = null, want = null, pace = w.mode;
      if (w.sw >= 0) { const s = body.switches[w.sw]; goal = [X[s.node], Y[s.node]]; face = [s.x, s.z]; want = { kind: 'switch', i: w.sw }; if (pace === 'still') pace = 'walk'; }
      else if (w.hide >= 0 && night.hideOpen[w.hide]) { const h = body.hides[w.hide]; goal = [h.ex, h.ez]; face = [h.ex, h.ez]; want = { kind: 'hide', i: w.hide }; }
      else if (w.fix >= 0 && night.jobs[w.fix]?.fixedAt < 0) { const j = body.jobs.find((q) => q.code === night.jobs[w.fix].code); goal = [j.x, j.z]; face = [j.wx, j.wz]; want = { kind: 'job', i: j.i }; }
      const f = b.focus, have = want && f && f.kind === want.kind && f.i === want.i;
      const dGoal = goal ? Math.hypot(goal[0] - b.x, goal[1] - b.z) : 1e9;

      // feet: to the thing the hands want when it is the next thing on the way, else to where the head wants to be
      let to = null;
      const mine = want && (want.kind === 'switch' || dGoal < 2.5 || sim.nodeAt(b.x, b.z) === w.target);
      if (pace !== 'still' && !(have && want.kind !== 'switch' && dGoal < 0.6)) to = mine ? walker.toward(b.x, b.z, goal[0], goal[1]) : walker.toward(b.x, b.z, X[w.target], Y[w.target]);
      // feet first: with the Statue held, it walks to the fault's place with its eyes still on the Statue, and stops there
      const feetFirst = stand && keep && want && want.kind === 'job' && w.aim >= 0 && night.C[w.aim].awake;
      if (feetFirst && dGoal < 0.3) to = null;
      // hands: face it and press (a fault is held, with the feet still)
      let pressed = false;
      if (have && want.kind === 'job') { to = null; i.use = true; }
      else if (have && want.kind === 'hide') pressed = tap(i, 40);
      else if (have && want.kind === 'switch') pressed = tap(i, 40);

      // eyes: on the Statue while the beam is to hold it (but for a glance to press something, and while a fault is fixed), else on the thing in hand, else where the feet go
      let look = null, both = null;
      const quick = want && want.kind !== 'job' && dGoal < hand.use && ((glance && pressed) || (!have && cool === 0));   // a glance away to press a switch or open a hiding spot, kept until the press is made (glance)
      let fixing = !stare && want && want.kind === 'job' && dGoal < hand.use;                     // eyes on the fault while it is fixed
      if (fixing && w.aim >= 0 && night.C[w.aim].awake) {
        if (keep && have && P.fixing >= 0) fixing = false;
        else if (feetFirst && b.pace !== 'still') fixing = false;                                 // not before its feet stand
        if (nearStatue) { const c = session.ruledCreature(w.aim, 1), j = night.jobs[w.fix]; if (Math.hypot(c.x - b.x, c.z - b.z) <= rules.statue.chase * (j.secs - j.prog + 0.5)) fixing = false; }
      }
      if (w.aim >= 0 && night.C[w.aim].awake && !quick && !fixing) { const c = session.ruledCreature(w.aim, 1); look = [c.x, c.z]; eyes = 'creature'; }
      else if (want && dGoal < hand.use) {
        look = face; eyes = want.kind;
        if (edge && w.aim >= 0 && night.C[w.aim].awake) {
          // both in view: the thing no further from the middle of the view than half the view's angle, the Statue inside four fifths of the beam
          const c = session.ruledCreature(w.aim, 1), yc = yawTo(c.x - b.x, c.z - b.z), off = wrap(yawTo(face[0] - b.x, face[1] - b.z) - yc);
          const over = Math.hypot(face[0] - b.x, face[1] - b.z) < 0.35 ? 0 : Math.abs(off) - hand.fov * Math.PI / 360;
          if (over <= rules.flash.half * 0.8 * Math.PI / 180) { both = yc + Math.sign(off) * Math.max(0, over); eyes = 'creature'; }
        }
      }
      else if (to) { look = to; eyes = 'way'; }
      else eyes = 'ahead';
      if (both != null) i.turn[0] = Math.max(-TURN, Math.min(TURN, wrap(both - b.yaw)));
      else if (look && Math.hypot(look[0] - b.x, look[1] - b.z) > 0.05) { const d = wrap(yawTo(look[0] - b.x, look[1] - b.z) - b.yaw); i.turn[0] = Math.max(-TURN, Math.min(TURN, d)); }
      // its view tips down to a light switch's plate while it looks at the switch (R70, way b): the switch's place is a node of the
      // walking graph, a quarter to half a metre from the wall, and from there a level view passes over the plate. The rules are told
      // only which way it faces on the floor, never how far it looks up or down, so no night changes by this.
      const tip = both == null && face && look === face && want?.kind === 'switch' ? Math.atan2(rules.stage.switchAt - b.eye, Math.max(0.05, Math.hypot(face[0] - b.x, face[1] - b.z))) : 0;
      i.turn[1] = Math.max(-TURN, Math.min(TURN, tip - b.pitch));

      if (to) {
        const dx = to[0] - b.x, dz = to[1] - b.z, d = Math.hypot(dx, dz), yaw = b.yaw + i.turn[0], sin = Math.sin(yaw), cos = Math.cos(yaw);
        // the body's own forward is (-sin, -cos), its right (cos, -sin)
        i.move[1] = (-sin * dx - cos * dz) / d; i.move[0] = (cos * dx - sin * dz) / d;
        // things that make a noise, near the way
        for (const m of body.makers) {
          if (m.kind === 'lure' || m.moved || m.broken) continue;
          const dm = Math.hypot(m.x - b.x, m.z - b.z);
          if (dm > m.knock + 1.2) { near.delete(m.i); continue; }
          if (dm > m.knock + 0.5) continue;
          if (!near.has(m.i)) near.set(m.i, dice() < (m.kind === 'auto' ? skill.bumpAuto : pace === 'run' ? skill.bumpRun : skill.bumpWalk));
          if (!near.get(m.i) && dm <= m.knock + 0.2) pace = 'sneak';
        }
        i.pace = pace;
      }
      return i;
    },
  };
}
