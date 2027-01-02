// Stand-ins, groups "Faults", "Noise makers" and "Stings and screens" (the building's part): the twelve faults (each a
// standing sound, a start, a fixing sound and a fixed sound), switches and lights, the 33 noise makers knocked and the
// nine thrown things landing, the two lures, the fire door, dawn and the chain. All made of tones, noise and hits.
import { SR, zeros, white, brown, lp, hp, bp, shape, gain, tone, modes, add, addWrap, mix, fade, drive, loopOf, fit, swell, pluck, noiseHit, between, cents } from '../synth.js';
import { mulberry32 } from '../../core/random.js';
import { N } from '../numbers.js';

const TAU = Math.PI * 2;
const sq = (t, hz, duty = 0.5) => ((t * hz) % 1 < duty ? 1 : 0);

// ---- small makers the cues share
const METAL = [1, 1.47, 2.09, 2.56, 3.39, 4.08, 5.21, 6.6, 8.1];
function metal(rnd, seconds, f, long = 1, bright = 1, count = METAL.length) {
  const x = modes(seconds, METAL.slice(0, count).map((r, i) => [f * r * (1 + 0.03 * (rnd() - 0.5)), Math.pow(bright, i / 2) / (1 + i * 0.4), long * (0.9 - i * 0.07) * between(rnd, 0.7, 1), rnd() * TAU]));
  add(x, noiseHit(rnd, Math.min(seconds, 0.05), Math.min(9000, f * 9), 0.8, 0.006), 0, 0.7);
  return x;
}
const thud = (seconds, f, tau, drop = 1.6) => shape(tone(seconds, (t) => f * (1 + (drop - 1) * Math.exp(-t / 0.02)), 'sin'), pluck(0.002, tau));
const knock = (rnd, f, tau = 0.04) => mix(0.25, [[modes(0.25, [[f, 1, tau], [f * 2.31, 0.5, tau * 0.6], [f * 3.9, 0.25, tau * 0.4]]), 0, 1], [noiseHit(rnd, 0.02, 2600, 1, 0.003), 0, 0.5]]);
const ping = (rnd, lo, hi, tmin, tmax) => { const f = between(rnd, lo, hi); return modes(tmax * 5, [[f, 1, between(rnd, tmin, tmax)], [f * between(rnd, 1.4, 2.7), 0.5, between(rnd, tmin, tmax) * 0.6]]); };
const beep = (seconds, f, wave = 'sq') => fade(lp(tone(seconds, f, wave), 5000), 0.003, 0.006);
const clack = (rnd, f = 2400, low = 170, level = 1) => mix(0.12, [[noiseHit(rnd, 0.03, f, 1.5, 0.004), 0, level], [thud(0.1, low, 0.02, 1.2), 0, 0.8 * level]]);
// a squeak: something dry dragged over something else, catching and letting go
function squeak(rnd, seconds, f0, f1, catches = 30) {
  const s = tone(seconds, (t) => (f0 + (f1 - f0) * (t / seconds)) * (1 + 0.02 * Math.sin(TAU * 7 * t)), 'saw', rnd());
  return shape(bp(s, (t) => (f0 + (f1 - f0) * (t / seconds)) * 2, 6), (t) => swell(seconds, 0.5)(t) * (0.5 + 0.5 * Math.abs(Math.sin(TAU * catches * t))));
}
const sweep = (seconds, f0, f1, wave = 'sin') => tone(seconds, (t) => f0 * Math.pow(f1 / f0, t / seconds), wave);
const hiss = (rnd, seconds, f, q = 0.7) => bp(white(seconds, rnd), f, q);
const drips = (rnd, seconds, count) => { const x = zeros(seconds); for (let i = 0; i < count; i++) add(x, shape(sweep(0.09, between(rnd, 1300, 1900), between(rnd, 600, 900)), pluck(0.002, 0.025)), between(rnd, 0, seconds - 0.1), between(rnd, 0.4, 1)); return x; };
const ratchet = (rnd, seconds, every, f = 1800) => { const x = zeros(seconds); for (let t = 0.03; t < seconds - 0.05; t += every) add(x, noiseHit(rnd, 0.02, f * between(rnd, 0.9, 1.1), 3, 0.003), t, between(rnd, 0.6, 1)); return x; };
const humOf = (seconds, f, parts = 6, wave = 'sin') => { const x = zeros(seconds); for (let k = 1; k <= parts; k++) add(x, tone(seconds, typeof f === 'function' ? (t) => f(t) * k : f * k, wave, k * 0.37), 0, 1 / k); return x; };

