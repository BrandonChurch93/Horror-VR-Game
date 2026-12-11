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
export function makeBot({ sim, nav, body, skill, rules }) {
  const TURN = 9 * BODY_DT, hand = rules.hand;                 // how fast the body turns (radians a body step)
  const walker = makeWalker(body, nav);
  let dice = null, cool = 0, near = new Map(), camT = 0;
  const X = nav.x, Y = nav.y;
  const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
  const wrap = (a) => { a %= Math.PI * 2; if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return a; };

  function tap(i, steps) { if (cool > 0) return false; i.use = true; cool = steps; return true; }

  return {
    name: 'scripted player',
    start(seed) { dice = new Random(seed >>> 0).stream('scripted feet'); cool = 0; near = new Map(); camT = 0; },
    stop() {},
    read(b, session) {
      const i = blankIntent(), night = session.night, w = night.wish, P = night.P;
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
      // hands: face it and press (a fault is held, with the feet still)
      if (have && want.kind === 'job') { to = null; i.use = true; }
      else if (have && want.kind === 'hide') tap(i, 40);
      else if (have && want.kind === 'switch') tap(i, 40);

      // eyes: on the Statue while the beam is to hold it (but for a glance to press something), else on the thing in hand, else where the feet go
      let look = null;
      const quick = want && want.kind !== 'job' && !have && dGoal < hand.use && cool === 0;   // a glance away to press a switch or open a hiding spot
      if (w.aim >= 0 && night.C[w.aim].awake && !quick) { const c = session.creature(w.aim, 1); look = [c.x, c.z]; }
      else if (want && dGoal < hand.use) look = face;
      else if (to) look = to;
      if (look && Math.hypot(look[0] - b.x, look[1] - b.z) > 0.05) { const d = wrap(yawTo(look[0] - b.x, look[1] - b.z) - b.yaw); i.turn[0] = Math.max(-TURN, Math.min(TURN, d)); }
      i.turn[1] = Math.max(-TURN, Math.min(TURN, -b.pitch));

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
