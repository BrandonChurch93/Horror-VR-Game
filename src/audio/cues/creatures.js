// Stand-ins, group "Creatures": each creature's own sounds, its wake-up, the start and end of a hunt, and its scream.
// The Statue: slow bronze footfalls with a long ring, stone grinding. The Lamplighter: a filament whine, wet
// open-mouthed breath, bare feet, neck clicks. The Listener: fast clicks, claws on stone, leathery ears.
import { SR, zeros, white, brown, lp, hp, bp, shape, gain, tone, modes, add, mix, fade, drive, loopOf, fit, swell, pluck, noiseHit, between } from '../synth.js';

const TAU = Math.PI * 2;
// a bronze bell's partials (hum, prime, tierce, quint, nominal and above), not in tune with each other
const BRONZE = [[0.5, 0.6, 3.4], [1, 1, 2.6], [1.19, 0.7, 2.1], [1.5, 0.45, 1.6], [2, 0.6, 1.3], [2.51, 0.35, 0.9], [3.01, 0.28, 0.7], [4.17, 0.2, 0.45], [5.43, 0.14, 0.3], [6.8, 0.1, 0.2]];
const bronze = (rnd, seconds, f, long = 1, bright = 1) => modes(seconds, BRONZE.map(([r, a, tau], i) => [f * r * (1 + 0.004 * (rnd() - 0.5)), a * Math.pow(bright, i / 3), tau * long, rnd() * TAU]));

// ---- the Statue
function footfall(rnd, f) {
  const n = 4.2, x = bronze(rnd, n, f, 1.25);
  add(x, shape(tone(0.5, (t) => 48 + 50 * Math.exp(-t / 0.03), 'sin'), pluck(0.002, 0.11)), 0, 2.2);   // the weight coming down
  add(x, noiseHit(rnd, 0.12, 380, 0.8, 0.03), 0, 1.4);                                              // stone under it
  add(x, noiseHit(rnd, 0.03, 3200, 1, 0.004), 0, 0.5);
  return fade(x, 0.0005, 0.3);
}
function grind(rnd) {
  const L = 4, s = brown(L + 0.4, rnd, 0.99);
  const grit = lp(white(L + 0.4, rnd), 28);
  const x = mix(L + 0.4, [[bp(s, 170, 1.5), 0, 1], [bp(s, 520, 2), 0, 0.25], [bp(white(L + 0.4, rnd), 2400, 1.5), 0, 0.02]]);
  for (let i = 0; i < x.length; i++) x[i] *= 0.35 + Math.min(1.5, Math.abs(grit[i]) * 9);
  return loopOf(x, L, 0.4);
}
function statueWake(rnd) {
  const n = 4, x = zeros(n);
  add(x, noiseHit(rnd, 0.3, 1800, 0.6, 0.05), 0, 1.5);                                // stone cracking
  add(x, noiseHit(rnd, 0.2, 700, 0.8, 0.06), 0.09, 1);
  const groan = bronze(rnd, n, 82, 1.2, 0.8);
  add(x, shape(groan, (t) => Math.min(1, t / 0.6)), 0.15, 1.2);                        // the bronze taking the strain
  add(x, shape(bp(brown(n, rnd), 200, 1.5), swell(2.5, 0.7)), 0.2, 5);
  return fade(x, 0.001, 0.4);
}
function statueHunt(rnd, starts) {
  const n = 3, x = zeros(n);
  if (starts) { add(x, bronze(rnd, n, 147, 0.8, 1.3), 0, 1); add(x, noiseHit(rnd, 0.06, 2800, 0.8, 0.008), 0, 0.8); add(x, shape(bp(brown(n, rnd), 300, 1), swell(1.2, 0.5)), 0.05, 6); }
  else { add(x, shape(bp(brown(n, rnd), 220, 1), (t) => Math.exp(-t / 0.7)), 0, 5); add(x, bronze(rnd, n, 98, 0.9, 0.6), 0.25, 0.5); }
  return fade(x, 0.001, 0.3);
}
function statueScream(rnd) {
  const n = 1.9, x = zeros(n);
  // bronze tearing: a cluster that will not settle, rough at 70 times a second, over a blow in the chest
  for (const r of [1, 1.07, 1.41, 1.93, 2.6, 3.3]) add(x, tone(n, (t) => 520 * r * (1 + 0.25 * Math.min(1, t / 0.25)) * (1 + 0.012 * Math.sin(TAU * 31 * t * r)), 'saw', rnd()), 0, 0.3);
  const y = shape(bp(x, 1900, 0.7), (t) => Math.min(1, t / 0.012) * (0.6 + 0.4 * Math.sign(Math.sin(TAU * 70 * t))) * Math.min(1, (n - t) / 0.25));
  add(y, shape(tone(0.8, (t) => 40 + 90 * Math.exp(-t / 0.05), 'sin'), pluck(0.002, 0.25)), 0, 1.2);
  add(y, shape(hp(white(n, rnd), 2500), (t) => 0.35 * Math.min(1, t / 0.01) * Math.min(1, (n - t) / 0.3)), 0, 1);
  return drive(y, 2.5);
}

