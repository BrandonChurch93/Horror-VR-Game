// The cases of `npm run sound:check`. This file runs in the test browser's page (tools/sound-check.mjs loads it from
// the dev server): it feeds scripted lists of steps, written to the table of src/game/SOUNDS.md, through the real sound
// core into an OfflineAudioContext, and measures the samples a listener would get. Nothing here listens; nothing is
// judged by ear. Each part gives lines { ok, name, detail } and the numbers behind them.
import * as A from '/src/audio/offline.js';

const { MAP, RULES, N } = A, dt = RULES.dt, dB = (v) => +A.toDb(v).toFixed(1);
const HALL = { x: 30, z: 21.5, yaw: 0 };              // the middle of the Great Hall, looking north (-z); east (+x) is to the right
const STORE = { x: 21, z: 5, yaw: 0 };                // the middle of storage: a close room, so a stopped sound is gone quickly
const quietStep = () => [{ what: 'music', near: [] }];
const near = (who, far) => ({ what: 'music', near: [{ who, far, within: RULES.music }] });
const cr = (who, x, z, o = {}) => ({ what: 'creature', who, mode: 'patrol', still: false, x, z, far: Math.hypot(x - (o.ear ?? HALL).x, z - (o.ear ?? HALL).z), ...o, ear: undefined });
const WHO = ['statue', 'lamp', 'listener'], NAME = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };
const job = (code) => { const j = MAP.jobs.find((q) => q.code === code); return { job: code, x: j.x, z: j.y }; };
const thing = (code) => { const t = MAP.noise.find((q) => q.code === code); return { thing: code, kind: t.kind, name: t.name, x: t.x, z: t.y }; };
const line = (ok, name, detail) => ({ ok: !!ok, name, detail });
const worst = (list, key, dir = 1) => list.reduce((a, b) => ((b[key] - a[key]) * dir < 0 ? b : a));

// a script: `n` steps; `base(i)` gives what every step has anyway, `add(i)` what the case adds
function script({ n = 8, base = quietStep, add = () => [], ear = HALL, tail = 1, state, beds, ears }) {
  const steps = [];
  for (let i = 0; i < n; i++) steps.push({ sounds: [...base(i), ...add(i)], state: state ? state(i) : undefined });
  return { steps, listener: ear, tail, beds, ears };
}
const cache = new Map();
async function baseOf(key, s) { if (!cache.has(key)) cache.set(key, await A.render(s)); return cache.get(key); }
// what a case adds to its night: the night with it, minus the same night without it
async function added(c) {
  const withIt = await A.render(script(c));
  const base = await baseOf(c.key ?? JSON.stringify([c.n ?? 8, c.ear ?? HALL, c.tail ?? 1, c.baseKey ?? 'quiet', c.beds ?? true, c.stateKey ?? '']), script({ ...c, add: () => [], state: c.baseState ?? (c.state && c.stateKey ? undefined : c.state) }));
  const d = A.minus(withIt, base); d.facts = withIt.facts; d.full = withIt;
  return d;
}
const stepRms = (r, stem, i, side) => A.rms(r, stem, i * dt, (i + 1) * dt, side);

// ---------------------------------------------------------------------------------------------------------------
// every `what` of the table, and every kind of each: [label, the entries added in one step, options]
function table() {
  const T = [], hall = (dx, dz) => ({ x: HALL.x + dx, z: HALL.z + dz });
  for (const who of WHO) {
    T.push([`music, ${who}`, [near(who, 8)], { noBase: true }]);
    T.push([`sting, ${who}`, [{ what: 'sting', who }]]);
    for (const mode of who === 'lamp' ? ['patrol', 'goto', 'hunt', 'chase', 'open', 'snuff'] : ['patrol', 'goto', 'search', 'hunt', 'chase', 'open']) T.push([`creature, ${who}, ${mode}`, [cr(who, 34, 18, { mode })]]);
    T.push([`wake, ${who}`, [{ what: 'wake', who, ...hall(5, -4) }]]);
    T.push([`hunt starts, ${who}`, [{ what: 'hunt starts', who }], { with: who }]);
    T.push([`hunt ends, ${who}`, [{ what: 'hunt ends', who }], { with: who }]);
    T.push([`scream, ${who}`, [{ what: 'scream', who }]]);
  }
  for (const [room, at] of [['dock', [6, 5]], ['staff', [46, 5]], ['hall', [30, 21.5]], ['office', [23, 37.5]], ['rest', [37, 37.5]]]) for (const pace of ['sneak', 'walk', 'run']) for (const wet of [false, true]) {
    if (room !== 'hall' && (pace !== 'walk' || wet)) continue;         // every pace, dry and wet, in the hall; each other floor at a walk
    T.push([`steps, ${pace}${wet ? ', wet' : ''}, ${MAP.rooms.find((r) => r.id === room).floor}`, [{ what: 'steps', pace, x: at[0], z: at[1], wet }], { ear: { x: at[0], z: at[1], yaw: 0 } }]);
  }
  for (const j of MAP.jobs) {
    const ear = { x: j.x + (j.x < 30 ? 1.5 : -1.5), z: j.y + (j.y < 20 ? 1.5 : -1.5), yaw: 0 }, at = { job: j.code, x: j.x, z: j.y };
    T.push([`fault, ${j.code}`, [{ what: 'fault', ...at }], { ear }]);
    T.push([`fault starts, ${j.code}`, [{ what: 'fault starts', ...at }], { ear }]);
    T.push([`fault fixed, ${j.code}`, [{ what: 'fault fixed', ...at }], { ear }]);
    T.push([`fixing, ${j.code}`, [{ what: 'fixing', loud: ['J4', 'J5'].includes(j.code), ...at }], { ear }]);
  }
  for (const room of MAP.rooms.map((r) => r.id)) {
    const sw = MAP.switches.find((s) => s.room === room), ear = { x: sw.x + (sw.x < 30 ? 2 : -2), z: sw.y + (sw.y < 20 ? -2 : 2), yaw: 0 };
    T.push([`light on, ${room}`, [{ what: 'light on', room }], { ear }]);
    if (room !== 'hall') continue;
    T.push(['light off', [{ what: 'light off', room }], { ear }], ['breaker pops', [{ what: 'breaker pops', room }], { ear }], ['dead switch, breaker', [{ what: 'dead switch', room, why: 'breaker' }], { ear }],
      ['dead switch, resting', [{ what: 'dead switch', room, why: 'resting' }], { ear }], ['light put out', [{ what: 'light put out', room, who: 'lamp' }], { ear }]);
  }
  for (const t of MAP.noise) {
    const ear = { x: t.x + (t.x < 30 ? 2 : -2), z: t.y + (t.y < 20 ? 1.5 : -1.5), yaw: 0 }, at = { thing: t.code, kind: t.kind, name: t.name, x: t.x, z: t.y };
    if (t.kind === 'lure') { T.push([`lure starts, ${t.code}`, [{ what: 'lure starts', ...at, seconds: RULES.hand.lure[t.code] }], { ear }], [`lure, ${t.code}`, [{ what: 'lure', x: t.x, z: t.y }], { ear }]); continue; }
    T.push([`knocked, ${t.code} (${t.kind})`, [{ what: 'knocked', ...at }], { ear }]);
    T.push([`landed, ${t.code} (${t.kind})`, [{ what: 'landed', ...at, ...hall(4, 3) }]]);
  }
  for (const d of MAP.doors.filter((q) => q.kind === 'door' && (q.a === 'corridor' || q.b === 'corridor'))) T.push([`fire door bangs, ${d.code}`, [{ what: 'fire door bangs', door: d.code, x: d.x, z: d.y }], { ear: { x: d.x + 2, z: 11.5, yaw: 0 } }]);
  for (const h of MAP.hides) T.push([`in hiding, ${h.code} (${h.kind}${h.entry === 'noisy' ? ', noisy' : ''})`, [{ what: 'in hiding', spot: h.code, noisy: h.entry === 'noisy' }], { ear: { x: h.x, z: h.y, yaw: 0 } }]);
  T.push(['out of hiding', [{ what: 'out of hiding' }]], ['dawn, the chain drops', [{ what: 'dawn', chain: true }], { ear: { x: 30, z: 33, yaw: Math.PI } }], ['dawn, a fault left', [{ what: 'dawn', chain: false }], { ear: { x: 30, z: 33, yaw: Math.PI } }],
    ['doors unchain', [{ what: 'doors unchain' }], { ear: { x: 30, z: 33, yaw: Math.PI } }]);
  // the six of the kit that the list of sounds names from `night-05` on (R17)
  // (the first of each pair is the entry as src/game/SOUNDS.md gives it; the others are this table's own)
  T.push(['hour', [{ what: 'hour', hour: 1 }]], ['hour chime', [{ what: 'hour chime', hour: 1 }]],
    ['heartbeat, calm', [{ what: 'heartbeat', near: 0, hunted: false, hunter: null, hiding: false }]], ['heartbeat, hunted', [{ what: 'heartbeat', near: 0.3, hunted: true, hunter: 11, hiding: false }]], ['heartbeat, nearest', [{ what: 'heartbeat', near: 1, hunted: true, hunter: 0.5, hiding: true }]], ['heartbeat, by the music', [{ what: 'heartbeat' }]],
    ['breath, fast', [{ what: 'breath', how: 'fast' }]], ['breath, held', [{ what: 'breath', how: 'held' }]], ['breath, calm', [{ what: 'breath', pace: 'calm' }]],
    ['cloth, crouch', [{ what: 'cloth', why: 'crouch' }]], ['cloth, stand', [{ what: 'cloth', why: 'stand' }]], ['cloth, hide', [{ what: 'cloth', why: 'hide' }]], ['cloth, out', [{ what: 'cloth', why: 'out' }]],
    ['cloth, sneak', [{ what: 'cloth', pace: 'sneak' }]], ['cloth, walk', [{ what: 'cloth', pace: 'walk' }]], ['cloth, run', [{ what: 'cloth', pace: 'run' }]],
    ['title', [{ what: 'title' }]], ['catch hit', [{ what: 'catch hit', who: 'statue', after: 0 }]], ['catch', [{ what: 'catch', who: 'statue' }]]);
  return T;
}

// Every `what` makes sound within its step, and none makes any before it: the entry is put in step 3 of a quiet night
// of six steps, and the night without it is taken away, sample by sample.
async function everyWhat() {
  const K = 3, rows = [], bad = [], unknown = new Set(), missing = new Set();
  for (const [label, entries, o = {}] of table()) {
    const base = o.with ? (i) => [...quietStep(), cr(o.with, 34 + i * 0.3, 18)] : quietStep;
    const d = await added({ n: 6, tail: 0.5, ear: o.ear ?? HALL, base, baseKey: o.with ?? 'quiet', add: (i) => (i === K ? entries : []) });
    const before = A.peak(d, 'mix', 0, K * dt), inStep = stepRms(d, 'mix', K), first = A.firstOver(d, 'mix', 1e-5, 0) - K * dt;
    const row = { what: label, before, level: dB(inStep), first: +first.toFixed(4) };
    rows.push(row); for (const u of d.facts.unknown) unknown.add(u); for (const m of d.facts.missing) missing.add(m);
    if (!(before === 0 && inStep > 1e-4 && first >= 0 && first < dt)) bad.push(row);
  }
  const whats = new Set(rows.map((r) => r.what.split(',')[0])), q = worst(rows, 'level', 1), late = worst(rows, 'first', -1);
  // The game's list, in the step a loud job is fixed, can hold one `fixing` more with no job (seen in scripted nights): the work
  // is over and nothing may be played or looked for under that entry. Two nights, with and without it, must be the same samples.
  const J = job('J4'), end = async (more) => {
    const d = await A.render(script({ n: 10, tail: 0.5, ear: HALL, add: (i) => (i >= 2 && i < 6 ? [{ what: 'fault', ...J }, { what: 'fixing', loud: true, ...J }] : i === 6 ? [{ what: 'fault fixed', ...J }, ...more] : []) }));
    return { hash: await A.hash(d), missing: d.facts.missing, unknown: d.facts.unknown, loops: d.facts.loops, tail: dB(A.rms(d, 'mix', 6 * dt, 7 * dt)) };
  };
  const plain = await end([]), odd = await end([{ what: 'fixing', job: null, loud: true }]);
  return {
    rows, noJob: { plain, odd },
    lines: [
      line(!bad.length, 'every `what` of the table makes sound within its own step, and none before it',
        `${rows.length - bad.length} of ${rows.length} entries of ${whats.size} kinds of \`what\`; exactly nothing before the step in each; the quietest is "${q.what}" at ${q.level} dBFS within its step; the latest to start is "${late.what}", ${Math.round(late.first * 1000)} ms into its step` + (bad.length ? `; FAILED: ${bad.map((b) => `${b.what} (before ${b.before}, ${b.level} dBFS, first ${b.first})`).join('; ')}` : '')),
      line(odd.hash === plain.hash && !odd.missing.length && !odd.unknown.length && !odd.loops.some((l) => /null|undefined/.test(l)), 'a `fixing` with no job, as the game\'s list can hold in the step a loud job is fixed, plays nothing and looks for no cue',
        `a loud job worked at for four steps and fixed in the fifth, once with \`{ what: 'fixing', job: null, loud: true }\` beside the \`fault fixed\` and once without: ${odd.hash === plain.hash ? `the same samples (hash ${odd.hash.slice(0, 12)})` : `NOT the same samples (${odd.hash.slice(0, 12)} and ${plain.hash.slice(0, 12)})`}; cues looked for and not found: ${odd.missing.join(', ') || 'none'}; the step of the fix is at ${odd.tail} dBFS`),
      line(!unknown.size && !missing.size, 'no entry is left without a cue', unknown.size || missing.size ? `no handler for: ${[...unknown].join(', ') || 'none'}; no cue named: ${[...missing].join(', ') || 'none'}` : `${rows.length} entries, each found its cue`),
    ],
  };
}

