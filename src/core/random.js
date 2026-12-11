// Seeded random. One generator per named stream, so a new draw in one system never shifts another.
// Nothing that reaches a pixel or a rule may call Math.random, Date.now or performance.now.

export function hash32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  return h >>> 0;
}

// the same generator the Round 15 simulator uses (rngOf)
export function mulberry32(a) {
  a >>>= 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A value in [0,1) for (key, i, j) with no memory, so frame n can be drawn without drawing frame n-1.
export function at(key, i = 0, j = 0) {
  let h = (key ^ Math.imul(i | 0, 0x9E3779B1) ^ Math.imul(j | 0, 0x85EBCA77)) >>> 0;
  h ^= h >>> 16; h = Math.imul(h, 0x7FEB352D); h ^= h >>> 15; h = Math.imul(h, 0x846CA68B); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export class Random {
  constructor(seed) { this.seed = seed >>> 0; this.streams = new Map(); }
  key(name) { return hash32(name + '#' + this.seed); }
  // the running generator for a system: keeps its place between calls
  stream(name) {
    if (!this.streams.has(name)) this.streams.set(name, mulberry32(this.key(name)));
    return this.streams.get(name);
  }
  // a new generator at the start of a stream (for building things that must come out the same every time)
  fresh(name) { return mulberry32(this.key(name)); }
  at(name, i = 0, j = 0) { return at(this.key(name), i, j); }
}