// ---- the Lamplighter
function whine(rnd) {
  const L = 2, x = zeros(L);
  // a filament singing: one high pitch with the mains beating on it
  add(x, tone(L, fit(2093, L), 'sin'), 0, 1); add(x, tone(L, fit(4186, L), 'sin', 0.3), 0, 0.22); add(x, tone(L, fit(6279, L), 'sin', 0.6), 0, 0.08);
  add(x, tone(L, fit(2093 + 120, L), 'sin', 0.1), 0, 0.2); add(x, tone(L, fit(2093 - 120, L), 'sin', 0.7), 0, 0.2);
  add(x, loopOf(bp(white(L + 0.2, rnd), 2093, 30), L, 0.2), 0, 1.2);
  return shape(x, (t) => 0.8 + 0.2 * Math.sin(TAU * 120 * t));
}
function wetBreath(rnd) {
  const L = 6.4, n = white(L + 0.4, rnd);
  const x = loopOf(mix(L + 0.4, [[bp(n, 520, 3), 0, 1], [bp(n, 1250, 4), 0, 0.8], [bp(n, 2700, 5), 0, 0.35]]), L, 0.4);
  const gurgle = lp(white(L, rnd), 22);
  // in, a held gape, out with a rattle in the throat; twice a loop
  return shape(x, (t) => { const u = (t % 3.2) / 3.2, i = Math.floor(t * SR) % gurgle.length; const e = u < 0.35 ? Math.sin(Math.PI * u / 0.35) ** 2 * 0.55 : u < 0.45 ? 0.04 : Math.sin(Math.PI * (u - 0.45) / 0.55) ** 1.3; return e * (u > 0.45 ? 0.5 + Math.min(1.5, Math.abs(gurgle[i]) * 14) : 1); });
}
const bareFoot = (rnd) => fade(mix(0.22, [[noiseHit(rnd, 0.2, between(rnd, 320, 480), 0.9, 0.035), 0, 1], [noiseHit(rnd, 0.05, between(rnd, 1800, 2600), 1.2, 0.008), 0.004, 0.5], [noiseHit(rnd, 0.1, 4200, 1.5, 0.02), 0.03, 0.12]]), 0.0005, 0.02);
function neck(rnd) {
  const n = 0.5, x = zeros(n), count = 3 + Math.floor(rnd() * 3);
  for (let i = 0; i < count; i++) add(x, modes(0.06, [[between(rnd, 850, 1500), 1, 0.006], [between(rnd, 2200, 3200), 0.5, 0.003]]), i * between(rnd, 0.05, 0.085), between(rnd, 0.5, 1));
  return x;
}
function lampWake(rnd) {
  const n = 3.6, x = zeros(n);
  // the filament catching: a buzz that climbs into the whine, flickering as it comes
  const f = (t) => 300 + 1800 * Math.pow(Math.min(1, t / 2.2), 2);
  const s = tone(n, f, 'saw');
  add(x, shape(bp(s, (t) => f(t) * 1.5, 2), (t) => Math.min(1, t / 0.3) * (0.5 + 0.5 * Math.sign(Math.sin(TAU * (6 + 10 * t) * t))) * Math.min(1, (n - t) / 0.8)), 0, 1);
  add(x, shape(mix(n, [[bp(white(n, rnd), 600, 3), 0, 1], [bp(white(n, rnd), 1400, 4), 0, 0.7]]), swell(1.4, 0.8)), 1.6, 1.4);   // the first wet breath
  return fade(x, 0.002, 0.3);
}
function lampHunt(rnd, starts) {
  const n = 2.2, x = zeros(n);
  const f = starts ? (t) => 1500 + 1900 * Math.min(1, t / 0.5) : (t) => 2600 * Math.exp(-t / 0.9) + 500;
  add(x, shape(tone(n, f, 'sin'), (t) => Math.min(1, t / 0.02) * Math.exp(-t / (starts ? 0.9 : 0.6))), 0, 1);
  add(x, shape(tone(n, (t) => f(t) * 2.01, 'sin'), (t) => Math.min(1, t / 0.02) * Math.exp(-t / 0.5)), 0, 0.25);
  if (starts) add(x, shape(bp(white(n, rnd), 1100, 2), pluck(0.05, 0.4)), 0.02, 1.2);
  return fade(x, 0.001, 0.2);
}
function lampScream(rnd) {
  const n = 1.8, x = zeros(n);
  const f = (t) => (380 + 620 * Math.min(1, t / 0.2)) * (1 + 0.03 * Math.sin(TAU * 9 * t));
  const v = tone(n, f, 'saw'), wet = white(n, rnd);
  const y = mix(n, [[bp(v, 900, 2), 0, 1], [bp(v, 2300, 3), 0, 0.9], [bp(v, 3400, 4), 0, 0.5], [bp(wet, 2800, 1), 0, 0.5]]);
  shape(y, (t) => Math.min(1, t / 0.015) * (0.55 + 0.45 * Math.abs(Math.sin(TAU * 27 * t))) * Math.min(1, (n - t) / 0.25));
  add(y, shape(tone(n, (t) => 2093 * (1 + 0.5 * Math.min(1, t / 0.3)), 'sin'), (t) => 0.4 * Math.min(1, t / 0.05) * Math.min(1, (n - t) / 0.3)), 0, 1);
  return drive(y, 2.2);
}

