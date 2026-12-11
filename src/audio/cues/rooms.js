// Stand-ins, group "Ambient beds": the eight room tones, the water on a flooded floor, the mist, the tablet's static.
// And the four room echoes (not cues to be replaced by takes, but made the same way: decaying seeded noise, no files).
import { SR, zeros, len, white, brown, lp, hp, bp, shape, gain, tone, modes, add, addWrap, mix, loopOf, swell, pluck, noiseHit, between } from '../synth.js';

const TAU = Math.PI * 2, L = 6;
const two = (fn) => [fn(0), fn(1)];
const air = (r, low, lowQ, lowLevel, high, highLevel) => { const n = white(L + 0.5, r); return loopOf(mix(L + 0.5, [[bp(brown(L + 0.5, r), low, lowQ), 0, lowLevel], [hp(n, high), 0, highLevel], [bp(n, 420, 0.5), 0, 0.02]]), L, 0.5); };
const hum = (f, parts) => { const x = zeros(L); for (let k = 1; k <= parts; k++) add(x, tone(L, f * k, 'sin', k * 0.41), 0, 1 / (k * k)); return x; };
const tick = (r, f = 3000) => modes(0.6, [[between(r, f * 0.7, f * 1.3), 1, between(r, 0.03, 0.2)], [between(r, f * 1.5, f * 2.5), 0.4, 0.03]]);

const BEDS = {
  // the Great Hall: a great volume of air under glass, and the glass ticking as it cools
  hall: (r) => { const x = air(r, 70, 0.7, 6, 7000, 0.02); for (let i = 0; i < 3; i++) addWrap(x, tick(r, 3200), between(r, 0, L), 0.05); return x; },
  // the galleries: still air, a floorboard settling
  gallery: (r) => { const x = air(r, 95, 0.8, 5, 8000, 0.012); addWrap(x, shape(bp(tone(0.4, 240, 'saw'), 500, 5), swell(0.35, 0.6)), between(r, 0, L), 0.03); return x; },
  // the service corridor: a duct droning along its length
  corridor: (r) => { const x = air(r, 115, 3, 5, 6000, 0.02); add(x, hum(100, 3), 0, 0.03); return x; },
  // the plant room: boilers and a pump
  plant: (r) => { const x = air(r, 160, 1, 6, 5000, 0.05); add(x, hum(60, 6), 0, 0.12); return shape(x, (t) => 0.85 + 0.15 * Math.sin(TAU * 2 * t)); },
  // the loading dock: wind at the roller door
  dock: (r) => { const n = white(L + 0.5, r), g = lp(white(L + 0.5, r), 0.5); const w = mix(L + 0.5, [[bp(n, 380, 1), 0, 1], [bp(brown(L + 0.5, r), 80, 1), 0, 20]]); for (let i = 0; i < w.length; i++) w[i] *= 0.3 + Math.min(1, Math.abs(g[i]) * 25); const x = loopOf(w, L, 0.5); addWrap(x, modes(0.5, [[140, 1, 0.1], [230, 0.6, 0.08]]), between(r, 0, L), 0.2); return x; },
  // storage, the workshop, the staff room: dead air in a low room
  back: (r) => air(r, 130, 1, 5, 9000, 0.008),
  // the lobby: air, and the clock over the ticket desk
  lobby: (r) => { const x = air(r, 90, 0.8, 5, 8000, 0.012); for (let i = 0; i < L; i++) add(x, noiseHit(r, 0.02, i % 2 ? 2600 : 3100, 4, 0.004), i + 0.1, 0.06); return x; },
  // the restrooms: a cistern hissing, a drip
  rest: (r) => { const x = air(r, 140, 1, 4, 3200, 0.05); for (let i = 0; i < 3; i++) addWrap(x, shape(tone(0.08, (t) => between(r, 900, 1500) * (1 - 3 * t), 'sin'), pluck(0.002, 0.02)), between(r, 0, L), 0.12); return x; },
};
const water = (r) => { const n = white(4.4, r), g = lp(white(4.4, r), 1.2); const w = mix(4.4, [[bp(n, 700, 1), 0, 1], [bp(n, 2600, 1.5), 0, 0.4]]); for (let i = 0; i < w.length; i++) w[i] *= 0.25 + Math.min(1, Math.abs(g[i]) * 14); const x = loopOf(w, 4, 0.4); for (let i = 0; i < 10; i++) addWrap(x, shape(tone(0.06, (t) => between(r, 400, 900) * (1 + 5 * t), 'sin'), pluck(0.003, 0.015)), between(r, 0, 4), 0.5); return x; };
const haze = (r) => loopOf(mix(4.4, [[hp(white(4.4, r), 5000), 0, 1], [bp(white(4.4, r), 2400, 0.7), 0, 0.3]]), 4, 0.4);
const staticOf = (r) => { const x = loopOf(hp(white(1.8, r), 1800), 1.5, 0.3); for (let i = 0; i < 20; i++) addWrap(x, noiseHit(r, 0.004, 3000, 0.7, 0.0008), between(r, 0, 1.5), 2); return x; };