// ---- the twelve faults. For each: loop (while it is broken), start, fix (a loop while it is worked on), fixed.
const F = {};
// J1 the breaker trips: the panel buzzes and spits in the dark
F.J1 = {
  loop: (r) => { const L = 4, x = loopOf(bp(humOf(L + 0.3, 120, 8, 'saw'), 480, 1.5), L, 0.3); gain(x, 0.25); for (let i = 0; i < 9; i++) addWrap(x, noiseHit(r, 0.02, between(r, 2500, 6000), 1, between(r, 0.002, 0.008)), between(r, 0, L), between(r, 0.5, 1.5)); return x; },
  start: (r) => mix(1.8, [[thud(0.4, 70, 0.09), 0, 1.5], [metal(r, 0.5, 620, 0.25), 0, 0.8], [shape(humOf(1.6, (t) => 120 * Math.pow(0.25, t / 1.4), 6, 'saw'), (t) => Math.exp(-t / 0.6)), 0.03, 0.6]]),
  fix: (r) => { const L = 2; return mix(L, [[squeak(r, 0.9, 500, 380, 22), 0.1, 0.5], [ratchet(r, L, 0.33, 1500), 0, 1]]); },
  fixed: (r) => mix(1.6, [[thud(0.3, 85, 0.07), 0, 1.4], [metal(r, 0.4, 700, 0.2), 0, 0.9], [shape(humOf(1.4, (t) => 40 + 80 * Math.min(1, t / 0.5), 6, 'saw'), (t) => Math.min(1, t / 0.2) * Math.min(1, (1.4 - t) / 0.6)), 0.08, 0.5], [clack(r), 0.55, 0.6]]),
};
// J2 the phone keeps ringing: two seconds of bell, four of quiet
const bellRing = (r, seconds, f1, f2, hz = 20) => { const x = zeros(seconds + 0.6); for (let i = 0, t = 0; t < seconds; i++, t += 1 / hz) add(x, modes(0.6, i % 2 ? [[f1, 1, 0.12], [f1 * 2.4, 0.4, 0.05]] : [[f2, 1, 0.12], [f2 * 2.4, 0.4, 0.05]]), t, between(r, 0.8, 1)); return x; };
F.J2 = {
  loop: (r) => { const L = 6, x = zeros(L); add(x, bellRing(r, 2, 1180, 1480), 0, 1); return x; },
  start: (r) => bellRing(r, 0.15, 1180, 1480),
  fix: (r) => { const L = 2, x = zeros(L); add(x, clack(r, 1800, 240), 0.02, 1); add(x, shape(mix(L, [[tone(L, 350), 0, 1], [tone(L, 440), 0, 1]]), (t) => (t > 0.25 ? 0.25 : 0)), 0, 1); return fade(x, 0.002, 0.02); },
  fixed: (r) => mix(0.9, [[clack(r, 1600, 200), 0, 1], [modes(0.8, [[1180, 0.25, 0.25], [1480, 0.2, 0.2]]), 0.03, 1]]),
};
// J3 the climate alarm: three beeps and a breath of mist
F.J3 = {
  loop: (r) => { const L = 2, x = zeros(L); for (let i = 0; i < 3; i++) add(x, beep(0.16, 980), 0.1 + i * 0.27, 0.8); add(x, loopOf(hiss(r, L + 0.3, 5200, 0.8), L, 0.3), 0, 0.12); return x; },
  start: (r) => mix(0.7, [[fade(lp(sweep(0.5, 500, 980, 'sq'), 5000), 0.003, 0.02), 0, 0.8], [shape(hiss(r, 0.7, 5200, 0.8), swell(0.7, 0.5)), 0, 0.4]]),
  fix: (r) => { const L = 1; return mix(L, [[fade(shape(tone(L, 440, 'tri'), () => 0.4), 0.01, 0.01), 0, 1], [ratchet(r, L, 0.25, 2200), 0, 0.9]]); },
  fixed: () => mix(0.7, [[beep(0.12, 980), 0, 0.8], [beep(0.2, 660), 0.16, 0.8]]),
};
// J4 a pipe bursts: a roar of spray (loud)
F.J4 = {
  loop: (r) => { const L = 4, n = white(L + 0.4, r), m = lp(white(L + 0.4, r), 9); const x = mix(L + 0.4, [[bp(n, 2600, 0.5), 0, 1], [hp(n, 6000), 0, 0.35], [bp(brown(L + 0.4, r), 140, 1), 0, 4]]); for (let i = 0; i < x.length; i++) x[i] *= 0.75 + Math.min(0.6, Math.abs(m[i]) * 5); return loopOf(x, L, 0.4); },
  start: (r) => mix(1.4, [[metal(r, 1.2, 260, 0.6, 1.2), 0, 1.2], [thud(0.4, 60, 0.1), 0, 1.4], [shape(hiss(r, 1.4, 2600, 0.5), (t) => Math.min(1, t / 0.15) * Math.min(1, (1.4 - t) / 0.3)), 0.02, 1]]),
  fix: (r) => { const L = 2; return mix(L, [[squeak(r, 0.85, 780, 1150, 34), 0.05, 1], [squeak(r, 0.85, 820, 1220, 31), 1.05, 1], [ratchet(r, L, 0.5, 900), 0, 0.5]]); },
  fixed: (r) => mix(2, [[shape(hiss(r, 1.6, 2600, 0.5), (t) => Math.exp(-t / 0.35)), 0, 1], [metal(r, 0.5, 340, 0.3), 0, 0.5], [drips(r, 1.4, 5), 0.6, 0.8]]),
};
// J5 the roller door alarm: a siren, and the beacon turning (loud)
F.J5 = {
  loop: (r) => { const L = 2, s = tone(L, (t) => 800 + 150 * (1 - 4 * Math.abs(((t * 1) % 1) - 0.5)) * 2, 'sq'); const x = drive(bp(s, 1300, 0.6), 1.5); add(x, loopOf(bp(humOf(L + 0.2, 55, 6, 'saw'), 220, 1), L, 0.2), 0, 0.25); return x; },
  start: () => fade(drive(bp(tone(0.5, 220, 'saw'), 700, 0.7), 2), 0.005, 0.05),
  fix: (r) => { const L = 2, x = loopOf(bp(humOf(L + 0.2, 92, 10, 'saw'), 400, 0.8), L, 0.2); add(x, ratchet(r, L, 0.11, 3000), 0, 0.5); return shape(x, (t) => 0.85 + 0.15 * Math.sin(TAU * 11 * t)); },
  fixed: (r) => mix(1.3, [[thud(0.5, 55, 0.14), 0, 1.6], [metal(r, 1, 190, 0.5, 0.9), 0, 0.9], [ratchet(r, 0.6, 0.07, 2600), 0.1, 0.4]]),
};
// J6 the motion sensor keeps tripping: the strobe cracks every 1.2 s and charges again
F.J6 = {
  loop: (r) => { const L = 2.4, x = zeros(L); for (const t0 of [0, 1.2]) { add(x, noiseHit(r, 0.03, 3500, 0.6, 0.004), t0, 1.3); add(x, thud(0.08, 160, 0.015, 1.2), t0, 0.7); add(x, shape(sweep(0.58, 2800, 9000), (t) => 0.1 * (t / 0.58)), t0 + 0.6, 1); add(x, beep(0.04, 4100), t0 + 0.3, 0.3); add(x, beep(0.04, 4100), t0 + 0.38, 0.3); } return x; },
  start: () => mix(0.6, [[beep(0.07, 4100), 0, 0.7], [beep(0.07, 4100), 0.12, 0.7], [beep(0.07, 4100), 0.24, 0.7]]),
  fix: (r) => { const L = 1, x = zeros(L); [[697, 1209], [770, 1336], [852, 1477], [941, 1336]].forEach(([a, b], i) => { add(x, fade(tone(0.11, a), 0.003, 0.01), 0.04 + i * 0.25, 0.5); add(x, fade(tone(0.11, b), 0.003, 0.01), 0.04 + i * 0.25, 0.5); add(x, noiseHit(r, 0.01, 2000, 2, 0.002), 0.03 + i * 0.25, 0.5); }); return x; },
  fixed: () => fade(lp(sweep(0.5, 1000, 1500, 'sq'), 5000), 0.005, 0.03),
};
// J7 a case stands open, its alarm chirping
F.J7 = {
  loop: () => { const L = 1.5, x = zeros(L); for (const t0 of [0.05, 0.2]) add(x, fade(sweep(0.075, 3000, 3500, 'sq'), 0.002, 0.005), t0, 0.6); return lp(x, 7000); },
  start: (r) => mix(0.9, [[squeak(r, 0.6, 1300, 1700, 40), 0, 0.8], [ping(r, 3000, 5000, 0.05, 0.12), 0.5, 0.6]]),
  fix: (r) => { const L = 1.5; return mix(L, [[squeak(r, 0.8, 1700, 1250, 40), 0.05, 0.9], [ratchet(r, 0.5, 0.09, 4200), 0.95, 0.5]]); },
  fixed: (r) => mix(0.6, [[clack(r, 3200, 300), 0, 1], [clack(r, 2000, 220), 0.22, 0.9]]),
};
// J8 a window bangs in the wind: gusts, and the frame slamming at uneven times
const windowBang = (r) => mix(0.7, [[thud(0.3, 110, 0.06), 0, 1.5], [knock(r, 240, 0.05), 0, 1], [knock(r, 410, 0.03), 0.012, 0.6], ...[0, 1, 2, 3, 4].map(() => [ping(r, 1800, 4200, 0.02, 0.06), between(r, 0.01, 0.12), 0.25])]);
F.J8 = {
  loop: (r) => { const L = 8, n = white(L + 0.5, r), g = lp(white(L + 0.5, r), 0.6); const w = mix(L + 0.5, [[bp(n, 520, 1.2), 0, 1], [hp(n, 3800), 0, 0.12]]); for (let i = 0; i < w.length; i++) w[i] *= 0.2 + Math.min(1.2, Math.abs(g[i]) * 28); const x = loopOf(w, L, 0.5); gain(x, 0.6); for (const [t, a] of [[0.7, 1], [3.1, 0.8], [3.55, 0.5], [6.2, 1]]) add(x, windowBang(r), t, 2.2 * a); return x; },
  start: (r) => gain(windowBang(r), 1.2),
  fix: (r) => { const L = 2; return mix(L, [[squeak(r, 1.1, 420, 300, 18), 0.1, 1], [ratchet(r, L, 0.4, 2800), 0, 0.4]]); },
  fixed: (r) => mix(0.8, [[windowBang(r), 0, 0.8], [clack(r, 3000, 260), 0.3, 0.9]]),
};
// J9 the PA loops the closing announcement: a chime, then a voice that is only the shape of one (no words: stand-in)
function babble(r, seconds) {
  const x = zeros(seconds), VOW = [[730, 1090, 2440], [270, 2290, 3010], [300, 870, 2240], [530, 1840, 2480], [570, 840, 2410], [440, 1020, 2240]];
  let t = 0.05, pitch = 118;
  while (t < seconds - 0.3) {
    const d = between(r, 0.11, 0.24), v = VOW[Math.floor(r() * VOW.length)], gap = r() < 0.18 ? between(r, 0.18, 0.4) : between(r, 0.01, 0.05);
    pitch = Math.max(92, Math.min(150, pitch + between(r, -9, 7)));
    const src = tone(d, (u) => pitch * (1 - 0.06 * u / d), 'saw', r());
    const cons = r() < 0.5 ? gain(hiss(r, 0.04, between(r, 2500, 5000), 1), 0.5) : null;
    const syl = mix(d, [[bp(src, v[0], 5), 0, 1], [bp(src, v[1], 7), 0, 0.6], [bp(src, v[2], 8), 0, 0.3]]);
    add(x, shape(syl, swell(d, 0.4)), t, 1); if (cons) add(x, fade(cons, 0.003, 0.01), t - 0.03, 1);
    t += d + gap;
  }
  return x;
}
function paLoop(r, side) {
  const L = 8, x = zeros(L);
  [[659.25, 0], [523.25, 0.45], [392, 0.9]].forEach(([f, t]) => add(x, modes(1.4, [[f, 1, 0.5], [f * 2, 0.3, 0.3], [f * 3.01, 0.12, 0.2]]), t + 0.05, 0.7));
  add(x, babble(r, 5.4), 2.1, 1);
  const horn = drive(bp(x, 1300, 0.55), 2.2);                  // a horn speaker: no bottom, no top, driven hard
  const y = zeros(L); addWrap(y, horn, side ? 0.031 : 0, 1); addWrap(y, horn, side ? 0.031 + 0.21 : 0.17, 0.35);   // the other speakers, late
  return y;
}
F.J9 = {
  loopStereo: (r) => { const s = Math.floor(r() * 4294967296); return [paLoop(mulberry32(s), 0), paLoop(mulberry32(s), 1)]; },   // both speakers say the same nonsense
  start: (r) => mix(0.9, [[thud(0.2, 90, 0.05), 0, 1], [shape(tone(0.8, (t) => 2700 + 500 * t), swell(0.7, 0.5)), 0.05, 0.5], [shape(hiss(r, 0.6, 1300, 0.55), swell(0.6, 0.5)), 0, 0.3]]),
  fix: (r) => { const L = 1; return mix(L, [[squeak(r, 0.5, 600, 480, 20), 0.03, 0.8], [shape(hiss(r, 0.4, 3000, 1), swell(0.4, 0.6)), 0.55, 0.3]]); },
  fixed: (r) => mix(0.7, [[noiseHit(r, 0.04, 1200, 0.7, 0.008), 0, 1.3], [thud(0.25, 75, 0.06), 0, 1.2], [shape(tone(0.3, (t) => 3200 * Math.exp(-t * 4)), swell(0.25, 0.5)), 0.02, 0.2]]),
};
// J10 the fire panel faults: the bell rings without a breath
F.J10 = {
  loop: (r) => { const L = 2, x = zeros(L); for (let i = 0; i < 24; i++) addWrap(x, modes(0.5, [[1250, 1, 0.16], [2500, 0.5, 0.09], [3450, 0.4, 0.06], [6750, 0.2, 0.03]]), i / 12, between(r, 0.85, 1)); for (let i = 0; i < 24; i++) addWrap(x, noiseHit(r, 0.008, 4000, 1, 0.0015), i / 12, 0.3); return x; },
  start: (r) => mix(1.4, [[fade(drive(bp(tone(0.35, 480, 'sq'), 900, 1), 1.5), 0.003, 0.02), 0, 0.5], [thud(0.4, 62, 0.1), 0.5, 1.2], [knock(r, 180, 0.06), 0.5, 0.8], [thud(0.4, 58, 0.1), 0.85, 1], [knock(r, 160, 0.06), 0.85, 0.7]]),
  fix: () => { const L = 1; return shape(lp(tone(L, 800, 'sq'), 4000), (t) => 0.5 * sq(t, 4, 0.5)); },
  fixed: () => mix(1.8, [[modes(1.8, [[1250, 1, 0.5], [2500, 0.5, 0.3], [3450, 0.4, 0.2]]), 0, 1], [beep(0.08, 1500), 0.5, 0.4]]),
};
// J11 the cameras drop out: the recorder hisses, ticks and complains
F.J11 = {
  loop: (r) => { const L = 3, x = loopOf(hiss(r, L + 0.3, 4200, 0.6), L, 0.3); gain(x, 0.25); add(x, beep(0.09, 440), 0.2, 0.6); add(x, beep(0.09, 330), 0.34, 0.6); add(x, ratchet(r, 1.2, 0.07, 2600), 1.3, 0.35); return x; },
  start: (r) => mix(0.8, [[shape(hiss(r, 0.35, 3000, 0.4), pluck(0.002, 0.1)), 0, 1.2], [fade(sweep(0.4, 900, 180, 'sq'), 0.003, 0.03), 0.1, 0.4]]),
  fix: (r) => { const L = 2, x = loopOf(bp(white(L + 0.2, r), 700, 1), L, 0.2); gain(x, 0.6); add(x, humOf(L, 150, 4, 'saw'), 0, 0.12); add(x, ratchet(r, L, 0.13, 3200), 0, 0.5); return x; },
  fixed: () => mix(0.8, [[beep(0.1, 660), 0, 0.7], [beep(0.1, 880), 0.14, 0.7], [beep(0.18, 1320), 0.28, 0.7]]),
};
// J12 a tap is left running
F.J12 = {
  loop: (r) => { const L = 3, n = white(L + 0.3, r); const x = loopOf(mix(L + 0.3, [[bp(n, 3400, 0.9), 0, 1], [bp(n, 900, 2), 0, 0.3]]), L, 0.3); for (let i = 0; i < 26; i++) addWrap(x, shape(sweep(0.05, between(r, 350, 900), between(r, 500, 1300)), pluck(0.004, 0.012)), between(r, 0, L), 0.35); return x; },
  start: (r) => mix(0.8, [[squeak(r, 0.3, 1500, 1900, 45), 0, 0.8], [shape(hiss(r, 0.6, 3400, 0.9), (t) => Math.min(1, t / 0.2)), 0.2, 0.8]]),
  fix: (r) => { const L = 1; return mix(L, [[squeak(r, 0.38, 1900, 1500, 45), 0.05, 1], [squeak(r, 0.38, 1800, 1400, 45), 0.55, 1]]); },
  fixed: (r) => drips(r, 1.5, 4),
};

