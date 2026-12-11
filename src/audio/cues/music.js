// Stand-ins, group "Music": the three creatures' warning layers (each three loops: far, nearer, nearest), the three
// hunt stings and dawn. Every one is a stand-in made of tones and filtered noise and is replaced by a take in Phase 6.
import { SR, zeros, len, white, brown, lp, hp, bp, shape, gain, tone, modes, add, addWrap, mix, fade, drive, loopOf, fit, cents, swell, pluck, noiseHit, between, steady } from '../synth.js';
import { N } from '../numbers.js';

const L = 8;                                   // every warning loop is 8 s
const TAU = Math.PI * 2;
const two = (fn) => [fn(0), fn(1)];            // left and right made apart, so the music is wide and not a point

// a partial that is bowed, not struck: a narrow band of noise round the pitch plus the pitch itself, swelling slowly
function bowed(rnd, f, q, turns, ph, rough = 0.6) {
  const strip = bp(white(L + 0.5, rnd), f, q);
  const x = loopOf(gain(strip, rough * Math.sqrt(q) * 0.35), L, 0.5);
  const t = tone(L, fit(f, L), 'sin', rnd());
  for (let i = 0; i < x.length; i++) { const s = 0.5 + 0.5 * Math.sin(TAU * turns * (i / SR) / L + ph); x[i] = (x[i] + t[i] * (1 - rough)) * s * s; }
  return x;
}

// ---- the Statue: low bowed metal over a deep drone
const PLATE = [1, 1.506, 2.24, 2.76, 3.52, 4.19, 5.43, 6.8];
function statueDrone(rnd, side) {
  const x = zeros(L);
  // beating pairs low down, with higher partials so a small speaker still carries it
  for (const [f, a, beat] of [[36.75, 1, 0.125], [55.125, 0.8, 0.25], [73.5, 0.55, 0.125], [110.25, 0.4, 0.375], [147, 0.22, 0.25], [220.5, 0.1, 0.125]]) {
    add(x, tone(L, fit(f, L), 'sin', rnd()), 0, a);
    add(x, tone(L, fit(f + beat * (side ? 1 : 2), L), 'sin', rnd()), 0, a * 0.8);
  }
  add(x, loopOf(lp(brown(L + 0.5, rnd), 120), L, 0.5), 0, 6);
  return drive(gain(x, 0.3), 1.4);
}
function statueBow(rnd, side, base, set, q, rough) {
  const x = zeros(L);
  set.forEach((r, i) => add(x, bowed(rnd, base * r * (side ? 1.003 : 1), q, 1 + (i % 3), rnd() * TAU, rough), 0, 1 / (1 + i * 0.35)));
  return x;
}
function statueNear(rnd, side) {
  const x = statueBow(rnd, side, 196, [1, 1.059, 2.24, 2.37, 3.52, 4.19, 5.43], 120, 0.75);
  // a slow shudder that tightens the layer
  return shape(x, (t) => 0.65 + 0.35 * Math.sin(TAU * 6 * t + (side ? 1 : 0)) * Math.sin(TAU * t / L * 2) ** 2);
}

// ---- the Lamplighter: a detuned music box over the buzz of a lamp
// the buzz: the mains' upper harmonics only (360 to 900 Hz), so that it sits with the music box and not down with the Statue
function buzz(rnd, side) {
  const x = zeros(L);
  for (let k = 6; k <= 15; k++) add(x, tone(L, 60 * k, 'sin', rnd()), 0, (k % 2 ? 0.6 : 1) / Math.pow(k / 6, 1.2));
  add(x, loopOf(bp(white(L + 0.5, rnd), 600, 3), L, 0.5), 0, 0.6);
  return shape(x, (t) => 0.8 + 0.2 * Math.sin(TAU * t / L * 3 + side * 2));
}
const NOTE = { E4: 329.63, Gs4: 415.3, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46 };
const TUNE = ['E5', 'C5', 'A4', 'C5', 'E5', 'F5', 'E5', null, 'D5', 'B4', 'Gs4', 'B4', 'D5', 'C5', 'A4', null];
function tine(rnd, f, long = 1) {
  const x = modes(1.6 * long, [[f, 1, 0.55 * long], [f * 2.01, 0.22, 0.3 * long], [f * 5.42, 0.12, 0.09], [f * 8.9, 0.05, 0.04]]);
  add(x, noiseHit(rnd, 0.01, 4500, 1.5, 0.002), 0, 0.25);
  return x;
}
function box(rnd, side, { octave = 1, each = 0.5, off = 30, wow = 0, level = 1, every = 1, long = 1 }) {
  const x = zeros(L), count = Math.round(L / each);
  for (let i = 0; i < count; i++) {
    const name = TUNE[i % TUNE.length]; if (!name || i % every) continue;
    const sour = rnd() < 0.18 ? cents(-90) : 1;                    // now and then a tooth of the comb is bent
    const f = NOTE[name] * octave * cents(between(rnd, -off, off)) * sour;
    const lr = (i % 2 === side ? 1 : 0.55) * between(rnd, 0.7, 1) * level;
    addWrap(x, tine(rnd, f, long), i * each + between(rnd, -0.012, 0.012), lr);
  }
  if (wow) { const y = zeros(L); for (let i = 0; i < y.length; i++) { const p = i + wow * SR * Math.sin(TAU * 2 * i / y.length + side); const a = Math.floor(p), fr = p - a, n = y.length; y[i] = x[((a % n) + n) % n] * (1 - fr) + x[(((a + 1) % n) + n) % n] * fr; } return y; }
  return x;
}

