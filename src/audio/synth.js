// Plain-number sound making for the stand-ins: tones, filtered noise, simple hits. No Web Audio here, so the same
// code gives the same samples in a browser and in Node. Nothing reads a clock and all noise comes from a seeded stream
// (src/core/random.js), handed in as `rnd`.

export const SR = 48000;
const TAU = Math.PI * 2;

export const len = (seconds) => Math.max(1, Math.round(seconds * SR));
export const zeros = (seconds) => new Float32Array(len(seconds));
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const db = (d) => Math.pow(10, d / 20);
export const toDb = (v) => (v > 0 ? 20 * Math.log10(v) : -200);

export function white(seconds, rnd) {
  const x = zeros(seconds);
  for (let i = 0; i < x.length; i++) x[i] = rnd() * 2 - 1;
  return x;
}

// brown-ish noise: white through a leaky sum, for rumble and stone
export function brown(seconds, rnd, leak = 0.995) {
  const x = zeros(seconds); let s = 0;
  for (let i = 0; i < x.length; i++) { s = s * leak + (rnd() * 2 - 1) * 0.06; x[i] = s; }
  return x;
}

// A state-variable filter (the stable trapezoid form). `fc` and `q` may be numbers or functions of time (s).
// mode: 'lp', 'hp', 'bp' (unit gain at the centre), 'notch'.
export function svf(x, mode, fc, q = 0.707) {
  const y = new Float32Array(x.length);
  const fF = typeof fc === 'function', qF = typeof q === 'function';
  let g = 0, k = 0, a1 = 0, a2 = 0, a3 = 0, ic1 = 0, ic2 = 0;
  const set = (f, Q) => {
    g = Math.tan(Math.PI * clamp(f, 10, SR * 0.45) / SR); k = 1 / Math.max(Q, 0.05);
    a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2;
  };
  set(fF ? fc(0) : fc, qF ? q(0) : q);
  for (let i = 0; i < x.length; i++) {
    if ((fF || qF) && (i & 31) === 0) { const t = i / SR; set(fF ? fc(t) : fc, qF ? q(t) : q); }
    const v3 = x[i] - ic2, v1 = a1 * ic1 + a2 * v3, v2 = ic2 + a2 * ic1 + a3 * v3;
    ic1 = 2 * v1 - ic1; ic2 = 2 * v2 - ic2;
    y[i] = mode === 'lp' ? v2 : mode === 'bp' ? v1 * k : mode === 'hp' ? x[i] - k * v1 - v2 : x[i] - k * v1;
  }
  return y;
}
export const lp = (x, f, q) => svf(x, 'lp', f, q);
export const hp = (x, f, q) => svf(x, 'hp', f, q);
export const bp = (x, f, q = 2) => svf(x, 'bp', f, q);

// multiply by a function of time (seconds), in place
export function shape(x, fn) { for (let i = 0; i < x.length; i++) x[i] *= fn(i / SR); return x; }
export function gain(x, g) { for (let i = 0; i < x.length; i++) x[i] *= g; return x; }
export const decay = (x, tau) => shape(x, (t) => Math.exp(-t / tau));

// attack then exponential fall: 0 → 1 over `a` seconds, then exp(-(t-a)/tau)
export const pluck = (a, tau) => (t) => (t < a ? t / a : Math.exp(-(t - a) / tau));
// a swell that rises and falls once over `d` seconds
export const swell = (d, p = 1) => (t) => (t < 0 || t > d ? 0 : Math.pow(Math.sin(Math.PI * t / d), p));

// a tone whose pitch may move: `f` a number or a function of time; wave 'sin', 'saw', 'sq', 'tri'
export function tone(seconds, f, wave = 'sin', phase = 0) {
  const x = zeros(seconds), fF = typeof f === 'function'; let ph = phase;
  for (let i = 0; i < x.length; i++) {
    const p = ph - Math.floor(ph);
    x[i] = wave === 'sin' ? Math.sin(TAU * p) : wave === 'saw' ? 2 * p - 1 : wave === 'sq' ? (p < 0.5 ? 1 : -1) : 1 - 4 * Math.abs(p - 0.5);
    ph += (fF ? f(i / SR) : f) / SR;
  }
  return x;
}