// A looped entry starts with its first step, holds while its steps go on, and stops when a step comes without it.
async function loops() {
  const K0 = 4, K1 = 12, n = 24, rows = [];
  const C = [
    ['music', (i) => [near('lamp', 6)], {}],
    ['creature, statue', (i) => [cr('statue', 16 + i * 0.3, 6, { ear: STORE })], {}],
    ['creature, lamp', (i) => [cr('lamp', 16 + i * 0.35, 6, { ear: STORE })], {}],
    ['creature, listener', (i) => [cr('listener', 16 + i * 0.45, 6, { ear: STORE })], {}],
    ['steps', (i) => [{ what: 'steps', pace: 'walk', x: STORE.x, z: STORE.z, wet: false }], {}],
    ['fixing', (i) => [{ what: 'fixing', loud: true, ...job('J4') }], {}],
    ['fault', (i) => [{ what: 'fault', ...job('J4') }], {}],
    ['lure (the radio)', (i) => [{ what: 'lure', x: thing('N8').x, z: thing('N8').z }], { ear: { x: 32, z: 4, yaw: 0 } }],
  ];
  for (const [label, add, o] of C) {
    const d = await added({ n, tail: 1, ear: o.ear ?? STORE, add: (i) => (i >= K0 && i < K1 ? add(i) : []) });
    const stem = 'mix', before = A.peak(d, stem, 0, K0 * dt), start = stepRms(d, stem, K0), hold = A.rms(d, stem, (K0 + 1) * dt, K1 * dt);
    let least = 1; for (let t = (K0 + 1) * dt; t < K1 * dt - 0.49; t += 0.25) least = Math.min(least, A.rms(d, stem, t, t + 0.5));
    // how long after the first step without it the sound has fallen 60 dB below what it held at (in windows of 50 ms)
    let gone = -1; for (let t = K1 * dt; t < d.seconds - 0.05; t += 0.05) { if (A.rms(d, stem, t, d.seconds) < hold / 1000) { gone = t - K1 * dt; break; } }
    rows.push({ what: label, before, start: dB(start), hold: dB(hold), least: dB(least), gone: +gone.toFixed(2) });
  }
  const bad = rows.filter((r) => !(r.before === 0 && r.start > -70 && r.least > r.hold - 20 && r.gone >= 0 && r.gone <= 1.5));
  const slow = worst(rows, 'gone', -1);
  return { rows, lines: [line(!bad.length, 'a looped entry starts with its first step, holds while its steps last and stops when a step comes without it',
    `${rows.length} loops in a close room, each asked for 8 steps: all sound in the first, none dips more than ${Math.max(...rows.map((r) => r.hold - r.least)).toFixed(1)} dB below its held level in any half second, and each is 60 dB down within ${slow.gone} s of the first step without it (the slowest: ${slow.what}; the music lets go over ${N.music.release} s by design)` + (bad.length ? `; FAILED: ${JSON.stringify(bad)}` : ''))] };
}

// The warning music: silent with an empty `near`, starts at `within`, grows as `far` falls, and each creature has its own.
async function music() {
  const lines = [], data = {};
  const silent = await A.render(script({ n: 12 }));
  lines.push(line(A.peak(silent, 'music') === 0, 'the warning music is silent while `near` is empty', `12 steps with an empty list: the music stem's highest sample is ${A.peak(silent, 'music')}`));
  const starts = [], grows = [], own = [];
  for (const who of WHO) {
    const s = await A.render(script({ n: 12, add: (i) => (i >= 4 ? [near(who, RULES.music)] : []), base: (i) => (i >= 4 ? [] : quietStep()) }));
    starts.push({ who, before: A.peak(s, 'music', 0, 1), first: +(A.firstOver(s, 'music', 1e-5) - 1).toFixed(4), inStep: dB(stepRms(s, 'music', 4)), settled: dB(A.rms(s, 'music', 2, 3)) });
    // each distance held for a whole turn of the music's loop (8 s) after 1.5 s to settle
    const levels = [];
    for (const far of [16, 14, 12, 10, 8, 6, 4, 2, 0]) {
      const r = await A.render(script({ n: 38, tail: 0, base: () => [], add: () => [near(who, far)] }));
      levels.push({ far, level: dB(A.rms(r, 'music', 1.5, 9.5)) });
      if (far === 16 || far === 8 || far === 0) { const sp = A.spectrum(A.mono(r, 'music', 1.5, 9.5)); own.push({ who, far, centre: Math.round(A.centroid(sp)), low: A.band(sp, 20, 300), mid: A.band(sp, 300, 1500), high: A.band(sp, 1500, 12000), hash: (await A.hash(r)).slice(0, 12) }); }
    }
    grows.push({ who, levels, rising: levels.every((l, i) => i === 0 || l.level > levels[i - 1].level) });
  }
  data.starts = starts; data.grows = grows; data.own = own;
  lines.push(line(starts.every((s) => s.before === 0 && s.first >= 0 && s.first < dt && s.inStep > -60), 'it starts in the step a creature comes within `within` (16 m as shipped)',
    starts.map((s) => `${NAME[s.who]}: first sample ${Math.round(s.first * 1000)} ms into the step, ${s.inStep} dBFS within it, ${s.settled} dBFS a second later`).join('; ')));
  lines.push(line(grows.every((g) => g.rising), 'it grows as `far` falls: louder at each 2 m nearer, from 16 m to 0',
    grows.map((g) => `${NAME[g.who]}: ${g.levels[0].level} dBFS at 16 m, ${g.levels[4].level} at 8 m, ${g.levels[8].level} at 0 m`).join('; ')));
  for (const o of own) { const t = o.low + o.mid + o.high; o.low = Math.round(100 * o.low / t); o.mid = Math.round(100 * o.mid / t); o.high = Math.round(100 * o.high / t); }
  const part = { statue: 'low', lamp: 'mid', listener: 'high' }, words = { low: 'below 300 Hz', mid: 'from 300 to 1500 Hz', high: 'above 1500 Hz' };
  lines.push(line(new Set(own.map((o) => o.hash)).size === own.length && own.every((o) => o[part[o.who]] > 50), 'each creature has its own music: three different places in the range of pitch, from the edge of its reach to its feet',
    WHO.map((who) => `${NAME[who]}: ${own.filter((o) => o.who === who).map((o) => `${o[part[who]]}% of its power ${words[part[who]]} at ${o.far} m (weight centred at ${o.centre} Hz)`).join(', ')}`).join('; ')));
  // nearer must read as more at every moment, not only on the average of a loop: (1) no layer swings by itself;
  // (2) while a creature comes nearer its music does not fall from one second to the next, at any speed it or the player has
  const layers = [];
  for (const who of WHO) for (let k = 0; k < N.music.layers.length; k++) {
    const c = A.bank().get(`music.${who}.${k}`), n = c.ch[0].length, q = A.RATE / 4; let lo = 1e9, hi = -1e9;
    for (let s = 0; s < n / q; s++) {                       // every second of the loop, a quarter second apart, round its end
      let e = 0; for (const ch of c.ch) for (let j = 0; j < A.RATE; j++) { const v = ch[(s * q + j) % n]; e += v * v; }
      const d = 10 * Math.log10(e / (A.RATE * c.ch.length) + 1e-20); lo = Math.min(lo, d); hi = Math.max(hi, d);
    }
    layers.push({ name: `music.${who}.${k}`, swing: +(hi - lo).toFixed(2) });
  }
  data.layers = layers;
  const most = worst(layers, 'swing', -1);
  lines.push(line(layers.every((l) => l.swing <= N.music.swing), 'no layer of a warning music swings by itself: each holds its level round its loop',
    `${layers.length} loops of 8 s, the level of every second of each (a quarter second apart, round the loop's end): the most any differs between two of its seconds is ${most.swing} dB (${most.name}); ${N.music.swing} dB is the number; `
    + WHO.map((who) => `${NAME[who]} ${layers.filter((l) => l.name.includes(who)).map((l) => l.swing).join(', ')}`).join('; ')));
  const comes = [];
  for (const who of WHO) {
    const R = RULES[who], ways = [['its patrol', R.patrol], ['its fastest', Math.max(R.chase ?? 0, R.charge ?? 0)], ['the player sneaking up to it', RULES.player.sneak], ['the clip for the ear, 12 s', RULES.music / 12]];
    for (const [how, speed] of ways) {
      const secs = Math.ceil(RULES.music / speed) + 2, far = (i) => Math.max(0, RULES.music - speed * i * dt);      // and 2 s at its feet
      const r = await A.render(script({ n: secs * 4, tail: 0, base: () => [], add: (i) => [near(who, far(i))] }));
      const lv = []; for (let t = 0; t + 1 <= secs + 1e-9; t += 0.25) lv.push(A.toDb(A.rms(r, 'music', t, t + 1)));
      let dip = 0, at = 0; for (let j = 4; j < lv.length; j++) if (lv[j - 4] - lv[j] > dip) { dip = lv[j - 4] - lv[j]; at = (j - 4) / 4; }
      comes.push({ who, how, speed: +speed.toFixed(2), secs, dip: +dip.toFixed(2), at, from: +lv[0].toFixed(1), to: +lv.at(-1).toFixed(1), each: lv.filter((_, j) => j % 4 === 0).map((v) => +v.toFixed(1)) });
    }
  }
  data.comes = comes;
  const dipped = worst(comes, 'dip', -1);
  lines.push(line(comes.every((c) => c.dip <= N.music.dip && c.to > c.from + 6), 'second by second, a creature\'s music never falls while the creature comes nearer',
    `each music from 16 m to 0 m and 2 s at the feet, at four speeds; every second against the second after it, a quarter second apart: the most any falls is ${dipped.dip} dB (${NAME[dipped.who]}, ${dipped.how}, ${dipped.at} s in); ${N.music.dip} dB is the number; `
    + WHO.map((who) => `${NAME[who]}: ${comes.filter((c) => c.who === who).map((c) => `${c.how} (${c.speed} m a second) ${c.from} to ${c.to} dBFS, falls at most ${c.dip} dB`).join(', ')}`).join('; ')
    + `; the Listener's in the clip, each second: ${comes.find((c) => c.who === 'listener' && c.how.startsWith('the clip')).each.join(' ')}`));
  const one = await A.render(script({ n: 38, tail: 0, base: () => [], add: () => [near('statue', 6)] })), two = await A.render(script({ n: 38, tail: 0, base: () => [], add: () => [{ what: 'music', near: [{ who: 'statue', far: 6, within: RULES.music }, { who: 'listener', far: 6, within: RULES.music }] }] }));
  const sp1 = A.spectrum(A.mono(one, 'music', 1.5, 9.5)), sp2 = A.spectrum(A.mono(two, 'music', 1.5, 9.5));
  data.two = { low: [A.band(sp1, 20, 300), A.band(sp2, 20, 300)], high: [A.band(sp1, 1500, 12000), A.band(sp2, 1500, 12000)] };
  lines.push(line(data.two.high[1] > data.two.high[0] * 10 && Math.abs(10 * Math.log10(data.two.low[1] / data.two.low[0])) < 1, 'two creatures near are two musics at once',
    `the Statue alone and then with the Listener, both at 6 m: the power above 1500 Hz rises ${(10 * Math.log10(data.two.high[1] / data.two.high[0])).toFixed(1)} dB, the power below 300 Hz changes ${(10 * Math.log10(data.two.low[1] / data.two.low[0])).toFixed(2)} dB`));
  return { ...data, lines };
}

