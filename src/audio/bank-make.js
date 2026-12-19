// The bank: every cue by name. Each one is a stand-in made in code when it is first asked for, unless a kept take
// has been put in its place: a .wav file named by the cue (src/audio/kept/, see kept.js). A take is brought to the same
// measure and the same level as the stand-in it stands for; the names, the logic and the levels stay as they are.
import { Random } from '../core/random.js';
import { SR, peak, rms, db } from './synth.js';
import { N } from './numbers.js';
import { readWav } from './wav.js';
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

export function makeBank(seed = N.seed, start = null) {
  const random = new Random(seed), made = new Map();
  const takes = new Map(), kept = new Map(), refused = new Map();      // the takes by cue, what is known of each, and the files that were not taken
  let loading = null;
  // samples into a cue: brought to one measure (hits to a peak of 1, loops to an average of 0.1), then set by N.level.
  // The same for a stand-in and for a take, so a take's own loudness changes nothing.
  function cueOf(name, d, ch) {
    if (!d.raw) {
      let m = 0; for (const c of ch) m = Math.max(m, d.loop ? rms(c) : peak(c));
      const k = m > 0 ? (d.loop ? N.loopRms : 1) / m : 0;
      for (const c of ch) for (let i = 0; i < c.length; i++) c[i] *= k;
      if (d.loop) { let p = 0; for (const c of ch) p = Math.max(p, peak(c)); if (p > 1) for (const c of ch) for (let i = 0; i < c.length; i++) c[i] /= p; }
    }
    return { ch, loop: !!d.loop, gain: d.raw ? 1 : db(levelOf(name)), seconds: ch[0].length / SR };
  }
  // the stand-in made in code, whether or not a take has its place
  function stand(name) {
    if (made.has(name)) return made.get(name);
    const d = DEFS[name];
    if (!d) { made.set(name, null); return null; }
    const res = d.make(random.fresh('sound ' + name));           // each cue has its own stream: a new cue never shifts another
    const cue = cueOf(name, d, Array.isArray(res) ? res : [res]);
    made.set(name, cue);
    return cue;
  }
  // what plays: the kept take where there is one, the stand-in where there is none
  const get = (name) => takes.get(name) ?? stand(name);
  // A kept take: the bytes of a .wav put in the place of the stand-in of that name. The file has to be a cue's (not an
  // echo's), at the bank's rate, and not silent; it is given as many channels as its stand-in has (two made one by
  // their average, one made two by doubling). A file that is refused leaves the stand-in where it is, and says why.
  function keep(name, bytes) {
    const no = (why) => { takes.delete(name); kept.delete(name); refused.set(name, why); return { ok: false, name, why }; };
    const d = DEFS[name];
    if (!d) return no('the bank has no cue of this name');
    if (d.raw) return no('an echo is made in code and is not a cue: no file takes its place');
    let w; try { w = readWav(bytes); } catch (e) { return no(e.message); }
    if (w.rate !== SR) return no(`the file is at ${w.rate} Hz and the bank at ${SR} Hz`);
    let top = 0; for (const c of w.ch) top = Math.max(top, peak(c));
    if (!(top > 0)) return no('the file is silent');
    const want = stand(name).ch.length, n = w.ch[0].length; let ch = w.ch;
    if (ch.length === 2 && want === 1) { const m = new Float32Array(n); for (let i = 0; i < n; i++) m[i] = (ch[0][i] + ch[1][i]) / 2; ch = [m]; }
    else if (ch.length === 1 && want === 2) ch = [ch[0], ch[0].slice()];
    const cue = cueOf(name, d, ch);
    takes.set(name, cue); refused.delete(name);
    kept.set(name, { name, seconds: cue.seconds, loop: cue.loop, channels: ch.length, file: { channels: w.ch.length, bits: w.bits, float: w.float, peak: top } });
    return { ok: true, ...kept.get(name) };
  }
  return {
    rate: SR, names: Object.keys(DEFS), has: (n) => !!DEFS[n], get, stand, keep,
    count: () => made.size,
    kept: () => [...kept.values()], refused: () => [...refused].map(([name, why]) => ({ name, why })),
    // every kept take of a list { cue name: where its .wav is } (kept.js makes the list from the files that are there),
    // read once for each bank. With an empty list nothing is read at all.
    load(files = {}, read = (url) => globalThis.fetch(url).then((r) => { if (!r.ok) throw new Error(`the file could not be read (${r.status})`); return r.arrayBuffer(); })) {
      return (loading ??= (async () => {
        for (const name of Object.keys(files).sort()) {
          try { keep(name, await read(files[name])); } catch (e) { takes.delete(name); kept.delete(name); refused.set(name, String(e.message ?? e)); }
        }
      })());
    },
    // a cue made somewhere else (the worker of bank-worker.js) is put in; one already made here stays as it is
    put(name, cue) { if (!made.has(name)) made.set(name, cue); },
    // makes every cue, one at a time, giving the page a turn between two (no clock is read, here or in any maker)
    async all(wait = () => new Promise((r) => setTimeout(r, 0))) {
      for (const n of Object.keys(DEFS)) { get(n); await wait(); }
    },
    // the same, off the page's own thread, so that the pictures do not wait for the sound; falls back to all().
    // `start(W)` makes the worker with the constructor W: bank.js gives it, because it alone may name the worker's file
    // (the worker is made of this file, and a worker that names itself cannot be packed). With no `start`, as in the
    // worker itself, all() is what there is.
    inWorker(W = globalThis.Worker) {
      const here = () => this.all();
      if (!W || !start) return here();
      return new Promise((done) => {
        let w, over = false;
        const end = (ok) => { if (over) return; over = true; try { w?.terminate(); } catch { /* it is gone already */ } done(ok ? undefined : here()); };
        try { w = start(W); } catch { return end(false); }
        w.onmessage = (e) => { if (e.data.done) end(true); else this.put(e.data.name, e.data.cue); };
        w.onerror = () => end(false);
        w.postMessage({ seed });
      });
    },
  };
}