// ---- the Listener: high scraped strings and breath
// The breath is in its colour and not in its level: breathing in is the high band, breathing out the low one, and
// the two cross so that the level holds (a level that fell with every breath out read as the creature going away).
function breath(rnd, side) {
  const n = white(L + 0.5, rnd);
  const inn = loopOf(mix(L + 0.5, [[bp(n, 3800, 3.5), 0, 1], [hp(n, 6500), 0, 0.2]]), L, 0.5), out = loopOf(bp(white(L + 0.5, rnd), 2100, 2.5), L, 0.5);
  const a = Math.sqrt(1e-12 + inn.reduce((s, v) => s + v * v, 0) / inn.length), b = Math.sqrt(1e-12 + out.reduce((s, v) => s + v * v, 0) / out.length);
  // in for 1.5 s, out for 2.5 s, twice a loop; the two sides breathe a little apart
  const x = zeros(L);
  for (let i = 0; i < x.length; i++) {
    const u = (((i / SR + side * 0.15) % 4) / 4), k = u < 0.375 ? Math.sin(Math.PI * u / 0.375) ** 2 : 0;       // how far into the breath in
    x[i] = inn[i] / a * Math.sqrt(k) + out[i] / b * Math.sqrt(1 - k);
  }
  return x;
}
function scraped(rnd, side, pitches, { trem = 0, band = 3000, glide = 0 }) {
  const x = zeros(L + 0.5);
  pitches.forEach((f, i) => {
    const vib = between(rnd, 4.5, 6.5), ph = rnd() * TAU, det = side ? 1.004 : 1;
    const saw = tone(L + 0.5, (t) => f * det * (1 + 0.004 * Math.sin(TAU * vib * t + ph)) * Math.pow(2, glide * t / L), 'saw', rnd());
    const grit = lp(white(L + 0.5, rnd), 45);                       // the hair of the bow catching
    const turns = 1 + (i % 2), sp = rnd() * TAU;
    for (let k = 0; k < saw.length; k++) { const t = k / SR, s = 0.5 + 0.5 * Math.sin(TAU * turns * t / L + sp); saw[k] *= (0.55 + 6 * grit[k]) * s * (trem ? 0.55 + 0.45 * Math.sign(Math.sin(TAU * trem * t + i)) : 1); }
    add(x, saw, 0, 1 / pitches.length);
  });
  const y = mix(L + 0.5, [[bp(x, band, 1.2), 0, 1], [hp(x, band * 1.8), 0, 0.35]]);
  return loopOf(y, L, 0.5);
}

// ---- stings: one hit each, in the voice of that creature's music
function stingStatue(rnd, side) {
  const n = 3.2, x = zeros(n);
  add(x, shape(tone(n, (t) => 38 + 60 * Math.exp(-t / 0.12), 'sin'), pluck(0.004, 0.9)), 0, 1);
  PLATE.forEach((r, i) => add(x, shape(bp(white(n, rnd), 98 * r * (side ? 1.004 : 1), 70), pluck(0.03, 1.1 - i * 0.08)), 0, 2.2 / (1 + i * 0.3)));
  add(x, modes(n, PLATE.map((r, i) => [98 * r, 0.5 / (1 + i * 0.5), 1.4 - i * 0.12, rnd() * TAU])), 0, 0.6);
  add(x, noiseHit(rnd, 0.08, 2500, 0.7, 0.012), 0, 0.5);
  return fade(x, 0.001, 0.2);
}
function stingLamp(rnd, side) {
  const n = 2.8, x = zeros(n), scale = Object.values(NOTE);
  for (let i = 0; i < 14; i++) add(x, tine(rnd, scale[Math.floor(rnd() * scale.length)] * (rnd() < 0.5 ? 2 : 1) * cents(between(rnd, -60, 60)), 1.3), between(rnd, 0, 0.05) + (i > 8 ? between(rnd, 0.1, 0.5) : 0), (i % 2 === side ? 1 : 0.5));
  const h = zeros(n); for (let k = 1; k <= 8; k++) add(h, tone(n, 60 * k, 'saw', rnd()), 0, 0.5 / k);
  add(x, shape(lp(h, 900), pluck(0.01, 0.5)), 0, 1.6);
  add(x, shape(tone(n, (t) => 1500 + 1700 * Math.min(1, t / 0.5), 'sin'), (t) => swell(0.9, 0.6)(t) * 0.5), 0, 0.5);
  return fade(x, 0.001, 0.2);
}
function stingListener(rnd, side) {
  const n = 2.4, x = zeros(n);
  [1568, 1661, 1976, 2349, 2794, 3136].forEach((f, i) => add(x, shape(tone(n, f * (side ? 1.006 : 1) * (1 + 0.02 * i * (rnd() - 0.5)), 'saw', rnd()), pluck(0.004, 0.45 + 0.1 * rnd())), 0, 0.3));
  const y = mix(n, [[bp(x, 2600, 1), 0, 1], [shape(hp(white(n, rnd), 3000), pluck(0.002, 0.09)), 0, 0.5]]);
  for (let i = 0; i < 7; i++) add(y, noiseHit(rnd, 0.01, 4200, 3, 0.0015), 0.25 + i * (0.05 + i * 0.012), 0.6);
  return fade(y, 0.001, 0.2);
}