// ---- the Listener
const click = (rnd) => fade(mix(0.03, [[modes(0.03, [[between(rnd, 3400, 4600), 1, 0.0022], [between(rnd, 6200, 7400), 0.5, 0.0012], [between(rnd, 1500, 1900), 0.4, 0.003]]), 0, 1], [noiseHit(rnd, 0.004, 5000, 1, 0.0008), 0, 0.5]]), 0.0001, 0.004);
const claw = (rnd) => fade(mix(0.09, [[noiseHit(rnd, 0.012, between(rnd, 5500, 8000), 3, 0.002), 0, 1], [noiseHit(rnd, 0.08, between(rnd, 2600, 3600), 2, 0.02), 0.006, 0.25]]), 0.0002, 0.01);
const ear = (rnd) => fade(mix(0.3, [[shape(bp(white(0.3, rnd), 260, 1), swell(0.22, 0.6)), 0, 1], [shape(bp(white(0.3, rnd), 900, 1.5), swell(0.12, 0.6)), 0.03, 0.3]]), 0.002, 0.03);
function chatter(rnd, n, from, to, at = 0, level = 1, into = null) {      // a run of clicks whose gaps go from `from` to `to` seconds
  const x = into ?? zeros(n); let t = at, i = 0;
  while (t < n - 0.04) { add(x, click(rnd), t, level * between(rnd, 0.6, 1)); const u = Math.min(1, (t - at) / Math.max(0.01, n - at)); t += from + (to - from) * u; if (++i > 200) break; }
  return x;
}
function listenerWake(rnd) {
  const n = 2.6, x = chatter(rnd, n, 0.16, 0.03);
  for (let i = 0; i < 14; i++) add(x, claw(rnd), 0.6 + i * between(rnd, 0.07, 0.14), 0.8);
  add(x, noiseHit(rnd, 0.25, 500, 0.8, 0.07), 0.3, 0.8);            // the lid of the crate
  return x;
}
function screech(rnd, n, f0, f1) {
  const s = tone(n, (t) => (f0 + (f1 - f0) * Math.min(1, t / (n * 0.4))) * (1 + 0.05 * Math.sin(TAU * 38 * t)), 'saw');
  const y = mix(n, [[bp(s, (f0 + f1) / 2, 1.2), 0, 1], [hp(s, f1), 0, 0.5], [bp(white(n, rnd), f1, 1.5), 0, 0.35]]);
  return shape(y, (t) => Math.min(1, t / 0.008) * Math.min(1, (n - t) / (n * 0.3)));
}
function listenerHunt(rnd, starts) {
  const n = 1.8, x = zeros(n);
  if (starts) { add(x, screech(rnd, 0.5, 2200, 4200), 0, 0.9); chatter(rnd, n, 0.05, 0.022, 0.35, 1, x); }
  else chatter(rnd, n, 0.04, 0.3, 0, 0.8, x);
  return x;
}
function listenerScream(rnd) {
  const n = 1.6, x = screech(rnd, n, 2400, 5200);
  chatter(rnd, n, 0.018, 0.012, 0, 0.6, x);
  add(x, shape(tone(0.5, (t) => 60 + 120 * Math.exp(-t / 0.04), 'sin'), pluck(0.002, 0.16)), 0, 1);
  return drive(x, 2.4);
}

const one = (make) => ({ make });
const out = {
  'creature.statue.grind': { loop: true, make: grind },
  'creature.statue.wake': one(statueWake),
  'creature.statue.hunt': one((r) => statueHunt(r, true)),
  'creature.statue.lost': one((r) => statueHunt(r, false)),
  'creature.statue.scream': one(statueScream),
  'creature.lamp.whine': { loop: true, make: whine },
  'creature.lamp.breath': { loop: true, make: wetBreath },
  'creature.lamp.wake': one(lampWake),
  'creature.lamp.hunt': one((r) => lampHunt(r, true)),
  'creature.lamp.lost': one((r) => lampHunt(r, false)),
  'creature.lamp.scream': one(lampScream),
  'creature.listener.wake': one(listenerWake),
  'creature.listener.hunt': one((r) => listenerHunt(r, true)),
  'creature.listener.lost': one((r) => listenerHunt(r, false)),
  'creature.listener.scream': one(listenerScream),
};
// a great low bell: its partials stay under the Lamplighter's music box (300 Hz and up) but for the faintest
[110, 117, 104].forEach((f, i) => { out[`creature.statue.footfall.${i}`] = one((r) => footfall(r, f)); });
for (let i = 0; i < 3; i++) { out[`creature.lamp.foot.${i}`] = one(bareFoot); out[`creature.listener.ear.${i}`] = one(ear); }
for (let i = 0; i < 2; i++) out[`creature.lamp.neck.${i}`] = one(neck);
for (let i = 0; i < 4; i++) { out[`creature.listener.click.${i}`] = one(click); out[`creature.listener.claw.${i}`] = one(claw); }
export default out;
