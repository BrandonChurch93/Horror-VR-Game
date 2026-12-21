// R551, sound_builder: seed 666, the first alarm (J4), the walking route. What does the game's sound code SEND to Web Audio?
// Node only, read-only, writes no file. Run at the repo root:   node tools/lib/first-alarm-audio.mjs [--json] [--hit=1]
// NO sound is made, played, recorded or mixed. The only stand-ins are (1) the Web Audio context: a recorder of calls
// (createGain, connect, start, setTargetAtTime, ...), and (2) the cue bank: every buffer is zeros (loop flag and gain are the
// production ones: cues/*.js and levelOf(); the LENGTH of each cue is READ from the table of src/audio/CUES.md, column Seconds,
// not measured from samples; --hit=N makes every hit N seconds long instead, to see what the limit of 48 one-shots would do).
// Production code, unchanged: src/game/session.js, body.js, src/sim/night.js (through tools/lib/shelter-route.mjs walker()),
// src/audio/core.js, engine.js, table.js, place.js, numbers.js. The step-to-time rule is copied from src/audio/index.js
// (lines 100-108: when = context time + N.live.lead; the ear is followed between steps). Context time = night time here.
// The route is the `walk-26.5` row of tools/lib/first-fault-pace.mjs (its `toward` and `follow`, copied): stand to 26.5 s,
// then walk the shortest road to the J4 wheel, flashlight on, no response to anything.
// What this cannot say: what a browser plays, what a person hears. A command is not a sound.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync as read } from 'node:fs';
import { createHash } from 'node:crypto';
const load = (p) => import(pathToFileURL(resolve(p)).href), lib = (f) => load('tools/lib/' + f);
const args = process.argv.slice(2), hitArg = args.find((a) => a.startsWith('--hit=')), HIT = hitArg ? Number(hitArg.slice(6)) : null;
assert(HIT === null || (HIT > 0 && HIT <= 30), '--hit= seconds, 0 to 30');
const { world } = await lib('tablet-watch-plan.mjs'), { survey } = await lib('patrol-map.mjs'), { walker } = await lib('shelter-route.mjs');
const fixture = { root: process.cwd(), load, read: (p) => (p.startsWith('dist/') ? read('public/' + p.slice(5)) : read(p)) };
const data = await world(fixture), g = survey(fixture, data), { BODY_HZ: hz, BODY_PER_RULE: period } = await load('src/core/time.js');
const { XR: xr } = await load('src/xr/numbers.js');
const { makeSound } = await load('src/audio/core.js'), { N } = await load('src/audio/numbers.js'), { levelOf } = await load('src/audio/bank-make.js'), { db } = await load('src/audio/synth.js');
const DEFS = {}; for (const f of ['music', 'creatures', 'world', 'player', 'rooms']) Object.assign(DEFS, (await load(`src/audio/cues/${f}.js`)).default);
const map = JSON.parse(read('data/map.json', 'utf8')), rules = JSON.parse(read('config/rules.json', 'utf8'));

// ---- the stand-in context: every call is written down with the context time it was made at
const SR = 48000, log = []; let ids = 0;
const ctx = { sampleRate: SR, currentTime: 0, state: 'running' };
const param = (owner, name) => { const p = { owner, name, ev: [], _v: 0 };
  Object.defineProperty(p, 'value', { get: () => p._v, set: (v) => { p._v = v; p.ev.push({ k: 'set', v, t: -1 }); } });
  for (const m of ['setValueAtTime', 'setTargetAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime', 'cancelScheduledValues', 'cancelAndHoldAtTime', 'setValueCurveAtTime'])
    p[m] = (...a) => { log.push({ at: ctx.currentTime, node: owner, param: name, call: m, args: a }); if (m === 'setValueAtTime') p.ev.push({ k: 'set', v: a[0], t: a[1] }); else if (m === 'setTargetAtTime') p.ev.push({ k: 'target', v: a[0], t: a[1], tau: a[2] }); else p.ev.push({ k: 'other', call: m }); return p; };
  return p; };