// ---- switches and room lights
const lights = {
  'light.on': (r) => mix(0.6, [[clack(r, 2600, 180), 0, 1], [ping(r, 2800, 3600, 0.02, 0.04), 0.11, 0.35], [ping(r, 2800, 3600, 0.02, 0.04), 0.24, 0.3], [shape(bp(humOf(0.4, 120, 8, 'saw'), 600, 1), swell(0.4, 0.5)), 0.1, 0.25]]),
  'light.off': (r) => clack(r, 2000, 150),
  'light.dead.breaker': (r) => lp(clack(r, 1500, 140), 2500),
  'light.dead.resting': (r) => mix(0.7, [[lp(clack(r, 1500, 140), 2500), 0, 1], [ratchet(r, 0.5, 0.14, 5200), 0.15, 0.25]]),
  'light.pop': (r) => mix(0.9, [[noiseHit(r, 0.04, 3000, 0.5, 0.006, 0.0003), 0, 1.6], [thud(0.15, 120, 0.03, 1.3), 0, 0.8], [shape(bp(humOf(0.6, (t) => 120 * Math.pow(0.5, t / 0.5), 8, 'saw'), 500, 1), (t) => Math.exp(-t / 0.2)), 0.01, 0.6], [ping(r, 3000, 4200, 0.04, 0.09), 0.02, 0.4]]),
  'light.snuff': (r) => mix(1, [[ping(r, 3800, 4600, 0.03, 0.06), 0, 0.8], [shape(lp(white(0.4, r), 600), swell(0.3, 0.6)), 0.02, 1.2], [shape(humOf(0.8, (t) => 120 * Math.pow(0.4, t / 0.7), 6), (t) => Math.exp(-t / 0.3)), 0.03, 0.5]]),
};
const lightHum = (r) => { const L = 2, x = zeros(L); add(x, humOf(L, 120, 5), 0, 1); const b = loopOf(bp(white(L + 0.2, r), 4200, 1.5), L, 0.2); for (let i = 0; i < b.length; i++) x[i] += b[i] * 0.25 * (0.5 + 0.5 * Math.sin(TAU * 120 * i / SR)); return x; };