// A thing on the left is louder in the left ear, and the same on the right; turn round and they swap.
async function sides() {
  const rows = [];
  const C = [
    ['the Statue', (x, z) => [cr('statue', x, z)], true], ['the Lamplighter', (x, z) => [cr('lamp', x, z)], true], ['the Listener', (x, z) => [cr('listener', x, z, { mode: 'hunt' })], true],
    ['a fault (J3)', (x, z) => [{ what: 'fault', job: 'J3', x, z }], true], ['a shatter (N3)', (x, z) => [{ what: 'knocked', thing: 'N3', kind: 'shatter', x, z }], false],
    ['a wake', (x, z) => [{ what: 'wake', who: 'listener', x, z }], false], ['a fire door', (x, z) => [{ what: 'fire door bangs', door: 'D11', x, z }], false], ['the radio', (x, z) => [{ what: 'lure', x, z }], true],
  ];
  for (const [label, at, held] of C) for (const [side, dx, yaw] of [['left', -6, 0], ['right', 6, 0], ['left', 6, Math.PI], ['right', -6, Math.PI], ['ahead', 0, 0]]) {
    const ear = { ...HALL, yaw }, d = await added({ n: 8, tail: 1, ear, add: (i) => (held ? i >= 2 : i === 2) ? at(HALL.x + dx + (held ? i * 0.05 : 0), HALL.z + (dx ? 0 : -6)) : [] });
    const L = A.rms(d, 'mix', 0.5, 3, 0), R = A.rms(d, 'mix', 0.5, 3, 1);
    rows.push({ what: label, side, turned: yaw !== 0, by: +(dB(L) - dB(R)).toFixed(1) });
  }
  const off = rows.filter((r) => r.side !== 'ahead'), bad = off.filter((r) => !(r.side === 'left' ? r.by > 3 : r.by < -3)), mid = rows.filter((r) => r.side === 'ahead'), badMid = mid.filter((r) => Math.abs(r.by) >= 3);
  const least = Math.min(...off.map((r) => Math.abs(r.by))), most = Math.max(...off.map((r) => Math.abs(r.by)));
  return { rows, lines: [
    line(!bad.length, 'a thing on the left is louder in the left ear, a thing on the right in the right; turned round, they swap',
      `${C.length} kinds of placed sound 6 m to each side in the Great Hall, facing north and then south: the near ear is louder by ${least} to ${most} dB in all ${off.length} cases` + (bad.length ? `; FAILED: ${JSON.stringify(bad)}` : '')),
    line(!badMid.length, 'a thing straight ahead is in the middle', `the same ${C.length} kinds 6 m ahead: the two ears differ by at most ${Math.max(...mid.map((r) => Math.abs(r.by)))} dB, less than the 3 dB asked of a side (the room's echo is not the same in both ears, least of all for a steady tone)` + (badMid.length ? `; FAILED: ${JSON.stringify(badMid)}` : '')),
  ] };
}

// a busy night and a pile-up of everything at once
const busy = (n, pile) => script({ n, tail: 2, ear: HALL, base: () => [], add: (i) => {
  const s = [{ what: 'music', near: pile ? WHO.map((who) => ({ who, far: 1, within: RULES.music })) : [{ who: 'listener', far: 6, within: RULES.music }, { who: 'statue', far: 12, within: RULES.music }] }];
  s.push(cr('listener', 36 - i * 0.2, 20, { mode: 'chase' }), cr('statue', 22 + i * 0.1, 26), cr('lamp', 30, 12 + i * 0.1, { mode: 'hunt' }));
  s.push({ what: 'steps', pace: 'run', x: HALL.x, z: HALL.z, wet: pile });
  for (const j of MAP.jobs) if (pile || ['J3', 'J8', 'J9'].includes(j.code)) s.push({ what: 'fault', job: j.code, x: pile ? HALL.x + 1 : j.x, z: pile ? HALL.z + 1 : j.y });
  if (i === 2) s.push({ what: 'sting', who: 'listener' }, { what: 'hunt starts', who: 'listener' });
  if (i === 4 || (pile && i % 4 === 0)) s.push({ what: 'knocked', ...thing('N3'), x: HALL.x + 2, z: HALL.z });
  if (i === 6) s.push({ what: 'light on', room: 'hall' }, { what: 'fire door bangs', door: 'D11', x: 30, z: 13 });
  if (pile && i % 4 === 2) s.push({ what: 'landed', ...thing('N21'), x: HALL.x - 1, z: HALL.z }, { what: 'sting', who: WHO[(i >> 2) % 3] }, { what: 'knocked', ...thing('N2'), x: HALL.x, z: HALL.z + 1 });
  if (pile) s.push({ what: 'fixing', loud: true, job: 'J4', x: HALL.x, z: HALL.z + 0.5 }, { what: 'lure', x: HALL.x + 1, z: HALL.z });
  if (i === n - 1) s.push({ what: 'scream', who: 'listener' });
  return s;
} });
const rawPeak = (r) => { let p = 0; for (let c = 0; c < 2; c++) { const a = r.ch[2 + c], b = r.ch[4 + c], d = r.ch[6 + c]; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i] + b[i] + d[i]); if (v > p) p = v; } } return p * N.master.level; };

async function clips() {
  const a = await A.render(busy(24, false)), b = await A.render(busy(24, true));
  const pa = A.peak(a), ra = rawPeak(a), pb = A.peak(b), rb = rawPeak(b);
  return { busy: { peak: pa, raw: ra, facts: a.facts }, pile: { peak: pb, raw: rb, facts: b.facts }, lines: [
    line(pa < N.master.knee && ra < N.master.knee && !a.facts.dropped, 'nothing clips in a busy night', `two musics, three creatures in the room, running, three faults, a sting, a shatter at 2 m, a switch, a fire door and a scream: the highest sample is ${pa.toFixed(3)} of 1 (${dB(pa)} dBFS), under the ${N.master.knee} where the master starts to bend; the sum before the master ${ra.toFixed(3)}`),
    line(pb <= N.master.top + 1e-6 && rb > N.master.knee, 'a pile-up of everything at the feet bends and stays 1 dB under full scale', `three musics at 1 m, twelve faults, a shatter every second and the rest, all within 2 m: the sum would reach ${rb.toFixed(2)}; what comes out peaks at ${pb.toFixed(3)} of 1 (${dB(pb)} dBFS; the master bends towards ${N.master.top} and never reaches it); ${b.facts.dropped} one-shots were dropped at the limit of ${N.voices}`),
  ] };
}

// The same steps give the same samples.
async function same(fresh) {
  const s = () => busy(20, false), h1 = await A.hash(await A.render(s())), h2 = await A.hash(await A.render(s())), h3 = await A.hash(await A.render({ ...s(), fresh: true }));
  const pile = await A.hash(await A.render(busy(12, true))), pile2 = await A.hash(await A.render(busy(12, true)));
  return { hash: h1, again: h2, remade: h3, pile, pile2, lines: fresh ? [] : [
    line(h1 === h2 && pile === pile2, 'the same steps give the same samples twice', `a busy night of 20 steps, 7 s, eight channels (the mix and the three stems): SHA-256 ${h1.slice(0, 16)} both times; the pile-up: ${pile.slice(0, 16)} both times`),
    line(h1 === h3, 'and again with every stand-in made anew', `${h3.slice(0, 16)}`),
  ] };
}


// The three creatures' characters (kit/11-SOUND.md): what the silence of each means.
async function creatures() {
  const lines = [], data = {};
  // the Statue walks for 2 s, then a light is on it (`still`) for 2 s, then it walks again
  {
    const walk = (i, still) => [cr('statue', 34 - i * 0.3, 18, { still })];
    const lit = await A.render(script({ n: 24, tail: 1, beds: false, base: () => [], add: (i) => walk(i, i >= 8 && i < 16) })), dark = await A.render(script({ n: 24, tail: 1, beds: false, base: () => [], add: (i) => walk(i, false) }));
    const ring = A.rms(lit, 'creatures', 1.75, 2), after = A.rms(lit, 'creatures', 2.05, 2.25), rest = A.peak(lit, 'creatures', 2.1, 4), goes = A.rms(dark, 'creatures', 2.05, 2.25), back = stepRms(lit, 'creatures', 16);
    let dead = -1; for (let t = 2; t < 2.2; t += 0.001) if (A.peak(lit, 'creatures', t, 4) < ring / 1000) { dead = t - 2; break; }
    data.statue = { ring: dB(ring), after: dB(after), rest, goes: dB(goes), back: dB(back), dead };
    lines.push(line(dead >= 0 && dead <= 0.05 && goes > ring / 10 && back > ring / 100, 'the Statue\'s ring is cut dead while `still` is true, and comes back when it is not',
      `walking at 5 m its footfalls and ring hold ${dB(ring)} dBFS; from the step \`still\` turns true the creatures stem is 60 dB below that within ${Math.round(dead * 1000)} ms and stays there for the 2 s it lasts (highest sample ${rest.toExponential(1)}); without \`still\` the same quarter second holds ${dB(goes)} dBFS; the step it moves again gives ${dB(back)} dBFS`));
  }
  // the Lamplighter comes down the service corridor from 30 m to 2 m: the pitch and the level of its whine
  {
    const rows = [], ear = { x: 58, z: 11.5, yaw: Math.PI / 2 }, tone = (r, f) => A.band(A.spectrum(A.mono(r, 'creatures', 1, 4), 16384), f - 9, f + 9);
    const at = (far, mode) => A.render(script({ n: 16, tail: 0, beds: false, base: () => [], add: () => [cr('lamp', ear.x - far, ear.z, { mode, far })], ear }));
    for (const far of [30, 23, 16, 9, 2]) {
      const r = await at(far, 'hunt'), pitch = A.strongest(A.spectrum(A.mono(r, 'creatures', 1, 4), 16384), 1000, 4000);
      rows.push({ far, pitch: Math.round(pitch), level: dB(Math.sqrt(tone(r, pitch))) });
    }
    const drop = 10 * Math.log10(tone(await at(9, 'hunt'), rows[3].pitch) / tone(await at(9, 'search'), rows[3].pitch));
    data.lamp = { rows, drop };
    for (const r of rows.slice().reverse()) r.level = +(r.level - rows[0].level).toFixed(1);
    lines.push(line(rows.every((r, i) => i === 0 || (r.pitch > rows[i - 1].pitch && r.level > rows[i - 1].level - 3)) && rows[4].level > 12 && drop > 20, 'the Lamplighter\'s whine rises as it nears, and there is none once it has lost the light',
      `hunting down the corridor: ${rows.map((r) => `${r.pitch} Hz at ${r.far} m`).join(', ')}; its level at that pitch, against 30 m: ${rows.slice(1).map((r) => `+${r.level} dB at ${r.far} m`).join(', ')} (a single pitch in a corridor's echo does not grow evenly); in \`search\` at 9 m the power at the whine's pitch is ${drop.toFixed(0)} dB below what it is in \`hunt\` (its breath and feet go on)`));
  }
  // the Listener: clicks a second by mode (creeping, so that its claws are few; in a close room, so that echoes are
  // not counted), and none once it stands still
  {
    const rows = [], creep = (i) => ({ x: STORE.x + 2 + i * 0.012, z: STORE.z });
    for (const mode of ['patrol', 'goto', 'search', 'hunt', 'chase']) {
      const r = await A.render(script({ n: 20, tail: 0.5, beds: false, ear: STORE, base: () => [], add: (i) => [cr('listener', creep(i).x, STORE.z, { mode })] }));
      rows.push({ mode, clicks: A.onsets(A.mono(r, 'creatures', 0, 5)).length / 5, asked: N.listener.clicks[mode] });
    }
    const walk = (i) => STORE.x + 2 + Math.min(i, 8) * 0.4;
    const r = await A.render(script({ n: 28, tail: 0, beds: false, ear: STORE, base: () => [], add: (i) => [cr('listener', walk(i), STORE.z, { mode: 'search' })] }));
    const again = await A.render(script({ n: 28, tail: 0, beds: false, ear: STORE, base: () => [], add: (i) => [cr('listener', walk(i) + Math.max(0, i - 20) * 0.4, STORE.z, { mode: 'search' })] }));
    const stopped = (8 + N.listener.stillSteps) * dt, moving = A.rms(r, 'creatures', 1, 2), held = A.peak(r, 'creatures', stopped + 1.5, 7);
    data.listener = { rows, moving: dB(moving), held, back: dB(stepRms(again, 'creatures', 21)) };
    const p = rows.find((q) => q.mode === 'patrol').clicks;
    lines.push(line(rows.every((q) => q.mode === 'patrol' || q.clicks > p * 1.5) && rows.every((q) => Math.abs(q.clicks - q.asked) <= q.asked * 0.15) && held < moving / 1000 && data.listener.back > -60, 'the Listener\'s clicks speed up in the hunting modes, and stop when it stands to listen',
      `separate hits counted in the creatures stem over 5 s: ${rows.map((q) => `${q.mode} ${q.clicks} a second (${q.asked} asked)`).join(', ')}; moving it holds ${dB(moving)} dBFS; from 1.5 s after it has not moved for ${N.listener.stillSteps} steps (its ears settle first) the stem's highest sample is ${held ? dB(held) + ' dBFS' : '0'}; the step it moves again gives ${data.listener.back} dBFS`));
  }
  return { ...data, lines };
}

