// Offline: the same core, fed a script of steps, rendered faster than real time into samples. The check
// (tools/sound-check.mjs), the clips for the ear (tools/sound-clips.mjs) and later the film's mix all come through here.
// Eight channels: the mix (0, 1), then the three stems before the master: music (2, 3), effects (4, 5), creatures (6, 7).
import MAP from '../../data/map.json';
import RULES from '../../config/rules.json';
import { makeSound } from './core.js';
import { makeBank } from './bank.js';
import { KEPT } from './kept.js';
import { readWav, writeWav } from './wav.js';
import { makePlaces } from './place.js';
import { N } from './numbers.js';

export const RATE = 48000, STEMS = { mix: 0, music: 2, effects: 4, creatures: 6 };
export { MAP, RULES, N, KEPT, makeBank, readWav, writeWav };
let shared = null;
export const bank = () => (shared ??= makeBank());

// script: { steps: [{ sounds: [...], listener?: { x, z, yaw }, state? }], listener?: the ear for steps that give none,
//           ears?: [{ t, x, z, yaw }] the ear between steps (seconds from the start), tail?: seconds after the last step,
//           beds?: false for no room tone, level?: 0 to 1, fresh?: true to make every cue again,
//           bank?: a bank of the caller's own, used as it is }
// The kept takes (src/audio/kept/) are read into the bank before the first render, as in the game: the film's mix and the
// check hear what the game plays. A bank given by the caller is not touched.
// Returns { rate, seconds, dt, ch: 8 Float32Arrays, facts }.
export const seen = { renders: 0, top: 0 };      // every render so far in this page: how many, and the highest sample of the mix in any of them
export async function render(script) {
  const dt = RULES.dt, steps = script.steps, seconds = steps.length * dt + (script.tail ?? 1);
  const ctx = new OfflineAudioContext({ numberOfChannels: 8, length: Math.ceil(seconds * RATE), sampleRate: RATE });
  const cues = script.bank ?? (script.fresh ? makeBank() : bank());
  if (!script.bank) await cues.load(KEPT);
  const sound = makeSound(ctx, { map: MAP, rules: RULES, stems: true, level: script.level ?? 1, beds: script.beds !== false, bank: cues });
  let ear = script.listener ?? { x: 30, z: 21.5, yaw: 0 };
  const ears = [...(script.ears ?? [])].sort((a, b) => a.t - b.t); let k = 0;
  steps.forEach((s, n) => {
    const when = n * dt;
    if (s.listener) ear = s.listener;
    while (k < ears.length && ears[k].t <= when) { ear = ears[k++]; }
    sound.step(s.sounds ?? [], { n, when, listener: ear, state: s.state });
    while (k < ears.length && ears[k].t < when + dt) { ear = ears[k]; sound.listener(ear, ears[k].t); k++; }
  });
  sound.end(steps.length * dt);
  const buf = await ctx.startRendering();
  const ch = []; for (let i = 0; i < 8; i++) ch.push(buf.getChannelData(i));
  let top = 0; for (const x of [ch[0], ch[1]]) for (let i = 0; i < x.length; i++) { const v = x[i] < 0 ? -x[i] : x[i]; if (v > top) top = v; }
  seen.renders++; if (top > seen.top) seen.top = top;
  return { rate: RATE, seconds, dt, ch, top, facts: sound.facts() };
}

// what the sound takes a map point to be: its room, the room's size and kind of echo
let placesOf = null;
export function places(x, z) { placesOf ??= makePlaces(MAP, N); const r = placesOf.roomAt(x, z); return { room: r.id, echo: r.echo, volume: r.volume, floor: r.floor }; }