// ---- the noise makers. kind and the thing's own matter decide the stand-in; `size` scales pitch and length.
function shatter(r, { mat = 'glass', size = 1, pieces = 60, table = true }) {
  const n = 2.4, x = zeros(n);
  // the blow: nothing before it, everything at once
  add(x, shape(hp(white(0.25, r), 700), pluck(0.0002, 0.022)), 0, 1.8);
  add(x, noiseHit(r, 0.12, 2200 / size, 0.5, 0.03, 0.0003), 0, 1.2);
  if (table) add(x, thud(0.3, 105 / size, 0.05), 0, 1.3);
  for (let i = 0; i < pieces; i++) {
    const late = i > pieces * 0.6, t = late ? between(r, 0.25, 1.1) * (0.6 + 0.4 * size) : -Math.log(1 - r() * 0.98) * 0.07;
    const a = (late ? 0.35 : 0.8) * between(r, 0.3, 1) * Math.exp(-t / 0.9);
    if (mat === 'glass') add(x, ping(r, 2400 / size, 9500 / size, 0.012, 0.11), t, a);
    else if (mat === 'ceramic') { add(x, ping(r, 1000 / size, 4200 / size, 0.008, 0.045), t, a); add(x, noiseHit(r, 0.015, between(r, 1500, 3500), 1.5, 0.003), t, a * 0.6); }
    else { add(x, noiseHit(r, 0.05, between(r, 500, 1600), 1, 0.012), t, a * 1.3); if (i % 3 === 0) add(x, knock(r, between(r, 350, 900), 0.015), t, a * 0.6); }
  }
  return fade(x, 0, 0.2);
}
function clang(r, { f = 300, long = 1, bright = 1, rattle = 0, span = 0.8, boom = 0 }) {
  const n = Math.min(3.2, 0.6 + long * 2.2 + (rattle ? span : 0)), x = metal(r, n, f, long, bright);
  if (boom) add(x, thud(0.5, boom, 0.12), 0, 1.3);
  for (let i = 0; i < rattle; i++) { const t = 0.06 + span * Math.pow(r(), 0.7); add(x, metal(r, Math.min(1.2, n - t), f * between(r, 1.3, 2.6), long * 0.4, bright, 5), t, between(r, 0.2, 0.6) * (1 - t / (span + 0.3))); }
  return fade(x, 0, 0.15);
}
function clatter(r, { mat = 'wood', count = 6, span = 0.8, f = 400 }) {
  const n = span + 0.7, x = zeros(n);
  for (let i = 0; i < count; i++) {
    const t = i === 0 ? 0 : span * Math.pow(r(), 0.8), a = (i === 0 ? 1 : between(r, 0.3, 0.8)) * (1 - 0.5 * t / span), ff = f * between(r, 0.75, 1.5);
    if (mat === 'wood') add(x, knock(r, ff, between(r, 0.02, 0.05)), t, a);
    else if (mat === 'tin') add(x, metal(r, 0.5, ff * 2.2, 0.12, 1.2, 5), t, a);
    else if (mat === 'plastic') { add(x, noiseHit(r, 0.05, ff * 2.5, 1.5, 0.012), t, a); add(x, modes(0.1, [[ff * 0.7, 1, 0.02]]), t, a * 0.7); }
    else if (mat === 'coins') add(x, ping(r, 4000, 9000, 0.015, 0.06), t, a * 0.8);
    else if (mat === 'wire') { add(x, metal(r, 0.3, ff * 3.5, 0.08, 1.4, 4), t, a * 0.7); add(x, noiseHit(r, 0.06, 1200, 1, 0.02), t, a * 0.4); }
  }
  return fade(x, 0, 0.1);
}
const grating = (r) => { const x = clang(r, { f: 210, long: 0.35, bright: 1.2 }); for (let i = 0; i < 14; i++) add(x, metal(r, 0.2, 520, 0.05, 1.3, 4), 0.05 + i * 0.026 * (1 + i * 0.06), 0.5 * Math.exp(-i / 5)); return x; };
const dryer = (r) => { const n = 3.4, x = mix(n, [[hiss(r, n, 900, 0.7), 0, 1], [hiss(r, n, 3200, 1), 0, 0.4], [bp(humOf(n, (t) => 60 + 110 * Math.min(1, t / 0.35), 6, 'saw'), 500, 1), 0, 0.5]]); return shape(x, (t) => Math.min(1, t / 0.3) * Math.min(1, (n - t) / 0.6)); };
const wheels = (r, x) => add(x, shape(bp(brown(0.9, r), 260, 2), swell(0.8, 0.5)), 0.05, 4);