// Placing: nearer is louder; a wall or a doorway between muffles; shut fire doors muffle more.
async function placing() {
  const lines = [], data = {};
  const alarm = (x, z) => [{ what: 'fault', job: 'J3', x, z }], ear = { x: 18.5, z: 21.5, yaw: -Math.PI / 2 };      // at the west end of the hall, looking east down its length
  const level = async (c) => { const d = await added({ n: 16, tail: 0, ...c }); const sp = A.spectrum(A.mono(d, 'mix', 1, 4)); return { level: dB(A.rms(d, 'mix', 1, 4)), centre: Math.round(A.centroid(sp)) }; };
  const rows = [];
  for (const far of [1, 2, 4, 8, 16, 24]) rows.push({ far, ...(await level({ ear, add: () => alarm(ear.x + far, ear.z) })) });
  data.distance = rows;
  lines.push(line(rows.every((r, i) => i === 0 || r.level < rows[i - 1].level), 'nearer is louder', `the climate alarm along the Great Hall: ${rows.map((r) => `${r.level} dBFS at ${r.far} m`).join(', ')}`));
  // the same straight distance: across the open hall; and from the workshop, with two doorways and a corridor between
  const here = { x: 30, z: 15, yaw: 0 }, there = { x: 36, z: 8 }, far = Math.hypot(there.x - here.x, there.z - here.z);
  const open = await level({ ear: here, add: () => alarm(here.x + far, here.z) }), wall = await level({ ear: here, add: () => alarm(there.x, there.z) });
  const shut = await level({ ear: here, add: () => alarm(there.x, there.z), state: () => ({ effects: { fireDoors: true } }) });
  data.wall = { far, open, wall, shut };
  lines.push(line(wall.level < open.level - 6 && wall.centre < open.centre * 0.8 && shut.level < wall.level - 3, 'a wall between muffles: quieter and duller, by the way a sound must go round',
    `the alarm ${far.toFixed(1)} m off in the open hall: ${open.level} dBFS, weight centred at ${open.centre} Hz; the same distance off in the workshop, through two doorways: ${wall.level} dBFS, ${wall.centre} Hz; with the fire doors shut (\`effects.fireDoors\`): ${shut.level} dBFS, ${shut.centre} Hz`));
  // an ordinary door, shut by the state (R18: `doors.shut`, a list of door codes). D3 is the workshop's door, D11 the hall's; D5 is not on the way
  const doorsShut = (list) => level({ ear: here, add: () => alarm(there.x, there.z), state: () => ({ doors: { shut: list } }) });
  const one = await doorsShut(['D3']), two = await doorsShut(['D3', 'D11']), other = await doorsShut(['D5']), plain = await level({ ear: here, add: () => alarm(there.x, there.z), state: () => ({ doors: ['D3'] }) });
  // the real state (from `night-05` on): `doors.shut` lists the eight corridor fire doors while fault J10 lasts, beside `effects.fireDoors`
  const eight = MAP.doors.filter((q) => q.a === 'corridor' || q.b === 'corridor').map((q) => q.code);
  const named = await doorsShut(eight), both = await level({ ear: here, add: () => alarm(there.x, there.z), state: () => ({ effects: { fireDoors: true }, doors: { shut: eight } }) });
  data.doors = { wall, one, two, other, plain, eight, named, both, fire: shut };
  lines.push(line(one.level < wall.level - 3 && one.centre < wall.centre && two.level < one.level - 3 && other.level === wall.level && plain.level === one.level && eight.length === 8 && named.level === shut.level && both.level === shut.level && named.centre === shut.centre && both.centre === shut.centre, 'a door the state says is shut muffles what is behind it, and the fire doors are not muffled twice',
    `the same alarm in the workshop, both doors on the way open: ${wall.level} dBFS, ${wall.centre} Hz; with \`doors.shut\` naming the workshop's door: ${one.level} dBFS, ${one.centre} Hz; both doors: ${two.level} dBFS, ${two.centre} Hz; a door that is not on the way: ${other.level} dBFS (no change). As the game's state gives it while the fire panel faults (J10): the eight corridor doors ${eight.join(', ')} named in \`doors.shut\`: ${named.level} dBFS, ${named.centre} Hz; \`effects.fireDoors\` alone: ${shut.level} dBFS, ${shut.centre} Hz; both, as the state has them: ${both.level} dBFS, ${both.centre} Hz`));
  // behind is duller than ahead
  const front = await level({ ear: HALL, add: () => [{ what: 'fault', job: 'J4', x: HALL.x, z: HALL.z - 5 }] }), behind = await level({ ear: HALL, add: () => [{ what: 'fault', job: 'J4', x: HALL.x, z: HALL.z + 5 }] });
  data.behind = { front, behind };
  lines.push(line(behind.centre < front.centre, 'a thing behind is duller than the same thing ahead', `the burst pipe 5 m ahead: weight centred at ${front.centre} Hz; 5 m behind: ${behind.centre} Hz`));
  // the ear moves between steps: a thing that stays put crosses from one ear to the other as the head turns
  const ears = []; for (let t = 0; t < 4; t += 1 / 60) ears.push({ t, ...HALL, yaw: -Math.PI / 2 + Math.PI * t / 4 });
  const turn = await added({ n: 16, tail: 0, key: 'turn', ears, ear: { ...HALL, yaw: -Math.PI / 2 }, add: () => [{ what: 'fault', job: 'J4', x: HALL.x, z: HALL.z - 6 }] });
  const by = []; for (let t = 0.25; t < 4; t += 0.5) by.push(+(dB(A.rms(turn, 'mix', t, t + 0.5, 0)) - dB(A.rms(turn, 'mix', t, t + 0.5, 1))).toFixed(1));
  data.turn = by;
  lines.push(line(by[0] > 3 && by[by.length - 1] < -3 && by.every((v, i) => i === 0 || v < by[i - 1] + 0.5), 'the ear is followed between steps (60 times a second)', `the head turns from east through north to west in 4 s with the burst pipe 6 m north: the left ear leads by ${by.join(', ')} dB in each half second`));
  // the ear is moved by the steps themselves: nothing between them (no picture, no timer), as on a page whose time all
  // goes into drawing. The same turn, given by the sixteen steps alone
  const pipe = { what: 'fault', job: 'J4', x: HALL.x, z: HALL.z - 6 };
  const stepped = await A.render({ beds: false, tail: 0, steps: Array.from({ length: 16 }, (_, i) => ({ sounds: [pipe], listener: { ...HALL, yaw: -Math.PI / 2 + Math.PI * i / 15 } })) });
  const still = await A.render({ beds: false, tail: 0, steps: Array.from({ length: 16 }, () => ({ sounds: [pipe], listener: { ...HALL, yaw: -Math.PI / 2 } })) });
  const lead = (r) => { const v = []; for (let t = 0.25; t < 4; t += 0.5) v.push(+(dB(A.rms(r, 'mix', t, t + 0.5, 0)) - dB(A.rms(r, 'mix', t, t + 0.5, 1))).toFixed(1)); return v; };
  const bySteps = lead(stepped), byNone = lead(still);
  data.turnBySteps = { bySteps, byNone };
  lines.push(line(bySteps[0] > 3 && bySteps[bySteps.length - 1] < -3 && bySteps.every((v, i) => i === 0 || v < bySteps[i - 1] + 0.5) && byNone.every((v) => v > 3), 'the ear is moved by each step of the game, with nothing between the steps',
    `the same turn given by the steps alone, 4 a second: the left ear leads by ${bySteps.join(', ')} dB in each half second; with the head held east: ${byNone.join(', ')}`));
  return { ...data, lines };
}

// The echo by room size: long in the Great Hall, a slap in the corridor, close in the back rooms.
async function echo() {
  const rows = [];
  for (const [room, ear] of [['hall', { x: 30, z: 21.5 }], ['armour', { x: 8, z: 21 }], ['lobby', { x: 30, z: 32.5 }], ['corridor', { x: 30, z: 11.5 }], ['storage', { x: 21, z: 5 }], ['rest', { x: 37, z: 37.5 }]]) {
    const d = await added({ n: 26, tail: 0, ear: { ...ear, yaw: -Math.PI / 2 }, add: (i) => (i === 2 ? [{ what: 'knocked', ...thing('N9'), x: ear.x + 3, z: ear.z }] : []) });
    const x = A.mono(d, 'mix', 0.5, 6.5), e = A.places(ear.x, ear.z);
    // the level of what is left after the chair itself has finished (1.15 s), against the level while it sounds
    rows.push({ room, kind: e.echo, seconds: +A.decay(x).toFixed(2), tail: +(dB(A.rms(d, 'mix', 1.9, 2.4)) - dB(A.rms(d, 'mix', 0.5, 1))).toFixed(1), cubicMetres: Math.round(e.volume) });
  }
  const by = Object.fromEntries(rows.map((r) => [r.room, r]));
  const ok = by.hall.seconds > by.armour.seconds && by.armour.seconds > by.corridor.seconds && by.corridor.seconds > by.storage.seconds && by.hall.kind === 'long' && by.corridor.kind === 'slap' && by.storage.kind === 'close' && by.rest.kind === 'close';
  return { rows, lines: [line(ok, 'the echo goes by room size: long in the Great Hall, a slap in the corridor, close in the back rooms',
    `a chair knocked over 3 m away; seconds for what follows to fall 60 dB (measured over the fall from -5 to -35 dB): ${rows.map((r) => `${r.room} (${r.cubicMetres} m3, ${r.kind}) ${r.seconds} s`).join(', ')}`)] };
}

