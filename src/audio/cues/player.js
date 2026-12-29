// Stand-ins, group "The player": steps on the room floors, the Great Hall runner and in water, getting into and out of a
// hiding spot, the flashlight's and the tablet's clicks.
import { zeros, white, lp, hp, bp, shape, tone, modes, add, mix, fade, swell, pluck, noiseHit, between } from '../synth.js';

const thump = (f, tau) => shape(tone(0.2, (t) => f * (1 + 0.5 * Math.exp(-t / 0.012)), 'sin'), pluck(0.002, tau));
// one footfall on each kind of floor: a heel, then the sole
const FLOOR = {
  // Wool over the stone. Keep the weight of the landing and the brush
  // of the sole, without the hard heel strike or the ringing tail.
  carpet: (r) => mix(0.18, [[thump(between(r, 82, 105), 0.025), 0, 1],
    [noiseHit(r, 0.11, between(r, 350, 540), 0.8, 0.025), 0.008, 0.35],
    [noiseHit(r, 0.08, 1250, 0.8, 0.024), 0.035, 0.12]]),
  concrete: (r) => mix(0.2, [[thump(between(r, 105, 130), 0.03), 0, 1], [noiseHit(r, 0.06, between(r, 1800, 2600), 0.8, 0.014), 0.004, 0.35], [noiseHit(r, 0.08, 4500, 1, 0.02), 0.03, 0.08]]),
  lino: (r) => mix(0.2, [[thump(between(r, 95, 115), 0.035), 0, 1], [noiseHit(r, 0.05, between(r, 900, 1300), 1.2, 0.012), 0.003, 0.3], [shape(bp(tone(0.05, between(r, 1100, 1500), 'saw'), 2400, 5), swell(0.04, 0.5)), 0.045, 0.07]]),
  stone: (r) => mix(0.2, [[noiseHit(r, 0.03, between(r, 1400, 1900), 2, 0.006), 0, 1], [modes(0.15, [[between(r, 220, 270), 0.8, 0.022], [between(r, 600, 720), 0.3, 0.012]]), 0, 1], [noiseHit(r, 0.05, 3400, 1.5, 0.012), 0.035, 0.18]]),
  wood: (r) => mix(0.25, [[modes(0.25, [[between(r, 130, 160), 1, 0.05], [between(r, 290, 340), 0.6, 0.035], [between(r, 520, 620), 0.25, 0.02]]), 0, 1], [noiseHit(r, 0.02, 2200, 1.5, 0.004), 0, 0.4], [shape(bp(tone(0.12, between(r, 380, 520), 'saw'), 900, 6), swell(0.1, 0.6)), 0.05, r() < 0.4 ? 0.12 : 0]]),
  tile: (r) => mix(0.2, [[noiseHit(r, 0.02, between(r, 2500, 3200), 3, 0.005), 0, 1], [modes(0.12, [[between(r, 290, 340), 0.7, 0.018], [between(r, 1100, 1300), 0.3, 0.008]]), 0, 1], [noiseHit(r, 0.04, 5200, 2, 0.01), 0.03, 0.15]]),
};
function splash(r) {
  const n = 0.5, x = zeros(n);
  add(x, shape(bp(white(0.3, r), (t) => 3200 * Math.pow(0.25, t / 0.25), 0.8), pluck(0.004, 0.08)), 0, 1);
  add(x, shape(lp(white(0.2, r), 500), pluck(0.004, 0.05)), 0, 0.8);
  for (let i = 0; i < 5; i++) add(x, shape(tone(0.06, (t) => between(r, 500, 1100) * (1 + 6 * t), 'sin'), pluck(0.003, 0.014)), between(r, 0.08, 0.38), between(r, 0.15, 0.4));
  return x;
}
const cloth = (r, seconds, f = 1800, level = 1) => shape(bp(white(seconds, r), (t) => f * (0.7 + 0.6 * Math.sin(Math.PI * t / seconds)), 0.8), (t) => level * swell(seconds, 0.7)(t) * (0.6 + 0.4 * Math.sin(40 * t) ** 2));
const creak = (r, seconds, f0, f1) => { const s = tone(seconds, (t) => (f0 + (f1 - f0) * t / seconds) * (1 + 0.03 * Math.sin(50 * t)), 'saw', r()); return shape(bp(s, (f0 + f1), 5), (t) => swell(seconds, 0.6)(t) * (0.4 + 0.6 * Math.abs(Math.sin(2 * Math.PI * 17 * t)))); };
const woodShut = (r) => mix(0.3, [[modes(0.3, [[150, 1, 0.05], [330, 0.6, 0.03]]), 0, 1], [noiseHit(r, 0.02, 1800, 1, 0.004), 0, 0.5]]);
const lockerShut = (r) => mix(0.9, [[modes(0.9, [[212, 1, 0.22], [318, 0.7, 0.18], [551, 0.5, 0.12], [873, 0.35, 0.09], [1290, 0.25, 0.06]]), 0, 1], [noiseHit(r, 0.03, 3000, 1, 0.006), 0, 0.8], [noiseHit(r, 0.02, 2400, 3, 0.003), 0.12, 0.4]]);
const HIDE = {
  'hide.in.shut': (r) => mix(1.2, [[creak(r, 0.5, 420, 330), 0, 0.45], [cloth(r, 0.5, 1600), 0.25, 0.5], [woodShut(r), 0.85, 0.6]]),
  'hide.in.shut.noisy': (r) => mix(1.3, [[creak(r, 0.45, 520, 380), 0, 0.9], [cloth(r, 0.4, 1600), 0.3, 0.5], [lockerShut(r), 0.75, 1.2]]),
  'hide.in.soft': (r) => mix(1.2, [[cloth(r, 0.7, 1500), 0, 1], [cloth(r, 0.45, 2300), 0.6, 0.6]]),
  'hide.in.soft.noisy': (r) => mix(1.2, [[cloth(r, 0.7, 1500, 1.5), 0, 1], [ratchetOf(r), 0.2, 0.8], [cloth(r, 0.45, 2300), 0.6, 0.8]]),
  'hide.in.among': (r) => mix(1.2, [[cloth(r, 0.5, 1200), 0, 0.7], [noiseHit(r, 0.1, 400, 1, 0.03), 0.5, 0.5], [cloth(r, 0.4, 1900), 0.65, 0.5]]),
  'hide.in.under': (r) => mix(1.2, [[cloth(r, 0.4, 1400), 0, 0.8], [shape(bp(white(0.5, r), 700, 1), swell(0.5, 0.6)), 0.3, 0.7], [noiseHit(r, 0.08, 300, 1, 0.03), 0.8, 0.5]]),
  'hide.out': (r) => mix(0.8, [[creak(r, 0.3, 360, 430), 0, 0.3], [cloth(r, 0.45, 1700), 0.1, 0.8]]),
};
function ratchetOf(r) { const x = zeros(0.5); for (let i = 0; i < 6; i++) add(x, noiseHit(r, 0.02, between(r, 2500, 4000), 3, 0.003), i * 0.07, between(r, 0.5, 1)); return x; }   // curtain rings
const click = (r, f, low, gap, second = 0.7) => mix(0.12, [[noiseHit(r, 0.012, f, 3, 0.002), 0, 1], [modes(0.05, [[low, 0.7, 0.008]]), 0, 1], [noiseHit(r, 0.012, f * 1.15, 3, 0.002), gap, second]]);
const HAND = {
  'hand.flashlight.on': (r) => click(r, 3200, 420, 0.035),
  'hand.flashlight.off': (r) => click(r, 2700, 360, 0.03, 0.5),
  'hand.tablet.up': (r) => mix(0.5, [[cloth(r, 0.25, 2000), 0, 0.5], [fade(tone(0.07, 880, 'tri'), 0.004, 0.02), 0.2, 0.5], [fade(tone(0.09, 1320, 'tri'), 0.004, 0.03), 0.28, 0.5]]),
  'hand.tablet.down': (r) => mix(0.5, [[fade(tone(0.07, 1320, 'tri'), 0.004, 0.02), 0, 0.5], [fade(tone(0.09, 880, 'tri'), 0.004, 0.03), 0.08, 0.5], [cloth(r, 0.25, 1600), 0.15, 0.5]]),
};