// A room's echo: seeded noise dying away, darker as it dies, with a few first reflections ahead of it.
//   rt: seconds to fall 60 dB; pre: seconds before the first of it; first: [seconds, level] of single reflections.
function echo(r, { rt, pre, bright, dark, first = [], build = 0.01, flutter = 0 }) {
  return two((side) => {
    const n = len(rt * 1.15 + pre), x = white(n / SR, r);
    shape(x, (t) => Math.min(1, t / build) * Math.pow(10, -3 * t / rt));
    let y = lp(x, (t) => dark + (bright - dark) * Math.exp(-t / (rt * 0.3)));
    y = hp(y, 90);
    if (flutter) for (let k = 1; k < 14; k++) add(y, noiseHit(r, 0.004, 2600, 0.6, 0.001), k * flutter, 2.2 * Math.pow(0.72, k));   // the two walls of a corridor answering each other
    const out = zeros((n + len(pre)) / SR);
    add(out, y, pre, 1);
    for (const [t, a] of first) add(out, noiseHit(r, 0.006, 3000, 0.5, 0.0015), t * (side ? 1.13 : 1), a * 3);
    let e = 0; for (let i = 0; i < out.length; i++) e += out[i] * out[i];
    return gain(out, 1 / Math.sqrt(e));          // each echo carries the same energy; N.echo.send sets how much of it is heard
  });
}
const ECHO = {
  long: { rt: 3.4, pre: 0.03, bright: 7000, dark: 900, build: 0.06, first: [[0.045, 0.5], [0.083, 0.4], [0.127, 0.3]] },      // the Great Hall
  gallery: { rt: 1.7, pre: 0.018, bright: 8000, dark: 1400, build: 0.03, first: [[0.027, 0.5], [0.049, 0.35]] },             // the galleries and the lobby
  slap: { rt: 0.55, pre: 0.006, bright: 9000, dark: 2500, build: 0.004, first: [[0.0175, 0.9]], flutter: 0.0175 },           // the service corridor, 3 m wall to wall
  close: { rt: 0.38, pre: 0.003, bright: 6000, dark: 1800, build: 0.003, first: [[0.009, 0.6], [0.015, 0.4]] },               // the back rooms
};

const out = {};
for (const [k, make] of Object.entries(BEDS)) out[`bed.${k}`] = { loop: true, make: (r) => two(() => make(r)) };
out['bed.water'] = { loop: true, make: (r) => two(() => water(r)) };
out['bed.haze'] = { loop: true, make: (r) => two(() => haze(r)) };
out['hand.tablet.static'] = { loop: true, make: staticOf };
for (const [k, o] of Object.entries(ECHO)) out[`echo.${k}`] = { raw: true, make: (r) => echo(r, o) };
export default out;
export const ECHOES = ECHO;