// The warning music is never covered: against each standing sound at the feet, in the band the music itself lives in.
async function covered() {
  const rows = [], BAND = { statue: [30, 300], lamp: [300, 1500], listener: [1500, 8000] }, at = { x: HALL.x + 1.5, z: HALL.z };
  const others = [
    ...MAP.jobs.map((j) => [`fault ${j.code}`, () => [{ what: 'fault', job: j.code, ...at }]]),
    ['fixing a loud fault', () => [{ what: 'fixing', loud: true, job: 'J4', ...at }]], ['the radio', () => [{ what: 'lure', ...at }]],
    ['running in water', () => [{ what: 'steps', pace: 'run', x: HALL.x, z: HALL.z, wet: true }]],
    ['the heart at its hardest, hard breath and cloth at a run', () => [{ what: 'heartbeat', fear: 1 }, { what: 'breath', pace: 'hard' }, { what: 'cloth', pace: 'run' }]],
    ['all twelve faults where they are, lights on, the mist, running in water', () => [...MAP.jobs.map((j) => ({ what: 'fault', ...job(j.code) })), { what: 'steps', pace: 'run', x: HALL.x, z: HALL.z, wet: true }], { lit: ['hall'], effects: { haze: true, water: ['hall'] } }],
  ];
  const ratio = (a, b) => +(10 * Math.log10(a / b)).toFixed(1);
  const inBand = (r, stem, who, t0 = 1.5, t1 = 9.5) => A.band(A.spectrum(A.mono(r, stem, t0, t1)), ...BAND[who]);
  // a creature walking a ring round the ear, `radius` m off
  const ring = (who, radius, far, mode = 'hunt') => (i) => { const a = -Math.PI / 2 + (i - 20) * 0.35 / radius; return cr(who, HALL.x + Math.cos(a) * radius, HALL.z + Math.sin(a) * radius, { mode, far }); };
  // 1. every standing sound of the effects, 1.5 m from the feet, against each music at the edge of its reach and at 8 m;
  //    the creature itself walks a ring at half its music's distance (the hall is 17 m deep; `far` is a walking distance)
  for (const who of WHO) for (const far of [RULES.music, 8]) for (const [label, add, state] of others) {
    const own = ring(who, far / 2, far);
    const r = await A.render(script({ n: 40, tail: 0, base: () => [], add: (i) => [near(who, far), own(i), ...add()], state: state ? () => state : undefined }));
    const m = inBand(r, 'music', who);
    rows.push({ who, far, against: label, over: ratio(m, inBand(r, 'effects', who)), overOwn: ratio(m, inBand(r, 'creatures', who)) });
  }
  // 2. another creature hunting 3 m from the ear, against each music at its edge
  const cross = [];
  for (const who of WHO) for (const other of WHO) {
    if (other === who) continue;
    const walk = ring(other, 3, 3);
    const r = await A.render(script({ n: 40, tail: 0, base: () => [], add: (i) => [near(who, RULES.music), walk(i)] }));
    // a creature's own sound is not spread like a fault's: a whine is one pitch. So here the music is also looked at a
    // third of an octave at a time (about the width within which one sound hides another): the share of its power
    // that lies where it stands 3 dB or more above the creature
    const sm = A.spectrum(A.mono(r, 'music', 1.5, 9.5)), sc = A.spectrum(A.mono(r, 'creatures', 1.5, 9.5)), [f0, f1] = BAND[who]; let all = 0, clear = 0;
    for (let k = -18; k <= 10; k++) { const fc = 1000 * Math.pow(2, k / 3), a = Math.max(f0, fc * Math.pow(2, -1 / 6)), b = Math.min(f1, fc * Math.pow(2, 1 / 6)); if (b <= a) continue; const m = A.band(sm, a, b); all += m; if (m >= 2 * A.band(sc, a, b)) clear += m; }
    cross.push({ who, far: RULES.music, against: `${NAME[other]} hunting 3 m off`, over: ratio(inBand(r, 'music', who), inBand(r, 'creatures', who)), clear: Math.round(100 * clear / all) });
  }
  // 3. a shatter 3 m off: for how long is the music under it, in its own band (43 ms at a time)
  const hits = [];
  for (const who of WHO) {
    const r = await A.render(script({ n: 24, tail: 0, base: () => [], add: (i) => [near(who, RULES.music), ...(i === 8 ? [{ what: 'knocked', ...thing('N3'), x: HALL.x + 3, z: HALL.z }] : [])] }));
    let under = 0; const w = 2048 / r.rate;
    for (let t = 2; t + w <= 6; t += w) { const sm = A.spectrum(A.mono(r, 'music', t, t + w), 2048), se = A.spectrum(A.mono(r, 'effects', t, t + w), 2048); if (A.band(se, ...BAND[who]) > A.band(sm, ...BAND[who])) under += w; }
    hits.push({ who, seconds: +under.toFixed(2) });
  }
  const edge = rows.filter((r) => r.far === RULES.music), mid = rows.filter((r) => r.far === 8), w = worst(edge, 'over', 1), w8 = worst(mid, 'over', 1), wc = worst(cross, 'clear', 1), own = WHO.map((who) => `${NAME[who]} ${edge.find((r) => r.who === who).overOwn} dB`);
  const bad = [...rows.filter((r) => r.over < 3), ...cross.filter((r) => r.clear < 50)];
  return { rows, cross, hits, lines: [line(!bad.length, 'the warning music is never covered by a standing sound',
    `in its own part of the range of pitch, each music against ${others.length} standing sounds 1.5 m from the feet (each fault, a loud fix, the radio, running in water, and all of them at once): at least ${w.over} dB above them at the edge of its reach (the least: ${NAME[w.who]} against ${w.against}) and ${w8.over} dB at 8 m (${NAME[w8.who]} against ${w8.against}); against another creature hunting 3 m off, taken a third of an octave at a time, at least ${wc.clear}% of the music's power lies where it stands 3 dB or more above that creature (the least: ${NAME[wc.who]} against ${wc.against}, ${wc.over} dB over the whole of its part). Against the creature's own sound at half that distance: ${own.join(', ')}. A crate of bottles shattering 3 m off is above the music at its edge for ${hits.map((h) => `${h.seconds} s (${NAME[h.who]})`).join(', ')}`
    + (bad.length ? `; FAILED (under 3 dB): ${bad.map((b) => `${b.who} at ${b.far} m against ${b.against}: ${b.over} dB${b.clear == null ? '' : `, ${b.clear}% clear`}`).join('; ')}` : ''))] };
}

// A shatter has to startle: how fast it comes and how far above the night it stands. And the four kinds are four sounds.
async function shatter() {
  const rows = [], ear = HALL, at = { x: HALL.x + 3, z: HALL.z };
  const hit = async (code, what = 'knocked') => {
    const d = await added({ n: 16, tail: 0, ear, add: (i) => (i === 2 ? [{ what, ...thing(code), ...at }] : []) });
    const p = A.peak(d, 'mix'), t0 = A.firstOver(d, 'mix', p / 1000), tp = A.firstOver(d, 'mix', p * 0.999), th = A.firstOver(d, 'mix', p / 2), sp = A.spectrum(A.mono(d, 'mix', 0.5, 2.5));
    let gone = 0; for (let t = 3.9; t > 0.5; t -= 0.01) if (A.peak(d, 'mix', t, t + 0.01) > p / 100) { gone = t - 0.5; break; }
    return { thing: code, kind: thing(code).kind, name: thing(code).name, peak: dB(p), half: +((th - t0) * 1000).toFixed(1), rise: Math.round((tp - t0) * 1000), lasts: +gone.toFixed(2), centre: Math.round(A.centroid(sp)), first100: dB(A.rms(d, 'mix', 0.5, 0.6)) };
  };
  for (const code of ['N3', 'N20', 'N22', 'N19', 'N1', 'N17', 'N5', 'N29', 'N11', 'N32']) rows.push(await hit(code));
  const walk = await added({ n: 16, tail: 0, ear, add: () => [{ what: 'steps', pace: 'walk', x: ear.x, z: ear.z, wet: false }] }), bedOnly = await A.render(script({ n: 16, tail: 0 }));
  const stepPeak = dB(A.peak(walk, 'mix')), bed = dB(A.rms(bedOnly, 'mix', 1, 4)), sh = rows.filter((r) => r.kind === 'shatter'), kinds = [...new Set(rows.map((r) => r.kind))];
  const ok = sh.every((r) => r.half <= 5 && r.peak > stepPeak + 12) && kinds.length === 4;
  return { rows, stepPeak, bed, lines: [line(ok, 'a shatter comes at once and stands far above the night',
    `at 3 m in the Great Hall: ${sh.map((r) => `${r.name.toLowerCase()} is at half its peak ${r.half} ms after its first sound and peaks at ${r.peak} dBFS (${r.rise} ms)`).join('; ')}. The player's own walking peaks at ${stepPeak} dBFS and the hall's tone holds ${bed} dBFS`),
  line(new Set(rows.map((r) => `${r.centre}/${r.lasts}`)).size === rows.length, 'the four kinds of knocked thing are four sounds', rows.filter((r) => ['N3', 'N1', 'N5', 'N11'].includes(r.thing)).map((r) => `${r.kind} (${r.name.toLowerCase()}): weight centred at ${r.centre} Hz, above 1% of its peak for ${r.lasts} s`).join('; '))] };
}

// What the list leaves to the state: the two clicks in the hand, room tone, the hum of lit rooms, standing effects.
async function state() {
  const lines = [], data = {};
  const st = (o) => ({ player: { flashlight: false, tablet: false, ...o.player }, lit: o.lit ?? [], effects: o.effects ?? {} });
  // in storage (a close room: what is over is gone quickly). The state holds from step 4 to step 11 (1 s to 3 s).
  const change = async (label, on, off = {}) => {
    const d = await added({ n: 24, tail: 0, ear: STORE, stateKey: label, baseState: () => st(off), state: (i) => st(i >= 4 && i < 12 ? on : off) });
    return { what: label, before: A.peak(d, 'mix', 0, 1), on: dB(stepRms(d, 'mix', 4)), held: dB(A.rms(d, 'mix', 2.25, 3)), off: dB(stepRms(d, 'mix', 12)), after: dB(A.rms(d, 'mix', 4.5, 6)) };
  };
  const rows = [
    await change('the flashlight', { player: { flashlight: true } }), await change('the tablet', { player: { tablet: true } }),
    await change('the tablet with the cameras out', { player: { tablet: true }, effects: { camerasOut: true } }, { effects: { camerasOut: true } }),
    await change('a lit room\'s hum', { lit: ['storage'] }), await change('the mist', { effects: { haze: true } }), await change('a flooded floor', { effects: { water: ['storage'] } }),
  ];
  data.rows = rows;
  const [fl, tb, cam, hum, haze, water] = rows;
  lines.push(line([fl, tb].every((r) => r.before === 0 && r.on > -60 && r.off > -60 && r.held < r.on - 40 && r.after < r.off - 40), 'the flashlight and the tablet click when the state says they changed, and only then',
    `the flashlight: ${fl.on} dBFS in the step it comes on, ${fl.held} a second later, ${fl.off} in the step it goes off, ${fl.after} after; the tablet: ${tb.on} up, ${tb.held} held, ${tb.off} down, ${tb.after} after`));
  lines.push(line([cam, hum, haze, water].every((r) => r.before === 0 && r.held > -70 && r.after < r.held - 40) && cam.held > tb.held + 20, 'the standing sounds last as long as the state holds them',
    `held, then from 1.5 s after the state lets go: the tablet's static with the cameras out ${cam.held} then ${cam.after} dBFS; a lit room's hum ${hum.held} then ${hum.after}; the mist ${haze.held} then ${haze.after}; a flooded floor ${water.held} then ${water.after}`));
  // room tone: eight beds, one for where the ear is
  const beds = [];
  for (const r of MAP.rooms) { const e = A.places(r.rects[0][0] + 2, r.rects[0][1] + 2), x = await A.render(script({ n: 20, tail: 0, base: () => [], ear: { x: r.rects[0][0] + 2, z: r.rects[0][1] + 2, yaw: 0 } })); beds.push({ room: r.id, bed: N.bed.of[r.id], level: dB(A.rms(x, 'effects', 1, 5)), centre: Math.round(A.centroid(A.spectrum(A.mono(x, 'effects', 1, 5)))), hash: (await A.hash(x)).slice(0, 10) }); }
  data.beds = beds;
  const kinds = new Set(beds.map((b) => b.bed)), sounds = new Set(beds.map((b) => b.hash));
  // walking from the hall into the corridor: the tone crosses over without a hole
  const ears = []; for (let t = 0; t < 6; t += 1 / 60) ears.push({ t, x: 30, z: 17 - t, yaw: 0 });
  const cross = await A.render(script({ n: 24, tail: 0, base: () => [], ears, ear: { x: 30, z: 17, yaw: 0 } })); let hole = 1; for (let t = 0.5; t < 5.5; t += 0.25) hole = Math.min(hole, A.rms(cross, 'effects', t, t + 0.5));
  data.cross = dB(hole);
  lines.push(line(kinds.size === 8 && sounds.size === kinds.size && beds.every((b) => b.level > -60) && dB(hole) > -60, 'every room has its tone: eight beds over fourteen rooms, crossing over at a doorway with no hole',
    `${beds.map((b) => `${b.room} ${b.level} dBFS`).join(', ')}; walking from the hall into the corridor the effects stem never falls below ${dB(hole)} dBFS in any half second`));
  return { ...data, lines };
}