// the value a param is told to have at time t (setValueAtTime and setTargetAtTime only: the engine uses no other)
function valueAt(p, t) {
  const ev = p.ev.map((e, i) => ({ ...e, i })).filter((e) => e.k !== 'other' && e.t <= t).sort((a, b) => a.t - b.t || a.i - b.i);
  let v = 0, t0 = -1, target = null, tau = 0;
  const at = (x) => (target === null ? v : target + (v - target) * Math.exp(-(x - t0) / tau));
  for (const e of ev) { const here = at(e.t); if (e.k === 'set') { v = e.v; target = null; } else { v = here; target = e.v; tau = e.tau; } t0 = e.t; }
  return at(t);
}
const mk = (kind) => { const n = { id: ++ids, kind, to: [], made: ctx.currentTime };       // `kind`: the engine itself writes `.type` on a filter
  for (const k of ['gain', 'frequency', 'Q', 'pan', 'playbackRate', 'detune']) n[k] = param(n, k);
  n.connect = (to) => { n.to.push(to); return to; }; n.disconnect = () => { n.gone = ctx.currentTime; };
  n.start = (when, offset = 0) => { n.startAt = when; log.push({ at: ctx.currentTime, node: n, call: 'start', args: [when, offset] }); };
  n.stop = (when) => { n.stopAt = when; log.push({ at: ctx.currentTime, node: n, call: 'stop', args: [when] }); }; return n; };