// ---- dawn
function dawn(rnd, side, lost) {
  const n = lost ? 6 : 8, x = zeros(n);
  const chord = lost ? [73.42, 110, 174.61, 220, 261.63] : [73.42, 146.83, 220, 293.66, 369.99, 440, 587.33];
  chord.forEach((f, i) => {
    const s = tone(n, f * (side ? 1.003 : 0.997) * (lost ? (1 - 0.0) : 1), 'saw', rnd());
    add(x, shape(lp(s, (t) => (lost ? 900 - 600 * t / n : 300 + 2200 * Math.min(1, t / 5))), (t) => Math.min(1, t / (lost ? 0.3 : 1.5 + i * 0.25)) * Math.min(1, (n - t) / 2)), 0, 0.5 / (1 + i * 0.2));
  });
  if (!lost) add(x, shape(hp(white(n, rnd), 6000), (t) => 0.05 * Math.min(1, t / 4) * Math.min(1, (n - t) / 2)), 0, 1);
  return x;
}

// ---- the title: a slow low chord whose voices swell each in its own time, a far bell twice a loop, and the hall's air
const T = 16;
function title(rnd, side) {
  const x = zeros(T);
  [[73.42, 1, 1], [110, 0.7, 2], [146.83, 0.55, 3], [174.61, 0.4, 2], [220, 0.3, 1], [293.66, 0.18, 3]].forEach(([f, a, turns], i) => {
    const s = loopOf(lp(tone(T + 0.5, fit(f * (side ? 1.003 : 0.997), T), 'saw', rnd()), 500 + 150 * i), T, 0.5), ph = rnd() * TAU;
    for (let k = 0; k < s.length; k++) s[k] *= 0.55 + 0.45 * Math.sin(TAU * turns * (k / SR) / T + ph);
    add(x, s, 0, a);
  });
  for (const [t, f] of [[2, 587.33], [10, 554.37]]) addWrap(x, modes(5, [[f, 1, 1.6], [f * 2.76, 0.3, 0.7], [f * 5.4, 0.12, 0.3]]), t + side * 0.02, 0.5);
  add(x, loopOf(lp(brown(T + 0.5, rnd), 200), T, 0.5), 0, 3);
  return x;
}

// every warning loop is held to its own level round the loop: what grows is the distance, and nothing else (N.music.keep)
const loop = (make) => ({ loop: true, make: (rnd) => steady(two((s) => make(rnd, s)), N.music.keep, N.music.window, 3) });
const hit = (make) => ({ make: (rnd) => two((s) => make(rnd, s)) });

export default {
  'music.statue.0': loop(statueDrone),
  'music.statue.1': loop((r, s) => statueBow(r, s, 98, PLATE, 70, 0.6)),
  'music.statue.2': loop(statueNear),
  // far: every second note of the tune, left to ring, over the buzz; nearer: the whole tune; nearest: twice as fast, an octave up, wavering
  'music.lamp.0': loop((r, s) => { const x = box(r, s, { every: 2, long: 1.6, off: 20 }), b = buzz(r, s); for (let i = 0; i < x.length; i++) x[i] += b[i] * 0.05; return x; }),
  'music.lamp.1': loop((r, s) => box(r, s, { octave: 1, each: 0.5, off: 30 })),
  'music.lamp.2': loop((r, s) => box(r, s, { octave: 2, each: 0.25, off: 55, wow: 0.004 })),
  'music.listener.0': loop(breath),
  'music.listener.1': loop((r, s) => scraped(r, s, [1568, 1661, 1865], { band: 2400 })),
  'music.listener.2': loop((r, s) => scraped(r, s, [2637, 2794, 3322, 3520], { trem: 13, band: 3600, glide: 0 })),
  'sting.statue': hit(stingStatue),
  'sting.lamp': hit(stingLamp),
  'sting.listener': hit(stingListener),
  'music.title': { loop: true, make: (rnd) => two((s) => title(rnd, s)) },
  'music.dawn': hit((r, s) => dawn(r, s, false)),
  'music.dawn.lost': hit((r, s) => dawn(r, s, true)),
};