// A sound that is there and cannot be read is a fault. Every entry of the table, measured where it is meant to be heard
// from (N.heard.from): held for N.heard.hold seconds if it comes every step, once if not; the loudest tenth of a second
// of what it adds at the ear must reach N.heard.floor, or the entry must be in N.heard.quiet with the reason.
async function heard() {
  const H = N.heard, K = 2, n = Math.round(H.hold / dt), rows = [], faults = [], stale = [];
  const far = { hands: RULES.hand.use, thrown: RULES.hand.throw ** 2 / RULES.hand.gravity, room: RULES.noise.room, creature: RULES.music * H.creature };
  const rects = (id) => MAP.rooms.find((r) => r.id === id).rects;
  // where the thing of an entry is, and its room
  const spot = (kind, e) => {
    if (e.job) { const j = MAP.jobs.find((q) => q.code === e.job); return { x: j.x, z: j.y, room: j.room }; }
    if (e.room) { const s = MAP.switches.find((q) => q.room === e.room); return { x: s.x, z: s.y, room: e.room }; }
    if (e.door) return { x: e.x, z: e.z, room: 'corridor' };
    const t = MAP.noise.find((q) => q.x === e.x && q.y === e.z);
    return { x: e.x, z: e.z, room: t ? t.room : 'hall' };
  };
  // an ear in the same room, `d` m from the thing or at the room's far end if that is nearer, looking at the thing
  const earAt = (s, d) => {
    let best = null;
    for (const [x0, z0, x1, z1] of rects(s.room)) for (const cx of [x0 + 0.6, x1 - 0.6]) for (const cz of [z0 + 0.6, z1 - 0.6]) { const l = Math.hypot(cx - s.x, cz - s.z); if (!best || l > best.l) best = { cx, cz, l }; }
    const k = Math.min(d, best.l) / best.l, x = s.x + (best.cx - s.x) * k, z = s.z + (best.cz - s.z) * k;
    return { x: +x.toFixed(2), z: +z.toFixed(2), yaw: Math.atan2(-(s.x - x), -(s.z - z)) };
  };
  for (const [label, entries0, o = {}] of table()) {
    const kind = label.split(',')[0], from = H.from[kind], held = H.held.includes(kind);
    if (!from) { faults.push({ what: label, why: 'no place to hear it from in N.heard.from' }); continue; }
    let ear = o.ear ?? HALL, entries = entries0, off = 0;
    if (from === 'creature') { ear = { x: 18.5, z: HALL.z, yaw: -Math.PI / 2 }; off = far.creature; entries = [cr(entries0[0].who, ear.x + off, ear.z, { mode: entries0[0].mode, ear })]; }
    else if (from !== 'ear') { const s = spot(kind, entries0[0]); ear = earAt(s, far[from]); off = Math.hypot(s.x - ear.x, s.z - ear.z); }
    const base = o.with ? (i) => [...quietStep(), cr(o.with, 34 + i * 0.3, 18)] : quietStep;
    const d = await added({ n, tail: 0.5, ear, base, baseKey: o.with ?? 'quiet', add: (i) => (held || i === K ? entries : []) });
    let top = 0, at = 0; const end = n * dt + 0.5 - H.window;
    for (let t = 0; t <= end + 1e-9; t += H.window / 2) { const v = A.rms(d, 'mix', t, t + H.window); if (v > top) { top = v; at = t; } }
    const row = { what: label, kind, from, m: +off.toFixed(1), top: dB(top), at: +at.toFixed(2), mean: dB(A.rms(d, 'mix', held ? 0 : K * dt, held ? n * dt : K * dt + 1)), held };
    const why = Object.entries(H.quiet).find(([k]) => label.startsWith(k));
    row.quiet = why ? why[1] : null; rows.push(row);
    if (row.top < H.floor && !why) faults.push({ what: label, why: `${row.top} dBFS from ${row.m} m` });
    if (row.top >= H.floor && why) stale.push(label);
  }
  const under = rows.filter((r) => r.top < H.floor), q = worst(rows, 'top', 1), byFrom = {};
  for (const r of rows) { const b = (byFrom[r.from] ??= { n: 0, low: r }); b.n++; if (r.top < b.low.top) b.low = r; }
  const unused = Object.keys(H.quiet).filter((k) => !rows.some((r) => r.what.startsWith(k)));
  return {
    rows, far,
    lines: [
      line(!faults.length && !stale.length && !unused.length, 'every entry can be read where it is meant to be heard from, or is listed as meant to be quiet',
        `${rows.length} entries; the loudest tenth of a second of each must reach ${H.floor} dBFS. The quietest of each kind of place: ${Object.entries(byFrom).map(([k, b]) => `${k === 'ear' ? 'at the guard' : `${k} (${+far[k].toFixed(1)} m, or the far end of the room)`}: "${b.low.what}" ${b.low.top} dBFS${b.low.m ? ` from ${b.low.m} m` : ''}`).join('; ')}. `
        + `Under the floor and listed as meant: ${under.filter((r) => r.quiet).map((r) => `"${r.what}" ${r.top} dBFS from ${r.m} m`).join('; ') || 'none'}. `
        + `Over the floor at their loudest and under it on average (over the ${H.hold} s an entry is held, or the first second of one that comes once): ${rows.filter((r) => r.top >= H.floor && r.mean < H.floor).map((r) => `"${r.what}" ${r.mean}`).join('; ') || 'none'}`
        + (faults.length ? `. FAILED: ${faults.map((f) => `"${f.what}" (${f.why})`).join('; ')}` : '') + (stale.length ? `. Listed as quiet and not quiet: ${stale.join('; ')}` : '') + (unused.length ? `. Listed as quiet and not in the table: ${unused.join('; ')}` : '')),
    ],
  };
}

// The six cues of the kit that the list of sounds names from `night-05` on (R17): each plays when its `what` comes.
async function six() {
  const lines = [], data = {}, one = (what, o = {}) => [{ what, ...o }];
  // the heart: how often it beats in 8 s, by what the entry says, and by the warning music when it says nothing
  const beatsIn = async (label, add, base = quietStep) => { const d = await added({ n: 32, tail: 0.5, base, baseKey: label, add }); return { what: label, beats: d.facts.played['heart.beat'] ?? 0, level: dB(A.rms(d, 'effects', 0, 8)) }; };
  const H = N.heart, rateOf = (k) => H.rate[0] + (H.rate[1] - H.rate[0]) * k, hearts = [
    await beatsIn('`near` 0', () => one('heartbeat', { near: 0, hunted: false })), await beatsIn('`near` 0.5', () => one('heartbeat', { near: 0.5, hunted: false })), await beatsIn('`near` 1', () => one('heartbeat', { near: 1, hunted: true })),
    await beatsIn('`near` 0.2 and `hunted`', () => one('heartbeat', { near: 0.2, hunted: true })), await beatsIn('`rate` 100', () => one('heartbeat', { rate: 100 })),
    await beatsIn('no field, the Listener at the feet', () => one('heartbeat'), () => [near('listener', 0)]), await beatsIn('no field, the Statue at the feet', () => one('heartbeat'), () => [near('statue', 0)]),
  ];
  data.hearts = hearts;
  const want = [rateOf(0), rateOf(0.5), rateOf(1), rateOf(Math.max(0.2, H.hunted)), 100, rateOf(1), rateOf(1)].map((r) => r / 60 * 8);
  lines.push(line(hearts.every((h, i) => Math.abs(h.beats - want[i]) <= 1.5) && hearts[2].level > hearts[1].level && hearts[1].level > hearts[0].level && hearts[5].level > hearts[0].level, 'the heart beats by what its entry says, and by how near a creature is when it says nothing',
    `beats in 8 s: ${hearts.map((h, i) => `${h.what} ${h.beats} (${want[i].toFixed(1)} asked)`).join(', ')}; the effects stem holds ${hearts.map((h) => h.level).join(', ')} dBFS in the same order (under the Statue's music the effects give up the low part of the range, where the heart is, so that the music is not covered: the heart is quieter there than under the other two)`));
  // breath and cloth: how many in 8 s, and that they stop
  const count = async (what, o, start, steps = 32) => { const d = await added({ n: 48, tail: 0.5, add: (i) => (i < steps ? one(what, o) : []) }); let c = 0; for (const [k, v] of Object.entries(d.facts.played)) if (k.startsWith(start)) c += v; return { count: c, level: dB(A.rms(d, 'mix', 0, 8)), after: dB(A.rms(d, 'mix', 11.5, 12.5)) }; };
  const br = { calm: await count('breath', { pace: 'calm' }, 'breath.calm'), fast: await count('breath', { how: 'fast' }, 'breath.hard'), run: await count('breath', { pace: 'run' }, 'breath.hard'), held: await count('breath', { how: 'held' }, 'breath.') };
  const cl = { sneak: await count('cloth', { pace: 'sneak' }, 'cloth.'), walk: await count('cloth', { pace: 'walk' }, 'cloth.'), run: await count('cloth', { pace: 'run' }, 'cloth.'), crouch: await count('cloth', { why: 'crouch' }, 'cloth.', 1), hide: await count('cloth', { why: 'hide' }, 'cloth.', 1) };
  data.breath = br; data.cloth = cl;
  lines.push(line(Math.abs(br.calm.count - N.breath.calm.rate * 16) <= 1 && Math.abs(br.fast.count - N.breath.hard.rate * 16) <= 1 && br.run.count === br.fast.count && br.fast.level > br.calm.level && br.calm.after < -90 && br.held.count === 1
    && cl.sneak.count < cl.walk.count && cl.walk.count < cl.run.count && cl.run.after < -90 && cl.crouch.count === 1 && cl.hide.count === 1, 'breath comes in and out by how it is breathed, and cloth with the body; both stop with their entries',
    `in 8 s: \`how\` \`fast\`: ${br.fast.count} halves (in or out) at ${br.fast.level} dBFS (the pace \`run\` gives the same ${br.run.count}); \`how\` \`held\` for 8 s: ${br.held.count} breath in and nothing after it; calm (no entry of the list asks for it yet): ${br.calm.count} halves at ${br.calm.level} dBFS; cloth: one entry with \`why\` \`crouch\`: ${cl.crouch.count} rustle, \`hide\`: ${cl.hide.count}; every step with a pace: sneak ${cl.sneak.count} rustles at ${cl.sneak.level} dBFS, walk ${cl.walk.count} at ${cl.walk.level}, run ${cl.run.count} at ${cl.run.level}; 4 s after the last entry (a breath begun is let out): ${br.calm.after} and ${cl.run.after} dBFS`));
  // the hour chime: once, not placed (the same in both ears wherever the ear is)
  const chime = await added({ n: 20, tail: 0, add: (i) => (i === 2 ? one('hour', { hour: 1 }) : []) }), chimeFar = await added({ n: 20, tail: 0, ear: { x: 6, z: 5, yaw: 1 }, add: (i) => (i === 2 ? one('hour', { hour: 1 }) : []) });
  data.chime = { level: dB(A.rms(chime, 'mix', 0.5, 1.5)), left: dB(A.rms(chime, 'mix', 0.5, 1.5, 0)), right: dB(A.rms(chime, 'mix', 0.5, 1.5, 1)), dock: dB(A.rms(chimeFar, 'mix', 0.5, 1.5)), played: chime.facts.played['hour.chime'] };
  lines.push(line(data.chime.played === 1 && data.chime.level > -50 && Math.abs(data.chime.left - data.chime.right) < 0.1 && Math.abs(data.chime.level - data.chime.dock) < 0.1, 'the hour chime sounds once, the same wherever the guard stands',
    `started ${data.chime.played} time; its first second in the Great Hall ${data.chime.level} dBFS (left ${data.chime.left}, right ${data.chime.right}), in the loading dock ${data.chime.dock} dBFS`));
  // the catch hit: with the scream, before it in the list or after it; it is there at once, and the scream stays the loudest thing and whole.
  // A chase to the catch: the creature 1 m off with its music at its fullest, the guard running; nothing after the scream's step
  const chase = (who, entries) => script({ n: 7, tail: 3, base: () => [], add: (i) => [near(who, 1), cr(who, 30, 20.5, { mode: 'chase' }), { what: 'steps', pace: 'run', x: HALL.x, z: HALL.z }, ...(i === 6 ? entries : [])] });
  const T0 = 6 * dt, when = (r) => { let p = 0, at = 0; for (const x of [r.ch[0], r.ch[1]]) for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); if (v > p) { p = v; at = i / r.rate; } } return at; };
  const AFTER = { statue: 0.82, lamp: 0.4, listener: 0.4 };     // s into the step, as the list gives it (src/game/session.js: 0.5 of stage.catch.turn and the lunge's or the gutter's part of stage.catch.face, as shipped)
  const hitOf = async (who, label, entries, after) => {
    const d = await A.render(chase(who, entries)), only = await A.render(chase(who, one('scream', { who })));
    const x = A.minus(d, only), t0 = A.firstOver(x, 'mix', 1e-4, 0), pk = A.peak(x, 'mix', t0, t0 + 0.3); let half = t0; while (half < t0 + 0.3 && A.peak(x, 'mix', t0, half + 1 / 48000) < pk / 2) half += 1 / 4800;
    return { who, what: label, after, first: +(t0 - T0).toFixed(4), half: +((half - t0) * 1000).toFixed(1), peak: dB(pk), level: dB(A.rms(x, 'mix', t0, t0 + 0.5)), played: d.facts.played['catch.hit'],
      full: +d.top.toFixed(3), raw: +rawPeak(d).toFixed(3), at: +(when(d) - T0).toFixed(3), alone: +only.top.toFixed(3), before: +A.peak(d, 'mix', 0, T0).toFixed(3), hash: await A.hash(d) };
  };
  const both = (who, after) => [...one('catch hit', { who, after }), ...one('scream', { who })];
  const hits = []; for (const who of WHO) hits.push(await hitOf(who, 'as the list gives it', both(who, AFTER[who]), AFTER[who]));
  hits.push(await hitOf('statue', 'the hit after the scream in the list', both('statue', AFTER.statue).reverse(), AFTER.statue));
  for (const who of WHO) hits.push(await hitOf(who, 'with the step', both(who, 0), 0));
  data.hits = hits;
  lines.push(line(hits.every((h) => h.played === 1 && h.first >= h.after && h.first < h.after + 0.01 && h.half < 5 && h.peak > -20 && h.full < N.master.knee && h.raw < N.master.knee && h.alone > h.before && dB(h.alone) > h.peak + 3) && hits[0].hash === hits[3].hash,
    'the catch hit lands when the list says, wherever it stands in the list; the scream stays the loudest thing and is not bent',
    `a chase to the catch, the creature 1 m off with its music at its fullest: ` + hits.slice(0, 3).map((h) => `${NAME[h.who]}, the hit asked ${h.after} s into the step: its first sound ${Math.round(h.first * 1000)} ms in, at half its peak ${h.half} ms later, its peak ${h.peak} dBFS; the highest sample before the catch ${h.before}, of the scream without the hit ${h.alone} (${dB(h.alone)} dBFS), with it ${h.full} (${dB(h.full)} dBFS)`).join('; ')
    + `. With the hit at the step itself (the scream starts ${N.scream.clear} s later): ${hits.slice(4).map((h) => `${NAME[h.who]} ${h.full}`).join(', ')}. The sum before the master never passes ${Math.max(...hits.map((h) => h.raw))}, under the ${N.master.knee} where it starts to bend. With the hit after the scream in the list the samples are the same (SHA-256 ${hits[3].hash.slice(0, 16)})`));
  // the title's music: a loop while its entries last; it comes up, holds, and goes
  const ti = await added({ n: 48, tail: 0, add: (i) => (i < 32 ? one('title') : []) }), secs = []; for (let t = 0; t < 12; t++) secs.push(dB(A.rms(ti, 'music', t, t + 1)));
  data.title = { secs, effects: dB(A.rms(ti, 'effects', 0, 12)), played: ti.facts.played['music.title'] };
  lines.push(line(data.title.played === 1 && secs[3] > -50 && Math.abs(secs[6] - secs[4]) < 3 && secs[11] < secs[6] - 40 && data.title.effects < -150, 'the title\'s music comes up, holds while its entries last, and goes',
    `asked for 8 s: the music stem, each second: ${secs.join(' ')} dBFS; nothing of it in the effects stem`));
  return { ...data, lines };
}

