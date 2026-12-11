// The bank: every cue by name. Today each one is a stand-in made in code when it is first asked for. In Phase 6 a
// cue's entry here is given a recorded take instead; the names, the logic and the levels stay as they are.
import { Random } from '../core/random.js';
import { SR, peak, rms, db } from './synth.js';
import { N } from './numbers.js';
import music from './cues/music.js';
import creatures from './cues/creatures.js';
import world from './cues/world.js';
import player from './cues/player.js';
import rooms from './cues/rooms.js';

const DEFS = { ...music, ...creatures, ...world, ...player, ...rooms };

// the level a cue plays at (dB), by the longest matching start of its name in N.level
export function levelOf(name) {
  let best = '', v = 0;
  for (const k of Object.keys(N.level)) if (name.startsWith(k) && k.length > best.length) { best = k; v = N.level[k]; }
  return v;
}

export function makeBank(seed = N.seed) {
  const random = new Random(seed), made = new Map();
  function get(name) {
    if (made.has(name)) return made.get(name);
    const d = DEFS[name];
    if (!d) { made.set(name, null); return null; }
    const res = d.make(random.fresh('sound ' + name));           // each cue has its own stream: a new cue never shifts another
    const ch = Array.isArray(res) ? res : [res];
    if (!d.raw) {
      // every cue is first brought to one measure (hits to a peak of 1, loops to an average of 0.1), then set by N.level
      let m = 0; for (const c of ch) m = Math.max(m, d.loop ? rms(c) : peak(c));
      const k = m > 0 ? (d.loop ? N.loopRms : 1) / m : 0;
      for (const c of ch) for (let i = 0; i < c.length; i++) c[i] *= k;
      if (d.loop) { let p = 0; for (const c of ch) p = Math.max(p, peak(c)); if (p > 1) for (const c of ch) for (let i = 0; i < c.length; i++) c[i] /= p; }
    }
    const cue = { ch, loop: !!d.loop, gain: d.raw ? 1 : db(levelOf(name)), seconds: ch[0].length / SR };
    made.set(name, cue);
    return cue;
  }
  return {
    rate: SR, names: Object.keys(DEFS), has: (n) => !!DEFS[n], get,
    // makes every cue, one at a time, giving the page a turn between two (no clock is read, here or in any maker)
    async all(wait = () => new Promise((r) => setTimeout(r, 0))) {
      for (const n of Object.keys(DEFS)) { get(n); await wait(); }
    },
  };
}