// a sum of ringing partials, each [frequency Hz, level, ring time s (to 1/e)] with an optional start phase
export function modes(seconds, list, attack = 0.0005) {
  const x = zeros(seconds), n = x.length, aN = Math.max(1, Math.round(attack * SR));
  for (const [f, a, tau, ph = 0] of list) {
    if (f >= SR / 2) continue;
    const w = TAU * f / SR, c = 2 * Math.cos(w), r = Math.exp(-1 / (tau * SR));
    // a decaying sine by a two-term recurrence
    let y1 = Math.sin(ph - w) / r, y2 = Math.sin(ph - 2 * w) / (r * r);
    for (let i = 0; i < n; i++) { const y = r * c * y1 - r * r * y2; y2 = y1; y1 = y; x[i] += a * y * (i < aN ? i / aN : 1); }
  }
  return x;
}

export function add(dst, src, at = 0, g = 1) {
  const o = Math.round(at * SR);
  for (let i = Math.max(0, -o); i < src.length && i + o < dst.length; i++) dst[i + o] += src[i] * g;
  return dst;
}
// the same, wrapping round the end: for building loops
export function addWrap(dst, src, at = 0, g = 1) {
  const o = Math.round(at * SR), n = dst.length;
  for (let i = 0; i < src.length; i++) dst[((i + o) % n + n) % n] += src[i] * g;
  return dst;
}
// parts: [[samples, at seconds, level], ...]
export function mix(seconds, parts) { const x = zeros(seconds); for (const [s, at = 0, g = 1] of parts) add(x, s, at, g); return x; }

export function peak(x) { let p = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > p) p = a; } return p; }
export function rms(x) { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, x.length)); }
export function fade(x, tin = 0.002, tout = 0.01) {
  const a = Math.min(x.length, Math.round(tin * SR)), b = Math.min(x.length, Math.round(tout * SR));
  for (let i = 0; i < a; i++) x[i] *= i / a;
  for (let i = 0; i < b; i++) x[x.length - 1 - i] *= i / b;
  return x;
}
// soft saturation, for grit
export function drive(x, amount = 2) { const k = 1 / Math.tanh(amount); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * amount) * k; return x; }

// Makes a seamless loop of `seconds` from a longer strip: the strip's extra tail is faded in over the loop's head.
export function loopOf(x, seconds, cross = 0.25) {
  const n = len(seconds), c = Math.min(len(cross), x.length - n, n);
  const y = x.slice(0, n);
  for (let i = 0; i < c; i++) { const t = i / c, a = Math.sin(t * Math.PI / 2), b = Math.cos(t * Math.PI / 2); y[i] = y[i] * a + x[n + i] * b; }
  return y;
}
// a frequency that fits a whole number of turns into a loop of `seconds`, so a steady tone loops with no click
// A loop held to its own average level: the slow swings of its level (measured over `window` seconds, round the loop)
// are pressed toward the average, so that only the share `keep` of each swing, in dB, is left. The channels are pressed
// together, by the same amount. Twice over, since the first pass leaves a little.
export function steady(chs, keep = 0.3, window = 1, passes = 2) {
  const n = chs[0].length, w = Math.min(n, len(window)), half = w >> 1;
  for (let pass = 0; pass < passes; pass++) {
    const sum = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) { let p = 0; for (const c of chs) p += c[i] * c[i]; sum[i + 1] = sum[i] + p; }
    const total = sum[n], mean = total / n;
    if (!(mean > 0)) return chs;
    const g = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let a = i - half, b = a + w, e;                      // the window is centred on i and goes round the loop's end
      if (a < 0) e = sum[b] + total - sum[a + n]; else if (b > n) e = total - sum[a] + sum[b - n]; else e = sum[b] - sum[a];
      g[i] = Math.pow(mean / Math.max(e / w, mean * 1e-6), (1 - keep) / 2);
    }
    for (const c of chs) for (let i = 0; i < n; i++) c[i] *= g[i];
  }
  return chs;
}

export const fit = (f, seconds) => Math.max(1, Math.round(f * seconds)) / seconds;

// short helpers the cue files share
export const noiseHit = (rnd, seconds, f, q, tau, a = 0.001) => shape(bp(white(seconds, rnd), f, q), pluck(a, tau));
export const cents = (c) => Math.pow(2, c / 1200);
export const pick = (rnd, list) => list[Math.floor(rnd() * list.length) % list.length];
export const between = (rnd, a, b) => a + (b - a) * rnd();