// Every cue of the bank: made, not silent, no bad number; and how much there is.
async function bank() {
  const b = A.bank(), rows = []; let bad = 0, seconds = 0, bytes = 0;
  for (const name of b.names) {
    const c = b.stand(name); let p = 0, nan = false;
    for (const ch of c.ch) { for (let i = 0; i < ch.length; i++) { const v = ch[i]; if (!(v === v) || v > 1.0001 || v < -1.0001) { nan = true; break; } if (Math.abs(v) > p) p = Math.abs(v); } bytes += ch.byteLength; }
    seconds += c.seconds; if (nan || p === 0) bad++;
    rows.push({ name, seconds: +c.seconds.toFixed(2), loop: c.loop, channels: c.ch.length, peak: dB(p), level: dB(c.gain), bad: nan || p === 0 });
  }
  return { rows, lines: [line(!bad, 'every stand-in is made in code, is not silent and holds no bad number', `${rows.length} cues, ${Math.round(seconds)} s of sound, ${Math.round(bytes / 1e6)} MB in memory once all are made; no file is read for them and nothing is fetched` + (bad ? `; FAILED: ${rows.filter((r) => r.bad).map((r) => r.name).join(', ')}` : ''))] };
}

// ---------------------------------------------------------------------------------------------------------------
// Kept takes: a .wav in the place of a stand-in, cue by cue (src/audio/bank.js, `keep`). Every .wav here is made in this
// page from the stand-in itself: nothing is fetched and nothing is called. One step of a 16-bit file is 1/32767 of the
// highest sample; a hit is brought to a highest sample of 1, so a take made from its own stand-in can differ from it by
// rounding only, and a loop (an average of 0.1) by a few steps more.
async function takes() {
  const lines = [], data = {}, HIT = 'hour.chime', LOOP = 'fault.J5', WIDE = 'sting.statue', STEP = 1 / 32767, LIMIT = -60;
  const plain = A.makeBank();                                          // stand-ins only: nothing is ever read into this one
  const wavOf = (name, f = (x) => x, rate = plain.rate, pick = (ch) => ch) => A.writeWav(pick(plain.stand(name).ch.map((c) => Float32Array.from(c, f))), rate);
  const withTake = (name, bytes) => { const b = A.makeBank(); return { b, said: b.keep(name, bytes) }; };
  const apart = (x, y) => { let m = 0; const n = Math.min(x.length, y.length); for (let i = 0; i < n; i++) { const d = Math.abs(x[i] - y[i]); if (d > m) m = d; } return x.length === y.length ? m : Infinity; };
  const same = (a, b) => a.ch.length === b.ch.length && a.ch.every((c, k) => apart(c, b.ch[k]) === 0);
  // the chime in a quiet night with no room tone, and the alarm of the roller door for five seconds (its loop goes round two and a half times)
  const chime = (bank) => A.render({ ...script({ n: 20, tail: 0, beds: false, add: (i) => (i === 2 ? [{ what: 'hour', hour: 1 }] : []) }), bank });
  const alarm = (bank) => A.render({ ...script({ n: 20, tail: 1, beds: false, add: () => [{ what: 'fault', ...job('J5') }] }), bank });
  const under = (r, ref, t0, t1) => +(A.toDb(A.rms(r, 'mix', t0, t1)) - A.toDb(A.rms(ref, 'mix', t0, t1))).toFixed(1);
  const c0 = await chime(plain), a0 = await alarm(plain);

  // 1. the stand-in itself as a .wav: the same sound
  const own = withTake(HIT, wavOf(HIT)), cOwn = await chime(own.b);
  const loop = withTake(LOOP, wavOf(LOOP)), aOwn = await alarm(loop.b);
  data.own = { said: own.said, steps: +(apart(own.b.get(HIT).ch[0], plain.stand(HIT).ch[0]) / STEP).toFixed(2), under: under(A.minus(cOwn, c0), c0, 0.5, 4), played: cOwn.facts.played[HIT], isTake: own.b.get(HIT) !== own.b.stand(HIT) };
  data.loop = { said: loop.said, steps: +(apart(loop.b.get(LOOP).ch[0], plain.stand(LOOP).ch[0]) / STEP).toFixed(2), under: under(A.minus(aOwn, a0), a0, 0.5, 5), level: dB(A.rms(aOwn, 'mix', 0.5, 5)), standIn: dB(A.rms(a0, 'mix', 0.5, 5)), looped: own.b.get(LOOP).loop && loop.b.get(LOOP).loop };
  lines.push(line(data.own.said.ok && data.own.isTake && data.own.played === 1 && data.own.steps <= 1 && data.own.under < LIMIT && data.loop.said.ok && data.loop.looped && data.loop.under < LIMIT,
    'takes: a .wav made from a stand-in, put in its place, gives the same sound, for a hit and for a loop',
    `\`${HIT}\` (${data.own.said.seconds} s, a hit) written as a 16-bit .wav and kept in place of its stand-in: no sample of the cue differs by more than ${data.own.steps} steps of 16 bits, and the hour chime in a quiet night differs from the stand-in's by a sound ${-data.own.under} dB under it; `
    + `\`${LOOP}\` (${data.loop.said.seconds} s, a loop, held 5 s so that it goes round two and a half times): at most ${data.loop.steps} steps a sample, ${-data.loop.under} dB under (${data.loop.level} dBFS with the take, ${data.loop.standIn} with the stand-in). The limit is ${-LIMIT} dB under`));

  // 2. it is the file that sounds: the stand-in upside down gives the stand-in's night upside down
  const flip = withTake(HIT, wavOf(HIT, (x) => -x)), cFlip = await chime(flip.b);
  const sum = { ...c0, ch: c0.ch.map((x, k) => Float32Array.from(x, (v, i) => v + cFlip.ch[k][i])) };
  data.flip = { said: flip.said, sum: under(sum, c0, 0.5, 4), minus: under(A.minus(cFlip, c0), c0, 0.5, 4) };
  lines.push(line(flip.said.ok && data.flip.sum < LIMIT && data.flip.minus > 5.9 && data.flip.minus < 6.1,
    'takes: what sounds is the file\'s own samples, not the stand-in\'s',
    `\`${HIT}\` kept from a .wav of its stand-in turned upside down (every sample times -1: the same to an ear, another thing to a meter): the night with the take and the stand-in's night, added, leave a sound ${-data.flip.sum} dB under the stand-in's (they cancel); taken one from the other they leave one ${data.flip.minus} dB above it (twice the sound)`));

  // 3. the file's own loudness and its channels change nothing
  const half = withTake(HIT, wavOf(HIT, (x) => x * 0.5)), cHalf = await chime(half.b);
  const two = withTake(HIT, wavOf(HIT, (x) => x, plain.rate, (ch) => [ch[0], ch[0].slice()])), oneOfTwo = withTake(WIDE, wavOf(WIDE, (x) => x, plain.rate, (ch) => [ch[0]]));
  data.half = { said: half.said, under: under(A.minus(cHalf, c0), c0, 0.5, 4), level: dB(A.rms(cHalf, 'mix', 0.5, 4)), standIn: dB(A.rms(c0, 'mix', 0.5, 4)) };
  data.channels = { twoForOne: two.said, oneForTwo: oneOfTwo.said, wide: plain.stand(WIDE).ch.length };
  lines.push(line(half.said.ok && data.half.under < LIMIT && two.said.ok && two.said.channels === 1 && two.said.file.channels === 2 && oneOfTwo.said.ok && oneOfTwo.said.channels === 2 && oneOfTwo.said.file.channels === 1,
    'takes: a take is brought to its cue\'s level and channels, however loud or wide the file is',
    `the same .wav at half its loudness (highest sample ${half.said.file.peak.toFixed(3)}): the chime is at ${data.half.level} dBFS, with the stand-in ${data.half.standIn}; the two differ by a sound ${-data.half.under} dB under it. `
    + `A file of two channels for \`${HIT}\` (its stand-in has 1) is kept as ${two.said.channels}; a file of one channel for \`${WIDE}\` (its stand-in has ${data.channels.wide}) is kept as ${oneOfTwo.said.channels}`));

  // 4. a cue with no file is its stand-in, sample for sample; a file that cannot be taken is refused and the stand-in stays
  const others = ['step.stone.0', LOOP, 'music.statue.0', 'bed.lobby'].filter((n) => n !== HIT);
  data.others = others.map((n) => ({ name: n, same: same(own.b.get(n), plain.stand(n)), standIn: own.b.get(n) === own.b.stand(n) }));
  const bad = A.makeBank(), tries = [
    ['at another rate', HIT, wavOf(HIT, (x) => x, 44100)],
    ['not a .wav', HIT, new Uint8Array(64)],
    ['silent', HIT, wavOf(HIT, () => 0)],
    ['a name that is no cue', 'hour.bell', wavOf(HIT)],
    ['an echo', 'echo.long', wavOf(HIT)],
  ];
  data.refused = tries.map(([label, name, bytes]) => { const r = bad.keep(name, bytes); return { label, name, ok: r.ok, why: r.why ?? null, standIn: !bad.has(name) || bad.get(name) === bad.stand(name) }; });
  // a good take first and a bad file after it: the stand-in comes back
  const back = A.makeBank(); back.keep(HIT, wavOf(HIT)); const second = back.keep(HIT, wavOf(HIT, (x) => x, 44100));
  data.back = { ok: second.ok, standIn: back.get(HIT) === back.stand(HIT), kept: back.kept().length, refused: back.refused().length };
  // and the list a bank reads its files from: read in the order of the names, once; a file that cannot be read is refused
  const listed = A.makeBank(), bytesOf = { a: wavOf(HIT), b: wavOf(LOOP) }; let reads = 0;
  await listed.load({ [LOOP]: 'b', [HIT]: 'a', 'cloth.move.0': 'gone' }, async (url) => { reads++; if (!bytesOf[url]) throw new Error('the file could not be read (404)'); return bytesOf[url].buffer; });
  await listed.load({ [HIT]: 'a' }, async () => { reads++; return bytesOf.a.buffer; });
  data.listed = { reads, kept: listed.kept().map((k) => k.name), refused: listed.refused() };
  const empty = A.makeBank(); let emptyReads = 0; await empty.load({}, async () => { emptyReads++; });
  lines.push(line(data.others.every((o) => o.same && o.standIn) && data.refused.every((r) => !r.ok && r.why && r.standIn) && !data.back.ok && data.back.standIn && data.back.kept === 0
    && reads === 3 && data.listed.kept.join() === [LOOP, HIT].sort().join() && data.listed.refused.length === 1 && emptyReads === 0 && !empty.kept().length,
    'takes: a cue with no file plays its stand-in, and a file that cannot be taken is refused and says why',
    `with \`${HIT}\` kept, ${data.others.map((o) => `\`${o.name}\``).join(', ')} are their stand-ins sample for sample. Refused, the stand-in left in place: ${data.refused.map((r) => `${r.label} ("${r.why}")`).join('; ')}. `
    + `A good take and then a file at another rate under the same name: the stand-in plays again. A list of three files, one of them not there: ${reads} read, once each (asked twice), kept ${data.listed.kept.join(', ')}, refused ${data.listed.refused.map((r) => `${r.name} ("${r.why}")`).join(', ')}; an empty list: ${emptyReads} read`));

  // 5. what is kept today in src/audio/kept/, as the game and every render of this check read it
  const shared = A.bank(); await shared.load(A.KEPT);
  data.kept = { files: Object.keys(A.KEPT), kept: shared.kept(), refused: shared.refused() };
  lines.push(line(!data.kept.refused.length && data.kept.kept.length === data.kept.files.length,
    'takes: every .wav in src/audio/kept/ is a cue\'s and is taken',
    data.kept.files.length ? `${data.kept.files.length} files: ${data.kept.kept.map((k) => `\`${k.name}\` (${k.seconds.toFixed(2)} s, ${k.file.bits} bits, ${k.file.channels} channel${k.file.channels > 1 ? 's' : ''})`).join(', ') || 'none taken'}`
      + (data.kept.refused.length ? `; REFUSED: ${data.kept.refused.map((r) => `${r.name}.wav ("${r.why}")`).join('; ')}` : '') + '. Every other line of this check measures the night with these takes in it'
      : 'no file is there: every cue is its stand-in, and every other line of this check measures the stand-ins'));

  // for the live line (tools/sound-check.mjs): the first half of the chime's stand-in as a .wav, to be laid in the folder as a file
  const cut = plain.stand(HIT).ch.map((c) => c.slice(0, c.length >> 1));
  const bytes = A.writeWav(cut, plain.rate); let text = ''; for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return { ...data, lines, file: { cue: HIT, seconds: cut[0].length / plain.rate, standIn: plain.stand(HIT).seconds, bytes: bytes.length, base64: btoa(text) } };
}

// The lures set going by hand (R455). In the step of a press the game lists a bare `lure` at a walking point and then
// `lure starts` at the thing itself. The desk bell has no loop: its start is its one ring, and the bare entry rings it
// only when no start is there. Counted here: how often each cue was started, and whether the samples are those of the
// start alone (so the ring is the one at the bell, not one at the walking point).
async function lures() {
  const bell = MAP.noise.find((n) => n.code === 'N27'), radio = MAP.noise.find((n) => n.code === 'N8');
  const start = (t) => ({ what: 'lure starts', thing: t.code, name: t.name, seconds: RULES.hand.lure[t.code], x: t.x, z: t.y });
  const bare = (t) => ({ what: 'lure', x: t.x + 0.6, z: t.y - 0.65 });                    // a point 0.88 m from the thing, as a walking point is
  const ear = { x: bell.x + 2, z: bell.y - 1.5, yaw: 0 }, again = Math.ceil((RULES.hand.lure.N27 + RULES.hand.lureRest) / RULES.dt) + 1;
  const run = async (at, len = 8, listener = ear) => { const steps = []; for (let i = 0; i < len; i++) steps.push({ sounds: at[i] ?? [] });
    const r = await A.render({ steps, beds: false, tail: 2, listener }); return { played: r.facts.played, hash: await A.hash(r), top: r.top, ch: r.ch }; };
  const B = 'lure.N27.start', S = 'lure.N8.start', L = 'lure.N8', n = (r, k) => r.played[k] ?? 0;
  const alone = await run({ 2: [start(bell)] }), first = await run({ 2: [bare(bell), start(bell)] }), last = await run({ 2: [start(bell), bare(bell)] });
  const lone = await run({ 2: [bare(bell)] }), twice = await run({ 2: [bare(bell), start(bell)], [2 + again]: [bare(bell), start(bell)] }, again + 8);
  const after = await run({ 2: [bare(bell), start(bell)], 16: [bare(bell)] }, 24);
  const rEar = { x: (bell.x + radio.x) / 2, z: (bell.y + radio.y) / 2, yaw: 0 };
  const wireless = await run({ 2: [bare(radio), start(radio)], 3: [bare(radio)], 4: [bare(radio)] }, 8, rEar);
  const both = await run({ 2: [bare(bell), bare(radio), start(radio), start(bell)], 3: [bare(radio)] }, 8, rEar), bothBack = await run({ 2: [start(bell), start(radio), bare(radio), bare(bell)], 3: [bare(radio)] }, 8, rEar);
  let apart = 0; both.ch.forEach((x, k) => { const y = bothBack.ch[k]; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d > apart) apart = d; } });
  const data = { again, apart }; for (const [k, r] of Object.entries({ alone, first, last, lone, twice, after, wireless, both, bothBack })) data[k] = { played: r.played, hash: r.hash, top: r.top };
  return { ...data, lines: [
    line(n(first, B) === 1 && n(last, B) === 1 && n(alone, B) === 1 && first.hash === alone.hash && last.hash === alone.hash,
      'lures: a press of the desk bell rings it once, at the bell, whichever of its two entries comes first',
      `\`lure\` at a point 0.88 m off, then \`lure starts\` at the bell, in one step: \`${B}\` started ${n(first, B)} time${n(first, B) === 1 ? '' : 's'}; the other way round: ${n(last, B)}; \`lure starts\` alone: ${n(alone, B)}. `
      + `The eight channels of the three renders: SHA-256 ${first.hash.slice(0, 16)}, ${last.hash.slice(0, 16)}, ${alone.hash.slice(0, 16)} (${first.hash === alone.hash && last.hash === alone.hash ? 'the same samples: the ring is the start\'s, at the bell' : 'NOT the same'})`),
    line(n(lone, B) === 1 && lone.top > 0 && lone.hash !== alone.hash && n(twice, B) === 2 && n(after, B) === 2,
      'lures: a bare `lure` with no start still rings the bell, and a later press rings it again',
      `\`lure\` alone: ${n(lone, B)} start, highest sample ${lone.top.toFixed(3)}, at its own point (samples ${lone.hash === alone.hash ? 'THE SAME as' : 'other than'} the start's); a second press ${again} steps after the first (${(again * RULES.dt).toFixed(2)} s: the bell's ${RULES.hand.lure.N27} s and the rest of ${RULES.hand.lureRest} s): ${n(twice, B)} starts in all; `
      + `a bare \`lure\` 14 steps after a press: ${n(after, B)} starts in all`),
    line(n(wireless, S) === 1 && n(wireless, L) === 1 && n(wireless, B) === 0 && [both, bothBack].every((r) => n(r, B) === 1 && n(r, S) === 1 && n(r, L) === 1),
      'lures: the radio keeps its switch and its loop, alone and in the step of a bell press',
      `the radio alone, three steps: \`${S}\` ${n(wireless, S)}, the loop \`${L}\` begun ${n(wireless, L)} time, the bell ${n(wireless, B)}; the radio and the bell pressed in one step, the bare entries first: bell ${n(both, B)}, switch ${n(both, S)}, loop ${n(both, L)}; `
      + `the starts first: bell ${n(bothBack, B)}, switch ${n(bothBack, S)}, loop ${n(bothBack, L)}; the two renders (the same entries in another order) differ by ${apart.toExponential(2)} at most (highest sample ${both.top.toFixed(3)})`),
  ] };
}