// every noise maker of data/map.json, by its code: [maker, settings]
const THINGS = {
  N1: [clang, { f: 150, long: 0.5, rattle: 5, span: 0.7, boom: 70 }],                    // pallet jack
  N2: [clang, { f: 118, long: 1.1, bright: 0.7, rattle: 2, span: 0.9, boom: 85 }],       // oil drum
  N3: [shatter, { mat: 'glass', size: 1, pieces: 70 }],                                  // crate of empty bottles
  N4: [shatter, { mat: 'ceramic', size: 1, pieces: 55 }],                                // tea chest of crockery
  N5: [clatter, { mat: 'wood', count: 7, span: 0.9, f: 520 }],                           // picture frames
  N6: [clang, { f: 240, long: 0.4, rattle: 9, span: 0.9 }],                              // tool trolley
  N7: [clatter, { mat: 'tin', count: 8, span: 1.1, f: 420 }],                            // stack of paint tins
  N9: [clatter, { mat: 'wood', count: 3, span: 0.45, f: 260 }],                          // chair
  N10: [shatter, { mat: 'ceramic', size: 0.8, pieces: 22 }],                             // mugs on the table
  N11: [grating, {}],                                                                    // loose floor grating
  N12: [clatter, { mat: 'plastic', count: 9, span: 0.9, f: 380 }],                       // cleaning cart
  N13: [clatter, { mat: 'wood', count: 10, span: 1.2, f: 330 }],                         // stacked chairs
  N14: [clang, { f: 410, long: 0.5, bright: 1.1, rattle: 2, span: 0.5 }],                // bucket under a drip
  N15: [clang, { f: 330, long: 1.5, bright: 1.3, rattle: 8, span: 1.2 }],                // rack of halberds
  N16: [clang, { f: 290, long: 0.8, rattle: 6, span: 1.1, boom: 95 }],                   // table of helmets
  N17: [clang, { f: 205, long: 1.6, bright: 0.9, rattle: 3, span: 1.4 }],                // shield leaning on the wall
  N18: [clatter, { mat: 'plastic', count: 4, span: 0.6, f: 300 }],                       // mop bucket and wet-floor sign
  N19: [shatter, { mat: 'plaster', size: 1.3, pieces: 26 }],                             // plaster bust on a thin pedestal
  N20: [shatter, { mat: 'glass', size: 0.9, pieces: 80 }],                               // table of specimen jars
  N21: [shatter, { mat: 'glass', size: 0.85, pieces: 75 }],                              // drinks trolley
  N22: [shatter, { mat: 'ceramic', size: 1.5, pieces: 30 }],                             // amphora on a stand
  N23: [shatter, { mat: 'ceramic', size: 1.2, pieces: 45 }],                             // table of clay pots
  N24: [clatter, { mat: 'wood', count: 4, span: 0.6, f: 300 }],                          // painting on an easel
  N25: [clang, { f: 360, long: 0.3, bright: 0.8, rattle: 3, span: 0.7, boom: 110 }],     // rope posts (listed as a clatter: brass posts going over)
  N26: [shatter, { mat: 'glass', size: 0.8, pieces: 60 }],                               // drinks table
  N28: [clatter, { mat: 'wire', count: 6, span: 0.8, f: 420 }],                          // brochure stand
  N29: [clatter, { mat: 'coins', count: 40, span: 1.3, f: 400 }],                        // donation box full of coins
  N30: [clatter, { mat: 'plastic', count: 3, span: 0.5, f: 240 }],                       // office chair on wheels
  N31: [shatter, { mat: 'ceramic', size: 0.8, pieces: 20 }],                             // mugs on the shelf
  N32: [dryer, {}],                                                                      // hand dryer
  N33: [clang, { f: 520, long: 0.35, bright: 1.2, rattle: 3, span: 0.5 }],               // bin
};
// what a thrown thing does where it comes down (the nine that can be thrown)
const THROWN = {
  N3: [shatter, { mat: 'glass', size: 0.9, pieces: 28, table: false }],                  // bottles
  N7: [clatter, { mat: 'tin', count: 4, span: 0.7, f: 440 }],                            // tins
  N10: [shatter, { mat: 'ceramic', size: 0.8, pieces: 14, table: false }],               // mugs
  N12: [clatter, { mat: 'plastic', count: 3, span: 0.5, f: 520 }],                       // spray bottles
  N16: [clang, { f: 560, long: 0.3, rattle: 2, span: 0.4 }],                             // a gauntlet
  N21: [shatter, { mat: 'glass', size: 0.8, pieces: 34, table: false }],                 // bottles and glasses
  N26: [shatter, { mat: 'glass', size: 0.7, pieces: 22, table: false }],                 // glasses
  N29: [clatter, { mat: 'coins', count: 22, span: 0.9, f: 400 }],                        // coins
  N31: [shatter, { mat: 'ceramic', size: 0.8, pieces: 14, table: false }],               // mugs
};