// ---- measuring (no ears needed)
const span = (r, t0 = 0, t1 = r.seconds) => [Math.max(0, Math.round(t0 * r.rate)), Math.min(r.ch[0].length, Math.round(t1 * r.rate))];
export const toDb = (v) => (v > 0 ? 20 * Math.log10(v) : -200);
// the average level of a stem between two times; side: 0 left, 1 right, undefined both
export function rms(r, stem = 'mix', t0, t1, side) {
  const [a, b] = span(r, t0, t1), c0 = STEMS[stem]; let s = 0, n = 0;
  for (const c of side == null ? [c0, c0 + 1] : [c0 + side]) { const x = r.ch[c]; for (let i = a; i < b; i++) s += x[i] * x[i]; n += b - a; }
  return n ? Math.sqrt(s / n) : 0;
}
export function peak(r, stem = 'mix', t0, t1) {
  const [a, b] = span(r, t0, t1), c0 = STEMS[stem]; let p = 0;
  for (const c of [c0, c0 + 1]) { const x = r.ch[c]; for (let i = a; i < b; i++) { const v = Math.abs(x[i]); if (v > p) p = v; } }
  return p;
}
// the first moment (s) a stem rises above a level, from t0; -1 if it never does
export function firstOver(r, stem, level, t0 = 0) {
  const [a, b] = span(r, t0), c0 = STEMS[stem], L = r.ch[c0], R = r.ch[c0 + 1];
  for (let i = a; i < b; i++) if (Math.abs(L[i]) > level || Math.abs(R[i]) > level) return i / r.rate;
  return -1;
}
// one render minus another, sample by sample: what an entry adds to a night
export function minus(a, b) {
  const n = Math.min(a.ch[0].length, b.ch[0].length);
  return { rate: a.rate, seconds: n / a.rate, dt: a.dt, ch: a.ch.map((x, i) => { const y = new Float32Array(n), z = b.ch[i]; for (let j = 0; j < n; j++) y[j] = x[j] - z[j]; return y; }) };
}
// both ears of a stem as one strip
export function mono(r, stem = 'mix', t0, t1) {
  const [a, b] = span(r, t0, t1), c0 = STEMS[stem], y = new Float32Array(Math.max(0, b - a));
  for (let i = a; i < b; i++) y[i - a] = (r.ch[c0][i] + r.ch[c0 + 1][i]) / 2;
  return y;
}
// the power spectrum of a strip, averaged over windows of `size` samples: bin k is k * rate / size Hz
export function spectrum(x, size = 8192) {
  const out = new Float64Array(size / 2), re = new Float64Array(size), im = new Float64Array(size); let count = 0;
  for (let at = 0; at + size <= x.length; at += size / 2) {
    for (let i = 0; i < size; i++) { re[i] = x[at + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / size)); im[i] = 0; }
    fft(re, im);
    for (let k = 0; k < size / 2; k++) out[k] += re[k] * re[k] + im[k] * im[k];
    count++;
  }
  if (count) for (let k = 0; k < out.length; k++) out[k] /= count;
  return out;
}
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len;
    for (let i = 0; i < n; i += len) for (let k = 0; k < len / 2; k++) {
      const wr = Math.cos(ang * k), wi = Math.sin(ang * k), a = i + k, b = a + len / 2;
      const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
    }
  }
}
const binOf = (f, size, rate) => Math.round(f * size / rate);
// what a spectrum says: the middle of its weight (Hz), its strongest pitch between two pitches, the power in a band
export function centroid(sp, rate = RATE) { let a = 0, b = 0; for (let k = 1; k < sp.length; k++) { a += k * sp[k]; b += sp[k]; } return b ? (a / b) * rate / (sp.length * 2) : 0; }
export function strongest(sp, f0, f1, rate = RATE) {
  const size = sp.length * 2; let best = binOf(f0, size, rate);
  for (let k = best; k <= Math.min(sp.length - 2, binOf(f1, size, rate)); k++) if (sp[k] > sp[best]) best = k;
  const a = sp[best - 1] ?? 0, b = sp[best], c = sp[best + 1] ?? 0, d = a - 2 * b + c;         // a parabola through the top three bins
  return (best + (d ? 0.5 * (a - c) / d : 0)) * rate / size;
}
export function band(sp, f0, f1, rate = RATE) { const size = sp.length * 2; let s = 0; for (let k = binOf(f0, size, rate); k <= Math.min(sp.length - 1, binOf(f1, size, rate)); k++) s += sp[k]; return s; }
// how many separate hits a strip has: moments its short-time level jumps over `ratio` times the level just before
export function onsets(x, rate = RATE, win = 0.004, ratio = 4, floor = 1e-4) {
  const n = Math.round(win * rate), e = []; for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = 0; j < n; j++) s += x[i + j] * x[i + j]; e.push(Math.sqrt(s / n)); }
  const out = []; let hold = 0;
  for (let i = 2; i < e.length; i++) { const before = Math.max(floor, (e[i - 1] + e[i - 2]) / 2); if (hold > 0) { hold--; continue; } if (e[i] > before * ratio) { out.push(i * win); hold = 2; } }
  return out;
}
// the time (s) a strip takes to fall from -5 dB to -35 dB of its summed energy, doubled: the usual measure of an echo
export function decay(x, rate = RATE) {
  const n = x.length, tail = new Float64Array(n + 1); for (let i = n - 1; i >= 0; i--) tail[i] = tail[i + 1] + x[i] * x[i];
  if (!tail[0]) return 0;
  let a = -1, b = -1; for (let i = 0; i < n; i++) { const d = 10 * Math.log10(tail[i] / tail[0]); if (a < 0 && d <= -5) a = i; if (d <= -35) { b = i; break; } }
  return a >= 0 && b > a ? 2 * (b - a) / rate : 0;
}
// a fingerprint of every sample of a render (SHA-256)
export async function hash(r) {
  const all = new Uint8Array(r.ch.reduce((s, c) => s + c.byteLength, 0)); let at = 0;
  for (const c of r.ch) { all.set(new Uint8Array(c.buffer, c.byteOffset, c.byteLength), at); at += c.byteLength; }
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', all));
  return [...d].map((v) => v.toString(16).padStart(2, '0')).join('');
}
// a stem as a 16-bit WAV file, in base64 (for the clips)
export function wav(r, stem = 'mix', t0, t1) {
  const [a, b] = span(r, t0, t1), c0 = STEMS[stem], n = b - a, bytes = new Uint8Array(44 + n * 4), v = new DataView(bytes.buffer);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, r.rate, true); v.setUint32(28, r.rate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) for (let c = 0; c < 2; c++) v.setInt16(44 + i * 4 + c * 2, Math.round(Math.max(-1, Math.min(1, r.ch[c0 + c][a + i])) * 32767), true);
  let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