export const PARTS = { bank, takes, everyWhat, loops, music, covered, creatures, sides, placing, echo, shatter, state, six, heard, clips, lures, same };
// Full scale: the highest sample of every render this page has made, part by part.
const tops = {};
async function top() {
  const list = Object.entries(tops).filter(([, v]) => v.renders), most = list.reduce((a, b) => (b[1].top > a[1].top ? b : a), ['none', { top: 0 }]);
  return { tops, seen: { ...A.seen }, lines: [line(A.seen.renders > 0 && A.seen.top <= N.master.top + 1e-6, 'the output never reaches full scale',
    `${A.seen.renders} renders in ${list.length} parts of this check: the highest sample of any of them is ${A.seen.top.toFixed(3)} of 1 (${dB(A.seen.top)} dBFS), in the part "${most[0]}"; the master lets nothing past ${N.master.top} (${dB(N.master.top)} dBFS). By part: ${list.map(([k, v]) => `${k} ${v.top.toFixed(3)}`).join(', ')}`)] };
}
PARTS.top = top;
export async function run(name, arg) {
  const t = performance.now(), n0 = A.seen.renders, top0 = A.seen.top;
  if (name === 'top') return PARTS.top();
  A.seen.top = 0;
  let out; try { out = await PARTS[name](arg); } finally { tops[name] = { renders: A.seen.renders - n0 + (tops[name]?.renders ?? 0), top: Math.max(A.seen.top, tops[name]?.top ?? 0) }; A.seen.top = Math.max(A.seen.top, top0); }
  out.ms = Math.round(performance.now() - t); return out;
}