// ---- the lures
function radio(r) {
  const L = 5, x = zeros(L + 0.3), scale = [392, 440, 494, 587, 659, 784], beat = L / 16;
  for (let i = 0; i < 16; i++) {
    const f = scale[Math.floor(r() * scale.length)];
    if (r() < 0.8) add(x, shape(tone(beat * 0.9, (t) => f * (1 + 0.006 * Math.sin(TAU * 6 * t)), 'sq'), swell(beat * 0.9, 0.3)), i * beat, 0.5);
    if (i % 2 === 0) add(x, shape(tone(beat, i % 4 ? 147 : 98, 'saw'), pluck(0.005, 0.12)), i * beat, 0.6);
    if (i % 2 === 1) add(x, noiseHit(r, 0.05, 5000, 1, 0.012), i * beat, 0.3);
  }
  const y = loopOf(x, L, 0.3);
  add(y, loopOf(hp(white(L + 0.3, r), 2500), L, 0.3), 0, 0.12);
  for (let i = 0; i < 12; i++) addWrap(y, noiseHit(r, 0.006, 3000, 0.7, 0.001), between(r, 0, L), 0.5);
  return drive(bp(y, 1500, 0.5), 2);       // a small speaker
}
const lures = {
  'lure.N8.start': (r) => mix(0.7, [[clack(r, 2200, 200), 0, 1], [shape(sweep(0.45, 3200, 700), swell(0.45, 0.5)), 0.05, 0.35], [shape(hp(white(0.5, r), 2500), swell(0.5, 0.5)), 0.05, 0.3]]),
  'lure.N27.start': (r) => mix(2.8, [[modes(2.8, [[2100, 1, 0.9], [4230, 0.5, 0.55], [6480, 0.3, 0.3], [8900, 0.15, 0.15]]), 0, 1], [noiseHit(r, 0.01, 5000, 1, 0.002), 0, 0.5]]),
};