// The guard's own body: breath (calm and hard, in and out), the heart, and clothes moving. Asked for by the list of
// sounds the day it names them (table.js: `breath`, `heartbeat`, `cloth`).
const air = (r, seconds, f0, f1, q = 1.1) => shape(bp(white(seconds, r), (t) => f0 + (f1 - f0) * t / seconds, q), swell(seconds, 0.8));
const BODY = {
  'breath.calm.in': (r) => air(r, 1.1, between(r, 900, 1100), between(r, 1500, 1800)),
  'breath.calm.out': (r) => air(r, 1.4, between(r, 1100, 1300), between(r, 550, 700)),
  'breath.hard.in': (r) => mix(0.6, [[air(r, 0.55, between(r, 1100, 1300), between(r, 2200, 2600)), 0, 1], [air(r, 0.5, 400, 700, 2), 0.03, 0.4]]),
  'breath.hard.out': (r) => mix(0.7, [[air(r, 0.65, between(r, 1600, 1800), between(r, 750, 850)), 0, 1], [air(r, 0.6, 600, 350, 2), 0.02, 0.5]]),
};
// two beats of one heart: the first lower and louder; each with a second partial so that a small speaker carries it
const heart = () => mix(0.45, [[thump(58, 0.035), 0, 1], [thump(116, 0.02), 0, 0.3], [thump(50, 0.03), 0.16, 0.7], [thump(100, 0.016), 0.16, 0.2]]);

const out = {};
for (const [k, make] of Object.entries(BODY)) for (let i = 0; i < 2; i++) out[`${k}.${i}`] = { make: (r) => fade(make(r), 0.01, 0.02) };
out['heart.beat'] = { make: () => fade(heart(), 0.001, 0.02) };
for (let i = 0; i < 4; i++) out[`cloth.move.${i}`] = { make: (r) => fade(cloth(r, between(r, 0.2, 0.32), between(r, 1300, 2200)), 0.005, 0.02) };
for (const [floor, make] of Object.entries(FLOOR)) for (let i = 0; i < 4; i++) out[`step.${floor}.${i}`] = { make: (r) => fade(make(r), 0.0003, 0.02) };
for (let i = 0; i < 4; i++) out[`step.wet.${i}`] = { make: (r) => fade(splash(r), 0.0005, 0.03) };
for (const [k, make] of Object.entries({ ...HIDE, ...HAND })) out[k] = { make };
export default out;
export const FLOORS = Object.keys(FLOOR);