ctx.destination = mk('destination');
ctx.createBuffer = (ch, len, rate) => ({ numberOfChannels: ch, length: len, sampleRate: rate, duration: len / rate, copyToChannel() {}, getChannelData: () => new Float32Array(len) });
for (const t of ['Gain', 'WaveShaper', 'BiquadFilter', 'Convolver', 'BufferSource', 'StereoPanner', 'ChannelMerger', 'ChannelSplitter']) ctx['create' + t] = () => mk(t);
// ---- the stand-in bank: the production names, loop flags and levels; zeros for samples
const SECS = {}, noLength = new Set();
for (const line of read('src/audio/CUES.md', 'utf8').split('\n')) { if (!line.startsWith('| `')) continue; const col = line.split('|'), secs = parseFloat(col[2]); if (!(secs > 0)) continue;
  const names = [...col[1].matchAll(/`([^`]+)`/g)].map((q) => q[1]), span = col[1].match(/`(.+)\.(\d+)` to `(.+)\.(\d+)`/);
  if (span && span[1] === span[3]) for (let i = +span[2]; i <= +span[4]; i++) SECS[`${span[1]}.${i}`] = secs; else for (const nm of names) SECS[nm] = secs; }
const secsOf = (name, d) => { if (!d.loop && !d.raw && HIT !== null) return HIT; if (SECS[name]) return SECS[name]; noLength.add(name); return 1; };
const cues = new Map(), asked = new Set();
const bank = { rate: SR, has: (name) => name in DEFS, get(name) { asked.add(name); const d = DEFS[name]; if (!d) return null;
  if (!cues.has(name)) cues.set(name, { name, ch: [new Float32Array(Math.round(secsOf(name, d) * SR))], loop: !!d.loop, gain: d.raw ? 1 : db(levelOf(name)) });
  return cues.get(name); } };
const sound = makeSound(ctx, { map, rules, bank }); sound.warm(1);
const nameOf = (n) => n.buffer?.cue?.name ?? null;

// ---- the night: the walker, the route of `walk-26.5`
const pl = data.rules.player, seed = 666, lead = N.live.lead;
function route(a, b) {
  const parent = new Int32Array(g.adj.length).fill(-1), queue = [a]; parent[a] = a;
  for (let i = 0; i < queue.length && parent[b] === -1; i++) { const k = queue[i]; for (let j = 0; j < g.along.length; j++) if (g.adj[k] & (1 << j)) { const q = k + g.along[j]; if (parent[q] < 0) { parent[q] = k; queue.push(q); } } }
  if (parent[b] < 0) return null; const cells = [b]; while (cells.at(-1) !== a) cells.push(parent[cells.at(-1)]); cells.reverse();
  return cells.filter((k, i) => i && (i + 1 === cells.length || k - cells[i - 1] !== cells[i + 1] - k));
}
const W = walker({ data, g, hz, period, route, xr }, seed), { s, n, b } = W, L = n.C.find((c) => c.id === 'listener');
let head = -1, steps = 0, late = 0; const stepsLog = [], told = []; let maxVoices = 0;
// src/audio/index.js, game.onSounds: the same lines, the same order
s.onStep((sounds, toldNow, sess) => {
  ctx.currentTime = b.steps / hz;
  const now = ctx.currentTime + lead, next = head + sound.dt;
  head = next - now > sound.dt / 2 ? Math.min(next, now + N.live.behind) : now;
  const st = sess.state(), before = log.length;
  sound.step(sounds ?? [], { n: ++steps, when: head, listener: { x: b.x, z: b.z, yaw: b.yaw ?? 0 }, state: { player: st.player, lit: st.lit, effects: st.effects, doors: st.doors, phase: 'night' } });
  if (ctx.currentTime > head) late++;
  const f = sound.facts(); maxVoices = Math.max(maxVoices, f.voices);
  for (const e of n.told || []) told.push({ t: n.t, type: e.type, who: e.who ?? null, seen: e.seen, job: e.job });
  stepsLog.push({ t: n.t, body: b.steps, when: head, list: sounds.map((x) => x.what), music: sounds.find((x) => x.what === 'music')?.near ?? [], sting: sounds.filter((x) => x.what === 'sting').map((x) => x.who), loops: f.loops, voices: f.voices, dropped: f.dropped, calls: log.length - before, far: L.awake ? +L.dP.toFixed(2) : null });
});
const step = (o) => { W.step(o); ctx.currentTime = b.steps / hz; if (head >= 0 && !s.over) sound.listener({ x: b.x, z: b.z, yaw: b.yaw ?? 0 }, Math.max(ctx.currentTime + lead, head)); };   // index.js, tick(): the ear between steps
const still = () => step({ move: [0, 0], pace: 'walk' });
const toward = (x, z, p) => { const d = Math.hypot(x - b.x, z - b.z), v = pl[p] / hz, f = Math.min(1, d / v), ux = (x - b.x) / d * f, uz = (z - b.z) / d * f, c = Math.cos(b.yaw), sn = Math.sin(b.yaw); step({ move: [c * ux - sn * uz, -sn * ux - c * uz], pace: p }); };
const job = data.map.jobs.find((j) => j.code === 'J4'), wheel = g.cell(job.x, job.y), depart = Math.ceil(26.5 * hz);
while (b.steps < depart && !s.over) still();
{ const from = g.cell(b.x, b.z), pts = [g.centre(from), ...route(from, wheel).map((k) => g.centre(k))];
  out: for (const [x, z] of pts) for (let k = 0; Math.hypot(x - b.x, z - b.z) > 1e-7; k++) { if (s.over) break out; assert(k < 200 * hz, 'no way on'); toward(x, z, 'walk'); } }
const M = n.result ?? {}, END = n.t;

// ---- what was asked, what was sent
const r6 = (v) => (typeof v === 'number' ? +v.toFixed(6) : v), out = { seed, route: 'walk-26.5', hitSeconds: HIT ?? 'CUES.md', lead };
const firstMusic = stepsLog.find((q) => q.music.some((m) => m.who === 'listener')), firstSting = stepsLog.find((q) => q.sting.includes('listener'));
const aware = told.find((e) => e.type === 'aware' && e.who === 'listener');
out.asked = { break: told.find((e) => e.type === 'break'), wake: told.find((e) => e.type === 'wake'), music: firstMusic && { t: firstMusic.t, body: firstMusic.body, ...firstMusic.music.find((m) => m.who === 'listener') }, aware, sting: firstSting && { t: firstSting.t, body: firstSting.body }, caught: s.over ? { t: M.tCatch, by: M.caughtBy } : null, end: END };
const starts = log.filter((e) => e.call === 'start' && e.node.kind === 'BufferSource');
const gainOf = (src) => src.to[0];                      // engine.js: every source goes into one gain of its own
// the plain road from a source to the destination (no echo): the nodes, and all their gains multiplied at time t
function road(src) { const seen = new Set(); const go = (nd) => { if (nd.kind === 'destination') return [nd]; if (seen.has(nd) || nd.kind === 'Convolver') return null; seen.add(nd); for (const to of nd.to) { const r = go(to); if (r) return [nd, ...r]; } return null; }; return go(src); }
// all the gains on that road multiplied, but one: the gain that halves into the master's shaper, which the shaper's curve gives back (engine.js lines 13-24)
const sent = (src, t) => { const r = road(src); return r ? r.filter((x, i) => x.kind === 'Gain' && r[i + 1]?.kind !== 'WaveShaper').reduce((m, x) => m * valueAt(x.gain, t), 1) : null; };
// the engine makes its nodes in one order (engine.js): #2 master, #3 shaper, #4 the halving gain, #5 after it, #6 music, #7 effects, #8 creatures, #9 duck
const BUS = { 6: 'music', 7: 'effects', 8: 'creatures' }, busOf = (src) => { for (const x of road(src) ?? []) if (BUS[x.id]) return BUS[x.id]; return null; };
out.music = [0, 1, 2].map((k) => {
  const name = `music.listener.${k}`, st = starts.filter((e) => nameOf(e.node) === name);
  if (!st.length) return { name, starts: 0 };
  const src = st[0].node, gn = gainOf(src), T = st[0].args[0], calls = log.filter((e) => e.node === gn && e.param === 'gain').slice(0, 6).map((e) => `${e.call}(${e.args.map(r6).join(', ')}) asked at ${r6(e.at)}`);
  const first = gn.gain.ev.find((e) => e.k === 'target'), level = (dt) => r6(valueAt(gn.gain, T + dt));
  const cross = (share) => { if (!first || first.v <= 0) return null; for (let x = 0; x <= 5; x += 0.001) if (valueAt(gn.gain, T + x) >= share * first.v) return r6(x); return null; };
  return { name, starts: st.length, start: r6(T), offset: st[0].args[1], askedAt: r6(st[0].at), loop: !!src.loop, stop: src.stopAt == null ? null : r6(src.stopAt), firstTarget: first && r6(first.v), tau: first && r6(first.tau), firstCalls: calls,
    gainAfter: [0, 0.05, 0.1, 0.25, 0.4, 0.5, 1, 2].map((d) => [d, level(d)]), secondsTo50: cross(0.5), secondsTo90: cross(0.9), sentAfter: [0.4, 1, 2].map((d) => [d, r6(sent(src, T + d))]), bus: busOf(src), road: road(src).map((x) => x.kind + '#' + x.id).join(' > ') };
});
{ const st = starts.filter((e) => nameOf(e.node) === 'sting.listener');
  out.sting = st.map((e) => ({ start: r6(e.args[0]), askedAt: r6(e.at), gain: r6(valueAt(gainOf(e.node).gain, e.args[0])), sent: r6(sent(e.node, e.args[0])), bus: busOf(e.node), road: road(e.node).map((x) => x.kind + '#' + x.id).join(' > ') })); }
// the effects under the music: the two calls the table makes (engine.setDuck, engine.setClear) are setTargetAtTime on a Gain and on a BiquadFilter's gain
out.duck = log.filter((e) => e.param === 'gain' && e.call === 'setTargetAtTime' && e.node.id === 9).map((e) => ({ node: e.node.id, to: r6(e.args[0]), at: r6(e.args[1]), tau: e.args[2] }));
out.clear = log.filter((e) => e.param === 'gain' && e.node.kind === 'BiquadFilter').map((e) => ({ node: e.node.id, f: e.node.frequency.value, type: e.node.type, call: e.call, dB: r6(e.args[0]), at: r6(e.args[1]), tau: e.args[2] }));
// everything else that sounds from the first music to a second and a half after it: each source, its bus, what is sent at +0.4 s
if (firstMusic) {
  const T = firstMusic.when, live = (e) => { const a = e.args[0], z = e.node.loop ? (e.node.stopAt ?? Infinity) : a + e.node.buffer.duration; return a <= T + 1.5 && z > T; };
  const musicRoad = new Set(road(starts.find((e) => nameOf(e.node) === 'music.listener.0').node));
  const fam = new Map();
  for (const e of starts.filter(live)) { const name = nameOf(e.node); if (/^music\.listener/.test(name)) continue; const k = name.replace(/\.\d+$/, ''), v = sent(e.node, Math.max(T + 0.4, e.args[0] + 0.05));
    const q = fam.get(k) ?? fam.set(k, { cue: k, loop: !!e.node.loop, bus: busOf(e.node), count: 0, most: 0, first: e.args[0] }).get(k); q.count++; q.most = Math.max(q.most, v); q.first = Math.min(q.first, e.args[0]); }
  out.others = [...fam.values()].map((q) => ({ ...q, most: r6(q.most), first: r6(q.first) }));
  out.around = stepsLog.filter((q) => q.t >= firstMusic.t - 0.5 && q.t <= firstMusic.t + 2.5).map((q) => ({ t: q.t, when: r6(q.when), far: q.far, music: q.music.map((m) => `${m.who} ${m.far}/${m.within}`).join(' ') || '-', sting: q.sting.join() || '-', loops: q.loops.join(', '), voices: q.voices }));
}
// held or let go: every step from the first request to the end must hold all three loops, each started once
const after = firstMusic ? stepsLog.filter((q) => q.t >= firstMusic.t) : [], keys = [0, 1, 2].map((k) => `music listener ${k}`);
out.held = { steps: after.length, asking: after.filter((q) => q.music.some((m) => m.who === 'listener')).length, holdingAll: after.filter((q) => keys.every((k) => q.loops.includes(k))).length, lastStepWithLoops: after.filter((q) => keys.every((k) => q.loops.includes(k))).at(-1)?.t ?? null,
  stops: starts.filter((e) => /^music\.listener/.test(nameOf(e.node))).map((e) => [nameOf(e.node), e.node.stopAt == null ? null : r6(e.node.stopAt)]) };
const f = sound.facts();
out.told = told.filter((e) => e.t >= 26).map((e) => `${e.t} ${e.type}${e.who ? ':' + e.who : ''}${e.job ? ':' + e.job : ''}`);
{ const c = starts.filter((e) => /^creature\.listener/.test(nameOf(e.node)))[0]; out.firstListenerSound = c ? { cue: nameOf(c.node), start: r6(c.args[0]), sent: r6(sent(c.node, c.args[0] + 0.05)), far: stepsLog.find((q) => q.when >= c.at)?.far ?? null } : null; }
out.whats = [...new Set(stepsLog.filter((q) => firstMusic && q.t >= firstMusic.t).flatMap((q) => q.list))];
out.engine = { dropped: f.dropped, missing: f.missing, unknown: f.unknown, maxVoices, voicesLimit: N.voices, lateSteps: late, played: Object.fromEntries(Object.entries(f.played).filter(([k]) => /music|sting|scream|fault|heart|breath/.test(k))), noLength: [...noLength].filter((x) => !x.startsWith('echo.')), otherParamCalls: log.filter((e) => e.param && !['setValueAtTime', 'setTargetAtTime'].includes(e.call)).length, calls: log.length, nodes: ids };

// ---- the report
const A = out.asked, m0 = out.music[0];
console.log(`seed ${seed}, route walk-26.5, cue lengths ${HIT === null ? 'READ from src/audio/CUES.md' : `hits ${HIT} s`}, live lead ${lead} s (N.live.lead). Context time = night time.`);
console.log(`ASKED by the session: break ${A.break?.job} ${A.break?.t} s; wake ${A.wake?.who} ${A.wake?.t} s; first music listener ${A.music?.t} s (body step ${A.music?.body}, ${A.music?.far} m of ${A.music?.within} m); aware ${A.aware?.t} s seen ${A.aware?.seen}; sting ${A.sting?.t ?? 'never'} s; ${A.caught ? `caught ${A.caught.t} s by ${A.caught.by}` : 'not caught'}; end ${A.end} s`);
for (const m of out.music) { if (!m.starts) { console.log(`SENT ${m.name}: never started`); continue; }
  console.log(`SENT ${m.name}: start(${m.start}, ${m.offset}) loop=${m.loop}, asked at ${m.askedAt}; starts ${m.starts}; stop ${m.stop}`);
  for (const c of m.firstCalls) console.log(`   gain.${c}`);
  console.log(`   own gain told, s after start: ${m.gainAfter.map(([d, v]) => `+${d}: ${v}`).join('  ')}`);
  console.log(`   to 50% of the first target ${m.secondsTo50} s, to 90% ${m.secondsTo90} s; bus ${m.bus}; gains on the road multiplied: ${m.sentAfter.map(([d, v]) => `+${d}: ${v}`).join('  ')}`);
  console.log(`   road: ${m.road}`); }
for (const q of out.sting) console.log(`SENT sting.listener: start(${q.start}) asked at ${q.askedAt}, own gain ${q.gain}, bus ${q.bus}, gains multiplied ${q.sent}; road: ${q.road}`);
if (!out.sting.length) console.log('SENT sting.listener: never started');
console.log(`EFFECTS UNDER THE MUSIC (duck, tau ${N.music.duckTau}): ${out.duck.filter((d) => d.at >= (A.music?.t ?? 0) - 1 && d.at <= (A.music?.t ?? 0) + 3).map((d) => `to ${d.to} at ${d.at}`).join('; ') || 'no call'}`);
console.log(`EFFECTS GIVE UP A BAND (clear): ${out.clear.filter((d) => d.call === 'setTargetAtTime').map((d) => `filter#${d.node} ${d.type} ${d.f} Hz to ${d.dB} dB at ${d.at} tau ${d.tau}`).join('; ') || 'no call'}`);
console.log('STEP BY STEP round the first request:'); for (const q of out.around ?? []) console.log(`   t ${q.t.toFixed(2)} when ${q.when} | listener ${q.far} m | music: ${q.music} | sting: ${q.sting} | voices ${q.voices} | loops: ${q.loops}`);
console.log('ALSO SOUNDING from the first request to 1.5 s after it (cue family, how many, the most its gains multiply to 0.4 s after the request or 0.05 s after its start; a gain is not a loudness: loops are made to an average of N.loopRms, hits to a peak of 1):'); for (const o of out.others ?? []) console.log(`   ${o.cue}${o.loop ? ' (loop)' : ''} bus ${o.bus}, ${o.count} started, first ${o.first}: most ${o.most}`);
console.log(`TOLD by the rules from 26 s: ${out.told.join('; ')}`);
console.log(`LIST ENTRIES from the first request on: ${out.whats.join(', ')}`);
console.log(`FIRST SOUND OF THE LISTENER ITSELF: ${JSON.stringify(out.firstListenerSound)}`);
console.log(`HELD: ${out.held.holdingAll} of ${out.held.steps} steps from the first request hold all three loops (asked in ${out.held.asking}); stops ${JSON.stringify(out.held.stops)}`);
console.log(`ENGINE: ${JSON.stringify(out.engine)}`);
const body = JSON.stringify(out);
if (args.includes('--json')) console.log(body);
// ---- the checks (QA): the request and the start are one step, one lead apart; nothing dropped, nothing missing
assert(firstMusic, 'the session never asked for the Listener\'s music');
assert.deepEqual([A.break.job, A.break.t, A.wake.who, A.wake.t], ['J4', 26, 'listener', 30]);
assert.deepEqual([A.music.t, A.music.body, A.aware.t, A.aware.seen], [38.25, 2295, 38.5, false]);
for (const m of out.music) { assert.equal(m.starts, 1, m.name + ' started ' + m.starts + ' times'); assert.equal(m.start, r6(A.music.t + lead)); assert.equal(m.offset, 0); assert.equal(m.loop, true); assert.equal(m.tau, r6(N.music.attack / 4)); }
assert(m0.firstTarget > 0, 'the first layer is told to stay at nothing');
// seed 666 as MEASURED on build ba81eebc (Dec 21): the first layer's first target is (floor 0.4 + 0.6 x (1 - 15.97 / 16)) x -3 dB
assert.deepEqual([m0.firstTarget, m0.secondsTo50, m0.secondsTo90, out.music[1].firstTarget, out.music[2].firstTarget], [0.283975, 0.07, 0.231, 0, 0]);
assert.deepEqual(out.duck.find((d) => d.at >= A.music.t), { node: 9, to: 0.749344, at: 38.28, tau: N.music.duckTau });
assert.deepEqual(out.clear.filter((d) => d.call === 'setTargetAtTime').map((d) => [d.type, d.f, d.dB, d.at, d.tau]), [['highshelf', 1300, -12, 38.28, N.music.clearTau]]);
assert.deepEqual([A.sting?.t, out.sting[0]?.gain, out.sting[0]?.bus, A.caught?.t, out.held.stops.map((q) => q[1])], [40.5, 0.446684, 'music', 42.5, [42.61, 42.61, 42.61]]);
assert.equal(out.held.holdingAll, out.held.steps - (A.caught ? 1 : 0), 'a step from the first request on did not hold all three loops');
assert.deepEqual([out.engine.dropped, out.engine.missing, out.engine.unknown, out.engine.lateSteps, out.engine.otherParamCalls], [0, [], [], 0, 0]);
if (A.sting) { assert.equal(out.sting.length, 1); assert.equal(out.sting[0].start, r6(A.sting.t + lead)); }
console.log('FIRST ALARM AUDIO PASS', createHash('sha256').update(body).digest('hex'));