// ---- doors, dawn, the chain
const chain = (r, seconds, heavy) => { const x = zeros(seconds + 1.2); for (let i = 0; i < seconds * 38; i++) { const t = seconds * Math.pow(r(), 0.8); add(x, metal(r, 0.25, between(r, 900, 3200), 0.06, 1.3, 4), t, between(r, 0.3, 1) * (0.5 + 0.5 * t / seconds)); } if (heavy) { add(x, thud(0.5, 60, 0.13), seconds, 2.2); add(x, clang(r, { f: 260, long: 0.5, rattle: 10, span: 0.7 }), seconds, 1.3); } return x; };
const others = {
  'door.bang': (r) => mix(1.2, [[thud(0.5, 66, 0.12), 0, 1.8], [knock(r, 175, 0.07), 0, 1.2], [knock(r, 262, 0.05), 0.008, 0.8], [metal(r, 0.5, 430, 0.2, 1.1, 6), 0.004, 0.7], [ratchet(r, 0.3, 0.06, 2600), 0.08, 0.4], [shape(hp(white(0.1, r), 900), pluck(0.0003, 0.012)), 0, 0.8]]),
  'dawn.chime': (r) => { const x = zeros(5.5); for (const t of [0, 1.6]) add(x, modes(4, [[220, 1, 1.8], [261, 0.5, 1.4], [440, 0.7, 1.1], [554, 0.3, 0.8], [660, 0.35, 0.6], [880, 0.2, 0.45]]), t, 1); add(x, noiseHit(r, 0.02, 1500, 1, 0.004), 0, 0.4); return x; },
  // the night's clock turning an hour: one stroke of a small bell, wherever the guard is (dawn has the big clock at the doors)
  'hour.chime': (r) => mix(3.2, [[modes(3.2, [[392, 1, 1.1], [466, 0.45, 0.8], [784, 0.6, 0.6], [1175, 0.3, 0.35], [1568, 0.15, 0.2]]), 0, 1], [noiseHit(r, 0.015, 2200, 1, 0.003), 0, 0.3]]),
  // the catch hit, apart from the scream: a blow with nothing before it: a boom falling in pitch, a crack, a low clang dying.
  // The list has it land inside the scream (0.4 to 0.82 s in), so its level (numbers.js) is what keeps the two from bending the master
  'catch.hit': (r) => mix(1.6, [[shape(tone(1.2, (t) => 42 + 110 * Math.exp(-t / 0.05), 'sin'), pluck(0.001, 0.32)), 0, 1.6], [shape(hp(white(0.12, r), 700), pluck(0.0003, 0.015)), 0, 1], [noiseHit(r, 0.5, 240, 0.7, 0.12), 0, 0.8], [metal(r, 1.4, 96, 0.5, 0.8, 6), 0.002, 0.5]]),
  'dawn.chain': (r) => chain(r, N.dawn.chainRun, true),
  'doors.unchain': (r) => chain(r, 0.8, false),
};

// ---- the table
const out = {};
for (const [job, f] of Object.entries(F)) {
  out[`fault.${job}`] = f.loopStereo ? { loop: true, make: f.loopStereo } : { loop: true, make: f.loop };
  out[`fault.${job}.start`] = { make: f.start };
  out[`fix.${job}`] = { loop: true, make: f.fix };
  out[`fault.${job}.fixed`] = { make: f.fixed };
}
for (const [k, make] of Object.entries({ ...lights, ...lures, ...others })) out[k] = { make };
out['light.hum'] = { loop: true, make: lightHum };
out['lure.N8'] = { loop: true, make: radio };            // the radio on the bench, while it plays
for (const [code, [make, o]] of Object.entries(THINGS)) out[`knock.${code}`] = { make: (r) => make(r, o) };
for (const [code, [make, o]] of Object.entries(THROWN)) out[`land.${code}`] = { make: (r) => make(r, o) };
// the hand dryer and the grating are 'auto' things; a wheeled thing rolls a little as it goes
for (const code of ['N1', 'N6', 'N12', 'N30']) { const base = out[`knock.${code}`].make; out[`knock.${code}`] = { make: (r) => wheels(r, base(r)) }; }
export default out;
export const THING_CODES = Object.keys(THINGS), THROWN_CODES = Object.keys(THROWN);
